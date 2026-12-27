/** 敌方招式的样子：形状 × 五行。蓄势姿态、预兆、落招三段。 */
import * as THREE from 'three';
import type { FoeU, Zone } from '../core/duel';
import { MOVES, type Shape } from '../core/data';
import { ease, hitstop, tw, wait } from '../core/anim';
import { clamp, lerp } from '../core/noise';
import { HUE, K, glowMat } from '../fx/effects';
import { P, rnd, spread } from '../fx/particles';
import { sfx } from '../fx/audio';
import { V, type Pose } from '../beasts/kit';
import { groundH } from '../world/layout';
import type { Arena, Vis } from './arena';

/** 蓄势时的姿态，p 为进度 */
export function winding(k: Shape, p: number, t: number): Partial<Pose> {
  const q = Math.min(1, p * 1.6), sh = Math.sin(t * 42) * 0.02 * p;
  if (k === 'circle') return p > 0.72 ? { crouch: 0, pitch: -0.25, headP: 0.2, jaw: 1 } : { crouch: 0.9 * q, headP: 0.25 * q, roll: sh };
  if (k === 'line') return { crouch: 0.55 * q, headP: 0.55 * q, pitch: 0.06 * q, roll: sh * 1.6 };
  if (k === 'cone') return { rear: 0.5 * q, headP: -0.45 * q, headY: 0.5 * q, jaw: 0.4 * q, wing: q };
  if (k === 'nova') return { rear: 1 * q, headP: -0.4 * q, wing: q, jaw: 0.6 * q, glow: q }; if (k === 'pull') return { crouch: 0.35 * q, headP: -0.1, jaw: q, glow: q, roll: sh * 2 };
  if (k === 'beam') return { crouch: 0.3 * q, headP: -0.35 * q, jaw: 0.8 * q, glow: q, roll: sh * 2 }; return { rear: 0.35 * q, headP: -0.4 * q, jaw: 0.7 * q, wing: q, glow: 0.6 * q };
}

/** 预兆：吸扯的漩涡、天降之物 */
export function omen(A: Arena, v: Vis, u: FoeU, key: string) {
  const { e } = A, mv = MOVES[key], c = u.cast!, h = HUE[u.el];
  if (mv.k === 'pull') {
    const vx = e.vortex(v.b.mouth, v.b.dir, 1.6 * u.r, h.c, h.hi); let s = 0; sfx.suck(); e.every((dt) => {
      const on = u.cast === c && !u.dead; s = clamp(s + (on ? dt * 1.4 : -dt * 5)); if (!on && s <= 0) { vx.end(); return true; } const m = v.b.mouth; vx.e.position.copy(m); vx.e.lookAt(m.clone().add(v.b.dir)); vx.size(s * 1.6 * u.r);
      if (on) { e.fx.emit(3, { tex: Math.random() < 0.6 ? P.streak : P.smoke, at: () => { const a = Math.random() * 6.283, r = rnd(4, 9); return V(m.x + Math.sin(a) * r, A.C.y + rnd(0.1, 1.6), m.z + Math.cos(a) * r); }, life: [0.5, 1], size: [0.12, 0.34], stretch: 0.3, col: 0xe8dcc0, col1: h.c, bright: 1.1, add: 0.5, pull: { to: m, k: 34 }, drag: 0.6 }); A.view.shake(0.02 + s * 0.03); }
    });
  }
  if (mv.k === 'rain') for (const z of c.zones) { let done = false; e.every(() => { if (z.t < 0.38 && !done) { done = true; drop(A, z, u.el); } return done || u.dead || !A.zones().includes(z); }); }
}
/** 天降之物：木矛、火球、山石、金刃、冰棱 */
function drop(A: Arena, z: Zone, el: number) {
  const { e } = A, h = HUE[z.el], g = V(z.x, groundH(z.x, z.z), z.z), top = g.clone().add(V(rnd(1.4), 10, rnd(1.4))), d = Math.max(0.08, z.t); if (el === 1) { const o = e.orb(top, z.r * 0.36, h.c, { hi: h.hi, bright: 1.7, add: 0.3 }), rb = e.ribbon(() => o.position, z.r * 0.4, h.c, { hi: h.hi, n: 18 }); void tw(d, (k) => { o.position.lerpVectors(top, g, k); e.fx.emit(1, { tex: P.flame, at: o.position, life: [0.25, 0.5], size: [0.4, 0.8], grow: 0.4, col: 0xffc070, col1: h.c, bright: 1.4, add: 0.75 }); }, ease.in).then(() => { rb(); o.end(); }); return; }
  const s = e.spike(top, 1, 0.12, (['bamboo', 'rock', 'rock', 'metal', 'ice'] as const)[el], 0, 0), w = z.r * (el === 2 ? 2.6 : 1.5), rb = e.ribbon(() => s.e.position, z.r * 0.22, h.c, { hi: h.hi, n: 14 }); s.e.scale.set(w, z.r * (el === 2 ? 0.9 : 1.7), w); s.e.quaternion.setFromUnitVectors(V(0, 1, 0), g.clone().sub(top).normalize()); void tw(d, (k) => { s.e.position.lerpVectors(top, g.clone().add(V(0, z.r * 0.8, 0)), k); }, ease.in).then(() => { rb(); e.drop(s.e); });
}

