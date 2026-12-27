/** 草木石的散布。先有地形与路网，再依坡度、水陆与疏密落种。不引用 three */
import { noise3, rng } from '../core/noise';
import { inStructure } from './home';
import { GIANT, LOOKS, SOW } from './looks';
import type { Near } from './relief';
import { segDist, type Site } from './site';

/** 按格记下已占之处，查近邻只看四周 */
class Plot {
  private m = new Map<number, [number, number, number][]>(); private g: number; constructor(g = 5) { this.g = g; }
  private k = (x: number, z: number) => Math.floor(x / this.g) * 4096 + Math.floor(z / this.g);
  add(x: number, z: number, r: number) { const k = this.k(x, z), l = this.m.get(k); if (l) l.push([x, z, r]); else this.m.set(k, [[x, z, r]]); }
  /** 半径 r 之内(加上对方半径)是否已有东西。大于 far 的占地另由 big 记 */
  hit(x: number, z: number, r: number, own = true) { const n = Math.ceil((r + 1.3) / this.g); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const l = this.m.get(this.k(x + i * this.g, z + j * this.g)); if (l) for (const [a, b, c] of l) if ((a - x) ** 2 + (b - z) ** 2 < (r + (own ? c : 0)) ** 2) return true; } return false; }
}
export function* grow(s: Site, H: (x: number, z: number) => number, near: (x: number, z: number) => Near): Generator<void> {
  if (s.grown) return; s.grown = true;
  const L = LOOKS[s.look], r = rng(s.seed * 97 + 13), hm = s.bone === 'home', { q, bone } = s, isl = bone === 'isle', flo = bone === 'float', cliff = bone === 'gorge' || bone === 'cave', E = s.half + 8, liquid = L.pal.water.kind !== 'none', dry = liquid && s.wet ? 0.5 : 0.1;
  const big: [number, number, number][] = s.items.map((i) => [i.x, i.z, 0]), all = new Plot(), trees = new Plot(8); for (const [x, z, b] of s.blocks) big.push([x, z, b]);
  const built = (x: number, z: number, m: number) => { for (const [a, b, c] of big) if ((a - x) ** 2 + (b - z) ** 2 < (c + m) ** 2) return true; for (const k of s.spans) if (segDist(x, z, k.ax, k.az, k.bx, k.bz) < k.w + m) return true; for (const k of s.stairs) if (segDist(x, z, k.ax, k.az, k.bx, k.bz) < k.w + m) return true; for (const p of s.pads) if ((p.x - x) ** 2 + (p.z - z) ** 2 < (p.r + m) ** 2) return true; return hm && inStructure(x, z); };
  const wt = (a: [string, number][]) => { let k = r() * a.reduce((x, y) => x + y[1], 0); for (const [id, w] of a) if ((k -= w) <= 0) return id; return a[0][0]; };
  const slope = (x: number, z: number, y: number) => Math.hypot(H(x + 0.5, z) - y, H(x, z + 0.5) - y) * 2;
  const sow = (k: string, x: number, z: number, sc: number) => { s.sown.push({ k, v: Math.floor(r() * 3), x, z, s: sc, rot: r() * 6.283, far: false }); const b = SOW[k]?.b ?? 0; if (b) s.blocks.push([x, z, b * sc]); all.add(x, z, Math.min(1.2, 0.5 * sc)); };
  const tree = (k: string, x: number, z: number, sc: number) => { trees.add(x, z, 0); sow(k, x, z, sc); };
  /** 镜头总在主角身后十余米，战场四周与路边留得宽些 */
  const airy = (x: number, z: number, c: number) => c > 2.8 && s.camps.every((f) => Math.hypot(x - f.x, z - f.z) > f.r + 7.5) && segDist(x, z, s.start.x, s.start.z, s.start.x - Math.sin(s.start.yaw) * 19, s.start.z - Math.cos(s.start.yaw) * 19) > 9;
  // 指路的古木：每图两三株，立在离路不远的空处
  { const [k, sc] = GIANT[s.look], g: [number, number][] = []; for (let i = 0; i < 900 && g.length < (flo ? 2 : 3); i++) { const x = (r() * 2 - 1) * E, z = (r() * 2 - 1) * E, c = near(x, z).c; if (c < (flo || bone === 'ridge' ? 1.6 : 4.6) || c > 9 || !airy(x, z, c) || Math.hypot(x, z) < 20 || g.some(([a, b]) => Math.hypot(a - x, b - z) < 42)) continue; const y = H(x, z); if (y < dry || slope(x, z, y) > 0.5 || built(x, z, 3.4)) continue; g.push([x, z]); tree(k, x, z, sc); } } yield;
  // 林间空地：一圈树围住
  for (const g of s.groves) { const n = 9; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.3, d = g.r + r() * 1.4, x = g.x + Math.cos(a) * d, z = g.z + Math.sin(a) * d, f = near(x, z), y = H(x, z); if (f.b < 1.2 || y < dry || slope(x, z, y) > 1.1 || built(x, z, 1) || trees.hit(x, z, 2.4)) continue; tree(wt(L.trees), x, z, 0.8 + r() * 0.35); } }
  if (hm) for (const [k, x, z, sc] of HERO) tree(k, x, z, sc); yield;
  const land = isl || flo ? s.discs.reduce((a, d) => a + d.r * d.r * 3.1, 0) : 4 * s.half * s.half * (s.relief.fall ? 0.32 : cliff ? 0.5 : 0.78), k0 = land / 5000, tn = Math.round(L.tn * k0 * (L.tn > 28 ? 0.8 : 1.05)), ln = Math.round(L.ln * k0);
  for (let i = 0, n = 0; i < 9000 && n < tn; i++) {
    if (i % 500 === 499) yield; const x = (r() * 2 - 1) * E, z = (r() * 2 - 1) * E, c = near(x, z).c; if (c < 2 || c > (hm ? 24 : 21) || !airy(x, z, c) || noise3(x * 0.07 + q, 6, z * 0.07) < 0.36) continue;
    const y = H(x, z); if (y < dry + 0.1 || slope(x, z, y) > (cliff ? 1.1 : 0.75)) continue; const k = wt(L.trees), g = SOW[k] ?? { gap: 5 }; if (c < 4.4 && r() < 0.6) continue; if (trees.hit(x, z, g.gap) || built(x, z, 1.8) || all.hit(x, z, 1.1)) continue; tree(k, x, z, 0.85 + r() * 0.5); n++;
  } yield;
  if (isl || flo || bone === 'ridge') for (let i = 0, n = 0; i < 1500 && n < s.discs.length * 0.7; i++) { // 岛沿、崖边的孤树，构图用
    const D = s.discs[Math.floor(r() * s.discs.length)], a = r() * 6.283, x = D.x + Math.cos(a) * (D.r - 0.6), z = D.z + Math.sin(a) * (D.r - 0.6), c = near(x, z).c, k = wt(L.trees); if (c < 0.6 || Math.hypot(x - s.start.x, z - s.start.z) < 8 || H(x, z) < dry || built(x, z, 1.3) || trees.hit(x, z, 5) || s.camps.some((f) => Math.hypot(x - f.x, z - f.z) < f.r + 1.4 && r() < 0.8)) continue; tree(k, x, z, 0.7 + r() * 0.3); n++;
  } yield;
  for (let i = 0, n = 0; i < 9000 && n < ln; i++) {
    if (i % 500 === 499) yield; const x = (r() * 2 - 1) * s.half, z = (r() * 2 - 1) * s.half, c = near(x, z).c; if (c < 0.7 || c > 16) continue; const y = H(x, z); if (y < dry - 0.05 || slope(x, z, y) > 0.75 || noise3(x * 0.16 + q, 9, z * 0.16) < 0.38 || built(x, z, 0.7) || all.hit(x, z, 0.6)) continue; sow(wt(L.low), x, z, 0.65 + r() * 0.55); n++;
  } yield;
  if (L.wet && s.wet) for (let i = 0, n = 0, wn = L.wn! * (isl ? 2.4 : 1.8); i < 16000 && n < wn; i++) {
    if (i % 800 === 799) yield; const x = (r() * 2 - 1) * s.half, z = (r() * 2 - 1) * s.half, c = near(x, z).c; if (c < 0.35 || c > 22 || noise3(x * 0.13 + q, 12, z * 0.13) < 0.44) continue; const y = H(x, z), k = wt(L.wet), deep = k.startsWith('reed') ? y > -1.1 && y < 0.35 : y < -0.55; if (!deep || built(x, z, 0.5)) continue; s.sown.push({ k, v: Math.floor(r() * 3), x, z, s: 0.7 + r() * 0.6, rot: r() * 6.283, far: false }); n++;
  } yield;
  // 石：水岸、崖脚、野地
  let rn = 0; const cap = 240, rock = (x: number, z: number, sc: number) => { if (rn >= cap || near(x, z).c < 0.4 + sc * 0.85 || built(x, z, sc * 0.8) || all.hit(x, z, sc * 0.6)) return; s.sown.push({ k: 'rock', v: Math.floor(r() * 4), x, z, s: sc, rot: r() * 6.283, far: false }); if (sc > 0.5) s.blocks.push([x, z, sc * 0.8]); rn++; };
  for (let i = 0; i < 9000 && rn < cap; i++) { if (i % 600 === 599) yield; const x = (r() * 2 - 1) * s.half, z = (r() * 2 - 1) * s.half, y = H(x, z); if (y < (s.relief.fall ? 0.4 : -0.9) || near(x, z).c > 20) continue; const g = slope(x, z, y); if (y < 0.4) { if (r() < 0.42) rock(x, z, 0.2 + r() ** 3 * 0.9); } else if (g > 0.8 && g < 1.7) { if (r() < 0.16) rock(x, z, 0.4 + r() ** 2 * 1.2); } else if (g < 0.8 && r() < 0.05) rock(x, z, 0.25 + r() ** 2 * 0.9); }
}
/** 招摇山构图用的主树：桃花夹岸，松在高处 */
const HERO: [string, number, number, number][] = [
  ['peach', 9.4, 2.6, 1.0], ['peach', -4.5, -9.8, 1.15], ['peach', -17, -10.4, 1.2], ['peach', -10.5, 21.6, 1.2], ['peach', 26.5, 15.6, 1.2], ['round', 36.5, -2.5, 1.3], ['round', -21, 17, 1.3], ['pine', 16, -19.5, 1.15], ['pine', -3.5, -19.6, 1.2], ['pine', -40, -28, 1.3], ['mapleR', 32, 5.6, 1.2], ['peach', -44, 27.5, 1.3], ['mapleR', 46, -27, 1.2], ['pine', -14, -30, 1.1],
];
