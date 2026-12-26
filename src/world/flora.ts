import * as THREE from 'three';
import { GLSL_FADE, fadeable, patch, rockMaterial } from '../render/shared';
import { V, canvasTex, merge, tint, tube } from '../render/geo';
import { clamp, fbm, noise3, rng } from '../core/noise';
import { ALTAR, GLADE, MEADOW, PAVILION, blockers, pathDist, riverW, riverZ, terrainH } from './layout';

type Kind = 'peach' | 'round' | 'pine' | 'maple' | 'bush' | 'azalea';
interface Blob { c: THREE.Vector3; r: number; sy: number }

const STYLE: Record<Kind, { lo: number; hi: number; tex: 'petal' | 'leaf' | 'needle'; card: number; dens: number }> = {
  peach: { lo: 0xb87a8c, hi: 0xf4d3d9, tex: 'petal', card: 0.66, dens: 46 },
  round: { lo: 0x3a6452, hi: 0x9db67c, tex: 'leaf', card: 0.66, dens: 42 },
  pine: { lo: 0x2a5450, hi: 0x6f9c82, tex: 'needle', card: 0.66, dens: 36 },
  maple: { lo: 0xa9694c, hi: 0xe3b68c, tex: 'leaf', card: 0.66, dens: 42 },
  bush: { lo: 0x436c55, hi: 0xa0b97e, tex: 'leaf', card: 0.46, dens: 40 },
  azalea: { lo: 0xb4778c, hi: 0xf0ccd6, tex: 'petal', card: 0.46, dens: 42 },
};

function leafTexture(kind: 'petal' | 'leaf' | 'needle') {
  const r = rng(kind.length * 31);
  return canvasTex(256, 256, (c) => {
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
  }, false);
}

/** 只进阴影贴图，不在画面里出现。 */
const casterMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
const texCache: Record<string, THREE.Texture> = {};
const matCache: Record<string, THREE.Material> = {};
const LEAF_SHADE = /* glsl */ `
  float gr=clamp(vAO,0.,1.); gr=gr*gr*(3.-2.*gr);
  diffuseColor.rgb*=mix(uLo,uHi,clamp(gr*.86+(vn3(vWP*.7)-.5)*.42,0.,1.));`;

function leafMat(kind: Kind) {
  const s = STYLE[kind];
  const map = (texCache[s.tex] ??= leafTexture(s.tex));
  return (matCache[kind] ??= patch(new THREE.MeshLambertMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide }), {
    key: 'leaf',
    uniforms: { uLo: { value: new THREE.Color(s.lo) }, uHi: { value: new THREE.Color(s.hi) } },
    vPars: 'attribute float aAO; varying float vAO;',
    vBegin: /* glsl */ `
      vAO=aAO;
      float gu=vn2(vWP.xz*.13+vec2(-uTime*.5,uTime*.18));
      vec3 wd=vec3(.75,.12,-.35)*(gu*.20+.045*sin(uTime*2.6+vWP.x*1.7+vWP.y*2.+vWP.z))*clamp((vWP.y-wM[3].y)*.35,0.,1.);
      vec2 bd=vWP.xz-uPlayer.xz; float bl=length(bd), br=smoothstep(1.5,.35,bl)*smoothstep(2.6,1.2,vWP.y-uPlayer.y)*smoothstep(-.1,.4,vWP.y-wM[3].y);
      wd.xz+=normalize(bd+1e-4)*br*(.28+.05*sin(uTime*17.+vWP.x*5.));
      transformed+=(transpose(mat3(wM))*wd)/dot(wM[1].xyz,wM[1].xyz);`,
    fPars: GLSL_FADE + 'uniform vec3 uLo; uniform vec3 uHi; varying float vAO;',
    fColor: 'occFade(vWP);' + LEAF_SHADE,
    fNormal: 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;',
    fEnd: `outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.92,.97,1.04)*mix(1.,.16,uNight),.42);
      outgoingLight+=diffuseColor.rgb*pow(max(dot(normalize(vWP-cameraPosition),uSun),0.),3.)*.55*(1.-uNight)*vAO;`,
  }));
}

