import * as THREE from 'three';
import { clamp, lerp, smooth } from '../core/noise';
import { Beast } from './kit';
import { C, Rig, V, eye, lock, proto, sph, spike, tint, type Made, type P3, type Proto } from './rig';

/** 四足通用骨架的尺寸。y、z 皆为静止位姿 */
export interface Quad {
  H: number; /** 躯干中心高 */ L: number; /** 躯干中心到胸 */ Lb: number; /** 到臀 */
  chest: P3; waist: [number, number]; rump: P3;
  neck: [number, number][]; /** 相对胸：颈根、颈中、头，各 [y,z] */ nr: [number, number, number];
  fx: number; fy: number; fz: number; bx: number; by: number; bz: number; /** 腿根，y 相对胸臀 */
  r: number; rb?: number; foot: 'hoof' | 'cloven' | 'paw'; fs?: number;
  coat: number; sock: number; nail: number; belly?: number;
  tail: { n: number; seg: number; y: number; z: number; dy: number; dz: number };
  stride: number; bounce?: number;
}

export function trunk(r: Rig, q: Quad) {
  const { H, L, Lb } = q, [cx, cy, cz] = q.chest, [rx, ry, rz] = q.rump, [wx, wy] = q.waist; r.base = C(q.coat);
  r.bone('barrel', null, 0, H, 0); r.bone('chest', 'barrel', 0, 0, L); r.bone('rump', 'barrel', 0, 0, -Lb); let up = 'chest', py = 0, pz = 0; q.neck.forEach(([y, z], i) => { const n = i === 2 ? 'head' : `neck${i}`; r.bone(n, up, 0, y - py, z - pz); up = n; py = y; pz = z; });
  r.ball('chest', [0, 0, 0], [cx, cy, cz], { k: 0.12 }); r.ball('chest', [0, -cy * 0.22, cz * 0.42], [cx * 0.74, cy * 0.72, cz * 0.7], { k: 0.1 });
  r.cap('barrel', [0, 0, L * 0.7], [0, 0.01, -Lb * 0.7], wy, wy, { s: [wx / wy, 1, 1], k: 0.14 }); r.ball('rump', [0, ry * 0.05, 0], [rx, ry, rz], { k: 0.12 });
  // 颈
  const N = q.neck, seg = (b: string, a: [number, number], e: [number, number], ra: number, rb: number) => r.cap(b, [0, 0, 0], [0, e[0] - a[0], e[1] - a[1]], ra, rb, { k: 0.1 }); r.cap('chest', [0, N[0][0] - 0.1, N[0][1] - 0.12], [0, N[0][0], N[0][1]], q.nr[0] * 1.08, q.nr[0], { k: 0.12 }); seg('neck0', N[0], N[1], q.nr[0], q.nr[1]); seg('neck1', N[1], N[2], q.nr[1], q.nr[2]);
  // 四肢：肩胛与股肌先隆起，再逐节收细，膝踝略突
  const R = q.r, Rb = q.rb ?? R * 1.06, fs = q.fs ?? 1;
  r.two((s, S) => {
    const Yf = H + q.fy, Yb = H + q.by, k1 = -Yf * 0.46, k2 = -Yf * 0.84, h1: P3 = [0, -Yb * 0.4, 0.1 * Yb], h2: P3 = [0, -Yb * 0.72, -0.1 * Yb];
    r.bone(`f${S}_h`, 'chest', s * q.fx, q.fy, q.fz); r.bone(`f${S}_k`, `f${S}_h`, 0, k1, -0.01); r.bone(`f${S}_f`, `f${S}_k`, 0, k2 - k1, 0.012); r.bone(`b${S}_h`, 'rump', s * q.bx, q.by, q.bz); r.bone(`b${S}_k`, `b${S}_h`, ...h1); r.bone(`b${S}_f`, `b${S}_k`, 0, h2[1] - h1[1], h2[2] - h1[2]);
    r.ball('chest', [s * cx * 0.72, q.fy * 0.3, q.fz * 0.6], [cx * 0.42, cy * 0.72, cz * 0.62], { k: 0.09, rot: [0.35, 0, 0] });
    r.cap(`f${S}_h`, [0, 0.04, 0], [0, k1, -0.01], R * 1.72, R * 1.02, { k: 0.07 }).ball(`f${S}_k`, [0, 0, 0.012], [R * 1.06, R * 1.12, R * 1.1], { k: 0.04 }).cap(`f${S}_k`, [0, 0, 0], [0, k2 - k1, 0.012], R * 0.98, R * 0.76, { k: 0.04, c: q.sock });
    r.ball(`b${S}_h`, [-s * 0.02, -0.02, 0.0], [rx * 0.52, Yb * 0.3, rz * 0.72], { k: 0.09, rot: [-0.35, 0, 0] }).cap(`b${S}_h`, [0, -0.06, 0.02], h1, Rb * 1.75, Rb * 1.12, { k: 0.08 }).cap(`b${S}_k`, [0, 0, 0], [0, h2[1] - h1[1], h2[2] - h1[2]], Rb * 1.1, Rb * 0.74, { k: 0.05 }).ball(`b${S}_f`, [0, 0.005, -0.012], [Rb * 0.8, Rb * 0.92, Rb * 0.9], { k: 0.03, c: q.sock });
    for (const [f, y, z, a] of [[`f${S}_f`, -(Yf + k2), 0.03, 0], [`b${S}_f`, -(Yb + h2[1]), 0.09 * Yb, 1]] as [string, number, number, number][]) {
      const w = (a ? Rb : R) * fs; if (q.foot === 'paw') {
        r.cap(f, [0, 0, 0], [0, y + w * 0.75, z], w * 0.8, w * 0.95, { k: 0.04, c: q.sock }).ball(f, [0, y + w * 0.62, z + w * 0.5], [w * 1.25, w * 0.66, w * 1.45], { k: 0.04, c: q.sock });
        for (const t of [-1, 0, 1]) { r.ball(f, [t * w * 0.72, y + w * 0.5, z + w * (1.55 - Math.abs(t) * 0.22)], [w * 0.46, w * 0.5, w * 0.62], { k: 0.012, c: q.sock }); r.add(f, spike([[t * w * 0.75, y + w * 0.52, z + w * (1.95 - Math.abs(t) * 0.22)], [t * w * 0.79, y + w * 0.5, z + w * (2.3 - Math.abs(t) * 0.22)], [t * w * 0.8, y + w * 0.16, z + w * (2.5 - Math.abs(t) * 0.22)]], w * 0.17, q.nail, 0xf2ead8, 6, 5)); }
      } else {
        r.cap(f, [0, 0, 0], [0, y * 0.45, z * 0.5], w * 0.74, w * 0.88, { k: 0.03, c: q.sock }); const h = -y * 0.56, cl = q.foot === 'cloven';
        for (const t of cl ? [-1, 1] : [0]) r.add(f, tint(new THREE.CylinderGeometry(w * (cl ? 0.55 : 0.94), w * (cl ? 0.72 : 1.28), h, 14, 1).applyMatrix4(new THREE.Matrix4().makeShear(0, 0, 0, 0.0, 0, -0.18)).scale(1, 1, cl ? 1.5 : 1.12).translate(t * w * 0.6, y + h / 2, z * 0.8 + w * 0.12), q.nail, C(q.nail).lerp(C(0xc9b48c), 0.35).getHex()));
      }
    }
  });
  let u = 'rump'; for (let i = 0; i < q.tail.n; i++) { r.bone(`tail${i}`, u, 0, i ? q.tail.dy * q.tail.seg : q.tail.y, i ? q.tail.dz * q.tail.seg : q.tail.z); u = `tail${i}`; }
}

