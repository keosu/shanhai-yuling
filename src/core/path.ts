/** 网格寻路(A*)加视线拉直：点对岸会自己绕桥过去。 */
export function findPath(
  sx: number, sz: number, tx: number, tz: number,
  can: (x: number, z: number, fromH: number) => boolean, height: (x: number, z: number) => number,
  cell = 0.5, half = 46,
): [number, number][] | null {
  const N = Math.round((half * 2) / cell), ix = (v: number) => Math.round((v + half) / cell), wx = (i: number) => i * cell - half;
  const S = ix(sz) * N + ix(sx), T = ix(tz) * N + ix(tx);
  const g = new Float32Array(N * N).fill(Infinity), from = new Int32Array(N * N).fill(-1), done = new Uint8Array(N * N);
  const heap: [number, number][] = [];
  const push = (f: number, n: number) => { let i = heap.push([f, n]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop()!; if (heap.length) { heap[0] = last; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return top[1]; };
  const tc = T % N, tr = (T / N) | 0, H = (n: number) => Math.hypot((n % N) - tc, ((n / N) | 0) - tr);
  g[S] = 0; push(H(S), S);
  let best = S, bestH = H(S);
  while (heap.length) {
    const n = pop(); if (done[n]) continue; done[n] = 1;
    const h = H(n); if (h < bestH) { bestH = h; best = n; } if (n === T) break;
    const c = n % N, r = (n / N) | 0, gy = height(wx(c), wx(r));
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      if ((!dx && !dz) || c + dx < 0 || r + dz < 0 || c + dx >= N || r + dz >= N) continue;
      const m = (r + dz) * N + c + dx; if (done[m]) continue;
      const x = wx(c + dx), z = wx(r + dz); if (!can(x, z, gy)) continue;
      const wet = height(x, z) < 0 ? 2.5 : 1, ng = g[n] + Math.hypot(dx, dz) * wet;
      if (ng < g[m]) { g[m] = ng; from[m] = n; push(ng + H(m), m); }
    }
  }
  if (best === S) return null;
  const raw: [number, number][] = [];
  for (let n = best; n !== -1; n = from[n]) raw.push([wx(n % N), wx((n / N) | 0)]);
  raw.reverse(); raw[0] = [sx, sz]; if (best === T) raw[raw.length - 1] = [tx, tz];
  const clear = (a: [number, number], b: [number, number]) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.2); let h = height(a[0], a[1]);
    for (let i = 1; i <= n; i++) { const x = a[0] + ((b[0] - a[0]) * i) / n, z = a[1] + ((b[1] - a[1]) * i) / n; if (!can(x, z, h)) return false; h = height(x, z); }
    return true;
  };
  const out: [number, number][] = [raw[0]];
  for (let i = 0; i < raw.length - 1;) { let j = Math.min(raw.length - 1, i + 40); while (j > i + 1 && !clear(raw[i], raw[j])) j--; out.push(raw[j]); i = j; }
  return out.slice(1);
}
