/** 引路：目标在画外时，屏边悬一枚罗盘小印指向它，点一下便走过去；又有流光沿路飞去。 */
import * as THREE from 'three';
import type { Effects } from '../fx/effects';
import { P } from '../fx/particles';
import { V } from '../render/geo';
import type { View } from '../render/view';
import { groundH } from '../world/layout';
import { h } from './dom';

export interface Goal { x: number; z: number; sign: string; name: string }
export class Guide {
  root = h('button', 'md', '<span></span><small></small><i></i><em></em>'); private g: Goal | null = null; private next = 1.2; private on = false; private p = new THREE.Vector3();
  constructor(private view: View, private eff: Effects, private path: (x: number, z: number) => [number, number][] | null, go: (g: Goal) => void) { this.root.id = 'way'; this.root.onclick = () => { if (this.g) go(this.g); }; document.body.append(this.root); }
  frame(dt: number, g: Goal | null, pos: THREE.Vector3, still: boolean) {
    if (g?.sign !== this.g?.sign && g) { this.root.children[0].textContent = g.sign; this.root.children[1].textContent = g.name; this.root.ariaLabel = `走向${g.name}`; } if (!g || !this.g || g.x !== this.g.x || g.z !== this.g.z) this.next = 0.7; this.g = g;
    let show = false; if (g) {
      const c = this.view.camera, p = this.p.set(g.x, groundH(g.x, g.z) + 1.2, g.z).applyMatrix4(c.matrixWorldInverse), back = p.z > -0.5; let x: number, y: number; if (back) { x = p.x; y = p.y - 3; const m = Math.max(Math.abs(x), Math.abs(y), 0.01); x = (x / m) * 2; y = (y / m) * 2; } else { p.applyMatrix4(c.projectionMatrix); x = p.x; y = p.y; }
      show = back || Math.abs(x) > 0.94 || y > 1 || y < -0.9; if (show) { const k = Math.min(0.9 / Math.max(Math.abs(x), 0.01), 0.62 / Math.max(Math.abs(y), 0.01), 1), s = this.root.style; s.left = `${Math.max(14, (x * k + 1) * 50).toFixed(1)}%`; s.top = `${((1 - y * k) * 50 + 4).toFixed(1)}%`; s.setProperty('--a', `${Math.atan2(x * innerWidth, y * innerHeight).toFixed(2)}rad`); }
      const d = Math.hypot(g.x - pos.x, g.z - pos.z); this.next -= dt * (still ? 1 : 0.45); if (this.next <= 0) { this.next = 3.4; if (d > 5.5) this.light(pos, g); }
    }
    if (show !== this.on) { this.on = show; this.root.classList.toggle('on', show); }
  }
  /** 一道流光自主角身前沿路而去，至多十六步 */
  private light(pos: THREE.Vector3, g: Goal) {
    const w = this.path(g.x, g.z); if (!w?.length) return; const pts = [V(pos.x, 0, pos.z), ...w.map(([x, z]) => V(x, 0, z))], cur = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), L = cur.getLength(), far = Math.min(1, 16 / L), at = V(pos.x, pos.y + 1, pos.z); let k = 0;
    const end = this.eff.ribbon(() => at, 0.13, 0xe6b860, { hi: 0xfff2cc, n: 34, bright: 1.7 }); this.eff.every((dt) => { k += (dt * 9.5) / L; const q = Math.min(k, far); cur.getPointAt(q, at); at.y = groundH(at.x, at.z) + 0.75 + Math.sin(k * L * 0.9) * 0.28; if (Math.random() < 0.5) this.eff.fx.emit(1, { tex: P.glint, at, life: [0.5, 1], size: [0.1, 0.24], col: 0xffe6a8, bright: 1.5, add: 1, spin: 2 }); if (k >= far) { end(); this.eff.glints(at, 8, 0xffe6a8, 0.4, 0.8); return true; } });
  }
}
