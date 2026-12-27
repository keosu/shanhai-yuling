import * as THREE from 'three';
import { G, GLSL_NOISE } from '../render/shared';
import { V, box, canvasTex, merge, tint, tube } from '../render/geo';
import { ease, tw, wait } from '../core/anim';
import { rng } from '../core/noise';
import { blockers, groundH } from './layout';
import { CRY, GLOW, ROCK, VC, keep } from './mats';
import { TONE } from './portal';
import { STONES } from './ground';
import type { Theme } from './kit';

export type PropKind = 'chest' | 'sword' | 'spring' | 'stele';
export interface Prop { x: number; z: number; root: THREE.Object3D; touch: THREE.Object3D; use(): Promise<void>; remove(): void }

const PLAIN = 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const fxMat = (frag: string, u: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...G, ...u }, vertexShader: PLAIN, fragmentShader: `${GLSL_NOISE} uniform vec3 uCol; uniform float uK; varying vec2 vU; ${frag}` });
/** 静置时的引路微光：地上一圈符纹、一柱淡光、几点浮尘。k 随开启增强 */
class Aura {
  g = new THREE.Group(); col = { value: new THREE.Color() }; k = { value: 0.35 }; private motes: THREE.Points;
  constructor(c: number, R: number) {
    this.col.value.set(c); const u = { uCol: this.col, uK: this.k };
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2).translate(0, 0.07, 0), fxMat('void main(){ vec2 p=vU*2.-1.; float r=length(p), a=atan(p.y,p.x)+uTime*.15; float ln=smoothstep(.025,.0,abs(r-.88))+smoothstep(.015,.0,abs(r-.72))*.7+smoothstep(.02,.0,abs(r-.80))*step(.4,fract(a*3.8197))*step(fract(a*3.8197),.85)*1.2; gl_FragColor=vec4(uCol,(ln*.8+pow(max(0.,1.-r),2.)*.5)*(.35+uK)*step(r,1.)); }', u));
    const beam = new THREE.Mesh(merge([0, 1, 2].map((i) => new THREE.PlaneGeometry(R * 1.1, 5.5).translate(0, 2.75, 0).rotateY(i * 1.047))), fxMat('void main(){ float x=abs(vU.x-.5)*2.; float a=pow(max(0.,1.-x),2.2)*pow(clamp(1.-vU.y,0.,1.),1.5)*smoothstep(0.,.05,vU.y)*(.75+.35*vn2(vec2(vU.x*8.,vU.y*3.-uTime*.6))); gl_FragColor=vec4(uCol,a*(.10+uK*.42)); }', u));
    const n = 26, r = rng(9), p = new Float32Array(n * 3).map(() => r()), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.boundingSphere = new THREE.Sphere(V(0, 1.5, 0), 4);
    this.motes = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...G, ...u }, vertexShader: `uniform float uTime,uK; varying float vA; void main(){ vec3 s=position; float t=fract(s.y+uTime*(.09+.12*s.x)*(1.+uK)), a=s.z*6.283+uTime*(.4+s.x*.5)+t*2., r=(.35+.75*s.x)*(1.-t*.35)*${(R * 0.85).toFixed(2)}; vA=smoothstep(0.,.15,t)*smoothstep(1.,.6,t); vec4 mv=modelViewMatrix*vec4(cos(a)*r,.15+t*(2.2+uK*2.),sin(a)*r,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(38.+26.*s.x)*(1.+uK*.6)/-mv.z*2.; }`, fragmentShader: 'uniform vec3 uCol; varying float vA; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(mix(uCol,vec3(1.),smoothstep(.5,.0,r)*.7),pow(max(0.,1.-r),2.)*vA); }' }));
    this.g.add(disc, beam, this.motes); this.g.traverse((o) => { o.renderOrder = 5; });
  }
}
const mesh = (g: THREE.BufferGeometry[], m: THREE.Material = VC) => { const o = new THREE.Mesh(merge(g), m); o.castShadow = o.receiveShadow = m === VC || m === ROCK; return o; };
const bx = (w: number, h: number, d: number, x: number, y: number, z: number, c: number, c1 = c) => tint(box(w, h, d, x, y, z), c, c1);
/** 碑文：行行点亮 */
const TEXT = '天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏云腾致雨露结为霜', inscription = () => canvasTex(256, 384, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 384); c.fillStyle = '#fff'; c.font = '34px "Yuling Kai","STKaiti","KaiTi",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let k = 0; k < 5; k++) for (let i = 0; i < 7; i++) c.fillText(TEXT[(k * 7 + i) % TEXT.length], 214 - k * 43, 44 + i * 49); });