/** 头：颅、颊、眉骨、吻、鼻、下颌。坐标相对头骨节 */
export interface Head { R: P3; y: number; z: number; /** 吻端 */ my: number; mz: number; r0: number; r1: number; mw?: number; cheek?: [number, number, number, number]; brow?: number; coat?: number; muzzle?: number; nose?: number; noseR?: [number, number, number]; jaw?: number; jr?: number; mouthC?: number; teeth?: number; tk?: number; /** 下牙外露 */ low?: boolean; /** 无鼻镜时的鼻孔色 */ nos?: number }
export function head(r: Rig, h: Head) {
  const { R, y, z, my, mz, r0, r1 } = h, mw = h.mw ?? 1, mc = h.muzzle, c = h.coat; r.part = 0;
  r.ball('head', [0, y, z], R, { k: 0.09, c }); r.cap('head', [0, lerp(y, my, 0.55), z + R[2] * 0.45], [0, my, mz - r1], r0, r1, { s: [mw, 1, 1], k: 0.08, c: mc ?? c });
  const [cx, cy, cz, cr] = h.cheek ?? [R[0] * 0.55, y - R[1] * 0.38, z + R[2] * 0.4, R[0] * 0.52]; r.two((s) => { r.ball('head', [s * cx, cy, cz], [cr, cr * 0.9, cr * 1.05], { k: 0.07, c }); if (h.brow) r.ball('head', [s * R[0] * 0.5, y + R[1] * 0.46, z + R[2] * 0.68], [R[0] * 0.36, h.brow, R[2] * 0.26], { k: 0.05, c, rot: [0.3, s * 0.5, -s * 0.12] }); });
  const jy = my - r1 * 0.35, J = h.jaw ?? 0.42, jl = mz - r1 * 0.75 - z * 0.6; r.bone('jaw', 'head', 0, lerp(y, my, 0.8) - r0 * 0.35, z * 0.6); const jb = r.o('jaw').clone().sub(r.o('head'));
  r.part = 1; r.cells[1] = r.cell * 0.8; r.cap('jaw', [0, -r0 * 0.12, 0], [0, jy - r1 * 0.42 - jb.y, jl - r1 * 0.35], h.jr ?? r0 * 0.72, r1 * (0.62 + J * 0.2), { s: [mw * 0.92, 0.72, 1], k: 0.05, c: mc ?? c }); r.part = 0;
  r.add('head', sph(r1 * 0.86, 0, my - r1 * 0.32, mz - r1 * 1.5, h.mouthC ?? 0x7a2f34, mw * 0.95, 0.5, 1.6), -1); r.add('jaw', sph(r1 * 0.6, 0, jy - r1 * 0.12 - jb.y, jl - r1 * 0.75, 0xc9706a, mw * 0.85, 0.42, 1.5), -1);
  const [nx, ny, nz] = h.noseR ?? [r1 * 0.52, r1 * 0.38, r1 * 0.34]; if (h.nose !== undefined) { r.add('head', sph(1, 0, my + r1 * 0.5, mz - r1 * 0.06, h.nose, nx, ny, nz)); r.two((s) => r.add('head', sph(nx * 0.24, s * nx * 0.5, my + r1 * 0.42, mz + nz * 0.72, 0x241a1c, 1.1, 0.9, 0.5))); }
  else if (h.nos) r.two((s) => { const q = r.surf('head', [0, my + r1 * 0.15, mz - r1 * 1.1], [s * 0.62, 0.3, 0.75]); r.add('head', sph(r1 * 0.2, q.p[0], q.p[1], q.p[2], h.nos!, 0.8, 1.15, 0.6), 0); });
  if (h.teeth) { const T = h.teeth, n = h.tk ?? 2; r.two((s) => { for (let i = 0; i < n; i++) { const big = i === 0, X = s * r1 * mw * (0.55 + i * 0.13), Z = mz - r1 * (0.42 + i * 0.55); r.add('head', spike([[X, my - r1 * 0.42, Z], [X * 1.04, my - r1 * 0.42 - T * 0.5, Z + 0.004], [X, my - r1 * 0.42 - T * (big ? 1 : 0.55), Z - 0.01]], T * (big ? 0.2 : 0.15), 0xf6efdc, 0xffffff, 6, 5)); if (h.low) r.add('jaw', spike([[X * 0.86, jy - r1 * 0.2 - jb.y, Z - jb.z - r1 * 0.24], [X * 0.9, jy + T * 0.2 - jb.y, Z - jb.z - r1 * 0.24], [X * 0.86, jy + T * (big ? 0.6 : 0.3) - jb.y, Z - jb.z - r1 * 0.26]], T * 0.15, 0xf6efdc, 0xffffff, 6, 4)); } }); }
  r.bone('mouth', 'head', 0, my - r1 * 0.3, mz + 0.05);
}
/** 耳：外廓与内耳两片，另挂绒毛 */
export function ears(r: Rig, at: [number, number, number], dir: P3, len: number, wid: number, c: number, tip: number, inner: number, o: { bend?: P3; tuft?: number; thick?: number } = {}) {
  r.two((s, S) => {
    const n = `ear${S}`, d: P3 = [s * dir[0], dir[1], dir[2]], b = o.bend ?? [0, 0, -0.1], B: P3 = [s * b[0], b[1], b[2]], F: P3 = [s * 0.35, 0, 1]; r.bone(n, 'head', s * at[0], at[1], at[2]);
    r.add(n, [lock([0, -0.03, 0], d, len, wid, B, c, tip, { thick: o.thick ?? 0.34, face: F, seg: 9, tip: 0.55 }), lock([s * 0.012, 0.0, wid * 0.22], d, len * 0.8, wid * 0.62, B, C(inner).multiplyScalar(0.8).getHex(), inner, { thick: 0.3, face: F, seg: 7, tip: 0.55 })]);
    if (o.tuft !== undefined) r.add(n, [-1, 0, 1].map((k) => lock([k * wid * 0.3, 0.0, wid * 0.3], [d[0] - s * 0.25 + k * 0.12, d[1] * 0.8, 0.35], len * 0.42, wid * 0.17, [0, 0.1, 0.1], o.tuft!, 0xffffff, { seg: 4 })));
  });
}
export const pair = (r: Rig, from: P3, dir: P3, R: number, iris: number, o: Parameters<typeof eye>[8] = {}) => r.two((s, S) => { eye(r, 'head', `eye${S}`, s, [s * from[0], from[1], from[2]], [s * dir[0], dir[1], dir[2]], R, iris, o); });

