import * as THREE from 'three';
import './ui/style.css';
import './ui/realm.css';
import { G } from './render/shared';
import { View } from './render/view';
import { canvasTex } from './render/geo';
import { clamp, lerp } from './core/noise';
import { findPath, rail } from './core/path';
import { clock, ease, stepAnim, tw, wait } from './core/anim';
import { BAO, FOES, KINDS, PETS, REALMS, SLIPS, SWORDS, cn, type El } from './core/data';
import { Duel, type Ev } from './core/duel';
import { drift } from './core/pilot';
import { NOOKS, camp, camps, enter, finds, gates, here, hue, lookName, named, opened, region, title, wander, type Camp, type Find, type Land } from './core/journey';
import { PACES, drink, fresh, glean, isNew, load, mercy, offer, pending, read, settle, stageOf, store, take, taken, wear, wipe } from './core/progress';
import { Arena } from './battle/arena';
import { phoenix } from './battle/spirits';
import { talisman } from './battle/ending';
import { BattleUI, type Art } from './ui/battle';
import { Atlas, type Mark } from './ui/atlas';
import { Folio, SIGN } from './ui/folio';
import { Guide, type Goal } from './ui/guide';
import { offline, screenful } from './ui/screen';
import { Title, prologue } from './ui/title';
import { h } from './ui/dom';
import { dress } from './ui/ornament';
import { Effects, HUE } from './fx/effects';
import { trifle, type Trifle } from './fx/finds';
import { baoMesh, iconView, swordMesh } from './fx/treasures';
import { unveil } from './fx/unveil';
import { level, setMood, sfx, toggleMute } from './fx/audio';
import { Follow, Wild } from './beasts/roam';
import type { Beast } from './beasts/kit';
import { makeBeast } from './beasts/index';
import { chart } from './world/chart';
import * as layout from './world/layout';
import { buildWorld, makeSite, type Prop } from './world/world';
import { Interact } from './world/interact';
import { Particles } from './fx/particles';
import { loadHero } from './characters/hero';
const { groundH, terrainH, walkable } = layout;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
dress(); await Promise.all([document.fonts.load('40px "Yuling Brush"', '木火土金水敕令'), document.fonts.load('20px "Yuling Kai"', '招摇')]).catch(() => {}); // 牌匾与法阵要用到字体，先等它
const disk = (() => { try { return localStorage; } catch { return null; } })(), save = load(disk, 1 + Math.floor(Math.random() * 1e6)), touch = matchMedia('(pointer: coarse)').matches;
const canvas = $<HTMLCanvasElement>('view'), view = new View(canvas), { scene, camera } = view;
const world = buildWorld(scene, view), fx = new Particles(scene), env = new Interact(scene, fx), hero = await loadHero(scene), eff = new Effects(scene, view, fx);

// ---------- 头像与图标：用到时才画，画过便留着 ----------
const cache = new Map<string, string>(), stage = V(0, 60, 0), bodies = new Map<string, Beast>();
/** 自家灵兽各有一副身躯，与山中同类可以同场 */
const mine = (id: string) => { let b = bodies.get(id); if (!b) { b = makeBeast(id, scene); b.show(false); b.onStep = (p) => env.press(p.x, p.z, 0.7, 0.9); bodies.set(id, b); } return b; };
const shoot = (id: string, f: () => string) => { let u = cache.get(id); if (!u) { u = f(); cache.set(id, u); } return u; };
const art: Art = {
  face: (id) => shoot(id, () => { const own = id in PETS, b = own ? mine(id) : arena.take(id), was = b.root.visible, at = b.pos.clone(), yaw = b.yaw, [x, y, z, l] = b.shot; b.place(stage, 0); b.show(true); b.update(0.016, 0.4); b.root.updateMatrixWorld(true); const u = view.portrait(b.root, stage.clone().add(V(x, y, z)), stage.clone().add(V(0, l, 0)), 200); if (own) { b.place(at, yaw); b.update(0.001, 0.4); b.show(was); } else arena.free(b); return u; }),
  icon: (id) => shoot(id, () => { const sword = id in SW, m = sword ? swordMesh(id) : baoMesh(id), [d, y] = iconView(id); m.position.copy(stage); if (sword) m.rotation.z = 2.36; scene.add(m); m.updateMatrixWorld(true); const c = sword ? stage.clone().add(V(0.32, 0.33, 0)) : stage.clone().add(V(0, y, 0)), u = view.portrait(m, c.clone().add(sword ? V(0, 0, d) : V(d * 0.28, d * 0.22, d * 0.94)), c, 160); scene.remove(m); return u; }),
  get hero() { return shoot('hero', () => { const p = hero.root.position.clone(); hero.root.position.copy(stage); hero.root.rotation.set(0, 0, 0); hero.root.updateMatrixWorld(true); const u = view.portrait(hero.root, stage.clone().add(V(0.7, 1.85, 2.9)), stage.clone().add(V(0, 1.62, 0)), 200); hero.root.position.copy(p); return u; }); },
};
const SW: Record<string, true> = { qingshuang: true, chixiao: true, canglang: true, taomu: true, juque: true };

