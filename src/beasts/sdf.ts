import * as THREE from 'three';
import { clamp, lerp } from '../core/noise';

/** 隐式体块：带缩放与旋转的变径胶囊(两端重合即椭球)。多块平滑相融，得到连贯的肩、胸、臀与关节。 */
export interface Prim { b: number; part: number; ax: number; ay: number; az: number; dx: number; dy: number; dz: number; dd: number; ra: number; rb: number; ix: number; iy: number; iz: number; m: number[] | null; k: number; c: THREE.Color | null; cut: boolean; reach: number }

export function dist(p: Prim, x: number, y: number, z: number) {
  let X = x - p.ax, Y = y - p.ay, Z = z - p.az; const m = p.m;
  if (m) { const a = m[0] * X + m[1] * Y + m[2] * Z, b = m[3] * X + m[4] * Y + m[5] * Z, c = m[6] * X + m[7] * Y + m[8] * Z; X = a; Y = b; Z = c; }
  X *= p.ix; Y *= p.iy; Z *= p.iz; let t = 0;
  if (p.dd > 0) { t = (X * p.dx + Y * p.dy + Z * p.dz) / p.dd; t = t < 0 ? 0 : t > 1 ? 1 : t; X -= p.dx * t; Y -= p.dy * t; Z -= p.dz * t; }
  const L = Math.sqrt(X * X + Y * Y + Z * Z) || 1e-6, gx = X * p.ix, gy = Y * p.iy, gz = Z * p.iz;
  return ((L - p.ra - (p.rb - p.ra) * t) * L) / (Math.sqrt(gx * gx + gy * gy + gz * gz) || 1e-6);
}
export function field(ps: Prim[], x: number, y: number, z: number) {
  let f = 1e3; for (const p of ps) if (!p.cut) { const d = dist(p, x, y, z), h = p.k - Math.abs(d - f); f = Math.min(f, d) - (h > 0 ? (h * h) / (4 * p.k) : 0); }
  for (const p of ps) if (p.cut) { const d = -dist(p, x, y, z), h = p.k - Math.abs(d - f); f = Math.max(f, d) + (h > 0 ? (h * h) / (4 * p.k) : 0); } return f;
}
const E = 0.004;
export function grad(ps: Prim[], x: number, y: number, z: number, o: THREE.Vector3) { return o.set(field(ps, x + E, y, z) - field(ps, x - E, y, z), field(ps, x, y + E, z) - field(ps, x, y - E, z), field(ps, x, y, z + E) - field(ps, x, y, z - E)).multiplyScalar(0.5 / E); }

