import * as THREE from 'three';
import { G, GLSL_CAUST, GLSL_NOISE, GLSL_ROCK, patch } from '../render/shared';
import { canvasTex, merge, tint } from '../render/geo';
import { clamp, fbm, noise3, rng, smooth } from '../core/noise';
import { ALTAR, BRIDGE, DECK, GLADE, GRID, PATH, PAVILION, SIZE, WATER_Y, blockers, clearAt, current, isHome, pathDist, riverW, riverZ, terrainH } from './layout';
import { LOOKS, type Look } from './looks';
import { ROCK, keep } from './mats';
import { rimOf, type Site } from './site';

const PEACH = LOOKS.peach, cA = new THREE.Color(), cB = new THREE.Color();

/** 草色：地面与草叶共用，草稀处也看不出接缝。 */
export function grassColor(x: number, z: number, out = new THREE.Color(), L: Look = PEACH) {
  cA.set(L.pal.grass[0]); cB.set(L.pal.grass[1]); return out.copy(cA).lerp(cB, clamp(fbm(x * 0.13, 4, z * 0.13, 3) * 1.5 - 0.25));
}

export const inStructure = (x: number, z: number) =>
  Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r + 0.3 ||
  (Math.abs(x - BRIDGE.x) < BRIDGE.w + 0.4 && Math.abs(z - BRIDGE.z) < BRIDGE.half) ||
  Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r + 0.3 ||
  (x > DECK.x0 && x < DECK.x1 + 0.3 && Math.abs(z - DECK.z) < DECK.half + 0.2);

const TERRAIN = keep(patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
  key: 'terrain',
  fPars: GLSL_ROCK + GLSL_CAUST + 'uniform float uCrack,uBed;',
  fColor: /* glsl */ `
      vec3 wn=normalize(vWN);
      float gn=vn2(vWP.xz*1.7)*.6+vn2(vWP.xz*6.)*.4;
      diffuseColor.rgb*=.78+gn*.5;
      float steep=smoothstep(.78,.69,wn.y+(vn2(vWP.xz*.8)-.5)*.16+(vn2(vWP.xz*4.3+vWP.y*2.7)-.5)*.17)*max(step(.3,abs(vWP.y+.9)-.9),1.-uBed);
      diffuseColor.rgb=mix(diffuseColor.rgb,rockCol(vWP,wn,-.15),steep);`,
  // 焦土：地脉裂隙里透出的火光
  fEnd: /* glsl */ `outgoingLight+=diffuseColor.rgb*caust(vWP,vWN.y);
    if(uCrack>0.){ vec2 q=vWP.xz; float a=abs(fbm2(q*.32+vn2(q*1.4)*.25)-.5), k=smoothstep(.54,.74,vn2(q*.09+3.))*smoothstep(.7,.92,vWN.y); float g=smoothstep(.016,.002,a)*k; outgoingLight+=(vec3(1.25,.42,.12)*g+vec3(.30,.07,.025)*smoothstep(.07,.0,a)*k)*uCrack*(.75+.25*sin(uTime*1.3+q.x*.6)); }`,
}));
/** 地表颜色：草、路、沙、水底 */
function groundCol(x: number, z: number, h: number, c: THREE.Color, L: Look, s: Site | null) {
  const p = L.pal, wet = p.water.kind !== 'none', K = kC; grassColor(x, z, c, L);
  c.lerp(K.set(p.dirt), (1 - smooth(0.9, 1.9, pathDist(x, z) + noise3(x, 0, z) * 0.7)) * 0.85);
  if (s) { const d = Math.hypot(x - s.field.x, z - s.field.z) / s.field.r; if (d < 1.1) c.lerp(K.set(p.dirt), smooth(0.42, 0.68, fbm(x * 0.24 + s.q, 7, z * 0.24, 3)) * smooth(1.05, 0.5, d) * 0.6); }
  if (wet && h < 0.7) { c.lerp(K.set(p.sand), 1 - smooth(0.12, 0.62, h)); if (h < 0) c.lerp(K.set(p.bed), smooth(0, -1.4, h) * 0.8); }
  return c;
}
const kC = new THREE.Color();

