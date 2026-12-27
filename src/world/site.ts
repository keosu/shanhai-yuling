import type { Kind } from '../core/data';
import { clamp, fbm, lerp, noise3, rng, smooth } from '../core/noise';
import { KIT, LOOKS, SOW, TAIL, type Bone } from './looks';

export interface Spot { x: number; z: number; r: number }
export interface Gate { x: number; z: number; yaw: number }
/** 平整的台面。e 为边缘过渡宽 */
export interface Disc extends Spot { y: number; e: number }
export interface Span { ax: number; az: number; bx: number; bz: number; w: number; ya: number; yb: number; rise: number; kind: 'stone' | 'plank' | 'rope' }
export interface Pad extends Spot { y: number; kind: 'dais' | 'deck' | 'floor' }
export interface Item { id: string; x: number; z: number; rot: number; s: number }
export interface Sown { k: string; v: number; x: number; z: number; s: number; rot: number; far: boolean }
export interface Site {
  seed: number; realm: number; look: string; kind: Kind; name: string;
  start: Spot & { yaw: number }; field: Spot; find: Spot; gates: Gate[]; path: [number, number][];
  // 以下供场景搭建用
  bone: Bone; q: number; side: number; fwd: [number, number]; drop: boolean;
  /** 不可涉的水(熔岩);可踏的水(冰) */
  hot: boolean; ice: boolean;
  discs: Disc[]; trails: [number, number, number][][]; spans: Span[]; pads: Pad[]; stairs: Omit<Span, 'rise' | 'kind'>[]; pools: Spot[];
  cliffs: { x: number; z: number; dx: number; dz: number; h: number }[]; river: { c: number; w: number; a: number; up: number } | null; notch: number;
  items: Item[]; sown: Sown[]; blocks: [number, number, number][];
}
type P2 = [number, number];
const dir = (a: number): P2 => [Math.sin(a), -Math.cos(a)];
const at = (p: { x: number; z: number }, d: P2, k: number, side = 0) => ({ x: p.x + d[0] * k - d[1] * side, z: p.z + d[1] * k + d[0] * side });
const facing = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.atan2(b.x - a.x, b.z - a.z);
const segDist = (x: number, z: number, ax: number, az: number, bx: number, bz: number) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz + 1e-9)); return [Math.hypot(x - ax - dx * t, z - az - dz * t), t] as const; };
const str = (s: string) => [...s].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;

/** 离可走之处(各场地与小路)的净距，负数在其内 */
export function clearance(s: Site) {
  return (x: number, z: number) => {
    let d = Math.min(Math.hypot(x - s.field.x, z - s.field.z) - s.field.r, Math.hypot(x - s.find.x, z - s.find.z) - 3, Math.hypot(x - s.start.x, z - s.start.z) - 2.6);
    for (const g of s.gates) d = Math.min(d, Math.hypot(x - g.x, z - g.z) - 2.6);
    for (const t of s.trails) for (let i = 0; i < t.length - 1; i++) d = Math.min(d, segDist(x, z, t[i][0], t[i][1], t[i + 1][0], t[i + 1][1])[0] - 1.5);
    return d;
  };
}

