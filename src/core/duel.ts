import { BAO, FOES, MOVES, PETS, SWORDS, grow, ke, sheng, type El, type Fx, type Move, type Skill } from './data.ts';

/** 即时战斗规则。固定步长推进，不引用画面；画面只读状态、消化事件。 */
export interface Setup {
  lv: number; hpUp?: number; sword: string; swordRank?: number; baos: string[]; baoRank?: Record<string, number>; team: string[]; mods?: Record<string, number>; arts?: string[];
  waves: { id: string; lv: number; echo?: boolean; q?: number; x?: number; z?: number }[][]; field: { x: number; z: number; r: number }; at: { x: number; z: number }; seed?: number;
}
export interface Slot { kind: 'sword' | 'bao' | 'pet'; id: string; skill: Skill; cd: number; k: number; pet: number }
export interface Hero { x: number; z: number; hp: number; max: number; shield: number; inv: number; mercy: number; dash: number; dashCd: number; lock: number; combo: number; atk: number; ward: number; px: number; pz: number }
export interface PetU { id: string; el: El; x: number; z: number; yaw: number; hp: number; max: number; down: number; atk: number; busy: number; hide: number; side: number }
export interface Cast { key: string; mv: Move; t: number; T: number; yaw: number; tx: number; tz: number; zones: Zone[] }
export interface FoeU {
  id: string; name: string; el: El; lv: number; x: number; z: number; yaw: number; hp: number; max: number; armor: number; armorMax: number; atk: number; r: number; speed: number; boss: boolean; mob: boolean; echo: boolean; tame: boolean;
  dead: boolean; brk: number; stun: number; immune: number; bind: number; slow: number; burn: number; script: string[]; i: number; rest: number; wait: number; cast: Cast | null; beam: number; rush: { yaw: number; d: number } | null; phase: number; spent: boolean; aim: number; turnT: number;
}
/** 地上的朱砂痕。soft 只作提示，不伤人；live 大于 0 为正在生效的光柱 */
export interface Zone { id: number; k: 'circle' | 'line' | 'cone'; x: number; z: number; r: number; w: number; yaw: number; t: number; T: number; el: El; m: number; foe: number; key: string; soft: boolean; live: number; hit: Set<number> }
export interface Shot { id: number; x: number; z: number; vx: number; vz: number; r: number; life: number; el: El; m: number; foe: number }
export type Ev =
  | { t: 'slash'; n: number; to: number; near: boolean } | { t: 'bite'; pet: number; to: number }
  | { t: 'hit'; src: 'sword' | 'pet' | 'skill' | 'burn' | 'wheel'; to: number; dmg: number; el: El; ke: boolean; m: number }
  | { t: 'cast'; slot: number; skill: Skill; to: number; chain: number; x: number; z: number } | { t: 'strike'; slot: number; skill: Skill; i: number; last: boolean; x: number; z: number; to: number }
  | { t: 'wheel' } | { t: 'wheelhit' } | { t: 'break'; foe: number } | { t: 'recover'; foe: number } | { t: 'phase'; foe: number; n: number } | { t: 'turn'; foe: number; el: El } | { t: 'yield'; foe: number }
  | { t: 'wind'; foe: number; key: string } | { t: 'land'; foe: number; key: string; zones: Zone[]; yaw: number } | { t: 'zone'; zone: Zone } | { t: 'cancel'; foe: number } | { t: 'shot'; shot: Shot } | { t: 'pop'; shot: Shot; hit: boolean }
  | { t: 'hurt'; who: number; dmg: number; el: El; m: number; foe: number } | { t: 'block' } | { t: 'evade' } | { t: 'dash'; yaw: number } | { t: 'down'; pet: number } | { t: 'back'; pet: number } | { t: 'cheat' }
  | { t: 'heal'; who: number; n: number } | { t: 'shield' } | { t: 'sp'; n: number } | { t: 'die'; foe: number } | { t: 'spawn'; foes: number[]; wave: number } | { t: 'seal'; foe: number } | { t: 'over'; r: 'win' | 'seal' | 'lose' };

/** 主角在伤害事件里的编号；灵兽为 0–2 */
export const HERO = -1;
export const SP = 6, QI = 7, DASH = 0.35, BREAK = 5, SEAL_AT = 0.4;
const BASE = 10, HP = 100, PET_HP = 62;
const near = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);
const wrap = (a: number) => ((((a + Math.PI) % 6.283185) + 6.283185) % 6.283185) - Math.PI;

export function inZone(z: Zone, x: number, y: number, pad = 0.25) {
  const dx = x - z.x, dz = y - z.z, d = Math.hypot(dx, dz);
  if (z.k === 'circle') return d < z.r + pad;
  if (z.k === 'cone') return d < z.r + pad && (d < 0.8 || Math.abs(wrap(Math.atan2(dx, dz) - z.yaw)) < z.w / 2 + pad / Math.max(d, 1));
  const f = dx * Math.sin(z.yaw) + dz * Math.cos(z.yaw), s = Math.abs(dx * Math.cos(z.yaw) - dz * Math.sin(z.yaw)); return f > -0.4 && f < z.r + pad && s < z.w / 2 + pad;
}