// ---------- 局面 ----------
/** 一处营地：敌人走近才现身，胜后所得留在原地 */
interface Post { k: Camp; at: { x: number; z: number; r: number; find: { x: number; z: number } }; wilds: Wild[]; prop: Prop | null }
/** 一处幽处 */
interface Nook { j: number; x: number; z: number; kind: Find; prop: Prop | null; bit: Trifle | null }
interface Way { i: number; look: string | null; seed?: number }
let mode: 'menu' | 'walk' | 'busy' | 'fight' = 'busy', K: Camp, L: Land | null = null, posts: Post[] = [], nooks: Nook[] = [], pals: Follow[] = [], duel: Duel | null = null, ahead: Way[] = [], sealed = -1, trip = 0, aim: Goal | null = null;
const ui = new BattleUI(view, art), arena = new Arena(eff, view, env, hero, { on: (e) => { ui.on(e); listen(e); }, pop: (a, t, c) => ui.pop(a, t, c) }, (id) => makeBeast(id, scene));
const pos: THREE.Vector3 = hero.root.position, feet = V(0, 0, 0), vel = V(0, 0, 0), want = new THREE.Vector2(), foc = V(0, 0, 0); let route: [number, number][] = [], from: [number, number] = [0, 0], yaw = Math.PI, stuck = 0, lastHand = 0;
/** 存档。云雾与脚下的位置随行写回所在之域 */
const persist = () => { if (L) { L.fog = atlas.fog.code; if (mode === 'walk') L.pos = [Math.round(pos.x * 10) / 10, Math.round(pos.z * 10) / 10]; } store(disk, save); };
const atlas = new Atlas(() => { sfx.click(); book.open('map'); }), book = new Folio(save, art, atlas, {
  change: (w) => { persist(); if (w === 'team') squad(); if (w === 'gear') hero.setSword(swordMesh(save.sword)); book.refresh(); }, mute: () => { save.mute = toggleMute(); persist(); }, reset: () => { L = null; wipe(disk); Object.assign(save, fresh()); location.reload(); }, opened: () => { keys.clear(); halt(); },
  travel: (look) => { if (mode !== 'walk') return; mode = 'busy'; persist(); if (look) { if (save.roam) wander(save, false); enter(save, look); } else wander(save, true); store(disk, save); void arrive(true); },
  go: (x, z) => { if (mode !== 'walk') return; const m = marks().find((q) => Math.hypot(q.x - x, q.z - z) < 0.1); aim = m && m.kind !== 'gate' ? { x, z, sign: m.known ? m.sign : '？', name: m.known ? m.name : '敌人' } : null; lastHand = T; go(x, z); swing = Math.atan2(x - pos.x, z - pos.z) + Math.PI; }, home: () => { if (mode === 'walk') gateway(); }, me: () => ({ x: pos.x, z: pos.z, yaw }),
});
if (save.mute) toggleMute(); hero.setSword(swordMesh(save.sword));
/** 三只灵兽依次随行 */
const squad = (at = true) => { for (const p of pals) if (!save.team.includes([...bodies].find(([, b]) => b === p.b)![0])) p.b.show(false); pals = save.team.map((id, i) => { const old = pals.find((p) => p.b === mine(id)), f = new Follow(mine(id), [2.5, 2.9, 4.3][i], [-1.9, 2.1, -3.6][i]); f.set(feet, yaw, at || !old); return f; }); };
const dist = (o: { x: number; z: number }) => Math.hypot(o.x - pos.x, o.z - pos.z), won = (p: Post) => !!L?.won.includes(p.k.i);
const land2 = (x: number, z: number, y = groundH(x, z)) => { feet.set(x, y, z); pos.copy(feet); hero.ride = hero.lift = 0; vel.set(0, 0, 0); };

/** 走进当前这一域。云纸掩着，场景、敌人、头像都备好才揭开。back 为从图上而来 */
async function arrive(back = false, first = false) {
  const me = ++trip; mode = 'busy'; halt(); aim = null; vel.set(0, 0, 0); book.door(null); L = null; const l = here(save), g = region(l.look), R = REALMS[g.realm], ks = camps(save, l), uncover = first ? () => {} : await book.cover(SIGN[g.id][0], g.name, save.roam ? `无尽模式 · 第 ${l.n + 1} 张` : `第${cn(g.realm + 1)}章 · ${R.name}`); if (me !== trip) return;
  for (const p of posts) for (const w of p.wilds) arena.free(w.b); posts = []; for (const n of nooks) n.bit?.remove(); nooks = []; ahead = []; for (const p of pals) p.b.show(false);
  await world.load(makeSite({ seed: l.seed, realm: g.realm, look: g.id, camps: ks.map((k) => ({ boss: k.kind === 'boss' })), nooks: NOOKS, gates: save.roam ? 3 : 1 })); if (me !== trip) return; const S = world.site, s = S.start; L = l; atlas.load(chart(S), S.half, l.fog);
  yaw = s.yaw; land2(s.x, s.z); if (l.pos && !back) { const [x, z] = l.pos, y = groundH(x, z); if (walkable(x, z, y) && findPath(s.x, s.z, x, z, walkable, groundH)?.some((q) => Math.hypot(q[0] - x, q[1] - z) < 1) && S.camps.every((c, i) => l.won.includes(i) || Math.hypot(c.x - x, c.z - z) > c.r + 2)) land2(x, z, y); }
  hero.face(yaw); view.yaw = yaw + Math.PI; view.pitch = 0.27; view.dist = 17; view.release(); view.look.copy(pos).y += 2; squad(); posts = ks.map((k, i) => ({ k, at: S.camps[i], wilds: [], prop: null })); K = ks[0];
  const breathe = () => new Promise((r) => setTimeout(r)); for (const id of [...save.team, ...ks.filter(named).map((k) => k.head)]) { if (id in PETS) art.face(id); await breathe(); } for (const id of [save.sword, ...save.bag]) art.icon(id); void art.hero;
  // 各处营地要用的身躯先备好：头一拨同时在场，后几拨轮着用
  const n: Record<string, number> = {}, late: Record<string, number> = {}, tally = (w: { id: string }[], o: Record<string, number>) => { for (const x of w) o[x.id] = (o[x.id] ?? 0) + 1; }; for (const p of posts) if (!won(p)) { tally(p.k.waves[0], n); for (const w of p.k.waves.slice(1)) { const c: Record<string, number> = {}; tally(w, c); for (const id in c) late[id] = Math.max(late[id] ?? 0, c[id]); } } const all = [...new Set([...Object.keys(n), ...Object.keys(late)])].flatMap((id) => Array<string>(Math.max(n[id] ?? 0, late[id] ?? 0)).fill(id)); for (const id of new Set(all)) { arena.prepare([id]); await breathe(); } arena.prepare(all);
  finds(l, S.nooks.length).forEach((kind, j) => { if (l.nook.includes(j)) return; const { x, z } = S.nooks[j]; nooks.push({ j, x, z, kind, prop: kind === 'chest' || kind === 'spring' ? world.prop(kind, { x, z }) : null, bit: kind === 'herb' || kind === 'slip' ? trifle(scene, kind, { x, z }) : null }); });
  for (const p of posts) if (won(p) && !l.took.includes(p.k.i)) treasure(p, false); if (opened(save)) portals(0); atlas.walk(pos.x, pos.z); muster(); book.refresh(); tick(0.016); const done = eff.warm(pos.clone().add(V(0, 1, 0))), veil = unveilAll(); view.render(performance.now()); veil(); done(); if (me !== trip) return;
  setMood('calm'); uncover(); if (first) return; mode = 'walk'; greet(back);
}
/** 趁遮幕未开，令全场与备好的身躯都画上一帧，免得头一回入镜时现传显卡而顿住 */
function unveilAll() {
  const culled: THREE.Object3D[] = [], hidden: THREE.Object3D[] = []; for (const l of arena.pool.values()) for (const b of l) if (!b.root.visible) { b.root.visible = true; hidden.push(b.root); }
  scene.traverse((o) => { if (o.frustumCulled && (o as THREE.Mesh).isMesh) { o.frustumCulled = false; culled.push(o); } }); return () => { for (const o of culled) o.frustumCulled = true; for (const o of hidden) o.visible = false; };
}
/** 初入一境题其名 */
function greet(back = false) { const g = region(save.at); if (!save.roam && g.step === 0 && L && !L.won.length) book.title(g.realm); if (back) $('hint').style.opacity = '0'; }
/** 营地里的敌人：走近才现身，走远便隐去；头一拨在场中闲踱 */
function muster() {
  for (const p of posts) {
    const d = dist(p.at); if (p.wilds.length && d > 62) { for (const w of p.wilds) arena.free(w.b); p.wilds = []; } if (p.wilds.length || won(p) || d > 46) continue; const F = p.at, w = p.k.waves[0], a0 = Math.atan2(F.x - pos.x, F.z - pos.z), n = w.length;
    p.wilds = w.map((x, i) => { const boss = !!FOES[x.id].boss, a = a0 + (i - (n - 1) / 2) * 1.5, r = n > 1 ? 2.6 : 0.8, at = { x: F.x + Math.sin(a) * r, z: F.z + Math.cos(a) * r }, b = arena.take(x.id); b.onStep = null; return new Wild(b, at, n > 1 ? 1.4 : 2.6, boss, Math.atan2(pos.x - at.x, pos.z - at.z) + (boss ? 0 : 0.9)); });
  }
}
/** 图上诸处 */
const FIND: Record<Find, [string, string, string]> = { chest: ['箱', '宝箱', '法宝二选一'], spring: ['泉', '灵泉', '生命上限 +6%'], herb: ['芝', '灵芝', '吃了涨经验'], slip: ['书', '古书残页', '《山海经》原文，也涨经验'] }, GIFT = { chest: ['箱', '宝箱'], sword: ['剑', '飞剑'], spring: ['泉', '灵泉'], stele: ['碑', '石碑'] };
function marks(): Mark[] {
  if (!L) return []; const S = world.site, out: Mark[] = []; for (const p of posts) { const { k } = p, done = L.took.includes(k.i), gift = won(p) && !done, q = gift ? p.at.find : p.at; out.push({ id: `c${k.i}`, x: q.x, z: q.z, sign: gift ? GIFT[k.prize][0] : KINDS[k.kind].sign, name: gift ? GIFT[k.prize][1] : title(k), note: done ? '已打赢' : gift ? '走近就能拿' : `${stageOf(Math.min(40, k.lv))}　${KINDS[k.kind].desc}`, kind: gift ? 'gift' : 'camp', el: hue(k), done, known: done || gift || atlas.fog.seen(q.x, q.z) }); }
  finds(L, S.nooks.length).forEach((f, j) => { const n = S.nooks[j]; out.push({ id: `n${j}`, x: n.x, z: n.z, sign: FIND[f][0], name: FIND[f][1], note: L!.nook.includes(j) ? '已拿走' : FIND[f][2], kind: 'nook', el: 2, done: L!.nook.includes(j), known: atlas.fog.seen(n.x, n.z) }); });
  const open = ahead.length > 0; for (const [i, g] of S.gates.entries()) if (open ? ahead.some((a) => a.i === i) : save.roam || region(L.look).i < 15) { const a = ahead.find((q) => q.i === i); out.push({ id: `g${i}`, x: g.x, z: g.z, sign: '门', name: '传送门', note: a ? (a.look ? `通往${lookName(a.look)}` : '通往无尽模式') : '还没打开', kind: 'gate', el: 3, done: false, known: true }); } return out;
}
atlas.marks = marks;

