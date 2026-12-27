/** 手工地图「招摇山」：南坡、溪桥、牌坊、水榭、石阶与祭坛各在其位，西岸与北台另有天地。不随种子变化。 */
import { clamp, fbm, lerp, smooth } from '../core/noise';
import { KIT } from './looks';
import { mound } from './relief';
import { facing, jambs, marks, type Camp, type Disc, type Nook, type Order, type Site, type Spot, type Trail } from './site';

export const riverZ = (x: number) => 6 + 5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.17 + 1);
export const riverW = (x: number) => 3.2 + 4.5 * Math.exp(-(((x + 14) / 9) ** 2)) + 0.5 * Math.sin(x * 0.4);
export const ALTAR = { x: 6, z: -29.5, r: 7.5 };
/** 南坡、草坡、西坪、北台：四处战场 */
export const GLADE = { x: 14, z: 24.4, r: 9.4 }, MEADOW = { x: 24, z: -7, r: 9.3 }, WEST = { x: -31, z: 25, r: 9.6 }, NORTH = { x: -27, z: -37, r: 11.4 };
export const BRIDGE = { x: 4, z: 9.4, half: 6.2, w: 1.7 };
export const PAVILION = { x: -11, z: 0, r: 4.1, y: 0.95 };
export const DECK = { x0: -8.6, x1: -2.6, z: -3.4, half: 1.05, y: 0.95 };
export function bridgeY(z: number) { const s = (z - BRIDGE.z) / BRIDGE.half; return 1.42 + 1.45 * Math.cos((clamp(s, -1, 1) * Math.PI) / 2) ** 1.3; }
/** 祭坛、桥、水榭与栈道所占之处：不长草，不落石 */
export const inStructure = (x: number, z: number) => Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r + 0.3 || (Math.abs(x - BRIDGE.x) < BRIDGE.w + 0.4 && Math.abs(z - BRIDGE.z) < BRIDGE.half) || Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r + 0.3 || (x > DECK.x0 && x < DECK.x1 + 0.3 && Math.abs(z - DECK.z) < DECK.half + 0.2);

