import * as THREE from 'three';
import { GLSL_FADE, patch } from '../render/shared';
import { V, box, canvasTex, merge, tint, tube } from '../render/geo';
import { lerp } from '../core/noise';
import { spanY, type Pad, type Site, type Span } from './site';
import { branchCoral, jag, shard } from './species';
import { BEAM, CLOTH, CRY, FALL, GLOW, ROCKF, ROOF, UNDER, VC, keep } from './mats';
import { terrainH } from './layout';

/** 元件库：亭塔石像、残船鲸骨、丹炉浑仪…… 各元件把几何投进同一只「袋」，按材质并成少数几个网格。 */
export interface Theme { col: number; colD: number; roof: [number, number]; trim: number; gold: number; stone: number; stoneD: number; wood: number; deco: number; lamp: [number, number, number] }
const BASE: Theme = { col: 0x9c4a3c, colD: 0x74352b, roof: [0x6f9c98, 0x46696c], trim: 0x46696c, gold: 0xc9a660, stone: 0xb4b1a4, stoneD: 0x8b8a80, wood: 0x6b4e3a, deco: 0x1f8a6a, lamp: [1.7, 0.8, 0.32] };
export const THEME: Record<string, Partial<Theme>> = {
  bamboo: { col: 0x6d5a40, colD: 0x54452f, roof: [0x7a8a7c, 0x55665c], trim: 0x55665c }, maple: { roof: [0x8a7a72, 0x5e504a], trim: 0x5e504a, stone: 0xb8ab9a, stoneD: 0x8f8274 }, lotus: { roof: [0x5c8488, 0x3c5a60] },
  snow: { stone: 0xc2c6ca, stoneD: 0x959ba2, roof: [0x6c7c88, 0x4a5864], trim: 0x4a5864, col: 0x8c3f36 }, plum: { col: 0xa03a34, roof: [0x62666e, 0x44484f], trim: 0x44484f, stone: 0xb8b6bc, stoneD: 0x8c8a94 }, ice: { stone: 0xb0ccd8, stoneD: 0x7898ac, col: 0x5c88a4, colD: 0x456c86, roof: [0x74a0b4, 0x4c7488], trim: 0x4c7488, gold: 0xc8e4ec, lamp: [0.5, 1.3, 1.6] },
  summit: { col: 0xa8483a, roof: [0xe2b45e, 0xb8883c], trim: 0xc8983e, gold: 0xf0c868, stone: 0xd2c8b2, stoneD: 0xaa9e88 },
  coral: { stone: 0xb0bcb0, stoneD: 0x80948e, col: 0x6c8c8c, lamp: [0.9, 1.5, 1.4] }, isles: { stone: 0xb0aec4, stoneD: 0x8a88a4, col: 0x7c4a68, roof: [0x5e7ca4, 0x44587e], trim: 0x44587e, lamp: [0.6, 1.4, 1.4] }, wreck: { stone: 0xa4acaa, stoneD: 0x7c8688, wood: 0xaa977e, lamp: [0.45, 1.4, 1.1] }, whale: { stone: 0xa0b0b8, stoneD: 0x708490, lamp: [0.5, 1.3, 1.5] },
  ink: { col: 0x3c4042, colD: 0x2a2d2f, roof: [0x6e7274, 0x34383a], trim: 0x2c3032, gold: 0x8c8f8c, stone: 0xb4b4ae, stoneD: 0x7c7f7d, wood: 0x44484a, deco: 0x5c6062, lamp: [0.86, 0.2, 0.12] }, ruin: { stone: 0xc0b498, stoneD: 0x948870, col: 0x8f4c3a, roof: [0x9a8464, 0x6c5a44], trim: 0x6c5a44, wood: 0x6c5644 },
  ember: { stone: 0x7c6c68, stoneD: 0x544846, col: 0x6c2c24, colD: 0x481c18, roof: [0x5c4444, 0x382828], trim: 0x382828, gold: 0xc88c48, wood: 0x40302c, lamp: [2.0, 0.8, 0.3] }, void: { stone: 0xd0d0e2, stoneD: 0x9c9cc0, col: 0x6c62a0, colD: 0x4c4478, roof: [0x7c74b8, 0x504a88], trim: 0x504a88, gold: 0xe8d8a0, lamp: [1.1, 1.0, 1.7] },
};
export const themeOf = (look: string): Theme => ({ ...BASE, ...THEME[look] });

// ---------- 火焰、宫灯 ----------
const FIRE = keep(patch(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexColors: true, fog: false }), {
  key: 'fire', vPars: 'varying vec2 vU;', vBegin: 'vU=uv;', fPars: 'varying vec2 vU;' + GLSL_FADE,
  fColor: 'occFade(vWP); float fy=vU.y, n=vn2(vec2(vU.x*4.+vWP.x,vU.y*3.-uTime*2.4))*.6+vn2(vec2(vU.x*9.,vU.y*7.-uTime*4.))*.4, wx=abs(vU.x-.5+(n-.5)*.3*fy)*2., f=smoothstep(1.-fy*.95,.25*(1.-fy),wx)*smoothstep(1.,.45,fy+(n-.5)*.7)*smoothstep(0.,.08,fy); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.5,1.25,.8),smoothstep(.55,.95,f*(1.1-fy))); diffuseColor.a=f;',
}));
const flame = (x: number, y: number, z: number, w: number, h: number, c = 0xff7a30) => [0, 1, 2].map((i) => tint(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0).rotateY(i * 1.047).translate(x, y, z), c));
const lampTex = canvasTex(128, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 64); for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(120,10,0,.5)'; c.fillRect(i * 10.67, 0, 1.6, 64); } });
const HANG = 'float ha=.06*sin(uTime*1.3+wM[3].x*3.)+.16*smoothstep(1.7,.4,length(wM[3].xz-uPlayer.xz))*sin(uTime*6.); transformed.xy+=vec2(-transformed.y*ha,0.); transformed.z+=transformed.y*.04*cos(uTime*1.1+wM[3].z);';
const LAMP = keep(patch(new THREE.MeshBasicMaterial({ map: lampTex, toneMapped: false }), { key: 'lamp', vBegin: HANG, fPars: GLSL_FADE + 'uniform float uDusk;', fColor: 'occFade(vWP); diffuseColor.rgb*=1.+uDusk*1.3;' })), LAMPT = keep(patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'lampt', vBegin: HANG, fPars: GLSL_FADE, fColor: 'occFade(vWP);' }));
const lampGeo = new THREE.LatheGeometry([[0.1, -0.2], [0.2, -0.15], [0.25, 0], [0.2, 0.15], [0.1, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 16).translate(0, -0.52, 0);
const lampTrim = merge([
  tint(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12).translate(0, 0.22, 0), 0xc9a660), tint(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12).translate(0, -0.22, 0), 0xc9a660), tint(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 4).translate(0, 0.38, 0), 0x3a2016), tint(new THREE.CylinderGeometry(0.035, 0.05, 0.26, 7).translate(0, -0.38, 0), 0xb8402c),
]).translate(0, -0.52, 0); lampGeo.userData.keep = lampTrim.userData.keep = true;

export class Bag {
  private slots = new Map<THREE.Material, Map<number, THREE.BufferGeometry[]>>(); private cell = 0; private m = new THREE.Matrix4(); private lan: { m: THREE.Matrix4; c: THREE.Color }[] = []; private s = 1;
  /** 可点亮周围的灯位 */ lights: { p: THREE.Vector3; c: number; d: number }[] = [];
  /** 自转部件 */ spins: { o: THREE.Object3D; ax: THREE.Vector3; w: number }[] = [];
  constructor(public T: Theme, public r: () => number, public glow = 1) {}
  /** 之后的几何都落在这一处；按四十八米一格分别成块，视野外的整块不画 */
  at(x: number, y: number, z: number, rot = 0, s = 1) { this.s = s; this.cell = Math.floor((x + 192) / 48) * 8 + Math.floor((z + 192) / 48); this.m.compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), rot), V(s, s, s)); return this; }
  add(mat: THREE.Material, ...g: THREE.BufferGeometry[]) { let m = this.slots.get(mat); if (!m) this.slots.set(mat, (m = new Map())); let a = m.get(this.cell); if (!a) m.set(this.cell, (a = [])); for (const q of g) a.push(q.applyMatrix4(this.m)); return this; }
  vc(...g: THREE.BufferGeometry[]) { return this.add(VC, ...g); }
  lantern(x: number, y: number, z: number, s = 1, c: [number, number, number] = this.T.lamp) { const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion(), V(s, s, s)).premultiply(this.m); this.lan.push({ m, c: new THREE.Color(...c).multiplyScalar(0.42 + 0.62 * this.glow) }); this.light(x, y - 0.5, z, 0xffb36a, 10); }
  /** 只挂灯笼，不算灯位 */
  hang(m: THREE.Matrix4) { this.lan.push({ m, c: new THREE.Color(...this.T.lamp).multiplyScalar(0.42 + 0.62 * this.glow) }); }
  light(x: number, y: number, z: number, c = 0xffb36a, d = 10) { this.lights.push({ p: V(x, y, z).applyMatrix4(this.m), c: this.T.lamp[2] > this.T.lamp[0] ? 0x8fe8f0 : c, d: d * this.s }); }
  spin(geos: THREE.BufferGeometry[], mat: THREE.Material, p: THREE.Vector3, tilt: THREE.Euler, w: number) { const o = new THREE.Group(), q = new THREE.Mesh(merge(geos), mat), t = new THREE.Group(); q.castShadow = true; t.add(q); t.rotation.copy(tilt); o.add(t); o.position.copy(p).applyMatrix4(this.m); o.scale.setScalar(this.s); this.spins.push({ o: q, ax: V(0, 1, 0), w }); this.extra.push(o); }
  private extra: THREE.Object3D[] = [];
  *flush(root: THREE.Object3D): Generator<void> {
    for (const [mat, m] of this.slots) for (const g of m.values()) { const me = new THREE.Mesh(merge(g), mat), clear = (mat as THREE.MeshBasicMaterial).transparent || mat === GLOW; me.geometry.computeBoundingSphere(); me.castShadow = !clear && mat !== UNDER; me.receiveShadow = !clear; root.add(me); yield; }
    if (this.lan.length) for (const [g, mat, k] of [[lampGeo, LAMP, 0], [lampTrim, LAMPT, 1]] as const) { const im = new THREE.InstancedMesh(g, mat, this.lan.length), w = new THREE.Color(1, 1, 1); this.lan.forEach((l, i) => { im.setMatrixAt(i, l.m); im.setColorAt(i, k ? w : l.c); }); im.computeBoundingSphere(); root.add(im); }
    for (const o of this.extra) root.add(o);
  }
}

