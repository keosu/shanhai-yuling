import * as THREE from 'three';
import { clamp, lerp, smooth } from '../core/noise';
import { canvasTex } from '../render/geo';
import { Beast, Leg, V, ball, blade, chain, eyes, flexTube, gait, leg, loft, part, pivot, skin, thin, tint, toon, tube, wings } from './kit';

const C = (h: number) => new THREE.Color(h);

/** 鹿蜀：状如马而白首，其文如虎而赤尾。 */
export class Lushu extends Beast {
  el = 0 as const; name = '鹿蜀'; h = 1.95; mid = 0.85; private neck: THREE.Group; private head: THREE.Group; private legs: Leg[]; private tail: THREE.Group[]; private blink: (dt: number) => void; private ears: THREE.Group[]; private barrel: THREE.Group;
  constructor(scene: THREE.Scene) {
    super(); this.stride = 1.5;
    const cream = C(0xecd6a6), belly = C(0xfaf0d8), str = C(0x4a3a30), c = C(0), B = (this.barrel = pivot(this.body, 0, 0.8, 0));
    part(B, [loft([[0.62, 0.02, 0.02, 0.02], [0.56, 0.02, 0.2, 0.22], [0.36, 0.0, 0.31, 0.33], [0.0, -0.03, 0.31, 0.31], [-0.36, 0.01, 0.33, 0.34], [-0.56, 0.03, 0.22, 0.24], [-0.64, 0.04, 0.02, 0.02]], (t, u, a) => { c.copy(belly).lerp(cream, smooth(-0.5, 0.1, u)); const s = Math.sin(t * 40 + Math.sin(a * 2) * 1.4); return c.lerp(str, smooth(0.45, 0.8, s) * smooth(-0.35, 0.25, u) * smooth(0.12, 0.2, t) * 0.85); }, 40, 26)]);
    const N = (this.neck = pivot(B, 0, 0.12, 0.44));
    part(N, [tint(tube([V(0, -0.08, -0.06), V(0, 0.2, 0.08), V(0, 0.48, 0.16)], [0.24, 0.185, 0.17], { seg: 12, rad: 16 }), 0xecd6a6, 0xfffaf0)]);
    const mane = [0, 1, 2, 3, 4, 5, 6].flatMap((i) => [-1, 0, 1].map((s) => blade(V(s * 0.04, 0.02 + i * 0.09, -0.12 + i * 0.03), V(s * 0.55, 0.3 - i * 0.03, -0.9), V(0.3, 1, 0), 0.32, 0.085, -0.16, 0x5d8a72, 0xb9d3a4)));
    part(N, mane, thin(), 0);
    const H = (this.head = pivot(N, 0, 0.52, 0.16)), w = C(0xfffaf0), nose = C(0xf0cfc0);
    part(H, [loft([[0.56, -0.1, 0.02, 0.02], [0.52, -0.1, 0.12, 0.1], [0.36, -0.06, 0.16, 0.145], [0.12, 0.06, 0.255, 0.27], [-0.1, 0.09, 0.26, 0.28], [-0.24, 0.08, 0.02, 0.02]], (t) => c.copy(nose).lerp(w, smooth(0.08, 0.3, t))), ball(0.022, -0.055, -0.07, 0.53, 0x9a6a60), ball(0.022, 0.055, -0.07, 0.53, 0x9a6a60), ball(0.055, -0.2, -0.02, 0.24, 0xf2b8a8, 0.4, 0.8, 1), ball(0.055, 0.2, -0.02, 0.24, 0xf2b8a8, 0.4, 0.8, 1)]);
    part(H, [-1, 0, 1].map((s) => blade(V(s * 0.05, 0.31, 0.0), V(s * 0.35, 0.15, 0.8), V(1, 0, 0), 0.24, 0.07, -0.14, 0x5d8a72, 0xb9d3a4)), thin(), 0);
    this.ears = [-1, 1].map((s) => { const e = pivot(H, s * 0.15, 0.29, -0.05); e.rotation.z = -s * 0.35; part(e, [tint(new THREE.ConeGeometry(0.075, 0.26, 10).scale(1, 1, 0.5).translate(0, 0.11, 0), 0xf6e4c4, 0xfffaf0)]); return e; });
    this.blink = eyes(H, 0.2, 0.07, 0.2, 0.085, 0x5f9a78);
    // 颈间桃枝
    part(N, [0, 1, 2, 3, 4, 5].map((i) => ball(0.045, Math.sin(i * 1.05) * 0.2, 0.05 + Math.cos(i * 1.05) * 0.03, 0.05 + Math.cos(i * 1.05) * 0.2, i % 2 ? 0xf0b8c4 : 0x86a870)), skin(0.1), 0);
    this.legs = [[-0.17, 0.32, 0, false], [0.17, 0.32, 0.5, false], [-0.18, -0.38, 0.62, true], [0.18, -0.38, 0.12, true]].map(([x, z, o, b]) => leg(B, x as number, -0.18, z as number, 0.64, 0.085, 0xf4e6c4, 0xecd6a6, 0x4a3a30, o as number, b as boolean));
    this.tail = chain(B, V(0, 0.16, -0.58), 4, 0.19, (i) => [-1, 0, 1].map((s) => blade(V(s * 0.03, 0, 0.03), V(s * 0.18, -0.1, -1), V(1, 0, 0), 0.34 + (i === 3 ? 0.14 : 0), 0.085 - i * 0.008, 0, i ? 0xb4533c : 0xe0b48c, 0xc96a4c)));
    this.finish(scene, 0.8);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, m = smooth(0.1, 2.2, this.speed), run = smooth(3, 7, this.speed), br = Math.sin(t * 2.1) * 0.012;
    this.legs.forEach((l, i) => { gait(l, this.phase, m, 0.5 + run * 0.35); if (p.rear > 0.01 && i < 2) { l.hip.rotation.x = lerp(l.hip.rotation.x, -1.25 + Math.sin(t * 13 + i * 2) * 0.22, p.rear); l.knee.rotation.x = lerp(l.knee.rotation.x, 1.5, p.rear); } if (p.rear > 0.01 && i > 1) l.hip.rotation.x += p.rear * 0.62; });
    this.barrel.rotation.x = -p.rear * 0.68 + p.crouch * 0.12 + Math.sin(this.phase * 12.57) * 0.035 * m; this.barrel.position.y = 0.8 + br - p.crouch * 0.16 + Math.abs(Math.sin(this.phase * 6.283)) * 0.07 * m + p.rear * 0.16; this.barrel.position.z = -p.rear * 0.12;
    this.neck.rotation.x = 0.1 + br * 3 + p.headP * 0.6 + p.rear * 0.35 + Math.sin(this.phase * 12.57 + 1) * 0.07 * m; this.neck.rotation.y = this.look * 0.5; this.head.rotation.x = 0.12 + p.headP * 0.5 - Math.sin(t * 1.3) * 0.03; this.head.rotation.y = this.look * 0.5; this.head.rotation.z = Math.sin(t * 0.6) * 0.05;
    this.ears.forEach((e, i) => { e.rotation.x = Math.sin(t * 0.9 + i * 2) > 0.93 ? Math.sin(t * 30) * 0.3 : 0; });
    this.tail.forEach((g, i) => { g.rotation.x = (i ? 0.1 : -0.75) + m * 0.32 * (i ? 0.3 : 1) + Math.sin(t * 1.9 - i * 0.7) * 0.06; g.rotation.y = Math.sin(t * 2.3 - i * 0.75) * (0.18 + m * 0.1); }); this.blink(dt);
  }
}

