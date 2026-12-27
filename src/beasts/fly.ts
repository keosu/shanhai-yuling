import * as THREE from 'three';
import { clamp, lerp, smooth } from '../core/noise';
import { Beast } from './kit';
import { C, GOLD, V, band, eye as _e, lin, lock, pendant, pipe, proto, sph, spike, tint, type Made, type P3, type Rig } from './rig';

export interface Plume { arm: number; cov: number; cov2: number; sec: number; pri: number; tip: number }
/** 三节羽翼：肱、尺、掌。飞羽、大覆羽、小覆羽三层叠压，每片皆有厚度与描边 */
export function wings(r: Rig, up: string, at: P3, k: number, c: Plume, o: { name?: string; n?: number; flat?: number; edge?: number } = {}) {
  const N = o.name ?? 'w', fl = o.flat ?? 0.13, F = (s: number, root: P3, d: P3, L: number, w: number, a: number, b: number, y = 0) => lock([s * root[0] * k, root[1] * k + y, root[2] * k], [s * d[0], d[1], d[2]], L * k, w * k, [0, -0.05, 0], a, b, { thick: fl, face: [0, 1, 0], tip: 0.32, seg: 6 });
  r.two((s, S) => {
    const b0 = r.bone(`${N}${S}0`, up, s * at[0], at[1], at[2]), b1 = r.bone(`${N}${S}1`, b0, s * 0.42 * k, 0, 0.05 * k), b2 = r.bone(`${N}${S}2`, b1, s * 0.46 * k, 0, -0.03 * k);
    r.add(b0, pipe([[0, 0, 0], [s * 0.2 * k, 0.02 * k, 0.045 * k], [s * 0.42 * k, 0, 0.05 * k]], [0.062 * k, 0.055 * k, 0.04 * k], c.arm, c.arm, 9, 6)); r.add(b1, pipe([[0, 0, 0], [s * 0.23 * k, 0.015 * k, 0.03 * k], [s * 0.46 * k, 0, -0.03 * k]], [0.042 * k, 0.038 * k, 0.026 * k], c.arm, c.arm, 9, 6)); r.add(b2, pipe([[0, 0, 0], [s * 0.18 * k, 0, -0.04 * k], [s * 0.34 * k, 0, -0.14 * k]], [0.034 * k, 0.03 * k, 0.012 * k], c.arm, c.cov, 8, 5));
    for (let i = 0; i < 4; i++) { const x = 0.06 + i * 0.1; r.add(b0, [F(s, [x, -0.01, 0], [0.06 + i * 0.04, -0.02, -1], 0.62 + i * 0.04, 0.095, c.sec, c.tip, -0.012 * k), F(s, [x, 0.012, 0.03], [0.1 + i * 0.03, 0, -1], 0.38, 0.085, c.cov, c.cov2), F(s, [x, 0.035, 0.085], [0.1, 0, -1], 0.25, 0.076, c.arm, c.cov, 0.01 * k)]); }
    for (let i = 0; i < 5; i++) { const x = 0.03 + i * 0.098; r.add(b1, [F(s, [x, -0.01, 0], [0.1 + i * 0.055, -0.02, -1], 0.74 + i * 0.05, 0.095, c.sec, c.tip, -0.012 * k), F(s, [x, 0.012, 0.02], [0.14 + i * 0.05, 0, -1], 0.42 + i * 0.015, 0.085, c.cov, c.cov2), F(s, [x, 0.03, 0.065], [0.15, 0, -1], 0.26, 0.074, c.arm, c.cov, 0.01 * k)]); }
    const n = o.n ?? 8; for (let i = 0; i < n; i++) { const f = i / (n - 1), a = 0.32 + f * 1.12; r.add(b2, F(s, [0.02 + f * 0.3, -0.008 + (i % 2) * 0.006, -0.01 - f * 0.12], [Math.sin(a), 0.02, -Math.cos(a)], 0.96 + Math.sin(f * 2.6) * 0.16, 0.088, c.pri, c.tip, -0.012 * k)); if (i < n - 2) r.add(b2, F(s, [0.02 + f * 0.27, 0.016, 0.0 - f * 0.1], [Math.sin(a), 0.02, -Math.cos(a)], 0.48, 0.078, c.cov, c.cov2)); if (i < n - 3) r.add(b2, F(s, [0.02 + f * 0.25, 0.034, 0.012 - f * 0.08], [Math.sin(a), 0.02, -Math.cos(a)], 0.25, 0.062, c.arm, c.cov, 0.008 * k)); }
  });
}
/** 开合与扑扇。open 0 收拢贴身,1 展开;beat 为扑扇相位，amp 为幅度 */
export function flap(B: Record<string, THREE.Bone>, open: number, beat: number, amp: number, o: { name?: string; up?: number; droop?: number; back?: number; fold?: number; /** 展开时翼面前倾，正面看得见羽面 */ tilt?: number; /** 收拢时羽面下垂 */ hang?: number } = {}) {
  const N = o.name ?? 'w', f0 = Math.sin(beat) * amp, f1 = Math.sin(beat - 0.75) * amp, f2 = Math.sin(beat - 1.4) * amp, up = o.up ?? 0.3, dr = o.droop ?? 1.38, bk = o.back ?? 0.8;
  for (const [S, s] of [['L', -1], ['R', 1]] as const) { const w = B[`${N}${S}0`]; w.rotation.order = 'ZYX'; w.rotation.set(-0.06 * Math.cos(beat) * amp * open - lerp(o.hang ?? 0, o.tilt ?? 0.2, open), s * lerp(bk, -0.06, open), s * lerp(-dr, up + f0 * 0.62, open)); w.scale.setScalar(lerp(o.fold ?? 0.66, 1, open)); B[`${N}${S}1`].rotation.set(0, s * lerp(-0.62, 0.02 + Math.max(0, -f1) * 0.12, open), s * lerp(-0.04, 0.06 + f1 * 0.45, open)); B[`${N}${S}2`].rotation.set(0, s * lerp(0.62, 0.04 + Math.max(0, -f2) * 0.2, open), s * lerp(0, 0.02 + f2 * 0.42, open)); }
}
/** 覆瓦状鳞羽：u 为展开坐标 */
export const SCALE = (u: string, line: number, k: string) => `{ vec2 u=${u}; vec2 g=vec2(u.x+mod(floor(u.y),2.)*.5,u.y), f=fract(g); float d=length(vec2(f.x-.5,f.y*.86)); float e=smoothstep(.40,.47,d)*(1.-smoothstep(.55,.62,d)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(line)},e*(${k})); diffuseColor.rgb*=1.+.10*(1.-smoothstep(.0,.42,d))*(${k}); }`;