export class Duel {
  hero: Hero; pets: PetU[]; foes: FoeU[] = []; slots: Slot[]; zones: Zone[] = []; shots: Shot[] = []; ev: Ev[] = [];
  sp = 3; t = 0; qi: { el: El; t: number } | null = null; chain = 0; best = 0; wheels = 0; target = 0; wave = 0; over: 'win' | 'seal' | 'lose' | null = null; auto = false;
  /** 看破后众敌迟缓的余时；轮转时众敌凝滞的余时 */ bullet = 0; freeze = 0; taken = 0; atk: number;
  private tasks: { t: number; f: () => void }[] = []; private uid = 1; private seed: number; private evaded = false; private cheat: boolean; private botT = 0; private gap = 0; private strikes = 0;
  readonly set: Setup;
  constructor(set: Setup) {
    this.set = set;
    this.seed = (set.seed ?? 1) * 2654435761 >>> 0; const g = grow(set.lv), max = Math.round(HP * g * (1 + (set.hpUp ?? 0) * 0.06)); this.atk = BASE * g; this.cheat = this.has('mie'); if (this.has('xu')) this.sp = SP;
    this.hero = { x: set.at.x, z: set.at.z, hp: max, max, shield: 0, inv: 0, mercy: 0, dash: 0, dashCd: 0, lock: 0, combo: 0, atk: 0.8, ward: 0, px: 0, pz: 0 };
    this.pets = set.team.map((id, i) => { const m = Math.round(PET_HP * g); return { id, el: PETS[id].el, x: set.at.x + (i - 1) * 1.6, z: set.at.z + 1.2, yaw: 0, hp: m, max: m, down: 0, atk: 1 + i * 0.5, busy: 0, hide: 0, side: i }; });
    const sw = SWORDS[set.sword], rk = (r = 1) => 1 + 0.12 * (r - 1);
    this.slots = [{ kind: 'sword', id: sw.id, skill: sw.art, cd: 0, k: rk(set.swordRank), pet: -1 }, ...set.baos.map((id): Slot => ({ kind: 'bao', id, skill: BAO[id].skill, cd: 0, k: rk(set.baoRank?.[id]), pet: -1 })), ...set.team.map((id, i): Slot => ({ kind: 'pet', id, skill: marked(id, set.mods?.[id]), cd: 0, k: 1, pet: i }))];
    this.spawn();
  }
  has(a: string) { return !!this.set.arts?.includes(a); }
  private rnd() { let t = (this.seed = (this.seed + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  private after(t: number, f: () => void) { this.tasks.push({ t, f }); }
  private spawn() {
    const w = this.set.waves[this.wave], f = this.set.field, a0 = Math.atan2(f.x - this.hero.x, f.z - this.hero.z), ids: number[] = [];
    w.forEach((s, i) => {
      const d = FOES[s.id], g = grow(s.lv), a = a0 + (i - (w.length - 1) / 2) * 0.75, q = (s.echo ? 0.42 : 1) * (s.q ?? 1), max = Math.round(d.hp * g * q), rr = f.r * 0.42;
      ids.push(this.foes.length);
      this.foes.push({ id: s.id, name: s.echo ? `${d.name}残影` : d.name, el: d.el, lv: s.lv, x: s.x ?? f.x + Math.sin(a) * rr, z: s.z ?? f.z + Math.cos(a) * rr, yaw: a0 + Math.PI, hp: max, max, armor: d.armor, armorMax: d.armor, atk: d.atk * g, r: 0.75 * d.size, speed: d.speed, boss: !!d.boss, mob: !!d.mob, echo: !!s.echo, tame: s.id in PETS && !s.echo, dead: false, brk: 0, stun: 0, immune: 0, bind: 0, slow: 0, burn: 0, script: d.script, i: Math.floor(this.rnd() * (d.boss ? 1 : 2)), rest: 1.3 + i * 0.9, wait: 0, cast: null, beam: 0, rush: null, phase: 0, spent: false, aim: HERO, turnT: 16 });
    });
    this.target = ids[0]; this.ev.push({ t: 'spawn', foes: ids, wave: this.wave });
  }
  get alive() { return this.foes.filter((f) => !f.dead); }
  /** 当前目标：所选倒下后换最近的 */
  aim(): FoeU | null { const c = this.foes[this.target]; if (c && !c.dead) return c; let b = -1, d = 1e9; this.foes.forEach((f, i) => { if (!f.dead && near(f, this.hero) < d) { d = near(f, this.hero); b = i; } }); if (b < 0) return null; this.target = b; return this.foes[b]; }
  fight(i: number) { if (this.foes[i] && !this.foes[i].dead) this.target = i; }

  // ---------- 出招 ----------
  can(i: number) { const s = this.slots[i]; return !!s && !this.over && !this.freeze && s.cd <= 0 && this.sp >= s.skill.cost && this.hero.lock <= 0 && (s.pet < 0 || this.pets[s.pet].down <= 0) && !!this.aim(); }
  /** 此刻放出能否接上相生 */
  links(i: number) { return !!this.qi && this.qi.t > 0 && sheng(this.qi.el, this.slots[i].skill.el); }
  cast(i: number) {
    if (!this.can(i)) return false; const s = this.slots[i], k = s.skill, f = this.aim()!, link = this.links(i); this.sp -= k.cost; s.cd = k.cd; this.chain = link ? this.chain + 1 : 1; this.best = Math.max(this.best, this.chain); this.qi = { el: k.el, t: QI }; this.gap = 1.1;
    if (s.kind === 'sword') { this.hero.lock = 0.45; this.hero.inv = Math.max(this.hero.inv, k.cast + 0.35); } if (s.pet >= 0) { const p = this.pets[s.pet]; p.busy = k.cast + k.hits[k.hits.length - 1].t; if (k.fx?.hide) p.hide = k.fx.hide; }
    const chain = this.chain, bonus = link ? 1.5 : 1, to = this.foes.indexOf(f); this.ev.push({ t: 'cast', slot: i, skill: k, to, chain, x: f.x, z: f.z }); if (link && this.has('sheng')) this.heal(0.03);
    let px = f.x, pz = f.z;
    k.hits.forEach((h, n) => this.after(h.t, () => {
      const c = this.foes[to]; if (c && !c.dead) { px = c.x; pz = c.z; } this.ev.push({ t: 'strike', slot: i, skill: k, i: n, last: n === k.hits.length - 1, x: px, z: pz, to }); if (n === 0) this.boon(k.fx);
      this.foes.forEach((o, j) => { if (o.dead || !(j === to || (k.r > 0 && near(o, { x: px, z: pz }) < k.r + o.r))) return; this.deal(j, h.m * s.k * bonus, k.el, 'skill', k.armor / k.hits.length); if (k.fx) this.hex(o, k.fx, n === 0, { x: px, z: pz }); });
    }));
    if (this.chain >= (this.has('zhou') ? 4 : 5)) this.wheel(k.hits[0].t + 0.25);
    return true;
  }
  private wheel(delay: number) {
    this.chain = 0; this.wheels++; this.after(delay, () => { if (this.over) return; this.freeze = 1.9; this.hero.inv = Math.max(this.hero.inv, 2.2); this.sp = Math.min(SP, this.sp + 3); this.ev.push({ t: 'wheel' }); });
    this.after(delay + 1.45, () => { if (this.over) return; this.ev.push({ t: 'wheelhit' }); this.foes.forEach((o, j) => { if (!o.dead) this.deal(j, 7, ((o.el + 3) % 5) as El, 'wheel', 3); }); });
  }
  private boon(fx?: Fx) { if (!fx) return; if (fx.heal) this.heal(fx.heal); if (fx.shield) { this.hero.shield = Math.max(this.hero.shield, this.hero.max * fx.shield); this.ev.push({ t: 'shield' }); } if (fx.sp) { this.sp = Math.min(SP, this.sp + fx.sp); this.ev.push({ t: 'sp', n: fx.sp }); } if (fx.ward) this.hero.ward = 1; }
  private hex(o: FoeU, fx: Fx, first: boolean, c: { x: number; z: number }) {
    if (fx.burn) o.burn = Math.max(o.burn, fx.burn); if (fx.slow) o.slow = Math.max(o.slow, fx.slow); if (fx.pull) { const d = near(o, c); if (d > 0.4) { o.x += ((c.x - o.x) / d) * Math.min(d, 0.35); o.z += ((c.z - o.z) / d) * Math.min(d, 0.35); } }
    if (first && (fx.stun || fx.bind) && o.immune <= 0) { const s = (fx.stun ?? 0) * (o.boss ? 0.6 : 1), b = (fx.bind ?? 0) * (o.boss ? 0.6 : 1); o.stun = Math.max(o.stun, s, b); o.bind = Math.max(o.bind, b); o.immune = o.stun + 4; this.interrupt(o); }
  }
  heal(k: number) { const h = this.hero, n = Math.round(Math.min(h.max - h.hp, h.max * k)); h.hp += n; this.ev.push({ t: 'heal', who: HERO, n }); this.pets.forEach((p) => { if (p.down <= 0) p.hp = Math.min(p.max, p.hp + p.max * k); }); }
  private interrupt(o: FoeU) { if (!o.cast && !o.beam) return; const i = this.foes.indexOf(o); if (o.cast) this.zones = this.zones.filter((z) => !o.cast!.zones.includes(z)); if (o.beam) this.zones = this.zones.filter((z) => z.foe !== i || z.live <= 0); o.cast = null; o.beam = 0; o.rest = 0.6; this.ev.push({ t: 'cancel', foe: i }); }

  /** 对敌伤害。strip 为相克时削去的护甲 */
  private deal(i: number, m: number, el: El, src: 'sword' | 'pet' | 'skill' | 'burn' | 'wheel', strip = 0) {
    const f = this.foes[i]; if (f.dead || f.spent) return; const k = ke(el, f.el), weak = ke(f.el, el); let d = this.atk * m * (k ? (this.has('feng') ? 2 : 1.5) : weak ? 0.75 : 1) * (f.brk > 0 ? 1.5 : 1) * (0.94 + this.rnd() * 0.12); if (f.tame && src !== 'skill' && src !== 'wheel') d *= 0.9;
    d = Math.max(1, Math.round(d)); f.hp -= d; this.ev.push({ t: 'hit', src, to: i, dmg: d, el, ke: k, m });
    if (f.brk <= 0 && strip) { f.armor -= src === 'wheel' ? strip : k ? strip : strip * 0.3; if (f.armor <= 0.01) this.shatter(f, i); }
    if (f.hp <= 0) {
      if (f.tame) { f.hp = 1; if (!f.spent) { f.spent = true; f.brk = 1e9; f.armor = 0; this.interrupt(f); this.ev.push({ t: 'yield', foe: i }); } return; }
      f.hp = 0; f.dead = true; this.interrupt(f); this.ev.push({ t: 'die', foe: i }); this.zones = this.zones.filter((z) => z.foe !== i); this.shots = this.shots.filter((s) => { if (s.foe !== i) return true; this.ev.push({ t: 'pop', shot: s, hit: false }); return false; });
      if (!this.alive.length) { if (this.wave + 1 < this.set.waves.length) { this.wave++; this.after(1.2, () => this.spawn()); } else this.end('win'); }
    } else if (f.boss) { const n = f.hp < f.max * 0.3 ? 2 : f.hp < f.max * 0.62 ? 1 : 0; if (n > f.phase) { f.phase = n; f.armor = f.armorMax; f.brk = 0; f.rest = 1.4; f.immune = Math.max(f.immune, 3); this.interrupt(f); this.ev.push({ t: 'phase', foe: i, n }); if (f.id === 'hundun') this.turn(f); } }
  }
  /** 混沌换相 */
  private turn(f: FoeU) { f.el = ((f.el + 1 + Math.floor(this.rnd() * 4)) % 5) as El; f.turnT = 18; f.armor = f.armorMax; this.ev.push({ t: 'turn', foe: this.foes.indexOf(f), el: f.el }); }
  private shatter(f: FoeU, i: number) { f.armor = 0; f.brk = BREAK + (this.has('cheng') ? 2 : 0); this.interrupt(f); this.ev.push({ t: 'break', foe: i }); if (this.has('gui')) this.heal(0.1); }
  private end(r: 'win' | 'seal' | 'lose') { if (this.over) return; this.over = r; this.zones = []; this.shots = []; this.ev.push({ t: 'over', r }); }

  /** 可以封灵的敌人编号，没有则 -1 */
  sealable() { return this.over || this.freeze ? -1 : this.foes.findIndex((f) => !f.dead && f.tame && f.brk > 0 && f.hp <= f.max * SEAL_AT); }
  seal() { const i = this.sealable(); if (i < 0) return false; this.foes[i].dead = true; this.ev.push({ t: 'seal', foe: i }); this.zones = []; if (!this.alive.length) this.end('seal'); return true; }

  /** 闪身。位移由行走一侧执行，这里只管无敌与看破 */
  dash(yaw: number) { const h = this.hero; if (this.over || h.dashCd > 0 || h.lock > 0) return false; h.dash = DASH; h.inv = Math.max(h.inv, DASH); h.dashCd = this.has('liu') ? 0.8 : 1.6; this.evaded = false; this.ev.push({ t: 'dash', yaw }); return true; }

  // ---------- 受击 ----------
  private strike(who: number, m: number, el: El, foe: number) {
    const f = this.foes[foe]; if (!f || this.over) return false;
    if (who === HERO) {
      const h = this.hero; if (h.inv > 0) { if (h.dash > 0 && !this.evaded) { this.evaded = true; this.bullet = 1.1; this.sp = Math.min(SP, this.sp + 1); this.ev.push({ t: 'evade' }); } return false; }
      if (h.mercy > 0) return false; h.mercy = 0.55; if (h.ward) { h.ward = 0; this.ev.push({ t: 'block' }); return true; }
      let d = Math.round(f.atk * m * (this.has('hou') ? 0.8 : 1) * (0.92 + this.rnd() * 0.16)); const all = d, s = Math.min(h.shield, d); h.shield -= s; d -= s; h.hp -= d; this.taken += d; this.ev.push({ t: 'hurt', who, dmg: all, el, m, foe });
      if (h.hp <= 0) { if (this.cheat) { this.cheat = false; h.hp = Math.round(h.max * 0.3); h.inv = 2; this.ev.push({ t: 'cheat' }); } else { h.hp = 0; this.end('lose'); } } return true;
    }
    const p = this.pets[who]; if (p.down > 0 || p.hide > 0) return false; const d = Math.round(f.atk * m * 0.6); p.hp -= d; this.ev.push({ t: 'hurt', who, dmg: d, el, m, foe }); if (p.hp <= 0) { p.hp = 0; p.down = 12; p.busy = 0; this.ev.push({ t: 'down', pet: who }); } return true;
  }
  private sweep(z: Zone, delay = false) {
    const all: [number, { x: number; z: number }][] = [[HERO, this.hero], ...this.pets.map((p, i): [number, PetU] => [i, p])];
    for (const [who, u] of all) { if (delay) { const run = () => { if (!z.hit.has(who) && inZone(z, u.x, u.z)) { z.hit.add(who); this.strike(who, z.m, z.el, z.foe); } }, d = Math.max(0, near(u, z)) / 30; this.after(d, run); } else if (!z.hit.has(who) && inZone(z, u.x, u.z) && this.strike(who, z.m, z.el, z.foe)) z.hit.add(who); }
  }

  // ---------- 敌人出招 ----------
  private zone(f: FoeU, key: string, o: Partial<Zone> & { k: Zone['k']; t: number }): Zone { const z: Zone = { id: this.uid++, x: f.x, z: f.z, r: 1, w: 1, yaw: f.yaw, T: o.t, el: f.el, m: MOVES[key].m, foe: this.foes.indexOf(f), key, soft: false, live: 0, hit: new Set(), ...o }; this.zones.push(z); return z; }
  private mark(f: FoeU) { const who = this.rnd() < (f.boss ? 0.7 : 0.6) ? HERO : Math.floor(this.rnd() * this.pets.length), p = this.pets[who]; f.aim = who !== HERO && (!p || p.down > 0 || p.hide > 0) ? HERO : who; }
  private prey(f: FoeU) { const p = this.pets[f.aim]; return p && p.down <= 0 ? p : this.hero; }
  private wind(f: FoeU, key: string) {
    const mv = MOVES[key], q = this.prey(f), big = f.boss ? 1.25 : f.mob ? 0.8 : 1, fd = this.set.field, yaw = Math.atan2(q.x - f.x, q.z - f.z), T = mv.wind * (f.phase ? 0.9 : 1), zs: Zone[] = []; f.yaw = yaw; let tx = q.x, tz = q.z;
    const inside = (x: number, z: number, m = 0.6): [number, number] => { const d = Math.hypot(x - fd.x, z - fd.z), l = fd.r - m; return d > l ? [fd.x + ((x - fd.x) / d) * l, fd.z + ((z - fd.z) / d) * l] : [x, z]; };
    if (mv.k === 'circle') { const d = near(q, f), l = Math.min(d, 7.5); tx = f.x + Math.sin(yaw) * l; tz = f.z + Math.cos(yaw) * l; zs.push(this.zone(f, key, { k: 'circle', x: tx, z: tz, r: mv.r * big, t: T })); }
    else if (mv.k === 'nova' || mv.k === 'pull') zs.push(this.zone(f, key, { k: 'circle', r: mv.r * big, t: T }));
    else if (mv.k === 'line' || mv.k === 'beam') zs.push(this.zone(f, key, { k: 'line', yaw, r: mv.r * (f.mob ? 0.7 : 1), w: mv.w! * big, t: T }));
    else if (mv.k === 'cone') zs.push(this.zone(f, key, { k: 'cone', yaw, r: mv.r * big, w: mv.w!, t: T }));
    else if (mv.k === 'bolts') { const n = mv.n!; for (let i = 0; i < n; i++) zs.push(this.zone(f, key, { k: 'line', yaw: yaw + (i - (n - 1) / 2) * (n > 4 ? 0.27 : 0.2), r: 9, w: 0.4, t: T, soft: true })); }
    else for (let i = 0; i < mv.n!; i++) { let x = q.x, z = q.z, best = -1; for (let k = 0; k < 6 && i; k++) { const a = this.rnd() * 6.283, d = 1.6 + this.rnd() * 5.6, [u, v] = inside(q.x + Math.sin(a) * d, q.z + Math.cos(a) * d), gap = Math.min(...zs.map((o) => near(o, { x: u, z: v }))); if (gap > best) { best = gap; x = u; z = v; } } zs.push(this.zone(f, key, { k: 'circle', x, z, r: mv.r * (f.mob ? 0.8 : 1), t: T + i * 0.13 })); }
    f.cast = { key, mv, t: T, T, yaw, tx, tz, zones: zs }; this.ev.push({ t: 'wind', foe: this.foes.indexOf(f), key });
  }
  private land(f: FoeU) {
    const c = f.cast!, { mv, key, zones } = c, i = this.foes.indexOf(f); f.cast = null; f.rest = mv.rest * (f.phase === 2 ? 0.7 : f.phase ? 0.85 : 1); this.ev.push({ t: 'land', foe: i, key, zones, yaw: c.yaw });
    if (mv.k === 'rain') return; // 各落点自行计时
    const drop = () => { this.zones = this.zones.filter((z) => !zones.includes(z)); };
    if (mv.k === 'circle') { const z = zones[0], d = near(z, f), l = key === 'slam' ? d : Math.max(0, d - f.r - 0.5); f.x += Math.sin(c.yaw) * l; f.z += Math.cos(c.yaw) * l; this.sweep(z); drop(); }
    else if (mv.k === 'nova' || mv.k === 'pull' || mv.k === 'cone') { this.sweep(zones[0]); drop(); }
    else if (mv.k === 'line') { f.rush = { yaw: c.yaw, d: zones[0].r - 1 }; this.sweep(zones[0], true); drop(); }
    else if (mv.k === 'beam') { zones[0].live = 1; f.beam = 1; }
    else { drop(); for (const z of zones) { const v = f.boss ? 9 : 8, s: Shot = { id: this.uid++, x: f.x + Math.sin(z.yaw) * f.r, z: f.z + Math.cos(z.yaw) * f.r, vx: Math.sin(z.yaw) * v, vz: Math.cos(z.yaw) * v, r: 0.55, life: 2.2, el: f.el, m: mv.m, foe: i }; this.shots.push(s); this.ev.push({ t: 'shot', shot: s }); } }
  }
  private foeStep(f: FoeU, dt: number) {
    f.immune -= dt; f.slow = Math.max(0, f.slow - dt); f.bind = Math.max(0, f.bind - dt); const i = this.foes.indexOf(f);
    if (f.burn > 0) { const b = Math.floor(f.burn * 2); f.burn = Math.max(0, f.burn - dt); if (Math.floor(f.burn * 2) !== b) this.deal(i, this.has('yu') ? 0.24 : 0.12, 1, 'burn'); if (f.dead) return; }
    if (f.brk > 0) { if (!f.spent) { f.brk -= dt; if (f.brk <= 0) { f.brk = 0; f.armor = f.armorMax; f.rest = 0.7; this.ev.push({ t: 'recover', foe: i }); } } return; }
    if (f.stun > 0) { f.stun -= dt; return; }
    if (f.id === 'hundun' && !f.echo && (f.turnT -= dt) <= 0 && !f.cast && !f.beam) this.turn(f);
    const s = dt * (f.slow > 0 ? 0.55 : 1);
    if (f.rush) { const d = Math.min(f.rush.d, 30 * dt); f.x += Math.sin(f.rush.yaw) * d; f.z += Math.cos(f.rush.yaw) * d; f.rush.d -= d; this.clamp(f, f.r); if (f.rush.d <= 0.01) f.rush = null; return; }
    if (f.beam > 0) { f.beam -= dt; const z = this.zones.find((q) => q.foe === i && q.live > 0); if (z) { const q = this.prey(f), d = wrap(Math.atan2(q.x - f.x, q.z - f.z) - z.yaw); z.yaw += Math.max(-0.45 * dt, Math.min(0.45 * dt, d)); f.yaw = z.yaw; z.live = Math.max(0, f.beam); this.sweep(z); if (z.live <= 0) this.zones = this.zones.filter((q) => q !== z); } return; }
    if (f.cast) {
      f.cast.t -= s; for (const z of f.cast.zones) z.t = Math.min(z.t, z.T); if (f.cast.mv.k === 'pull') { const h = this.hero, d = near(h, f); if (d > 1.4 && d < 10) { h.px += ((f.x - h.x) / d) * 1.7; h.pz += ((f.z - h.z) / d) * 1.7; } for (const p of this.pets) { const e = near(p, f); if (e > 1.4) { p.x += ((f.x - p.x) / e) * 1.2 * dt; p.z += ((f.z - p.z) / e) * 1.2 * dt; } } }
      if (f.cast.t <= 0) this.land(f); return;
    }
    const q = this.prey(f), key = f.script[f.i % f.script.length], mv = MOVES[key], d = near(q, f), want = { circle: f.r + 2.4, cone: mv.r * 0.55, nova: f.r + 1.6, line: 5.5, bolts: 6.5, rain: 6.5, beam: 6.5, pull: 5 }[mv.k];
    f.yaw += wrap(Math.atan2(q.x - f.x, q.z - f.z) - f.yaw) * Math.min(1, dt * 5);
    if (f.bind <= 0) { const v = f.speed * (f.slow > 0 ? 0.5 : 1); if (d > want) { f.x += Math.sin(f.yaw) * v * dt; f.z += Math.cos(f.yaw) * v * dt; } else if (d < want * 0.55 && want > 4) { f.x -= Math.sin(f.yaw) * v * 0.55 * dt; f.z -= Math.cos(f.yaw) * v * 0.55 * dt; } }
    if (f.rest > 0) { f.rest -= s; return; } f.wait += s; if (d < want + 1.2 || f.wait > 2) { f.wait = 0; f.i++; this.wind(f, key); this.mark(f); }
  }
  private clamp(u: { x: number; z: number }, m: number) { const f = this.set.field, d = Math.hypot(u.x - f.x, u.z - f.z), l = f.r - m; if (d > l) { u.x = f.x + ((u.x - f.x) / d) * l; u.z = f.z + ((u.z - f.z) / d) * l; } }

  private petStep(p: PetU, i: number, dt: number) {
    p.hide = Math.max(0, p.hide - dt); if (p.down > 0) { p.down -= dt; if (p.down <= 0) { p.down = 0; p.hp = Math.round(p.max / 2); p.x = this.hero.x + (i - 1) * 1.2; p.z = this.hero.z + 0.8; this.ev.push({ t: 'back', pet: i }); } return; }
    if (p.busy > 0) { p.busy -= dt; return; } const f = this.aim(), d = PETS[p.id], bolt = d.atk === 'bolt'; p.atk -= dt;
    if (!f) { this.walk(p, this.hero.x + (i - 1) * 1.5, this.hero.z + 1.3, 5, dt); return; }
    const a = Math.atan2(p.x - f.x, p.z - f.z) + (bolt ? 0.12 : 0.05) * Math.sin(this.t * 0.7 + i * 2), base = Math.atan2(this.hero.x - f.x, this.hero.z - f.z) + [0.9, -0.9, 2.2][p.side], R = bolt ? 5.6 : f.r + 1.7, go = a + wrap(base - a) * 0.5;
    // 躲开脚下的朱砂痕：灵兽会看一半的招
    const z = this.zones.find((q) => !q.soft && q.t < 0.55 && q.id % 2 === 0 && inZone(q, p.x, p.z)); if (z) this.walk(p, p.x + (p.x - z.x || 0.1) * 3, p.z + (p.z - z.z || 0.1) * 3, 6.5, dt); else this.walk(p, f.x + Math.sin(go) * R, f.z + Math.cos(go) * R, 5.2, dt);
    p.yaw += wrap(Math.atan2(f.x - p.x, f.z - p.z) - p.yaw) * Math.min(1, dt * 7);
    if (p.atk <= 0 && near(p, f) < R + 1.6) { p.atk = 2.8 + i * 0.17; p.busy = 0.45; const to = this.target; this.ev.push({ t: 'bite', pet: i, to }); this.after(bolt ? 0.42 : 0.26, () => { if (this.foes[to]) this.deal(to, 0.61 * (this.has('tong') ? 1.5 : 1), p.el, 'pet', 0.19); }); }
  }
  private walk(u: { x: number; z: number }, x: number, z: number, v: number, dt: number) { const d = Math.hypot(x - u.x, z - u.z); if (d < 0.25) return; const s = Math.min(d, v * dt * Math.min(1, d / 1.2)); u.x += ((x - u.x) / d) * s; u.z += ((z - u.z) / d) * s; }

  /** 主角飞剑：走着也打，近身时更重 */
  private swordStep(dt: number) {
    const h = this.hero, f = this.aim(); h.atk -= dt; if (!f || h.atk > 0 || h.lock > 0) return; const d = near(h, f); if (d > 12) return; const n = h.combo++ % 3, close = d < f.r + 2.4, to = this.target, el = SWORDS[this.set.sword].el, r = 1 + 0.12 * ((this.set.swordRank ?? 1) - 1); h.atk = n === 2 ? 1.55 : 1.02;
    this.ev.push({ t: 'slash', n, to, near: close }); if (++this.strikes % 5 === 0 && this.sp < SP) { this.sp = Math.min(SP, this.sp + 1); this.ev.push({ t: 'sp', n: 1 }); }
    this.after(close ? 0.2 : 0.3, () => { this.deal(to, (n === 2 ? 1.25 : 0.72) * (close ? 1.25 : 1) * r, el, 'sword', n === 2 ? 0.4 : 0.13); if (n === 2 && this.has('jian')) this.foes.forEach((o, j) => { const c = this.foes[to]; if (!o.dead && c && near(o, c) < 3) this.deal(j, 0.92, el, 'sword', 0.13); }); });
  }

  /** 随心：替玩家放招。先接相生，再挑相克；下一环快好了就等一等 */
  pick() {
    const f = this.aim(); if (!f) return -1; const S = this.slots, len = (el: number, n = 0): number => (n >= 5 ? 0 : S.some((s) => s.skill.el === (el + 1) % 5) ? 1 + len((el + 1) % 5, n + 1) : 0);
    let b = -1, bs = -1e9; const live = this.qi && this.qi.t > 0.3, next = live ? S.map((s, i) => ({ s, i })).filter(({ s }) => sheng(this.qi!.el, s.skill.el) && (s.pet < 0 || this.pets[s.pet].down <= 0)) : [];
    if (next.length && !next.some(({ i }) => this.can(i)) && next.some(({ s }) => s.cd < Math.min(3, this.qi!.t - 0.4) && (s.skill.cost - this.sp) * 2.4 < this.qi!.t - 0.4) && this.chain >= 1) return -1;
    S.forEach((s, i) => { if (!this.can(i)) return; const k = s.skill; let v = (this.links(i) ? 6 : 0) + len(k.el) * 0.9 + (ke(k.el, f.el) ? 2.2 : ke(f.el, k.el) ? -0.8 : 0) - k.cost * 0.1; if (k.fx?.heal && this.hero.hp > this.hero.max * 0.8) v -= 1; if (k.fx?.sp && this.sp > 4) v -= 3; if (f.hp < this.atk * 2 && !this.links(i)) v -= 4; if (v > bs) { bs = v; b = i; } }); return b;
  }

  step(dt: number) {
    if (this.over) return; this.t += dt; const h = this.hero, slow = this.freeze > 0 ? 0 : this.bullet > 0 ? 0.28 : 1, fd = dt * slow; this.freeze = Math.max(0, this.freeze - dt); this.bullet = Math.max(0, this.bullet - dt); h.px = h.pz = 0;
    for (const k of ['inv', 'mercy', 'dash', 'dashCd', 'lock'] as const) h[k] = Math.max(0, h[k] - dt); if (this.sp < SP) this.sp = Math.min(SP, this.sp + dt / 2.4); if (this.qi && this.freeze <= 0 && (this.qi.t -= dt) <= 0) { this.qi = null; this.chain = 0; } for (const s of this.slots) s.cd = Math.max(0, s.cd - dt);
    const due = this.tasks.filter((q) => (q.t -= dt) <= 0); if (due.length) { this.tasks = this.tasks.filter((q) => q.t > 0); for (const q of due) { q.f(); if (this.over) return; } }
    if (this.freeze <= 0) { this.swordStep(dt); this.pets.forEach((p, i) => this.petStep(p, i, dt)); }
    if (fd) for (const f of this.foes) if (!f.dead) { this.foeStep(f, fd); if (this.over) return; }
    // 落点与飞弹
    for (const z of [...this.zones]) { if (z.live > 0) continue; z.t -= fd * (this.foes[z.foe]?.slow > 0 ? 0.55 : 1); if (z.t <= 0 && MOVES[z.key].k === 'rain') { this.ev.push({ t: 'zone', zone: z }); this.zones = this.zones.filter((q) => q !== z); this.sweep(z); if (this.over) return; } }
    for (const s of [...this.shots]) { s.x += s.vx * fd; s.z += s.vz * fd; s.life -= fd; let hit = near(s, h) < s.r + 0.35 && this.strike(HERO, s.m, s.el, s.foe); if (!hit) this.pets.forEach((p, i) => { if (!hit && p.down <= 0 && near(s, p) < s.r + 0.4) hit = this.strike(i, s.m, s.el, s.foe); }); if (this.over) return; if (hit || s.life <= 0) { this.shots = this.shots.filter((q) => q !== s); this.ev.push({ t: 'pop', shot: s, hit }); } }
    // 彼此不重叠，不出界
    const us = [...this.pets.filter((p) => p.down <= 0 && p.busy <= 0).map((p) => ({ u: p as { x: number; z: number }, r: 0.6 })), ...this.alive.filter((f) => !f.rush).map((f) => ({ u: f as { x: number; z: number }, r: f.r }))];
    for (let i = 0; i < us.length; i++) { for (let j = i + 1; j < us.length; j++) { const a = us[i], b = us[j], d = near(a.u, b.u) || 0.01, o = a.r + b.r - d; if (o > 0) { const x = ((b.u.x - a.u.x) / d) * o * 0.5, z = ((b.u.z - a.u.z) / d) * o * 0.5, k = a.r / (a.r + b.r); a.u.x -= x * (1 - k) * 2; a.u.z -= z * (1 - k) * 2; b.u.x += x * k * 2; b.u.z += z * k * 2; } } this.clamp(us[i].u, us[i].r); }
    if (this.auto && (this.botT -= dt) <= 0) { this.botT = 0.25; this.gap -= 0.25; if (this.sealable() >= 0) this.seal(); else if (this.gap <= 0) { const i = this.pick(); if (i >= 0) this.cast(i); } }
  }
}

/** 灵印改过的神通。mod 为 1 或 2，对应两种灵印 */
export function marked(id: string, mod?: number): Skill {
  const s = PETS[id].skill, m = mod ? PETS[id].marks[mod - 1].set : null; if (!m) return s;
  return { ...s, cd: m.cd ?? s.cd, cost: m.cost ?? s.cost, r: m.r ?? s.r, armor: m.armor ?? s.armor, hits: s.hits.map((h) => ({ t: h.t, m: h.m * (m.m ?? 1) })), fx: m.fx ?? s.fx };
}
