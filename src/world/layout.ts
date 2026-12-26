import { clamp, fbm, lerp, smooth } from '../core/noise';

/** 招摇山的地形函数。逻辑(行走)与画面(网格)共用，保证脚踩得准。 */
export const SIZE = 170;
export const WATER_Y = 0;

export const riverZ = (x: number) => 6 + 5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.17 + 1);
export const riverW = (x: number) => 3.2 + 4.5 * Math.exp(-(((x + 14) / 9) ** 2)) + 0.5 * Math.sin(x * 0.4);

export const PATH: [number, number][] = [
  [2.5, 38], [2, 27], [3.5, 20], [4, 16], [4, 3], [5, -5], [7.2, -11], [7.5, -17], [6.6, -21.5],
];

export function pathDist(x: number, z: number) {
  let best = 1e9;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}

export const ALTAR = { x: 6, z: -29.5, r: 7.5 };
/** 当康出没的草甸，也是野外战场。 */
export const MEADOW = { x: 15.5, z: -4.5, r: 8 };
/** 南坡：昼有毕方，夜有文鳐 */
export const GLADE = { x: 13, z: 23.5, r: 8 };
export const BRIDGE = { x: 4, z: 9.4, half: 6.2, w: 1.7 };
export const PAVILION = { x: -11, z: 0, r: 4.1, y: 0.95 };
export const DECK = { x0: -8.6, x1: -2.6, z: -3.4, half: 1.05, y: 0.95 };

export function terrainH(x: number, z: number) {
  const pd = pathDist(x, z);
  const onPath = 1 - smooth(1.6, 4.5, pd);
  let h = 1.05 + 0.9 * fbm(x * 0.09, 0, z * 0.09, 3) * (1 - onPath * 0.7);
  // 北侧台地：路上是缓坡台阶，其余是陡崖
  const edge = -13.6 + (fbm(x * 0.18, 3, 0, 3) - 0.5) * 5 * (1 - onPath);
  const w = lerp(0.7, 2.6, onPath);
  h += 2.7 * smooth(edge + w, edge - w, z);
  // 四周山坡
  const r = Math.hypot(x * 0.95, z + 2);
  h += smooth(36, 66, r) * (7 + 9 * fbm(x * 0.045, 8, z * 0.045, 4));
  h += smooth(26, 40, Math.abs(x)) * 2.2 * fbm(x * 0.12, 2, z * 0.12, 3);
  // 祭坛削平
  const ad = Math.hypot(x - ALTAR.x, z - ALTAR.z);
  h = lerp(4.25, h, smooth(ALTAR.r, ALTAR.r + 3, ad));
  // 草甸放平
  h = lerp(1.35, h, smooth(MEADOW.r * 0.7, MEADOW.r + 3, Math.hypot(x - MEADOW.x, z - MEADOW.z)));
  h = lerp(1.35, h, smooth(GLADE.r * 0.7, GLADE.r + 3, Math.hypot(x - GLADE.x, z - GLADE.z)));
  // 河道
  const d = Math.abs(z - riverZ(x)) - riverW(x) + (fbm(x * 0.35, 1, z * 0.35, 2) - 0.5) * 1.4;
  return lerp(-1.9, h, smooth(-2.6, 1.9, d));
}

export function bridgeY(z: number) {
  const s = (z - BRIDGE.z) / BRIDGE.half;
  return 1.42 + 1.45 * Math.cos((clamp(s, -1, 1) * Math.PI) / 2) ** 1.3;
}

/** 可站立高度：地形、桥、亭、栈道取高者。 */
export function groundH(x: number, z: number) {
  if (Math.hypot(x - ALTAR.x, z - ALTAR.z) < ALTAR.r - 0.1) return 4.37; // 坛面石板
  let h = terrainH(x, z);
  if (Math.abs(x - BRIDGE.x) < BRIDGE.w && Math.abs(z - BRIDGE.z) < BRIDGE.half) h = Math.max(h, bridgeY(z));
  if (Math.hypot(x - PAVILION.x, z - PAVILION.z) < PAVILION.r) h = Math.max(h, PAVILION.y);
  if (x > DECK.x0 && x < DECK.x1 && Math.abs(z - DECK.z) < DECK.half) h = Math.max(h, DECK.y);
  return h;
}

/** 圆形障碍，由各建筑和植被登记。 */
export const blockers: { x: number; z: number; r: number }[] = [];

export function walkable(x: number, z: number, fromH: number) {
  const h = groundH(x, z);
  if (h < -0.42 || Math.abs(h - fromH) > 0.55) return false;
  if (Math.hypot(x, z) > 44) return false;
  return !blockers.some((b) => (b.x - x) ** 2 + (b.z - z) ** 2 < (b.r + 0.3) ** 2);
}