// ---------- 交手 ----------
let foe: Post | null = null;
function fight(p: Post) {
  if (mode !== 'walk' || !p.wilds.length) return; mode = 'fight'; foe = p; K = p.k = camp(save, here(save), p.k.i); halt(); book.close(); book.door(null); dismount(true); document.body.classList.add('fight'); setMood('battle'); sealed = -1; aim = null; const F = (world.site.field = { x: p.at.x, z: p.at.z, r: p.at.r }), M = mercy(save);
  const waves = K.waves.map((w, n) => w.map((x, i) => ({ ...x, q: (x.q ?? 1) * M.q, ...(n || !p.wilds[i] ? {} : { x: p.wilds[i].b.pos.x, z: p.wilds[i].b.pos.z }) }))); for (const w of p.wilds) arena.free(w.b); p.wilds = []; clock.pace = PACES[save.pace][1];
  duel = new Duel({ lv: save.lv, hpUp: M.hpUp, sword: save.sword, swordRank: save.swords[save.sword], baos: save.bag, baoRank: save.baos, team: save.team, mods: save.mods, arts: save.arts, waves, field: { ...F }, at: { x: pos.x, z: pos.z }, seed: K.seed + save.tally }); duel.auto = save.auto;
  duel.pets.forEach((q, i) => { q.x = pals[i].b.pos.x; q.z = pals[i].b.pos.z; }); arena.start(duel, pals.map((q) => q.b), pos); ui.open(duel, { dash, auto: (v) => { save.auto = v; persist(); }, told: save.told, tell: (id) => { save.told.push(id); persist(); }, touch }); $('hint').style.opacity = '0';
}
/** 闪身：朝脚步所向，站定时向后撤 */
function dash() {
  const d = duel; if (!d || mode !== 'fight') return; steer(); let a = want.lengthSq() > 0.01 ? Math.atan2(want.x, want.y) : NaN; if (Number.isNaN(a)) { const f = d.aim(); a = f ? Math.atan2(pos.x - f.x, pos.z - f.z) : yaw + Math.PI; } if (d.dash(a)) { dashYaw = a; route = []; }
}
let dashYaw = 0;
function listen(e: Ev) { if (e.t === 'seal') sealed = e.foe; else if (e.t === 'over') void finish(e.r); }
async function finish(r: 'win' | 'seal' | 'lose') {
  const boss = K.kind === 'boss', head = FOES[K.head].name, p = foe!, shut = opened(save); if (r === 'seal') { ui.close(); await arena.seal(sealed); } else if (r === 'win') await wait(boss ? 2.6 : 1.5); else { hero.play('Death_A', 0.8); sfx.lose(); await wait(1.2); }
  const g = settle(save, K, r), last = boss && K.realm === 3 && !save.roam && g.first; ui.close(); arena.stop(); duel = null; clock.pace = 1; mode = 'busy'; persist(); document.body.classList.remove('fight'); setMood('calm'); if (r !== 'lose') sfx.win();
  if (r === 'lose') { await book.result('lose', K, g); await retreat(p); return; }
  if (g.joined) book.news('beast'); if (r === 'seal' || boss) await book.result(r, K, g, last); else book.banner('胜', `打赢了${head}`, book.gains(g).join('　')); squad(false); book.refresh(); treasure(p); if (!shut && opened(save)) portals(1.4); mode = 'walk'; face(); persist(); if (pending(save)) book.open('art');
}
/** 败退：灵兽护着退到营地之外 */
async function retreat(p: Post) {
  const uncover = await book.cover('退', '先歇一歇', '已退到营地外面'), s = world.site.start, w = findPath(p.at.x, p.at.z, s.x, s.z, walkable, groundH) ?? []; let at: [number, number] = [s.x, s.z], [x, z] = [p.at.x, p.at.z]; for (const q of w) { const n = Math.ceil(Math.hypot(q[0] - x, q[1] - z)); let hit = false; for (let i = 1; i <= n; i++) { const u = lerp(x, q[0], i / n), v = lerp(z, q[1], i / n); if (Math.hypot(u - p.at.x, v - p.at.z) > p.at.r + 6 && walkable(u, v, groundH(u, v))) { at = [u, v]; hit = true; break; } } if (hit) break; [x, z] = q; }
  land2(...at); yaw = Math.atan2(p.at.x - at[0], p.at.z - at[1]); hero.face(yaw); hero.play('Idle', 1); view.yaw = yaw + Math.PI; view.look.copy(pos).y += 2; squad(); muster(); book.refresh(); await wait(0.1); uncover(); mode = 'walk'; persist();
}