/** 落招 */
export function landing(A: Arena, v: Vis, u: FoeU, key: string, zones: Zone[], yaw: number) {
  if (!v) return; const { e, view } = A, mv = MOVES[key], h = HUE[u.el], b = v.b, D = V(Math.sin(yaw), 0, Math.cos(yaw)), z = zones[0], big = !!mv.big, k = (big ? 1.3 : 0.75) * (u.boss ? 1.25 : u.mob ? 0.65 : 1);
  switch (mv.k) {
    case 'circle': A.act(v, { crouch: 0.9, headP: 0.6, jaw: 1, squash: 0.12 }, 0.16, 34); A.bloom(u.el, V(z.x, 0, z.z), z.r, k); e.dust(V(z.x, A.C.y, z.z), 8, z.r * 0.6); if (big) { sfx.boom(); hitstop(0.05); view.shake(0.3); void e.ring(V(z.x, A.C.y + 0.15, z.z), z.r * 1.9, h.c, 0.6, { hi: h.hi }); } else sfx.thud(0.9); break;
    case 'nova': A.act(v, { crouch: 1, headP: 0.5, squash: 0.15 }, 0.2, 34); A.bloom(u.el, V(z.x, 0, z.z), z.r, k * 1.1); sfx.boom(); view.shake(0.3 * k); view.wave(b.center, 0.8); for (let i = 0; i < 3; i++) void wait(i * 0.08).then(() => e.ring(V(z.x, A.C.y + 0.14, z.z), z.r * (1.3 - i * 0.25), i % 2 ? h.hi : h.c, 0.5, { hi: h.hi })); break;
    case 'pull': A.act(v, { jaw: 0, headP: 0.6, crouch: 1 }, 0.25, 30); A.bloom(u.el, V(z.x, 0, z.z), z.r, 1.7); sfx.boom(); hitstop(0.08); view.shake(0.55); view.blur(b.center, 0.6); void e.pillar(b.pos, z.r * 0.8, 7, h.c, 1, { hi: h.hi }); void e.ring(V(z.x, A.C.y + 0.15, z.z), z.r * 2, h.c, 0.7, { hi: 0xffffff }); break;
    case 'line': {
      sfx.whoosh(0.8); if (big) sfx.boom(); view.shake(0.14 * k); const rb = e.ribbon(() => b.center, 0.5 * u.r, h.c, { hi: h.hi, n: 24 }), a = V(z.x, A.C.y, z.z), n = Math.round(z.r / 1.1); let l = 0; e.scar(a.clone().addScaledVector(D, z.r * 0.5), z.w, u.el === 1 ? e.tex.blot : e.tex.crack, 0x2e2a22);
      void tw(z.r / 30, (q) => { const i = Math.floor(q * n); while (l < i) { l++; const p = A.g(a.clone().addScaledVector(D, l * 1.1)); e.dust(p, 2, z.w * 0.4); A.burstEl(p.clone().add(V(0, 0.2, 0)), u.el, big ? 7 : 4, 3); A.env.press(p.x, p.z, z.w * 0.6, 1); if (big && l % 2) void trail(A, u.el, p, z.w); } }, ease.lin).then(() => { rb(); A.bloom(u.el, a.clone().addScaledVector(D, z.r - 1), z.w * 0.7, 0.6 * k); }); break;
    }
    case 'cone': {
      A.act(v, { headY: -0.6, headP: 0.4, jaw: 1, rear: -0.05 }, 0.22, 34); const m = b.mouth;
      if (key === 'breath') { sfx.fire(); if (u.el === 4) sfx.water(); const n = Math.round(z.r * 7), col = u.el === 1 ? 0xffc070 : h.hi, tex = [P.leaf, P.flame, P.shard, P.streak, P.drop][u.el]; void (async () => { for (let i = 0; i < 8; i++) { e.fx.emit(n / 8 * 2, { tex, at: m, vel: () => { const a = yaw + rnd(z.w * 0.5), s = z.r * rnd(1.5, 2.3); return V(Math.sin(a) * s, rnd(-1.6, 1.2), Math.cos(a) * s); }, life: [0.35, 0.62], size: u.el === 1 ? [0.5, 1.2] : [0.14, 0.36], grow: 1.5, stretch: u.el === 3 ? 0.35 : 0, col, col1: h.c, bright: 1.5, add: 0.7, drag: 1.8 }); e.fx.emit(2, { tex: P.smoke, at: m, vel: () => { const a = yaw + rnd(z.w * 0.5), s = z.r * 1.8; return V(Math.sin(a) * s, rnd(0.4), Math.cos(a) * s); }, life: [0.5, 0.9], size: [0.7, 1.3], grow: 2, col: h.c, alpha: 0.35, drag: 2 }); if (i % 3 === 0) void e.ring(m.clone().addScaledVector(D, 0.5 + i * 0.4), 1.2 + i * 0.25, h.c, 0.35, { hi: h.hi, tilt: D }); view.shake(0.08); await wait(0.05); } })(); }
      else { sfx.whoosh(0.9); for (let i = 0; i < 2; i++) void wait(i * 0.05).then(() => e.slash(A.g(b.pos, 0.55 + i * 0.35).addScaledVector(D, z.r * 0.5), D, z.r * (1 - i * 0.14), i ? h.hi : h.c, { hi: h.hi, roll: 0.12 - i * 0.2, d: 0.36, arc: z.w + 0.9, wid: 0.5, bright: 1.7 })); e.dust(A.g(b.pos.clone().addScaledVector(D, z.r * 0.55)), 10, z.r * 0.4); A.burstEl(A.g(b.pos.clone().addScaledVector(D, z.r * 0.6), 0.4), u.el, 12, 4); } break;
    }
    case 'bolts': A.act(v, { headP: 0.4, jaw: 1, wing: 0 }, 0.16, 32); void e.ring(b.mouth, 1.2 * u.r, h.c, 0.3, { hi: h.hi, tilt: D }); sfx.whoosh(1.2); break;
    case 'rain': A.act(v, { rear: 0.2, headP: 0.4, jaw: 1 }, 0.2, 26); break;
    case 'beam': beam(A, v, u, z); break;
  }
}
/** 冲撞过处破土的尖刺 */
async function trail(A: Arena, el: number, p: THREE.Vector3, w: number) { if (el === 1 || el === 4) return; for (const s of [-1, 1]) { const q = A.e.spike(A.g(p.clone().add(V(rnd(w * 0.4), 0, rnd(w * 0.4)))).add(V(0, -0.1, 0)), rnd(0.5, 0.95), 0.12, el === 0 ? 'bamboo' : el === 3 ? 'metal' : 'rock', s * 0.3); void q.up(0.12).then(() => wait(0.35)).then(() => q.end(0.25)); } }
/** 光柱：自口中贯出，随头缓扫 */
function beam(A: Arena, v: Vis, u: FoeU, z: Zone) {
  const { e, view } = A, h = HUE[u.el], g = new THREE.CylinderGeometry(1, 0.55, 1, 22, 24, true).rotateX(Math.PI / 2).translate(0, 0, 0.5), outer = glowMat(K.flow, h.c, { hi: h.hi, add: 0.45, bright: 1.5 }), core = glowMat(K.flow, h.hi, { hi: 0xffffff, add: 0.85, bright: 1.7 }), a = e.add(g, outer), c = e.add(g, core), o = e.orb(v.b.mouth, 0.5, h.c, { hi: 0xffffff, bright: 1.8 }); for (const m of [outer, core]) { m.uniforms.uK.value = 9; m.uniforms.uS.value = -9; } sfx.boom(); sfx.fire(); let s = 0;
  e.every((dt) => {
    const on = z.live > 0 && !u.dead && A.active; s = clamp(s + (on ? dt * 9 : -dt * 6)); if (!on && s <= 0) { e.drop(a, true); e.drop(c, true); o.end(); return true; } const m = v.b.mouth, d = V(Math.sin(z.yaw), 0, Math.cos(z.yaw)), end = A.g(V(z.x, 0, z.z).addScaledVector(d, z.r), 0.5);
    for (const [q, w] of [[a, 0.5], [c, 0.2]] as const) { q.position.copy(m); q.lookAt(end); const j = 1 + Math.sin(performance.now() * 0.05) * 0.06; q.scale.set(z.w * w * s * j, z.w * w * s * j, m.distanceTo(end)); } o.position.copy(m); o.scale.setScalar(z.w * 0.42 * s * (1 + Math.random() * 0.1)); view.shake(0.07); view.glow(m.clone().lerp(end, 0.4), h.c, 12);
    for (let i = 0; i < 2; i++) { const p = m.clone().lerp(end, Math.random()); e.fx.emit(1, { tex: P.streak, at: spread(p, z.w * 0.4, z.w * 0.3), vel: () => d.clone().multiplyScalar(rnd(6, 14)), life: [0.2, 0.4], size: [0.12, 0.26], stretch: 0.25, col: h.hi, bright: 1.8, add: 1 }); } if (Math.random() < 0.5) A.burstEl(end, u.el, 4, 3); e.dust(A.g(m.clone().lerp(end, lerp(0.3, 1, Math.random()))), 1, z.w * 0.4);
  });
}
