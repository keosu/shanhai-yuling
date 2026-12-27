import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, smooth } from '../core/noise';
import type { El } from '../core/data';
import { Beast } from './kit';
import { C, GOLD, band, eye, lin, lock, pipe, proto, sph, spike, tint, type Made, type P3, type Proto } from './rig';

/** 小妖共用：眨眼、发光、装配 */
abstract class Mob extends Beast {
  protected B!: Made['B']; protected M!: Made; protected seed = Math.random() * 9; private next = 1 + Math.random() * 3;
  protected raise(scene: THREE.Scene, p: Proto, shadow: number) { const m = (this.M = p.make(this.body)); this.B = m.B; this.mouthO = m.B.mouth ?? null; this.finish(scene, shadow); if (m.glow) { this.lines.push(m.glow); m.glow.castShadow = false; } this.root.userData.tris = p.tris; }
  protected live(dt: number, g: number) { this.M.mat.userData.glow.value = g; this.next -= dt; const w = this.next < 0.13 ? 0.08 : 1 - this.flinch * 0.5; if (this.next < 0) this.next = 2 + Math.random() * 3.5; for (const n of ['eyeL', 'eyeR']) if (this.B[n]) this.B[n].scale.y = lerp(this.B[n].scale.y, w, 0.5); }
}
/** 直接作不受光的发亮片 */
const lit = (g: THREE.BufferGeometry, c: number, c2 = c) => tint(g, c, c2);

// ---------- 木魅 ----------
/** 木魅：老树桩成精，枝为臂，根为足，头顶新芽与菌。 */
export class Mob0 extends Mob {
  el: El = 0; name = '木魅'; h = 1.35; mid = 0.62; shot: [number, number, number, number] = [0.4, 0.95, 2.6, 0.72];
  constructor(scene: THREE.Scene) {
    super(); this.stride = 0.7; this.raise(scene, proto('mob0', (r) => {
      r.cell = 0.034; r.base = C(0x7d6449); r.bone('trunk', null, 0, 0.3, 0); r.bone('crown', 'trunk', 0, 0.62, 0); r.cap('trunk', [0, 0.04, 0], [0, 0.6, 0], 0.3, 0.25, { k: 0.1 }).ball('trunk', [0, 0.0, 0], [0.33, 0.14, 0.32], { k: 0.1 });
      for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283 + 0.3, w = 0.045 + (i % 3) * 0.012; r.cap('trunk', [Math.sin(a) * 0.31, -0.06, Math.cos(a) * 0.3], [Math.sin(a + 0.15) * 0.235, 0.64 + (i % 2) * 0.05, Math.cos(a + 0.15) * 0.235], w * 1.3, w, { k: 0.05 }); }
      r.ball('trunk', [0, 0.78, 0], [0.19, 0.12, 0.19], { k: 0.04, cut: true }); r.two((s) => r.ball('trunk', [s * 0.105, 0.42, 0.27], [0.075, 0.07, 0.07], { k: 0.04, cut: true })); r.cap('trunk', [-0.1, 0.235, 0.29], [0.1, 0.235, 0.29], 0.05, 0.05, { k: 0.04, cut: true });
      r.two((s, S) => { r.bone(`foot${S}`, 'trunk', s * 0.16, -0.12, 0.02); for (const [x, z] of [[0.1, 0.18], [0.2, 0.02], [0.05, -0.16]]) { r.cap(`foot${S}`, [0, 0.02, 0], [s * x, -0.13, z], 0.085, 0.035, { k: 0.05 }); } r.bone(`a${S}0`, 'trunk', s * 0.27, 0.36, 0.02); r.bone(`a${S}1`, `a${S}0`, s * 0.24, -0.02, 0.06); r.cap(`a${S}0`, [-s * 0.06, 0, 0], [s * 0.24, -0.02, 0.06], 0.062, 0.042, { k: 0.05 }).cap(`a${S}1`, [0, 0, 0], [s * 0.12, 0.13, 0.1], 0.042, 0.028, { k: 0.03 }); for (const [x, y, z] of [[0.24, 0.19, 0.12], [0.14, 0.28, 0.13], [0.18, 0.14, 0.24]]) r.add(`a${S}1`, spike([[s * 0.09, 0.1, 0.08], [s * (0.09 + x) / 2, (0.1 + y) / 2 + 0.01, (0.08 + z) / 2], [s * x, y, z]], 0.026, 0x6a5238, 0x9a7a54, 7, 6)); r.add(`a${S}1`, [lock([s * 0.23, 0.18, 0.12], [s * 1, 0.5, 0.2], 0.15, 0.045, [0, -0.4, 0], 0x5d8a4a, 0xb4d389, { thick: 0.2 }), lock([s * 0.05, 0.05, 0.05], [s * 0.4, 1, -0.3], 0.13, 0.04, [0, -0.3, 0], 0x5d8a4a, 0xc9dc96, { thick: 0.2 })]); });
      r.paint = (p, n, c) => { c.lerp(C(0x4a3a2c), smooth(0.35, 0.05, p.y) * 0.6); c.lerp(C(0x7f9455), smooth(0.45, 0.95, n.y) * 0.75 * (p.y > 0.28 ? 1 : 0.4)); if (p.y > 0.86 && Math.hypot(p.x, p.z) < 0.17) c.set(0xc9a878); return 1; };
      r.pattern = `{ float a=atan(vR.x,vR.z); float g=sin(a*21.+vn3(vR.xyz*vec3(4.,2.2,4.))*7.); diffuseColor.rgb*=1.-.30*smoothstep(.35,.95,g)*step(vR.y,.96); float rr=length(vR.xz); diffuseColor.rgb*=1.-.25*smoothstep(.2,.9,sin(rr*120.))*step(.86,vR.y)*step(rr,.17); }`;
      r.two((s) => { r.bone(s < 0 ? 'eyeL' : 'eyeR', 'trunk', s * 0.105, 0.42, 0.235); r.add(s < 0 ? 'eyeL' : 'eyeR', [lit(new THREE.SphereGeometry(0.042, 12, 10).scale(1, 1.1, 0.7), 0xd9f07a), lit(new THREE.SphereGeometry(0.017, 8, 6).scale(0.7, 1.5, 0.6).translate(0, 0, 0.026), 0x26301a)], -1); }); r.bone('jaw', 'trunk', 0, 0.235, 0.24); r.add('jaw', lit(new THREE.SphereGeometry(0.085, 14, 10).scale(1.35, 0.55, 0.5), 0xb8d860, 0xe9f7a0), -1); r.add('trunk', [-1, 0, 1].map((k) => spike([[k * 0.055, 0.285, 0.275], [k * 0.055, 0.25, 0.285], [k * 0.053, 0.215, 0.28]], 0.02, 0x7d6449, 0xb99a70, 6, 4)));
      // 断口木刺、新芽、赤菌
      for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.2; r.add('crown', spike([[Math.sin(a) * 0.21, -0.04, Math.cos(a) * 0.21], [Math.sin(a) * 0.215, 0.06, Math.cos(a) * 0.215], [Math.sin(a) * 0.23, 0.12 + (i % 3) * 0.05, Math.cos(a) * 0.23]], 0.06, 0x6a5238, 0xc9a878, 6, 5)); }
      r.add('crown', pipe([[0, -0.08, 0], [0.02, 0.12, 0.01], [0.0, 0.26, 0.03]], [0.022, 0.018, 0.012], 0x6f9a4e, 0x9cc06a, 7, 8)); r.add('crown', [lock([0, 0.25, 0.03], [1, 0.55, 0.1], 0.24, 0.075, [0, -0.45, 0], 0x5f9a4a, 0xbfe08c, { thick: 0.18 }), lock([0, 0.25, 0.03], [-1, 0.6, 0.1], 0.2, 0.066, [0, -0.45, 0], 0x5f9a4a, 0xa9d07a, { thick: 0.18 }), lock([0, 0.25, 0.03], [0.1, 1, 0.3], 0.13, 0.04, [0, 0, 0], 0x7fb45c, 0xd9ecaa, { thick: 0.3 })]);
      r.add('trunk', [pipe([[-0.24, 0.46, 0.13], [-0.33, 0.5, 0.17], [-0.36, 0.56, 0.18]], [0.026, 0.022, 0.02], 0xe9dcc0, 0xf6eedc, 7, 6), tint(new THREE.SphereGeometry(0.075, 14, 8, 0, 6.283, 0, 1.6).scale(1, 0.72, 1).translate(-0.36, 0.545, 0.18), 0xb8483a, 0xd9705a), sph(0.013, -0.35, 0.592, 0.21, 0xf6eedc), sph(0.011, -0.4, 0.575, 0.2, 0xf6eedc), sph(0.012, -0.33, 0.585, 0.15, 0xf6eedc)]); r.bone('mouth', 'trunk', 0, 0.235, 0.4);
    }), 0.55);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 1.6, this.speed), a = this.phase * 6.28319, br = Math.sin(t * 2.2 + this.seed), fl = this.flinch; B.trunk.position.y = 0.3 + Math.abs(Math.sin(a)) * 0.07 * m - p.crouch * 0.1; B.trunk.rotation.set(-p.rear * 0.45 + p.crouch * 0.3 + p.headP * 0.3 - fl * 0.25 + m * 0.08, this.look * 0.5 + p.headY, Math.sin(a) * 0.16 * m + br * 0.02); B.trunk.scale.set(1 + p.crouch * 0.1, 1 + br * 0.012 - p.crouch * 0.18, 1 + p.crouch * 0.1);
    for (const [S, s] of [['L', -1], ['R', 1]] as const) { const g = Math.sin(a + (s > 0 ? Math.PI : 0)), up = Math.max(0, Math.cos(a + (s > 0 ? Math.PI : 0))); B[`foot${S}`].rotation.x = -g * 0.5 * m + p.rear * 0.45; B[`foot${S}`].position.y = -0.12 + up * 0.08 * m; B[`a${S}0`].rotation.set(g * 0.5 * m - p.rear * 0.9, 0, s * (p.rear * 1.1 + p.wing * 0.9 + br * 0.06 - p.crouch * 0.5 + fl * 0.6)); B[`a${S}1`].rotation.set(-p.rear * 0.3, 0, s * (Math.sin(t * 2.6 + s) * 0.1 + p.rear * 0.3)); }
    B.crown.rotation.set(Math.sin(t * 2) * 0.05, 0, Math.sin(t * 1.6) * 0.06 - Math.sin(a) * 0.12 * m); B.jaw.scale.set(1 + p.jaw * 0.25, 0.75 + p.jaw * 1.1 + p.glow * 0.4 + br * 0.06, 1); this.live(dt, p.glow);
  }
}

