import * as THREE from 'three';
import './ui/style.css';
import { G } from './render/shared';
import { View } from './render/view';
import { canvasTex } from './render/geo';
import { clamp, lerp } from './core/noise';
import { findPath } from './core/path';
import { clock, ease, stepAnim, tw, wait } from './core/anim';
import { BAO, FOES, KINDS, PETS, REALMS, SWORDS, type El } from './core/data';
import { Duel, type Ev } from './core/duel';
import { drift } from './core/pilot';
import { hue, label, lookName, nextRealm, type Stop } from './core/journey';
import { begin, drink, enter, fresh, gates, load, mercy, offer, pending, read, settle, stop as stopAt, store, take, wear, wipe } from './core/progress';
import { Arena } from './battle/arena';
import { phoenix } from './battle/spirits';
import { talisman } from './battle/ending';
import { BattleUI, type Art } from './ui/battle';
import { Folio } from './ui/folio';
import { Guide, type Goal } from './ui/guide';
import { h } from './ui/dom';
import { dress } from './ui/ornament';
import { Effects, HUE } from './fx/effects';
import { baoMesh, iconView, swordMesh } from './fx/treasures';
import { unveil } from './fx/unveil';
import { level, setMood, sfx, toggleMute } from './fx/audio';
import { Follow, Wild } from './beasts/roam';
import type { Beast } from './beasts/kit';
import { makeBeast } from './beasts/index';
import * as layout from './world/layout';
import { buildWorld, makeSite, type Prop } from './world/world';
import { Interact } from './world/interact';
import { Particles } from './fx/particles';
import { loadHero } from './characters/hero';
const { groundH, terrainH, walkable } = layout;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
dress(); await Promise.all([document.fonts.load('40px "Yuling Brush"', '木火土金水敕令'), document.fonts.load('20px "Yuling Kai"', '招摇')]).catch(() => {}); // 牌匾与法阵要用到字体，先等它
const disk = (() => { try { return localStorage; } catch { return null; } })(), save = load(disk), persist = () => { store(disk, save); }, touch = matchMedia('(pointer: coarse)').matches;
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
let mode: 'walk' | 'busy' | 'fight' = 'busy', K: Stop = stopAt(save), wilds: Wild[] = [], pals: Follow[] = [], duel: Duel | null = null, prop: Prop | null = null, ahead: { i: number; k: Stop | null }[] = [], sealed = -1, trip = 0;
const ui = new BattleUI(view, art), arena = new Arena(eff, view, env, hero, { on: (e) => { ui.on(e); listen(e); }, pop: (a, t, c) => ui.pop(a, t, c) }, (id) => makeBeast(id, scene));
const pos: THREE.Vector3 = hero.root.position, vel = V(0, 0, 0), want = new THREE.Vector2(), foc = V(0, 0, 0); let route: [number, number][] = [], yaw = Math.PI, stuck = 0, lastHand = 0;
const book = new Folio(save, art, () => K, {
  change: (w) => { persist(); if (w === 'team') squad(); if (w === 'gear') hero.setSword(swordMesh(save.sword)); book.refresh(); }, mute: () => { save.mute = toggleMute(); persist(); }, reset: () => { wipe(disk); Object.assign(save, fresh()); location.reload(); }, opened: () => { keys.clear(); halt(); },
  travel: (realm, roam) => { if (mode !== 'walk') return; begin(save, roam ? save.tally % 4 : realm, roam); persist(); void arrive(true); },
});
if (save.mute) toggleMute(); hero.setSword(swordMesh(save.sword));
/** 三只灵兽依次随行 */
const squad = (at = true) => { for (const p of pals) if (!save.team.includes([...bodies].find(([, b]) => b === p.b)![0])) p.b.show(false); pals = save.team.map((id, i) => { const old = pals.find((p) => p.b === mine(id)), f = new Follow(mine(id), [2.5, 2.9, 4.3][i], [-1.9, 2.1, -3.6][i]); f.set(pos, yaw, at || !old); return f; }); };

