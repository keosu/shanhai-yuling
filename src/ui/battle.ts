import type * as THREE from 'three';
import { Battle, EL, El, Ev, SEAL_AT, SP } from '../core/battle';
import { cn } from '../core/progress';
import { h, seal } from './dom';
import { luopan } from './ornament';
import type { View } from '../render/view';
import type { Hud } from '../battle/stage';
import { sfx } from '../fx/audio';

export type Act = { t: 'act'; u: number; big: boolean } | { t: 'guard'; u: number } | { t: 'seal' } | { t: 'end' };
const TIPS = ['罗盘外圈为<b>相生</b>：先让木系出手，再接火系，后者伤害提高一半', '<b>克制</b>敌人的灵兽能削去它的护甲；护甲削尽即<b>破势</b>，它会停手一回合', '看准敌人的意图：重击来时用<b>护灵</b>减半，或让文鳐<b>夜飞</b>避开', '破势且气血低于四成时，可以<b>封灵</b>收服'];

/** 战斗界面：只读规则状态，点击转为行动回调。 */
export class BattleUI implements Hud {
  root = h('div', 'off'); private b!: Battle; private cards: { el: HTMLElement; hp: HTMLElement; lag: HTMLElement; num: HTMLElement; hit: HTMLElement; sk: HTMLButtonElement[]; gd: HTMLButtonElement }[] = []; private foe!: Record<'hp' | 'lag' | 'pre' | 'num' | 'arm' | 'st' | 'int', HTMLElement>; private sp!: HTMLElement; private tip!: HTMLElement; private endB!: HTMLButtonElement; private sealB!: HTMLButtonElement; private wheel: SVGElement[] = []; private pops = h('div'); locked = true; onAct: (a: Act) => void = () => {}; private hover: [number, boolean] | null = null; private hp: number[] = []; private fhp = 0; private guide = 0;
  constructor(private view: View) {
    this.root.id = 'battle'; this.pops.id = 'pops'; document.body.append(this.root, this.pops);
    addEventListener('keydown', (e) => { if (this.locked || e.repeat || this.root.classList.contains('off')) return; const k = e.key.toLowerCase(), i = '123'.indexOf(k), j = 'qwe'.indexOf(k), g = 'asd'.indexOf(k); if (i >= 0) this.fire({ t: 'act', u: i, big: false }); else if (j >= 0) this.fire({ t: 'act', u: j, big: true }); else if (g >= 0) this.fire({ t: 'guard', u: g }); else if (k === 'f') this.fire({ t: 'seal' }); else if (k === ' ' || k === 'enter') { e.preventDefault(); this.fire({ t: 'end' }); } });
  }
  private fire(a: Act) {
    if (this.locked) return; const why = a.t === 'act' ? this.b.why(a.u, a.big) : a.t === 'guard' ? (this.b.canGuard(a.u) ? null : this.b.sp < 1 ? '灵力不足' : '已有护灵') : a.t === 'seal' ? this.b.whySeal() : null;
    if (why) { this.say(why, true); return; } sfx.click(); this.hover = null; this.onAct(a);
  }
  open(b: Battle, faces: Record<string, string>, guide: boolean) {
    this.b = b; this.guide = guide ? 1 : 0; const r = this.root; r.innerHTML = ''; this.cards = []; this.hp = b.units.map((u) => u.hp); this.fhp = b.foe.hp;
    const top = h('section', 'foe', `<div class="plq"><header>${seal(b.foe.el, EL[b.foe.el])}<h2>${b.foe.name}</h2><small>${cn(b.foe.lv)}层</small><span class="st"></span><span class="arm"></span></header><div class="bar"><i class="lag"></i><i class="hp"></i><i class="pre"></i>${b.foe.boss ? '' : `<u style="left:${SEAL_AT * 100}%" title="低于此线且破势时可封灵"></u>`}<b class="num"></b></div></div><div class="int"></div>`), q = (s: string) => top.querySelector(s) as HTMLElement; this.foe = { hp: q('.hp'), lag: q('.lag'), pre: q('.pre'), num: q('.num'), arm: q('.arm'), st: q('.st'), int: q('.int') }; r.append(top);
    const dock = h('section', 'dock'); b.units.forEach((u, i) => {
      const c = h('article', `unit e${u.el}`, `<div class="sheet"></div><div class="face"><i style="background-image:url(${faces[u.id]})"></i></div><div class="info"><h3>${u.name}${seal(u.el, EL[u.el])}<b class="num"></b></h3><div class="bar"><i class="lag"></i><i class="hp"></i></div></div><span class="hit"></span>`), row = h('div', 'row');
      const sk = u.skills.map((s, k) => { const x = h('button', 'sk'); x.onclick = () => this.fire({ t: 'act', u: i, big: !!k }); x.onpointerenter = x.onfocus = () => { this.hover = [i, !!k]; this.refresh(); this.say(`<b>${s.name}</b> ${s.desc}`); }; x.onpointerleave = x.onblur = () => { this.hover = null; this.refresh(); this.say(''); }; row.append(x); return x; });
      const gd = h('button', 'gd', '<span>护</span>'); gd.ariaLabel = `护灵${u.name}`; gd.onclick = () => this.fire({ t: 'guard', u: i }); gd.onpointerenter = () => this.say(`<b>护灵</b> 耗一点灵力，本回合该灵兽只受${b.has('hou') ? '四分之一' : '一半'}伤害`); gd.onpointerleave = () => this.say(''); row.append(gd); c.append(row); dock.append(c); this.cards.push({ el: c, hp: c.querySelector('.hp')!, lag: c.querySelector('.lag')!, num: c.querySelector('.num')!, hit: c.querySelector('.hit')!, sk, gd });
    }); r.append(dock);
    const side = h('section', 'side', '<div class="sp"></div>'); this.sp = side.firstChild as HTMLElement; const acts = h('div', 'acts'); this.sealB = h('button', 'seal', '<span>封灵</span>'); this.sealB.onclick = () => this.fire({ t: 'seal' }); this.sealB.hidden = b.foe.boss; this.endB = h('button', 'end', '<span>收势</span>'); this.endB.title = '结束回合'; this.endB.onclick = () => this.fire({ t: 'end' }); this.endB.onpointerenter = () => this.say('<b>收势</b> 结束本回合，轮到敌人出手'); this.endB.onpointerleave = () => this.say(''); acts.append(this.sealB, this.endB); side.append(acts); r.append(side);
    const w = h('section', 'wheel', `${luopan(EL)}<p>外环相生 · 内星相克</p>`); this.wheel = [...w.querySelectorAll('.n')] as SVGElement[]; r.append(w); this.tip = h('p', 'tip'); r.append(this.tip); r.classList.remove('off'); this.refresh(); this.say('');
  }
  close() { this.root.classList.add('off'); this.locked = true; }
  lock(v: boolean) { this.locked = v; this.root.classList.toggle('lock', v); if (v) this.hover = null; this.refresh(); if (!v) this.say(''); }
  private say(t: string, warn = false) { if (!t && this.guide && this.b.turn <= TIPS.length) t = TIPS[Math.min(TIPS.length, this.b.turn) - 1]; this.tip.innerHTML = t; this.tip.classList.toggle('warn', warn); this.tip.classList.toggle('show', !!t); }
  private lost(v: Ev) { if ('hp' in v) { if (v.t === 'hurt' || v.t === 'heal') this.hp[v.u] = v.hp; else this.fhp = v.hp; } }
  private arm: number | null = null; private qi: El | null = null;
  /** 演出推进到某事件时更新对应读数 */
  sync(v: Ev) {
    this.lost(v); if (v.t === 'armor') this.arm = v.left; if (v.t === 'recover') this.arm = null; if (v.t === 'qi') this.qi = v.el; if (v.t === 'turn') this.arm = null;
    if (v.t === 'hurt') { const e = this.cards[v.u].el; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); } this.refresh();
  }
  refresh() {
    const b = this.b; if (!b) return; const f = b.foe, pc = (n: number) => `${Math.max(0, n * 100)}%`; this.foe.hp.style.width = this.foe.lag.style.width = pc(this.fhp / f.max); this.foe.num.textContent = `${this.fhp} / ${f.max}`;
    const n = this.arm ?? f.armor; this.foe.arm.innerHTML = Array.from({ length: f.maxArmor }, (_, i) => `<i class="${i < n ? '' : 'x'}"></i>`).join(''); this.foe.st.textContent = [n <= 0 && f.broken ? '破势' : '', f.burn > 0 ? `灼烧 ${f.burn}` : ''].filter(Boolean).join(' · ');
    const pv = this.hover && !b.why(...this.hover) ? b.preview(...this.hover) : null; this.foe.pre.style.right = pc(1 - this.fhp / f.max); this.foe.pre.style.width = pv ? pc(Math.min(pv.dmg, this.fhp) / f.max) : '0'; [...this.foe.arm.children].forEach((e, i) => e.classList.toggle('will', !!pv && i < n && i >= n - pv.armor));
    const it = b.intent, stun = f.broken === 2, K = { 攻: 1, 扫: 0.6, 蓄: 0, 击: 2, 吞: 0 }[it.kind], dmg = (i: number) => b.threat(i), hitAll = it.kind === '扫';
    this.foe.int.innerHTML = b.over ? '' : stun ? '<em>停</em><span>破势，本回合无法行动</span>' : `<em class="k${it.kind}">${it.kind}</em><span>${it.text}${K && !hitAll ? ` <b>${dmg(it.target)}</b>` : ''}${it.kind === '吞' ? ' · 得火气则愈，遇木气则噎' : ''}</span>`;
    b.units.forEach((u, i) => {
      const c = this.cards[i], hp = this.hp[i]; c.hp.style.width = c.lag.style.width = pc(hp / u.max); c.num.innerHTML = `${hp}<small>/${u.max}</small>`; const threat = !this.locked && !stun && K > 0 && u.hp > 0 && !u.veil && (hitAll || it.target === i); c.hit.textContent = threat ? `将受 ${dmg(i)}` : ''; c.el.classList.toggle('aim', threat); c.el.classList.toggle('dead', hp <= 0); c.el.classList.toggle('guard', u.guard); c.el.classList.toggle('veil', u.veil); c.el.classList.toggle('acted', u.acted);
      u.skills.forEach((s, k) => { const x = c.sk[k], y = b.why(i, !!k), p = b.preview(i, !!k); x.classList.toggle('no', !!y || this.locked); x.title = `${'1 2 3'.split(' ')[i] && (k ? 'QWE'[i] : i + 1)}`; const html = `<b>${s.name}</b><span class="cost">${'<i></i>'.repeat(b.cost(i, !!k))}</span><span class="d">${u.cd > 0 && k ? `冷却 ${u.cd}` : s.mult ? `伤 ${p.dmg}` : `灵 +${s.gain}`}</span>${p.ke ? '<em class="c">克</em>' : ''}${p.sheng && s.mult ? '<em class="s">生</em>' : ''}`; if (x.dataset.h !== html) { x.innerHTML = html; x.dataset.h = html; } }); c.gd.classList.toggle('no', this.locked || !b.canGuard(i)); c.gd.classList.toggle('on', u.guard);
    });
    this.sp.innerHTML = `<span>灵力</span><div>${Array.from({ length: Math.max(SP, b.sp) }, (_, i) => `<i class="${i < b.sp ? '' : 'x'}"></i>`).join('')}</div><small>第${b.turn > 10 ? b.turn : cn(b.turn)}回合</small>`; this.sealB.classList.toggle('no', this.locked || !!b.whySeal()); this.sealB.classList.toggle('ready', !this.locked && !b.whySeal()); this.sealB.title = b.whySeal() ?? '收服它'; this.endB.classList.toggle('no', this.locked); this.endB.classList.toggle('ready', !this.locked && b.spent());
    this.wheel.forEach((g, i) => { g.classList.toggle('on', this.qi === i); g.classList.toggle('next', this.qi !== null && (this.qi + 1) % 5 === i); });
  }
  begin() { this.qi = this.b.qi; this.arm = null; this.fhp = this.b.foe.hp; this.hp = this.b.units.map((u) => u.hp); this.lock(false); }
  /** 场景坐标处弹出书法字或伤害数 */
  pop(at: THREE.Vector3, text: string, cls: string) {
    const v = at.clone().project(this.view.camera), e = h('div', `pop ${cls}`, `<span>${text}</span>`); if (v.z > 1) return; e.style.left = `${Math.min(94, Math.max(6, (v.x + 1) * 50))}%`; e.style.top = `${Math.min(80, Math.max(12, (1 - v.y) * 50))}%`; this.pops.append(e); setTimeout(() => e.remove(), cls === 'big' || cls === 'stamp' ? 1700 : 1300);
  }
}
