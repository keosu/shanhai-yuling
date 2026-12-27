import * as THREE from 'three';
import { G } from '../render/shared';
import type { View } from '../render/view';
import { lerp, rng } from '../core/noise';
import { Air, shafts } from './air';
import { HOME_LIGHTS, buildBuildings } from './buildings';
import { HOME_PEAKS, buildPeaks, homeFlora, plant, type Seedling } from './flora';
import { buildGrass, buildPave, buildRocks, buildTerrain, buildWater, homePads } from './ground';
import { Bag, MAKE, drawPad, drawSpan, drawStairs, roof, themeOf } from './kit';
import { groundH, setSite, terrainH } from './layout';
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

/** 远山的位置：在起点朝向的前方铺成一道弧，近疏远密 */
function ranges(s: Site): [number, number, number, number, number?][] {
  if (s.bone === 'home') return HOME_PEAKS; const L = LOOKS[s.look], r = rng(s.seed * 7 + 3), out: [number, number, number, number, number?][] = [], face = Math.atan2(s.fwd[0], -s.fwd[1]), deep = s.bone === 'ridge' || s.bone === 'float' || s.drop, k = L.peak, tall = s.bone === 'cave' || s.bone === 'gorge';
  for (let i = 0; i < (k === 'slab' ? 13 : 14); i++) {
    const near = i < 6, a = face + (near ? (i - 2.5) * 0.42 + (r() - 0.5) * 0.25 : (i - 9.5) * 0.36 + (r() - 0.5) * 0.3), d = near ? 60 + r() * 22 : 96 + r() * 34, x = Math.sin(a) * d, z = -Math.cos(a) * d;
    if (k === 'slab') { const R = (near ? 4 : 8) * (0.7 + r() * 0.8); out.push([x, z, R, R * 5.2, (deep ? -6 : 9) + r() * (near ? 16 : 30)]); }
    else if (k === 'range') out.push([x, z, (near ? 7 : 12) * (0.8 + r() * 0.5), (near ? 26 : 48) * (0.75 + r() * 0.6) * (tall ? 1.15 : 1), deep ? -10 : -1]);
    else out.push([x, z, (near ? 6 : 9.5) * (0.8 + r() * 0.5), (near ? 25 : 40) * (0.75 + r() * 0.6), deep ? -12 : 0]);
  }
  return out;
}

export function buildWorld(scene: THREE.Scene, view: View): World {
  const air = new Air(scene), gates = makeGates(scene), lamps = [0, 1].map(() => { const l = new THREE.PointLight(0xffb36a, 0, 12, 1.5); l.position.y = -99; scene.add(l); return l; });
  let root = new THREE.Group(), lights: Light[] = [], spins: Bag['spins'] = [], extra: ((t: number, night: number, speed: number) => void) | null = null, busy = 0;
  const props = new Props(scene, { theme: () => themeOf(w.site.look) });
  const w: World = {
    site: null as unknown as Site, gates, root,
    async load(site) {
      const me = ++busy; props.clear(); dispose(root); root = w.root = new THREE.Group(); lights = []; spins = []; extra = null; w.site = site;
      const L = LOOKS[site.look], P = L.pal, home = site.bone === 'home', r = rng(site.seed * 13 + 1), next = async () => { await breathe(); return me !== busy; };
      setSite(site); applyLook(L); air.set(L, site); view.pal = P; view.night = view.nightTo = P.night; view.light(); for (const l of lamps) l.intensity = 0;
      if (await next()) return; const R = root; buildTerrain(R, L); if (await next()) return; buildWater(R, L); if (await next()) return;
      const bag = new Bag(themeOf(site.look), r, P.night); let seeds: Seedling[];
      if (home) { extra = buildBuildings(R); lights.push(...HOME_LIGHTS); if (await next()) return; seeds = homeFlora(); buildRocks(R); seeds.push(...homePads().map((p, i) => ({ k: p.k, v: i % 2, x: p.x, y: -0.03, z: p.z, s: 0.9 + (i % 5) * 0.12, rot: i * 1.7, far: false }))); }
      else {
        buildPave(R, L); for (const s of site.spans) drawSpan(bag, s, P.night > 0.4); for (const p of site.pads) drawPad(bag, p, site); for (const s of site.stairs) drawStairs(bag, s); if (await next()) return;
        for (const i of site.items) { const y = i.id === 'boat' ? Math.max(-0.05, terrainH(i.x, i.z)) : terrainH(i.x, i.z); bag.at(i.x, y, i.z, i.rot, i.s); MAKE[i.id](bag); } if (await next()) return;
        seeds = site.sown.map((s) => { const h = terrainH(s.x, s.z), float = s.k === 'pad' || s.k === 'padink' || s.k === 'lotus' || s.k === 'lotusleaf'; return { ...s, y: float ? 0 : s.k === 'rock' ? h - s.s * (h < 0 ? 0 : 0.2) + 0.05 : h }; });
      }
      for (const g of site.gates) { bag.at(g.x, groundH(g.x, g.z), g.z, g.yaw); frame(bag, L.gate, site.look, hallRoof); } if (L.shafts) shafts(bag, site);
      seeds.push(...buildPeaks(R, L.peak, ranges(site), L.peakTree ?? [], site.seed + 88)); if (await next()) return;
      plant(R, seeds); if (await next()) return; bag.flush(R); buildGrass(R, L); lights.push(...bag.lights); spins = bag.spins; gates.forEach((g, i) => g.place(site.gates[i], groundH(site.gates[i].x, site.gates[i].z), L.gate));
      if (await next()) return; await view.renderer.compileAsync(R, view.camera, scene).catch(() => {}); if (me !== busy) return; scene.add(R);
    },
    tick(dt, t, speed, pos) {
      air.tick(t); extra?.(t, view.night, speed); for (const s of spins) s.o.rotateOnAxis(s.ax, s.w * dt); for (const g of gates) g.tick(dt); props.tick(dt, t);
      // 灯光池：两盏真光源照着离主角最近的灯、法器与山门，数量恒定，不触发着色器重编译
      let a: Light | null = null, b: Light | null = null, da = 1e9, db = 1e9; const see = (l: Light | null) => { if (!l) return; const d = (l.p.x - pos.x) ** 2 + (l.p.z - pos.z) ** 2 + (l.p.y - pos.y) ** 2 * 0.3; if (d < da) { b = a; db = da; a = l; da = d; } else if (d < db) { b = l; db = d; } };
      for (const l of lights) see(l); for (const g of gates) see(g.spill); for (const o of props.list) see(o.light);
      lamps.forEach((l, i) => { const s = (i ? b : a) as Light | null; if (!s) return; const moved = l.position.distanceToSquared(s.p) > 0.01, want = (0.7 + view.night * 6.6) * (1 + Math.sin(t * 5 + i * 2) * 0.05); l.intensity = moved ? l.intensity * 0.8 : lerp(l.intensity, want, 0.12); if (moved && l.intensity < 0.05) { l.position.copy(s.p); l.distance = s.d; l.color.set(s.c); } });
    },
    prop: (kind, at, el) => props.make(kind, at, el, Math.atan2(w.site.field.x - at.x, w.site.field.z - at.z)),
  };
  G.uNight.value = view.night; return w;
}
