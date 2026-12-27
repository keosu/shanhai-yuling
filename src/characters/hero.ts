import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { deform, outline, toon } from '../render/shared';
import { V, canvasTex, merge, tint, tube } from '../render/geo';
import { clamp, lerp, smooth } from '../core/noise';

/** 脸：大眼、眉心朱砂。平面投影到头部正面。 */
const faceTex = (shut = false) => canvasTex(1024, 1024, (c) => {
  c.fillStyle = '#fbe4d4'; c.fillRect(0, 0, 1024, 1024);
  for (const s of [-1, 1]) {
    const bl = c.createRadialGradient(512 + s * 250, 640, 0, 512 + s * 250, 640, 95);
    bl.addColorStop(0, 'rgba(240,140,130,.38)'); bl.addColorStop(1, 'rgba(255,120,120,0)');
    c.fillStyle = bl; c.fillRect(0, 0, 1024, 1024);
    c.save(); c.translate(512 + s * 180, 520); c.scale(s, 1);
    if (shut) { c.strokeStyle = '#1a2233'; c.lineCap = 'round'; c.lineWidth = 16; c.beginPath(); c.moveTo(-66, 20); c.quadraticCurveTo(0, 62, 72, 16); c.stroke(); c.lineWidth = 15; c.strokeStyle = '#2a3046'; c.beginPath(); c.moveTo(-58, -146); c.quadraticCurveTo(10, -186, 82, -150); c.stroke(); c.restore(); continue; }
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 6, 72, 92, 0, 0, 7); c.fill();
    const ir = c.createLinearGradient(0, -80, 0, 95);
    ir.addColorStop(0, '#0c2f45'); ir.addColorStop(0.5, '#157f93'); ir.addColorStop(1, '#6fe6d6');
    c.fillStyle = ir; c.beginPath(); c.ellipse(-3, 10, 58, 84, 0, 0, 7); c.fill();
    c.fillStyle = '#07202f'; c.beginPath(); c.ellipse(-3, 2, 26, 42, 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-24 * s, -30, 19, 25, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(20 * s, 44, 9, 12, 0, 0, 7); c.fill();
    c.strokeStyle = '#1a2233'; c.lineCap = 'round'; c.lineWidth = 21; c.beginPath(); c.moveTo(-70, -36); c.quadraticCurveTo(-6, -116, 74, -44); c.lineTo(97, -60); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(-36, 100); c.quadraticCurveTo(5, 112, 46, 88); c.stroke();
    c.lineWidth = 15; c.strokeStyle = '#2a3046'; c.beginPath(); c.moveTo(-58, -146); c.quadraticCurveTo(10, -186, 82, -150); c.stroke();
    c.restore();
  }
  c.strokeStyle = '#b0503f'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(472, 716); c.quadraticCurveTo(512, 748, 552, 716); c.stroke();
  c.fillStyle = 'rgba(224,140,112,.8)'; c.beginPath(); c.ellipse(512, 634, 9, 6, 0, 0, 7); c.fill();
  c.fillStyle = '#d8322a'; c.beginPath(); c.moveTo(512, 322); c.quadraticCurveTo(530, 358, 512, 384); c.quadraticCurveTo(494, 358, 512, 322); c.fill();
});

/** 发丝与衣摆的惯性位移，由主角运动驱动。 */
const uSway = { value: new THREE.Vector3() };
const swayer = (y0: number, y1: number, k: number) => <T extends THREE.Material>(m: T) => deform(m, `sway${y0}${y1}${k}`, `float k=smoothstep(${y0.toFixed(2)},${y1.toFixed(2)},transformed.y); transformed+=uSway*k*k*${k.toFixed(2)};`, { uSway }, 'uniform vec3 uSway;');

