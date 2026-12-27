/** 封灵：八符成环、葫芦收影、盖落印成。 */
import * as THREE from 'three';
import { ease, tw, wait } from '../core/anim';
import { HUE } from '../fx/effects';
import { P, burst, spread } from '../fx/particles';
import { sfx } from '../fx/audio';
import { baoMesh } from '../fx/treasures';
import { V } from '../beasts/kit';
import { PI2, type Arena, type Vis } from './arena';

const arc = (a: THREE.Vector3, b: THREE.Vector3, k: number, h: number, side = 0) => { const p = a.clone().lerp(b, k), d = b.clone().sub(a).setY(0).normalize(), w = Math.sin(k * Math.PI); p.y += w * h; p.x += -d.z * side * w; p.z += d.x * side * w; return p; };
let fuM: THREE.Material | null = null; const fuG = new THREE.PlaneGeometry(1, 2);
export const talisman = (A: Arena, at: THREE.Vector3, s = 0.34) => { const m = new THREE.Mesh(fuG, (fuM ??= new THREE.MeshLambertMaterial({ map: A.e.tex.fu, side: THREE.DoubleSide, emissive: 0xffe0a0, emissiveIntensity: 0.25, emissiveMap: A.e.tex.fu }))); m.scale.setScalar(s); m.position.copy(at); A.e.scene.add(m); return m; };

export async function sealing(A: Arena, v: Vis) {
  const { e, view, hero } = A, f = v.b, h = HUE[3], c = f.center, day = A.dusk(0.5), F = f.pos.clone().sub(A.pos).setY(0).normalize(), S = V(F.z, 0, -F.x), mid = f.pos.clone().lerp(A.pos, 0.5); if (f.pos.distanceTo(A.pos) > 6) mid.copy(f.pos).addScaledVector(F, -3);
  A.aside(S.clone().negate(), F); const cam = (p: THREE.Vector3, l: THREE.Vector3, fov: number, k: number) => { p.y = Math.max(p.y, A.C.y + 0.8); view.to(p, l, fov, k); }; cam(f.pos.clone().addScaledVector(F, -5.4).addScaledVector(S, 6.4).add(V(0, 3.2, 0)), f.pos.clone().add(V(0, 1.3, 0)), 42, 3); hero.play('Spellcast_Long', 1.4); sfx.bell();
  const from = A.pos.clone().add(V(0, 1.4, 0)), fus = Array.from({ length: 8 }, () => talisman(A, from, 0.36)); let spin = 0, R = 1.9; const st = e.every((dt) => { spin += dt * 2.6; });
  await Promise.all(fus.map(async (m, i) => { await wait(i * 0.05); sfx.whoosh(1.7); await tw(0.42, (k) => { const a = spin + (i / 8) * PI2, to = c.clone().add(V(Math.sin(a) * R, 0.1 + Math.sin(i * 2.4) * 0.25, Math.cos(a) * R)); m.position.copy(arc(from, to, k, 1.2, (i % 2 ? 1 : -1) * 0.7)); m.rotation.set(0, a, 0); }, ease.io); }));
  const orbit = e.every(() => { fus.forEach((m, i) => { const a = spin + (i / 8) * PI2; m.position.set(c.x + Math.sin(a) * R, c.y + 0.1 + Math.sin(i * 2.4 + spin) * 0.22, c.z + Math.cos(a) * R); m.rotation.set(0, a, 0); }); }), c1 = e.circle(f.pos.clone().add(V(0, 0.12, 0)), 2.7, e.tex.feng, h.c, { hi: h.hi, spin: 1.2, bright: 1.6 }), c2 = e.circle(f.pos.clone().add(V(0, 3.6, 0)), 2.1, e.tex.feng, h.c, { hi: h.hi, spin: -1.2, bright: 1.5 }); sfx.bell(3); void e.pillar(f.pos, 2.0, 4.4, h.c, 2.6, { hi: h.hi, bright: 0.8 }); f.pose.headP = -0.3; await wait(0.45);
  const g = baoMesh('hulu'), gp = mid.clone().add(V(0, 2.9, 0)); e.scene.add(g); g.position.copy(gp); const roll = Math.atan2(F.x, F.z) + Math.PI / 2; g.rotation.order = 'YXZ'; await tw(0.35, (k) => { g.scale.setScalar(Math.max(0.01, k * 1.25)); g.rotation.set(0, roll, 1.05 * k); }, ease.over); const mouth = gp.clone().addScaledVector(F, 1.05).add(V(0, 0.6, 0)); cam(mid.clone().addScaledVector(S, 10.5).add(V(0, 3.4, 0)), mid.clone().add(V(0, 2.0, 0)), 42, 2.6); sfx.suck(); void tw(0.9, (k) => { R = 1.9 - k * 1.3; }, ease.in);
  const tubeF = e.flow([c, c.clone().lerp(mouth, 0.35).add(V(0, 0.9, 0)), c.clone().lerp(mouth, 0.75).add(V(0, 0.5, 0)), mouth], [0.62, 0.36, 0.2, 0.06], h.c, { hi: h.hi, bright: 1.4, add: 0.8 }), st2 = e.every(() => { e.fx.emit(4, { tex: Math.random() < 0.5 ? P.streak : P.dot, at: spread(c, 0.8, 0.6), vel: burst([0.4, 1.6], 1), life: [0.5, 1], size: [0.08, 0.2], stretch: 0.25, col: h.hi, bright: 1.8, add: 1, pull: { to: mouth, k: 36 }, drag: 0.9 }); }); void tw(0.4, tubeF.head, ease.out); f.tintGlow(h.hi, 0.6);
  await tw(1.05, (k) => { f.dissolve(k); f.pose.y = k * 0.7; f.pose.squash = -0.2 * k; }, ease.in); f.show(false); orbit(); st(); fus.forEach((m, i) => { const a = m.position.clone(); void wait(i * 0.03).then(() => tw(0.28, (k) => { m.position.lerpVectors(a, mouth, k); m.scale.setScalar(0.36 * (1 - k * 0.8)); }, ease.in)).then(() => e.scene.remove(m)); }); void tw(0.4, tubeF.tail).then(() => tubeF.end()); await wait(0.42); st2(); void c1(0.4); void c2(0.4);
  await tw(0.22, (k) => { g.rotation.z = 1.05 * (1 - k); }, ease.over); sfx.bell(2); sfx.metal(); view.wave(gp, 0.8); view.glow(gp, h.c, 30); void e.ring(gp.clone().add(V(0, 0.6, 0)), 2.6, h.c, 0.6, { flat: false, hi: h.hi }); e.glints(gp.clone().add(V(0, 0.5, 0)), 26, h.hi, 0.9, 1.4); A.hud.pop(gp.clone().add(V(0, 0.5, 0)), '收', 'stamp'); for (let i = 0; i < 2; i++) { void tw(0.24, (k) => { g.rotation.z = Math.sin(k * PI2) * 0.2; }); await wait(0.34); }
  const a = g.position.clone(), b = A.pos.clone().add(V(0, 1.2, 0)); hero.play('Cheer', 1.2); await tw(0.45, (k) => { g.position.copy(arc(a, b, k, 0.8)); g.scale.setScalar(1.25 * (1 - k * 0.85)); g.rotation.y = k * 9; }, ease.io); e.scene.remove(g); e.glints(b, 10, h.hi, 0.5); day(); view.release(); await wait(0.25);
}
