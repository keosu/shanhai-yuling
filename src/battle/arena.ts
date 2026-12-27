import * as THREE from 'three';
import { HERO, SEAL_AT, type Duel, type Ev, type FoeU, type Shot, type Zone } from '../core/duel';
import { MOVES, SWORDS, type El, type Skill } from '../core/data';
import { clock, ease, hitstop, tw, wait } from '../core/anim';
import { clamp, lerp, smooth } from '../core/noise';
import { Effects, HUE } from '../fx/effects';
import { P, burst, rnd, spread } from '../fx/particles';
import { sfx } from '../fx/audio';
import { REST, V, type Beast, type Pose } from '../beasts/kit';
import type { loadHero } from '../characters/hero';
import type { Interact } from '../world/interact';
import type { View } from '../render/view';
import { groundH } from '../world/layout';
import { ARTS, wheel } from './arts';
import { SPIRITS } from './spirits';
import { landing, omen, winding } from './foes';
import { sealing } from './ending';

export type Hero = Awaited<ReturnType<typeof loadHero>>;
export interface Hud { on(e: Ev): void; pop(at: THREE.Vector3, text: string, cls: string): void }
export const Y = V(0, 1, 0), PI2 = 6.283185;
export const damp = (a: number, b: number, r: number, dt: number) => lerp(a, b, 1 - Math.exp(-dt * r));
const DOWN = V(0, -1, 0);
/** 令物体的剑尖（-Y）指向 d */
export const tipTo = (o: THREE.Object3D, d: THREE.Vector3) => { o.quaternion.setFromUnitVectors(DOWN, d.clone().normalize()); };
export const bez = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, k: number) => a.clone().multiplyScalar((1 - k) ** 2).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(c, k * k);

/** 一具身躯：hold 时由招式自行驱动，否则跟随规则里的位置 */
export interface Vis { b: Beast; hold: boolean; off: THREE.Vector3; acts: { p: Partial<Pose>; t: number; r: number }[]; y: number }
/** 招式演出所需的一切 */
export interface Cx { A: Arena; e: Effects; view: View; hero: Hero; sk: Skill; el: El; h: { c: number; hi: number; lo: number }; B: number; to: number; v: Vis | null; F: THREE.Vector3; S: THREE.Vector3; hp: THREE.Vector3; tp: () => THREE.Vector3; tc: () => THREE.Vector3; till: (t: number) => Promise<void> }

export class Arena {
  active = false; duel!: Duel; pets: Vis[] = []; foes: Vis[] = []; T = 0; C = V(0, 0, 0); R = 9; pos = V(0, 0, 0); vel = V(0, 0, 0); ending = false;
  readonly pool = new Map<string, Beast[]>(); private marks = new Map<number, ReturnType<Effects['mark']>>(); private shotsV = new Map<number, { o: ReturnType<Effects['orb']>; end: () => void; y: number }>(); private off: (() => void)[] = [];
  private last = new Map<number, THREE.Vector3>(); private faceT = 0; private acc = 0; private shell: ReturnType<Effects['orb']> | null = null; private dizzy = 0; private charms: THREE.Mesh[] = []; private yawHold = 0; private side = 1; private keep = { dist: 18, pitch: 0.3, yaw: 0 };
  /** 正在施展剑诀时，飞剑归招式调度 */ blade = { busy: 0, p: V(0, 0, 0), d: V(0, -1, 0), idle: 9, trail: null as null | (() => void) };
  private aimRing: ReturnType<Effects['circle']> | null = null;
  constructor(public e: Effects, public view: View, public env: Interact, public hero: Hero, public hud: Hud, private make: (id: string) => Beast) {}

  g(p: THREE.Vector3, up = 0) { return V(p.x, groundH(p.x, p.z) + up, p.z); }
  /** 从池中取一具身躯 */
  take(id: string): Beast { const l = this.pool.get(id) ?? []; this.pool.set(id, l); let b = l.find((x) => !x.root.userData.used); if (!b) { b = this.make(id); l.push(b); } b.root.userData.used = true; b.pose = { ...REST }; b.dissolve(0); return b; }
  free(b: Beast) { b.root.userData.used = false; b.show(false); }
  /** 预先造好将要用到的身躯，开战不卡顿 */
  prepare(ids: string[]) { const got = ids.map((id) => this.take(id)); for (const b of got) this.free(b); }
  private vis(b: Beast): Vis { return { b, hold: false, off: V(0, 0, 0), acts: [], y: 0 }; }

  // ---------- 开场与收场 ----------
  start(duel: Duel, pets: Beast[], pos: THREE.Vector3) {
    this.duel = duel; this.active = true; this.ending = false; this.T = 0; const f = duel.set.field; this.R = f.r; this.C.set(f.x, groundH(f.x, f.z), f.z); this.pos = pos; this.pets = pets.map((b) => this.vis(b)); this.foes = []; this.hero.swordHeld = true; this.blade.p.copy(this.hero.sword.position); this.blade.idle = 9;
    const v = this.view, u0 = duel.foes[0], w0 = u0 ? ((((this.yawTo(u0, pos) - v.yaw + Math.PI) % PI2) + PI2) % PI2) - Math.PI : 0; this.side = w0 > 0 ? -1 : 1; this.keep = { dist: v.dist, pitch: v.pitch, yaw: v.yaw }; v.mistTo = 0.5; void tw(0.9, (k) => { v.dist = lerp(this.keep.dist, duel.foes.some((x) => x.boss) ? 19 : 16.5, k); v.pitch = lerp(this.keep.pitch, 0.5, k); v.yaw = this.keep.yaw + (w0 + this.side * 0.6) * k; }); sfx.bell();
    pets.forEach((b, i) => { const u = duel.pets[i]; b.place(this.g(V(u.x, 0, u.z)), u.yaw); b.pose = { ...REST, squash: 0.35 }; b.dissolve(0); b.show(true); void wait(i * 0.12).then(() => this.appear(b)); });
    // 结界：地上一圈金线，符纸环绕
    const ring = this.e.mark('circle', this.R, 0, 0xc9a452, true); ring.m.uniforms.uA.value = 0; ring.e.position.copy(this.C).y += 0.05; const a = this.e.circle(this.C.clone().add(V(0, 0.06, 0)), this.R * 0.62, this.e.tex.arena, 0xe8d8a8, { spin: 0.05, bright: 0.7, add: 0.3 }); a.mat.uniforms.uA.value = 0.32; void tw(0.8, (k) => { ring.m.uniforms.uA.value = 0.3 * k; this.env.press(this.C.x, this.C.z, this.R * k, 1); }, ease.out);
    const n = 14, fu = this.e.tex.fu, m = new THREE.MeshBasicMaterial({ map: fu, side: THREE.DoubleSide, transparent: true, color: 0xc9b388, opacity: 0.8 }); this.charms = Array.from({ length: n }, () => { const o = new THREE.Mesh(this.fuG, m); o.scale.setScalar(0.01); this.e.scene.add(o); return o; }); void tw(0.8, (k) => this.charms.forEach((o) => o.scale.setScalar(Math.max(0.01, 0.2 * k))), ease.over);
    const lit = this.dusk(0.26); this.off = [lit, () => ring.end(), () => void a(0.5), () => { this.charms.forEach((o) => this.e.scene.remove(o)); this.charms = []; m.dispose(); }];
  }
  private fuG = new THREE.PlaneGeometry(1, 2);
  private appear(b: Beast) { const h = HUE[b.el]; b.tintGlow(h.hi, 1); this.burstEl(b.center, b.el, 12); void this.e.ring(b.pos.clone().add(V(0, 0.1, 0)), 1.6, h.c, 0.5, { hi: h.hi }); void this.e.pillar(b.pos, 0.7, 2.6, h.c, 0.5, { hi: h.hi }); sfx.note(b.el); }
  /** 收场：归还敌方身躯，镜头复原 */
  stop() {
    if (!this.active) return; this.active = false; for (const f of this.off) f(); this.off = []; for (const m of this.marks.values()) m.end(); this.marks.clear(); for (const s of this.shotsV.values()) { s.end(); s.o.end(); } this.shotsV.clear(); void this.aimRing?.(0.2); this.aimRing = null; this.shell?.end(); this.shell = null; this.last.clear();
    this.foes.forEach((v) => this.free(v.b)); this.foes = []; for (const v of this.pets) { v.b.pose = { ...REST }; v.b.dissolve(0); } this.hero.swordHeld = false; this.blade.trail?.(); this.blade.trail = null; const v = this.view, d = v.dist, p = v.pitch; v.mistTo = 0; v.release(); void tw(1, (k) => { v.dist = lerp(d, this.keep.dist, k); v.pitch = lerp(p, this.keep.pitch, k); });
  }
  /** 手动转过视角后，先别自动回正 */
  nudged() { this.yawHold = 3.5; }

