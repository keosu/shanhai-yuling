import type * as THREE from 'three';
import { clamp, lerp } from '../core/noise';
import { groundH, walkable } from '../world/layout';
import { REST, V, type Beast } from './kit';

/** 未开战时的敌人：灵兽小妖踱步觅食，见人抬头；恶兽伏地假寐，近则起身低吼。 */
export class Wild {
  private goal = V(0, 0, 0); private rest = 1.5; private wake = 0; private sp = 0;
  constructor(public b: Beast, private c: { x: number; z: number }, private r: number, private sleepy: boolean, yaw: number) { const p = V(c.x, groundH(c.x, c.z), c.z); b.pose = { ...REST }; b.place(p, yaw); b.dissolve(0); b.show(true); this.goal.copy(p); }
  update(dt: number, t: number, hero: THREE.Vector3) {
    const b = this.b, p = b.pose, d = Math.hypot(hero.x - b.pos.x, hero.z - b.pos.z), k = (r: number) => 1 - Math.exp(-dt * r), toHero = Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z);
    if (this.sleepy) { const up = d < 11 ? 1 : 0; this.wake = lerp(this.wake, up, k(up ? 2.4 : 0.9)); const w = this.wake; p.crouch = lerp(1, 0, w); p.headP = lerp(0.28, 0, w); p.jaw = Math.max(0, Math.sin(t * 0.8)) * 0.12 * (1 - w) + (d < 9 ? 0.18 + Math.sin(t * 2.4) * 0.08 : 0) * w; p.glow = w * (d < 9 ? 0.7 : 0.25); if (w > 0.4) this.face(toHero, dt * 1.6); b.lookAtDir(w > 0.4 ? toHero : null); b.update(dt, t); return; }
    const gx = this.goal.x - b.pos.x, gz = this.goal.z - b.pos.z, L = Math.hypot(gx, gz), notice = d < 8.5; let v = 0;
    if (notice) this.rest = 1.2; else if (this.rest > 0) { this.rest -= dt; if (this.rest <= 0) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * this.r; this.goal.set(this.c.x + Math.cos(a) * r, 0, this.c.z + Math.sin(a) * r); } } else if (L > 0.35) { v = 1.15; this.face(Math.atan2(gx, gz), dt * 2.4); } else this.rest = 2 + Math.random() * 3;
    this.sp = lerp(this.sp, v, k(5)); if (this.sp > 0.03) { b.pos.x += Math.sin(b.yaw) * this.sp * dt; b.pos.z += Math.cos(b.yaw) * this.sp * dt; } b.pos.y = lerp(b.pos.y, groundH(b.pos.x, b.pos.z), k(10));
    const graze = v === 0 && !notice && this.rest > 0.5; p.headP = lerp(p.headP, graze ? 0.62 + Math.sin(t * 7) * 0.06 : 0, k(4)); b.lookAtDir(notice ? toHero : null); if (notice && v === 0) this.face(toHero, dt * 1.8); b.update(dt, t);
  }
  private face(y: number, m: number) { const w = ((((y - this.b.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; this.b.yaw += clamp(w, -m, m); }
}

/** 随行：跟在主角侧后方，gap 为相隔的距离，side 为偏左偏右；过桥、穿林时收拢到足迹上，停步时张望。 */
export class Follow {
  private trail: THREE.Vector3[] = []; private at = V(0, 0, 0); private sp = 0; private idle = 0;
  /** 指定的站位：演出时让出镜头。空则照常跟随 */
  post: THREE.Vector3 | null = null;
  constructor(public b: Beast, private gap: number, private side: number) {}
  /** 落到主角身后。at 为假时从现在的位置接着跟 */
  set(hero: THREE.Vector3, yaw: number, at = true) { const b = this.b; this.trail = []; this.at.copy(hero); this.sp = 0; b.pose = { ...REST }; b.dissolve(0); b.show(true); if (!at) return; const p = V(hero.x - Math.sin(yaw) * this.gap * 0.7 + Math.cos(yaw) * this.side, 0, hero.z - Math.cos(yaw) * this.gap * 0.7 - Math.sin(yaw) * this.side); p.y = groundH(p.x, p.z); if (Math.abs(p.y - hero.y) > 0.8) p.copy(hero); b.place(p, yaw); }
  update(dt: number, t: number, hero: THREE.Vector3) {
    const b = this.b, T = this.trail, last = T[T.length - 1], k = (r: number) => 1 - Math.exp(-dt * r); if (!last || this.at.distanceTo(hero) > 0.35) { const q = hero.clone(); if (last) { const vx = hero.x - this.at.x, vz = hero.z - this.at.z, l = Math.hypot(vx, vz) || 1; for (const s of [1, 0.55]) { const x = hero.x - (vz / l) * this.side * s, z = hero.z + (vx / l) * this.side * s; if (walkable(x, z, hero.y) && Math.abs(groundH(x, z) - hero.y) < 0.6) { q.set(x, hero.y, z); break; } } } this.at.copy(hero); T.push(q); } if (T.length > 90) T.shift();
    const d = Math.hypot(hero.x - b.pos.x, hero.z - b.pos.z); if (d > 26) { this.set(hero, b.yaw); return; } while (T.length > 1 && Math.hypot(T[0].x - b.pos.x, T[0].z - b.pos.z) < 0.5) T.shift();
    const post = this.post, away = post ? Math.hypot(post.x - b.pos.x, post.z - b.pos.z) : 0, to = post ?? T[0], go = post ? away > 0.25 : d > this.gap && !!to, face = go ? Math.atan2(to.x - b.pos.x, to.z - b.pos.z) : Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z), w = ((((face - b.yaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; if (go || Math.abs(w) > 0.9) b.yaw += clamp(w, -dt * 6, dt * 6);
    this.sp = lerp(this.sp, go ? post ? clamp(away * 4, 1, 7) : clamp((d - this.gap + 0.5) * 2.6, 1, d > 6 ? 11 : 6.6) : 0, k(6)); if (this.sp > 0.04) { b.pos.x += Math.sin(b.yaw) * this.sp * dt; b.pos.z += Math.cos(b.yaw) * this.sp * dt; } b.pos.y = lerp(b.pos.y, groundH(b.pos.x, b.pos.z), k(12));
    this.idle = go ? 0 : this.idle + dt; const c = (this.idle + this.gap * 2) % 9, graze = this.idle > 4 && c > 5.5; b.pose.headP = lerp(b.pose.headP, graze ? 0.55 + Math.sin(t * 6) * 0.05 : 0, k(4)); b.lookAtDir(graze ? null : Math.atan2(hero.x - b.pos.x, hero.z - b.pos.z)); b.update(dt, t);
  }
}
