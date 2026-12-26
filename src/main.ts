import * as THREE from 'three';
import './ui/style.css';
import { G } from './render/shared';
import { View } from './render/view';
import { canvasTex } from './render/geo';
import { clamp, lerp } from './core/noise';
import { findPath } from './core/path';
import { clock, stepAnim, tw, wait } from './core/anim';
import { Battle, EL, FOES, ke, type El } from './core/battle';
import { cn, foeLevel, fresh, load, pending, settle, store, wipe } from './core/progress';
import { Stage } from './battle/stage';
import { phoenix } from './battle/moves';
import { BattleUI, type Act } from './ui/battle';
import { Folio, type Lore } from './ui/folio';
import { dress } from './ui/ornament';
import { Effects } from './fx/effects';
import { level, setMood, sfx, toggleMute } from './fx/audio';
import { Follow, Wild } from './beasts/roam';
import type { Beast } from './beasts/kit';
import * as layout from './world/layout';
const { ALTAR, GLADE, MEADOW, groundH, terrainH, walkable } = layout;
import { buildGrass, buildRocks, buildTerrain, buildWater } from './world/ground';
import { buildPetals, buildSky } from './world/sky';
import { buildFlora, buildPeaks } from './world/flora';
import { buildBuildings } from './world/buildings';
import { Interact } from './world/interact';
import { Particles } from './fx/particles';
import { loadHero } from './characters/hero';
import { Wenyao } from './beasts/wenyao';
import { Bifang, Dangkang, Lushu, Taotie } from './beasts/wild';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
dress(); await Promise.all([document.fonts.load('40px "Yuling Brush"', '木火土金水敕令'), document.fonts.load('20px "Yuling Kai"', '招摇')]).catch(() => {}); // 牌匾与法阵要用到字体，先等它
const disk = (() => { try { return localStorage; } catch { return null; } })(), save = load(disk);
const canvas = $<HTMLCanvasElement>('view'), view = new View(canvas), { scene, camera } = view;

buildTerrain(scene);
const skyTick = buildSky(scene), buildTick = buildBuildings(scene);
buildFlora(scene, buildPeaks(scene)); buildRocks(scene); buildGrass(scene); buildWater(scene); buildPetals(scene);
const fx = new Particles(scene), env = new Interact(scene, fx);
const hero = await loadHero(scene), fish = new Wenyao(scene);
/** 自家灵兽与山中对手各有一副身躯，同种可以同场 */
const mine: Record<string, Beast> = { lushu: new Lushu(scene), wenyao: fish, bifang: new Bifang(scene), dangkang: new Dangkang(scene) };
const beasts = { dangkang: new Dangkang(scene), bifang: new Bifang(scene), wenyao: new Wenyao(scene), taotie: new Taotie(scene) };

const ui = new BattleUI(view), eff = new Effects(scene, view, fx), stage = new Stage(eff, view, env, hero, ui, mine), pal = new Follow();
const wild = { dangkang: new Wild(beasts.dangkang, MEADOW, 5.5, false), bifang: new Wild(beasts.bifang, GLADE, 5, false), wenyao: new Wild(beasts.wenyao, GLADE, 5, false), taotie: new Wild(beasts.taotie, ALTAR, 2.2, true) };
for (const b of [...Object.values(mine), ...Object.values(beasts)]) b.onStep = (p) => { env.press(p.x, p.z, b === beasts.taotie ? 1.5 : 0.7, 0.9); };
// 头像与着色器预热，首次出招不卡顿
const faces: Record<string, string> = {};
{
  const spot = new THREE.Vector3(0, 60, 0), cam: Record<string, [number, number, number, number]> = { lushu: [1.5, 1.75, 3.2, 1.38], wenyao: [2.6, 0.7, 4.0, 0.1], bifang: [1.5, 2.0, 3.0, 1.85], dangkang: [1.8, 1.25, 3.4, 0.8], taotie: [3.4, 3.2, 9, 2.0] };
  for (const [k, b] of Object.entries({ ...mine, taotie: beasts.taotie }) as [string, Beast][]) { b.place(spot, 0); b.show(true); b.update(0.016, 0.4); const [x, y, z, l] = cam[k]; b.root.updateMatrixWorld(true); faces[k] = view.portrait(b.root, spot.clone().add(new THREE.Vector3(x, y, z)), spot.clone().add(new THREE.Vector3(0, l, 0)), 256); b.show(false); }
  fish.show(true);
  for (const b of Object.values(beasts)) b.show(false); wild.bifang.on = !save.night; wild.wenyao.on = save.night; wild.dangkang.spawn(); wild.taotie.spawn(); (save.night ? wild.wenyao : wild.bifang).spawn();
}