// ---------- 所得、幽处与山门 ----------
function treasure(p: Post, show = true) { const f = p.at.find; world.site.field = { x: p.at.x, z: p.at.z, r: p.at.r }; p.prop = world.prop(p.k.prize, f, hue(p.k)); if (show) { sfx.chime(); eff.glints(V(f.x, groundH(f.x, f.z) + 1, f.z), 30, 0xffe6a0, 1.2, 1.4); } }
/** 开匣、拔剑、饮泉、观碑的一场演出。给出所得 */
async function unwrap(p: Prop, prize: Camp['prize'], seed: number, spring: number, stele: [number, number]) {
  mode = 'busy'; halt(); vel.set(0, 0, 0); dismount(true); yaw = Math.atan2(p.x - pos.x, p.z - pos.z); hero.play(prize === 'spring' ? 'Use_Item' : prize === 'stele' ? 'Spellcast_Long' : 'Interact', 1.1);
  const list = prize === 'chest' || prize === 'sword' ? offer(save, { seed, prize }) : [], end = await unveil({ e: eff, view, pos, dusk: (n) => arena.dusk(n), aside: (s, F) => pals.forEach((f, i) => { const q = V(pos.x, 0, pos.z).addScaledVector(s, 1.9 + i * 1.5).addScaledVector(F, -0.9 + i * 0.9); if (walkable(q.x, q.z, feet.y)) f.post = q; }) }, prize, p, list.map((o) => ({ id: o.id, sword: o.type === 'sword', el: o.type === 'sword' ? SWORDS[o.id].el : BAO[o.id].skill.el })));
  if (list.length) { const { o, wear: on } = await book.choose(list, prize === 'sword' ? '得到飞剑，选一把' : '打开宝箱，选一件'), isNew = take(save, o); hero.play('Cheer', 1.1); await end(o.id); if (on && o.type === 'sword') { save.sword = o.id; hero.setSword(swordMesh(o.id)); } else if (on && !save.bag.includes(o.id)) wear(save, o.id); else if (!on && isNew) book.news('gear'); art.icon(o.id); }
  else if (prize === 'spring') { drink(save, spring); hero.play('Cheer', 1.2); book.banner('泉', '喝下灵泉', `生命上限 <b>+${spring * 6}%</b>`); }
  else if (prize === 'stele') { const g = read(save, ...stele); book.banner('碑', '读完石碑', book.gains(g).join('　') || '等级已满'); } else await end(null);
  for (const f of pals) f.post = null; const c = V(p.x, groundH(p.x, p.z) + 1.3, p.z); void wait(1.6).then(() => { if (p.root.parent) { eff.glints(c, 16, 0xffeec0, 0.8, 1.4); p.remove(); } }); return prize === 'spring' || prize === 'stele';
}
/** 有心法待悟便翻到那一页。等横幅看完 */
function ponder(page: boolean) { const me = trip; if (pending(save)) void wait(page ? 2.6 : 0.6).then(() => { if (me === trip && mode === 'walk' && !book.isOpen) book.open('art'); }); }
async function open(p: Post) { const q = p.prop; if (!q || mode !== 'walk') return; K = p.k; p.prop = null; const page = await unwrap(q, K.prize, K.seed, K.kind === 'spring' ? 2 : 1, [K.lv, K.kind === 'stele' ? 0.8 : 0.4]); taken(save, K); aim = null; mode = 'walk'; persist(); book.refresh(); face(); ponder(page); }
async function pick(n: Nook) {
  if (mode !== 'walk') return; nooks.splice(nooks.indexOf(n), 1); aim = null; if (n.prop) { const page = await unwrap(n.prop, n.kind as 'chest' | 'spring', L!.seed * 3 + n.j * 77 + 1, 0, [1, 0]); glean(save, n.j, n.kind); if (n.kind === 'spring') book.banner('泉', '喝下灵泉', '生命上限 <b>+6%</b>'); mode = 'walk'; persist(); book.refresh(); ponder(page); return; }
  mode = 'busy'; halt(); vel.set(0, 0, 0); dismount(true); yaw = Math.atan2(n.x - pos.x, n.z - pos.z); hero.play('PickUp', 1.2); sfx.chime(); await wait(0.35); await n.bit!.fetch(eff, () => V(pos.x, pos.y + 1.1, pos.z)); n.bit!.remove(); sfx.heal(); const { gain, slip } = glean(save, n.j, n.kind), text = slip ? SLIPS[slip.slice(0, -1)][+slip.slice(-1)] : null;
  if (n.kind === 'herb') book.banner('芝', '吃下灵芝', book.gains(gain).join('　') || '等级已满'); else book.banner('书', text ? `古书残页 · ${text[1]}` : '古书残页', text ? text[0] : book.gains(gain).join('　') || '这一页已经有了', !!text); mode = 'walk'; persist(); book.refresh(); ponder(true);
}
/** 山门渐次开启 */
function portals(delay: number) {
  const list = gates(save), put = (w: Way, sign: string, name: string, el: number, n: number) => { ahead.push(w); void wait(delay + 0.25 + n * 0.28).then(() => { if (!ahead.includes(w)) return; const g = world.gates[w.i]; g.open(sign, name, el); if (dist(g) < 60) sfx.gate(); if (dist(g) < 30) view.glow(V(g.x, groundH(g.x, g.z) + 2, g.z), HUE[el as 0].c, 14); }); }; ahead = [];
  if (list.length > 1) list.forEach((q, n) => put({ i: n, look: q.look, seed: q.seed }, SIGN[q.look][0], lookName(q.look), region(q.look).realm, n)); else if (list.length) { const g = region(list[0].look); put({ i: 0, look: list[0].look }, g.step ? SIGN[g.id][0] : '章', g.step ? g.name : REALMS[g.realm].name, 3, 0); } else put({ i: 0, look: null }, '游', '无尽模式', 4, 0);
}
async function pass(a: Way) {
  if (mode !== 'walk') return; persist(); mode = 'busy'; dismount(true); const g = world.gates[a.i], c = V(g.x, groundH(g.x, g.z) + 1.6, g.z), from = pos.clone(), to = V(g.x - Math.sin(g.yaw) * 0.6, pos.y, g.z - Math.cos(g.yaw) * 0.6), el = a.look ? region(a.look).realm : 4; halt(); sfx.gate(); view.wave(c, 1.2); view.blur(c, 0.8); view.glow(c, 0xffffff, 30); eff.gather(c, 40, 0xffffff, 3, 0.6); yaw = Math.atan2(to.x - from.x, to.z - from.z); void tw(0.5, (k) => { pos.x = lerp(from.x, to.x, k); pos.z = lerp(from.z, to.z, k); }, ease.lin);
  if (a.look) enter(save, a.look, a.seed); else wander(save, true); store(disk, save); for (const q of [0, 2.1, 4.2]) { let u = 0; const r = V(0, 0, 0), h = HUE[el as El], off = eff.every((dt) => { u = Math.min(1, u + dt * 2.2); }), end = eff.ribbon(() => r.set(c.x + Math.cos(q + u * 9) * 2.4 * (1 - u), c.y + Math.sin(q + u * 9) * 2.4 * (1 - u), c.z - 0.2), 0.12, h.c, { hi: h.hi, n: 30, bright: 2 }); void wait(0.5).then(() => { end(); off(); }); } void eff.ring(c, 3.4, 0xffffff, 0.55, { flat: false }); await wait(0.48); await arrive(true);
}