// ---------- 烛鬼 ----------
/** 烛鬼：荒祠旧灯笼，灯火不灭便成了鬼，两只白袖。 */
export class Mob1 extends Mob {
  el: El = 1; name = '烛鬼'; h = 1.55; mid = 0.85; shot: [number, number, number, number] = [0.4, 1.0, 3.0, 0.88];
  constructor(scene: THREE.Scene) {
    super(); this.stride = 1; this.raise(scene, proto('mob1', (r) => {
      r.cell = 0.032; r.base = C(0xb8432f); r.bone('lamp', null, 0, 0.86, 0); r.ball('lamp', [0, 0, 0], [0.34, 0.3, 0.33], { k: 0.05 }).ball('lamp', [0, 0.05, 0], [0.32, 0.29, 0.31], { k: 0.05 }); r.paint = () => 1;
      // 竹骨与透光
      r.pattern = `if(vR.w>.5){ float y=(vR.y-.86)/.3; float rib=smoothstep(.75,.98,cos(vR.y*92.)); float side=pow(clamp(1.-y*y,0.,1.),.7); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0xe87a42)},side*.55); diffuseColor.rgb*=1.-.42*rib; em=vec3(1.1,.36,.09)*side*(.28+uGlow*.7)*(1.-.6*rib)*(.92+.08*sin(uTime*11.)); }`;
      const cyl = (a: number, b: number, h: number, y: number, c: number, c2 = c) => tint(new THREE.CylinderGeometry(a, b, h, 20).translate(0, y, 0), c, c2); r.add('lamp', [cyl(0.15, 0.17, 0.07, 0.295, 0x2c2422, 0x4a3c36), cyl(0.172, 0.172, 0.018, 0.268, GOLD), cyl(0.17, 0.15, 0.06, -0.3, 0x2c2422, 0x4a3c36), cyl(0.172, 0.172, 0.018, -0.272, GOLD)]);
      // 烛与焰
      r.add('lamp', cyl(0.05, 0.055, 0.11, 0.36, 0xe9dcc0, 0xfdf4e0)); r.bone('flame', 'lamp', 0, 0.42, 0); r.glow('flame', [lock([0, 0, 0], [0, 1, 0], 0.27, 0.075, [0, 0, 0], 0xff7a2a, 0xffd070, { thick: 1, seg: 8 }), lock([0, 0.005, 0.02], [0, 1, 0], 0.16, 0.042, [0, 0, 0], 0xffe9a0, 0xffffff, { thick: 1, seg: 6 })]);
      // 鬼面：挖空处透出灯火
      const on = (x: number, y: number, out = 0.006): P3 => { const q = r.surf('lamp', [0, y, 0], [x, 0, Math.sqrt(Math.max(0.02, 0.11 - x * x))]); return [q.p[0] + q.n.x * out, q.p[1] + q.n.y * out, q.p[2] + q.n.z * out]; };
      r.two((s, S) => { const o = on(s * 0.125, 0.06), at = (x: number, y: number, e = 0.006): P3 => { const q = on(s * x, y, e); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]]; }; r.bone(`eye${S}`, 'lamp', ...o); r.add(`eye${S}`, pipe([at(0.045, 0.035), at(0.09, 0.052), at(0.15, 0.085), at(0.215, 0.135)], [0.01, 0.034, 0.04, 0.004], 0xfff2b0, 0xffc850, 9, 12, 0.5), -1); r.add(`eye${S}`, sph(0.015, ...at(0.1, 0.058, 0.03), 0x5a1a10), -1); });
      { const o = on(0, -0.1); r.bone('jaw', 'lamp', ...o); const T: P3[] = []; for (let i = 0; i <= 8; i++) { const u = i / 4 - 1, q = on(u * 0.18, -0.105 + u * u * 0.07); T.push([q[0] - o[0], q[1] - o[1], q[2] - o[2]]); } r.add('jaw', pipe(T, [0.004, 0.026, 0.038, 0.026, 0.004], 0xfff2b0, 0xfff2b0, 9, 20, 0.55), -1); for (const [x, up] of [[-0.09, 1], [-0.045, -1], [0, 1], [0.045, -1], [0.09, 1]]) { const q = on(x, -0.105 + (x / 0.18) ** 2 * 0.07, 0.022), X = q[0] - o[0], Y = q[1] - o[1], Z = q[2] - o[2]; r.add('jaw', spike([[X, Y + up * 0.036, Z - 0.004], [X, Y + up * 0.012, Z + 0.003], [X, Y - up * 0.012, Z]], 0.014, 0x9a3020, 0x9a3020, 5, 3)); } }
      // 眉心符、流苏、白袖、烟尾
      r.add('lamp', [tint(new THREE.BoxGeometry(0.085, 0.17, 0.008).rotateX(-0.42).translate(0, 0.185, 0.297), 0xe9cf8c, 0xf4e2a8), pipe([[0, 0.24, 0.285], [0.015, 0.19, 0.305], [-0.015, 0.15, 0.322], [0.0, 0.12, 0.33]], [0.006, 0.008, 0.007, 0.004], 0xa63a2c, 0xa63a2c, 5, 8)]);
      r.two((s) => { r.add('lamp', [sph(0.026, s * 0.16, -0.36, 0.02, GOLD), ...[-1, 0, 1].map((k) => lock([s * 0.16 + k * 0.012, -0.38, 0.02], [k * 0.12, -1, 0], 0.21, 0.02, [0, 0, 0], 0xb8432f, 0xe07a56, { thick: 0.7, seg: 4 }))]); }); let u = 'lamp'; for (let i = 0; i < 3; i++) { r.bone(`tail${i}`, u, 0, i ? -0.13 : -0.33, i ? -0.05 : 0); u = `tail${i}`; } r.hose(['tail0', 'tail1', 'tail2'], [0, -0.1, -0.09], [0.12, 0.12, 0.085, 0.05, 0.006], 0x9a8f96, 0xe4dcd8, { rad: 9 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; r.add('tail1', lock([Math.sin(a) * 0.07, 0, Math.cos(a) * 0.06], [Math.sin(a) * 0.6, -1, Math.cos(a) * 0.5 - 0.3], 0.2, 0.042, [0, 0, -0.4], 0xa89da2, 0xe9e2de, { seg: 5 })); }
      r.two((s, S) => { r.bone(`a${S}`, 'lamp', s * 0.31, -0.03, 0.08); r.add(`a${S}`, [pipe([[0, 0, 0], [s * 0.11, 0.0, 0.06], [s * 0.2, -0.02, 0.15]], [0.03, 0.062, 0.095], 0xd9d2cc, 0xf6f1ea, 10, 8, 0.6), sph(0.088, s * 0.197, -0.02, 0.148, 0xb8aeb0, 1, 0.55, 0.62), ...[-1, 0, 1].map((k) => lock([s * 0.2 + k * 0.035, -0.02, 0.15], [k * 0.2 + s * 0.2, -1, 0.25], 0.2 - Math.abs(k) * 0.03, 0.062, [0, 0, -0.1], 0xe9e4de, 0xfffaf4, { thick: 0.3, seg: 5 })), sph(0.03, s * 0.21, -0.01, 0.19, 0xf6e9d8, 1, 0.8, 1.2)]); }); r.bone('mouth', 'lamp', 0, -0.09, 0.45);
    }), 0.5);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 2, this.speed), br = Math.sin(t * 1.9 + this.seed), fl = this.flinch; B.lamp.position.y = 0.86 + br * 0.055 - p.crouch * 0.24; B.lamp.rotation.set(-p.rear * 0.5 + p.headP * 0.4 + m * 0.22 + p.crouch * 0.15 - fl * 0.35, this.look * 0.6 + p.headY, Math.sin(t * 1.35 + this.seed) * 0.07 - this.turn * 0.08); B.flame.scale.set(1 + Math.sin(t * 13) * 0.07, 1 + Math.sin(t * 10.7) * 0.13 + p.glow * 0.7 + p.jaw * 0.3, 1); B.flame.rotation.x = -m * 0.4; B.flame.rotation.z = Math.sin(t * 3) * 0.08;
    B.jaw.scale.set(1 + p.jaw * 0.15, 0.9 + p.jaw * 1.4, 1); for (const [S, s] of [['L', -1], ['R', 1]] as const) B[`a${S}`].rotation.set(-p.rear * 1.1 - p.wing * 0.6 + Math.sin(t * 2.1 + s) * 0.14 + m * 0.5, s * p.crouch * -0.4, s * (0.05 + p.rear * 0.6 + p.wing * 0.7 + Math.sin(t * 1.7) * 0.08)); for (let i = 0; i < 3; i++) B[`tail${i}`].rotation.set(0.12 + m * 0.3 + Math.sin(t * 2.2 - i * 0.8) * 0.12, 0, Math.sin(t * 1.8 - i * 0.9) * 0.18); this.live(dt, 0.15 + p.glow); const k = 1.35 + p.glow * 0.8; this.M.glowM!.color.setRGB(k * 1.2, k, k * 0.85);
  }
}

