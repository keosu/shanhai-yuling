/** 五行战斗规则。纯逻辑、无随机数；每个操作返回事件列表，由演出层播放。 */
export type El = 0 | 1 | 2 | 3 | 4;
export const EL = ['木', '火', '土', '金', '水'] as const;
/** a 生 b */
export const sheng = (a: El | null, b: El) => a !== null && (a + 1) % 5 === b;
/** a 克 b */
export const ke = (a: El, b: El) => (a + 2) % 5 === b;
const K = 1.5;
/** 等级倍率：每级加基础值的一成 */
export const grow = (lv: number) => 1 + 0.1 * (lv - 1);

export interface Skill { name: string; cost: number; mult: number; armor: number; cd: number; desc: string; fx?: 'heal' | 'healAll' | 'veil' | 'burn' | 'boon'; /** 灼烧回合与倍率 */ turns?: number; hot?: number; /** 对破势之敌的额外倍率 */ vs?: number; /** 下回合追加灵力 */ gain?: number; /** 同时全体回复 */ mend?: boolean }
/** 灵印对神通的两种改法 */
export interface Mod { name: string; desc: string; set: Partial<Skill> }
export interface UnitDef { id: string; name: string; el: El; skills: [Skill, Skill] }
export interface Unit extends UnitDef { lv: number; hp: number; max: number; atk: number; cd: number; acted: boolean; guard: boolean; veil: boolean }
export type Kind = '攻' | '扫' | '蓄' | '击' | '吞';
export interface FoeDef { id: string; name: string; el: El; hp: number; atk: number; armor: number; boss: boolean; script: Kind[] }
export interface Foe extends FoeDef { lv: number; max: number; maxArmor: number; /** 2 刚破势 1 破势持续 0 正常 */ broken: 0 | 1 | 2; burn: number; step: number }
export interface Intent { kind: Kind; target: number; text: string }
export type Ev =
  | { t: 'cast'; u: number; big: boolean; el: El; sheng: boolean }
  | { t: 'hit'; dmg: number; sheng: boolean; ke: boolean; broken: boolean; hp: number }
  | { t: 'armor'; left: number; lost: number } | { t: 'break' } | { t: 'recover' }
  | { t: 'heal'; u: number; n: number; hp: number } | { t: 'veil'; u: number } | { t: 'burn'; n: number; hp: number; left: number } | { t: 'burnSet' } | { t: 'boon'; u: number; n: number }
  | { t: 'qi'; el: El | null } | { t: 'guard'; u: number } | { t: 'seal' }
  | { t: 'foe'; kind: Kind; target: number; fed: boolean } | { t: 'hurt'; u: number; dmg: number; ke: boolean; fed: boolean; guard: boolean; hp: number } | { t: 'down'; u: number }
  | { t: 'stun' } | { t: 'swallow'; el: El | null; r: 'heal' | 'choke' | 'none'; n: number; hp: number }
  | { t: 'turn'; n: number } | { t: 'over'; r: 'win' | 'lose' | 'sealed' };

