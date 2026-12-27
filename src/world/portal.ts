import * as THREE from 'three';
import { G, GLSL_NOISE } from '../render/shared';
import { V, box, canvasTex, tint, tube } from '../render/geo';
import { clamp, lerp } from '../core/noise';
import type { Bag } from './kit';
import type { Look } from './looks';
import { CRY, GLOW, ROCKF, VC, keep } from './mats';
import type { Gate } from './site';
import { jag, shard } from './species';

/** 五行之色：木火土金水 */
export const TONE = [0x6fdc9a, 0xff7a3c, 0xe8b04c, 0xf4e6bc, 0x5cb8f4];
export interface GateView extends Gate { on: boolean; touch: THREE.Object3D; open(sign: string, label: string, el: number): void; close(): void }

type Style = Look['gate'];
/** 门洞形状：0 圆，1 拱 */
const HOLE: Record<Style, { shape: number; w: number; h: number; y: number; py: number; pz: number }> = {
  paifang: { shape: 1, w: 2.9, h: 3.3, y: 1.68, py: 4.0, pz: 1.2 }, moon: { shape: 0, w: 3.1, h: 3.1, y: 1.72, py: 4.05, pz: 0.82 }, rough: { shape: 1, w: 2.7, h: 3.3, y: 1.66, py: 4.3, pz: 0.92 }, enso: { shape: 0, w: 3.3, h: 3.3, y: 1.9, py: 4.55, pz: 0.2 },
};
/** 门框并入场景的元件袋 */
export function frame(b: Bag, style: Style, look: string, hall: (b: Bag, w: number, d: number, y: number, h: number, lift: number) => void) {
  const T = b.T, r = b.r;
  if (style === 'paifang') {
    for (const s of [-1, 1]) { const x = s * 1.72; b.vc(tint(new THREE.CylinderGeometry(0.17, 0.2, 4.3, 14).translate(x, 2.1, 0), T.col), tint(box(0.62, 0.6, 0.86, x, 0.22, 0), T.stoneD, T.stone)); for (const z of [-1, 1]) b.vc(tint(new THREE.CylinderGeometry(0.27, 0.27, 0.18, 16).rotateZ(Math.PI / 2).translate(x, 0.72, z * 0.36), T.stone)); b.vc(tint(box(0.42, 0.14, 0.1, s * 1.35, 3.2, 0), T.deco)); }
    b.vc(tint(box(4.2, 0.34, 0.26, 0, 3.5, 0), T.colD, T.col), tint(box(3.9, 0.22, 0.2, 0, 4.15, 0), T.colD)); for (let i = 0; i < 9; i++) b.vc(tint(box(0.26, 0.14, 0.5, -1.76 + i * 0.44, 4.36, 0), i % 2 ? T.deco : T.trim)); hall(b, 2.6, 0.98, 4.44, 0.85, 0.5); b.lantern(-1.25, 3.36, 0.1, 0.85); b.lantern(1.25, 3.36, 0.1, 0.85); return;
  }
  if (style === 'moon') {
    const wall = look === 'plum' ? [0x8c342c, 0xb04a3c] : look === 'isles' ? [0x9896b4, 0xc8c6d8] : look === 'lotus' ? [0x8c98a4, 0xc4ccd2] : [0xb8bcae, 0xe4e4d8], sh = new THREE.Shape(); sh.moveTo(-2.35, -0.2); sh.lineTo(2.35, -0.2); sh.lineTo(2.35, 3.75); sh.lineTo(-2.35, 3.75); const o = new THREE.Path(); o.absarc(0, 1.72, 1.52, 0, Math.PI * 2); sh.holes.push(o);
    b.vc(tint(new THREE.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: false, curveSegments: 26 }).translate(0, 0, -0.18), wall[0], wall[1])); for (const z of [-0.2, 0.2]) b.vc(tint(new THREE.TorusGeometry(1.57, 0.1, 8, 40).translate(0, 1.72, z), T.stone, T.stone)); b.vc(tint(box(2.4, 0.2, 0.8, 0, 0.02, 0), T.stoneD)); hall(b, 2.65, 0.6, 3.75, 0.45, 0.16); b.lantern(-2.0, 3.7, 0.5, 0.75); b.lantern(2.0, 3.7, 0.5, 0.75); return;
  }
  if (style === 'enso') { // 一笔圆相，或星轨之环
    const star = look === 'void', pts: THREE.Vector3[] = [], w: number[] = []; for (let i = 0; i <= 30; i++) { const a = 0.35 + (i / 30) * 5.9; pts.push(V(Math.sin(a) * 1.72, 1.9 + Math.cos(a) * 1.72, 0)); w.push(star ? 0.1 : 0.05 + 0.2 * Math.sin((i / 30) * 2.6 + 0.35) * (0.86 + 0.14 * Math.sin(i * 2.3))); }
    b.add(star ? CRY : VC, tint(tube(pts, w, { seg: 60, rad: 7, flat: star ? 1 : 0.6 }), star ? 0xd8c890 : 0x1c1f21, star ? 0xfff0c8 : 0x34383a)); if (star) for (let i = 0; i < 12; i++) { const a = i * 0.5236; b.add(GLOW, tint(new THREE.OctahedronGeometry(0.13).scale(0.7, 1.3, 0.7).translate(Math.sin(a) * 1.72, 1.9 + Math.cos(a) * 1.72, 0), new THREE.Color(1.3, 1.15, 1.9))); }
    for (const s of [-1, 1]) b.vc(tint(box(0.9, 0.36, 0.9, s * 1.5, 0.1, 0), T.stoneD, T.stone)); if (!star) b.vc(tint(box(0.5, 0.5, 0.06, 1.7, 0.75, 0.3), 0xb03824)); return;
  }
  const ice = look === 'ice'; for (const s of [-1, 1]) { if (ice) for (let i = 0; i < 4; i++) b.add(CRY, shard(3.6 - i * 0.75, 0.42 - i * 0.05, 6, 0x4c90b4, 0xd4f4fa, i * 0.1, i * 1.7 + s, s * (1.95 + (i % 2) * 0.25), -0.2, (i - 1.5) * 0.28)); else for (const [y, k] of [[0.6, 0.78], [1.75, 0.66], [2.85, 0.6]]) b.add(ROCKF, jag(r() * 90, k, 1.05, 0xffffff, 0xffffff).translate(s * (1.98 - (y > 2 ? 0.12 : 0)), y, 0)); }
  if (ice) b.add(CRY, tint(tube([V(-2.2, 3.2, 0), V(0, 3.95, 0), V(2.2, 3.2, 0)], [0.3, 0.42, 0.3], { seg: 10, rad: 6 }), 0x5c9cbc, 0xdcf6fc)); else b.add(ROCKF, jag(r() * 90, 1.0, 0.5, 0xffffff, 0xffffff).scale(2.35, 1, 0.8).translate(0, 3.55, 0)); for (const s of [-1, 1]) b.light(s * 1.6, 2, 0.8, 0xa8f0f0, 6);
}

