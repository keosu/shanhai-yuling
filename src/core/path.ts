/**
 * 寻路：网格 A* 加视线拉直，点对岸会自己绕桥过去。
 * 每格的高低与可否立足只问一次，记在格上反复用；换场景用 forget()，添减障碍用 forget(x, z, r)。
 */
type Can = (x: number, z: number, fromH: number) => boolean;
type High = (x: number, z: number) => number;
const CELL = 0.7, HALF = 91, N = Math.round((HALF * 2) / CELL), M = N * N;
/** ok：0 未问过，1 可立，2 不可。way：向右、左下、下、右下四邻各两位，低位为已问过，高位为走不通 */
const H = new Float32Array(M), ok = new Uint8Array(M), way = new Uint8Array(M), G = new Float32Array(M), F = new Int32Array(M), open = new Uint32Array(M), shut = new Uint32Array(M);
let turn = 0, can0: Can | null = null, high0: High | null = null, heapF = new Float32Array(4096), heapN = new Int32Array(4096), size = 0;
const ix = (v: number) => Math.min(N - 1, Math.max(0, Math.round((v + HALF) / CELL))), wx = (i: number) => i * CELL - HALF;

/** 忘掉一圈内记下的格子；不给参数则全部忘掉 */
export function forget(x?: number, z = 0, r = 0) {
  if (x === undefined) { ok.fill(0); way.fill(0); return; }
  for (let j = ix(z - r - 1); j <= ix(z + r + 1); j++) for (let i = ix(x - r - 1); i <= ix(x + r + 1); i++) ok[j * N + i] = way[j * N + i] = 0;
}
const know = (n: number, can: Can, high: High) => { if (!ok[n]) { const x = wx(n % N), z = wx((n / N) | 0), h = high(x, z); H[n] = h; ok[n] = can(x, z, h) ? 1 : 2; } return ok[n] === 1; };
/** 相邻两格之间能否直走：两端都站得住，中间也可能横着陡坎、桥栏或石头 */
function edge(n: number, dx: number, dz: number, can: Can, high: High) {
  if (dz < 0 || (!dz && dx < 0)) { n += dz * N + dx; dx = -dx; dz = -dz; } const b = (dz ? dx + 2 : 0) * 2; if (!((way[n] >> b) & 1)) {
    const x = wx(n % N), z = wx((n / N) | 0), k = dx && dz ? 6 : 4; let h = H[n], bad = 0; for (let i = 1; i <= k && !bad; i++) { const u = x + (dx * CELL * i) / k, v = z + (dz * CELL * i) / k; if (can(u, v, h)) h = high(u, v); else bad = 2; } way[n] |= (1 | bad) << b;
  } return !((way[n] >> b) & 2);
}
/** 预先问好几行格子，载入时分段调用，头一次寻路便不卡 */
export function survey(can: Can, high: High, row: number, rows: number, half = HALF) { can0 = can; high0 = high; const a = ix(-half), b = ix(half); for (let j = a + row; j < Math.min(b + 1, a + row + rows); j++) for (let i = a; i <= b; i++) { const n = j * N + i; if (!know(n, can, high)) continue; if (i > a && ok[n - 1] === 1) edge(n - 1, 1, 0, can, high); if (j > a) for (let d = -1; d < 2; d++) { const m = n - N - d; if (ok[m] === 1 && Math.abs(H[m] - H[n]) < 1.2) edge(m, d, 1, can, high); } } return a + row + rows <= b; }

const push = (f: number, n: number) => {
  if (size === heapN.length) { const a = new Float32Array(size * 2), b = new Int32Array(size * 2); a.set(heapF); b.set(heapN); heapF = a; heapN = b; }
  let i = size++; while (i) { const p = (i - 1) >> 1; if (heapF[p] <= f) break; heapF[i] = heapF[p]; heapN[i] = heapN[p]; i = p; } heapF[i] = f; heapN[i] = n;
};
const pop = () => { const top = heapN[0], f = heapF[--size], n = heapN[size]; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= size) break; if (c + 1 < size && heapF[c + 1] < heapF[c]) c++; if (heapF[c] >= f) break; heapF[i] = heapF[c]; heapN[i] = heapN[c]; i = c; } heapF[i] = f; heapN[i] = n; return top; };

/** 自 (sx, sz) 走到 (tx, tz)，返回途经的点(不含起点)；到不了则走到最近处，寸步难行则为 null。
 *  若困在陡坡围住的一小块里，便以 loose 再寻一次：准许攀着陡坎出来，走时靠 rail 贴着路线 */