/** 大路与岔道 [x, z, y]；牌坊到祭坛一段的高低由石阶自理 */
const T = (main: boolean, ...p: [number, number, number][]): Trail => ({ p, w: main ? 1.5 : 1.1, main });
const TRAILS: Trail[] = [
  T(true, [1.6, 43, 1.5], [2.2, 35, 1.4], [2, 27, 1.35], [3.5, 20, 1.35], [4, 16, 1.4], [4, 3, 1.4], [5, -5, 1.4], [7.2, -11, 1.4], [7.4, -17.4, 4.1], [6.6, -21.5, 4.2]),
  T(true, [2, 29, 1.35], [6, 26.5, 1.35], [14, 24.4, 1.35]),
  T(true, [2, 30, 1.35], [-5, 32.5, 1.5], [-13, 31.5, 1.7], [-21, 27.5, 1.5], [-31, 25, 1.4], [-35.5, 16, 1.4], [-36, 10.2, 1.35]), T(true, [-36, 10.2, 1.35], [-36, -0.4, 1.35]),
  T(true, [-36, -0.4, 1.35], [-34.5, -6, 1.35], [-34, -10.5, 1.4], [-33, -20.5, 4.1], [-27, -37, 4.2]), T(true, [-27, -37, 4.2], [-14, -36.5, 4.2], [-7, -33, 4.2], [-0.8, -30.6, 4.25]),
  T(true, [5.4, -7, 1.4], [13, -8, 1.35], [24, -7, 1.35], [34, -9, 1.35], [37.5, -13, 1.4], [37.5, -23.5, 4.1], [30, -31, 4.2], [21, -32.5, 4.2], [13, -30.4, 4.25]),
  T(false, [-9, 32, 1.6], [-11.5, 36, 1.7], [-14.4, 39.2, 1.7]), T(false, [-14.4, 39.2, 1.7], [-17.6, 43, 4.1], [-19.5, 45.3, 4.1]), T(false, [-8, -0.6, 1.2], [-3, -3.4, 1.2], [4.4, -3.6, 1.4]),
];
/** 幽处，先后即取用的次序 */
const NOOKS: (Nook & { y: number })[] = [
  { x: PAVILION.x, z: PAVILION.z, r: 2, hint: '水榭', y: 1 }, { x: -48.5, z: 17, r: 2.2, hint: '溪头', y: 1.5 }, { x: 32, z: 40, r: 2.3, hint: '桃林深处', y: 1.6 }, { x: -47.5, z: -9.5, r: 2.2, hint: '崖下', y: 1.4 }, { x: 45.8, z: -40.4, r: 2.3, hint: '塔后', y: 4.4 },
  { x: -19.5, z: 45.3, r: 2.4, hint: '望溪台', y: 4.1 }, { x: -3.5, z: -47.5, r: 2.3, hint: '松间', y: 4.4 }, { x: 37.5, z: 21.5, r: 2.2, hint: '芦岸', y: 1.4 },
];
const FINDS: [Spot, number, number][] = [[GLADE, 0.9, 0.44], [MEADOW, 0.35, 0.94], [WEST, -0.85, 0.53], [NORTH, -0.55, -0.84]];
const DISCS: Disc[] = [
  { ...GLADE, y: 1.35, e: 2.6 }, { ...MEADOW, y: 1.35, e: 2.4 }, { ...WEST, y: 1.4, e: 2.6 }, { ...NORTH, y: 4.2, e: 2.8 }, { x: 1.6, z: 43, r: 2.8, y: 1.5, e: 3 },
  ...NOOKS.slice(1).map((k) => ({ x: k.x, z: k.z, r: k.r + 0.5, y: k.y, e: k.hint === '望溪台' ? 1.4 : 2 })), ...FINDS.map(([p, a, b]) => ({ x: p.x + a * (p.r + 1.6), z: p.z + b * (p.r + 1.6), r: 3, y: p === NORTH ? 4.2 : 1.35, e: 2 })), { x: 41.4, z: -35, r: 4.4, y: 4.3, e: 3 }, { x: -55.4, z: 8.4, r: 4, y: 0.3, e: 1.8 },
];
/** 隔开各处的土丘与崖石 */
const KNOLLS = [[-9, 25, 4.6, 3.2], [-16, 20.5, 4, 3.6], [22, 12, 2.6, 2.2], [-15, -24, 5, 3.4], [22, -22, 5, 3.6], [-22, 36, 3.6, 3]].map(([x, z, r, h]) => ({ x, z, r, h }));
/** 自路边 f 绕进幽处 k 的弯径，面向大路的一侧以一弯土丘掩住；g 为绕行的一侧 */
for (const [k, fx, fz, g, lone] of [[1, -35.8, 14, -1, 0], [2, 20, 32.3, 1, 0], [3, -34.7, -5.4, -1, 0], [4, 34.4, -26.6, 1, 1], [6, -9.5, -34.5, -1, 0], [7, 23.6, 20.8, 1, 0]] as const) {
  const n = NOOKS[k], len = Math.hypot(n.x - fx, n.z - fz), dx = (n.x - fx) / len, dz = (n.z - fz) / len, off = (a: number, w: number): [number, number, number] => [fx + dx * a - dz * w * g, fz + dz * a + dx * w * g, lerp(n.y > 3 ? 4.2 : 1.4, n.y, clamp(a / len))], R = n.r + 2.9;
  for (const a of lone ? [0.95, -0.95, -1.7, -2.5, 2.7] : [0, 0.8, -0.8, -1.6, -2.4, 2.6]) { const [x, z] = off(len - Math.cos(a) * R, Math.sin(a) * R); KNOLLS.push({ x, z, r: 2.6, h: 2.7 + (((k * 7 + a * 10) % 3) + 3) % 3 * 0.25 }); } TRAILS.push(T(false, off(0, 0), off(2.8, 4.8), off(len - R * 0.62, 8.2), off(len + 0.6, 6.6), off(len, 0)));
}
const HILLS = { knolls: KNOLLS, q: 0 };
/** 摆件 [元件, x, z, 朝向所看之处, 倍数] */
const ITEMS: [string, number, number, number, number, number][] = [
  ['pagoda', 41.4, -35, 34, -26, 1.3], ['waterfall', -55.4, 8.4, -44, 8, 1.1], ['thatch', -28.6, 38.4, -31, 25, 1], ['stele', -7.5, -29.6, -7, -33, 1], ['stonelamp2', -30.6, -22, -33, -22, 1], ['stonelamp2', 33.4, -20, 36, -20, 1], ['stele', -0.6, 33, 2, 31, 1], 
  ...([[-7.6, 34.6, -7, 32], [-24, 28.6, -24, 26.5], [-38.2, 13, -36, 13], [-33.6, -3, -36, -3], [-30.4, -15, -33.6, -15], [-17, -34.2, -17, -36.6], [11.6, -10.4, 12, -8], [34.8, -6.9, 34, -10], [39.4, -18, 37, -18], [25, -33.9, 25, -31.8], [17.6, 35.4, 19, 33], [4.6, 39.5, 2, 39.5]] as const).map(([x, z, a, b]): [string, number, number, number, number, number] => ['post', x, z, a, b, 1]),
];
/** 沿路的高低；石阶所在的一段除外 */
const inStairs = (x: number, z: number) => x > 3 && x < 12 && z < -9.5 && z > -19;