  // ---------- 小工具 ----------
  act(v: Vis, p: Partial<Pose>, t = 0.2, r = 22) { v.acts.push({ p, t, r }); }
  /** 冲着 d 方向扑出再收回，只动画面不动规则 */
  lunge(v: Vis, d: THREE.Vector3, L: number, up = 0.5, t = 0.42) { void tw(t, (k) => { const q = k < 0.45 ? ease.in(k / 0.45) : 1 - ease.io((k - 0.45) / 0.55); v.off.copy(d).multiplyScalar(L * q); v.y = Math.sin(k * Math.PI) * up; }, ease.lin).then(() => { v.off.set(0, 0, 0); v.y = 0; }); }
  private dim = new Set<{ n: number }>(); private night0 = 0;
  /** 压暗天色，光效才亮得起来。同时有几招也各算各的，最后一招收了才复原 */
  dusk(n = 0.6) { const o = { n }; if (!this.dim.size) this.night0 = this.view.nightTo; this.dim.add(o); this.shade(); return () => { this.dim.delete(o); this.shade(); }; }
  private shade() { this.view.nightTo = Math.max(this.night0, ...[...this.dim].map((o) => o.n)); }
  /** 五行各自的粒子迸发 */
  burstEl(at: THREE.Vector3, el: El, n = 16, sp = 3.4) {
    const h = HUE[el], fx = this.e.fx;
    if (el === 0) { fx.emit(n, { tex: P.leaf, at, vel: burst([sp * 0.4, sp], 1.2), life: [0.7, 1.5], size: [0.14, 0.3], col: h.c, col1: h.lo, spin: 6, drag: 2, grav: 1.6, turb: 5 }); fx.emit(n >> 1, { tex: P.glint, at, vel: burst([sp * 0.3, sp], 0.8), life: [0.4, 0.9], size: [0.1, 0.26], col: h.hi, bright: 1.6, add: 1, drag: 2 }); }
    else if (el === 1) { fx.emit(n, { tex: P.flame, at, vel: burst([sp * 0.4, sp], 1.6), life: [0.35, 0.8], size: [0.35, 0.8], grow: 0.4, col: 0xffc070, col1: h.c, bright: 1.4, add: 0.7, drag: 2.6, grav: -2.2 }); fx.emit(n >> 1, { tex: P.dot, at, vel: burst([sp * 0.6, sp * 1.5], 1.5), life: [0.6, 1.3], size: [0.05, 0.11], col: h.hi, col1: h.c, bright: 2, add: 1, turb: 7, drag: 1.6, grav: -0.8 }); }
    else if (el === 4) { fx.emit(n * 2, { tex: P.drop, at, vel: burst([sp * 0.5, sp * 1.3], 2), life: [0.45, 0.95], size: [0.07, 0.2], col: h.hi, alpha: 0.9, grav: 9 }); fx.emit(n >> 2, { tex: P.smoke, at, vel: burst([0.4, 1.4], 0.8), life: [0.4, 0.8], size: [0.5, 0.9], grow: 1.8, col: h.hi, alpha: 0.4 }); }
    else if (el === 3) this.e.sparks(at, n, h.c, sp * 2, { hi: h.hi }); else { fx.emit(n >> 1, { tex: P.shard, at, vel: burst([sp * 0.6, sp * 1.4], 2), life: [0.6, 1.2], size: [0.08, 0.22], col: 0x9a8a6a, grav: 12, spin: 9 }); fx.emit(n >> 1, { tex: P.streak, at, vel: burst([sp * 0.7, sp * 1.8], 1), life: [0.3, 0.7], size: [0.1, 0.22], stretch: 0.4, col: h.hi, col1: h.c, bright: 1.7, add: 1, grav: 5, drag: 2 }); }
  }
  /** 一处五行爆发：敌我大小招式共用。r 半径，k 力度 */
  bloom(el: El, at: THREE.Vector3, r: number, k = 1) {
    const { e } = this, h = HUE[el], p = this.g(at), up = p.clone().add(V(0, 0.12, 0)); void e.ring(up, r * 1.25, h.c, 0.5, { hi: h.hi }); this.burstEl(p.clone().add(V(0, 0.4, 0)), el, Math.round(10 + 14 * k), 3 + r * 0.9); this.view.shake(0.09 * k); this.env.press(p.x, p.z, r, 0.8);
    if (el === 4) { void e.pillar(p, r * 0.55, 2 + r * 1.1, h.c, 0.7, { hi: h.hi }); const n = Math.round(12 + r * 5); e.fx.emit(n * 2, { tex: P.drop, at: (i) => { const a = (i / n) * Math.PI; return p.clone().add(V(Math.sin(a) * r * 0.5, 0.1, Math.cos(a) * r * 0.5)); }, vel: (i) => { const a = (i / n) * Math.PI, s = rnd(1, 2) * (0.6 + r * 0.25); return V(Math.sin(a) * s, rnd(3, 5.4) + r * 0.4, Math.cos(a) * s); }, life: [0.6, 1.1], size: [0.09, 0.24], col: h.hi, alpha: 0.9, grav: 11 }); e.scar(p, r * 0.95, e.tex.blot, 0x35566a, { hold: 0.5 }); return; }
    if (el === 1) { void e.pillar(p, r * 0.6, 2.4 + r, h.c, 0.75, { hi: h.hi }); e.fx.emit(Math.round(8 + r * 7), { tex: P.flame, at: spread(p.clone().add(V(0, 0.2, 0)), r * 0.7, 0.1), vel: () => V(rnd(0.5), rnd(1.4, 4), rnd(0.5)), life: [0.4, 0.95], size: [0.4, 0.95], grow: 0.35, col: 0xffc070, col1: h.c, bright: 1.45, add: 0.75 }); e.fx.emit(3, { tex: P.smoke, at: spread(p, r * 0.5, 0.2), vel: () => V(rnd(0.4), 1.2, rnd(0.4)), life: [0.8, 1.5], size: [0.8, 1.4], grow: 2, col: 0x584840, alpha: 0.35 }); e.scar(p, r * 0.95, e.tex.blot, 0x2c211c, { hold: 1.4 }); return; }
    const kind = el === 0 ? 'bamboo' : el === 3 ? 'metal' : 'rock', n = Math.min(9, Math.round(3 + r * 1.7)); e.scar(p, r * 1.1, e.tex.crack, el === 3 ? 0xd9b45c : 0x2e2a22, { hold: 1, add: el === 3 ? 0.8 : 0, bright: el === 3 ? 1.5 : 1 }); if (el === 2) { e.dust(p, 8, r * 0.7); e.chunks(p, Math.round(6 + r * 3), 0x8a7a5e, 5); } else if (el === 3) void e.pillar(p, r * 0.45, 2 + r, h.c, 0.5, { hi: h.hi });
    for (let i = 0; i < n; i++) { const a = (i / n) * PI2 + rnd(0.2), q = r * (i % 2 ? 0.72 : 0.38), s = e.spike(this.g(p.clone().add(V(Math.sin(a) * q, 0, Math.cos(a) * q))).add(V(0, -0.1, 0)), (0.8 + r * 0.32) * (i % 2 ? 0.8 : 1.25) * (0.75 + k * 0.25), 0.1 + r * 0.035, kind, 0, 0); s.e.rotation.set(0, a, 0); s.e.rotateX(0.3); void wait(i * 0.012).then(() => s.up(0.13)).then(() => wait(0.32 + Math.random() * 0.2)).then(() => s.end(0.3)); }
  }
  /** 飞行的灵光。沿弧线由 a 到终点，终点可移动 */
  async bolt(el: El, a: THREE.Vector3, to: () => THREE.Vector3, d: number, o: { r?: number; arc?: number; side?: number; add?: number; end?: boolean } = {}) {
    const h = HUE[el], r = o.r ?? 0.16, ob = this.e.orb(a, r, h.c, { hi: h.hi, bright: 1.7, add: 0.5 }), rb = this.e.ribbon(() => ob.position, r * 0.95, h.c, { hi: h.hi, n: 18 }), last = a.clone(); ob.scale.set(r, r, r * 1.8);
    await tw(d, (k) => { const b = to(), p = a.clone().lerp(b, k), w = Math.sin(k * Math.PI), s = b.clone().sub(a).setY(0).normalize(); p.y += w * (o.arc ?? 0.4); p.x -= s.z * w * (o.side ?? 0); p.z += s.x * w * (o.side ?? 0); ob.position.copy(p); if (p.distanceToSquared(last) > 1e-5) ob.lookAt(p.clone().multiplyScalar(2).sub(last)); last.copy(p); if (el === 1 && Math.random() < 0.5) this.e.fx.emit(1, { tex: P.flame, at: p, life: [0.2, 0.45], size: [0.16, 0.34], grow: 0.4, col: 0xffc070, col1: h.c, bright: 1.5, add: 0.8 }); }, ease.in); rb(); ob.end(); if (o.end !== false) this.burstEl(last, el, 5, 2.4);
  }