// ---------- 册页与存档 ----------
type Id = 'dangkang' | 'bifang' | 'wenyao' | 'taotie';
const LORE: Record<string, Lore & { habit?: string }> = {
  lushu: { el: 0, name: '鹿蜀', text: '其状如马而白首，其文如虎而赤尾，其音如谣，佩之宜子孙。', cite: '《山海经·南山经》' },
  wenyao: { el: 4, name: '文鳐鱼', text: '状如鲤鱼，鱼身而鸟翼，苍文而白首赤喙。常行西海，游于东海，以夜飞。', cite: '《山海经·西山经》', habit: '头一击便冲弱处，次回合蓄力' },
  bifang: { el: 1, name: '毕方', text: '其状如鹤，一足，赤文青质而白喙，名曰毕方，其鸣自叫也，见则其邑有讹火。', cite: '《山海经·西山经》', habit: '先以火羽横扫，再逐个击破' },
  dangkang: { el: 2, name: '当康', text: '其状如豚而有牙，其名曰当康，其鸣自叫，见则天下大穰。', cite: '《山海经·东山经》', habit: '蓄力之后必有重击' },
  taotie: { el: 2, name: '饕餮', text: '羊身人面，其目在腋下，虎齿人爪，其音如婴儿，是食人。', cite: '《山海经·北山经》狍鸮，郭璞注为饕餮', habit: '吞食场上之气：得火气则愈，遇木气则噎' },
};
const persist = () => { store(disk, save); };
const book = new Folio(save, faces, LORE, {
  change: () => { persist(); lead(); clock.scale = save.fast ? 1.6 : 1; paintFast(); book.refresh(); }, night: () => toggleNight(), mute: () => { save.mute = toggleMute(); persist(); paintMute(); }, reset: () => { wipe(disk); Object.assign(save, fresh()); location.reload(); }, opened: (v) => { keys.clear(); if (v) stop(); },
});
const paintMute = () => { $('mute').classList.toggle('x', save.mute); }, paintFast = () => { $('fast').firstElementChild!.textContent = save.fast ? '疾' : '常'; };
const toggleNight = () => { save.night = !save.night; view.nightTo = save.night ? 1 : 0; wild.bifang.on = !save.night; wild.wenyao.on = save.night; if (seen && !beastOf(seen).root.visible) showCard(null); persist(); book.refresh(); };
$('mute').onclick = () => { save.mute = toggleMute(); persist(); paintMute(); };
$('fast').onclick = () => { save.fast = !save.fast; clock.scale = save.fast ? 1.6 : 1; persist(); paintFast(); };
if (save.mute) toggleMute(); if (save.night) view.night = view.nightTo = 1; view.light(); clock.scale = save.fast ? 1.6 : 1; paintMute(); paintFast();
/** 首席灵兽随行；文鳐本就在溪上巡游 */
const lead = () => { const id = save.team[0], b = id === 'wenyao' ? null : mine[id]; if (pal.b !== b) pal.set(b, pos, yaw); };