// ---------- 屋顶 ----------
/** 飞檐屋顶：每面由两个檐角与两个脊点撑起，屋面内凹、檐角起翘。 */
export function roof(b: Bag, corners: THREE.Vector3[], tops: THREE.Vector3[], lift: number, sag = 1.55, fine = 1) {
  const T = b.T, n = corners.length, tile = new THREE.Color(T.roof[0]);
  const pt = (i: number, u: number, v: number) => {
    const A = corners[i], B = corners[(i + 1) % n], tA = tops[i], tB = tops[(i + 1) % n], s = (u + 1) / 2, e = A.clone().lerp(B, s), t = tA.clone().lerp(tB, s), w = Math.abs(u) ** 3.2 * (1 - v) ** 2, out = e.clone().sub(t).setY(0).normalize(), p = e.clone().lerp(t, v); p.y = e.y + (t.y - e.y) * v ** sag + lift * w; return p.addScaledVector(out, w * lift * 0.55);
  };
  for (let i = 0; i < n; i++) {
    const U = Math.round(18 * fine), W = Math.round(10 * fine), pos: number[] = [], uv: number[] = [], idx: number[] = [], len = corners[i].distanceTo(corners[(i + 1) % n]), slope = corners[i].distanceTo(tops[i]);
    for (let a = 0; a <= W; a++) for (let k = 0; k <= U; k++) { const v = a / W, u = (k / U) * 2 - 1, p = pt(i, u, v), A = pt(i, -1, v), B = pt(i, 1, v); pos.push(p.x, p.y, p.z); uv.push(((u * A.distanceTo(B)) / 2) / 0.3, v * slope); if (a < W && k < U) { const q = a * (U + 1) + k; idx.push(q, q + 1, q + U + 1, q + 1, q + U + 2, q + U + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    if (g.attributes.normal.getY(U * 3) < 0) { for (let k = 0; k < idx.length; k += 3) [idx[k], idx[k + 1]] = [idx[k + 1], idx[k]]; g.setIndex(idx); g.computeVertexNormals(); }
    b.add(ROOF, tint(g.clone(), tile)); b.add(UNDER, g.translate(0, -0.09, 0));
    const eave: THREE.Vector3[] = []; for (let k = 0; k <= 10; k++) eave.push(pt(i, (k / 10) * 2 - 1, 0).add(V(0, -0.03, 0))); b.vc(tint(tube(eave, [0.055, 0.055], { seg: Math.round(20 * fine), rad: 5 }), T.gold));
    if (fine >= 1) for (let k = 0; k < len / 0.3; k++) { const p = pt(i, ((k + 0.5) / (len / 0.3)) * 2 - 1, 0); b.vc(tint(new THREE.SphereGeometry(0.062, 5, 4).translate(p.x, p.y + 0.03, p.z), T.roof[0])); }
    const rid: THREE.Vector3[] = []; for (let a = 0; a <= 8; a++) rid.push(pt(i, -1, 1 - a / 8).add(V(0, 0.07, 0))); const e = rid[8], d = e.clone().sub(rid[7]).setY(0).normalize(); rid.push(e.clone().addScaledVector(d, 0.2).add(V(0, 0.16, 0)));
    b.vc(tint(tube(rid, [0.09, 0.09, 0.085, 0.04], { seg: Math.round(18 * fine), rad: 6 }), T.roof[1])); const tip = rid[9]; b.vc(tint(new THREE.SphereGeometry(0.075, 6, 5).translate(tip.x, tip.y, tip.z), T.gold));
  }
}
/** 四坡或歇山式屋顶：半宽 w、半深 d */
const hall = (b: Bag, w: number, d: number, y: number, h: number, lift: number, x = 0, z = 0, fine = 1) => {
  const c = [V(x - w, y, z + d), V(x + w, y, z + d), V(x + w, y, z - d), V(x - w, y, z - d)], k = Math.max(0.05, w - d * 0.75), t = [V(x - k, y + h, z), V(x + k, y + h, z), V(x + k, y + h, z), V(x - k, y + h, z)]; roof(b, c, t, lift, 1.4, fine);
  b.vc(tint(tube([V(x - k - 0.25, y + h + 0.22, z), V(x - k * 0.6, y + h + 0.06, z), V(x + k * 0.6, y + h + 0.06, z), V(x + k + 0.25, y + h + 0.22, z)], [0.11, 0.11], { seg: 14, rad: 7 }), b.T.trim, b.T.gold));
};
const cyl = (r0: number, r1: number, h: number, x: number, y: number, z: number, c: number, n = 14, c1 = c) => tint(new THREE.CylinderGeometry(r0, r1, h, n).translate(x, y + h / 2, z), c, c1);
const orb = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1, c1 = c) => tint(new THREE.SphereGeometry(r, 12, 9).scale(sx, sy, sz).translate(x, y, z), c, c1);
const lathe = (p: [number, number][], c0: number, c1 = c0, n = 22) => tint(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n), c0, c1);
const bx = (w: number, h: number, d: number, x: number, y: number, z: number, c: number, c1 = c, ry = 0) => tint(box(w, h, d, x, y, z, 0).applyMatrix4(ry ? new THREE.Matrix4().makeRotationY(ry) : new THREE.Matrix4()), c, c1);
const poly = (n: number, R: number, y: number, o = 0) => Array.from({ length: n }, (_, i) => V(Math.cos((i / n) * 6.2832 + o) * R, y, Math.sin((i / n) * 6.2832 + o) * R));
const FINIAL: [number, number][] = [[0.0, 0.95], [0.05, 0.8], [0.17, 0.62], [0.2, 0.5], [0.1, 0.36], [0.24, 0.24], [0.3, 0.12], [0.22, 0], [0.34, -0.2]];

/** 六角亭 */
function pavilion(b: Bag, table = true) {
  const T = b.T, N = 6, y0 = 0.3, o = 0.26;
  b.vc(tint(new THREE.CylinderGeometry(3.98, 4.3, 1.6, N).rotateY(-o + Math.PI / 2).translate(0, y0 - 0.86, 0), T.stoneD, T.stone), tint(new THREE.CylinderGeometry(4.1, 4.1, 0.12, N).rotateY(-o + Math.PI / 2).translate(0, y0 - 0.06, 0), T.stone));
  const c = poly(N, 3, y0, o);
  c.forEach((a, i) => {
    const q = c[(i + 1) % N], m = a.clone().add(q).multiplyScalar(0.5), L = a.distanceTo(q), ry = -Math.atan2(q.z - a.z, q.x - a.x); b.vc(cyl(0.15, 0.17, 3.1, a.x, y0, a.z, T.col), cyl(0.24, 0.29, 0.18, a.x, y0, a.z, T.stone));
    b.add(BEAM, tint(box(L, 0.3, 0.16).rotateY(ry).translate(m.x, y0 + 3.0, m.z), T === undefined ? 0 : b.T.col === 0x3c4042 ? 0x9a9d9b : 0xffffff)); b.vc(tint(box(L, 0.07, 0.1).rotateY(ry).translate(m.x, y0 + 2.45, m.z), T.colD)); for (let k = 1; k < 8; k++) { const p = a.clone().lerp(q, k / 8); b.vc(tint(box(0.035, 0.4, 0.05).rotateY(ry).translate(p.x, y0 + 2.65, p.z), T.colD)); }
    for (const [p, s] of [[a, 1], [q, -1]] as const) b.vc(tint(box(0.42, 0.13, 0.07).translate(s * 0.32, 0, 0).rotateY(ry).translate(p.x, y0 + 2.36, p.z), T.deco));
    if (i !== 1) { b.vc(tint(box(L - 0.3, 0.08, 0.42).rotateY(ry).translate(m.x, y0 + 0.5, m.z), T.wood), tint(box(L - 0.3, 0.07, 0.07).rotateY(ry).translate(m.x * 1.07, y0 + 0.98, m.z * 1.07), T.col)); for (let k = 1; k < 9; k++) { const p = a.clone().lerp(q, k / 9); b.vc(tint(box(0.04, 0.95, 0.04).rotateY(ry).translate(p.x * 1.05, y0 + 0.5, p.z * 1.05), T.col)); } }
  });
  if (table) b.vc(cyl(0.62, 0.55, 0.12, 0, y0 + 0.66, 0, T.stone, 18), cyl(0.2, 0.28, 0.66, 0, y0, 0, T.stoneD)); for (let i = 0; i < 4; i++) b.vc(cyl(0.22, 0.2, 0.42, Math.cos(i * 1.57) * 1.15, y0, Math.sin(i * 1.57) * 1.15, T.stone));
  roof(b, poly(N, 4.35, y0 + 3.05, o), poly(N, 0, y0 + 5.75), 0.85, 1.6); b.vc(lathe(FINIAL, T.gold).translate(0, y0 + 5.75, 0)); poly(N, 4.05, y0 + 3.36, o).forEach((p) => b.lantern(p.x, p.y, p.z, 0.95));
}
/** 茅亭 */
function thatch(b: Bag, bamboo = false, table = true) {
  const T = b.T, y0 = 0.3, R = bamboo ? 2.3 : 1.9, wood = bamboo ? 0x9aa468 : T.wood, straw: [number, number] = [0x8c7448, 0xc8ae76]; b.vc(tint(new THREE.CylinderGeometry(R + 0.7, R + 0.9, 0.9, 20).translate(0, y0 - 0.45, 0), T.stoneD, bamboo ? 0xa89468 : T.stone));
  poly(4, R, y0, 0.785).forEach((p) => { b.vc(cyl(0.09, 0.11, 2.6, p.x, y0, p.z, wood, 8)); if (bamboo) for (let k = 1; k < 5; k++) b.vc(cyl(0.115, 0.115, 0.05, p.x, y0 + k * 0.5, p.z, 0xc8cc8c, 8)); });
  poly(4, R, y0 + 2.5, 0.785).forEach((p, i, a) => { const q = a[(i + 1) % 4]; b.vc(tint(tube([p, q], [0.07, 0.07], { seg: 2, rad: 6 }), wood)); if (i !== 0) for (const h of [0.45, 0.85]) b.vc(tint(tube([p.clone().setY(y0 + h), q.clone().setY(y0 + h)], [0.05, 0.05], { seg: 2, rad: 6 }), wood)); });
  for (let k = 0; k < 4; k++) { const r0 = (R + 1.15) * (1 - k * 0.24), y = y0 + 2.42 + k * 0.52; b.vc(tint(new THREE.CylinderGeometry(r0 * 0.6, r0, 0.62, bamboo ? 4 : 18, 1).rotateY(bamboo ? 0.785 : 0).translate(0, y + 0.3, 0), straw[0], straw[1])); } b.vc(tint(new THREE.ConeGeometry(0.6, 0.9, bamboo ? 4 : 14).rotateY(bamboo ? 0.785 : 0).translate(0, y0 + 4.75, 0), straw[0], straw[1]), orb(0.14, 0, y0 + 5.2, 0, T.gold));
  if (table) b.vc(cyl(0.5, 0.42, 0.1, 0, y0 + 0.55, 0, T.stone, 14), cyl(0.16, 0.2, 0.55, 0, y0, 0, T.stoneD, 8)); b.lantern(0, y0 + 2.75, 0, 0.85);
}
/** 飞瀑：叠石之间垂下水帘 */
function waterfall(b: Bag) {
  const r = b.r; for (const [x, y, z, s, h] of [[-2.7, 1.6, -0.8, 2.1, 1.7], [2.7, 1.5, -0.7, 2.0, 1.6], [0, 2.4, -2.4, 2.6, 1.5], [-3.6, 0.5, 0.8, 1.3, 1], [3.5, 0.4, 1.0, 1.2, 1], [-1.6, 4.6, -1.8, 1.3, 1.1], [1.7, 4.8, -1.7, 1.2, 1.1]]) b.add(ROCKF, jag(r() * 90, s, h, 0xffffff, 0xffffff).translate(x, y, z));
  for (const [x, w, y0, y1, z] of [[0, 1.9, 0.1, 5.3, 0.1], [-0.55, 0.7, 0.1, 5.7, 0.3], [0.75, 0.55, 0.1, 5.0, 0.35]]) { const g = new THREE.PlaneGeometry(w, y1 - y0, 6, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + (y1 - y0) / 2) / (y1 - y0); p.setZ(i, z - t * t * 1.5 + Math.sin(p.getX(i) * 4) * 0.06); p.setX(i, p.getX(i) * (1.15 - t * 0.3) + x); p.setY(i, y0 + t * (y1 - y0)); } b.add(FALL, tint(g, 0xbcdce0)); }
  b.vc(cyl(2.5, 2.7, 0.14, 0, -0.02, 1.1, 0x9fc8c8, 20)); for (let i = 0; i < 9; i++) { const a = i * 0.7; b.add(ROCKF, jag(i * 7 + 3, 0.42 + r() * 0.3, 0.7, 0xffffff, 0xffffff).translate(Math.cos(a) * 2.7, 0.1, 1.1 + Math.sin(a) * 2.7)); }
}
/** 磨崖石佛 */
function buddha(b: Bag) {
  const r = b.r, c = b.T.stone, d = b.T.stoneD; for (const [x, y, z, s, h] of [[0, 2.2, -1.9, 3.1, 1.35], [-2.5, 1.3, -1.2, 1.8, 1.4], [2.6, 1.2, -1.2, 1.7, 1.3]]) b.add(ROCKF, jag(r() * 90, s, h, 0xffffff, 0xffffff).translate(x, y, z));
  b.vc(tint(new THREE.TorusGeometry(1.25, 0.12, 8, 30).translate(0, 3.7, -0.05), d, c), tint(new THREE.CylinderGeometry(1.2, 1.2, 0.1, 30).rotateX(Math.PI / 2).translate(0, 3.7, -0.15), d));
  b.vc(orb(0.62, 0, 3.6, 0.35, c, 0.92, 1.1, 0.9, c), orb(0.34, 0, 4.25, 0.28, d, 1, 0.8, 1), orb(1.05, 0, 2.2, 0.15, c, 1, 1.15, 0.72, c), orb(0.36, -1.0, 2.55, 0.2, c, 1, 1.2, 0.9), orb(0.36, 1.0, 2.55, 0.2, c, 1, 1.2, 0.9), tint(new THREE.TorusGeometry(0.98, 0.38, 10, 22, Math.PI).rotateX(-Math.PI / 2).rotateY(Math.PI).scale(1.2, 0.8, 0.9).translate(0, 1.15, 0.35), d, c), orb(0.3, 0, 1.6, 1.0, c, 1.5, 0.6, 0.8));
  for (const s of [-1, 1]) b.vc(orb(0.13, s * 0.6, 3.55, 0.35, c, 0.6, 2.2, 0.8), tint(tube([V(s * 1.0, 2.5, 0.3), V(s * 1.15, 1.85, 0.6), V(s * 0.35, 1.6, 1.0)], [0.26, 0.24, 0.2], { seg: 8, rad: 8 }), c), tint(tube([V(s * 0.13, 3.62, 0.9), V(s * 0.28, 3.59, 0.87), V(s * 0.42, 3.63, 0.76)], [0.022, 0.022], { seg: 5, rad: 4 }), 0x5a564c));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; b.vc(orb(0.34, Math.cos(a) * 1.5, 0.62, 0.3 + Math.sin(a) * 1.0, c, 0.8, 1.1, 0.8, d)); } b.vc(cyl(1.7, 1.9, 0.6, 0, 0, 0.3, d, 20, c)); b.light(0, 2, 1.8, 0xffd9a0, 8); b.add(GLOW, orb(0.07, 0, 3.8, 0.92, 0xffe0a0));
}
/** 水榭：临水敞轩 */
function waterhouse(b: Bag) {
  const T = b.T, y0 = 0.3, W = 3.2, D = 2.2; b.vc(bx(W * 2 + 1.4, 0.9, D * 2 + 1.4, 0, y0 - 0.45, 0, T.stoneD, T.stone));
  for (const x of [-W, -W / 3, W / 3, W]) for (const z of [-D, D]) { b.vc(cyl(0.14, 0.16, 3, x, y0, z, T.col), cyl(0.22, 0.26, 0.16, x, y0, z, T.stone)); }
  for (const z of [-D, D]) { b.add(BEAM, tint(box(W * 2 + 0.3, 0.32, 0.18, 0, y0 + 2.95, z), 0xffffff)); b.vc(bx(W * 2, 0.08, 0.1, 0, y0 + 2.4, z, T.colD)); for (let k = 0; k < 22; k++) b.vc(bx(0.035, 0.45, 0.05, -W + (k + 0.5) * (W * 2 / 22), y0 + 2.62, z, T.colD)); } for (const x of [-W, W]) { b.add(BEAM, tint(box(0.18, 0.32, D * 2, x, y0 + 2.95, 0), 0xffffff)); b.vc(bx(0.08, 0.08, D * 2, x, y0 + 0.95, 0, T.col)); }
  for (const s of [-1, 1]) b.vc(bx(W * 0.62, 0.08, 0.08, s * W * 0.67, y0 + 0.95, D, T.col), bx(W * 0.62, 0.08, 0.08, s * W * 0.67, y0 + 0.4, D, T.col)); b.vc(bx(W * 2, 0.08, 0.08, 0, y0 + 0.95, -D, T.col));
  hall(b, W + 1.15, D + 1.1, y0 + 3.05, 1.25, 0.6); hall(b, W * 0.72, D * 0.72, y0 + 4.15, 1.15, 0.5); for (const x of [-W - 0.8, W + 0.8]) for (const z of [-D - 0.8, D + 0.8]) b.lantern(x, y0 + 3.3, z, 1);
}
/** 五层宝塔 */
function pagoda(b: Bag) {
  const T = b.T; b.vc(tint(new THREE.CylinderGeometry(2.7, 2.9, 0.7, 8).translate(0, 0.1, 0), T.stoneD, T.stone)); let y = 0.45;
  for (let k = 0; k < 5; k++) { const R = 1.75 - k * 0.24, h = 1.75 - k * 0.17; b.vc(tint(new THREE.CylinderGeometry(R, R, h, 6).translate(0, y + h / 2, 0), T.colD, T.col)); poly(6, R + 0.03, 0).forEach((p) => b.vc(cyl(0.09, 0.09, h, p.x, y, p.z, T.col, 8))); for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.5236, q = R * 0.875; b.add(GLOW, tint(box(0.42, h * 0.5, 0.05).rotateY(-a + Math.PI / 2).translate(Math.cos(a) * q, y + h * 0.45, Math.sin(a) * q), new THREE.Color(...T.lamp).multiplyScalar(0.3 + 0.55 * b.glow))); } y += h; roof(b, poly(6, R + 1.0 - k * 0.08, y - 0.12), poly(6, Math.max(0.05, R - 0.35), y + 0.62), 0.42, 1.4, 0.55); y += 0.5; }
  b.vc(lathe([[0, 2.0], [0.05, 1.7], [0.16, 1.5], [0.08, 1.35], [0.2, 1.15], [0.1, 1.0], [0.24, 0.8], [0.12, 0.62], [0.3, 0.4], [0.4, 0]], T.gold).translate(0, y, 0)); b.light(0, 1.6, 2.4, 0xffb36a, 11);
}
/** 钟亭 */
function bell(b: Bag) {
  const T = b.T, y0 = 0.3; b.vc(bx(4.6, 0.8, 4.6, 0, y0 - 0.4, 0, T.stoneD, T.stone)); poly(4, 2.4, y0, 0.785).forEach((p) => b.vc(cyl(0.16, 0.18, 3.1, p.x, y0, p.z, T.col), cyl(0.26, 0.3, 0.18, p.x, y0, p.z, T.stone)));
  for (const s of [-1.7, 1.7]) b.add(BEAM, tint(box(3.6, 0.3, 0.18, 0, y0 + 3.0, s), 0xffffff), tint(box(0.18, 0.3, 3.6, s, y0 + 3.0, 0), 0xffffff)); b.vc(bx(3.5, 0.22, 0.22, 0, y0 + 2.85, 0, T.wood)); hall(b, 2.75, 2.75, y0 + 3.1, 1.9, 0.75); b.vc(lathe(FINIAL, T.gold).translate(0, y0 + 5.0, 0));
  b.vc(lathe([[0.02, 1.5], [0.42, 1.42], [0.6, 1.15], [0.66, 0.6], [0.74, 0.18], [0.86, 0], [0.8, 0.02], [0.6, 0.3]], 0x4c5c50, 0x8c8a5c).translate(0, y0 + 1.15, 0), tint(new THREE.TorusGeometry(0.16, 0.05, 6, 12).translate(0, y0 + 2.72, 0), 0x6c6c4c)); for (const h of [0.55, 0.95]) b.vc(tint(new THREE.TorusGeometry(0.67, 0.025, 5, 26).rotateX(Math.PI / 2).translate(0, y0 + 1.15 + h, 0), T.gold)); b.vc(tint(new THREE.CylinderGeometry(0.1, 0.1, 1.7, 10).rotateZ(Math.PI / 2).translate(1.55, y0 + 1.6, 0), T.wood));
  b.lantern(-1.9, y0 + 3.1, 1.9, 0.9); b.lantern(1.9, y0 + 3.1, 1.9, 0.9);
}
/** 石灯笼 */
function stonelamp(b: Bag, k = 1) {
  const T = b.T, c = T.stone, d = T.stoneD, g = [cyl(0.3, 0.36, 0.16, 0, 0, 0, d, 6), cyl(0.12, 0.15, 0.62, 0, 0.14, 0, c, 8), cyl(0.28, 0.16, 0.16, 0, 0.74, 0, d, 6, c)]; for (let i = 0; i < 4; i++) g.push(bx(0.07, 0.3, 0.07, Math.cos(i * 1.57 + 0.785) * 0.2, 1.05, Math.sin(i * 1.57 + 0.785) * 0.2, c)); g.push(tint(new THREE.CylinderGeometry(0.06, 0.42, 0.24, 6).translate(0, 1.32, 0), d, c), orb(0.075, 0, 1.5, 0, c)); b.vc(...g.map((q) => q.scale(k, k, k)));
  b.add(GLOW, tint(new THREE.BoxGeometry(0.22, 0.24, 0.22).translate(0, 1.05, 0).scale(k, k, k), new THREE.Color(...T.lamp).multiplyScalar(0.55 + 0.5 * b.glow))); b.light(0, 1.1 * k, 0, 0xffc27a, 8);
}
/** 石碑，驮于龟趺 */
function stele(b: Bag, H = 1.9) { const T = b.T; b.vc(orb(0.62, 0, 0.22, 0, T.stoneD, 1, 0.55, 1.35, T.stone), orb(0.2, 0, 0.3, 0.88, T.stoneD), bx(0.95, H, 0.24, 0, 0.45 + H / 2, 0, T.stoneD, T.stone), tint(new THREE.CylinderGeometry(0.5, 0.5, 0.28, 18, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).translate(0, 0.45 + H, 0), T.stone)); for (const s of [-1, 1]) for (const z of [-0.5, 0.5]) b.vc(orb(0.17, s * 0.5, 0.1, z, T.stoneD, 1, 0.6, 1.3)); for (let k = 0; k < 3; k++) for (let i = 0; i < 5; i++) b.vc(bx(0.13, 0.1, 0.02, (k - 1) * 0.24, 0.8 + i * (H - 0.6) / 5, 0.125, 0x6e6a60)); }
function fence(b: Bag) { for (let i = 0; i < 15; i++) { const x = -2.1 + i * 0.3, h = 1.0 + (i % 3) * 0.12; b.vc(cyl(0.045, 0.05, h, x, -0.05, Math.sin(i * 0.5) * 0.12, 0x7c8c54, 6, 0xb8bc7c)); } for (const y of [0.35, 0.78]) b.vc(tint(tube([V(-2.2, y, 0.06), V(0, y, 0.16), V(2.2, y, 0.06)], [0.035, 0.035], { seg: 8, rad: 5 }), 0x98a064)); }
/** 小舟，带篷 */
function boat(b: Bag) {
  const T = b.T, hull = (s: number, y: number) => [V(0, y + 0.42, -2.1), V(s * 0.6, y + 0.12, -1.1), V(s * 0.74, y + 0.08, 0), V(s * 0.6, y + 0.12, 1.1), V(0, y + 0.46, 2.15)]; for (const y of [0, 0.14, 0.28]) for (const s of [-1, 1]) b.vc(tint(tube(hull(s * (0.82 + y * 0.6), y - 0.1), [0.05, 0.09, 0.05], { seg: 16, rad: 5 }), T.wood)); b.vc(orb(0.6, 0, 0.05, 0, T.wood, 1, 0.3, 3), bx(0.9, 0.04, 2.4, 0, 0.18, 0, T.wood));
  b.vc(tint(new THREE.CylinderGeometry(0.62, 0.62, 1.5, 14, 1, true, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).scale(1, 1, 1).translate(0, 0.35, 0.1), 0x8c7848, 0xb8a06c)); b.vc(tint(tube([V(0.5, 0.3, -1.4), V(1.5, 0.6, -2.4)], [0.025, 0.035], { seg: 2, rad: 5 }), T.wood)); b.lantern(0, 1.5, 1.5, 0.7); b.vc(tint(tube([V(0, 0.4, 2.0), V(0, 1.3, 1.9), V(0, 1.5, 1.55)], [0.025, 0.02], { seg: 5, rad: 4 }), T.wood));
}
/** 三足香炉 */
function censer(b: Bag) { const c = 0x6c6448, g = b.T.gold; b.vc(cyl(0.75, 0.85, 0.3, 0, 0, 0, b.T.stoneD, 8, b.T.stone), lathe([[0.02, 0], [0.4, 0.05], [0.62, 0.3], [0.6, 0.55], [0.5, 0.66], [0.6, 0.76], [0.54, 0.74], [0.42, 0.6]], c, g).translate(0, 0.62, 0)); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.vc(tint(tube([V(Math.cos(a) * 0.4, 0.8, Math.sin(a) * 0.4), V(Math.cos(a) * 0.55, 0.5, Math.sin(a) * 0.55), V(Math.cos(a) * 0.45, 0.28, Math.sin(a) * 0.45)], [0.1, 0.07, 0.06], { seg: 6, rad: 6 }), c, g)); } for (const s of [-1, 1]) b.vc(tint(new THREE.TorusGeometry(0.16, 0.035, 6, 14).translate(s * 0.66, 1.4, 0), g)); for (let i = 0; i < 3; i++) { const x = (i - 1) * 0.13; b.vc(cyl(0.013, 0.013, 0.6, x, 1.2, 0, 0x8c5c3c, 4)); b.add(GLOW, orb(0.028, x, 1.82, 0, 0xff8848)); } b.light(0, 1.7, 0, 0xffb060, 6); }

