import * as THREE from 'three';
import { lerp, smooth } from '../core/noise';
import { QuadBeast, ears, head, pair, trunk, type Quad } from './quad';
import { C, GOLD, JADE, RED, V, band, bell, collar, lin, lock, pendant, pipe, proto, sph, spike, tint, type P3, type Rig } from './rig';

/** 背深腹浅的底色；返回背脊程度 0..1 */
const shade = (c: THREE.Color, ny: number, back: THREE.Color, belly: THREE.Color, k = 0.7) => { c.lerp(belly, smooth(-0.15, -0.75, ny) * 0.9); c.lerp(back, smooth(0.35, 0.95, ny) * k); return smooth(-0.35, 0.35, ny); };
const legBone = (b: string) => b[0] === 'f' && b.length === 4 || b[0] === 'b' && b.length === 4;
/** 沿颈背一路铺鬃：rows 列，各自向两侧倒伏 */
function mane(r: Rig, path: [string, P3][], o: { n: number; len: number; wid: number; c0: number; c1: number; fall?: number; back?: number; rows?: number[]; lift?: number; jit?: number }) {
  const { n, len, wid, c0, c1, fall = 0.6, back = -0.9, rows = [-1, 0, 1], lift = 0.35, jit = 0.18 } = o; const pts = path.map(([b, p]) => V(...p).add(r.o(b)));
  for (let i = 0; i < n; i++) { const f = (i / (n - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(f)), P = pts[k].clone().lerp(pts[k + 1], f - k), b = path[Math.round(f)][0], O = r.o(b); for (const s of rows) { const j = Math.sin(i * 7.3 + s * 3.1), L = len * (1 + j * jit) * (s ? 0.9 : 1.05); r.lock(b, [P.x - O.x + s * 0.035, P.y - O.y - 0.02, P.z - O.z], [s * fall, lift - Math.abs(s) * 0.12, back + j * 0.1], L, wid, [s * 0.18, -0.42, -0.1], c0, i % 3 === 1 ? C(c1).lerp(C(0xffffff), 0.12).getHex() : c1); } }
}

// ---------- 鹿蜀 ----------
const LUSHU: Quad = { H: 0.86, L: 0.33, Lb: 0.36, chest: [0.27, 0.3, 0.29], waist: [0.235, 0.245], rump: [0.27, 0.29, 0.28], neck: [[0.13, 0.15], [0.37, 0.26], [0.63, 0.33]], nr: [0.19, 0.148, 0.128], fx: 0.165, fy: -0.13, fz: 0.05, bx: 0.165, by: -0.07, bz: -0.03, r: 0.062, foot: 'hoof', coat: 0xdcc091, sock: 0xf3e6c8, nail: 0x4c3d34, tail: { n: 4, seg: 0.17, y: 0.18, z: -0.22, dy: -0.8, dz: -0.6 }, stride: 1.25 };
/** 鹿蜀：状如马而白首，其文如虎而赤尾。颈悬桃花璎珞。 */
export class Lushu extends QuadBeast {
  el = 0 as const; name = '鹿蜀'; h = 1.98; mid = 0.9; shot: [number, number, number, number] = [0.62, 1.75, 2.75, 1.42];
  constructor(scene: THREE.Scene) {
    super(); this.tailUp = -0.1;
    this.raise(scene, LUSHU, proto('lushu', (r) => {
      trunk(r, LUSHU); head(r, { R: [0.195, 0.21, 0.215], y: 0.07, z: 0.05, my: -0.1, mz: 0.46, r0: 0.125, r1: 0.098, mw: 0.96, cheek: [0.105, -0.02, 0.12, 0.115], brow: 0.045, coat: 0xfaf4e6, muzzle: 0xf4e2d2, nos: 0xa8746a, mouthC: 0x8a4a48 });
      const back = C(0xb48f5e), belly = C(0xfaf1dc), white = C(0xfaf4e6), sock = C(0xf3e6c8);
      r.paint = (p, n, c, b) => { if (b === 'head' || b === 'jaw' || b === 'mouth') return 0; if (legBone(b)) { const k = smooth(0.3, 0.6, p.y); c.lerp(sock, 1 - k); return 0.75 * smooth(0.26, 0.42, p.y); } const u = shade(c, n.y, back, belly), nk = smooth(1.12, 1.42, p.y); c.lerp(white, nk); return u * (1 - nk) * smooth(0.62, 0.45, p.z) ; };
      r.pattern = `float nn=vn3(vR.xyz*vec3(4.,5.,6.))*2.6; float w=mix(1.08,.30,vR.w); float yy=smoothstep(.60,.56,vR.y); float a=smoothstep(w,w+.14,sin(vR.z*27.+vR.y*3.+nn))*smoothstep(.54,.64,vR.y+.04*sin(vR.z*27.)); float b=smoothstep(w,w+.14,sin(vR.y*40.+nn))*yy; diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x5e4030)},max(a,b)*.88);`;
      mane(r, [['head', [0, 0.24, 0.02]], ['neck1', [0, 0.16, -0.06]], ['neck0', [0, 0.16, -0.12]], ['chest', [0, 0.27, -0.08]]], { n: 12, len: 0.36, wid: 0.078, c0: 0x47735f, c1: 0xb7d2a2, fall: 0.75, back: -0.75, lift: 0.2 });
      for (const [x, L, y] of [[-0.05, 0.25, 0.02], [0.03, 0.3, 0.03], [0.09, 0.2, 0.0]]) r.lock('head', [x, 0.26 + y, 0.07], [x * 2.5, 0.35, 0.9], L, 0.05, [x, -0.85, 0.1], 0x47735f, 0xb7d2a2);
      ears(r, [0.115, 0.235, 0.0], [0.38, 1, 0.05], 0.27, 0.07, 0xf3e4c6, 0xfffaf0, 0xe7b3a0, { tuft: 0xf4e8d4 });
      pair(r, [0.02, 0.07, 0.1], [0.83, 0.12, 0.56], 0.08, 0x5fa27c, { tail: 0.45, lid: 0.1 });
      // 颈间桃花璎珞
      r.add('neck0', collar(0.2, 0.42, 0.06, 0.05, { band: 0xa9884c, bead: JADE, n: 9, w: 0.018 })); r.add('neck0', pendant(0, -0.06, 0.262, 0.9));
      const flower = (x: number, y: number, z: number, s: number) => [...[0, 1, 2, 3, 4].map((i) => sph(0.03 * s, x + Math.sin(i * 1.257) * 0.034 * s, y + Math.cos(i * 1.257) * 0.034 * s, z, 0xf0b9c4, 1, 1, 0.42, 0xfbe0e2)), sph(0.015 * s, x, y, z + 0.012, 0xe5b75a)]; r.add('neck0', [...flower(-0.15, 0.03, 0.2, 1.15), ...flower(0.17, 0.045, 0.17, 0.9)]); r.add('head', flower(0.16, 0.2, 0.05, 0.95));
      r.two((s, S) => { r.add(`b${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.03, -0.02, -0.03], [k * 0.4, -0.5, -0.8], 0.13, 0.026, [0, 0.2, 0], 0xeadbb8, 0xfffaf0, { seg: 5 }))); r.add(`f${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.03, -0.0, -0.02], [k * 0.4, -0.6, -0.7], 0.11, 0.024, [0, 0.15, 0], 0xeadbb8, 0xfffaf0, { seg: 5 }))); });
      // 赤尾：自根至梢逐层加密
      for (let i = 0; i < 4; i++) for (const s of i ? [-1.6, -0.6, 0.6, 1.6] : [-1, 0, 1]) r.lock(`tail${i}`, [s * 0.018, 0.01, 0.02], [s * (0.16 + i * 0.02), -0.82, -0.57], 0.3 + i * 0.05 + (i === 3 ? 0.08 : 0), 0.066, [0, i > 1 ? 0.12 : -0.05, 0.05], i ? 0x9c3f30 : 0xc99a6c, i > 1 ? 0xe07b56 : 0xb9503c, { auto: false });
    }), 1, 0.8);
  }
}

