import * as THREE from 'three';
import { G, GLSL_CAUST, GLSL_NOISE, GLSL_ROCK, patch } from '../render/shared';
import { canvasTex, merge } from '../render/geo';
import { clamp, fbm, noise3, rng, smooth } from '../core/noise';
import { GRID, SIZE, WATER_Y, clearAt, current, gridH, inStructure, roadside, terrainH } from './layout';
import { LOOKS, type Look } from './looks';
import { keep } from './mats';
import { rimOf, type Site } from './site';

const PEACH = LOOKS.peach, cA = new THREE.Color(), cB = new THREE.Color();

/** 草色：地面与草叶共用，草稀处也看不出接缝。 */
export function grassColor(x: number, z: number, out = new THREE.Color(), L: Look = PEACH) {
  cA.set(L.pal.grass[0]); cB.set(L.pal.grass[1]); return out.copy(cA).lerp(cB, clamp(fbm(x * 0.13, 4, z * 0.13, 3) * 1.5 - 0.25));
}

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
/** 地表颜色：草、路、沙、水底；战场上草皮踏得斑驳 */
function groundCol(x: number, z: number, h: number, c: THREE.Color, L: Look, s: Site) {
  const p = L.pal, wet = p.water.kind !== 'none', K = kC, b = roadside(x, z); grassColor(x, z, c, L);
  if (b < 1) c.lerp(K.set(p.dirt), (1 - smooth(-0.6, 0.4, b + noise3(x, 0, z) * 0.7)) * 0.85);
  for (const f of s.camps) { const dx = x - f.x, dz = z - f.z, d = Math.sqrt(dx * dx + dz * dz) / f.r; if (d < 1.1) c.lerp(K.set(p.dirt), smooth(0.42, 0.68, fbm(x * 0.24 + s.q, 7, z * 0.24, 3)) * smooth(1.05, 0.5, d) * 0.6); }
  if (wet && h < 0.7) { c.lerp(K.set(p.sand), 1 - smooth(0.12, 0.62, h)); if (h < 0) c.lerp(K.set(p.bed), smooth(0, -1.4, h) * 0.8); }
  return c;
}
const kC = new THREE.Color();