  // ---------- 每帧 ----------
  frame(dt: number, t: number, vel: THREE.Vector3) {
    const D = this.duel; this.T += dt; this.vel.copy(vel); for (const ev of D.ev.splice(0)) { this.on(ev); this.hud.on(ev); } const slow = D.freeze > 0 ? 0.03 : D.bullet > 0 ? 0.28 : 1;
    this.foes.forEach((v, i) => this.foeFrame(v, D.foes[i], i, dt, t, slow)); this.pets.forEach((v, i) => { const u = D.pets[i]; if (!v.hold) { const p = this.g(V(u.x, 0, u.z)), r = this.ending ? 4 : 16; v.b.pos.x = damp(v.b.pos.x - v.off.x, p.x, r, dt) + v.off.x; v.b.pos.z = damp(v.b.pos.z - v.off.z, p.z, r, dt) + v.off.z; v.b.pos.y = p.y; v.b.yaw = this.turn(v.b.yaw, this.ending ? this.yawTo(v.b.pos, this.pos) : u.yaw, 9, dt); this.posing(v, { ...REST }, dt); v.b.pose.y = v.y; } v.b.update(dt, t); });
    this.swordFrame(dt, t); this.markFrame(); this.shotFrame(); this.acc += dt; this.dizzy += dt; if (this.acc > 0.12) { this.acc = 0; this.status(); }
    const h = D.hero, want = h.shield > 1 ? 0.16 + 0.34 * Math.min(1, h.shield / h.max / 0.3) : h.ward ? 0.3 : 0; if (want && !this.shell) { this.shell = this.e.orb(this.pos, 1.15, 0xd8bc78, { hi: 0xfff2cc, bright: 0.8, add: 0.7 }); this.shell.mat.uniforms.uA.value = 0; } if (this.shell) { const m = this.shell.mat.uniforms.uA; m.value = damp(m.value, want, 6, dt); this.shell.position.copy(this.pos).y += 0.95; if (!want && m.value < 0.02) { this.shell.end(); this.shell = null; } }
    this.charms.forEach((o, i) => { const a = (i / this.charms.length) * PI2 + this.T * 0.12, x = this.C.x + Math.sin(a) * this.R, z = this.C.z + Math.cos(a) * this.R; o.position.set(x, this.C.y + 1.15 + Math.sin(this.T * 1.4 + i * 1.7) * 0.16, z); o.rotation.y = a; });
    const f = D.aim(); if (f && !this.ending) { if (!this.aimRing) { this.aimRing = this.e.circle(this.C, 1, this.e.tex.glyph[f.el], HUE[f.el].c, { hi: HUE[f.el].hi, spin: 0.6, bright: 1.1 }); this.aimRing.mat.uniforms.uA.value = 0.5; } const v = this.foes[D.target]; this.aimRing.mat.uniforms.uMap.value = this.e.tex.glyph[f.el]; this.aimRing.mat.uniforms.uC.value.set(HUE[f.el].c).multiplyScalar(1.1); if (v) this.aimRing.mesh.position.set(v.b.pos.x, this.C.y + 0.09, v.b.pos.z); this.aimRing.mesh.scale.setScalar(f.r * 1.7); } else if (this.aimRing) { void this.aimRing(0.2); this.aimRing = null; }
  }
  yawTo(a: { x: number; z: number }, b: { x: number; z: number }) { return Math.atan2(b.x - a.x, b.z - a.z); }
  turn(a: number, b: number, r: number, dt: number) { const w = ((((b - a + Math.PI) % PI2) + PI2) % PI2) - Math.PI; return a + w * (1 - Math.exp(-dt * r)); }
  /** 姿态：先用短促动作，否则趋向常态 */
  private posing(v: Vis, want: Partial<Pose>, dt: number, r = 9) { let w: Partial<Pose> = want; const a = v.acts[0]; if (a) { w = { ...REST, ...a.p }; r = a.r; a.t -= dt; if (a.t <= 0) v.acts.shift(); } const p = v.b.pose; for (const k of Object.keys(REST) as (keyof Pose)[]) if (k !== 'y') p[k] = damp(p[k], w[k] ?? 0, r, dt); }
  private foeFrame(v: Vis, u: FoeU, i: number, dt: number, t: number, slow: number) {
    const b = v.b; if (!v.hold) {
      let x = u.x, z = u.z, y = v.y; const c = u.cast;
      // 扑砸：落地前先腾空
      if (c && c.mv.k === 'circle') { const L = 0.34, k = clamp(1 - c.t / L); if (k > 0) { const d = Math.hypot(c.tx - u.x, c.tz - u.z), l = c.key === 'slam' ? 1 : Math.max(0, d - u.r - 0.5) / Math.max(d, 0.01), q = ease.io(k); x = lerp(u.x, u.x + (c.tx - u.x) * l, q); z = lerp(u.z, u.z + (c.tz - u.z) * l, q); y += Math.sin(k * Math.PI) * (c.key === 'slam' ? 2.6 : 1.1); } }
      const g = this.g(V(x, 0, z)), r = c || u.rush ? 40 : 14; b.pos.set(damp(b.pos.x, g.x, r, dt), g.y, damp(b.pos.z, g.z, r, dt)); b.yaw = this.turn(b.yaw, u.rush?.yaw ?? c?.yaw ?? u.yaw, 10, dt * slow); this.last.set(i, b.pos.clone()); let w: Partial<Pose> = {};
      if (u.spent) w = { crouch: 1, headP: 0.6, pitch: 0.08 }; else if (u.brk > 0) w = { crouch: 0.8, headP: 0.5, roll: Math.sin(t * 3) * 0.12, headY: Math.sin(t * 2.2) * 0.4 }; else if (u.stun > 0) w = { crouch: 0.3, headY: Math.sin(t * 7) * 0.5, roll: Math.sin(t * 5) * 0.08 };
      else if (c) w = winding(c.mv.k, 1 - c.t / c.T, t); else if (u.beam > 0) w = { jaw: 1, crouch: 0.3, headP: 0.05, glow: 1 }; else if (u.rush) w = { headP: 0.55, pitch: 0.12, crouch: 0.2 }; this.posing(v, w, dt * slow, c ? 7 : 10); b.pose.y = y; if (u.dead) b.pose.y = 0;
    } b.update(dt * slow, t);
  }
  private markFrame() {
    const live = new Set<number>(); for (const z of this.duel.zones) { live.add(z.id); let m = this.marks.get(z.id); if (z.live > 0) { if (m) m.m.uniforms.uA.value = 0.35; } if (!m) { m = this.e.mark(z.k, z.r, z.w, 0xd0452c, z.soft); this.marks.set(z.id, m); } m.e.position.set(z.x, groundH(z.x, z.z) + 0.075 + (z.id % 7) * 0.004, z.z); m.e.rotation.y = z.yaw; m.m.uniforms.uK.value = clamp(1 - z.t / z.T); }
    for (const [id, m] of this.marks) if (!live.has(id)) { m.end(); this.marks.delete(id); }
  }
  private shotFrame() { for (const s of this.duel.shots) { const v = this.shotsV.get(s.id); if (v) { const y = groundH(s.x, s.z) + v.y; v.o.position.set(s.x, y, s.z); } } }
  private status() {
    const { fx } = this.e; this.duel.foes.forEach((u, i) => { const v = this.foes[i]; if (!v || u.dead) return; const c = v.b.center, s = v.b.h * 0.4;
      if (u.burn > 0) fx.emit(2, { tex: P.flame, at: spread(c.clone().add(V(0, -s * 0.4, 0)), s, s), vel: () => V(0, rnd(0.8, 1.8), 0), life: [0.3, 0.6], size: [0.25, 0.55], grow: 0.4, col: 0xffc070, col1: HUE[1].c, bright: 1.3, add: 0.75 }); if (u.slow > 0) fx.emit(1, { tex: P.smoke, at: spread(v.b.pos, u.r, 0.2), vel: () => V(0, 0.4, 0), life: [0.6, 1.1], size: [0.4, 0.8], grow: 1.6, col: 0xa8cfe0, alpha: 0.3 });
      if ((u.brk > 0 || u.stun > 0) && !u.spent) for (let k = 0; k < 3; k++) { const a = this.dizzy * 4 + k * 2.09; fx.emit(1, { tex: P.glint, at: v.b.pos.clone().add(V(Math.sin(a) * 0.55 * u.r, v.b.h + 0.25, Math.cos(a) * 0.55 * u.r)), life: [0.22, 0.32], size: [0.3, 0.42], col: 0xf6d98a, bright: 1.6, add: 1 }); }
      if (u.tame && u.brk > 0 && u.hp <= u.max * SEAL_AT) this.e.glints(c, 2, 0xffe6a0, s * 1.4, 1.2);
      if (u.echo) fx.emit(1, { tex: P.ink, at: spread(c, s, s), vel: () => V(rnd(0.3), rnd(0.4, 1), rnd(0.3)), life: [0.6, 1.2], size: [0.2, 0.6], grow: 1.6, col: 0x1c2024, alpha: 0.5 }); });
  }