export class Props {
  list: { p: Prop; tick(dt: number, t: number): void; light: { p: THREE.Vector3; c: number; d: number } }[] = [];
  constructor(private scene: THREE.Object3D, private pre: { theme(): Theme }) {}
  clear() { for (const o of this.list.slice()) o.p.remove(); }
  make(kind: PropKind, at: { x: number; z: number }, el = 3, yaw = 0): Prop {
    const T = this.pre.theme(), root = new THREE.Group(), y = groundH(at.x, at.z), col = kind === 'chest' ? 0xffd27a : kind === 'spring' ? 0x7fdcf0 : kind === 'stele' ? 0x9cf0d0 : TONE[el], aura = new Aura(col, kind === 'spring' ? 1.75 : 1.35); root.position.set(at.x, y, at.z); root.rotation.y = yaw; root.add(aura.g); const block = { x: at.x, z: at.z, r: kind === 'spring' ? 1.2 : 0.75 }; blockers.push(block);
    let anim = (_dt: number, _t: number) => {}, act: () => Promise<void> = async () => {}, used = false; const lift = (d: number, to: number) => { const a = aura.k.value; return tw(d, (k) => { aura.k.value = a + (to - a) * k; }, ease.out); };
    if (kind === 'chest') {
      root.add(mesh([bx(1.5, 0.24, 1.1, 0, 0.1, 0, T.stoneD, T.stone), bx(1.25, 0.2, 0.86, 0, 0.32, 0, T.stoneD, T.stone)])); const W = 0.92, D = 0.6, lac = 0x6c2a24, lac2 = 0x8f3c30, g = 0xd8b060;
      const body = [bx(W, 0.4, D, 0, 0.64, 0, lac, lac2), bx(W + 0.05, 0.05, D + 0.05, 0, 0.83, 0, g), bx(W + 0.05, 0.05, D + 0.05, 0, 0.45, 0, g)]; for (const s of [-1, 1]) for (const z of [-1, 1]) body.push(bx(0.08, 0.42, 0.08, (s * W) / 2, 0.64, (z * D) / 2, g), tint(new THREE.SphereGeometry(0.07, 8, 6).translate(s * W * 0.46, 0.42, z * D * 0.42), g)); body.push(tint(new THREE.TorusGeometry(0.13, 0.025, 6, 18).translate(0, 0.64, D / 2 + 0.03), g)); root.add(mesh(body));
      const lid = new THREE.Group(); lid.position.set(0, 0.86, -D / 2); lid.add(mesh([tint(new THREE.CylinderGeometry(D / 2, D / 2, W, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, 0.72, 1).translate(0, 0, D / 2), lac, lac2), ...[-0.32, 0, 0.32].map((x) => tint(new THREE.TorusGeometry(D / 2 + 0.01, 0.022, 5, 18, Math.PI).scale(1, 0.72, 1).rotateY(Math.PI / 2).translate(x, 0, D / 2), g)), bx(0.14, 0.16, 0.05, 0, 0.0, D + 0.02, g)])); root.add(lid);
      const core = mesh([tint(new THREE.SphereGeometry(0.2, 16, 12).translate(0, 0.86, 0), new THREE.Color(2.0, 1.55, 0.8))], GLOW); core.scale.setScalar(0.001); root.add(core); let sh = 0; anim = (_, t) => { if (!used) lid.rotation.x = -Math.max(0, Math.sin(t * 2.1) - 0.93) * 0.9; if (sh) lid.rotation.z = Math.sin(t * 60) * sh; core.rotation.y = t; };
      act = async () => { await tw(0.35, (k) => { sh = 0.05 * k; }, ease.in); sh = 0; lid.rotation.z = 0; void lift(0.5, 1.7); void tw(0.7, (k) => { core.scale.setScalar(Math.max(0.001, k)); core.position.y = k * 0.75; }, ease.over); await tw(0.55, (k) => { lid.rotation.x = -1.95 * k; }, ease.over); await wait(0.35); void lift(1.2, 0.25); };
    } else if (kind === 'sword') {
      for (const [x, z, s, i] of [[0, 0, 0.62, 0], [0.5, 0.22, 0.3, 1], [-0.48, -0.16, 0.34, 2]] as const) { const m = new THREE.Mesh(STONES[i], ROCK); m.position.set(x, 0.12, z); m.scale.set(s, s, s); m.castShadow = m.receiveShadow = true; root.add(m); } const c = new THREE.Color(col), S = new THREE.Group(), blade = new THREE.CylinderGeometry(0.075, 0.06, 1.35, 4).scale(1, 1, 0.3).translate(0, 0.68, 0), tip = new THREE.ConeGeometry(0.06, 0.22, 4).rotateX(Math.PI).scale(1, 1, 0.3).translate(0, -0.1, 0);
      S.add(mesh([tint(blade, c.clone().lerp(new THREE.Color(0xffffff), 0.55), c.clone().lerp(new THREE.Color(0xffffff), 0.2)), tint(tip, 0xf4f8fc)], CRY), mesh([bx(0.42, 0.075, 0.12, 0, 1.38, 0, 0xb8924e, 0xe8c880), tint(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8).translate(0, 1.58, 0), 0x3c2c28), tint(new THREE.SphereGeometry(0.06, 10, 8).translate(0, 1.79, 0), 0xe0b868), tint(tube([V(0, 1.8, 0), V(0.14, 1.55, 0.06), V(0.18, 1.25, 0.1)], [0.012, 0.022, 0.03], { seg: 7, rad: 5 }), 0xb0483c)])); S.position.y = 0.42; S.rotation.z = 0.12; root.add(S); let spin = 0; anim = (dt, t) => { if (!used) S.position.y = 0.42 + Math.sin(t * 1.4) * 0.012; S.rotation.y += spin * dt; };
      act = async () => { let sh = 1; void tw(0.4, (k) => { S.position.x = Math.sin(k * 60) * 0.02 * sh; }); void lift(0.7, 1.8); await wait(0.4); sh = 0; S.position.x = 0; await tw(0.6, (k) => { S.position.y = 0.42 + 1.5 * k; S.rotation.z = 0.12 * (1 - k); spin = 13 * k; }, ease.back); await wait(0.4); void lift(1.2, 0.3); };
    } else if (kind === 'spring') {
      const st: THREE.BufferGeometry[] = [], r = rng(4); for (let i = 0; i < 13; i++) { const a = (i / 13) * 6.283, s = 0.24 + r() * 0.12, q = STONES[i % 4].clone(); q.scale(s, s * 0.9, s).rotateY(r() * 6).translate(Math.cos(a) * 1.02, 0.12, Math.sin(a) * 1.02); q.userData = {}; st.push(q); } root.add(mesh(st, ROCK)); root.add(mesh([tint(new THREE.CylinderGeometry(1.0, 1.05, 0.24, 26).translate(0, 0.04, 0), T.stoneD)]));
      const pool = new THREE.Mesh(new THREE.CircleGeometry(1.0, 36).rotateX(-Math.PI / 2).translate(0, 0.19, 0), new THREE.ShaderMaterial({ transparent: true, uniforms: { ...G, uCol: aura.col, uK: aura.k }, vertexShader: PLAIN, fragmentShader: `${GLSL_NOISE} uniform vec3 uCol; uniform float uK; varying vec2 vU; void main(){ vec2 p=vU*2.-1.; float r=length(p), ca=worley(p*3.+vec2(uTime*.3,uTime*.2)), w=sin(r*22.-uTime*5.)*.5+.5; vec3 c=mix(vec3(.12,.42,.50),uCol,.35+.4*smoothstep(.6,.95,ca)+w*.22*smoothstep(1.,.2,r)); c+=uCol*uK*.5*exp(-r*r*3.); gl_FragColor=vec4(c*mix(1.,.8,uNight),.92); }` })); root.add(pool);
      const J = { value: 0.16 }, jet = new THREE.Mesh(merge([0, 1, 2, 3].map((i) => new THREE.PlaneGeometry(0.9, 1).translate(0, 0.5, 0).rotateY(i * 0.785))), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...G, uCol: aura.col, uJ: J }, vertexShader: 'uniform float uJ; varying vec2 vU; void main(){ vU=uv; vec3 p=position; float h=uv.y; p.y=.19+h*(.3+uJ*2.5); p.xz*=.35+pow(h,2.)*(.5+uJ*.9); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }', fragmentShader: `${GLSL_NOISE} uniform vec3 uCol; varying vec2 vU; void main(){ float x=abs(vU.x-.5)*2., n=vn2(vec2(vU.x*13.,vU.y*4.-uTime*3.6))*.6+vn2(vec2(vU.x*30.,vU.y*9.-uTime*5.))*.4; float a=smoothstep(.38,.8,n+.25*(1.-x)-vU.y*.2)*smoothstep(1.,.5,x)*smoothstep(1.,.75,vU.y)*smoothstep(0.,.06,vU.y); gl_FragColor=vec4(mix(uCol,vec3(1.),.6),a*.85); }` })); jet.renderOrder = 5; root.add(jet); anim = (_, t) => { if (!used) J.value = 0.12 + 0.05 * Math.sin(t * 1.5); };
      act = async () => { void lift(0.6, 1.6); await tw(0.7, (k) => { J.value = 0.12 + k * 0.95; }, ease.over); await wait(0.5); void tw(1.2, (k) => { J.value = 1.07 - k * 0.85; }); void lift(1.2, 0.35); };
    } else {
      const H = 2.3; root.add(mesh([tint(new THREE.SphereGeometry(0.8, 16, 10).scale(1, 0.5, 1.35).translate(0, 0.24, -0.02), T.stoneD, T.stone), tint(new THREE.SphereGeometry(0.25, 10, 8).translate(0, 0.42, 1.12), T.stoneD, T.stone), ...[-1, 1].flatMap((s) => [-0.6, 0.6].map((z) => tint(new THREE.SphereGeometry(0.22, 8, 6).scale(1, 0.6, 1.35).translate(s * 0.66, 0.1, z), T.stoneD))), bx(1.24, H, 0.28, 0, 0.55 + H / 2, 0, T.stoneD, T.stone), tint(new THREE.CylinderGeometry(0.66, 0.66, 0.34, 24, 1, false, -Math.PI / 2, Math.PI).rotateX(-Math.PI / 2).translate(0, 0.55 + H, 0), T.stone), tint(new THREE.TorusGeometry(0.42, 0.05, 6, 20, 5).translate(0, 0.62 + H + 0.12, 0.18), T.stoneD)]));
      const map = inscription(), K = { value: 0.0 }, face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.62).translate(0, 1.72, 0.146), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...G, tM: { value: map }, uCol: aura.col, uR: K }, vertexShader: PLAIN, fragmentShader: 'uniform sampler2D tM; uniform vec3 uCol; uniform float uTime,uR; varying vec2 vU; void main(){ float t=texture2D(tM,vU).r; float col=floor((1.-vU.x)*5.95), ord=(col+(1.-vU.y))/6., lit=smoothstep(ord-.02,ord+.05,uR*1.12-.04), hot=smoothstep(.12,.0,abs(ord-uR*1.12))*step(.001,uR)*step(uR,.999); vec3 c=mix(vec3(.17,.16,.14),mix(uCol,vec3(1.),.35)*(1.35+hot*2.),max(lit,.12+.10*sin(uTime*1.6+ord*9.))); gl_FragColor=vec4(c,t); }' })); face.userData.map = map; face.renderOrder = 5; root.add(face); const old = this.remove; void old;
      act = async () => { void lift(1.3, 1.3); await tw(1.4, (k) => { K.value = k; }, ease.lin); await wait(0.2); void lift(1.4, 0.4); }; (face.material as THREE.ShaderMaterial).addEventListener('dispose', () => map.dispose());
    }
    const touch = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.8, 8).translate(0, 1.3, 0), new THREE.MeshBasicMaterial({ visible: false })); root.add(touch); this.scene.add(root);
    const me = { p: null as unknown as Prop, tick: (dt: number, t: number) => anim(dt, t), light: { p: V(at.x, y + 1.3, at.z), c: col, d: 8 } };
    me.p = { x: at.x, z: at.z, root, touch, use: async () => { if (used) return; used = true; await act(); }, remove: () => this.remove(me, block) }; this.list.push(me); return me.p;
  }
  private remove = (me: Props['list'][number], block: { x: number; z: number; r: number }) => {
    const i = this.list.indexOf(me); if (i < 0) return; this.list.splice(i, 1); const j = blockers.indexOf(block); if (j >= 0) blockers.splice(j, 1); me.p.root.removeFromParent();
    me.p.root.traverse((o) => { const m = o as THREE.Mesh; if (!m.geometry) return; if (!m.geometry.userData.keep) m.geometry.dispose(); const t = m.material as THREE.Material; if (t !== VC && t !== ROCK && t !== CRY && t !== GLOW) t.dispose(); });
  };
  tick(dt: number, t: number) { for (const o of this.list) o.tick(dt, t); }
}
export { keep };