// ---------- 当康 ----------
const DANG: Quad = { H: 0.62, L: 0.24, Lb: 0.27, chest: [0.335, 0.335, 0.3], waist: [0.35, 0.34], rump: [0.345, 0.345, 0.3], neck: [[0.04, 0.16], [0.08, 0.26], [0.13, 0.37]], nr: [0.25, 0.22, 0.2], fx: 0.21, fy: -0.16, fz: 0.02, bx: 0.21, by: -0.12, bz: -0.02, r: 0.082, foot: 'cloven', coat: 0xc79f70, sock: 0x8d6a4e, nail: 0x4a372c, tail: { n: 2, seg: 0.1, y: 0.16, z: -0.28, dy: 0.2, dz: -0.9 }, stride: 0.82, bounce: 1.1 };
/** 当康：状如豚而有牙。背生谷穗，见则天下大穰。 */
export class Dangkang extends QuadBeast {
  el = 2 as const; name = '当康'; h = 1.5; mid = 0.66; shot: [number, number, number, number] = [0.6, 1.0, 2.75, 0.74];
  constructor(scene: THREE.Scene) {
    super(); this.raise(scene, DANG, proto('dangkang', (r) => {
      r.cell = 0.032; trunk(r, DANG); head(r, { R: [0.31, 0.29, 0.27], y: 0.05, z: 0.08, my: -0.075, mz: 0.46, r0: 0.17, r1: 0.115, mw: 1.12, cheek: [0.2, -0.085, 0.14, 0.15], brow: 0.05, coat: 0xd2ab7c, muzzle: 0xdca688, mouthC: 0x7d3a38, jaw: 0.3 });
      // 鼻盘
      r.add('head', [tint(new THREE.CylinderGeometry(0.108, 0.122, 0.06, 22).rotateX(Math.PI / 2).scale(1.14, 0.92, 1).translate(0, -0.062, 0.445), 0xd98f7c), tint(new THREE.TorusGeometry(0.1, 0.02, 8, 24).scale(1.14, 0.92, 1).translate(0, -0.062, 0.472), 0xe9ab97), ...[-1, 1].map((s) => sph(0.026, s * 0.045, -0.058, 0.478, 0x5c2d2a, 0.85, 1.35, 0.5))]);
      const back = C(0x8c6543), belly = C(0xf5e6c8); r.paint = (p, n, c, b) => { if (legBone(b)) return 0; if (b === 'jaw') return 0; const u = shade(c, n.y, back, belly, 0.8); return b === 'head' ? 0 : u * smooth(0.5, 0.3, p.z); };
      // 谷纹：排列的小涡
      r.pattern = `if(vR.w>.05){ vec2 g=vec2(vR.z*7.5+step(.5,fract(vR.y*3.4))*.5,vR.y*6.8); vec2 f=fract(g)-.5; float a=atan(f.y,f.x)/6.283, l=length(f); float s=fract(l*3.4-a); float k=smoothstep(.0,.12,s)*smoothstep(.52,.4,s)*smoothstep(.44,.36,l); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x7a5334)},k*.3*smoothstep(.2,.8,vR.w)); }`;
      // 獠牙
      r.two((s) => r.add('jaw', spike([[s * 0.1, -0.02, 0.22], [s * 0.18, -0.015, 0.29], [s * 0.225, 0.045, 0.31], [s * 0.225, 0.12, 0.29]], 0.036, 0xe9d8b0, 0xfffbf0, 9, 12)));
      ears(r, [0.2, 0.2, 0.03], [0.85, 0.5, 0.28], 0.3, 0.115, 0x9c7550, 0xc99d70, 0xe5ac92, { bend: [0.35, -0.55, 0.25], thick: 0.26 });
      pair(r, [0.02, 0.06, 0.12], [0.72, 0.22, 0.68], 0.082, 0xb98638, { tail: 0.3, tall: 1.12 });
      // 脊鬃与额毛
      mane(r, [['head', [0, 0.29, 0.1]], ['neck0', [0, 0.27, 0.0]], ['chest', [0, 0.36, -0.08]], ['barrel', [0, 0.36, -0.12]], ['rump', [0, 0.34, -0.1]]], { n: 13, len: 0.2, wid: 0.045, c0: 0x6f4a30, c1: 0xb27f4e, lift: 0.75, back: -0.7, fall: 0.4 });
      for (const x of [-0.05, 0.0, 0.055]) r.lock('head', [x, 0.29, 0.13], [x * 3, 0.5, 0.75], 0.17, 0.04, [x * 2, -0.6, 0.1], 0x6f4a30, 0xb27f4e);
      // 背上谷穗
      r.bone('wheat', 'barrel', 0, 0.33, 0.02); for (const [x, z, L, d] of [[0, 0.12, 0.46, -0.05], [-0.13, 0.02, 0.4, -0.25], [0.13, 0.03, 0.42, 0.22], [-0.06, -0.12, 0.44, -0.12], [0.07, -0.16, 0.38, 0.14]]) {
        r.add('wheat', pipe([[x, -0.06, z], [x + d * 0.12, L * 0.55, z - 0.02], [x + d * 0.4, L * 0.95, z - 0.1], [x + d * 0.7, L * 1.02, z - 0.22]], [0.016, 0.013, 0.01, 0.006], 0x8a9a58, 0xd9b65e, 6, 10)); for (let i = 0; i < 9; i++) { const f = i / 8, X = x + d * lerp(0.2, 0.7, f), Y = L * (0.66 + 0.38 * Math.sin(f * 1.45)), Z = z - 0.04 - f * f * 0.19; for (const s of [-1, 0, 1]) r.add('wheat', tint(new THREE.SphereGeometry(0.027, 6, 4).scale(0.8, 1.5, 0.85).translate(X + s * 0.026, Y + (s ? 0 : 0.02), Z + (s ? 0 : 0.012)), i % 2 ? 0xe3b65a : 0xf1d284)); }
        r.add('wheat', [-1, 1].map((s) => lock([x, 0.0, z], [s * 0.7, 0.9, -0.2], 0.24, 0.026, [s * 0.4, -0.4, 0], 0x7f9455, 0xc7c783, { seg: 6, thick: 0.2, face: [0, 0, 1] })));
      }
      // 红绸与铃
      r.add('neck0', [tint(new THREE.TorusGeometry(0.318, 0.036, 8, 40).scale(1, 1, 1.5).rotateX(0.12).translate(0, -0.02, -0.0), RED, 0xc9604a), ...bell(0, -0.36, 0.1, 1.4), ...[-1, 1].map((s) => lock([s * 0.03, -0.32, 0.09], [s * 0.6, -0.5, 0.25], 0.17, 0.04, [0, -0.2, 0], RED, 0xd9745c, { thick: 0.3, face: [0, 0, 1] }))]);
      r.hose(['tail0', 'tail1'], [0.02, 0.05, -0.06], [0.036, 0.03, 0.022], 0xc79f70, 0xa87a52, { rad: 8 }); r.add('tail1', [-1, 0, 1].map((k) => lock([0.02, 0.05, -0.05], [k * 0.5, 0.5, -0.8], 0.15, 0.03, [0, 0.3, 0], 0x6f4a30, 0xc0894f, { seg: 5 })));
    }), 1, 0.9);
  }
  protected extra(_dt: number, t: number, m: number) { const w = this.B.wheat; w.rotation.x = Math.sin(t * 1.7) * 0.05 - m * 0.16 - this.flinch * 0.3; w.rotation.z = Math.sin(t * 1.25) * 0.06 - this.turn * 0.05; for (const [n, s] of [['earL', -1], ['earR', 1]] as const) this.B[n].rotation.z += s * (Math.sin(t * 2.1) * 0.05 - m * Math.abs(Math.sin(this.phase * 6.283)) * 0.3); }
  protected wag(g: THREE.Bone, _T: string, i: number, t: number, m: number) { g.rotation.y = Math.sin(t * 8 - i) * 0.32 * (0.4 + m); g.rotation.x = 0.5 + i * 0.35; }
}

