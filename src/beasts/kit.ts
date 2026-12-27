import * as THREE from 'three';
import { deform, outline, toon } from '../render/shared';
import { V, merge, tint, tube } from '../render/geo';
import { clamp, lerp } from '../core/noise';
import type { El } from '../core/data';

/** 演出层改写的姿态参数，各灵兽自行解释 */
export interface Pose { y: number; pitch: number; roll: number; squash: number; headP: number; headY: number; jaw: number; wing: number; rear: number; crouch: number; glow: number }
export const REST: Pose = { y: 0, pitch: 0, roll: 0, squash: 0, headP: 0, headY: 0, jaw: 0, wing: 0, rear: 0, crouch: 0, glow: 0 };

let blobTex: THREE.CanvasTexture | null = null;
/** 脚下软影，所有灵兽共用一张 */
function softBlob() {
  if (blobTex) return blobTex; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d')!, g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); return (blobTex = new THREE.CanvasTexture(cv));
}

export abstract class Beast {
  root = new THREE.Group(); body = new THREE.Group(); pos = new THREE.Vector3(); yaw = 0; pose: Pose = { ...REST };
  abstract el: El; abstract name: string; /** 头顶高度与身体中心高度 */ abstract h: number; abstract mid: number; /** 点选体积 */ touch!: THREE.Mesh;
  /** 地面移动速度，驱动步态 */ speed = 0; phase = Math.random(); stride = 1.1; onStep: ((p: THREE.Vector3) => void) | null = null;
  protected look = 0; /** 头像机位 [x, y, z, 注视高度] */ shot: [number, number, number, number] = [1.5, 1.8, 3.2, 1.3]; /** 转身的快慢，尾与身随之摆 */ protected turn = 0; private lastYaw = 0; /** 受击后的一缩，1 起，逐渐回零 */ protected flinch = 0; protected mouthO: THREE.Object3D | null = null; private lookTo = 0; private hitV = new THREE.Vector3(); private hitP = new THREE.Vector3(); private prev = new THREE.Vector3(); protected blob!: THREE.Mesh; private lastStep = 0;
  private uDis = { value: 0 }; private uHit = { value: new THREE.Vector4(1, 1, 1, 0) }; protected lines: THREE.Mesh[] = []; mats: THREE.Material[] = [];
  protected constructor() { this.root.add(this.body); }
  /** 建模完成后调用：加描边、受击闪色、消散 */
  protected finish(scene: THREE.Scene, shadow = 1) {
    this.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return; o.frustumCulled = false; const m = o.material as THREE.Material;
      if (m instanceof THREE.MeshBasicMaterial && m.side === THREE.BackSide) { this.lines.push(o); return; }
      o.castShadow = true; if (this.mats.includes(m) || !(m instanceof THREE.MeshToonMaterial)) return; this.mats.push(m);
      const prev = m.onBeforeCompile, pk = m.customProgramCacheKey.call(m);
      m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.uniforms.uDis = this.uDis; s.uniforms.uHit = this.uHit; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDis; uniform vec4 uHit;').replace('#include <opaque_fragment>', `if(uDis>0.){ float dn=vn3(vWP*3.1)*.7+vn3(vWP*8.)*.3; if(dn<uDis) discard; outgoingLight+=vec3(1.6,1.15,.55)*smoothstep(uDis+.09,uDis,dn); }\noutgoingLight=mix(outgoingLight,uHit.rgb,uHit.a);\n#include <opaque_fragment>`); };
      m.customProgramCacheKey = () => pk + '|fx';
    });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(2 * shadow, 2 * shadow).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softBlob(), color: 0x1c2a24, transparent: true, opacity: 0.45, depthWrite: false })); this.touch = new THREE.Mesh(new THREE.SphereGeometry(Math.max(this.h * 0.55, 1), 8, 6), new THREE.MeshBasicMaterial({ visible: false })); this.touch.position.y = this.mid; this.root.add(this.touch); scene.add(this.blob, this.root);
  }
  get center() { return V(this.pos.x, this.pos.y + this.mid + this.pose.y, this.pos.z); }
  /** 口喙所在的世界坐标，吐息与飞弹由此而出 */
  get mouth() { return this.mouthO ? this.mouthO.getWorldPosition(V(0, 0, 0)) : this.center.addScaledVector(this.dir, 0.8); }
  get dir() { return V(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
  place(p: THREE.Vector3, yaw: number) { this.pos.copy(p); this.prev.copy(p); this.yaw = this.lastYaw = yaw; return this; }
  show(v: boolean) { this.root.visible = v; this.blob.visible = v; }
  dissolve(k: number) { this.uDis.value = k; for (const l of this.lines) l.visible = k <= 0.02; const cast = k < 0.45; this.root.traverse((o) => { if (o instanceof THREE.Mesh && this.mats.includes(o.material as THREE.Material)) o.castShadow = cast; }); (this.blob.material as THREE.MeshBasicMaterial).opacity = 0.45 * (1 - k); if (k >= 1) this.show(false); }
  /** 受击：闪色并沿方向后仰，弹簧回正 */
  struck(from: THREE.Vector3, col: number, k = 1) { const c = new THREE.Color(col); this.uHit.value.set(c.r * 1.25, c.g * 1.25, c.b * 1.25, Math.min(0.8, k * 1.05)); const d = this.pos.clone().sub(from).setY(0).normalize(); this.hitV.addScaledVector(d, 3.4 * k); this.flinch = Math.max(this.flinch, Math.min(1, k)); }
  tintGlow(col: number, a: number) { const c = new THREE.Color(col); this.uHit.value.set(c.r, c.g, c.b, a); }
  lookAtDir(yaw: number | null) { this.lookTo = yaw === null ? 0 : clamp(((((yaw - this.yaw + Math.PI) % 6.283) + 6.283) % 6.283) - Math.PI, -0.9, 0.9); }
  protected abstract animate(dt: number, t: number): void;
  update(dt: number, t: number) {
    const p = this.pose; this.look = lerp(this.look, this.lookTo, 1 - Math.exp(-dt * 5));
    const v = Math.hypot(this.pos.x - this.prev.x, this.pos.z - this.prev.z) / Math.max(dt, 1e-4); this.prev.copy(this.pos); this.speed = lerp(this.speed, Math.min(v, 14), 1 - Math.exp(-dt * 14));
    this.phase = (this.phase + (dt * this.speed) / this.stride) % 1; if (this.speed > 0.5 && p.y < 0.1) { const s = Math.floor(this.phase * 4); if (s !== this.lastStep) { this.lastStep = s; this.onStep?.(this.pos.clone().add(V((s % 2 ? 0.2 : -0.2), 0, 0))); } }
    this.hitV.addScaledVector(this.hitP, -150 * dt).multiplyScalar(Math.exp(-dt * 9)); this.hitP.addScaledVector(this.hitV, dt);
    this.flinch *= Math.exp(-dt * 6); const dy = ((((this.yaw - this.lastYaw + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI; this.lastYaw = this.yaw; this.turn = lerp(this.turn, clamp(dy / Math.max(dt, 1e-4), -5, 5), 1 - Math.exp(-dt * 7));
    this.uHit.value.w *= Math.exp(-dt * 9); if (this.uHit.value.w < 0.01) this.uHit.value.w = 0;
    this.root.position.copy(this.pos).add(this.hitP).y += p.y; this.root.rotation.y = this.yaw;
    const q = p.squash, back = this.hitP.dot(this.dir); this.body.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5); this.body.rotation.set(p.pitch + back * 0.7, 0, p.roll);
    this.blob.position.set(this.pos.x, this.pos.y + 0.04, this.pos.z); this.blob.scale.setScalar(clamp(1 - p.y * 0.16, 0.3, 1));
    this.animate(dt, t);
  }
}

/** 羽片、叶片、鬃毛：中脊微隆的薄片 */
export function blade(root: THREE.Vector3, dir: THREE.Vector3, side: THREE.Vector3, len: number, wid: number, bend: number, c0: number, c1: number) {
  const n = 9, p: number[] = [], cc: number[] = [], id: number[] = [], A = new THREE.Color(c0), B = new THREE.Color(c1), k = new THREE.Color(), D = dir.clone().normalize(), S = side.clone().normalize();
  for (let i = 0; i <= n; i++) { const t = i / n, w = wid * Math.sin(Math.PI * (t * 0.9 + 0.06) ** 0.75), q = root.clone().addScaledVector(D, len * t); q.y += bend * t * t; k.copy(A).lerp(B, t); for (const s of [-1, 0, 1]) { p.push(q.x + S.x * s * w, q.y + S.y * s * w + (s ? 0 : 0.02), q.z + S.z * s * w); k.toArray(cc, cc.length); } if (i < n) for (const o of [0, 1]) { const a = i * 3 + o; id.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}

export const skin = (rim = 0.45) => toon({ vertexColors: true, rim });
export const thin = () => toon({ vertexColors: true, side: THREE.DoubleSide, rim: 0.4 });
export function part(parent: THREE.Object3D, geos: THREE.BufferGeometry[], mat: THREE.Material = skin(), line = 0.014) { const m = new THREE.Mesh(merge(geos), mat); parent.add(m); if (line) outline(m, line, 0x1a2430); return m; }
export const pivot = (parent: THREE.Object3D, x: number, y: number, z: number) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
export const ball = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1) => tint(new THREE.SphereGeometry(r, 18, 14).scale(sx, sy, sz).translate(x, y, z), c);

export interface Leg { hip: THREE.Group; knee: THREE.Group; off: number; back: boolean }
/** 两段腿:hip 摆动、knee 弯曲，落地时伸直 */
export function leg(parent: THREE.Object3D, x: number, y: number, z: number, len: number, r: number, c0: number, c1: number, hoof: number, off: number, back: boolean): Leg {
  const hip = pivot(parent, x, y, z), knee = pivot(hip, 0, -len * 0.5, 0), b = back ? 0.05 : -0.03;
  part(hip, [tint(tube([V(0, 0.05, 0), V(0, -len * 0.25, b), V(0, -len * 0.52, 0)], [r * 1.35, r * 1.1, r * 0.82], { seg: 8, rad: 10 }), c1, c0)]);
  part(knee, [tint(tube([V(0, 0.03, 0), V(0, -len * 0.25, -b), V(0, -len * 0.42, 0)], [r * 0.82, r * 0.7, r * 0.78], { seg: 8, rad: 10 }), c1, c0), tint(new THREE.CylinderGeometry(r * 0.85, r * 1.1, len * 0.12, 12).translate(0, -len * 0.45, 0.01), hoof)]);
  return { hip, knee, off, back };
}
export function gait(l: Leg, phase: number, amt: number, swing = 0.62) { const a = ((phase + l.off) % 1) * 6.28319, s = Math.sin(a), lift = Math.max(0, Math.cos(a)); l.hip.rotation.x = -s * swing * amt - lift * 0.18 * amt; l.knee.rotation.x = lift * (l.back ? 0.95 : 1.1) * amt; }

/** 跟随式尾巴：逐节滞后 */
export function chain(parent: THREE.Object3D, at: THREE.Vector3, n: number, seg: number, make: (i: number) => THREE.BufferGeometry[], mat = thin(), line = 0) { const gs: THREE.Group[] = []; let p = parent, o = at; for (let i = 0; i < n; i++) { const g = pivot(p, o.x, o.y, o.z); part(g, make(i), mat, line); gs.push(g); p = g; o = V(0, 0, -seg); } return gs; }

/** 鸟翼：内外两段，飞羽分层 */
export function wings(parent: THREE.Object3D, x: number, y: number, z: number, sc: number, c: { dark: number; mid: number; light: number; tip: number; arm: number }) {
  const mat = thin();
  return [-1, 1].map((s) => {
    const inner = pivot(parent, s * x, y, z), outer = pivot(inner, s * 0.8 * sc, 0, 0.04), gi: THREE.BufferGeometry[] = [], go: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 6; i++) { const X = (0.08 + i * 0.13) * sc; gi.push(blade(V(s * X, 0, 0.02), V(s * (0.12 + i * 0.05), 0, -1), V(s, 0, 0.1), (0.78 + i * 0.05) * sc, 0.12 * sc, -0.04, c.mid, c.light), blade(V(s * X, 0.03, 0.06), V(s * 0.15, 0, -1), V(s, 0, 0), 0.44 * sc, 0.11 * sc, 0, c.dark, c.mid)); }
    for (let i = 0; i < 8; i++) { const a = 0.35 + i * 0.165, d = V(s * Math.sin(a), 0, -Math.cos(a)), e = V(s * Math.cos(a), 0, Math.sin(a)); go.push(blade(V(s * i * 0.055 * sc, 0, 0.02), d, e, (0.88 + i * 0.075) * sc, 0.105 * sc, 0.05, c.mid, c.tip)); if (i < 6) go.push(blade(V(s * i * 0.06 * sc, 0.03, 0.05), d, e, 0.48 * sc, 0.1 * sc, 0.02, c.dark, c.mid)); }
    gi.push(tint(tube([V(0, 0, 0), V(s * 0.4 * sc, 0.05, 0.12), V(s * 0.8 * sc, 0, 0.04)], [0.1 * sc, 0.08 * sc, 0.06 * sc], { seg: 10, rad: 8 }), c.arm)); go.push(tint(tube([V(0, 0, 0), V(s * 0.25 * sc, 0.02, 0.05), V(s * 0.5 * sc, 0, -0.06)], [0.06 * sc, 0.05 * sc, 0.02 * sc], { seg: 8, rad: 8 }), c.arm));
    part(inner, gi, mat, 0); part(outer, go, mat, 0); return { s, inner, outer };
  });
}
export { V, deform, merge, outline, tint, toon, tube };