export function homeH(x: number, z: number) {
  const pd = lane(x, z), onPath = 1 - smooth(1.6, 4.5, pd.d), stair = inStairs(x, z) || pd.i === 0, rr = Math.hypot(x, z * 1.02);
  let h = 1.05 + 0.9 * fbm(x * 0.09, 0, z * 0.09, 3) * (1 - onPath * 0.7);
  // 北侧台地：石阶处是缓坡，其余是陡崖
  const main = pd.i === 0 ? onPath : 0, edge = -13.6 - 2.2 * smooth(20, 46, Math.abs(x)) + (fbm(x * 0.18, 3, 0, 3) - 0.5) * 5 * (1 - main), w = lerp(0.7, 2.6, main); h += 2.7 * smooth(edge + w, edge - w, z);
  // 丘陵起伏，外缘是陡峭的山
  h += smooth(24, 46, rr) * smooth(3, 11, pd.d) * (0.4 + 5.2 * smooth(0.42, 0.72, fbm(x * 0.045, 8, z * 0.045, 4)));
  const e = rr - 55 - 8 * smooth(38, 48, z) * smooth(24, 10, Math.abs(x - 1.6)) + (fbm(x * 0.05, 5, z * 0.05, 3) - 0.5) * 8, b = Math.max(Math.min(e, pd.c - 3.5), Math.min(e, (-60 - x) * 1.6)); if (b > 0) h += (10 + 8 * fbm(x * 0.045, 11, z * 0.045, 3)) * (0.3 * smooth(0, 11, b) + 0.7 * smooth(2.5, 5, b)) + smooth(12, 30, b) * 6 * (fbm(x * 0.05, 14, z * 0.05, 3) - 0.35);
  h += mound(HILLS, x, z);
  if (!stair && pd.d < 4.2) h = lerp(h, pd.y, 1 - smooth(1.6, 4.2, pd.d));
  h = lerp(4.25, h, smooth(ALTAR.r, ALTAR.r + 3, Math.hypot(x - ALTAR.x, z - ALTAR.z)));
  for (const d of DISCS) { const L = Math.hypot(x - d.x, z - d.z); if (L < d.r + d.e) h = lerp(d.y, h, smooth(d.r, d.r + d.e, L)); }
  // 河道
  const d = Math.abs(z - riverZ(x)) - riverW(x) + (fbm(x * 0.35, 1, z * 0.35, 2) - 0.5) * 1.4; return lerp(-1.9, h, Math.max(smooth(-2.6, 1.9, d), smooth(-52, -56.5, x))); // 溪自西岸飞瀑下发源
}
const L0 = { d: 0, y: 0, i: 0, c: 0 };
/** 最近一段路：距离、高、哪一条；c 则连同各场地一起算的净距 */
function lane(x: number, z: number) {
  let b = 1e9, y = 0, n = 0; for (let k = 0; k < TRAILS.length; k++) { const p = TRAILS[k].p; for (let i = 0; i < p.length - 1; i++) { const [ax, az, ay] = p[i], [bx, bz, by] = p[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)), d = Math.sqrt((x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2); if (d < b) { b = d; y = lerp(ay, by, t); n = k; } } }
  let c = b - 1.5; for (const s of DISCS) c = Math.min(c, Math.hypot(x - s.x, z - s.z) - s.r); L0.d = b; L0.y = y; L0.i = n; L0.c = c; return L0;
}
/** 桥、坛面、水榭与栈道的踏面；不在其上则为 -99 */
export function homeDeck(x: number, z: number) {
  if (Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r - 0.1) return 4.37; let h = -99;
  if (Math.abs(x - BRIDGE.x) < BRIDGE.w && Math.abs(z - BRIDGE.z) < BRIDGE.half) h = bridgeY(z);
  if (Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r) h = Math.max(h, PAVILION.y); if (x > DECK.x0 && x < DECK.x1 && Math.abs(z - DECK.z) < DECK.half) h = Math.max(h, DECK.y); return h;
}

