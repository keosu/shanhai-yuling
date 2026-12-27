import { clamp, fbm, lerp, noise3, rng } from '../core/noise';
import { homeSite } from './home';
import { BEACON, HINT, KIOSK, KIT, LOOKS, TAIL, type Bone, type NookKind } from './looks';

export interface Spot { x: number; z: number; r: number }
export interface Gate { x: number; z: number; yaw: number }
/** 一处战场，find 为战后放宝物之处 */
export interface Camp extends Spot { find: Spot }
/** 一处幽处，hint 为地名 */
export interface Nook extends Spot { hint: string }
export interface Mark { x: number; z: number; name: string; kind: 'start' | 'camp' | 'nook' | 'gate' }
/** 平整的台面。e 为边缘过渡宽 */
export interface Disc extends Spot { y: number; e: number }
export interface Span { ax: number; az: number; bx: number; bz: number; w: number; ya: number; yb: number; rise: number; kind: 'stone' | 'plank' | 'rope' }
export interface Pad extends Spot { y: number; kind: 'dais' | 'deck' | 'floor' }
export interface Item { id: string; x: number; z: number; rot: number; s: number }
export interface Sown { k: string; v: number; x: number; z: number; s: number; rot: number; far: boolean }
/** 一段路：折线 [x, z, y]，w 为半宽；main 为大路，否则是岔道 */
export interface Trail { p: [number, number, number][]; w: number; main: boolean }
/** 地势的脾性。w、wi 为外侧与内侧的平野宽，mo、mi 为外山与内丘的高低，crag 为内丘陡坎的成分，fall 则以深渊收边 */
export interface Relief { step: boolean; fall: boolean; w: number; wi: number; rise: number; mi: [number, number]; mo: [number, number]; crag: number; rough: number; roll: number; warp: number; edge: number }
export interface Site {
  seed: number; realm: number; look: string; name: string;
  /** 可走范围的半边长 */ half: number;
  start: Spot & { yaw: number }; camps: Camp[]; nooks: Nook[]; spots: Mark[]; /** 一扇或三扇 */ gates: Gate[];
  /** 当前战场与其宝物处，由游戏改写；地形与行走一概不读 */
  field: Spot; find: Spot;
  // 以下供场景搭建用
  bone: Bone; q: number; ring: number; fwd: [number, number]; relief: Relief;
  /** 不可涉的水(熔岩);可踏的水(冰);有无水面 */ hot: boolean; ice: boolean; wet: boolean;
  grounds: (Spot & { y: number })[]; discs: Disc[]; trails: Trail[]; spans: Span[]; pads: Pad[]; stairs: Omit<Span, 'rise' | 'kind'>[];
  /** 潭与渊。ri 为池心洲的半径 */ pools: (Spot & { ri?: number })[]; knolls: (Spot & { h: number })[]; groves: Spot[];
  /** 水道中线 [x, z, 半宽] */ river: { p: [number, number, number][] } | null;
  items: Item[]; sown: Sown[]; blocks: [number, number, number][]; /** 草木是否已铺 */ grown: boolean;
}
export type P2 = [number, number];
export type XZ = { x: number; z: number };
const dir = (a: number): P2 => [Math.sin(a), -Math.cos(a)], PI = Math.PI;
const at = (p: XZ, d: P2, k: number, side = 0) => ({ x: p.x + d[0] * k - d[1] * side, z: p.z + d[1] * k + d[0] * side });
export const facing = (a: XZ, b: XZ) => Math.atan2(b.x - a.x, b.z - a.z), dist = (a: XZ, b: XZ) => Math.hypot(a.x - b.x, a.z - b.z);
const unit = (a: XZ, b: XZ): P2 => { const l = dist(a, b) || 1; return [(b.x - a.x) / l, (b.z - a.z) / l]; };
export const segDist = (x: number, z: number, ax: number, az: number, bx: number, bz: number) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz + 1e-9)); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
export const lineDist = (p: XZ, l: readonly (readonly number[])[]) => { let d = 1e9; for (let i = 0; i < l.length - 1; i++) d = Math.min(d, segDist(p.x, p.z, l[i][0], l[i][1], l[i + 1][0], l[i + 1][1])); return d; };
const str = (s: string) => [...s].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
const WAY = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'], compass = (x: number, z: number) => WAY[(Math.round(Math.atan2(x, -z) / (PI / 4)) + 8) % 8];
const PLACE: Record<Bone, string> = { home: '坪', creek: '坪', terrace: '台', gorge: '谷', isle: '洲', float: '屿', cave: '窟', ring: '坛', ridge: '峰' };

/** 浮岛边缘半径 */
export const rimOf = (d: { x: number; r: number }, a: number, q: number) => d.r * (0.95 + 0.2 * fbm(Math.cos(a) * 1.6 + q + d.x, 3, Math.sin(a) * 1.6, 3));
/** 起伏曲线：t 为 0–1 */
export const spanY = (s: Span, t: number) => lerp(s.ya, s.yb, t) + s.rise * Math.sin(clamp(t) * PI) ** (s.rise > 0 ? 1.25 : 1);
/** 门框两侧立柱的占地 */
export const jambs = (g: Gate) => [-1, 1].map((k): [number, number, number] => [g.x + Math.cos(g.yaw) * 1.95 * k, g.z - Math.sin(g.yaw) * 1.95 * k, 0.5]);

const RELIEF: Record<Bone, Relief> = {
  home: { step: false, fall: false, w: 13, wi: 9, rise: 8, mi: [2, 6], mo: [10, 16], crag: 0.1, rough: 6, roll: 2.4, warp: 0, edge: 2.7 },
  creek: { step: false, fall: false, w: 13, wi: 8.5, rise: 8, mi: [3, 7], mo: [10, 16], crag: 0.1, rough: 6, roll: 2.4, warp: 0, edge: 2.7 },
  terrace: { step: true, fall: false, w: 12, wi: 9, rise: 8, mi: [2.5, 6], mo: [10, 16], crag: 0.25, rough: 6, roll: 1.6, warp: 7, edge: 2.6 },
  gorge: { step: false, fall: false, w: 7.5, wi: 6.5, rise: 7, mi: [8, 14], mo: [12, 18], crag: 0.7, rough: 5, roll: 1, warp: 0, edge: 2.4 },
  cave: { step: false, fall: false, w: 6.5, wi: 5.5, rise: 7, mi: [9, 16], mo: [13, 19], crag: 0.6, rough: 6, roll: 1, warp: 0, edge: 2.4 },
  ring: { step: true, fall: false, w: 13, wi: 10, rise: 9, mi: [2.5, 6], mo: [9, 14], crag: 0.2, rough: 6, roll: 1.8, warp: 6, edge: 2.6 },
  ridge: { step: false, fall: true, w: 3.4, wi: 3.4, rise: 6, mi: [0, 0], mo: [0, 0], crag: 0, rough: 5, roll: 0.8, warp: 0, edge: 1.9 },
  isle: { step: false, fall: false, w: 5, wi: 5, rise: 6, mi: [0, 0], mo: [0, 0], crag: 0, rough: 4, roll: 0, warp: 0, edge: 2 }, float: { step: false, fall: true, w: 5, wi: 5, rise: 6, mi: [0, 0], mo: [0, 0], crag: 0, rough: 4, roll: 0, warp: 0, edge: 2 },
};
/** 可以走进去的亭榭，地面比四周高一阶 */
const FLOOR: Record<string, number> = { pavilion: 3.95, pavilionink: 3.95, kiosk: 3.95, kioskink: 3.95, thatch: 2.7, bamboohut: 3.1, hut: 3.1, waterhouse: 3.4, bell: 2.3 };
/** 跨在路上的门楼：中间能走 */
const GATEWAY = new Set(['redwall', 'icearch', 'brokenarch', 'ringgate', 'ribs']);