export const UNITS: Record<string, UnitDef> = {
  lushu: { id: 'lushu', name: '鹿蜀', el: 0, skills: [{ name: '青藤', cost: 1, mult: 1, armor: 1, cd: 0, desc: '藤蔓破土，缠击敌人' }, { name: '如谣', cost: 2, mult: 2, armor: 2, cd: 2, desc: '清歌唤木，重击敌人；气血最低的灵兽回复一成', fx: 'heal' }] },
  wenyao: { id: 'wenyao', name: '文鳐', el: 4, skills: [{ name: '水箭', cost: 1, mult: 1, armor: 1, cd: 0, desc: '凝水成箭' }, { name: '夜飞', cost: 2, mult: 2, armor: 2, cd: 2, desc: '唤来夜色，化流星俯冲；本回合不会被选为目标', fx: 'veil' }] },
  bifang: { id: 'bifang', name: '毕方', el: 1, skills: [{ name: '火羽', cost: 1, mult: 1, armor: 1, cd: 0, desc: '振翅射出火羽' }, { name: '讹火', cost: 2, mult: 2, armor: 2, cd: 2, desc: '化作火凤贯穿敌人，灼烧两回合', fx: 'burn', turns: 2 }] },
  dangkang: { id: 'dangkang', name: '当康', el: 2, skills: [{ name: '獠击', cost: 1, mult: 1, armor: 1, cd: 0, desc: '猛冲而上，獠牙上挑' }, { name: '大穰', cost: 2, mult: 0, armor: 0, cd: 2, desc: '其鸣自叫，五谷丰登：不伤敌，下回合灵力加二', fx: 'boon', gain: 2 }] },
};
export const MODS: Record<string, [Mod, Mod]> = {
  lushu: [{ name: '春霖', desc: '如谣改为全体灵兽各回复一成', set: { fx: 'healAll', desc: '清歌唤木，重击敌人；全体灵兽各回复一成' } }, { name: '惊蛰', desc: '如谣多削一层护甲', set: { armor: 3, desc: '清歌唤木，重击敌人，可削三层护甲；气血最低的灵兽回复一成' } }],
  wenyao: [{ name: '沉星', desc: '夜飞伤害提高四分之一', set: { mult: 2.5 } }, { name: '归潮', desc: '夜飞冷却减为一回合', set: { cd: 1 } }],
  bifang: [{ name: '燎原', desc: '讹火灼烧延至三回合，且加倍', set: { turns: 3, hot: 2, desc: '化作火凤贯穿敌人，烈火灼烧三回合' } }, { name: '焚势', desc: '讹火对破势之敌伤害再加一半', set: { vs: 1.5, desc: '化作火凤贯穿敌人，灼烧两回合；对破势之敌伤害再加一半' } }],
  dangkang: [{ name: '满仓', desc: '大穰所得灵力加至三点', set: { gain: 3, desc: '五谷丰登：不伤敌，下回合灵力加三' } }, { name: '分穗', desc: '大穰同时为全体回复一成', set: { mend: true, desc: '五谷丰登：下回合灵力加二，全体灵兽回复一成' } }],
};
export const FOES: Record<string, FoeDef> = {
  dangkang: { id: 'dangkang', name: '当康', el: 2, hp: 240, atk: 25, armor: 2, boss: false, script: ['攻', '蓄', '击', '扫'] },
  bifang: { id: 'bifang', name: '毕方', el: 1, hp: 250, atk: 25, armor: 2, boss: false, script: ['扫', '攻', '蓄', '击'] },
  wenyao: { id: 'wenyao', name: '文鳐', el: 4, hp: 230, atk: 26, armor: 2, boss: false, script: ['攻', '蓄', '击', '扫'] },
  taotie: { id: 'taotie', name: '饕餮', el: 2, hp: 820, atk: 34, armor: 5, boss: true, script: ['攻', '扫', '吞', '蓄', '击'] },
};
export const SEAL_AT = 0.4, SP = 3, SP_MAX = 6, BURN = 10;
/** 心法编号，效果写在 Battle 各处 */
export type ArtId = 'xu' | 'sheng' | 'hou' | 'feng' | 'cang' | 'gui' | 'liu' | 'cheng' | 'yu';
export interface Setup { lv?: number; foeLv?: number; arts?: readonly string[]; mods?: Readonly<Record<string, number>> }

