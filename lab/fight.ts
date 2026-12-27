/** 战斗实验场：平地一块，单看招式。?foe=taotie&team=lushu,wenyao,bifang&sword=qingshuang&baos=hulu,fantian&night=0 */
import * as THREE from 'three';
import '../src/ui/style.css';
import { G } from '../src/render/shared';
import { View } from '../src/render/view';
import { Particles } from '../src/fx/particles';
import { Effects } from '../src/fx/effects';
import { Interact } from '../src/world/interact';
import { loadHero } from '../src/characters/hero';
import { makeBeast } from '../src/beasts/index';
import { Arena } from '../src/battle/arena';
import { Duel } from '../src/core/duel';
import { swordMesh } from '../src/fx/treasures';
import { clock, stepAnim } from '../src/core/anim';
import { groundH } from '../src/world/layout';
const q = new URLSearchParams(location.search), get = (k: string, d: string) => q.get(k) ?? d, view = new View(document.getElementById('view') as HTMLCanvasElement), { scene } = view; await document.fonts.load('40px "Yuling Brush"', '木火土金水');
const F = { x: 15.5, z: -4.5, r: 9.5 }, gy = groundH(F.x, F.z), ground = new THREE.Mesh(new THREE.CircleGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: +get('col', '0x93a578') })); ground.position.set(F.x, gy - 0.01, F.z); ground.receiveShadow = true; scene.add(ground);
const fx = new Particles(scene), e = new Effects(scene, view, fx), env = new Interact(scene, fx), hero = await loadHero(scene), night = +get('night', '0'); view.night = view.nightTo = night; view.light();
const pos = hero.root.position.set(F.x, gy, F.z + 6), vel = new THREE.Vector3(); hero.face(Math.PI); view.look.copy(pos); view.lockRatio = true;
const pop = (at: THREE.Vector3, t: string, c: string) => { const v = at.clone().project(view.camera), d = document.createElement('div'); d.className = 'p ' + c; d.textContent = t; d.style.left = `${(v.x + 1) * 50}vw`; d.style.top = `${(1 - v.y) * 50}vh`; document.body.append(d); setTimeout(() => d.remove(), 700); };
const arena = new Arena(e, view, env, hero, { on() {}, pop }, (id) => makeBeast(id, scene)), team = get('team', 'lushu,wenyao,bifang').split(','), foes = get('foe', 'dangkang').split(','); hero.setSword(swordMesh(get('sword', 'qingshuang')));
const mk = () => new Duel({ lv: 10, sword: get('sword', 'qingshuang'), baos: get('baos', 'bajiao,hulu').split(','), team, waves: [foes.map((id) => ({ id, lv: 10, echo: q.has('echo') }))], field: F, at: { x: pos.x, z: pos.z }, seed: 3 });
const duel = mk(), pets = team.map((id) => makeBeast(id, scene)), foc = new THREE.Vector3(); duel.auto = q.has('auto'); if (q.has('dummy')) duel.foes.forEach((f) => { f.rest = 1e9; f.speed = 0; f.max = f.hp = 1e7; f.immune = 1e9; }); let T = 0, last = performance.now(), paused = false; arena.start(duel, pets, pos); const done = e.warm(pos.clone()); view.render(0); done();
function tick(raw: number) { const dt = stepAnim(raw); T += dt; G.uTime.value = T; G.uPlayer.value.copy(pos); duel.step(dt); duel.hero.x = pos.x; duel.hero.z = pos.z; arena.frame(dt, T, vel); hero.update(dt, T, vel, arena.face(dt, hero.yaw, true), null); env.update(dt, T); e.update(dt, T); fx.update(dt); arena.focus(raw, foc); view.update(dt, raw, T, foc, vel); }
view.renderer.setAnimationLoop(() => { const n = performance.now(), dt = Math.min(0.05, (n - last) / 1000); last = n; if (!paused) tick(dt); view.render(n); });
Object.assign(window, { __g: { duel, arena, view, e, fx, hero, clock, pos, pause: (v: boolean) => { paused = v; }, cast: (i: number) => { const s = duel.slots[i]; s.cd = 0; duel.sp = 6; duel.hero.lock = 0; return duel.cast(i); }, sim: async (s: number) => { const ch = new MessageChannel(); let go: () => void; ch.port1.onmessage = () => go(); for (let i = 0; i < s * 60; i++) { tick(1 / 60); await new Promise<void>((r) => { go = r; ch.port2.postMessage(0); }); } ch.port1.close(); } } });