/** 经幡阵 */
function flags(b: Bag) {
  const cs = [0x4a7a9c, 0xe4e4dc, 0xb0483c, 0x5c8c62, 0xc8a04c]; b.vc(cyl(0.09, 0.13, 6.4, 0, -0.1, 0, b.T.wood, 8), orb(0.17, 0, 6.4, 0, b.T.gold), cyl(0.5, 0.7, 0.5, 0, -0.1, 0, b.T.stoneD, 10, b.T.stone));
  b.add(CLOTH, tint(new THREE.PlaneGeometry(0.62, 3.6, 4, 10).translate(0.36, 4.2, 0), 0xe8e4d8, 0xb84c40));
  poly(5, 3.5, 0, 0.3).forEach((p, i) => { b.vc(cyl(0.05, 0.06, 0.7, p.x, -0.1, p.z, b.T.wood, 6)); const A = V(0, 6.1, 0), B = V(p.x, 0.55, p.z), at = (t: number) => A.clone().lerp(B, t).add(V(0, -1.0 * Math.sin(t * Math.PI), 0)); b.vc(tint(tube(Array.from({ length: 7 }, (_, k) => at(k / 6)), [0.014, 0.014], { seg: 14, rad: 4 }), 0x6c5c4c)); const n = 11; for (let k = 1; k < n; k++) { const q = at(k / n), w = 0.34; const g = new THREE.PlaneGeometry(w, 0.36, 2, 2).translate(0, -0.2, 0), uv = g.attributes.uv, pp = g.attributes.position; for (let j = 0; j < uv.count; j++) uv.setX(j, -pp.getY(j) * 1.4); g.rotateY(-Math.atan2(p.z, p.x)).translate(q.x, q.y, q.z); b.add(CLOTH, tint(g, cs[(k + i) % 5])); } });
}
/** 白塔 */
function stupa(b: Bag) { const w = 0xe8e6de, d = 0xb8bcc0, g = b.T.gold; for (let i = 0; i < 3; i++) b.vc(bx(4.6 - i * 0.7, 0.42, 4.6 - i * 0.7, 0, 0.15 + i * 0.42, 0, d, w)); b.vc(lathe([[0.02, 2.75], [0.62, 2.7], [1.15, 2.35], [1.4, 1.7], [1.3, 0.9], [1.05, 0.35], [1.3, 0.2], [1.35, 0]], d, w, 28).translate(0, 1.2, 0), bx(0.9, 0.5, 0.9, 0, 4.15, 0, w)); for (let i = 0; i < 8; i++) b.vc(cyl(0.36 - i * 0.032, 0.4 - i * 0.032, 0.14, 0, 4.4 + i * 0.19, 0, i % 2 ? g : 0xc8a050, 14)); b.vc(cyl(0.62, 0.5, 0.1, 0, 5.95, 0, g, 18), orb(0.17, 0, 6.2, 0, g, 1, 1.4, 1)); b.vc(bx(0.6, 0.85, 0.12, 0, 2.05, 1.32, 0xb84c3c), bx(0.74, 0.1, 0.16, 0, 2.52, 1.32, g)); }
/** 玛尼堆 */
function cairn(b: Bag) { const r = b.r, T = b.T; let y = 0; for (let i = 0; i < 8; i++) { const w = 1.15 - i * 0.12, h = 0.2 + r() * 0.1; b.vc(tint(new THREE.CylinderGeometry(w * (0.86 + r() * 0.1), w, h, 7).rotateY(r() * 6).translate((r() - 0.5) * 0.12, y + h / 2, (r() - 0.5) * 0.12), T.stoneD, T.stone)); y += h * 0.96; } b.vc(cyl(0.03, 0.03, 1.3, 0, y - 0.1, 0, T.wood, 5)); [0xb0483c, 0xe4e4dc, 0x4a7a9c].forEach((c, i) => b.add(CLOTH, tint(new THREE.PlaneGeometry(0.62, 0.26, 4, 1).translate(0.32, y + 1.05 - i * 0.29, 0), c))); }
/** 石狮 */
function lion(b: Bag) { const c = b.T.stone, d = b.T.stoneD; b.vc(bx(1.1, 0.5, 1.4, 0, 0.25, 0, d, c), bx(1.2, 0.1, 1.5, 0, 0.55, 0, c), orb(0.42, 0, 1.0, -0.25, d, 0.9, 0.95, 1.1, c), orb(0.36, 0, 1.25, 0.12, c, 0.95, 1.1, 0.85), orb(0.32, 0, 1.75, 0.22, c, 1, 0.95, 1), orb(0.17, 0, 1.66, 0.52, c, 1.15, 0.8, 0.8)); for (let i = 0; i < 16; i++) { const a = i * 2.4, u = i / 15; b.vc(orb(0.105, Math.cos(a) * 0.32 * (0.7 + u * 0.3), 1.5 + u * 0.48, 0.02 + Math.sin(a) * 0.24 - 0.04, d)); } for (const s of [-1, 1]) b.vc(cyl(0.11, 0.13, 0.62, s * 0.22, 0.58, 0.38, c, 8), orb(0.14, s * 0.22, 0.65, 0.48, c, 1, 0.7, 1.3), orb(0.2, s * 0.32, 0.72, -0.2, c, 0.8, 0.8, 1.3), orb(0.05, s * 0.13, 1.82, 0.5, 0x4c4a44)); b.vc(orb(0.19, 0.24, 0.78, 0.62, d), tint(tube([V(0, 0.9, -0.62), V(0, 1.35, -0.82), V(0, 1.6, -0.6)], [0.1, 0.13, 0.05], { seg: 7, rad: 6 }), d, c)); }
/** 红墙月门 */
function redwall(b: Bag) {
  const T = b.T, H = 3.3, sh = new THREE.Shape(); sh.moveTo(-4.4, -0.3); sh.lineTo(4.4, -0.3); sh.lineTo(4.4, H); sh.lineTo(-4.4, H); const o = new THREE.Path(); o.absarc(0, 1.42, 1.55, 0, Math.PI * 2); sh.holes.push(o); b.vc(tint(new THREE.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: false, curveSegments: 26 }).translate(0, 0, -0.18), 0x8c342c, 0xb04a3c), tint(new THREE.TorusGeometry(1.6, 0.11, 8, 40).translate(0, 1.42, 0.2), T.stone), tint(new THREE.TorusGeometry(1.6, 0.11, 8, 40).translate(0, 1.42, -0.2), T.stone));
  b.vc(bx(2.6, 0.24, 0.9, 0, -0.06, 0, T.stoneD)); hall(b, 4.7, 0.62, H, 0.5, 0.16, 0, 0, 0.8); for (const s of [-1, 1]) { b.vc(bx(0.95, 0.95, 0.1, s * 3.05, 1.9, 0.19, T.stoneD)); for (let i = 0; i < 4; i++) b.vc(bx(0.8, 0.05, 0.12, s * 3.05, 1.6 + i * 0.2, 0.2, T.deco)); b.lantern(s * 2.0, H - 0.15, 0.55, 0.85); }
}
/** 巨冰簇 */
function crystal(b: Bag) { const r = b.r; for (let i = 0; i < 13; i++) { const a = i * 2.4, d = i ? 0.55 + (i / 13) * 1.9 : 0, h = i ? 1.3 + r() * 3.0 * (1.2 - i / 16) : 6.2; b.add(CRY, shard(h, 0.24 + h * 0.085, 6, 0x4688ae, 0xd0f2fa, i ? 0.12 + (d / 2.4) * 0.42 : 0.04, Math.PI / 2 - a, Math.cos(a) * d, -0.3, Math.sin(a) * d)); } b.light(0, 2.4, 1.6, 0x9ce8ff, 12); }
function icearch(b: Bag) { const r = b.r; for (const s of [-1, 1]) { const pts = [V(s * 3.5, -0.4, 0), V(s * 3.3, 2.4, 0), V(s * 2.1, 4.4, 0), V(0, 5.1 + (s > 0 ? 0 : 0.05), 0)]; b.add(CRY, tint(tube(pts, [1.0, 0.75, 0.6, 0.5], { seg: 12, rad: 7 }), 0x5494b4, 0xc8ecf6)); for (let i = 0; i < 4; i++) { const a = r() * 6.283; b.add(CRY, shard(0.9 + r() * 1.5, 0.22, 6, 0x4688ae, 0xd0f2fa, 0.3, a, s * 3.5 + Math.cos(a) * 0.9, -0.2, Math.sin(a) * 0.9)); } } for (let i = 0; i < 11; i++) { const x = -2.4 + i * 0.48, y = 5.0 - Math.abs(x) ** 2 * 0.16, h = 0.5 + r() * 1.1; b.add(CRY, tint(new THREE.ConeGeometry(0.1, h, 6).rotateX(Math.PI).translate(x, y - h / 2 - 0.3, (r() - 0.5) * 0.3), 0xd8f4fa, 0x6cacc8)); } b.light(0, 3, 0.6, 0x9ce8ff, 10); }
function shardring(b: Bag) { for (let i = 0; i < 8; i++) { const a = i * 0.785, h = 0.7 + b.r() * 0.7; b.add(CRY, shard(h, 0.15, 6, 0x4c90b4, 0xd4f4fa, 0.5, Math.PI / 2 - a, Math.cos(a) * 0.8, -0.1, Math.sin(a) * 0.8)); } b.add(GLOW, tint(new THREE.OctahedronGeometry(0.26).scale(0.8, 1.4, 0.8).translate(0, 0.85, 0), new THREE.Color(0.7, 1.6, 1.9))); b.light(0, 1, 0, 0x9ce8ff, 8); }
function icelamp(b: Bag) { for (let i = 0; i < 4; i++) { const a = i * 1.57; b.add(CRY, shard(0.6 + b.r() * 0.3, 0.11, 5, 0x4c90b4, 0xd4f4fa, 0.35, a, Math.sin(a) * 0.12, -0.05, Math.cos(a) * 0.12)); } b.add(GLOW, tint(new THREE.OctahedronGeometry(0.13).scale(0.8, 1.5, 0.8).translate(0, 1.0, 0), new THREE.Color(0.7, 1.6, 1.9))); b.light(0, 1, 0, 0x9ce8ff, 7); }
/** 金殿：重檐，三级台基 */
function goldhall(b: Bag) {
  const T = b.T, W = 3.3, D = 2.4; for (let i = 0; i < 3; i++) b.vc(bx(W * 2 + 2.6 - i * 0.6, 0.34, D * 2 + 2.6 - i * 0.6, 0, 0.1 + i * 0.32, 0, T.stoneD, T.stone)); for (let i = 0; i < 4; i++) b.vc(bx(1.9, 0.3, 0.36, 0, 0.0 + i * 0.22, D + 2.1 - i * 0.34, T.stone)); const y0 = 0.92;
  for (const x of [-W, -W / 3, W / 3, W]) for (const z of [-D, D]) b.vc(cyl(0.17, 0.19, 3, x, y0, z, T.col), cyl(0.27, 0.32, 0.2, x, y0, z, T.stone)); b.vc(bx(W * 2 - 0.5, 2.7, D * 2 - 0.9, 0, y0 + 1.35, 0, T.colD, T.col)); for (let k = 0; k < 6; k++) { const x = -W + 0.62 + k * 1.08; b.add(GLOW, tint(box(0.74, 1.7, 0.05, x, y0 + 1.15, D - 0.42), new THREE.Color(1.15, 0.72, 0.32).multiplyScalar(0.55 + 0.4 * b.glow))); for (let j = 0; j < 4; j++) b.vc(bx(0.035, 1.7, 0.07, x - 0.28 + j * 0.19, y0 + 1.15, D - 0.4, T.gold)); for (let j = 0; j < 4; j++) b.vc(bx(0.74, 0.035, 0.07, x, y0 + 0.5 + j * 0.42, D - 0.4, T.gold)); }
  for (const z of [-D, D]) b.add(BEAM, tint(box(W * 2 + 0.4, 0.36, 0.2, 0, y0 + 3.0, z), 0xffffff)); for (let k = 0; k < 13; k++) b.vc(bx(0.34, 0.16, 0.6, -W + k * 0.55, y0 + 3.26, D, k % 2 ? 0x1f8a6a : 0x1a6f8c)); hall(b, W + 1.4, D + 1.3, y0 + 3.3, 1.3, 0.62); b.vc(bx(W * 1.5, 0.8, D * 1.3, 0, y0 + 4.6, 0, T.col)); hall(b, W * 0.98, D * 0.98, y0 + 4.9, 1.5, 0.6);
  b.vc(orb(0.24, 0, y0 + 6.7, 0, T.gold, 1, 1.5, 1)); b.lantern(-W - 0.9, y0 + 3.6, D + 0.9, 1.1); b.lantern(W + 0.9, y0 + 3.6, D + 0.9, 1.1); b.light(0, 2.4, D + 1.4, 0xffc070, 12);
}

