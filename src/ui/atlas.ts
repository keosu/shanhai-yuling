/** 舆图：一域的水墨小图、云雾与标记。右上圆镜与册中大图共用。 */
import { CELLS, Fog } from '../core/fog';
import { h } from './dom';

/** 图上一处。known 为已走近看清；done 为已清、已取 */
export interface Mark { id: string; x: number; z: number; sign: string; name: string; note: string; kind: 'camp' | 'gift' | 'nook' | 'gate'; el: number; done: boolean; known: boolean }
/** 底图。at 把世界坐标换到图上，左上为零、右下为一 */
export interface Chart { canvas: HTMLCanvasElement; at(x: number, z: number): [number, number] }
export interface Me { x: number; z: number; yaw: number }

const INK = ['#5b7f52', '#b04a2c', '#94693a', '#a98436', '#3f7391'], cv = (n: number) => { const c = document.createElement('canvas'); c.width = c.height = n; return c; }, CLEAR = 17;
/** 云纸：未到之处的底色与云头 */
const cloud = (() => { let c: HTMLCanvasElement | null = null; return () => { if (c) return c; c = cv(256); const g = c.getContext('2d')!; g.fillStyle = '#ddd2b4'; g.fillRect(0, 0, 256, 256); let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const x = r() * 256, y = r() * 256, q = 14 + r() * 30, a = g.createRadialGradient(x, y, 0, x, y, q); a.addColorStop(0, i % 2 ? 'rgba(255,250,234,.5)' : 'rgba(150,132,96,.22)'); a.addColorStop(1, 'rgba(255,250,234,0)'); g.fillStyle = a; g.fillRect(0, 0, 256, 256); }
  g.strokeStyle = 'rgba(120,96,58,.34)'; g.lineWidth = 1.1; for (let i = 0; i < 26; i++) { const x = r() * 256, y = r() * 256, k = 5 + r() * 6; g.beginPath(); g.arc(x, y, k, Math.PI, 0); g.arc(x + k * 1.7, y + k * 0.25, k * 0.75, Math.PI * 1.1, 0.4); g.moveTo(x + k * 0.5, y); g.arc(x, y, k * 0.5, 0, Math.PI * 1.5, true); g.stroke(); } return c; }; })();
const dot = (() => { let c: HTMLCanvasElement | null = null; return () => { if (c) return c; c = cv(64); const g = c.getContext('2d')!, a = g.createRadialGradient(32, 32, 6, 32, 32, 32); a.addColorStop(0, '#000'); a.addColorStop(0.55, 'rgba(0,0,0,.85)'); a.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = a; g.fillRect(0, 0, 64, 64); return c; }; })();

