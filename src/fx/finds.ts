/** 幽处的小物：灵芝与残简。悬着微光，取时绕身一匝，没入怀中。 */
import * as THREE from 'three';
import { ease, tw } from '../core/anim';
import { V, box, canvasTex, merge, tint, tube } from '../render/geo';
import { toon } from '../render/shared';
import { groundH } from '../world/layout';
import type { Effects } from './effects';

export interface Trifle { x: number; z: number; root: THREE.Object3D; touch: THREE.Object3D; tick(t: number): void; /** 飞入怀中 */ fetch(e: Effects, to: () => THREE.Vector3): Promise<void>; remove(): void }
let mat: THREE.Material | null = null, halo: THREE.Texture | null = null; const skin = () => (mat ??= toon({ vertexColors: true, rim: 0.6, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.05 }));
const soft = () => (halo ??= canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }));

/** 灵芝：三朵相叠的伞，朱漆般的面，边沿一线金 */
function herb() {
  const g: THREE.BufferGeometry[] = [], cap = (r: number, x: number, y: number, z: number, tilt: number, yaw: number) => { const p = [[0, 0.1], [0.45, 0.115], [0.8, 0.06], [1, -0.03], [0.93, -0.075], [0.5, -0.045], [0, -0.03]].map(([a, b]) => new THREE.Vector2(a * r, b * r * 1.9)), L = new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(20), 22), q = L.attributes.position, c = new Float32Array(q.count * 3), k = new THREE.Color(), A = new THREE.Color(0x7c2418), B = new THREE.Color(0xc9552c), C = new THREE.Color(0xf6d88a); for (let i = 0; i < q.count; i++) { const d = Math.hypot(q.getX(i), q.getZ(i)) / r, w = 0.5 + 0.5 * Math.sin(d * 26); k.copy(A).lerp(B, d * 0.7 + w * 0.2); if (d > 0.88) k.lerp(C, (d - 0.88) * 7); k.toArray(c, i * 3); } L.setAttribute('color', new THREE.BufferAttribute(c, 3)); L.rotateX(tilt).rotateY(yaw).translate(x, y, z); const f = L.toNonIndexed(); f.deleteAttribute('uv'); return f; };
  for (const [r, x, y, z, a, b] of [[0.27, 0, 0.52, 0, 0.22, 0.4], [0.2, 0.24, 0.34, 0.1, 0.34, 1.9], [0.16, -0.2, 0.28, 0.14, 0.3, 5.2]]) { g.push(cap(r, x, y, z, a, b), tint(tube([V(x * 0.25, 0, z * 0.25), V(x * 0.8 + 0.03, y * 0.55, z * 0.7), V(x, y - 0.03, z)], [0.045, 0.034, 0.03], { seg: 10, rad: 7 }), 0x5c2a1c, 0xb06a3c)); }
  for (let i = 0; i < 7; i++) { const a = i * 0.9, l = 0.2 + (i % 3) * 0.07; g.push(tint(tube([V(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12), V(Math.cos(a) * 0.24, l, Math.sin(a) * 0.24), V(Math.cos(a) * 0.38, l * 0.9, Math.sin(a) * 0.38)], [0.022, 0.018, 0.002], { seg: 6, rad: 4, flat: 0.4 }), 0x4e7a4c, 0x9cc484)); } return g;
}
/** 残简：九片竹简微卷，两道朱绳 */
function slip() {
  const g: THREE.BufferGeometry[] = []; for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.2, h = 0.62 - (i === 8 ? 0.16 : i === 0 ? 0.08 : 0); g.push(tint(box(0.082, h, 0.02, 0, 0, 0).rotateY(-a).translate(Math.sin(a) * 0.46, (0.62 - h) / 2, 0.46 - Math.cos(a) * 0.46), 0xb08d50, 0xe6cf96)); for (let k = 0; k < 4; k++) if ((i + k) % 5) g.push(tint(box(0.026, 0.05, 0.006, 0, 0.2 - k * 0.115, 0.013).rotateY(-a).translate(Math.sin(a) * 0.46, 0, 0.46 - Math.cos(a) * 0.46), 0x2c2018)); }
  for (const y of [0.17, -0.17]) g.push(tint(tube(Array.from({ length: 12 }, (_, i) => { const a = (i - 5.5) * 0.17; return V(Math.sin(a) * 0.475, y, 0.46 - Math.cos(a) * 0.475); }), [0.013, 0.013], { seg: 20, rad: 5 }), 0x9a2b20)); return g;
}
export function trifle(scene: THREE.Object3D, kind: 'herb' | 'slip', at: { x: number; z: number }): Trifle {
  const root = new THREE.Group(), y = groundH(at.x, at.z), body = new THREE.Mesh(merge((kind === 'herb' ? herb() : slip()).map((g) => { const f = g.index ? g.toNonIndexed() : g; return f; })), skin()), up = kind === 'slip' ? 0.95 : 0, col = kind === 'herb' ? 0xffb070 : 0xffe2a0; body.castShadow = true; body.position.y = up; if (kind === 'herb') body.scale.setScalar(1.35);
  const glow = (s: number, h: number, flat: boolean, o: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: soft(), color: col, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); if (flat) m.rotation.x = -Math.PI / 2; m.position.y = h; m.renderOrder = 5; return m; }, pool = glow(2.6, 0.06, true, 0.55);
  const touch = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2, 8).translate(0, 0.9, 0), new THREE.MeshBasicMaterial({ visible: false })); root.position.set(at.x, y, at.z); root.add(body, pool, touch); scene.add(root); let done = false;
  return {
    x: at.x, z: at.z, root, touch, tick(t) { if (done) return; if (kind === 'slip') { body.position.y = up + Math.sin(t * 1.6 + at.x) * 0.07; body.rotation.y = t * 0.7; } (pool.material as THREE.MeshBasicMaterial).opacity = 0.42 + Math.sin(t * 2.2 + at.z) * 0.16; },
    async fetch(e, to) {
      done = true; const p = V(0, 0, 0), from = root.position.clone().add(V(0, body.position.y, 0)), end = e.ribbon(() => p, 0.12, col, { hi: 0xffffff, n: 34, bright: 1.8 }); body.removeFromParent(); scene.add(body); p.copy(from); touch.removeFromParent();
      await tw(0.95, (k) => { const c = to(), a = k * 7.5, r = Math.sin(k * Math.PI) * 1.15; p.lerpVectors(from, c, ease.io(k)); p.x += Math.cos(a) * r; p.z += Math.sin(a) * r; p.y += Math.sin(k * Math.PI) * 1.1; body.position.copy(p); body.rotation.y = a * 1.6; body.scale.setScalar((kind === 'herb' ? 1.35 : 1) * (1 - k * k * 0.9)); (pool.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - k); }, ease.lin);
      end(); body.removeFromParent(); e.glints(to(), 26, col, 0.7, 1.4);
    },
    remove() { root.removeFromParent(); body.removeFromParent(); body.geometry.dispose(); pool.geometry.dispose(); (pool.material as THREE.Material).dispose(); touch.geometry.dispose(); (touch.material as THREE.Material).dispose(); },
  };
}
