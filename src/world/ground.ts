import * as THREE from 'three';
import { G, GLSL_NOISE, GLSL_ROCK, patch, rockMaterial } from '../render/shared';
import { canvasTex, merge, tint } from '../render/geo';
import { clamp, fbm, noise3, rng, smooth } from '../core/noise';
import { ALTAR, BRIDGE, DECK, GLADE, PATH, PAVILION, SIZE, WATER_Y, blockers, pathDist, riverW, riverZ, terrainH } from './layout';

const cA = new THREE.Color(0x5c7f56), cB = new THREE.Color(0x97ad6c), cDirt = new THREE.Color(0xab9a80), cSand = new THREE.Color(0xcfc6a8);

/** 草色：地面与草叶共用，草稀处也看不出接缝。 */
export function grassColor(x: number, z: number, out = new THREE.Color()) {
  return out.copy(cA).lerp(cB, clamp(fbm(x * 0.13, 4, z * 0.13, 3) * 1.5 - 0.25));
}

export const inStructure = (x: number, z: number) =>
  Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r + 0.3 ||
  (Math.abs(x - BRIDGE.x) < BRIDGE.w + 0.4 && Math.abs(z - BRIDGE.z) < BRIDGE.half) ||
  Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r + 0.3 ||
  (x > DECK.x0 && x < DECK.x1 + 0.3 && Math.abs(z - DECK.z) < DECK.half + 0.2);

export function buildTerrain(scene: THREE.Scene) {
  const N = 300;
  const g = new THREE.PlaneGeometry(SIZE, SIZE, N, N).rotateX(-Math.PI / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), h = terrainH(x, z);
    p.setY(i, h);
    grassColor(x, z, c);
    c.lerp(cDirt, (1 - smooth(0.9, 1.9, pathDist(x, z) + noise3(x, 0, z) * 0.7)) * 0.85);
    c.lerp(cSand, 1 - smooth(0.12, 0.62, h));
    if (h < 0) c.lerp(new THREE.Color(0x5f938c), smooth(0, -1.4, h) * 0.8);
    c.toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const mat = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
    key: 'terrain',
    fPars: GLSL_ROCK,
    fColor: /* glsl */ `
      vec3 wn=normalize(vWN);
      float gn=vn2(vWP.xz*1.7)*.6+vn2(vWP.xz*6.)*.4;
      diffuseColor.rgb*=.78+gn*.5;
      float steep=smoothstep(.80,.62,wn.y+(vn2(vWP.xz*.8)-.5)*.18)*step(.3,vWP.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,rockCol(vWP,wn,-.15),steep);`,
  });
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