/** 生成场景的地形。各骨架先给出大势，再削平小路与场地，最后开河 */
export function heightOf(s: Site): (x: number, z: number) => number {
  const { q, bone, discs, trails } = s, clr = clearance(s), S = s.start, [fx, fz] = s.fwd;
  const route: P2[] = [[S.x, S.z], [s.field.x, s.field.z], [s.find.x, s.find.z], [s.gates[1].x, s.gates[1].z]];
  const sign = (x: number, z: number) => { let b = 1e9, g = 1; for (let i = 0; i < 3; i++) { const [ax, az] = route[i], [bx, bz] = route[i + 1], d = segDist(x, z, ax, az, bx, bz)[0]; if (d < b) { b = d; g = (bx - ax) * (z - az) - (bz - az) * (x - ax); } } return Math.sign(g) || 1; };
  if (bone === 'float') return (x, z) => {
    let h = -60;
    for (const d of discs) { const L = Math.hypot(x - d.x, z - d.z), a = Math.atan2(z - d.z, x - d.x); if (L < rimOf(d, a, q)) h = Math.max(h, d.y + (noise3(x * 0.3 + q, 2, z * 0.3) - 0.5) * 0.22 * smooth(d.r * 0.6, d.r, L)); }
    return h;
  };
  const base = bone === 'gorge' ? 3 : bone === 'ridge' ? 4 : 1.05;
  return (x, z) => {
    const u = (x - S.x) * -fz + (z - S.z) * fx, v = (x - S.x) * fx + (z - S.z) * fz; // 以起点为原点、朝战场为前的坐标
    const n1 = fbm(x * 0.09 + q, 0, z * 0.09, 3), c = clr(x, z), rr = Math.hypot(x * 0.95, z);
    let h = base + (bone === 'isle' ? 0 : 0.85 * n1 - 0.2);
    if (bone === 'terrace') for (const k of s.cliffs) { const uu = (x - k.x) * -k.dz + (z - k.z) * k.dx, vv = (x - k.x) * k.dx + (z - k.z) * k.dz, e = 0.01 * uu * uu + (fbm(uu * 0.18 + q, 3, k.h, 3) - 0.5) * 5 * smooth(2, 7, Math.abs(uu)); h += k.h * smooth(e - 0.5, e + 0.5, vv); }
    const back = smooth(2, -5, v) * smooth(16, 9, Math.abs(u)); // 起点身后留给镜头
    if (bone === 'creek' || bone === 'terrace') { h += smooth(33, 60, rr) * (0.8 + 11 * smooth(0.4, 0.72, fbm(x * 0.03 + q, 8, z * 0.03, 3))) * (1 - back * 0.6) - smooth(62, 80, rr) * 5; if (!s.drop) h += smooth(9, 20, c) * 2 * fbm(x * 0.12 + q, 2, z * 0.12, 3); }
    else if (bone === 'ring') h += smooth(12, 30, c) * (0.6 + 8 * smooth(0.4, 0.74, fbm(x * 0.035 + q, 8, z * 0.035, 3))) * (1 - back * 0.7) - smooth(62, 80, rr) * 5;
    else if (bone === 'cave') { const w = c + (fbm(x * 0.11 + q, 5, z * 0.11, 3) - 0.5) * 9; h += (15 + 5 * n1) * smooth(5.5, 13, w) * (1 - smooth(7, -4, v) * 0.93); }
    else if (bone === 'gorge') {
      const g = sign(x, z) * s.side, w = c + (fbm(x * 0.12 + q, 5, z * 0.12, 3) - 0.5) * 5, low = 1 - smooth(13, -2, v) * 0.92;
      if (g > 0) h += (11 + 6 * n1) * smooth(5, 13, w) * low; else { h = lerp(h, -2.2, smooth(1.4, 5, w)); h += (15 + 5 * n1) * smooth(15, 22, w) * low; }
      if (Math.abs(u) < 24) h = lerp(h, -2.2, smooth(3.1, 1.9, Math.abs(v - s.notch) + (n1 - 0.5) * 0.8) * (u * s.side > 0 ? smooth(4.4, 2.8, Math.abs(u)) : 1));
    } else if (bone === 'ridge') { const w = c + (fbm(x * 0.14 + q, 5, z * 0.14, 3) - 0.5) * 5; h -= 20 * smooth(1.2, 11, w) - 1.6 * smooth(0.5, 2.5, w) * smooth(5, 2, w) * n1; }
    else if (bone === 'isle') { h = -2.2 + smooth(46, 66, rr) * (2.4 + 9 * smooth(0.35, 0.7, n1)) - smooth(66, 82, rr) * 5; }
    if (s.drop && bone !== 'ridge') h = lerp(h, -18, smooth(5, 13, c + (fbm(x * 0.14 + q, 6, z * 0.14, 3) - 0.5) * 6));
    // 小路：沿途高度线性过渡
    if (bone !== 'isle') {
      let b = 1e9, y = 0; for (const t of trails) for (let i = 0; i < t.length - 1; i++) { const [d, k] = segDist(x, z, t[i][0], t[i][1], t[i + 1][0], t[i + 1][1]); if (d < b) { b = d; y = lerp(t[i][2], t[i + 1][2], k); } }
      const keep = bone === 'gorge' ? smooth(1.9, 3.2, Math.abs(v - s.notch) + (Math.abs(u) > 6 ? 9 : 0)) : 1; h = lerp(h, y, (1 - smooth(1.6, bone === 'ridge' ? 3 : 4.2, b)) * keep);
    }
    for (const d of discs) {
      const L = Math.hypot(x - d.x, z - d.z); if (L > d.r + d.e) continue;
      if (bone === 'isle') h = Math.max(h, lerp(d.y, -2.2, smooth(d.r, d.r + d.e, L + (fbm(x * 0.3 + q, 1, z * 0.3, 2) - 0.5) * 1.5)) + (n1 - 0.5) * 0.3 * smooth(d.r * 0.8, d.r, L)); else h = lerp(d.y, h, smooth(d.r, d.r + d.e, L));
    }
    for (const p of s.pools) h = lerp(-1.4, h, smooth(p.r - 1.6, p.r + 1.4, Math.hypot(x - p.x, z - p.z) + (fbm(x * 0.35 + q, 1, z * 0.35, 2) - 0.5) * 1.6));
    if (s.river) { const k = s.river, W = k.w + 4.2 * Math.exp(-(((u - k.up) / 8) ** 2)) + 0.4 * Math.sin(u * 0.4), d = Math.abs(v - k.c + k.a * (1 - Math.cos(u * 0.06))) - W + (fbm(x * 0.35 + q, 1, z * 0.35, 2) - 0.5) * 1.2; h = lerp(-1.9, h, smooth(-2.4, 1.7, d)); }
    return h;
  };
}
/** 浮岛边缘半径 */
export const rimOf = (d: { x: number; r: number }, a: number, q: number) => d.r * (0.95 + 0.2 * fbm(Math.cos(a) * 1.6 + q + d.x, 3, Math.sin(a) * 1.6, 3));

