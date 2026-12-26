import * as THREE from 'three';
import { G } from '../render/shared';
import { canvasTex } from '../render/geo';
import { rng } from '../core/noise';

/** 粒子贴图编号 */
export const P = { dot: 0, smoke: 1, leaf: 2, petal: 3, flame: 4, shard: 5, streak: 6, ring: 7, drop: 8, feather: 9, glint: 10, ink: 11, blade: 12, paper: 13 } as const;

const atlas = () => canvasTex(1024, 1024, (c) => {
  const r = rng(5), cell = (i: number, f: () => void) => { c.save(); c.beginPath(); c.rect((i % 4) * 256, Math.floor(i / 4) * 256, 256, 256); c.clip(); c.translate((i % 4) * 256 + 128, Math.floor(i / 4) * 256 + 128); c.fillStyle = '#fff'; c.strokeStyle = '#fff'; f(); c.restore(); };
  const soft = (x: number, y: number, R: number, a: number, mid = 0.35) => { const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(mid, `rgba(255,255,255,${a * 0.55})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-128, -128, 256, 256); };
  cell(0, () => soft(0, 0, 118, 1));
  cell(1, () => { for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * 58; soft(Math.cos(a) * d, Math.sin(a) * d, 26 + r() * 34, 0.26, 0.6); } });
  cell(2, () => { c.beginPath(); c.moveTo(0, -104); c.quadraticCurveTo(74, -14, 0, 104); c.quadraticCurveTo(-74, -14, 0, -104); c.fill(); c.strokeStyle = 'rgba(150,150,150,.9)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -90); c.lineTo(0, 96); c.stroke(); });
  cell(3, () => { c.beginPath(); c.moveTo(0, 96); c.bezierCurveTo(-104, 30, -74, -104, 0, -70); c.bezierCurveTo(74, -104, 104, 30, 0, 96); c.fill(); });
  cell(4, () => { // 火舌：三股焰尖，根部化开
    const tongue = (x: number, h: number, w: number, a: number) => { const g = c.createLinearGradient(0, 96, 0, 96 - h); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.28, `rgba(255,255,255,${a})`); g.addColorStop(0.7, `rgba(255,255,255,${a * 0.8})`); g.addColorStop(1, 'rgba(255,255,255,.08)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w, 96); c.bezierCurveTo(x - w * 1.5, 96 - h * 0.45, x + w * 0.3, 96 - h * 0.55, x + w * 0.25, 96 - h); c.bezierCurveTo(x + w * 0.75, 96 - h * 0.6, x + w * 1.6, 96 - h * 0.4, x + w, 96); c.fill(); };
    tongue(-34, 118, 26, 0.55); tongue(36, 138, 26, 0.55); tongue(2, 204, 38, 0.75); tongue(4, 120, 22, 0.9); });
  cell(5, () => { c.beginPath(); c.moveTo(-20, -88); c.lineTo(58, -50); c.lineTo(78, 40); c.lineTo(-8, 92); c.lineTo(-74, 28); c.closePath(); c.fill(); c.fillStyle = 'rgba(140,140,140,.9)'; c.beginPath(); c.moveTo(-20, -88); c.lineTo(10, 4); c.lineTo(-8, 92); c.lineTo(-74, 28); c.closePath(); c.fill(); });
  cell(6, () => { const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.75, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 120, 15, 0, 0, 7); c.fill(); });
  cell(7, () => { c.lineWidth = 12; c.globalAlpha = 0.95; c.beginPath(); c.arc(0, 0, 104, 0, 7); c.stroke(); c.lineWidth = 34; c.globalAlpha = 0.2; c.beginPath(); c.arc(0, 0, 92, 0, 7); c.stroke(); });
  cell(8, () => { c.globalAlpha = 0.9; c.beginPath(); c.arc(0, 0, 74, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 0.4; c.beginPath(); c.arc(12, 14, 50, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.beginPath(); c.arc(-26, -30, 15, 0, 7); c.fill(); });
  cell(9, () => { c.rotate(0.2); c.beginPath(); c.moveTo(0, -116); c.quadraticCurveTo(48, -50, 26, 58); c.lineTo(0, 116); c.quadraticCurveTo(-44, 30, 0, -116); c.fill(); c.strokeStyle = 'rgba(150,150,150,1)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -100); c.quadraticCurveTo(10, 0, 0, 116); c.stroke(); });
  cell(10, () => { soft(0, 0, 44, 1); c.fillStyle = '#fff'; for (let k = 0; k < 2; k++) { c.rotate(1.5708); c.beginPath(); c.moveTo(0, -122); c.quadraticCurveTo(5, -5, 122, 0); c.quadraticCurveTo(5, 5, 0, 122); c.quadraticCurveTo(-5, 5, -122, 0); c.quadraticCurveTo(-5, -5, 0, -122); c.fill(); } });
  cell(11, () => { for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = 30 + r() ** 2 * 84; c.globalAlpha = 0.9; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 3 + r() * 15 * (1 - d / 130), 0, 7); c.fill(); } c.beginPath(); c.arc(0, 0, 58, 0, 7); c.fill(); });
  cell(12, () => { c.beginPath(); c.moveTo(-9, 100); c.quadraticCurveTo(-4, 0, 14, -104); c.quadraticCurveTo(16, 0, 9, 100); c.fill(); });
  cell(13, () => { c.fillRect(-44, -96, 88, 192); c.fillStyle = 'rgba(170,40,20,1)'; c.fillRect(-32, -80, 64, 9); c.fillRect(-5, -80, 10, 150); for (let i = 0; i < 4; i++) c.fillRect(-28 + (i % 2) * 8, -48 + i * 30, 44, 8); });
}, true);

type Rng = [number, number];
export interface Emit {
  tex: number; at: THREE.Vector3 | ((i: number) => THREE.Vector3); vel?: (i: number) => THREE.Vector3;
  life: Rng; size: Rng; grow?: number; col: number; col1?: number; bright?: number; alpha?: number; add?: number;
  grav?: number; drag?: number; spin?: number; stretch?: number; turb?: number; floor?: number; delay?: Rng;
  /** 吸向某点(吞噬、收服) */
  pull?: { to: THREE.Vector3; k: number };
}
interface One { p: THREE.Vector3; v: THREE.Vector3; t: number; L: number; s: number; g: number; r: number; w: number; c0: THREE.Color; c1: THREE.Color; e: Emit; seed: number }

export class Particles {
  private list: One[] = [];
  private geo = new THREE.InstancedBufferGeometry();
  private a: Record<string, THREE.InstancedBufferAttribute> = {};
  constructor(scene: THREE.Scene, private max = 5000) {
    const q = new THREE.PlaneGeometry(1, 1);
    this.geo.index = q.index; this.geo.setAttribute('position', q.attributes.position); this.geo.setAttribute('uv', q.attributes.uv);
    for (const [k, n] of [['aP', 4], ['aC', 4], ['aV', 4], ['aM', 2]] as const) { const at = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n); at.setUsage(THREE.DynamicDrawUsage); this.a[k] = at; this.geo.setAttribute(k, at); }
    const m = new THREE.Mesh(this.geo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      uniforms: { tA: { value: atlas() }, uNight: G.uNight },
      vertexShader: /* glsl */ `
        attribute vec4 aP; attribute vec4 aC; attribute vec4 aV; attribute vec2 aM; varying vec2 vU; varying vec4 vC; varying float vAdd;
        void main(){ vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec2 q=position.xy*aP.w; float s=sin(aV.w), c=cos(aV.w);
          vec3 vv=mat3(viewMatrix)*aV.xyz; float sp=length(vv.xy);
          if(dot(aV.xyz,aV.xyz)>1e-5){ vec2 d=vv.xy/max(sp,1e-3); q.x*=1.+sp; q=vec2(q.x*d.x-q.y*d.y,q.x*d.y+q.y*d.x); } else q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
          mv.xy+=q; gl_Position=projectionMatrix*mv; float i=aM.x; vU=(vec2(mod(i,4.),3.-floor(i/4.))+uv)/4.; vC=aC; vAdd=aM.y; }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D tA; uniform float uNight; varying vec2 vU; varying vec4 vC; varying float vAdd;
        void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=vC.rgb*t.rgb*mix(mix(1.,.4,uNight),1.,vAdd); gl_FragColor=vec4(c*a,a*(1.-vAdd)); }`,
    }));
    m.frustumCulled = false; m.renderOrder = 50; scene.add(m);
  }
  emit(n: number, e: Emit) {
    const R = (a: Rng) => a[0] + Math.random() * (a[1] - a[0]), k = e.bright ?? 1;
    for (let i = 0; i < n && this.list.length < this.max; i++) {
      this.list.push({ p: (typeof e.at === 'function' ? e.at(i) : e.at).clone(), v: e.vel ? e.vel(i).clone() : new THREE.Vector3(), t: -(e.delay ? R(e.delay) : 0), L: R(e.life), s: R(e.size), g: e.grow ?? 1, r: e.tex === P.flame ? (Math.random() - 0.5) * 0.7 : Math.random() * 6.28, w: (Math.random() - 0.5) * 2 * (e.tex === P.flame ? 0.6 : e.spin ?? 0), c0: new THREE.Color(e.col).multiplyScalar(k), c1: new THREE.Color(e.col1 ?? e.col).multiplyScalar(k), e, seed: Math.random() * 100 });
    }
  }
  private tmp = new THREE.Vector3();
  update(dt: number) {
    const { aP, aC, aV, aM } = this.a, c = new THREE.Color(); let n = 0, w = 0;
    for (const o of this.list) {
      o.t += dt; if (o.t >= o.L) continue; this.list[w++] = o; if (o.t < 0) continue;
      const e = o.e, u = o.t / o.L;
      o.v.y -= (e.grav ?? 0) * dt; if (e.drag) o.v.multiplyScalar(Math.exp(-e.drag * dt));
      if (e.turb) { o.v.x += Math.sin(o.t * 5 + o.seed) * e.turb * dt; o.v.z += Math.cos(o.t * 4.3 + o.seed * 1.7) * e.turb * dt; }
      if (e.pull) { this.tmp.copy(e.pull.to).sub(o.p); const d = this.tmp.length(); if (d < 0.25) { o.t = o.L; continue; } o.v.addScaledVector(this.tmp, (e.pull.k * dt) / Math.max(d, 0.4)); }
      o.p.addScaledVector(o.v, dt); if (e.floor !== undefined && o.p.y < e.floor) { o.p.y = e.floor; o.v.y *= -0.28; o.v.x *= 0.55; o.v.z *= 0.55; o.w *= 0.4; }
      o.r += o.w * dt;
      const size = o.s * (1 + (o.g - 1) * (1 - (1 - u) ** 2)), al = (e.alpha ?? 1) * Math.min(1, u * 9) * Math.min(1, (1 - u) * 2.2), st = e.stretch ?? 0;
      aP.setXYZW(n, o.p.x, o.p.y, o.p.z, size); c.copy(o.c0).lerp(o.c1, u); aC.setXYZW(n, c.r, c.g, c.b, al);
      aV.setXYZW(n, o.v.x * st, o.v.y * st, o.v.z * st, o.r); aM.setXY(n, e.tex, e.add ?? 0); n++;
    }
    this.list.length = w; this.geo.instanceCount = n;
    for (const a of [aP, aC, aV, aM]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }
  }
  get count() { return this.list.length; }
}
export const rnd = (a = 1, b?: number) => (b === undefined ? (Math.random() - 0.5) * 2 * a : a + Math.random() * (b - a));
/** 球面随机速度,up 为额外上扬 */
export const burst = (sp: Rng, up = 0) => () => { const a = Math.random() * 6.283, y = Math.random() * 2 - 1, k = Math.sqrt(1 - y * y), s = rnd(sp[0], sp[1]); return new THREE.Vector3(Math.cos(a) * k * s, y * s + up, Math.sin(a) * k * s); };
export const spread = (c: THREE.Vector3, r: number, h = 0) => () => { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r; return new THREE.Vector3(c.x + Math.cos(a) * d, c.y + Math.random() * h, c.z + Math.sin(a) * d); };