function head() {
  const g = new THREE.Group(), cy = 0.44;
  const hg = new THREE.SphereGeometry(0.5, 48, 36), p = hg.attributes.position, uv = hg.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const jaw = smooth(-0.02, -0.5, y); x *= 1.0 - jaw * 0.3; z *= 0.93 - jaw * 0.1; y *= 0.92;
    if (z > 0) z += 0.02 * smooth(0.1, -0.35, y);
    p.setXYZ(i, x, y + cy, z);
    if (z > 0) uv.setXY(i, x / 1.02 + 0.5, y / 0.98 + 0.5); else uv.setXY(i, 0.02, 0.98);
  }
  hg.computeVertexNormals();
  const open = faceTex(), shut = faceTex(true), faceMat = toon({ map: open, rim: 0.15 }), face = new THREE.Mesh(hg, faceMat); g.add(face); outline(face, 0.011, 0x5a2f2a);
  const ears = [-1, 1].map((s) => new THREE.SphereGeometry(0.095, 14, 10).scale(0.5, 1, 0.75).translate(s * 0.485, cy - 0.04, -0.02));
  const ear = new THREE.Mesh(merge(ears), toon({ color: 0xffd3bd })); g.add(ear);

  // 发：头壳 + 中分刘海 + 鬓发 + 披发
  const h: THREE.BufferGeometry[] = [];
  const cap = new THREE.SphereGeometry(0.535, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.86).toNonIndexed(), cp = cap.attributes.position, keep: number[] = [];
  for (let i = 0; i < cp.count; i += 3) {
    let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { x += cp.getX(i + k) / 3; y += cp.getY(i + k) / 3; z += cp.getZ(i + k) / 3; }
    if (z > 0.02 && y < 0.30 - Math.abs(x) * 0.25) continue;
    if (z > -0.1 && y < -0.05) continue;
    for (let k = 0; k < 3; k++) keep.push(cp.getX(i + k), cp.getY(i + k) * 0.95 + cy, cp.getZ(i + k) * 0.97);
  }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3));
  const cn = new Float32Array(keep.length); for (let i = 0; i < keep.length; i += 3) { const v = V(keep[i], keep[i + 1] - cy, keep[i + 2]).normalize(); v.toArray(cn, i); }
  cg.setAttribute('normal', new THREE.BufferAttribute(cn, 3)); h.push(cg);
  const lock = (pts: [number, number, number][], r: number[], flat = 0.42) => h.push(tube(pts.map(([x, y, z]) => V(x, y + cy, z)), r, { seg: 16, rad: 9, flat }));
  for (const s of [-1, 1]) {
    lock([[s * 0.02, 0.47, 0.24], [s * 0.14, 0.38, 0.43], [s * 0.3, 0.17, 0.46], [s * 0.37, 0.0, 0.41]], [0.1, 0.15, 0.11, 0.01]);
    lock([[s * 0.0, 0.48, 0.24], [s * 0.06, 0.36, 0.47], [s * 0.15, 0.2, 0.52], [s * 0.21, 0.1, 0.5]], [0.08, 0.11, 0.07, 0.008]);
    lock([[s * 0.2, 0.45, 0.2], [s * 0.38, 0.3, 0.33], [s * 0.49, 0.05, 0.28], [s * 0.48, -0.16, 0.24]], [0.1, 0.15, 0.1, 0.01]);
    lock([[s * 0.42, 0.24, 0.16], [s * 0.52, -0.08, 0.2], [s * 0.49, -0.42, 0.2], [s * 0.42, -0.74, 0.24]], [0.09, 0.1, 0.07, 0.008], 0.5);
  }
  for (const [x, w, L] of [[0, 0.15, -0.98], [-0.17, 0.13, -0.9], [0.17, 0.13, -0.9], [-0.31, 0.1, -0.7], [0.31, 0.1, -0.7]]) lock([[x * 1.05, 0.12, -0.42 + Math.abs(x) * 0.35], [x * 1.12, -0.22, -0.5 + Math.abs(x) * 0.3], [x * 0.86, (L - 0.2) / 2 - 0.1, -0.44 + Math.abs(x) * 0.12], [x * 0.7, L, -0.5]], [w * 0.8, w, w * 0.8, 0.012], 0.55);
  h.push(new THREE.SphereGeometry(0.2, 22, 16).scale(1, 0.95, 1).translate(0, cy + 0.62, -0.06));
  lock([[0.12, 0.52, 0.04], [0.02, 0.62, 0.16], [-0.14, 0.68, 0.04]], [0.05, 0.075, 0.02], 0.6);
  const hs = swayer(cy - 0.05, cy - 1.1, 1), hair = new THREE.Mesh(merge(h), hs(toon({ color: 0x3f4660, rim: 0.35 }))); g.add(hair); hs(outline(hair, 0.012, 0x141a28).material as THREE.Material);

  // 玉冠、发簪、发带
  const jade = [
    tint(new THREE.CylinderGeometry(0.155, 0.185, 0.13, 20, 1).translate(0, cy + 0.5, -0.05), 0xd3b06c), tint(new THREE.TorusGeometry(0.175, 0.022, 8, 24).rotateX(Math.PI / 2).translate(0, cy + 0.565, -0.05), 0xffdf8a),
    tint(new THREE.SphereGeometry(0.05, 12, 9).translate(0, cy + 0.52, 0.125), 0x5fe0c0), tint(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 8).rotateZ(Math.PI / 2 - 0.12).translate(0, cy + 0.6, -0.06), 0x8ff0d4), tint(new THREE.SphereGeometry(0.045, 10, 8).translate(0.31, cy + 0.64, -0.06), 0xffd66b),
  ];
  const cr = new THREE.Mesh(merge(jade), toon({ vertexColors: true })); g.add(cr);
  const ribbon = new THREE.Group();
  for (const s of [-1, 1]) { const r = new THREE.Mesh(tube([V(0, 0, 0), V(s * 0.12, -0.12, -0.2), V(s * 0.2, -0.5, -0.36), V(s * 0.17, -0.95, -0.42)], [0.045, 0.055, 0.055, 0.05], { seg: 16, rad: 6, flat: 0.14 }), toon({ color: 0x6fa8a2, side: THREE.DoubleSide })); ribbon.add(r); }
  ribbon.position.set(0, cy + 0.52, -0.24); g.add(ribbon);
  g.traverse((o) => { o.castShadow = o instanceof THREE.Mesh && !(o.material instanceof THREE.MeshBasicMaterial); });
  return { g, ribbon, blink: (v: boolean) => { faceMat.map = v ? shut : open; } };
}