const MASK = new THREE.PlaneGeometry(1, 1), BLANK = '#1a2226';
class Portal implements GateView {
  x = 0; z = 0; yaw = 0; on = false; touch: THREE.Mesh; root = new THREE.Group(); private k = 0; private u = { uK: { value: 0 }, uCol: { value: new THREE.Color() }, uShape: { value: 0 }, uSeed: { value: 0 } }; private veil: THREE.Mesh; private pool: THREE.Mesh; private plaque: THREE.Mesh; private cv: HTMLCanvasElement; private tex: THREE.CanvasTexture; private light = new THREE.Color();
  constructor(scene: THREE.Object3D, i: number) {
    this.u.uSeed.value = i * 3.7;
    this.veil = new THREE.Mesh(MASK, keep(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...G, ...this.u }, vertexShader: 'varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: /* glsl */ `${GLSL_NOISE} uniform float uK,uShape,uSeed; uniform vec3 uCol; varying vec2 vU;
        void main(){ vec2 p=vU; float edge; if(uShape<.5) edge=1.-length(p); else { vec2 q=vec2(p.x,p.y*1.14+.02); edge=q.y>.12?1.-length(vec2(q.x,(q.y-.12)*.98)):1.-abs(q.x); edge=min(edge,(p.y+1.)*1.2); } if(edge<0.) discard;
          float r=length(p), a=atan(p.y,p.x), tw=a+3.4*(1.-r)-uTime*.75; vec2 s=vec2(cos(tw),sin(tw)); float t=uTime+uSeed, n=fbm2(s*(1.4+r*1.6)+vec2(r*3.-t*.5,uSeed)), arm=.5+.5*sin(tw*3.+n*5.-r*6.), core=exp(-r*r*5.5);
          float glow=smoothstep(.34,.0,edge); vec3 c=uCol*(.16+.55*pow(arm*n*1.5,1.6))+uCol*glow*(.75+.4*sin(a*6.+t*2.+n*6.))+mix(uCol,vec3(1.),.65)*core*(.75+.18*sin(t*1.7));
          vec2 g=vec2(a*5.+t*.7,r*8.+t*1.6); float sp=step(.955,h21(floor(g)+uSeed))*smoothstep(.45,.1,length(fract(g)-.5)); c+=mix(uCol,vec3(1.),.5)*sp*1.5;
          float op=smoothstep(1.-uK*1.25,1.-uK*1.25+.3,1.-r*.8); gl_FragColor=vec4(c*(.75+.35*uK),clamp(.80+glow*.3,0.,.97)*op*smoothstep(0.,.03,edge)*step(.001,uK)); }`,
    })));
    this.pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...G, ...this.u }, vertexShader: 'varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: /* glsl */ `${GLSL_NOISE} uniform float uK; uniform vec3 uCol; varying vec2 vU; void main(){ float r=length(vU*vec2(1.,1.)); float w=.7+.3*vn2(vU*5.+uTime); gl_FragColor=vec4(uCol,pow(max(0.,1.-r),2.)*.55*uK*w); }` })));
    this.cv = document.createElement('canvas'); this.cv.width = 256; this.cv.height = 352; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.tex.userData.keep = true;
    const face = keep(new THREE.MeshBasicMaterial({ map: this.tex })), side = keep(new THREE.MeshLambertMaterial({ color: 0xb08c4c })); this.plaque = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.73, 0.1), [side, side, side, side, face, side]); this.plaque.castShadow = true;
    this.touch = new THREE.Mesh(new THREE.BoxGeometry(4.2, 5, 1.8).translate(0, 2.4, 0), new THREE.MeshBasicMaterial({ visible: false })); this.root.add(this.veil, this.pool, this.plaque, this.touch); this.veil.renderOrder = 4; this.pool.renderOrder = 3; scene.add(this.root); this.draw('', '');
  }
  place(g: Gate, y: number, style: Style) {
    this.x = g.x; this.z = g.z; this.yaw = g.yaw; this.root.visible = true; this.root.position.set(g.x, y, g.z); this.root.rotation.y = g.yaw; const h = HOLE[style]; this.u.uShape.value = h.shape; this.veil.scale.set(h.w, h.h, 1); this.veil.position.set(0, h.y, 0); this.pool.scale.set(5.2, 1, 4.6); this.pool.position.set(0, 0.07, 1.3); this.plaque.position.set(0, h.py, h.pz); this.plaque.rotation.x = 0.14; this.on = false; this.k = 0; this.u.uK.value = 0; this.draw('', '');
  }
  /** 此处用不着这一扇 */
  hide() { this.on = false; this.k = 0; this.u.uK.value = 0; this.root.visible = false; this.root.position.y = -99; }
  private draw(sign: string, label: string, col = '#e8cf94') {
    const c = this.cv.getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#b8924e'; c.fillRect(0, 0, 256, 352); c.fillStyle = '#6e5226'; c.fillRect(8, 8, 240, 336); c.fillStyle = BLANK; c.fillRect(14, 14, 228, 324); c.strokeStyle = '#9c7c44'; c.lineWidth = 2; c.strokeRect(22, 22, 212, 308);
    for (const [x, y, sx, sy] of [[22, 22, 1, 1], [234, 22, -1, 1], [22, 330, 1, -1], [234, 330, -1, -1]]) { c.beginPath(); c.moveTo(x, y + sy * 26); c.lineTo(x + sx * 12, y + sy * 26); c.lineTo(x + sx * 12, y + sy * 12); c.lineTo(x + sx * 26, y + sy * 12); c.lineTo(x + sx * 26, y); c.stroke(); }
    c.textAlign = 'center'; c.textBaseline = 'middle'; if (sign) { c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 16; c.font = '186px "Yuling Brush","STKaiti","KaiTi",serif'; c.fillText(sign, 128, 136); c.shadowBlur = 0; c.fillStyle = '#b8924e'; c.fillRect(52, 246, 152, 2); c.fillStyle = '#efdfb6'; c.font = `${label.length > 4 ? 34 : 44}px "Yuling Kai","STKaiti","KaiTi",serif`; c.fillText(label, 128, 288); }
    this.tex.needsUpdate = true;
  }
  open(sign: string, label: string, el: number) { this.on = true; this.u.uCol.value.set(TONE[el] ?? TONE[3]); this.light.copy(this.u.uCol.value).lerp(new THREE.Color(0xffffff), 0.35); this.draw(sign, label, `#${this.light.getHexString()}`); }
  close() { this.on = false; this.draw('', ''); }
  tick(dt: number) { this.k = lerp(this.k, this.on ? 1 : 0, 1 - Math.exp(-dt * 2.6)); this.u.uK.value = clamp(this.k); this.veil.visible = this.pool.visible = this.k > 0.01; }
  get spill() { return this.k > 0.3 ? { p: V(this.x + Math.sin(this.yaw) * 1.2, this.root.position.y + 1.8, this.z + Math.cos(this.yaw) * 1.2), c: this.u.uCol.value.getHex(), d: 10 } : null; }
}
export const makeGates = (scene: THREE.Object3D) => [0, 1, 2].map((i) => new Portal(scene, i));
export { canvasTex };