/** 珊瑚礁 */
function reef(b: Bag) { const r = b.r; for (const [x, y, z, s, h] of [[0, 0.5, -0.4, 1.9, 0.9], [-1.7, 0.2, 0.3, 1.2, 0.8], [1.6, 0.3, 0.1, 1.3, 0.9]]) b.add(ROCKF, jag(r() * 90, s, h, 0xffffff, 0xffffff).translate(x, y, z)); const cs = [[0xa04a68, 0xf0a0a8], [0x5c4a94, 0xc0a8ec], [0xb0683c, 0xf0bc88], [0x2c8c8c, 0x9cecd8]]; for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, c = cs[i % 4], d = i ? 1.5 : 0; b.add(CRY, branchCoral(i, c[0], c[1], 1.2 + r() * 0.6).translate(Math.cos(a) * d, i ? 0.8 : 1.9, Math.sin(a) * d * 0.7)); } b.light(0, 2.6, 1.2, 0xffb0c0, 10); }
/** 巨蚌明珠 */
function clam(b: Bag) { const sh = (top: boolean) => { const g = new THREE.SphereGeometry(1.45, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.07 * Math.sin(a * 13); p.setXYZ(i, x * k, p.getY(i) * 0.42 * (1 + 0.12 * Math.sin(a * 13)), z * k * 0.82); } g.computeVertexNormals(); if (!top) g.rotateX(Math.PI); return g; }; const m = 0xb0a0b8, l = 0xf0e4ec; b.add(CRY, tint(sh(false), l, m).translate(0, 0.62, 0), tint(sh(true), m, l).translate(0, 0, 1.1).rotateX(-0.72).translate(0, 0.6, -1.12)); b.vc(orb(1.15, 0, 0.6, 0, 0xb87c94, 1, 0.16, 0.8)); b.add(GLOW, tint(new THREE.SphereGeometry(0.36, 18, 14).translate(0, 0.98, 0.12), new THREE.Color(1.25, 1.35, 1.4))); b.light(0, 1.2, 0.8, 0xe0f8ff, 11); }
function shellpile(b: Bag) { const r = b.r; for (let i = 0; i < 7; i++) { const s = 0.16 + r() * 0.2, a = r() * 6.28, d = r() * 0.7; b.vc(tint(new THREE.ConeGeometry(s, s * 2.6, 9).rotateX(1.2).rotateY(a).translate(Math.cos(a) * d, s * 0.7, Math.sin(a) * d), 0xd8c4b0, 0xf0dcd0)); } b.add(GLOW, orb(0.14, 0, 0.42, 0, 0xc8f0f4)); }
function shell(b: Bag) { b.add(ROCKF, jag(3, 0.34, 0.8, 0xffffff, 0xffffff).translate(0, 0.12, 0)); b.add(CRY, tint(new THREE.SphereGeometry(0.34, 20, 8, 0, 6.283, 0, 1.57).rotateX(Math.PI).scale(1, 0.6, 1).translate(0, 0.62, 0), 0xf0dce4, 0xb890a8)); b.add(GLOW, tint(new THREE.SphereGeometry(0.17, 14, 10).translate(0, 0.66, 0), new THREE.Color(1.2, 1.4, 1.4))); b.light(0, 0.9, 0, 0xd8f8ff, 8); }
/** 悬环石门 */
function ringgate(b: Bag) { const T = b.T; b.vc(tint(new THREE.TorusGeometry(2.55, 0.34, 8, 44).scale(1, 1, 1.5).translate(0, 2.55, 0), T.stoneD, T.stone)); for (let i = 0; i < 16; i++) { const a = i * 0.3927; b.add(GLOW, tint(box(0.1, 0.34, 0.06).rotateZ(a).translate(-Math.sin(a) * 2.55, 2.55 + Math.cos(a) * 2.55, 0.52), new THREE.Color(...T.lamp).multiplyScalar(0.8))); } for (const s of [-1, 1]) b.vc(bx(1.3, 0.7, 1.3, s * 2.3, 0.2, 0, T.stoneD, T.stone)); for (let i = 0; i < 5; i++) { const a = 0.6 + i * 0.5; b.vc(tint(new THREE.IcosahedronGeometry(0.16 + b.r() * 0.14, 0).translate(Math.cos(a) * 3.4, 2.55 + Math.sin(a) * 3.4, 0), T.stoneD)); } b.light(0, 2.6, 0.8, 0x9cf0e8, 11); }
function obelisk(b: Bag) { const T = b.T, c = new THREE.Color(...T.lamp); b.vc(bx(1.3, 0.3, 1.3, 0, 0.1, 0, T.stoneD), tint(new THREE.CylinderGeometry(0.3, 0.52, 2.7, 4).rotateY(0.785).translate(0, 1.6, 0), T.stoneD, T.stone), tint(new THREE.ConeGeometry(0.3, 0.42, 4).rotateY(0.785).translate(0, 3.16, 0), T.gold)); for (let i = 0; i < 4; i++) for (const z of [-1, 1]) b.add(GLOW, tint(box(0.2 - (i % 2) * 0.08, 0.06, 0.03, 0, 0.9 + i * 0.45, z * (0.36 - i * 0.032)), c.clone().multiplyScalar(0.85))); b.light(0, 2, 0.8, 0xb0f0f0, 7); }
/** 沉船：龙骨歪斜，肋板外露，残帆犹挂 */
function ship(b: Bag) {
  const W = b.T.wood, D = 0x6c5c4e, r = b.r, tilt = new THREE.Matrix4().makeRotationZ(0.24).multiply(new THREE.Matrix4().makeRotationX(-0.09)), g: THREE.BufferGeometry[] = [], n = 13, L = 5.2, half = (t: number) => 1.75 * Math.sin(Math.PI * (0.1 + 0.82 * t)) ** 0.62, keel = (t: number) => 0.1 + 1.5 * (2 * t - 1) ** 4 + 0.25 * t;
  for (let i = 0; i <= n; i++) { const t = i / n, z = (t - 0.5) * 2 * L, w = half(t), k = keel(t); for (const s of [-1, 1]) { const cut = s > 0 && t > 0.3 && t < 0.62 ? 0.55 : 1; g.push(tint(tube([V(0, k, z), V(s * w * 0.75, k + 0.35, z), V(s * w, k + 1.1 * cut, z), V(s * w * 0.95, k + 1.9 * cut, z)].slice(0, cut < 1 ? 3 : 4), [0.1, 0.09, 0.07], { seg: 7, rad: 5 }), D, W)); } }
  for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { const u = j / 6, seg = s > 0 && j > 2 ? [[0, 0.3], [0.64, 1]] : [[0, 1]]; for (const [a, c] of seg) { const pts = Array.from({ length: 9 }, (_, i) => { const t = lerp(a, c, i / 8), w = half(t), k = keel(t); return V(s * w * Math.min(1, 0.45 + u * 0.75) * (u > 0.7 ? 1 - (u - 0.7) * 0.12 : 1), k + 0.12 + u * 1.72, (t - 0.5) * 2 * L); }); g.push(tint(tube(pts, [0.13, 0.13], { seg: 14, rad: 4, flat: 1 }), new THREE.Color(W).offsetHSL(0, 0, (r() - 0.5) * 0.08))); } }
  for (let i = 0; i < 9; i++) if (i !== 4) { const t = 0.12 + i * 0.09, w = half(t) * 0.9; g.push(tint(box(w * 2, 0.07, 0.6, 0, keel(t) + 1.35, (t - 0.5) * 2 * L), new THREE.Color(W).offsetHSL(0, 0, (r() - 0.5) * 0.1))); }
  g.push(tint(tube([V(0, 0.6, -0.6), V(0.1, 3.6, -0.7), V(0.35, 5.6, -0.9)], [0.17, 0.13, 0.09], { seg: 8, rad: 7 }), D, W), tint(tube([V(-1.9, 4.5, -0.75), V(0.2, 4.7, -0.75), V(1.7, 4.2, -0.9)], [0.07, 0.08, 0.05], { seg: 6, rad: 5 }), W), tint(tube([V(0, 1.9, 4.6), V(0, 2.9, 5.6)], [0.12, 0.06], { seg: 3, rad: 6 }), W)); b.vc(...g.map((q) => q.applyMatrix4(tilt)));
  const sail = new THREE.PlaneGeometry(3.1, 2.6, 8, 8), p = sail.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), rag = y < -0.4 ? Math.sin(x * 5.3) * 0.45 + Math.sin(x * 11) * 0.2 : 0; p.setXYZ(i, x - 0.1, y + 3.35 + rag, -0.75 + Math.cos(x) * 0.25); } sail.computeVertexNormals(); b.add(CLOTH, tint(sail, 0x8c8c80, 0xd0ccb8).applyMatrix4(tilt)); b.lantern(0.2, 2.9, 4.6, 0.9); b.light(0, 2, 1, 0x9cf0d8, 9);
}
function mast(b: Bag) { const W = b.T.wood; b.vc(tint(tube([V(0, -0.3, 0), V(0.3, 2.4, 0.1), V(1.1, 4.6, 0.2)], [0.18, 0.14, 0.08], { seg: 8, rad: 7 }), 0x3c342e, W), tint(tube([V(-0.9, 3.0, 0), V(1.6, 3.3, 0.2)], [0.07, 0.06], { seg: 3, rad: 5 }), W), tint(tube([V(1.1, 4.5, 0.2), V(1.4, 2.2, 0.8), V(1.9, 0.1, 1.2)], [0.018, 0.018], { seg: 8, rad: 4 }), 0x8c7c60)); const g = new THREE.PlaneGeometry(1.9, 1.9, 6, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.3) p.setY(i, p.getY(i) + Math.sin(p.getX(i) * 6) * 0.35); b.add(CLOTH, tint(g.translate(0.45, 2.2, 0.1), 0x8c8c80, 0xd0ccb8)); }
function anchor(b: Bag) { const c = 0x4c5458, d = 0x7c6c58; b.vc(...[tint(tube([V(0, 0, 0), V(0, 2.1, 0)], [0.11, 0.09], { seg: 2, rad: 8 }), c, d), tint(tube([V(-1.0, 0.75, 0), V(-0.65, 0.12, 0), V(0, -0.1, 0), V(0.65, 0.12, 0), V(1.0, 0.75, 0)], [0.05, 0.12, 0.13, 0.12, 0.05], { seg: 14, rad: 7 }), c, d), tint(tube([V(-0.55, 1.75, 0), V(0.55, 1.75, 0)], [0.07, 0.07], { seg: 2, rad: 6 }), d), tint(new THREE.TorusGeometry(0.2, 0.045, 6, 14).translate(0, 2.3, 0), c)].map((g) => g.rotateZ(0.42).rotateX(-0.12).translate(0.2, 0.2, 0))); for (let i = 0; i < 9; i++) b.vc(tint(new THREE.TorusGeometry(0.12, 0.035, 5, 10).rotateY(i % 2 ? 0 : 1.57).rotateX(1.3).translate(-0.7 - i * 0.17, 0.08, 0.35 + Math.sin(i * 0.8) * 0.3), c)); }
/** 鲸骨长廊：肋骨对拱，脊椎横陈 */
function ribs(b: Bag) {
  const c = 0x9cb4bc, l = 0xe4eeee; for (let i = 0; i < 7; i++) { const z = -3.7 + i * 1.23, k = 1 - Math.abs(i - 2.6) * 0.085, H = 5.3 * k; if (i === 5) { b.add(CRY, tint(tube([V(3.4 * k, -0.4, z), V(3.75 * k, H * 0.42, z)], [0.13, 0.17], { seg: 6, rad: 7 }), c, l)); } for (const s of i === 5 ? [-1] : [-1, 1]) b.add(CRY, tint(tube([V(s * 2.9 * k, -0.5, z + 0.2), V(s * 3.75 * k, H * 0.4, z + 0.05), V(s * 2.9 * k, H * 0.82, z), V(s * 0.45, H, z)], [0.09, 0.17, 0.19, 0.22], { seg: 14, rad: 7 }), c, l)); b.add(CRY, tint(new THREE.CylinderGeometry(0.42, 0.42, 0.72, 9).rotateX(Math.PI / 2).translate(0, H + 0.12, z), c, l), tint(box(0.13, 0.8, 0.5, 0, H + 0.62, z), l), tint(box(1.3, 0.12, 0.3, 0, H + 0.1, z), l)); }
  for (const z of [-3, 0, 3]) b.light(0, 3, z, 0x90f0f0, 9);
}
function skull(b: Bag) { const c = 0x9cb4bc, l = 0xe4eeee; b.add(CRY, orb(1.35, 0, 1.0, -1.0, c, 1.15, 0.95, 1.0, l), tint(tube([V(0, 0.95, -0.6), V(0, 1.05, 1.2), V(0, 0.6, 3.0)], [1.0, 0.62, 0.16], { seg: 14, rad: 10, flat: 0.7 }), c, l)); for (const s of [-1, 1]) b.add(CRY, tint(tube([V(s * 1.15, 0.35, -0.8), V(s * 1.3, 0.12, 1.0), V(s * 0.35, 0.1, 3.0)], [0.2, 0.17, 0.08], { seg: 12, rad: 7 }), c, l), orb(0.3, s * 1.15, 1.2, -0.1, 0x1c3444, 0.6, 1, 1)); b.add(GLOW, orb(0.13, -1.27, 1.2, 0.02, 0x7cf0f0), orb(0.13, 1.27, 1.2, 0.02, 0x7cf0f0)); b.light(0, 1.6, 1, 0x90f0f0, 9); }
function vertebra(b: Bag) { const c = 0x9cb4bc, l = 0xe4eeee; for (let i = 0; i < 4; i++) b.add(CRY, tint(new THREE.CylinderGeometry(0.4, 0.44, 0.5, 9).rotateX(1.57 + (b.r() - 0.5) * 0.7).rotateY(b.r()).translate(-0.9 + i * 0.6, 0.32, Math.sin(i * 1.4) * 0.4), c, l), tint(box(0.12, 0.7, 0.32).rotateZ((b.r() - 0.5) * 0.5).translate(-0.9 + i * 0.6, 0.85, Math.sin(i * 1.4) * 0.4), l)); }
function glowlamp(b: Bag) { b.vc(tint(tube([V(0, -0.1, 0), V(0.08, 0.8, 0), V(0.3, 1.3, 0)], [0.05, 0.04, 0.025], { seg: 7, rad: 6 }), 0x2c5468, 0x5c98a4)); b.add(GLOW, tint(new THREE.SphereGeometry(0.17, 14, 10).scale(1, 0.8, 1).translate(0.32, 1.28, 0), new THREE.Color(0.5, 1.6, 1.6))); b.light(0.3, 1.3, 0, 0x90f0f0, 8); }

