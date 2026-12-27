/** 山水之形：由路网与场地推出每一处的高低。行走与画面共用，不引用 three。 */
import { clamp, fbm, lerp, noise3, smooth } from '../core/noise';
import { rimOf, type Site } from './site';

/** 到路网的关系：c 离可走之处的净距(负为其内)，b 离路边的净距，y 最近一段路的高，l 此处的台阶高 */
export interface Near { c: number; b: number; y: number; l: number }
interface Prim { ax: number; az: number; ay: number; bx: number; bz: number; by: number; r: number; trail: boolean }
const CELL = 8, HALF = 112, N = 28, REACH = CELL * 1.415;
const cellOf = (x: number, z: number) => clamp(Math.floor((z + HALF) / CELL), 0, N - 1) * N + clamp(Math.floor((x + HALF) / CELL), 0, N - 1);

/** 路网索引：每八米一格，只记可能最近的几段。返回的对象反复使用，用完即弃 */
export function survey(s: Site): (x: number, z: number) => Near {
  const P: Prim[] = s.grounds.map((g) => ({ ax: g.x, az: g.z, ay: g.y, bx: g.x, bz: g.z, by: g.y, r: g.r, trail: false }));
  for (const t of s.trails) for (let i = 0; i < t.p.length - 1; i++) { const a = t.p[i], b = t.p[i + 1]; P.push({ ax: a[0], az: a[1], ay: a[2], bx: b[0], bz: b[1], by: b[2], r: t.w, trail: true }); }
  const m = P.length, F = new Float64Array(m), Y = new Float64Array(m), k = s.relief.step ? 2.1 : 0;
  const probe = (p: Prim, i: number, x: number, z: number) => { const dx = p.bx - p.ax, dz = p.bz - p.az, l = dx * dx + dz * dz, t = l > 0 ? clamp(((x - p.ax) * dx + (z - p.az) * dz) / l) : 0; Y[i] = p.ay + (p.by - p.ay) * t; return (F[i] = Math.sqrt((x - p.ax - dx * t) ** 2 + (z - p.az - dz * t) ** 2) - p.r); };
  const cells: number[][] = Array.from({ length: N * N }, (_, n) => { const x = ((n % N) + 0.5) * CELL - HALF, z = (Math.floor(n / N) + 0.5) * CELL - HALF; let lo = 1e9; for (let i = 0; i < m; i++) lo = Math.min(lo, probe(P[i], i, x, z)); const out: number[] = []; for (let i = 0; i < m; i++) if (F[i] < lo + REACH + (k ? 1.5 : 0) || (P[i].trail && F[i] < REACH / 2 + 4)) out.push(i); return out; });
  // 缓坡的地势：各处高度按距离加权，先算在六米的格点上
  const G = 6, M = Math.ceil((HALF * 2) / G) + 2, lat = new Float32Array(M * M); if (!k) for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { let w = 0, y = 0; for (let n = 0; n < m; n++) { const f = Math.max(0, probe(P[n], n, i * G - HALF, j * G - HALF)) + 3, q = 1 / (f * f * f); w += q; y += Y[n] * q; } lat[j * M + i] = y / w; }
  const o: Near = { c: 0, b: 0, y: 0, l: 0 };
  return (x, z) => {
    const L = cells[cellOf(x, z)]; let c = 1e9, b = 1e9, y = 0; for (const i of L) { const f = probe(P[i], i, x, z); if (f < c) c = f; if (P[i].trail && f < b) { b = f; y = Y[i]; } } o.c = c; o.b = b; o.y = y;
    if (k) { let w = 0, v = 0; for (const i of L) { const q = Math.exp(-k * (F[i] - c)); w += q; v += q * Y[i]; } o.l = v / w; }
    else { const X = clamp((x + HALF) / G, 0, M - 1.001), Z = clamp((z + HALF) / G, 0, M - 1.001), i = Math.floor(X), j = Math.floor(Z), u = X - i, v = Z - j, n = j * M + i; o.l = lerp(lerp(lat[n], lat[n + 1], u), lerp(lat[n + M], lat[n + M + 1], u), v); }
    return o;
  };
}
/** 离可走之处的净距 */
export function clearance(s: Site) { const f = survey(s); return (x: number, z: number) => f(x, z).c; }