// ---------- 遭遇与战斗 ----------
let mode: 'walk' | 'busy' | 'fight' = 'walk', seen: Id | 'mine' | null = null, battle: Battle | null = null, fought = Object.values(save.wins).reduce((a, b) => a + b, 0);
const beastOf = (id: Id | 'mine') => (id === 'mine' ? fish : beasts[id]), FIELD: Record<Id, { x: number; z: number }> = { dangkang: MEADOW, bifang: GLADE, wenyao: GLADE, taotie: ALTAR };
async function fight(id: Id) {
  if (mode !== 'walk') return; mode = 'busy'; showCard(null); book.close(); stop(); vel.set(0, 0, 0); document.body.classList.add('fight'); sfx.bell(); const u = view.grade.uniforms;
  await tw(0.4, (k) => { u.uInk.value = k; }); view.flash(0xf6efdc, 1); pal.set(null, pos, yaw); battle = new Battle(save.team, id, { lv: save.lv, foeLv: foeLevel(save, id), arts: save.arts, mods: save.mods });
  stage.enter(battle, beasts[id], FIELD[id], id === 'taotie' ? 1.45 : 1); pos.copy(stage.heroPos); yaw = stage.yawTo(pos, beasts[id].pos); hero.face(yaw); if (!save.team.includes('wenyao')) fish.show(false); fish.free(); mode = 'fight'; void tw(0.5, (k) => { u.uInk.value = 1 - k; }); setMood('battle');
  ui.onAct = (a) => void act(a); await stage.intro(); ui.open(battle, faces, !fought++); ui.begin();
}
async function act(a: Act) {
  const b = battle!; ui.lock(true); await stage.play(a.t === 'act' ? b.act(a.u, a.big) : a.t === 'guard' ? b.guard(a.u) : a.t === 'seal' ? b.seal() : b.end());
  if (!b.over && b.spent() && a.t !== 'end') { await wait(0.25); await stage.play(b.end()); } // 灵力用尽，自动收势
  if (b.over) await finish(b); else { stage.camHome(); ui.begin(); }
}
async function finish(b: Battle) {
  const r = b.over!, id = b.foe.id as Id, g = settle(save, id, b.foe.lv, r); persist(); ui.close(); setMood('off'); await wait(0.35); if (r === 'lose') sfx.lose(); else sfx.win(); mode = 'busy'; await book.result(r, b.foe.name, g);
  const u = view.grade.uniforms; await tw(0.3, (k) => { u.uInk.value = k; }); view.flash(0xf6efdc, 1); await stage.leave(); battle = null; fish.free(); fish.dissolve(0); fish.show(true); beasts[id].show(false); wild[id].wait = r === 'lose' ? 0.1 : 14;
  if (r === 'lose') { pos.set(3.2, groundH(3.2, 22.5), 22.5); yaw = Math.PI; } hero.face(yaw); view.look.copy(pos).y += 2; mode = 'walk'; lead(); void tw(0.5, (k) => { u.uInk.value = 1 - k; }); document.body.classList.remove('fight'); setMood('calm'); book.refresh();
  if (pending(save)) book.open('art'); else if (g.joined || g.mark) book.open('beast', g.mark ?? id);
}