// ---------- 毕方 ----------
/** 毕方：状如鹤，一足，赤文青质而白喙。尾羽拖焰。 */
export class Bifang extends Beast {
  el = 1 as const; name = '毕方'; h = 2.15; mid = 1.1; shot: [number, number, number, number] = [0.62, 2.08, 2.5, 1.83]; private B: Made['B']; private M: Made; private next = 2; private seed = Math.random() * 9;
  constructor(scene: THREE.Scene) {
    super(); this.stride = 1.15; const p = proto('bifang', (r) => {
      r.base = C(0x4d8a94); r.cell = 0.026; r.bone('torso', null, 0, 1.06, 0); let py = 0.16, pz = 0.2, up = r.bone('neck0', 'torso', 0, py, pz); const N: [number, number][] = [[0.34, 0.3], [0.54, 0.3], [0.74, 0.25]]; N.forEach(([y, z], i) => { up = r.bone(i < 2 ? `neck${i + 1}` : 'head', up, 0, y - py, z - pz); py = y; pz = z; });
      // 身
      r.cap('torso', [0, 0.02, 0.12], [0, 0.0, -0.2], 0.25, 0.215, { s: [0.98, 1, 1], k: 0.1 }).ball('torso', [0, -0.03, 0.2], [0.215, 0.22, 0.2], { k: 0.09 }).cap('torso', [0, 0.02, -0.2], [0, 0.13, -0.5], 0.19, 0.06, { s: [1, 0.8, 1], k: 0.12 }); r.two((s) => r.ball('torso', [s * 0.17, 0.06, 0.07], [0.09, 0.15, 0.2], { k: 0.07 })); r.ball('torso', [0, -0.16, -0.06], [0.14, 0.12, 0.15], { k: 0.09 });
      r.cap('torso', [0, 0.08, 0.13], [0, 0.17, 0.2], 0.17, 0.14, { k: 0.1 }).cap('neck0', [0, 0, 0], [0, 0.18, 0.1], 0.135, 0.095, { k: 0.08 }).cap('neck1', [0, 0, 0], [0, 0.2, 0.0], 0.092, 0.078, { k: 0.06 }).cap('neck2', [0, 0, 0], [0, 0.2, -0.05], 0.077, 0.08, { k: 0.05 });
      r.ball('head', [0, 0.06, 0.04], [0.165, 0.16, 0.175], { k: 0.06 }).two((s) => { r.ball('head', [s * 0.09, 0.025, 0.1], [0.08, 0.08, 0.09], { k: 0.05, c: 0xe9efe4 }); r.ball('head', [s * 0.085, 0.13, 0.12], [0.06, 0.028, 0.06], { k: 0.04 }); }).ball('head', [0, 0.02, 0.18], [0.075, 0.065, 0.08], { k: 0.05, c: 0xe9efe4 });
      const deep = C(0x2f6474), pale = C(0xe8efe4), red = C(0xc25a42); r.paint = (q, n, c, b) => { if (b === 'head') { c.lerp(red, smooth(0.3, 0.8, n.y) * smooth(1.86, 1.92, q.y) * 0.9); return 0; } c.lerp(pale, smooth(0.1, -0.6, n.y) * 0.85 + smooth(0.24, 0.42, q.z) * smooth(1.5, 1.2, q.y) * 0.7).lerp(deep, smooth(0.3, 0.95, n.y) * 0.8); return b === 'torso' ? 1 : 0.6; };
      r.pattern = `if(vR.w>.04){ ${SCALE('vec2(atan(vR.x,abs(vR.y-1.0)+.12)*4.6,-vR.z*8.6+1.5)', 0x2f6474, '.42*vR.w*step(vR.y,1.36)')} float a=abs(vR.x); float s=sin(vR.z*26.+a*13.+sin(vR.y*17.)*1.1); float band=smoothstep(.62,.80,s)*smoothstep(.98,1.12,vR.y); float nk=smoothstep(.55,.75,sin(vR.y*52.+sin(atan(vR.x,vR.z-.28)*3.)*1.2))*smoothstep(1.30,1.40,vR.y)*(1.-smoothstep(1.66,1.74,vR.y)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0xc25a42)},max(band*step(vR.y,1.36),nk)*.92); }`;
      // 白喙:上下两片
      r.add('head', tint(new THREE.ConeGeometry(0.058, 0.44, 14).scale(1, 1, 0.8).rotateX(Math.PI / 2 + 0.06).translate(0, 0.03, 0.42), 0xd9cfb4, 0xfffaf0)); r.bone('jaw', 'head', 0, 0.0, 0.16); r.add('jaw', tint(new THREE.ConeGeometry(0.04, 0.3, 12).scale(1, 1, 0.6).rotateX(Math.PI / 2 + 0.05).translate(0, -0.028, 0.14), 0xe6dcc4, 0xfdf6e6)); r.add('jaw', sph(0.03, 0, 0.0, 0.05, 0xb5524a, 0.9, 0.5, 2), -1); r.bone('mouth', 'head', 0, 0.0, 0.64);
      r.two((s, S) => { _eye(r, s, S, [s * 0.02, 0.065, 0.06], [s * 0.8, 0.12, 0.6], 0.064, 0xe89a3a); });
      // 冠羽
      r.bone('crest', 'head', 0, 0.19, -0.02); [[0, 0.36], [-1, 0.3], [1, 0.3], [0, 0.26], [0, 0.18]].forEach(([s, L], i) => r.add('crest', lock([s * 0.025, -0.01 - i * 0.012, 0.05 - i * 0.035], [s * 0.28, 1 - i * 0.17, -0.3 - i * 0.24], L, 0.04, [0, 0.1, -0.5], i % 2 ? 0xa8452f : 0xc25a42, i % 2 ? 0xf0b060 : 0xe98a4c, { seg: 7, thick: 0.35 })));
      r.glow('crest', [0, 1].map((i) => sph(0.016, 0, 0.33 - i * 0.13, -0.27 - i * 0.05, 0xffc060)));
      // 颈底蓑羽
      for (let k = 0; k < 2; k++) for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283 + k * 0.31; r.lock('neck0', [Math.sin(a) * 0.12, 0.05 - k * 0.06, 0.05 + Math.cos(a) * 0.12 - k * 0.02], [Math.sin(a) * 0.7, -0.75, Math.cos(a) * 0.55 - 0.1], 0.2 + k * 0.04, 0.05, [0, -0.1, -0.15], k ? 0x2f6474 : 0x4d8a94, k ? 0x6fa9ae : 0xdfeae0, { seg: 5 }); }
      wings(r, 'torso', [0.2, 0.13, 0.12], 0.92, { arm: 0x3f7886, cov: 0x4d8a94, cov2: 0x9cc6c2, sec: 0x2f6474, pri: 0x356a78, tip: 0xd9764a });
      // 尾：青羽打底，赤羽带焰，末端如孔雀翎
      let u = 'torso'; for (let i = 0; i < 4; i++) { r.bone(`tail${i}`, u, 0, i ? 0.0 : 0.13, i ? -0.3 : -0.42); u = `tail${i}`; }
      const T = (i: number, x: number, d: P3, L: number, w: number, a: number, b: number) => r.add(`tail${i}`, lock([x, 0.01 - Math.abs(x) * 0.7, 0.04], [d[0], d[1] - Math.abs(d[0]) * 0.55, d[2]], L, w * 1.2, [0, 0.06, 0], a, b, { thick: 0.18, tip: 0.36, seg: 7, face: [d[0] * 5, 1, 0] })); for (const s of [-2, -1, 0, 1, 2]) { T(0, s * 0.03, [s * 0.2, -0.02, -1], 0.5, 0.07, 0x2f6474, 0x6fa9ae); T(1, s * 0.035, [s * 0.16, 0, -1], 0.5, 0.062, 0x9a3f30, 0xd9764a); } for (const s of [-1, 0, 1]) { T(2, s * 0.05, [s * 0.16, 0.02, -1], 0.52, 0.056, 0xc25a42, 0xf0a050); T(3, s * 0.09, [s * 0.2, 0.05, -1], 0.42 - Math.abs(s) * 0.05, 0.05, 0xd9764a, 0xffd890); r.glow('tail3', [lock([s * 0.17, 0.03, -0.3], [s * 0.25, 0.35, -1], 0.24, 0.032, [0, 0.5, 0], 0xff9a3c, 0xffe9a0, { seg: 6, thick: 0.8 })]); r.add('tail3', [sph(0.034, s * 0.135, -0.03, -0.2, 0x2f6474, 1, 0.5, 1.3), sph(0.018, s * 0.135, -0.014, -0.2, 0xf4d890, 1, 0.5, 1.3)]); }
      // 独足
      r.bone('hip', null, 0, 0.88, -0.02); r.bone('knee', 'hip', 0, -0.4, -0.03); r.bone('foot', 'knee', 0, -0.42, 0.03); r.part = 2; r.cap('hip', [0, 0.02, 0], [0, -0.16, -0.01], 0.1, 0.055, { k: 0.05, c: 0x4d8a94 }).cap('hip', [0, -0.14, -0.01], [0, -0.4, -0.03], 0.042, 0.034, { k: 0.04, c: 0xc25a42 }).ball('knee', [0, 0, 0], 0.045, { k: 0.02, c: 0x9a4030 }).cap('knee', [0, 0, 0], [0, -0.42, 0.03], 0.032, 0.03, { k: 0.02, c: 0xb8503a }).ball('foot', [0, 0.0, 0], [0.042, 0.034, 0.042], { k: 0.02, c: 0x9a4030 }); for (const [x, z, L] of [[-0.55, 0.84, 0.2], [0, 1, 0.24], [0.55, 0.84, 0.2], [0, -1, 0.12]]) { r.cap('foot', [0, -0.01, 0], [x * L, -0.035, z * L], 0.026, 0.017, { k: 0.02, c: 0x9a4030 }); r.add('foot', spike([[x * L, -0.03, z * L], [x * (L + 0.04), -0.026, z * (L + 0.04)], [x * (L + 0.07), -0.045, z * (L + 0.07)]], 0.014, 0x3a2a2a, 0x8a7a70, 6, 4)); } r.part = 0;
      r.add('knee', band([[0, 0, 0], [0, -0.2, 0.015], [0, -0.42, 0.03]], 0.18, 0.042, 0.011, GOLD)); r.add('hip', [0, 1, 2, 3, 4, 5].map((i) => { const a = i * 1.047; return lock([Math.sin(a) * 0.06, -0.06, Math.cos(a) * 0.06], [Math.sin(a) * 0.4, -1, Math.cos(a) * 0.4], 0.15, 0.036, [0, 0, 0], 0x4d8a94, 0xdfeae0, { seg: 5 }); }));
      r.add('neck0', band([[0, -0.05, -0.05], [0, 0.18, 0.1], [0, 0.4, 0.14]], 0.42, 0.104, 0.013, GOLD)); r.add('neck0', pendant(0, 0.08, 0.215, 0.7, 0xe07a50));
    }); const m = (this.M = p.make(this.body)); this.B = m.B; this.mouthO = this.B.mouth; this.finish(scene, 0.62); this.lines.push(m.glow!); this.root.userData.tris = p.tris;
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 2, this.speed), a = this.phase * 6.28319, hop = Math.abs(Math.sin(a)) * 0.24 * m, sway = Math.sin(t * 1.2 + this.seed) * 0.035, fl = this.flinch, br = Math.sin(t * 2 + this.seed), T = B.torso;
    T.position.y = 1.06 + hop + br * 0.014 - p.crouch * 0.28; T.rotation.set(-0.06 + p.crouch * 0.3 - p.rear * 0.5 + m * 0.18 - fl * 0.18, 0, sway - this.turn * 0.05); T.scale.set(1 + br * 0.01, 1, 1);
    const air = clamp(p.y * 1.2 + hop * 3, 0, 1); B.hip.position.y = 0.88 + hop * 0.85 - p.crouch * 0.24; B.hip.rotation.set(-p.crouch * 0.95 + air * 0.6 + p.rear * 0.1, 0, -sway * 0.6); B.knee.rotation.x = p.crouch * 1.75 + air * 0.55; B.foot.rotation.x = -p.crouch * 0.8 + air * 0.8;
    const nb = Math.sin(t * 1.4 + this.seed), S = [-0.02, 0.05, 0.02]; ['neck0', 'neck1', 'neck2'].forEach((n, i) => { B[n].rotation.x = S[i] + nb * 0.03 * (i - 1) + p.headP * 0.55 + m * Math.sin(a * 2) * 0.09 * (i - 1) - fl * 0.18 + p.crouch * 0.08 - T.rotation.x * 0.25; B[n].rotation.y = this.look * 0.24 + p.headY * 0.2; }); B.head.rotation.set(0.04 - p.headP * 0.5 + p.rear * 0.2 + fl * 0.3, this.look * 0.32 + p.headY * 0.4, Math.sin(t * 0.8 + this.seed) > 0.86 ? 0.22 : 0); B.jaw.rotation.x = clamp(p.jaw * 0.5 + fl * 0.3, 0, 0.7);
    const open = clamp(p.wing + air * 0.8 + fl * 0.25, 0, 1); flap(B, open, t * (7 + p.wing * 4), open);
    for (let i = 0; i < 4; i++) { const g = B[`tail${i}`]; g.rotation.x = (i ? 0.07 : -0.24) + Math.sin(t * 1.5 - i * 0.6) * 0.05 + air * 0.12 - T.rotation.x * (i ? 0 : 0.5); g.rotation.y = Math.sin(t * 1.1 - i * 0.5) * 0.08 - this.turn * 0.09; } B.crest.rotation.x = br * 0.06 - p.rear * 0.4 - p.wing * 0.3 - m * 0.2;
    this.next -= dt; const w = this.next < 0.13 ? 0.08 : 1 - fl * 0.5; if (this.next < 0) this.next = 2 + Math.random() * 3.5; for (const n of ['eyeL', 'eyeR']) B[n].scale.y = lerp(B[n].scale.y, w, 0.5); const k = 1.15 + p.glow * 1.3 + Math.sin(t * 9) * 0.12; this.M.glowM!.color.setRGB(1.5 * k, 0.95 * k, 0.6 * k);
  }
}
const _eye = (r: Rig, s: number, S: string, from: P3, dir: P3, R: number, iris: number) => _e(r, 'head', `eye${S}`, s, from, dir, R, iris, { tail: 0.7, lid: 0.25, mood: 0.35 });