export function buildTerrain(root: THREE.Object3D, L: Look = PEACH) {
  const s = current(), g = s?.bone === 'float' ? shells(s, L) : new THREE.PlaneGeometry(SIZE, SIZE, GRID, GRID).rotateX(-Math.PI / 2);
  if (s?.bone !== 'float') {
    const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = terrainH(x, z); p.setY(i, h); groundCol(x, z, h, c, L, isHome() ? null : s).toArray(col, i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  }
  const m = new THREE.Mesh(g, TERRAIN); m.receiveShadow = true; m.castShadow = s?.bone === 'float'; root.add(m); return m;
}
/** 浮岛：顶面随地形，底面收成倒垂的石锥 */
function shells(s: Site, L: Look) {
  const pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color(), rock = new THREE.Color(L.pal.rock[0]), A = 72;
  for (const d of s.discs) {
    const base = pos.length / 3, T = Math.max(6, Math.round(d.r / 0.7)), B = 9, D = d.r * 0.95 + 2.4, rows = T + 1 + B;
    for (let j = 0; j < rows; j++) for (let i = 0; i <= A; i++) {
      const a = ((i % A) / A) * 6.28319, R = rimOf(d, a, s.q) * 0.999, ca = Math.cos(a), sa = Math.sin(a); let x: number, y: number, z: number;
      if (j <= T) { const k = j / T; x = d.x + ca * R * k; z = d.z + sa * R * k; y = d.y + (noise3(x * 0.3 + s.q, 2, z * 0.3) - 0.5) * 0.22 * smooth(d.r * 0.6, d.r, R * k); if (j === T) y -= 0.16; groundCol(x, z, 9, c, L, s); }
      else { const k = (j - T) / B, n = noise3(ca * 2.4 + s.q, k * 3, sa * 2.4), w = R * (1 - k ** 1.5) * (0.82 + 0.34 * n) + 0.02; x = d.x + ca * w; z = d.z + sa * w; y = d.y - 0.5 - D * k * (0.75 + 0.5 * noise3(ca * 1.7, s.q, sa * 1.7)); c.copy(rock); }
      pos.push(x, y, z); c.toArray(col, col.length); if (j < rows - 1 && i < A) { const q = base + j * (A + 1) + i; idx.push(q, q + 1, q + A + 1, q + 1, q + A + 2, q + A + 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

// ---------- 草与花 ----------
/** 一丛六叶 */
const TUFT = (() => {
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

  g.userData.keep = true; return g;
})();
const GRASS = keep(patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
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
  }));
const FLOWER = (() => {
  const tex = canvasTex(64, 64, (c) => {
    c.translate(32, 32);
    for (let i = 0; i < 5; i++) { c.rotate(1.2566); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -15, 9, 14, 0, 0, 7); c.fill(); }
    c.fillStyle = '#ffd23e'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
  });
  tex.userData.keep = true; const g = merge([0, 1, 2].map((i) => new THREE.PlaneGeometry(0.2, 0.2).rotateX(-1.0).rotateY(i * 2.1).translate(Math.cos(i * 2.1) * 0.13, 0.42 + i * 0.05, Math.sin(i * 2.1) * 0.13)));
  g.userData.keep = true; return { g, m: keep(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide })) };
})();
export function buildGrass(root: THREE.Object3D, L: Look = PEACH) {
  const s = current(), hm = isHome(), B = L.blade, max = hm ? 12500 : B.n, r = rng(hm ? 7 : s!.seed + 7), M: THREE.Matrix4[] = [], C: THREE.Color[] = [], lo = new THREE.Color(B.a), hi = new THREE.Color(B.b);
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), flowers: THREE.Vector3[] = [], cz = hm ? -1 : 0, thick = clamp(max / 9000, 0.25, 1);
  for (let i = 0; i < max * 5 && M.length < max; i++) {
    const a = r() * 6.283, rad = Math.sqrt(r()) * (hm ? 45 : 38), x = Math.cos(a) * rad, z = Math.sin(a) * rad + cz, h = terrainH(x, z);
    if (h < (L.pal.water.kind === 'none' ? 0.1 : 0.42)) continue; const pd = pathDist(x, z); if (pd < 1.4 + noise3(x, 0, z) * 0.9) continue; if (hm ? inStructure(x, z) : clearAt(x, z) > 15) continue;
    // 草分片而生，留出成片的短草空地
    if (r() > smooth(0.36, 0.62, fbm(x * 0.11, 21, z * 0.11, 2)) * thick + 0.14 * thick) continue;
    if (Math.abs(terrainH(x + 0.4, z) - h) + Math.abs(terrainH(x, z + 0.4) - h) > 0.42) continue;
    let k = (0.7 + r() * 0.65) * (0.7 + 0.6 * fbm(x * 0.2, 9, z * 0.2, 2)) * B.h;
    if (!hm) { const f = s!; if (f.pads.some((p) => Math.hypot(p.x - x, p.z - z) < p.r + 0.1) || f.items.some((p) => Math.hypot(p.x - x, p.z - z) < 0.5)) continue; const d = Math.hypot(x - f.field.x, z - f.field.z) / f.field.r; if (d < 1) { if (r() < 0.55) continue; k *= 0.62 + 0.38 * d; } }
    M.push(new THREE.Matrix4().compose(new THREE.Vector3(x, h - 0.03, z), q.setFromAxisAngle(up, r() * 6.283), new THREE.Vector3(k, k, k)));
    C.push(lo.clone().lerp(hi, clamp(fbm(x * 0.13, 4, z * 0.13, 3) * 1.5 - 0.25)).multiplyScalar(0.9 + r() * 0.25));
    if (B.flower && r() < 0.05 && noise3(x * 0.25, 3, z * 0.25) > 0.52) flowers.push(new THREE.Vector3(x, h, z));
  }
  if (M.length) { const im = new THREE.InstancedMesh(TUFT, GRASS, M.length); M.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, C[i]); }); im.receiveShadow = true; im.frustumCulled = false; root.add(im); }
  if (flowers.length) {
    const fm = new THREE.InstancedMesh(FLOWER.g, FLOWER.m, flowers.length), pal = B.flower!.map((v) => new THREE.Color(v));
    flowers.forEach((f, i) => { fm.setMatrixAt(i, new THREE.Matrix4().makeRotationY(i).setPosition(f)); fm.setColorAt(i, pal[Math.floor(noise3(f.x * 0.2, 5, f.z * 0.2) * (pal.length - 0.01))]); }); root.add(fm);
  }
}