// ---------- 石敢当 ----------
/** 石敢当：镇宅碑石得灵，方头方手，胸前朱字。 */
export class Mob2 extends Mob {
  el: El = 2; name = '石敢当'; h = 1.6; mid = 0.8; shot: [number, number, number, number] = [0.55, 1.15, 3.3, 0.95];
  constructor(scene: THREE.Scene) {
    super(); this.stride = 0.9; this.raise(scene, proto('mob2', (r) => {
      const box = (b: string, w: number, h: number, d: number, x: number, y: number, z: number, c: number, c2: number, R = 0.05, ry = 0, rz = 0) => { const g = new RoundedBoxGeometry(w, h, d, 2, R); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y, z); r.add(b, tint(g, c, c2), 0.6); }, A = 0x7f8078, D = 0xb9b7a8;
      r.bone('torso', null, 0, 0.62, 0); r.bone('head', 'torso', 0, 0.38, 0.02); r.bone('jaw', 'head', 0, 0.07, 0.03);
      box('torso', 0.66, 0.62, 0.42, 0, 0.06, 0, A, D, 0.07); box('torso', 0.74, 0.14, 0.48, 0, -0.24, 0, 0x6c6e68, 0x9a998c, 0.045); box('torso', 0.36, 0.44, 0.06, 0, 0.05, 0.205, 0xa9a796, 0xcbc8b6, 0.02);
      box('head', 0.52, 0.34, 0.42, 0, 0.27, 0, 0x8c8c82, 0xc6c3b2, 0.07); box('head', 0.6, 0.1, 0.36, 0, 0.36, 0.08, 0x8f8f84, 0xbdbaa8, 0.035); box('head', 0.14, 0.12, 0.1, 0, 0.2, 0.22, 0x9a998c, 0xc6c3b2, 0.03); box('head', 0.3, 0.14, 0.32, 0, 0.47, -0.02, 0x7f8078, 0xb9b7a8, 0.05, 0.1); box('jaw', 0.44, 0.13, 0.38, 0, -0.01, 0.01, 0x7f8078, 0xa9a796, 0.04);
      r.add('head', tint(new THREE.BoxGeometry(0.36, 0.08, 0.3).translate(0, 0.1, 0.03), 0x3a201a), -1); for (const x of [-0.13, -0.045, 0.045, 0.13]) { r.add('head', tint(new RoundedBoxGeometry(0.07, 0.07, 0.04, 2, 0.012).translate(x, 0.09, 0.2), 0xd9d6c6)); }
      r.two((s, S) => {
        const e = `eye${S}`; r.bone(e, 'head', s * 0.135, 0.275, 0.212); r.add(e, [tint(new THREE.SphereGeometry(0.052, 14, 10).scale(1, 0.85, 0.5), 0xffb84a, 0xffe08a), tint(new THREE.SphereGeometry(0.02, 8, 6).scale(1, 1, 0.5).translate(0, -0.004, 0.024), 0x3a1a10)], -1); r.add('head', tint(new RoundedBoxGeometry(0.2, 0.07, 0.1, 2, 0.02).rotateZ(s * 0.3).translate(s * 0.14, 0.335, 0.2), 0x77776e, 0xa9a796), 0.6);
        r.add('head', [pipe([[s * 0.27, 0.2, 0.06], [s * 0.33, 0.24, 0.02], [s * 0.35, 0.31, -0.02], [s * 0.31, 0.35, -0.05]], [0.05, 0.05, 0.04, 0.02], 0x8c8c82, 0xc6c3b2, 8, 10)]);
        r.bone(`a${S}0`, 'torso', s * 0.42, 0.22, 0); r.bone(`a${S}1`, `a${S}0`, s * 0.06, -0.33, 0.02); box(`a${S}0`, 0.26, 0.26, 0.3, 0, 0, 0, 0x77776e, 0xb3b1a2, 0.07, 0.2, s * 0.12); box(`a${S}0`, 0.17, 0.26, 0.2, s * 0.04, -0.2, 0.01, 0x77776e, 0x9a998c, 0.05); box(`a${S}1`, 0.29, 0.29, 0.31, s * 0.02, -0.12, 0.03, 0x7f8078, 0xb9b7a8, 0.07, -s * 0.15); for (const k of [-1, 0, 1]) box(`a${S}1`, 0.075, 0.11, 0.08, s * 0.02 + k * 0.088, -0.2, 0.18, 0x8c8c82, 0xb3b1a2, 0.025); r.add(`a${S}1`, band([[0, 0.05, 0], [0, 0, 0.005], [0, -0.05, 0.01]], 0.45, 0.13, 0.022, 0x9a5a34, 0xc98a54));
        r.bone(`l${S}`, 'torso', s * 0.18, -0.32, 0); box(`l${S}`, 0.27, 0.28, 0.32, 0, -0.14, 0.02, 0x6c6e68, 0xa9a796, 0.06); box(`l${S}`, 0.29, 0.1, 0.4, 0, -0.25, 0.05, 0x63655f, 0x8c8c82, 0.035); });
      r.paint = () => 0; r.pattern = `{ float k=vn3(vR.xyz*3.1)*.6+vn3(vR.xyz*7.3)*.4; float cr=smoothstep(.022,.004,abs(k-.52)); diffuseColor.rgb*=1.-.42*cr*step(.5,vR.w); float g=vn3(vR.xyz*24.); diffuseColor.rgb*=.9+.2*g; float ms=smoothstep(.52,.68,vn3(vR.xyz*4.3+4.)+.35*smoothstep(.2,1.,vR.y-.55)); diffuseColor.rgb=mix(diffuseColor.rgb,${lin(0x6f8a52)},ms*.75*step(.5,vR.w)*smoothstep(.35,.8,vWN.y+(vn3(vR.xyz*5.)-.5)*.7)*smoothstep(.5,.9,vR.y)); em=vec3(1.1,.5,.15)*cr*uGlow*step(.5,vR.w); }`;
      // 胸前朱字「石敢当」以笔画写成
      const ink = 0xb23a28, S = (pts: [number, number][], w = 0.0075) => r.add('torso', pipe(pts.map(([x, y]) => [x, y, 0.238] as P3), [w * 0.8, w, w * 0.6], ink, ink, 5, 6), -1), at = (y: number, k: number, L: [number, number][][]) => L.forEach((l) => S(l.map(([a, b]) => [a * k, y + b * k])));
      at(0.18, 0.055, [[[-1, 0.9], [0, 0.95], [1, 0.9]], [[0.05, 0.9], [-0.3, 0], [-1, -0.7]], [[-0.4, 0.1], [-0.4, -0.5], [-0.35, -1]], [[-0.4, 0.05], [0.4, 0.1], [0.8, 0.05]], [[0.8, 0.05], [0.78, -0.5], [0.7, -1]], [[-0.35, -0.9], [0.2, -0.88], [0.7, -0.9]]]);
      at(0.045, 0.055, [[[-0.9, 0.9], [-0.5, 0.95], [-0.1, 0.9]], [[-0.1, 0.9], [-0.15, 0.6], [-0.3, 0.4]], [[-1, 0.35], [-0.5, 0.38], [0, 0.35]], [[-0.75, 0.35], [-0.75, -0.3], [-0.75, -0.85]], [[-0.25, 0.35], [-0.25, -0.3], [-0.25, -1]], [[-0.75, 0], [-0.5, 0], [-0.25, 0]], [[-0.75, -0.4], [-0.5, -0.4], [-0.25, -0.4]], [[-1.05, -0.85], [-0.5, -0.8], [0.05, -0.7]], [[0.45, 0.95], [0.35, 0.5], [0.15, 0.1]], [[0.35, 0.5], [0.7, 0.52], [1, 0.5]], [[0.85, 0.5], [0.55, -0.3], [0.1, -1]], [[0.35, 0.2], [0.65, -0.5], [1.05, -0.95]]]);
      at(-0.095, 0.055, [[[0, 1], [0, 0.7], [0, 0.4]], [[-0.7, 0.9], [-0.55, 0.7], [-0.4, 0.5]], [[0.7, 0.9], [0.55, 0.7], [0.4, 0.5]], [[-0.7, 0.2], [0.2, 0.22], [0.7, 0.2]], [[0.7, 0.2], [0.7, -0.4], [0.7, -1]], [[-0.6, -0.35], [0, -0.33], [0.7, -0.35]], [[-0.75, -0.95], [0, -0.93], [0.7, -0.95]]]);
      // 肩头青草
      r.add('head', [[-0.1, 0.02], [0.06, -0.06], [0.0, 0.05]].flatMap(([x, z]) => [-1, 0, 1].map((k) => lock([x, 0.52, z], [k * 0.6, 1, 0.1], 0.13, 0.022, [k * 0.3, -0.2, 0], 0x5d7a42, 0xb4cc86, { thick: 0.3, seg: 5 })))); r.bone('mouth', 'head', 0, 0.09, 0.35);
    }), 0.72);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 1.4, this.speed), a = this.phase * 6.28319, br = Math.sin(t * 1.6 + this.seed), fl = this.flinch; B.torso.position.y = 0.62 + Math.abs(Math.sin(a)) * 0.05 * m - p.crouch * 0.14 + p.rear * 0.05; B.torso.rotation.set(-p.rear * 0.35 + p.crouch * 0.28 - fl * 0.18, Math.sin(a) * 0.1 * m, Math.sin(a) * 0.09 * m); B.head.rotation.set(p.headP * 0.5 - p.crouch * 0.1 + fl * 0.2, this.look * 0.6 + p.headY, br * 0.02); B.head.position.y = 0.38 + br * 0.008; B.jaw.position.y = 0.07 - p.jaw * 0.13 - Math.max(0, br) * 0.008; B.jaw.rotation.x = p.jaw * 0.2;
    for (const [S, s] of [['L', -1], ['R', 1]] as const) { const g = Math.sin(a + (s > 0 ? Math.PI : 0)), l = Math.max(0, Math.cos(a + (s > 0 ? Math.PI : 0))); B[`l${S}`].rotation.x = -g * 0.45 * m + p.rear * 0.35 - p.crouch * 0.28; B[`l${S}`].position.y = -0.32 + l * 0.07 * m + p.crouch * 0.12; B[`a${S}0`].rotation.set(g * 0.5 * m - p.rear * 2.4 - p.crouch * 0.4, 0, s * (0.06 + br * 0.02 + p.rear * 0.2 + p.wing * 0.6 + fl * 0.3)); B[`a${S}1`].rotation.x = -0.12 - p.rear * 0.3 - p.crouch * 0.5; } this.live(dt, p.glow);
  }
}