// ---------- 探索 ----------
const pos: THREE.Vector3 = hero.root.position.set(3.2, 0, 22.5); pos.y = groundH(pos.x, pos.z); hero.face(Math.PI); view.look.copy(pos).y += 2;
const vel = new THREE.Vector3(), want = new THREE.Vector2(); let route: [number, number][] = [], yaw = Math.PI, met = false, stuck = 0;
hero.onStep = (p, s) => { const k = env.step(p, s); if (k === 'water') sfx.splash(); else if (k === 'grass') sfx.grass(); else sfx.stone(); };
const keys = new Set<string>(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const marker = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({
  transparent: true, depthWrite: false, opacity: 0, map: canvasTex(256, 256, (c) => {
    c.translate(128, 128); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 112, 0, 7); c.stroke();
    for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillStyle = i % 2 ? 'rgba(240,224,180,.9)' : 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(30, -62, 0, -96); c.quadraticCurveTo(-30, -62, 0, -26); c.fill(); }
  }),
}));
scene.add(marker);
const stop = () => { route = []; };
function go(x: number, z: number) {
  const p = findPath(pos.x, pos.z, x, z, walkable, groundH);
  if (!p) return false;
  route = p; stuck = 0; const e = p[p.length - 1]; marker.position.set(e[0], Math.max(0.05, groundH(e[0], e[1])) + 0.07, e[1]); (marker.material as THREE.MeshBasicMaterial).opacity = 1; return true;
}
/** 沿视线步进求地面交点，桥与台阶同样有效。 */
function pick(e: PointerEvent) {
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  for (const id of ['dangkang', 'bifang', 'wenyao', 'taotie'] as const) if (wild[id].on && beasts[id].root.visible && ray.intersectObject(beasts[id].touch).length) return id;
  if (ray.intersectObject(fish.touch).length) return 'mine' as const; if (pal.b && ray.intersectObject(pal.b.touch).length) return 'pal' as const;
  const p = ray.ray.origin.clone(), d = ray.ray.direction;
  for (let i = 0; i < 700; i++) { p.addScaledVector(d, 0.12); if (p.y <= Math.max(groundH(p.x, p.z), -0.05)) return p; }
  return null;
}
const WORD = (d: number) => (d >= 3 ? '凶险异常' : d >= 1 ? '略胜于你' : d <= -2 ? '不足为惧' : '旗鼓相当');
function showCard(id: Id | 'mine' | null) {
  seen = id; met = id === 'mine'; if (!id) { book.show(null); return; }
  if (id === 'mine') { book.show({ id: 'wenyao', note: '随行灵兽', rows: [['克', '火'], ['畏', '土'], ['习性', '昼游溪上，入夜则飞']], act: '翻看册页', go: () => book.open('beast', 'wenyao') }); return; }
  const f = FOES[id], lv = foeLevel(save, id), had = save.owned.includes(id), fear = ([0, 1, 2, 3, 4] as El[]).find((e) => ke(e, f.el))!, use = save.team.filter((x) => LORE[x].el === fear).map((x) => LORE[x].name.slice(0, 2));
  book.show({ id, note: `炼气${cn(lv)}层 · ${WORD(lv - save.lv)}`, rows: [['畏', `${EL[fear]}${use.length ? ` · ${use.join('、')}可破其势` : ' · 队中无此属'}`], ['护甲', cn(f.armor)], ['习性', LORE[id].habit!], [f.boss ? '所得' : '封灵', f.boss ? (save.marks.includes('lushu') ? '大量修为' : '鹿蜀灵印，大量修为') : !had ? '可收为同伴' : save.marks.includes(id) ? '灵印已得，只增修为' : '可得灵印']], act: f.boss ? '讨伐' : had ? '切磋' : '迎战', go: () => void fight(id) });
}
let drag = false; const touches = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0;
const turn = (dx: number, dy: number, k = 1) => { if (mode !== 'walk') return; view.yaw -= dx * 0.005 * k; view.pitch = clamp(view.pitch + dy * 0.004 * k, 0.06, 1.15); };
const zoom = (k: number) => { view.dist = clamp(view.dist * k, 7, 26); };
function tap(e: PointerEvent) {
  if (mode !== 'walk') return; const h = pick(e);
  if (h === 'pal') { stop(); sfx.click(); book.open('beast', save.team[0]); return; }
  if (typeof h === 'string') { showCard(h); stop(); sfx.click(); return; }
  if (h) { showCard(null); if (go(h.x, h.z)) $('hint').style.opacity = '0'; }
}
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') { if (!touches.size) moved = 0; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinch = 0; canvas.setPointerCapture(e.pointerId); return; }
  if (e.button === 2) { drag = true; canvas.setPointerCapture(e.pointerId); return; }
  tap(e);
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch') { if (drag) turn(e.movementX, e.movementY); return; }
  const p = touches.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (touches.size === 1) { if (moved > 12) turn(dx, dy, 1.5); } else { const [a, b] = [...touches.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom(pinch / d); pinch = d; moved = 99; }
});
for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { drag = false; if (touches.delete(e.pointerId) && !touches.size && moved <= 12 && n === 'pointerup') tap(e); });
addEventListener('wheel', (e) => { if (!book.isOpen) zoom(1 + e.deltaY * 0.001); }, { passive: true });
addEventListener('keydown', (e) => { if (e.key === 'Escape') showCard(null); if (!book.isOpen) keys.add(e.key.toLowerCase()); });
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => keys.clear());