// ---------- 溪石、石径 ----------
/** 四种卵石，跨场景共用；PEBBLES 为小石用的简模 */
const stones = (detail: number) => {
  const geos = [1, 2, 3, 4].map((s) => {
    const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, v = new THREE.Vector3();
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
  geos.forEach((g) => { g.userData.keep = true; }); return geos;
};
export const STONES = stones(4), PEBBLES = stones(2);
/** 手工地图的溪石与崖脚石 */
export function buildRocks(root: THREE.Object3D) {
  const r = rng(21);
  const lists: THREE.Matrix4[][] = Array.from({ length: 8 }, () => []);
  const put = (x: number, z: number, s: number, sink = 0.25) => {
    const h = terrainH(x, z);
    lists[Math.floor(r() * 4) + (s < 0.42 ? 4 : 0)].push(new THREE.Matrix4().compose(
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
    const small = k > 3, im = new THREE.InstancedMesh((small ? PEBBLES : STONES)[k % 4], ROCK, l.length);
    l.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = !small; im.receiveShadow = true; im.computeBoundingSphere(); root.add(im);
  });

  buildPave(root);
}
/** 石板路：沿小路铺三列，桥、台、石阶处不铺 */
export function buildPave(root: THREE.Object3D, L: Look = PEACH) {
  const s = isHome() ? null : current(), r = rng(s ? s.seed + 21 : 22), slabs: THREE.BufferGeometry[] = [], a = new THREE.Color(L.pave[0]), b = new THREE.Color(L.pave[1]), lines = s ? s.trails : [PATH];
  const skip = s ? (x: number, z: number) => Math.hypot(x - s.field.x, z - s.field.z) < s.field.r * 0.8 || s.pads.some((p) => Math.hypot(x - p.x, z - p.z) < p.r + 0.2) || [...s.spans, ...s.stairs].some((k) => { const dx = k.bx - k.ax, dz = k.bz - k.az, l = Math.hypot(dx, dz), t = ((x - k.ax) * dx + (z - k.az) * dz) / l; return t > -0.2 && t < l + 0.2 && Math.abs((x - k.ax) * dz - (z - k.az) * dx) / l < k.w + 0.3; }) : (_: number, z: number) => Math.abs(z - BRIDGE.z) < BRIDGE.half + 0.1 || (z < -10.4 && z > -17.4);
  for (const P of lines) for (let i = 0; i < P.length - 1; i++) {
    const [ax, az] = P[i], [bx, bz] = P[i + 1], len = Math.hypot(bx - ax, bz - az);
    for (let d = 0; d < len; d += 0.52) for (const lane of [-1, 0, 1]) {
      const t = d / len, nx = -(bz - az) / len, nz = (bx - ax) / len, off = lane * 0.78 + (r() - 0.5) * 0.25, x = ax + (bx - ax) * t + nx * off, z = az + (bz - az) * t + nz * off;
      if (skip(x, z) || r() < 0.12) continue;
      const k = 0.27 + r() * 0.14, g = new THREE.CylinderGeometry(k * 0.92, k, 0.12, 5 + Math.floor(r() * 3)); g.scale(1.15, 1, 0.9).rotateY(r() * 6.28).translate(x, terrainH(x, z) + 0.025, z); slabs.push(tint(g, a.clone().lerp(b, r())));
    }
  }
  if (!slabs.length) return; const m = new THREE.Mesh(merge(slabs), PAVE); m.receiveShadow = true; root.add(m);
}
const PAVE = keep(patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'pave', fPars: GLSL_CAUST, fEnd: 'outgoingLight+=diffuseColor.rgb*caust(vWP,vWN.y);' }));

// ---------- 水 ----------
const KINDS = { water: 0, ice: 1, lava: 2, ink: 3, none: 0 }, uW = { tH: { value: null as THREE.Texture | null }, uKind: { value: 0 }, uLo: { value: new THREE.Color() }, uHi: { value: new THREE.Color() }, uCa: { value: new THREE.Color() }, uSk: { value: new THREE.Color() }, uFo: { value: new THREE.Color() } };
const WATER = keep((() => {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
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
      uniform sampler2D tH; uniform vec4 uRip[12]; uniform float uKind,uDusk; uniform vec3 uLo,uHi,uCa,uSk,uFo; varying vec3 vP;
      void main(){
        vec2 uv=vP.xz/${SIZE.toFixed(1)}+.5; float depth=${WATER_Y.toFixed(1)}-texture2D(tH,uv).r; vec2 p=vP.xz; vec3 col; float al;
        vec3 Vd=normalize(cameraPosition-vP);
        if(uKind>.5&&uKind<1.5){ // 冰：裂纹、积雪、冰下深色
          float k=1.-exp(-max(depth,0.)*1.1), cr=worley(p*.42+fbm2(p*.5)*.9), c2=worley(p*1.3+4.), sn=smoothstep(.48,.72,fbm2(p*.16+3.));
          vec3 N=normalize(vec3((vn2(p*2.1)-.5)*.10,1.,(vn2(p*2.1+9.)-.5)*.10)); float fr=pow(1.-max(dot(N,Vd),0.),2.5);
          col=mix(uLo,uHi,k*(.65+.35*vn2(p*.7))); col=mix(col,uCa,smoothstep(.50,.62,cr)*.35+smoothstep(.70,.78,c2)*.18); col=mix(col,uFo,smoothstep(.035,.0,abs(cr-.55))*.55);
          col=mix(col,uSk,fr*.75); vec3 R=reflect(-Vd,N); col+=uSk*pow(max(dot(R,uSun),0.),90.)*1.2; col=mix(col,uFo*.97,sn*.72); col=mix(col,uFo,smoothstep(.3,.05,depth)); al=1.;
        } else if(uKind>1.5&&uKind<2.5){ // 熔岩：黑壳缓流，裂隙炽亮
          vec2 f=vec2(uTime*.10,uTime*.03); float w1=worley(p*.55-f+fbm2(p*.4)*.8), w2=worley(p*1.5-f*1.8+3.); float heat=smoothstep(.44,.86,w1*.8+w2*.22+(vn2(p*.2+uTime*.05)-.5)*.5); col=mix(uFo,uHi,smoothstep(.0,.45,heat)); col=mix(col,uLo,smoothstep(.4,.8,heat)); col=mix(col,uCa,smoothstep(.8,1.,heat)); col*=.8+heat*.55; col+=uHi*smoothstep(.35,.0,depth)*(.5+.2*sin(uTime*1.7+p.x)); al=1.;
        } else if(uKind>2.5){ // 水墨：留白为水，几笔水纹
          float n=vn2(p*.5+uTime*.05), k=smoothstep(.1,1.6,depth); col=mix(uLo,uHi,k*.55*smoothstep(.35,.75,fbm2(p*.22+2.)));
          float ln=smoothstep(.93,.99,sin((p.y+sin(p.x*.8+uTime*.35)*.35+n*1.6)*5.2))*smoothstep(.55,.72,vn2(vec2(p.x*.22-uTime*.03,p.y*.9))); col=mix(col,uFo,ln*.42);
          float rip=0.; for(int i=0;i<12;i++){ vec4 q=uRip[i]; float age=uTime-q.z; if(age<0.||age>3.) continue; rip+=exp(-pow((length(p-q.xy)-age*1.15)*7.,2.))*q.w*exp(-age*1.1); }
          col=mix(col,uFo,clamp(rip*.8,0.,.7)); col=mix(col,uFo,smoothstep(.10,.02,abs(depth-.05+ (n-.5)*.05))*.55); al=smoothstep(-.06,.02,depth);
        } else {
          vec2 fl=vec2(uTime*.35,sin(uTime*.2)*.1); float n1=vn2(p*1.1-fl), n2=vn2(p*2.3-fl*1.7+9.);
          float e=.12; float hx=vn2((p+vec2(e,0))*1.1-fl)-n1+(vn2((p+vec2(e,0))*2.3-fl*1.7+9.)-n2)*.6;
          float hz=vn2((p+vec2(0,e))*1.1-fl)-n1+(vn2((p+vec2(0,e))*2.3-fl*1.7+9.)-n2)*.6; float rip=0.;
          for(int i=0;i<12;i++){ vec4 q=uRip[i]; float age=uTime-q.z; if(age<0.||age>3.) continue; vec2 dv=p-q.xy; float d=length(dv);
            float wv=exp(-pow((d-age*1.15)*5.,2.))+.55*exp(-pow((d-age*1.15+.42)*6.,2.)); wv*=q.w*exp(-age*1.3); vec2 dn=dv/max(d,.02); hx+=dn.x*wv*.5; hz+=dn.y*wv*.5; rip+=wv; }
          vec3 N=normalize(vec3(-hx*1.6,1.,-hz*1.6)); float k=1.-exp(-max(depth,0.)*1.25);
          col=mix(uLo,uHi,k); float ca=worley(p*.75+vec2(n1,n2)*.6-fl*.5); col+=uCa*smoothstep(.62,.95,ca)*(1.-k*.55);
          float fr=pow(1.-max(dot(N,Vd),0.),3.); col=mix(col,uSk,fr*.6);
          vec3 R=reflect(-Vd,N); col+=vec3(1.,.95,.8)*pow(max(dot(R,uSun),0.),180.)*2.2*(1.-uNight); col+=uNight*vec3(.55,.7,1.)*pow(max(dot(R,normalize(vec3(.25,.42,-.85))),0.),140.)*.5;
          float wob=(n1-.5)*.35+(n2-.5)*.22, foam=smoothstep(.24,.12,depth+wob*.45);
          float ring=smoothstep(.72,.92,sin(depth*13.-uTime*1.5+n1*5.))*smoothstep(.72,.25,depth)*step(.42,n2);
          float str=smoothstep(.70,.80,vn2(vec2(p.x*.5-uTime*.6,p.y*2.6)))*.13*smoothstep(.3,.9,depth);
          float w=clamp(foam*.85+ring*.55+str*.8+smoothstep(.22,.6,rip)*.75,0.,1.); col=mix(col,uFo,w);
          al=clamp(mix(.5,.94,k)+w*.4+fr*.3,0.,1.)*smoothstep(-.06,.03,depth);
        }
        col*=1.-uDusk*(uKind>1.5&&uKind<2.5?.2:.72);
        gl_FragColor=vec4(col,al*smoothstep(-.06,.03,depth));
        #include <fog_fragment>
      }`,
  });
  Object.assign(mat.uniforms, G, uW); return mat;
})());
const SHEET = new THREE.PlaneGeometry(SIZE, SIZE).rotateX(-Math.PI / 2); SHEET.userData.keep = true;

export function buildWater(root: THREE.Object3D, L: Look = PEACH) {
  const w = L.pal.water, s = current(); G.uBed.value = 0; if (w.kind === 'none') return;
  if (s && s.bone !== 'home' && !s.river && !s.pools.length && s.bone !== 'isle' && s.bone !== 'gorge') return;
  G.uBed.value = 1; const N = 384, data = new Uint16Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) data[j * N + i] = THREE.DataUtils.toHalfFloat(terrainH((i / (N - 1) - 0.5) * SIZE, (j / (N - 1) - 0.5) * SIZE));
  const tH = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.HalfFloatType); tH.minFilter = tH.magFilter = THREE.LinearFilter; tH.needsUpdate = true;
  uW.tH.value?.dispose(); uW.tH.value = tH; uW.uKind.value = KINDS[w.kind]; uW.uLo.value.set(w.lo); uW.uHi.value.set(w.hi); uW.uCa.value.set(w.ca); uW.uSk.value.set(w.sky); uW.uFo.value.set(w.foam);
  const m = new THREE.Mesh(SHEET, WATER); m.position.y = WATER_Y; root.add(m);
}
/** 手工地图的荷塘 */
export function homePads() {
  const r = rng(5), spots: { k: string; x: number; z: number }[] = [];
  for (let i = 0; i < 400 && spots.length < 58; i++) { const x = (r() < 0.6 ? -17 : -5) + (r() - 0.5) * 9, z = riverZ(x) + (r() - 0.2) * riverW(x) * 0.95; if (terrainH(x, z) > -0.5 || inStructure(x, z) || spots.some((p) => Math.hypot(p.x - x, p.z - z) < 0.75)) continue; spots.push({ k: r() < 0.3 ? 'lotus' : 'pad', x, z }); }
  return spots;
}