// ---------- 剑傀 ----------
/** 剑傀：古战场遗下的铜面，三柄残剑随身而转。 */
export class Mob3 extends Mob {
  el: El = 3; name = '剑傀'; h = 1.75; mid = 0.95; shot: [number, number, number, number] = [0.45, 1.3, 3.0, 1.15];
  constructor(scene: THREE.Scene) {
    super(); this.stride = 1; this.raise(scene, proto('mob3', (r) => {
      r.cell = 0.028; r.base = C(0x8a7a50); r.bone('body', null, 0, 0.95, 0); r.bone('head', 'body', 0, 0.12, 0.04); r.bone('jaw', 'head', 0, -0.03, 0.06);
      // 铜面：高额、深目、阔颧
      r.ball('head', [0, 0.18, 0], [0.225, 0.26, 0.19], { k: 0.06 }).ball('head', [0, 0.08, 0.05], [0.17, 0.14, 0.15], { k: 0.06 }).cap('head', [0, 0.22, 0.17], [0, 0.1, 0.215], 0.03, 0.042, { k: 0.03 }).cap('head', [0, 0.3, 0.14], [0, 0.44, 0.02], 0.045, 0.02, { k: 0.05 }); r.two((s) => { r.cap('head', [s * 0.04, 0.235, 0.18], [s * 0.18, 0.29, 0.1], 0.036, 0.028, { k: 0.04 }); r.ball('head', [s * 0.12, 0.11, 0.12], [0.06, 0.05, 0.06], { k: 0.04 }); r.ball('head', [s * 0.09, 0.185, 0.19], [0.062, 0.034, 0.05], { k: 0.02, cut: true }); r.cap('head', [s * 0.2, 0.2, 0.02], [s * 0.3, 0.34, -0.04], 0.05, 0.012, { k: 0.04 }); });
      r.part = 1; r.cells[1] = 0.024; r.ball('jaw', [0, -0.045, 0.09], [0.13, 0.075, 0.09], { k: 0.04 }).cap('jaw', [0, -0.08, 0.13], [0, -0.17, 0.11], 0.04, 0.015, { k: 0.04 }); r.part = 0;
      r.paint = (p, n, c) => { c.lerp(C(0x3f6e62), smooth(0.35, 0.75, Math.sin(p.x * 17 + p.y * 23) * Math.sin(p.z * 19 + p.y * 11) + 0.35) * 0.75); c.lerp(C(0xd9b870), smooth(0.4, 0.95, n.z) * 0.35); return 1; };
      r.pattern = `if(vR.w>.5){ vec2 u=vec2(abs(vR.x)*7.5,(vR.y-1.2)*7.5); float L=lei(u)*step(1.33,vR.y); float ln=smoothstep(.012,.004,abs(length(vec2(abs(vR.x)-.12,vR.y-1.17))-.055))*step(.9,vR.y); diffuseColor.rgb*=1.-.5*max(L,ln); em=vec3(.5,.9,1.25)*max(L,ln)*uGlow; }`;
      r.two((s, S) => { r.bone(`eye${S}`, 'head', s * 0.09, 0.185, 0.155); r.add(`eye${S}`, tint(new THREE.SphereGeometry(0.036, 12, 8).scale(1.3, 0.62, 0.6).rotateZ(s * 0.3), 0x8fe4ff, 0xe9fbff), -1); }); r.add('head', sph(0.09, 0, 0.0, 0.1, 0x14202a, 1.1, 0.6, 1), -1); r.add('head', [-1.5, -0.5, 0.5, 1.5].map((k) => spike([[k * 0.045, 0.02, 0.185], [k * 0.046, -0.02, 0.195], [k * 0.045, -0.055, 0.19]], 0.016, 0xcdb478, 0xf4e6b8, 5, 4)));
      // 残甲与破袍
      r.add('body', [tint(new THREE.CylinderGeometry(0.1, 0.16, 0.14, 16).translate(0, 0.05, 0), 0x3a3f48, 0x5a6270), band([[0, -0.1, 0], [0, 0.05, 0], [0, 0.2, 0]], 0.28, 0.17, 0.022, 0xa9803c, GOLD)]); r.two((s) => { for (let i = 0; i < 3; i++) r.add('body', lock([s * (0.13 + i * 0.03), 0.09 - i * 0.05, 0.02], [s, -0.35 - i * 0.2, 0.1], 0.21, 0.09, [0, -0.35, 0], 0x4a4a48, 0x9a8450, { thick: 0.22, tip: 0.3 })); }); for (let i = 0; i < 3; i++) r.bone(`robe${i}`, i ? `robe${i - 1}` : 'body', 0, i ? -0.17 : -0.02, i ? -0.03 : 0); for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283 + k * 0.35, R = 0.15 + k * 0.012; r.add(`robe${k}`, lock([Math.sin(a) * R, 0.02, Math.cos(a) * R * 0.85], [Math.sin(a) * 0.35, -1, Math.cos(a) * 0.3 - 0.1], 0.32 + (i % 3) * 0.05, 0.075, [0, 0, -0.18], k ? 0x2c323d : 0x3c4452, i % 3 ? 0x5b687c : 0x8f3a30, { thick: 0.25, seg: 5, tip: 0.45 })); }
      // 三剑
      const sword = (b: string, L: number) => { const bl = new THREE.CylinderGeometry(0.004, 0.034, L, 4, 1).scale(1, 1, 0.3).translate(0, L / 2 + 0.05, 0); r.add(b, [tint(bl.toNonIndexed(), 0x9fb2c0, 0xf2f8fb), tint(new THREE.CylinderGeometry(0.0335, 0.0335, L * 0.12, 4, 1).scale(1, 1, 0.3).translate(0, 0.09, 0), 0x8fa3b2), tint(new RoundedBoxGeometry(0.15, 0.032, 0.04, 2, 0.012).translate(0, 0.045, 0), 0xa9803c, GOLD), tint(new THREE.CylinderGeometry(0.013, 0.015, 0.13, 8).translate(0, -0.035, 0), 0x5a2a24), sph(0.022, 0, -0.11, 0, GOLD), lock([0, -0.12, 0], [0.1, -1, -0.2], 0.17, 0.018, [0, 0, -0.2], 0xa63a2c, 0xd9705a, { seg: 4 })]); (r.bits[r.bits.length - 6].geo as THREE.BufferGeometry).computeVertexNormals(); };
      r.bone('ring', 'body', 0, 0.1, 0); for (let i = 0; i < 3; i++) { r.bone(`sw${i}`, 'ring', 0, 0, 0); sword(`sw${i}`, 0.62); } r.bone('mouth', 'head', 0, 0.0, 0.3);
    }), 0.5);
  }
  private spin = 0;
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 2.4, this.speed), br = Math.sin(t * 2 + this.seed), fl = this.flinch; B.body.position.y = 0.95 + br * 0.045 - p.crouch * 0.22; B.body.rotation.set(m * 0.3 - p.rear * 0.4 + p.crouch * 0.2 - fl * 0.3, 0, -this.turn * 0.1 + Math.sin(t * 1.2) * 0.03); B.head.rotation.set(p.headP * 0.5 - m * 0.2 + fl * 0.25 + Math.sin(t * 1.4) * 0.03, this.look * 0.7 + p.headY, Math.sin(t * 0.9) * 0.05); B.jaw.rotation.x = clamp(p.jaw * 0.55 + Math.max(0, Math.sin(t * 5)) * 0.03 + fl * 0.3, 0, 0.8); for (let i = 0; i < 3; i++) B[`robe${i}`].rotation.set(m * 0.28 + Math.sin(t * 2.4 - i * 0.8) * 0.08, 0, Math.sin(t * 1.9 - i * 0.7) * 0.08);
    // 三剑平时环绕，扬起(rear)则聚于身后成扇，前指(crouch)则齐齐向前
    this.spin += dt * (1.1 + p.glow * 5); for (let i = 0; i < 3; i++) { const g = B[`sw${i}`], a = this.spin + i * 2.094, fan = clamp(p.rear + p.wing, 0, 1), fwd = p.crouch; const x = lerp(lerp(Math.sin(a) * 0.52, (i - 1) * 0.3, fan), (i - 1) * 0.24, fwd), y = lerp(lerp(Math.sin(t * 1.7 + i * 2) * 0.07 - 0.12, 0.3, fan), 0.05, fwd), z = lerp(lerp(Math.cos(a) * 0.5, -0.24, fan), 0.2, fwd); g.position.set(x, y, z); g.rotation.set(lerp(lerp(0.1, -0.12, fan), 1.5, fwd), 0, lerp(lerp(Math.sin(a) * -0.12, (1 - i) * 0.55, fan), 0, fwd)); } this.live(dt, 0.2 + p.glow * 1.2);
  }
}