// ---------- 草与花 ----------
export function buildGrass(scene: THREE.Scene) {
  const r = rng(7), pos: number[] = [], nor: number[] = [], tt: number[] = [];
  for (let b = 0; b < 6; b++) {
    const a = r() * 6.28, d = r() * 0.2, x = Math.cos(a) * d, z = Math.sin(a) * d;
    const H = 0.2 + r() * 0.2, W = 0.028 + r() * 0.018, lean = 0.1 + r() * 0.2, o = r() * 6.28;
    const lx = Math.cos(o), lz = Math.sin(o), sx = -lz * W, sz = lx * W;
    const P = (t: number, s: number) => [x + lx * lean * t * t + sx * s * (1 - t * 0.55), H * t, z + lz * lean * t * t + sz * s * (1 - t * 0.55)];
    const tri = (...v: [number, number][]) => v.forEach(([t, s]) => { pos.push(...P(t, s)); nor.push(0, 1, 0); tt.push(t); });
    tri([0, -1], [0, 1], [0.55, 1]); tri([0, -1], [0.55, 1], [0.55, -1]); tri([0.55, -1], [0.55, 1], [1, 0]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aT', new THREE.Float32BufferAttribute(tt, 1));

  const mat = patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    key: 'grass',
    vPars: 'attribute float aT; varying float vT; uniform sampler2D uTramp;',
    vBegin: /* glsl */ `
      vT=aT;
      vec3 o=wM[3].xyz;
      float gust=vn2(o.xz*.12+vec2(-uTime*.55,uTime*.2));
      vec2 tuv=o.xz/96.+.5; float tr=texture2D(uTramp,tuv).r; vec2 te=vec2(.9/96.,0.);
      vec2 tg=vec2(texture2D(uTramp,tuv+te).r-texture2D(uTramp,tuv-te).r,texture2D(uTramp,tuv+te.yx).r-texture2D(uTramp,tuv-te.yx).r);
      vec3 wd=vec3(.75,0.,-.35)*(.10+.34*gust+.05*sin(uTime*3.+o.x*2.+o.z))*aT*aT;
      vec2 dp=o.xz-uPlayer.xz; float dl=length(dp);
      float pr=smoothstep(.75,.1,dl)*step(abs(uPlayer.y-o.y),.6);
      wd.xz+=(normalize(dp+1e-4)*pr*.3-tg*.42)*aT; wd.y-=max(pr*.16,tr*.24)*aT;
      float s2=dot(wM[1].xyz,wM[1].xyz);
      transformed+=(transpose(mat3(wM))*wd)/s2;`,
    fPars: 'varying float vT;',
    fColor: 'diffuseColor.rgb*=mix(vec3(.80,.84,.82),vec3(1.36,1.28,1.12),vT*vT);',
    fNormal: 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;',
  });
  const M: THREE.Matrix4[] = [], C: THREE.Color[] = [];
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const flowers: THREE.Vector3[] = [];
  for (let i = 0; i < 62000 && M.length < 17000; i++) {
    const a = r() * 6.283, rad = Math.sqrt(r()) * 45, x = Math.cos(a) * rad, z = Math.sin(a) * rad - 1;
    const h = terrainH(x, z);
    if (h < 0.42 || inStructure(x, z)) continue;
    const pd = pathDist(x, z);
    if (pd < 1.4 + noise3(x, 0, z) * 0.9) continue;
    // 草分片而生，留出成片的短草空地
    if (r() > smooth(0.36, 0.62, fbm(x * 0.11, 21, z * 0.11, 2)) + 0.14) continue;
    if (Math.abs(terrainH(x + 0.4, z) - h) + Math.abs(terrainH(x, z + 0.4) - h) > 0.42) continue;
    const s = (0.7 + r() * 0.65) * (0.7 + 0.6 * fbm(x * 0.2, 9, z * 0.2, 2));
    M.push(new THREE.Matrix4().compose(new THREE.Vector3(x, h - 0.03, z), q.setFromAxisAngle(up, r() * 6.283), new THREE.Vector3(s, s, s)));
    C.push(grassColor(x, z).multiplyScalar(0.9 + r() * 0.25));
    if (r() < 0.05 && noise3(x * 0.25, 3, z * 0.25) > 0.52) flowers.push(new THREE.Vector3(x, h, z));
  }
  const im = new THREE.InstancedMesh(g, mat, M.length);
  M.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, C[i]); });
  im.receiveShadow = true;
  im.frustumCulled = false;
  scene.add(im);

  // 野花：交叉面片
  const tex = canvasTex(64, 64, (c) => {
    c.translate(32, 32);
    for (let i = 0; i < 5; i++) { c.rotate(1.2566); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -15, 9, 14, 0, 0, 7); c.fill(); }
    c.fillStyle = '#ffd23e'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
  });
  const fg = merge([0, 1, 2].map((i) => new THREE.PlaneGeometry(0.2, 0.2).rotateX(-1.0).rotateY(i * 2.1).translate(Math.cos(i * 2.1) * 0.13, 0.42 + i * 0.05, Math.sin(i * 2.1) * 0.13)));
  const fm = new THREE.InstancedMesh(fg, new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide }), flowers.length);
  const pal = [0xffffff, 0xff8fc0, 0xffd257, 0xc9a2ff].map((v) => new THREE.Color(v));
  flowers.forEach((f, i) => {
    fm.setMatrixAt(i, new THREE.Matrix4().makeRotationY(i).setPosition(f));
    fm.setColorAt(i, pal[Math.floor(noise3(f.x * 0.2, 5, f.z * 0.2) * 3.99)]);
  });
  scene.add(fm);
}