  // ---------- 飞剑 ----------
  private home(t: number) { return V(0.62, 1.62 + Math.sin(t * 1.6) * 0.07, -0.72).applyAxisAngle(Y, this.hero.yaw).add(this.pos); }
  /** 占用飞剑，返回归还函数。招式结束后飞剑自行飞回 */
  grab() { this.blade.busy++; this.blade.trail?.(); this.blade.trail = null; let done = false; return () => { if (done) return; done = true; this.blade.busy--; this.blade.p.copy(this.hero.sword.position); this.blade.idle = 9; }; }
  private swordFrame(dt: number, t: number) {
    const s = this.hero.sword, b = this.blade; if (b.busy) return; b.idle += dt; if (b.idle < 1.5) { s.position.copy(b.p); tipTo(s, b.d); return; }
    const to = this.home(t); b.p.lerp(to, 1 - Math.exp(-dt * 7)); s.position.copy(b.p); b.d.lerp(V(Math.sin(this.hero.yaw) * 0.5, -1, Math.cos(this.hero.yaw) * 0.5).normalize(), 1 - Math.exp(-dt * 6)); tipTo(s, b.d); if (b.p.distanceTo(to) < 0.6) { b.trail?.(); b.trail = null; }
  }
  private hue3() { const el = SWORDS[this.duel.set.sword].el; return { el, ...HUE[el] }; }
  private slash(n: number, to: number, near: boolean) {
    const b = this.blade, v = this.foes[to]; if (!v || b.busy) return; const h = this.hue3(), { e, hero } = this, c = v.b.center, d = c.clone().sub(this.pos).setY(0).normalize(), sd = V(d.z, 0, -d.x); this.faceT = 0.4; b.idle = 0; b.trail ??= e.ribbon(() => b.p.clone().addScaledVector(b.d, 0.5), h.el === 2 ? 0.26 : 0.15, h.c, { hi: h.hi, n: 24, bright: 1.6 }); const moving = this.vel.lengthSq() > 1;
    if (near) { // 近身：执剑连斩
      hero.play(['1H_Melee_Attack_Slice_Diagonal', '1H_Melee_Attack_Slice_Horizontal', '1H_Melee_Attack_Chop'][n], n === 2 ? 2.1 : 2.5, moving); const s = n === 1 ? -1 : 1, roll = [0.55, -0.35, 1.45][n], at = this.pos.clone().add(V(0, 1.05, 0)); sfx.sword();
      void wait(0.1).then(() => { if (this.active) void e.slash(at.clone().addScaledVector(d, 0.9), d, n === 2 ? 2.5 : 2.1, h.c, { hi: h.hi, roll, d: 0.3, arc: n === 2 ? 3 : 3.6, bright: 1.7 }); if (n === 2) void e.slash(at.clone().addScaledVector(d, 1.1), d, 2.9, h.c, { hi: 0xffffff, roll: roll + 0.35, d: 0.36, wid: 0.2, bright: 1.4 }); });
      void tw(0.34, (k) => { if (b.busy) return; const a = n === 2 ? 0 : s * lerp(1.9, -1.9, k), y = n === 2 ? lerp(2.4, 0.4, k) : 1.1 + s * lerp(0.5, -0.4, k); b.idle = 0; b.d.copy(d).applyAxisAngle(Y, a); if (n === 2) b.d.y = lerp(1.2, -0.5, k); b.d.normalize(); b.p.copy(this.pos).addScaledVector(b.d, 0.75).setY(this.pos.y + y); }, ease.io).then(() => { b.idle = 1.1; }); return;
    }
    // 御剑：剑指一引，飞剑穿身而过，在敌侧盘旋待发
    if (!moving && this.duel.hero.dash <= 0) hero.play(n === 2 ? 'Throw' : '1H_Melee_Attack_Stab', 2.2, true); sfx.whoosh(1.7); const a = b.p.clone(), side = n === 1 ? -1 : 1, out = c.clone().addScaledVector(d, 1.5).addScaledVector(sd, side * 1.3).add(V(0, 0.5, 0)), m = a.clone().lerp(c, 0.5).addScaledVector(sd, side * 2.2).add(V(0, 0.9, 0)), pv = a.clone();
    void tw(0.3, (k) => { if (b.busy) return; b.idle = 0; const q = bez(a, m, v.b.center, k); if (q.distanceToSquared(pv) > 1e-5) b.d.copy(q).sub(pv).normalize(); pv.copy(q); b.p.copy(q); }, ease.in).then(() => { const p0 = b.p.clone(); return tw(0.26, (k) => { if (b.busy) return; b.idle = 0; const q = bez(p0, p0.clone().addScaledVector(d, 1.2), out, k); if (q.distanceToSquared(pv) > 1e-5) b.d.copy(q).sub(pv).normalize(); pv.copy(q); b.p.copy(q); }, ease.out); }).then(() => { b.idle = 0.6; });
    if (n === 2) for (const s of [-1, 1]) this.ghost(s, d, sd, v);
  }
  /** 第三击分化剑影 */
  private ghost(s: number, d: THREE.Vector3, sd: THREE.Vector3, v: Vis) { const h = this.hue3(), g = this.hero.sword.clone(); g.traverse((o) => { if (o instanceof THREE.Mesh) o.castShadow = false; }); const a = v.b.center.addScaledVector(d, -2.6).addScaledVector(sd, s * 3).add(V(0, 2.2, 0)), last = a.clone(); this.e.scene.add(g); g.position.copy(a); g.scale.setScalar(0.9); const rb = this.e.ribbon(() => g.position, 0.12, h.c, { hi: h.hi, n: 16 }); void tw(0.3, (k) => { const q = a.clone().lerp(v.b.center.addScaledVector(d, 0.6), k); if (k > 0.02) tipTo(g, q.clone().sub(last)); else tipTo(g, v.b.center.sub(a)); last.copy(q); g.position.copy(q); }, ease.in).then(() => { rb(); this.e.scene.remove(g); this.e.sparks(last, 6, h.c, 6, { hi: h.hi }); }); }
  /** 主角朝向：出招时面敌，其余随脚步 */
  face(dt: number, walk: number, idle: boolean): number { this.faceT -= dt; const f = this.duel.aim(), v = this.foes[this.duel.target]; return f && v && (this.faceT > 0 || idle) && !this.ending ? this.yawTo(this.pos, v.b.pos) : walk; }