/** 到水道中线的距离减去半宽；远处直接给大数 */
function streamOf(s: Site) {
  const R = s.river; if (!R) return null; const p = R.p, m = p.length - 1, cells = new Map<number, number[]>();
  for (let n = 0; n < N * N; n++) { const x = ((n % N) + 0.5) * CELL - HALF, z = (Math.floor(n / N) + 0.5) * CELL - HALF, l: number[] = []; for (let i = 0; i < m; i++) if (one(i, x, z) < REACH / 2 + 4) l.push(i); if (l.length) cells.set(n, l); }
  function one(i: number, x: number, z: number) { const a = p[i], b = p[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)); return Math.sqrt((x - a[0] - dx * t) ** 2 + (z - a[1] - dz * t) ** 2) - lerp(a[2], b[2], t); }
  return (x: number, z: number) => { const l = cells.get(cellOf(x, z)); let d = 1e9; if (l) for (const i of l) d = Math.min(d, one(i, x, z)); return d; };
}

/** 生成地形函数。先给大势，再起山丘，削平小路与场地，最后开潭开河 */
export function heightOf(s: Site): (x: number, z: number) => number {
  const { q, bone, discs, relief: T } = s;
  if (bone === 'float') return (x, z) => {
    let h = -60; for (const d of discs) { const dx = x - d.x, dz = z - d.z, w = d.r * 1.16; if (dx > w || dx < -w || dz > w || dz < -w) continue; const L = Math.hypot(dx, dz); if (L < rimOf(d, Math.atan2(dz, dx), q)) h = Math.max(h, d.y + islet(d, x, z, L, q)); } return h > -9 ? h + mound(s, x, z) : h;
  };
  const near = survey(s), stream = streamOf(s), S = s.start, [fx, fz] = s.fwd, isle = bone === 'isle', R = s.ring;
  return (x, z) => {
    const n1 = fbm(x * 0.09 + q, 0, z * 0.09, 3), rr = Math.sqrt(x * x + z * z); let h: number;
    if (isle) {
      const n2 = fbm(x * 0.03 + q, 5, z * 0.03, 3), e = rr - s.half + (s.ice ? 9.5 : 6) + (n2 - 0.5) * (s.ice ? 5 : 26); h = -2.2; if (e > 0) h += (s.ice ? 7 + 9 * n1 : (5 + 15 * n1) * smooth(0.36, 0.56, n2)) * (0.3 * smooth(0, 14, e) + 0.7 * smooth(4, 7, e)); // 水面上只余几带远岸，冰面则须四合
      for (const d of discs) { const dx = x - d.x, dz = z - d.z, L = Math.sqrt(dx * dx + dz * dz); if (L > d.r + d.e + 1) continue; h = Math.max(h, lerp(d.y + islet(d, x, z, L, q), -2.2, smooth(d.r, d.r + d.e, L + (fbm(x * 0.3 + q, 1, z * 0.3, 2) - 0.5) * 1.5)) + (n1 - 0.5) * 0.3 * smooth(d.r * 0.8, d.r, L)); } if (h > 0) h += mound(s, x, z);
    } else {
      const X = x + (fbm(x * 0.1, q, z * 0.1, 2) - 0.5) * T.warp, Z = z + (fbm(x * 0.1, q + 9, z * 0.1, 2) - 0.5) * T.warp; let l = 0; if (T.step) l = near(X, Z).l;
      const f = near(x, z), c = f.c, b = f.b, y = f.y; h = (T.step ? lerp(f.l, l, smooth(1, 5, c)) : f.l) + (n1 * 0.85 - 0.42) * smooth(0.3, 4, c);
      const u = (x - S.x) * -fz + (z - S.z) * fx, v = (x - S.x) * fx + (z - S.z) * fz, back = smooth(2, -5, v) * smooth(17, 10, Math.abs(u)); // 起点身后留给镜头
      if (c > 2) {
        h += T.roll * (fbm(x * 0.05 + q, 4, z * 0.05, 3) - 0.38) * smooth(2, 12, c); const w = c + (fbm(x * 0.11 + q, 5, z * 0.11, 3) - 0.5) * T.rough, out = smooth(R - 4, R + 6, rr);
        if (T.fall) { h = lerp(h, -18, smooth(T.w, T.w + 6, w)); }
        else {
          const n2 = smooth(0.3, 0.7, fbm(x * 0.035 + q, 8, z * 0.035, 3)), W = lerp(T.wi, T.w, out), up = lerp(T.rise * 1.5, T.rise, out) * (1 - back * 0.55), M = lerp(lerp(T.mi[0], T.mi[1], n2), lerp(T.mo[0], T.mo[1], n2) * (1 - back * 0.55), out);
          // 外缘与峡壁有一道陡坎，内里的丘陵缓而可登
          if (w > W) { const crag = lerp(T.crag, 0.75, out); h += M * ((1 - crag) * smooth(W, W + up, w) + crag * smooth(W + up * 0.3, W + up * 0.3 + 2.4 - back * out, w)); if (w > W + up) h += (fbm(x * 0.07 + q, 12, z * 0.07, 3) - 0.4) * M * 0.6 * smooth(W + up, W + up + 14, w); }
        }
      }
      h += mound(s, x, z);
      if (b < T.edge) h = lerp(h, y, 1 - smooth(0.1, T.edge, b));
      for (const d of discs) { const dx = x - d.x, dz = z - d.z, e = d.r + d.e; if (dx > e || dx < -e || dz > e || dz < -e) continue; const L = Math.sqrt(dx * dx + dz * dz); if (L < e) h = lerp(d.y, h, smooth(d.r, e, L)); }
    }
    for (const p of s.pools) { const dx = x - p.x, dz = z - p.z, e = p.r + 2.4; if (dx > e || dx < -e || dz > e || dz < -e) continue; const L = Math.sqrt(dx * dx + dz * dz) + (fbm(x * 0.35 + q, 1, z * 0.35, 2) - 0.5) * 1.4; let k = smooth(p.r - 1.6, p.r + 1.2, L); if (p.ri) k = Math.max(k, 1 - smooth(p.ri + 0.3, p.ri + 2, L)); h = lerp(T.fall ? -18 : -1.5, h, k); }
    if (stream) { const d = stream(x, z); if (d < 3) { // 冰河不外流：到山脚便没入崖下
        const e = Math.max(d, s.ice ? (rr - s.half + 16) * 0.8 : -9) + d + (fbm(x * 0.35 + q, 1, z * 0.35, 2) - 0.5) * 1.1; h = bone === 'gorge' ? lerp(-2.2, h, smooth(-0.9, 1.1, e)) : lerp(-1.9, h, smooth(-2.3, 1.5, e)); } }
    return h;
  };
}
/** 遮挡幽处的土丘与崖石 */
export const mound = (s: Pick<Site, 'knolls' | 'q'>, x: number, z: number) => {
  let sum = 0, n = 0; for (const k of s.knolls) { const dx = x - k.x, dz = z - k.z, e = k.r * 1.25 + 1; if (dx > e || dx < -e || dz > e || dz < -e) continue; const L = Math.sqrt(dx * dx + dz * dz) + (noise3(x * 0.5 + s.q, 3, z * 0.5) - 0.5) * 1.3 + (noise3(x * 1.3 + s.q, 7, z * 1.3) - 0.5) * 0.45, y = k.h * (1 - smooth(k.r * 0.3, k.r * 1.18, L)); if (y > 0) { sum += Math.exp(y * 1.7) - 1; n++; } }
  return n ? (Math.log(1 + sum) / 1.7) * (0.9 + 0.2 * noise3(x * 0.8, 5, z * 0.8 + s.q)) : 0; // 相邻的几丘连成一脉，不留尖缝
};
/** 岛上的微微起伏 */
const islet = (d: Site['discs'][number], x: number, z: number, L: number, q: number) => (noise3(x * 0.3 + q, 2, z * 0.3) - 0.5) * 0.22 * smooth(d.r * 0.6, d.r, L);
