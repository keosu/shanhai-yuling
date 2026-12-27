import * as THREE from 'three';
import { G } from '../render/shared';
import type { View } from '../render/view';
import { lerp, rng } from '../core/noise';
import { Air, shafts } from './air';
import { HOME_LIGHTS, buildBuildings } from './buildings';
import { Grove, buildPeaks, type Seedling } from './flora';
import { buildGrass, buildPave, buildTerrain, buildWater } from './ground';
import { Bag, MAKE, drawPad, drawSpan, drawStairs, roof, themeOf } from './kit';
import { groundH, staging, terrainH } from './layout';
import { LOOKS } from './looks';
import { VC, applyLook, dispose } from './mats';
import { TONE, frame, makeGates, type GateView } from './portal';
import { Props, type Prop, type PropKind } from './props';
import { makeSite, type Site } from './site';
import { V, tint, tube } from '../render/geo';

export type { GateView, Prop, PropKind, Site };
export { TONE, makeSite };
export interface World {
  site: Site; gates: GateView[]; /** 当前场景的根，供射线检测或调试 */ root: THREE.Object3D;
  load(site: Site): Promise<void>;
  tick(dt: number, t: number, speed: number, pos: THREE.Vector3): void;
  prop(kind: PropKind, at: { x: number; z: number }, el?: number): Prop;
}
type Light = { p: THREE.Vector3; c: number; d: number };
const breathe = () => new Promise<void>((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
const hallRoof = (b: Bag, w: number, d: number, y: number, h: number, lift: number) => { const k = Math.max(0.05, w - d * 0.75); roof(b, [V(-w, y, d), V(w, y, d), V(w, y, -d), V(-w, y, -d)], [V(-k, y + h, 0), V(k, y + h, 0), V(k, y + h, 0), V(-k, y + h, 0)], lift, 1.4, 0.85); b.add(VC, tint(tube([V(-k - 0.2, y + h + 0.18, 0), V(-k * 0.6, y + h + 0.05, 0), V(k * 0.6, y + h + 0.05, 0), V(k + 0.2, y + h + 0.18, 0)], [0.1, 0.1], { seg: 14, rad: 6 }), b.T.trim, b.T.gold)); };

/** 远山：绕着边界一圈，起点所望的一面更密更高 */
function ranges(s: Site): [number, number, number, number, number?][] {
  const L = LOOKS[s.look], r = rng(s.seed * 7 + 3), out: [number, number, number, number, number?][] = [], face = Math.atan2(s.fwd[0], -s.fwd[1]), deep = s.relief.fall, k = L.peak, tall = s.bone === 'cave' || s.bone === 'gorge' ? 1.15 : 1, N = 20;
  for (let i = 0; i < N; i++) {
    const front = i < 8, a = front ? face + (i - 3.5) * 0.3 + (r() - 0.5) * 0.2 : face + 1.35 + ((i - 8) / 11) * 3.58 + (r() - 0.5) * 0.2, back = i % 2 > 0, d = s.half + (back ? 46 + r() * 34 : 20 + r() * 14), x = Math.sin(a) * d, z = -Math.cos(a) * d, big = (back ? 1.5 : 1) * (front ? 1.12 : 0.92);
    if (k === 'slab') { const R = 5.5 * big * (0.7 + r() * 0.8); out.push([x, z, R, R * 5.2, (deep ? -6 : 12) + r() * (back ? 34 : 18)]); }
    else if (k === 'range') out.push([x, z, 9.5 * big * (0.8 + r() * 0.5), 36 * big * (0.75 + r() * 0.6) * tall, deep ? -10 : -1]);
    else out.push([x, z, 8 * big * (0.8 + r() * 0.5), 33 * big * (0.75 + r() * 0.6), deep ? -12 : 0]);
  }
  return out;
}
/** 道具朝向来路：幽处朝着岔道的来向，战场上的朝着场心 */
function front(s: Site, at: { x: number; z: number }) { for (const t of s.trails) { const e = t.p[t.p.length - 1]; if (!t.main && t.p.length > 1 && Math.hypot(e[0] - at.x, e[1] - at.z) < 0.6) { const q = t.p[t.p.length - 2]; return { x: q[0], z: q[1] }; } } return s.camps.reduce((a, c) => (Math.hypot(c.x - at.x, c.z - at.z) < Math.hypot(a.x - at.x, a.z - at.z) ? c : a)); }
/** 水面上的草木浮在水平面，石头半埋 */
const FLOATS = new Set(['pad', 'padink', 'lotus', 'lotusleaf']);

export function buildWorld(scene: THREE.Scene, view: View): World {
  const air = new Air(scene), gates = makeGates(scene), lamps = [0, 1].map(() => { const l = new THREE.PointLight(0xffb36a, 0, 12, 1.5); l.position.y = -99; scene.add(l); return l; });
  let root = new THREE.Group(), lights: Light[] = [], spins: Bag['spins'] = [], busy = 0, grove: Grove | null = null;
  const props = new Props(scene, { theme: () => themeOf(w.site.look) });
  const w: World = {
    site: null as unknown as Site, gates, root,
    async load(site) {
      const me = ++busy; props.clear(); grove = null; dispose(root); root = w.root = new THREE.Group(); lights = []; spins = []; w.site = site;
      const L = LOOKS[site.look], P = L.pal, home = site.bone === 'home', R = root, bag = new Bag(themeOf(site.look), rng(site.seed * 13 + 1), P.night), g = new Grove();
      /** 分段施工：每做十来毫秒便让出主线程，中途换了去处就作罢 */
      const run = async (job: Generator<void>) => { let t = performance.now(); while (!job.next().done) if (performance.now() - t > 10) { await breathe(); if (me !== busy) return false; t = performance.now(); } await breathe(); return me === busy; };
      function* build(): Generator<void> {
        for (const l of lamps) l.intensity = 0; applyLook(L); air.set(L, site); view.pal = P; view.night = view.nightTo = P.night; view.light(); yield; yield* buildTerrain(R, L); buildWater(R, L); yield; yield* buildPave(R, L);
        if (home) { yield* buildBuildings(R, bag); lights.push(...HOME_LIGHTS); } for (const s of site.spans) { drawSpan(bag, s, P.night > 0.4); yield; } for (const p of site.pads) if (!home) drawPad(bag, p, site); if (!home) for (const s of site.stairs) drawStairs(bag, s); yield;
        for (const i of site.items) { bag.at(i.x, i.id === 'boat' ? Math.max(-0.05, terrainH(i.x, i.z)) : terrainH(i.x, i.z), i.z, i.rot, i.s); MAKE[i.id](bag); yield; }
        if (home) for (const s of site.stairs) drawStairs(bag, s); for (const d of site.gates) { bag.at(d.x, groundH(d.x, d.z), d.z, d.yaw); frame(bag, L.gate, site.look, hallRoof); yield; } if (L.shafts) shafts(bag, site); yield* bag.flush(R); lights.push(...bag.lights); spins = bag.spins;
        const seeds: Seedling[] = site.sown.map((s) => { const h = terrainH(s.x, s.z); return { ...s, y: FLOATS.has(s.k) ? 0 : s.k === 'rock' ? h - s.s * (h < 0 ? 0 : 0.2) + 0.05 : h }; }); seeds.push(...buildPeaks(R, L.peak, ranges(site), L.peakTree ?? [], site.seed + 88)); yield;
        yield* g.build(R, seeds); yield* buildGrass(R, L, g.patches); gates.forEach((d, i) => { const q = site.gates[i]; if (q) d.place(q, groundH(q.x, q.z), L.gate); else d.hide(); });
      }
      if (!(await run(staging(site))) || !(await run(build()))) return; await view.renderer.compileAsync(R, view.camera, scene).catch(() => {}); if (me !== busy) return; grove = g; scene.add(R);
    },
    tick(dt, t, _speed, pos) {
      air.tick(t, view.camera.position); for (const s of spins) s.o.rotateOnAxis(s.ax, s.w * dt); for (const g of gates) g.tick(dt); props.tick(dt, t, pos);
      // 灯光池：两盏真光源照着离主角最近的灯、法器与山门，数量恒定，不触发着色器重编译
      let a: Light | null = null, b: Light | null = null, da = 1e9, db = 1e9; const see = (l: Light | null) => { if (!l) return; const d = (l.p.x - pos.x) ** 2 + (l.p.z - pos.z) ** 2 + (l.p.y - pos.y) ** 2 * 0.3; if (d < da) { b = a; db = da; a = l; da = d; } else if (d < db) { b = l; db = d; } };
      for (const l of lights) see(l); for (const g of gates) see(g.spill); for (const o of props.list) see(o.light);
      lamps.forEach((l, i) => { const s = (i ? b : a) as Light | null; if (!s) return; const moved = l.position.distanceToSquared(s.p) > 0.01, want = (0.7 + view.night * 6.6) * (1 + Math.sin(t * 5 + i * 2) * 0.05); l.intensity = moved ? l.intensity * 0.8 : lerp(l.intensity, want, 0.12); if (moved && l.intensity < 0.05) { l.position.copy(s.p); l.distance = s.d; l.color.set(s.c); } });
    },
    prop: (kind, at, el) => { const f = front(w.site, at); return props.make(kind, at, el, Math.atan2(f.x - at.x, f.z - at.z)); },
  };
  scene.onBeforeRender = (_r, _s, cam) => { if (cam === view.camera) grove?.cull(cam, G.uFocus.value); }; G.uNight.value = view.night; return w;
}
