/** 奇遇四场：开匣、拔剑、饮泉、观碑。先亮相，择定之后宝物飞入怀中。 */
import * as THREE from 'three';
import { ease, tw, wait } from '../core/anim';
import type { El } from '../core/data';
import type { PropKind } from '../world/props';
import type { View } from '../render/view';
import { V, canvasTex } from '../render/geo';
import { groundH } from '../world/layout';
import { HUE, type Effects } from './effects';
import { P, spread } from './particles';
import { sfx } from './audio';
import { baoMesh, swordMesh } from './treasures';

export interface Show { e: Effects; view: View; pos: THREE.Vector3; dusk(n?: number): () => void; /** 随行灵兽退到镜头对面 */ aside(to: THREE.Vector3, F: THREE.Vector3): void }
export interface Item { id: string; sword: boolean; el: El }
const PI2 = Math.PI * 2, GOLD = { c: 0xe0a848, hi: 0xfff0c0 };
const free = (o: THREE.Object3D) => { o.removeFromParent(); o.traverse((c) => { if (c instanceof THREE.Mesh) c.geometry.dispose(); }); };

/** 碑上的字：一张四行四列的字图，逐字取用 */
const TEXT = '天地玄黄宇宙洪荒日月盈昃寒来暑往'; let sheet: THREE.Material | null = null; const cells: THREE.PlaneGeometry[] = [];
function letters() {
  sheet ??= new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, color: new THREE.Color(0xffc860).multiplyScalar(1.25), map: canvasTex(512, 512, (c) => { c.font = '700 96px "Yuling Kai","STKaiti","KaiTi",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 0; i < 16; i++) { const x = (i % 4) * 128 + 64, y = Math.floor(i / 4) * 128 + 64; c.lineWidth = 12; c.lineJoin = 'round'; c.strokeStyle = '#5a2c10'; c.strokeText(TEXT[i], x, y); c.fillStyle = '#fff'; c.fillText(TEXT[i], x, y); } }) });
  if (!cells.length) for (let i = 0; i < 16; i++) { const g = new THREE.PlaneGeometry(1, 1), u = g.attributes.uv; for (let j = 0; j < 4; j++) u.setXY(j, ((i % 4) + u.getX(j)) / 4, 1 - (Math.floor(i / 4) + 1 - u.getY(j)) / 4); cells.push(g); }
  return cells.map((g) => new THREE.Mesh(g, sheet!));
}

/** 演一场。返回的函数在择定后调用：选中的飞来，落选的散作流光 */
export async function unveil(S: Show, kind: PropKind, prop: { x: number; z: number; use(): Promise<void> }, items: Item[]): Promise<(id: string | null) => Promise<void>> {
  const { e, view, pos } = S, G = V(prop.x, groundH(prop.x, prop.z), prop.z), F = G.clone().sub(pos).setY(0).lengthSq() > 0.01 ? G.clone().sub(pos).setY(0).normalize() : V(0, 0, 1), day = S.dusk(0.62), me = () => V(pos.x, pos.y + 1.1, pos.z), up = (h: number) => G.clone().add(V(0, h, 0));
  // 镜头绕到侧面平一些的那一边，主角与宝物都看得见
  const R = V(F.z, 0, -F.x), eye = (s: number) => G.clone().addScaledVector(F, -6).addScaledVector(R, s * 7.6), lump = (s: number) => [0.4, 0.7, 1].reduce((a, k) => { const q = G.clone().lerp(eye(s), k); return a + Math.max(0, groundH(q.x, q.z) - G.y) + Math.abs(groundH(q.x, q.z) - G.y) * 0.1; }, 0), s = lump(1) <= lump(-1) ? 1 : -1, cam = eye(s); cam.y = Math.max(groundH(cam.x, cam.z) + 1.4, G.y + 2.9); view.to(cam, up(1.7).addScaledVector(F, -0.6), 44, 4); S.aside(R.clone().multiplyScalar(-s), F);
  const right = V(0, 0, 0).crossVectors(G.clone().sub(cam).setY(0).normalize(), V(0, 1, 0)).normalize();
  if (kind === 'spring') { await spring(S, up, me, prop); day(); view.release(); return async () => {}; }
  if (kind === 'stele') { await stele(S, G, F, me, prop); day(); view.release(); return async () => {}; }

  const sword = kind === 'sword', h = items[0] ? HUE[items[0].el] : GOLD, ring = e.circle(up(0.1), 2.7, e.tex.qi[items[0]?.el ?? 3], sword ? h.c : GOLD.c, { hi: sword ? h.hi : GOLD.hi, spin: 0.9, bright: 1.6 }); e.gather(up(1), 46, sword ? h.hi : GOLD.hi, 3.4, 0.5); sfx.sheng(items[0]?.el ?? 3);
  const opened = prop.use(); await wait(0.42);
  // 迸光
  sfx.boom(); sfx.bell(1); view.flash(sword ? h.hi : GOLD.hi, 0.35); view.shake(0.32); view.wave(up(1), 1); view.glow(up(1.6), sword ? h.c : GOLD.c, 46); void e.pillar(up(0), 0.75, 9, sword ? h.c : GOLD.c, 1.5, { hi: 0xffffff, bright: 0.8 }); void e.ring(up(0.12), 5, sword ? h.c : GOLD.c, 0.7, { hi: 0xffffff }); void wait(0.12).then(() => e.ring(up(0.14), 3.4, sword ? h.hi : GOLD.hi, 0.6)); e.sparks(up(1.1), 44, sword ? h.c : GOLD.c, 9, { up: 1.6, hi: 0xffffff }); e.glints(up(1.4), 40, GOLD.hi, 1.4, 2.6);
  const swarm = sword ? blades(S, G, items) : null; if (swarm) void wait(0.75).then(swarm);
  // 宝物盘旋而出，各据一方
  const seat = items.map((_, i) => up(2.55).addScaledVector(right, (i - (items.length - 1) / 2) * 1.9)), it = items.map((x, i) => { const o = x.sword ? swordMesh(x.id) : baoMesh(x.id), H = HUE[x.el], box = new THREE.Group(); o.position.y = x.sword ? 0.55 : -0.45; box.add(o); box.position.copy(up(0.9)); box.scale.setScalar(0.01); e.scene.add(box); const halo = e.vortex(seat[i].clone().addScaledVector(F, 0.35), cam.clone().sub(seat[i]), 1.05, H.c, H.hi); return { x, H, box, halo, tail: [] as (() => void)[] }; });
  let t = 0; const hover = e.every((dt) => { t += dt; it.forEach((q, i) => { q.box.rotation.y += dt * 1.3; if (t > 1) q.box.position.y = seat[i].y + Math.sin(t * 2 + i * 2) * 0.09; }); });
  await Promise.all(it.map(async (q, i) => { await wait(i * 0.14); sfx.whoosh(1.4); for (const a of [0, Math.PI]) { const r = V(0, 0, 0); q.tail.push(e.ribbon(() => r.set(q.box.position.x + Math.cos(t * 9 + a) * 0.62, q.box.position.y + Math.sin(t * 7 + a) * 0.3, q.box.position.z + Math.sin(t * 9 + a) * 0.62), 0.07, q.H.c, { hi: q.H.hi, n: 30, bright: 1.8 })); } const from = up(0.9); await tw(0.75, (k) => { const a = k * 7 + i * Math.PI, w = Math.sin(k * Math.PI) * 1.1; q.box.position.lerpVectors(from, seat[i], k); q.box.position.x += Math.cos(a) * w; q.box.position.z += Math.sin(a) * w; q.box.scale.setScalar(Math.max(0.01, k * (q.x.sword ? 1.15 : 1.25))); q.halo.size(k); }, ease.out); sfx.metal(); e.sparks(seat[i], 16, q.H.c, 5, { hi: q.H.hi }); void e.ring(seat[i], 1.6, q.H.c, 0.45, { flat: false, hi: q.H.hi }); view.glow(seat[i], q.H.c, 22); }));
  await opened; await wait(0.35);
  return async (id) => {
    void ring(0.5); const to = me().add(V(0, 0.7, 0));
    await Promise.all(it.map(async (q) => {
      for (const f of q.tail) f(); void tw(0.3, (k) => q.halo.size(1 - k)).then(() => q.halo.end());
      if (q.x.id !== id) { e.glints(q.box.position, 34, q.H.hi, 0.6, 1.6); await tw(0.35, (k) => q.box.scale.setScalar(Math.max(0.01, 1.2 * (1 - k))), ease.in); free(q.box); return; }
      sfx.whoosh(1.2); const a = q.box.position.clone(), end = e.ribbon(() => q.box.position, 0.2, q.H.c, { hi: q.H.hi, n: 34, bright: 2 }); await tw(0.62, (k) => { q.box.position.lerpVectors(a, to, k); q.box.position.y += Math.sin(k * Math.PI) * 1.3; q.box.position.addScaledVector(R, Math.sin(k * Math.PI) * 1.2 * s); q.box.rotation.y += 0.35; q.box.scale.setScalar(1.2 * (1 - k * 0.7)); }, ease.io); end(); free(q.box);
      sfx.chime(); sfx.bell(2); view.wave(to, 0.7); view.glow(to, q.H.c, 30); void e.ring(V(pos.x, pos.y + 0.1, pos.z), 3.6, q.H.c, 0.6, { hi: q.H.hi }); void e.pillar(pos, 0.9, 5, q.H.c, 1, { hi: 0xffffff }); e.sparks(to, 26, q.H.c, 6, { hi: q.H.hi }); e.glints(to, 24, q.H.hi, 0.8, 1.8);
    })); hover(); day(); view.release();
  };
}

/** 万剑出土：一圈剑影破土而起，绕行一周，归入剑中 */
function blades({ e }: Show, G: THREE.Vector3, items: Item[]) {
  const proto = items.map((x) => swordMesh(x.id)), n = 14, all = Array.from({ length: n }, (_, i) => { const o = proto[i % proto.length].clone(); o.scale.setScalar(0.01); e.scene.add(o); return o; }); let a = 0, r = 3, rise = 0; const spin = e.every((dt) => { a += dt * (1.2 + rise * 3.5); all.forEach((o, i) => { const q = a + (i / n) * PI2, k = Math.max(0, Math.min(1, rise * 1.8 - (i / n) * 0.8)), x = G.x + Math.cos(q) * r, z = G.z + Math.sin(q) * r; o.position.set(x, groundH(x, z) - 0.6 + k * (2.1 + Math.sin(q * 3) * 0.25) + (3 - r) * 0.35, z); o.rotation.set(0, -q, 0.18); o.scale.setScalar(Math.max(0.01, k * 0.85 * Math.min(1, r / 1.4))); }); });
  for (let i = 0; i < n; i++) { const q = (i / n) * PI2; void wait(i * 0.03).then(() => { const x = G.x + Math.cos(q) * 3, z = G.z + Math.sin(q) * 3; e.dust(V(x, groundH(x, z) + 0.1, z), 3, 0.2); }); } void tw(0.7, (k) => { rise = k; }, ease.out);
  return async () => { sfx.whoosh(0.9); await tw(0.5, (k) => { r = 3 * (1 - k); }, ease.in); spin(); for (const o of all) e.scene.remove(o); proto.forEach(free); };
}

/** 灵泉：双龙出水，绕身三匝，没入心口 */
async function spring({ e, view, pos }: Show, up: (h: number) => THREE.Vector3, me: () => THREE.Vector3, prop: { use(): Promise<void> }) {
  const h = HUE[4], ring = e.circle(V(pos.x, pos.y + 0.1, pos.z), 2.2, e.tex.qi[4], h.c, { hi: h.hi, spin: -0.9, bright: 1.5 }), used = prop.use(); e.gather(up(0.6), 40, h.hi, 2.6, 0.5, P.drop); sfx.water(); await wait(0.4); sfx.splash(); sfx.roar(); view.shake(0.2); view.glow(up(1.5), h.c, 40); void e.ring(up(0.25), 4, h.c, 0.7, { hi: h.hi }); void e.pillar(up(0), 0.8, 6, h.c, 1.5, { hi: 0xffffff });
  const c = me(), a0 = Math.atan2(up(0).z - c.z, up(0).x - c.x), d = Math.hypot(up(0).x - c.x, up(0).z - c.z), dragons = [0, 1].map((i) => e.serpent((k) => { const g = Math.min(1, k * 1.5), a = a0 + (i ? -1 : 1) * k * PI2 * 1.6, r = k < 0.12 ? d * (1 - k * 2) : THREE.MathUtils.lerp(d * 0.76, k > 0.8 ? 0.05 : 1.5, k > 0.8 ? (k - 0.8) * 5 : Math.min(1, (k - 0.12) * 4)); return V(c.x + Math.cos(a) * r, c.y - 0.8 + Math.sin(g * Math.PI) * 2.3 + (k > 0.5 ? (1 - k) * 2.6 : 0) + (k > 0.8 ? (k - 0.8) * 4 : 0), c.z + Math.sin(a) * r); }, 0.15, 0.4, i ? h.c : 0x5fd8c8, { hi: h.hi, bright: 1.5 }));
  await tw(1.75, (k) => { dragons.forEach((q) => q.move(k * 1.4)); if (Math.random() < 0.6) for (const q of dragons) if (q.head && k < 0.7) e.fx.emit(2, { tex: P.drop, at: spread(q.head.position.clone(), 0.2, 0.2), life: [0.4, 0.8], size: [0.07, 0.16], col: h.hi, bright: 1.4, add: 0.6, grav: 5 }); }, ease.lin); dragons.forEach((q) => q.end());
  sfx.heal(); sfx.bell(2); view.wave(me(), 0.9); view.glow(me(), h.c, 34); void e.pillar(pos, 1.3, 6, h.c, 1.3, { hi: 0xffffff }); void e.ring(V(pos.x, pos.y + 0.1, pos.z), 4, h.c, 0.7, { hi: h.hi }); e.glints(me(), 40, h.hi, 1, 2.2); await used; await wait(0.5); void ring(0.5);
}

/** 古碑：碑文离石，绕身成环，字字入心 */
async function stele({ e, view, pos }: Show, G: THREE.Vector3, F: THREE.Vector3, me: () => THREE.Vector3, prop: { use(): Promise<void> }) {
  const ring = e.circle(V(pos.x, pos.y + 0.1, pos.z), 2.4, e.tex.qi[3], GOLD.c, { hi: GOLD.hi, spin: 0.7, bright: 1.5 }), used = prop.use(), Rr = V(F.z, 0, -F.x), ch = letters(), c = me(); sfx.bell(3); view.glow(G.clone().add(V(0, 2, 0)), GOLD.c, 30); let a = 0; const spin = e.every((dt) => { a += dt * 1.9; for (const m of ch) m.quaternion.copy(view.camera.quaternion); });
  await Promise.all(ch.map(async (m, i) => {
    const from = G.clone().addScaledVector(F, -0.3).addScaledVector(Rr, ((i % 4) - 1.5) * 0.24).add(V(0, 2.3 - Math.floor(i / 4) * 0.32, 0)), p = V(0, 0, 0), orbit = (r: number) => p.set(c.x + Math.cos(a + (i / 16) * PI2) * r, c.y + 0.15 + Math.sin(a * 1.4 + i * 0.8) * 0.35, c.z + Math.sin(a + (i / 16) * PI2) * r); m.position.copy(from); m.scale.setScalar(0.01); m.renderOrder = 45; m.frustumCulled = false; e.scene.add(m); await wait(0.25 + i * 0.05); if (i % 3 === 0) sfx.chime();
    await tw(0.6, (k) => { m.position.lerpVectors(from, orbit(1.75), k); m.position.y += Math.sin(k * Math.PI) * 0.9; m.scale.setScalar(0.26 + 0.42 * k); }, ease.io); const stop = e.every(() => { m.position.copy(orbit(1.75)); }); await wait(1.45 - i * 0.05); stop(); await wait(i * 0.022); const b = m.position.clone(); await tw(0.3, (k) => { m.position.lerpVectors(b, c, k); m.scale.setScalar(0.68 * (1 - k * 0.75)); }, ease.in); e.scene.remove(m); e.glints(c, 2, GOLD.hi, 0.3);
  })); spin(); sfx.bell(1); view.flash(GOLD.hi, 0.28); view.wave(c, 1); view.glow(c, GOLD.c, 40); void e.pillar(pos, 1.3, 7, GOLD.c, 1.3, { hi: 0xffffff }); void e.ring(V(pos.x, pos.y + 0.1, pos.z), 4.4, GOLD.c, 0.7, { hi: 0xffffff }); e.glints(c, 40, GOLD.hi, 1, 2.2); await used; await wait(0.5); void ring(0.5);
}