/** 走进当前这一关。云纸掩着，场景、敌人、头像都备好才揭开 */
async function arrive(fresh = false) {
  const me = ++trip; mode = 'busy'; halt(); vel.set(0, 0, 0); book.door(null); K = stopAt(save); const R = REALMS[K.realm], open = await book.cover(KINDS[K.kind].sign, lookName(K.look), save.roam ? `云游 · ${R.name}` : `${R.name} · ${K.kind === 'pet' || K.kind === 'boss' || K.kind === 'open' ? FOES[K.head].name : KINDS[K.kind].name}`); if (me !== trip) return;
  for (const w of wilds) arena.free(w.b); wilds = []; prop = null; ahead = []; for (const p of pals) p.b.show(false); await world.load(makeSite({ seed: K.seed, realm: K.realm, look: K.look, kind: K.kind })); if (me !== trip) return;
  const s = world.site.start; pos.set(s.x, groundH(s.x, s.z), s.z); yaw = s.yaw; hero.face(yaw); view.yaw = yaw + Math.PI; view.pitch = 0.27; view.dist = 17; view.release(); view.look.copy(pos).y += 2; squad(); book.refresh();
  const breathe = () => new Promise((r) => setTimeout(r)); for (const id of new Set([...save.team, ...K.waves.flat().map((w) => w.id)])) { if (id in PETS) art.face(id); await breathe(); } for (const id of [save.sword, ...save.bag]) art.icon(id); void art.hero;
  // 同一拨里同种的有几只，就备几副身躯
  if (save.phase === 'fight') { const most = K.waves.reduce<string[]>((a, w) => { for (const id of new Set(w.map((x) => x.id))) { const n = w.filter((x) => x.id === id).length; while (a.filter((x) => x === id).length < n) a.push(id); } return a; }, []); for (const id of most) { arena.prepare([id]); await breathe(); } arena.prepare(most); roost(); }
  tick(0.016); const done = eff.warm(pos.clone().add(V(0, 1, 0))); view.render(performance.now()); done(); if (me !== trip) return;
  if (save.phase === 'find') treasure(); else if (save.phase === 'gate') portals(); setMood('calm'); open(); mode = 'walk'; if (save.phase === 'fight' && K.step === 0 && !save.roam) book.title(K.realm); if (fresh) $('hint').style.opacity = '0';
}
/** 首拨敌人在场中闲踱 */
function roost() { const F = world.site.field, w = K.waves[0], a0 = Math.atan2(F.x - pos.x, F.z - pos.z); wilds = w.map((x, i) => { const n = w.length, a = a0 + (i - (n - 1) / 2) * 1.5, r = n > 1 ? 2.6 : 0.8, at = { x: F.x + Math.sin(a) * r, z: F.z + Math.cos(a) * r }, b = arena.take(x.id); b.onStep = null; return new Wild(b, at, n > 1 ? 1.4 : 2.6, !!FOES[x.id].boss, Math.atan2(pos.x - at.x, pos.z - at.z) + (FOES[x.id].boss ? 0 : 0.9)); }); }

