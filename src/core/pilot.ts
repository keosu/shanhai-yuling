import { inZone, type Duel } from './duel.ts';

/** 随心时替人走位：让开朱砂痕与飞弹，不离敌太远也不贴身。返回想走的方向，不必动则为 null */
export function drift(d: Duel): { x: number; z: number } | null {
  const h = d.hero, F = d.set.field, f = d.aim(), out = (x: number, z: number) => { const L = Math.hypot(x, z) || 1; x /= L; z /= L; const nx = h.x + x * 1.6 - F.x, nz = h.z + z * 1.6 - F.z; if (Math.hypot(nx, nz) > F.r - 0.8) { const s = Math.sign(nx * z - nz * x) || 1, k = Math.hypot(nx, nz); return { x: (nz / k) * s * -1, z: (nx / k) * s }; } return { x, z }; };
  // 灵犀也有失察：约三成的招看不见，看见了也要等红痕将满才动
  const z = d.zones.find((q) => !q.soft && (q.live > 0 || q.t < 0.62) && (q.id * 7 + d.taken) % 10 > 2 && inZone(q, h.x, h.z, 0.5));
  if (z) { const dx = h.x - z.x, dz = h.z - z.z; if (z.k === 'circle') return Math.hypot(dx, dz) < 0.2 ? out(1, 0.3) : out(dx, dz); const s = dx * Math.cos(z.yaw) - dz * Math.sin(z.yaw) >= 0 ? 1 : -1; return out(Math.cos(z.yaw) * s, -Math.sin(z.yaw) * s); }
  for (const s of d.shots) { const dx = h.x - s.x, dz = h.z - s.z, v = Math.hypot(s.vx, s.vz), a = (dx * s.vx + dz * s.vz) / v, b = (dx * s.vz - dz * s.vx) / v; if (s.id % 3 && a > 0 && a < 2.6 && Math.abs(b) < 1) { const k = b >= 0 ? 1 : -1; return out(s.vz * k, -s.vx * k); } }
  if (!f) return null; const dx = f.x - h.x, dz = f.z - h.z, L = Math.hypot(dx, dz); if (L > 7.5) return out(dx, dz); return L < f.r + 1.6 ? out(-dx, -dz) : null;
}
