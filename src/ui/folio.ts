import { ARTS, BAO, EL, FOES, KINDS, PETS, REALMS, SLIPS, SWORDS, cn, ke, type El, type Skill } from '../core/data';
import { NOOKS, REGIONS, camps, gates, here, hue, kinds, lookName, named, opened, region, title, type Camp, type Region } from '../core/journey';
import { CAP, PACES, atkOf, elements, hpOf, learn, need, pending, quest, stageOf, swap, wear, type Gain, type Save } from '../core/progress';
import { marked } from '../core/duel';
import { sfx } from '../fx/audio';
import type { Atlas, Me } from './atlas';
import { h, seal } from './dom';
import { PRIMER } from './primer';
import { screenful } from './screen';
import type { Art } from './battle';

export type Tab = 'beast' | 'gear' | 'art' | 'map' | 'lore' | 'how' | 'set';
/** gear：换了剑或法宝；team：换了灵兽 */
export interface Hooks { change(what?: 'gear' | 'team'): void; mute(): void; reset(): void; opened(v: boolean): void; /** 循图去往另一域；空为四海云游 */ travel(look: string | null): void; /** 在本域之内自行走去 */ go(x: number, z: number): void; home(): void; me(): Me }
export type Offer = { type: 'bao' | 'sword'; id: string; rank: number };
const TABS: [Tab, string, string][] = [['beast', '灵兽', '灵'], ['gear', '法宝', '宝'], ['art', '心法', '法'], ['map', '山海', '图'], ['lore', '志异', '志'], ['how', '玩法', '诀'], ['set', '起居', '居']];
/** 十六域的一字题签与色 */
export const SIGN: Record<string, [string, string]> = { peach: ['桃', '#b9697a'], bamboo: ['竹', '#5b8a58'], maple: ['枫', '#b5562c'], lotus: ['荷', '#4d6f96'], snow: ['雪', '#7f9db0'], plum: ['梅', '#a5394a'], ice: ['冰', '#4f8fa6'], summit: ['顶', '#b08a3a'], coral: ['珊', '#c0665a'], isles: ['岛', '#7c78a8'], wreck: ['舟', '#5f7468'], whale: ['鲸', '#3f6684'], ink: ['墨', '#3c3f42'], ruin: ['阙', '#8a7a5c'], ember: ['火', '#a83a20'], void: ['虚', '#5a4a86'] };
const LORE: Record<string, string> = { mob0: '枯桩得月华而醒，举枝为爪。', mob1: '废祠残烛所化，夜行如流萤。', mob2: '立于桥道，日久通灵，见人则起。', mob3: '古战场遗剑相聚，戴铜面而舞。', mob4: '水泽之螺，负壳而歌，歌起则雨。' };
const WAIT = (n: number) => '<i></i>'.repeat(n), pips = (n: number) => `<span class="pips">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? '' : 'x'}"></i>`).join('')}</span>`;
const face = (id: string, big = '') => `<div class="face ${big}"><i data-f="${id}"></i></div>`;

/** 探索时的题签、山门牒、山海册页、所得与战后文书 */
export class Folio {
  private hud = h('div'); private place = h('section', 'place'); private quest = h('section', 'quest'); private gate = h('section', 'off'); private veil = h('div', 'veil'); private tab: Tab = 'beast'; private pick = 'lushu'; private item = 'qingshuang'; private from: HTMLElement | null = null; private asked = ''; private dots = {} as Record<Tab, HTMLElement>; private fade = h('div', 'off'); private near = ''; private queue: HTMLElement[] = []; private busy = false; private modal = 0;
  private leaf = 0; private spot = ''; private seen = '';
  constructor(private s: Save, private art: Art, private atlas: Atlas, private on: Hooks) {
    this.hud.id = 'hud'; this.gate.id = 'gate'; this.fade.id = 'fade'; this.veil.hidden = true; const nav = h('nav');
    for (const [k, n, c] of TABS) { const b = h('button', 'md', `<span>${c}</span><small>${n}</small><i></i>`); b.ariaLabel = n; b.onclick = () => { sfx.click(); this.open(k); }; if (k !== 'map' && k !== 'lore' && k !== 'how') nav.append(b); this.dots[k] = b; }
    this.hud.append(this.place, this.quest, nav, atlas.mini); document.body.append(this.hud, this.gate, this.veil, this.fade); this.veil.onclick = (e) => { if (e.target === this.veil) this.close(); }; this.refresh();
  }
  get isOpen() { return !this.veil.hidden || this.modal > 0; }
  /** 头像逐帧补上，造模型时不卡住翻页 */
  paint(root: HTMLElement) { root.querySelectorAll<HTMLElement>('[data-f]').forEach((e) => this.queue.push(e)); if (this.busy) return; this.busy = true; const run = () => { const e = this.queue.shift(); if (!e) { this.busy = false; return; } if (e.isConnected) { const id = e.dataset.f!; e.style.backgroundImage = `url(${id in PETS || id in FOES ? this.art.face(id) : this.art.icon(id)})`; } requestAnimationFrame(run); }; run(); }
  refresh() {
    const s = this.s, l = here(s), { realm } = region(l.look), top = s.lv >= CAP, [a, b] = quest(s), R = REALMS[realm]; this.place.innerHTML = `<div class="rod"></div><div class="strip"><h1>${R.name}</h1><span>${lookName(l.look)}</span><em>${s.roam ? '云游' : '御灵'}</em></div><div class="rod"></div><i class="tas"></i>`;
    const ks = camps(s), open = opened(s), seat = ks.map((k) => `<li class="${l.won.includes(k.i) ? 'past' : ''}">${KINDS[k.kind].sign}</li>`).join('') + (gates(s).length ? `<li class="${open ? 'now' : 'shutg'}">门</li>` : '');
    this.quest.innerHTML = `<div class="lv"><b>${stageOf(s.lv)}</b><div class="bar"><i class="hp" style="width:${top ? 100 : (s.xp / need(s.lv)) * 100}%"></i></div><small>${top ? '圆满' : `${s.xp} / ${need(s.lv)}`}</small></div><p><b>${a}</b>${b}</p><ol class="trail">${seat}<span>幽处 ${l.nook.length} / ${NOOKS}</span></ol>`;
    this.dots.art.classList.toggle('new', !!pending(s)); this.dots.gear.classList.toggle('new', !!s.told.includes('!gear')); this.dots.beast.classList.toggle('new', !!s.told.includes('!beast'));
  }
  private flag(k: string, on: boolean) { const t = this.s.told, i = t.indexOf(k); if (on && i < 0) t.push(k); else if (!on && i >= 0) t.splice(i, 1); }
  news(k: 'gear' | 'beast') { this.flag(`!${k}`, true); this.refresh(); }

  // ---------- 牒文：走近营地或山门时，看清那里是什么 ----------
  door(k: Camp | string | null) {
    const id = !k ? '' : typeof k === 'string' ? k : `${k.kind}${k.seed}`; if (id === this.near) return; this.near = id; this.gate.classList.toggle('off', !k); if (!k) return;
    if (typeof k === 'string') { const [a, b, c] = k.split('|'); this.gate.innerHTML = `<em>${a}</em><div><h3>${b}</h3><p>${c}</p></div>`; return; }
    const f = FOES[k.head], single = named(k), fear = ([0, 1, 2, 3, 4] as El[]).find((e) => ke(e, f.el))!, mine = this.s.owned.includes(k.head), use = elements(this.s).includes(fear), lv = `<small>${stageOf(Math.min(40, k.lv))}</small>`;
    this.gate.innerHTML = `<em class="e${hue(k)}">${KINDS[k.kind].sign}</em><div><h3>${title(k)}${lv}</h3><p>${k.kind === 'pet' && mine ? '旧友在此，再封一次可得灵印' : KINDS[k.kind].desc}</p>${single ? `<p>${seal(f.el, EL[f.el])} 畏 ${seal(fear, EL[fear])} <small>${use ? '你带着能克它的招' : '你未带能克它的招'}</small></p>` : ''}</div>${single ? face(k.head) : ''}`; this.paint(this.gate);
  }

  // ---------- 册页 ----------
  open(t: Tab, id?: string) { if (this.modal) return; this.leaf = 0; this.spot = ''; if (this.veil.hidden) this.from = document.activeElement as HTMLElement; this.tab = t; if (id) { if (id in PETS) this.pick = id; else this.item = id; } this.asked = ''; this.veil.hidden = false; this.on.opened(true); this.draw(); (this.veil.querySelector('.tabs .on') as HTMLElement).focus(); }
  /** 等这一回合卷 */
  closed() { return new Promise<void>((done) => { if (this.veil.hidden) done(); else this.after = done; }); }
  private after: (() => void) | null = null;
  close() { if (this.veil.hidden) return; this.veil.hidden = true; const f = this.after; this.after = null; f?.(); this.on.opened(false); this.refresh(); this.from?.focus?.(); }
  private draw() {
    this.queue.length = 0;    const book = h('div', 'book'), tabs = h('div', 'tabs'), L = h('div', 'page l'), R = h('div', 'page r'); book.setAttribute('role', 'dialog'); book.ariaLabel = '山海册页'; if (this.tab === 'beast' || this.tab === 'gear') this.flag(`!${this.tab}`, false);
    for (const [k, n] of TABS) { const b = h('button', k === this.tab ? 'on' : '', `<span>${n}</span>`); b.onclick = () => { sfx.click(); this.tab = k; this.asked = ''; this.draw(); }; tabs.append(b); }
    const x = h('button', 'shut', '<span>合卷</span>'); x.onclick = () => { sfx.click(); this.close(); }; book.append(tabs, L, R, x); ({ beast: () => this.beasts(L, R), gear: () => this.gear(L, R), art: () => this.arts(L, R), map: () => this.map(L, R), lore: () => this.lore(L, R), how: () => this.how(L, R), set: () => this.settings(L, R) })[this.tab](); const old = this.veil.firstElementChild; if (old) book.style.animation = 'none'; this.veil.replaceChildren(book); this.paint(book);
  }
  private skill(k: Skill) { const u = atkOf(this.s), sum = k.hits.reduce((a, q) => a + q.m, 0); return `<dl class="sks"><dt>${k.name}</dt><dd>${k.desc}</dd></dl><p class="spec">${seal(k.el, EL[k.el])}<span>灵力 <b>${cn(k.cost)}</b></span><span>调息 <b>${k.cd % 1 ? k.cd : cn(k.cd)}息</b></span><span>伤害 <b>${Math.round(u * sum)}</b></span><span>${k.r ? '波及一片' : '专打一敌'}</span></p>`; }
  private five() { const e = elements(this.s); return `<div class="five">${([0, 1, 2, 3, 4] as const).map((i) => `<span class="${e.includes(i) ? '' : 'x'}">${seal(i, EL[i])}</span>`).join('<i></i>')}<small>${e.length === 5 ? '五行俱全，连携可成轮转' : `尚缺${[0, 1, 2, 3, 4].filter((i) => !e.includes(i)).map((i) => EL[i]).join('、')}，补齐可成五行轮转`}</small></div>`; }
  private beasts(L: HTMLElement, R: HTMLElement) {
    const s = this.s; L.innerHTML = '<h2 class="hd">随行灵兽</h2>'; const seats = h('div', 'seats'), tap = (b: HTMLElement, id: string) => { b.onclick = () => { sfx.click(); this.pick = id; this.draw(); }; }; if (!s.owned.includes(this.pick)) this.pick = s.team[0];
    for (let i = 0; i < 3; i++) { const id = s.team[i]; if (!id) { seats.append(h('div', 'seat none', '<b>虚席</b><small>待有缘者</small>')); continue; } const u = PETS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `${face(id)}<b>${u.name}</b><small>${['首席', '次席', '末席'][i]}</small>`); tap(b, id); seats.append(b); } L.append(seats);
    const rest = s.owned.filter((x) => !s.team.includes(x)); L.append(h('h3', 'sec', `山中休憩<small>已收${cn(s.owned.length)}种，共十种</small>`)); const box = h('div', 'seats rest'); for (const id of rest) { const u = PETS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `${face(id)}<b>${u.name}</b>`); tap(b, id); box.append(b); } if (!rest.length) box.append(h('p', 'sub', '寻着写有「兽」字的营地，便有新伴')); L.append(box);
    const id = this.pick, u = PETS[id], m = s.mods[id], at = s.team.indexOf(id), has = s.marks.includes(id); R.innerHTML = `<header class="who">${face(id, 'big')}<div><h2>${u.name}${seal(u.el, EL[u.el])}</h2><p class="sub">${u.text}<cite>《山海经·${u.cite}》</cite></p></div></header>${this.skill(marked(id, m))}<h3 class="sec">灵印<small>${has ? '择其一，随时可换' : '再封同种灵兽，或斩一境之主可得'}</small></h3>`;
    const mods = h('div', 'mods'); u.marks.forEach((q, i) => { const b = h('button', `mod ${has && m === i + 1 ? 'on' : ''}`, `<b>${q.name}</b><span>${q.desc}</span>`); b.disabled = !has; b.setAttribute('aria-pressed', String(m === i + 1)); b.onclick = () => { sfx.sheng(u.el); s.mods[id] = i + 1; this.on.change(); this.draw(); }; mods.append(b); }); R.append(mods); const row = h('div', 'swap');
    if (at < 0) { if (s.team.length < 3) { const b = h('button', 'btn sm', '<span>请出山</span>'); b.onclick = () => { sfx.sheng(u.el); swap(s, 3, id); this.on.change('team'); this.draw(); }; row.append(b); } else { row.append(h('span', '', '换下')); s.team.forEach((o, i) => { const b = h('button', 'btn sm', `<span>${PETS[o].name}</span>`); b.onclick = () => { sfx.sheng(u.el); swap(s, i, id); this.on.change('team'); this.draw(); }; row.append(b); }); } } else if (at > 0) { const b = h('button', 'btn sm', '<span>移至首席</span>'); b.onclick = () => { sfx.click(); swap(s, 0, id); this.on.change('team'); this.draw(); }; row.append(b); } R.append(row, h('div', '', this.five()));
  }
  private gear(L: HTMLElement, R: HTMLElement) {
    const s = this.s, cell = (id: string, rank: number, on: boolean, el: El, name: string) => { const b = h('button', `cell e${el} ${rank ? '' : 'none'} ${on ? 'worn' : ''} ${id === this.item ? 'on' : ''}`, rank ? `<i class="ic" data-f="${id}"></i><b>${name}</b>${pips(rank)}` : '<i class="ic q">？</i><b>未得</b>'); b.onclick = () => { sfx.click(); this.item = id; this.draw(); }; return b; };
    L.innerHTML = '<h2 class="hd">飞剑法宝</h2>'; const a = h('div', 'cells five5'), c = h('div', 'cells five5'); for (const w of Object.values(SWORDS)) a.append(cell(w.id, s.swords[w.id] ?? 0, s.sword === w.id, w.el, w.name)); for (const w of Object.values(BAO)) c.append(cell(w.id, s.baos[w.id] ?? 0, s.bag.includes(w.id), w.skill.el, w.name.length > 4 ? w.name.slice(-3) : w.name)); L.append(h('h3', 'sec', '飞剑<small>佩一柄</small>'), a, h('h3', 'sec', '法宝<small>携两件</small>'), c);
    const id = this.item, sw = SWORDS[id], bao = BAO[id], o = sw ?? bao, k = sw ? sw.art : bao.skill, rank = (sw ? s.swords : s.baos)[id] ?? 0, on = sw ? s.sword === id : s.bag.includes(id);
    R.innerHTML = `<header class="who"><div class="icon big ${rank ? '' : 'none'}"><i ${rank ? `data-f="${id}"` : ''}>${rank ? '' : '？'}</i></div><div><h2>${o.name}${seal(k.el, EL[k.el])}</h2><p>${rank ? `${pips(rank)} ${['', '初品', '二品', '三品', '四品', '极品'][rank]}` : '尚未得见'}</p><p class="sub">${o.text}</p></div></header>${this.skill(k)}<p class="sub">${rank > 1 ? `品阶所增：威力加 ${(rank - 1) * 12}%` : '再得同一件，便升一品，威力加 12%'}</p>`;
    if (rank) { const row = h('div', 'swap'), b = h('button', 'btn', `<span>${sw ? (on ? '佩带中' : '佩带') : on ? (s.bag.length > 1 ? '收起' : '携带中') : '携带'}</span>`); b.disabled = sw ? on : on && s.bag.length < 2; b.onclick = () => { sfx.metal(); if (sw) s.sword = id; else wear(s, id); this.on.change('gear'); this.draw(); }; row.append(b); R.append(row); } R.append(h('div', '', this.five()));
  }
  private arts(L: HTMLElement, R: HTMLElement) {
    const s = this.s, wait = pending(s); L.innerHTML = '<h2 class="hd">心法</h2>'; R.innerHTML = ''; const RL = ['炼气', '炼气', '筑基', '金丹'];
    ARTS.forEach((t, i) => { const open = s.lv >= t.lv, box = h('section', `tier ${open ? '' : 'closed'} ${wait === t ? 'wait' : ''}`, `<h3 class="sec">${t.name}<small>${open ? (wait === t ? '三择其一' : '已悟，可改换') : `${RL[i]}${cn(((t.lv - 1) % 10) + 1)}层可悟`}</small></h3>`), g = h('div', 'mods'); for (const a of t.list) { const on = s.arts.includes(a.id), b = h('button', `mod ${on ? 'on' : ''}`, `<b>${a.name}</b><span>${a.desc}</span>`); b.disabled = !open; b.setAttribute('aria-pressed', String(on)); b.onclick = () => { sfx.heal(); learn(s, a.id); this.on.change(); this.draw(); }; g.append(b); } box.append(g); (i < 2 ? L : R).append(box); });
    L.append(h('div', 'rule', '<h3 class="sec">相生</h3><p>木生火，火生土，土生金，金生水，水生木。<br>七息之内承前招之气而出，威力加半；连成五招，五行轮转，众敌皆受重创。</p>')); R.append(h('div', 'rule', '<h3 class="sec">相克</h3><p>木克土，土克水，水克火，火克金，金克木。<br>克敌则威力加半，并削其护甲；甲尽则破势，停手五息，受伤再加半。</p><h3 class="sec">封灵</h3><p>灵兽破势且气血低于四成，便可封入葫芦，收为同伴。</p>'));
  }
  /** 左为本域图，右为十六域山海图 */
  private map(L: HTMLElement, R: HTMLElement) {
    const s = this.s, l = here(s), H = this.atlas.half, marks = this.atlas.marks(), me = this.on.me(), pc = (n: number) => `${(((n + H) / (2 * H)) * 100).toFixed(2)}%`; L.innerHTML = `<h2 class="hd">${lookName(l.look)}</h2>`;
    const box = h('div', 'chart', '<canvas></canvas>'), note = h('p', 'sub note', `营地已清 ${l.won.length} / ${kinds(l, !!s.roam).length}　幽处已探 ${l.nook.length} / ${NOOKS}<br>点一处，便自行前往`), cvs = box.querySelector('canvas')!; cvs.width = cvs.height = 880; this.atlas.paint(cvs.getContext('2d')!, 880, 0, 0, H * 2, 0, me);
    for (const q of marks) { if (q.kind === 'nook' && !q.known) continue; const b = h('button', `mk ${q.kind} e${q.el} ${q.done ? 'done' : ''}`, `<span>${q.known || q.kind === 'gate' ? q.sign : '？'}</span>`); b.ariaLabel = q.known ? q.name : '未明之处'; b.style.left = pc(q.x); b.style.top = pc(q.z); b.onpointerenter = () => { note.innerHTML = q.known ? `<b>${q.name}</b>　${q.note}` : '<b>妖气所聚</b>　走近方能看清'; }; b.onclick = (e) => { e.stopPropagation(); sfx.click(); this.close(); this.on.go(q.x, q.z); }; box.append(b); }
    box.onclick = (e) => { const c = box.getBoundingClientRect(), x = ((e.clientX - c.left) / c.width) * 2 * H - H, z = ((e.clientY - c.top) / c.height) * 2 * H - H; if (!this.atlas.fog.seen(x, z)) { note.textContent = '云雾未开，须亲自走到'; return; } sfx.click(); this.close(); this.on.go(x, z); }; L.append(box, note);
    // 山海图
    R.innerHTML = '<h2 class="hd">山海图</h2>'; const X = [24, 47, 69, 91], Y = (i: number) => [36, 58, 40, 62][i], w = h('div', 'world'), pick = this.spot || (s.roam ? '' : l.look); REALMS.forEach((q, i) => {
      const at = REGIONS.filter((g) => g.realm === i), lit = i * 4 <= s.reach, row = h('section', lit ? '' : 'dim', `<h3>${lit ? q.name : '未至之境'}<small>${q.stage}</small></h3><svg viewBox="0 0 100 100" preserveAspectRatio="none">${at.slice(1).map((g, j) => `<path class="${g.i <= s.reach ? 'on' : ''}" d="M${X[j]} ${Y(j)}C${X[j] + 12} ${Y(j)} ${X[j + 1] - 12} ${Y(j + 1)} ${X[j + 1]} ${Y(j + 1)}"/>`).join('')}</svg>`);
      for (const g of at) { const ok = g.i <= s.reach, b = h('button', `rg ${ok ? '' : 'no'} ${!s.roam && g.id === s.at ? 'now' : ''} ${pick === g.id ? 'sel' : ''} ${this.clean(g) ? 'clean' : ''}`, `<i style="--c:${SIGN[g.id][1]}">${ok ? SIGN[g.id][0] : '？'}</i><span>${ok ? g.name : ''}</span>`); b.disabled = !ok; b.ariaLabel = ok ? g.name : '未至之域'; b.style.left = `${X[g.step]}%`; b.style.top = `${Y(g.step)}%`; b.onclick = () => { sfx.click(); this.spot = g.id; this.draw(); }; row.append(b); } w.append(row);
    }); R.append(w); const foot = h('div', 'dest'), g = REGIONS.find((x) => x.id === pick), t = g && s.lands[g.id], own = g ? SLIPS[g.id].filter((_, i) => s.slips.includes(`${g.id}${i}`)).length : 0;
    if (pick === 'roam' || (!g && s.roam)) foot.innerHTML = `<div><b>四海云游</b><span>${s.best ? `最远第${cn(s.best)}程。` : ''}三门任选，三程一逢恶兽</span></div>`; else if (g) foot.innerHTML = `<div><b>${g.name}</b><span>${REALMS[g.realm].name}　营地 ${t ? t.won.length : 0} / ${t ? kinds(t, false).length : '？'}　幽处 ${t ? t.nook.length : 0} / ${NOOKS}　残简 ${own} / 2</span></div>`;
    const go = (n: string, f: () => void) => { const b = h('button', 'btn sm', `<span>${n}</span>`); b.onclick = () => { sfx.click(); f(); }; foot.append(b); }; if (pick === 'roam') go(s.roam ? '重启' : '启程', () => { this.close(); this.on.travel(null); }); else if (g && (s.roam || g.id !== s.at)) go('前往', () => { this.close(); this.on.travel(g.id); }); if (s.done && pick !== 'roam') go('云游', () => { this.spot = 'roam'; this.draw(); }); R.append(foot);
  }
  private clean(g: Region) { const l = this.s.lands[g.id]; return !!l && l.won.length >= kinds(l, false).length && l.nook.length >= NOOKS; }
  private lore(L: HTMLElement, R: HTMLElement) {
    const s = this.s, seen = (id: string) => !!s.wins[id] || s.owned.includes(id), all = [...Object.keys(PETS), 'taotie', 'qiongqi', 'taowu', 'hundun', 'mob0', 'mob1', 'mob2', 'mob3', 'mob4']; L.innerHTML = `<h2 class="hd">山海志异</h2><p class="sub">已识${cn(all.filter(seen).length)}种，凡十九种</p>`; const g = h('div', 'cells codex'), note = h('p', 'sub codenote', '点其形貌，可读其事');
    for (const id of all) { const f = FOES[id], ok = seen(id), b = h('button', `cell e${f.el} ${ok ? '' : 'none'}`, ok ? `${face(id)}<b>${f.name}</b>` : '<div class="face none"><i>？</i></div><b>未见</b>'); b.onclick = () => { sfx.click(); note.innerHTML = ok ? `<b>${f.name}</b>　${PETS[id]?.text ?? f.text ?? LORE[id]}${s.wins[id] ? `　胜${s.wins[id] > 99 ? s.wins[id] : cn(s.wins[id])}次` : ''}` : '尚未得见'; }; g.append(b); } L.append(g, note);
    R.innerHTML = `<h2 class="hd">残简</h2><p class="sub">已得${s.slips.length ? cn(s.slips.length) : '零'}枚，凡三十二枚，散在各域幽处</p>`; const box = h('div', 'slips'), text = h('p', 'sub slipnote', '点一枚，可读其文'); for (const r of REGIONS) for (const i of [0, 1]) { const id = `${r.id}${i}`, ok = s.slips.includes(id), b = h('button', ok ? '' : 'none', `<span>${ok ? r.name : '缺'}</span>`); b.ariaLabel = ok ? `${r.name}残简` : '未得'; b.classList.toggle('on', this.seen === id); b.onclick = () => { sfx.click(); this.seen = id; box.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); text.innerHTML = ok ? `<b>${SLIPS[r.id][i][0]}</b><cite>《山海经·${SLIPS[r.id][i][1]}》</cite>` : r.i <= s.reach ? `或在${r.name}的幽处` : '前路未明'; }; box.append(b); } R.append(box, text);
  }
  private how(L: HTMLElement, R: HTMLElement) {
    [L.innerHTML, R.innerHTML] = PRIMER[this.leaf]; L.classList.add('how'); R.classList.add('how'); const n = PRIMER.length, bar = h('div', 'leafs'), mk = (t: string, d: number) => { const b = h('button', 'btn sm', `<span>${t}</span>`); b.disabled = this.leaf + d < 0; b.onclick = () => { sfx.click(); if (this.leaf + d >= n) { this.close(); return; } this.leaf += d; this.draw(); (this.veil.querySelector('.leafs button:last-child') as HTMLElement).focus(); }; return b; };
    bar.append(mk('前页', -1), h('span', '', Array.from({ length: n }, (_, i) => `<i class="${i === this.leaf ? 'on' : ''}"></i>`).join('')), mk(this.leaf === n - 1 ? '知晓' : '后页', 1)); R.append(bar);
  }
  private settings(L: HTMLElement, R: HTMLElement) {
    const s = this.s, row = (box: HTMLElement, n: string, d: string, v: string, f: () => void) => { const r = h('div', 'opt', `<div><b>${n}</b><span>${d}</span></div>`), b = h('button', 'btn sm', `<span>${v}</span>`); b.onclick = () => { sfx.click(); f(); if (!this.veil.hidden) this.draw(); }; r.append(b); box.append(r); }; L.innerHTML = '<h2 class="hd">起居</h2>'; R.innerHTML = '<h2 class="hd">行装</h2>';
    const pace = h('div', 'opt', '<div><b>节奏</b><span>交手时的快慢</span></div>'), seg = h('div', 'seg'); PACES.forEach(([n], i) => { const b = h('button', i === s.pace ? 'on' : '', `<span>${n}</span>`); b.setAttribute('aria-pressed', String(i === s.pace)); b.onclick = () => { sfx.click(); s.pace = i; this.on.change(); this.draw(); }; seg.append(b); }); pace.append(seg); L.append(pace);
    row(L, '随心', '战时由灵犀代为出招走位，可随时插手', s.auto ? '已开' : '已关', () => { s.auto = !s.auto; this.on.change(); }); row(L, '音律', '五行五音，随招而起', s.mute ? '已静' : '已开', () => this.on.mute());
    row(L, '全屏', screenful.can ? '入山时自动铺满屏幕' : screenful.app ? '已是全屏' : '此浏览器须装至主屏幕，方能全屏', screenful.can ? (s.full ? '自动' : '不用') : '——', () => { if (!screenful.can) return; s.full = !s.full; if (s.full) void screenful.enter(); else screenful.leave(); this.on.change(); });
    row(L, '提点', '重听一遍初入山时的提点', '重听', () => { s.told = s.told.filter((x) => x.startsWith('!')); this.on.change(); this.toast('行至其时，再为你说起'); }); L.append(h('p', 'sub', `${stageOf(s.lv)}　气血 ${hpOf(s)}　攻击 ${atkOf(s)}`));
    if (!screenful.app) row(R, '装至桌面', screenful.ios ? '点浏览器的分享，择「添加到主屏幕」' : screenful.installable ? '如应用一般打开，离线亦可入山' : '浏览器菜单中择「安装」或「添加到主屏幕」', screenful.installable ? '安装' : '——', () => { void screenful.install(); });
    row(R, '山门外', '回到题名处，进度已存', '归去', () => { this.close(); this.on.home(); }); row(R, '重入山门', this.asked === 'wipe' ? '修为、灵兽、法宝尽数抹去，不可复原' : '抹去存档，从头来过', this.asked === 'wipe' ? '确定抹去' : '重来', () => { if (this.asked === 'wipe') this.on.reset(); else this.asked = 'wipe'; });
    R.append(h('div', '', '<h3 class="sec">存档</h3><p class="sub">进度自动存于此浏览器，清除网站数据会一并抹去。</p><h3 class="sec">鸣谢</h3><p class="sub">主角骨架与动作：KayKit Adventurers（CC0）<br>字体：马善政毛笔楷书、霞鹜文楷（SIL OFL 1.1）</p>'));
  }

  // ---------- 所得 ----------
  private scroll(cls: string, html: string) { const e = h('div', `result ${cls}`, html); this.modal++; this.on.opened(true); document.body.append(e); this.paint(e); return { e, end: () => { this.modal--; if (!this.isOpen) this.on.opened(false); e.classList.add('out'); setTimeout(() => e.remove(), 400); } }; }
  /** 二选一。wear 表示当场佩上 */
  choose(list: Offer[], head: string) {
    return new Promise<{ o: Offer; wear: boolean }>((done) => {
      const s = this.s, { e, end } = this.scroll('choose', `<div class="offer"><h2>${head}</h2><div class="opts"></div></div>`), box = e.querySelector('.opts')!; list.forEach((o, i) => {
        const w = o.type === 'sword' ? SWORDS[o.id] : BAO[o.id], k = o.type === 'sword' ? SWORDS[o.id].art : BAO[o.id].skill, up = o.rank > 1, five = !elements(s).includes(k.el), c = h('article', `scroll e${k.el}`, `<div class="rod"></div><div class="body"><div class="icon big"><i data-f="${o.id}"></i></div><h2>${w.name}${seal(k.el, EL[k.el])}</h2><p class="note">${up ? `升为${['', '初品', '二品', '三品', '四品', '极品'][o.rank]}，威力再加 12%` : o.type === 'sword' ? '飞剑' : '法宝'}${five && !up ? ' · 补你所缺之行' : ''}</p><q>${w.text}</q><dl class="sks"><dt>${k.name}</dt><dd>${k.desc}</dd></dl><p class="spec"><span>灵力 <b>${WAIT(k.cost)}</b></span><span>调息 <b>${cn(k.cd)}息</b></span></p></div><div class="rod"></div>`), body = c.querySelector('.body')!, row = h('div', 'swap');
        const go = (wear: boolean) => { sfx.metal(); end(); done({ o, wear }); }, b = h('button', 'btn', `<span>${up ? '取之' : '佩带'}</span>`); b.onclick = () => go(!up); row.append(b); if (!up && !(o.type === 'bao' && s.bag.length < 2)) { const d = h('button', 'btn sm', '<span>先收着</span>'); d.onclick = () => go(false); row.append(d); } body.append(row); box.append(c); if (!i) b.focus();
      }); this.paint(e);
    });
  }
  /** 一阵小胜：不打断行走，题在画面上方，片刻自散 */
  banner(ch: string, title: string, sub = '', long = false) { const e = h('section', `banner ${long ? 'long' : ''}`, `<em>${ch}</em><div><h2>${title}</h2><p>${sub}</p></div>`); document.querySelectorAll('.banner').forEach((x) => x.remove()); document.body.append(e); setTimeout(() => e.remove(), long ? 7200 : 3400); }
  gains(g: Gain) { return [g.xp ? `修为 <b>+${g.xp}</b>` : '', g.to > g.from ? `升至<b>${stageOf(g.to)}</b>` : '', g.mark ? `得<b>${PETS[g.mark].name}灵印</b>` : ''].filter(Boolean); }
  /** 收服、斩恶、落败时的文书 */
  result(kind: 'win' | 'seal' | 'lose', k: Camp, g: Gain, end = false) {
    const f = FOES[k.head], s = this.s, tips = ['红痕起时先走开，走不开就闪身', '接着放相生的招，伤害便高出一半', '带「克」字的招先削护甲，破势后再倾力一击', '气血吃紧时，祭玉净瓶或唤有回复之能的灵兽', '起居中可开「随心」，由灵犀代为走位出招'];
    const T = kind === 'seal' ? ['收', g.joined ? `${f.name}愿随你同行` : `再会${f.name}`, g.joined ? PETS[k.head].text : g.mark ? '情谊更深，得其灵印，可在册页中改易神通。' : '它绕你三匝，留下一缕清气。'] : kind === 'win' ? ['斩', end ? '天地重开' : `${f.name}伏诛`, end ? '混沌既破，清者为天，浊者为地。鹿鸣于桃溪，鳐飞于归墟，山海间万物各归其所。你收剑回望，来路已是千里江山。' : ['招摇山云开雾散。西望玉山，雪光隐隐。', '玉山钟磬复鸣。东海之外，有大壑名归墟。', '归墟潮平。天地尽处，尚有一团未分之气。', ''][k.realm]] : ['退', '灵力已竭', `灵兽衔衣，护你退出战圈。${tips[s.tally % tips.length]}。再战时有灵兽护持，气血更厚。`];
    const gains = this.gains(g); if (kind === 'seal' && g.joined && s.team.includes(g.joined)) gains.push('已随你出阵'); if (pending(s)) gains.push('<b>有心法待悟</b>');
    return new Promise<void>((done) => { const { e, end: shut } = this.scroll(kind, `<div class="scroll"><div class="rod"></div><div class="body">${kind === 'seal' ? face(k.head, 'big') : ''}<em class="chop">${T[0]}</em><h2>${T[1]}</h2><p>${T[2]}</p>${gains.length ? `<ul>${gains.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}${end ? '<p class="sub">山海御灵 · 终。此后四海可任意云游。</p>' : ''}</div><div class="rod"></div></div>`), x = h('button', 'btn', `<span>${kind === 'lose' ? '再战' : '继续'}</span>`); x.onclick = () => { sfx.click(); shut(); done(); }; e.querySelector('.body')!.append(x); x.focus(); });
  }
  toast(t: string) { const e = h('p', 'toast', t); document.body.append(e); setTimeout(() => e.remove(), 3200); }

  // ---------- 转场与题名 ----------
  /** 云纸掩映，题上所往之处。返回揭开的函数 */
  async cover(sign: string, name: string, sub = '') { const f = this.fade; f.innerHTML = `<div><em>${sign}</em><b>${name}</b><i></i><span>${sub}</span></div>`; f.classList.remove('off'); await new Promise((r) => setTimeout(r, 520)); return () => { f.classList.add('off'); }; }
  /** 初入一境的题名 */
  title(i: number) { const r = REALMS[i], e = h('section', 'title', `<small>${['第一境', '第二境', '第三境', '第四境'][i]}</small><h1>${r.name}</h1><p>${r.text}</p>`); document.body.append(e); setTimeout(() => e.remove(), 6200); }
}