  /** 镜头焦点：偏向主角，略带敌人；慢慢转到主角身后 */
  focus(dt: number, out: THREE.Vector3) {
    out.copy(this.pos); const v = this.foes[this.duel.target]; if (!v) return out; out.lerp(v.b.pos, 0.36); out.y = lerp(this.pos.y, this.C.y, 0.5); this.yawHold -= dt;
    if (this.yawHold <= 0 && !this.ending) { const d = v.b.pos.distanceTo(this.pos); if (d > 2.2) { /* 停在侧后方，主角不挡敌人 */ const w = ((((this.yawTo(v.b.pos, this.pos) + this.side * 0.72 - this.view.yaw + Math.PI) % PI2) + PI2) % PI2) - Math.PI, x = Math.sign(w) * Math.max(0, Math.abs(w) - 0.2); this.view.yaw += clamp(x, -1.4, 1.4) * Math.min(1, dt * 0.9); } } return out;
  }
  /** 大招的短推镜：不切断操作，稍后自己松开。总是站远些、偏在侧面，不让主角的背影挡住敌人 */
  push(p: THREE.Vector3, l: THREE.Vector3, d: number, fov = 46, k = 5) {
    const o = p.clone().sub(this.pos).setY(0), v = this.foes[this.duel.target], L = Math.max(8.8, o.length()); if (v && o.lengthSq() > 0.01) { const F = v.b.pos.clone().sub(this.pos).setY(0); if (F.lengthSq() < 0.01) F.set(0, 0, 1); F.normalize(); const S = V(F.z, 0, -F.x), s = o.dot(S), lat = Math.max(Math.abs(s) * (L / o.length()), L * 0.62) * (s < 0 ? -1 : 1), y = p.y - this.pos.y; p.copy(this.pos).addScaledVector(S, lat).addScaledVector(F, (o.dot(F) < 0 ? -1 : 1) * Math.sqrt(Math.max(0, L * L - lat * lat))).setY(this.pos.y + y * Math.min(1.35, L / o.length())); }
    p.y = Math.max(p.y, groundH(p.x, p.z) + 0.6); this.view.to(p, l, fov, k); void wait(d).then(() => { if (!this.ending) this.view.release(); }); }