/** 叶团：外层叶片面片 + 内层实心团，远看蓬松、近看有叶。 */
function foliage(kind: Kind, blobs: Blob[], seed: number, far: boolean) {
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

function makeTree(kind: Kind, seed: number, far = false) {
  const r = rng(seed), wood: THREE.BufferGeometry[] = [], blobs: Blob[] = [];
  const bark = kind === 'pine' ? [0x3a2419, 0x6b4229] : [0x2d1c18, 0x55382c];
  const limb = (pts: THREE.Vector3[], rad: number[], seg = 10) => wood.push(tint(tube(pts, rad, far ? { seg: Math.max(2, Math.round(seg / 3)), rad: 4 } : { seg: Math.max(3, Math.round(seg * 0.7)), rad: 6 }), bark[0], bark[1]));
  if (kind === 'bush' || kind === 'azalea') {
    for (let i = 0; i < 4; i++) { const a = r() * 6.28, d = i ? 0.45 : 0; blobs.push({ c: V(Math.cos(a) * d, 0.32 + r() * 0.12, Math.sin(a) * d), r: 0.5 + r() * 0.22, sy: 0.82 }); }
  } else if (kind === 'pine') {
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
    const wide = kind === 'peach' ? 1.25 : 1, H = kind === 'peach' ? 2.3 : 2.7 + r() * 0.7;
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
  const f = foliage(kind, blobs, seed + 99, far);
  // 投影用的简化体：树干加低面数叶团，避免上百万叶片再画一遍
  const caster = merge([...wood.map((g) => g.clone()), ...blobs.map((b) => new THREE.SphereGeometry(b.r * 0.94, 8, 5).scale(1, b.sy, 1).translate(b.c.x, b.c.y, b.c.z))]);
  return { wood: merge([...wood, ...f.cores]), leaves: f.leaves, mat: leafMat(kind), caster };
}

export function buildFlora(scene: THREE.Scene, peakTops: { p: THREE.Vector3; s: number; k: Kind }[]) {
  const r = rng(404), woodMat = fadeable(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const bag = new Map<string, THREE.Matrix4[]>();
  const taken: [number, number, number][] = [];
  const add = (k: Kind, x: number, z: number, s: number, y = terrainH(x, z), block = true, far = !block || Math.hypot(x, z) > 47) => {
    const key = `${k}:${Math.floor(r() * (k === 'bush' || k === 'azalea' ? 2 : 3))}:${far ? 1 : 0}`;
    if (!bag.has(key)) bag.set(key, []);
    bag.get(key)!.push(new THREE.Matrix4().compose(V(x, y - 0.05, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * 6.283), V(s, s * (0.92 + r() * 0.2), s)));
    if (block) { taken.push([x, z, s]); if (k !== 'bush' && k !== 'azalea') blockers.push({ x, z, r: 0.42 * s }); }
  };
  // 构图用的主树：桃花夹岸，松在高处
  const hero: [Kind, number, number, number][] = [
    ['peach', 8.0, 3.4, 1.0], ['peach', -4.5, -9.8, 1.15], ['peach', -19.5, -9.5, 1.3], ['peach', -10.5, 21, 1.2], ['peach', 24.5, 18.5, 1.2],
    ['round', 26, -10, 1.3], ['round', -20, 17, 1.3], ['pine', 16.5, -17.5, 1.15], ['pine', -3.5, -19, 1.2], ['pine', -25, -15, 1.3], ['maple', 27, 5, 1.2],
  ];
  hero.forEach(([k, x, z, s]) => add(k, x, z, s));
  const ok = (x: number, z: number, gap: number) =>
    terrainH(x, z) > 0.7 && pathDist(x, z) > 3.2 + gap * 0.4 && Math.hypot(x - ALTAR.x, z - ALTAR.z) > ALTAR.r + 3.5 && Math.hypot(x - MEADOW.x, z - MEADOW.z) > MEADOW.r + 2 && Math.hypot(x - GLADE.x, z - GLADE.z) > GLADE.r + 2 &&
    Math.hypot(x - PAVILION.x, z - PAVILION.z) > PAVILION.r + 2 && Math.abs(z - riverZ(x)) - riverW(x) > 0.8 &&
    !taken.some(([a, b, s]) => Math.hypot(a - x, b - z) < gap * (0.6 + 0.4 * s));
  for (let i = 0; i < 900; i++) {
    const a = r() * 6.283, d = 13 + Math.sqrt(r()) * 46, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.95 - 2;
    // 主角身后的镜头区保持通透
    if (z > 8 && Math.abs(x - 7) < 16) continue;
    if (d < 26 || !ok(x, z, d < 38 ? 7.2 : 5)) continue;
    const n = noise3(x * 0.07, 6, z * 0.07);
    add(n > 0.66 ? 'peach' : n < 0.17 ? 'maple' : z < -16 && r() < 0.6 ? 'pine' : 'round', x, z, 0.95 + r() * 0.6);
  }
  for (let i = 0; i < 150; i++) {
    const a = r() * 6.283, d = 9 + Math.sqrt(r()) * 33, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (ok(x, z, 2.6)) add(noise3(x * 0.15, 2, z * 0.15) > 0.6 ? 'azalea' : 'bush', x, z, 0.6 + r() * 0.5);
  }
  peakTops.forEach((t) => add(t.k, t.p.x, t.p.z, t.s, t.p.y, false));

  for (const [key, ms] of bag) {
    const [k, v, fr] = key.split(':'), far = fr === '1', t = makeTree(k as Kind, 1000 + Number(v) * 77 + k.length * 13, far);
    for (const [g, mat, leaf] of [[t.wood, woodMat, false], [t.leaves, t.mat, true]] as const) {
      const im = new THREE.InstancedMesh(g, mat, ms.length);
      ms.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color().setScalar(0.88 + ((i * 37) % 10) * 0.025)); });
      im.receiveShadow = !leaf && !far; im.frustumCulled = false;
      scene.add(im);
    }
    if (!far) {
      const sh = new THREE.InstancedMesh(t.caster, casterMat, ms.length);
      ms.forEach((m, i) => sh.setMatrixAt(i, m));
      sh.castShadow = true; sh.frustumCulled = false;
      scene.add(sh);
    }
  }
  buildBamboo(scene);
}

