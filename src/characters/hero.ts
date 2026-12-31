import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SOFT, deform, outline, toon } from '../render/shared';
import { V, canvasTex, merge, tint, tube } from '../render/geo';
import { clamp, lerp, smooth } from '../core/noise';

/** 脸：大而低的眼、淡眉、小口、眉心朱砂。平面投影到头部正面。 */
const faceTex = (shut = false) => canvasTex(1024, 1024, (c) => {
  c.fillStyle = '#fde9dc'; c.fillRect(0, 0, 1024, 1024);
  const lash = '#232a3d', path = (w: number, col: string, f: () => void) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(); c.stroke(); };
  for (const s of [-1, 1]) {
    const bx = 512 + s * 262, bl = c.createRadialGradient(bx, 668, 0, bx, 668, 104); bl.addColorStop(0, 'rgba(244,138,128,.42)'); bl.addColorStop(0.55, 'rgba(244,138,128,.17)'); bl.addColorStop(1, 'rgba(244,138,128,0)'); c.fillStyle = bl; c.fillRect(0, 0, 1024, 1024);
    c.save(); c.translate(512 + s * 178, 546); c.scale(s, 1);
    // 眉：内粗外细
    c.fillStyle = '#4a4f66'; c.beginPath(); c.moveTo(-58, -142); c.quadraticCurveTo(14, -184, 92, -146); c.quadraticCurveTo(14, -166, -56, -127); c.fill();
    if (shut) { path(15, lash, () => { c.moveTo(-74, 22); c.quadraticCurveTo(0, 74, 82, 18); }); path(9, lash, () => { c.moveTo(70, 28); c.lineTo(98, 36); }); c.restore(); continue; }
    c.save(); c.beginPath(); c.ellipse(0, 6, 80, 98, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.clip();
    const ir = c.createLinearGradient(0, -84, 0, 104); ir.addColorStop(0, '#12304c'); ir.addColorStop(0.42, '#1f7d93'); ir.addColorStop(0.8, '#63d3c8'); ir.addColorStop(1, '#b5f3e2');
    c.fillStyle = ir; c.beginPath(); c.ellipse(-4, 10, 65, 90, 0, 0, 7); c.fill(); path(6, 'rgba(14,44,66,.75)', () => c.ellipse(-4, 10, 64, 89, 0, 0, 7));
    c.fillStyle = '#0a2036'; c.beginPath(); c.ellipse(-4, 2, 27, 42, 0, 0, 7); c.fill();
    const lid = c.createLinearGradient(0, -100, 0, -30); lid.addColorStop(0, 'rgba(20,34,58,.55)'); lid.addColorStop(1, 'rgba(20,34,58,0)'); c.fillStyle = lid; c.fillRect(-90, -100, 180, 72);
    c.restore();
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-4 - 23 * s, -30, 22, 28, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-4 + 25 * s, 50, 11, 14, 0, 0, 7); c.fill();
    // 上睫：一笔由细到粗，眼尾挑起
    c.fillStyle = lash; c.beginPath(); c.moveTo(-86, -22); c.quadraticCurveTo(-30, -122, 48, -96); c.quadraticCurveTo(82, -82, 90, -46); c.lineTo(118, -62); c.quadraticCurveTo(108, -26, 84, -14); c.quadraticCurveTo(70, -66, 22, -80); c.quadraticCurveTo(-44, -84, -86, -22); c.fill();
    path(5, 'rgba(120,72,66,.55)', () => { c.moveTo(-54, -108); c.quadraticCurveTo(10, -138, 74, -106); }); path(6, 'rgba(60,46,62,.7)', () => { c.moveTo(-34, 105); c.quadraticCurveTo(14, 116, 58, 84); });
    c.restore();
  }
  path(8, '#b4574a', () => { c.moveTo(478, 738); c.quadraticCurveTo(512, 764, 546, 738); }); c.fillStyle = 'rgba(232,132,120,.5)'; c.beginPath(); c.ellipse(512, 766, 17, 6, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(226,146,120,.75)'; c.beginPath(); c.ellipse(512, 660, 8, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#d2362c'; c.beginPath(); c.moveTo(512, 336); c.quadraticCurveTo(529, 368, 512, 392); c.quadraticCurveTo(495, 368, 512, 336); c.fill();
});