/** 当康：状如豚而有牙。背生谷穗，应"见则天下大穰"。 */
export class Dangkang extends Beast {
  el = 2 as const; name = '当康'; h = 1.55; mid = 0.65; private barrel: THREE.Group; private head: THREE.Group; private legs: Leg[]; private ears: THREE.Group[]; private blink: (dt: number) => void; private wheat: THREE.Group; private tail: THREE.Group;
  constructor(scene: THREE.Scene) {
    super(); this.stride = 0.85;
    const top = C(0xb58c62), side = C(0xd9b98c), bel = C(0xf6e8cc), c = C(0), B = (this.barrel = pivot(this.body, 0, 0.66, 0));
    part(B, [loft([[0.6, 0, 0.02, 0.02], [0.5, 0, 0.34, 0.32], [0.2, 0.02, 0.46, 0.44], [-0.2, 0.02, 0.48, 0.45], [-0.5, 0.02, 0.36, 0.34], [-0.64, 0.02, 0.02, 0.02]], (t, u) => { c.copy(bel).lerp(side, smooth(-0.6, 0, u)).lerp(top, smooth(0.25, 0.85, u)); return c.lerp(C(0x8f6a48), smooth(0.86, 0.95, Math.sin(t * 9 + u * 6)) * smooth(0.2, 0.7, u) * 0.6); })]);
    const H = (this.head = pivot(B, 0, 0.1, 0.44));
    part(H, [loft([[0.56, -0.09, 0.02, 0.02], [0.54, -0.09, 0.125, 0.11], [0.4, -0.08, 0.14, 0.13], [0.26, -0.03, 0.26, 0.24], [0.06, 0.04, 0.37, 0.35], [-0.18, 0.05, 0.3, 0.3], [-0.3, 0.05, 0.02, 0.02]], (t, u) => c.copy(C(0xe9a994)).lerp(side, smooth(0.14, 0.32, t)).lerp(top, smooth(0.3, 0.9, u) * smooth(0.3, 0.5, t))), ball(0.026, -0.05, -0.08, 0.55, 0x8a4f44, 1, 1.4, 0.5), ball(0.026, 0.05, -0.08, 0.55, 0x8a4f44, 1, 1.4, 0.5), ball(0.07, -0.27, -0.05, 0.22, 0xf0a894, 0.4, 0.8, 1), ball(0.07, 0.27, -0.05, 0.22, 0xf0a894, 0.4, 0.8, 1)]);
    part(H, [-1, 1].map((s) => tint(tube([V(s * 0.14, -0.17, 0.34), V(s * 0.23, -0.13, 0.46), V(s * 0.25, 0.06, 0.5)], [0.05, 0.042, 0.008], { seg: 10, rad: 9 }), 0xfff6e0)), skin(0.2), 0.01);
    this.ears = [-1, 1].map((s) => { const e = pivot(H, s * 0.25, 0.31, 0.02); part(e, [blade(V(0, 0, 0), V(s * 0.7, 0.35, 0.35), V(0, 0.2, 1), 0.34, 0.14, -0.16, 0xb58c62, 0xe0b48c)], thin(), 0); return e; });
    this.blink = eyes(H, 0.23, 0.1, 0.23, 0.08, 0xa9793c);
    const W = (this.wheat = pivot(B, 0, 0.42, -0.02));
    part(W, [0, 1, 2, 3, 4].flatMap((k) => { const z = 0.24 - k * 0.15, L = 0.34 + Math.sin(k * 1.3 + 0.6) * 0.09, g: THREE.BufferGeometry[] = [tint(tube([V(0, -0.08, z), V(0, L * 0.6, z - 0.04), V(0, L, z - 0.12)], [0.018, 0.014, 0.01], { seg: 6, rad: 5 }), 0x8fa05c, 0xd9b45c)]; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) g.push(tint(new THREE.SphereGeometry(0.036, 8, 6).scale(0.8, 1.6, 0.8).rotateZ(-s * 0.5).translate(s * 0.038, L * 0.62 + i * 0.045, z - 0.05 - i * 0.014), 0xe6bd62, 0xf4d98e)); return g; }), skin(0.2), 0.007);
    this.legs = [[-0.24, 0.3, 0, false], [0.24, 0.3, 0.5, false], [-0.25, -0.34, 0.55, true], [0.25, -0.34, 0.05, true]].map(([x, z, o, b]) => leg(B, x as number, -0.24, z as number, 0.42, 0.115, 0xd9b98c, 0xc9a678, 0x5a4334, o as number, b as boolean));
    this.tail = pivot(B, 0, 0.18, -0.58); part(this.tail, [tint(tube([V(0, 0, 0), V(0.08, 0.08, -0.08), V(0, 0.16, -0.12), V(-0.07, 0.1, -0.16), V(0, 0.05, -0.2)], [0.03, 0.028, 0.024, 0.02, 0.01], { seg: 16, rad: 7 }), 0xd9a988)], skin(), 0.008);
    this.finish(scene, 0.85);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, m = smooth(0.1, 1.8, this.speed), br = Math.sin(t * 2.6) * 0.014;
    this.legs.forEach((l, i) => { gait(l, this.phase, m, 0.6); if (p.rear > 0.01) { if (i < 2) { l.hip.rotation.x = lerp(l.hip.rotation.x, -1, p.rear); l.knee.rotation.x = lerp(l.knee.rotation.x, 1.2, p.rear); } else l.hip.rotation.x += p.rear * 0.55; } });
    this.barrel.rotation.x = -p.rear * 0.6 + p.crouch * 0.16; this.barrel.rotation.z = Math.sin(this.phase * 6.283) * 0.06 * m; this.barrel.position.y = 0.66 + br - p.crouch * 0.12 + Math.abs(Math.sin(this.phase * 6.283)) * 0.05 * m + p.rear * 0.1;
    this.head.rotation.x = 0.06 + p.headP * 0.8 + p.crouch * 0.25 + Math.sin(this.phase * 12.57) * 0.06 * m; this.head.rotation.y = this.look; this.head.rotation.z = Math.sin(t * 0.7) * 0.05;
    this.ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.z = s * (Math.sin(t * 2.2 + i) * 0.08 - m * Math.abs(Math.sin(this.phase * 6.283)) * 0.4); }); this.wheat.rotation.x = Math.sin(t * 1.7) * 0.05 - m * 0.14; this.wheat.rotation.z = Math.sin(t * 1.3) * 0.05; this.tail.rotation.y = Math.sin(t * 9) * 0.3 * (0.4 + m); this.blink(dt);
  }
}

