import * as THREE from 'three';
import { G, fadeable, patch } from '../render/shared';
import { V, box, canvasTex, merge, tint, tube } from '../render/geo';
import { ALTAR, BRIDGE, DECK, PAVILION, blockers, bridgeY, terrainH } from './layout';

const RED = 0x9c4a3c, RED_D = 0x74352b, WOOD = 0x6b4e3a, STONE = 0xb4b1a4, STONE_D = 0x8b8a80, GOLD = 0xc9a660;
const KAI = '"Yuling Brush","LXGW WenKai","STKaiti","KaiTi",serif';

const vc = () => fadeable(new THREE.MeshLambertMaterial({ vertexColors: true }));

/** 筒瓦贴图：竖向瓦垄 + 横向叠瓦。 */
const tileTex = canvasTex(64, 128, (c) => {
  c.fillStyle = '#3b5f62'; c.fillRect(0, 0, 64, 128);
  const g = c.createLinearGradient(12, 0, 52, 0);
  g.addColorStop(0, '#38595d'); g.addColorStop(0.4, '#86aea9'); g.addColorStop(0.6, '#729e9b'); g.addColorStop(1, '#334f54');
  c.fillStyle = g; c.fillRect(12, 0, 40, 128);
  for (let y = 0; y < 128; y += 32) { c.fillStyle = 'rgba(5,35,45,.55)'; c.fillRect(0, y, 64, 4); c.fillStyle = 'rgba(225,245,238,.2)'; c.fillRect(12, y + 4, 40, 3); }
});
tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
const roofMat = fadeable(new THREE.MeshLambertMaterial({ map: tileTex }));
const underMat = fadeable(new THREE.MeshLambertMaterial({ color: 0x8a6048, emissive: 0x21140e, side: THREE.BackSide }));

