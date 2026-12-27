import * as THREE from 'three';
import { G } from '../render/shared';
import { P, Particles, burst, rnd, spread } from '../fx/particles';
import { rng } from '../core/noise';
import { groundH, onSite, roadside, terrainH } from './layout';
import { LOOKS } from './looks';

/** 环境回应：草被踩倒再弹起、水面涟漪、脚步尘土与水花、惊飞的蝴蝶。 */
export class Interact {
  private N = 192; private data = new Uint8Array(192 * 192); private live = new Map<number, number>(); private tex: THREE.DataTexture; private ri = 0;
  private flies: { g: THREE.Group; l: THREE.Mesh; r: THREE.Mesh; home: THREE.Vector3; ph: number; calm: number }[] = [];
  constructor(scene: THREE.Scene, public fx: Particles) {
    this.tex = new THREE.DataTexture(this.data, this.N, this.N, THREE.RedFormat); this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter; this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping; this.tex.needsUpdate = true; G.uTramp.value = this.tex; // 每九十六米重复一次，图再大也够用
    const wing = new THREE.CircleGeometry(0.075, 7).scale(1, 1.25, 1).rotateX(-Math.PI / 2).translate(0.07, 0, 0), r = rng(31), cols = [0xf6efe0, 0xe9c9a0, 0xb9cfe0];
    for (let i = 0; i < 9; i++) {
      const m = new THREE.MeshLambertMaterial({ color: cols[i % 3], side: THREE.DoubleSide, emissive: cols[i % 3], emissiveIntensity: 0.15 }), g = new THREE.Group(), R = new THREE.Mesh(wing, m), L = new THREE.Mesh(wing, m); L.scale.x = -1; g.add(L, R); scene.add(g);
      const f = { g, l: L, r: R, home: new THREE.Vector3(), ph: r() * 9, calm: 0 }; this.rehome(f.home, 4 + r() * 12, 14 + r() * 12); g.position.copy(f.home); this.flies.push(f);
    }
    // 换场景：草弹起，蝴蝶只在有花草的地方出现，并搬到路边
    onSite.add((s) => { this.live.clear(); this.data.fill(0); this.tex.needsUpdate = true; const on = !!LOOKS[s.look]?.flies; for (const f of this.flies) { f.g.visible = on; if (on) { const a = Math.random() * 6.283, d = 3 + Math.random() * 14; this.rehome(f.home, s.field.x + Math.cos(a) * d, s.field.z + Math.sin(a) * d); f.g.position.copy(f.home); } } });
  }
  private rehome(h: THREE.Vector3, cx: number, cz: number) { for (let i = 0; i < 20; i++) { const x = cx + rnd(7), z = cz + rnd(7); if (terrainH(x, z) > 0.6) { h.set(x, terrainH(x, z) + 0.45 + Math.random() * 0.6, z); return; } } }
  press(x: number, z: number, r: number, amt = 1) {
    const N = this.N, cx = (x / 96 + 0.5) * N, cz = (z / 96 + 0.5) * N, R = (r / 96) * N, k = Math.ceil(R);
    for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) { const X = Math.round(cx) + i, Z = Math.round(cz) + j, v = amt * Math.max(0, 1 - Math.hypot(X - cx, Z - cz) / R), id = (((Z % N) + N) % N) * N + (((X % N) + N) % N); if (v > (this.live.get(id) ?? 0)) this.live.set(id, v); }
  }
  ripple(x: number, z: number, s = 1) { G.uRip.value[this.ri = (this.ri + 1) % 12].set(x, z, G.uTime.value, s); }
  splash(p: THREE.Vector3, k = 1) {
    this.ripple(p.x, p.z, 0.7 * k);
    this.fx.emit(Math.round(9 * k), { tex: P.drop, at: spread(p.clone().setY(0.03), 0.12 * k), vel: () => new THREE.Vector3(rnd(1.1 * k), rnd(1.2, 2.6) * Math.sqrt(k), rnd(1.1 * k)), life: [0.35, 0.65], size: [0.04, 0.09], col: 0xdff2f2, alpha: 0.85, grav: 8 });
    this.fx.emit(Math.round(2 * k), { tex: P.smoke, at: p.clone().setY(0.08), vel: burst([0.1, 0.4], 0.3), life: [0.3, 0.6], size: [0.25, 0.45], grow: 1.8, col: 0xf2fafa, alpha: 0.35 });
  }
  /** 脚掌落地一刻 */
  step(p: THREE.Vector3, speed: number) {
    const th = terrainH(p.x, p.z), k = Math.min(1.4, speed / 4);
    if (th < 0.02 && groundH(p.x, p.z) - th < 0.05) { this.splash(p, 0.6 + k * 0.7); return 'water' as const; }
    const hard = groundH(p.x, p.z) - th > 0.05 || roadside(p.x, p.z) < -0.15;
    if (hard) this.fx.emit(2, { tex: P.smoke, at: spread(p, 0.08), vel: burst([0.1, 0.35], 0.15), life: [0.35, 0.7], size: [0.14, 0.26], grow: 2.2, col: 0xcfc4ad, alpha: 0.28 * k, drag: 2 });
    else {
      this.press(p.x, p.z, 0.75, 0.9);
      this.fx.emit(Math.round(3 * k), { tex: P.blade, at: spread(p, 0.12, 0.05), vel: () => new THREE.Vector3(rnd(0.8), rnd(0.8, 1.7), rnd(0.8)), life: [0.4, 0.8], size: [0.08, 0.15], col: 0x9fb56c, col1: 0x7a9458, grav: 4.5, spin: 9, drag: 1.2 });
    }
    return hard ? ('stone' as const) : ('grass' as const);
  }
  update(dt: number, t: number) {
    if (this.live.size) { for (const [id, v] of this.live) { const n = v - dt * (0.16 + v * 0.34); if (n <= 0.01) { this.live.delete(id); this.data[id] = 0; } else { this.live.set(id, n); this.data[id] = Math.min(255, n * 255); } } this.tex.needsUpdate = true; }
    const pl = G.uPlayer.value;
    for (const f of this.flies) {
      if (!f.g.visible) continue; const p = f.g.position, away = Math.hypot(p.x - pl.x, p.z - pl.z), near = away < 2.3;
      if (away > 34) { const a = Math.random() * 6.283; this.rehome(f.home, pl.x + Math.cos(a) * 21, pl.z + Math.sin(a) * 21); p.copy(f.home); continue; } // 随人搬到近旁
      if (near && f.calm <= 0) { f.calm = 2.5; const a = Math.atan2(p.z - pl.z, p.x - pl.x) + rnd(0.7); this.rehome(f.home, p.x + Math.cos(a) * 9, p.z + Math.sin(a) * 9); }
      f.calm -= dt; const hot = f.calm > 0 ? 3.2 : 1, a = t * 0.9 + f.ph;
      const gx = f.home.x + Math.sin(a) * 1.1, gz = f.home.z + Math.sin(a * 1.7 + 1) * 0.9, gy = f.home.y + Math.sin(a * 2.3) * 0.22 + (f.calm > 0 ? 1.3 : 0), k = 1 - Math.exp(-dt * 0.9 * hot);
      const ox = p.x, oz = p.z; p.x += (gx - p.x) * k; p.z += (gz - p.z) * k; p.y += (gy - p.y) * k; if (Math.hypot(p.x - ox, p.z - oz) > 1e-4) f.g.rotation.y = Math.atan2(p.x - ox, p.z - oz);
      const fl = 0.35 + Math.sin(t * 17 * (0.7 + hot * 0.25) + f.ph * 7) * 0.95; f.r.rotation.z = fl; f.l.rotation.z = -fl;
    }
  }
}
