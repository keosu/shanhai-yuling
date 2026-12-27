/** 云雾：一域分作三十二格见方，走近便散。存作一串十六进制字。 */
export const CELLS = 32;
export class Fog {
  bits = new Uint8Array(CELLS * CELLS); /** 已散的格数 */ n = 0;
  readonly half: number;
  constructor(half: number, s = '') { this.half = half; if (/^[0-9a-f]{256}$/.test(s)) for (let i = 0; i < 256; i++) { const v = parseInt(s[i], 16); for (let b = 0; b < 4; b++) if (v & (1 << b)) { this.bits[i * 4 + b] = 1; this.n++; } } }
  /** 拨开脚下一圈，有新散的格子则返回 true */
  clear(x: number, z: number, r: number) {
    const w = (this.half * 2) / CELLS, u = (x + this.half) / w, v = (z + this.half) / w, q = r / w, n = this.n;
    for (let j = Math.max(0, Math.floor(v - q)); j <= Math.min(CELLS - 1, v + q); j++) for (let i = Math.max(0, Math.floor(u - q)); i <= Math.min(CELLS - 1, u + q); i++) if (!this.bits[j * CELLS + i] && Math.hypot(i + 0.5 - u, j + 0.5 - v) < q) { this.bits[j * CELLS + i] = 1; this.n++; } return this.n > n;
  }
  seen(x: number, z: number) { const w = (this.half * 2) / CELLS, i = Math.floor((x + this.half) / w), j = Math.floor((z + this.half) / w); return i >= 0 && j >= 0 && i < CELLS && j < CELLS && !!this.bits[j * CELLS + i]; }
  get code() { let s = ''; for (let i = 0; i < 256; i++) { let v = 0; for (let b = 0; b < 4; b++) if (this.bits[i * 4 + b]) v |= 1 << b; s += v.toString(16); } return s; }
}
