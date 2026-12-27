import type * as THREE from 'three';
import { HERO, SEAL_AT, SP, type Duel, type Ev } from '../core/duel';
import { EL, MOVES, PETS, SWORDS, ke } from '../core/data';
import { stageOf } from '../core/progress';
import { h, seal } from './dom';
import { luopan } from './ornament';
import type { View } from '../render/view';
import { sfx } from '../fx/audio';

/** 头像与器物图标的来源，由主程序渲染并缓存 */
export interface Art { face(id: string): string; icon(id: string): string; hero: string }
export interface Acts { dash(): void; auto(v: boolean): void; told: string[]; tell(id: string): void; touch: boolean }
type Skill = { el: HTMLButtonElement; name: string; cd: HTMLElement; num: HTMLElement; hp: HTMLElement | null };
const KEYS = ['1', '2', '3'], PKEYS = ['Q', 'E', 'R'];

/** 初次遇到时才说一遍的提点：编号、时机、说法、触屏说法 */
const TIPS: [string, (d: Duel) => boolean, string, string?][] = [
  ['seal', (d) => d.sealable() >= 0, '它没力气了，按 <b>F</b> 收服它', '它没力气了，点<b>收服</b>'],
  ['red', (d) => d.zones.some((z) => !z.soft && z.t < z.T * 0.8), '地上<b>变红的地方</b>要挨打，走开就行；来不及就按<b>空格</b>闪避', '地上<b>变红的地方</b>要挨打，拖动左侧走开；来不及就点<b>闪避</b>'],
  ['walk', (d) => d.t > 0.8, '飞剑会自动攻击。用 <b>W A S D</b> 或点地面走位', '飞剑会自动攻击。拖动屏幕<b>左侧</b>走位'],
  ['cast', (d) => d.t > 6 && d.sp >= 2, '按 <b>1</b> 放大招，<b>2</b> 用法宝，<b>Q</b> 放灵兽技能', '点下面的图标放<b>技能</b>'],
  ['link', (d) => d.slots.some((_, i) => d.links(i)), '发亮的技能可以接上<b>连招</b>：现在放，伤害 +50%'],
  ['ke', (d) => d.t > 14 && d.foes.some((f) => !f.dead && f.armor > 0 && d.slots.some((s) => ke(s.skill.el, f.el))), '带<b>克</b>字的技能能打掉护甲，打光就<b>破防</b>：敌人停手，受伤 +50%'],
  ['wheel', (d) => d.chain >= 3, '连到第 5 招，会触发<b>五行轮转</b>，打全体敌人'],
];