/** 目标速度 → 加速度受限的实际速度，起步收步都有过程。 */
function move(dt: number) {
  const k = (a: string, b: string) => +(keys.has(a) || keys.has(b));
  want.set(k('d', 'arrowright') - k('a', 'arrowleft'), k('s', 'arrowdown') - k('w', 'arrowup'));
  let top = 4.9;
  if (want.lengthSq()) { want.normalize().rotateAround(new THREE.Vector2(), -view.yaw); route = []; if (seen) showCard(null); }
  else if (route.length) {
    let [x, z] = route[0]; want.set(x - pos.x, z - pos.z);
    while (route.length > 1 && want.length() < 0.45) { route.shift(); [x, z] = route[0]; want.set(x - pos.x, z - pos.z); }
    const d = want.length();
    if (route.length === 1) { top = Math.min(top, Math.sqrt(2 * 7.5 * Math.max(0, d - 0.04)) + 0.25); if (d < 0.1) { route = []; want.set(0, 0); } }
    if (want.lengthSq()) want.normalize();
  }
  if (terrainH(pos.x, pos.z) < -0.02 && pos.y < 0.05) top *= 0.52; // 蹚水走得慢
  const slope = groundH(pos.x + want.x * 0.4, pos.z + want.y * 0.4) - pos.y; if (slope > 0.12) top *= 0.86; // 上坡稍缓
  const tx = want.x * top, tz = want.y * top, dx = tx - vel.x, dz = tz - vel.z, L = Math.hypot(dx, dz), acc = (want.lengthSq() ? 17 : 15) * dt;
  if (L > acc) { vel.x += (dx / L) * acc; vel.z += (dz / L) * acc; } else { vel.x = tx; vel.z = tz; }
  const sp = Math.hypot(vel.x, vel.z); if (sp < 0.01) return;
  // 受阻时顺势滑开
  let ok = false;
  for (const a of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.5, -1.5]) {
    const c = Math.cos(a), s = Math.sin(a), vx = vel.x * c - vel.z * s, vz = vel.x * s + vel.z * c;
    if (walkable(pos.x + vx * dt, pos.z + vz * dt, pos.y)) { const f = Math.abs(a) > 0.1 ? Math.cos(a) * 0.5 + 0.5 : 1; pos.x += vx * dt * f; pos.z += vz * dt * f; if (a) { vel.x = lerp(vel.x, vx, 0.25); vel.z = lerp(vel.z, vz, 0.25); } ok = true; break; }
  }
  if (!ok) { vel.set(0, 0, 0); }
  stuck = ok && sp > 0.4 ? 0 : stuck + dt; if (stuck > 0.5) { route = []; stuck = 0; }
  if (sp > 0.35) yaw = Math.atan2(vel.x, vel.z);
}

