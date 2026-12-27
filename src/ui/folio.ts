import { ARTS, BAO, EL, FOES, KINDS, PETS, REALMS, SLIPS, SWORDS, cn, ke, type El, type Skill } from '../core/data';
import { NOOKS, REGIONS, camps, gates, here, hue, kinds, lookName, named, opened, region, title, type Camp, type Region } from '../core/journey';
import { CAP, PACES, atkOf, elements, hpOf, learn, need, pending, phaseOf, quest, stageOf, swap, wear, type Gain, type Save } from '../core/progress';
import { marked } from '../core/duel';
import { sfx } from '../fx/audio';
import type { Atlas, Me } from './atlas';
import { h, seal } from './dom';
import { PRIMER } from './primer';
import { GLYPH } from './ornament';
import { screenful } from './screen';
import type { Art } from './battle';

export type Tab = 'beast' | 'gear' | 'art' | 'map' | 'lore' | 'how' | 'set';
/** gear：换了剑或法宝；team：换了灵兽 */
export interface Hooks { change(what?: 'gear' | 'team'): void; mute(): void; reset(): void; opened(v: boolean): void; /** 循图去往另一域；空为四海云游 */ travel(look: string | null): void; /** 在本域之内自行走去 */ go(x: number, z: number): void; home(): void; me(): Me }
export type Offer = { type: 'bao' | 'sword'; id: string; rank: number };
const TABS: [Tab, string, string][] = [['beast', '灵兽', GLYPH.paw], ['gear', '装备', GLYPH.sword], ['art', '天赋', GLYPH.star], ['map', '地图', ''], ['lore', '图鉴', ''], ['how', '玩法', ''], ['set', '设置', GLYPH.cog]];
/** 十六域的一字题签与色 */
export const SIGN: Record<string, [string, string]> = { peach: ['桃', '#b9697a'], bamboo: ['竹', '#5b8a58'], maple: ['枫', '#b5562c'], lotus: ['荷', '#4d6f96'], snow: ['雪', '#7f9db0'], plum: ['梅', '#a5394a'], ice: ['冰', '#4f8fa6'], summit: ['顶', '#b08a3a'], coral: ['珊', '#c0665a'], isles: ['岛', '#7c78a8'], wreck: ['舟', '#5f7468'], whale: ['鲸', '#3f6684'], ink: ['墨', '#3c3f42'], ruin: ['阙', '#8a7a5c'], ember: ['火', '#a83a20'], void: ['虚', '#5a4a86'] };
const LORE: Record<string, string> = { mob0: '枯桩得月华而醒，举枝为爪。', mob1: '废祠残烛所化，夜行如流萤。', mob2: '立于桥道，日久通灵，见人则起。', mob3: '古战场遗剑相聚，戴铜面而舞。', mob4: '水泽之螺，负壳而歌，歌起则雨。' };
const WAIT = (n: number) => '<i></i>'.repeat(n), pips = (n: number) => `<span class="pips">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? '' : 'x'}"></i>`).join('')}</span>`;
const face = (id: string, big = '') => `<div class="face ${big}"><i data-f="${id}"></i></div>`;

/** 探索时的题签、山门牒、山海册页、所得与战后文书 */
export class Folio {
  private hud = h('div'); private place = h('section', 'place'); private quest = h('section', 'quest'); private gate = h('section', 'off'); private veil = h('div', 'veil'); private tab: Tab = 'beast'; private pick = 'lushu'; private item = ''; private from: HTMLElement | null = null; private asked = ''; private dots = {} as Record<Tab, HTMLElement>; private fade = h('div', 'off'); private near = ''; private queue: HTMLElement[] = []; private busy = false; private modal = 0;
  private leaf = 0; private first = false; private spot = ''; private seen = '';
  constructor(private s: Save, private art: Art, private atlas: Atlas, private on: Hooks) {
    this.hud.id = 'hud'; this.gate.id = 'gate'; this.fade.id = 'fade'; this.veil.hidden = true; const nav = h('nav');
    for (const [k, n, c] of TABS) { const b = h('button', 'md', `<span>${c}</span><small>${n}</small><i></i>`); b.ariaLabel = n; b.onclick = () => { sfx.click(); this.open(k); }; if (k !== 'map' && k !== 'lore' && k !== 'how') nav.append(b); this.dots[k] = b; }
    this.hud.append(this.place, this.quest, nav, atlas.mini); document.body.append(this.hud, this.gate, this.veil, this.fade); this.veil.onclick = (e) => { if (e.target === this.veil) this.close(); }; this.refresh();
  }
  get isOpen() { return !this.veil.hidden || this.modal > 0; }
  /** 头像逐帧补上，造模型时不卡住翻页 */
  paint(root: HTMLElement) { root.querySelectorAll<HTMLElement>('[data-f]').forEach((e) => this.queue.push(e)); if (this.busy) return; this.busy = true; const run = () => { const e = this.queue.shift(); if (!e) { this.busy = false; return; } if (e.isConnected) { const id = e.dataset.f!; e.style.backgroundImage = `url(${id in PETS || id in FOES ? this.art.face(id) : this.art.icon(id)})`; } requestAnimationFrame(run); }; run(); }
  refresh() {
    const s = this.s, l = here(s), { realm } = region(l.look), top = s.lv >= CAP, [a, b] = quest(s), R = REALMS[realm]; this.place.innerHTML = `<div class="rod"></div><div class="strip"><h1>${R.name}</h1><span>${lookName(l.look)}</span><em>${s.roam ? '无尽' : '御灵'}</em></div><div class="rod"></div><i class="tas"></i>`;
    const ks = camps(s), open = opened(s), seat = ks.map((k) => `<li class="${l.won.includes(k.i) ? 'past' : ''}">${KINDS[k.kind].sign}</li>`).join('') + (gates(s).length ? `<li class="${open ? 'now' : 'shutg'}">门</li>` : '');
    this.quest.innerHTML = `<div class="lv"><b>${stageOf(s.lv)}</b><small>${phaseOf(s.lv)}</small><div class="bar"><i class="hp" style="width:${top ? 100 : (s.xp / need(s.lv)) * 100}%"></i></div><small>${top ? '满级' : `${s.xp} / ${need(s.lv)}`}</small></div><p><b>${a}</b>${b}</p><ol class="trail">${seat}<span>宝藏 ${l.nook.length} / ${NOOKS}</span></ol>`;
    this.dots.art.classList.toggle('new', !!pending(s)); this.dots.gear.classList.toggle('new', !!s.told.includes('!gear')); this.dots.beast.classList.toggle('new', !!s.told.includes('!beast'));
  }
  private flag(k: string, on: boolean) { const t = this.s.told, i = t.indexOf(k); if (on && i < 0) t.push(k); else if (!on && i >= 0) t.splice(i, 1); }
  news(k: 'gear' | 'beast') { this.flag(`!${k}`, true); this.refresh(); }

  // ---------- 牒文：走近营地或山门时，看清那里是什么 ----------
  door(k: Camp | string | null) {
    const id = !k ? '' : typeof k === 'string' ? k : `${k.kind}${k.seed}`; if (id === this.near) return; this.near = id; this.gate.classList.toggle('off', !k); if (!k) return;
    if (typeof k === 'string') { const [a, b, c] = k.split('|'); this.gate.innerHTML = `<em>${a}</em><div><h3>${b}</h3><p>${c}</p></div>`; return; }
    const f = FOES[k.head], single = named(k), fear = ([0, 1, 2, 3, 4] as El[]).find((e) => ke(e, f.el))!, mine = this.s.owned.includes(k.head), use = elements(this.s).includes(fear), lv = `<small>${stageOf(Math.min(40, k.lv))}</small>`;
    this.gate.innerHTML = `<em class="e${hue(k)}">${KINDS[k.kind].sign}</em><div><h3>${title(k)}${lv}</h3><p>${k.kind === 'pet' && mine ? '已经有了，再收服一次可强化技能' : KINDS[k.kind].desc}</p>${single ? `<p>${seal(f.el, EL[f.el])} 怕 ${seal(fear, EL[fear])} <small>${use ? '你带了克制它的技能' : '你没带克制它的技能'}</small></p>` : ''}</div>${single ? face(k.head) : ''}`; this.paint(this.gate);
  }

  // ---------- 册页 ----------
  /** first：头一回进游戏时自动翻开，可一键跳过 */
  open(t: Tab, id?: string, first = false) { if (this.modal) return; this.leaf = 0; this.first = first; document.body.classList.add('reading'); this.spot = ''; if (this.veil.hidden) this.from = document.activeElement as HTMLElement; this.tab = t; this.item ||= this.s.sword; if (id) { if (id in PETS) this.pick = id; else this.item = id; } this.asked = ''; this.veil.hidden = false; this.on.opened(true); this.draw(); (this.veil.querySelector('.tabs .on') as HTMLElement).focus(); }
  /** 等这一回合卷 */
  closed() { return new Promise<void>((done) => { if (this.veil.hidden) done(); else this.after = done; }); }
  private after: (() => void) | null = null;
  close() { if (this.veil.hidden) return; this.veil.hidden = true; document.body.classList.remove('reading'); const f = this.after; this.after = null; f?.(); this.on.opened(false); this.refresh(); this.from?.focus?.(); }
  private draw() {
    this.queue.length = 0;    const book = h('div', 'book'), tabs = h('div', 'tabs'), L = h('div', 'page l'), R = h('div', 'page r'); book.setAttribute('role', 'dialog'); book.ariaLabel = '菜单'; if (this.tab === 'beast' || this.tab === 'gear') this.flag(`!${this.tab}`, false);
    for (const [k, n] of TABS) { const b = h('button', k === this.tab ? 'on' : '', `<span>${n}</span>`); b.onclick = () => { sfx.click(); this.tab = k; this.asked = ''; this.draw(); }; tabs.append(b); }
    const x = h('button', 'shut'); x.ariaLabel = '关闭'; x.title = '关闭（Esc）'; x.onclick = () => { sfx.click(); this.close(); }; book.append(tabs, L, R, x); ({ beast: () => this.beasts(L, R), gear: () => this.gear(L, R), art: () => this.arts(L, R), map: () => this.map(L, R), lore: () => this.lore(L, R), how: () => this.how(L, R), set: () => this.settings(L, R) })[this.tab](); const old = this.veil.firstElementChild; if (old) book.style.animation = 'none'; this.veil.replaceChildren(book); this.paint(book);
  }
  private skill(k: Skill) { const u = atkOf(this.s), sum = k.hits.reduce((a, q) => a + q.m, 0); return `<dl class="sks"><dt>${k.name}</dt><dd>${k.desc}</dd></dl><p class="spec">${seal(k.el, EL[k.el])}<span>灵力 <b>${k.cost}</b></span><span>冷却 <b>${k.cd} 秒</b></span><span>伤害 <b>${Math.round(u * sum)}</b></span><span>${k.r ? '群体' : '单体'}</span></p>`; }
  private five() { const e = elements(this.s); return `<div class="five">${([0, 1, 2, 3, 4] as const).map((i) => `<span class="${e.includes(i) ? '' : 'x'}">${seal(i, EL[i])}</span>`).join('<i></i>')}<small>${e.length === 5 ? '五行齐了，连招可触发五行轮转' : `还缺${[0, 1, 2, 3, 4].filter((i) => !e.includes(i)).map((i) => EL[i]).join('、')}，补齐才能触发五行轮转`}</small></div>`; }
  private beasts(L: HTMLElement, R: HTMLElement) {
    const s = this.s; L.innerHTML = '<h2 class="hd">出战灵兽</h2>'; const seats = h('div', 'seats'), tap = (b: HTMLElement, id: string) => { b.onclick = () => { sfx.click(); this.pick = id; this.draw(); }; }; if (!s.owned.includes(this.pick)) this.pick = s.team[0];
    for (let i = 0; i < 3; i++) { const id = s.team[i]; if (!id) { seats.append(h('div', 'seat none', '<b>空位</b><small>还能带一只</small>')); continue; } const u = PETS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `${face(id)}<b>${u.name}</b><small>${['1 号位', '2 号位', '3 号位'][i]}</small>`); tap(b, id); seats.append(b); } L.append(seats);
    const rest = s.owned.filter((x) => !s.team.includes(x)); L.append(h('h3', 'sec', `休息中<small>已收服 ${s.owned.length} / 10 种</small>`)); const box = h('div', 'seats rest'); for (const id of rest) { const u = PETS[id], b = h('button', `seat e${u.el} ${id === this.pick ? 'on' : ''}`, `${face(id)}<b>${u.name}</b>`); tap(b, id); box.append(b); } if (!rest.length) box.append(h('p', 'sub', '去地图上写着「兽」的营地，能收服新的灵兽')); L.append(box);
    const id = this.pick, u = PETS[id], m = s.mods[id], at = s.team.indexOf(id), has = s.marks.includes(id); R.innerHTML = `<header class="who">${face(id, 'big')}<div><h2>${u.name}${seal(u.el, EL[u.el])}</h2><p class="sub">${u.text}<cite>《山海经·${u.cite}》</cite></p></div></header>${this.skill(marked(id, m))}<h3 class="sec">技能强化<small>${has ? '二选一，随时可换' : '再收服一次同种灵兽，或打败恶兽后解锁'}</small></h3>`;
    const mods = h('div', 'mods'); u.marks.forEach((q, i) => { const b = h('button', `mod ${has && m === i + 1 ? 'on' : ''}`, `<b>${q.name}</b><span>${q.desc}</span>`); b.disabled = !has; b.setAttribute('aria-pressed', String(m === i + 1)); b.onclick = () => { sfx.sheng(u.el); s.mods[id] = i + 1; this.on.change(); this.draw(); }; mods.append(b); }); R.append(mods); const row = h('div', 'swap');
    if (at < 0) { if (s.team.length < 3) { const b = h('button', 'btn sm', '<span>上场</span>'); b.onclick = () => { sfx.sheng(u.el); swap(s, 3, id); this.on.change('team'); this.draw(); }; row.append(b); } else { row.append(h('span', '', '替换谁')); s.team.forEach((o, i) => { const b = h('button', 'btn sm', `<span>${PETS[o].name}</span>`); b.onclick = () => { sfx.sheng(u.el); swap(s, i, id); this.on.change('team'); this.draw(); }; row.append(b); }); } } else if (at > 0) { const b = h('button', 'btn sm', '<span>放到 1 号位</span>'); b.onclick = () => { sfx.click(); swap(s, 0, id); this.on.change('team'); this.draw(); }; row.append(b); } R.append(row, h('div', '', this.five()));
  }
  private gear(L: HTMLElement, R: HTMLElement) {
    const s = this.s, cell = (id: string, rank: number, on: boolean, el: El, name: string) => { const b = h('button', `cell e${el} ${rank ? '' : 'none'} ${on ? 'worn' : ''} ${id === this.item ? 'on' : ''}`, rank ? `<i class="ic" data-f="${id}"></i><b>${name}</b>${pips(rank)}` : '<i class="ic q">？</i><b>未获得</b>'); b.onclick = () => { sfx.click(); this.item = id; this.draw(); }; return b; };
    L.innerHTML = '<h2 class="hd">装备</h2>'; const a = h('div', 'cells five5'), c = h('div', 'cells five5'); for (const w of Object.values(SWORDS)) a.append(cell(w.id, s.swords[w.id] ?? 0, s.sword === w.id, w.el, w.name)); for (const w of Object.values(BAO)) c.append(cell(w.id, s.baos[w.id] ?? 0, s.bag.includes(w.id), w.skill.el, w.name.length > 4 ? w.name.slice(-3) : w.name)); L.append(h('h3', 'sec', '飞剑<small>用 1 把</small>'), a, h('h3', 'sec', '法宝<small>带 2 件</small>'), c);
    const id = this.item, sw = SWORDS[id], bao = BAO[id], o = sw ?? bao, k = sw ? sw.art : bao.skill, rank = (sw ? s.swords : s.baos)[id] ?? 0, on = sw ? s.sword === id : s.bag.includes(id);
    R.innerHTML = `<header class="who"><div class="icon big ${rank ? '' : 'none'}"><i ${rank ? `data-f="${id}"` : ''}>${rank ? '' : '？'}</i></div><div><h2>${o.name}${seal(k.el, EL[k.el])}</h2><p>${rank ? `${pips(rank)} ${rank} 星` : '还没获得'}</p><p class="sub">${o.text}</p></div></header>${this.skill(k)}<p class="sub">${rank > 1 ? `星级加成：伤害 +${(rank - 1) * 12}%` : '再拿到同一件就升 1 星，伤害 +12%'}</p>`;
    if (rank) { const row = h('div', 'swap'), b = h('button', 'btn', `<span>${sw ? (on ? '使用中' : '使用') : on ? (s.bag.length > 1 ? '卸下' : '使用中') : '带上'}</span>`); b.disabled = sw ? on : on && s.bag.length < 2; b.onclick = () => { sfx.metal(); if (sw) s.sword = id; else wear(s, id); this.on.change('gear'); this.draw(); }; row.append(b); R.append(row); } R.append(h('div', '', this.five()));
  }
  private arts(L: HTMLElement, R: HTMLElement) {
    const s = this.s, wait = pending(s); L.innerHTML = '<h2 class="hd">天赋</h2>'; R.innerHTML = '';
    ARTS.forEach((t, i) => { const open = s.lv >= t.lv, box = h('section', `tier ${open ? '' : 'closed'} ${wait === t ? 'wait' : ''}`, `<h3 class="sec">${t.lv} 级天赋<small>${open ? (wait === t ? '三选一' : '已选，随时可换') : `到 ${t.lv} 级解锁`}</small></h3>`), g = h('div', 'mods'); for (const a of t.list) { const on = s.arts.includes(a.id), b = h('button', `mod ${on ? 'on' : ''}`, `<b>${a.name}</b><span>${a.desc}</span>`); b.disabled = !open; b.setAttribute('aria-pressed', String(on)); b.onclick = () => { sfx.heal(); learn(s, a.id); this.on.change(); this.draw(); }; g.append(b); } box.append(g); (i < 2 ? L : R).append(box); });
    L.append(h('div', 'rule', '<h3 class="sec">连招</h3><p>木 → 火 → 土 → 金 → 水 → 木<br>放完一招，7 秒内接下一种，伤害 +50%；连续 5 招触发五行轮转，打全体敌人。</p>')); R.append(h('div', 'rule', '<h3 class="sec">克制</h3><p>木克土，土克水，水克火，火克金，金克木。<br>克制敌人时伤害 +50%，还能打掉护甲；护甲打光就破防：敌人停手 5 秒，受伤再 +50%。</p><h3 class="sec">收服灵兽</h3><p>灵兽破防后，把生命打到 40% 以下，就能收服。</p>'));
  }
  /** 左为本域图，右为十六域山海图 */
  private map(L: HTMLElement, R: HTMLElement) {
    const s = this.s, l = here(s), H = this.atlas.half, marks = this.atlas.marks(), me = this.on.me(), pc = (n: number) => `${(((n + H) / (2 * H)) * 100).toFixed(2)}%`; L.innerHTML = `<h2 class="hd">${lookName(l.look)}</h2>`;
    const box = h('div', 'chart', '<canvas></canvas>'), note = h('p', 'sub note', `营地 ${l.won.length} / ${kinds(l, !!s.roam).length}　宝藏 ${l.nook.length} / ${NOOKS}<br>点一下地图，自动走过去`), cvs = box.querySelector('canvas')!; cvs.width = cvs.height = 880; this.atlas.paint(cvs.getContext('2d')!, 880, 0, 0, H * 2, 0, me);
    for (const q of marks) { if (q.kind === 'nook' && !q.known) continue; const b = h('button', `mk ${q.kind} e${q.el} ${q.done ? 'done' : ''}`, `<span>${q.known || q.kind === 'gate' ? q.sign : '？'}</span>`); b.ariaLabel = q.known ? q.name : '敌人营地'; b.style.left = pc(q.x); b.style.top = pc(q.z); b.onpointerenter = () => { note.innerHTML = q.known ? `<b>${q.name}</b>　${q.note}` : '<b>敌人营地</b>　走近才能看清'; }; b.onclick = (e) => { e.stopPropagation(); sfx.click(); this.close(); this.on.go(q.x, q.z); }; box.append(b); }
    box.onclick = (e) => { const c = box.getBoundingClientRect(), x = ((e.clientX - c.left) / c.width) * 2 * H - H, z = ((e.clientY - c.top) / c.height) * 2 * H - H; if (!this.atlas.fog.seen(x, z)) { note.textContent = '这里还没去过，要自己走过去'; return; } sfx.click(); this.close(); this.on.go(x, z); }; L.append(box, note);
    // 山海图
    R.innerHTML = '<h2 class="hd">全部地图</h2>'; const X = [24, 47, 69, 91], Y = (i: number) => [36, 58, 40, 62][i], w = h('div', 'world'), pick = this.spot || (s.roam ? '' : l.look); REALMS.forEach((q, i) => {
      const at = REGIONS.filter((g) => g.realm === i), lit = i * 4 <= s.reach, row = h('section', lit ? '' : 'dim', `<h3>${lit ? q.name : '未解锁'}<small>第${cn(i + 1)}章</small></h3><svg viewBox="0 0 100 100" preserveAspectRatio="none">${at.slice(1).map((g, j) => `<path class="${g.i <= s.reach ? 'on' : ''}" d="M${X[j]} ${Y(j)}C${X[j] + 12} ${Y(j)} ${X[j + 1] - 12} ${Y(j + 1)} ${X[j + 1]} ${Y(j + 1)}"/>`).join('')}</svg>`);
      for (const g of at) { const ok = g.i <= s.reach, b = h('button', `rg ${ok ? '' : 'no'} ${!s.roam && g.id === s.at ? 'now' : ''} ${pick === g.id ? 'sel' : ''} ${this.clean(g) ? 'clean' : ''}`, `<i style="--c:${SIGN[g.id][1]}">${ok ? SIGN[g.id][0] : '？'}</i><span>${ok ? g.name : ''}</span>`); b.disabled = !ok; b.ariaLabel = ok ? g.name : '未解锁'; b.style.left = `${X[g.step]}%`; b.style.top = `${Y(g.step)}%`; b.onclick = () => { sfx.click(); this.spot = g.id; this.draw(); }; row.append(b); } w.append(row);
    }); R.append(w); const foot = h('div', 'dest'), g = REGIONS.find((x) => x.id === pick), t = g && s.lands[g.id], own = g ? SLIPS[g.id].filter((_, i) => s.slips.includes(`${g.id}${i}`)).length : 0;
    if (pick === 'roam' || (!g && s.roam)) foot.innerHTML = `<div><b>无尽模式</b><span>${s.best ? `最远到第 ${s.best} 张。` : ''}随机地图，每三张有一头恶兽</span></div>`; else if (g) foot.innerHTML = `<div><b>${g.name}</b><span>第${cn(g.realm + 1)}章　营地 ${t ? t.won.length : 0} / ${t ? kinds(t, false).length : '？'}　宝藏 ${t ? t.nook.length : 0} / ${NOOKS}　残页 ${own} / 2</span></div>`;
    const go = (n: string, f: () => void) => { const b = h('button', 'btn sm', `<span>${n}</span>`); b.onclick = () => { sfx.click(); f(); }; foot.append(b); }; if (pick === 'roam') go(s.roam ? '重新开始' : '出发', () => { this.close(); this.on.travel(null); }); else if (g && (s.roam || g.id !== s.at)) go('前往', () => { this.close(); this.on.travel(g.id); }); if (s.done && pick !== 'roam') go('无尽模式', () => { this.spot = 'roam'; this.draw(); }); R.append(foot);
  }
  private clean(g: Region) { const l = this.s.lands[g.id]; return !!l && l.won.length >= kinds(l, false).length && l.nook.length >= NOOKS; }
  private lore(L: HTMLElement, R: HTMLElement) {
    const s = this.s, seen = (id: string) => !!s.wins[id] || s.owned.includes(id), all = [...Object.keys(PETS), 'taotie', 'qiongqi', 'taowu', 'hundun', 'mob0', 'mob1', 'mob2', 'mob3', 'mob4']; L.innerHTML = `<h2 class="hd">图鉴</h2><p class="sub">已发现 ${all.filter(seen).length} / 19 种</p>`; const g = h('div', 'cells codex'), note = h('p', 'sub codenote', '点头像，看介绍');
    for (const id of all) { const f = FOES[id], ok = seen(id), b = h('button', `cell e${f.el} ${ok ? '' : 'none'}`, ok ? `${face(id)}<b>${f.name}</b>` : '<div class="face none"><i>？</i></div><b>未发现</b>'); b.onclick = () => { sfx.click(); note.innerHTML = ok ? `<b>${f.name}</b>　${PETS[id]?.text ?? f.text ?? LORE[id]}${s.wins[id] ? `　打赢过 ${s.wins[id]} 次` : ''}` : '还没遇到过'; }; g.append(b); } L.append(g, note);
    R.innerHTML = `<h2 class="hd">古书残页</h2><p class="sub">已收集 ${s.slips.length} / 32，藏在各张地图的宝藏里</p>`; const box = h('div', 'slips'), text = h('p', 'sub slipnote', '点一页，看内容'); for (const r of REGIONS) for (const i of [0, 1]) { const id = `${r.id}${i}`, ok = s.slips.includes(id), b = h('button', ok ? '' : 'none', `<span>${ok ? r.name : '缺'}</span>`); b.ariaLabel = ok ? `${r.name}残页` : '未获得'; b.classList.toggle('on', this.seen === id); b.onclick = () => { sfx.click(); this.seen = id; box.querySelectorAll('.on').forEach((x) => x.classList.remove('on')); b.classList.add('on'); text.innerHTML = ok ? `<b>${SLIPS[r.id][i][0]}</b><cite>《山海经·${SLIPS[r.id][i][1]}》</cite>` : r.i <= s.reach ? `可能在${r.name}的宝藏里` : '那张地图还没解锁'; }; box.append(b); } R.append(box, text);
  }
  private how(L: HTMLElement, R: HTMLElement) {
    [L.innerHTML, R.innerHTML] = PRIMER[this.leaf]; L.classList.add('how'); R.classList.add('how'); const n = PRIMER.length, bar = h('div', 'leafs'), mk = (t: string, d: number) => { const b = h('button', 'btn sm', `<span>${t}</span>`); b.disabled = this.leaf + d < 0; b.onclick = () => { sfx.click(); if (this.leaf + d >= n) { this.close(); return; } this.leaf += d; this.draw(); (this.veil.querySelector('.leafs button:last-child') as HTMLElement).focus(); }; return b; };
    const skip = h('button', 'btn sm', '<span>跳过</span>'); skip.onclick = () => { sfx.click(); this.close(); }; bar.append(this.first && !this.leaf ? skip : mk('上一页', -1), h('span', '', Array.from({ length: n }, (_, i) => `<i class="${i === this.leaf ? 'on' : ''}"></i>`).join('')), mk(this.leaf === n - 1 ? (this.first ? '开始玩' : '知道了') : '下一页', 1)); R.append(bar);
  }
  private settings(L: HTMLElement, R: HTMLElement) {
    const s = this.s, row = (box: HTMLElement, n: string, d: string, v: string, f: () => void) => { const r = h('div', 'opt', `<div><b>${n}</b><span>${d}</span></div>`), b = h('button', 'btn sm', `<span>${v}</span>`); b.ariaLabel = `${n}：${v}`; b.onclick = () => { sfx.click(); f(); if (!this.veil.hidden) this.draw(); }; if (v) r.append(b); box.append(r); }; L.innerHTML = '<h2 class="hd">设置</h2>'; R.innerHTML = '<h2 class="hd">其他</h2>';
    const pick = (n: string, d: string, list: string[], at: number, f: (i: number) => void) => { const r = h('div', 'opt', `<div><b>${n}</b><span>${d}</span></div>`), seg = h('div', 'seg'); list.forEach((v, i) => { const b = h('button', i === at ? 'on' : '', `<span>${v}</span>`); b.ariaLabel = `${n}：${v}`; b.setAttribute('aria-pressed', String(i === at)); b.onclick = () => { sfx.click(); if (i !== at) f(i); this.draw(); }; seg.append(b); }); r.append(seg); L.append(r); }, onoff = ['关', '开'];
    pick('战斗速度', '觉得太快就调慢', PACES.map((x) => x[0]), s.pace, (i) => { s.pace = i; this.on.change(); });
    pick('自动战斗', '自动走位和放招，随时可以接手', onoff, +s.auto, (i) => { s.auto = !!i; this.on.change(); }); pick('声音', '背景声和音效', onoff, +!s.mute, () => this.on.mute());
    if (!screenful.can) row(L, '全屏', screenful.app ? '已经是全屏' : '这个浏览器要先添加到主屏幕才能全屏', '', () => {}); else pick('全屏', '开始游戏时自动全屏', onoff, +s.full, (i) => { s.full = !!i; if (s.full) void screenful.enter(); else screenful.leave(); this.on.change(); });
    row(L, '新手提示', '再显示一遍操作提示', '重看', () => { s.told = s.told.filter((x) => x.startsWith('!')); this.on.change(); this.toast('好的，玩的时候会再提示你'); }); L.append(h('p', 'sub', `${stageOf(s.lv)}　生命 ${hpOf(s)}　攻击 ${atkOf(s)}`));
    if (!screenful.app) row(R, '安装到桌面', screenful.ios ? '点浏览器的分享按钮，选「添加到主屏幕」' : screenful.installable ? '像普通软件一样打开，没网也能玩' : '在浏览器菜单里选「安装」或「添加到主屏幕」', screenful.installable ? '安装' : '', () => { void screenful.install(); });
    row(R, '返回主菜单', '进度会自动保存', '返回', () => { this.close(); this.on.home(); }); row(R, '重新开始', this.asked === 'wipe' ? '等级、灵兽、装备都会清空，不能恢复' : '清空存档，从头再玩', this.asked === 'wipe' ? '确定清空' : '清空', () => { if (this.asked === 'wipe') this.on.reset(); else this.asked = 'wipe'; });
    R.append(h('div', '', '<h3 class="sec">存档</h3><p class="sub">进度自动保存在这个浏览器里，清除网站数据会一起删掉。</p><h3 class="sec">素材来源</h3><p class="sub">主角骨架与动作：KayKit Adventurers（CC0）<br>字体：马善政毛笔楷书、霞鹜文楷（SIL OFL 1.1）</p>'));
  }

  // ---------- 所得 ----------
  private scroll(cls: string, html: string) { const e = h('div', `result ${cls}`, html); this.modal++; this.on.opened(true); document.body.append(e); this.paint(e); return { e, end: () => { this.modal--; if (!this.isOpen) this.on.opened(false); e.classList.add('out'); setTimeout(() => e.remove(), 400); } }; }
  /** 二选一。wear 表示当场佩上 */
  choose(list: Offer[], head: string) {
    return new Promise<{ o: Offer; wear: boolean }>((done) => {
      const s = this.s, { e, end } = this.scroll('choose', `<div class="offer"><h2>${head}</h2><div class="opts"></div></div>`), box = e.querySelector('.opts')!; list.forEach((o, i) => {
        const w = o.type === 'sword' ? SWORDS[o.id] : BAO[o.id], k = o.type === 'sword' ? SWORDS[o.id].art : BAO[o.id].skill, up = o.rank > 1, five = !elements(s).includes(k.el), c = h('article', `scroll e${k.el}`, `<div class="rod"></div><div class="body"><div class="icon big"><i data-f="${o.id}"></i></div><h2>${w.name}${seal(k.el, EL[k.el])}</h2><p class="note">${up ? `升到 ${o.rank} 星，伤害 +12%` : o.type === 'sword' ? '飞剑' : '法宝'}${five && !up ? ' · 补上你缺的五行' : ''}</p><q>${w.text}</q><dl class="sks"><dt>${k.name}</dt><dd>${k.desc}</dd></dl><p class="spec"><span>灵力 <b>${WAIT(k.cost)}</b></span><span>冷却 <b>${k.cd} 秒</b></span></p></div><div class="rod"></div>`), body = c.querySelector('.body')!, row = h('div', 'swap');
        const go = (wear: boolean) => { sfx.metal(); end(); done({ o, wear }); }, b = h('button', 'btn', `<span>${up ? '收下' : '装备'}</span>`); b.onclick = () => go(!up); row.append(b); if (!up && !(o.type === 'bao' && s.bag.length < 2)) { const d = h('button', 'btn sm', '<span>只收下</span>'); d.onclick = () => go(false); row.append(d); } body.append(row); box.append(c); if (!i) b.focus();
      }); this.paint(e);
    });
  }
  /** 一阵小胜：不打断行走，题在画面上方，片刻自散 */
  banner(ch: string, title: string, sub = '', long = false) { const e = h('section', `banner ${long ? 'long' : ''}`, `<em>${ch}</em><div><h2>${title}</h2><p>${sub}</p></div>`); document.querySelectorAll('.banner').forEach((x) => x.remove()); document.body.append(e); setTimeout(() => e.remove(), long ? 7200 : 3400); }
  gains(g: Gain) { return [g.xp ? `经验 <b>+${g.xp}</b>` : '', g.to > g.from ? `升到 <b>${stageOf(g.to)}</b>` : '', g.mark ? `解锁<b>${PETS[g.mark].name}技能强化</b>` : ''].filter(Boolean); }
  /** 收服、斩恶、落败时的文书 */
  result(kind: 'win' | 'seal' | 'lose', k: Camp, g: Gain, end = false) {
    const f = FOES[k.head], s = this.s, tips = ['地面变红就走开，走不开就闪避', '放发亮的技能能接连招，伤害 +50%', '先用带「克」字的技能打光护甲，破防后再放大招', '生命不够时，用玉净瓶或会回复的灵兽', '打不过可以打开「自动战斗」，会帮你走位和放招'];
    const T = kind === 'seal' ? ['收', g.joined ? `收服了${f.name}` : `又收服了${f.name}`, g.joined ? PETS[k.head].text : g.mark ? '它的技能可以强化了，去「灵兽」里选一种。' : '它给了你一些经验，然后回山里去了。'] : kind === 'win' ? ['斩', end ? '通关了' : `打败了${f.name}`, end ? '混沌散去，天是天，地是地。桃溪有鹿鸣，归墟有鱼飞，山海间的生灵都回了家。你收起剑回头看，已经走了千里路。' : ['招摇山太平了。往西边看，玉山的雪隐隐发亮。', '玉山的钟声又响了。东海外面，有一道深沟叫归墟。', '归墟的浪平了。天地尽头，只剩一团混沌。', ''][k.realm]] : ['败', '战斗失败', `什么都没丢，再打时你会更强。<br>小技巧：${tips[s.tally % tips.length]}。`];
    const gains = this.gains(g); if (kind === 'seal' && g.joined && s.team.includes(g.joined)) gains.push('已自动上场'); if (pending(s)) gains.push('<b>有新天赋可选</b>');
    return new Promise<void>((done) => { const { e, end: shut } = this.scroll(kind, `<div class="scroll"><div class="rod"></div><div class="body">${kind === 'seal' ? face(k.head, 'big') : ''}<em class="chop">${T[0]}</em><h2>${T[1]}</h2><p>${T[2]}</p>${gains.length ? `<ul>${gains.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}${end ? '<p class="sub">感谢游玩。接下来可以去玩「无尽模式」。</p>' : ''}</div><div class="rod"></div></div>`), x = h('button', 'btn', `<span>${'继续'}</span>`); x.onclick = () => { sfx.click(); shut(); done(); }; e.querySelector('.body')!.append(x); x.focus(); });
  }
  toast(t: string) { const e = h('p', 'toast', t); document.body.append(e); setTimeout(() => e.remove(), 3200); }

  // ---------- 转场与题名 ----------
  /** 云纸掩映，题上所往之处。返回揭开的函数 */
  async cover(sign: string, name: string, sub = '') { const f = this.fade; f.innerHTML = `<div><em>${sign}</em><b>${name}</b><i></i><span>${sub}</span></div>`; f.classList.remove('off'); await new Promise((r) => setTimeout(r, 520)); return () => { f.classList.add('off'); }; }
  /** 初入一境的题名 */
  title(i: number) { const r = REALMS[i], e = h('section', 'title', `<small>${['第一章', '第二章', '第三章', '第四章'][i]}</small><h1>${r.name}</h1><p>${r.text}</p>`); document.body.append(e); setTimeout(() => e.remove(), 6200); }
}