/** 太湖石：瘦、漏、透 */
function taihu(b: Bag) { const r = b.r, rock = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), n = 0.12 * (Math.sin(X * 5 + Y * 3) + Math.sin(Y * 6 + Z * 4 + 1)); p.setXYZ(i, X * (1 + n), Y, Z * (1 + n)); } g.computeVertexNormals(); return g.translate(x, y, z); }; for (const [x, y, R, w, a] of [[-0.35, 1.2, 0.95, 0.52, 0.4], [0.5, 2.6, 0.85, 0.44, -0.6], [-0.25, 3.9, 0.7, 0.36, 0.9], [0.25, 5.0, 0.42, 0.26, 0.2]]) b.add(ROCKF, tint(rock(new THREE.TorusGeometry(R, w, 9, 18).scale(1, 1.05, 0.95).rotateY(a), x, y, 0), 0xffffff)); for (let i = 0; i < 5; i++) b.add(ROCKF, jag(r() * 50, 0.5 + r() * 0.5, 0.9, 0xffffff, 0xffffff).translate((r() - 0.5) * 2.8, 0.2, (r() - 0.5) * 1.8)); }
/** 巨印 */
function seal(b: Bag) { b.vc(bx(1.3, 1.1, 1.3, 0, 0.75, 0, 0xc8c4b8, 0xe4e0d4), bx(1.36, 0.22, 1.36, 0, 0.12, 0, 0xa8301f), orb(0.4, 0, 1.55, 0, 0xc8c4b8, 1, 0.85, 1.25, 0xe8e4d8), orb(0.22, 0, 1.95, 0.32, 0xd8d4c8), bx(2.3, 0.03, 2.3, 1.2, 0.02, 1.3, 0xb03824)); for (let i = 0; i < 4; i++) b.vc(bx(0.12, 0.04, 1.7, 0.45 + i * 0.5, 0.03, 1.3, 0xe4d8c8)); for (let i = 0; i < 3; i++) b.vc(bx(1.7, 0.045, 0.12, 1.2, 0.03, 0.75 + i * 0.55, 0xe4d8c8)); }
const column = (b: Bag, x: number, z: number, h: number, r0 = 0.34, broken = true) => { const T = b.T; b.vc(cyl(r0 * 1.5, r0 * 1.7, 0.3, x, -0.05, z, T.stoneD, 12, T.stone), cyl(r0 * 0.92, r0, h, x, 0.2, z, T.stoneD, 14, T.stone)); if (broken) b.vc(tint(new THREE.ConeGeometry(r0 * 0.92, r0 * 1.3, 6).rotateX(0.3).translate(x + r0 * 0.12, h + 0.3, z), T.stone)); else b.vc(cyl(r0 * 1.35, r0, 0.3, x, h + 0.2, z, T.stone, 12)); };
const lying = (b: Bag, x: number, y: number, z: number, L: number, ry: number, r0 = 0.34, rz = 0) => b.vc(tint(new THREE.CylinderGeometry(r0 * 0.92, r0, L, 14).rotateZ(Math.PI / 2 + rz).rotateY(ry).translate(x, y, z), b.T.stoneD, b.T.stone));
/** 残阙：断裂的牌楼 */
function brokenarch(b: Bag) { const T = b.T; for (const s of [-1, 1]) { b.vc(bx(1.5, 0.7, 1.7, s * 3.6, 0.3, 0, T.stoneD, T.stone), bx(1.0, s > 0 ? 5.2 : 3.6, 1.1, s * 3.6, s > 0 ? 3.2 : 2.4, 0, T.stoneD, T.stone)); } b.vc(bx(1.6, 0.36, 1.5, 3.6, 5.9, 0, T.stone), bx(2.7, 0.7, 0.8, 2.3, 5.0, 0, T.stoneD, T.stone), tint(box(2.4, 0.6, 0.8).rotateZ(0.5).translate(-1.9, 0.5, 1.6), T.stoneD, T.stone)); hall(b, 1.7, 1.1, 6.05, 0.7, 0.45, 3.5, 0, 0.7); for (let i = 0; i < 4; i++) b.vc(tint(new THREE.TorusGeometry(0.3 + i * 0.07, 0.035, 5, 14, 4.2).rotateY(0).translate(3.6, 1.8 + i * 0.8, 0.58), T.stoneD)); /* 断梁的残块悬在原处，仍排成横梁的走势 */ for (let i = 0; i < 6; i++) { const k = i / 5, s = 0.42 + b.r() * 0.3; b.vc(tint(box(s * 1.35, s, s * 1.25).rotateZ((b.r() - 0.5) * (0.5 + k)).rotateY((b.r() - 0.5) * 0.7).rotateX((b.r() - 0.5) * 0.4).translate(0.55 - k * 4.1, 5.0 - k * 0.35 + (b.r() - 0.5) * 0.5 + Math.sin(k * 3.1) * 0.35, (b.r() - 0.5) * 0.4), T.stoneD, T.stone)); } }
function colonnade(b: Bag) { const r = b.r; poly(6, 3.8, 0, 0.2).forEach((p, i) => column(b, p.x, p.z, [4.6, 1.6, 3.4, 4.6, 0.9, 2.6][i], 0.36, i !== 0 && i !== 3)); b.vc(cyl(4.4, 4.5, 0.22, 0, -0.1, 0, b.T.stoneD, 28, b.T.stone)); lying(b, 0.8, 0.45, 0.6, 3.2, 0.6); for (let i = 0; i < 5; i++) b.vc(tint(new THREE.IcosahedronGeometry(0.18 + r() * 0.24, 0).translate((r() - 0.5) * 5, 0.2, (r() - 0.5) * 5), b.T.stone)); }
function fallenhall(b: Bag) { const T = b.T; for (let i = 0; i < 3; i++) b.vc(bx(8 - i * 0.8, 0.34, 6 - i * 0.8, 0, 0.05 + i * 0.3, -0.4, T.stoneD, T.stone)); for (const [x, z, h, br] of [[-3, 1.6, 4.2, 0], [-1, 1.6, 1.4, 1], [1, 1.6, 3.0, 1], [3, 1.6, 4.2, 0], [-3, -2.2, 2.6, 1], [3, -2.2, 3.6, 1]]) column(b, x, z, h + 0.7, 0.36, !!br); b.vc(tint(box(4.6, 0.5, 0.6).rotateZ(0.42).translate(-1.6, 3.6, 1.6), T.stoneD, T.stone)); b.r(); hall(b, 2.0, 1.5, 0.9, 1.0, 0.5, 0.6, -0.8, 0.7); }
function fallen(b: Bag) { lying(b, 0, 0.42, 0, 2.6, 0.5, 0.4); b.vc(cyl(0.55, 0.62, 0.3, -1.5, 0, 0.8, b.T.stoneD, 12, b.T.stone), tint(box(0.95, 1.9, 0.24).rotateX(-1.15).translate(0.8, 0.5, -0.9), b.T.stoneD, b.T.stone)); }
function stump(b: Bag) { column(b, 0, 0, 0.5 + b.r() * 1.1, 0.26, true); }
function jadepost(b: Bag) { const T = b.T; b.vc(bx(0.42, 0.24, 0.42, 0, 0.08, 0, T.stoneD), bx(0.26, 0.9, 0.26, 0, 0.62, 0, T.stoneD, T.stone), cyl(0.12, 0.17, 0.12, 0, 1.06, 0, T.stone, 10), orb(0.16, 0, 1.3, 0, T.stone, 1, 1.35, 1, T.gold)); }
function shardlet(b: Bag) { for (let i = 0; i < 4; i++) { const a = i * 1.6; b.add(CRY, shard(0.5 + b.r() * 0.7, 0.12, 5, 0x4c90b4, 0xd4f4fa, 0.32, a, Math.sin(a) * 0.14, -0.06, Math.cos(a) * 0.14)); } }
/** 丹炉：八卦炉身，火眼透亮 */
function furnace(b: Bag) {
  const T = b.T, c = 0x54484c, g = T.gold; b.vc(cyl(2.5, 2.7, 0.4, 0, -0.05, 0, T.stoneD, 8, T.stone), cyl(2.0, 2.2, 0.3, 0, 0.35, 0, T.stone, 8)); b.vc(lathe([[0.02, 0], [1.0, 0.1], [1.55, 0.7], [1.6, 1.5], [1.2, 2.2], [0.9, 2.5], [1.05, 2.62], [0.95, 2.72], [0.02, 2.75]], c, 0x8c7460, 30).translate(0, 1.0, 0)); b.vc(lathe([[0.02, 1.7], [0.1, 1.5], [0.24, 1.35], [0.1, 1.2], [0.3, 1.05], [0.75, 0.75], [0.95, 0.35], [0.9, 0]], c, g, 26).translate(0, 3.85, 0));
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; b.vc(tint(tube([V(Math.cos(a) * 1.2, 1.7, Math.sin(a) * 1.2), V(Math.cos(a) * 1.7, 1.1, Math.sin(a) * 1.7), V(Math.cos(a) * 1.45, 0.6, Math.sin(a) * 1.45)], [0.26, 0.17, 0.2], { seg: 8, rad: 7 }), c, g)); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; b.add(GLOW, tint(new THREE.CircleGeometry(0.24, 14).rotateY(Math.PI / 2 - a).translate(Math.cos(a) * 1.625, 2.3, Math.sin(a) * 1.625), new THREE.Color(2.0, 0.85, 0.28))); b.vc(tint(new THREE.TorusGeometry(0.27, 0.05, 6, 16).rotateY(Math.PI / 2 - a).translate(Math.cos(a) * 1.62, 2.3, Math.sin(a) * 1.62), g)); } for (const h of [1.65, 2.95]) b.vc(tint(new THREE.TorusGeometry(h < 2 ? 1.5 : 1.33, 0.05, 6, 34).rotateX(1.571).translate(0, h, 0), g));
  b.add(FIRE, ...flame(0, 5.2, 0, 1.3, 1.9), ...flame(0, 0.6, 0, 2.4, 1.0)); b.light(0, 2.6, 2, 0xff9040, 14); b.light(0, 5.6, 0, 0xff9040, 12);
}
function firebowl(b: Bag, k = 1) { const c = 0x4c4244, g = b.T.gold, s = (q: THREE.BufferGeometry) => q.scale(k, k, k); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.vc(s(tint(tube([V(Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32), V(Math.cos(a) * 0.12, 0.55, Math.sin(a) * 0.12), V(Math.cos(a) * 0.26, 0.95, Math.sin(a) * 0.26)], [0.035, 0.035], { seg: 6, rad: 5 }), c))); } b.vc(s(lathe([[0.02, 0], [0.25, 0.05], [0.4, 0.24], [0.42, 0.3], [0.34, 0.24]], c, g).translate(0, 0.88, 0))); b.add(FIRE, ...flame(0, 1.02 * k, 0, 0.62 * k, 1.05 * k)); b.add(GLOW, s(tint(new THREE.CylinderGeometry(0.3, 0.22, 0.08, 10).translate(0, 1.08, 0), new THREE.Color(1.9, 0.7, 0.2)))); b.light(0, 1.5 * k, 0, 0xff9a4a, 9); }
/** 浑天仪：诸环自转 */
function armillary(b: Bag) {
  const T = b.T, g = T.gold; b.vc(cyl(2.2, 2.5, 0.4, 0, -0.05, 0, T.stoneD, 8, T.stone)); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.785; b.vc(tint(tube([V(Math.cos(a) * 1.9, 0.3, Math.sin(a) * 1.9), V(Math.cos(a) * 2.1, 1.3, Math.sin(a) * 2.1), V(Math.cos(a) * 1.75, 2.2, Math.sin(a) * 1.75)], [0.16, 0.12, 0.09], { seg: 9, rad: 7 }), T.colD, g)); } b.vc(tint(new THREE.TorusGeometry(2.0, 0.09, 6, 48).rotateX(1.571).translate(0, 2.3, 0), g));
  const ring = (R: number, w: number) => { const o: THREE.BufferGeometry[] = [tint(new THREE.TorusGeometry(R, w, 6, 48), g, 0xfff0c0)]; for (let i = 0; i < 12; i++) { const a = i * 0.5236; o.push(tint(new THREE.SphereGeometry(w * 1.7, 6, 5).translate(Math.cos(a) * R, Math.sin(a) * R, 0), 0xfff4d0)); } return o; };
  b.spin(ring(1.75, 0.055), CRY, V(0, 2.6, 0), new THREE.Euler(0.4, 0, 0.2), 0.35); b.spin(ring(1.45, 0.05), CRY, V(0, 2.6, 0), new THREE.Euler(1.1, 0, 0.6), -0.5); b.spin(ring(1.12, 0.045), CRY, V(0, 2.6, 0), new THREE.Euler(-0.5, 0, 0.9), 0.8);
  b.add(GLOW, tint(new THREE.SphereGeometry(0.42, 20, 14).translate(0, 2.6, 0), new THREE.Color(1.15, 1.0, 1.7))); b.light(0, 2.6, 0, 0xd0c0ff, 13);
}
function starlamp(b: Bag) { const T = b.T; b.vc(cyl(0.22, 0.28, 0.16, 0, 0, 0, T.stoneD, 6), cyl(0.05, 0.08, 0.9, 0, 0.14, 0, T.stone, 8), cyl(0.18, 0.06, 0.1, 0, 1.0, 0, T.gold, 8)); b.add(GLOW, tint(new THREE.OctahedronGeometry(0.17).scale(0.75, 1.4, 0.75).translate(0, 1.42, 0), new THREE.Color(1.3, 1.15, 1.9))); b.light(0, 1.4, 0, 0xd0c0ff, 8); }
/** 挑灯木柱 */
function post(b: Bag, c?: [number, number, number]) { const T = b.T; b.vc(cyl(0.06, 0.085, 2.9, 0, -0.05, 0, T.wood, 8), bx(0.36, 0.26, 0.36, 0, 0.08, 0, T.stoneD), tint(tube([V(0, 2.62, -0.15), V(0, 2.86, 0.3), V(0, 2.72, 0.72)], [0.045, 0.035], { seg: 8, rad: 6 }), T.wood), orb(0.1, 0, 2.9, 0, T.gold)); b.lantern(0, 2.76, 0.62, 1.1, c); }