let last = performance.now(), T = 0, dip = 0;
const near = new THREE.Vector3();
function tick(raw: number) {
  const dt = stepAnim(raw); T += dt; G.uTime.value = T; const fighting = mode === 'fight' || stage.active;
  if (mode === 'walk') move(dt);
  pos.y = lerp(pos.y, groundH(pos.x, pos.z), 1 - Math.exp(-dt * 13)); G.uPlayer.value.copy(pos);
  if (fighting) { const f = stage.foe, fy = stage.yawTo(pos, f.pos); hero.update(dt, T, vel, fy, fy); for (const b of stage.units) b.update(dt, T); f.update(dt, T); }
  else {
    const see = seen ? beastOf(seen).pos : fish.pos, fd = Math.hypot(see.x - pos.x, see.z - pos.z), fy = Math.atan2(see.x - pos.x, see.z - pos.z), idle = vel.lengthSq() < 0.5;
    hero.update(dt, T, vel, seen && idle ? fy : yaw, (seen && idle) || (fd < 6 && idle) ? fy : null);
    const cy = view.yaw; near.set(pos.x - Math.cos(cy) * 2.1 - Math.sin(cy) * 1.2, pos.y + 1.7, pos.z + Math.sin(cy) * 2.1 - Math.cos(cy) * 1.2);
    fish.roam(dt, T, met ? near : null, met ? camera.position : pos);
    pal.update(dt, T, pos);
    // 文鳐低飞掠水
    const f = fish.root.position; dip -= dt; if (f.y < 1.5 && terrainH(f.x, f.z) < -0.2 && dip < 0) { dip = 0.22; env.ripple(f.x, f.z, 0.55); if (f.y < 0.95) env.splash(f.clone().setY(0), 0.7); }
  }
  for (const w of Object.values(wild)) if (!fighting || w.b !== stage.foe) w.update(dt, T, pos, eff);
  const mm = marker.material as THREE.MeshBasicMaterial; marker.rotation.y += dt * 0.8; mm.opacity = lerp(mm.opacity, route.length ? 0.85 : 0, 1 - Math.exp(-dt * 6)); marker.visible = mm.opacity > 0.02;
  skyTick(T, view.night); buildTick(T, view.night, Math.hypot(vel.x, vel.z)); env.update(dt, T); eff.update(dt, T); fx.update(dt);
  view.update(dt, raw, T, fighting ? stage.C : pos, vel);
}
let paused = false;
{ // 预热：技能材质各画一帧
  scene.add(stage.warmFu()); const done = eff.warm(pos.clone().add(new THREE.Vector3(0, 1, 0))), ph = phoenix(stage); ph.g.position.copy(pos); ph.g.scale.setScalar(0.01); tick(0.016); fx.emit(1, { tex: 0, at: pos, life: [0.05, 0.05], size: [0.01, 0.01], col: 0xffffff }); view.render(performance.now()); done(); ph.end(); stage.warmFu(true);
}
view.renderer.setAnimationLoop(() => { const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; if (!paused) tick(dt); view.render(now); });
lead(); $('load').classList.add('done'); if (matchMedia('(pointer: coarse)').matches) $('hint').textContent = '轻点地面行走 · 轻点灵兽迎战 · 单指拖动转视角 · 双指缩放';
setTimeout(() => { $('hint').style.opacity = '0'; }, 14000);
Object.assign(window, { __g: {
  G, L: layout, sfx, level, view, eff, stage, ui, wild, fight, save, book, mine, pal, persist, act: (a: Act) => ui.onAct(a), get battle() { return battle; }, get mode() { return mode; }, clock, pos, vel, fish, beasts, hero, env, fx, keys, go, toggleNight, get route() { return route; }, get T() { return T; }, pause: (v: boolean) => { paused = v; },
  setNight: (v: number) => { if (save.night !== !!v) toggleNight(); view.night = view.nightTo = v; view.light(); },
  /** 固定步长推进，测试用；让出微任务使演出的 await 得以继续 */
  sim: async (s: number) => { const ch = new MessageChannel(); let go: () => void; ch.port1.onmessage = () => go(); for (let i = 0; i < s * 60; i++) { tick(1 / 60); await new Promise<void>((r) => { go = r; ch.port2.postMessage(0); }); } ch.port1.close(); },
} });