export function homeSite(o: Order, want: { boss?: boolean }[], nk: number): Site {
  const n = want.length, pool = [GLADE, ...[[], [], [NORTH], [MEADOW, NORTH], [WEST, MEADOW, NORTH]][n]], bi = want.findIndex((c, i) => c.boss && i > 0); if (bi > 0) [pool[bi], pool[n - 1]] = [pool[n - 1], pool[bi]];
  const camps = pool.map((p, i): Camp => { const f = FINDS.find((v) => v[0] === p)!, r = want[i].boss ? Math.max(11.2, p.r) : p === NORTH ? 10 : p.r; return { x: p.x, z: p.z, r, find: { x: p.x + f[1] * (r + 1), z: p.z + f[2] * (r + 1), r: 2.6 } }; });
  const S = { x: 1.6, z: 43, r: 2.6, yaw: 0 }, C = { x: 6, z: -27 }, gates = (o.gates === 1 ? [[6, -33.6]] : [[1.7, -30.6], [6, -33.6], [10.3, -30.6]]).map(([x, z]) => ({ x, z, yaw: facing({ x, z }, C) })); S.yaw = facing(S, { x: 3, z: 22 });
  const s: Site = {
    seed: o.seed, realm: 0, look: 'peach', name: '招摇山麓', half: 70, start: S, camps, nooks: NOOKS.slice(0, nk).map(({ x, z, r, hint }) => ({ x, z, r, hint })), spots: [], gates, field: camps[0], find: camps[0].find, bone: 'home', q: 0, ring: 40, fwd: [0, -1], relief: { step: false, fall: false, w: 13, wi: 9, rise: 8, mi: [2, 6], mo: [10, 16], crag: 0.1, rough: 6, roll: 2, warp: 0, edge: 2.7 },
    hot: false, ice: false, wet: true, grounds: [...pool.map((p, i) => ({ x: p.x, z: p.z, r: camps[i].r, y: 1.35 })), ...[GLADE, MEADOW, WEST, NORTH].filter((p) => !pool.includes(p)).map((p) => ({ ...p, y: 1.35 })), ...camps.map((c) => ({ ...c.find, y: 1.35 })), { x: S.x, z: S.z, r: 2.6, y: 1.5 }, { ...ALTAR, y: 4.25 }, ...NOOKS],
    discs: DISCS, trails: TRAILS, spans: [{ ax: -36, az: 10.2, bx: -36, bz: -0.4, ya: 1.35, yb: 1.35, rise: 0.35, w: 1.5, kind: 'plank' }], pads: [], stairs: [{ ax: -14.8, az: 39.6, bx: -17.7, bz: 43.1, ya: 1.7, yb: 4.1, w: 1.3 }], pools: [], knolls: KNOLLS, groves: [{ x: 32, z: 40, r: 5.6 }, { x: -3.5, z: -47.5, r: 5.6 }], river: null, items: [], sown: [], blocks: gates.flatMap(jambs), grown: false,
  };
  for (const [id, x, z, a, b, sc] of ITEMS) { const rot = facing({ x, z }, { x: a, z: b }), k = KIT[id], c = Math.cos(rot), m = Math.sin(rot); s.items.push({ id, x, z, rot, s: sc }); for (const [bx, bz, br] of k.solid) s.blocks.push([x + (bx * c + bz * m) * sc, z + (bz * c - bx * m) * sc, br * sc]); if (id === 'thatch') s.pads.push({ x, z, r: 2.7, y: 1.6, kind: 'floor' }); }
  s.spots = marks(s); return s;
}