export function findPath(sx: number, sz: number, tx: number, tz: number, can: Can, height: High, loose = false): [number, number][] | null {
  if (can !== can0 || height !== high0) { forget(); can0 = can; high0 = height; }
  turn++; size = 0; const S = ix(sz) * N + ix(sx), T = ix(tz) * N + ix(tx), tc = T % N, tr = (T / N) | 0; if (S === T) return Math.hypot(tx - sx, tz - sz) > 0.05 && can(tx, tz, height(sx, sz)) ? [[tx, tz]] : null;
  // 八向距离作估价，与格上的步法一致，少翻冤枉格
  const est = (n: number) => { const a = Math.abs((n % N) - tc), b = Math.abs(((n / N) | 0) - tr); return a > b ? a + b * 0.4142 : b + a * 0.4142; };
  const clear = (a: [number, number], b: [number, number]) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2); let h = height(a[0], a[1]); for (let i = 1; i <= n; i++) { const x = a[0] + ((b[0] - a[0]) * i) / n, z = a[1] + ((b[1] - a[1]) * i) / n; if (!can(x, z, h)) return false; h = height(x, z); } return true; };
  // 起步：四周的格子里，只取站得住、又能从脚下直走过去的
  let best = -1, bestH = 1e9; const c0 = S % N, r0 = (S / N) | 0; for (let q = 1; q <= 2 && best < 0; q++) for (let dz = -q; dz <= q; dz++) for (let dx = -q; dx <= q; dx++) {
    const c = c0 + dx, r = r0 + dz; if (c < 0 || r < 0 || c >= N || r >= N) continue; const m = r * N + c, x = wx(c), z = wx(r); if (!know(m, can, height) || !clear([sx, sz], [x, z])) continue; G[m] = Math.hypot(x - sx, z - sz) / CELL; F[m] = -1; open[m] = turn; push(G[m] + est(m), m); if (est(m) < bestH) { bestH = est(m); best = m; }
  }
  if (best < 0) return null; const e0 = est(S); let seen = 0;
  while (size) {
    const n = pop(); if (shut[n] === turn) continue; shut[n] = turn; seen++; const e = est(n); if (e < bestH) { bestH = e; best = n; } if (n === T) break;
    const c = n % N, r = (n / N) | 0, h = H[n];
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      if ((!dx && !dz) || c + dx < 0 || r + dz < 0 || c + dx >= N || r + dz >= N) continue; const m = n + dz * N + dx; if (shut[m] === turn || (!know(m, can, height) && !loose)) continue;
      const far = dx && dz ? 1.4142 : 1, up = Math.abs(H[m] - h); const hard = up > 0.18 + far * CELL * 0.95 || (far > 1 && (!know(n + dx, can, height) || !know(n + dz * N, can, height))) || ok[m] !== 1 || ok[n] !== 1 || !edge(n, dx, dz, can, height); if (hard && (!loose || up > far * 1.3 || H[m] < -0.4)) continue;
      const g = G[n] + far * (hard ? 9 : H[m] < 0 ? 2.5 : 1 + up * 0.25); if (open[m] !== turn || g < G[m]) { open[m] = turn; G[m] = g; F[m] = n; push(g + est(m), m); }
    }
  }
  if (best !== T && !loose && seen < 500 && know(T, can, height)) return findPath(sx, sz, tx, tz, can, height, true);
  if (best !== T && bestH >= e0) return null; // 挪不近半步
  const raw: [number, number][] = []; for (let n = best; n !== -1; n = F[n]) raw.push([wx(n % N), wx((n / N) | 0)]); raw.push([sx, sz]); raw.reverse(); if (best === T) { const l = raw[raw.length - 1], b = raw[raw.length - 2]; if (raw.length > 2 && clear(b, [tx, tz])) raw[raw.length - 1] = [tx, tz]; else if (clear(l, [tx, tz])) raw.push([tx, tz]); }
  // 拉直：先成倍往前探，再折半收拢，省去逐格回试
  const out: [number, number][] = []; for (let i = 0; i < raw.length - 1;) { let lo = 1, hi = 2; while (i + hi < raw.length && hi <= 48 && clear(raw[i], raw[i + hi])) { lo = hi; hi *= 2; } hi = Math.min(hi, raw.length - i); while (hi - lo > 1) { const m = (lo + hi) >> 1; if (clear(raw[i], raw[i + m])) lo = m; else hi = m; } out.push(raw[i + lo]); i += lo; }
  return out;
}

/** 循路受阻时贴回路线：路线已逐段核实，从 (x, z) 朝 a→b 一段上稍前的点挪 step 米 */
export function rail(x: number, z: number, a: [number, number], b: [number, number], step: number): [number, number] {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, t = Math.min(L, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / L) + 0.4), u = a[0] + (dx * t) / L - x, v = a[1] + (dz * t) / L - z, k = Math.min(1, step / (Math.hypot(u, v) || 1)); return [x + u * k, z + v * k];
}