/** 起伏曲线：t 为 0–1 */
export const spanY = (s: Span, t: number) => lerp(s.ya, s.yb, t) + s.rise * Math.sin(clamp(t) * Math.PI) ** (s.rise > 0 ? 1.25 : 1);

export function makeSite(o: { seed: number; realm: number; look: string; kind: Kind }): Site {
  const { seed, realm, kind } = o, look = LOOKS[o.look] ? o.look : 'peach', L = LOOKS[look];
  if (realm === 0 && look === 'peach' && kind === 'open') return home(seed);
  const r = rng(Math.imul(seed + 1, 2654435761) ^ str(look + kind) ^ (realm * 977)), pick = <T>(a: T[]) => a[Math.floor(r() * a.length)];
  const bone = pick(L.bones), boss = kind === 'boss', R = boss ? 11.2 : 9.4 + r() * 0.5, q = Math.floor(r() * 900) + 0.37, mir = r() < 0.5 ? 1 : -1;
  const a0 = (r() - 0.5) * 0.8, a1 = a0 + mir * (0.25 + 0.4 * r()), a2 = a1 - mir * (0.15 + 0.35 * r()), d0 = dir(a0), d1 = dir(a1), d2 = dir(a2);
  const name = pick(L.names) + pick(TAIL[bone]), drop = (look === 'summit' || look === 'void') && (bone === 'ring' || bone === 'terrace');
  const up1 = bone === 'terrace' && r() < 0.7 ? 2.3 : 0, up2 = bone === 'terrace' && (r() < 0.6 || !up1) ? 1.9 : 0;
  const y0 = bone === 'gorge' ? 3 : bone === 'ridge' ? 4 : bone === 'float' ? 2 : 1.25;
  const yS = y0, yF = bone === 'float' ? 2.5 : y0 + up1, yN = bone === 'float' ? 2.95 : yF + up2;
  const D0 = { creek: R + 10.2, terrace: R + 8 + (up1 ? 0.6 : 0), gorge: R + 8.6, isle: R + 9.2, float: R + 10, cave: R + 7, ring: R + 7.6, ridge: R + 7.8, home: 0 }[bone];
  const D1 = { creek: R + 3.4, terrace: R + (up2 ? 6.8 : 3.4), gorge: R + 3.4, isle: R + 6.6, float: R + 8, cave: R + 3.4, ring: R + 4, ridge: R + 3.6, home: 0 }[bone], D2 = bone === 'float' ? 8.4 : bone === 'isle' ? 9.6 : 9;
  // 先以战场为原点，再把整体移到地图中央
  const F0 = { x: 0, z: 0 }, S0 = at(F0, d0, -D0), N0 = at(F0, d1, D1), M0 = at(N0, d2, D2), ox = -(S0.x + M0.x) / 2, oz = -(S0.z + M0.z) / 2 - 1;
  const mv = (p: { x: number; z: number }) => ({ x: p.x + ox, z: p.z + oz }), F = mv(F0), S = mv(S0), N = mv(N0);
  const gates: Gate[] = [-0.62, 0, 0.62].map((k) => { const p = at(N, dir(a2 + k), D2); return { ...p, yaw: facing(p, N) }; });
  const s: Site = {
    seed, realm, look, kind, name, bone, q, side: mir, fwd: d0, drop, hot: L.pal.water.kind === 'lava', ice: L.pal.water.kind === 'ice',
    start: { ...S, r: 2.6, yaw: facing(S, F) }, field: { ...F, r: R }, find: { ...N, r: 3 }, gates, path: [[S.x, S.z], [F.x, F.z], [N.x, N.z], [gates[1].x, gates[1].z]],
    discs: [], trails: [], spans: [], pads: [], stairs: [], pools: [], cliffs: [], river: null, notch: bone === 'gorge' ? 6 : -99, items: [], sown: [], blocks: [],
  };
  // ---------- 台面 ----------
  const disc = (p: { x: number; z: number }, rr: number, y: number, e = 2.6) => { s.discs.push({ x: p.x, z: p.z, r: rr, y, e }); };
  const isl = bone === 'isle', flo = bone === 'float';
  if (isl) { disc(S, 3, yS, 3); disc(F, R + 1.2, yF, 3.2); disc(at(N, d2, 10.4), 7.2, yN, 3.2); s.pads.push({ ...N, r: 3.3, y: yN + 0.05, kind: 'deck' }); }
  else if (flo) { disc(S, 4, yS); disc(F, R + 1.6, yF); disc(at(N, d2, 5), 9.2, yN); }
  else { disc(S, 2.6, yS); disc(F, R + 0.2, yF); disc(N, 3, yN); for (const g of gates) disc(g, 2.4, yN); }
  if (bone === 'ring') s.pads.push({ ...F, r: R + 0.5, y: yF + 0.24, kind: 'dais' });
  // ---------- 小路 ----------
  const n3 = (p: { x: number; z: number }, y: number): [number, number, number] => [p.x, p.z, y];
  const bow = isl || flo || bone === 'gorge' ? 0 : (r() - 0.5) * 2.2;
  s.trails.push([n3(S, yS), n3(at(S, d0, 2.4), yS), ...(up1 ? [] : [n3(at(S, d0, (2.4 + D0 - R) / 2, bow), (yS + yF) / 2)]), n3(at(F, d0, -R - 0.2), yF), n3(F, yF)]);
  s.trails.push([n3(F, yF), n3(at(F, d1, R + 0.3), yF), n3(at(N, d1, up2 ? -2.2 : -1), yN), n3(N, yN)]);
  const hub = at(N, d2, 3.6); s.trails.push([n3(N, yN), n3(hub, yN)]); for (const g of gates) s.trails.push([n3(hub, yN), n3(g, yN)]);
  if (up1) { const a = at(S, d0, 2.4), b = at(F, d0, -R - 0.2), m = at(S, d0, (2.4 + D0 - R) / 2); s.stairs.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, ya: yS, yb: yF, w: 1.7 }); s.cliffs.push({ ...m, dx: d0[0], dz: d0[1], h: up1 }); }
  if (up2) { const a = at(F, d1, R + 0.3), b = at(N, d1, -2.2), m = at(F, d1, (R + 0.3 + D1 - 2.2) / 2); s.stairs.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, ya: yF, yb: yN, w: 1.7 }); s.cliffs.push({ ...m, dx: d1[0], dz: d1[1], h: up2 }); }
  // ---------- 桥 ----------
  const span = (a: { x: number; z: number }, b: { x: number; z: number }, ya: number, yb: number, rise: number, w = 1.5, k = L.span) => s.spans.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, ya, yb, rise, w, kind: k });
  if (bone === 'creek') { const w = 2.1 + r() * 0.4; s.river = { c: 5.9, w, a: 1.5 + r() * 3, up: (r() < 0.5 ? -1 : 1) * (12 + r() * 4) }; const k = L.span === 'rope' ? 'plank' : L.span; span(at(S, d0, 1.5), at(S, d0, 10.3), yS, yF, k === 'stone' ? 1.15 : 0.35, 1.6, k); }
  if (bone === 'gorge') span(at(S, d0, 2.6), at(S, d0, 9.4), yS, yF, L.span === 'rope' ? -0.35 : 0.1, 1.5, L.span === 'stone' ? 'plank' : L.span);
  if (isl) { // 九曲桥
    const A = 2.4, B = D0 - R - 0.6, k = (r() < 0.5 ? -1 : 1) * 1.25, p = [at(S, d0, A), at(S, d0, lerp(A, B, 0.36), k), at(S, d0, lerp(A, B, 0.68), -k), at(S, d0, B)];
    for (let i = 0; i < 3; i++) span(p[i], p[i + 1], yS + 0.06, yS + 0.06, 0, 1.15, 'plank');
    span(at(F, d1, R + 0.4), at(N, d1, -2.9), yF + 0.06, yN + 0.05, 0, 1.3, 'plank');
  }
  if (flo) { span(at(S, d0, 2.7), at(F, d0, -R - 0.7), yS, yF, -0.3, 1.4, L.span); span(at(F, d1, R + 0.7), at(N, d1, -2.7), yF, yN, -0.2, 1.4, L.span); }

  // ---------- 摆件 ----------
  const clr = clearance(s), away = isl || flo || bone === 'ridge' || drop, tall = (x: number, z: number) => { const u = (x - S.x) * -d0[1] + (z - S.z) * d0[0], v = (x - S.x) * d0[0] + (z - S.z) * d0[1]; return v < 3 && Math.abs(u) < 9.5; };
  // 在所得处看山门时，镜头落在身后约 18 米：这条视廊里不立高物
  const lane = (x: number, z: number, pad = 0) => { const u = (x - N.x) * -d2[1] + (z - N.z) * d2[0], v = (x - N.x) * d2[0] + (z - N.z) * d2[1]; return v > -17 && v < D2 + 0.5 && Math.abs(u) < pad + (v > 0 ? 6.4 : 5.2); };
  const taken: [number, number, number][] = [];
  const free = (x: number, z: number, rr: number) => clr(x, z) > rr * 0.86 + 0.5 && !taken.some(([a, b, c]) => Math.hypot(a - x, b - z) < c + rr) && !s.spans.some((k) => segDist(x, z, k.ax, k.az, k.bx, k.bz)[0] < k.w + rr);
  const put = (id: string, x: number, z: number, rot: number, sc = 1) => {
    const k = KIT[id]; s.items.push({ id, x, z, rot, s: sc }); taken.push([x, z, k.r * sc]); const c = Math.cos(rot), n = Math.sin(rot);
    for (const [bx, bz, br] of k.solid) s.blocks.push([x + (bx * c + bz * n) * sc, z + (bz * c - bx * n) * sc, br * sc]);
  };
  /** 可以走进去的亭榭，地面比四周高一阶 */
  const FLOOR: Record<string, number> = { pavilion: 3.95, pavilionink: 3.95, thatch: 2.7, bamboohut: 3.1, waterhouse: 3.4, bell: 2.3 };
  const GATEWAY = new Set(['redwall', 'icearch', 'brokenarch', 'ringgate', 'ribs']);
  const major = pick(L.major), majors = [major, ...L.major.filter((m) => m !== major)].slice(0, 2);
  majors.forEach((id, k) => {
    const K = KIT[id], sc = id === 'ship' ? 1.12 + r() * 0.16 : 0.92 + r() * 0.2;
    if (k === 0 && GATEWAY.has(id) && !isl && !flo && bone !== 'gorge' && !up1) { const back = id === 'ribs' ? 4.4 : 1.6, p = at(F, d0, -R - back); put(id, p.x, p.z, facing(p, S)); return; }
    for (let i = 0; i < 60; i++) {
      const o = (k ? -mir : mir) * -1, a = a0 + o * (0.5 + r() * 0.75 + i * 0.012), d = R + K.r * sc + 1.6 + r() * 3 + (away ? 2 : 0) + i * 0.05, p = at(F, dir(a), d);
      if (!free(p.x, p.z, K.r * sc) || Math.hypot(p.x, p.z) > 40 || (i < 45 && lane(p.x, p.z, K.r * sc * 0.7))) continue;
      if (id === 'boat') continue;
      const y = flo ? yF - 0.6 + r() * 2.4 : away ? yF + 0.1 : yF + (r() - 0.3) * 0.5; put(id, p.x, p.z, facing(p, k ? F : S) + (id === 'ship' ? 1.2 * mir : 0), sc); disc(p, K.r * sc + (away ? 1.2 : 0.2), y, away ? 3 : 3.4); if (FLOOR[id]) s.pads.push({ ...p, r: FLOOR[id] * sc, y: y + 0.3 * sc, kind: 'floor' }); return;
    }
  });
  const minors = [pick(L.minor), pick(L.minor)];
  minors.forEach((id) => {
    const K = KIT[id], wet = id === 'boat';
    for (let i = 0; i < 40; i++) {
      const p = wet ? at(S, dir(a0 + (r() - 0.5) * 2.4), 5 + r() * 14) : at(N, dir(a2 + (r() < 0.5 ? -1 : 1) * (1.2 + r() * 0.8)), 5 + K.r + r() * 1.4);
      if (!free(p.x, p.z, K.r) || (!wet && K.r > 1.5 && lane(p.x, p.z, K.r * 0.6))) continue;
      if (wet && !(isl || s.river)) return;
      put(id, p.x, p.z, facing(p, N) + (wet ? r() * 6 : 0)); if (!wet && away) disc(p, K.r + 0.8, yN, 2.6); if (FLOOR[id]) { if (!away) disc(p, K.r, yN); s.pads.push({ ...p, r: FLOOR[id], y: yN + 0.3, kind: 'floor' }); } return;
    }
  });
  // 灯：桥头、战场入口与出口、山门之间
  const h = heightOf(s), land = (x: number, z: number, y: number) => Math.abs(h(x, z) - y) < 0.5;
  const lamp = (p: { x: number; z: number }, y: number, f: { x: number; z: number }) => { if (land(p.x, p.z, y) && !taken.some(([a, b, c]) => Math.hypot(a - p.x, b - p.z) < c + 0.3) && !s.spans.some((k) => segDist(p.x, p.z, k.ax, k.az, k.bx, k.bz)[0] < k.w + 0.2)) put(L.lamp, p.x, p.z, facing(p, f)); };
  const sd = r() < 0.5 ? 1 : -1;
  lamp(at(S, d0, 0.4, sd * 2.2), yS, S); for (const k of [-1, 1]) { lamp(at(F, d0, -R - 1, k * 2.3), yF, F); lamp(at(F, d1, R + 1, k * 2.2), yF, F); }
  lamp(at(N, d2, 1.5, sd * 3), yN, N); lamp(at(N, d2, 1.5, -sd * 3), yN, N);
  if (L.rim) { const n = 12; for (let i = 0; i < n; i++) { const a = a0 + ((i + 0.5) / n) * 6.2832, p = at(F, dir(a), R + 1.15); if (clr(p.x, p.z) > 0.7 && land(p.x, p.z, yF)) put(L.rim, p.x, p.z, facing(p, F), 0.85 + r() * 0.3); } }

  // ---------- 水潭 ----------
  if ((bone === 'cave' || bone === 'ring') && L.pal.water.kind !== 'none' && !drop) for (let i = 0; i < 40; i++) { const rr = 3.2 + r() * 2, p = at(F, dir(a0 + mir * (0.9 + r() * 1.3)), R + rr + 1.8 + r() * 3); if (free(p.x, p.z, rr + 0.8)) { s.pools.push({ ...p, r: rr }); break; } }
  const H = s.pools.length ? heightOf(s) : h;

  // ---------- 草木 ----------
  const wt = (a: [string, number][]) => { let k = r() * a.reduce((x, y) => x + y[1], 0); for (const [id, w] of a) if ((k -= w) <= 0) return id; return a[0][0]; };
  const sow = (k: string, x: number, z: number, sc: number, far = false) => { s.sown.push({ k, v: Math.floor(r() * 3), x, z, s: sc, rot: r() * 6.283, far }); const b = SOW[k]?.b ?? 0; if (b && !far) s.blocks.push([x, z, b * sc]); taken.push([x, z, Math.min(1.2, 0.5 * sc)]); };
  const slope = (x: number, z: number, y: number) => Math.abs(H(x + 0.5, z) - y) + Math.abs(H(x, z + 0.5) - y);
  const trees: [number, number][] = [];
  for (let i = 0, n = 0; i < 1400 && n < L.tn; i++) {
    const a = r() * 6.283, d = 6 + Math.sqrt(r()) * 34, x = Math.cos(a) * d, z = Math.sin(a) * d, c = clr(x, z), k = wt(L.trees), g = SOW[k] ?? { b: 0.4, gap: 5 };
    if (c < 2 || c > 19 || tall(x, z) || lane(x, z, 2.4) || noise3(x * 0.09 + q, 6, z * 0.09) < 0.3) continue;
    const y = H(x, z); if (y < 0.6 || slope(x, z, y) > (bone === 'gorge' || bone === 'cave' ? 1.1 : 0.7)) continue;
    // 镜头一侧(南)的树离路更远
    const v = (x - F.x) * d0[0] + (z - F.z) * d0[1]; if (v < 4 && c < 5.5) continue;
    if (trees.some(([p, w]) => Math.hypot(p - x, w - z) < g.gap) || taken.some(([p, w, e]) => Math.hypot(p - x, w - z) < e + 1.1)) continue;
    trees.push([x, z]); sow(k, x, z, 0.85 + r() * 0.45); n++;
  }
  if (isl || flo || bone === 'ridge') { // 岛沿、崖边的孤树，构图用
    for (let i = 0, n = 0; i < 260 && n < (flo ? 7 : 5); i++) { const D = s.discs[Math.floor(r() * s.discs.length)], a = r() * 6.283, x = D.x + Math.cos(a) * (D.r - 0.5), z = D.z + Math.sin(a) * (D.r - 0.5), k = wt(L.trees); if (clr(x, z) < 0.55 || tall(x, z) || lane(x, z, 2.2) || (x - F.x) * d0[0] + (z - F.z) * d0[1] < 1 || H(x, z) < 0.6 || !free(x, z, 0.6) || trees.some(([p, w]) => Math.hypot(p - x, w - z) < 4.6)) continue; trees.push([x, z]); sow(k, x, z, 0.75 + r() * 0.3); n++; }
  }
  for (let i = 0, n = 0; i < 1200 && n < L.ln; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 32, x = Math.cos(a) * d, z = Math.sin(a) * d, c = clr(x, z); if (c < 0.7 || c > 13) continue; const y = H(x, z); if (y < 0.45 || slope(x, z, y) > 0.7 || !free(x, z, 0.5) || noise3(x * 0.16 + q, 9, z * 0.16) < 0.36) continue; sow(wt(L.low), x, z, 0.65 + r() * 0.55); n++;
  }
  if (L.wet && (isl || s.river || s.pools.length)) for (let i = 0, n = 0; i < 4000 && n < L.wn!; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 36, x = Math.cos(a) * d, z = Math.sin(a) * d, y = H(x, z), k = wt(L.wet), deep = k.startsWith('reed') ? y > -1.1 && y < 0.35 : y < -0.55; if (!deep || clr(x, z) < 0.35 || s.spans.some((p) => segDist(x, z, p.ax, p.az, p.bx, p.bz)[0] < p.w + 0.45) || s.pads.some((p) => Math.hypot(p.x - x, p.z - z) < p.r + 0.5) || noise3(x * 0.13 + q, 12, z * 0.13) < 0.42 || taken.some(([p, w, e]) => e > 1 && Math.hypot(p - x, w - z) < e)) continue;
    s.sown.push({ k, v: Math.floor(r() * 3), x, z, s: 0.7 + r() * 0.6, rot: r() * 6.283, far: false }); n++;
  }
  // 石：水岸、崖脚、野地
  const rock = (x: number, z: number, sc: number) => { if (((bone === 'ridge' || drop) && H(x, z) < yS - 0.8) || clr(x, z) < 0.35 + sc * 0.8 || !free(x, z, sc * 0.6) || H(x, z) < -20) return; s.sown.push({ k: 'rock', v: Math.floor(r() * 4), x, z, s: sc, rot: r() * 6.283, far: false }); if (sc > 0.5) s.blocks.push([x, z, sc * 0.8]); };
  for (let i = 0; i < 2600; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 38, x = Math.cos(a) * d, z = Math.sin(a) * d, y = H(x, z); if (y > -0.9 && y < 0.4 && r() < 0.5) rock(x, z, 0.2 + r() ** 3 * 0.9); else if (y > 0.4 && slope(x, z, y) > 0.8 && slope(x, z, y) < 1.5 && r() < 0.1) rock(x, z, 0.4 + r() ** 2 * 1.2); else if (y > 0.4 && i < 60 && slope(x, z, y) < 0.8) rock(x, z, 0.25 + r() ** 2 * 0.9); }
  for (const g of gates) for (const k of [-1, 1]) s.blocks.push([g.x + Math.cos(g.yaw) * 1.95 * k, g.z - Math.sin(g.yaw) * 1.95 * k, 0.5]);
  return s;
}