/** 发丝与衣摆的惯性位移，由主角运动驱动。 */
const uSway = { value: new THREE.Vector3() };
const swayer = (y0: number, y1: number, k: number) => <T extends THREE.Material>(m: T) => deform(m, `sway${y0}${y1}${k}`, `float k=smoothstep(${y0.toFixed(2)},${y1.toFixed(2)},transformed.y); transformed+=uSway*k*k*${k.toFixed(2)};`, { uSway }, 'uniform vec3 uSway;');

/** 头发：发根深、发梢浅，头顶一圈柔光 */
const HAIR = (cy: number) => toon({ rim: 0.3, more: {
  key: 'hair', uniforms: { uHa: { value: new THREE.Color(0x30364a) }, uHb: { value: new THREE.Color(0x5d6786) }, uHc: { value: new THREE.Color(0xa3b2d0) } },
  vPars: 'varying vec3 vOP;', vBegin: 'vOP=position;', fPars: 'varying vec3 vOP; uniform vec3 uHa; uniform vec3 uHb; uniform vec3 uHc;',
  fColor: `vec3 hp=vOP-vec3(0.,${cy.toFixed(2)},0.); float el=hp.y/max(length(hp),1e-3), az=atan(hp.x,hp.z), jag=.03*sin(az*13.)+.018*sin(az*23.+1.);
    diffuseColor.rgb=mix(uHa,uHb,smoothstep(-.1,-1.15,hp.y)); diffuseColor.rgb=mix(diffuseColor.rgb,uHc,smoothstep(0.,.05,el-.58-jag)*smoothstep(0.,.05,.72-jag*.5-el)*step(hp.y,.56)*.5);`,
} });