export const MAKE: Record<string, (b: Bag) => void> = {
  pavilion: (b) => pavilion(b), pavilionink: (b) => pavilion(b), kiosk: (b) => pavilion(b, false), kioskink: (b) => pavilion(b, false), thatch: (b) => thatch(b), bamboohut: (b) => thatch(b, true), hut: (b) => thatch(b, true, false), waterfall, buddha, waterhouse, pagoda, bell, stonelamp2: (b) => stonelamp(b, 1.5), stonelamp: (b) => stonelamp(b, 0.9), stele: (b) => stele(b), fence, boat, censer,
  flags, stupa, cairn, lion, redwall, crystal, icearch, shardring, icelamp, goldhall, reef, clam, shellpile, shell, ringgate, obelisk, ship, mast, anchor, ribs, skull, vertebra, glowlamp, taihu, seal, brokenarch, colonnade, fallenhall, fallen, stump, jadepost, shardlet, furnace, firebowl: (b) => firebowl(b), firebowl2: (b) => firebowl(b, 1.7), armillary, starlamp, post: (b) => post(b), redpost: (b) => post(b), ghostpost: (b) => post(b),
};

// ---------- 桥、台、阶 ----------
export function drawSpan(b: Bag, s: Span, lamps = true) {
  const T = b.T, dx = s.bx - s.ax, dz = s.bz - s.az, L = Math.hypot(dx, dz), ry = Math.atan2(dx, dz), y = (t: number) => spanY(s, t), w = s.w; b.at(s.ax, 0, s.az, ry);
  if (s.kind === 'stone') {
    const sh = new THREE.Shape(), n = 22, e = 0.45, bot = Math.min(s.ya, s.yb) - 2.6; sh.moveTo(-e, bot); for (let i = 0; i <= n; i++) sh.lineTo(-e + (i / n) * (L + 2 * e), y(i / n) - 0.02); sh.lineTo(L + e, bot); const R = Math.min(2.6, L * 0.32); sh.lineTo(L / 2 + R, bot); for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI; sh.lineTo(L / 2 + Math.cos(a) * R, bot + 0.7 + Math.sin(a) * Math.min(R, y(0.5) - bot - 1.15)); } sh.lineTo(L / 2 - R, bot);
    b.vc(tint(new THREE.ExtrudeGeometry(sh, { depth: w * 2, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -w).rotateY(-Math.PI / 2), T.stoneD, T.stone)); const N = Math.round(L / 0.45); for (let i = 0; i < N; i++) b.vc(bx(w * 2 - 0.12, 0.1, L / N - 0.035, 0, y((i + 0.5) / N), ((i + 0.5) / N) * L, i % 2 ? T.stone : T.stoneD));
    for (const k of [-1, 1]) { const X = k * (w - 0.08), M = 7; for (let i = 0; i <= M; i++) { const t = i / M, Y = y(t), z = t * L; b.vc(bx(0.2, 0.9, 0.2, X, Y + 0.44, z, T.stone), orb(0.13, X, Y + 1.0, z, T.stone, 1, 1.25, 1)); if (i < M) { const t2 = (i + 1) / M, Y2 = y(t2), l = L / M, A = Math.atan2(Y2 - Y, l), H = Math.hypot(l, Y2 - Y); for (const [h, th] of [[0.7, 0.11], [0.35, 0.32]]) b.vc(tint(new THREE.BoxGeometry(0.1, th, H).rotateX(-A).translate(X, (Y + Y2) / 2 + h, z + l / 2), h > 0.5 ? T.stone : T.stoneD)); } } } return;
  }
  const N = Math.round(L / 0.28), rope = s.kind === 'rope', wood = rope ? 0x7c5c40 : T.wood, tone = (i: number) => new THREE.Color(wood).offsetHSL(0, 0, ((i * 37) % 7) * 0.012 - 0.03);
  for (let i = 0; i < N; i++) { const t = (i + 0.5) / N; b.vc(tint(box(w * 2 * (rope ? 0.94 + ((i * 13) % 5) * 0.02 : 1), 0.08, (L / N) * 0.86, 0, y(t) - 0.045, t * L), tone(i))); }
  for (const k of [-1, 1]) {
    const X = k * (w - 0.05); if (!rope) b.vc(tint(tube([V(X * 0.8, y(0) - 0.16, 0), V(X * 0.8, y(0.5) - 0.16, L / 2), V(X * 0.8, y(1) - 0.16, L)], [0.09, 0.09], { seg: 8, rad: 5 }), T.wood)); const M = Math.max(2, Math.round(L / 1.7)), H = rope ? 1.0 : 0.78, tops: THREE.Vector3[] = [];
    for (let i = 0; i <= M; i++) { const t = i / M, Y = y(t), z = t * L; const deep = rope ? 0.1 : terrainH((s.ax + s.bx) / 2, (s.az + s.bz) / 2) < -8 ? 0.45 : Math.min(3.4, Math.max(0.4, Y - lerp(terrainH(s.ax, s.az), terrainH((s.ax + s.bx) / 2, (s.az + s.bz) / 2), Math.sin(t * Math.PI)) + 0.6)); if (!rope || i === 0 || i === M) b.vc(cyl(rope ? 0.1 : 0.07, rope ? 0.12 : 0.085, H + deep, X, Y - deep, z, T.wood, 7), orb(rope ? 0.13 : 0.095, X, Y + H, z, T.gold)); tops.push(V(X, Y + H * 0.88, z)); if (rope && i && i < M) b.vc(tint(tube([V(X, Y, z), V(X, Y + H * 0.8, z)], [0.018, 0.018], { seg: 1, rad: 4 }), 0xb8a078)); }
    for (let i = 0; i < M; i++) { const m = tops[i].clone().lerp(tops[i + 1], 0.5); m.y -= rope ? 0.04 : 0.16; b.vc(tint(tube([tops[i], m, tops[i + 1]], [0.032, 0.032], { seg: 6, rad: 5 }), 0xb8a078)); }
  }
  if (lamps && !rope && L > 3.5) b.lantern(-(w - 0.05), y(1) + 1.25, L, 0.7);
}
const BAGUA = (() => { const t = canvasTex(1024, 1024, (c) => {
  c.fillStyle = '#d4d4d4'; c.fillRect(0, 0, 1024, 1024); c.translate(512, 512); c.strokeStyle = '#8f8f8f'; c.lineWidth = 5; for (const R of [500, 410, 300, 175]) { c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); } for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * 6.2832); c.beginPath(); c.moveTo(0, 410); c.lineTo(0, 500); c.stroke(); c.restore(); }
  const tri = ['101', '000', '110', '111', '010', '001', '100', '011']; c.fillStyle = '#6f7a7a'; tri.forEach((q, i) => { c.save(); c.rotate((i / 8) * 6.2832); q.split('').forEach((y1, k) => { const yy = 316 + k * 30; if (y1 === '1') c.fillRect(-55, yy, 110, 17); else { c.fillRect(-55, yy, 46, 17); c.fillRect(9, yy, 46, 17); } }); c.restore(); });
  const R = 165; c.fillStyle = '#f2f2ee'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.fillStyle = '#5c6668'; c.beginPath(); c.arc(0, 0, R, Math.PI / 2, -Math.PI / 2); c.arc(0, -R / 2, R / 2, -Math.PI / 2, Math.PI / 2); c.arc(0, R / 2, R / 2, -Math.PI / 2, Math.PI / 2, true); c.fill(); c.fillStyle = '#f2f2ee'; c.beginPath(); c.arc(0, -R / 2, 24, 0, 7); c.fill(); c.fillStyle = '#5c6668'; c.beginPath(); c.arc(0, R / 2, 24, 0, 7); c.fill();
}); t.userData.keep = true; return t; })();
const DAIS = keep(patch(new THREE.MeshLambertMaterial({ map: BAGUA, vertexColors: true }), { key: 'dais', fColor: 'diffuseColor.rgb*=.86+.24*vn3(vWP*2.7);' }));
export function drawPad(b: Bag, p: Pad, s: Site) {
  const T = b.T; b.at(p.x, 0, p.z, -Math.atan2(s.fwd[0], -s.fwd[1]));
  if (p.kind === 'dais') { b.add(DAIS, tint(new THREE.CircleGeometry(p.r - 0.05, 56).rotateX(-Math.PI / 2).translate(0, p.y, 0), new THREE.Color(T.stone).multiplyScalar(1.08))); b.vc(tint(new THREE.CylinderGeometry(p.r - 0.06, p.r + 0.1, 0.8, 56).translate(0, p.y - 0.42, 0), T.stoneD, T.stone)); return; }
  if (p.kind === 'deck') { const n = 8, R = p.r; for (let x = -R; x < R; x += 0.3) { const h = Math.sqrt(Math.max(0, R * R - x * x)); if (h > 0.2) b.vc(tint(box(0.27, 0.09, h * 2, x + 0.14, p.y - 0.05, 0), new THREE.Color(T.wood).offsetHSL(0, 0, ((x * 37) % 1) * 0.03))); } poly(n, R - 0.12, 0, 0.3927).forEach((q) => b.vc(cyl(0.1, 0.11, 3.4, q.x, p.y - 2.6, q.z, T.wood, 7), orb(0.12, q.x, p.y + 0.82, q.z, T.gold))); b.vc(tint(new THREE.TorusGeometry(R - 0.05, 0.08, 5, 40).rotateX(1.571).translate(0, p.y - 0.12, 0), T.wood)); }
}
/** 石阶：沿坡一级一级 */
export function drawStairs(b: Bag, s: Site['stairs'][number]) { const T = b.T, L = Math.hypot(s.bx - s.ax, s.bz - s.az), n = Math.round(L / 0.42); b.at(s.ax, 0, s.az, Math.atan2(s.bx - s.ax, s.bz - s.az)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, y = lerp(s.ya, s.yb, t); b.vc(bx(s.w * 2, 0.6, L / n + 0.06, 0, y - 0.24, t * L, i % 2 ? T.stone : T.stoneD)); for (const k of [-1, 1]) b.vc(bx(0.32, 0.72, L / n + 0.04, k * (s.w + 0.14), y - 0.12, t * L, T.stoneD)); } }
