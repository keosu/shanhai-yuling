/** 单独看场景：lab/world.html?look=peach&seed=1&camps=3&boss=1&nooks=6&gates=3。点地走动，G 开门，1–4 在脚边放道具，P 各处都放上道具，U 使用，M 舆图，N 换种子 */
import * as THREE from 'three';
import { REALMS } from '../src/core/data';
import { stepAnim } from '../src/core/anim';
import { findPath } from '../src/core/path';
import { View } from '../src/render/view';
import { G } from '../src/render/shared';
import { buildWorld, makeSite, type PropKind } from '../src/world/world';
import { chart } from '../src/world/chart';
import * as L from '../src/world/layout';
import { Particles } from '../src/fx/particles';
import { Interact } from '../src/world/interact';

await Promise.all([document.fonts.load('40px "Yuling Brush"', '兽'), document.fonts.load('20px "Yuling Kai"', '山')]).catch(() => {});
const q = new URLSearchParams(location.search), view = new View(document.getElementById('view') as HTMLCanvasElement), world = buildWorld(view.scene, view), fx = new Particles(view.scene), env = new Interact(view.scene, fx), map = document.getElementById('map')!;
view.lockRatio = true;
const who = new THREE.Group(), body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.0, 6, 14).translate(0, 0.85, 0), new THREE.MeshToonMaterial({ color: 0xf2efe6 })), hat = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12).translate(0, 1.75, 0), new THREE.MeshToonMaterial({ color: 0x3c4a58 })); body.castShadow = hat.castShadow = true; who.add(body, hat); view.scene.add(who);
let rise = 0; // 镜头越过山头所抬的高
const pos = who.position, vel = new THREE.Vector3(); let route: [number, number][] = [], T = 0, props: ReturnType<typeof world.prop>[] = [], ms = 0, worst = 0, mapMs = 0;
const num = (k: string, d: number) => +(q.get(k) ?? d), state = { look: q.get('look') ?? 'peach', seed: num('seed', 1), camps: num('camps', 3), boss: num('boss', 1), nooks: num('nooks', 6), gates: num('gates', 3) as 1 | 3 };
async function go(o: Partial<typeof state> = {}) {
  Object.assign(state, o); const realm = Math.max(0, REALMS.findIndex((r) => r.looks.some((l) => l.id === state.look))), t0 = performance.now(), s = makeSite({ seed: state.seed, realm, look: state.look, camps: Array.from({ length: state.camps }, (_, i) => ({ boss: !!state.boss && i === state.camps - 1 })), nooks: state.nooks, gates: state.gates });
  let on = true, last = performance.now(); worst = 0; const c = new MessageChannel(); c.port1.onmessage = () => { const n = performance.now(); worst = Math.max(worst, n - last); last = n; if (on) c.port2.postMessage(0); else c.port1.close(); }; c.port2.postMessage(0); // 量一量主线程最长被占了多久
  await world.load(s); on = false; ms = performance.now() - t0; props = []; route = []; const t1 = performance.now(), ch = chart(s); mapMs = performance.now() - t1; map.replaceChildren(ch.canvas);
  tele(s.start.x, s.start.z); view.yaw = s.start.yaw + Math.PI; vel.set(0, 0, 0); document.getElementById('info')!.textContent = `${s.name} · ${s.look} · ${s.bone} · 种子 ${s.seed} · 边长 ${s.half * 2} · ${ms.toFixed(0)}ms · 舆图 ${mapMs.toFixed(0)}ms`; return s;
}
const tele = (x: number, z: number) => { pos.set(x, L.groundH(x, z), z); G.uPlayer.value.copy(pos); view.look.copy(pos).y += 2; route = []; };
const openAll = () => world.gates.forEach((g, i) => (!world.site.gates[i] ? 0 : g.on ? g.close() : g.open(['兽', '宝', '剑'][i], ['灵兽', '法宝', '剑冢'][i], [0, 3, 4][i])));
const KINDS = ['chest', 'sword', 'spring', 'stele'] as const, put = (k: PropKind, at: { x: number; z: number } = pos, el = 1) => { const p = world.prop(k, at, el); props.push(p); return p; }, all = () => { while (props.length) props.pop()!.remove(); world.site.nooks.forEach((n, i) => put(KINDS[i % 4], n)); world.site.camps.forEach((c, i) => put(KINDS[(i + 1) % 4], c.find)); return props.length; };
function tick(raw: number) {
  const dt = stepAnim(raw); T += dt; G.uTime.value = T; vel.set(0, 0, 0);
  if (route.length) { const [x, z] = route[0], d = Math.hypot(x - pos.x, z - pos.z); if (d < 0.15) route.shift(); else { vel.set(((x - pos.x) / d) * 4.9, 0, ((z - pos.z) / d) * 4.9); pos.x += vel.x * dt; pos.z += vel.z * dt; } }
  pos.y += (L.groundH(pos.x, pos.z) - pos.y) * (1 - Math.exp(-dt * 13)); G.uPlayer.value.copy(pos); world.tick(dt, T, vel.length(), pos); env.update(dt, T); fx.update(dt); view.update(dt, raw, T, pos, vel);
  if (!view.debugCam) { const c = view.camera.position, want = L.eyeH(view.look, c) - c.y; rise += (want - rise) * (1 - Math.exp(-raw * (want > rise ? 9 : 3))); c.y += rise; view.camera.lookAt(view.look); }
}