// ---------- 駮 ----------
const BO: Quad = { H: 0.94, L: 0.37, Lb: 0.4, chest: [0.3, 0.33, 0.32], waist: [0.245, 0.255], rump: [0.285, 0.305, 0.3], neck: [[0.15, 0.17], [0.42, 0.29], [0.68, 0.37]], nr: [0.215, 0.165, 0.14], fx: 0.185, fy: -0.13, fz: 0.05, bx: 0.18, by: -0.07, bz: -0.03, r: 0.07, foot: 'paw', fs: 1.12, coat: 0xe9e7df, sock: 0xc9ccd0, nail: 0x3a3f48, tail: { n: 5, seg: 0.17, y: 0.2, z: -0.24, dy: -0.7, dz: -0.71 }, stride: 1.45 };
/** 駮：马身黑尾，一角，虎牙爪，食虎豹，可以御兵。 */
export class Bo extends QuadBeast {
  el = 3 as const; name = '駮'; h = 2.2; mid = 1.0; shot: [number, number, number, number] = [0.62, 1.95, 2.9, 1.6];
  constructor(scene: THREE.Scene) {
    super(); this.calm = 0.04; this.raise(scene, BO, proto('bo', (r) => {
      r.cell = 0.032; trunk(r, BO); head(r, { R: [0.2, 0.215, 0.225], y: 0.07, z: 0.05, my: -0.12, mz: 0.49, r0: 0.14, r1: 0.108, mw: 1, cheek: [0.115, -0.035, 0.12, 0.13], brow: 0.055, coat: 0xf2f0e8, muzzle: 0xb9bdc4, nos: 0x3b4048, teeth: 0.09, tk: 2, low: true, jaw: 0.6, mouthC: 0x7a2f34 });
      const back = C(0xb9bcc0), belly = C(0xf7f3e8), dark = C(0x5a626e); r.paint = (p, n, c, b) => { if (b === 'head' || b === 'jaw') return 0; if (legBone(b)) { c.lerp(dark, smooth(0.42, 0.1, p.y) * 0.85); return 0; } return shade(c, n.y, back, belly, 0.55) * smooth(0.55, 0.2, p.z); };
      // 臀背旋毛：淡墨云纹
      r.pattern = `if(vR.w>.04){ vec2 u=vec2(vR.z,vR.y)*6.2; vec2 q=u+vec2(vn2(u*1.1),vn2(u*1.1+7.))*1.7; float k=abs(fract(length(fract(q*.5)-.5)*4.6)-.5)*2.; diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x868e9c)},smoothstep(.62,.9,k)*.5*smoothstep(.1,.75,vR.w)); }`;
      // 墨鬃如焰，黑尾如帚
      mane(r, [['head', [0, 0.25, 0.0]], ['neck1', [0, 0.18, -0.05]], ['neck0', [0, 0.19, -0.12]], ['chest', [0, 0.3, -0.1]]], { n: 12, len: 0.36, wid: 0.075, c0: 0x232a36, c1: 0x5f6f86, lift: 0.62, back: -0.85, fall: 0.38 });
      for (const [x, L] of [[-0.06, 0.24], [0.02, 0.3], [0.08, 0.22]]) r.lock('head', [x, 0.27, 0.06], [x * 2, 0.55, -0.75], L, 0.05, [0, 0.35, 0], 0x232a36, 0x5f6f86);
      for (let i = 0; i < 5; i++) for (const s of i ? [-1.7, -0.6, 0.6, 1.7] : [-1, 0, 1]) r.lock(`tail${i}`, [s * 0.02, 0.01, 0.02], [s * (0.17 + i * 0.03), -0.72, -0.7], 0.32 + i * 0.05, 0.07, [0, i > 2 ? 0.2 : -0.04, 0], 0x1d232d, i > 2 ? 0x6b7c94 : 0x39424f, { auto: false });
      // 独角：螺旋银角，根箍金环
      const horn: P3[] = [[0, 0.24, 0.16], [0, 0.4, 0.25], [0, 0.55, 0.3], [0, 0.7, 0.3]]; r.add('head', spike(horn, 0.056, 0xb9a878, 0xfdfaf0, 12, 16)); for (let i = 1; i < 8; i++) r.add('head', band(horn, i / 10, 0.052 * (1 - i * 0.075), 0.008, 0xb7a06a)); r.add('head', band(horn, 0.03, 0.06, 0.017, GOLD, 0xf0d58e));
      ears(r, [0.125, 0.235, -0.02], [0.45, 1, -0.15], 0.25, 0.068, 0xe4e2da, 0xfbf9f2, 0xb98a80, { tuft: 0xe8e8e4 });
      pair(r, [0.02, 0.07, 0.1], [0.82, 0.12, 0.57], 0.078, 0xe0a63a, { tail: 0.6, lid: 0.35, mood: 0.75 });
      // 胸甲：层叠金叶护颈，正中护心镜
      r.add('neck0', collar(0.232, 0.45, 0.05, 0.04, { band: 0xb48a3e, bead: 0xd94f3a, n: 7, w: 0.022 })); r.add('chest', [tint(new THREE.CylinderGeometry(0.1, 0.112, 0.035, 26).rotateX(Math.PI / 2 - 0.25).translate(0, 0.0, 0.352), 0xc8983f), tint(new THREE.CylinderGeometry(0.07, 0.07, 0.045, 24).rotateX(Math.PI / 2 - 0.25).translate(0, 0.0, 0.358), 0xe9edf0)]);
      r.two((s) => { for (let i = 0; i < 4; i++) r.add('chest', lock([s * (0.07 + i * 0.06), 0.06 + i * 0.035, 0.335 - i * 0.055], [s * 0.35, -1, 0.1], 0.17, 0.05, [0, 0, -0.2], 0xb48a3e, 0xe9cf8c, { thick: 0.22, face: [s * 0.5, 0, 1] })); });
      r.two((s, S) => { r.add(`b${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.03, 0.02, -0.05], [k * 0.4, 0.2, -1], 0.17, 0.032, [0, 0.35, 0], 0x39424f, 0x8b98aa, { seg: 5 }))); r.add(`f${S}_k`, [-1, 0, 1].map((k) => lock([k * 0.03, -0.02, -0.05], [k * 0.4, 0.1, -1], 0.13, 0.028, [0, 0.35, 0], 0x39424f, 0x8b98aa, { seg: 5 }))); });
    }), 1, 0.9);
  }
}

// ---------- 狡 ----------
const JIAO: Quad = { H: 0.7, L: 0.3, Lb: 0.32, chest: [0.255, 0.285, 0.27], waist: [0.2, 0.205], rump: [0.225, 0.24, 0.24], neck: [[0.12, 0.13], [0.26, 0.21], [0.4, 0.28]], nr: [0.2, 0.18, 0.165], fx: 0.15, fy: -0.12, fz: 0.04, bx: 0.145, by: -0.05, bz: -0.03, r: 0.062, foot: 'paw', fs: 1.1, coat: 0xd6ac70, sock: 0xf1e2c4, nail: 0x4a3a2c, tail: { n: 5, seg: 0.13, y: 0.14, z: -0.2, dy: 0.72, dz: -0.6 }, stride: 1.1 };
/** 狡：状如犬而豹文，其角如牛。额有月痕，啸则成刃。 */
export class Jiao extends QuadBeast {
  el = 3 as const; name = '狡'; h = 1.7; mid = 0.78; shot: [number, number, number, number] = [0.6, 1.35, 2.7, 1.12];
  constructor(scene: THREE.Scene) {
    super(); this.raise(scene, JIAO, proto('jiao', (r) => {
      trunk(r, JIAO); head(r, { R: [0.235, 0.215, 0.215], y: 0.08, z: 0.05, my: -0.045, mz: 0.385, r0: 0.11, r1: 0.078, mw: 1.12, cheek: [0.14, -0.01, 0.1, 0.13], brow: 0.045, coat: 0xdcb478, muzzle: 0xf6ead0, nose: 0x2f2a2c, noseR: [0.046, 0.036, 0.032], teeth: 0.036, tk: 1, jaw: 0.5 });
      const back = C(0xa9783f), belly = C(0xf8eed6); r.paint = (p, n, c, b) => { if (legBone(b)) { c.lerp(C(0xf1e2c4), smooth(0.34, 0.12, p.y)); return 0.7 * smooth(0.2, 0.36, p.y); } if (b === 'jaw') return 0; const u = shade(c, n.y, back, belly); if (b === 'head') return p.z > 0.62 ? 0 : 0.45 * u; c.lerp(belly, smooth(0.5, 0.62, p.z) * smooth(0.9, 0.7, p.y)); return u * (1 - smooth(0.48, 0.6, p.z)); };
      // 豹文：瓣环
      r.pattern = `if(vR.w>.04){ vec3 q=vR.xyz*vec3(9.,9.,8.2); vec2 u=vec2(q.z,q.y+q.x*.35+.35*sin(q.z*.9)); u.x+=mod(floor(u.y),2.)*.5; vec2 g=floor(u), f=fract(u)-.5; f+=(vec2(h21(g),h21(g+9.))-.5)*.42; float l=length(f*vec2(1.,1.15))*(1.12-.3*h21(g+4.)), an=atan(f.y,f.x); float ring=smoothstep(.34,.29,l)*smoothstep(.13,.19,l)*smoothstep(-.75,-.35,sin(an*3.+h21(g)*6.)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0xb57f42)},smoothstep(.2,.12,l)*.55*smoothstep(.2,.6,vR.w)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x4a3022)},ring*.92*smoothstep(.12,.45,vR.w)); }`;
      // 牛角
      r.two((s) => { const hp: P3[] = [[s * 0.11, 0.25, 0.02], [s * 0.25, 0.31, 0.02], [s * 0.35, 0.42, 0.06], [s * 0.35, 0.56, 0.12], [s * 0.3, 0.64, 0.16]]; r.add('head', pipe(hp, [0.056, 0.052, 0.042, 0.027, 0.004], 0x5c4a3c, 0xf0e4c6, 12, 20)); r.add('head', [band(hp, 0.16, 0.056, 0.014, GOLD, 0xf0d58e), band(hp, 0.24, 0.054, 0.007, 0xa9803c)]); });
      ears(r, [0.19, 0.15, -0.01], [1, 0.35, 0.1], 0.23, 0.08, 0xa9783f, 0xd6ac70, 0xe8b9a0, { bend: [0.1, -0.3, 0.1], tuft: 0xf4e6c8 });
      pair(r, [0.02, 0.075, 0.09], [0.7, 0.14, 0.7], 0.078, 0x6fb6c8, { tail: 0.45, lid: 0.2, mood: 0.35 });
      // 额上月痕
      const m = r.surf('head', [0, 0.1, 0.05], [0, 0.62, 0.78]); r.add('head', pipe([[-0.055, m.p[1] + 0.035, m.p[2] - 0.022], [-0.03, m.p[1] - 0.012, m.p[2] + 0.012], [0.03, m.p[1] - 0.012, m.p[2] + 0.012], [0.055, m.p[1] + 0.035, m.p[2] - 0.022]], [0.003, 0.014, 0.014, 0.003], 0xeef4f6, 0xffffff, 7, 12), -1);
      // 胸前雪领、颈毛
      for (let k = 0; k < 3; k++) for (let i = -3; i <= 3; i++) { const a = i * 0.36 + (k % 2) * 0.18, R = 0.2 + k * 0.012; r.lock(k < 2 ? 'neck0' : 'chest', k < 2 ? [Math.sin(a) * R, -0.02 - k * 0.09, 0.02 + Math.cos(a) * R] : [Math.sin(a) * 0.2, 0.0, 0.03 + Math.cos(a) * 0.2], [Math.sin(a) * 0.7, -0.85, Math.cos(a) * 0.55], 0.17, 0.072, [0, -0.15, -0.3], 0xf0dfba, 0xfdf6e4); }
      mane(r, [['head', [0, 0.26, -0.06]], ['neck1', [0, 0.19, -0.08]], ['neck0', [0, 0.2, -0.13]], ['chest', [0, 0.27, -0.12]]], { n: 8, len: 0.22, wid: 0.055, c0: 0x8a5d30, c1: 0xcf9d5c, lift: 0.35, fall: 0.5 });
      // 蓬尾上卷
      r.hose(['tail0', 'tail1', 'tail2', 'tail3', 'tail4'], [0, 0.03, 0.12], [0.05, 0.085, 0.105, 0.1, 0.07, 0.01], 0xd6ac70, 0xf8eed6, { rad: 12, mask: 0.55, pow: 2 }); for (let i = 1; i < 5; i++) for (let k = 0; k < 6; k++) { const a = k * 1.047 + i * 0.5; r.lock(`tail${i}`, [Math.cos(a) * 0.075, Math.sin(a) * 0.05, Math.sin(a) * 0.05], [Math.cos(a) * 0.55, 0.75, -0.35 + i * 0.2 + Math.sin(a) * 0.4], 0.16, 0.045, [0, 0.1, 0.35], i > 3 ? 0xf0dfb8 : 0xb98a50, i > 2 ? 0xfdf6e4 : 0xe2c08a, { auto: false, seg: 5 }); }
      r.add('neck0', [tint(new THREE.TorusGeometry(0.205, 0.024, 8, 34).rotateX(Math.PI / 2 - 0.0).applyMatrix4(new THREE.Matrix4().makeRotationX(0.5).setPosition(0, 0.05, 0.03)), 0x4f7f95, 0x7fb0c0), ...bell(0, -0.1, 0.232, 1.05)]);
      r.two((s, S) => { r.add(`b${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.025, 0.02, -0.04], [k * 0.4, 0.2, -1], 0.13, 0.026, [0, 0.3, 0], 0xc99a5c, 0xf4e6c8, { seg: 5 }))); });
    }), 1, 0.72); this.tailUp = 0.1;
  }
  protected wag(g: THREE.Bone, _T: string, i: number, t: number, m: number, run: number, air: number) { g.rotation.x = [0.1, 0.34, 0.5, 0.55, 0.5][i] * (1 - run * 0.75) - run * 0.25 + air * 0.1; g.rotation.z = Math.sin(t * (3.2 + m * 3) - i * 0.4) * 0.1; g.rotation.y = -this.turn * 0.06; }
}