/** 飞檐屋顶：每面由两个檐角与两个脊点撑起，屋面内凹、檐角起翘。 */
function roof(corners: THREE.Vector3[], tops: THREE.Vector3[], lift: number, sag = 1.55) {
  const grp = new THREE.Group(), surf: THREE.BufferGeometry[] = [], trim: THREE.BufferGeometry[] = [], n = corners.length;
  const pt = (i: number, u: number, v: number) => {
    const A = corners[i], B = corners[(i + 1) % n], tA = tops[i], tB = tops[(i + 1) % n], s = (u + 1) / 2;
    const e = A.clone().lerp(B, s), t = tA.clone().lerp(tB, s), w = Math.abs(u) ** 3.2 * (1 - v) ** 2;
    const out = e.clone().sub(t).setY(0).normalize();
    const p = e.clone().lerp(t, v);
    p.y = e.y + (t.y - e.y) * v ** sag + lift * w;
    return p.addScaledVector(out, w * lift * 0.55);
  };
  for (let i = 0; i < n; i++) {
    const U = 22, W = 12, pos: number[] = [], uv: number[] = [], idx: number[] = [], len = corners[i].distanceTo(corners[(i + 1) % n]), slope = corners[i].distanceTo(tops[i]);
    for (let a = 0; a <= W; a++) for (let b = 0; b <= U; b++) {
      const v = a / W, u = (b / U) * 2 - 1, p = pt(i, u, v), A = pt(i, -1, v), B = pt(i, 1, v);
      pos.push(p.x, p.y, p.z); uv.push(((u * A.distanceTo(B)) / 2) / 0.3, (v * slope) / 1.0);
      if (a < W && b < U) { const k = a * (U + 1) + b; idx.push(k, k + 1, k + U + 1, k + 1, k + U + 2, k + U + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    // 保证法线朝上
    if (g.attributes.normal.getY(U * 3) < 0) { for (let k = 0; k < idx.length; k += 3) [idx[k], idx[k + 1]] = [idx[k + 1], idx[k]]; g.setIndex(idx); g.computeVertexNormals(); }
    surf.push(g);
    // 檐口金边与瓦当
    const eave: THREE.Vector3[] = []; for (let b = 0; b <= 14; b++) eave.push(pt(i, (b / 14) * 2 - 1, 0).add(V(0, -0.03, 0)));
    trim.push(tint(tube(eave, [0.055, 0.055], { seg: 28, rad: 6 }), GOLD));
    for (let b = 0; b < len / 0.3; b++) { const p = pt(i, ((b + 0.5) / (len / 0.3)) * 2 - 1, 0); trim.push(tint(new THREE.SphereGeometry(0.062, 6, 5).translate(p.x, p.y + 0.03, p.z), 0x6d9a97)); }
    // 垂脊，脊端上挑
    const rid: THREE.Vector3[] = []; for (let a = 0; a <= 8; a++) rid.push(pt(i, -1, 1 - a / 8).add(V(0, 0.07, 0)));
    const e = rid[8], d = e.clone().sub(rid[7]).setY(0).normalize(); rid.push(e.clone().addScaledVector(d, 0.2).add(V(0, 0.16, 0)));
    trim.push(tint(tube(rid, [0.09, 0.09, 0.085, 0.04], { seg: 22, rad: 7 }), 0x46696c));
    const tip = rid[9]; trim.push(tint(new THREE.SphereGeometry(0.075, 8, 6).translate(tip.x, tip.y, tip.z), GOLD));
  }
  const sg = merge(surf), top = new THREE.Mesh(sg, roofMat), und = new THREE.Mesh(sg, underMat), tr = new THREE.Mesh(merge(trim), vc());
  und.position.y = -0.09;
  for (const m of [top, und, tr]) { m.castShadow = m.receiveShadow = true; grp.add(m); }
  return grp;
}

// ---------- 宫灯 ----------
const glow: THREE.MeshBasicMaterial[] = [];
const lampTex = canvasTex(128, 64, (c) => {
  c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 64);
  for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(120,10,0,.5)'; c.fillRect(i * 10.67, 0, 1.6, 64); }
});
const lampMat = new THREE.MeshBasicMaterial({ map: lampTex });
glow.push(lampMat);
const lampGeo = new THREE.LatheGeometry([[0.1, -0.2], [0.2, -0.15], [0.25, 0], [0.2, 0.15], [0.1, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 16);
const lampTrim = merge([
  tint(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12).translate(0, 0.22, 0), GOLD), tint(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12).translate(0, -0.22, 0), GOLD),
  tint(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 4).translate(0, 0.38, 0), 0x3a2016), tint(new THREE.CylinderGeometry(0.035, 0.05, 0.26, 7).translate(0, -0.38, 0), 0xd8402a),
]);
const lampTrimMat = vc();
const swing: THREE.Object3D[] = [];
function lantern(x: number, y: number, z: number, s = 1) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(lampGeo, lampMat), new THREE.Mesh(lampTrim, lampTrimMat));
  g.children.forEach((c) => { c.position.y = -0.52; });
  g.position.set(x, y, z); g.scale.setScalar(s);
  swing.push(g);
  return g;
}

const mesh = (parts: THREE.BufferGeometry[], mat: THREE.Material = vc()) => { const m = new THREE.Mesh(merge(parts), mat); m.castShadow = m.receiveShadow = true; return m; };

/** 彩画额枋：青绿地、金线、如意头。 */
const beamTex = canvasTex(512, 64, (c) => {
  c.fillStyle = '#3d6478'; c.fillRect(0, 0, 512, 64);
  c.fillStyle = '#5a8a74'; for (let i = 0; i < 4; i++) c.fillRect(64 + i * 128 - 34, 8, 68, 48);
  c.strokeStyle = '#cfb27a'; c.lineWidth = 4; c.strokeRect(3, 4, 506, 56);
  for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(32 + i * 64, 32, 14, 0, 7); c.stroke(); c.fillStyle = i % 2 ? '#b8624c' : '#e9d9ae'; c.beginPath(); c.arc(32 + i * 64, 32, 6, 0, 7); c.fill(); }
});
const beamMat = fadeable(new THREE.MeshLambertMaterial({ map: beamTex }));