// ---------- 文鳐 ----------
/** 文鳐：鲤身鸟翼，苍文而白首赤喙，昼游夜飞。悬于地面之上，站位仍以脚下地面计。 */
export class Wenyao extends Beast {
  el = 4 as const; name = '文鳐'; h = 2.05; mid = 1.3; shot: [number, number, number, number] = [0.75, 1.5, 3.3, 1.28]; private B: Made['B']; private M: Made; private next = 2; private seed = Math.random() * 9; private sw = 0;
  /** 离地悬停高度 */ hover = 1.3;
  constructor(scene: THREE.Scene) {
    super(); const p = proto('wenyao', (r) => {
      r.base = C(0x86b6c6); r.cell = 0.03; r.bone('body', null, 0, 0, 0); r.bone('s1', 'body', 0, 0.0, -0.28); r.bone('s2', 's1', 0, 0.02, -0.34); r.bone('s3', 's2', 0, 0.02, -0.32); r.bone('s4', 's3', 0, 0.01, -0.26); r.bone('head', 'body', 0, 0, 0.34);
      r.ball('body', [0, 0, 0.12], [0.4, 0.43, 0.48], { k: 0.12 }).cap('body', [0, 0.02, 0.05], [0, 0.0, -0.3], 0.41, 0.36, { s: [0.88, 1, 1], k: 0.12 }).cap('s1', [0, 0, 0], [0, 0.02, -0.34], 0.36, 0.265, { s: [0.86, 1, 1], k: 0.1 }).cap('s2', [0, 0, 0], [0, 0.02, -0.32], 0.265, 0.165, { s: [0.84, 1, 1], k: 0.1 }).cap('s3', [0, 0, 0], [0, 0.01, -0.28], 0.165, 0.09, { s: [0.7, 1, 1], k: 0.08 }).ball('s4', [0, 0, -0.06], [0.045, 0.13, 0.1], { k: 0.06 });
      r.ball('head', [0, 0.02, 0.1], [0.35, 0.34, 0.34], { k: 0.12, c: 0xfbfaf4 }).cap('head', [0, -0.04, 0.25], [0, -0.055, 0.44], 0.2, 0.12, { s: [1.05, 0.86, 1], k: 0.1, c: 0xfbfaf4 }); r.two((s) => { r.ball('head', [s * 0.22, -0.05, 0.12], [0.16, 0.18, 0.2], { k: 0.08, c: 0xfbfaf4 }); r.ball('head', [s * 0.17, 0.19, 0.2], [0.1, 0.045, 0.1], { k: 0.05, c: 0xfbfaf4 }); });
      const back = C(0x3f6f98), belly = C(0xfaf2e0), white = C(0xfbfaf4); r.paint = (q, n, c, b) => { c.lerp(belly, smooth(0.05, -0.6, n.y)).lerp(back, smooth(0.15, 0.85, n.y)); const h = smooth(0.12, 0.3, q.z + 0.05 * Math.sin(q.y * 14)); c.lerp(white, b === 'head' || h > 0.99 ? 1 : h); return (1 - h) * (b === 'head' ? 0 : 1); };
      // 鳞与苍文
      r.pattern = `if(vR.w>.04){ float up=smoothstep(-.22,.12,vR.y); float s=sin(-vR.z*17.+abs(vR.y)*3.); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x2c4c70)},smoothstep(.3,.62,s)*.6*up*vR.w*smoothstep(.1,-.2,vR.z)); ${SCALE('vec2(vR.y*10.+.25,vR.z*9.5)', 0x2f5c84, '.5*vR.w*smoothstep(-.34,-.1,vR.y)')} }`;
      // 赤喙：上下两瓣
      const bill = (pts: P3[], R: number, sx: number, sy: number, c0: number, c1: number) => { const g = spike(pts, R, c0, c1, 14, 14, 0.12); return g.scale(sx, 1, 1).translate(0, 0, 0).scale(1, sy, 1); };
      r.add('head', bill([[0, 0.02, 0.36], [0, 0.03, 0.47], [0, 0.0, 0.58], [0, -0.075, 0.655]], 0.128, 1.08, 0.82, 0xc65742, 0xf0a068)); r.bone('jaw', 'head', 0, -0.075, 0.3); r.add('jaw', bill([[0, -0.01, 0.04], [0, -0.022, 0.15], [0, -0.012, 0.23], [0, 0.0, 0.285]], 0.1, 1.05, 0.7, 0xa9463a, 0xd9805c)); r.add('head', sph(0.08, 0, -0.045, 0.45, 0x6a2a30, 1, 0.5, 1.2), -1); r.bone('mouth', 'head', 0, -0.05, 0.72); r.two((s) => r.add('head', sph(0.014, s * 0.045, 0.085, 0.5, 0x5a241e, 0.8, 0.8, 1.5)));
      r.two((s, S) => { _e(r, 'head', `eye${S}`, s, [s * 0.03, 0.06, 0.1], [s * 0.82, 0.12, 0.56], 0.115, 0x2fb7cc, { tail: 0.55, lid: 0.15, mood: 0.2 }); r.add('head', sph(0.05, s * 0.285, -0.12, 0.25, 0xf4b8ac, 0.45, 0.6, 1)); });
      // 鳃缘金线、龙须
      r.two((s, S) => { r.add('body', pipe([[s * 0.2, 0.36, 0.1], [s * 0.37, 0.16, 0.12], [s * 0.405, -0.06, 0.1], [s * 0.3, -0.3, 0.08]], [0.004, 0.017, 0.017, 0.004], GOLD, 0xf0d58e, 7, 14)); let u = 'head'; for (let i = 0; i < 4; i++) { r.bone(`v${S}${i}`, u, i ? s * [0.12, 0.08, 0.05][i - 1] : s * 0.11, i ? [-0.07, -0.05, 0.0][i - 1] : -0.03, i ? [0.02, -0.12, -0.17][i - 1] : 0.5); u = `v${S}${i}`; } r.hose([0, 1, 2, 3].map((i) => `v${S}${i}`), [s * 0.03, 0.05, -0.18], [0.021, 0.019, 0.016, 0.011, 0.003], 0xe0a868, 0xf6e2b0, { rad: 6 }); });
      // 额间灵珠
      const q = r.surf('head', [0, 0.05, 0.1], [0, 0.9, 0.45]); r.add('head', tint(new THREE.TorusGeometry(0.058, 0.013, 7, 20).rotateX(-1.1).translate(0, q.p[1] + 0.005, q.p[2]), GOLD)); r.bone('pearl', 'head', 0, q.p[1] + 0.02, q.p[2] + 0.008); r.glow('pearl', sph(0.05, 0, 0, 0, 0x7fe4f0, 1, 1, 1, 0xe6ffff));
      wings(r, 'body', [0.33, 0.12, 0.14], 1.0, { arm: 0xc4dbe6, cov: 0x5f93b6, cov2: 0xcfe4ea, sec: 0x3f6f98, pri: 0x4a7ea6, tip: 0xd2e8f0 });
      // 背鳍、腹鳍、尾鳍：薄片层叠，随身而曲
      const fin = (b: string, p0: P3, d: P3, L: number, w: number, a: number, e: number, bend: P3 = [0, 0, 0]) => r.add(b, lock(p0, d, L, w, bend, a, e, { thick: 0.1, face: [1, 0, 0], tip: 0.34, seg: 7 })); [['body', 0.02, 0.4, 0.44], ['body', -0.16, 0.39, 0.5], ['s1', -0.04, 0.35, 0.46], ['s1', -0.2, 0.3, 0.4], ['s2', -0.04, 0.25, 0.33], ['s2', -0.18, 0.2, 0.26]].forEach(([b, z, y, L]) => fin(b as string, [0, (y as number) - 0.05, z as number], [0, 0.72, -0.85], L as number, 0.095, 0x3f6f98, 0xd3e8ec, [0, -0.25, 0])); r.two((s) => { r.add('s1', lock([s * 0.2, -0.24, -0.02], [s * 0.6, -0.6, -0.75], 0.4, 0.085, [0, 0.15, -0.1], 0x6fa3c0, 0xf0f8f8, { thick: 0.12, tip: 0.34 })); r.add('s2', lock([s * 0.12, -0.18, -0.08], [s * 0.5, -0.6, -0.8], 0.27, 0.06, [0, 0.15, -0.1], 0x6fa3c0, 0xf0f8f8, { thick: 0.12, tip: 0.34 })); });
      let k = 's4'; for (let i = 0; i < 3; i++) { r.bone(`f${i}`, k, 0, 0, i ? -0.36 : -0.1); k = `f${i}`; } for (const [y, L, w] of [[0.85, 1.0, 0.13], [0.45, 1.2, 0.12], [0.08, 0.95, 0.09], [-0.4, 1.15, 0.12], [-0.8, 0.95, 0.12]]) { const D = V(0, y, -1).normalize(), B0 = [0, D.y * 0.0, 0.02] as P3, g = lock(B0, [0, y, -1], L, w, [0, y * 0.18, 0], 0x4a80a4, 0xd8eef2, { thick: 0.09, face: [1, 0, 0], tip: 0.36, seg: 10 }), P = g.attributes.position, W: [number, number, number][] = []; for (let i = 0; i < P.count; i++) { const f = clamp(-P.getZ(i) / 0.36 - 0.4, 0, 1.999), j = Math.floor(f), e = f - j; W.push([r.i(`f${j}`), r.i(`f${j + 1}`), e * e * (3 - 2 * e)]); } r.bits.push({ geo: g, b: r.i('f0'), auto: false, at: null, mask: 0, w: W }); }
      // 环身水珠
      r.bone('drops', 'body', 0, 0, -0.1); for (let i = 0; i < 16; i++) { const a = i * 2.4, z = 0.5 - (i / 16) * 1.7, R = 0.52 + (i % 3) * 0.09; r.glow('drops', sph(0.016 + (i % 4) * 0.008, Math.cos(a) * R, Math.sin(a) * R * 0.85, z, 0x9fe6ee, 1, 1, 1, 0xf0ffff)); }
    }); const m = (this.M = p.make(this.body)); this.B = m.B; this.mouthO = this.B.mouth; this.finish(scene, 0.75); this.lines.push(m.glow!); m.glow!.castShadow = false; this.touch.position.y = 0; this.B.body.add(this.touch); this.root.userData.tris = p.tris;
  }
  private p = V(0, 3, 8); private look3 = V(0, 0, 1); private goal = V(0, 0, 0); private last = V(0, 3, 8);
  /** 旧流程的溪上巡游，新流程不再使用 */
  roam(dt: number, t: number, near: THREE.Vector3 | null, facing: THREE.Vector3) {
    const a = t * 0.36, p = this.p, g = this.goal; this.hover = 0; if (near) g.copy(near).y += Math.sin(t * 1.6) * 0.12; else g.set(-3 + Math.sin(a) * 8, 2.5 + Math.sin(t * 0.55) * 1.55, 6.6 + Math.sin(a * 2) * 2.4);
    p.lerp(g, 1 - Math.exp(-dt * (near ? 2.6 : 1.8))); const v = p.clone().sub(this.last).divideScalar(Math.max(dt, 1e-3)); this.last.copy(p); const dir = near && p.distanceTo(g) < 1.2 ? facing.clone().sub(p).setY(0) : v; if (dir.lengthSq() > 0.02) this.look3.lerp(dir.normalize(), 1 - Math.exp(-dt * 4)).normalize();
    this.pos.copy(p); this.yaw = Math.atan2(this.look3.x, this.look3.z); this.pose.pitch = -Math.asin(clamp(this.look3.y, -1, 1)); this.update(dt, t); this.blob.visible = false;
  }
  ground() { this.hover = 1.3; this.pose.pitch = this.pose.roll = 0; this.blob.visible = true; }
  free() { this.p.copy(this.pos).y += this.hover + this.pose.y; this.last.copy(this.p); }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.2, 3, this.speed), run = smooth(3, 7, this.speed), fl = this.flinch, r = 4.6 + p.wing * 6 + run * 3; this.sw += dt * (2.6 + m * 2.2 + run * 3 + p.wing * 2); const beat = t * r, f = Math.sin(beat);
    B.body.position.y = this.hover - f * 0.06 + Math.sin(t * 1.3 + this.seed) * 0.05 - p.crouch * 0.55; B.body.rotation.set(p.headP * 0.35 - p.rear * 0.75 + m * 0.1 + p.crouch * 0.12 - fl * 0.25, this.look * 0.35, -this.turn * 0.12 + Math.sin(t * 0.9 + this.seed) * 0.04);
    B.head.rotation.set(p.headP * 0.35 + p.rear * 0.25 + fl * 0.2, this.look * 0.4 + p.headY + Math.sin(this.sw) * -0.05, 0); B.jaw.rotation.x = clamp(p.jaw * 0.75 + fl * 0.4 + Math.max(0, Math.sin(t * 2.2)) * 0.1, 0, 0.9);
    ['s1', 's2', 's3', 's4'].forEach((n, i) => { B[n].rotation.y = Math.sin(this.sw - i * 0.75) * (0.08 + i * 0.05) * (1 + m * 0.5) - this.turn * 0.09; B[n].rotation.x = Math.sin(t * 1.3 - i * 0.5) * 0.04 + p.rear * 0.16 - p.crouch * 0.07; }); for (let i = 0; i < 3; i++) { B[`f${i}`].rotation.y = Math.sin(this.sw - 3 - i * 0.8) * 0.24 - this.turn * 0.08; B[`f${i}`].rotation.x = Math.sin(t * 1.5 - i * 0.7) * 0.06; }
    for (const [S, s] of [['L', -1], ['R', 1]] as const) for (let i = 0; i < 4; i++) { B[`v${S}${i}`].rotation.x = Math.sin(t * 1.8 - i * 0.7) * 0.12 - run * 0.1; B[`v${S}${i}`].rotation.y = s * (Math.sin(t * 1.4 - i * 0.6) * 0.1 + 0.02) + run * s * 0.1; }
    flap(B, 1 - p.crouch * 0.75, beat, 0.62 + p.wing * 0.4, { up: 0.24 }); B.drops.rotation.z = t * 0.55; B.drops.scale.setScalar(1 + p.glow * 0.25); this.M.glowM!.color.setScalar(1.1 + p.glow * 0.9 + Math.sin(t * 3) * 0.1);
    this.next -= dt; const w = this.next < 0.13 ? 0.08 : 1 - fl * 0.5; if (this.next < 0) this.next = 2 + Math.random() * 3.5; for (const n of ['eyeL', 'eyeR']) B[n].scale.y = lerp(B[n].scale.y, w, 0.5);
  }
}
