import { EL, MODS, SEAL_AT, UNITS, grow } from '../core/battle';
import { ARTS, CAP, type Gain, type Save, cn, goal, learn, need, pending, swap } from '../core/progress';
import { sfx } from '../fx/audio';
import { h, seal } from './dom';

export type Tab = 'beast' | 'art' | 'set';
export interface Lore { el: number; name: string; text: string; cite: string }
export interface Hooks { change(): void; night(): void; mute(): void; reset(): void; opened(v: boolean): void }
export interface CardInfo { id: string; note: string; rows: [string, string][]; act: string; go: () => void }
const TABS: [Tab, string][] = [['beast', '灵兽'], ['art', '心法'], ['set', '起居']];

/** 探索时的题签、山海册页、图鉴立轴与战后文书 */
export class Folio {
  private hud = h('div'); private place!: HTMLElement; private quest!: HTMLElement; private card = h('aside'); private veil = h('div', 'veil'); private tab: Tab = 'beast'; private pick = 'lushu'; private from: HTMLElement | null = null; private asked = false; private dots: Record<Tab, HTMLElement> = {} as never; private nightB!: HTMLButtonElement;
  constructor(private s: Save, private faces: Record<string, string>, private lore: Record<string, Lore>, private on: Hooks) {
    this.hud.id = 'hud'; this.card.id = 'card'; this.card.hidden = true; this.veil.hidden = true;
    this.place = h('section', 'place'); this.quest = h('section', 'quest'); const nav = h('nav');
    const add = (ch: string, label: string, f: () => void) => { const b = h('button', 'md', `<span>${ch}</span><small>${label}</small><i></i>`); b.ariaLabel = label; b.onclick = () => { sfx.click(); f(); }; nav.append(b); return b; };
    this.dots.beast = add('灵', '灵兽', () => this.open('beast')); this.dots.art = add('法', '心法', () => this.open('art')); this.nightB = add('夜', '入夜', () => this.on.night()); this.nightB.id = 'time'; this.dots.set = add('居', '起居', () => this.open('set'));
    this.hud.append(this.place, this.quest, nav); document.body.append(this.hud, this.card, this.veil); this.veil.onclick = (e) => { if (e.target === this.veil) this.close(); }; addEventListener('keydown', (e) => { if (e.key === 'Escape') { this.close(); this.show(null); } }); this.refresh();
  }
  get isOpen() { return !this.veil.hidden; }
  refresh() {
    const s = this.s, top = s.lv >= CAP, [a, b] = goal(s); this.place.innerHTML = `<div class="rod"></div><div class="strip"><h1>招摇山</h1><span>第一境</span><em>御灵</em></div><div class="rod"></div><i class="tas"></i>`;
    this.quest.innerHTML = `<div class="lv"><b>炼气${cn(s.lv)}层</b><div class="bar"><i class="hp" style="width:${top ? 100 : (s.xp / need(s.lv)) * 100}%"></i></div><small>${top ? '圆满' : `${s.xp} / ${need(s.lv)}`}</small></div><p><b>${a}</b>${b}</p>`;
    this.dots.art.classList.toggle('new', !!pending(s)); this.dots.beast.classList.toggle('new', s.marks.some((m) => s.mods[m] === undefined)); this.nightB.querySelector('span')!.textContent = s.night ? '晨' : '夜'; this.nightB.querySelector('small')!.textContent = s.night ? '破晓' : '入夜'; this.nightB.ariaLabel = s.night ? '破晓' : '入夜';
  }

  // ---------- 图鉴立轴 ----------
  show(c: CardInfo | null) {
    this.card.hidden = !c; if (!c) return; const l = this.lore[c.id];
    this.card.innerHTML = `<div class="rod"></div><div class="body"><div class="face big"><i style="background-image:url(${this.faces[c.id]})"></i></div><header><h2>${l.name}</h2>${seal(l.el, EL[l.el])}</header><p class="note">${c.note}</p><blockquote><q>${l.text}</q><cite>${l.cite}</cite></blockquote><dl>${c.rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div><div class="rod"></div>`;
    const b = h('button', 'btn', `<span>${c.act}</span>`); b.onclick = () => { sfx.click(); c.go(); }; this.card.querySelector('.body')!.append(b);
  }