export class Battle {
  turn = 1; sp = SP; qi: El | null = null; units: Unit[]; foe: Foe; intent!: Intent; over: null | 'win' | 'lose' | 'sealed' = null; arts: string[]; lv: number; private next = 0; private free = false; private linger = 0;
  constructor(team: string[], foe: string, o: Setup = {}) {
    const lv = (this.lv = o.lv ?? 1), k = grow(lv), fl = o.foeLv ?? 1, q = grow(fl), hp = Math.round(100 * k); this.arts = [...(o.arts ?? [])]; if (this.has('xu')) this.sp = SP + 2; this.free = this.has('liu');
    this.units = team.map((id) => { const d = UNITS[id], m = o.mods?.[id]; return { ...d, skills: [d.skills[0], m === undefined ? d.skills[1] : { ...d.skills[1], ...MODS[id][m].set }] as [Skill, Skill], lv, hp, max: hp, atk: 20 * k, cd: 0, acted: false, guard: false, veil: false }; });
    const f = FOES[foe], fh = Math.round(f.hp * q); this.foe = { ...f, lv: fl, hp: fh, atk: f.atk * q, max: fh, maxArmor: f.armor, broken: 0, burn: 0, step: 0 }; this.plan();
  }
  has(a: ArtId) { return this.arts.includes(a); }
  /** 流云：每回合首个本命技不耗灵力 */
  cost(i: number, big: boolean) { return !big && this.free ? 0 : this.units[i].skills[+big].cost; }
  /** 本回合已无事可做 */
  spent() { return this.sp === 0 && !this.units.some((_, i) => !this.why(i, false)); }
  private alive() { return this.units.map((u, i) => ({ u, i })).filter((o) => o.u.hp > 0); }
  /** 意图目标：攻 优先打被自己克制的灵兽；击 打气血最高的；隐身者不可选 */
  private aim(kind: Kind) {
    const a = this.alive(), v = a.filter((o) => !o.u.veil), l = v.length ? v : a;
    if (kind === '击') return l.reduce((m, o) => (o.u.hp > m.u.hp ? o : m)).i;
    return (l.find((o) => ke(this.foe.el, o.u.el)) ?? l.reduce((m, o) => (o.u.hp < m.u.hp ? o : m))).i;
  }
  private plan() {
    const kind = this.foe.script[this.foe.step % this.foe.script.length], target = this.aim(kind), n = this.units[target].name;
    const text = { 攻: `攻击${n}`, 扫: '横扫全体', 蓄: '蓄力，下回合重击', 击: `重击${n}`, 吞: '吞噬场上之气' }[kind];
    this.intent = { kind, target, text };
  }
  preview(i: number, big: boolean) {
    const u = this.units[i], s = u.skills[+big], S = sheng(this.qi, u.el), C = ke(u.el, this.foe.el), B = this.foe.broken > 0; if (!s.mult) return { dmg: 0, sheng: S, ke: false, broken: B, armor: 0 };
    return { dmg: Math.round(u.atk * s.mult * (S ? K : 1) * (C ? (this.has('feng') ? 1.75 : K) : 1) * (B ? K * (s.vs ?? 1) : 1)), sheng: S, ke: C, broken: B, armor: C && !B ? Math.min(this.foe.armor, s.armor) : 0 };
  }
  /** 不能出手的原因；可以则为 null */
  why(i: number, big: boolean) {
    const u = this.units[i];
    return this.over ? '战斗已结束' : u.hp <= 0 ? '已力竭' : u.acted ? '本回合已出手' : big && u.cd > 0 ? `冷却 ${u.cd} 回合` : this.sp < this.cost(i, big) ? '灵力不足' : null;
  }
  act(i: number, big: boolean): Ev[] {
    if (this.why(i, big)) return [];
    const u = this.units[i], s = u.skills[+big], f = this.foe, p = this.preview(i, big), ev: Ev[] = [{ t: 'cast', u: i, big, el: u.el, sheng: p.sheng }];
    this.sp -= this.cost(i, big); if (!big) this.free = false; u.acted = true; if (big) u.cd = s.cd + 1;
    if (s.mult) { f.hp = Math.max(0, f.hp - p.dmg); ev.push({ t: 'hit', ...p, hp: f.hp }); }
    if (p.armor) { f.armor -= p.armor; ev.push({ t: 'armor', left: f.armor, lost: p.armor }); if (f.armor <= 0) { f.broken = 2; this.linger = this.has('cheng') ? 1 : 0; ev.push({ t: 'break' }); if (this.has('gui')) this.mend(ev, 0.1); } }
    if (s.fx === 'heal') { const w = this.alive().reduce((m, o) => (o.u.hp / o.u.max < m.u.hp / m.u.max ? o : m)); this.mend(ev, 0.1, w.i); }
    if (s.fx === 'healAll' || s.mend) this.mend(ev, 0.1); if (s.gain) { this.next += s.gain; ev.push({ t: 'boon', u: i, n: s.gain }); } if (p.sheng && this.has('sheng')) this.mend(ev, 0.08, i);
    if (s.fx === 'veil') { u.veil = true; ev.push({ t: 'veil', u: i }); if (this.intent.target === i) this.plan(); }
    if (s.fx === 'burn' && f.hp > 0) { f.burn = s.turns ?? 2; this.hot = s.hot ?? 1; ev.push({ t: 'burnSet' }); }
    this.qi = u.el; ev.push({ t: 'qi', el: u.el });
    if (f.hp <= 0) this.finish('win', ev);
    return ev;
  }
  private hot = 1;
  /** 回复最大气血的若干成；不指定则全体 */
  private mend(ev: Ev[], k: number, only?: number) { for (const { u, i } of this.alive()) { if (only !== undefined && i !== only) continue; const n = Math.min(Math.round(u.max * k), u.max - u.hp); if (n > 0) { u.hp += n; ev.push({ t: 'heal', u: i, n, hp: u.hp }); } } }
  canGuard(i: number) { const u = this.units[i]; return !this.over && this.sp >= 1 && u.hp > 0 && !u.guard; }
  guard(i: number): Ev[] { if (!this.canGuard(i)) return []; this.sp--; this.units[i].guard = true; return [{ t: 'guard', u: i }]; }
  whySeal() { const f = this.foe; return this.over ? '战斗已结束' : f.boss ? '恶兽不可收服' : !f.broken ? '须先破势' : f.hp > f.max * SEAL_AT ? '气血须低于四成' : this.sp < 1 ? '灵力不足' : null; }
  seal(): Ev[] { if (this.whySeal()) return []; this.sp--; const ev: Ev[] = [{ t: 'seal' }]; this.finish('sealed', ev); return ev; }
  private finish(r: 'win' | 'lose' | 'sealed', ev: Ev[]) { this.over = r; ev.push({ t: 'over', r }); }

