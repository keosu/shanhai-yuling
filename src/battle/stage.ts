import * as THREE from 'three';
import { Battle, El, Ev, Kind, sheng } from '../core/battle';
import { clock, ease, hitstop, tw, wait } from '../core/anim';
import { clamp, lerp } from '../core/noise';
import { Effects, HUE } from '../fx/effects';
import { P, burst, rnd, spread } from '../fx/particles';
import { sfx } from '../fx/audio';
import { REST, V, type Beast, type Pose } from '../beasts/kit';
import type { Wenyao } from '../beasts/wenyao';
import type { loadHero } from '../characters/hero';
import type { Interact } from '../world/interact';
import type { View } from '../render/view';
import { tint } from '../render/geo';
import { groundH } from '../world/layout';
import { ALLY, FOE } from './moves';

export type Hero = Awaited<ReturnType<typeof loadHero>>;
export interface Hud { sync(e: Ev): void; pop(at: THREE.Vector3, text: string, cls: string): void }
export const Y = V(0, 1, 0);

/** 战场：站位、镜头、五行阵、护甲与状态，以及事件到演出的调度。 */
export class Stage {
  C = V(0, 0, 0); f = V(0.93, 0, -0.37).normalize(); s = V(0.37, 0, 0.93).normalize(); R = 5.6; big = 1; units: Beast[] = []; foe!: Beast; battle!: Battle; home = new Map<Beast, { p: THREE.Vector3; yaw: number }>();
  active = false; private off: (() => void)[] = []; private plates: THREE.Mesh[] = []; private plateSpin = 0; private glyphs: ReturnType<Effects['circle']>[] = []; qi: El | null = null; private shields = new Map<number, () => void>(); burn = false; charge = false; dizzy = false; veiled: number | null = null; heroPos = V(0, 0, 0); private acc = 0;
  constructor(public e: Effects, public view: View, public env: Interact, public hero: Hero, public hud: Hud, private beasts: Record<string, Beast>) {}
  g(p: THREE.Vector3) { return V(p.x, groundH(p.x, p.z), p.z); }
  at(f: number, s: number, up = 0) { const p = this.C.clone().addScaledVector(this.f, f).addScaledVector(this.s, s); p.y = groundH(p.x, p.z) + up; return p; }
  yawTo(a: THREE.Vector3, b: THREE.Vector3) { return Math.atan2(b.x - a.x, b.z - a.z); }

  // ---------- 镜头 ----------
  cam(p: THREE.Vector3, l: THREE.Vector3, fov = 42, k = 3.2, cut = false) { p.y = Math.max(p.y, groundH(p.x, p.z) + 0.5); this.view.to(p, l, fov, k, cut); }
  /** 全景：长焦远置，近处的灵兽不至于撑满画面 */
  camHome(k = 2.6, cut = false) { const b = this.big; this.cam(this.C.clone().add(V(0.2, 8.6 + (b - 1) * 2, 20.4 + (b - 1) * 3.4)), this.C.clone().add(V(-0.7, -0.9 + b * 0.35, 0)), 35, k, cut); }
  /** 本命招式只在全景里略推近；神通切到正面中景 */
  camCast(u: Beast, big = false) { const p = u.pos, b = this.big; if (big) { const i = this.units.indexOf(u); this.cam(p.clone().addScaledVector(this.f, [3.2, 5.9, 3.2][i]).addScaledVector(this.s, [4.6, 0.7, -4.6][i]).add(V(0, 2.0, 0)), p.clone().add(V(0, u.mid + 0.35, 0)), 40, 3, true); } else this.cam(this.C.clone().add(V(-0.4, 7.6 + (b - 1) * 2, 18.2 + (b - 1) * 3.2)), this.C.clone().lerp(p, 0.25).add(V(-0.2, 0.2, 0)), 35, 3.6); }
  camFoe(k = 5, near = 1) { const b = (this.big + 1) / 2, p = this.foe.pos; this.cam(p.clone().addScaledVector(this.f, -5.6 * b * near).addScaledVector(this.s, 7.8 * b * near).add(V(0, 3.2 * b, 0)), p.clone().add(V(0, this.foe.mid * 0.8, 0)), 40, k); }
  camAlly(i: number, k = 5) { const p = this.units[i].pos, [a, b, c] = i === 1 ? [3.4, 7.4, 4.2] : [2.8, 7.6, 3.4]; this.cam(p.clone().addScaledVector(this.f, a).addScaledVector(this.s, b).add(V(0, c, 0)), p.clone().add(V(0, 0.8, 0)), 40, k); }