/** 道袍贴图：交领右衿、朱红腰带、前襟与云纹下摆。u=0.5 为正前方。 */
const robeTex = () => canvasTex(1024, 1024, (c) => {
  const g = c.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, '#fbfdfb'); g.addColorStop(0.55, '#eef6f4'); g.addColorStop(1, '#bfe3e0');
  c.fillStyle = g; c.fillRect(0, 0, 1024, 1024);
  c.strokeStyle = 'rgba(110,160,175,.4)'; c.lineWidth = 5;
  for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(i * 52 + 14, 540); c.lineTo(i * 52 + ((i % 3) - 1) * 12 + 14, 930); c.stroke(); }
  const band = (pts: [number, number][], w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'butt'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  // 内领
  c.fillStyle = '#ffd9c4'; c.beginPath(); c.moveTo(440, 0); c.lineTo(584, 0); c.lineTo(508, 120); c.fill();
  // 右衽：左襟压右襟，从观者看成 y 字
  band([[418, 0], [508, 160]], 50, '#4d8587'); band([[418, 0], [508, 160]], 8, '#d8bd84');
  band([[606, 0], [508, 160], [386, 420]], 50, '#4d8587'); band([[606, 0], [508, 160], [386, 420]], 8, '#d8bd84');
  band([[470, 520], [440, 1024]], 40, '#5f9695'); band([[470, 520], [440, 1024]], 6, '#d8bd84');
  // 腰带
  c.fillStyle = '#a34f43'; c.fillRect(0, 420, 1024, 104); c.fillStyle = '#d8bd84'; c.fillRect(0, 416, 1024, 9); c.fillRect(0, 519, 1024, 9);
  c.fillStyle = '#a8d6c4'; c.beginPath(); c.arc(512, 472, 36, 0, 7); c.fill(); c.strokeStyle = '#d8bd84'; c.lineWidth = 9; c.stroke();
  // 下摆
  c.fillStyle = '#4d8587'; c.fillRect(0, 930, 1024, 94); c.fillStyle = '#d8bd84'; c.fillRect(0, 924, 1024, 9);
  c.strokeStyle = '#cfe4dc'; c.lineWidth = 7;
  for (let i = 0; i < 13; i++) { const x = i * 79 + 34; c.beginPath(); for (let k = 0; k <= 26; k++) { const a = k * 0.42, q = 23 - k * 0.78; c.lineTo(x + Math.cos(a) * q, 978 - Math.sin(a) * q); } c.moveTo(x + 23, 978); c.quadraticCurveTo(x + 26, 1006, x + 56, 1002); c.stroke(); }
});