// ---------- 溪石、石径 ----------
export function buildRocks(scene: THREE.Scene) {
  const r = rng(21), mat = rockMaterial(-0.12);
  const geos = [1, 2, 3, 4].map((s) => {
    const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = 0.72 + 0.55 * noise3(v.x * 1.3 + s * 9, v.y * 1.3, v.z * 1.3) + 0.1 * noise3(v.x * 4 + s, v.y * 4, v.z * 4);
      p.setXYZ(i, v.x * n, v.y * n * 0.72, v.z * n);
    }
    // 面片几何按位置合并法线，得到圆润的卵石感
    g.computeVertexNormals();
    const acc = new Map<string, THREE.Vector3>(), nn = g.attributes.normal, key = (i: number) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    for (let i = 0; i < p.count; i++) { const k = key(i), a = acc.get(k) ?? new THREE.Vector3(); a.add(v.fromBufferAttribute(nn, i)); acc.set(k, a); }
    for (let i = 0; i < p.count; i++) { v.copy(acc.get(key(i))!).normalize(); nn.setXYZ(i, v.x, v.y, v.z); }
    return g;
  });
  const lists: THREE.Matrix4[][] = [[], [], [], []];
  const put = (x: number, z: number, s: number, sink = 0.25) => {
    const h = terrainH(x, z);
    lists[Math.floor(r() * 4)].push(new THREE.Matrix4().compose(
      new THREE.Vector3(x, h - s * sink, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 0.4, r() * 6.28, r() * 0.4)), new THREE.Vector3(s * (0.8 + r() * 0.5), s, s * (0.8 + r() * 0.5))));
    if (s > 0.55) blockers.push({ x, z, r: s * 0.75 });
  };
  for (let x = -44; x < 44; x += 0.62) for (const side of [-1, 1]) {
    if (r() < 0.62) continue;
    const z = riverZ(x) + side * (riverW(x) + 0.1 + r() * 1.1);
    if (Math.abs(x - BRIDGE.x) < 3 || inStructure(x, z)) continue;
    put(x + r() * 0.5, z, 0.2 + r() ** 3 * 0.85);
  }
  for (let i = 0; i < 26; i++) { const x = -44 + r() * 88; if (Math.abs(x - BRIDGE.x) < 3.4) continue; put(x, riverZ(x) + (r() - 0.5) * riverW(x), 0.5 + r() * 0.5, -0.9); }
  // 台地崖脚
  for (let x = -40; x < 42; x += 2.4) { const z = -11.6 + r() * 1.6; if (pathDist(x, z) > 3.4) put(x, z, 0.4 + r() ** 2 * 1.3); }
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 14 + r() * 28, x = Math.cos(a) * d, z = Math.sin(a) * d; if (pathDist(x, z) > 2.8 && terrainH(x, z) > 0.8 && !inStructure(x, z) && Math.hypot(x - GLADE.x, z - GLADE.z) > GLADE.r - 0.5) put(x, z, 0.25 + r() ** 2 * 0.9); }
  lists.forEach((l, k) => {
    const im = new THREE.InstancedMesh(geos[k], mat, l.length);
    l.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = im.receiveShadow = true;
    im.frustumCulled = false;
    scene.add(im);
  });

  // 石板路
  const slabs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], L = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < L; d += 0.52) for (const lane of [-1, 0, 1]) {
      const t = d / L, nx = -(bz - az) / L, nz = (bx - ax) / L, off = lane * 0.78 + (r() - 0.5) * 0.25;
      const x = ax + (bx - ax) * t + nx * off, z = az + (bz - az) * t + nz * off;
      if (Math.abs(z - BRIDGE.z) < BRIDGE.half + 0.1 || (z < -10.4 && z > -17.4) || r() < 0.12) continue;
      const s = 0.27 + r() * 0.14, g = new THREE.CylinderGeometry(s * 0.92, s, 0.12, 5 + Math.floor(r() * 3));
      g.scale(1.15, 1, 0.9).rotateY(r() * 6.28).translate(x, terrainH(x, z) + 0.025, z);
      const v = 0.82 + r() * 0.3;
      slabs.push(tint(g, new THREE.Color(0.52 * v, 0.5 * v, 0.44 * v)));
    }
  }
  const sm = new THREE.Mesh(merge(slabs), new THREE.MeshLambertMaterial({ vertexColors: true }));
  sm.receiveShadow = true;
  scene.add(sm);
}