/** 四面体差分，比六点省三分之一 */
const e4 = 0.003, slope = (ps: Prim[], x: number, y: number, z: number, o: THREE.Vector3) => { const a = field(ps, x + e4, y - e4, z - e4), b = field(ps, x - e4, y - e4, z + e4), c = field(ps, x - e4, y + e4, z - e4), d = field(ps, x + e4, y + e4, z + e4); return o.set(a - b - c + d, c + d - a - b, b + d - a - c).multiplyScalar(0.25 / e4); };
export interface Surf { pos: number[]; nor: number[]; ao: number[]; idx: number[]; /** 每个顶点附近的体块 */ near: Prim[][] }
/** 表面网格化(surface nets)，顶点再投影回曲面；只计算表面附近的格子。 */
export function polygonize(ps: Prim[], cell: number): Surf {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of ps) if (!p.cut) { const a = [p.ax, p.ay, p.az]; for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], a[i] - p.reach); hi[i] = Math.max(hi[i], a[i] + p.reach); } }
  const N = 5, kM = Math.max(...ps.map((p) => p.k)), n = [0, 1, 2].map((i) => (Math.ceil((hi[i] - lo[i] + cell * 4) / cell / N) + 0) * N + 1), [nx, ny, nz] = n, ox = lo[0] - cell * 2, oy = lo[1] - cell * 2, oz = lo[2] - cell * 2;
  const F = new Float32Array(nx * ny * nz).fill(NaN), at = (i: number, j: number, k: number) => i + nx * (j + ny * k), R = cell * N * 0.87, blocks: { i: number; j: number; k: number; ps: Prim[] }[] = [];
  for (let k = 0; k < nz - 1; k += N) for (let j = 0; j < ny - 1; j += N) for (let i = 0; i < nx - 1; i += N) {
    const x = ox + (i + N / 2) * cell, y = oy + (j + N / 2) * cell, z = oz + (k + N / 2) * cell, near: Prim[] = []; let mn = 1e9;
    for (const p of ps) { const d = dist(p, x, y, z); if (!p.cut) mn = Math.min(mn, d); if (d < R * 1.6 + p.k) near.push(p); }
    if (mn > R * 1.4 + kM * 0.6 || (mn < -R * 1.8 && !near.some((p) => p.cut)) || !near.length) continue;
    blocks.push({ i, j, k, ps: near });
    for (let c = 0; c <= N; c++) for (let b = 0; b <= N; b++) for (let a = 0; a <= N; a++) { const q = at(i + a, j + b, k + c); if (F[q] !== F[q]) F[q] = field(near, ox + (i + a) * cell, oy + (j + b) * cell, oz + (k + c) * cell); }
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), pos: number[] = [], nor: number[] = [], ao: number[] = [], idx: number[] = [], near: Prim[][] = [], g = new THREE.Vector3(), v = new THREE.Vector3();
  const CO = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], f = new Float32Array(8);
  for (const B of blocks) for (let c = 0; c < N; c++) for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) {
    const i = B.i + a, j = B.j + b, k = B.k + c; let s = 0; for (let e = 0; e < 8; e++) { f[e] = F[at(i + CO[e][0], j + CO[e][1], k + CO[e][2])]; if (f[e] < 0) s++; } if (s === 0 || s === 8) continue;
    v.set(0, 0, 0); let m = 0; for (const [p, q] of ED) if (f[p] < 0 !== f[q] < 0) { const t = f[p] / (f[p] - f[q]); v.x += lerp(CO[p][0], CO[q][0], t); v.y += lerp(CO[p][1], CO[q][1], t); v.z += lerp(CO[p][2], CO[q][2], t); m++; }
    v.multiplyScalar(cell / m); v.x += ox + i * cell; v.y += oy + j * cell; v.z += oz + k * cell;
    slope(B.ps, v.x, v.y, v.z, g); const L = g.lengthSq() || 1; for (let r = 0; r < 2; r++) v.addScaledVector(g, clamp(-field(B.ps, v.x, v.y, v.z) / L, -cell * 0.6, cell * 0.6));
    slope(B.ps, v.x, v.y, v.z, g).normalize(); near.push(B.ps); id[at(i, j, k)] = pos.length / 3; pos.push(v.x, v.y, v.z); nor.push(g.x, g.y, g.z);
    let o = 0; for (const [h, w] of [[2, 0.55], [6, 0.45]]) { const H = h * cell, d = field(h > 3 ? ps : B.ps, v.x + g.x * H, v.y + g.y * H, v.z + g.z * H); o += clamp((H - d) / H) * w; } ao.push(1 - o);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); };
  for (const B of blocks) for (let c = 0; c < N; c++) for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) {
    const i = B.i + a, j = B.j + b, k = B.k + c, f0 = F[at(i, j, k)] < 0;
    if (j > 0 && k > 0 && f0 !== F[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j - 1, k)], id[at(i, j, k)], !f0);
    if (i > 0 && k > 0 && f0 !== F[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k - 1)], id[at(i, j, k)], !f0);
    if (i > 0 && j > 0 && f0 !== F[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i - 1, j, k)], id[at(i, j, k)], !f0);
  }
  return { pos, nor, ao, idx, near };
}