export interface Order { seed: number; realm: number; look: string; kind?: string; camps?: { boss?: boolean }[]; nooks?: number; gates?: 1 | 3 }
/** 生成一方天地：路网成环，战场散在环上，幽处藏在岔道尽头。草木与高度网格在载入时另行铺排 */
export function makeSite(o: Order): Site {
  const want = o.camps?.length ? o.camps.slice(0, 4) : [{ boss: o.kind === 'boss' }], nk = Math.min(8, o.nooks ?? 0), look = LOOKS[o.look] ? o.look : 'peach'; if (o.realm === 0 && look === 'peach') return homeSite(o, want, nk);
  let best: { s: Site; bare: number } | null = null; for (let k = 0; k < 4 && (!best || best.bare > 0); k++) { const p = plan(o.seed, o.realm, look, want, nk, o.gates ?? 3, k); if (!best || p.bare < best.bare) best = p; } return best!.s; // 幽处挤不下时另起一稿
}
/** 从大路上看不真切的幽处有几处：视线碰上土丘或大件就算挡住，粗算即可 */
function veiled(s: Site) {
  const bulk = s.items.filter((i) => KIT[i.id].solid.length < 2 && KIT[i.id].r * i.s > 2).map((i) => ({ x: i.x, z: i.z, r: KIT[i.id].r * i.s * 0.62, h: 9 })), wall = [...s.knolls.map((k) => ({ x: k.x, z: k.z, r: k.r * 0.62, h: k.h * 0.9 })), ...bulk]; let n = 0;
  for (const k of s.nooks) {
    const y = s.grounds.find((g) => dist(g, k) < 0.1)?.y ?? 1.25, near = wall.filter((w) => dist(w, k) < 12 && dist(w, k) > 1); let all = 0, open = 0;
    for (const t of s.trails) if (t.main) for (let i = 1; i < t.p.length; i++) { const a = t.p[i - 1], b = t.p[i], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, l = Math.hypot(x - k.x, z - k.z), w = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 34) continue; all += w; const e = (a[2] + b[2]) / 2 + 1.7; if (!near.some((m) => { const u = clamp(((m.x - k.x) * (x - k.x) + (m.z - k.z) * (z - k.z)) / (l * l)); return Math.hypot(k.x + (x - k.x) * u - m.x, k.z + (z - k.z) * u - m.z) < m.r && lerp(y + 0.7, e, u) < y + m.h; })) open += w; }
    if (open < all * 0.32) n++;
  }
  return n;
}
function plan(seed: number, realm: number, look: string, want: { boss?: boolean }[], nk: number, doors: 1 | 3, draft: number): { s: Site; bare: number } {
  const n = want.length, L = LOOKS[look]; let bare = 0;
  const root = Math.imul(seed + 1, 2654435761) ^ str(look) ^ (realm * 977), r = rng(root ^ (draft * 104729)), pick = <T>(a: T[]) => a[Math.floor(r() * a.length)], sgn = () => (r() < 0.5 ? -1 : 1);
  r(); const bone = L.bones[Math.floor(rng(root)() * L.bones.length)], /* 换稿不换骨架 */ q = Math.floor(r() * 900) + 0.37, mir = sgn(), a0 = (r() - 0.5) * 0.8, isl = bone === 'isle', flo = bone === 'float', sea = isl || flo;
  const drop = (look === 'summit' || look === 'void') && (bone === 'ring' || bone === 'terrace'), relief = drop ? { ...RELIEF[bone], fall: true, w: 7.5, wi: 7.5, edge: 2.2 } : RELIEF[bone], { step } = relief, liquid = L.pal.water.kind !== 'none';
  // ---------- 环路：以地图中心为圆心，起点在南 ----------
  const mean = [0, 26, 37, 42, 46][n] + (sea ? 3 : 0), p1 = r() * 6.28, p2 = r() * 6.28, bumps: P2[] = [], O: XZ = { x: 0, z: 0 };
  const rad = (t: number) => { let v = mean * (1 + 0.07 * Math.sin(2 * t + p1) + 0.045 * Math.sin(3 * t + p2)); for (const [b, k] of bumps) { const d = Math.atan2(Math.sin(t - b), Math.cos(t - b)); v += k * Math.exp(-((d / 0.32) ** 2)); } return v; };
  const U = (t: number): P2 => dir(a0 + PI + mir * t), P = (t: number, d = rad(t)) => at(O, U(t), d), tan = (t: number): P2 => unit(P(t - 0.02), P(t + 0.02)), D0 = dir(a0);
  /** 某点在环上的方位 */
  const around = (p: XZ) => { const u = U(0), v = U(PI / 2); return Math.atan2(p.x * v[0] + p.z * v[1], p.x * u[0] + p.z * u[1]); };
  const lev = (t: number) => { const v = (1 - Math.cos(t)) / 2; return { creek: 1.25 + 2.3 * v ** 1.2, terrace: 1.25 + 2.1 * Math.round(v * (n > 2 ? 3 : 2)), ring: 1.25 + (v > 0.55 ? 2 : 0), gorge: 3 + 2.4 * v, cave: 1.25 + 2.2 * v, ridge: 4 + 4.5 * v, isle: 1.25, float: 2 + 5 * v, home: 1.25 }[bone]; };
  const s: Site = {
    seed, realm, look, name: pick(L.names) + pick(TAIL[bone]), half: 60, start: { x: 0, z: 0, r: 2.6, yaw: 0 }, camps: [], nooks: [], spots: [], gates: [], field: { x: 0, z: 0, r: 9 }, find: { x: 0, z: 0, r: 2.6 },
    bone, q, ring: mean, fwd: D0, relief, hot: L.pal.water.kind === 'lava', ice: L.pal.water.kind === 'ice', wet: false, grounds: [], discs: [], trails: [], spans: [], pads: [], stairs: [], pools: [], knolls: [], groves: [], river: null, items: [], sown: [], blocks: [], grown: false,
  };
  const disc = (p: XZ, rr: number, y: number, e = 2.6) => { s.discs.push({ x: p.x, z: p.z, r: rr, y, e }); }, open = (p: XZ, rr: number, y: number) => { s.grounds.push({ x: p.x, z: p.z, r: rr, y }); };
  const span = (a: XZ, b: XZ, ya: number, yb: number, rise: number, w = 1.5, k = L.span) => { s.spans.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, ya, yb, rise, w, kind: k }); };
  const taken: [number, number, number][] = [], clash = (p: XZ, rr: number) => taken.some(([a, b, c]) => Math.hypot(a - p.x, b - p.z) < c + rr);
  const put = (id: string, p: XZ, rot: number, sc = 1) => {
    const k = KIT[id]; s.items.push({ id, x: p.x, z: p.z, rot, s: sc }); taken.push([p.x, p.z, k.r * sc]); const c = Math.cos(rot), m = Math.sin(rot);
    for (const [bx, bz, br] of k.solid) s.blocks.push([p.x + (bx * c + bz * m) * sc, p.z + (bz * c - bx * m) * sc, br * sc]); if (FLOOR[id]) s.pads.push({ x: p.x, z: p.z, r: FLOOR[id] * sc, y: 0, kind: 'floor' });
  };
  /** 沿折线铺一段路：两端各留 ra、rb 的平地，其间匀升；台地上落差大的改作石阶 */
  const road = (l: XZ[], ya: number, yb: number, ra = 1, rb = 1, main = true) => {
    const cum = [0]; for (let i = 1; i < l.length; i++) cum.push(cum[i - 1] + dist(l[i - 1], l[i])); const T = cum[l.length - 1], w = main ? 1.5 : 1.1, dy = yb - ya, room = T - ra - rb - 1;
    const on = (d: number) => { let i = 1; while (i < l.length - 1 && cum[i] < d) i++; const k = clamp((d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1)); return { x: lerp(l[i - 1].x, l[i].x, k), z: lerp(l[i - 1].z, l[i].z, k) }; }, p: Trail['p'] = [];
    if (step && Math.abs(dy) > 0.9 && room > Math.abs(dy) * 1.9) {
      const run = Math.min(Math.abs(dy) * 2.6, room), m = ra + 0.5 + room * (0.35 + 0.3 * r()), d0 = clamp(m - run / 2, ra + 0.3, T - rb - 0.3 - run), a = on(d0), b = on(d0 + run); l.forEach((v, i) => { if (cum[i] < d0 - 0.4) p.push([v.x, v.z, ya]); }); p.push([a.x, a.z, ya], [b.x, b.z, yb]); l.forEach((v, i) => { if (cum[i] > d0 + run + 0.4) p.push([v.x, v.z, yb]); });
      const [lo, hi, y0, y1] = dy > 0 ? [a, b, ya, yb] : [b, a, yb, ya]; s.stairs.push({ ax: lo.x, az: lo.z, bx: hi.x, bz: hi.z, ya: y0, yb: y1, w: w + 0.2 });
    } else { const ends = [ra, T - rb].filter((d) => d > 0.3 && d < T - 0.3 && !cum.some((c) => Math.abs(c - d) < 0.3)), all = [...l.map((v, i) => [cum[i], v] as const), ...ends.map((d) => [d, on(d)] as const)].sort((a, b) => a[0] - b[0]); for (const [d, v] of all) p.push([v.x, v.z, lerp(ya, yb, clamp((d - ra) / Math.max(1, T - ra - rb)))]); }
    s.trails.push({ p, w, main });
  };
  // ---------- 各处战场在环上的方位 ----------
  const far = 2.95 + r() * 0.3, flip = r() < 0.5, [rest, hubT] = ({ 1: [[], 3.25], 2: [[far], -(2.05 + r() * 0.25)], 3: flip ? [[-1.35, far], -2.35] : [[1.75, far + 0.15], -2.1], 4: flip ? [[-1.15, 1.75, far + 0.1], -2.2] : [[1.6, -1.2, 2.75], 3.75] } as Record<number, [number[], number]>)[n];
  const spotR = want.map((c) => (c.boss ? 11.2 : 9.4) + r() * 0.4), th = [0, ...rest.map((t) => t + (r() - 0.5) * 0.12)], bi = want.findIndex((c, i) => c.boss && i > 0); if (bi > 0) [th[bi], th[n - 1]] = [th[n - 1], th[bi]];
  for (let i = 1; i < n; i++) bumps.push([th[i], (r() - 0.4) * 5]);
  { const lead = sea ? 27 : 21.2; let t = 0, d = 0; while (d < lead) { const a = P(t); t += 0.01; d += dist(a, P(t)); } th[0] = t; }
  const wrap = (t: number) => ((t % 6.2832) + 6.2832) % 6.2832, hub = wrap(hubT), gap = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  const occ: P2[] = [[0, 4], ...th.map((t, i): P2 => [t, spotR[i] + 1.5]), [hub, 8]];
  /** 在环上找一段 2·half 长的空当，合意度最高者得 */
  const slot = (half: number, like: (t: number) => number) => { let best = -1e9, bt = NaN; for (let i = 0; i < 126; i++) { const t = i * 0.05, R = rad(t), room = Math.min(...occ.map(([a, h]) => gap(t, a) * R - h - half)); if (room < 0) continue; const v = like(t) + Math.min(room, 6) * 0.03 + r() * 0.12; if (v > best) { best = v; bt = t; } } if (!Number.isNaN(bt)) occ.push([bt, half]); return bt; };
  const camp = (p: XZ, i: number, y: number, out: P2) => {
    const R = spotR[i], a = Math.atan2(out[0], -out[1]) + (r() - 0.5) * 0.7 + (sea || r() < 0.72 ? 0 : PI), f = at(p, dir(a), sea ? R + 0.3 : R + 1.4); s.camps[i] = { x: p.x, z: p.z, r: R, find: { ...f, r: 2.6 } }; open(p, R, y); open(f, 2.6, y); if (!sea) { disc(p, R + 0.3, y, 2.8); disc(f, 2.5, y, 2.4); }
    if (bone === 'ring') s.pads.push({ x: p.x, z: p.z, r: R + 0.5, y: y + 0.24, kind: 'dais' });
  };
  const gates = (N: XZ, y: number, out: P2) => {
    const a = Math.atan2(out[0], -out[1]); s.gates = (doors === 1 ? [0] : [-0.62, 0, 0.62]).map((k) => { const p = at(N, dir(a + k), 8.7); return { ...p, yaw: facing(p, N) }; }); open(N, 3, y); if (!sea) disc(N, 3.2, y);
    const h = at(N, out, 3.6); s.trails.push({ p: [[N.x, N.z, y], [h.x, h.z, y]], w: 1.5, main: true }); for (const g of s.gates) { open(g, 2.6, y); if (!sea) disc(g, 2.5, y); s.trails.push({ p: [[h.x, h.z, y], [g.x, g.z, y]], w: 1.3, main: true }); s.blocks.push(...jambs(g)); } taken.push([N.x, N.z, 4], ...s.gates.map((g): [number, number, number] => [g.x, g.z, 2.6]));
  };
  // ---------- 中央的地标：塔、瀑、巨舟，自起点便望得见 ----------
  const [bid, bs] = pick(BEACON[look]), plaza = KIT[bid].r * bs + 2.7, yO = { creek: 3.1, terrace: 1.25 + 2.1 * (n > 2 ? 2 : 1), ring: 1.6, gorge: 4.4, cave: 2.4, ridge: 7.5, isle: 1.9, float: 6, home: 0 }[bone];
  const beacon = (to: XZ) => { put(bid, O, facing(O, to) + (bid === 'ship' ? 1.2 * mir : 0), bs); open(O, plaza, yO); };
  const major = [...new Set(L.major)].filter((m) => m !== bid), mark = major.filter((m) => !GATEWAY.has(m) && m !== 'boat'), door = L.major.find((m) => GATEWAY.has(m));
  /** 各处可岔出小径的路边点 */
  const forks: { x: number; z: number; y: number; d: P2 }[] = [];
  const nook = (p: XZ, rr: number, y: number, kind: NookKind, e = 2) => { const used = new Set(s.nooks.map((k) => k.hint)), pool = [...(HINT[look]?.[kind] ?? []), ...HINT.any[kind]!].filter((h) => !used.has(h)); s.nooks.push({ x: p.x, z: p.z, r: rr, hint: pool.length ? pool[Math.floor(r() * Math.min(2, pool.length))] : `${compass(p.x, p.z)}角` }); open(p, rr + 0.2, y); if (!sea) disc(p, rr + 0.4, y, e); };

  if (sea) isles(); else land();
  // ---------- 灯与石：桥头、岔口、战场口 ----------
  const near = (p: XZ, l: { ax: number; az: number; bx: number; bz: number; w: number }[], m: number) => l.some((k) => segDist(p.x, p.z, k.ax, k.az, k.bx, k.bz) < k.w + m);
  const spare = (p: XZ) => !clash(p, 0.35) && s.trails.every((t) => lineDist(p, t.p) > t.w + 0.45) && s.camps.every((c) => dist(c, p) > c.r + 0.5 && dist(c.find, p) > 2.4) && s.nooks.every((k) => dist(k, p) > k.r + 0.3) && !near(p, s.spans, 0.3) && !near(p, s.stairs, 0.9) && s.pools.every((k) => { const d = dist(k, p); return d > k.r + 0.6 || (!!k.ri && d < k.ri - 0.4); }) && (!s.river || lineDist(p, s.river.p) > 4.6) && s.knolls.every((k) => dist(k, p) > k.r * 1.2) && (!sea || s.discs.some((d) => dist(d, p) < d.r - 0.6));
  { let d = 9, side = 1; for (const t of s.trails) if (t.main) for (let i = 0; i < t.p.length - 1; i++) { const a = { x: t.p[i][0], z: t.p[i][1] }, b = { x: t.p[i + 1][0], z: t.p[i + 1][1] }, l = dist(a, b), u = unit(a, b); for (let k = 0; k < l; k += 0.7) { d += 0.7; if (d < 13) continue; const p = at(a, u, k, side * 2.25); if (spare(p) && s.items.every((v) => v.id !== L.lamp || dist(v, p) > 9)) { put(L.lamp, p, facing(p, at(a, u, k))); d = 0; side = -side; } } } }
  if (L.rim) for (const c of s.camps) for (let i = 0; i < 9; i++) { const p = at(c, dir(a0 + ((i + 0.5) / 9) * 6.2832), c.r + 1.15); if (spare(p)) put(L.rim, p, facing(p, c), 0.85 + r() * 0.3); }
  { const f = [...forks]; let left = 3 + n; while (left && f.length) { const k = f.splice(Math.floor(r() * f.length), 1)[0], id = pick(L.minor), R = KIT[id].r; if (id === 'boat' || R > (relief.fall ? 1.2 : 1.6)) continue; const p = at(k, [-k.d[1], k.d[0]], sgn() * (2.2 + R)); if (clash(p, R + 0.4) || !spare(p)) continue; put(id, p, facing(p, k)); left--; } }
  // ---------- 收尾 ----------
  if (sea) s.half = Math.min(86, Math.ceil(Math.max(...s.discs.map((d) => Math.hypot(d.x, d.z) + d.r)) + (isl ? 11 : 6)));
  else { let e = 0; const m = relief.w + (relief.fall ? 5 : 6), reach = (x: number, z: number, k: number) => { e = Math.max(e, Math.abs(x) + k, Math.abs(z) + k); }; for (const g of s.grounds) reach(g.x, g.z, g.r + m); for (const t of s.trails) for (const [x, z] of t.p) reach(x, z, t.w + m); for (const d of s.discs) reach(d.x, d.z, d.r + 2); s.half = Math.ceil(clamp(e, 48, 90)); }
  s.wet = liquid && !relief.fall && (isl || !!s.river || s.pools.length > 0); s.field = s.camps[0]; s.find = s.camps[0].find;
  for (const p of s.pads) if (p.kind === 'floor') { const i = s.items.find((k) => k.x === p.x && k.z === p.z)!; p.y = (s.discs.find((k) => dist(k, p) < 0.1)?.y ?? 1.25) + 0.3 * i.s; }
  s.spots = marks(s); return { s, bare: Math.max(0, bare - Math.floor(nk / 4)) + Math.max(0, Math.ceil(nk / 2) - veiled(s)) };

  // ==================== 连成一片的地：溪谷、台地、峡谷、洞府、环坛、山脊 ====================
  function land() {
    const J = P(0), S = at(J, D0, -7.4), y0 = lev(0); s.start = { ...S, r: 2.6, yaw: facing(S, J) }; open(S, 2.6, y0); open(at(S, D0, -8), relief.fall ? 1 : 6.5, y0); disc(S, 2.6, y0); road([S, J], y0, y0);
    type Joint = { t: number; p: XZ; y: number; r: number; k: 'n' | 'a' | 'b' }; const js: Joint[] = [{ t: 0, p: J, y: y0, r: 1.5, k: 'n' }];
    want.forEach((_, i) => { const t = wrap(th[i]), y = lev(t) + (bone === 'ridge' ? (r() - 0.5) * 2.4 : bone === 'creek' || bone === 'cave' ? r() * 0.7 : 0), p = P(t); camp(p, i, y, U(t)); js.push({ t, p, y, r: spotR[i] + 0.4, k: 'n' }); });
    { const p = P(hub), y = lev(hub); gates(p, y, U(hub)); js.push({ t: hub, p, y, r: 3.4, k: 'n' }); }
    beacon(J); disc(O, plaza + 0.2, yO, 3.2); const e0 = at(O, D0, -(plaza - 1)), gorge = bone === 'gorge', wade = bone === 'creek' || gorge;
    // 河：两过环路，一过中轴
    const w0 = gorge ? 2.5 + r() * 0.4 : 2.1 + r() * 0.4, hb = w0 + (gorge ? 1.5 : 2.3), kind = L.span === (gorge ? 'stone' : 'rope') ? 'plank' : L.span, arch = kind === 'stone' ? 1.15 : gorge ? -0.12 : 0.3;
    const cross = (a: XZ, b: XZ, y: number) => { s.trails.push({ p: [[a.x, a.z, y], [b.x, b.z, y]], w: 1.5, main: true }); span(a, b, y, y, arch, 1.55, kind); };
    let qd = 0; if (wade) {
      const c1 = slot(hb + 2.5, (t) => (t > 0.3 && t < 2.6 ? -Math.abs(t - 1.15) : -9)), c2 = slot(hb + 2.5, (t) => (t > 3.7 && t < 6 ? -Math.abs(t - 5.5) : -9));
      for (const c of [c1, c2]) { const p = P(c), d = tan(c), y = gorge ? lev(c) : 1.4; js.push({ t: c - hb / rad(c), p: at(p, d, -hb), y, r: 1, k: 'a' }, { t: c + hb / rad(c), p: at(p, d, hb), y, r: 1, k: 'b' }); }
      qd = Math.min(plaza + hb + 3, (plaza + 0.5 + rad(0) - 2) / 2); const Q = P(0, qd), d: P2 = [U(0)[1], -U(0)[0]], sd = (P(c1).x - Q.x) * d[0] + (P(c1).z - Q.z) * d[1] > 0 ? 1 : -1, bend = (a: XZ, b: XZ) => at({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 }, unit({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 }, O), 1.5);
      const pts: [XZ, number][] = [[P(c1, rad(c1) + 52), 1.7], [P(c1, rad(c1) + 22), 1.5], [P(c1, rad(c1) + 6), 1], [P(c1, rad(c1) - 5), 1], [bend(P(c1, rad(c1) - 5), at(Q, d, sd * 5)), 1.4], [at(Q, d, sd * 5), 1], [at(Q, d, -sd * 5), 1], [bend(P(c2, rad(c2) - 5), at(Q, d, -sd * 5)), 1.5], [P(c2, rad(c2) - 5), 1], [P(c2, rad(c2) + 6), 1], [P(c2, rad(c2) + 22), 1.6], [P(c2, rad(c2) + 52), 1.9]], p: [number, number, number][] = [];
      for (let i = 0; i < pts.length - 1; i++) { const [a, wa] = pts[i], [b, wb] = pts[i + 1], pa = pts[i - 1]?.[0] ?? a, nb = pts[i + 2]?.[0] ?? b, m = Math.max(2, Math.round(dist(a, b) / 3.2)); for (let k = 0; k < m; k++) { const t = k / m, f = (x0: number, x1: number, x2: number, x3: number) => 0.5 * (2 * x1 + (x2 - x0) * t + (2 * x0 - 5 * x1 + 4 * x2 - x3) * t * t + (3 * x1 - x0 - 3 * x2 + x3) * t * t * t); p.push([f(pa.x, a.x, b.x, nb.x), f(pa.z, a.z, b.z, nb.z), w0 * lerp(wa, wb, t)]); } } const z = pts[pts.length - 1]; p.push([z[0].x, z[0].z, w0 * z[1]]); s.river = { p };
    }
    // 中轴：起点 → 地标 → 远侧
    const s2 = slot(3, (t) => (t > 1.7 && t < 4.6 ? -Math.abs(gap(t, PI) - 0.8) : -4 - gap(t, PI))), T2 = P(s2), y2 = lev(s2); js.push({ t: s2, p: T2, y: y2, r: 1.5, k: 'n' }); const d2 = unit(O, T2), e2 = at(O, d2, plaza - 1), lake = bone === 'ring' && (liquid || drop), lr = plaza + 6.6;
    const wig = (a: XZ, b: XZ, k = 2.2) => { const l = dist(a, b), m = Math.max(1, Math.round(l / 4)), d = unit(a, b), n0 = r() * 90, out: XZ[] = []; for (let i = 0; i <= m; i++) { const t = i / m; out.push(at(a, d, l * t, Math.sin(t * PI) * (noise3(t * l * 0.12 + n0, 1, 0) - 0.5) * 2 * k)); } return out; };
    const pier = (a: XZ, b: XZ, ya: number, yb: number) => { s.trails.push({ p: [[a.x, a.z, ya], [b.x, b.z, yb]], w: 1.5, main: true }); span(a, b, ya, yb, L.span === 'stone' ? 0.8 : 0.1, 1.55, L.span); };
    if (wade) { const Q = P(0, qd), a = at(Q, D0, -hb), b = at(Q, D0, hb), y = gorge ? 3.4 : 1.5; road(wig(J, a, 1), y0, y, 1.5, 1); cross(a, b, y); road([b, e0], y, yO, 0.8, 0.8); }
    else if (lake) { const a = at(O, D0, -(lr + 1.2)); road(wig(J, a, 1.4), y0, y0, 1.5, 1); pier(a, at(O, D0, -(plaza - 0.3)), y0, yO); }
    else road(wig(J, e0, 1.6), y0, yO, 1.5, 0.8);
    if (lake) { const b = at(O, d2, lr + 1.2), y = Math.min(y2, 1.6); s.pools.push({ ...O, r: lr, ri: plaza }); taken.push([O.x, O.z, lr]); pier(at(O, d2, plaza - 0.3), b, yO, y); road(wig(b, T2), y, y2, 1, 1.5); }
    else road(wig(e2, T2), yO, y2, 0.8, 1.5);
    skirt(Math.atan2(e0.z, e0.x), Math.atan2(e2.z, e2.x));
    // 环路
    js.sort((a, b) => a.t - b.t); js.push({ ...js[0], t: js[0].t + 6.2832 }); const nz = r() * 90;
    for (let i = 0; i < js.length - 1; i++) { const A = js[i], B = js[i + 1]; if (A.k === 'a' && B.k === 'b') { cross(A.p, B.p, A.y); continue; } const l = (B.t - A.t) * rad((A.t + B.t) / 2), m = Math.max(1, Math.round(l / 3.6)), pts: XZ[] = [A.p]; for (let k = 1; k < m; k++) { const f = k / m, t = lerp(A.t, B.t, f); pts.push(P(t, rad(t) + Math.sin(f * PI) * (noise3(t * mean * 0.1 + nz, 1, 0) - 0.5) * 5)); } pts.push(B.p); road(pts, A.y, B.y, A.r, B.r); }
    // 路旁的点：岔道由此出
    for (const t of s.trails) if (t.main) for (let i = 0; i < t.p.length - 1; i++) {
      const [ax, az, ay] = t.p[i], [bx, bz, by] = t.p[i + 1], a = { x: ax, z: az }, b = { x: bx, z: bz }, l = dist(a, b), d = unit(a, b);
      for (let k = 0.5; k < l; k += 1.5) { const p = at(a, d, k), by0 = (v: { ax: number; az: number; bx: number; bz: number }) => segDist(p.x, p.z, v.ax, v.az, v.bx, v.bz) < 2.8; if (dist(p, S) < 7 || s.camps.some((c) => dist(c, p) < c.r + 3 || dist(c.find, p) < 5) || dist(p, O) < plaza + 2 || s.gates.some((g) => dist(g, p) < 7) || s.spans.some(by0) || s.stairs.some(by0) || (s.river && lineDist(p, s.river.p) < 6)) continue; forks.push({ ...p, y: lerp(ay, by, k / l), d }); }
    }
    // 跨路的门楼立在中轴上，远远框住地标；另两处地标各守一段环路
    if (door) { const t = s.trails.find((v) => v.main && dist({ x: v.p[0][0], z: v.p[0][1] }, J) < 0.1 && Math.hypot(v.p[v.p.length - 1][0], v.p[v.p.length - 1][1]) < dist(J, O) - 4), u = t?.p.map((v) => ({ x: v[0], z: v[1] })) ?? [], deep = door === 'ribs' ? 7.5 : 5.5; let left = deep; for (let i = 0; i < u.length - 1; i++) { const l = dist(u[i], u[i + 1]); if (left > l) { left -= l; continue; } const g = unit(u[i], u[i + 1]), b = at(u[i], g, left); if (dist(b, u[u.length - 1]) < (door === 'ribs' ? 5.5 : 3)) break; put(door, b, Math.atan2(-g[0], -g[1])); disc(b, KIT[door].r * 0.9, y0, 3); open(b, 2.6, y0); break; } }
    const side = (id: string, sc: number, like: (t: number) => number) => {
      const R = KIT[id].r * sc, t = slot(R + 1, like); if (Number.isNaN(t)) return; const f = forks.filter((k) => gap(around(k), t) < 0.12 && Math.hypot(k.x, k.z) > mean * 0.7)[0], o1 = r() < 0.75 ? 1 : -1; if (!f) return;
      for (const w of [o1, -o1]) { const p = at(f, U(t), w * (R + 2.5)); if (clash(p, R + 1) || s.trails.some((v) => lineDist(p, v.p) < R + v.w + 0.3) || s.camps.some((c) => dist(c, p) < c.r + R + 2.5 || dist(c.find, p) < R + 3.5) || (s.river && lineDist(p, s.river.p) < R + 4)) continue; put(id, p, facing(p, f) + (id === 'ship' ? 1.2 * mir : 0), sc); disc(p, R + 0.3, f.y, relief.fall ? 2.6 : 3.2); return; }
    };
    if (mark.length) { side(mark[0], 1 + r() * 0.2, (t) => -Math.abs(gap(t, th[0]) - 1.3)); if (n > 1) side(mark[mark.length > 1 ? 1 : 0], 1 + r() * 0.25, (t) => -Math.abs(gap(t, hub) - 1)); }
    hideouts();
  }
  /** 绕着中央地标的半圈路 */
  function skirt(a: number, b: number) { const t = Math.atan2(Math.sin(b - a), Math.cos(b - a)), m = Math.max(2, Math.ceil(Math.abs(t) * 3)), R = plaza - (sea ? 0.9 : 1); s.trails.push({ p: Array.from({ length: m + 1 }, (_, i): [number, number, number] => { const v = a + (t * i) / m; return [Math.cos(v) * R, Math.sin(v) * R, yO]; }), w: 1.2, main: true }); }
  /** 幽处：自路旁岔出一条弯径，绕过土丘、巨石或飞瀑才见 */
  function hideouts() {
    const order: NookKind[] = ['fall', 'kiosk', 'knoll', liquid && !relief.fall && bone !== 'gorge' ? 'pond' : 'grove', 'hollow', 'knoll', 'perch', 'grove'], turn = Math.floor(r() * 3), list = Array.from({ length: nk }, (_, i) => order[(i + (nk < 7 ? turn * 2 : 0)) % 8]);
    const bulk = [...new Set([...L.major, ...BEACON[look].map((b) => b[0])])].filter((m) => !GATEWAY.has(m) && KIT[m].r >= 2.3 && KIT[m].r <= 5.7 && !FLOOR[m]), mains = s.trails.filter((t) => t.main);
    for (const plan of list) {
      const kind = plan === 'pond' && !forks.some((f) => f.y < 2.1) ? 'grove' : plan;
      const id = kind === 'fall' ? pick(bulk) : kind === 'kiosk' ? KIOSK[look] : '', kr = kind === 'fall' ? KIT[id].r * 0.92 : 0, ir = id ? KIT[id].r : 0, nr = kind === 'kiosk' ? 1.7 : 2.1 + r() * 0.4, veil = kind !== 'pond' && kind !== 'perch';
      // 一弯土丘挡在路与幽处之间：lk 为丘半径，ring 为丘心到幽处的距离，径从侧面绕入
      const lk = kind === 'kiosk' ? 2.3 : 2.6, ring = kind === 'kiosk' ? ir + 1.9 : nr + 2.9, r0 = nr + kr + 0.7, beta = kind === 'fall' ? Math.asin(Math.min(0.95, (kr * 0.9) / r0)) + 0.4 : kind === 'kiosk' ? 0.62 : 0.8, W = Math.max(kind === 'fall' ? kr + 2.4 : 0, ring * Math.sin(Math.min(beta, PI / 2)) + lk * 1.15 + 1.5), need = kind === 'pond' ? 7.6 : veil ? ring + 1.2 : nr + 1.6, base = kind === 'pond' ? 15 : !veil ? 13.5 : kind === 'fall' ? r0 + kr + 4 : ring + lk * 1.15 + 3.6;
      let best: { f: (typeof forks)[0]; d: P2; len: number; N: XZ; g: number } | null = null, bv = -1e9;
      for (let i = 0; i < 420; i++) {
        const loose = i > 260 ? 0.72 : 1; if (i > 260 && best) break; const f = forks[Math.floor(r() * forks.length)]; if (!f) break; if (kind === 'pond' && f.y > 2.1) continue; const d = dir(Math.atan2(f.d[0], -f.d[1]) + sgn() * (PI / 2) + (r() - 0.5) * 0.9), len = base + r() * 3, N = at(f, d, len), g = sgn();
        if (Math.hypot(N.x, N.z) > mean + 22 || clash(N, need) || mains.some((t) => lineDist(N, t.p) < (need + 3.4) * loose) || s.camps.some((c) => dist(c, N) < c.r + need + 3 * loose || dist(c.find, N) < need + 4) || dist(s.start, N) < 13 || (s.river && lineDist(N, s.river.p) < need + 3.6)) continue;
        const near1 = Math.min(60, ...s.nooks.map((k) => dist(k, N))); if (near1 < 14 * loose) continue; const mid = at(f, d, len * 0.5); if (clash(mid, 3.4) || s.camps.some((c) => dist(c, mid) < c.r + 5) || s.trails.some((t) => !t.main && lineDist(mid, t.p) < 6) || (s.river && lineDist(mid, s.river.p) < 7) || mains.some((t) => lineDist(mid, t.p) < 4.6 * loose)) continue;
        if (veil) { const a = at(f, d, len - ring * 0.6, W * g), b = at(f, d, len + 0.6, W * 0.8 * g); if ([a, b].some((p) => clash(p, 1.6) || s.camps.some((c) => dist(c, p) < c.r + 3) || dist(p, s.start) < 8 || mains.some((t) => lineDist(p, t.p) < 3.6) || s.trails.some((t) => !t.main && lineDist(p, t.p) < 3) || (s.river && lineDist(p, s.river.p) < 6))) continue; }
        const v = Math.min(near1, 34) / 34 + (Math.hypot(N.x, N.z) > mean ? 0.12 : 0) + r() * 0.35; if (v > bv) { bv = v; best = { f, d, len, N, g }; }
      }
      if (!best) { // 实在挤不下：贴着路边留一块小空地
        const room = (p: XZ) => Math.min(30, ...s.nooks.map((x) => dist(x, p)), ...s.camps.map((x) => dist(x, p) - x.r)), f = [...forks].sort((a, b) => room(b) - room(a))[0] ?? { ...P(PI / 2), y: lev(PI / 2), d: tan(PI / 2) }, N = [1, -1].map((w) => at(f, [-f.d[1], f.d[0]], w * 6)).sort((a, b) => room(b) - room(a))[0]; bare++; nook(N, 2, f.y, 'knoll'); road([f, N], f.y, f.y, 0.5, 0.5, false); taken.push([N.x, N.z, 2.4]); continue;
      }
      const { f, d, len, N, g } = best, y = kind === 'pond' ? Math.max(1.25, f.y) : f.y + (kind === 'perch' ? 2.2 : relief.fall ? (r() - 0.5) * 1.6 : f.y > 2.6 ? -0.9 : r() < 0.5 ? 0.9 : 0), off = (k: number, w: number) => at(f, d, k, w * g);
      if (kind === 'pond') { // 池心小洲，独木桥相通
        const pr = 7.2, a = at(N, d, -(pr + 1)), b = at(N, d, -2.3); s.pools.push({ ...N, r: pr, ri: 2.9 }); nook(N, 2.1, y, kind, 1.2); road([f, off(len * 0.3, 1.2), a], f.y, y, 0.6, 1.2, false); s.trails.push({ p: [[a.x, a.z, y], [b.x, b.z, y], [N.x, N.z, y]], w: 0.9, main: false }); span(a, b, y, y, 0.12, 1.05, L.span === 'rope' ? 'rope' : 'plank'); taken.push([N.x, N.z, pr + 0.8]); continue;
      }
      if (kind === 'perch') { const a = at(N, d, -(nr + 5.4)), b = at(N, d, -(nr + 0.3)); nook(N, nr + 0.3, y, kind, 1.3); road([f, off(len * 0.3, 1.4), a], f.y, f.y, 0.6, 0.6, false); s.trails.push({ p: [[a.x, a.z, f.y], [b.x, b.z, y], [N.x, N.z, y]], w: 1.2, main: false }); s.stairs.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, ya: f.y, yb: y, w: 1.35 }); taken.push([N.x, N.z, nr + 2]); continue; }
      const tip = kind === 'kiosk' ? ir : nr, over = clamp(Math.max(...mains.flatMap((t) => t.p).filter((v) => Math.hypot(v[0] - N.x, v[1] - N.z) < 26).map((v) => v[2]), y) - y - 0.6, 0, 1.4), lump = (a: number, R = ring) => { const k = off(len - Math.cos(a) * R, Math.sin(a) * R); s.knolls.push({ ...k, r: lk, h: 2.6 + over + r() * 0.9 }); if (relief.fall) open(k, 1.2, Math.min(y, f.y)); };
      if (kind === 'fall') { const k = off(len - r0, 0); put(id, k, facing(k, f), 0.92); disc(k, kr + 0.2, f.y, 2.2); } else { if (kind === 'kiosk') put(id, N, facing(N, off(len, 9))); lump(0); }
      lump(beta); lump(-beta); lump(-beta - 0.8); lump(-beta - 1.6); if (kind !== 'kiosk') lump(beta + 1.8); if (kind === 'hollow') lump(-beta - 2.3);
      const pts: XZ[] = [f, off(Math.min(3.2, len * 0.2), W * 0.6), off(len - ring * 0.62, W), off(len + 0.6, W * 0.8), ...(kind === 'kiosk' ? [off(len, ir - 0.3)] : []), N]; nook(N, nr, y, kind); road(pts, f.y, y, 0.6, tip, false); taken.push([N.x, N.z, need + lk * 0.6]); if (kind === 'kiosk') s.discs[s.discs.length - 1].r = ir + 0.2;
      if (kind === 'grove') s.groves.push({ ...N, r: nr + 1.9 }); if (r() < 0.5 && kind !== 'kiosk' && !relief.fall) { const m = pick(L.minor), p = at(N, d, nr + KIT[m].r + 0.4, (r() - 0.5) * 2); if (m !== 'boat' && KIT[m].r < 1.5) put(m, p, facing(p, N)); }
    }
  }

  // ==================== 群岛与浮岛：岛连着岛 ====================
  function isles() {
    interface Isle { c: XZ; r: number; y: number; /** 路经之处 */ w: XZ; item?: number } const I: Isle[] = [], E: [number, number, boolean][] = [], yy = (t: number) => (flo ? lev(t) : 1.25), wood = L.span === 'stone' && isl ? 'plank' : L.span;
    const isle = (c: XZ, rr: number, y: number, w = c, item?: number) => { disc(c, rr, y, 3); return I.push({ c, r: rr, y, w, item }) - 1; }, link = (a: number, b: number, main = true) => { E.push([a, b, main]); };
    const c0 = P(0, rad(0) + 1), S = at(c0, D0, -2.6), i0 = isle(c0, 6.4, yy(0), at(c0, D0, 0.6)); s.start = { ...S, r: 2.6, yaw: facing(S, O) }; open(S, 2.6, yy(0)); s.trails.push({ p: [[S.x, S.z, yy(0)], [I[i0].w.x, I[i0].w.z, yy(0)]], w: 1.5, main: true });
    type Stop = { t: number; i: number; r: number }; const stops: Stop[] = [{ t: 0, i: i0, r: 6.4 }];
    want.forEach((_, i) => { const t = wrap(th[i]), p = P(t), y = yy(t) + (flo ? (r() - 0.5) * 1.2 : 0), R = spotR[i] + (isl ? 2 : 2.7); camp(p, i, y, U(t)); stops.push({ t, i: isle(p, R, y), r: R }); });
    { const c = P(hub, rad(hub) + 4), N = at(c, U(hub), -4.6), y = yy(hub); gates(N, y, U(hub)); stops.push({ t: hub, i: isle(c, 10, y, N), r: 10 }); }
    const heart = isle(O, plaza + 1.4, yO); beacon(c0);
    // 环上：两处之间以小岛相接，长段里留一座放地标
    stops.sort((a, b) => a.t - b.t); stops.push({ ...stops[0], t: 6.2832 }); let sat = 0; const links: number[] = [];
    for (let k = 0; k < stops.length - 1; k++) {
      const A = stops[k], B = stops[k + 1], arc: number[] = [0], tt = (f: number) => lerp(A.t, B.t, f); for (let i = 1; i <= 40; i++) arc.push(arc[i - 1] + dist(P(tt((i - 1) / 40)), P(tt(i / 40)))); const g = arc[40] - A.r - B.r; if (g < 12.5) { link(A.i, B.i); continue; }
      const id = mark.length && sat < 2 && g > 24 ? mark[sat % mark.length] : '', big = id ? KIT[id].r + 3.6 : 0, m = Math.max(1, Math.round((g - 8 - (big ? 2 * big - 8 : 0)) / 16.4)), rs = Array.from({ length: m }, () => 3.5 + r() * 1.1); if (big) rs[Math.floor(m / 2)] = big;
      let sum = rs.reduce((a, b) => a + 2 * b, 0); while (rs.length > 1 && (g - sum) / (rs.length + 1) < 4.6) sum -= 2 * rs.splice(rs[0] === big ? 1 : 0, 1)[0]; const sp = (g - sum) / (rs.length + 1); let d = A.r, prev = A.i;
      for (const R of rs) {
        d += sp + R; let j = 1; while (j < 40 && arc[j] < d) j++; const t = tt((j - 1 + (d - arc[j - 1]) / (arc[j] - arc[j - 1])) / 40), lm = !!id && R === big, c = P(t, rad(t) + (lm ? KIT[id].r * 0.8 : (r() - 0.5) * 3)), y = yy(t) + (flo ? (r() - 0.5) * 1.1 : 0), i = isle(c, R, y, lm ? at(c, U(t), -(R - 2.3)) : c);
        if (lm) { const p = at(c, U(t), 1.2); put(id, p, facing(p, I[i].w) + (id === 'ship' ? 1.2 * mir : 0)); I[i].item = s.items.length - 1; if (FLOOR[id]) s.discs.push({ ...p, r: KIT[id].r, y, e: 1 }); sat++; } link(prev, i); if (!lm) links.push(i); prev = i; d += R;
      }
      link(prev, B.i);
    }
    // 辐：起点 → 中央 → 远侧
    const spoke = (a: number) => { const A = I[a], d = unit(O, A.c), g = dist(O, A.c) - A.r - (plaza + 1.4); if (g < 13) { link(a, heart); return; } const m = Math.max(1, Math.round((g - 8.5) / 16.5)); let prev = a; for (let i = 0; i < m; i++) { const f = (i + 1) / (m + 1), p = at(O, d, lerp(dist(O, A.c) - A.r, plaza + 1.4, f), (r() - 0.5) * 3), k = isle(p, 3.7 + r() * 0.6, lerp(A.y, yO, f)); link(prev, k); links.push(k); prev = k; } link(prev, heart); };
    { const alt = links.filter((i) => gap(around(I[i].c), 0) > 1.4), a = alt.length ? pick(alt) : stops.slice(1, -1).filter((v) => gap(v.t, 0) > 1)[0].i; spoke(i0); spoke(a); }
    // 幽处：孤悬在外的小岛
    const hosts = I.map((v, i) => ({ v, i })).filter(({ i }) => i !== heart), kinds: NookKind[] = ['back', 'kiosk', 'back', 'back', 'islet', 'back', 'back', 'islet'];
    const hop = (A: Isle, B: Isle) => { const u = unit(A.w, B.w), D = dist(A.w, B.w), edge = (C: Isle, sg: number) => { const R = Math.min(C.r - 0.9, C.r * 0.93), ox = ((C.c.x - C.w.x) * u[0] + (C.c.z - C.w.z) * u[1]) * sg, h2 = (C.c.x - C.w.x) ** 2 + (C.c.z - C.w.z) ** 2 - ox * ox; return ox + Math.sqrt(Math.max(0.01, R * R - h2)); }; return { a: at(A.w, u, edge(A, 1)), b: at(A.w, u, D - edge(B, -1)) }; };
    const turnOf = (q: XZ, a: XZ, b: XZ) => Math.sign((b.x - a.x) * (q.z - a.z) - (b.z - a.z) * (q.x - a.x));
    for (let j = 0; j < nk; j++) {
      const kind = kinds[j], id = kind === 'kiosk' ? KIOSK[look] : '', R = kind === 'back' ? 8 : kind === 'kiosk' ? KIT[id].r + 1.8 : 4.3; let best: { p: XZ; i: number } | null = null, bv = -1e9;
      for (let k = 0; k < 420; k++) {
        if (k > 200 && best) break; const { v, i } = pick(hosts), d = dir(r() * 6.283), p = at(v.c, d, v.r + lerp(9, 5.5, k / 420) + r() * 2 + R); if (Math.hypot(p.x, p.z) > mean + 20 || I.some((c, m) => m !== i && dist(c.c, p) < c.r + R + 3.4) || s.gates.some((c) => dist(c, p) < R + 5)) continue; const h = hop(v, { c: p, r: R, y: 0, w: p });
        if (E.some(([a, b]) => { const A = I[a].w, B = I[b].w; if (segDist(p.x, p.z, A.x, A.z, B.x, B.z) < R + 2.4) return true; if (a === i || b === i) { const u = unit(v.w, a === i ? B : A), w = unit(v.w, p); return u[0] * w[0] + u[1] * w[1] > 0.72; } return turnOf(v.w, A, B) !== turnOf(p, A, B) && turnOf(A, v.w, p) !== turnOf(B, v.w, p); })) continue;
        if (v.item !== undefined) { const it = s.items[v.item]; if (segDist(it.x, it.z, v.w.x, v.w.z, p.x, p.z) < KIT[it.id].r + 1.2) continue; } if (s.camps.some((c) => dist(c.find, h.a) < 3.4) || I.some((c, m) => m !== i && segDist(c.c.x, c.c.z, h.a.x, h.a.z, h.b.x, h.b.z) < c.r + 1.6)) continue;
        const near1 = Math.min(40, ...s.nooks.map((x) => dist(x, p))), val = near1 / 40 - (stops.some((x) => x.i === i) ? 0.12 : 0) - E.filter((e) => e[0] === i || e[1] === i).length * 0.05 + r() * 0.3; if (val > bv) { bv = val; best = { p, i }; }
      }
      if (!best) { const v = I[links[j % links.length]]; bare++; nook(at(v.c, dir(j), 1.6), 1.7, v.y, 'islet'); continue; }
      const { p, i } = best, v = I[i], y = v.y + (flo ? (r() - 0.5) * 1.8 : 0), d = unit(v.w, p), bank = at(p, d, -(R - 1.8)), g = sgn(); link(i, isle(p, R, y, kind === 'back' ? bank : p), false);
      if (kind === 'back') { const N = at(p, d, 2.8); for (const a of [0, 0.85, -0.85, -1.7, -2.5, 2.7]) { const k = at(p, d, 2.8 - Math.cos(a) * 4.5, g * Math.sin(a) * 4.5); s.knolls.push({ ...k, r: 2.1, h: 2.5 + r() * 0.8 }); taken.push([k.x, k.z, 2.6]); } taken.push([N.x, N.z, 2.4]); nook(N, 2, y, kind); s.trails.push({ p: [bank, at(p, d, -4.2, g * 4.4), at(p, d, -0.6, g * 6.4), at(p, d, 2.6, g * 4.6), N].map((x): [number, number, number] => [x.x, x.z, y]), w: 0.9, main: false }); }
      else if (id) { put(id, p, facing(p, v.w)); s.discs.push({ ...p, r: KIT[id].r, y, e: 1 }); nook(p, 1.7, y, kind); } else { nook(p, 2.1, y, kind); taken.push([p.x, p.z, 2.6]); }
    }
    // 桥与岛上的路
    for (const [a, b, main] of E) {
      let A = I[a], B = I[b]; if (a === heart) A = { ...A, w: at(O, unit(O, B.w), plaza - 0.9) }; if (b === heart) B = { ...B, w: at(O, unit(O, A.w), plaza - 0.9) }; const h = hop(A, B), l = dist(h.a, h.b), up = isl ? 0.06 : 0, u = unit(h.a, h.b), ya = A.y + up, yb = B.y + up;
      s.trails.push({ p: [[A.w.x, A.w.z, A.y], [h.a.x, h.a.z, A.y], [h.b.x, h.b.z, B.y], [B.w.x, B.w.z, B.y]], w: main ? 1.5 : 1.1, main });
      if (isl && l > 9.5 && main) { const c = sgn() * 1.2, m1 = at(h.a, u, l * 0.36, c), m2 = at(h.a, u, l * 0.68, -c); for (const [x, z] of [[h.a, m1], [m1, m2], [m2, h.b]] as const) span(x, z, ya, yb, 0, 1.25, wood); } // 曲桥
      else span(h.a, h.b, ya, yb, flo ? -0.035 * l : L.span === 'stone' && main ? 0.7 : 0, main ? 1.4 : 1.05, isl && L.span === 'stone' && main ? 'stone' : wood);
    }
    { const e = E.filter((v) => v[0] === heart || v[1] === heart).map((v) => I[v[0] === heart ? v[1] : v[0]].w); if (e.length > 1) skirt(Math.atan2(e[0].z, e[0].x), Math.atan2(e[1].z, e[1].x)); }
    for (const i of links) forks.push({ ...I[i].c, y: I[i].y, d: unit(I[i].c, O) });
  }
}
/** 供舆图标注的地名 */
export function marks(s: Site): Mark[] {
  return [{ x: s.start.x, z: s.start.z, name: '起点', kind: 'start' }, ...s.camps.map((c): Mark => ({ x: c.x, z: c.z, name: compass(c.x, c.z) + PLACE[s.bone], kind: 'camp' })), ...s.nooks.map((k): Mark => ({ x: k.x, z: k.z, name: k.hint, kind: 'nook' })), ...s.gates.map((g): Mark => ({ x: g.x, z: g.z, name: '传送门', kind: 'gate' }))];
}