function head() {
  const g = new THREE.Group(), cy = 0.44;
  const hg = new THREE.SphereGeometry(0.5, 48, 36), p = hg.attributes.position, uv = hg.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const jaw = smooth(-0.04, -0.52, y) ** 1.35, cheek = Math.exp(-(((y + 0.13) / 0.13) ** 2)); x *= 1 - jaw * 0.34 + cheek * 0.03; z *= 0.93 - jaw * 0.1; y *= 0.92;
    if (z > 0) z += 0.02 * smooth(0.1, -0.35, y);
    p.setXYZ(i, x, y + cy, z);
    if (z > 0) uv.setXY(i, x / 1.02 + 0.5, y / 0.98 + 0.5); else uv.setXY(i, 0.02, 0.98);
  }
  hg.computeVertexNormals();
  const open = faceTex(), shut = faceTex(true), faceMat = toon({ map: open, rim: 0.12, gradientMap: SOFT }), face = new THREE.Mesh(hg, faceMat); g.add(face); outline(face, 0.008, 0x8a5347);

  // 发：一整片头壳，发际线随方位起落，边缘向里收；外面再叠刘海、鬓发与披发
  const h: THREE.BufferGeometry[] = [];
  { const W = 72, H = 26, pos: number[] = [], idx: number[] = [];
    for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) {
      const a = (i / W) * 6.28319 - Math.PI, b = Math.abs(a), end = lerp(lerp(0.7, 0.95, smooth(0.04, 0.36, b)), 2.3, smooth(0.62, 1.5, b)), th = (end * j) / H, r = 0.54 - 0.055 * smooth(0.86, 1, j / H);
      pos.push(Math.sin(th) * Math.sin(a) * r, Math.cos(th) * r * 0.96 + cy, Math.sin(th) * Math.cos(a) * r * 0.98); if (j < H && i < W) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
    }
    const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); s.setIndex(idx); s.computeVertexNormals();
    const n = s.attributes.normal; for (let j = 0; j <= H; j++) { const a = j * (W + 1), b = a + W, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } h.push(s); }
  const lock = (pts: [number, number, number][], r: number[], flat = 0.42, seg = 22) => h.push(tube(pts.map(([x, y, z]) => V(x, y + cy, z)), r, { seg, rad: 10, flat }));
  for (const s of [-1, 1]) {
    lock([[s * 0.02, 0.5, 0.18], [s * 0.15, 0.41, 0.41], [s * 0.31, 0.2, 0.46], [s * 0.42, -0.04, 0.38], [s * 0.455, -0.24, 0.31]], [0.07, 0.125, 0.115, 0.06, 0.005]);
    lock([[s * 0.005, 0.5, 0.2], [s * 0.055, 0.4, 0.45], [s * 0.15, 0.27, 0.525], [s * 0.27, 0.13, 0.5], [s * 0.345, 0.0, 0.455]], [0.05, 0.085, 0.075, 0.05, 0.004]);
    lock([[s * 0.16, 0.48, 0.08], [s * 0.41, 0.3, 0.2], [s * 0.525, 0.03, 0.17], [s * 0.52, -0.22, 0.14]], [0.1, 0.16, 0.12, 0.012]);
    lock([[s * 0.44, 0.22, 0.14], [s * 0.525, -0.08, 0.19], [s * 0.505, -0.4, 0.24], [s * 0.445, -0.68, 0.3], [s * 0.465, -0.93, 0.29]], [0.01, 0.062, 0.054, 0.04, 0.004], 0.5, 26);
    lock([[s * 0.4, 0.2, -0.06], [s * 0.5, -0.12, -0.08], [s * 0.475, -0.42, -0.16], [s * 0.4, -0.7, -0.27], [s * 0.36, -0.94, -0.34]], [0.02, 0.135, 0.13, 0.085, 0.005], 0.5, 26);
  }
  lock([[0.0, 0.47, 0.3], [-0.035, 0.37, 0.475], [-0.075, 0.26, 0.53], [-0.085, 0.16, 0.54]], [0.01, 0.034, 0.024, 0.003]); lock([[0.01, 0.47, 0.3], [0.05, 0.37, 0.475], [0.08, 0.29, 0.525], [0.12, 0.21, 0.535]], [0.01, 0.028, 0.02, 0.003]);
  // 披发：一片宽而扁的长发收向腰间，外覆几绺
  lock([[0, 0.36, -0.3], [0, 0.0, -0.43], [0, -0.42, -0.49], [0, -0.74, -0.5], [0, -0.98, -0.53], [0.02, -1.14, -0.56]], [0.05, 0.44, 0.43, 0.34, 0.19, 0.01], 0.3, 34);
  for (const [x, w, L] of [[0.02, 0.12, -1.04], [-0.2, 0.11, -0.98], [0.22, 0.11, -0.95], [-0.38, 0.085, -0.8], [0.39, 0.085, -0.78]]) lock([[x * 0.8, 0.34, -0.4 + Math.abs(x) * 0.42], [x * 1.04, -0.2, -0.575 + Math.abs(x) * 0.36], [x * 0.92, L * 0.62, -0.59 + Math.abs(x) * 0.24], [x * 0.66, L, -0.6 + Math.abs(x) * 0.08]], [0.01, w, w * 0.8, 0.005], 0.5, 26);
  // 发髻：扁圆一团，绕两道
  h.push(new THREE.SphereGeometry(0.155, 24, 18).scale(1, 0.92, 1).translate(0, cy + 0.66, -0.07), new THREE.TorusGeometry(0.105, 0.062, 12, 28).rotateX(Math.PI / 2 - 0.16).translate(0, cy + 0.63, -0.07), new THREE.TorusGeometry(0.07, 0.05, 12, 24).rotateX(Math.PI / 2 + 0.3).translate(0.01, cy + 0.74, -0.075));
  const hs = swayer(cy - 0.05, cy - 1.1, 1), hair = new THREE.Mesh(merge(h), hs(HAIR(cy))); g.add(hair); hs(outline(hair, 0.0085, 0x171d30).material as THREE.Material);

  // 莲瓣金冠、玉簪、步摇
  const gold = 0xe2bd72, jade: THREE.BufferGeometry[] = [tint(new THREE.TorusGeometry(0.165, 0.024, 10, 32).rotateX(Math.PI / 2).translate(0, cy + 0.535, -0.06), gold), tint(new THREE.SphereGeometry(0.042, 14, 10).scale(1, 1.2, 0.8).translate(0, cy + 0.585, 0.115), 0x6fe0c6)];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28319; jade.push(tint(new THREE.SphereGeometry(0.05, 10, 8).scale(1, 1.7, 0.36).rotateX(0.3).translate(0, 0.045, 0.165).rotateY(a).translate(0, cy + 0.55, -0.06), 0xc99b50, 0xffe7ac)); }
  jade.push(tint(new THREE.CylinderGeometry(0.013, 0.017, 0.62, 8).rotateZ(Math.PI / 2 - 0.14).translate(0, cy + 0.64, -0.07), 0xa4efdc), tint(new THREE.SphereGeometry(0.036, 12, 9).translate(-0.31, cy + 0.597, -0.07), 0x8be8d0));
  for (let k = 0; k < 5; k++) { const a = k * 1.2566; jade.push(tint(new THREE.SphereGeometry(0.03, 9, 7).scale(1, 1, 0.55).translate(0.32 + Math.cos(a) * 0.04, cy + 0.685 + Math.sin(a) * 0.04, -0.06), 0xf6c3cf)); } jade.push(tint(new THREE.SphereGeometry(0.022, 9, 7).translate(0.32, cy + 0.685, -0.04), 0xffe08a));
  for (let k = 0; k < 5; k++) jade.push(tint(new THREE.SphereGeometry(k === 4 ? 0.024 : 0.012, 8, 6).scale(1, k === 4 ? 1.5 : 1, 1).translate(0.335, cy + 0.62 - k * 0.043, -0.055), k === 4 ? 0x7fe3cb : 0xffe08a));
  const cr = new THREE.Mesh(merge(jade), toon({ vertexColors: true, rim: 0.5 })); g.add(cr); outline(cr, 0.006, 0x6b4a24);
  const ribbon = new THREE.Group();
  for (const s of [-1, 1]) { const r = new THREE.Mesh(tube([V(0, 0, 0), V(s * 0.09, -0.02, -0.17), V(s * 0.16, -0.4, -0.45), V(s * 0.19, -0.85, -0.48), V(s * 0.27, -1.28, -0.4)], [0.03, 0.05, 0.052, 0.056, 0.062], { seg: 30, rad: 8, flat: 0.12 }), toon({ color: 0x86c3ba, side: THREE.DoubleSide })); ribbon.add(r); }
  ribbon.position.set(0, cy + 0.55, -0.24); g.add(ribbon);
  g.traverse((o) => { o.castShadow = o instanceof THREE.Mesh && !(o.material instanceof THREE.MeshBasicMaterial); });
  return { g, ribbon, blink: (v: boolean) => { faceMat.map = v ? shut : open; } };
}