// ---------- 九尾狐 ----------
const FOX: Quad = { H: 0.66, L: 0.28, Lb: 0.29, chest: [0.205, 0.235, 0.24], waist: [0.165, 0.17], rump: [0.2, 0.215, 0.22], neck: [[0.12, 0.12], [0.27, 0.2], [0.42, 0.26]], nr: [0.16, 0.135, 0.125], fx: 0.12, fy: -0.1, fz: 0.04, bx: 0.125, by: -0.04, bz: -0.02, r: 0.047, foot: 'paw', fs: 1.12, coat: 0xc8714b, sock: 0x4d2e2c, nail: 0x2c2224, tail: { n: 4, seg: 0.26, y: 0.12, z: -0.16, dy: 0.5, dz: -0.86 }, stride: 1.0 };
const FAN = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (i - 4) / 4);
/** 九尾狐：九尾如扇，尾梢各燃一焰。 */
export class Jiuwei extends QuadBeast {
  el = 1 as const; name = '九尾狐'; h = 1.8; mid = 0.8; shot: [number, number, number, number] = [0.55, 1.3, 2.5, 1.06];
  constructor(scene: THREE.Scene) {
    super(); this.tails = FAN.map((_, i) => `t${i}_`); this.raise(scene, { ...FOX }, proto('jiuwei', (r) => {
      trunk(r, { ...FOX, tail: { ...FOX.tail, n: 0 } }); head(r, { R: [0.215, 0.195, 0.195], y: 0.07, z: 0.04, my: -0.045, mz: 0.385, r0: 0.09, r1: 0.05, mw: 1.1, cheek: [0.14, -0.015, 0.07, 0.115], brow: 0.03, coat: 0xce7850, muzzle: 0xfaeedd, nose: 0x2c2224, noseR: [0.032, 0.025, 0.024], teeth: 0.026, tk: 1, jaw: 0.3 });
      const back = C(0xa04a30), belly = C(0xfbf0de); r.paint = (p, n, c, b) => { if (legBone(b)) { c.lerp(C(0x4d2e2c), smooth(0.4, 0.2, p.y)); return 0; } if (b === 'jaw') { c.copy(belly); return 0; } if (b === 'head') { c.lerp(belly, smooth(0.12, -0.35, n.y) * smooth(0.55, 0.66, p.z)); return 0; } shade(c, n.y, back, belly); c.lerp(belly, smooth(0.36, 0.52, p.z) * smooth(0.96, 0.72, p.y)); return 0; };
      ears(r, [0.13, 0.19, 0.0], [0.42, 1, 0.0], 0.34, 0.098, 0x8c3f2c, 0x3d2526, 0xf0c7a8, { tuft: 0xfaeedd, bend: [0.08, 0, 0] });
      pair(r, [0.02, 0.055, 0.08], [0.68, 0.1, 0.72], 0.07, 0xe0923c, { tail: 0.85, lid: 0.35, mood: 0.45, tall: 0.95 });
      // 额间花钿、眼尾朱线
      const q = r.surf('head', [0, 0.08, 0.05], [0, 0.55, 0.83]); r.add('head', [0, 1, 2].map((i) => lock([0, q.p[1] - 0.01, q.p[2] + 0.004], [(i - 1) * 0.55, 1, -0.35], 0.095 - Math.abs(i - 1) * 0.025, 0.017, [0, 0, -0.2], 0xd63f2a, 0xf0a050, { seg: 5, face: [0, 0.4, 1], thick: 0.35 })), -1);
      // 颊毛、颈围雪领
      r.two((s) => { for (let i = 0; i < 4; i++) r.lock('head', [s * 0.19, 0.03 - i * 0.045, 0.07], [s * 1, -0.35 - i * 0.18, -0.35], 0.16 - i * 0.012, 0.045, [0, -0.12, -0.2], i > 1 ? 0xf0d8bc : 0xce7850, 0xfdf4e4); });
      for (let k = 0; k < 3; k++) for (let i = -3; i <= 3; i++) { const a = i * 0.34 + (k % 2) * 0.17; r.lock(k < 2 ? 'neck0' : 'chest', k < 2 ? [Math.sin(a) * 0.155, 0.06 - k * 0.09, 0.02 + Math.cos(a) * 0.16] : [Math.sin(a) * 0.16, 0.0, 0.05 + Math.cos(a) * 0.17], [Math.sin(a) * 0.65, -0.8, Math.cos(a) * 0.6], 0.17, 0.066, [0, -0.12, -0.32], 0xf6e8d2, 0xfffaf0); }
      // 九尾：根细、中丰、梢尖，由赭转雪再燃朱焰
      FAN.forEach((f, i) => { const T = `t${i}_`, a = f * 0.98, up = 0.98 - Math.abs(f) * 0.42, d = V(Math.sin(a) * 1.05, up, -0.72).normalize(), L = [0.16, 0.24, 0.27, 0.25]; let u = 'rump'; for (let k = 0; k < 4; k++) { r.bone(`${T}${k}`, u, ...(k ? [d.x * L[k - 1], d.y * L[k - 1] + (k > 1 ? 0.03 : 0), d.z * L[k - 1]] as P3 : [f * 0.05, 0.13 - Math.abs(f) * 0.02, -0.17 - (i % 2) * 0.02] as P3)); u = `${T}${k}`; }
        r.hose([0, 1, 2, 3].map((k) => `${T}${k}`), [d.x * 0.3, d.y * 0.3 + 0.05, d.z * 0.3], [0.03, 0.06, 0.092, 0.105, 0.088, 0.045, 0.004], 0xb75d3c, 0xfdf3e2, { rad: 9, per: 3, pow: 1.5 }); for (let k = 0; k < 5; k++) { const A = k * 1.257 + i; r.lock(`${T}3`, [Math.cos(A) * 0.055 + d.x * 0.1, Math.sin(A) * 0.055 + d.y * 0.1, d.z * 0.1], [d.x + Math.cos(A) * 0.45, d.y + Math.sin(A) * 0.45, d.z], 0.24, 0.042, [-d.x * 0.3, 0.2, 0], 0xf4dcbc, k % 2 ? 0xe98a4c : 0xd64f30, { auto: false, seg: 5 }); }
        r.glow(`${T}3`, lock([d.x * 0.26, d.y * 0.26 + 0.04, d.z * 0.26], [d.x * 0.5, 1, d.z * 0.5], 0.2, 0.034, [0, 0.3, 0], 0xff9a3c, 0xffe9a0, { seg: 6, thick: 0.9 })); });
      r.add('neck0', [tint(new THREE.TorusGeometry(0.162, 0.014, 7, 30).applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2 + 0.5).setPosition(0, 0.09, 0.05)), GOLD), sph(0.032, 0, -0.0, 0.215, 0xc8382a, 1, 1.2, 0.7, 0xf07a50)]);
    }), 1, 0.8); if (this.M.glowM) this.M.glowM.color.setRGB(1.5, 0.95, 0.6);
  }
  protected wag(g: THREE.Bone, T: string, i: number, t: number, m: number, run: number, air: number) { const f = FAN[+T[1]], k = 1 - run * 0.62; g.rotation.x = (i ? -0.02 : -0.02) + Math.sin(t * 1.5 - i * 0.6 + f * 2.2) * 0.075 - run * (i ? 0.04 : 0.62) + air * 0.1 + this.pose.wing * (i ? 0.04 : 0.12); g.rotation.z = (i ? 0 : f * (0.72 * (1 - k) * 1.0)) + Math.sin(t * 1.2 - i * 0.5 + f * 1.4) * 0.06 - f * this.pose.wing * 0.14 - m * 0.0; g.rotation.y = -this.turn * 0.07; }
  protected extra(_d: number, t: number) { if (this.M.glowM) { const k = 1.2 + this.pose.glow * 1.4 + Math.sin(t * 9) * 0.12; this.M.glowM.color.setRGB(1.5 * k, 0.95 * k, 0.6 * k); } }
}