// ---------- 交手 ----------
function fight() {
  if (mode !== 'walk' || save.phase !== 'fight') return; mode = 'fight'; halt(); book.close(); book.door(null); document.body.classList.add('fight'); setMood('battle'); sealed = -1; const F = world.site.field;
  const waves = K.waves.map((w, n) => w.map((x, i) => ({ ...x, q: (x.q ?? 1) * mercy(save).q, ...(n ? {} : { x: wilds[i].b.pos.x, z: wilds[i].b.pos.z }) }))); for (const w of wilds) arena.free(w.b); wilds = [];
  const M = mercy(save); duel = new Duel({ lv: save.lv, hpUp: M.hpUp, sword: save.sword, swordRank: save.swords[save.sword], baos: save.bag, baoRank: save.baos, team: save.team, mods: save.mods, arts: save.arts, waves, field: { ...F }, at: { x: pos.x, z: pos.z }, seed: K.seed + save.tally }); duel.auto = save.auto;
  duel.pets.forEach((p, i) => { p.x = pals[i].b.pos.x; p.z = pals[i].b.pos.z; }); arena.start(duel, pals.map((p) => p.b), pos); ui.open(duel, { dash, auto: (v) => { save.auto = v; persist(); }, told: save.told, tell: (id) => { save.told.push(id); persist(); }, touch }); $('hint').style.opacity = '0';
}
/** 闪身：朝脚步所向，站定时向后撤 */
function dash() {
  const d = duel; if (!d || mode !== 'fight') return; steer(); let a = want.lengthSq() > 0.01 ? Math.atan2(want.x, want.y) : NaN; if (Number.isNaN(a)) { const f = d.aim(); a = f ? Math.atan2(pos.x - f.x, pos.z - f.z) : yaw + Math.PI; } if (d.dash(a)) { dashYaw = a; route = []; }
}
let dashYaw = 0;
function listen(e: Ev) { if (e.t === 'seal') sealed = e.foe; else if (e.t === 'over') void finish(e.r); }
async function finish(r: 'win' | 'seal' | 'lose') {
  const boss = K.kind === 'boss', head = FOES[K.head].name; if (r === 'seal') { ui.close(); await arena.seal(sealed); } else if (r === 'win') await wait(boss ? 2.6 : 1.5); else { hero.play('Death_A', 0.8); sfx.lose(); await wait(1.2); }
  const g = settle(save, K, r), last = boss && K.realm === 3 && !save.roam && g.first; persist(); ui.close(); arena.stop(); duel = null; mode = 'busy'; document.body.classList.remove('fight'); setMood('calm'); if (r !== 'lose') sfx.win();
  if (r === 'lose') { await book.result('lose', K, g); await arrive(true); return; }
  if (g.joined) book.news('beast'); if (r === 'seal' || boss) await book.result(r, K, g, last); else book.banner('胜', `${head}已退`, book.gains(g).join('　')); squad(false); book.refresh(); treasure(); mode = 'walk'; face(); if (pending(save)) book.open('art');
}