const ray = new THREE.Raycaster();
addEventListener('pointerdown', (e) => { ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), view.camera); const p = ray.ray.origin.clone(); for (let i = 0; i < 900; i++) { p.addScaledVector(ray.ray.direction, 0.12); if (p.y <= L.groundH(p.x, p.z)) { route = findPath(pos.x, pos.z, p.x, p.z, L.walkable, L.groundH) ?? []; return; } } });
addEventListener('contextmenu', (e) => e.preventDefault()); addEventListener('pointermove', (e) => { if (e.buttons & 2) { view.yaw -= e.movementX * 0.005; view.pitch = Math.min(1.15, Math.max(0.06, view.pitch + e.movementY * 0.004)); } }); addEventListener('wheel', (e) => { view.dist = Math.min(40, Math.max(7, view.dist * (1 + e.deltaY * 0.001))); });
addEventListener('keydown', (e) => { if (e.key === 'g') openAll(); if (e.key === 'n') void go({ seed: state.seed + 1 }); if (e.key === 'm') map.hidden = !map.hidden; if (e.key === 'p') all(); if (e.key === 'u') void props.reduce((a, b) => (Math.hypot(b.x - pos.x, b.z - pos.z) < Math.hypot(a.x - pos.x, a.z - pos.z) ? b : a)).use(); const k = KINDS[+e.key - 1]; if (k) put(k, { x: pos.x + 2, z: pos.z }); });
await go(); let paused = false, last = performance.now(); view.renderer.info.autoReset = false; view.renderer.setAnimationLoop(() => { const n = performance.now(), dt = Math.min(0.05, (n - last) / 1000); last = n; if (!paused) tick(dt); view.renderer.info.reset(); view.render(n); });
Object.assign(window, { __w: { world, view, L, go, openAll, put, all, G, pos, vel, state, tele, findPath, pause: (v: boolean) => { paused = v; }, sim: async (s: number) => { for (let i = 0; i < s * 60; i++) { tick(1 / 60); if (i % 10 === 0) await new Promise((r) => setTimeout(r, 0)); } }, info: () => ({ calls: view.renderer.info.render.calls, tris: view.renderer.info.render.triangles, geos: view.renderer.info.memory.geometries, texs: view.renderer.info.memory.textures, progs: view.renderer.info.programs?.length, ms, worst, mapMs }) } });
