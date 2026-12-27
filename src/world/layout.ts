import { clamp } from '../core/noise';
import { forget, survey as probe } from '../core/path';
import { grow } from './grow';
import { homeDeck, homeH } from './home';
import { heightOf, survey, type Near } from './relief';
import { spanY, type Site } from './site';

export * from './home';
/** 当前场景的地形函数。逻辑(行走)与画面(网格)共用，保证脚踩得准。 */
export const SIZE = 224;
export const WATER_Y = 0;
/** 地形网格的分段数；高度烘到这张网上，行走与网格读同一份 */
export const GRID = 376;
/** 这个坡度以上即是崖壁，站不住人 */
const STEEP = 1.25;

let site: Site | null = null, grid: Float32Array | null = null, exact: ((x: number, z: number) => number) | null = null, near: ((x: number, z: number) => Near) | null = null;
/** 换场景时的回调(草地踩踏图清空、蝴蝶搬家等) */
export const onSite = new Set<(s: Site) => void>();
export const current = () => site;
export const isHome = () => site?.bone === 'home';

// ---------- 障碍 ----------
export interface Block { x: number; z: number; r: number }
const B = 4, BN = Math.ceil(SIZE / B), pens: Block[][] = Array.from({ length: BN * BN }, () => []), pen = (v: number) => clamp(Math.floor((v + SIZE / 2) / B), 0, BN - 1);
const cover = (b: Block, f: (l: Block[]) => void) => { const m = b.r + 0.3; for (let j = pen(b.z - m); j <= pen(b.z + m); j++) for (let i = pen(b.x - m); i <= pen(b.x + m); i++) f(pens[j * BN + i]); };
/** 登记一处圆形障碍，返回的凭据用来撤去 */
export function block(x: number, z: number, r: number) { const b: Block = { x, z, r }; cover(b, (l) => l.push(b)); forget(x, z, r + 0.4); return b; }
export function unblock(b: Block) { cover(b, (l) => { const i = l.indexOf(b); if (i >= 0) l.splice(i, 1); }); forget(b.x, b.z, b.r + 0.4); }
/** 离最近的障碍还有多远，只看四周几米 */
export const hits = (x: number, z: number, r: number) => pens[pen(z) * BN + pen(x)].some((b) => (b.x - x) ** 2 + (b.z - z) ** 2 < (b.r + r) ** 2);

// ---------- 换场景 ----------
/** 分段布置：烘高度、铺草木、登记障碍、备好寻路格。每次 yield 之间只做几毫秒 */
export function* staging(s: Site): Generator<void> {
  const f = s.bone === 'home' ? homeH : heightOf(s); let g: Float32Array | null = null; yield;
  if (s.bone !== 'float') { const n = GRID + 1, k = SIZE / GRID; g = new Float32Array(n * n); for (let j = 0; j < n; j++) { for (let i = 0; i < n; i++) g[j * n + i] = f(i * k - SIZE / 2, j * k - SIZE / 2); if (j % 4 === 3) yield; } }
  site = s; grid = g; exact = g ? null : f; near = survey(s); for (const l of pens) l.length = 0; yield; yield* grow(s, terrainH, near);
  for (const [x, z, r] of s.blocks) { const b: Block = { x, z, r }; cover(b, (l) => l.push(b)); } forget(); for (const h of onSite) h(s); yield; for (let row = 0; probe(walkable, groundH, row, 6, s.half); row += 6) yield;
}
export function setSite(s: Site) { for (const step of staging(s)) void step; }