// ---------- 螺女 ----------
/** 螺女：水泽大螺所化，双鬟水袖，半身藏在螺中。 */
export class Mob4 extends Mob {
  el: El = 4; name = '螺女'; h = 1.5; mid = 0.72; shot: [number, number, number, number] = [0.35, 1.2, 2.3, 0.98];
  constructor(scene: THREE.Scene) {
    super(); this.stride = 0.8; this.raise(scene, proto('mob4', (r) => {
      r.cell = 0.03; r.base = C(0xa9dbe2); r.bone('foot', null, 0, 0.1, 0); r.bone('shell', 'foot', 0, 0.12, -0.1); r.bone('waist', 'foot', 0, 0.2, 0.16); r.bone('chest', 'waist', 0, 0.28, 0.02); r.bone('head', 'chest', 0, 0.2, 0.0);
      // 裙裾般的足
      r.ball('foot', [0, -0.02, 0.1], [0.27, 0.09, 0.42], { k: 0.08, c: 0x7fbccb }).ball('foot', [0, -0.03, 0.42], [0.2, 0.06, 0.16], { k: 0.08, c: 0x7fbccb }).cap('waist', [0, -0.1, 0], [0, 0.26, 0.02], 0.19, 0.1, { k: 0.08, c: 0x8cc8d6 }).ball('chest', [0, 0.04, 0.0], [0.125, 0.115, 0.1], { k: 0.06, c: 0x5f9fb8 }).cap('chest', [0, 0.1, 0], [0, 0.2, 0.0], 0.052, 0.048, { k: 0.04, c: 0xf4e6dc }); r.ball('head', [0, 0.14, 0.01], [0.195, 0.19, 0.18], { k: 0.05, c: 0xf6e9e0 }).ball('head', [0, 0.06, 0.05], [0.14, 0.09, 0.12], { k: 0.05, c: 0xf6e9e0 }); r.paint = () => 0;
      // 发与双鬟
      const hair = 0x2f5872, hi = 0x7fb4c8; r.add('head', [tint(new THREE.SphereGeometry(0.212, 22, 14, 0, 6.283, 0, 1.72).scale(1, 1.0, 1).rotateX(-0.62).translate(0, 0.155, -0.012), hair, 0x4a86a0)]); r.two((s) => { r.add('head', [tint(new THREE.TorusGeometry(0.072, 0.036, 8, 20).rotateY(s * 0.5).translate(s * 0.17, 0.345, -0.03), hair, 0x5f9ab2), sph(0.028, s * 0.14, 0.29, 0.02, 0xf0b8c4), sph(0.014, s * 0.14, 0.3, 0.045, GOLD)]); r.add('head', [lock([s * 0.13, 0.24, 0.12], [s * 0.6, -1, 0.1], 0.27, 0.045, [0, -0.1, -0.2], hair, hi), lock([s * 0.04, 0.3, 0.13], [s * 0.7, -0.35, 0.45], 0.17, 0.05, [0, -0.6, -0.2], hair, hi)]); r.bone(s < 0 ? 'hairL' : 'hairR', 'head', s * 0.17, 0.1, -0.08); r.add(s < 0 ? 'hairL' : 'hairR', [0, 1, 2].map((k) => lock([s * k * 0.012, 0.02 - k * 0.02, -0.03 * k], [s * (0.35 + k * 0.1), -1, -0.45], 0.42 - k * 0.04, 0.052, [s * 0.1, -0.05, -0.25], hair, hi, { seg: 8 }))); });
      r.two((s, S) => { eye(r, 'head', `eye${S}`, s, [s * 0.02, 0.11, 0.03], [s * 0.46, 0.0, 0.89], 0.046, 0x3f9cc0, { tail: 0.6, mood: 0.25, lid: 0.2 }); r.add('head', sph(0.024, s * 0.115, 0.055, 0.155, 0xf2a9a4, 1.2, 0.6, 0.4)); }); r.bone('jaw', 'head', 0, 0.043, 0.172); r.add('jaw', sph(0.02, 0, 0, 0, 0xb8483a, 1, 0.6, 0.5), -1); r.add('head', sph(0.017, 0, 0.245, 0.2, 0x7fe0ee, 0.8, 1.3, 0.6, 0xffffff), -1);
      // 衣襟、绶带、水袖
      r.add('chest', [pipe([[-0.1, 0.13, 0.06], [-0.01, 0.03, 0.115], [0.09, -0.06, 0.1]], [0.012, 0.018, 0.012], 0xf4eee0, 0xf4eee0, 6, 8), pipe([[0.1, 0.13, 0.06], [0.03, 0.06, 0.112], [-0.0, 0.02, 0.118]], [0.012, 0.018, 0.012], 0xf4eee0, 0xf4eee0, 6, 8)]); r.add('waist', [band([[0, 0.1, 0], [0, 0.2, 0.01], [0, 0.3, 0.02]], 0.5, 0.118, 0.022, 0xc9705a, 0xe09a7c), ...[-1, 1].map((s) => lock([s * 0.02, 0.19, 0.12], [s * 0.3, -1, 0.35], 0.24, 0.032, [0, 0, 0], 0xc9705a, 0xf0b89c, { thick: 0.25, face: [0, 0, 1] }))]); r.two((s, S) => { r.bone(`a${S}0`, 'chest', s * 0.12, 0.08, 0.01); r.bone(`a${S}1`, `a${S}0`, s * 0.17, -0.06, 0.08); r.add(`a${S}0`, pipe([[-s * 0.02, 0, 0], [s * 0.09, -0.02, 0.04], [s * 0.18, -0.06, 0.085]], [0.05, 0.055, 0.065], 0x5f9fb8, 0x8cc8d6, 9, 6)); r.add(`a${S}1`, [pipe([[-s * 0.01, 0, 0], [s * 0.05, -0.02, 0.07], [s * 0.1, -0.07, 0.15]], [0.065, 0.088, 0.115], 0x8cc8d6, 0xd9f0f0, 11, 7, 0.55), sph(0.106, s * 0.097, -0.068, 0.145, 0x5f9fb8, 1, 0.5, 0.6), ...[-1, 0, 1].map((k) => lock([s * 0.09 + k * 0.04, -0.06, 0.14 + Math.abs(k) * -0.02], [s * 0.2 + k * 0.1, -1, 0.3], 0.27 - Math.abs(k) * 0.04, 0.078, [0, 0, -0.15], 0xbfe4ea, 0xf6ffff, { thick: 0.22, seg: 6, tip: 0.35 })), sph(0.03, s * 0.1, -0.05, 0.17, 0xf4e6dc)]); });
      // 大螺：沿对数螺线渐小
      const sp: P3[] = [], sw: number[] = [], N = 34; for (let i = 0; i < N; i++) { const k = Math.pow(0.925, i), a = i * 0.52 + 0.4, R = 0.215 * k, w = 0.212 * k * Math.min(1, 0.35 + i * 0.3), c: P3 = [Math.sin(a) * R, 0.16 + (1 - k) * 0.72, -0.16 + Math.cos(a) * R - (1 - k) * 0.2]; sp.push(c); sw.push(w); if (i % 3 === 1 && i < 26) { const h = (f: number, u: number): P3 => [Math.sin(a) * (R + w * f), c[1] + w * u, -0.16 + Math.cos(a) * (R + w * f) - (1 - k) * 0.2]; r.add('shell', spike([h(0.8, 0.35), h(1.15, 0.65), h(1.3, 1.05)], 0.05 * k, 0xc99a98, 0xfff6ea, 6, 4)); } }
      r.part = 3; r.cells[3] = 0.031; for (let i = 1; i < N; i++) r.cap('shell', sp[i - 1], sp[i], sw[i - 1], sw[i], { k: 0.022, c: i % 5 < 2 ? 0xb9707c : i % 5 === 2 ? 0xe6bdb2 : 0xf8eedd }); r.part = 0; const pr = sp[N - 1], pw = sw[N - 1];
      r.add('shell', sph(pw * 1.3, pr[0], pr[1] + 0.01, pr[2], 0xf0b89c));
      for (let i = 0; i < 6; i++) r.bone(`d${i}`, 'foot', 0, 0.6, 0), r.glow(`d${i}`, sph(0.022 + (i % 3) * 0.01, 0, 0, 0, 0x8fdcea, 1, 1, 1, 0xf0ffff)); r.bone('mouth', 'head', 0, 0.05, 0.3);
    }), 0.62);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, B = this.B, m = smooth(0.1, 1.8, this.speed), a = this.phase * 6.28319, br = Math.sin(t * 1.8 + this.seed), fl = this.flinch; B.foot.position.y = 0.1; B.foot.scale.set(1 - Math.sin(a) * 0.05 * m, 1, 1 + Math.sin(a) * 0.1 * m); B.foot.rotation.x = -p.rear * 0.25; B.shell.rotation.set(p.crouch * 0.12 + Math.sin(a + 1) * 0.05 * m - fl * 0.12, 0, Math.sin(t * 0.9) * 0.02 - this.turn * 0.04); B.waist.rotation.set(p.crouch * 0.55 - p.rear * 0.3 - fl * 0.35 + m * 0.12 + br * 0.02, this.look * 0.3, Math.sin(t * 1.1 + this.seed) * 0.05); B.waist.position.y = 0.2 - p.crouch * 0.12; B.chest.rotation.x = p.crouch * 0.25 - p.rear * 0.2; B.chest.scale.setScalar(1 + br * 0.012); B.head.rotation.set(p.headP * 0.55 - p.crouch * 0.55 + p.rear * 0.25 + fl * 0.3, this.look * 0.6 + p.headY, Math.sin(t * 0.8 + this.seed) * 0.08); B.jaw.scale.set(1 + p.jaw * 0.4, 1 + p.jaw * 2.6, 1);
    for (const [S, s] of [['L', -1], ['R', 1]] as const) { B[`a${S}0`].rotation.set(-p.rear * 1.5 - p.wing * 0.5 + Math.sin(t * 1.5 + s) * 0.08, 0, s * (0.05 + p.rear * 0.55 + p.wing * 0.8 + Math.sin(t * 1.3 + s) * 0.08 + fl * 0.5)); B[`a${S}1`].rotation.set(-p.rear * 0.5 + Math.sin(t * 1.7 - 0.6) * 0.12, 0, s * (p.wing * 0.4 + Math.sin(t * 1.6) * 0.08)); B[`hair${S}`].rotation.set(Math.sin(t * 1.6 + s * 0.4) * 0.07 + m * 0.25, 0, s * (Math.sin(t * 1.2) * 0.06 + 0.04)); } for (let i = 0; i < 6; i++) { const k = t * (0.7 + p.glow * 1.5) + i * 1.047; B[`d${i}`].position.set(Math.sin(k) * 0.55, 0.62 + Math.sin(t * 1.4 + i * 1.7) * 0.28, Math.cos(k) * 0.55); } this.live(dt, p.glow); this.M.glowM!.color.setScalar(1.05 + p.glow * 0.8);
  }
}