// ---------- 门面 ----------
const menu = new Title(save, {
  go: () => { if (save.full) void screenful.enter(); void begin(); }, how: () => book.open('how'), set: () => book.open('set'), install: () => { if (screenful.installable) void screenful.install(); else book.open('set'); },
});
let slide = 0;
/** 回到题名处：场景仍在，镜头缓缓绕行 */
function gateway() { persist(); mode = 'menu'; halt(); vel.set(0, 0, 0); dismount(true); book.door(null); view.pitch = 0.13; view.dist = 12.5; slide = 1; frameIt(); menu.show(); }
/** 题名在左，人物让到右边 */
function frameIt() { if (slide > 0.002) { const e = ease.io(slide); camera.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.2 * e, 0, innerWidth, innerHeight); } else camera.clearViewOffset(); }
addEventListener('resize', () => { if (slide) frameIt(); });
async function begin(quiet = false) {
  if (mode !== 'menu') return; const first = isNew(save) && !save.told.includes('how'); mode = 'busy'; menu.hide(); book.close(); const d0 = view.dist, p0 = view.pitch; swing = yaw + Math.PI; void tw(quiet ? 0.01 : 1.1, (k) => { slide = 1 - k; view.dist = lerp(d0, 17, k); view.pitch = lerp(p0, 0.27, k); frameIt(); }); if (first && !quiet) await prologue(); mode = 'walk'; if (first) { save.told.push('how'); persist(); if (!quiet) { book.open('how', undefined, true); await book.closed(); } } greet(); hint('move');
}

