import { clamp, fbm, lerp, smooth } from '../core/noise';
import { clearance, heightOf, spanY, type Site } from './site';

/** 当前场景的地形函数。逻辑(行走)与画面(网格)共用，保证脚踩得准。 */
export const SIZE = 170;
export const WATER_Y = 0;
/** 地形网格的分段数；生成的场景把高度烘到这张网上，行走与网格读同一份 */
export const GRID = 300;

// ---------- 手工地图「招摇山」 ----------
export const riverZ = (x: number) => 6 + 5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.17 + 1);
export const riverW = (x: number) => 3.2 + 4.5 * Math.exp(-(((x + 14) / 9) ** 2)) + 0.5 * Math.sin(x * 0.4);
export const PATH: [number, number][] = [
  [2.5, 38], [2, 27], [3.5, 20], [4, 16], [4, 3], [5, -5], [7.2, -11], [7.5, -17], [6.6, -21.5],
];
export const ALTAR = { x: 6, z: -29.5, r: 7.5 };
export const MEADOW = { x: 15.5, z: -4.5, r: 8 };
/** 南坡：开场的战场 */
export const GLADE = { x: 14, z: 24.4, r: 9.2 };
export const BRIDGE = { x: 4, z: 9.4, half: 6.2, w: 1.7 };
export const PAVILION = { x: -11, z: 0, r: 4.1, y: 0.95 };
export const DECK = { x0: -8.6, x1: -2.6, z: -3.4, half: 1.05, y: 0.95 };

function homeH(x: number, z: number) {
  const pd = lineDist(PATH, x, z), onPath = 1 - smooth(1.6, 4.5, pd);
  let h = 1.05 + 0.9 * fbm(x * 0.09, 0, z * 0.09, 3) * (1 - onPath * 0.7);
  // 北侧台地：路上是缓坡台阶，其余是陡崖
  const edge = -13.6 + (fbm(x * 0.18, 3, 0, 3) - 0.5) * 5 * (1 - onPath), w = lerp(0.7, 2.6, onPath);
  h += 2.7 * smooth(edge + w, edge - w, z);
  // 四周山坡
  h += smooth(36, 66, Math.hypot(x * 0.95, z + 2)) * (2.4 + 8 * fbm(x * 0.045, 8, z * 0.045, 4));
  h += smooth(26, 40, Math.abs(x)) * 2.2 * fbm(x * 0.12, 2, z * 0.12, 3);
  h = lerp(4.25, h, smooth(ALTAR.r, ALTAR.r + 3, Math.hypot(x - ALTAR.x, z - ALTAR.z)));
  h = lerp(1.35, h, smooth(MEADOW.r * 0.7, MEADOW.r + 3, Math.hypot(x - MEADOW.x, z - MEADOW.z)));
  h = lerp(1.35, h, smooth(GLADE.r, GLADE.r + 2.6, Math.hypot(x - GLADE.x, z - GLADE.z)));
  // 河道
  const d = Math.abs(z - riverZ(x)) - riverW(x) + (fbm(x * 0.35, 1, z * 0.35, 2) - 0.5) * 1.4;
  return lerp(-1.9, h, smooth(-2.6, 1.9, d));
}
export function bridgeY(z: number) { const s = (z - BRIDGE.z) / BRIDGE.half; return 1.42 + 1.45 * Math.cos((clamp(s, -1, 1) * Math.PI) / 2) ** 1.3; }
function homeG(x: number, z: number) {
  if (Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r - 0.1) return 4.37; // 坛面石板
  let h = homeH(x, z);
  if (Math.abs(x - BRIDGE.x) < BRIDGE.w && Math.abs(z - BRIDGE.z) < BRIDGE.half) h = Math.max(h, bridgeY(z));
  if (Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r) h = Math.max(h, PAVILION.y);
  if (x > DECK.x0 && x < DECK.x1 && Math.abs(z - DECK.z) < DECK.half) h = Math.max(h, DECK.y);
  return h;
}

// ---------- 当前场景 ----------
let site: Site | null = null, grid: Float32Array | null = null, exact: ((x: number, z: number) => number) | null = null, clr: ((x: number, z: number) => number) | null = null;
/** 圆形障碍，由各建筑和植被登记。 */
export const blockers: { x: number; z: number; r: number }[] = [];
/** 换场景时的回调(草地踩踏图清空、蝴蝶搬家等) */
export const onSite = new Set<(s: Site) => void>();
export const current = () => site;
/** 手工地图(含尚未选定场景时) */
export const isHome = () => !site || site.bone === 'home';

export function setSite(s: Site) {
  site = s; grid = exact = clr = null; blockers.length = 0; for (const [x, z, r] of s.blocks) blockers.push({ x, z, r });
  if (s.bone !== 'home') {
    clr = clearance(s); const f = heightOf(s);
    if (s.bone === 'float') exact = f;
    else { const n = GRID + 1, g = new Float32Array(n * n), k = SIZE / GRID; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) g[j * n + i] = f(i * k - SIZE / 2, j * k - SIZE / 2); grid = g; }
  }
  for (const f of onSite) f(s);
}
export function terrainH(x: number, z: number): number {
  if (exact) return exact(x, z); if (!grid) return homeH(x, z);
  const n = GRID + 1, X = clamp(((x + SIZE / 2) / SIZE) * GRID, 0, GRID - 0.001), Z = clamp(((z + SIZE / 2) / SIZE) * GRID, 0, GRID - 0.001), i = Math.floor(X), j = Math.floor(Z), u = X - i, v = Z - j, a = grid[j * n + i], b = grid[j * n + i + 1], c = grid[(j + 1) * n + i], d = grid[(j + 1) * n + i + 1];
  // 与 PlaneGeometry 的三角剖分一致：对角线自右上到左下
  return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
function lineDist(p: readonly (readonly number[])[], x: number, z: number) {
  let best = 1e9;
  for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t)); }
  return best;
}
export function pathDist(x: number, z: number) { if (isHome()) return lineDist(PATH, x, z); let d = 1e9; for (const t of site!.trails) d = Math.min(d, lineDist(t, x, z)); return d; }
/** 可站立高度：地形、桥、台、冰面取高者。 */
export function groundH(x: number, z: number): number {
  if (isHome()) return homeG(x, z);
  const s = site!; let h = terrainH(x, z); if (s.ice && h < 0 && h > -5) h = 0;
  for (const p of s.pads) if ((x - p.x) ** 2 + (z - p.z) ** 2 < p.r * p.r) h = Math.max(h, p.y);
  for (const k of s.spans) { const dx = k.bx - k.ax, dz = k.bz - k.az, L = Math.hypot(dx, dz), t = ((x - k.ax) * dx + (z - k.az) * dz) / (L * L), o = Math.abs((x - k.ax) * dz - (z - k.az) * dx) / L; if (o < k.w && t > -0.6 / L && t < 1 + 0.6 / L) h = Math.max(h, spanY(k, clamp(t))); }
  return h;
}
export function walkable(x: number, z: number, fromH: number) {
  if (x * x + z * z > 1936) return false;
  const h = groundH(x, z); if (h < (site?.hot ? 0.05 : -0.42) || Math.abs(h - fromH) > 0.55) return false;
  if (clr && clr(x, z) > 13) return false;
  for (const b of blockers) { const dx = b.x - x, dz = b.z - z, r = b.r + 0.3; if (dx * dx + dz * dz < r * r) return false; }
  return true;
}
/** 尚未选定场景时(载入期)也能查询 */
export const clearAt = (x: number, z: number) => (clr ? clr(x, z) : pathDist(x, z) - 1.5);