// ---------- 所得与山门 ----------
function treasure() { const f = world.site.find; prop = world.prop(K.prize, f, hue(K)); sfx.chime(); eff.glints(V(f.x, groundH(f.x, f.z) + 1, f.z), 30, 0xffe6a0, 1.2, 1.4); }
async function open() {
  const p = prop; if (!p || mode !== 'walk') return; mode = 'busy'; halt(); vel.set(0, 0, 0); const me = trip, kind = K.prize!; yaw = Math.atan2(p.x - pos.x, p.z - pos.z); hero.play(kind === 'spring' ? 'Use_Item' : kind === 'stele' ? 'Spellcast_Long' : 'Interact', 1.1);
  const list = kind === 'chest' || kind === 'sword' ? offer(save, K) : [], end = await unveil({ e: eff, view, pos, dusk: (n) => arena.dusk(n), aside: (s, F) => pals.forEach((f, i) => { const q = V(pos.x, 0, pos.z).addScaledVector(s, 1.9 + i * 1.5).addScaledVector(F, -0.9 + i * 0.9); if (walkable(q.x, q.z, pos.y)) f.post = q; }) }, kind, p, list.map((o) => ({ id: o.id, sword: o.type === 'sword', el: o.type === 'sword' ? SWORDS[o.id].el : BAO[o.id].skill.el }))); let page = false;
  if (list.length) { const { o, wear: on } = await book.choose(list, kind === 'sword' ? '剑冢开，择一而取' : '宝匣开，择一而取'), isNew = take(save, o); hero.play('Cheer', 1.1); await end(o.id); if (on && o.type === 'sword') { save.sword = o.id; hero.setSword(swordMesh(o.id)); } else if (on && !save.bag.includes(o.id)) wear(save, o.id); else if (!on && isNew) book.news('gear'); art.icon(o.id); }
  else if (kind === 'spring') { const n = drink(save, K); hero.play('Cheer', 1.2); book.banner('泉', '灵泉入腹', `气血上限 <b>+${n * 6}%</b>`); page = true; }
  else if (kind === 'stele') { const g = read(save, K); book.banner('悟', '观碑有得', book.gains(g).join('　') || '心境澄明'); page = true; } else await end(null);
  for (const f of pals) f.post = null; persist(); book.refresh(); const c = V(p.x, groundH(p.x, p.z) + 1.3, p.z); void wait(1.6).then(() => { if (prop === p) { eff.glints(c, 16, 0xffeec0, 0.8, 1.4); p.remove(); prop = null; } }); portals(); mode = 'walk'; face();
  if (pending(save)) void wait(page ? 2.6 : 0.6).then(() => { if (me === trip && mode === 'walk' && !book.isOpen) book.open('art'); }); // 等横幅看完再翻到心法
}
/** 山门渐次开启 */
function portals() {
  const list = gates(save), next = nextRealm(save), put = (i: number, k: Stop | null, sign: string, name: string, el: number, n: number) => { ahead.push({ i, k }); void wait(0.25 + n * 0.28).then(() => { if (ahead.some((a) => a.i === i)) { world.gates[i].open(sign, name, el); sfx.gate(); view.glow(V(world.gates[i].x, pos.y + 2, world.gates[i].z), HUE[el as 0].c, 14); } }); }; ahead = [];
  if (list.length) list.forEach((k, n) => put(list.length === 1 ? 1 : list.length === 2 ? n * 2 : n, k, KINDS[k.kind].sign, label(k), hue(k), n)); else if (next >= 0) put(1, null, '境', REALMS[next].name, 3, 0); else put(1, null, '游', '四海云游', 4, 0);
}
async function pass(a: { i: number; k: Stop | null }) {
  if (mode !== 'walk') return; mode = 'busy'; const g = world.gates[a.i], c = V(g.x, groundH(g.x, g.z) + 1.6, g.z), from = pos.clone(), to = V(g.x - Math.sin(g.yaw) * 0.6, pos.y, g.z - Math.cos(g.yaw) * 0.6); halt(); sfx.gate(); view.wave(c, 1.2); view.blur(c, 0.8); view.glow(c, 0xffffff, 30); eff.gather(c, 40, 0xffffff, 3, 0.6); yaw = Math.atan2(to.x - from.x, to.z - from.z); void tw(0.5, (k) => { pos.x = lerp(from.x, to.x, k); pos.z = lerp(from.z, to.z, k); }, ease.lin);
  if (a.k) enter(save, a.k); else { const n = nextRealm(save); if (n >= 0) begin(save, n); else begin(save, save.tally % 4, true); } persist(); for (const q of [0, 2.1, 4.2]) { let u = 0; const r = V(0, 0, 0), h = HUE[(a.k ? hue(a.k) : 3) as El], off = eff.every((dt) => { u = Math.min(1, u + dt * 2.2); }), end = eff.ribbon(() => r.set(c.x + Math.cos(q + u * 9) * 2.4 * (1 - u), c.y + Math.sin(q + u * 9) * 2.4 * (1 - u), c.z - 0.2), 0.12, h.c, { hi: h.hi, n: 30, bright: 2 }); void wait(0.5).then(() => { end(); off(); }); } void eff.ring(c, 3.4, 0xffffff, 0.55, { flat: false }); await wait(0.48); await arrive();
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
  if (mode !== 'walk' || book.isOpen) return null; const F = world.site.field; if (save.phase === 'fight') return { x: F.x, z: F.z, sign: K.kind === 'boss' ? '凶' : FOES[K.head].mob ? '妖' : '兽', name: '敌踪' };
  if (save.phase === 'find') return prop && { x: prop.x, z: prop.z, sign: { chest: '宝', sword: '剑', spring: '泉', stele: '碑' }[K.prize], name: '所得' }; const a = ahead[Math.floor(ahead.length / 2)], g = a && world.gates[a.i]; return g ? { x: g.x, z: g.z, sign: '门', name: '山门' } : null;
}
const guide = new Guide(view, eff, (x, z) => findPath(pos.x, pos.z, x, z, walkable, groundH), (g) => { sfx.click(); lastHand = T; go(g.x, g.z); swing = Math.atan2(g.x - pos.x, g.z - pos.z) + Math.PI; });
/** 镜头缓缓转向目标；玩家一动视角便罢手 */
let swing = NaN; const face = () => { const g = goal(); if (g) swing = Math.atan2(g.x - pos.x, g.z - pos.z) + Math.PI; };
function pan(dt: number) { if (Number.isNaN(swing)) return; if (mode === 'fight') { swing = NaN; return; } const w = ((((swing - view.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; view.yaw += w * (1 - Math.exp(-dt * 2.4)); if (Math.abs(w) < 0.03) swing = NaN; }
function go(x: number, z: number, mark = true) {
  let p: [number, number][] | null; if (duel) { const F = world.site.field, d = Math.hypot(x - F.x, z - F.z), l = F.r - 0.7; p = d > l ? [[F.x + ((x - F.x) / d) * l, F.z + ((z - F.z) / d) * l]] : [[x, z]]; } else p = findPath(pos.x, pos.z, x, z, walkable, groundH);
  if (!p) return false; route = p; stuck = 0; const e = p[p.length - 1]; if (mark) { marker.position.set(e[0], Math.max(0.05, groundH(e[0], e[1])) + 0.07, e[1]); (marker.material as THREE.MeshBasicMaterial).opacity = 1; } return true;
}
const aimRay = (x: number, y: number) => { ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); };
/** 沿视线步进求地面交点，桥与台阶同样有效 */
function ground() { const p = ray.ray.origin.clone(), d = ray.ray.direction; for (let i = 0; i < 700; i++) { p.addScaledVector(d, 0.12); if (p.y <= Math.max(groundH(p.x, p.z), -0.05) && p.y > -6) return p; } return null; }
let drag = false, hold: { x: number; y: number; t: number; moved: boolean } | null = null; const touches = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0;
const turn = (dx: number, dy: number, k = 1) => { swing = NaN; view.yaw -= dx * 0.005 * k; view.pitch = clamp(view.pitch + dy * 0.004 * k, 0.06, 1.15); if (duel) arena.nudged(); };
const zoom = (k: number) => { view.dist = clamp(view.dist * k, 7, 26); };
function tap(x: number, y: number) {
  if (mode === 'busy' || book.isOpen) return; aimRay(x, y); lastHand = T; const hit = (o: THREE.Object3D) => ray.intersectObject(o).length > 0;
  if (duel) { const i = arena.foes.findIndex((v, n) => v && !duel!.foes[n].dead && hit(v.b.touch)); if (i >= 0) { duel.fight(i); sfx.click(); return; } }
  else {
    const w = wilds.find((o) => hit(o.b.touch)); if (w) { go(w.b.pos.x, w.b.pos.z); return; } if (prop && hit(prop.touch)) { go(prop.x, prop.z); return; }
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
addEventListener('wheel', (e) => { if (!book.isOpen) zoom(1 + e.deltaY * 0.001); }, { passive: true });
addEventListener('keydown', (e) => { if (!book.isOpen) keys.add(e.key.toLowerCase()); }); addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => { keys.clear(); hold = null; drag = false; });

/** 键盘与摇杆合成想走的方向，已换算到世界 */
function steer() { const k = (a: string, b: string) => +(keys.has(a) || keys.has(b)); want.set(k('d', 'arrowright') - k('a', 'arrowleft') + stick.x, k('s', 'arrowdown') - k('w', 'arrowup') + stick.y); if (want.lengthSq() > 1) want.normalize(); if (want.lengthSq()) want.rotateAround(new THREE.Vector2(), -view.yaw); return want.lengthSq() > 0; }
const free = (x: number, z: number) => { if (!duel) return walkable(x, z, pos.y); const F = world.site.field; return Math.hypot(x - F.x, z - F.z) < F.r - 0.45 && walkable(x, z, pos.y); };
/** 目标速度 → 加速度受限的实际速度，起步收步都有过程 */
function move(dt: number) {
  const d = duel; let top = d ? 5.3 : 4.9; if (hold && (hold.t -= dt) <= 0) { hold.t = d ? 0.08 : 0.22; aimRay(hold.x, hold.y); const p = ground(); if (p && Math.hypot(p.x - pos.x, p.z - pos.z) > 0.6) go(p.x, p.z, false); }
  if (d && d.hero.dash > 0) { for (let i = 0; i < 4; i++) { const s = (dt / 4) * 11.5; let ok = false; for (const a of [0, 0.5, -0.5, 1, -1]) { const x = pos.x + Math.sin(dashYaw + a) * s, z = pos.z + Math.cos(dashYaw + a) * s; if (free(x, z)) { pos.x = x; pos.z = z; ok = true; break; } } if (!ok) break; } vel.set(Math.sin(dashYaw) * 7, 0, Math.cos(dashYaw) * 7); yaw = dashYaw; return; }
  if (steer()) { route = []; lastHand = T; }
  else if (route.length) {
    lastHand = T; let [x, z] = route[0]; want.set(x - pos.x, z - pos.z); while (route.length > 1 && want.length() < 0.45) { route.shift(); [x, z] = route[0]; want.set(x - pos.x, z - pos.z); }
    const L = want.length(); if (route.length === 1) { top = Math.min(top, Math.sqrt(2 * 7.5 * Math.max(0, L - 0.04)) + 0.25); if (L < 0.1) { route = []; want.set(0, 0); } } if (want.lengthSq()) want.normalize();
  } else if (d?.auto && T - lastHand > 0.7) { const a = drift(d); if (a) want.set(a.x, a.z); }
  if (d && (d.freeze > 0 || d.hero.lock > 0.05 || d.over)) want.set(0, 0);
  if (!d && terrainH(pos.x, pos.z) < -0.02 && pos.y < 0.05) top *= 0.52; const slope = groundH(pos.x + want.x * 0.4, pos.z + want.y * 0.4) - pos.y; if (slope > 0.12) top *= 0.86; // 蹚水、上坡走得慢
  const tx = want.x * top, tz = want.y * top, dx = tx - vel.x, dz = tz - vel.z, L = Math.hypot(dx, dz), acc = (want.lengthSq() ? (d ? 30 : 17) : d ? 24 : 15) * dt; if (L > acc) { vel.x += (dx / L) * acc; vel.z += (dz / L) * acc; } else { vel.x = tx; vel.z = tz; }
  if (d) { const nx = pos.x + d.hero.px * dt, nz = pos.z + d.hero.pz * dt; if ((d.hero.px || d.hero.pz) && free(nx, nz)) { pos.x = nx; pos.z = nz; } for (const f of d.foes) { const q = Math.hypot(pos.x - f.x, pos.z - f.z) || 0.01, o = f.r + 0.35 - q; if (!f.dead && o > 0) { const x = pos.x + ((pos.x - f.x) / q) * Math.min(o, dt * 6), z = pos.z + ((pos.z - f.z) / q) * Math.min(o, dt * 6); if (free(x, z)) { pos.x = x; pos.z = z; } } } }
  const sp = Math.hypot(vel.x, vel.z); if (sp < 0.01) return; let ok = false; // 受阻时顺势滑开
  for (const a of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.5, -1.5]) { const c = Math.cos(a), s = Math.sin(a), vx = vel.x * c - vel.z * s, vz = vel.x * s + vel.z * c; if (free(pos.x + vx * dt, pos.z + vz * dt)) { const f = Math.abs(a) > 0.1 ? Math.cos(a) * 0.5 + 0.5 : 1; pos.x += vx * dt * f; pos.z += vz * dt * f; if (a) { vel.x = lerp(vel.x, vx, 0.25); vel.z = lerp(vel.z, vz, 0.25); } ok = true; break; } }
  if (!ok) vel.set(0, 0, 0); stuck = ok && sp > 0.4 ? 0 : stuck + dt; if (stuck > 0.5) { route = []; stuck = 0; } if (sp > 0.35) yaw = Math.atan2(vel.x, vel.z);
}
/** 走近了便生事：开战、取物、入门 */
function near() {
  const F = world.site.field, dist = (o: { x: number; z: number }) => Math.hypot(o.x - pos.x, o.z - pos.z);
  if (save.phase === 'fight' && wilds.length && dist(F) < F.r - 0.8 && (dist(F) < F.r * 0.72 || wilds.some((w) => dist(w.b.pos) < 5.4))) { fight(); return; } if (prop && save.phase === 'find' && dist(prop) < 2) { void open(); return; }
  let best: (typeof ahead)[number] | null = null, bd = 6.5; for (const a of ahead) { const g = world.gates[a.i], d = dist(g); if (g.on && d < bd) { bd = d; best = a; } } if (best && bd < 1.25) { void pass(best); return; }
  const next = nextRealm(save); book.door(best && !book.isOpen ? (best.k ?? (next >= 0 ? `境|${REALMS[next].name}|${REALMS[next].stage}之境，${REALMS[next].looks.map((l) => l.name).join('、')}` : '游|四海云游|四境山门随缘而开，五程一逢恶兽')) : null);
}

let last = performance.now(), T = 0;
function tick(raw: number) {
  const dt = stepAnim(raw); T += dt; G.uTime.value = T; if (mode === 'walk' || mode === 'fight') { if (!book.isOpen || duel) move(dt); else vel.multiplyScalar(Math.exp(-dt * 9)); } else vel.multiplyScalar(Math.exp(-dt * 9));
  if (mode === 'walk' && !book.isOpen) near(); pos.y = lerp(pos.y, groundH(pos.x, pos.z), 1 - Math.exp(-dt * 13)); G.uPlayer.value.copy(pos);
  if (arena.active) { const d = arena.duel; d.hero.x = pos.x; d.hero.z = pos.z; d.step(dt); arena.frame(dt, T, vel); ui.frame(raw); const f = arena.active ? arena.face(dt, yaw, Math.hypot(vel.x, vel.z) < 0.5) : yaw; hero.update(dt, T, vel, f, null); if (arena.active) arena.focus(raw, foc); }
  else { const w = wilds.find((o) => o.b.pos.distanceTo(pos) < 12), look = w && vel.lengthSq() < 0.5 ? Math.atan2(w.b.pos.x - pos.x, w.b.pos.z - pos.z) : null; hero.update(dt, T, vel, yaw, look); for (const p of pals) p.update(dt, T, pos); for (const o of wilds) o.update(dt, T, pos); foc.copy(pos); }
  const mm = marker.material as THREE.MeshBasicMaterial; marker.rotation.y += dt * 0.8; mm.opacity = lerp(mm.opacity, route.length && !hold?.moved ? 0.85 : 0, 1 - Math.exp(-dt * 6)); marker.visible = mm.opacity > 0.02;
  pan(raw); guide.frame(raw, goal(), pos, vel.lengthSq() < 0.3); world.tick(dt, T, Math.hypot(vel.x, vel.z), pos); env.update(dt, T); eff.update(dt, T); fx.update(dt); view.update(dt, raw, T, foc, vel);
}
let paused = false;
await arrive();
{ // 预热：技能材质各画一帧，首次出招不卡顿
  const done = eff.warm(pos.clone().add(V(0, 1, 0))), fu = talisman(arena, pos), ph = phoenix(scene); ph.g.position.copy(pos); ph.g.scale.setScalar(0.01); fx.emit(1, { tex: 0, at: pos, life: [0.05, 0.05], size: [0.01, 0.01], col: 0xffffff }); view.render(performance.now()); done(); ph.end(); scene.remove(fu);
}
view.renderer.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; if (!paused) tick(dt); view.render(now); });
$('load').classList.add('done'); if (touch) $('hint').textContent = '拖动左侧行走 · 拖动右侧转视角 · 双指缩放 · 走近敌人便开战'; setTimeout(() => { $('hint').style.opacity = '0'; }, 14000);
Object.assign(window, { __g: {
  G, L: layout, sfx, level, view, eff, ui, save, book, persist, world, arena, clock, pos, vel, hero, env, fx, keys, go, tap, dash, fight, arrive, art, pass, open, near, get duel() { return duel; }, get mode() { return mode; }, get stop() { return K; }, get prop() { return prop; }, get ahead() { return ahead; }, get wilds() { return wilds; }, get pals() { return pals; }, get route() { return route; }, get T() { return T; }, pause: (v: boolean) => { paused = v; },
  /** 固定步长推进，测试用；让出微任务使演出的 await 得以继续 */
  sim: async (s: number) => { const ch = new MessageChannel(); let go: () => void; ch.port1.onmessage = () => go(); for (let i = 0; i < s * 60; i++) { tick(1 / 60); await new Promise<void>((r) => { go = r; ch.port2.postMessage(0); }); } ch.port1.close(); },
} });