/** 卷云纹一排 */
const clouds = (c: CanvasRenderingContext2D, y: number, n: number, k: number, col: string, w: number) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = ((i + 0.4) * 1024) / n; c.beginPath(); for (let q = 0; q <= 26; q++) { const a = q * 0.42, r = (23 - q * 0.78) * k; c.lineTo(x + Math.cos(a) * r, y - Math.sin(a) * r); } c.moveTo(x + 23 * k, y); c.quadraticCurveTo(x + 26 * k, y + 28 * k, x + 56 * k, y + 24 * k); c.stroke(); } };
const fill = (c: CanvasRenderingContext2D, ...s: [number, string][]) => { const g = c.createLinearGradient(0, 0, 0, 1024); for (const [k, v] of s) g.addColorStop(k, v); c.fillStyle = g; c.fillRect(0, 0, 1024, 1024); };
const TEAL = '#4b8488', GOLD = '#dcc088';
/** 里衣：交领右衿，长裙由白渐青。u=0.5 为正前方。 */
const robeTex = () => canvasTex(1024, 1024, (c) => {
  fill(c, [0, '#fdfefc'], [0.55, '#f4faf7'], [0.8, '#d6ecE7'], [1, '#9fcfca']);
  c.strokeStyle = 'rgba(120,170,178,.34)'; c.lineWidth = 6; for (let i = 0; i < 18; i++) { const x = i * 57 + 28; c.beginPath(); c.moveTo(x, 520); c.quadraticCurveTo(x + 6, 720, x + ((i % 3) - 1) * 14, 936); c.stroke(); }
  const band = (pts: [number, number][], w: number, col: string) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'butt'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  c.fillStyle = '#ffdccb'; c.beginPath(); c.moveTo(440, 0); c.lineTo(584, 0); c.lineTo(508, 128); c.fill();
  // 右衽：左襟压右襟，从观者看成 y 字
  for (const l of [[[418, 0], [508, 168]], [[606, 0], [508, 168], [400, 430]]] as [number, number][][]) { band(l, 46, TEAL); band(l, 54, 'rgba(0,0,0,0)'); band(l.map(([x, y]) => [x + 19, y + 9]), 7, GOLD); }
  c.fillStyle = TEAL; c.fillRect(0, 944, 1024, 80); c.fillStyle = GOLD; c.fillRect(0, 936, 1024, 9); clouds(c, 986, 13, 0.8, '#d8ece4', 6);
});
/** 外衫：淡青薄衫，两襟与下摆镶边，背后一枝疏梅。u=0、1 为两襟，0.5 为背后。 */
const coatTex = () => canvasTex(1024, 1024, (c) => {
  fill(c, [0, '#e2f2ed'], [0.5, '#bfe0d9'], [1, '#86bdb8']);
  c.strokeStyle = 'rgba(70,120,126,.22)'; c.lineWidth = 6; for (let i = 0; i < 16; i++) { const x = i * 64 + 32; c.beginPath(); c.moveTo(x, 480); c.lineTo(x + ((i % 3) - 1) * 10, 930); c.stroke(); }
  c.fillStyle = TEAL; c.fillRect(0, 938, 1024, 86); c.fillRect(0, 0, 38, 1024); c.fillRect(986, 0, 38, 1024); c.fillStyle = GOLD; c.fillRect(38, 930, 948, 9); c.fillRect(36, 0, 7, 934); c.fillRect(981, 0, 7, 934); clouds(c, 984, 12, 0.85, '#d8ece4', 6);
  for (const [x, y, k] of [[250, 800, 1], [330, 730, 0.7], [774, 800, 1], [700, 735, 0.7], [512, 830, 1], [430, 860, 0.7], [600, 858, 0.75]]) { c.fillStyle = 'rgba(255,255,255,.85)'; for (let q = 0; q < 5; q++) { const a = q * 1.2566 - 1.57; c.beginPath(); c.arc(x + Math.cos(a) * 17 * k, y + Math.sin(a) * 17 * k, 14 * k, 0, 7); c.fill(); } c.fillStyle = '#e8a6a6'; c.beginPath(); c.arc(x, y, 8 * k, 0, 7); c.fill(); }
});