const RECOLOR: Record<string, [string, string]> = {
  '0,0': ['#ffe6d6', '#ffcdb4'], '0,2': ['#ffffff', '#cfe6ea'], '4,0': ['#5f9695', '#3f6f73'], '7,4': ['#ffe0cd', '#f7c0a4'], '7,2': ['#f2f7f7', '#b9ced8'], '3,4': ['#3b4a66', '#1f2942'],
};

export async function loadHero(scene: THREE.Scene) {
  const gltf = await new GLTFLoader().loadAsync('models/Mage.glb');
  const root = gltf.scene, get = (n: string) => root.getObjectByName(n)!;
  for (const n of ['Mage_Head', 'Mage_Body', 'Mage_Hat', 'Mage_Cape', 'Spellbook', 'Spellbook_open', '1H_Wand', '2H_Staff']) { const o = root.getObjectByName(n) ?? root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n)); if (o) o.visible = false; }

  const tex = canvasTex(1024, 1024, (c) => {
    for (const [k, [a, b]] of Object.entries(RECOLOR)) { const [x, y] = k.split(',').map(Number), g = c.createLinearGradient(0, y * 128, 0, (y + 2) * 128); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x * 128, y * 128, 128, 256); }
  });
  tex.flipY = false;
  const limbMat = toon({ map: tex });
  const limbs = ['Mage_ArmLeft', 'Mage_ArmRight', 'Mage_LegLeft', 'Mage_LegRight'].map((n) => get(n) as THREE.SkinnedMesh);
  for (const m of limbs) { m.material = limbMat; m.castShadow = true; m.frustumCulled = false; outline(m, 0.011); }

  // 道袍：横截面放样，自动按高度与左右分配骨骼权重，下摆随腿摆动
  const ref = limbs[0], bones = ref.skeleton.bones, bi = (n: string) => bones.findIndex((b) => b.name === n);
  const B = { chest: bi('chest'), spine: bi('spine'), hips: bi('hips'), l: bi('upperlegl'), r: bi('upperlegr') };
  const rows: [number, number, number][] = [[1.3, 0.13, 0.12], [1.24, 0.2, 0.16], [1.16, 0.34, 0.21], [1.02, 0.365, 0.265], [0.88, 0.345, 0.27], [0.76, 0.325, 0.265], [0.66, 0.335, 0.28], [0.54, 0.385, 0.33], [0.4, 0.435, 0.39], [0.27, 0.485, 0.44], [0.16, 0.53, 0.49]];
  const W = 44, pos: number[] = [], uv: number[] = [], idx: number[] = [], si: number[] = [], sw: number[] = [];
  rows.forEach(([y, rx, rz], j) => {
    for (let i = 0; i <= W; i++) {
      const a = (i / W) * 6.28319 - Math.PI, fold = 1 + Math.sin(a * 9) * 0.028 * smooth(0.6, 0.16, y), x = Math.sin(a) * rx * fold, z = Math.cos(a) * rz * fold;
      pos.push(x, y, z); uv.push(i / W, 1 - (1.3 - y) / 1.14);
      const leg = smooth(0.58, 0.18, y) * 0.62, side = smooth(-0.22, 0.22, x), up = smooth(0.7, 0.95, y), low = smooth(0.72, 0.56, y);
      si.push(y > 0.7 ? B.chest : B.l, y > 0.7 ? B.spine : B.r, B.hips, 0);
      if (y > 0.7) sw.push(up * (1 - low), (1 - up) * (1 - low), low, 0); else sw.push(leg * side, leg * (1 - side), 1 - leg, 0);
      if (j < rows.length - 1 && i < W) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
    }
  });
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  rg.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); rg.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  rg.setIndex(idx); rg.computeVertexNormals();
  // 接缝处法线对齐
  const nn = rg.attributes.normal; for (let j = 0; j < rows.length; j++) { const a = j * (W + 1), b = a + W, v = V(nn.getX(a) + nn.getX(b), nn.getY(a) + nn.getY(b), nn.getZ(a) + nn.getZ(b)).normalize(); nn.setXYZ(a, v.x, v.y, v.z); nn.setXYZ(b, v.x, v.y, v.z); }
  const robe = new THREE.SkinnedMesh(rg, toon({ map: robeTex(), side: THREE.DoubleSide }));
  const rs = swayer(0.66, 0.14, 0.42); rs(robe.material as THREE.Material);
  robe.bind(ref.skeleton, ref.bindMatrix); robe.castShadow = true; robe.frustumCulled = false;
  ref.parent!.add(robe); rs(outline(robe, 0.012).material as THREE.Material);

  // 广袖
  for (const s of ['l', 'r']) {
    const pts = [[0.105, -0.1], [0.125, 0.02], [0.165, 0.14], [0.235, 0.27], [0.225, 0.275], [0.12, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
    const sl = new THREE.LatheGeometry(pts, 22); tint(sl, 0xffffff);
    const c = sl.attributes.color, p = sl.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.2) c.setXYZ(i, 0.085, 0.235, 0.24);
    const m = new THREE.Mesh(sl, toon({ vertexColors: true, side: THREE.DoubleSide })); m.castShadow = true;
    get('lowerarm' + s).add(m); outline(m, 0.011);
  }
  const hd = head(); get('head').add(hd.g);

  // 佩剑：御剑悬于身侧
  const sword = new THREE.Group(), blade = new THREE.Mesh(merge([
    tint(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 4).scale(1, 1, 0.28).translate(0, -0.6, 0), 0xd9fbff, 0x8fe9f5), tint(new THREE.ConeGeometry(0.05, 0.16, 4).rotateX(Math.PI).scale(1, 1, 0.28).translate(0, -1.155, 0), 0xe9fdff),
    tint(new THREE.SphereGeometry(0.1, 12, 8).scale(1.5, 0.42, 0.5).translate(0, -0.1, 0), 0xd3b06c), tint(new THREE.CylinderGeometry(0.032, 0.032, 0.27, 10).translate(0, 0.06, 0), 0x1d5a66), tint(new THREE.SphereGeometry(0.05, 10, 8).translate(0, 0.22, 0), 0xd3b06c),
    tint(tube([V(0, 0.24, 0), V(0.07, 0.32, 0), V(0.14, 0.2, 0), V(0.15, 0.0, 0)], [0.012, 0.014, 0.03, 0.035], { seg: 12, rad: 6 }), 0xa8483c),
  ]), toon({ vertexColors: true, rim: 0.8 }));
  outline(blade, 0.01); blade.castShadow = true; sword.add(blade); sword.scale.setScalar(1.05); scene.add(sword);

  scene.add(root);
  // 脚下接触阴影，让人"踩"在地上
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0x1c2a24, opacity: 0.42, map: canvasTex(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }) }));
  scene.add(blob);

  const mixer = new THREE.AnimationMixer(root), clip = (n: string) => THREE.AnimationClip.findByName(gltf.animations, n)!;
  const feet = [get('footl'), get('footr')], hb = get('head'), cb = get('chest'), q = V(0, 0, 0);
  /** 量出动画自身的步速：支撑脚后退多快，人就该前进多快，脚才不打滑。 */
  const measure = (name: string) => {
    const a = mixer.clipAction(clip(name)); a.reset().play(); const D = a.getClip().duration, n = 60, tr: { y: number; z: number }[] = [];
    for (let i = 0; i <= n; i++) { a.time = (i / n) * D; mixer.update(0); root.updateMatrixWorld(true); feet[0].getWorldPosition(q); tr.push({ y: q.y, z: q.z }); }
    a.stop(); const lo = Math.min(...tr.map((o) => o.y)); let s = 0, c = 0;
    for (let i = 0; i < n; i++) if (tr[i].y < lo + 0.045 && tr[i + 1].y < lo + 0.045 && tr[i + 1].z < tr[i].z) { s += tr[i].z - tr[i + 1].z; c++; }
    return { stride: c ? (s / c) * n : 1.6, D, lo };
  };
  const mw = measure('Walking_A'), mr = measure('Running_A');
  const loop = (n: string) => { const a = mixer.clipAction(clip(n)); a.play(); a.setEffectiveWeight(0); return a; };
  const idle = loop('Idle'), walk = loop('Walking_A'), run = loop('Running_A'); walk.timeScale = run.timeScale = 0; idle.timeScale = 0.75;
  const LOWER = /^(root|hips|upperleg|lowerleg|foot|toes)/i, half = new Map<string, THREE.AnimationClip>(), upperOf = (n: string) => { let c = half.get(n); if (!c) { const o = clip(n); c = new THREE.AnimationClip(n + '_up', o.duration, o.tracks.filter((k) => !LOWER.test(k.name))); half.set(n, c); } return c; };
  let upper = false, held: THREE.Mesh | null = null;
  let phase = 0, yaw = 0, turn = 0, shot: THREE.AnimationAction | null = null, shotW = 0, shotEnd = 0, lookY = 0, blinkT = 2, w = 0;
  const pv = V(0, 0, 0), sway = V(0, 0, 0), sv = V(0, 0, 0), sp = V(0, 0, 0), ssv = V(0, 0, 0), down = [true, true];
  const Y = V(0, 1, 0), hq = hb.quaternion.clone(), cq = cb.quaternion.clone();
  const rideP = V(0, 0, 0), rideQ = new THREE.Quaternion(), rideR = new THREE.Quaternion(), rideE = new THREE.Euler(0, 0, 0, 'YXZ');
  return {
    root, sword, gait: { walk: mw, run: mr },
    onStep: null as null | ((p: THREE.Vector3, speed: number) => void),
    /** 换剑 */
    setSword(m: THREE.Mesh) { sword.remove(held ?? blade); held = m; sword.add(m); },
    /** 一次性动作(施法、受击、欢呼)。up 只动上半身，腿脚照走 */
    play(name: string, speed = 1, up = false) { shot?.stop(); upper = up; shot = mixer.clipAction(up ? upperOf(name) : clip(name)); shot.reset().setLoop(THREE.LoopOnce, 1); shot.clampWhenFinished = true; shot.timeScale = speed; shot.play(); shotEnd = shot.getClip().duration / speed; },
    /** vel 为世界速度;look 为想看的方向(偏航),null 表示直视前方 */
    update(dt: number, t: number, vel: THREE.Vector3, targetYaw: number, look: number | null) {
      if (dt <= 0) return;
      const speed = Math.hypot(vel.x, vel.z), wrap = (d: number) => ((((d + Math.PI) % 6.28319) + 6.28319) % 6.28319) - Math.PI;
      // 转身：弹簧阻尼，快跑时转得更沉
      const err = wrap(targetYaw - yaw); turn += (err * 95 - turn * 17) * dt; turn = clamp(turn, -11, 11); yaw = wrap(yaw + turn * dt);
      root.rotation.order = 'YXZ'; root.rotation.y = yaw;
      const ax = (vel.x - pv.x) / dt, az = (vel.z - pv.z) / dt; pv.copy(vel);
      const fwdA = ax * Math.sin(yaw) + az * Math.cos(yaw);
      root.rotation.x = lerp(root.rotation.x, clamp(speed * 0.013 + fwdA * 0.006, -0.12, 0.17) + this.ride * 0.06, 1 - Math.exp(-dt * 8));
      root.rotation.z = lerp(root.rotation.z, clamp(-turn * speed * 0.0062, -0.16, 0.16) * (1 + this.ride), 1 - Math.exp(-dt * 7));
      // 走跑混合，相位同步，步幅随速度
      const R = this.ride, kr = smooth(2.1, 3.9, speed), mv = smooth(0.08, 0.9, speed) * (1 - R), stride = lerp(mw.stride, mr.stride, kr);
      phase = (phase + (dt * speed) / Math.max(0.4, stride)) % 1; walk.time = phase * mw.D; run.time = phase * mr.D;
      if (shot) { shotEnd -= dt; shotW = shotEnd > 0.18 ? Math.min(1, shotW + dt * 8) : Math.max(0, shotW - dt * 6); shot.setEffectiveWeight(upper ? shotW * 9 : shotW); if (shotEnd <= 0 && shotW <= 0) { shot.stop(); shot = null; } }
      const b = shot && !upper ? 1 - shotW : 1; idle.setEffectiveWeight(b * (1 - mv)); walk.setEffectiveWeight(b * mv * (1 - kr)); run.setEffectiveWeight(b * mv * kr);
      // 动画值未变时混合器不会重写骨骼，须先还原再叠加，否则转头会逐帧累加
      hb.quaternion.copy(hq); cb.quaternion.copy(cq); mixer.update(dt); hq.copy(hb.quaternion); cq.copy(cb.quaternion);
      // 目光先行，上身跟随
      const lk = look === null ? clamp(err * 0.7, -0.7, 0.7) : clamp(wrap(look - yaw), -1.05, 1.05); lookY = lerp(lookY, lk, 1 - Math.exp(-dt * 6));
      hb.rotateY(lookY * 0.62); cb.rotateY(lookY * 0.24); hb.rotateX(Math.sin(t * 0.7) * 0.025 * (1 - mv));
      blinkT -= dt; hd.blink(blinkT < 0.11); if (blinkT < 0) blinkT = 2.2 + Math.random() * 3;
      // 发与衣摆：惯性弹簧加微风
      const c = Math.cos(-yaw), s = Math.sin(-yaw), lx = vel.x * c + vel.z * s, lz = -vel.x * s + vel.z * c;
      const gx = -lx * 0.05 - turn * 0.035 + Math.sin(t * 1.3) * 0.035, gz = -Math.max(0, lz) * 0.085 - 0.02 + Math.sin(t * 1.9) * 0.02, gy = speed * 0.035 + Math.abs(Math.sin(phase * 12.566)) * 0.05 * mv;
      sv.x += ((gx - sway.x) * 70 - sv.x * 7.5) * dt; sv.y += ((gy - sway.y) * 90 - sv.y * 9) * dt; sv.z += ((gz - sway.z) * 70 - sv.z * 7.5) * dt; sway.addScaledVector(sv, dt); uSway.value.copy(sway);
      w = lerp(w, Math.min(1, speed / 5), 1 - Math.exp(-dt * 5)); hd.ribbon.rotation.x = 0.1 + Math.sin(t * 2.2) * 0.06 - sway.z * 1.5; hd.ribbon.rotation.z = Math.sin(t * 1.7) * 0.07 - sway.x * 0.8;
      // 落脚
      root.updateMatrixWorld(true);
      if (speed > 0.5 && this.ride < 0.3) feet.forEach((f, i) => { f.getWorldPosition(q); const on = q.y - root.position.y < Math.min(mw.lo, mr.lo) + 0.07; if (on && !down[i]) this.onStep?.(q.setY(root.position.y).clone(), speed); down[i] = on; });
      blob.position.set(root.position.x, root.position.y + 0.035 - this.lift, root.position.z);
      // 飞剑：悬于肩后，带惯性地跟随
      const want = V(0.62, 1.62 + Math.sin(t * 1.6) * 0.07, -0.72).applyAxisAngle(Y, yaw).add(root.position); if (sp.lengthSq() === 0) sp.copy(want);
      ssv.addScaledVector(want.sub(sp), 46 * dt).multiplyScalar(Math.exp(-dt * 8.5)); sp.addScaledVector(ssv, dt * 1); if (!this.swordHeld) { sword.position.copy(sp); sword.rotation.set(0.12 + w * 0.75, yaw, 0.2 + Math.sin(t * 1.1) * 0.05); if (this.ride > 0) { rideP.set(Math.sin(yaw) * 0.75, -0.05, Math.cos(yaw) * 0.75).add(root.position); rideQ.setFromEuler(rideE.set(-Math.PI / 2, yaw, 0)); rideQ.multiply(rideR.setFromAxisAngle(Y, -root.rotation.z * 1.4)); const k = this.ride * this.ride * (3 - 2 * this.ride); sword.position.lerp(rideP, k); sword.quaternion.slerp(rideQ, k); } sword.scale.setScalar(1.05 + this.ride); }
    },
    swordHeld: false, /** 御剑：零为步行，一为踏剑 */ ride: 0, /** 离地的高度，影子据此留在地上 */ lift: 0,
    get yaw() { return yaw; },
    face(y: number) { yaw = y; turn = 0; },
  };
}