function buildBamboo(scene: THREE.Scene) {
  const r = rng(61), parts: THREE.BufferGeometry[] = [], lv: number[] = [], ln: number[] = [], la: number[] = [], lu: number[] = [];
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.28, d = r() * 0.9, x = Math.cos(a) * d, z = Math.sin(a) * d, H = 5.5 + r() * 2.6, L = (r() - 0.5) * 1.4, M = (r() - 0.5) * 1.4;
    const pts = [V(x, -0.2, z), V(x + L * 0.15, H * 0.5, z + M * 0.15), V(x + L, H, z + M)];
    parts.push(tint(tube(pts, [0.075, 0.065, 0.02], { seg: 12, rad: 6 }), 0x5c8a5a, 0xa8bd78));
    const cv = new THREE.CatmullRomCurve3(pts);
    for (let k = 1; k < 9; k++) { const p = cv.getPoint(k / 9.5); parts.push(tint(new THREE.CylinderGeometry(0.082, 0.082, 0.035, 6).translate(p.x, p.y, p.z), 0xcfe08a)); }
    for (let k = 0; k < 46; k++) {
      const p = cv.getPoint(0.38 + r() * 0.62), b = r() * 6.28, l = 0.32 + r() * 0.3, o = V(Math.cos(b), -0.35 - r() * 0.5, Math.sin(b)).normalize(), s = V(-o.z, 0, o.x).normalize().multiplyScalar(0.055);
      p.addScaledVector(o, r() * 0.5);
      const e = p.clone().addScaledVector(o, l), m1 = p.clone().addScaledVector(o, l * 0.35);
      const A = 0.35 + (p.y / H) * 0.6;
      for (const q of [p, m1.clone().add(s), e, p, e, m1.clone().sub(s)]) { lv.push(q.x, q.y, q.z); ln.push(o.x * 0.5, 0.75, o.z * 0.5); la.push(A); lu.push(0.5, 0.5); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(lv, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(ln, 3));
  g.setAttribute('aAO', new THREE.Float32BufferAttribute(la, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2));
  const ms: THREE.Matrix4[] = [];
  for (let i = 0; i < 400 && ms.length < 24; i++) {
    const west = r() < 0.65, x = (west ? -29 : 32) + (r() - 0.5) * 12, z = (west ? 13 : -10) + (r() - 0.5) * 15;
    if (terrainH(x, z) < 0.8 || Math.abs(z - riverZ(x)) - riverW(x) < 1 || blockers.some((b) => Math.hypot(b.x - x, b.z - z) < 1.6)) continue;
    const s = 0.8 + r() * 0.45;
    ms.push(new THREE.Matrix4().compose(V(x, terrainH(x, z), z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * 6.28), V(s, s, s)));
    blockers.push({ x, z, r: 0.9 });
  }
  const lm = patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), {
    key: 'bamboo', uniforms: { uLo: { value: new THREE.Color(0x3f6b50) }, uHi: { value: new THREE.Color(0xa9c27c) } },
    vPars: 'attribute float aAO; varying float vAO;',
    vBegin: 'vAO=aAO; transformed.xz+=vec2(.7,-.3)*(vn2(wM[3].xz*.13+vec2(-uTime*.5,uTime*.2))*.5)*pow(max(transformed.y,0.)*.13,2.);',
    fPars: GLSL_FADE + 'uniform vec3 uLo; uniform vec3 uHi; varying float vAO;', fColor: 'occFade(vWP);' + LEAF_SHADE,
    fNormal: 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;',
  });
  for (const [geo, mat] of [[merge(parts), fadeable(new THREE.MeshLambertMaterial({ vertexColors: true }))], [g, lm]] as const) {
    const im = new THREE.InstancedMesh(geo, mat, ms.length);
    ms.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
    scene.add(im);
  }
}