// ---------- 高低与行走 ----------
const tri = { h: 0, g: 0 };
/** 所在三角面的高与坡度，与 PlaneGeometry 的剖分一致：对角线自右上到左下 */
function face(x: number, z: number) {
  if (!grid) { tri.h = exact ? exact(x, z) : 0; tri.g = 0; return tri; }
  const n = GRID + 1, X = clamp(((x + SIZE / 2) / SIZE) * GRID, 0, GRID - 0.001), Z = clamp(((z + SIZE / 2) / SIZE) * GRID, 0, GRID - 0.001), i = Math.floor(X), j = Math.floor(Z), u = X - i, v = Z - j, a = grid[j * n + i], b = grid[j * n + i + 1], c = grid[(j + 1) * n + i], d = grid[(j + 1) * n + i + 1];
  if (u + v < 1) { tri.h = a + (b - a) * u + (c - a) * v; tri.g = Math.sqrt((b - a) ** 2 + (c - a) ** 2) * (GRID / SIZE); } else { tri.h = d + (c - d) * (1 - u) + (b - d) * (1 - v); tri.g = Math.sqrt((c - d) ** 2 + (b - d) ** 2) * (GRID / SIZE); } return tri;
}
export const terrainH = (x: number, z: number) => face(x, z).h;
interface P3 { x: number; y: number; z: number }
/** 镜头该有的高度：从所看之处 l 到镜头 e 一路越过山头，抬得有限 */
export function eyeH(l: P3, e: P3) { let k = Math.max(e.y, terrainH(e.x, e.z) + 0.8) - l.y; const top = Math.hypot(e.x - l.x, e.z - l.z) * 1.5; for (let i = 3; i <= 14; i++) { const t = i / 14; k = Math.max(k, Math.min(top, (terrainH(l.x + (e.x - l.x) * t, l.z + (e.z - l.z) * t) + 0.8 - l.y) / t)); } return l.y + k; }
/** 网格点 (i,j) 上的高，供地面网格直接取用 */
export const gridH = (i: number, j: number) => (grid ? grid[clamp(j, 0, GRID) * (GRID + 1) + clamp(i, 0, GRID)] : 0);
/** 离路边的净距，负为路上 */
export const roadside = (x: number, z: number) => (near ? near(x, z).b : 99);
/** 离可走的场地与道路的净距，负为其内 */
export const clearAt = (x: number, z: number) => (near ? near(x, z).c : 99);
/** 桥、台、石阶、坛面的踏面；不在其上则为 -99 */
function deck(x: number, z: number) {
  const s = site!; let h = s.bone === 'home' ? homeDeck(x, z) : -99;
  for (const p of s.pads) if ((x - p.x) ** 2 + (z - p.z) ** 2 < p.r * p.r) h = Math.max(h, p.y);
  for (const k of s.spans) { const dx = k.bx - k.ax, dz = k.bz - k.az, L = Math.sqrt(dx * dx + dz * dz), o = Math.abs((x - k.ax) * dz - (z - k.az) * dx) / L; if (o >= k.w) continue; const t = ((x - k.ax) * dx + (z - k.az) * dz) / (L * L); if (t > -0.6 / L && t < 1 + 0.6 / L) h = Math.max(h, spanY(k, clamp(t))); }
  return h;
}
/** 可站立高度：地形、桥、台、冰面取高者。 */
export function groundH(x: number, z: number): number { let h = face(x, z).h; if (!site) return h; if (site.ice && site.wet && h < 0) h = 0; return Math.max(h, deck(x, z)); }
/** 能否从高为 fromH 处迈到此处。深水、悬崖、树石与图外不可 */
export function walkable(x: number, z: number, fromH: number) {
  const s = site; if (!s || Math.abs(x) > s.half || Math.abs(z) > s.half) return false;
  const f = face(x, z), g = f.g; let h = f.h, bare = true; if (s.ice && s.wet && h < 0) { h = 0; bare = false; } const k = deck(x, z); if (k > h - 0.05) { h = Math.max(h, k); bare = false; }
  if (h < (s.hot ? 0.05 : -0.42) || Math.abs(h - fromH) > 0.55 || (bare && g > STEEP)) return false;
  for (const b of pens[pen(z) * BN + pen(x)]) { const dx = b.x - x, dz = b.z - z, r = b.r + 0.3; if (dx * dx + dz * dz < r * r) return false; }
  return true;
}