/** 毕方：状如鹤，一足，赤文青质而白喙。 */
export class Bifang extends Beast {
  el = 1 as const; name = '毕方'; h = 2.0; mid = 1.05; private torso: THREE.Group; private neck: THREE.Bone[]; private head: THREE.Group; private L: Leg; private w: ReturnType<typeof wings>; private tail: THREE.Group[]; private blink: (dt: number) => void; private crest: THREE.Group;
  constructor(scene: THREE.Scene) {
    super(); this.stride = 1.2;
    const teal = C(0x4d8a94), deep = C(0x356a78), red = C(0xc45a42), pale = C(0xe6efe6), c = C(0), T = (this.torso = pivot(this.body, 0, 1.02, 0));
    part(T, [loft([[0.42, 0.06, 0.02, 0.02], [0.34, 0.05, 0.2, 0.22], [0.1, 0, 0.3, 0.32], [-0.18, 0.02, 0.26, 0.27], [-0.44, 0.1, 0.1, 0.1], [-0.54, 0.13, 0.02, 0.02]], (t, u, a) => { c.copy(pale).lerp(teal, smooth(-0.7, -0.1, u)).lerp(deep, smooth(0.4, 0.95, u)); return c.lerp(red, smooth(0.5, 0.85, Math.sin(t * 24 + Math.abs(Math.sin(a)) * 4)) * smooth(-0.5, 0.1, u) * smooth(0.2, 0.3, t) * 0.9); })]);
    this.neck = flexTube(T, V(0, 0.12, 0.24), [V(0, -0.08, -0.06), V(0, 0.14, 0.05), V(0, 0.36, 0.08), V(0, 0.6, 0.02), V(0, 0.82, 0.03)], [0.15, 0.12, 0.092, 0.08, 0.085], [0, 0.27, 0.54, 0.8], 0x5f97a0, 0x4d8a94);
    const H = (this.head = pivot(this.neck[3], 0, 0.1, 0.05));
    part(H, [ball(0.215, 0, 0.05, 0.02, 0x4d8a94, 1, 0.96, 1.05), ball(0.05, -0.17, -0.02, 0.1, 0xe08a6c, 0.4, 0.8, 1), ball(0.05, 0.17, -0.02, 0.1, 0xe08a6c, 0.4, 0.8, 1)]);
    part(H, [tint(new THREE.ConeGeometry(0.07, 0.46, 12).scale(1, 1, 0.8).rotateX(Math.PI / 2 + 0.1).translate(0, 0, 0.42), 0xfdf6e6)], skin(0.2), 0.009);
    this.crest = pivot(H, 0, 0.22, -0.02); part(this.crest, [0, 1, 2, 3].map((i) => blade(V(0, 0, 0.04 - i * 0.05), V(0, 1 - i * 0.22, -0.35 - i * 0.28), V(1, 0, 0), 0.36 - i * 0.04, 0.06, -0.05, 0xc45a42, 0xf0b070)), thin(), 0);
    this.blink = eyes(H, 0.145, 0.07, 0.15, 0.07, 0xd98a3c);
    this.w = wings(T, 0.22, 0.14, 0.12, 0.92, { dark: 0x356a78, mid: 0x5f9aa0, light: 0xd8876a, tip: 0xe89a5c, arm: 0x4d8a94 });
    this.tail = chain(T, V(0, 0.14, -0.46), 3, 0.32, (i) => [-2, -1, 0, 1, 2].map((s) => blade(V(s * 0.03, 0, 0.04), V(s * (0.2 - i * 0.04), 0, -1), V(1, 0, 0), 0.5, 0.085 - i * 0.014, 0, [0x356a78, 0xc45a42, 0xd9764a][i], [0xc45a42, 0xd9764a, 0xf4c078][i])));
    this.L = leg(this.body, 0, 0.82, 0, 0.86, 0.045, 0xc45a42, 0x9a4a3a, 0x7a3a30, 0, false);
    part(this.L.knee, [-1, 0, 1].map((s) => tint(tube([V(0, -0.4, 0), V(s * 0.08, -0.41, 0.1), V(s * 0.13, -0.42, 0.2)], [0.03, 0.026, 0.01], { seg: 6, rad: 6 }), 0x9a4a3a)), skin(), 0);
    this.finish(scene, 0.62);
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, m = smooth(0.1, 2, this.speed), hop = Math.abs(Math.sin(this.phase * 3.1416 * 2)) * 0.24 * m, sway = Math.sin(t * 1.2) * 0.035;
    this.torso.position.y = 1.02 + hop + Math.sin(t * 2) * 0.014 - p.crouch * 0.2; this.torso.rotation.set(-0.08 + p.crouch * 0.3 - p.rear * 0.45 + m * 0.18, 0, sway);
    this.L.hip.position.y = 0.82 + hop * 0.8; const air = clamp(p.y * 1.2 + hop * 3, 0, 1); this.L.hip.rotation.x = -p.crouch * 0.5 + air * 0.55; this.L.knee.rotation.x = p.crouch * 0.95 + air * 0.5; this.L.hip.rotation.z = -sway * 0.6;
    const nb = Math.sin(t * 1.4); this.neck.forEach((g, i) => { g.rotation.x = [-0.1, 0.08, 0.1, -0.06][i] + nb * 0.035 * (i - 1) + p.headP * 0.4 + m * Math.sin(this.phase * 12.57) * 0.1 * (i - 1); g.rotation.y = this.look * 0.22; }); this.head.rotation.x = 0.1 - p.headP * 0.4 + p.rear * 0.3 - this.torso.rotation.x * 0.5; this.head.rotation.y = this.look * 0.4; this.head.rotation.z = Math.sin(t * 0.8) > 0.86 ? 0.22 : 0;
    const open = clamp(p.wing + air * 0.8, 0, 1), fl = Math.sin(t * (7 + p.wing * 4)) * open, fl2 = Math.sin(t * (7 + p.wing * 4) - 0.9) * open;
    for (const w of this.w) { w.inner.rotation.z = w.s * lerp(-0.95, 0.32 + fl * 0.6, open); w.inner.rotation.y = w.s * lerp(1.05, -0.1, open); w.inner.rotation.x = lerp(0.25, 0, open); w.outer.rotation.z = w.s * lerp(-0.2, 0.1 + fl2 * 0.55, open); w.outer.rotation.y = w.s * lerp(0.75, 0, open); }
    this.tail.forEach((g, i) => { g.rotation.x = -0.18 + i * 0.1 + Math.sin(t * 1.5 - i * 0.6) * 0.05 + air * 0.15; g.rotation.y = Math.sin(t * 1.1 - i * 0.5) * 0.08; }); this.crest.rotation.x = Math.sin(t * 2) * 0.06 - p.rear * 0.4; this.blink(dt);
  }
}