// ---------- 行走 ----------
hero.onStep = (p, s) => { const k = env.step(p, s); if (k === 'water') sfx.splash(); else if (k === 'grass') sfx.grass(); else sfx.stone(); };
const keys = new Set<string>(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), stick = { on: false, id: -1, ox: 0, oy: 0, x: 0, y: 0 }, pad = h('div', '', '<i></i>'); pad.id = 'stick'; document.body.append(pad);
const marker = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({
  transparent: true, depthWrite: false, opacity: 0, map: canvasTex(256, 256, (c) => {
    c.translate(128, 128); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 112, 0, 7); c.stroke();
    for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillStyle = i % 2 ? 'rgba(240,224,180,.9)' : 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(30, -62, 0, -96); c.quadraticCurveTo(-30, -62, 0, -26); c.fill(); }
  }),
}));
scene.add(marker);
const halt = () => { route = []; hold = null; };
/** 眼下该去的地方 */
function goal(): Goal | null {
  if (mode !== 'walk' || book.isOpen || !L) return null; if (aim) { if (dist(aim) > 3) return aim; aim = null; } const close = <T extends Post>(l: T[]) => l.sort((a, b) => dist(a.at) - dist(b.at))[0], gift = close(posts.filter((p) => p.prop)); if (gift) return { x: gift.prop!.x, z: gift.prop!.z, sign: GIFT[gift.k.prize][0], name: GIFT[gift.k.prize][1] };
  const a = ahead[Math.floor(ahead.length / 2)], g = a && world.gates[a.i]; if (g) return { x: g.x, z: g.z, sign: '门', name: '传送门' }; const p = close(posts.filter((q) => !won(q))); if (!p) return null; const known = atlas.fog.seen(p.at.x, p.at.z); return { x: p.at.x, z: p.at.z, sign: known ? KINDS[p.k.kind].sign : '敌', name: known ? title(p.k) : '敌人' };
}
const guide = new Guide(view, eff, (x, z) => findPath(feet.x, feet.z, x, z, walkable, groundH), (g) => { sfx.click(); lastHand = T; go(g.x, g.z); swing = Math.atan2(g.x - pos.x, g.z - pos.z) + Math.PI; });
/** 镜头缓缓转向目标；玩家一动视角便罢手 */
let swing = NaN; const face = () => { const g = goal(); if (g) swing = Math.atan2(g.x - pos.x, g.z - pos.z) + Math.PI; };
function pan(dt: number) { if (Number.isNaN(swing)) return; if (mode === 'fight') { swing = NaN; return; } const w = ((((swing - view.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; view.yaw += w * (1 - Math.exp(-dt * 2.4)); if (Math.abs(w) < 0.03) swing = NaN; }
function go(x: number, z: number, mark = true) {
  let p: [number, number][] | null; if (duel) { const F = world.site.field, d = Math.hypot(x - F.x, z - F.z), l = F.r - 0.7; p = d > l ? [[F.x + ((x - F.x) / d) * l, F.z + ((z - F.z) / d) * l]] : [[x, z]]; } else p = findPath(feet.x, feet.z, x, z, walkable, groundH);
  if (!p) return false; route = p; from = [pos.x, pos.z]; stuck = 0; const e = p[p.length - 1]; if (mark) { marker.position.set(e[0], Math.max(0.05, groundH(e[0], e[1])) + 0.07, e[1]); (marker.material as THREE.MeshBasicMaterial).opacity = 1; } return true;
}
const aimRay = (x: number, y: number) => { ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); };
/** 沿视线步进求地面交点，桥与台阶同样有效 */
function ground() { const p = ray.ray.origin.clone(), d = ray.ray.direction; for (let i = 0; i < 700; i++) { p.addScaledVector(d, 0.12); if (p.y <= Math.max(groundH(p.x, p.z), -0.05) && p.y > -6) return p; } return null; }
let drag = false, hold: { x: number; y: number; t: number; moved: boolean } | null = null; const touches = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0;
const turn = (dx: number, dy: number, k = 1) => { swing = NaN; view.yaw -= dx * 0.005 * k; view.pitch = clamp(view.pitch + dy * 0.004 * k, 0.06, 1.15); if (duel) arena.nudged(); };
const zoom = (k: number) => { view.dist = clamp(view.dist * k, 7, 26); };
function tap(x: number, y: number) {
  if (mode === 'busy' || mode === 'menu' || book.isOpen) return; aimRay(x, y); lastHand = T; const hit = (o: THREE.Object3D) => ray.intersectObject(o).length > 0;
  if (duel) { const i = arena.foes.findIndex((v, n) => v && !duel!.foes[n].dead && hit(v.b.touch)); if (i >= 0) { duel.fight(i); sfx.click(); return; } }
  else {
    const w = posts.flatMap((q) => q.wilds).find((o) => hit(o.b.touch)); if (w) { go(w.b.pos.x, w.b.pos.z); return; } const it = [...posts.map((q) => q.prop), ...nooks.map((n) => n.prop ?? n.bit)].find((o) => o && hit(o.touch)); if (it) { go(it.x, it.z); return; }
    for (const a of ahead) { const g = world.gates[a.i]; if (g.on && hit(g.touch)) { go(g.x, g.z); return; } } const p = pals.find((o) => hit(o.b.touch)); if (p && p.b.pos.distanceTo(pos) < 9) { halt(); sfx.click(); book.open('beast', save.team[pals.indexOf(p)]); return; }
  }
  const p = ground(); if (p && go(p.x, p.z)) $('hint').style.opacity = '0';
}
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') { canvas.setPointerCapture(e.pointerId); if (!touches.size) moved = 0; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinch = 0; if (stick.id < 0 && e.clientX < innerWidth * 0.45) Object.assign(stick, { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0, on: false }); return; }
  if (e.button === 2) { drag = true; canvas.setPointerCapture(e.pointerId); return; } if (e.button) return; tap(e.clientX, e.clientY); hold = { x: e.clientX, y: e.clientY, t: 0.25, moved: false };
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch') { if (drag) turn(e.movementX, e.movementY); if (hold) { hold.x = e.clientX; hold.y = e.clientY; hold.moved = true; } return; }
  const p = touches.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (e.pointerId === stick.id) { const x = e.clientX - stick.ox, y = e.clientY - stick.oy, L = Math.hypot(x, y), m = 46; if (L > 9) stick.on = true; if (stick.on) { const k = Math.min(1, L / m) / (L || 1); stick.x = x * k; stick.y = y * k; pad.style.left = `${stick.ox}px`; pad.style.top = `${stick.oy}px`; pad.classList.add('on'); (pad.firstChild as HTMLElement).style.transform = `translate(${stick.x * m}px, ${stick.y * m}px)`; } return; }
  const free = [...touches].filter(([id]) => id !== stick.id || !stick.on).map(([, q]) => q); if (free.length < 2) { if (moved > 12) turn(dx, dy, 1.5); } else { const [a, b] = free, d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom(pinch / d); pinch = d; moved = 99; }
});
for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { drag = false; if (hold) { hold = hold.moved && duel ? (route = [], null) : null; } if (e.pointerId === stick.id) { Object.assign(stick, { id: -1, on: false, x: 0, y: 0 }); pad.classList.remove('on'); } if (touches.delete(e.pointerId) && !touches.size && moved <= 12 && n === 'pointerup') tap(e.clientX, e.clientY); });
addEventListener('wheel', (e) => { if (!book.isOpen && mode !== 'menu') zoom(1 + e.deltaY * 0.001); }, { passive: true });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (book.isOpen) book.close(); else if (mode === 'walk') book.open('set'); return; } if (e.key.toLowerCase() === 'm' && !e.repeat && (mode === 'walk' || book.isOpen)) { if (book.isOpen) book.close(); else book.open('map'); return; } if (!book.isOpen) keys.add(e.key.toLowerCase());
}); addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => { keys.clear(); hold = null; drag = false; });