  // ---------- 事件 ----------
  private spot(i: number) { return this.foes[i]?.b.pos ?? this.last.get(i) ?? this.C; }
  private on(ev: Ev) {
    const { e, view, hero } = this, D = this.duel;
    switch (ev.t) {
      case 'spawn': { const n = this.duel.foes.length; for (let i = this.foes.length; i < n; i++) { const u = D.foes[i], b = this.take(u.id), v = this.vis(b), p = this.g(V(u.x, 0, u.z)); if (u.id === 'hundun') (b as Beast & { setEl?: (el: El) => void }).setEl?.(u.el); b.place(p, u.yaw); b.show(true); this.foes[i] = v; b.onStep = (q) => { this.env.press(q.x, q.z, u.r, 0.9); if (u.boss) { this.view.shake(0.03); e.dust(q, 2, 0.4); } }; if (ev.wave || u.mob || u.echo) { b.dissolve(0.99); void tw(0.7, (k) => b.dissolve(Math.max(u.echo ? 0.2 : 0, 0.99 * (1 - k)))); e.dust(p, 8, 0.7); void e.ring(p.clone().add(V(0, 0.1, 0)), 1.6 * u.r, HUE[u.el].c, 0.5, { hi: HUE[u.el].hi }); } else { this.act(v, { rear: 0.9, jaw: 1, headP: -0.25, glow: 0.8 }, 0.7, 9); this.cry(u); if (u.boss) { view.shake(0.3); for (let k = 0; k < 4; k++) void wait(0.15 + k * 0.13).then(() => e.ring(b.center.add(V(0, 0.4, 0)), 6, 0xe8dcb8, 0.6, { flat: false, bright: 0.8 })); } } } break; }
      case 'slash': this.slash(ev.n, ev.to, ev.near); break;
      case 'bite': this.bite(ev.pet, ev.to); break;
      case 'hit': { const v = this.foes[ev.to]; if (!v) break; const h = HUE[ev.el], c = v.b.center.add(V(rnd(0.25), rnd(0.25), rnd(0.25))); if (ev.src === 'burn') { v.b.tintGlow(h.c, 0.25); this.hud.pop(c, String(ev.dmg), 'burn'); break; }
        const k = clamp(ev.m / 2.2, 0.18, 1.6); v.b.struck(ev.src === 'pet' ? c.clone().add(V(rnd(1), 0, rnd(1))) : this.pos, h.hi, 0.12 + k * 0.17); if (ev.m >= 1.1) { e.impact(c, ev.el, 0.6 + k * 0.7); this.burstEl(c, ev.el, Math.round(10 + k * 14), 4 + k * 2); sfx.hit(0.5 + k * 0.4); if (ev.m >= 2) hitstop(0.05 + k * 0.03); if (!v.acts.length) this.act(v, { rear: 0.4 * k, headP: -0.3 }, 0.09, 30); } else { e.sparks(c, 5, h.c, 5.5, { hi: h.hi }); e.fx.emit(1, { tex: P.glint, at: c, life: [0.14, 0.24], size: [0.5, 0.9], col: h.hi, bright: 1.8, add: 1, spin: 3 }); if (ev.src === 'sword') { sfx.hit(0.28); view.shake(0.03); } }
        this.hud.pop(c.add(V(0, v.b.h * 0.3, 0)), String(ev.dmg), `${ev.ke ? 'ke' : ''} e${ev.el} ${ev.m >= 1.1 ? 'big' : ev.src === 'skill' ? '' : 'sm'}`); break; }
      case 'cast': this.cast(ev); break;
      case 'wheel': void wheel(this); break;
      case 'break': { const v = this.foes[ev.foe], u = D.foes[ev.foe], c = v.b.center; sfx.break(); hitstop(0.12); view.shake(0.35); view.wave(c, 1); view.blur(c, 0.5); void e.ring(c, 3.4 * u.r, 0xf0dca0, 0.5, { flat: false, hi: 0xffffff }); e.fx.emit(34, { tex: P.shard, at: spread(c, u.r * 0.7, u.r * 0.7), vel: burst([3, 8], 1.6), life: [0.6, 1.2], size: [0.12, 0.34], col: 0xf0dca0, col1: 0xb8934a, bright: 1.2, add: 0.35, grav: 9, spin: 9 }); this.hud.pop(c.add(V(0, v.b.h * 0.5, 0)), '破防', 'word'); break; }
      case 'recover': case 'phase': { const v = this.foes[ev.foe], u = D.foes[ev.foe]; this.act(v, { rear: 1, jaw: 1, headP: -0.35, glow: 1, wing: 1 }, 0.6, 9); this.cry(u); void e.ring(v.b.center, 4 * u.r, HUE[u.el].c, 0.6, { flat: false, hi: HUE[u.el].hi }); if (ev.t === 'phase') { view.shake(0.5); view.wave(v.b.center, 1.2); void e.pillar(v.b.pos, 1.6 * u.r, 7, HUE[u.el].c, 1.1, { hi: HUE[u.el].hi }); this.hud.pop(v.b.center.add(V(0, v.b.h * 0.6, 0)), ev.n === 2 ? '狂暴' : '震怒', 'word'); } break; }
      case 'turn': { const v = this.foes[ev.foe], h = HUE[ev.el]; (v.b as Beast & { setEl?: (el: El) => void }).setEl?.(ev.el); v.b.tintGlow(h.hi, 1); this.bloom(ev.el, v.b.pos, 3.2, 1.2); void e.pillar(v.b.pos, 2.4, 8, h.c, 1, { hi: h.hi }); sfx.bell(ev.el); this.hud.pop(v.b.center.add(V(0, 1.6, 0)), `化${'木火土金水'[ev.el]}`, 'word'); break; }
      case 'yield': { const v = this.foes[ev.foe]; sfx.bell(3); void e.ring(v.b.pos.clone().add(V(0, 0.12, 0)), 2.6, 0xf0dca0, 0.7, { hi: 0xffffff }); view.shake(0.15); break; }
      case 'wind': { const u = D.foes[ev.foe], v = this.foes[ev.foe]; if (u.cast) omen(this, v, u, ev.key); if (MOVES[ev.key].big) { this.cry(u); e.gather(v.b.center, 20, HUE[u.el].hi, 2.2 * u.r, 0.8); } else if (u.boss || !u.mob) sfx.whoosh(0.7); break; }
      case 'land': landing(this, this.foes[ev.foe], D.foes[ev.foe], ev.key, ev.zones, ev.yaw); break;
      case 'zone': this.bloom(ev.zone.el, V(ev.zone.x, 0, ev.zone.z), ev.zone.r * 0.85, 0.55); sfx.thud(0.6); break;
      case 'shot': this.shoot(ev.shot); break;
      case 'pop': { const s = this.shotsV.get(ev.shot.id); if (s) { s.end(); if (ev.hit) this.burstEl(s.o.position.clone(), ev.shot.el, 10, 3.4); else this.burstEl(s.o.position.clone(), ev.shot.el, 3, 1.6); s.o.end(); this.shotsV.delete(ev.shot.id); } break; }
      case 'hurt': { const h = HUE[ev.el]; if (ev.who === HERO) { const c = this.pos.clone().add(V(0, 1, 0)); hero.play(ev.m > 1.4 ? 'Hit_B' : 'Hit_A', 1.5, this.vel.lengthSq() > 1); e.impact(c, ev.el, 0.7 + ev.m * 0.2); this.burstEl(c, ev.el, 10); view.shake(0.18 + ev.m * 0.08); sfx.hit(0.8); this.hud.pop(c.add(V(0, 0.7, 0)), `${ev.dmg}`, 'hurt'); } else { const b = this.pets[ev.who].b; b.struck(this.spot(ev.foe), h.hi, 0.6); this.burstEl(b.center, ev.el, 6); this.act(this.pets[ev.who], { crouch: 0.4, headP: 0.3 }, 0.14); this.hud.pop(b.center.add(V(0, 0.5, 0)), `${ev.dmg}`, 'hurt sm'); } break; }
      case 'block': { const c = this.pos.clone().add(V(0, 1, 0)); void e.ring(c, 1.8, 0xf0dca0, 0.4, { flat: false, hi: 0xffffff }); e.sparks(c, 12, 0xf0dca0, 6); sfx.metal(); this.hud.pop(c.add(V(0, 0.7, 0)), '挡住了', 'word sm'); break; }
      case 'dash': this.dash(); break;
      case 'evade': { const c = this.pos.clone().add(V(0, 1, 0)), u = view.grade.uniforms; sfx.evade(); void tw(0.12, (k) => { u.uInk.value = 0.55 * k; }).then(() => wait(0.55)).then(() => tw(0.35, (k) => { u.uInk.value = 0.55 * (1 - k); })); view.wave(c, 0.9); void e.ring(c, 3, 0xd8eef4, 0.6, { flat: false, hi: 0xffffff }); e.fx.emit(16, { tex: P.feather, at: c, vel: burst([1, 3.6], 1.4), life: [0.8, 1.6], size: [0.14, 0.3], col: 0xf2f6f4, bright: 1.1, add: 0.3, spin: 4, drag: 1.6, turb: 4 }); this.hud.pop(c.add(V(0, 0.8, 0)), '完美闪避', 'word'); break; }
      case 'cheat': { const c = this.pos.clone(); void e.pillar(c, 1.4, 6, 0xf0dca0, 1.2, { hi: 0xffffff }); view.flash(0xfff2cc, 0.5); sfx.heal(); this.hud.pop(c.add(V(0, 1.9, 0)), '撑住了', 'word'); break; }
      case 'down': { const b = this.pets[ev.pet].b; this.burstEl(b.center, b.el, 16); sfx.note(b.el, 0.5); void tw(0.5, (k) => b.dissolve(k)); break; }
      case 'back': { const b = this.pets[ev.pet].b, u = D.pets[ev.pet]; b.place(this.g(V(u.x, 0, u.z)), u.yaw); b.show(true); b.dissolve(0); this.appear(b); break; }
      case 'heal': if (ev.n > 0) { const c = this.pos.clone().add(V(0, 0.4, 0)); e.glints(c.clone().add(V(0, 0.6, 0)), 14, 0xcfe8a8, 0.6, 1.6); void e.ring(c, 1.5, 0xa8d08a, 0.6, { hi: 0xf2ffd8 }); if (ev.n > D.hero.max * 0.05) { sfx.heal(); this.hud.pop(c.add(V(0, 1.5, 0)), `+${ev.n}`, 'heal'); } } break;
      case 'shield': sfx.bell(2); void e.ring(this.pos.clone().add(V(0, 1, 0)), 1.8, 0xf0dca0, 0.5, { flat: false, hi: 0xffffff }); break;
      case 'die': this.fall(ev.foe); break;
      case 'over': this.ending = true; break;
    }
  }
  /** 敌人开口：各有其声 */
  cry(u: FoeU) { if (u.boss || u.echo) sfx.roar(); else if (u.id === 'dangkang') sfx.squeal(); else { sfx.note(u.el, 2); void wait(0.12).then(() => sfx.note(u.el, 3)); } }
  private dash() { const { e, hero } = this, h = this.hue3(), c = () => this.pos.clone().add(V(0, 0.95, 0)); sfx.dash(); hero.play('Dodge_Forward', 1.5); const rb = [e.ribbon(c, 0.42, 0xd6eef0, { hi: 0xffffff, n: 22, bright: 0.9 }), e.ribbon(() => c().add(V(0, -0.6, 0)), 0.2, h.c, { hi: h.hi, n: 22 })]; e.dust(this.pos, 7, 0.4, 0xe8efe8); void e.ring(this.pos.clone().add(V(0, 0.1, 0)), 1.5, 0xe8f4f0, 0.35); void wait(0.32).then(() => rb.forEach((f) => f())); e.fx.emit(10, { tex: P.smoke, at: spread(this.pos.clone().add(V(0, 0.2, 0)), 0.4, 0.15), vel: () => V(rnd(1), rnd(0.2, 0.8), rnd(1)), life: [0.4, 0.8], size: [0.3, 0.6], grow: 2, col: 0xf4f8f4, alpha: 0.5, drag: 2 }); }
  private bite(i: number, to: number) {
    const v = this.pets[i], f = this.foes[to]; if (!v || !f || v.hold) return; const b = v.b, d = f.b.pos.clone().sub(b.pos).setY(0), L = d.length(), h = HUE[b.el]; d.normalize(); const el = b.el, id = this.duel.pets[i].id, atk = { bifang: 1, wenyao: 1, jiuwei: 1 }[id];
    if (atk) { this.act(v, { rear: 0.4, wing: 0.9, headP: -0.3 }, 0.12, 26); this.act(v, { headP: 0.35, jaw: 1 }, 0.14, 30); void wait(0.08).then(() => this.bolt(el, b.mouth, () => f.b.center, 0.34, { r: 0.13, arc: 0.3, side: i % 2 ? 0.5 : -0.5 })); sfx.whoosh(1.9); return; }
    this.act(v, { crouch: 0.4, headP: -0.3 }, 0.08, 30); this.act(v, { headP: 0.6, jaw: 1, pitch: 0.1 }, 0.2, 30); this.lunge(v, d, Math.max(0.5, L - this.duel.foes[to].r * 0.75), 0.55); void wait(0.24).then(() => { if (!this.active) return; const c = f.b.center; for (const s of [-1, 1]) void this.e.slash(c, d, 1.0, h.c, { hi: h.hi, roll: s * 0.8, d: 0.22, arc: 2.2 }); });
  }
  private shoot(s: Shot) { const h = HUE[s.el], y = 0.85, o = this.e.orb(V(s.x, groundH(s.x, s.z) + y, s.z), 0.3, h.c, { hi: h.hi, bright: 1.7, add: 0.45 }), end = this.e.ribbon(() => o.position, 0.24, h.c, { hi: h.hi, n: 16 }); o.scale.set(0.24, 0.24, 0.42); o.rotation.y = Math.atan2(s.vx, s.vz); this.shotsV.set(s.id, { o, end, y }); if (Math.random() < 0.5) sfx.whoosh(1.4); }
  private fall(i: number) {
    const v = this.foes[i], u = this.duel.foes[i], { e, view } = this, c = v.b.center, h = HUE[u.el], last = !this.duel.alive.length; sfx.boom(); if (u.boss || last) { hitstop(0.16); view.shake(0.5); view.blur(c, 0.9); view.flash(0xffffff, 0.45); } void e.ring(v.b.pos.clone().add(V(0, 0.12, 0)), 3.4 * u.r, h.c, 0.6, { hi: h.hi }); if (u.boss) { void e.pillar(v.b.pos, 2.6, 10, 0xd2e2ea, 1.5, { hi: 0xffffff }); this.hud.pop(c.clone().add(V(0, 1, 0)), '斩', 'huge'); const q = view.grade.uniforms; void tw(0.04, (k) => { q.uInk.value = -k; }).then(() => wait(0.12)).then(() => tw(0.2, (k) => { q.uInk.value = k - 1; })); const sp = clock.scale; clock.scale = sp * 0.4; void wait(0.35).then(() => { clock.scale = sp; }); }
    v.hold = true; this.act(v, { crouch: 1, headP: 0.6 }, 9, 12); let n = 0; const D = u.boss ? 1.9 : 0.8; void tw(D, (k) => { this.posing(v, {}, 1 / 60); v.b.dissolve(Math.max(u.echo ? 0.2 : 0, k)); if (++n % 2) { e.fx.emit(u.boss ? 4 : 2, { tex: Math.random() < 0.4 ? P.ink : P.smoke, at: spread(c, u.r, v.b.mid), vel: () => V(rnd(0.5), rnd(0.7, 2), rnd(0.5)), life: [0.8, 1.7], size: [0.3, 1.0], grow: 1.8, col: 0x22282c, alpha: 0.55, turb: 3, spin: 1 }); e.fx.emit(u.boss ? 3 : 1, { tex: P.dot, at: spread(c, u.r, v.b.mid), vel: burst([0.4, 1.6], 1), life: [0.8, 1.5], size: [0.07, 0.16], col: h.hi, bright: 1.9, add: 1, pull: { to: this.pos.clone().add(V(0, 1.1, 0)), k: 16 }, drag: 0.8 }); } }, ease.lin).then(() => v.b.show(false));
  }

