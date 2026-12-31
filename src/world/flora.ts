import * as THREE from 'three';
import { GLSL_FADE, patch } from '../render/shared';
import { V, canvasTex, merge, tint, tube } from '../render/geo';
import { clamp, fbm, noise3, rng } from '../core/noise';
import { PEAK, ROCK, VC, keep } from './mats';
import { PEBBLES, STONES, type Patch } from './ground';
import type { Look } from './looks';
import { SPECIES } from './species';

type Shape = 'round' | 'peach' | 'pine' | 'bush' | 'conifer' | 'willow' | 'plum' | 'dead' | 'umbrella';
interface Style { shape: Shape; lo: number; hi: number; tex: 'petal' | 'leaf' | 'needle'; card: number; dens: number; snow?: number; em?: number; bark?: [number, number] }
interface Blob { c: THREE.Vector3; r: number; sy: number }
const st = (shape: Shape, lo: number, hi: number, tex: Style['tex'], card: number, dens: number, o: Partial<Style> = {}): Style => ({ shape, lo, hi, tex, card, dens, ...o });
const INK: [number, number] = [0x17191b, 0x43474a], PALE: [number, number] = [0x3a3230, 0x6e625c];

const STYLE: Record<string, Style> = {
  peach: st('peach', 0xb87a8c, 0xf4d3d9, 'petal', 0.66, 46), round: st('round', 0x3a6452, 0x9db67c, 'leaf', 0.66, 42), pine: st('pine', 0x2a5450, 0x6f9c82, 'needle', 0.66, 36, { bark: [0x3a2419, 0x6b4229] }), maple: st('round', 0xa9694c, 0xe3b68c, 'leaf', 0.66, 42),
  bush: st('bush', 0x436c55, 0xa0b97e, 'leaf', 0.46, 40), azalea: st('bush', 0xb4778c, 0xf0ccd6, 'petal', 0.46, 42),
  mapleR: st('round', 0x8e3f2e, 0xe09a5e, 'leaf', 0.62, 42), ginkgo: st('round', 0xa67c34, 0xecca7c, 'leaf', 0.58, 42), willow: st('willow', 0x44705a, 0xa6c08a, 'leaf', 0.5, 30), bush2: st('bush', 0x8a6a3c, 0xcfae72, 'leaf', 0.46, 38),
  plum: st('plum', 0x8e2436, 0xd9606c, 'petal', 0.34, 34, { snow: 0.25, bark: [0x2a2022, 0x5a4a48] }), plumred: st('plum', 0x8c2418, 0xc8452f, 'petal', 0.34, 34, { bark: INK }), azaleaR: st('bush', 0x8e2838, 0xd8707a, 'petal', 0.42, 36, { snow: 0.45 }),
  snowpine: st('conifer', 0x2b4a4e, 0x7a9a90, 'needle', 0.6, 34, { snow: 0.95, bark: [0x3a2c28, 0x5e4c44] }), snowbush: st('bush', 0x5c6e70, 0xb8c4c0, 'needle', 0.5, 34, { snow: 1 }),
  glowtree: st('umbrella', 0x2f6e80, 0x9ce8dc, 'leaf', 0.5, 30, { em: 0.55, bark: [0x33385c, 0x6c7098] }), glowbush: st('bush', 0x3a7a86, 0x9cdcd0, 'leaf', 0.44, 34, { em: 0.4 }), glowviolet: st('umbrella', 0x544a9c, 0xc4b4ff, 'petal', 0.46, 28, { em: 0.6, bark: [0x3c3a60, 0x8480a8] }),
  inkpine: st('pine', 0x1e2224, 0x666c6c, 'needle', 0.66, 32, { bark: INK }), inktree: st('round', 0x34383a, 0x9da19e, 'leaf', 0.6, 32, { bark: INK }), inkbush: st('bush', 0x4a4f50, 0xb0b3ae, 'needle', 0.46, 32),
  dead: st('dead', 0, 0, 'leaf', 0, 0, { bark: PALE }), emberbush: st('bush', 0x4a2018, 0xe0603a, 'needle', 0.4, 26, { em: 0.5 }),
};

function leafTexture(kind: 'petal' | 'leaf' | 'needle') {
  const r = rng(kind.length * 31);
  const tx = canvasTex(256, 256, (c) => {
    const n = kind === 'needle' ? 150 : kind === 'petal' ? 58 : 74;
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * 98, v = Math.floor(165 + (i / n) * 90);
      c.save();
      c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d);
      c.rotate(kind === 'needle' ? a + (r() - 0.5) : r() * 6.283);
      c.fillStyle = `rgb(${v},${v},${v})`;
      if (kind === 'needle') c.fillRect(-2, -20, 4, 34);
      else if (kind === 'leaf') { c.beginPath(); c.moveTo(0, -19); c.quadraticCurveTo(13, 0, 0, 19); c.quadraticCurveTo(-13, 0, 0, -19); c.fill(); }
      else {
        for (let k = 0; k < 5; k++) { c.rotate(1.2566); c.beginPath(); c.ellipse(0, -9, 6.6, 9.5, 0, 0, 7); c.fill(); }
        c.fillStyle = `rgb(${v - 70},${v - 70},${v - 70})`; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
      }
      c.restore();
    }
  }, false); tx.userData.keep = true; return tx;
}