/** 地面切成八乘八块，视野外的整块不画 */
const PART = 8, SEG = GRID / PART, INDEX = (() => { const n = SEG + 1, a = new Uint16Array(SEG * SEG * 6); let k = 0; for (let j = 0; j < SEG; j++) for (let i = 0; i < SEG; i++) { const p = j * n + i; a.set([p, p + n, p + 1, p + n, p + n + 1, p + 1], k); k += 6; } return new THREE.BufferAttribute(a, 1); })();
export function* buildTerrain(root: THREE.Object3D, L: Look = PEACH): Generator<void> {
  const s = current()!; if (s.bone === 'float') { yield* shells(root, s, L); return; } const n = SEG + 1, k = SIZE / GRID, c = new THREE.Color(), W = SIZE / PART;
  for (let J = 0; J < PART; J++) for (let I = 0; I < PART; I++) {
    const near = (v: number) => Math.max(0, Math.abs((v + 0.5) * W - SIZE / 2) - W / 2); if (Math.max(near(I), near(J)) > s.half + 26) continue;
    const pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3); let top = -99;
    for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q += 3) {
      const u = I * SEG + i, v = J * SEG + j, x = u * k - SIZE / 2, z = v * k - SIZE / 2, h = gridH(u, v), nx = gridH(u - 1, v) - gridH(u + 1, v), nz = gridH(u, v - 1) - gridH(u, v + 1), l = 1 / Math.sqrt(nx * nx + nz * nz + 4 * k * k); top = Math.max(top, h);
      pos[q] = x; pos[q + 1] = h; pos[q + 2] = z; nor[q] = nx * l; nor[q + 1] = 2 * k * l; nor[q + 2] = nz * l; groundCol(x, z, h, c, L, s).toArray(col, q);
    }
    yield; if (s.relief.fall && top < -12) continue; // 云海之下，看不见
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(INDEX); g.computeBoundingSphere(); const m = new THREE.Mesh(g, TERRAIN); m.receiveShadow = true; root.add(m);
  }
}
/** 浮岛：顶面随地形，底面收成倒垂的石锥。邻近几座并作一块 */
function* shells(root: THREE.Object3D, s: Site, L: Look): Generator<void> {
  const cells = new Map<number, Site['discs']>(); for (const d of s.discs) { const k = Math.floor((d.x + 120) / 60) * 8 + Math.floor((d.z + 120) / 60); if (!cells.has(k)) cells.set(k, []); cells.get(k)!.push(d); }
  const c = new THREE.Color(), rock = new THREE.Color(L.pal.rock[0]);
  for (const list of cells.values()) {
    const pos: number[] = [], col: number[] = [], idx: number[] = [];
    for (const d of list) {
      const A = clamp(Math.round(d.r * 8), 34, 84), base = pos.length / 3, T = Math.max(4, Math.round(d.r / 0.75)), B = 8, D = d.r * 0.95 + 2.4, rows = T + 1 + B;
      for (let j = 0; j < rows; j++) for (let i = 0; i <= A; i++) {
        const a = ((i % A) / A) * 6.28319, R = rimOf(d, a, s.q) * 0.999, ca = Math.cos(a), sa = Math.sin(a); let x: number, y: number, z: number;
        if (j <= T) { const k = j / T; x = d.x + ca * R * k; z = d.z + sa * R * k; y = d.y + (terrainH(x, z) - d.y); if (y < d.y - 1 || s.discs.some((o) => o !== d && o.y > d.y && Math.hypot(o.x - x, o.z - z) < o.r)) y = d.y; if (j === T) y -= 0.16; groundCol(x, z, 9, c, L, s); }
        else { const k = (j - T) / B, n = noise3(ca * 2.4 + s.q, k * 3, sa * 2.4), w = R * (1 - k ** 1.5) * (0.82 + 0.34 * n) + 0.02; x = d.x + ca * w; z = d.z + sa * w; y = d.y - 0.5 - D * k * (0.75 + 0.5 * noise3(ca * 1.7, s.q, sa * 1.7)); c.copy(rock); }
        pos.push(x, y, z); c.toArray(col, col.length); if (j < rows - 1 && i < A) { const q = base + j * (A + 1) + i; idx.push(q, q + 1, q + A + 1, q + 1, q + A + 2, q + A + 1); }
      }
      yield;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere(); const m = new THREE.Mesh(g, TERRAIN); m.receiveShadow = m.castShadow = true; root.add(m); yield;
  }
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
      vec3 o=wM[3].xyz; float gd=distance(o,cameraPosition); transformed*=smoothstep(64.,46.,gd)*smoothstep(1.8,5.5,gd);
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
  g.userData.keep = true; return { g, m: keep(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide })) };
})();
/** 只在离镜头 d 米内才画的一块 */
export interface Patch { o: THREE.Object3D; x: number; z: number; r: number; d: number }
/** 草按十六米一格分块，远处与视野外的不画 */
export function* buildGrass(root: THREE.Object3D, L: Look, out: Patch[]): Generator<void> {
  const s = current()!, B = L.blade, r = rng(s.seed + 7), lo = new THREE.Color(B.a), hi = new THREE.Color(B.b), c = new THREE.Color(), T = 16, tries = Math.round(T * T * (B.n / 4536) * 1.9), dry = L.pal.water.kind === 'none' ? 0.1 : 0.42, E = Math.ceil(s.half / T); if (!tries) return;
  const pads = [...s.pads, ...s.items.map((p) => ({ x: p.x, z: p.z, r: 0.4 }))], flowers = new Map<number, [number, number, number][]>(); let last = performance.now();
  for (let J = -E; J < E; J++) for (let I = -E; I < E; I++) {
    if (performance.now() - last > 6) { yield; last = performance.now(); }
    const x0 = I * T, z0 = J * T, M: number[] = [], C: number[] = [], own = pads.filter((p) => p.x > x0 - p.r - 1 && p.x < x0 + T + p.r + 1 && p.z > z0 - p.r - 1 && p.z < z0 + T + p.r + 1), arena = s.camps.filter((f) => f.x > x0 - f.r && f.x < x0 + T + f.r && f.z > z0 - f.r && f.z < z0 + T + f.r); let y0 = 0;
    for (let i = 0; i < tries; i++) {
      const x = x0 + r() * T, z = z0 + r() * T, dense = r(); if (dense > smooth(0.36, 0.62, fbm(x * 0.11, 21, z * 0.11, 2)) + 0.14) continue; // 草分片而生，留出成片的短草空地
      const h = terrainH(x, z); if (h < dry || Math.abs(terrainH(x + 0.4, z) - h) + Math.abs(terrainH(x, z + 0.4) - h) > 0.42 || roadside(x, z) < noise3(x, 0, z) * 0.9 - 0.1 || clearAt(x, z) > 20 || (s.bone === 'home' && inStructure(x, z)) || own.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (p.r + 0.1) ** 2)) continue;
      let k = (0.7 + r() * 0.65) * (0.7 + 0.6 * fbm(x * 0.2, 9, z * 0.2, 2)) * B.h; const f = arena.find((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < q.r * q.r); if (f) { if (r() < 0.55) continue; k *= 0.62 + (0.38 * Math.hypot(x - f.x, z - f.z)) / f.r; }
      const a = r() * 6.283, cs = Math.cos(a) * k, sn = Math.sin(a) * k; M.push(cs, 0, -sn, 0, 0, k, 0, 0, sn, 0, cs, 0, x, h - 0.03, z, 1); y0 += h; c.copy(lo).lerp(hi, clamp(fbm(x * 0.13, 4, z * 0.13, 3) * 1.5 - 0.25)).multiplyScalar(0.9 + r() * 0.25); C.push(c.r, c.g, c.b);
      if (B.flower && r() < 0.05 && noise3(x * 0.25, 3, z * 0.25) > 0.52) { const q = Math.floor((x + 192) / 48) * 8 + Math.floor((z + 192) / 48); if (!flowers.has(q)) flowers.set(q, []); flowers.get(q)!.push([x, h, z]); }
    }
    const n = M.length / 16; if (!n) continue; const im = new THREE.InstancedMesh(TUFT, GRASS, 0); im.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(M), 16); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(C), 3); im.count = n; im.receiveShadow = true; im.boundingSphere = new THREE.Sphere(new THREE.Vector3(x0 + T / 2, y0 / n, z0 + T / 2), T * 0.72 + 1.5); root.add(im); out.push({ o: im, x: x0 + T / 2, z: z0 + T / 2, r: T * 0.71, d: 64 });
  }
  const pal = B.flower?.map((v) => new THREE.Color(v)), m = new THREE.Matrix4(); for (const l of flowers.values()) { const fm = new THREE.InstancedMesh(FLOWER.g, FLOWER.m, l.length); let x = 0, z = 0; l.forEach((f, i) => { x += f[0] / l.length; z += f[2] / l.length; fm.setMatrixAt(i, m.makeRotationY(i).setPosition(...f)); fm.setColorAt(i, pal![Math.floor(noise3(f[0] * 0.2, 5, f[2] * 0.2) * (pal!.length - 0.01))]); }); fm.computeBoundingSphere(); root.add(fm); out.push({ o: fm, x, z, r: 30, d: 60 }); } yield;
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
/** 石板路：大路铺三列，岔道只是零落的踏石；桥、台、石阶、战场上不铺。石面贴着坡，按四十八米一格成块 */
export function* buildPave(root: THREE.Object3D, L: Look = PEACH): Generator<void> {
  const s = current()!, r = rng(s.seed + 21), a = new THREE.Color(L.pave[0]), b = new THREE.Color(L.pave[1]), c = new THREE.Color(), hm = s.bone === 'home', cells = new Map<number, { p: number[]; n: number[]; c: number[]; i: number[] }>(), beds = [...s.spans, ...s.stairs];
  const skip = (x: number, z: number) => s.camps.some((f) => (x - f.x) ** 2 + (z - f.z) ** 2 < (f.r * 0.8) ** 2) || s.pads.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + 0.2) ** 2) || beds.some((k) => { const dx = k.bx - k.ax, dz = k.bz - k.az, l = Math.hypot(dx, dz), t = ((x - k.ax) * dx + (z - k.az) * dz) / l; return t > -0.2 && t < l + 0.2 && Math.abs((x - k.ax) * dz - (z - k.az) * dx) / l < k.w + 0.3; }) || (hm && (inStructure(x, z) || (x > 4 && x < 10.5 && z < -10.4 && z > -17.6)));
  const slab = (x: number, z: number, k: number) => {
    const key = Math.floor((x + 192) / 48) * 8 + Math.floor((z + 192) / 48); let o = cells.get(key); if (!o) cells.set(key, (o = { p: [], n: [], c: [], i: [] })); const m = 5 + Math.floor(r() * 3), w = r() * 6.28, e = r() * 6.28, q = o.p.length / 3, cw = Math.cos(w), sw = Math.sin(w); c.copy(a).lerp(b, r());
    for (let ring = 0; ring < 3; ring++) for (let i = 0; i < m; i++) { const t = e + (i / m) * 6.2832, R = ring < 2 ? k * 0.94 : k * 1.02, u = Math.cos(t) * R * 1.15, v = Math.sin(t) * R * 0.9, X = x + u * cw - v * sw, Z = z + u * sw + v * cw; o.p.push(X, terrainH(X, Z) + (ring < 2 ? 0.05 : -0.08), Z); if (ring) { const l = Math.hypot(X - x, Z - z); o.n.push((X - x) / l, 0.25, (Z - z) / l); } else o.n.push(0, 1, 0); o.c.push(c.r, c.g, c.b); }
    for (let i = 1; i < m - 1; i++) o.i.push(q, q + i + 1, q + i); for (let i = 0; i < m; i++) { const j = (i + 1) % m; o.i.push(q + m + i, q + m + j, q + 2 * m + i, q + m + j, q + 2 * m + j, q + 2 * m + i); }
  };
  for (const t of s.trails) { yield; for (let i = 0; i < t.p.length - 1; i++) {
    const [ax, az] = t.p[i], [bx, bz] = t.p[i + 1], len = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / len, nz = (bx - ax) / len, step = t.main ? 0.54 : 0.92;
    for (let d = r() * step; d < len; d += step) for (const lane of t.main ? [-1, 0, 1] : [0]) { const off = lane * 0.78 + (r() - 0.5) * (t.main ? 0.25 : 0.5), x = ax + ((bx - ax) * d) / len + nx * off, z = az + ((bz - az) * d) / len + nz * off; if (r() < 0.12 || skip(x, z)) continue; slab(x, z, (t.main ? 0.27 : 0.3) + r() * 0.14); }
  } }
  for (const o of cells.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3)); g.setIndex(o.i); g.computeBoundingSphere(); const m = new THREE.Mesh(g, PAVE); m.receiveShadow = true; root.add(m); } yield;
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
/** 比地面大得多：开阔的水面一直铺到雾里，图外的深浅取自边缘 */
const SHEET = new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2); SHEET.userData.keep = true;

export function buildWater(root: THREE.Object3D, L: Look = PEACH) {
  const w = L.pal.water, s = current(); G.uBed.value = 0; if (w.kind === 'none') return;
  if (!s?.wet) return;
  G.uBed.value = 1; const N = 384, data = new Uint16Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) data[j * N + i] = THREE.DataUtils.toHalfFloat(terrainH((i / (N - 1) - 0.5) * SIZE, (j / (N - 1) - 0.5) * SIZE));
  const tH = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.HalfFloatType); tH.minFilter = tH.magFilter = THREE.LinearFilter; tH.needsUpdate = true;
  uW.tH.value?.dispose(); uW.tH.value = tH; uW.uKind.value = KINDS[w.kind]; uW.uLo.value.set(w.lo); uW.uHi.value.set(w.hi); uW.uCa.value.set(w.ca); uW.uSk.value.set(w.sky); uW.uFo.value.set(w.foam);
  const m = new THREE.Mesh(SHEET, WATER); m.position.y = WATER_Y; root.add(m);
}