  /** 神通出手时天色一沉，光效才压得住；返回复原函数 */
  dusk(n = 0.62) { const v = this.view, a = v.nightTo; v.nightTo = Math.max(a, n); return () => { v.nightTo = a; }; }

  // ---------- 动作 ----------
  pose(b: Beast, to: Partial<Pose>, d = 0.25, e = ease.io) { const from = { ...b.pose }, ks = Object.keys(to) as (keyof Pose)[]; return tw(d, (k) => { for (const n of ks) b.pose[n] = lerp(from[n], to[n]!, k); }, e); }
  rest(b: Beast, d = 0.35) { return this.pose(b, REST, d); }
  move(b: Beast, to: THREE.Vector3, d: number, o: { e?: (k: number) => number; arc?: number; face?: boolean } = {}) { const a = b.pos.clone(), y0 = b.pose.y; if (o.face !== false && a.distanceTo(to) > 0.3) void this.turn(b, this.yawTo(a, to), Math.min(0.16, d * 0.4)); return tw(d, (k) => { b.pos.lerpVectors(a, to, k); if (o.arc) b.pose.y = y0 * (1 - k) + Math.sin(k * Math.PI) * o.arc; }, o.e ?? ease.io); }
  turn(b: Beast, yaw: number, d = 0.2) { const a = b.yaw, w = ((((yaw - a + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; return tw(d, (k) => { b.yaw = a + w * k; }); }
  back(b: Beast, d = 0.45, arc = 0.9) { const h = this.home.get(b)!; return Promise.all([this.move(b, h.p, d, { arc, face: false }), this.turn(b, h.yaw, d), this.rest(b, d)]); }

  // ---------- 开场与收场 ----------
  enter(battle: Battle, foe: Beast, center: { x: number; z: number }, big: number) {
    this.active = true; this.battle = battle; this.foe = foe; this.big = big; this.C.set(center.x, groundH(center.x, center.z), center.z); this.qi = null; this.burn = this.charge = this.dizzy = false; this.veiled = null;
    this.units = battle.units.map((u) => this.beasts[u.id]); const slots = [[-1.2, -3.1], [-3.9, -1.3], [-2.9, 1.7]];
    this.units.forEach((b, i) => { const p = this.at(slots[i][0] - (big - 1) * 1.1, slots[i][1]); this.home.set(b, { p, yaw: this.yawTo(p, this.at(2.5 + big * 0.8, 0)) }); });
    const fp = this.at(2.5 + big * 0.8, 0); this.home.set(foe, { p: fp, yaw: this.yawTo(fp, this.at(-3, 0)) }); this.heroPos = this.at(-5.7, 0.6); if ('ground' in foe) (foe as Wenyao).ground(); foe.place(fp, this.home.get(foe)!.yaw); foe.pose = { ...REST }; foe.dissolve(0); foe.show(true); for (const b of this.units) b.show(false);
    this.off.push(this.e.every((dt, t) => this.status(dt, t)));
  }
  /** 五行阵铺开，草随之伏倒，灵兽自符中现身 */
  async intro() {
    const { e, view } = this; view.mistTo = 1; this.camFoe(20, 0.95); view.update(0.001, 0.4, 0, this.C, V(0, 0, 0)); this.camFoe(1.6, 0.72); void this.pose(this.foe, { rear: 0.9, jaw: 0.9, headP: -0.25, glow: 0.8 }, 0.4, ease.out); await wait(0.15); this.cry(); view.shake(0.08 * this.big); e.dust(this.foe.pos, 14, 1.2 * this.big);
    for (let i = 0; i < (this.big > 1 ? 4 : 2); i++) void wait(i * 0.12).then(() => e.ring(this.foe.center.add(V(0, 0.4, 0)), 3.4 * this.big, 0xe8dcb8, 0.55, { flat: false, bright: 0.7 }));
    await wait(0.85); void this.rest(this.foe, 0.5); this.camHome(2.4); sfx.bell();
    const C = this.C.clone().add(V(0, 0.07, 0)), A = e.circle(C, this.R, e.tex.arena, 0xf0e4ba, { spin: 0, bright: 0.95, add: 0.35 }); this.off.push(() => void A(0.5)); A.mat.uniforms.uA.value = 0.7;
    void tw(0.7, (k) => { this.env.press(this.C.x, this.C.z, 0.5 + (this.R + 1.2) * k, 1); }, ease.out); e.dust(C, 16, this.R * 0.8, 0xd8d8b8, 3);
    for (let i = 0; i < 5; i++) { const a = (i * 6.28319) / 5, p = this.C.clone().add(V(Math.sin(a) * this.R * 0.795, 0.09, -Math.cos(a) * this.R * 0.795)), c = e.circle(p, 0.62, e.tex.glyph[i], HUE[i as El].c, { spin: 0, bright: 1 }); c.mat.uniforms.uA.value = 0.35; this.glyphs.push(c); this.off.push(() => void c(0.4)); }
    this.setPlates(this.battle.foe.armor); this.hero.play('Spellcast_Raise', 1.5); await wait(0.35);
    await Promise.all(this.units.map(async (b, i) => {
      await wait(i * 0.16); const h = this.home.get(b)!, from = this.heroPos.clone().add(V(0, 1.5, 0)), el = b.el, fu = this.talisman(from); await tw(0.38, (k) => { fu.position.lerpVectors(from, h.p.clone().add(V(0, b.mid, 0)), k).y += Math.sin(k * 3.14) * 1.1; fu.rotation.y = k * 9; }, ease.io); this.e.drop(fu);
      sfx.note(el); if ('ground' in b) (b as Wenyao).ground(); b.place(h.p, h.yaw); b.pose = { ...REST, squash: 0.35, glow: 0 }; b.dissolve(0); b.show(true); b.tintGlow(HUE[el].hi, 1); this.burstEl(b.center, el, 14); void e.ring(h.p.clone().add(V(0, 0.1, 0)), 1.7, HUE[el].c, 0.5, { hi: HUE[el].hi }); void e.pillar(h.p, 0.7, 2.8, HUE[el].c, 0.55, { hi: HUE[el].hi }); await this.pose(b, { squash: 0, y: 0 }, 0.4, ease.over);
    })); await wait(0.15);
  }
  async leave() { this.view.mistTo = 0; for (const f of this.shields.values()) f(); this.shields.clear(); this.clearPlates(); for (const f of this.off) f(); this.off = []; this.glyphs = []; for (const b of this.units) { b.pose = { ...REST }; b.show(false); } this.active = false; this.view.release(); }

  /** 敌人开口：各有其声 */
  cry() { const id = this.battle.foe.id; if (id === 'taotie') sfx.roar(); else if (id === 'dangkang') sfx.squeal(); else { sfx.note(this.foe.el, 2); void wait(0.12).then(() => sfx.note(this.foe.el, 3)); if (this.foe.el === 4) sfx.water(); else sfx.whoosh(1.2); } }
  /** 敌方招式的光色：土兽借金芒，其余随本属性 */
  get hue() { return HUE[this.foe.el === 2 ? 3 : this.foe.el]; }

  // ---------- 小道具 ----------
  talisman(at: THREE.Vector3, s = 0.34) { const m = new THREE.Mesh(this.fuG, this.fuM); m.scale.setScalar(s); m.position.copy(at); this.e.scene.add(m); return m; }
  private fuG = new THREE.PlaneGeometry(1, 2); private fuM: THREE.Material = null!;
  private fuW: THREE.Mesh | null = null;
  /** 预热符纸材质；传 true 移除 */
  warmFu(off = false) { if (off) { this.fuW?.removeFromParent(); return this.fuW!; } this.fuM = new THREE.MeshLambertMaterial({ map: this.e.tex.fu, side: THREE.DoubleSide, emissive: 0xffe0a0, emissiveIntensity: 0.25, emissiveMap: this.e.tex.fu }); this.fuW = new THREE.Mesh(this.fuG, this.fuM); this.fuW.scale.setScalar(0.01); this.fuW.position.set(3, 3, 20); return this.fuW; }
  /** 五行各自的粒子迸发 */
  burstEl(at: THREE.Vector3, el: El, n = 16, sp = 3.4) {
    const h = HUE[el], fx = this.e.fx;
    if (el === 0) fx.emit(n, { tex: P.leaf, at, vel: burst([sp * 0.4, sp], 1.2), life: [0.7, 1.5], size: [0.14, 0.3], col: h.c, col1: h.lo, spin: 6, drag: 2, grav: 1.6, turb: 5 });
    else if (el === 1) { fx.emit(n, { tex: P.flame, at, vel: burst([sp * 0.4, sp], 1.6), life: [0.35, 0.8], size: [0.35, 0.8], grow: 0.4, col: 0xffc070, col1: h.c, bright: 1.4, add: 0.7, drag: 2.6, grav: -2.2 }); fx.emit(n >> 1, { tex: P.dot, at, vel: burst([sp * 0.6, sp * 1.5], 1.5), life: [0.6, 1.3], size: [0.05, 0.11], col: h.hi, col1: h.c, bright: 2, add: 1, turb: 7, drag: 1.6, grav: -0.8 }); }
    else if (el === 4) { fx.emit(n * 2, { tex: P.drop, at, vel: burst([sp * 0.5, sp * 1.3], 2), life: [0.45, 0.95], size: [0.07, 0.2], col: h.hi, alpha: 0.9, grav: 9 }); fx.emit(n >> 2, { tex: P.smoke, at, vel: burst([0.4, 1.4], 0.8), life: [0.4, 0.8], size: [0.5, 0.9], grow: 1.8, col: h.hi, alpha: 0.4 }); }
    else if (el === 3) this.e.sparks(at, n, h.c, sp * 2, { hi: h.hi }); else fx.emit(n, { tex: P.streak, at, vel: burst([sp * 0.7, sp * 1.8], 1), life: [0.3, 0.7], size: [0.1, 0.22], stretch: 0.4, col: h.hi, col1: h.c, bright: 1.7, add: 1, grav: 5, drag: 2 });
  }
  private setPlates(n: number) {
    this.clearPlates(); for (let i = 0; i < n; i++) { const m = this.e.mesh([tint(new THREE.CylinderGeometry(0.21, 0.17, 0.06, 6).rotateX(Math.PI / 2), 0x9a7c3e, 0xe8c878), tint(new THREE.TorusGeometry(0.21, 0.026, 6, 6).rotateZ(Math.PI / 6), 0xfff0c0), tint(new THREE.TorusGeometry(0.09, 0.018, 6, 4), 0xfff0c0)], true); m.scale.setScalar(0.01); this.plates.push(m); void tw(0.5, (k) => m.scale.setScalar(Math.max(0.01, k * (0.8 + this.big * 0.2))), ease.over); }
  }
  clearPlates() { for (const m of this.plates) this.e.drop(m, true); this.plates = []; }
  private status(dt: number, t: number) {
    const f = this.foe, fx = this.e.fx, r = 1.15 * this.big + 0.35; this.plateSpin += dt * 0.7; this.plates.forEach((m, i) => { const a = this.plateSpin + (i * 6.28319) / this.plates.length; m.position.set(f.pos.x + Math.sin(a) * r, f.pos.y + f.pose.y + f.mid * 0.9 + Math.sin(t * 1.7 + i * 1.9) * 0.14, f.pos.z + Math.cos(a) * r); m.rotation.y = a; });
    this.acc += dt; if (this.acc < 0.07) return; this.acc = 0; this.env.press(this.C.x, this.C.z, this.R + 1.7, 1);
    if (this.burn) { fx.emit(2, { tex: P.flame, at: spread(f.pos.clone().add(V(0, 0.3, 0)), 0.7 * this.big, f.h * 0.7), vel: () => V(0, rnd(0.8, 1.7), 0), life: [0.35, 0.7], size: [0.2, 0.45], grow: 0.4, col: HUE[1].hi, col1: HUE[1].c, bright: 1.4, add: 0.8 }); }
    if (this.charge) { this.e.gather(f.center, 3, this.hue.hi, 2.3 * this.big, 0.5, P.streak); }
    if (this.dizzy) { const a = t * 3.4; for (const k of [0, 2.1, 4.2]) fx.emit(1, { tex: P.glint, at: f.pos.clone().add(V(Math.sin(a + k) * 0.55 * this.big, f.h * 0.92 + 0.12, Math.cos(a + k) * 0.55 * this.big)), life: [0.2, 0.3], size: [0.24, 0.36], col: 0xfff0b8, bright: 1.6, add: 1 }); }
    if (this.veiled !== null) { const u = this.units[this.veiled]; u.tintGlow(0x5a78b8, 0.42); if (Math.random() < 0.6) this.e.glints(u.center, 1, 0xcfe0ff, 0.9, 0.4); }
    if (this.qi !== null && Math.random() < 0.5) { const p = this.glyphAt(this.qi); fx.emit(1, { tex: P.dot, at: spread(p, 0.5), vel: () => V(0, rnd(0.5, 1.1), 0), life: [0.7, 1.3], size: [0.07, 0.15], col: HUE[this.qi].hi, bright: 1.4, add: 0.9 }); }
  }
  glyphAt(el: El) { return this.glyphs[el]?.mesh.position.clone() ?? this.C.clone(); }
  private light(el: El | null) { this.glyphs.forEach((g, i) => { const on = i === el, a = g.mat.uniforms.uA.value; void tw(0.3, (k) => { g.mat.uniforms.uA.value = lerp(a, on ? 1 : 0.3, k); g.mesh.scale.setScalar(on ? 0.62 + 0.24 * k : 0.62); }); }); }

  // ---------- 事件调度 ----------
  /** 场上之气化作流光注入出手者 */
  async feed(from: El, b: Beast, el: El) {
    const h = HUE[el], p0 = this.glyphAt(from), p1 = this.glyphAt(el), q = p0.clone(), col = HUE[from]; sfx.sheng(el); this.hud.pop(b.center.add(V(0, b.h * 0.55, 0)), '相生', `sheng e${el}`); const end = this.e.ribbon(() => q, 0.2, col.c, { hi: col.hi }), top = b.center;
    await tw(0.24, (k) => { q.lerpVectors(p0, p1, k).y += Math.sin(k * 3.14) * 0.5 + 0.1; }, ease.io); this.e.glints(p1, 6, h.hi, 0.5); await tw(0.2, (k) => { q.lerpVectors(p1, top, k); }, ease.in); end(); b.tintGlow(h.hi, 0.9); void this.e.ring(b.center, 1.5, h.c, 0.35, { flat: false, hi: h.hi }); this.e.gather(b.center, 16, h.hi, 1.6, 0.25);
  }
  /** 一次命中的反馈；收到规则事件后显示伤害、碎甲、破势 */
  private land(evs: Ev[], el: El) {
    let done = false;
    return (k = 1) => {
      if (done) return; done = true; const f = this.foe, c = f.center;
      for (const v of evs) {
        this.hud.sync(v);
        if (v.t === 'hit') {
          const m = k * (v.ke ? 1.25 : 1); this.e.impact(c, el, m); f.struck(this.units[1].pos, HUE[el].hi, 0.75 * m); hitstop(0.05 + 0.05 * m); this.hud.pop(c.clone().add(V(rnd(0.4), 0.5, 0)), String(v.dmg), `dmg${v.ke ? ' ke' : v.sheng ? ' sheng' : ''}`); sfx.hit(Math.min(1.2, m));
          if (v.ke) { sfx.ke(el); this.hud.pop(c.clone().add(V(-0.9, f.mid * 0.7 + 0.3, 0)), '相克', `ke e${el}`); void this.e.slash(c, this.f, 2.2 * this.big, HUE[el].hi, { roll: 0.9, d: 0.4 }); void this.e.slash(c, this.f, 2.2 * this.big, HUE[el].c, { roll: -0.8, d: 0.46 }); }
          void tw(0.3, (q) => { f.pose.squash = Math.sin(q * 3.14) * 0.14 * m; }, ease.out);
        }
        if (v.t === 'armor') for (let i = 0; i < v.lost; i++) { const p = this.plates.pop(); if (p) { this.e.chunks(p.position, 10, 0xc9b27a, 4.5, 0.13); this.e.sparks(p.position, 8, HUE[3].c, 6, { hi: HUE[3].hi }); this.e.drop(p, true); sfx.shatter(); } }
        if (v.t === 'boon') { const u = this.units[v.u]; sfx.heal(); this.hud.pop(u.center.add(V(0, 0.9, 0)), `灵力 +${v.n}`, 'heal'); } if (v.t === 'break') void this.breakFoe(); if (v.t === 'burnSet') this.burn = true;
      }
    };
  }
  private breaking: Promise<void> | null = null;
  private breakFoe() {
    return (this.breaking = (async () => {
      const f = this.foe, u = this.view.grade.uniforms, sp = clock.scale; this.charge = false; clock.scale = sp * 0.28; sfx.boom(); sfx.shatter(); this.view.shake(0.4); this.view.blur(f.center, 0.9); this.hud.pop(f.center.add(V(0, 0.3, 0)), '破势', 'big'); void tw(0.04, (k) => { u.uInk.value = -k; }).then(() => wait(0.06)).then(() => tw(0.07, (k) => { u.uInk.value = k - 1; }));
      this.e.chunks(f.center, 34, 0xc9b27a, 8, 0.2); this.e.fx.emit(9, { tex: P.ink, at: spread(f.center, 1.1, 0.8), life: [0.25, 0.5], size: [0.8, 2.2], grow: 1.6, col: 0x1b2024, alpha: 0.75, spin: 1 }); void this.e.ring(f.pos.clone().add(V(0, 0.15, 0)), 4.6 * this.big, HUE[3].c, 0.6, { hi: HUE[3].hi }); void this.e.ring(f.center, 3.4 * this.big, 0xffffff, 0.4, { flat: false });
      void this.pose(f, { rear: 0.7, headP: -0.4, jaw: 0.8, glow: 0 }, 0.12, ease.out); await wait(0.22); clock.scale = sp; await this.pose(f, { ...REST, crouch: 0.95, headP: 0.35, jaw: 0.25 }, 0.3, ease.in); this.view.shake(0.18); this.e.dust(f.pos, 16, 1.1 * this.big); sfx.rock(); this.dizzy = true; await wait(0.35);
    })());
  }
  /** 连续播放事件 */
  async play(evs: Ev[]) {
    for (let i = 0; i < evs.length; i++) {
      const v = evs[i];
      if (v.t === 'cast') {
        const rest: Ev[] = []; while (i + 1 < evs.length && !['cast', 'over', 'heal', 'veil', 'qi'].includes(evs[i + 1].t)) rest.push(evs[++i]);
        const u = this.units[v.u]; this.breaking = null; this.hud.sync(v); this.hero.play('Spellcast_Shoot', 1.7); if (v.sheng && this.qi !== null) await this.feed(this.qi, u, v.el); else sfx.note(v.el);
        const land = this.land(rest, v.el); await ALLY[this.battle.units[v.u].id][+v.big](this, u, land); land(); if (this.breaking) await this.breaking;
      } else if (v.t === 'foe') {
        this.hud.sync(v); const hits: Extract<Ev, { t: 'hurt' }>[] = [], downs: number[] = []; let sw: Extract<Ev, { t: 'swallow' }> | null = null;
        while (i + 1 < evs.length && ['hurt', 'down', 'swallow'].includes(evs[i + 1].t)) { const n = evs[++i]; if (n.t === 'hurt') hits.push(n); else if (n.t === 'down') downs.push(n.u); else if (n.t === 'swallow') sw = n; }
        if (v.fed && this.qi !== null) await this.feed(this.qi, this.foe, this.foe.el); const fired = new Set<number>(), hurt = (n: number, k = 1) => { if (fired.has(n)) return; fired.add(n); const q = hits.find((h) => h.u === n); if (q) this.hurt(q, k); };
        await FOE[this.battle.foe.id][v.kind as Kind](this, this.foe, { target: v.target, targets: hits.map((h) => h.u), hurt, swallow: sw, sync: (x) => this.hud.sync(x) }); for (const h of hits) hurt(h.u); if (downs.length) await Promise.all(downs.map((n) => this.down(n)));
      } else if (v.t === 'heal') { const hs = [v]; while (evs[i + 1]?.t === 'heal') hs.push(evs[++i] as typeof v); await Promise.all(hs.map((h, n) => wait(n * 0.09).then(() => this.minor(h)))); }
      else await this.minor(v);
    }
  }
  private hurt(v: Extract<Ev, { t: 'hurt' }>, k: number) {
    const u = this.units[v.u], c = u.center; this.hud.sync(v); const el = this.foe.el === 2 ? 3 : this.foe.el; this.e.impact(c, el, 0.8 * k); hitstop(0.06 * k); sfx.hit(0.8 * k); if (el === 3) sfx.metal(); else this.burstEl(c, el, 8, 3); this.hud.pop(c.clone().add(V(0, 0.6, 0)), String(v.dmg), `hurt${v.ke ? ' ke' : ''}`);
    if (v.guard) { this.hud.pop(c.clone().add(V(0.7, 0.2, 0)), '护', 'ke e2'); void this.e.ring(c, 1.6, 0xf0dca0, 0.4, { flat: false }); u.struck(this.foe.pos, 0xf0dca0, 0.35); this.unshield(v.u); } else { u.struck(this.foe.pos, 0xe89a80, 0.85 * k); void tw(0.35, (q) => { u.pose.squash = Math.sin(q * 3.14) * 0.2; u.pose.headP = Math.sin(q * 3.14) * -0.5; }); }
  }
  private async down(i: number) { const u = this.units[i]; sfx.lose(); await this.pose(u, { crouch: 1, headP: 0.6 }, 0.35); const c = u.center; this.e.fx.emit(40, { tex: P.dot, at: spread(c, 0.6, 0.6), vel: () => V(rnd(0.4), rnd(0.8, 2.2), rnd(0.4)), life: [0.7, 1.4], size: [0.06, 0.16], col: HUE[u.el].hi, bright: 1.6, add: 1, turb: 3, delay: [0, 0.5] }); await tw(0.7, (k) => u.dissolve(k), ease.lin); u.show(false); }
  private unshield(i: number) { this.shields.get(i)?.(); this.shields.delete(i); }
  private async minor(v: Ev) {
    const { e, foe } = this;
    if (v.t !== 'heal' && v.t !== 'burn') this.hud.sync(v);
    switch (v.t) {
      case 'qi': { this.qi = v.el; this.light(v.el); if (v.el !== null) { const p = this.glyphAt(v.el), h = HUE[v.el]; void e.pillar(p, 0.55, 1.6, h.c, 0.6, { hi: h.hi, bright: 1 }); e.glints(p, 5, h.hi, 0.5); } break; }
      case 'heal': { const u = this.units[v.u], c = u.center; sfx.heal(); this.hud.sync(v); void e.pillar(u.pos.clone(), 0.8, 2.4, HUE[0].c, 0.9, { hi: HUE[0].hi, bright: 1 }); e.fx.emit(16, { tex: P.petal, at: spread(u.pos.clone().add(V(0, 2.2, 0)), 0.8, 0.8), vel: () => V(rnd(0.4), rnd(-1.1, -0.5), rnd(0.4)), life: [0.9, 1.6], size: [0.1, 0.18], col: 0xf2c8d0, spin: 4, turb: 4 }); e.glints(c, 12, HUE[0].hi, 0.8, 1.6); u.tintGlow(HUE[0].hi, 0.7); this.hud.pop(c.add(V(0, 0.5, 0)), `+${v.n}`, 'heal'); await wait(0.35); break; }
      case 'veil': this.veiled = v.u; e.glints(this.units[v.u].center, 14, 0xcfe0ff, 1, 0.6); break;
      case 'guard': {
        this.hero.play('Spellcast_Shoot', 1.8); const u = this.units[v.u], a = this.heroPos.clone().add(V(0, 1.4, 0)), t = this.talisman(a, 0.28), c = u.center; sfx.whoosh(1.4); await tw(0.28, (k) => { t.position.lerpVectors(a, c, k).y += Math.sin(k * 3.14) * 0.7; t.rotation.y = k * 8; }, ease.io); e.drop(t); sfx.bell(2);
        const r = Math.max(0.95, u.h * 0.62), o = e.orb(c, r, 0xd8bc78, { hi: 0xfff2cc, bright: 0.9, add: 0.65 }), ci = e.circle(u.pos.clone().add(V(0, 0.1, 0)), r * 1.15, e.tex.qi[2], 0xe0c684, { bright: 0.9 }); void e.ring(c, r * 1.8, 0xf0dca0, 0.4, { flat: false }); o.mat.uniforms.uA.value = 0.55; void tw(0.3, (k) => o.scale.setScalar(r * k), ease.over); const st = e.every(() => { o.position.copy(u.center); }); this.unshield(v.u); this.shields.set(v.u, () => { st(); void ci(0.25); void tw(0.22, (k) => { o.scale.setScalar(r * (1 + k * 0.4)); o.mat.uniforms.uA.value = 0.55 * (1 - k); }).then(() => o.end()); }); await wait(0.2); break;
      }
      case 'burn': { this.hud.sync(v); this.burstEl(foe.center, 1, 16); this.view.glow(foe.center, HUE[1].c, 14); foe.struck(this.units[2].pos, HUE[1].hi, 0.25); sfx.fire(); this.hud.pop(foe.center.add(V(0.4, 0.3, 0)), String(v.n), 'dmg burn'); if (v.left <= 0) this.burn = false; await wait(0.5); break; }
      case 'stun': { this.camFoe(4, 1.15); void this.pose(foe, { crouch: 0.45, headP: -0.1 }, 0.3).then(() => this.pose(foe, { crouch: 0.95, headP: 0.35 }, 0.25, ease.in)); this.hud.pop(foe.center.add(V(0, 0.8, 0)), '破势 · 无法行动', 'note'); await wait(0.9); this.camHome(); break; }
      case 'recover': { this.dizzy = false; this.camFoe(4, 1.1); await this.pose(foe, { ...REST, rear: 0.7, jaw: 0.8, headP: -0.3, glow: 0.6 }, 0.35, ease.out); this.cry(); this.view.shake(0.08 * this.big); e.dust(foe.pos, 10, this.big); this.setPlates(this.battle.foe.maxArmor); await this.rest(foe, 0.35); this.camHome(); await wait(0.1); break; }
      case 'turn': { for (const i of [...this.shields.keys()]) this.unshield(i); if (this.veiled !== null) { this.units[this.veiled].tintGlow(0xcfe0ff, 0.5); this.veiled = null; } break; }
      case 'seal': await FOE.seal(this, foe); break;
      case 'over': if (v.r === 'win') await FOE.finish(this, foe); break;
    }
  }
}
export { clamp, sheng };