  // ---------- 我方出招 ----------
  private cast(ev: Extract<Ev, { t: 'cast' }>) {
    const { e, view, hero } = this, D = this.duel, s = D.slots[ev.slot], sk = ev.skill, h = HUE[sk.el], v = s.pet >= 0 ? this.pets[s.pet] : null, t0 = this.T, f0 = this.foes[ev.to]; this.faceT = 0.7; const fp = f0.b.pos.clone(), F = fp.clone().sub(this.pos).setY(0); if (F.lengthSq() < 0.01) F.set(Math.sin(hero.yaw), 0, Math.cos(hero.yaw)); F.normalize();
    const cx: Cx = { A: this, e, view, hero, sk, el: sk.el, h, B: clamp(D.foes[ev.to].r / 0.75, 0.9, 1.7), to: ev.to, v, F, S: V(F.z, 0, -F.x), hp: this.pos.clone(), tp: () => { const q = this.last.get(ev.to) ?? fp; return this.g(q); }, tc: () => { const b = this.foes[ev.to]?.b; return b && b.root.visible ? b.center : this.g(this.last.get(ev.to) ?? fp, 1); }, till: (t) => wait(Math.max(0, t - (this.T - t0))) };
    const at = v ? v.b.pos : this.pos, ci = e.circle(at.clone().add(V(0, 0.1, 0)), v ? 1.5 : 1.35, e.tex.qi[sk.el], h.c, { hi: h.hi, spin: 1.8 }); void wait(0.7).then(() => ci(0.35)); void e.ring(at.clone().add(V(0, 0.12, 0)), 2, h.c, 0.45, { hi: h.hi }); view.glow(at.clone().add(V(0, 1, 0)), h.c, 10); sfx.link(sk.el, ev.chain);
    if (ev.chain > 1) { // 相生：五色之气绕身一匝，注入招中
      const q = HUE[((sk.el + 4) % 5) as El], c = at.clone().add(V(0, 0.9, 0)); let a = Math.random() * 6; const o = e.orb(c, 0.13, q.c, { hi: q.hi, bright: 1.9 }), rb = e.ribbon(() => o.position, 0.18, q.c, { hi: h.hi, n: 30 }); void tw(0.5, (k) => { a += 0.24; const r = 1.5 * (1 - k * 0.75); o.position.set(at.x + Math.sin(a) * r, at.y + 0.3 + k * 1.3, at.z + Math.cos(a) * r); }, ease.lin).then(() => { rb(); o.end(); e.glints(o.position.clone(), 8, h.hi, 0.3); }); }
    if (s.kind === 'sword') hero.play('Spellcast_Raise', 1.5); else if (s.kind === 'bao') hero.play('Spellcast_Shoot', 1.7, this.vel.lengthSq() > 1); const run = (v ? SPIRITS : ARTS)[sk.id]; void run?.(cx);
  }
  /** 收场时灵兽退到主角身侧 s 一边，不挡镜头 */
  aside(s: THREE.Vector3, F: THREE.Vector3) { this.pets.forEach((v, i) => { v.hold = false; const u = this.duel.pets[i], p = this.pos.clone().addScaledVector(s, 1.5 + i * 1.25).addScaledVector(F, -0.5 - (i % 2) * 0.7); u.x = p.x; u.z = p.z; }); }
  /** 封灵：葫芦收影。演完才算收场 */
  async seal(i: number) { const v = this.foes[i]; v.hold = true; await sealing(this, v); }
  zones(): Zone[] { return this.duel.zones; }
  get busy() { return this.blade.busy > 0; }
  smooth = smooth;
}