/** 只进阴影贴图，不在画面里出现。 */
const casterMat = keep(new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
const texCache: Record<string, THREE.Texture> = {};
const matCache: Record<string, THREE.Material> = {};
const LEAF_SHADE = /* glsl */ `
  float gr=clamp(vAO,0.,1.); gr=gr*gr*(3.-2.*gr);
  diffuseColor.rgb*=mix(uLo,uHi,clamp(gr*.86+(vn3(vWP*.7)-.5)*.42,0.,1.));
  if(uSnow>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.94,.99),smoothstep(1.05-uSnow*.62,1.25-uSnow*.62,vAO+(vn3(vWP*2.3)-.5)*.5));`;
const LEAF_PARS = 'uniform vec3 uLo; uniform vec3 uHi; uniform float uSnow; uniform float uEm; varying float vAO;';

function leafMat(kind: string) {
  const s = STYLE[kind];
  const map = (texCache[s.tex] ??= leafTexture(s.tex));
  return (matCache[kind] ??= keep(patch(new THREE.MeshLambertMaterial({ map, alphaTest: 0.36, alphaToCoverage: true, side: THREE.DoubleSide }), {
    key: 'leaf',
    uniforms: { uLo: { value: new THREE.Color(s.lo) }, uHi: { value: new THREE.Color(s.hi) }, uSnow: { value: s.snow ?? 0 }, uEm: { value: s.em ?? 0 } },
    vPars: 'attribute float aAO; varying float vAO;',
    vBegin: /* glsl */ `
      vAO=aAO;
      float gu=vn2(vWP.xz*.13+vec2(-uTime*.5,uTime*.18));
      vec3 wd=vec3(.75,.12,-.35)*(gu*.20+.045*sin(uTime*2.6+vWP.x*1.7+vWP.y*2.+vWP.z))*clamp((vWP.y-wM[3].y)*.35,0.,1.);
      vec2 bd=vWP.xz-uPlayer.xz; float bl=length(bd), br=smoothstep(1.5,.35,bl)*smoothstep(2.6,1.2,vWP.y-uPlayer.y)*smoothstep(-.1,.4,vWP.y-wM[3].y);
      wd.xz+=normalize(bd+1e-4)*br*(.28+.05*sin(uTime*17.+vWP.x*5.));
      transformed+=(transpose(mat3(wM))*wd)/dot(wM[1].xyz,wM[1].xyz);`,
    fPars: GLSL_FADE + LEAF_PARS,
    fColor: 'occFade(vWP);' + LEAF_SHADE,
    fNormal: 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;',
    fEnd: `outgoingLight+=diffuseColor.rgb*uEm*(.6+.5*vAO+.12*sin(uTime*1.1+vWP.x+vWP.z));
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.92,.97,1.04)*mix(1.,.16,uNight),.42);
      outgoingLight+=diffuseColor.rgb*pow(max(dot(normalize(vWP-cameraPosition),uSun),0.),3.)*.55*(1.-uNight)*vAO;`,
  })));
}

/** 叶团：外层叶片面片 + 内层实心团，远看蓬松、近看有叶。strands 为垂丝的起点与长度 */
function foliage(kind: string, blobs: Blob[], seed: number, far: boolean, strands: [THREE.Vector3, number][] = []) {
  const base0 = STYLE[kind], s = far ? { ...base0, card: base0.card * 1.6, dens: base0.dens * 0.8 } : base0, r = rng(seed), pos: number[] = [], nor: number[] = [], uv: number[] = [], ao: number[] = [], idx: number[] = [];
  const top = Math.max(...blobs.map((b) => b.c.y + b.r * b.sy)), bot = Math.min(...blobs.map((b) => b.c.y - b.r * b.sy));
  const mid = blobs.reduce((a, b) => a.add(b.c), V(0, 0, 0)).multiplyScalar(1 / blobs.length);
  const d = V(0, 0, 0), n = V(0, 0, 0), x = V(0, 0, 0), y = V(0, 0, 0), q = V(0, 0, 0);
  for (const b of blobs) {
    const cnt = Math.round(s.dens * b.r * b.r * 4 * (0.55 + 0.45 * b.sy) / (s.card * s.card * 4) * 1.0);
    for (let i = 0; i < cnt; i++) {
      const u = r() * 1.8 - 0.8, a = r() * 6.283, k = Math.sqrt(1 - u * u);
      d.set(k * Math.cos(a), u, k * Math.sin(a));
      const R = b.r * (0.78 + r() * 0.3);
      const p = V(b.c.x + d.x * R, b.c.y + d.y * R * b.sy, b.c.z + d.z * R);
      n.set(d.x + (r() - 0.5) * 1.1, d.y / b.sy + (r() - 0.5) * 1.1, d.z + (r() - 0.5) * 1.1).normalize();
      x.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(n).normalize(); y.crossVectors(n, x);
      const sz = s.card * (0.7 + r() * 0.6) * (0.75 + 0.25 * b.r) * 0.62;
      const N = q.copy(d).multiplyScalar(0.75).add(p.clone().sub(mid).normalize().multiplyScalar(0.45)); N.y += 0.22; N.normalize();
      const A = clamp((d.y * 0.5 + 0.5) * 0.72 + (0.34 * (p.y - bot)) / (top - bot));
      const base = pos.length / 3;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pos.push(p.x + (x.x * sx + y.x * sy) * sz, p.y + (x.y * sx + y.y * sy) * sz, p.z + (x.z * sx + y.z * sy) * sz);
        nor.push(N.x, N.y, N.z); uv.push(sx * 0.5 + 0.5, sy * 0.5 + 0.5); ao.push(A);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  for (const [o, len] of strands) for (let k = 0, n = Math.ceil(len / (far ? 0.6 : 0.3)); k < n; k++) {
    const t = k / n, w = (far ? 0.22 : 0.13) * (1 - t * 0.45), y1 = o.y - len * t, a = r() * 6.283, cx = Math.cos(a) * w, cz = Math.sin(a) * w, jx = (r() - 0.5) * 0.1, L = (len / n) * 0.9, base = pos.length / 3;
    for (const [sx, sy] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { pos.push(o.x + jx + cx * sx, y1 + sy * L, o.z + jx + cz * sx); nor.push(o.x * 0.4, 0.7, o.z * 0.4); uv.push(sx * 0.28 + 0.5, sy * 0.42 + 0.5); ao.push(0.78 - t * 0.3); } idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
  g.setIndex(idx);
  const lo = new THREE.Color(s.lo), hi = new THREE.Color(s.hi);
  const cores = blobs.map((b) => tint(new THREE.SphereGeometry(b.r * 0.66, far ? 5 : 8, far ? 4 : 5).scale(1, b.sy, 1).translate(b.c.x, b.c.y, b.c.z), lo.clone().multiplyScalar(0.8), lo.clone().lerp(hi, 0.12)));
  return { leaves: g, cores };
}

function makeTree(kind: string, seed: number, far = false) {
  const S = STYLE[kind], shape = S.shape, r = rng(seed), wood: THREE.BufferGeometry[] = [], blobs: Blob[] = [], strands: [THREE.Vector3, number][] = [];
  const bark = S.bark ?? [0x2d1c18, 0x55382c];
  const limb = (pts: THREE.Vector3[], rad: number[], seg = 10) => wood.push(tint(tube(pts, rad, far ? { seg: Math.max(2, Math.round(seg / 3)), rad: 4 } : { seg: Math.max(3, Math.round(seg * 0.7)), rad: 6 }), bark[0], bark[1]));
  if (shape === 'bush') {
    for (let i = 0; i < 4; i++) { const a = r() * 6.28, d = i ? 0.45 : 0; blobs.push({ c: V(Math.cos(a) * d, 0.32 + r() * 0.12, Math.sin(a) * d), r: 0.5 + r() * 0.22, sy: 0.82 }); }
  } else if (shape === 'conifer') { // 雪松：层层下垂
    const H = 5.6 + r() * 1.8, n = 7; limb([V(0, -0.3, 0), V(0.05, H * 0.5, 0), V(0, H, 0)], [0.26, 0.17, 0.05], 8);
    for (let i = 0; i < n; i++) { const t = i / (n - 1), R = 1.75 * (1 - t) ** 0.85 + 0.22, y = 1.15 + (H - 1.3) * t, m = t > 0.8 ? 1 : 5 - Math.floor(t * 3); for (let k = 0; k < m; k++) { const a = (k / m) * 6.283 + i * 0.9 + r() * 0.4, d = m === 1 ? 0 : R * 0.62; blobs.push({ c: V(Math.cos(a) * d, y - 0.12 * R, Math.sin(a) * d), r: Math.max(0.32, R * 0.56), sy: 0.5 }); } }
  } else if (shape === 'dead') { // 枯木
    const grow = (o: THREE.Vector3, d: THREE.Vector3, L: number, w: number, n: number) => { const m = o.clone().addScaledVector(d, L * 0.5).add(V((r() - 0.5) * L * 0.3, 0, (r() - 0.5) * L * 0.3)), e = o.clone().addScaledVector(d, L); limb([o, m, e], [w, w * 0.8, w * 0.55], 6); if (n) for (let k = 0; k < (n > 2 ? 3 : 2); k++) { const a = r() * 6.283, q = d.clone().multiplyScalar(0.75).add(V(Math.cos(a) * 0.75, 0.25 + r() * 0.35, Math.sin(a) * 0.75)).normalize(); grow(k ? m.clone().lerp(e, 0.6 * r()) : e, q, L * (0.58 + r() * 0.2), w * 0.55, n - 1); } };
    grow(V(0, -0.3, 0), V((r() - 0.5) * 0.5, 1, (r() - 0.5) * 0.4).normalize(), 2.1 + r() * 0.6, 0.27, far ? 2 : 3);
  } else if (shape === 'plum') { // 梅：老干虬曲，疏枝横斜
    const j = () => (r() - 0.5) * 0.7, tr = [V(0, -0.3, 0), V(j() * 0.6, 0.7, j() * 0.6), V(j(), 1.35, j()), V(j() * 1.4, 2.0, j() * 1.2)]; limb(tr, [0.3, 0.25, 0.19, 0.15], 10);
    for (let i = 0; i < 7; i++) {
      const o = tr[1 + (i % 3)].clone(), a = i * 2.2 + r(), L = 1.2 + r() * 1.1, e = o.clone().add(V(Math.cos(a) * L, 0.35 + r() * 1.3, Math.sin(a) * L)), m = o.clone().lerp(e, 0.5).add(V(j() * 0.6, -0.12 + r() * 0.35, j() * 0.6)); limb([o, m, e], [0.1, 0.065, 0.03], 7);
      for (const [q, k] of [[e, 0.46], [m, 0.34]] as const) blobs.push({ c: q.clone().add(V(0, 0.1, 0)), r: k + r() * 0.16, sy: 0.72 });
      const f = e.clone().add(V(Math.cos(a + 0.8) * 0.7, 0.35 + r() * 0.3, Math.sin(a + 0.8) * 0.7)); limb([e, f], [0.03, 0.015], 3); blobs.push({ c: f, r: 0.34 + r() * 0.14, sy: 0.75 });
    }
  } else if (shape === 'willow' || shape === 'umbrella') { // 垂柳与伞盖形的灵木
    const um = shape === 'umbrella', H = um ? 3.4 + r() * 0.7 : 2.5, b = (r() - 0.5) * 1.1, fork = V(b, H, (r() - 0.5) * 0.7); limb([V(0, -0.4, 0), V(-b * 0.4, H * 0.5, 0.1), fork], [0.36, 0.22, 0.17], 10);
    const n = 6; for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + r() * 0.5, L = 1.5 + r() * 0.7, e = fork.clone().add(V(Math.cos(a) * L, um ? 0.55 + r() * 0.5 : 1.0 + r() * 0.5, Math.sin(a) * L)); limb([fork, fork.clone().lerp(e, 0.5).add(V(0, 0.2, 0)), e], [0.13, 0.08, 0.04], 6);
      blobs.push({ c: e.clone().add(V(0, 0.12, 0)), r: 0.9 + r() * 0.25, sy: um ? 0.42 : 0.6 });
      for (let k = 0; k < (far ? 5 : um ? 8 : 15); k++) { const q = a + (r() - 0.5) * 1.15, d = L * (0.8 + r() * 0.62); strands.push([fork.clone().add(V(Math.cos(q) * d, (um ? 0.6 : 1.05) + r() * 0.4, Math.sin(q) * d)), um ? 0.7 + r() * 1.1 : 1.6 + r() * 1.35]); }
    }
    blobs.push({ c: fork.clone().add(V(0, um ? 1.05 : 1.5, 0)), r: 1.2, sy: um ? 0.5 : 0.62 });
  } else if (shape === 'pine') {
    // 迎客松：树干斜出，枝叶成片
    const H = 4.6 + r() * 1.2, lx = 1.1 + r() * 0.8, pts = [V(0, -0.3, 0), V(-0.35, H * 0.3, 0.1), V(0.35, H * 0.6, -0.1), V(lx, H, 0)];
    limb(pts, [0.34, 0.24, 0.17, 0.08], 14);
    const cv = new THREE.CatmullRomCurve3(pts);
    for (let i = 0; i < 7; i++) {
      const t = 0.42 + i * 0.09, o = cv.getPoint(t), a = i * 2.4 + r(), L = (1.9 - i * 0.18) * (0.8 + r() * 0.4), e = o.clone().add(V(Math.cos(a) * L, 0.25, Math.sin(a) * L));
      limb([o, o.clone().lerp(e, 0.5).add(V(0, -0.1, 0)), e], [0.09, 0.06, 0.03], 6);
      blobs.push({ c: e.clone().add(V(0, 0.18, 0)), r: 0.95 + r() * 0.35, sy: 0.36 });
      if (r() < 0.6) blobs.push({ c: e.clone().add(V((r() - 0.5) * 1.4, 0.1, (r() - 0.5) * 1.4)), r: 0.7, sy: 0.36 });
    }
    blobs.push({ c: V(lx, H + 0.2, 0), r: 1.1, sy: 0.42 });
  } else {
    const wide = shape === 'peach' ? 1.25 : 1, H = shape === 'peach' ? 2.3 : 2.7 + r() * 0.7;
    const bend = (r() - 0.5) * 0.9, fork = V(bend, H, (r() - 0.5) * 0.6);
    limb([V(0, -0.4, 0), V(-bend * 0.5, H * 0.45, 0.1), fork], [0.38, 0.23, 0.2], 10);
    for (let k = 0; k < 5; k++) { const a = k * 1.257 + r() * 0.5; limb([V(0, 0.25, 0), V(Math.cos(a) * 0.35, 0.02, Math.sin(a) * 0.35), V(Math.cos(a) * 0.75, -0.2, Math.sin(a) * 0.75)], [0.15, 0.11, 0.04], 4); }
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + r() * 0.7, L = (1.35 + r() * 0.6) * wide, up = 0.75 + r() * 0.75;
      const e = fork.clone().add(V(Math.cos(a) * L, up, Math.sin(a) * L));
      limb([fork.clone().add(V(0, -0.15, 0)), fork.clone().lerp(e, 0.5).add(V(0, -0.12, 0)), e], [0.15, 0.1, 0.05], 7);
      blobs.push({ c: e.clone().add(V(0, 0.3, 0)), r: 1.0 + r() * 0.4, sy: 0.78 });
      if (r() < 0.75) { const b = e.clone().add(V(Math.cos(a) * 0.85, -0.05 + r() * 0.4, Math.sin(a) * 0.85)); limb([e, b], [0.05, 0.03], 3); blobs.push({ c: b, r: 0.75 + r() * 0.25, sy: 0.75 }); }
    }
    blobs.push({ c: fork.clone().add(V(0, 1.9, 0)), r: 1.35, sy: 0.8 }, { c: fork.clone().add(V(0.5, 1.2, 0.5)), r: 1.15, sy: 0.8 });
  }
  const f = blobs.length ? foliage(kind, blobs, seed + 99, far, strands) : null;
  // 投影用的简化体：树干加低面数叶团，避免上百万叶片再画一遍
  const caster = far ? null : merge([...wood.map((g) => g.clone()), ...blobs.map((b) => new THREE.SphereGeometry(b.r * 0.94, 8, 5).scale(1, b.sy, 1).translate(b.c.x, b.c.y, b.c.z))]);
  return { wood: merge([...wood, ...(f?.cores ?? [])]), leaves: f?.leaves ?? null, mat: f ? leafMat(kind) : null, caster };
}

// ---------- 竹 ----------
const BAMBOO: Record<string, { stem: [number, number]; joint: number; lo: number; hi: number }> = { bamboo: { stem: [0x5c8a5a, 0xa8bd78], joint: 0xcfe08a, lo: 0x3f6b50, hi: 0xa9c27c }, bambooink: { stem: [0x2a2e30, 0x7c8280], joint: 0x1c1f20, lo: 0x1e2224, hi: 0x868b88 } };
function makeBamboo(kind: string, seed: number, far: boolean) {
  const B = BAMBOO[kind], r = rng(seed), parts: THREE.BufferGeometry[] = [], lv: number[] = [], ln: number[] = [], la: number[] = [], lu: number[] = [];
  for (let i = 0; i < 7; i++) {
    const a = r() * 6.28, d = r() * 0.9, x = Math.cos(a) * d, z = Math.sin(a) * d, H = 5.5 + r() * 2.8, L = (r() - 0.5) * 1.4, M = (r() - 0.5) * 1.4, pts = [V(x, -0.2, z), V(x + L * 0.15, H * 0.5, z + M * 0.15), V(x + L, H, z + M)];
    parts.push(tint(tube(pts, [0.075, 0.065, 0.02], { seg: far ? 5 : 12, rad: far ? 4 : 6 }), B.stem[0], B.stem[1])); const cv = new THREE.CatmullRomCurve3(pts);
    if (!far) for (let k = 1; k < 9; k++) { const p = cv.getPoint(k / 9.5); parts.push(tint(new THREE.CylinderGeometry(0.082, 0.082, 0.035, 6).translate(p.x, p.y, p.z), B.joint)); }
    for (let k = 0; k < (far ? 24 : 46); k++) {
      const p = cv.getPoint(0.38 + r() * 0.62), b = r() * 6.28, l = (0.32 + r() * 0.3) * (far ? 1.5 : 1), o = V(Math.cos(b), -0.35 - r() * 0.5, Math.sin(b)).normalize(), s = V(-o.z, 0, o.x).normalize().multiplyScalar(far ? 0.09 : 0.055); p.addScaledVector(o, r() * 0.5);
      const e = p.clone().addScaledVector(o, l), m1 = p.clone().addScaledVector(o, l * 0.35), A = 0.35 + (p.y / H) * 0.6;
      for (const q of [p, m1.clone().add(s), e, p, e, m1.clone().sub(s)]) { lv.push(q.x, q.y, q.z); ln.push(o.x * 0.5, 0.75, o.z * 0.5); la.push(A); lu.push(0.5, 0.5); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lv, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(ln, 3)); g.setAttribute('aAO', new THREE.Float32BufferAttribute(la, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2));
  matCache[kind] ??= keep(patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    key: 'bamboo', uniforms: { uLo: { value: new THREE.Color(B.lo) }, uHi: { value: new THREE.Color(B.hi) }, uSnow: { value: 0 }, uEm: { value: 0 } },
    vPars: 'attribute float aAO; varying float vAO;', vBegin: 'vAO=aAO; transformed.xz+=vec2(.7,-.3)*(vn2(wM[3].xz*.13+vec2(-uTime*.5,uTime*.2))*.5)*pow(max(transformed.y,0.)*.13,2.);',
    fPars: GLSL_FADE + LEAF_PARS, fColor: 'occFade(vWP);' + LEAF_SHADE, fNormal: 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;',
  }));
  return { wood: merge(parts), leaves: g, mat: matCache[kind], caster: null, both: true };
}

// ---------- 实例化播种 ----------
export interface Seedling { k: string; v: number; x: number; y: number; z: number; s: number; rot: number; far: boolean }
interface Model { parts: { g: THREE.BufferGeometry; m: THREE.Material; cast: boolean; recv: boolean }[]; caster: THREE.BufferGeometry | null }
const models = new Map<string, Model>();
/** 取某种草木的模型；几何跨场景缓存 */
function model(k: string, v: number, far: boolean): Model {
  const key = `${k}:${v}:${far ? 1 : 0}`, had = models.get(key); if (had) return had; let m: Model;
  if (STYLE[k] || BAMBOO[k]) { const t = BAMBOO[k] ? makeBamboo(k, 61 + v * 19, far) : makeTree(k, 1000 + v * 77 + k.length * 13, far), solo = BAMBOO[k] || !t.leaves; m = { parts: [{ g: t.wood, m: VC, cast: !!solo && !far, recv: !far }], caster: solo ? null : t.caster }; if (t.leaves) m.parts.push({ g: t.leaves, m: t.mat!, cast: !!solo && !far, recv: false }); }
  else m = { parts: SPECIES[k](v, far).map((p) => ({ cast: !far, recv: !far, ...p })), caster: null };
  for (const g of [...m.parts.map((p) => p.g), m.caster]) if (g) g.userData.keep = true; models.set(key, m); return m;
}
/** 远近两套模型的分界、小件的可见距离、投影的范围 */
const NEAR = 30, SMALL = 66, SHADE = 36, LOW = new Set(['bush', 'azalea', 'azaleaR', 'bush2', 'snowbush', 'glowbush', 'inkbush', 'emberbush']);
interface Lot { n: number; m: Float32Array; c: Float32Array; /** x, y, z, 半径 */ s: Float32Array; near: THREE.InstancedMesh[]; far: THREE.InstancedMesh[]; cast: THREE.InstancedMesh[]; d: number; cut: number; key: number }
const size = (g: THREE.BufferGeometry) => { if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere!.center.length() + g.boundingSphere!.radius; };
const fr = new THREE.Frustum(), pv = new THREE.Matrix4(), one = new THREE.Sphere();
/** 一处场景的草木：每种一组实例，镜头一动便重新挑选——视野外与太远的不画，近处用细模，远处用简模，脚边的才投影 */
export class Grove {
  private lots: Lot[] = []; private last = new THREE.Matrix4(); private foot = new THREE.Vector3(1e9, 0, 0); /** 只看远近的整块：草、花 */ patches: Patch[] = [];
  *build(root: THREE.Object3D, list: Seedling[]): Generator<void> {
    const bag = new Map<string, Seedling[]>(); for (const p of list) { const v = p.k === 'rock' || BAMBOO[p.k] || STYLE[p.k] ? p.v : p.v % 2, key = `${p.k}:${v}:${p.far ? 1 : 0}`; if (!bag.has(key)) bag.set(key, []); bag.get(key)!.push(p); }
    const q = new THREE.Quaternion(), up = V(0, 1, 0), t = new THREE.Matrix4();
    for (const [key, ps] of bag) {
      const [k, vs, f] = key.split(':'), v = +vs, only = f === '1', rock = k === 'rock', n = ps.length, small = LOW.has(k) || (!STYLE[k] && !BAMBOO[k]);
      const N = only ? null : model(k, v, false); yield; const F: Model | null = rock ? { parts: [{ g: PEBBLES[v], m: ROCK, cast: false, recv: true }], caster: null } : small ? null : model(k, v, true); yield;
      const L: Lot = { n, m: new Float32Array(n * 16), c: new Float32Array(n), s: new Float32Array(n * 4), near: [], far: [], cast: [], d: small && !rock ? SMALL : 1e9, cut: rock ? 22 : small ? 1e9 : NEAR, key: -1 }, R = Math.max(...(N ?? F)!.parts.map((p) => size(p.g)));
      ps.forEach((p, i) => { t.compose(V(p.x, p.y - 0.05, p.z), q.setFromAxisAngle(up, p.rot), V(p.s, p.s * (0.92 + ((p.rot * 7) % 1) * 0.2), p.s)); t.toArray(L.m, i * 16); L.c[i] = 0.88 + ((i * 37) % 10) * 0.025; L.s.set([p.x, p.y, p.z, R * p.s * 1.1 + 0.4], i * 4); });
      const make = (p: { g: THREE.BufferGeometry; m: THREE.Material; recv?: boolean }, tone: boolean) => { const im = new THREE.InstancedMesh(p.g, p.m, n); im.count = 0; im.visible = false; im.frustumCulled = false; im.receiveShadow = !!p.recv; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (tone) { im.setColorAt(0, new THREE.Color(1, 1, 1)); im.instanceColor!.setUsage(THREE.DynamicDrawUsage); } root.add(im); return im; };
      if (N) L.near = N.parts.map((p) => make(p, true)); if (F) L.far = F.parts.map((p) => make(p, true));
      // 投影件只在画阴影时现身，不占主画面
      if (N) { const g = N.caster ? [N.caster] : rock ? [STONES[v]] : N.parts.filter((p) => p.cast).map((p) => p.g); for (const c of g) { const im = make({ g: c, m: casterMat }, false); im.castShadow = true; im.onBeforeShadow = () => { im.count = im.userData.n ?? 0; }; im.onBeforeRender = () => { im.count = 0; }; L.cast.push(im); } }
      this.lots.push(L);
    }
  }
  /** 每帧画面之前调用。foot 为镜头所关注之处 */
  cull(cam: THREE.Camera, foot: THREE.Vector3) {
    pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const e = this.last.elements, o = pv.elements; let same = this.foot.distanceToSquared(foot) < 0.25; if (same) for (let i = 0; i < 16; i++) if (Math.abs(e[i] - o[i]) > 0.002 * (1 + Math.abs(e[i]))) { same = false; break; } if (same) return;
    this.last.copy(pv); this.foot.copy(foot); fr.setFromProjectionMatrix(pv); const { x: cx, y: cy, z: cz } = cam.getWorldPosition(one.center); const px = cx, py = cy, pz = cz;
    for (const p of this.patches) p.o.visible = Math.hypot(p.x - px, p.z - pz) - p.r < p.d;
    for (const L of this.lots) {
      const near: number[] = [], far: number[] = [], cast: number[] = [], S = L.s; let key = 0;
      for (let i = 0; i < L.n; i++) {
        const x = S[i * 4], y = S[i * 4 + 1], z = S[i * 4 + 2], R = S[i * 4 + 3]; if (L.cast.length && (x - foot.x) ** 2 + (z - foot.z) ** 2 < SHADE * SHADE) { cast.push(i); key = (Math.imul(key, 31) + i * 3 + 1) | 0; }
        const d = Math.sqrt((x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2); if (d - R > L.d) continue; one.center.set(x, y + R * 0.4, z); one.radius = R; if (!fr.intersectsSphere(one)) continue; if (d < L.cut && L.near.length || !L.far.length) { near.push(i); key = (Math.imul(key, 31) + i * 3 + 2) | 0; } else { far.push(i); key = (Math.imul(key, 31) + i * 3 + 3) | 0; }
      }
      if (key === L.key) continue; L.key = key; for (const [ms, ids] of [[L.near, near], [L.far, far], [L.cast, cast]] as const) for (const im of ms) {
        const n = ids.length, a = im.instanceMatrix.array as Float32Array, c = im.instanceColor?.array as Float32Array | undefined; im.visible = n > 0; im.count = n; im.userData.n = n; if (!n) continue; ids.forEach((id, k) => { a.set(L.m.subarray(id * 16, id * 16 + 16), k * 16); if (c) c[k * 3] = c[k * 3 + 1] = c[k * 3 + 2] = L.c[id]; });
        im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, n * 16); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) { im.instanceColor.clearUpdateRanges(); im.instanceColor.addUpdateRange(0, n * 3); im.instanceColor.needsUpdate = true; }
      }
    }
  }
}

// ---------- 远山 ----------
type PeakKind = Look['peak'];
const peakGeo = new Map<string, { g: THREE.BufferGeometry; at: (t: number, a: number) => THREE.Vector3 }>();
/** 单位山体(底半径与高都为真实尺寸的样板)，实例化时再缩放。karst 石峰、range 雪岭、slab 浮石 */
function peak(kind: PeakKind, v: number) {
  const key = kind + v, had = peakGeo.get(key); if (had) return had;
  const s = v * 3 + 1, r = rng(88 + v * 7), R = 7, H = 32, A = 68, B = 44, lean = (r() - 0.5) * R * 0.5;
  const at = (t: number, a: number) => {
    const ca = Math.cos(a), sa = Math.sin(a);
    if (kind === 'range') { // 尖脊：脊线分明，越高越收
      const ridge = 1 - Math.abs(noise3(ca * 1.6 + s, 2, sa * 1.6) * 2 - 1), y = t * H * 0.8, w = R * 3 * (1 - t) ** (1.08 + 0.5 * ridge) * (0.62 + 0.5 * ridge + 0.5 * (fbm(ca * 2.2 + s, y * 0.12, sa * 2.2, 4) - 0.5)), cr = (fbm(ca * w * 0.16 + s * 3, 1, sa * w * 0.16, 4) - 0.5) * 11 * Math.min(1, (1 - t) * 3.5); return V(lean * t * 2 + ca * w * 1.15, y - 1 + cr, sa * w * 0.85);
    }
    if (kind === 'slab') { // 浮石：上平下尖
      const k = 1 - t, n = fbm(ca * 1.5 + s * 5, t * 2.4, sa * 1.5, 4), w = t > 0.8 ? R * (0.9 + 0.3 * n) * Math.sqrt(Math.max(0, 1 - ((t - 0.8) / 0.2) ** 2.4)) : R * (0.5 + 0.8 * n) * (1 - (k * 1.25 - 0.25) ** 1.6) * (0.95 + 0.12 * Math.sin(t * 22 + n * 9)); return V(ca * w, t * H * 0.42, sa * w * 0.9);
    }
    const y = Math.min(1, t / 0.86) * H, dome = t > 0.86 ? Math.sqrt(Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2)) : 1;
    let rad = R * (1.16 - 0.42 * t) * (1 + 0.45 * Math.max(0, 0.16 - t) * 6); rad *= 0.74 + 0.62 * fbm(ca * 1.5 + s * 7, y * 0.028, sa * 1.5, 4);
    rad += (noise3(ca * 5 + s, y * 0.05, sa * 5) - 0.5) * R * 0.26 + (noise3(ca * 11 + s, y * 0.07, sa * 11) - 0.5) * R * 0.17 + (Math.floor(y * 0.22 + noise3(ca * 2, s, sa * 2) * 2) % 2) * R * 0.045;
    const top = t > 0.86 ? Math.sin(((t - 0.86) / 0.14) * 1.57) * R * 0.34 * (0.6 + 0.8 * noise3(ca + s, 4, sa)) : 0; return V(lean * t * t + ca * rad * dome, y + top - 1, sa * rad * dome * 0.85);
  };
  const pos: number[] = [], idx: number[] = [];
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const p = at(j / B, ((i % A) / A) * 6.2832); pos.push(p.x, p.y, p.z); if (j < B && i < A) { const a = j * (A + 1) + i, b = a + A + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.userData.keep = true; const o = { g, at }; peakGeo.set(key, o); return o;
}
/** 摆远山，返回峰顶与崖壁上的落树点。list: [x, z, 半径, 高, 底 y] */
export function buildPeaks(root: THREE.Object3D, kind: PeakKind, list: [number, number, number, number, number?][], trees: string[] = [], seed = 88): Seedling[] {
  if (kind === 'none') return []; const r = rng(seed), out: Seedling[] = [], bag: THREE.Matrix4[][] = [[], [], []], q = new THREE.Quaternion(), up = V(0, 1, 0);
  list.forEach(([x, z, R, H, y0 = 0], i) => {
    const v = i % 3, m = new THREE.Matrix4().compose(V(x, y0, z), q.setFromAxisAngle(up, r() * 6.283), V(R / 7, H / 32, R / 7)); bag[v].push(m); if (!trees.length) return; const { at } = peak(kind, v), sc = clamp(R / 6, 0.95, 1.7);
    const put = (t: number, a: number, s: number, dy = 0) => { const p = at(t, a).applyMatrix4(m); out.push({ k: trees[Math.floor(r() ** 1.5 * trees.length)], v: Math.floor(r() * 3), x: p.x, y: p.y - dy, z: p.z, s, rot: r() * 6.283, far: true }); };
    for (let k = 0; k < 5; k++) put(kind === 'slab' ? 0.97 : 0.93 + r() * 0.04, k * 1.26 + r(), sc * (0.85 + r() * 0.5), 0.4); if (kind === 'karst') for (let k = 0; k < 5; k++) put(0.24 + r() * 0.56, r() * 6.283, sc * (0.55 + r() * 0.4));
  });
  bag.forEach((l, v) => { if (!l.length) return; const im = new THREE.InstancedMesh(peak(kind, v).g, PEAK, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.frustumCulled = false; root.add(im); });
  return out;
}