// ---------- 夫诸 ----------
const DEER: Quad = { H: 1.0, L: 0.32, Lb: 0.33, chest: [0.205, 0.245, 0.25], waist: [0.17, 0.185], rump: [0.21, 0.235, 0.235], neck: [[0.15, 0.13], [0.43, 0.24], [0.7, 0.3]], nr: [0.145, 0.105, 0.095], fx: 0.12, fy: -0.1, fz: 0.04, bx: 0.125, by: -0.05, bz: -0.02, r: 0.045, foot: 'cloven', fs: 1.1, coat: 0xe6e8e4, sock: 0xa9bfc9, nail: 0x3f5666, tail: { n: 2, seg: 0.1, y: 0.13, z: -0.2, dy: -0.1, dz: -0.99 }, stride: 1.35 };
/** 夫诸：白鹿而四角，见则大水。水带绕身。 */
export class Fuzhu extends QuadBeast {
  el = 4 as const; name = '夫诸'; h = 2.45; mid = 1.05; shot: [number, number, number, number] = [0.6, 2.05, 2.95, 1.72];
  constructor(scene: THREE.Scene) {
    super(); this.raise(scene, DEER, proto('fuzhu', (r) => {
      trunk(r, DEER); head(r, { R: [0.168, 0.17, 0.18], y: 0.06, z: 0.05, my: -0.09, mz: 0.385, r0: 0.09, r1: 0.062, mw: 0.98, cheek: [0.09, -0.02, 0.1, 0.09], brow: 0.03, coat: 0xf3f3ee, muzzle: 0xe4e2dc, nose: 0x4a6474, noseR: [0.04, 0.03, 0.028], jaw: 0.3, mouthC: 0x8a5a60 });
      const back = C(0x93b4c2), belly = C(0xfaf8f0); r.paint = (p, n, c, b) => { if (legBone(b)) { c.lerp(C(0x7fa0b0), smooth(0.36, 0.08, p.y) * 0.8); return 0; } if (b === 'jaw' || b === 'head') return 0; const u = shade(c, n.y, back, belly, 0.8); return u * smooth(0.45, 0.25, p.z); };
      // 背上星斑，胁下水纹
      r.pattern = `if(vR.w>.04){ vec2 u=vec2(vR.z*9.+vR.x*3.,vR.x*8.+vR.y*7.); vec2 g=floor(u), f=fract(u)-.5; f+=(vec2(h21(g),h21(g+5.))-.5)*.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.98,.98),smoothstep(.24,.18,length(f))*step(.25,h21(g+3.))*smoothstep(.5,.8,vR.w)); float w=sin((vR.y+.022*sin(vR.z*19.))*92.); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x6f9db2)},smoothstep(.55,.85,w)*.55*smoothstep(.0,.2,vR.w)*smoothstep(.62,.35,vR.w)); }`;
      // 四角：前大后小，分枝如珊瑚
      const horn = (b: P3, s: number, k: number, lean: number) => { const P = (x: number, y: number, z: number): P3 => [b[0] + s * x * k, b[1] + y * k, b[2] + z * k + y * lean], c0 = 0xe4dccb, c1 = 0x5f9fb4, g = [pipe([P(0, 0, 0), P(0.1, 0.18, -0.03), P(0.2, 0.36, -0.02), P(0.2, 0.56, 0.04), P(0.12, 0.74, 0.08)], [0.03 * k + 0.006, 0.029 * k, 0.025 * k, 0.018 * k, 0.003], c0, c1, 9, 18), pipe([P(0.1, 0.17, -0.03), P(0.09, 0.28, 0.1), P(0.06, 0.38, 0.17)], [0.022 * k, 0.017 * k, 0.003], c0, c1, 8, 8), pipe([P(0.19, 0.34, -0.02), P(0.32, 0.45, -0.03), P(0.36, 0.6, 0.0)], [0.021 * k, 0.017 * k, 0.003], c0, c1, 8, 8), pipe([P(0.2, 0.5, 0.02), P(0.12, 0.58, 0.12), P(0.08, 0.66, 0.16)], [0.016 * k, 0.012 * k, 0.003], c0, c1, 7, 6)]; return g; };
      r.two((s) => { r.add('head', horn([s * 0.075, 0.2, 0.05], s, 1.0, -0.1)); r.add('head', horn([s * 0.085, 0.17, -0.06], s, 0.62, -0.75)); r.add('head', [sph(0.022, s * 0.16, 0.42, 0.0, 0x9fe0e8, 1, 1.25, 1, 0xffffff)]); });
      ears(r, [0.14, 0.13, -0.02], [1, 0.32, -0.15], 0.27, 0.075, 0xc4d2d6, 0xf3f3ee, 0xe2b9b0, { tuft: 0xffffff, bend: [0, -0.1, 0] });
      pair(r, [0.02, 0.055, 0.09], [0.84, 0.1, 0.55], 0.074, 0x3f9cc0, { tail: 0.6, lid: 0.15 });
      const q = r.surf('head', [0, 0.08, 0.05], [0, 0.6, 0.8]); r.add('head', [sph(0.022, 0, q.p[1], q.p[2], 0x7fd4e4, 0.8, 1.3, 0.6, 0xffffff)], -1);
      // 胸前长毛如流水、短尾
      for (let k = 0; k < 3; k++) for (let i = -2; i <= 2; i++) { const a = i * 0.36 + (k % 2) * 0.18; r.lock('neck0', [Math.sin(a) * 0.12, 0.12 - k * 0.1, 0.035 + Math.cos(a) * 0.12], [Math.sin(a) * 0.5, -0.92, Math.cos(a) * 0.4], 0.21, 0.056, [Math.sin(i * 2) * 0.12, -0.1, -0.25], 0xdfe9ea, 0xffffff); }
      mane(r, [['neck1', [0, 0.12, -0.05]], ['neck0', [0, 0.14, -0.1]], ['chest', [0, 0.23, -0.1]]], { n: 7, len: 0.2, wid: 0.045, c0: 0x7fa6b6, c1: 0xdcecee, lift: 0.2, fall: 0.5 });
      for (let i = 0; i < 2; i++) for (const s of [-1, 0, 1]) r.lock(`tail${i}`, [s * 0.02, 0.02, 0.02], [s * 0.3, -0.2 + i * 0.2, -1], 0.2, 0.055, [0, 0.25, 0], 0x93b4c2, 0xffffff, { auto: false });
      r.add('neck0', collar(0.142, 0.42, 0.1, 0.055, { band: 0xc9cfd0, bead: 0x7fc0d0, n: 7, w: 0.014 })); r.add('neck0', pendant(0, 0.02, 0.225, 0.8, 0x7fc4d6, 0x4f87a4));
      // 水带：自颈绕肩，凌空一折
      const w: P3[] = []; for (let i = 0; i <= 14; i++) { const a = -0.6 + i * 0.44, R = 0.33 + 0.05 * Math.sin(i * 0.9); w.push([Math.sin(a) * R, 0.32 - i * 0.035 + Math.sin(i * 0.8) * 0.05, 0.02 + Math.cos(a) * R]); } r.bone('water', 'chest', 0, 0, 0); r.glow('water', [pipe(w, [0.003, 0.03, 0.046, 0.05, 0.036, 0.003], 0x3a9cc4, 0xc8f4f6, 8, 46, 0.32), ...[0, 1, 2, 3, 4].map((i) => sph(0.02 + (i % 2) * 0.01, Math.sin(i * 1.3) * 0.42, 0.1 + i * 0.07, Math.cos(i * 1.3) * 0.38, 0x9fe6ee))]);
    }), 1, 0.7); this.M.glow!.castShadow = false;
  }
  protected extra(_d: number, t: number, m: number) { const w = this.B.water; w.rotation.y = t * 0.55; w.position.y = Math.sin(t * 1.3) * 0.03; w.scale.setScalar(1 + this.pose.glow * 0.25 + m * 0.05); this.M.glowM!.color.setScalar(0.95 + this.pose.glow * 0.8); }
}