  end(): Ev[] {
    if (this.over) return [];
    const f = this.foe, ev: Ev[] = [];
    if (f.burn > 0) { const n = Math.round(BURN * grow(this.lv) * this.hot * (this.has('yu') ? 2 : 1)); f.burn--; f.hp = Math.max(0, f.hp - n); ev.push({ t: 'burn', n, hp: f.hp, left: f.burn }); if (f.hp <= 0) { this.finish('win', ev); return ev; } }
    if (f.broken === 2) {
      f.broken = 1; ev.push({ t: 'stun' });
      if (this.intent.kind === '蓄') f.step++; // 蓄力被打断，重击一并取消
    } else {
      if (f.broken === 1 && this.linger > 0) this.linger--; else if (f.broken === 1) { f.broken = 0; f.armor = f.maxArmor; ev.push({ t: 'recover' }); }
      this.foeAct(ev);
    }
    if (!this.alive().length) { this.finish('lose', ev); return ev; }
    if (f.hp <= 0) { this.finish('win', ev); return ev; }
    f.step++; this.turn++; this.sp = Math.min(SP_MAX, SP + this.next + (this.has('cang') ? Math.min(2, this.sp) : 0)); this.next = 0; this.free = this.has('liu');
    for (const u of this.units) { u.acted = false; u.guard = false; u.veil = false; if (u.cd > 0) u.cd--; }
    this.plan(); ev.push({ t: 'turn', n: this.turn });
    return ev;
  }
  /** 护灵后所受伤害的比例 */
  get ward() { return this.has('hou') ? 0.25 : 0.5; }
  /** 吞噬：得生己之气则愈，遇克己之气则噎 */
  get swallow() { const q = grow(this.foe.lv); return { heal: Math.round(80 * q), choke: Math.round(60 * q) }; }
  /** 敌人当前意图对某只灵兽的伤害 */
  threat(i: number, qi = this.qi) { const m = { 攻: 1, 扫: 0.6, 击: 2, 蓄: 0, 吞: 0 }[this.intent.kind], f = this.foe, u = this.units[i]; return Math.round(f.atk * m * (sheng(qi, f.el) ? K : 1) * (ke(f.el, u.el) ? K : 1) * (u.guard ? this.ward : 1)); }
  private foeAct(ev: Ev[]) {
    const f = this.foe, k = this.intent.kind, fed = sheng(this.qi, f.el);
    if (this.units[this.intent.target].veil || this.units[this.intent.target].hp <= 0) this.plan();
    const tg = this.intent.target; ev.push({ t: 'foe', kind: k, target: tg, fed: fed && k !== '蓄' && k !== '吞' });
    if (k === '蓄') return;
    if (k === '吞') {
      const q = this.qi; let r: 'heal' | 'choke' | 'none' = 'none', n = 0;
      if (fed) { r = 'heal'; n = Math.min(this.swallow.heal, f.max - f.hp); f.hp += n; } else if (q !== null && ke(q, f.el)) { r = 'choke'; n = this.swallow.choke; f.hp = Math.max(0, f.hp - n); }
      ev.push({ t: 'swallow', el: q, r, n, hp: f.hp }); this.qi = null; ev.push({ t: 'qi', el: null }); return;
    }
    const m = { 攻: 1, 扫: 0.6, 击: 2 }[k];
    for (const { u, i } of k === '扫' ? this.alive().filter((o) => !o.u.veil) : [{ u: this.units[tg], i: tg }]) {
      const C = ke(f.el, u.el), dmg = Math.round(f.atk * m * (fed ? K : 1) * (C ? K : 1) * (u.guard ? this.ward : 1));
      u.hp = Math.max(0, u.hp - dmg); ev.push({ t: 'hurt', u: i, dmg, ke: C, fed, guard: u.guard, hp: u.hp }); if (u.hp <= 0) ev.push({ t: 'down', u: i });
    }
    this.qi = f.el; ev.push({ t: 'qi', el: f.el });
  }
}