interface Limb { h: THREE.Bone; k: THREE.Bone; f: THREE.Bone; par: THREE.Bone; H: THREE.Vector3; foot: THREE.Vector3; A: THREE.Vector3; l1: number; l2: number; r1: number; r2: number; back: boolean; walk: number; run: number; s: number }
const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), W = V(0, 0, 0), ang = (y: number, z: number) => Math.atan2(z, -y);

/** 四足兽：站、走、奔、伏、扬、腾、摇首、张口皆由 Pose 与速度驱动，足端逆解踩地。 */
export abstract class QuadBeast extends Beast {
  protected B!: Made['B']; protected M!: Made; protected q!: Quad; protected S = 1; private limbs: Limb[] = []; private next = 1 + Math.random() * 3; private seed = Math.random() * 9; protected tails = ['tail']; private tn = 0;
  /** 颈与头的静止俯仰微调 */ protected calm = 0; protected idleHead = 1; protected tailUp = 0; /** 目中常亮的光 */ protected ember = 0.25;
  protected raise(scene: THREE.Scene, q: Quad, p: Proto, scale: number, shadow: number) {
    this.q = q; this.S = scale; const m = (this.M = p.make(this.body)), B = (this.B = m.B); this.body.scale.setScalar(scale); this.tn = q.tail.n;
    const r = p.r, L = (S: string, back: boolean, walk: number, run: number, s: number): Limb => { const n = back ? 'b' : 'f', h = r.o(`${n}${S}_h`), k = r.o(`${n}${S}_k`), f = r.o(`${n}${S}_f`); return { h: B[`${n}${S}_h`], k: B[`${n}${S}_k`], f: B[`${n}${S}_f`], par: B[back ? 'rump' : 'chest'], H: B[`${n}${S}_h`].position.clone(), foot: V(f.x, 0, f.z), A: V(0, f.y, 0), l1: Math.hypot(k.y - h.y, k.z - h.z), l2: Math.hypot(f.y - k.y, f.z - k.z), r1: ang(k.y - h.y, k.z - h.z), r2: ang(f.y - k.y, f.z - k.z), back, walk, run, s }; };
    this.limbs = [L('L', false, 0, 0.02, -1), L('R', false, 0.5, 0.14, 1), L('L', true, 0.75, 0.52, -1), L('R', true, 0.25, 0.62, 1)]; this.mouthO = B.mouth ?? B.head; this.stride = q.stride * scale; this.finish(scene, shadow); if (m.glow) this.lines.push(m.glow); this.root.userData.tris = p.tris;
  }
  protected scaleBody() { this.body.scale.multiplyScalar(this.S); }
  protected animate(dt: number, t: number) {
    const p = this.pose, { q, B } = this, v = this.speed, m = smooth(0.08, 1.1, v), run = smooth(2.8, 5.6, v), air = smooth(0.08, 0.6, p.y), a = this.phase * 6.28319, br = Math.sin(t * 2.1 + this.seed), fl = this.flinch, leg = q.H + q.fy; this.scaleBody();
    this.stride = q.stride * this.S * (1 + run * 0.95); const bo = q.bounce ?? 1;
    // 躯干：呼吸、行走时左右轻摆、奔跑时前后起伏
    const pitch = -p.rear * 0.78 + p.crouch * 0.1 + run * 0.1 * Math.sin(a + 0.6) * bo - air * 0.05 - fl * 0.08; B.barrel.rotation.set(pitch, Math.sin(a) * 0.045 * m * (1 - run), Math.sin(a) * 0.05 * m * (1 - run) - this.turn * 0.035 * m);
    B.barrel.position.y = q.H + br * 0.008 - p.crouch * leg * 0.42 + (m * (1 - run) * 0.02 * Math.cos(a * 2) + run * 0.06 * Math.sin(a - 0.5)) * bo + p.rear * (Math.sin(0.78 * p.rear) * q.Lb * 0.92); B.barrel.position.z = -p.rear * 0.06 - p.crouch * 0.03;
    const flex = run * 0.2 * Math.sin(a + 0.3) * bo; B.chest.rotation.set(-flex * 0.7 + p.crouch * 0.08, this.look * 0.08 + this.turn * 0.05, 0); B.rump.rotation.set(flex + p.rear * 0.2, -Math.sin(a) * 0.06 * m * (1 - run) - this.turn * 0.07, 0); B.chest.scale.set(1 + br * 0.012, 1 + br * 0.008, 1);
    // 颈首
    const nod = m * (1 - run) * Math.sin(a * 2 + 0.6) * 0.045 + run * Math.sin(a + 1.6) * 0.09, gz = p.headP * 0.85; B.neck0.rotation.set(this.calm + br * 0.018 + gz * 0.62 + p.rear * 0.3 + nod - fl * 0.28 + p.crouch * 0.16 + run * 0.12, this.look * 0.32 + this.turn * 0.05, 0); B.neck1.rotation.set(gz * 0.38 + nod * 0.6 - p.crouch * 0.05 + run * 0.06 - fl * 0.12, this.look * 0.3, 0);
    B.head.rotation.set(gz * 0.45 + p.rear * 0.3 - p.crouch * 0.12 - nod * 1.1 - run * 0.16 + p.headY * 0 + Math.sin(t * 1.3 + this.seed) * 0.02 * this.idleHead + fl * 0.2, this.look * 0.38 + p.headY, Math.sin(t * 0.6 + this.seed) * 0.05 * this.idleHead * (1 - m));
    B.jaw.rotation.x = clamp(p.jaw * 0.62 + fl * 0.3 + run * 0.06 + Math.max(0, br) * 0.02, 0, 0.95);
    // 耳：偶尔一抖；奔跑、受击时向后贴
    for (const [n, s] of [['earL', -1], ['earR', 1]] as const) { const e = B[n]; if (e) e.rotation.set(-run * 0.4 - fl * 0.7 - p.jaw * 0.25 + (Math.sin(t * 0.83 + s * 2 + this.seed) > 0.95 ? Math.sin(t * 34) * 0.28 : 0), 0, s * (Math.sin(t * 0.9 + s) * 0.04 + fl * 0.25)); }
    this.next -= dt; const wink = this.next < 0.13 ? 0.08 : 1 - fl * 0.5; if (this.next < 0) this.next = 2 + Math.random() * 3.6; for (const n of ['eyeL', 'eyeR']) if (B[n]) B[n].scale.y = lerp(B[n].scale.y, wink, 0.5);
    // 尾：逐节滞后
    for (const T of this.tails) for (let i = 0; i < this.tn; i++) { const g = B[`${T}${i}`]; if (g) this.wag(g, T, i, t, m, run, air); }
    // 四足
    B.barrel.updateMatrix(); const beta = lerp(0.62, 0.38, run); for (const L of this.limbs) {
      L.par.updateMatrix(); M.multiplyMatrices(B.barrel.matrix, L.par.matrix); M2.copy(M).invert(); const base = B.barrel.rotation.x + L.par.rotation.x, S = (this.stride / this.S) * beta * m, u = (this.phase + lerp(L.walk, L.run, run) + 1) % 1, sw = u < beta ? 0 : (u - beta) / (1 - beta), st = u / beta;
      let z = u < beta ? S * (0.5 - st) : S * (smooth(0, 1, sw) - 0.5), y = sw > 0 ? Math.sin(sw * Math.PI) * (0.1 + run * 0.12) * leg * 1.5 * m : 0, f = sw > 0 ? Math.sin(sw * Math.PI) * 0.95 * m * (1 - sw * 0.7) : 0; z += L.foot.z + (L.back ? -run * 0.02 : run * 0.05);
      // 伏低时前足前伸
      z += p.crouch * (L.back ? 0.03 : 0.1); if (air > 0) { z = lerp(z, L.foot.z + (L.back ? -0.24 : 0.2) * leg + (L.back ? -1 : 1) * clamp(-p.pitch, -0.5, 0.5) * 0.2, air); y = lerp(y, leg * (L.back ? 0.2 : 0.38), air); f = lerp(f, L.back ? 1.0 : 0.9, air); }
      W.set(L.foot.x, y + L.A.y, z); if (!L.back && p.rear > 0.01) { const sh = V(L.foot.x, L.H.y, L.H.z).applyMatrix4(M); W.lerp(sh.add(V(0, -leg * 0.24 + Math.sin(t * 9 + L.s * 1.4) * 0.05, leg * 0.5 + Math.cos(t * 9 + L.s * 1.4) * 0.05)), p.rear); f = lerp(f, 0.9, p.rear); }
      W.applyMatrix4(M2); const dy = W.y - L.H.y, dz = W.z - L.H.z, D = clamp(Math.hypot(dy, dz), Math.abs(L.l1 - L.l2) + 0.01, (L.l1 + L.l2) * 0.998), g = ang(dy, dz), A = Math.acos(clamp((L.l1 * L.l1 + D * D - L.l2 * L.l2) / (2 * L.l1 * D), -1, 1)), h = g + A, kz = L.H.z + Math.sin(h) * L.l1, ky = L.H.y - Math.cos(h) * L.l1, ty = L.H.y - Math.cos(g) * D, tz = L.H.z + Math.sin(g) * D, s2 = ang(ty - ky, tz - kz);
      L.h.rotation.x = L.r1 - h; L.k.rotation.x = L.r2 - s2 - L.h.rotation.x; L.f.rotation.x = f - base - L.h.rotation.x - L.k.rotation.x;
    }
    this.M.mat.userData.glow.value = this.ember + p.glow * 1.3;
    this.extra(dt, t, m, run, a);
  }
  protected wag(g: THREE.Bone, _T: string, i: number, t: number, m: number, run: number, air: number) { g.rotation.x = (i ? 0.06 : this.tailUp) + (i ? 0.1 : 0.45) * run + Math.sin(t * 1.9 - i * 0.7 + this.seed) * 0.05 + air * 0.12 - this.flinch * 0.2; g.rotation.y = Math.sin(t * (2 + m * 2) - i * 0.75) * (0.13 + m * 0.07) - this.turn * 0.1; }
  protected extra(_dt: number, _t: number, _m: number, _run: number, _a: number) {}
}
export { proto };