export class Atlas {
  fog = new Fog(85); half = 85; private map: Chart | null = null; private mist = cv(256); private stale = true;
  mini = h('button', '', '<canvas></canvas><i class="rim"></i><em>北</em><span>图</span>'); private c: CanvasRenderingContext2D; private wait = 0; private px = 0;
  /** 图上诸处，由主程序给出 */ marks: () => Mark[] = () => []; /** 眼下引路所指 */ goal: { x: number; z: number } | null = null;
  constructor(open: () => void) { this.mini.id = 'mini'; this.mini.ariaLabel = '山海图'; this.mini.onclick = open; this.c = this.mini.querySelector('canvas')!.getContext('2d')!; }
  load(map: Chart, half: number, code: string) { this.map = map; this.half = half; this.fog = new Fog(half, code); this.stale = true; this.wait = 0; }
  /** 走过便拨开云雾 */
  walk(x: number, z: number) { const n = this.fog.clear(x, z, CLEAR); if (n) this.stale = true; return n; }
  private clouds() {
    if (!this.stale) return this.mist; this.stale = false; const g = this.mist.getContext('2d')!, w = 256 / CELLS, d = dot(), R = w * 1.75; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 256, 256); g.drawImage(cloud(), 0, 0); g.globalCompositeOperation = 'destination-out';
    for (let j = 0; j < CELLS; j++) for (let i = 0; i < CELLS; i++) if (this.fog.bits[j * CELLS + i]) g.drawImage(d, (i + 0.5) * w - R, (j + 0.5) * w - R, R * 2, R * 2); return this.mist;
  }
  /** 以 (cx,cz) 为心、span 米见方，画底图、云雾与来者 */
  paint(g: CanvasRenderingContext2D, S: number, cx: number, cz: number, span: number, rot: number, me: Me | null) {
    const k = S / span, H = this.half; g.save(); g.fillStyle = '#d8ccad'; g.fillRect(0, 0, S, S); g.translate(S / 2, S / 2); g.rotate(rot); g.scale(k, k); g.translate(-cx, -cz); g.imageSmoothingQuality = 'high';
    if (this.map) { const [u0, v0] = this.map.at(0, 0), [u1, v1] = this.map.at(1, 1), w = 1 / (u1 - u0), l = 1 / (v1 - v0); g.drawImage(this.map.canvas, -u0 * w, -v0 * l, w, l); } g.drawImage(this.clouds(), -H, -H, H * 2, H * 2); g.restore();
    if (me) { const [x, y] = this.spot(S, cx, cz, span, rot, me.x, me.z); g.save(); g.translate(x, y); g.rotate(rot + Math.PI - me.yaw); const r = S * 0.034; g.shadowColor = 'rgba(20,12,6,.6)'; g.shadowBlur = r * 0.6; g.beginPath(); g.moveTo(0, -r * 1.7); g.quadraticCurveTo(r * 1.25, r * 0.4, r, r); g.quadraticCurveTo(0, r * 0.45, -r, r); g.quadraticCurveTo(-r * 1.25, r * 0.4, 0, -r * 1.7); g.fillStyle = '#a5281c'; g.fill(); g.shadowBlur = 0; g.lineWidth = r * 0.24; g.strokeStyle = '#fbf1d6'; g.stroke(); g.restore(); }
  }
  private spot(S: number, cx: number, cz: number, span: number, rot: number, x: number, z: number) { const k = S / span, u = (x - cx) * k, v = (z - cz) * k, c = Math.cos(rot), s = Math.sin(rot); return [S / 2 + u * c - v * s, S / 2 + u * s + v * c]; }
  /** 圆镜：以人为心，镜头所向在上。一息约画十五回 */
  frame(dt: number, me: Me, view: number, t: number) {
    if ((this.wait -= dt) > 0 || !this.map) return; this.wait = 0.066; const e = this.c.canvas, W = Math.round(e.clientWidth * Math.min(2, devicePixelRatio)); if (!W) return; if (W !== this.px) { e.width = e.height = W; this.px = W; }
    const g = this.c, S = W, span = 78, R = S / 2, m = S * 0.062; this.paint(g, S, me.x, me.z, span, view, me); g.textAlign = 'center'; g.textBaseline = 'middle';
    const list = this.marks().filter((q) => q.known || q.kind !== 'nook').sort((a, b) => +b.done - +a.done); for (const q of list) {
      let [x, y] = this.spot(S, me.x, me.z, span, view, q.x, q.z); const dx = x - R, dy = y - R, L = Math.hypot(dx, dy), max = R - m * 1.5, out = L > max, goal = this.goal && Math.hypot(this.goal.x - q.x, this.goal.z - q.z) < 1; if (out) { if (!goal && (q.done || q.kind === 'nook')) continue; x = R + (dx / L) * max; y = R + (dy / L) * max; }
      const r = m * (q.done ? 0.62 : out && !goal ? 0.72 : q.kind === 'nook' ? 0.8 : 1) * (goal ? 1.08 + Math.sin(t * 4) * 0.08 : 1); g.save(); g.translate(x, y); g.globalAlpha = q.done ? 0.5 : 1; g.beginPath(); if (q.kind === 'nook') { g.moveTo(0, -r * 1.25); g.lineTo(r * 1.25, 0); g.lineTo(0, r * 1.25); g.lineTo(-r * 1.25, 0); g.closePath(); } else g.arc(0, 0, r, 0, 7);
      g.fillStyle = q.done ? '#6b5a44' : q.kind === 'gate' ? '#2c5a4c' : q.kind === 'nook' ? '#c08a2c' : q.known ? INK[q.el] : '#7c2016'; g.shadowColor = 'rgba(20,12,6,.55)'; g.shadowBlur = r * 0.5; g.fill(); g.shadowBlur = 0; g.lineWidth = r * 0.16; g.strokeStyle = goal ? '#fff3c4' : '#f0ddae'; g.stroke();
      g.fillStyle = '#fbf1d6'; g.font = `${(r * 1.35).toFixed(1)}px "Yuling Brush","Yuling Kai",serif`; g.fillText(q.known ? q.sign : q.kind === 'gate' ? '门' : '？', 0, r * 0.08); g.restore();
    }
    const q = e.clientWidth * 0.545; (this.mini.children[2] as HTMLElement).style.transform = `translate(-50%, -50%) translate(${(Math.sin(view) * q).toFixed(1)}px, ${(-Math.cos(view) * q).toFixed(1)}px)`;
  }
}