/** 键盘与摇杆合成想走的方向，已换算到世界 */
function steer() { const k = (a: string, b: string) => +(keys.has(a) || keys.has(b)); want.set(k('d', 'arrowright') - k('a', 'arrowleft') + stick.x, k('s', 'arrowdown') - k('w', 'arrowup') + stick.y); if (want.lengthSq() > 1) want.normalize(); if (want.lengthSq()) want.rotateAround(new THREE.Vector2(), -view.yaw); return want.lengthSq() > 0; }
const free = (x: number, z: number) => { const y = groundH(pos.x, pos.z); if (!duel) return walkable(x, z, y); const F = world.site.field; return Math.hypot(x - F.x, z - F.z) < F.r - 0.45 && walkable(x, z, y); };
/** 御剑：路远、无敌时踏剑而行。缓缓升起，近处自落 */
let runT = 0, wake: (() => void) | null = null, tail = V(0, 0, 0);
function dismount(now = false) { runT = 0; if (now) { hero.ride = hero.lift = 0; pos.y = feet.y; } }
function soar(dt: number) {
  let left = 0; if (route.length) { let [x, z] = [pos.x, pos.z]; for (const q of route) { left += Math.hypot(q[0] - x, q[1] - z); [x, z] = q; } } const hand = want.lengthSq() > 0.5 && !route.length; runT = hand ? runT + dt : 0; const foes = posts.some((p) => p.wilds.length && dist(p.at) < p.at.r + 7), up = mode === 'walk' && !duel && !foes && !book.isOpen && (route.length ? left > (hero.ride > 0.05 ? 4.5 : 15) : hand && (runT > 1.7 || keys.has('shift')));
  if (up && hero.ride < 0.02) { sfx.whoosh(1); hint('ride'); } hero.ride = clamp(hero.ride + (up ? dt * 2 : -dt * 2.8)); hero.lift = ease.io(hero.ride) * 0.62 + Math.sin(T * 2.3) * 0.05 * hero.ride;
  if (hero.ride > 0.4 && !wake) { const h = HUE[SWORDS[save.sword].el]; wake = eff.ribbon(() => tail.set(pos.x - Math.sin(hero.yaw) * 1.1, pos.y - 0.04, pos.z - Math.cos(hero.yaw) * 1.1), 0.16, h.c, { hi: h.hi, n: 40, bright: 1.6 }); } else if (hero.ride < 0.25 && wake) { wake(); wake = null; }
}
/** 目标速度 → 加速度受限的实际速度，起步收步都有过程 */
function move(dt: number) {
  const d = duel; let top = d ? 5.3 / clock.pace ** 0.7 : lerp(4.9, 9.6, hero.ride); if (hold && (hold.t -= dt) <= 0) { hold.t = d ? 0.08 : 0.22; aimRay(hold.x, hold.y); const p = ground(); if (p && Math.hypot(p.x - pos.x, p.z - pos.z) > 0.6) go(p.x, p.z, false); }
  if (d && d.hero.dash > 0) { for (let i = 0; i < 4; i++) { const s = (dt / 4) * 11.5; let ok = false; for (const a of [0, 0.5, -0.5, 1, -1]) { const x = pos.x + Math.sin(dashYaw + a) * s, z = pos.z + Math.cos(dashYaw + a) * s; if (free(x, z)) { pos.x = x; pos.z = z; ok = true; break; } } if (!ok) break; } vel.set(Math.sin(dashYaw) * 7, 0, Math.cos(dashYaw) * 7); yaw = dashYaw; return; }
  if (steer()) { route = []; lastHand = T; }
  else if (route.length) {
    lastHand = T; let [x, z] = route[0]; want.set(x - pos.x, z - pos.z); while (route.length > 1 && want.length() < 0.45 + hero.ride * 0.4) { from = route.shift()!; [x, z] = route[0]; want.set(x - pos.x, z - pos.z); }
    const L = want.length(); if (route.length === 1) { top = Math.min(top, Math.sqrt(2 * 7.5 * Math.max(0, L - 0.04)) + 0.25); if (L < 0.1) { route = []; want.set(0, 0); } }
    else if (hero.ride > 0.05) { const [nx, nz] = route[1], c = ((x - pos.x) * (nx - x) + (z - pos.z) * (nz - z)) / ((L || 1) * (Math.hypot(nx - x, nz - z) || 1)), v = lerp(3.2, 9.6, clamp((c + 0.1) / 1.1) ** 2); top = Math.min(top, Math.sqrt(v * v + 26 * L)); } if (want.lengthSq()) want.normalize(); // 御剑入弯先收速
  } else if (d?.auto && T - lastHand > 0.7) { const a = drift(d); if (a) want.set(a.x, a.z); }
  if (d && (d.freeze > 0 || d.hero.lock > 0.05 || d.over)) want.set(0, 0);
  if (!d) soar(dt); if (!d && hero.ride < 0.3 && terrainH(pos.x, pos.z) < -0.02 && feet.y < 0.05) top *= 0.52; const slope = groundH(pos.x + want.x * 0.4, pos.z + want.y * 0.4) - feet.y; if (slope > 0.12 && hero.ride < 0.3) top *= 0.86; // 蹚水、上坡走得慢
  const tx = want.x * top, tz = want.y * top, dx = tx - vel.x, dz = tz - vel.z, L = Math.hypot(dx, dz), acc = (want.lengthSq() ? (d ? 30 : 17 + hero.ride * 26) : d ? 24 : 15 + hero.ride * 8) * dt; if (L > acc) { vel.x += (dx / L) * acc; vel.z += (dz / L) * acc; } else { vel.x = tx; vel.z = tz; }
  if (d) { const nx = pos.x + d.hero.px * dt, nz = pos.z + d.hero.pz * dt; if ((d.hero.px || d.hero.pz) && free(nx, nz)) { pos.x = nx; pos.z = nz; } for (const f of d.foes) { const q = Math.hypot(pos.x - f.x, pos.z - f.z) || 0.01, o = f.r + 0.35 - q; if (!f.dead && o > 0) { const x = pos.x + ((pos.x - f.x) / q) * Math.min(o, dt * 6), z = pos.z + ((pos.z - f.z) / q) * Math.min(o, dt * 6); if (free(x, z)) { pos.x = x; pos.z = z; } } } }
  const sp = Math.hypot(vel.x, vel.z); if (sp < 0.01) return; let ok = false; // 受阻时顺势滑开
  for (const a of !d && route.length ? [0, 0.4, -0.4] : [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.5, -1.5]) { const c = Math.cos(a), s = Math.sin(a), vx = vel.x * c - vel.z * s, vz = vel.x * s + vel.z * c; if (free(pos.x + vx * dt, pos.z + vz * dt)) { const f = Math.abs(a) > 0.1 ? Math.cos(a) * 0.5 + 0.5 : 1; pos.x += vx * dt * f; pos.z += vz * dt * f; if (a) { vel.x = lerp(vel.x, vx, 0.25); vel.z = lerp(vel.z, vz, 0.25); } ok = true; break; } }
  if (!ok && !d && route.length) { const [x, z] = rail(pos.x, pos.z, from, route[0], Math.max(sp, 2) * dt); ok = Math.hypot(x - pos.x, z - pos.z) > 0.001; vel.x = lerp(vel.x, (x - pos.x) / dt, 0.3); vel.z = lerp(vel.z, (z - pos.z) / dt, 0.3); pos.x = x; pos.z = z; }
  if (!ok) vel.set(0, 0, 0); stuck = ok && sp > 0.4 ? 0 : stuck + dt; if (stuck > 0.5) { route = []; stuck = 0; } if (sp > 0.35) yaw = Math.atan2(vel.x, vel.z);
}
/** 走近了便生事：开战、取物、入门 */
let look2 = 0;
function near(dt: number) {
  if ((look2 -= dt) <= 0) { look2 = 0.25; if (atlas.walk(pos.x, pos.z) && nooks.some((n) => atlas.fog.seen(n.x, n.z))) hint('nook'); muster(); for (const n of nooks) if (dist(n) < 34 && Math.random() < 0.16) eff.glints(V(n.x, groundH(n.x, n.z) + 0.8, n.z), 5, 0xffe6a8, 0.7, 1); }
  if (book.isOpen) { book.door(null); return; }
  for (const p of posts) { const F = p.at, d = dist(F); if (p.wilds.length && d < F.r - 0.8 && (d < F.r * 0.72 || p.wilds.some((w) => dist(w.b.pos) < 5.4))) { fight(p); return; } if (p.prop && dist(p.prop) < 2) { void open(p); return; } } for (const n of nooks) if (dist(n) < (n.prop ? 2 : 1.5)) { void pick(n); return; }
  let best: Way | null = null, bd = 6.5; for (const a of ahead) { const g = world.gates[a.i], d = dist(g); if (g.on && d < bd) { bd = d; best = a; } } const end = route.at(-1), by = end && best && Math.hypot(end[0] - world.gates[best.i].x, end[1] - world.gates[best.i].z) > 1.6; if (best && bd < 1.25 && !by) { void pass(best); return; } // 只是路过门下，便不入门
  if (best) { const g = best.look ? region(best.look) : null; book.door(g ? `${SIGN[g.id][0]}|去${g.name}|第${cn(g.realm + 1)}章 ${REALMS[g.realm].name}${save.lands[g.id]?.won.length ? '（去过）' : ''}，走进门就出发` : '游|无尽模式|随机地图，每三张有一头恶兽'); return; }
  const shut = !ahead.length && (save.roam || region(save.at).i < 15) && world.site.gates.some((g) => dist(g) < 7), c = posts.find((p) => p.wilds.length && dist(p.at) < p.at.r + 9); if (shut) { book.door(`门|传送门还没打开|${!save.roam && region(save.at).step === 3 ? `先打败${FOES[REALMS[region(save.at).realm].boss].name}` : `再打赢 ${L!.won.length ? 1 : 2} 处营地就会打开`}`); return; } if (c) { book.door(c.k); return; } book.door(null);
}
/** 行路时的提点，各说一遍 */
const HINTS: Record<string, [string, string?]> = {
  move: ['<b>W A S D</b> 或点地面走路 · 按住右键转视角 · 滚轮缩放 · 走近敌人就开打', '左边拖动走路 · 右边拖动转视角 · 双指缩放 · 走近敌人就开打'], ride: ['路远时会自动御剑飞行 · 按住 <b>Shift</b> 随时起飞', '路远时会自动御剑飞行'],
  nook: ['发光的地方有宝藏 · 走近就能拿'], map: ['按 <b>M</b> 或点右上角小地图，打开大地图', '点右上角小地图，打开大地图'], gate: ['传送门打开了 · 可以去下一张地图，也可以先逛完这里'],
};
let hintT = 0; function hint(id: string) { if (hintT > 0 || save.told.includes(id) || mode !== 'walk') return; save.told.push(id); const [a, b] = HINTS[id], e = $('hint'); e.innerHTML = (touch && b) || a; e.style.opacity = '1'; hintT = 9; }