/** 战斗界面：每帧读规则状态，只在有变化时改动页面 */
export class BattleUI {
  root = h('div', 'off'); private pops = h('div'); private d: Duel | null = null; private sk: Skill[] = []; private memo = new Map<HTMLElement | SVGElement, Record<string, string>>(); private e: Record<string, HTMLElement> = {}; private beads: HTMLElement[] = []; private wheel: SVGElement[] = []; private want: { i: number; t: number } | null = null; private tipT = 0; private tipGap = 0; private shown = -1; private acts!: Acts; private hover = false; private live = 0; private seats: { x: number; y: number; w: number; h: number; until: number }[] = [];
  constructor(private view: View, private art: Art) {
    this.root.id = 'battle'; this.pops.id = 'pops'; document.body.append(this.root, this.pops);
    addEventListener('keydown', (e) => { if (!this.d || e.repeat || this.root.classList.contains('off')) return; const k = e.key.toUpperCase(), i = KEYS.indexOf(k), j = PKEYS.indexOf(k), n = this.d.slots.findIndex((s) => s.pet >= 0); if (i >= 0 && i < n) this.press(i); else if (j >= 0 && n >= 0 && n + j < this.d.slots.length) this.press(n + j); else if (k === 'F') this.doSeal(); else if (k === 'T') this.toggle(); else if (k === ' ') { e.preventDefault(); this.acts.dash(); } });
  }
  /** 键或点击：此刻放不出就稍候片刻，条件一到便放 */
  press(i: number) {
    const d = this.d; if (!d || d.over) return; if (d.cast(i)) { this.want = null; this.kick(i, 'go'); return; } const s = d.slots[i], down = s.pet >= 0 && d.pets[s.pet].down > 0, wait = Math.max(s.cd, (s.skill.cost - d.sp) * 2.4, d.hero.lock, d.freeze);
    if (!down && wait < 0.9) { this.want = { i, t: 1.1 }; return; } this.kick(i, 'nope'); this.say(down ? `<b>${PETS[s.id].name}</b>倒下了，很快会回来` : s.cd > 0 ? `<b>${s.skill.name}</b>还在冷却` : '灵力不够', 1.1, true);
  }
  private kick(i: number, c: string) { const e = this.sk[i].el; e.classList.remove('go', 'nope'); void e.offsetWidth; e.classList.add(c); }
  private doSeal() { const d = this.d; if (!d || d.over) return; if (!d.seal()) this.say(d.foes.some((f) => f.tame) ? '先打到<b>破防</b>，再把生命打到 40% 以下，才能收服' : '这个敌人不能收服', 1.4, true); }
  private toggle() { const d = this.d; if (!d) return; d.auto = !d.auto; sfx.click(); this.acts.auto(d.auto); this.say(d.auto ? '<b>自动战斗：开</b>　自动走位和放招，随时可以接手' : '<b>自动战斗：关</b>　由你来放招', 1.8); }

  open(d: Duel, acts: Acts) {
    this.d = d; this.acts = acts; this.memo.clear(); this.want = null; this.shown = -1; this.tipT = 0; this.tipGap = 0.6; const r = this.root; r.innerHTML = ''; const q = (s: string) => r.querySelector(s) as HTMLElement;
    const n = d.slots.findIndex((s) => s.pet >= 0), skill = (i: number) => {
      const s = d.slots[i], pet = s.pet >= 0, b = h('button', `art e${s.skill.el} ${pet ? 'pet' : ''}`, `<span class="ic" style="background-image:url(${pet ? this.art.face(s.id) : this.art.icon(s.id)})"></span><i class="cd"></i><b class="cdn"></b>${seal(s.skill.el, EL[s.skill.el])}<em class="ke">克</em><span class="cost">${'<i></i>'.repeat(s.skill.cost)}</span>${pet ? '<span class="php"><i></i></span>' : ''}<span class="nm"><kbd>${pet ? PKEYS[i - n] : KEYS[i]}</kbd>${s.skill.name}</span>`);
      b.ariaLabel = s.skill.name; b.onpointerdown = (e) => { if (e.button) return; e.preventDefault(); this.press(i); }; b.onclick = (e) => { if (!e.detail) this.press(i); }; b.onpointerenter = (e) => { if (e.pointerType === 'mouse') { this.hover = true; this.say(`<b>${s.skill.name}</b> ${s.skill.desc}`, 99); } }; b.onpointerleave = () => { if (this.hover) { this.hover = false; this.tipT = 0; } };
      this.sk[i] = { el: b, name: s.skill.name, cd: b.querySelector('.cd')!, num: b.querySelector('.cdn')!, hp: b.querySelector('.php i') }; return b;
    };
    this.sk = []; r.append(h('section', 'foe', '<div class="plq"><header><span class="who"></span><span class="st"></span><span class="arm"></span></header><div class="bar"><i class="lag"></i><i class="hp"></i><u></u><b class="num"></b></div></div><div class="cue"><em></em><span><i></i></span></div><div class="pack"></div>'));
    const dock = h('section', 'dock'), L = h('div', 'wing'), R = h('div', 'wing'); d.slots.forEach((s, i) => (s.pet >= 0 ? R : L).append(skill(i))); dock.append(L, h('div', 'me', `<div class="face"><i style="background-image:url(${this.art.hero})"></i></div><div class="bar"><i class="lag"></i><i class="hp"></i><i class="sh"></i><b class="num"></b></div><div class="sp">${'<i><u></u></i>'.repeat(SP)}</div>`), R); r.append(dock);
    const side = h('section', 'side'), mk = (c: string, t: string, k: string, f: () => void) => { const b = h('button', c, `<span>${t}</span><i class="cd"></i><kbd>${k}</kbd>`); b.ariaLabel = t; b.onpointerdown = (e) => { if (e.button) return; e.preventDefault(); f(); }; b.onclick = (e) => { if (!e.detail) f(); }; side.append(b); return b; };
    this.e.auto = mk('auto', '自动', 'T', () => this.toggle()); this.e.seal = mk('seal', '收服', 'F', () => this.doSeal()); this.e.dash = mk('dash', '闪避', '空格', () => acts.dash()); this.e.seal.hidden = !d.set.waves.flat().some((w) => w.id in PETS && !w.echo); r.append(side);
    const w = h('section', 'wheel', `${luopan(EL)}<p></p>`); this.wheel = [...w.querySelectorAll('.n')] as SVGElement[]; const has = new Set(d.slots.map((s) => s.skill.el)); this.wheel.forEach((g, i) => g.classList.toggle('none', !has.has(i as 0))); r.append(w); this.e.tip = h('p', 'tip'); r.append(this.e.tip);
    Object.assign(this.e, { who: q('.who'), st: q('.st'), arm: q('.arm'), fhp: q('.foe .hp'), flag: q('.foe .lag'), fnum: q('.foe .num'), line: q('.foe .bar u'), cue: q('.cue'), cueC: q('.cue em'), cueI: q('.cue i'), pack: q('.pack'), foe: q('.foe'), hp: q('.me .hp'), lag: q('.me .lag'), sh: q('.me .sh'), num: q('.me .num'), me: q('.me'), chain: w.querySelector('p')! }); this.beads = [...r.querySelectorAll('.me .sp > i')] as HTMLElement[];
    r.classList.toggle('touch', acts.touch); r.classList.remove('off'); this.frame(0);
  }
  close() { this.root.classList.add('off'); this.d = null; }