/** 饕餮：巨首大口，目在腋下，虎齿人爪。体表刻青铜雷纹。 */
export class Taotie extends Beast {
  el = 2 as const; name = '饕餮'; h = 3.7; mid = 1.6; private torso: THREE.Group; private skull: THREE.Group; private jaw: THREE.Group; private arms: { sh: THREE.Group; el: THREE.Group; s: number }[]; private legs: Leg[]; private tail: THREE.Group[]; private blink: (dt: number) => void; private glowM: THREE.MeshToonMaterial[] = []; private mane: THREE.Group; private maw: THREE.MeshBasicMaterial;
  constructor(scene: THREE.Scene) {
    super(); this.stride = 2.2;
    const lw = (glow: boolean) => canvasTex(1024, 512, (c) => { c.fillStyle = glow ? '#000' : '#6f7f6c'; c.fillRect(0, 0, 1024, 512); if (!glow) for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${i % 3 ? '60,84,78' : '150,142,104'},.13)`; c.beginPath(); c.arc((i * 197) % 1024, (i * 131) % 512, 12 + (i % 7) * 9, 0, 7); c.fill(); }
      c.strokeStyle = glow ? '#ffb85a' : '#c9ab6a'; c.lineWidth = 7; c.lineCap = 'square'; const spiral = (x: number, y: number, s: number, f: number) => { c.beginPath(); let q = s, px = x - f * s, py = y - s; c.moveTo(px, py); const D = [[f, 0], [0, 1], [-f, 0], [0, -1]]; for (let k = 0; k < 7; k++) { const L = k < 1 ? q * 2 : (q -= k % 2 ? 0 : s * 0.36) * 2; px += D[k % 4][0] * L; py += D[k % 4][1] * L; c.lineTo(px, py); } c.stroke(); };
      for (let i = 0; i < 16; i++) { spiral(32 + i * 64, 250, 20, i % 2 ? 1 : -1); if (i % 2) spiral(32 + i * 64, 130, 28, i % 4 === 1 ? 1 : -1); } c.beginPath(); c.moveTo(0, 292); c.lineTo(1024, 292); c.moveTo(0, 208); c.lineTo(1024, 208); c.stroke(); });
    const mapM = canvasMat(lw(false), lw(true)); this.glowM.push(mapM);
    const T = (this.torso = pivot(this.body, 0, 1.5, 0)), c = C(0), hide = C(0x66756a), dark = C(0x465650), bel = C(0xb0a684);
    part(T, [loft([[0.5, 0, 0.7, 0.72], [0.1, 0.05, 1.05, 1.0], [-0.6, 0.0, 1.02, 0.95], [-1.15, -0.12, 0.62, 0.6], [-1.42, -0.16, 0.02, 0.02]], (t, u) => c.copy(bel).lerp(hide, smooth(-0.75, -0.2, u)).lerp(dark, smooth(0.4, 0.95, u)))], skin(), 0.024);
    // 头：上颚为拱顶，下颚为碗，铰接于后
    const S = (this.skull = pivot(T, 0, 0.18, 0.1)), dome = new THREE.SphereGeometry(1.16, 48, 22, 0, 6.2832, 0, Math.PI * 0.53).scale(1.05, 0.9, 1).translate(0, 0, 0.42), dm = new THREE.Mesh(dome, mapM); dm.rotation.y = 0; S.add(dm); part(S, [new THREE.TorusGeometry(1.15, 0.11, 10, 44, Math.PI).rotateX(Math.PI / 2).scale(1.05, 1, 1).translate(0, -0.08, 0.42)].map((g) => tint(g, 0x55655c)), skin(), 0.02);
    const J = (this.jaw = pivot(T, 0, 0.0, -0.1)); part(J, [tint(new THREE.SphereGeometry(1.1, 44, 16, 0, 6.2832, Math.PI * 0.5, Math.PI * 0.34).scale(1.05, 0.8, 1).translate(0, 0, 0.62), 0xa39a7a, 0x66756a), tint(new THREE.TorusGeometry(1.1, 0.1, 10, 44, Math.PI).rotateX(Math.PI / 2).scale(1.05, 1, 1).translate(0, 0, 0.62), 0x55655c)], toon({ vertexColors: true, side: THREE.DoubleSide }), 0.02);
    // 口腔：喉口渐暗；上颚另衬一层内壁，张嘴时不会看穿到背后
    const shade = (g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => number) => { const q = g.attributes.position, a = new Float32Array(q.count * 3); for (let i = 0; i < q.count; i++) a.fill(f(q.getX(i), q.getY(i), q.getZ(i)), i * 3, i * 3 + 3); return g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
    this.maw = new THREE.MeshBasicMaterial({ color: 0x2c1012, vertexColors: true }); const maw = new THREE.Mesh(shade(new THREE.SphereGeometry(1.02, 40, 28).scale(1.02, 0.72, 0.98).translate(0, 0.05, 0.42), (x, y) => 0.22 + 1.0 * smooth(0.15, 0.95, Math.hypot(x, (y - 0.05) * 1.4))), this.maw); T.add(maw);
    const palM = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }); palM.color = this.maw.color; const pal = new THREE.Mesh(shade(new THREE.SphereGeometry(1.12, 40, 20, 0, 6.2832, 0, Math.PI * 0.52).scale(1.05, 0.9, 1).translate(0, 0, 0.42), (_x, _y, z) => 0.35 + 1.15 * smooth(-0.3, 1.45, z)), palM); S.add(pal);
    part(J, [ball(0.5, 0, -0.2, 0.95, 0xa5564c, 0.9, 0.3, 1.3)], skin(0.15), 0);
    const teeth = (n: number, R: number, y: number, dn: boolean, z: number) => Array.from({ length: n }, (_, i) => { const a = -1.35 + (i / (n - 1)) * 2.7, big = Math.abs(Math.abs(a) - 0.62) < 0.16, L = big ? 0.52 : 0.24 + 0.05 * Math.sin(i * 2.7); return tint(new THREE.ConeGeometry(big ? 0.115 : 0.085, L, 9).rotateX(dn ? Math.PI : 0).translate(Math.sin(a) * R * 1.05, y + (dn ? -L / 2 : L / 2), Math.cos(a) * R + z), 0xf4ead0, 0xfffbef); });
    part(S, teeth(13, 1.12, -0.08, true, 0.42), skin(0.2), 0.012); part(J, teeth(11, 1.03, 0.03, false, 0.62), skin(0.2), 0.012);
    // 卷角
    part(S, [-1, 1].map((s) => { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 12; i++) { const a = -0.5 + i * 0.42, r = 0.62 - i * 0.031; pts.push(V(s * (0.72 + i * 0.052), 0.78 + Math.sin(a) * r + 0.25, -0.1 - Math.cos(a) * r + 0.38)); } return tint(tube(pts, [0.24, 0.22, 0.19, 0.15, 0.1, 0.02], { seg: 34, rad: 12 }), 0x8a7a58, 0xe0cfa2); }), skin(), 0.02);
    this.blink = eyes(S, 0.52, 0.52, 1.2, 0.2, 0xf0a83c, 0.35); part(S, [-1, 1].map((s) => tint(tube([V(s * 0.24, 0.6, 1.4), V(s * 0.5, 0.82, 1.32), V(s * 0.86, 0.86, 1.0)], [0.05, 0.13, 0.04], { seg: 10, rad: 8 }), 0x46382e)), skin(0.1), 0.01);
    part(S, [ball(0.16, 0, 0.36, 1.52, 0x55655c, 1.5, 0.8, 0.8), ball(0.05, -0.1, 0.34, 1.62, 0x2a2420), ball(0.05, 0.1, 0.34, 1.62, 0x2a2420)], skin(), 0.012);
    this.mane = pivot(S, 0, 0.55, -0.35); part(this.mane, Array.from({ length: 26 }, (_, i) => { const a = -1.5 + (i / 25) * 3, k = 0.75 + (i % 3) * 0.18; return blade(V(Math.sin(a) * 0.95, Math.cos(a) * 0.42 - 0.1, 0.15 - (i % 2) * 0.2), V(Math.sin(a) * 0.8, Math.cos(a) * 0.7 + 0.15, -1), V(Math.cos(a), -Math.sin(a), 0), k, 0.17, -0.12, 0x5a3a30, 0xb0694a); }), thin(), 0);
    // 双臂，腋下生目
    this.arms = [-1, 1].map((s) => { const sh = pivot(T, s * 1.02, 0.05, 0.42), el = pivot(sh, s * 0.3, -0.72, 0.12); part(sh, [tint(tube([V(0, 0.12, 0), V(s * 0.22, -0.3, 0.02), V(s * 0.3, -0.74, 0.12)], [0.42, 0.36, 0.28], { seg: 12, rad: 14 }), 0x66756a, 0x55655c), ball(0.44, 0, 0.1, 0, 0x66756a, 1, 0.9, 1), ball(0.29, s * 0.3, -0.72, 0.12, 0x55655c)], skin(), 0.02);
      part(el, [tint(tube([V(0, 0, 0), V(-s * 0.02, -0.35, 0.1), V(-s * 0.04, -0.66, 0.18)], [0.28, 0.3, 0.26], { seg: 10, rad: 14 }), 0x55655c, 0x66756a), tint(new THREE.TorusGeometry(0.29, 0.06, 8, 22).rotateX(Math.PI / 2).translate(-s * 0.03, -0.42, 0.12), 0xc9ab6a), ball(0.33, -s * 0.04, -0.72, 0.26, 0x55655c, 1, 0.55, 1.15), ...[-1.5, -0.5, 0.5, 1.5].map((k) => tint(new THREE.ConeGeometry(0.075, 0.34, 8).rotateX(Math.PI / 2 + 0.35).translate(-s * 0.04 + k * 0.15, -0.8, 0.68 - Math.abs(k) * 0.05), 0xf0e2bc))], skin(), 0.018);
      const e = toon({ color: 0xffb040, emissive: 0xff8a20, emissiveIntensity: 0.8 }); this.glowM.push(e); const g = pivot(sh, s * 0.1, -0.52, 0.46); part(g, [ball(0.13, 0, 0, 0, 0xffffff, 1.5, 0.9, 0.6)], e, 0.014); part(g, [ball(0.055, 0, 0, 0.07, 0x1c1410, 0.6, 1.5, 0.5)], skin(0), 0); return { sh, el, s }; });
    this.legs = [[-0.62, 0.3], [0.62, 0.8]].map(([x, o]) => leg(T, x, -0.55, -0.72, 0.98, 0.27, 0x55655c, 0x66756a, 0x3a3630, o, true));
    this.tail = chain(T, V(0, -0.1, -1.32), 4, 0.3, (i) => [tint(tube([V(0, 0, 0.05), V(0, 0, -0.16), V(0, 0, -0.34)], [0.2 - i * 0.045, 0.18 - i * 0.045, 0.155 - i * 0.045], { seg: 6, rad: 10 }), 0x55655c), ...(i === 3 ? [-1, 0, 1].map((s) => blade(V(0, 0, -0.2), V(s * 0.5, 0.1, -1), V(1, 0, 0), 0.6, 0.13, 0, 0x5a3a30, 0xb0694a)) : [])], toon({ vertexColors: true, side: THREE.DoubleSide }), 0.016);
    this.finish(scene, 2.1); this.lines.push(maw, pal); // 消散时口腔一并隐去
    function canvasMat(m: THREE.Texture, e: THREE.Texture) { m.wrapS = e.wrapS = THREE.RepeatWrapping; return toon({ map: m, emissiveMap: e, emissive: 0xffffff, emissiveIntensity: 0.12, rim: 0.4 }); }
  }
  protected animate(dt: number, t: number) {
    const p = this.pose, m = smooth(0.1, 2.5, this.speed), br = Math.sin(t * 1.5), jw = clamp(0.1 + br * 0.035 + p.jaw, 0, 1.2);
    this.torso.position.y = 1.5 + br * 0.035 - p.crouch * 0.38 + Math.abs(Math.sin(this.phase * 6.283)) * 0.1 * m + p.rear * 0.3; this.torso.rotation.set(-p.rear * 0.42 + p.crouch * 0.12, this.look * 0.25, Math.sin(t * 0.75) * 0.025 + Math.sin(this.phase * 6.283) * 0.06 * m);
    this.torso.scale.set(1 + br * 0.012, 1 - br * 0.01, 1 + br * 0.012); this.skull.rotation.x = -jw * 0.34 + p.headP; this.skull.rotation.z = Math.sin(t * 0.55) * 0.035; this.jaw.rotation.x = jw * 0.62; this.jaw.position.y = -jw * 0.16;
    for (const a of this.arms) { const g = Math.sin((this.phase + (a.s > 0 ? 0.5 : 0)) * 6.283) * 0.5 * m; a.sh.rotation.x = g - p.rear * 1.7 - p.crouch * 0.1 + Math.sin(t * 1.5 + a.s) * 0.03; a.sh.rotation.z = a.s * (p.rear * 0.5 + 0.05 + br * 0.02); a.el.rotation.x = -0.25 - p.rear * 0.5 + p.crouch * 0.35 - Math.max(0, g) * 0.6; }
    this.legs.forEach((l) => { gait(l, this.phase, m, 0.4); l.hip.rotation.x += p.rear * 0.42 - p.crouch * 0.5; l.knee.rotation.x += p.crouch * 0.9; });
    this.tail.forEach((g, i) => { g.rotation.x = (i ? 0.12 : -0.35) + Math.sin(t * 1.4 - i * 0.7) * 0.07; g.rotation.y = Math.sin(t * 1.2 - i * 0.8) * 0.2; }); this.mane.rotation.x = Math.sin(t * 1.5) * 0.03 - jw * 0.15;
    this.glowM.forEach((g, i) => { g.emissiveIntensity = (i ? 0.7 : 0.1) + p.glow * (1.6 + Math.sin(t * 11) * 0.35); }); this.maw.color.setRGB(0.045 + p.jaw * 0.07 + p.glow * 0.05, 0.012 + p.jaw * 0.012 + p.glow * 0.016, 0.014); this.blink(dt);
  }
}