let last = performance.now(), T = 0;
function tick(raw: number) {
  const dt = stepAnim(raw); T += dt; G.uTime.value = T; if (mode === 'walk' || mode === 'fight') { if (!book.isOpen || duel) move(dt); else vel.multiplyScalar(Math.exp(-dt * 9)); } else vel.multiplyScalar(Math.exp(-dt * 9));
  if (mode === 'walk') { near(dt); if (L && L.won.length === 1) hint('map'); if (ahead.length) hint('gate'); } if (hintT > 0 && (hintT -= raw) <= 0) $('hint').style.opacity = '0';
  feet.set(pos.x, lerp(feet.y, groundH(pos.x, pos.z), 1 - Math.exp(-dt * (13 - hero.ride * 7))), pos.z); if (hero.ride && (vel.lengthSq() < 0.2 || mode !== 'walk')) soar(dt); pos.y = feet.y + hero.lift; G.uPlayer.value.copy(feet);
  if (arena.active) { const d = arena.duel; d.hero.x = pos.x; d.hero.z = pos.z; d.step(dt); arena.frame(dt, T, vel); ui.frame(raw); const f = arena.active ? arena.face(dt, yaw, Math.hypot(vel.x, vel.z) < 0.5) : yaw; hero.update(dt, T, vel, f, null); if (arena.active) arena.focus(raw, foc); for (const p of posts) for (const w of p.wilds) w.update(dt, T, pos); }
  else { const wilds = posts.flatMap((p) => p.wilds), w = wilds.find((o) => o.b.pos.distanceTo(pos) < 12), look = w && vel.lengthSq() < 0.5 ? Math.atan2(w.b.pos.x - pos.x, w.b.pos.z - pos.z) : null; hero.update(dt, T, vel, yaw, look); for (const p of pals) p.update(dt, T, feet); for (const o of wilds) o.update(dt, T, pos); foc.copy(pos); }
  const mm = marker.material as THREE.MeshBasicMaterial; marker.rotation.y += dt * 0.8; mm.opacity = lerp(mm.opacity, route.length && !hold?.moved ? 0.85 : 0, 1 - Math.exp(-dt * 6)); marker.visible = mm.opacity > 0.02; for (const n of nooks) n.bit?.tick(T);
  if (mode === 'menu') view.yaw += raw * 0.03; const g = goal(); atlas.goal = g; if (mode !== 'menu' && !duel) atlas.frame(raw, { x: pos.x, z: pos.z, yaw: hero.yaw }, view.yaw, T);
  pan(raw); guide.frame(raw, g, pos, vel.lengthSq() < 0.3); world.tick(dt, T, Math.hypot(vel.x, vel.z), feet); env.update(dt, T); eff.update(dt, T); fx.update(dt); view.update(dt, raw, T, foc, vel);
}
let paused = false;
await arrive(false, true);
{ // 预热：技能材质各画一帧，首次出招不卡顿
  const done = eff.warm(pos.clone().add(V(0, 1, 0))), fu = talisman(arena, pos), ph = phoenix(scene); ph.g.position.copy(pos); ph.g.scale.setScalar(0.01); fx.emit(1, { tex: 0, at: pos, life: [0.05, 0.05], size: [0.01, 0.01], col: 0xffffff }); view.render(performance.now()); done(); ph.end(); scene.remove(fu);
}
view.renderer.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; if (!paused) tick(dt); view.render(now); });
$('hint').style.opacity = '0'; gateway(); $('load').classList.add('done'); offline(); setInterval(() => { if (mode === 'walk' && !document.hidden) persist(); }, 8000); addEventListener('pagehide', () => persist()); document.addEventListener('visibilitychange', () => { if (document.hidden) persist(); });
$('turn').onclick = () => { void screenful.enter(); };
Object.assign(window, { __g: {
  G, L: layout, sfx, level, view, eff, ui, save, book, atlas, menu, persist, world, arena, clock, pos, feet, vel, hero, env, fx, keys, go, tap, dash, fight, arrive, art, pass, open, pick, marks, gateway, /** 跳过门面与开篇 */ start: () => begin(true), place: land2, get duel() { return duel; }, get mode() { return mode; }, get camp() { return K; }, get land() { return L; }, get posts() { return posts; }, get nooks() { return nooks; }, get ahead() { return ahead; }, get goal() { return goal(); }, get pals() { return pals; }, get route() { return route; }, get T() { return T; }, pause: (v: boolean) => { paused = v; },
  /** 固定步长推进，测试用；让出微任务使演出的 await 得以继续 */
  sim: async (s: number) => { const ch = new MessageChannel(); let go: () => void; ch.port1.onmessage = () => go(); for (let i = 0; i < s * 60; i++) { tick(1 / 60); await new Promise<void>((r) => { go = r; ch.port2.postMessage(0); }); } ch.port1.close(); },
} });