// ---------- 水 ----------
export function buildWater(scene: THREE.Scene) {
  const N = 384, data = new Uint16Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    data[j * N + i] = THREE.DataUtils.toHalfFloat(terrainH((i / (N - 1) - 0.5) * SIZE, (j / (N - 1) - 0.5) * SIZE));
  }
  const tH = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.HalfFloatType);
  tH.minFilter = tH.magFilter = THREE.LinearFilter;
  tH.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      varying vec3 vP;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <fog_pars_fragment>
      ${GLSL_NOISE}
      uniform sampler2D tH; uniform vec4 uRip[12]; varying vec3 vP;
      void main(){
        vec2 uv=vP.xz/${SIZE.toFixed(1)}+.5;
        float depth=${WATER_Y.toFixed(1)}-texture2D(tH,uv).r;
        vec2 p=vP.xz; vec2 fl=vec2(uTime*.35,sin(uTime*.2)*.1);
        float n1=vn2(p*1.1-fl), n2=vn2(p*2.3-fl*1.7+9.);
        float e=.12; float hx=vn2((p+vec2(e,0))*1.1-fl)-n1+(vn2((p+vec2(e,0))*2.3-fl*1.7+9.)-n2)*.6;
        float hz=vn2((p+vec2(0,e))*1.1-fl)-n1+(vn2((p+vec2(0,e))*2.3-fl*1.7+9.)-n2)*.6;
        float rip=0.;
        for(int i=0;i<12;i++){ vec4 q=uRip[i]; float age=uTime-q.z; if(age<0.||age>3.) continue; vec2 dv=p-q.xy; float d=length(dv);
          float wv=exp(-pow((d-age*1.15)*5.,2.))+.55*exp(-pow((d-age*1.15+.42)*6.,2.)); wv*=q.w*exp(-age*1.3); vec2 dn=dv/max(d,.02); hx+=dn.x*wv*.5; hz+=dn.y*wv*.5; rip+=wv; }
        vec3 N=normalize(vec3(-hx*1.6,1.,-hz*1.6)), Vd=normalize(cameraPosition-vP);
        float k=1.-exp(-max(depth,0.)*1.25);
        vec3 col=mix(vec3(.36,.62,.57),vec3(.055,.24,.31),k);
        float ca=worley(p*.75+vec2(n1,n2)*.6-fl*.5); col+=vec3(.10,.26,.24)*smoothstep(.62,.95,ca)*(1.-k*.55);
        float fr=pow(1.-max(dot(N,Vd),0.),3.);
        col=mix(col,vec3(.60,.78,.83),fr*.6);
        vec3 R=reflect(-Vd,N); col+=vec3(1.,.95,.8)*pow(max(dot(R,uSun),0.),180.)*2.2*(1.-uNight);
        float wob=(n1-.5)*.35+(n2-.5)*.22;
        float foam=smoothstep(.24,.12,depth+wob*.45);
        float ring=smoothstep(.72,.92,sin(depth*13.-uTime*1.5+n1*5.))*smoothstep(.72,.25,depth)*step(.42,n2);
        float str=smoothstep(.70,.80,vn2(vec2(p.x*.5-uTime*.6,p.y*2.6)))*.22*smoothstep(.3,.9,depth);
        float w=clamp(foam*.85+ring*.55+str*.8+smoothstep(.22,.6,rip)*.75,0.,1.);
        col=mix(col,vec3(.93,.99,.97),w);
        col*=mix(vec3(1.),vec3(.16,.27,.48),uNight);
        col+=uNight*vec3(.55,.7,1.)*pow(max(dot(R,normalize(vec3(.25,.42,-.85))),0.),60.)*.9;
        gl_FragColor=vec4(col,clamp(mix(.5,.94,k)+w*.4+fr*.3,0.,1.)*smoothstep(-.06,.03,depth));
        #include <fog_fragment>
      }`,
  });
  Object.assign(mat.uniforms, G, { tH: { value: tH } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE).rotateX(-Math.PI / 2), mat);
  m.position.y = WATER_Y;
  scene.add(m);

  // 荷叶与荷花
  const r = rng(5), pads: THREE.BufferGeometry[] = [];
  const spots: [number, number][] = [];
  for (let i = 0; i < 400 && spots.length < 58; i++) {
    const cx = r() < 0.6 ? -17 : -5, x = cx + (r() - 0.5) * 9, z = riverZ(x) + (r() - 0.2) * riverW(x) * 0.95;
    if (terrainH(x, z) > -0.5 || inStructure(x, z) || spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.75)) continue;
    spots.push([x, z]);
    const s = 0.35 + r() * 0.42, g = new THREE.CircleGeometry(s, 22, 0.25, 5.8).rotateX(-Math.PI / 2), p = g.attributes.position;
    for (let k = 1; k < p.count; k++) p.setY(k, 0.05 + 0.04 * Math.sin(k * 1.9));
    g.computeVertexNormals();
    g.rotateY(r() * 6.28).translate(x, 0.05, z);
    pads.push(tint(g, new THREE.Color(0.13 + r() * 0.06, 0.27 + r() * 0.08, 0.16)));
    if (r() < 0.36) for (const [n, R, y, tilt] of [[8, 0.2, 0.32, 0.55], [6, 0.13, 0.36, 1.0]] as const) for (let k = 0; k < n; k++) {
      const pg = new THREE.SphereGeometry(0.13, 6, 5).scale(0.55, 1.25, 0.22).translate(0, 0.13, 0).rotateX(Math.PI / 2 - tilt).translate(0, 0, R * 0.35).rotateY((k / n) * 6.283 + tilt).translate(x + 0.1, y, z);
      pads.push(tint(pg, 0xf8e6ea, 0xe0a0b4));
    }
  }
  const lm = new THREE.Mesh(merge(pads), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  lm.castShadow = lm.receiveShadow = true;
  scene.add(lm);
}