  /** 改动前先比对，相同则不碰页面 */
  private set(e: HTMLElement | SVGElement, k: string, v: string) { let m = this.memo.get(e); if (!m) this.memo.set(e, (m = {})); if (m[k] === v) return false; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('.')) e.classList.toggle(k.slice(1), v === '1'); else (e as HTMLElement).style.setProperty(k, v); return true; }
  private cls(e: HTMLElement | SVGElement, c: string, on: boolean) { this.set(e, `.${c}`, on ? '1' : '0'); }
  frame(dt: number) {
    const d = this.d, E = this.e; if (!d) return; const pc = (n: number) => `${(Math.max(0, Math.min(1, n)) * 100).toFixed(1)}%`;
    if (this.want && !d.over) { this.want.t -= dt; const i = this.want.i; if (d.cast(i)) { this.kick(i, 'go'); this.want = null; } else if (this.want.t <= 0) this.want = null; }
    // 敌
    const f = d.aim() ?? d.foes[d.target], fi = d.target; if (f) {
      if (this.shown !== fi) { this.shown = fi; E.flag.style.transition = 'none'; } else if (E.flag.style.transition) E.flag.style.transition = '';
      this.set(E.who, 'html', `${seal(f.el, EL[f.el])}<h2>${f.name}</h2><small>${stageOf(Math.min(40, f.lv))}</small>`); this.set(E.fhp, 'width', pc(f.hp / f.max)); this.set(E.flag, 'width', pc(f.hp / f.max)); this.set(E.fnum, 'text', `${Math.max(0, f.hp)} / ${f.max}`); this.set(E.line, 'display', f.tame ? 'block' : 'none'); this.set(E.line, 'left', pc(SEAL_AT));
      this.set(E.arm, 'html', Array.from({ length: f.armorMax }, (_, i) => `<i style="--k:${Math.max(0, Math.min(1, f.armor - i)).toFixed(1)}"></i>`).join('')); this.set(E.st, 'text', [f.spent ? '可收服' : f.brk > 0 ? '破防' : f.bind > 0 ? '定身' : f.stun > 0 ? '眩晕' : '', f.burn > 0 ? '烧伤' : '', f.slow > 0 ? '减速' : ''].filter(Boolean).join(' '));
      const c = f.cast; this.cls(E.cue, 'on', !!c && !d.over); if (c) { this.set(E.cueC, 'text', c.mv.name); this.cls(E.cue, 'big', !!c.mv.big); this.set(E.cueI, 'width', pc(1 - c.t / c.T)); } this.cls(E.foe, 'weak', f.brk > 0);
    }
    const live = d.foes.map((x, i) => ({ x, i })).filter(({ x }) => !x.dead); this.set(E.pack, 'html', live.length > 1 ? live.map(({ x, i }) => `<button data-i="${i}" class="e${x.el} ${i === fi ? 'on' : ''}" type="button"><b>${x.name}</b><i style="width:${Math.ceil((x.hp / x.max) * 20) * 5}%"></i></button>`).join('') : ''); if (this.live !== live.length) { this.live = live.length; E.pack.onpointerdown = (e) => { const t = (e.target as HTMLElement).dataset.i; if (t) { d.fight(+t); sfx.click(); } }; }
    // 我
    const m = d.hero; this.set(E.hp, 'width', pc(m.hp / m.max)); this.set(E.lag, 'width', pc(m.hp / m.max)); this.set(E.sh, 'width', pc(m.shield / m.max)); this.set(E.num, 'text', `${Math.max(0, m.hp)} / ${m.max}`); this.cls(E.me, 'low', m.hp < m.max * 0.3); this.beads.forEach((b, i) => { const k = Math.max(0, Math.min(1, d.sp - i)); this.cls(b, 'full', k >= 1); this.set(b, '--k', k.toFixed(2)); });
    d.slots.forEach((s, i) => { const v = this.sk[i], p = s.pet >= 0 ? d.pets[s.pet] : null, down = !!p && p.down > 0, cd = down ? p!.down : s.cd, k = down ? p!.down / 12 : s.cd / s.skill.cd; this.set(v.cd, '--a', `${(Math.max(0, k) * 100).toFixed(0)}%`); this.set(v.num, 'text', cd > 0.05 ? String(Math.ceil(cd)) : ''); this.cls(v.el, 'dim', cd > 0 || d.sp < s.skill.cost); this.cls(v.el, 'down', down); this.cls(v.el, 'poor', d.sp < s.skill.cost); this.cls(v.el, 'next', !down && d.links(i)); this.cls(v.el, 'hot', !!f && !f.dead && ke(s.skill.el, f.el)); this.cls(v.el, 'held', this.want?.i === i); if (v.hp && p) this.set(v.hp, 'width', pc(p.hp / p.max)); });
    this.set(E.dash.querySelector('.cd') as HTMLElement, '--a', `${((m.dashCd / (d.has('liu') ? 0.8 : 1.6)) * 100).toFixed(0)}%`); this.cls(E.seal, 'ready', d.sealable() >= 0); this.cls(E.seal, 'no', d.sealable() < 0); this.cls(E.auto, 'on', d.auto);
    const qi = d.qi && d.qi.t > 0 ? d.qi.el : -1; this.wheel.forEach((g, i) => { this.cls(g, 'on', qi === i); this.cls(g, 'next', qi >= 0 && (qi + 1) % 5 === i); }); const goal = d.has('zhou') ? 4 : 5; this.set(E.chain, 'html', qi < 0 ? '按外圈顺序出招更强' : `<b>连招 ${Math.max(1, d.chain)}</b>下一招 ${seal((qi + 1) % 5, EL[(qi + 1) % 5])}${d.chain >= goal - 1 ? '<b class="hotw">触发五行轮转</b>' : ''}`);
    // 提点
    if (this.tipT > 0) { if (!this.hover) this.tipT -= dt; if (this.tipT <= 0) { this.set(E.tip, '.show', '0'); this.tipGap = 1.6; } } else if (!this.hover) { this.set(E.tip, '.show', '0'); if ((this.tipGap -= dt) <= 0 && !d.over) { const t = TIPS.find(([id, c]) => !this.acts.told.includes(id) && c(d)); if (t) { this.acts.tell(t[0]); this.say((this.acts.touch && t[3]) || t[2], 5.2); } } }
  }
  private say(t: string, s: number, warn = false) { const e = this.e.tip; this.set(e, 'html', t); this.cls(e, 'warn', warn); this.set(e, '.show', '1'); this.tipT = s; }
  on(ev: Ev) {
    if (!this.d) return; const bump = (e: HTMLElement, c: string) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
    if (ev.t === 'hurt') { if (ev.who === HERO) bump(this.e.me, 'shake'); else { const i = this.d.slots.findIndex((s) => s.pet === ev.who); if (i >= 0) bump(this.sk[i].el, 'shake'); } } else if (ev.t === 'break') bump(this.e.foe, 'crack'); else if (ev.t === 'spawn' && ev.wave) this.say(`第 ${ev.wave + 1} 波敌人来了`, 1.8); else if (ev.t === 'cast' && ev.chain > 1) bump(this.e.chain, 'pulse');
  }
  get swordName() { return this.d ? SWORDS[this.d.set.sword].name : ''; }
  moveName(k: string) { return MOVES[k]?.name ?? ''; }

  /** 场景坐标处弹出书法字或伤害数。小数字太密时略去一些 */
  /** 跳字找座位：绕着落点一圈圈试，挑一个不压住别的字的位置；字越要紧越靠近落点 */
  private seat(x: number, y: number, len: number, cls: string) {
    const now = performance.now(), big = /huge|stamp/.test(cls) ? 8 : /big/.test(cls) ? 4.6 : /word|hurt/.test(cls) ? 3.6 : /sm|burn/.test(cls) ? 1.9 : 2.7, w = big * (0.3 + len * (/word|huge|stamp/.test(cls) ? 0.5 : 0.28)), rem = parseFloat(getComputedStyle(document.documentElement).fontSize), W = (w * rem / innerWidth) * 100, H = (big * 0.46 * rem / innerHeight) * 100; this.seats = this.seats.filter((s) => s.until > now); let best = { x, y }, low = Infinity;
    for (let i = 0; i < 20 && low > 0; i++) { const a = i * 2.4 - 1.57, r = i ? 1.6 + Math.sqrt(i) * 1.7 : 0, px = Math.min(94, Math.max(6, x + Math.cos(a) * r * 1.1)), py = Math.min(80, Math.max(15, y + Math.sin(a) * r * 1.5)); let over = 0; for (const s of this.seats) { const ox = W + s.w - Math.abs(px - s.x), oy = H + s.h - Math.abs(py - s.y); if (ox > 0 && oy > 0) over += Math.min(ox / W, 1) * Math.min(oy / H, 1); } if (over < low - 1e-3) { low = over; best = { x: px, y: py }; } }
    this.seats.push({ ...best, w: W, h: H, until: now + (/word|huge|stamp/.test(cls) ? 1000 : 620) }); return best;
  }
  pop(at: THREE.Vector3, text: string, cls: string) {
    const n = this.pops.childElementCount; if ((n > 22 && /burn|sm/.test(cls)) || n > 40) return; const v = at.clone().project(this.view.camera); if (v.z > 1) return; const e = h('div', `pop ${/^\+?\d+$/.test(text) ? 'n' : ''} ${cls}`, `<span>${text}</span>`), q = this.seat((v.x + 1) * 50, (1 - v.y) * 50, text.length, cls); e.style.left = `${q.x.toFixed(1)}%`; e.style.top = `${q.y.toFixed(1)}%`; this.pops.append(e); setTimeout(() => e.remove(), /huge|stamp/.test(cls) ? 1700 : /word/.test(cls) ? 1300 : /sm|burn/.test(cls) ? 800 : 1050);
  }
}