const RECOLOR: Record<string, [string, string]> = {
  '0,0': ['#ffe6d6', '#ffcdb4'], '0,2': ['#ffffff', '#dcefec'], '4,0': ['#5f9695', '#3f6f73'], '7,4': ['#ffe0cd', '#f7c0a4'], '7,2': ['#f2f7f7', '#b9ced8'], '3,4': ['#5b7f88', '#34525f'],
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
  for (const m of limbs) { m.material = limbMat; m.castShadow = true; m.frustumCulled = false; outline(m, 0.008, 0x4a5a66); }

  // 道袍：横截面放样，自动按高度与左右分配骨骼权重，下摆随腿摆动
  const ref = limbs[0], bones = ref.skeleton.bones, bi = (n: string) => bones.findIndex((b) => b.name === n);
  const B = { chest: bi('chest'), spine: bi('spine'), hips: bi('hips'), l: bi('upperlegl'), r: bi('upperlegr') };
  type Row = [number, number, number];
  /** 布料放样：a0→a1 为环绕的方位(0 在正前)，hem 让最下几行起伏 */
  const cloth = (rows: Row[], mat: THREE.Material, o: { a0?: number; a1?: number; W?: number; fold?: number; hem?: (a: number) => number; ol?: number; sway?: boolean } = {}) => {
    const { a0 = -Math.PI, a1 = Math.PI, W = 60, fold: fk = 0.03, hem, ol = 0x4b6670, sway: sw0 = true } = o, top = rows[0][0], H = top - rows[rows.length - 1][0], pos: number[] = [], uv: number[] = [], idx: number[] = [], si: number[] = [], sw: number[] = [];
    rows.forEach(([y0, rx, rz], j) => {
      for (let i = 0; i <= W; i++) {
        const a = a0 + (i / W) * (a1 - a0), y = y0 + (hem ? hem(a) * smooth(0.5, 1, j / (rows.length - 1)) : 0), fold = 1 + (Math.sin(a * 9) * fk + Math.sin(a * 5 + 1) * fk * 0.5) * smooth(0.62, 0.16, y), x = Math.sin(a) * rx * fold, z = Math.cos(a) * rz * fold;
        pos.push(x, y, z); uv.push(i / W, 1 - (top - y0) / H);
        const leg = smooth(0.58, 0.18, y) * 0.62, side = smooth(-0.22, 0.22, x), up = smooth(0.7, 0.95, y), low = smooth(0.72, 0.56, y);
        si.push(y > 0.7 ? B.chest : B.l, y > 0.7 ? B.spine : B.r, B.hips, 0);
        if (y > 0.7) sw.push(up * (1 - low), (1 - up) * (1 - low), low, 0); else sw.push(leg * side, leg * (1 - side), 1 - leg, 0);
        if (j < rows.length - 1 && i < W) { const k = j * (W + 1) + i; idx.push(k, k + W + 1, k + 1, k + 1, k + W + 1, k + W + 2); }
      }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(idx); g.computeVertexNormals();
    // 接缝处法线对齐
    if (a1 - a0 > 6.28) { const n = g.attributes.normal; for (let j = 0; j < rows.length; j++) { const a = j * (W + 1), b = a + W, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
    const m = new THREE.SkinnedMesh(g, mat), rs = swayer(0.66, 0.1, 0.42); if (sw0) rs(mat); m.bind(ref.skeleton, ref.bindMatrix); m.castShadow = true; m.frustumCulled = false; ref.parent!.add(m); const l = outline(m, 0.0085, ol); if (sw0) rs(l.material as THREE.Material); return m;
  };
  // 里衣：收腰、长裙；外衫：敞襟，比裙短一截；腰间一道细绦
  const R0: Row[] = [[1.3, 0.12, 0.11], [1.25, 0.19, 0.155], [1.17, 0.31, 0.2], [1.04, 0.33, 0.245], [0.9, 0.295, 0.24], [0.8, 0.262, 0.225], [0.72, 0.265, 0.23], [0.62, 0.315, 0.275], [0.48, 0.38, 0.34], [0.33, 0.44, 0.4], [0.2, 0.495, 0.455], [0.1, 0.535, 0.495]];
  cloth(R0, toon({ map: robeTex(), side: THREE.DoubleSide }), { fold: 0.034 });
  cloth([[1.21, 0.27, 0.19], [1.14, 0.35, 0.235], [1.03, 0.36, 0.275], [0.9, 0.322, 0.268], [0.8, 0.285, 0.248], [0.72, 0.29, 0.255], [0.62, 0.345, 0.305], [0.5, 0.41, 0.37], [0.38, 0.465, 0.425], [0.27, 0.51, 0.472]], toon({ map: coatTex(), side: THREE.DoubleSide }), { a0: 0.44, a1: 5.843, W: 56, fold: 0.04, hem: (a) => Math.cos(a) * 0.05 });
  cloth([[0.812, 0.292, 0.257], [0.785, 0.302, 0.266], [0.735, 0.302, 0.267], [0.708, 0.296, 0.262]], toon({ map: canvasTex(64, 64, (c) => { c.fillStyle = '#b0574a'; c.fillRect(0, 0, 64, 64); c.fillStyle = GOLD; c.fillRect(0, 0, 64, 9); c.fillRect(0, 55, 64, 9); }), side: THREE.DoubleSide }), { fold: 0, ol: 0x5f3029, sway: false });
  // 云肩：八瓣，压住肩头接缝
  cloth([[1.29, 0.135, 0.125], [1.255, 0.215, 0.175], [1.2, 0.325, 0.228], [1.13, 0.392, 0.275]], toon({ map: canvasTex(1024, 256, (c) => { c.fillStyle = TEAL; c.fillRect(0, 0, 1024, 256); c.fillStyle = GOLD; c.fillRect(0, 226, 1024, 30); c.fillRect(0, 0, 1024, 26); c.save(); c.translate(0, -790); clouds(c, 940, 8, 1.5, '#cfe6dd', 9); c.restore(); }), side: THREE.DoubleSide }), { W: 80, fold: 0, hem: (a) => -0.055 * Math.abs(Math.sin(a * 4)) ** 0.7, sway: false });
  // 腰后结、腰侧玉佩
  root.updateMatrixWorld(true);
  const hang = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0) => { const m = new THREE.Mesh(g, toon({ vertexColors: true, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; outline(m, 0.007, 0x5f3029); ref.parent!.add(m); m.updateMatrixWorld(true); get('hips').attach(m); return m; };
  const red = 0xb0574a, bow = (s: number) => tint(tube([V(0, 0, 0), V(s * 0.1, 0.075, -0.05), V(s * 0.215, 0.07, -0.055), V(s * 0.22, -0.02, -0.04), V(s * 0.1, -0.035, -0.03), V(0, 0, -0.01)], [0.02, 0.05, 0.06, 0.06, 0.045, 0.02], { seg: 22, rad: 7, flat: 0.22 }), red), tail = (s: number) => tint(tube([V(s * 0.01, 0, -0.02), V(s * 0.06, -0.12, -0.06), V(s * 0.1, -0.28, -0.13), V(s * 0.15, -0.42, -0.17)], [0.022, 0.036, 0.042, 0.048], { seg: 16, rad: 7, flat: 0.16 }), 0x9a4a3f, red);
  hang(merge([bow(-1), bow(1), tail(-1), tail(1), tint(new THREE.SphereGeometry(0.042, 12, 9).scale(1.1, 1, 0.8).translate(0, 0, -0.03), GOLD)]), 0, 0.765, -0.275);
  hang(merge([tint(new THREE.CylinderGeometry(0.006, 0.006, 0.09, 6).translate(0, -0.045, 0), GOLD), tint(new THREE.TorusGeometry(0.036, 0.015, 9, 20).translate(0, -0.125, 0), 0x9fe6d2), tint(new THREE.SphereGeometry(0.016, 8, 6).translate(0, -0.175, 0), GOLD), tint(new THREE.ConeGeometry(0.026, 0.15, 9).translate(0, -0.255, 0), 0xc4685a, 0x9a4a3f)]), 0.2, 0.72, 0.235, 0.5);

  // 广袖：袖口宽大，镶青边与金线
  for (const s of ['l', 'r']) {
    const pts = ([[0.1, -0.12], [0.12, 0.0], [0.155, 0.1], [0.21, 0.2], [0.262, 0.285], [0.272, 0.31], [0.255, 0.312], [0.12, 0.08]] as const).map(([x, y]) => new THREE.Vector2(x, y));
    const sl = new THREE.LatheGeometry(pts, 30), c = tint(sl, 0xffffff).attributes.color, p = sl.attributes.position, q = new THREE.Color(), n = pts.length;
    for (let i = 0; i < p.count; i++) { const k = i % n; q.set(k < 2 ? 0xffffff : k === 2 ? 0xf1f9f6 : k === 3 ? 0xcfe8e2 : k === 7 ? 0xbcdcd6 : 0x4b8488); c.setXYZ(i, q.r, q.g, q.b); }
    const m = new THREE.Mesh(sl, toon({ vertexColors: true, side: THREE.DoubleSide })), rim = new THREE.Mesh(tint(new THREE.TorusGeometry(0.238, 0.008, 6, 34).rotateX(Math.PI / 2).translate(0, 0.243, 0), GOLD), toon({ vertexColors: true })); m.castShadow = true; m.add(rim);
    get('lowerarm' + s).add(m); outline(m, 0.0085, 0x4b6670);
  }
  const hd = head(); hd.g.scale.setScalar(0.92); get('head').add(hd.g);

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