/** 喀斯特石峰。返回峰顶与崖壁上的落树点。 */
export function buildPeaks(scene: THREE.Scene) {
  const tops: { p: THREE.Vector3; s: number; k: Kind }[] = [], mat = rockMaterial(0.02), r = rng(88);
  const peaks: [number, number, number, number][] = [
    [-27, -58, 6.2, 25], [-15, -70, 5.6, 33], [24, -62, 6, 27], [36, -70, 7, 36], [-46, -56, 8, 30], [-62, -34, 9, 27],
    [58, -40, 9, 26], [-36, -104, 10, 46], [3, -118, 9, 34], [15, -112, 8, 42], [52, -104, 11, 50], [-74, -80, 12, 44], [84, -74, 12, 40], [-72, 6, 10, 24], [72, 8, 10, 22],
  ];
  peaks.forEach(([px, pz, R, H], s) => {
    const A = 84, B = 52, pos: number[] = [], idx: number[] = [], lean = (r() - 0.5) * R * 0.5;
    const at = (t: number, a: number) => {
      const ca = Math.cos(a), sa = Math.sin(a), y = Math.min(1, t / 0.86) * H;
      const dome = t > 0.86 ? Math.sqrt(Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2)) : 1;
      let rad = R * (1.16 - 0.42 * t) * (1 + 0.45 * Math.max(0, 0.16 - t) * 6);
      rad *= 0.74 + 0.62 * fbm(ca * 1.5 + s * 7, y * 0.028, sa * 1.5, 4);
      rad += (noise3(ca * 5 + s, y * 0.05, sa * 5) - 0.5) * R * 0.26 + (noise3(ca * 11 + s, y * 0.07, sa * 11) - 0.5) * R * 0.17 + (Math.floor(y * 0.22 + noise3(ca * 2, s, sa * 2) * 2) % 2) * R * 0.045;
      const top = t > 0.86 ? Math.sin(((t - 0.86) / 0.14) * 1.57) * R * 0.34 * (0.6 + 0.8 * noise3(ca + s, 4, sa)) : 0;
      return V(px + lean * t * t + ca * rad * dome, y + top - 1, pz + sa * rad * dome * 0.85);
    };
    for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const p = at(j / B, ((i % A) / A) * 6.2832); pos.push(p.x, p.y, p.z); if (j < B && i < A) { const a = j * (A + 1) + i, b = a + A + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = false;
    scene.add(m);
    const sc = clamp(R / 6, 0.95, 1.7);
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + r(), p = at(0.93 + r() * 0.04, a); tops.push({ p: p.setY(p.y - 0.4), s: sc * (0.85 + r() * 0.5), k: r() < 0.24 ? 'peach' : r() < 0.55 ? 'pine' : 'round' }); }
    for (let i = 0; i < 7; i++) { const a = 0.1 + r() * 2.95, p = at(0.2 + r() * 0.6, a); tops.push({ p, s: sc * (0.55 + r() * 0.4), k: r() < 0.3 ? 'pine' : 'round' }); }
  });
  return tops;
}