function pavilion() {
  const g = new THREE.Group(), N = 6, parts: THREE.BufferGeometry[] = [], beams: THREE.BufferGeometry[] = [], y0 = PAVILION.y;
  const dir = (i: number, R: number, y: number) => V(Math.cos((i / N) * 6.2832 + 0.26) * R, y, Math.sin((i / N) * 6.2832 + 0.26) * R);
  parts.push(tint(new THREE.CylinderGeometry(PAVILION.r - 0.12, PAVILION.r + 0.1, 3, N, 1).rotateY(-0.26 + Math.PI / 2).translate(0, y0 - 1.62, 0), STONE_D, STONE));
  parts.push(tint(new THREE.CylinderGeometry(PAVILION.r + 0.06, PAVILION.r + 0.06, 0.14, N).rotateY(-0.26 + Math.PI / 2).translate(0, y0 - 0.07, 0), 0xd2cdbb));
  for (let i = 0; i < N; i++) {
    const a = dir(i, 3, y0), b = dir(i + 1, 3, y0), m = a.clone().add(b).multiplyScalar(0.5), L = a.distanceTo(b), ry = -Math.atan2(b.z - a.z, b.x - a.x);
    parts.push(tint(new THREE.CylinderGeometry(0.15, 0.17, 3.1, 14).translate(a.x, y0 + 1.6, a.z), RED));
    parts.push(tint(new THREE.CylinderGeometry(0.24, 0.29, 0.18, 14).translate(a.x, y0 + 0.09, a.z), STONE));
    beams.push(box(L, 0.3, 0.16, 0, 0, 0).rotateY(ry).translate(m.x, y0 + 3.0, m.z));
    parts.push(tint(box(L, 0.07, 0.1).rotateY(ry).translate(m.x, y0 + 2.45, m.z), RED_D));
    for (let k = 1; k < 9; k++) { const p = a.clone().lerp(b, k / 9); parts.push(tint(box(0.035, 0.4, 0.05).rotateY(ry).translate(p.x, y0 + 2.65, p.z), RED_D)); }
    // 雀替
    for (const [p, sgn] of [[a, 1], [b, -1]] as const) parts.push(tint(box(0.42, 0.13, 0.07).translate(sgn * 0.32, 0, 0).rotateY(ry).translate(p.x, y0 + 2.36, p.z), 0x1f8a6a));
    if (i !== 5) { // 朝栈道一侧留作入口
      parts.push(tint(box(L - 0.3, 0.08, 0.42).rotateY(ry).translate(m.x, y0 + 0.5, m.z), WOOD), tint(box(L - 0.3, 0.07, 0.07).rotateY(ry).translate(m.x * 1.07, y0 + 0.98, m.z * 1.07), RED));
      for (let k = 1; k < 10; k++) { const p = a.clone().lerp(b, k / 10); parts.push(tint(box(0.04, 0.95, 0.04).rotateY(ry).translate(p.x * 1.05, y0 + 0.5, p.z * 1.05), RED)); }
    }
  }
  // 石桌与石凳
  parts.push(tint(new THREE.CylinderGeometry(0.62, 0.55, 0.12, 20).translate(0, y0 + 0.72, 0), 0xc9c5b6), tint(new THREE.CylinderGeometry(0.2, 0.28, 0.66, 12).translate(0, y0 + 0.33, 0), STONE_D));
  for (let i = 0; i < 4; i++) parts.push(tint(new THREE.CylinderGeometry(0.22, 0.2, 0.42, 12).translate(Math.cos(i * 1.57) * 1.15, y0 + 0.21, Math.sin(i * 1.57) * 1.15), STONE));
  g.add(mesh(parts), mesh(beams, beamMat));
  const eave = Array.from({ length: N }, (_, i) => dir(i, 4.35, y0 + 3.05));
  g.add(roof(eave, Array.from({ length: N }, () => V(0, y0 + 5.75, 0)), 0.85, 1.6));
  const fin = new THREE.LatheGeometry([[0.0, 0.95], [0.05, 0.8], [0.17, 0.62], [0.2, 0.5], [0.1, 0.36], [0.24, 0.24], [0.3, 0.12], [0.22, 0], [0.34, -0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
  const f = new THREE.Mesh(fin, new THREE.MeshPhongMaterial({ color: GOLD, shininess: 60, specular: 0xffe0a0 })); f.position.y = y0 + 5.75; f.castShadow = true;
  g.add(f);
  for (let i = 0; i < N; i++) { const p = dir(i, 4.05, y0 + 3.36); g.add(lantern(p.x, p.y, p.z, 0.95)); }
  g.position.set(PAVILION.x, 0, PAVILION.z);
  for (let i = 0; i < N; i++) { const p = dir(i, 3, 0); blockers.push({ x: PAVILION.x + p.x, z: PAVILION.z + p.z, r: 0.2 }); }
  blockers.push({ x: PAVILION.x, z: PAVILION.z, r: 0.6 });
  return g;
}

function deck() {
  const p: THREE.BufferGeometry[] = [];
  for (let x = DECK.x0 + 0.1, i = 0; x < DECK.x1; x += 0.27, i++) p.push(tint(box(0.24, 0.09, DECK.half * 2, x, DECK.y - 0.05, DECK.z), i % 3 ? 0x7a5136 : 0x8d6243));
  for (let x = DECK.x0 + 0.4; x < DECK.x1; x += 1.8) for (const s of [-1, 1]) {
    const z = DECK.z + s * (DECK.half - 0.05);
    p.push(tint(new THREE.CylinderGeometry(0.08, 0.09, 3.6, 8).translate(x, DECK.y - 1.0, z), 0x4a2d1e), tint(new THREE.SphereGeometry(0.1, 8, 6).translate(x, DECK.y + 0.85, z), GOLD));
    if (x + 1.8 < DECK.x1) p.push(tint(tube([V(x, DECK.y + 0.7, z), V(x + 0.9, DECK.y + 0.5, z), V(x + 1.8, DECK.y + 0.7, z)], [0.03, 0.03], { seg: 8, rad: 5 }), 0xc8a468));
  }
  return mesh(p);
}

function bridge() {
  const { x, z, half, w } = BRIDGE, p: THREE.BufferGeometry[] = [], sh = new THREE.Shape(), n = 26, e = half + 0.4;
  sh.moveTo(-e, -1.6);
  for (let i = 0; i <= n; i++) { const s = -e + (i / n) * 2 * e; sh.lineTo(s, bridgeY(z + s) - 0.02); }
  sh.lineTo(e, -1.6); sh.lineTo(3.3, -1.6);
  for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI; sh.lineTo(Math.cos(a) * 3.1, -0.9 + Math.sin(a) * 3.0); }
  sh.lineTo(-3.3, -1.6);
  p.push(tint(new THREE.ExtrudeGeometry(sh, { depth: w * 2, bevelEnabled: false, curveSegments: 1 }).translate(0, 0, -w).rotateY(-Math.PI / 2), 0x8f8d82, 0xc0bcac));
  // 拱券石与踏面
  for (let i = 0; i < 17; i++) { const a = ((i + 0.5) / 17) * Math.PI; for (const s of [-1, 1]) p.push(tint(new THREE.BoxGeometry(0.1, 0.36, 0.52).rotateX(Math.PI / 2 - a).translate(s * (w + 0.03), -0.9 + Math.sin(a) * 3.22, Math.cos(a) * 3.28), i % 2 ? 0xcac6b6 : 0xb3af9f)); }
  for (let i = 0; i < 26; i++) { const s = -e + ((i + 0.5) / 26) * 2 * e; p.push(tint(box(w * 2 - 0.12, 0.1, (2 * e) / 26 - 0.035, 0, bridgeY(z + s), s), i % 2 ? 0xc4bfad : 0xaeaa9b)); }
  for (const s of [-1, 1]) {
    const X = s * (w - 0.08);
    for (let i = 0; i <= 8; i++) {
      const t = -half + (i / 8) * 2 * half, y = bridgeY(z + t);
      p.push(tint(box(0.2, 0.95, 0.2, X, y + 0.46, t), 0xcfcbba), tint(new THREE.SphereGeometry(0.13, 10, 8).scale(1, 1.25, 1).translate(X, y + 1.06, t), 0xddd8c6));
      if (i < 8) { const t2 = -half + ((i + 1) / 8) * 2 * half, y2 = bridgeY(z + t2), L = Math.hypot(t2 - t, y2 - y), a = Math.atan2(y2 - y, t2 - t); for (const [h, th] of [[0.72, 0.12], [0.36, 0.34]]) p.push(tint(new THREE.BoxGeometry(0.1, th, L).rotateX(-a).translate(X, (y + y2) / 2 + h, (t + t2) / 2), h > 0.5 ? 0xd6d1bf : 0xaeb0a2)); }
      blockers.push({ x: x + X, z: z + t, r: 0.12 }); blockers.push({ x: x + X, z: z + t + 0.75, r: 0.12 });
    }
  }
  const m = mesh(p); m.position.set(x, 0, z);
  return m;
}

function paifang() {
  const g = new THREE.Group(), p: THREE.BufferGeometry[] = [], b: THREE.BufferGeometry[] = [];
  for (const [x, h] of [[-2.3, 5.0], [2.3, 5.0], [-4.3, 3.7], [4.3, 3.7]]) {
    p.push(tint(new THREE.CylinderGeometry(0.21, 0.24, h, 16).translate(x, h / 2, 0), RED), tint(box(0.72, 0.62, 0.95, x, 0.2, 0), STONE_D, STONE));
    for (const s of [-1, 1]) p.push(tint(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 18).rotateZ(Math.PI / 2).translate(x, 0.75, s * 0.4), 0xc7c3b3));
    blockers.push({ x: 5 + x, z: -5, r: 0.45 });
  }
  b.push(box(5.2, 0.42, 0.3, 0, 4.6, 0), box(4.7, 0.3, 0.24, 0, 3.75, 0));
  for (const s of [-1, 1]) b.push(box(2.3, 0.34, 0.26, s * 3.3, 3.35, 0));
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) p.push(tint(box(0.3, 0.12, 0.46, s * (2.3 + 0.35 * (i + 1)), 3.6, 0), i % 2 ? 0x1f8a6a : 0x1a6f8c));
  for (let i = 0; i < 9; i++) p.push(tint(box(0.32, 0.16, 0.56, -2.2 + i * 0.55, 4.92, 0), i % 2 ? 0x1f8a6a : 0x1a6f8c));
  for (const s of [-1, 1]) p.push(tint(box(0.5, 0.16, 0.1, s * 1.85, 3.52, 0), 0x1f8a6a));
  g.add(mesh(p), mesh(b, beamMat));
  const rf = (w: number, d: number, y: number, h: number, x: number, lift: number) => { const c = [V(x - w, y, d), V(x + w, y, d), V(x + w, y, -d), V(x - w, y, -d)], k = w - d * 0.75, t = [V(x - k, y + h, 0), V(x + k, y + h, 0), V(x + k, y + h, 0), V(x - k, y + h, 0)]; g.add(roof(c, t, lift, 1.4)); g.add(mesh([tint(tube([V(x - k - 0.25, y + h + 0.22, 0), V(x - k * 0.6, y + h + 0.06, 0), V(x + k * 0.6, y + h + 0.06, 0), V(x + k + 0.25, y + h + 0.22, 0)], [0.11, 0.11], { seg: 20, rad: 8 }), 0x46696c, GOLD)])); };
  rf(3.2, 1.15, 5.0, 0.95, 0, 0.55); rf(1.55, 0.9, 3.68, 0.7, -3.55, 0.4); rf(1.55, 0.9, 3.68, 0.7, 3.55, 0.4);
  // 匾额，右起横书
  const plaque = canvasTex(512, 192, (c) => {
    c.fillStyle = '#d8a43a'; c.fillRect(0, 0, 512, 192); c.fillStyle = '#0c3b4e'; c.fillRect(14, 14, 484, 164);
    c.fillStyle = '#ffe7a6'; c.font = `bold 128px ${KAI}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    '山摇招'.split('').forEach((s, i) => c.fillText(s, 106 + i * 150, 102));
  });
  const pl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.68, 0.12), [0, 0, 0, 0, 1, 1].map((k) => (k ? new THREE.MeshLambertMaterial({ map: plaque }) : new THREE.MeshLambertMaterial({ color: GOLD }))));
  pl.position.set(0, 4.18, 0.22); pl.rotation.x = 0.1; g.add(pl);
  g.add(lantern(-1.35, 3.62, 0, 1.15), lantern(1.35, 3.62, 0, 1.15), lantern(-3.3, 3.2, 0, 0.95), lantern(3.3, 3.2, 0, 0.95));
  g.position.set(5, terrainH(5, -5) - 0.05, -5);
  return g;
}

function stairs() {
  const p: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 14; i++) {
    const z = -10.7 - i * 0.48, x = 7.2 + ((-z - 11) / 6) * 0.3, y = Math.max(terrainH(x, z), terrainH(x, z - 0.24));
    p.push(tint(box(3.3, 0.6, 0.56, x, y - 0.24, z, 0.03), i % 2 ? 0xb6b2a2 : 0xc6c2b1));
    for (const s of [-1, 1]) p.push(tint(box(0.34, 0.72, 0.52, x + s * 1.8, y - 0.14, z), 0x98968a));
  }
  return mesh(p);
}

/** 祭坛：日后与饕餮决战之处。八卦按后天方位。 */
function altar() {
  const g = new THREE.Group(), y = 4.25;
  const tex = canvasTex(1024, 1024, (c) => {
    c.fillStyle = '#a9a797'; c.fillRect(0, 0, 1024, 1024); c.translate(512, 512);
    c.strokeStyle = '#77766b'; c.lineWidth = 5;
    for (const R of [500, 410, 300, 175]) { c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); }
    for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * 6.2832); c.beginPath(); c.moveTo(0, 410); c.lineTo(0, 500); c.stroke(); c.restore(); }
    // 自南(画面下方)起顺时针：离坤兑乾坎艮震巽，爻自内而外
    const tri = ['101', '000', '110', '111', '010', '001', '100', '011'];
    c.fillStyle = '#2b5f63';
    tri.forEach((t, i) => { c.save(); c.rotate((i / 8) * 6.2832); t.split('').forEach((y1, k) => { const yy = 316 + k * 30; if (y1 === '1') c.fillRect(-55, yy, 110, 17); else { c.fillRect(-55, yy, 46, 17); c.fillRect(9, yy, 46, 17); } }); c.restore(); });
    const R = 165; c.fillStyle = '#e9e6d6'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    c.fillStyle = '#25474c'; c.beginPath(); c.arc(0, 0, R, Math.PI / 2, -Math.PI / 2); c.arc(0, -R / 2, R / 2, -Math.PI / 2, Math.PI / 2); c.arc(0, R / 2, R / 2, -Math.PI / 2, Math.PI / 2, true); c.fill();
    c.fillStyle = '#e9e6d6'; c.beginPath(); c.arc(0, -R / 2, 24, 0, 7); c.fill(); c.fillStyle = '#25474c'; c.beginPath(); c.arc(0, R / 2, 24, 0, 7); c.fill();
  });
  const top = new THREE.Mesh(new THREE.CircleGeometry(ALTAR.r - 0.1, 56).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex }));
  top.position.y = y + 0.12; top.receiveShadow = true;
  g.add(top, mesh([tint(new THREE.CylinderGeometry(ALTAR.r - 0.1, ALTAR.r + 0.12, 0.8, 56).translate(0, y - 0.3, 0), 0x8f8d80, 0xbdb9a8)]));
  const st: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.2832, x = Math.cos(a) * 6.9, z = Math.sin(a) * 6.9;
    st.push(tint(box(0.5, 1.7, 0.34, x, y + 0.9, z, -a), 0x7f8078, 0xc1bfae), tint(box(0.66, 0.16, 0.5, x, y + 1.78, z, -a), 0xa3a294));
    blockers.push({ x: ALTAR.x + x, z: ALTAR.z + z, r: 0.35 });
  }
  g.add(mesh(st));
  g.position.set(ALTAR.x, 0, ALTAR.z);
  return g;
}

function lampPosts() {
  const g = new THREE.Group(), p: THREE.BufferGeometry[] = [];
  for (const [x, z, s] of [[0.6, 23.5, 1], [6.2, 17.6, -1], [1.7, 1.2, 1], [9.1, -8.6, -1], [4.3, -19.4, 1]] as const) {
    const y = terrainH(x, z);
    p.push(tint(new THREE.CylinderGeometry(0.06, 0.085, 2.9, 8).translate(x, y + 1.4, z), WOOD), tint(box(0.36, 0.26, 0.36, x, y + 0.08, z), STONE_D), tint(tube([V(x - s * 0.15, y + 2.62, z), V(x + s * 0.3, y + 2.86, z), V(x + s * 0.72, y + 2.72, z)], [0.045, 0.035], { seg: 8, rad: 6 }), WOOD), tint(new THREE.SphereGeometry(0.1, 8, 6).translate(x, y + 2.9, z), GOLD));
    g.add(lantern(x + s * 0.62, y + 2.76, z, 1.1));
    blockers.push({ x, z, r: 0.15 });
  }
  g.add(mesh(p));
  return g;
}

export function buildBuildings(scene: THREE.Scene) {
  scene.add(pavilion(), deck(), bridge(), paifang(), stairs(), altar(), lampPosts());
  // 灯光池：只有两盏真光源，始终照亮离主角最近的宫灯，数量恒定可避免昼夜切换时卡顿
  const spots = [[PAVILION.x, 3.6, PAVILION.z, 15], [5, 4.2, -4, 12], [1.2, 3.2, 23.3, 9], [5.6, 3.2, 17.4, 9], [2.3, 3.2, 1.2, 9], [8.6, 4.6, -8.8, 9], [4.9, 6.6, -19.4, 11]].map(([x, y, z, d]) => ({ p: V(x, y, z), d }));
  const lights = [0, 1].map(() => { const l = new THREE.PointLight(0xffb36a, 0, 12, 1.5); scene.add(l); return l; });
  // 夜晚水面上的灯影
  const refl = new THREE.Mesh(new THREE.PlaneGeometry(9, 9).rotateX(-Math.PI / 2), patch(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xff9a3c }), {
    key: 'refl', fColor: 'float rr=length(vWP.xz-vec2(-11.,3.5)); diffuseColor.a=uNight*.34*smoothstep(4.4,.5,rr)*(.55+.45*vn2(vWP.xz*vec2(1.2,4.)+vec2(0.,uTime*.7)));',
  }));
  refl.position.set(-11, 0.04, 3.5); scene.add(refl);
  const tmp = V(0, 0, 0);
  return (t: number, night: number, speed: number) => {
    swing.forEach((s, i) => { s.rotation.z = Math.sin(t * 1.3 + i * 1.7) * 0.06; s.rotation.x = Math.cos(t * 1.1 + i) * 0.04; });
    lampMat.color.setRGB(0.66 + night * 1.1, 0.16 + night * 0.68, 0.1 + night * 0.24);
    const near = spots.map((s) => ({ s, d: s.p.distanceToSquared(G.uPlayer.value) })).sort((a, b) => a.d - b.d);
    lights.forEach((l, i) => {
      const s = near[i].s, moved = l.position.distanceToSquared(s.p) > 0.01, want = night * (7 + Math.sin(t * 5 + i * 2) * 0.35);
      l.intensity = moved ? l.intensity * 0.8 : l.intensity + (want - l.intensity) * 0.12;
      if (moved && l.intensity < 0.05) { l.position.copy(s.p); l.distance = s.d; }
    });
    // 主角走过，灯笼被带得一晃
    swing.forEach((s) => { const q = s.userData as { v?: number; a?: number }; s.getWorldPosition(tmp); const d = Math.hypot(tmp.x - G.uPlayer.value.x, tmp.z - G.uPlayer.value.z); q.v = (q.v ?? 0) * 0.965 - (q.a ?? 0) * 0.05 + (d < 1.6 ? speed * 0.0022 * (1.6 - d) : 0); q.a = (q.a ?? 0) + q.v; s.rotation.x += q.a; });
  };
}