// ---------- 乘黄 ----------
const HUANG: Quad = { H: 0.86, L: 0.35, Lb: 0.36, chest: [0.245, 0.275, 0.28], waist: [0.205, 0.21], rump: [0.235, 0.25, 0.25], neck: [[0.13, 0.15], [0.34, 0.25], [0.53, 0.32]], nr: [0.185, 0.155, 0.14], fx: 0.145, fy: -0.12, fz: 0.04, bx: 0.145, by: -0.05, bz: -0.02, r: 0.057, foot: 'paw', fs: 1.1, coat: 0xdcb65c, sock: 0x7d6a3c, nail: 0x3c3626, tail: { n: 5, seg: 0.23, y: 0.14, z: -0.2, dy: 0.12, dz: -0.99 }, stride: 1.35 };
/** 乘黄：状如狐，背上有角，乘之寿二千岁。角作灵木，生叶。 */
export class Chenghuang extends QuadBeast {
  el = 0 as const; name = '乘黄'; h = 2.0; mid = 0.95; shot: [number, number, number, number] = [0.6, 1.62, 2.85, 1.36];
  constructor(scene: THREE.Scene) {
    super(); this.raise(scene, HUANG, proto('chenghuang', (r) => {
      trunk(r, HUANG); head(r, { R: [0.225, 0.205, 0.21], y: 0.075, z: 0.045, my: -0.06, mz: 0.44, r0: 0.1, r1: 0.06, mw: 1.06, cheek: [0.14, -0.01, 0.08, 0.12], brow: 0.035, coat: 0xe2be68, muzzle: 0xfbf3da, nose: 0x3a3228, noseR: [0.038, 0.03, 0.028], teeth: 0.028, tk: 1, jaw: 0.35 });
      const back = C(0xb58734), belly = C(0xfdf5dc); r.paint = (p, n, c, b) => { if (legBone(b)) { c.lerp(C(0x6f7a4a), smooth(0.42, 0.14, p.y)); return 0; } if (b === 'jaw') { c.copy(belly); return 0; } if (b === 'head') { c.lerp(belly, smooth(0.1, -0.35, n.y) * 0.8); return 0; } const u = shade(c, n.y, back, belly); c.lerp(belly, smooth(0.46, 0.62, p.z) * smooth(1.2, 0.9, p.y)); return u * smooth(0.5, 0.3, p.z); };
      // 胁间卷草纹
      r.pattern = `if(vR.w>.04){ float x=vR.z*4.4+.1, sg=mod(floor(x),2.)*2.-1.; vec2 e=vec2(fract(x)-.5,(vR.y-.9)*4.4*sg-.02); float l=length(e), a=atan(e.y,e.x)/6.283, k=fract(l*3.6-a); float curl=smoothstep(.0,.12,k)*smoothstep(.5,.38,k)*smoothstep(.46,.4,l); float vine=smoothstep(.1,.05,abs(vR.y-.9-.085*sin(x*3.1416)-.0)*4.4)*step(.4,l); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x74803e)},max(curl,vine*.8)*.6*smoothstep(.1,.4,vR.w)); }`;
      ears(r, [0.13, 0.2, 0.0], [0.45, 1, -0.05], 0.36, 0.1, 0xb58734, 0x56603a, 0xf2d3a8, { tuft: 0xfdf5dc, bend: [0.1, 0, -0.05] });
      pair(r, [0.02, 0.06, 0.08], [0.7, 0.1, 0.7], 0.075, 0x6f9a3e, { tail: 0.75, lid: 0.3, mood: 0.25 });
      r.two((s) => { for (let i = 0; i < 4; i++) r.lock('head', [s * 0.2, 0.035 - i * 0.045, 0.07], [s, -0.3 - i * 0.18, -0.4], 0.18 - i * 0.012, 0.05, [0, -0.12, -0.2], i > 1 ? 0xf0dcae : 0xdcb65c, 0xfffaf0); });
      // 背角：一对灵木角，抽枝吐叶
      const leaf = (p: P3, d: P3, L: number, c: number) => lock(p, d, L, L * 0.34, [0, -0.35, 0], 0x5d8a4a, c, { thick: 0.16, seg: 6, face: [0, 1, 0.3] }); r.two((s) => {
        const P = (x: number, y: number, z: number): P3 => [s * x, y, z]; r.add('chest', [pipe([P(0.07, 0.2, -0.14), P(0.13, 0.42, -0.2), P(0.24, 0.6, -0.3), P(0.25, 0.82, -0.36), P(0.17, 1.0, -0.36)], [0.05, 0.043, 0.036, 0.024, 0.004], 0x7a5f3a, 0x9fd0a0, 10, 22), pipe([P(0.13, 0.42, -0.2), P(0.17, 0.52, -0.06), P(0.15, 0.64, 0.02)], [0.03, 0.022, 0.004], 0x7a5f3a, 0x9fd0a0, 8, 9), pipe([P(0.23, 0.58, -0.29), P(0.36, 0.68, -0.36), P(0.42, 0.82, -0.38)], [0.028, 0.02, 0.004], 0x7a5f3a, 0x9fd0a0, 8, 9)]);
        for (const [p, d, L] of [[P(0.15, 0.64, 0.02), [s * 0.3, 0.6, 0.6], 0.16], [P(0.42, 0.82, -0.38), [s * 0.8, 0.5, -0.1], 0.17], [P(0.17, 1.0, -0.36), [s * -0.3, 0.8, 0.3], 0.18], [P(0.25, 0.8, -0.36), [s * 0.8, 0.3, 0.3], 0.14], [P(0.2, 0.55, -0.26), [s * 0.6, 0.4, 0.6], 0.13], [P(0.36, 0.68, -0.36), [s * 0.5, -0.2, 0.7], 0.12]] as [P3, P3, number][]) r.add('chest', [leaf(p, d, L, 0xbfdc94), leaf(p, [d[0] + s * 0.35, d[1] - 0.45, d[2] - 0.3], L * 0.75, 0xe4cf7a)]);
        r.add('chest', tint(new THREE.TorusGeometry(0.058, 0.014, 7, 20).rotateX(Math.PI / 2 - 0.3).rotateZ(-s * 0.3).translate(s * 0.082, 0.245, -0.152), GOLD));
      });
      for (let k = 0; k < 3; k++) for (let i = -3; i <= 3; i++) { const a = i * 0.34 + (k % 2) * 0.17; r.lock(k < 2 ? 'neck0' : 'chest', k < 2 ? [Math.sin(a) * 0.175, 0.08 - k * 0.1, 0.03 + Math.cos(a) * 0.18] : [Math.sin(a) * 0.18, 0.02, 0.07 + Math.cos(a) * 0.19], [Math.sin(a) * 0.6, -0.85, Math.cos(a) * 0.55], 0.2, 0.074, [0, -0.1, -0.3], 0xf5e6c0, 0xfffaf0); }
      mane(r, [['head', [0, 0.25, -0.08]], ['neck1', [0, 0.17, -0.07]], ['neck0', [0, 0.19, -0.13]]], { n: 6, len: 0.2, wid: 0.05, c0: 0x9c7430, c1: 0xe4c474, lift: 0.3, fall: 0.45 });
      // 长尾如云
      r.hose([0, 1, 2, 3, 4].map((i) => `tail${i}`), [0, 0.08, -0.26], [0.045, 0.085, 0.125, 0.15, 0.135, 0.085, 0.006], 0xcfa548, 0xf6e6b0, { rad: 12, pow: 1.6 }); for (let i = 1; i < 5; i++) for (let k = 0; k < 6; k++) { const a = k * 1.047 + i * 0.5, R = [0, 0.09, 0.12, 0.13, 0.1][i]; r.lock(`tail${i}`, [Math.cos(a) * R, Math.sin(a) * R, -0.03], [Math.cos(a) * 0.45, Math.sin(a) * 0.45 + 0.05, -1], 0.27, 0.06, [0, 0.12, 0], i > 3 ? 0xe9d59a : 0xc99c40, i > 3 ? 0xa9c47c : 0xecd48c, { auto: false, seg: 6 }); }
      r.add('neck0', collar(0.192, 0.45, 0.07, 0.05, { band: 0xa9884c, bead: 0x7fae6a, n: 9, w: 0.018 })); r.add('neck0', pendant(0, -0.05, 0.262, 0.95, JADE, 0x5f8a4e));
      r.two((s, S) => { r.add(`b${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.025, 0.02, -0.04], [k * 0.4, 0.2, -1], 0.14, 0.028, [0, 0.3, 0], 0x7d7a44, 0xd8cf8c, { seg: 5 }))); });
    }), 1, 0.85);
  }
  protected wag(g: THREE.Bone, _T: string, i: number, t: number, m: number, run: number, air: number) { g.rotation.x = (i ? 0.1 - i * 0.012 : 0.16) + Math.sin(t * 1.5 - i * 0.65) * 0.06 + (i ? -0.04 : 0.08) * run + air * 0.1; g.rotation.y = Math.sin(t * 1.25 - i * 0.7) * (0.12 + m * 0.05) - this.turn * 0.09; }
}

// ---------- 天狗 ----------
const TIAN: Quad = { H: 0.62, L: 0.27, Lb: 0.29, chest: [0.25, 0.265, 0.255], waist: [0.22, 0.22], rump: [0.235, 0.24, 0.235], neck: [[0.1, 0.13], [0.21, 0.2], [0.32, 0.26]], nr: [0.2, 0.185, 0.17], fx: 0.15, fy: -0.12, fz: 0.03, bx: 0.15, by: -0.06, bz: -0.02, r: 0.066, foot: 'paw', fs: 1.12, coat: 0x6d6470, sock: 0x3d3843, nail: 0xd9cbb0, tail: { n: 5, seg: 0.16, y: 0.12, z: -0.2, dy: 0.35, dz: -0.94 }, stride: 0.98 };
/** 天狗：状如狸而白首，御凶，食月。 */
export class Tiangou extends QuadBeast {
  el = 2 as const; name = '天狗'; h = 1.55; mid = 0.7; shot: [number, number, number, number] = [0.55, 1.12, 2.6, 0.95];
  constructor(scene: THREE.Scene) {
    super(); this.raise(scene, TIAN, proto('tiangou', (r) => {
      trunk(r, TIAN); head(r, { R: [0.27, 0.235, 0.22], y: 0.08, z: 0.05, my: -0.02, mz: 0.32, r0: 0.105, r1: 0.075, mw: 1.3, cheek: [0.165, 0.0, 0.08, 0.145], brow: 0.045, coat: 0xf6f3ea, muzzle: 0xffffff, nose: 0x8a5548, noseR: [0.036, 0.026, 0.024], teeth: 0.034, tk: 1, jaw: 0.6 });
      const back = C(0x453f4c), belly = C(0xb3a89c), white = C(0xf6f3ea); r.paint = (p, n, c, b) => { if (b === 'jaw') return 0; if (b === 'head') { const s = p.x > 0 ? 'eyeR' : 'eyeL', e = r.o(s), dx = Math.abs(p.x) - Math.abs(e.x), dy = p.y - e.y, dz = p.z - e.z; const d = Math.hypot(Math.max(0, Math.abs(dx - 0.02) - 0.02) * 1.1, (dy + 0.012 + Math.max(0, -dz) * -0.35) * 1.25, Math.max(0, Math.abs(dz + 0.09) - 0.1)); c.lerp(C(0x564e5a), smooth(0.125, 0.07, d) * 0.92); return 0; } if (legBone(b)) return 0; const u = shade(c, n.y, back, belly); c.lerp(white, smooth(0.84, 0.96, p.y) * smooth(0.25, 0.4, p.z)); return u * smooth(0.42, 0.28, p.z); };
      // 云斑
      r.pattern = `if(vR.w>.04){ vec2 u=vec2(vR.z*5.5+vR.x*2.,vR.y*6.5); float k=vn2(u*1.35+3.)*.65+vn2(u*3.1)*.35; float e=smoothstep(.5,.53,k); float rim=smoothstep(.46,.5,k)*(1.-smoothstep(.53,.57,k)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x9a8f86)},e*.55*smoothstep(.1,.5,vR.w)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x2a2630)},rim*.85*smoothstep(.1,.5,vR.w)); }`;
      ears(r, [0.165, 0.235, 0.0], [0.42, 1, 0.0], 0.24, 0.115, 0xdcd6ca, 0x4a4450, 0xe6b8a4, { tuft: 0xffffff, bend: [0.05, 0, 0] });
      r.two((s) => r.add('earL'.replace('L', s < 0 ? 'L' : 'R'), lock([s * 0.082, 0.15, 0], [s * 0.4, 1, -0.1], 0.17, 0.022, [s * 0.1, 0, -0.2], 0x3d3843, 0x2a2630, { seg: 4 })));
      pair(r, [0.02, 0.075, 0.08], [0.66, 0.08, 0.75], 0.09, 0xe6b23a, { tail: 0.5, lid: 0.2, mood: 0.4, slit: false });
      // 面上墨纹、额间月牙
      const mk = (from: P3, to: P3, w: number) => { const a = r.surf('head', [0, 0.06, 0.05], from), b = r.surf('head', [0, 0.06, 0.05], to), m = r.surf('head', [0, 0.06, 0.05], [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]); return pipe([a.p, m.p, b.p], [0.004, w, 0.003], 0x4a4450, 0x4a4450, 6, 8, 0.6); };
      r.two((s) => { r.add('head', [mk([s * 0.95, 0.1, 0.35], [s * 1, -0.12, -0.05], 0.016), mk([s * 0.9, -0.12, 0.45], [s * 1, -0.35, 0.05], 0.014), mk([s * 0.22, 0.85, 0.6], [s * 0.3, 1, 0.1], 0.016)]); });
      const q = r.surf('head', [0, 0.08, 0.05], [0, 0.62, 0.78]); r.add('head', tint(new THREE.TorusGeometry(0.042, 0.011, 7, 20, 4.2).rotateZ(-0.55 + Math.PI * 0.0).rotateX(-0.6).translate(0, q.p[1], q.p[2] + 0.004), 0xe9b648, 0xf6dc8c), -1);
      // 白鬣：一圈雪围
      for (let k = 0; k < 3; k++) for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283 + k * 0.29, R = 0.2 - k * 0.006, up = Math.cos(a); r.lock('neck0', [Math.sin(a) * R, 0.1 + up * R * 0.8 - k * 0.055, 0.07 - up * 0.08 - k * 0.055], [Math.sin(a) * 0.85, up * 0.5 - 0.28, -0.75 + (1 - up) * 0.4], 0.22 + k * 0.02, 0.078, [0, -0.16, -0.12], k > 1 ? 0xcfc8c2 : 0xeeeae2, 0xffffff); }
      r.two((s) => { for (let i = 0; i < 3; i++) r.lock('head', [s * 0.24, 0.02 - i * 0.05, 0.06], [s, -0.3 - i * 0.2, -0.3], 0.15, 0.05, [0, -0.1, -0.2], 0xe9e4da, 0xffffff); });
      // 环纹大尾
      r.hose([0, 1, 2, 3, 4].map((i) => `tail${i}`), [0, 0.1, -0.12], [0.055, 0.085, 0.105, 0.11, 0.1, 0.07, 0.006], 0x6d6470, 0x6d6470, { rad: 12, per: 4 }); for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) { const a = k * 0.898 + i * 0.4, R = [0.06, 0.085, 0.1, 0.095, 0.075][i]; r.lock(`tail${i}`, [Math.cos(a) * R, Math.sin(a) * R, -0.02], [Math.cos(a) * 0.55, Math.sin(a) * 0.55 + 0.25, -0.9], 0.19, 0.055, [0, 0.12, 0], i % 2 ? 0xd9d2c6 : 0x3d3843, i % 2 ? 0xffffff : 0x5a5262, { auto: false, seg: 5 }); }
      r.add('neck0', [...bell(0, -0.155, 0.2, 1.3), ...[-1, 1].map((s) => lock([s * 0.02, -0.11, 0.21], [s * 0.7, -0.4, 0.3], 0.14, 0.036, [0, -0.2, 0], 0xb48a3e, 0xe9cf8c, { thick: 0.3, face: [0, 0, 1] }))]);
      r.two((s, S) => { r.add(`b${S}_f`, [-1, 0, 1].map((k) => lock([k * 0.025, 0.02, -0.04], [k * 0.4, 0.2, -1], 0.13, 0.03, [0, 0.3, 0], 0x3d3843, 0x857a80, { seg: 5 }))); });
    }), 1, 0.8);
  }
  protected wag(g: THREE.Bone, _T: string, i: number, t: number, m: number, run: number, air: number) { g.rotation.x = (i ? 0.16 : 0.12) * (1 - run) + Math.sin(t * 1.7 - i * 0.6) * 0.06 + air * 0.1 - run * 0.03; g.rotation.y = Math.sin(t * 1.5 - i * 0.7) * (0.15 + m * 0.05) - this.turn * 0.09; }
}
