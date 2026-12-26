import type * as THREE from 'three';
import { clamp, lerp } from '../core/noise';
import { groundH } from '../world/layout';
import type { Effects } from '../fx/effects';
import { HUE } from '../fx/effects';
import { REST, V, type Beast } from './kit';
import type { Wenyao } from './wenyao';

/** 野外行为：当康在草坡上踱步觅食，见人抬头；饕餮伏于坛上假寐，近则起身低吼。 */
export class Wild {
  wait = 0; /** 是否该现身(昼夜轮替) */ on = true; private fade = 0; private goal = V(0, 0, 0); private rest = 1; private wake = 0; private sp = 0;
  constructor(public b: Beast, private c: { x: number; z: number }, private r: number, private sleepy: boolean) {}
  spawn() { const { b, c } = this, p = V(c.x, 0, c.z); if ('ground' in b) (b as Wenyao).ground(); b.pose = { ...REST }; this.fade = 0; p.y = groundH(p.x, p.z); b.place(p, this.sleepy ? 0 : 0.6); b.dissolve(0); b.show(true); this.goal.copy(p); this.rest = 1.5; this.wake = 0; }
  update(dt: number, t: number, hero: THREE.Vector3, e: Effects) {
    const b = this.b; if (!this.on) { if (b.root.visible) { this.fade = Math.min(1, this.fade + dt * 0.9); b.dissolve(this.fade); b.update(dt, t); } this.wait = 0; return; } if (this.fade > 0 && b.root.visible) { this.fade = Math.max(0, this.fade - dt * 1.5); b.dissolve(this.fade); }
    if (!b.root.visible) { this.wait -= dt; if (this.wait > 0) return; this.spawn(); e.glints(b.center, 20, HUE[b.el].hi, 1.2, 1); void e.ring(b.pos.clone().add(V(0, 0.1, 0)), 2, HUE[b.el].c, 0.6, { hi: HUE[b.el].hi }); return; }
    const p = b.pose, d = Math.hypot(hero.x - b.pos.x, hero.z - b.pos.z), k = (r: number) => 1 - Math.exp(-dt * r), toHero = Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z);
    if (this.sleepy) { const up = d < 10.5 ? 1 : 0; this.wake = lerp(this.wake, up, k(up ? 2.4 : 0.9)); const w = this.wake; p.crouch = lerp(1, 0, w); p.headP = lerp(0.28, 0, w); p.jaw = Math.max(0, Math.sin(t * 0.8)) * 0.12 * (1 - w) + (d < 7 ? 0.18 + Math.sin(t * 2.4) * 0.08 : 0) * w; p.glow = w * (d < 7 ? 0.7 : 0.25); if (w > 0.4) this.face(toHero, dt * 1.6); b.lookAtDir(w > 0.4 ? toHero : null); b.update(dt, t); return; }
    const gx = this.goal.x - b.pos.x, gz = this.goal.z - b.pos.z, L = Math.hypot(gx, gz), notice = d < 4.6; let v = 0;
    if (notice) this.rest = 1.2; else if (this.rest > 0) { this.rest -= dt; if (this.rest <= 0) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * this.r; this.goal.set(this.c.x + Math.cos(a) * r, 0, this.c.z + Math.sin(a) * r); } } else if (L > 0.35) { v = 1.15; this.face(Math.atan2(gx, gz), dt * 2.4); } else this.rest = 2.5 + Math.random() * 3.5;
    this.sp = lerp(this.sp, v, k(5)); if (this.sp > 0.03) { const nx = b.pos.x + Math.sin(b.yaw) * this.sp * dt, nz = b.pos.z + Math.cos(b.yaw) * this.sp * dt; if (Math.hypot(nx - this.c.x, nz - this.c.z) < this.r + 2) { b.pos.x = nx; b.pos.z = nz; } } b.pos.y = lerp(b.pos.y, groundH(b.pos.x, b.pos.z), k(10));
    const graze = v === 0 && !notice && this.rest > 0.5; p.headP = lerp(p.headP, graze ? 0.62 + Math.sin(t * 7) * 0.06 : 0, k(4)); b.lookAtDir(notice ? toHero : null); if (notice && v === 0) this.face(toHero, dt * 1.4);
    p.y = lerp(p.y, 0, k(10)); b.update(dt, t);
  }
  private face(y: number, m: number) { const w = ((((y - this.b.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; this.b.yaw += clamp(w, -m, m); }
}

/** 随行：首席灵兽沿主角走过的足迹跟在身后，停步时踱到身侧张望。 */
export class Follow {
  b: Beast | null = null; private trail: THREE.Vector3[] = []; private sp = 0; private idle = 0;
  set(b: Beast | null, hero: THREE.Vector3, yaw: number) { if (this.b && this.b !== b) this.b.show(false); this.b = b; this.trail = []; this.sp = 0; if (!b) return; const p = V(hero.x - Math.sin(yaw) * 2, 0, hero.z - Math.cos(yaw) * 2); p.y = groundH(p.x, p.z); if (Math.abs(p.y - hero.y) > 0.6) p.copy(hero); b.pose = { ...REST }; b.place(p, yaw); b.dissolve(0); b.show(true); }
  update(dt: number, t: number, hero: THREE.Vector3) {
    const b = this.b; if (!b) return; const T = this.trail, last = T[T.length - 1], k = (r: number) => 1 - Math.exp(-dt * r); if (!last || last.distanceTo(hero) > 0.35) T.push(hero.clone()); if (T.length > 90) T.shift();
    const d = Math.hypot(hero.x - b.pos.x, hero.z - b.pos.z); if (d > 16) { this.set(b, hero, b.yaw); return; } while (T.length > 1 && Math.hypot(T[0].x - b.pos.x, T[0].z - b.pos.z) < 0.5) T.shift();
    const to = T[0], go = d > 2.7 && !!to, face = go ? Math.atan2(to.x - b.pos.x, to.z - b.pos.z) : Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z), w = ((((face - b.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; if (go || Math.abs(w) > 0.9) b.yaw += clamp(w, -dt * 6, dt * 6);
    this.sp = lerp(this.sp, go ? clamp((d - 2.2) * 2.6, 1, 6.4) : 0, k(6)); if (this.sp > 0.04) { b.pos.x += Math.sin(b.yaw) * this.sp * dt; b.pos.z += Math.cos(b.yaw) * this.sp * dt; } b.pos.y = lerp(b.pos.y, groundH(b.pos.x, b.pos.z), k(12));
    this.idle = go ? 0 : this.idle + dt; const graze = this.idle > 4 && this.idle % 9 > 5.5; b.pose.headP = lerp(b.pose.headP, graze ? 0.55 + Math.sin(t * 6) * 0.05 : 0, k(4)); b.lookAtDir(graze ? null : Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z)); b.update(dt, t);
  }
}