/** 第一境开场：手工的招摇山。起点在南坡，过溪桥、牌坊、石阶，山门立在祭坛上 */
function home(seed: number): Site {
  const S = { x: 2.6, z: 31.5, r: 2.6, yaw: Math.PI }, F = { x: 14, z: 24.4, r: 9.2 }, N = { x: -0.2, z: -3.4, r: 3 }, C = { x: 6, z: -27 };
  const gates = [[1.7, -30.6], [6, -33.6], [10.3, -30.6]].map(([x, z]) => ({ x, z, yaw: facing({ x, z }, C) }));
  return {
    seed, realm: 0, look: 'peach', kind: 'open', name: '招摇山麓', bone: 'home', q: 0, side: 1, fwd: [0, -1], drop: false, hot: false, ice: false, start: S, field: F, find: N, gates,
    path: [[S.x, S.z], [F.x, F.z], [2.5, 18], [4, 3], [N.x, N.z], [7.2, -11], [6.6, -21.5], [6, -33.6]], discs: [], trails: [], spans: [], pads: [], stairs: [], pools: [], cliffs: [], river: null, notch: -99, items: [], sown: [],
    blocks: gates.flatMap((g) => [-1, 1].map((k): [number, number, number] => [g.x + Math.cos(g.yaw) * 1.95 * k, g.z - Math.sin(g.yaw) * 1.95 * k, 0.5])),
  };
}