  // ---------- 册页 ----------
  open(t: Tab, id?: string) { if (this.veil.hidden) this.from = document.activeElement as HTMLElement; this.tab = t; if (id && this.s.owned.includes(id)) this.pick = id; this.asked = false; this.show(null); this.veil.hidden = false; this.on.opened(true); this.draw(); (this.veil.querySelector('.tabs .on') as HTMLElement).focus(); }
  close() { if (this.veil.hidden) return; this.veil.hidden = true; this.on.opened(false); this.refresh(); this.from?.focus?.(); }
  private draw() {
    const book = h('div', 'book'), tabs = h('div', 'tabs'), L = h('div', 'page l'), R = h('div', 'page r'); book.setAttribute('role', 'dialog'); book.ariaLabel = '山海册页';
    for (const [k, n] of TABS) { const b = h('button', k === this.tab ? 'on' : '', `<span>${n}</span>`); b.onclick = () => { sfx.click(); this.tab = k; this.draw(); }; tabs.append(b); }
    const x = h('button', 'shut', '<span>合卷</span>'); x.onclick = () => { sfx.click(); this.close(); }; book.append(tabs, L, R, x); ({ beast: () => this.beasts(L, R), art: () => this.arts(L, R), set: () => this.settings(L, R) })[this.tab](); this.veil.replaceChildren(book);
  }
  private beasts(L: HTMLElement, R: HTMLElement) {
    const s = this.s, k = grow(s.lv); L.innerHTML = '<h2 class="hd">随行灵兽</h2><p class="sub">三席出战，居首者伴你同游</p>'; const seats = h('div', 'seats');
    s.team.forEach((id, i) => { const u = UNITS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `<div class="face"><i style="background-image:url(${this.faces[id]})"></i></div><b>${u.name}</b><small>${['首席', '次席', '末席'][i]}</small>`); b.onclick = () => { sfx.click(); this.pick = id; this.draw(); }; seats.append(b); }); L.append(seats);
    const rest = s.owned.filter((x) => !s.team.includes(x)); L.append(h('h3', 'sec', '山中休憩')); const box = h('div', 'seats rest'); for (const id of rest) { const u = UNITS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `<div class="face"><i style="background-image:url(${this.faces[id]})"></i></div><b>${u.name}</b>`); b.onclick = () => { sfx.click(); this.pick = id; this.draw(); }; box.append(b); }
    if (!rest.length) box.append(h('p', 'sub', s.owned.includes('dangkang') ? '无' : '草甸之上，当康正在寻食')); L.append(box);
    const id = this.pick, u = UNITS[id], l = this.lore[id], m = s.mods[id], big = m === undefined ? u.skills[1] : { ...u.skills[1], ...MODS[id][m].set }, at = s.team.indexOf(id);
    R.innerHTML = `<header class="who"><div class="face big"><i style="background-image:url(${this.faces[id]})"></i></div><div><h2>${l.name}${seal(u.el, EL[u.el])}</h2><p>气血 ${Math.round(100 * k)}　攻击 ${Math.round(20 * k)}</p><p class="sub">${l.text}</p></div></header><dl class="sks"><dt>${u.skills[0].name}<small>一灵力</small></dt><dd>${u.skills[0].desc}，伤害 ${Math.round(20 * k)}</dd><dt>${big.name}<small>二灵力</small></dt><dd>${big.desc}${big.mult ? `，伤害 ${Math.round(20 * k * big.mult)}` : ''}，冷却${cn(big.cd)}回合</dd></dl><h3 class="sec">灵印</h3>`;
    const has = s.marks.includes(id), mods = h('div', 'mods'); MODS[id].forEach((q, i) => { const b = h('button', `mod ${m === i ? 'on' : ''}`, `<b>${q.name}</b><span>${q.desc}</span>`); b.disabled = !has; b.setAttribute('aria-pressed', String(m === i)); b.onclick = () => { sfx.sheng(u.el); s.mods[id] = i; this.on.change(); this.draw(); }; mods.append(b); }); R.append(mods);
    if (!has) R.append(h('p', 'sub', id === 'lushu' ? '斩饕餮可得此印，择一改易神通' : `再度封灵${u.name}可得此印，择一改易神通`)); else if (m === undefined) R.append(h('p', 'sub', '灵印已得，择其一，日后可随时改换'));
    if (at < 0) { const row = h('div', 'swap', '<span>换下</span>'); s.team.forEach((o, i) => { const b = h('button', 'btn sm', `<span>${UNITS[o].name}</span>`); b.onclick = () => { sfx.sheng(u.el); swap(s, i, id); this.on.change(); this.draw(); }; row.append(b); }); R.append(row); }
    else if (at > 0) { const b = h('button', 'btn sm', '<span>移至首席</span>'); b.onclick = () => { sfx.click(); swap(s, 0, id); this.on.change(); this.draw(); }; const row = h('div', 'swap'); row.append(b); R.append(row); }
  }
  private arts(L: HTMLElement, R: HTMLElement) {
    const s = this.s, wait = pending(s); L.innerHTML = '<h2 class="hd">炼气心法</h2>'; R.innerHTML = '';
    ARTS.forEach((t, i) => { const open = s.lv >= t.lv, box = h('section', `tier ${open ? '' : 'closed'} ${wait === t ? 'wait' : ''}`, `<h3 class="sec">${t.name}<small>${open ? (wait === t ? '三择其一' : '已悟，可改换') : `炼气${cn(t.lv)}层可悟`}</small></h3>`), g = h('div', 'mods'); for (const a of t.list) { const on = s.arts.includes(a.id), b = h('button', `mod ${on ? 'on' : ''}`, `<b>${a.name}</b><span>${a.desc}</span>`); b.disabled = !open; b.setAttribute('aria-pressed', String(on)); b.onclick = () => { sfx.heal(); learn(s, a.id); this.on.change(); this.draw(); }; g.append(b); } box.append(g); (i < 2 ? L : R).append(box); });
    R.append(h('div', 'rule', `<h3 class="sec">五行要诀</h3><p>木生火，火生土，土生金，金生水，水生木。<br>承前一招之气而生，伤害加半。</p><p>木克土，土克水，水克火，火克金，金克木。<br>克敌则伤害加半，并削其护甲。</p><p>护甲削尽即破势，敌停手一回合，其间受伤再加半。气血低于${cn(SEAL_AT * 10)}成，便可封灵。</p>`));
  }
  private settings(L: HTMLElement, R: HTMLElement) {
    const s = this.s; L.innerHTML = '<h2 class="hd">起居</h2>'; const row = (n: string, d: string, v: string, f: () => void) => { const r = h('div', 'opt', `<div><b>${n}</b><span>${d}</span></div>`), b = h('button', 'btn sm', `<span>${v}</span>`); b.onclick = () => { sfx.click(); f(); if (this.isOpen) this.draw(); }; r.append(b); L.append(r); };
    row('音律', '五行五音，随招而起', s.mute ? '已静' : '已开', () => this.on.mute()); row('时辰', '夜里宫灯亮起，文鳐出没', s.night ? '夜' : '昼', () => this.on.night()); row('战速', '疾速为常速的一倍半有余', s.fast ? '疾速' : '常速', () => { s.fast = !s.fast; this.on.change(); });
    row('重入山门', this.asked ? '修为、灵兽、灵印尽数抹去，不可复原' : '抹去存档，从头来过', this.asked ? '确定抹去' : '重来', () => { if (this.asked) this.on.reset(); else this.asked = true; });
    R.innerHTML = '<h2 class="hd">行止</h2><dl class="keys"><dt>行走</dt><dd>点击地面，或按 W A S D</dd><dt>视角</dt><dd>按住右键拖动，滚轮远近<br>触屏单指拖动，双指缩放</dd><dt>战斗</dt><dd>1 2 3 本命技，Q W E 神通<br>A S D 护灵，F 封灵，空格收势</dd></dl><h3 class="sec">存档</h3><p class="sub">进度自动存于此浏览器，清除网站数据会一并抹去。</p><h3 class="sec">鸣谢</h3><p class="sub">主角骨架与动作：KayKit Adventurers（CC0）<br>字体：马善政毛笔楷书、霞鹜文楷（SIL OFL 1.1）</p>';
  }

  // ---------- 战后文书 ----------
  result(kind: 'win' | 'lose' | 'sealed', name: string, g: Gain) {
    const T = { win: ['斩', `${name}已散作清气`, '山中暂得安宁。戾气过些时日还会复聚。'], lose: ['退', '灵兽力竭', '暂避锋芒，歇息片刻再来。留意敌人蓄力之后的重击。'], sealed: ['收', `收服${name}`, g.joined ? '它愿随你同行，已入册页「灵兽」。' : '封灵已成，山中情谊更深一分。'] }[kind], s = this.s;
    const gains = [g.xp ? `修为 <b>+${g.xp}</b>` : '', g.to > g.from ? `炼气${cn(g.from)}层 → <b>${cn(g.to)}层</b>` : '', g.mark ? `得<b>${UNITS[g.mark].name}灵印</b>，可改易神通` : '', pending(s) ? '<b>有心法待悟</b>' : ''].filter(Boolean), end = kind === 'win' && name === '饕餮' && g.first;
    return new Promise<void>((done) => {
      const e = h('div', `result ${kind}`, `<div class="scroll"><div class="rod"></div><div class="body"><em class="chop">${T[0]}</em><h2>${end ? '第一境，破' : T[1]}</h2><p>${end ? '饕餮伏诛，招摇山云开雾散。前路玉山雪岭，尚待来日；山中戾气复聚，亦可再试锋芒。' : T[2]}</p>${gains.length ? `<ul>${gains.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}${kind === 'lose' || g.to >= CAP ? '' : `<div class="bar"><i class="hp" style="width:${(s.xp / need(s.lv)) * 100}%"></i></div>`}</div><div class="rod"></div></div>`), x = h('button', 'btn', '<span>归山</span>');
      x.onclick = () => { sfx.click(); e.classList.add('out'); setTimeout(() => e.remove(), 400); done(); }; e.querySelector('.body')!.append(x); document.body.append(e); x.focus();
    });
  }
  toast(t: string) { const e = h('p', 'toast', t); document.body.append(e); setTimeout(() => e.remove(), 3200); }
}
