import * as THREE from 'three';
import { G, GLSL_NOISE, toon } from '../render/shared';
import { V, canvasTex, merge, tint, tube } from '../render/geo';
import type { View } from '../render/view';
import { P, Particles, burst, rnd, spread } from './particles';
import { clamp, lerp, smooth } from '../core/noise';
import { ease, tw, wait } from '../core/anim';
import type { El } from '../core/data';

/** 五行用色：主色、亮芯、深色。取矿物颜料的低饱和调子，亮度交给泛光 */
export const HUE: Record<El, { c: number; hi: number; lo: number }> = {
  0: { c: 0x7fae6a, hi: 0xe2f0b4, lo: 0x3f6a48 }, 1: { c: 0xe0713c, hi: 0xffe2a0, lo: 0x8f3324 }, 2: { c: 0xbf9560, hi: 0xf6e2ae, lo: 0x6e5238 }, 3: { c: 0xd9b45c, hi: 0xfff6d8, lo: 0x7a6436 }, 4: { c: 0x6aa6c4, hi: 0xe0f6fb, lo: 0x2f5a80 },
};

// ---------- 发光面材质：一套着色器，按 uKind 分支，避免战斗中编译 ----------
export const K = { ring: 0, pillar: 1, slash: 2, flow: 3, decal: 4, fire: 5, ribbon: 6, vortex: 7, orb: 8, wave: 9, mark: 10 } as const;
type U = { uKind: { value: number }; uMap: { value: THREE.Texture | null }; uC: { value: THREE.Color }; uH: { value: THREE.Color }; uK: { value: number }; uA: { value: number }; uAdd: { value: number }; uS: { value: number } };
const white = canvasTex(2, 2, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 2, 2); });
const VS = 'varying vec2 vU; varying vec3 vN; varying vec3 vE; void main(){ vU=uv; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vE=-m.xyz; gl_Position=projectionMatrix*m; }';
const FS = /* glsl */ `${GLSL_NOISE}
  uniform int uKind; uniform sampler2D uMap; uniform vec3 uC; uniform vec3 uH; uniform float uK; uniform float uA; uniform float uAdd; uniform float uS; varying vec2 vU; varying vec3 vN; varying vec3 vE;
  void main(){
    float a=0., h=0.; vec3 tc=vec3(1.); float T=uTime;
    if(uKind==0){ vec2 p=vU*2.-1.; float r=length(p); vec2 q=p/max(r,.001); float n=vn3(vec3(q*2.6+uS,r*2.2-T*2.))*.55+vn3(vec3(q*7.+uS,r*3.4-T*3.))*.45; float w=mix(.34,.07,uK), e=.93-w; a=smoothstep(e-w,e,r)*smoothstep(.97,.93,r); a*=mix(1.,smoothstep(.2,.8,n),.3+uK*.65); a*=1.-uK*uK; h=smoothstep(.55,1.,a); }
    else if(uKind==1){ float n=vn2(vec2(vU.x*14.,vU.y*2.6-T*3.4))*.6+vn2(vec2(vU.x*34.,vU.y*5.-T*6.))*.4; float y=vU.y, f=abs(normalize(vN).z); a=smoothstep(.16+y*.62,.62+y*.4,n+(1.-uK)*.16)*pow(1.-y,.8)*smoothstep(0.,.04,y); a*=smoothstep(.02,.5,f)*(1.-uK*uK)*.72; h=smoothstep(.5,1.,n+.25*(1.-y))*(1.-y)*.8; }
    else if(uKind==2){ float x=vU.x, y=vU.y, hd=uK*1.5, tail=smoothstep(hd-.75,hd,x)*step(x,hd); float body=smoothstep(0.,.55,y)*smoothstep(1.,.86,y)*sin(clamp(x,0.,1.)*3.1416); float n=vn2(vec2(x*8.-uK*6.,y*13.+uS)); a=tail*body*mix(1.,smoothstep(.2,.7,n),.55); a+=tail*smoothstep(.75,.9,y)*smoothstep(1.,.93,y)*sin(clamp(x,0.,1.)*3.1416); h=smoothstep(.62,.92,y)*tail; }
    else if(uKind==3){ float n=vn2(vec2(vU.x*8.,vU.y*9.-T*9.))*.55+vn2(vec2(vU.x*18.,vU.y*20.-T*15.))*.45; float f=abs(normalize(vN).z), e=smoothstep(uK+.02,uK-.10,vU.y)*smoothstep(uS-.12,uS+.02,vU.y); a=e*(.42+.58*smoothstep(.32,.72,n))*mix(1.,.55,f); h=smoothstep(.52,.86,n)*.8+pow(1.-f,2.)*.6; }
    else if(uKind==4){ vec4 t=texture2D(uMap,vU); a=t.a; tc=t.rgb; float r=length(vU*2.-1.); a*=smoothstep(uK*1.15,uK*1.15-.16,r); h=smoothstep(uK*1.15-.3,uK*1.15-.05,r)*step(uK,.99); }
    else if(uKind==5){ float n=vn2(vec2(vU.x*4.+uS,vU.y*3.-T*4.))*.6+vn2(vec2(vU.x*9.,vU.y*7.-T*7.))*.4; float e=min(vU.x,1.-vU.x)*2.; a=smoothstep(vU.y*.85,vU.y*.85+.35,n+.28)*smoothstep(0.,.35,e); h=smoothstep(.65,0.,vU.y)*smoothstep(.2,.8,n+.2); a*=smoothstep(uK*1.2,uK*1.2-.3,vU.y); }
    else if(uKind==6){ float y=abs(vU.y*2.-1.), n=vn2(vec2(vU.x*9.-T*5.+uS,vU.y*4.)); a=(1.-smoothstep(.25,1.,y))*pow(vU.x,1.3)*mix(1.,smoothstep(.15,.65,n+vU.x*.3),.6); h=(1.-smoothstep(0.,.45,y))*vU.x; }
    else if(uKind==7){ vec2 p=vU*2.-1.; float r=length(p), an=atan(p.y,p.x), s=an*2.+log(r+.05)*4.6+T*7.; float n=.5+.5*sin(s+vn2(p*4.)*2.2); a=smoothstep(1.,.55,r)*mix(smoothstep(.35,.85,n),1.,smoothstep(.42,.2,r)); h=smoothstep(.55,.95,n)*smoothstep(.18,.5,r)*smoothstep(1.,.5,r); tc=mix(vec3(.02,.015,.03),vec3(1.),smoothstep(.12,.55,r)); }
    else if(uKind==9){ float n=vn2(vec2(vU.x*22.,vU.y*7.-T*4.5))*.55+vn2(vec2(vU.x*46.+uS,vU.y*12.-T*8.))*.45, y=vU.y, ed=smoothstep(0.,.16,vU.x)*smoothstep(1.,.84,vU.x); float foam=smoothstep(.72,.98,y+n*.26-.08); a=(.34+.4*smoothstep(.3,.75,n)*(1.-y*.4)+foam*.7)*ed*smoothstep(0.,.10,y)*(1.-uK*uK); h=foam*.9+smoothstep(.66,.86,n)*.45; }
    else if(uKind==10){ // 朱砂痕：uS 为形状 0 圆 1 长条 2 扇（uAdd 之外另借 uH 作边色），uK 为蓄势进度
      vec2 p=vU*2.-1.; float d,g,edge; if(uS<.5){ d=length(p); g=d; edge=1.-d; } else if(uS<1.5){ g=vU.y; edge=min(min(vU.x,1.-vU.x)*uH.b*2.,min(vU.y,1.-vU.y)*uH.g*2.); d=0.; } else { d=length(p); float an=abs(atan(p.x,-p.y)); g=d; edge=min(1.-d,(uH.b-an)*d); }
      if(edge<0.) discard; float n=vn2(vU*vec2(26.,26.)+3.)*.6+vn2(vU*70.)*.4, line=smoothstep(.0,.012,edge)*smoothstep(.075,.03,edge+n*.03); float fill=smoothstep(uK+.02,uK-.05,g), head=smoothstep(.10,0.,abs(g-uK))*step(.02,uK);
      a=.13+line*.85+fill*(.24+.18*smoothstep(.4,.7,n))+head*.45; a*=smoothstep(0.,.05,uK+.03); h=0.; gl_FragColor=vec4(uC*(.75+line*.5+head*.9)*clamp(a*uA,0.,1.),clamp(a*uA,0.,1.)*(1.-uAdd)); return; }
    else { float f=1.-abs(normalize(vN).z), n=vn3(vec3(vU*7.,T*1.6)); a=.32+pow(f,1.6)*.8+smoothstep(.62,.8,n)*.3; h=pow(f,3.)+smoothstep(.7,.85,n)*.5; }
    a=clamp(a*uA,0.,1.); if(a<.004) discard; vec3 c=mix(uC,uH,clamp(h,0.,1.))*tc; gl_FragColor=vec4(c*a,a*(1.-uAdd));
  }`;
export function glowMat(kind: number, c: number, o: { hi?: number; add?: number; bright?: number; map?: THREE.Texture; side?: THREE.Side } = {}) {
  const b = o.bright ?? 1.5, m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: o.side ?? THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...G, uKind: { value: kind }, uMap: { value: o.map ?? white }, uC: { value: new THREE.Color(c).multiplyScalar(b) }, uH: { value: new THREE.Color(o.hi ?? 0xffffff).multiplyScalar(b * 1.35) }, uK: { value: 0 }, uA: { value: 1 }, uAdd: { value: o.add ?? 0.75 }, uS: { value: Math.random() * 20 } } });
  return m as THREE.ShaderMaterial & { uniforms: U };
}

// ---------- 贴图 ----------
const TRI = [0b111, 0b110, 0b101, 0b100, 0b000, 0b001, 0b010, 0b011]; // 先天八卦，顺时针
const ink = (c: CanvasRenderingContext2D, s = 512) => { c.translate(s / 2, s / 2); c.strokeStyle = c.fillStyle = '#fff'; c.lineCap = 'round'; };
const circ = (c: CanvasRenderingContext2D, r: number, w: number) => { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); };
const FONT = '"Yuling Brush","STKaiti","KaiTi","Kaiti SC",serif';
/** 八卦法阵，中央书一字 */
const bagua = (mid: string) => canvasTex(512, 512, (c) => {
  ink(c); circ(c, 246, 5); circ(c, 234, 2); circ(c, 168, 4); circ(c, 100, 3);
  TRI.forEach((t, i) => { c.save(); c.rotate((i * Math.PI) / 4); for (let k = 0; k < 3; k++) { const y = -222 + k * 17; if (t & (1 << k)) c.fillRect(-34, y, 68, 9); else { c.fillRect(-34, y, 28, 9); c.fillRect(6, y, 28, 9); } } c.restore(); });
  c.save(); for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 12); c.fillRect(-1.5, -160, 3, i % 3 ? 12 : 26); } c.restore();
  c.lineWidth = 3; for (let k = 0; k < 2; k++) { c.beginPath(); for (let i = 0; i <= 4; i++) { const a = (i * Math.PI) / 2 + (k * Math.PI) / 4; c.lineTo(Math.cos(a) * 130, Math.sin(a) * 130); } c.stroke(); }
  c.font = `700 118px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(mid, 0, 6);
});
const EL5 = ['木', '火', '土', '金', '水'];
/** 场地五行阵：外圈相生，内里五角星相克 */
const arena = () => canvasTex(1024, 1024, (c) => {
  ink(c, 1024); c.globalAlpha = 0.9; circ(c, 500, 5); circ(c, 484, 2); circ(c, 330, 3); const at = (i: number, r: number) => [Math.sin((i * 6.2832) / 5) * r, -Math.cos((i * 6.2832) / 5) * r];
  c.save(); for (let i = 0; i < 60; i++) { c.rotate(Math.PI / 30); c.fillRect(-1.5, -480, 3, i % 5 ? 10 : 24); } c.restore();
  c.lineWidth = 3; c.globalAlpha = 0.55; c.beginPath(); for (let i = 0; i <= 5; i++) { const [x, y] = at((i * 2) % 5, 330); c.lineTo(x, y); } c.stroke(); c.globalAlpha = 0.9;
  for (let i = 0; i < 5; i++) { const a = ((i + 0.5) * 6.2832) / 5; c.save(); c.rotate(a); c.beginPath(); c.moveTo(-12, -342); c.lineTo(14, -330); c.lineTo(-12, -318); c.fill(); c.restore(); }
});
const glyph = (ch: string) => canvasTex(256, 256, (c) => { ink(c, 256); circ(c, 112, 7); circ(c, 98, 2); c.font = `700 128px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, 0, 8); });
/** 朱砂符 */
const talisman = () => canvasTex(128, 256, (c) => { const g = c.createLinearGradient(0, 0, 128, 256); g.addColorStop(0, '#f2dc9c'); g.addColorStop(1, '#e2c478'); c.fillStyle = g; c.fillRect(6, 4, 116, 248); c.strokeStyle = c.fillStyle = '#a8321f'; c.lineWidth = 3; c.strokeRect(13, 11, 102, 234); c.font = `700 34px ${FONT}`; c.textAlign = 'center'; c.fillText('敕令', 64, 48); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(64, 60); c.lineTo(64, 84); for (let i = 0; i < 5; i++) c.bezierCurveTo(i % 2 ? 24 : 104, 90 + i * 22, i % 2 ? 24 : 104, 104 + i * 22, 64, 110 + i * 22); c.stroke(); c.font = `700 30px ${FONT}`; c.fillText('封', 64, 236); });

/** 龟裂：自中心放射，枝节渐细 */
const crack = () => canvasTex(512, 512, (c) => { ink(c); const R = (i: number) => { const x = Math.sin(i * 91.7) * 9631.3; return x - Math.floor(x); }; let id = 0; const br = (x: number, y: number, a: number, L: number, w: number) => { if (L < 14 || w < 0.8) return; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); for (let i = 0; i < 4; i++) { a += (R(++id) - 0.5) * 0.9; x += Math.cos(a) * L * 0.25; y += Math.sin(a) * L * 0.25; c.lineTo(x, y); } c.stroke(); br(x, y, a + (R(++id) - 0.5) * 0.7, L * 0.72, w * 0.68); if (R(++id) > 0.25) br(x, y, a + (R(++id) > 0.5 ? 0.8 : -0.8), L * 0.55, w * 0.55); }; for (let i = 0; i < 9; i++) br(0, 0, (i / 9) * 6.283 + R(i) * 0.4, 96 + R(i * 3) * 40, 13); c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); });
/** 焦痕与湿痕：边缘不齐的墨团 */
const blot = () => canvasTex(256, 256, (c) => { c.translate(128, 128); const R = (i: number) => { const x = Math.sin(i * 57.3) * 7331.7; return x - Math.floor(x); }; for (let i = 0; i < 90; i++) { const a = R(i) * 6.283, d = R(i * 3) ** 0.6 * 84, r = 14 + R(i * 7) * 26, g = c.createRadialGradient(Math.cos(a) * d, Math.sin(a) * d, 0, Math.cos(a) * d, Math.sin(a) * d, r); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-128, -128, 256, 256); } });

// ---------- 生长材质：沿 uv.y 长出，梢部收细 ----------
function growMat(sharp: { value: number }) {
  const m = toon({ vertexColors: true, rim: 0.4, side: THREE.DoubleSide }), prev = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.uniforms.uGrow = sharp; s.vertexShader = 'uniform float uGrow; varying float vGy;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vGy=uv.y; transformed-=normalize(normal)*.16*smoothstep(uGrow-.28,uGrow,uv.y)*(1.-step(.999,uGrow))*step(uv.x,1.01);'); s.fragmentShader = 'uniform float uGrow; varying float vGy;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if(vGy>uGrow) discard;'); };
  m.customProgramCacheKey = () => 'toon-grow'; return m;
}

/** 龙首：吻、角、鬃、须，面朝 +z */
function dragonHead() {
  const cn = (r: number, h: number, rx: number, ry: number, x: number, y: number, z: number, n = 5) => new THREE.ConeGeometry(r, h, n).translate(0, h / 2, 0).rotateX(rx).rotateY(ry).translate(x, y, z), gs: THREE.BufferGeometry[] = [new THREE.SphereGeometry(0.46, 14, 10).scale(1, 0.82, 1.1), new THREE.SphereGeometry(0.32, 12, 8).scale(1, 0.62, 1.5).translate(0, -0.02, 0.62), new THREE.SphereGeometry(0.24, 10, 8).scale(1, 0.42, 1.5).rotateX(0.32).translate(0, -0.32, 0.5), new THREE.SphereGeometry(0.15, 8, 6).translate(0, 0.12, 1.0)];
  for (const s of [-1, 1]) { gs.push(tube([V(s * 0.2, 0.3, -0.1), V(s * 0.34, 0.68, -0.45), V(s * 0.3, 0.86, -0.95), V(s * 0.42, 1.12, -1.25)], [0.09, 0.075, 0.05, 0.012], { seg: 12, rad: 6 }), tube([V(s * 0.33, 0.7, -0.5), V(s * 0.6, 0.92, -0.62)], [0.05, 0.01], { seg: 4, rad: 5 }), tube([V(s * 0.2, 0.0, 1.0), V(s * 0.62, 0.2, 1.05), V(s * 0.95, -0.05, 0.4), V(s * 1.15, 0.1, -0.5)], [0.035, 0.03, 0.022, 0.005], { seg: 16, rad: 5 }), new THREE.SphereGeometry(0.11, 8, 6).translate(s * 0.3, 0.2, 0.3), cn(0.06, 0.2, Math.PI, 0, s * 0.14, -0.1, 0.92)); for (let i = 0; i < 5; i++) gs.push(cn(0.13, 0.85 - i * 0.07, -1.35 - i * 0.12, s * (0.35 + i * 0.24), s * (0.2 + i * 0.05), 0.24 - i * 0.16, -0.15)); }
  for (let i = 0; i < 4; i++) gs.push(cn(0.12, 0.8, -1.0 - i * 0.2, 0, 0, 0.32 - i * 0.02, -0.05 - i * 0.12)); return merge(gs);
}
const Y0 = V(0, 1, 0);
type Tick = (dt: number, t: number) => boolean | void;
export class Effects {
  private ticks = new Set<Tick>(); private camP = new THREE.Vector3();
  readonly tex = { feng: bagua('封'), qi: EL5.map(bagua), arena: arena(), glyph: EL5.map(glyph), fu: talisman(), crack: crack(), blot: blot() };
  private plane = new THREE.PlaneGeometry(2, 2); private flat = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); private tubeG = new THREE.CylinderGeometry(0.8, 1, 1, 40, 1, true).translate(0, 0.5, 0); private sph = new THREE.IcosahedronGeometry(1, 4);
  private solid = toon({ vertexColors: true, rim: 0.5 }); private solidGlow = toon({ vertexColors: true, rim: 0.6, emissive: 0xffffff, emissiveIntensity: 0.18 });
  constructor(public scene: THREE.Scene, public view: View, public fx: Particles) {}
  /** 每帧回调，返回 true 结束 */
  every(f: Tick) { this.ticks.add(f); return () => { this.ticks.delete(f); }; }
  update(dt: number, t: number) { this.camP.copy(this.view.camera.position); for (const f of [...this.ticks]) if (f(dt, t)) this.ticks.delete(f); }
  get busy() { return this.ticks.size; }
  add(g: THREE.BufferGeometry, m: THREE.Material, at?: THREE.Vector3) { const o = new THREE.Mesh(g, m); o.frustumCulled = false; if (m instanceof THREE.ShaderMaterial) o.renderOrder = 40; if (at) o.position.copy(at); this.scene.add(o); return o; }
  drop(o: THREE.Object3D, own = false) { this.scene.remove(o); o.traverse((c) => { if (c instanceof THREE.Mesh) { if (own) c.geometry.dispose(); if (c.material instanceof THREE.ShaderMaterial) c.material.dispose(); } }); }

  /** 冲击环。flat 贴地，否则朝向镜头 */
  async ring(at: THREE.Vector3, r: number, c: number, d = 0.5, o: { hi?: number; flat?: boolean; from?: number; bright?: number; tilt?: THREE.Vector3 } = {}) {
    const m = glowMat(K.ring, c, { hi: o.hi, bright: o.bright }), e = this.add(o.flat === false || o.tilt ? this.plane : this.flat, m, at); if (o.flat === false) { e.quaternion.copy(this.view.camera.quaternion); m.depthTest = false; } if (o.tilt) e.lookAt(at.clone().add(o.tilt));
    await tw(d, (k) => { e.scale.setScalar(lerp(o.from ?? 0.15, r, k)); m.uniforms.uK.value = k; }, ease.out); this.drop(e);
  }
  async pillar(at: THREE.Vector3, r: number, h: number, c: number, d = 0.8, o: { hi?: number; bright?: number } = {}) {
    const br = (o.bright ?? 1) * 0.95, m = glowMat(K.pillar, c, { hi: o.hi, bright: br, add: 0.35 }), e = this.add(this.tubeG, m, at), m2 = glowMat(K.pillar, o.hi ?? c, { hi: 0xffffff, bright: br, add: 0.6 }), e2 = this.add(this.tubeG, m2, at);
    await tw(d, (k) => { const g = ease.out(Math.min(1, k * 4)) * 0.76, w = r * (0.55 + g * 0.45 + k * 0.12); e.scale.set(w, h * g, w); e2.scale.set(w * 0.42, h * g * 1.15, w * 0.42); m.uniforms.uK.value = m2.uniforms.uK.value = smooth(0.35, 1, k); m2.uniforms.uA.value = 0.6; e.rotation.y = k * 1.4; e2.rotation.y = -k * 2; }, ease.lin); this.drop(e); this.drop(e2);
  }
  /** 刀光：以 at 为心、朝 dir 劈出的弧,roll 为倾角 */
  async slash(at: THREE.Vector3, dir: THREE.Vector3, r: number, c: number, o: { hi?: number; roll?: number; d?: number; arc?: number; wid?: number; bright?: number } = {}) {
    const arc = o.arc ?? 3.4, g = new THREE.RingGeometry(1 - (o.wid ?? 0.42), 1, 56, 1, -arc / 2, arc), u = g.attributes.uv, n = 57; for (let i = 0; i < u.count; i++) u.setXY(i, (i % n) / (n - 1), i < n ? 0 : 1);
    const m = glowMat(K.slash, c, { hi: o.hi, bright: o.bright ?? 1.8 }), e = this.add(g, m), z = dir.clone().normalize(), x = z.clone(), up = V(0, 1, 0), s = new THREE.Vector3().crossVectors(up, z).normalize();
    const nrm = up.clone().applyAxisAngle(z, o.roll ?? 0.5), y = new THREE.Vector3().crossVectors(nrm, x).normalize(); e.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y))); e.position.copy(at).addScaledVector(z, -r * 0.55).addScaledVector(s, 0);
    await tw(o.d ?? 0.34, (k) => { m.uniforms.uK.value = 0.12 + k * 0.98; e.scale.setScalar(r * (0.86 + k * 0.2)); m.uniforms.uA.value = 1 - smooth(0.62, 1, k); }, ease.out); this.drop(e, true);
  }
  /** 法阵：展开、旋转、收起。返回收起函数 */
  circle(at: THREE.Vector3, r: number, tex: THREE.Texture, c: number, o: { hi?: number; spin?: number; bright?: number; tilt?: THREE.Vector3; add?: number } = {}) {
    const m = glowMat(K.decal, c, { hi: o.hi, map: tex, bright: o.bright ?? 1.4, add: o.add ?? 0.6 }), e = this.add(o.tilt ? this.plane : this.flat, m, at); if (o.tilt) e.lookAt(at.clone().add(o.tilt)); let off = false;
    void tw(0.45, (k) => { m.uniforms.uK.value = k; e.scale.setScalar(r * (0.7 + 0.3 * k)); }, ease.out); const sp = o.spin ?? 0.8, end = this.every((dt) => { if (o.tilt) e.rotateZ(dt * sp); else e.rotation.y += dt * sp; });
    return Object.assign(async (d = 0.3) => { if (off) return; off = true; await tw(d, (k) => { m.uniforms.uA.value = 1 - k; e.scale.setScalar(r * (1 + k * 0.12)); }, ease.out); end(); this.drop(e); }, { mesh: e, mat: m });
  }
  /** 尾迹：跟随 get() 的带状光。返回结束函数 */
  ribbon(get: () => THREE.Vector3, w: number, c: number, o: { hi?: number; n?: number; bright?: number; add?: number } = {}) {
    const n = o.n ?? 26, g = new THREE.BufferGeometry(), p = new Float32Array(n * 6), u = new Float32Array(n * 4), id: number[] = []; for (let i = 0; i < n; i++) { u.set([1 - i / (n - 1), 0, 1 - i / (n - 1), 1], i * 4); if (i < n - 1) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const pa = new THREE.BufferAttribute(p, 3); pa.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', pa); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 6).fill(0.577), 3)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(id);
    const m = glowMat(K.ribbon, c, { hi: o.hi, bright: o.bright ?? 1.7, add: o.add }), e = this.add(g, m), first = get().clone(), h = Array.from({ length: n }, () => first.clone()), d = V(0, 0, 0), s = V(0, 0, 0), v = V(0, 0, 0); let live = true, fade = 1, acc = 0;
    this.every((dt) => {
      if (!live) { fade -= dt * 3.6; if (fade <= 0) { this.drop(e, true); return true; } } m.uniforms.uA.value = fade;
      acc += dt; if (acc > 1 / 90) { acc = 0; for (let i = n - 1; i > 0; i--) h[i].copy(h[i - 1]); } if (live) h[0].copy(get());
      for (let i = 0; i < n; i++) { d.copy(h[Math.max(0, i - 1)]).sub(h[Math.min(n - 1, i + 1)]); v.copy(this.camP).sub(h[i]); s.crossVectors(d, v); const L = s.length(); if (L > 1e-5) s.multiplyScalar((w * (1 - (i / n) * 0.7)) / L); else s.set(0, 0, 0); p.set([h[i].x + s.x, h[i].y + s.y, h[i].z + s.z, h[i].x - s.x, h[i].y - s.y, h[i].z - s.z], i * 6); } pa.needsUpdate = true;
    });
    return () => { live = false; };
  }
  /** 流动的管：水龙、音浪、光柱吐息。返回控制器 */
  flow(pts: THREE.Vector3[], radii: number[], c: number, o: { hi?: number; add?: number; bright?: number; seg?: number } = {}) { const g = tube(pts, radii, { seg: o.seg ?? 40, rad: 18 }), m = glowMat(K.flow, c, { hi: o.hi, add: o.add ?? 0.45, bright: o.bright ?? 1.3 }); m.uniforms.uK.value = 0; m.uniforms.uS.value = -0.2; const e = this.add(g, m); return { m, head: (k: number) => { m.uniforms.uK.value = k * 1.12; }, tail: (k: number) => { m.uniforms.uS.value = -0.2 + k * 1.35; }, end: () => this.drop(e, true) }; }
  orb(at: THREE.Vector3, r: number, c: number, o: { hi?: number; add?: number; bright?: number } = {}) { const m = glowMat(K.orb, c, { hi: o.hi, add: o.add ?? 0.5, bright: o.bright ?? 1.4, side: THREE.FrontSide }), e = this.add(this.sph, m, at); e.scale.setScalar(r); return Object.assign(e, { mat: m, end: () => this.drop(e) }); }
  vortex(at: THREE.Vector3, face: THREE.Vector3, r: number, c: number, hi: number) { const m = glowMat(K.vortex, c, { hi, add: 0.25, bright: 1.5 }), e = this.add(this.plane, m, at); e.lookAt(at.clone().add(face)); e.scale.setScalar(0.01); return { e, m, size: (k: number) => e.scale.setScalar(Math.max(0.01, k * r)), end: () => this.drop(e) }; }

  /** 生长的藤蔓：沿 pts 长出，带刺与叶 */
  vine(pts: THREE.Vector3[], r: number, c0: number, c1: number) {
    const cv = new THREE.CatmullRomCurve3(pts), g = tint(tube(pts, [r, r * 0.92, r * 0.75, r * 0.5, r * 0.12], { seg: 60, rad: 9 }), c0, c1), leaves: THREE.BufferGeometry[] = [g], n = Math.round(cv.getLength() * 3.2);
    for (let i = 1; i < n; i++) { const t = i / n, q = cv.getPoint(t), a = i * 2.4, L = r * (1.35 + (i % 3) * 0.5) * (1 - t * 0.4), f = new THREE.SphereGeometry(1, 6, 4).scale(L * 0.42, L * 0.06, L).translate(0, 0, L).rotateX(-0.5).rotateY(a).translate(q.x, q.y, q.z), u = f.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, 2, t); leaves.push(tint(f, i % 2 ? 0x8fb673 : 0x6f9c60, 0xc6d99a)); }
    const grow = { value: 0 }, m = growMat(grow), e = this.add(merge(leaves), m); e.castShadow = true;
    return { grow: (k: number) => { grow.value = k; }, end: async (d = 0.35) => { await tw(d, (k) => { grow.value = 1 - k; }, ease.in); this.drop(e, true); m.dispose(); }, tip: () => cv.getPoint(clamp(grow.value)), curve: cv };
  }
  private spikes: Partial<Record<'bamboo' | 'metal' | 'rock' | 'ice', THREE.BufferGeometry>> = {};
  private spikeGeo(kind: 'bamboo' | 'metal' | 'rock' | 'ice') {
    let gs: THREE.BufferGeometry[]; const h = 1, r = 0.12;
    if (kind === 'bamboo') { gs = []; const n = 5; for (let i = 0; i < n; i++) { const a = r * (1 - i * 0.14), L = h / n; gs.push(tint(i === n - 1 ? new THREE.ConeGeometry(a, L * 1.5, 10).translate(0, L * (i + 0.75), 0) : new THREE.CylinderGeometry(a * 0.94, a, L * 0.94, 10).translate(0, L * (i + 0.5), 0), 0x7da05c, 0xb9cf86), tint(new THREE.CylinderGeometry(a * 1.1, a * 1.1, L * 0.07, 10).translate(0, L * i, 0), 0xe0e4b0)); if (i > 1) for (const s of [-1, 1]) gs.push(tint(new THREE.SphereGeometry(1, 6, 4).scale(h * 0.03, h * 0.006, h * 0.11).translate(0, 0, h * 0.12).rotateX(-0.35).rotateY(s * 1.4 + i).translate(0, L * i, 0), 0x86ab66)); } }
    else if (kind === 'metal') gs = [tint(new THREE.ConeGeometry(r, h, 4).scale(1, 1, 0.42).translate(0, h / 2, 0), 0xa08048, 0xfaeec4), tint(new THREE.ConeGeometry(r * 0.6, h * 0.55, 4).scale(1, 1, 0.45).rotateZ(-0.42).translate(r * 0.9, h * 0.24, 0), 0x94743f, 0xe8d08c)];
    else if (kind === 'ice') gs = [tint(new THREE.ConeGeometry(r, h, 6).translate(0, h / 2, 0), 0x4f93b8, 0xeafcff), tint(new THREE.ConeGeometry(r * 0.6, h * 0.6, 6).rotateZ(-0.36).translate(r * 0.8, h * 0.26, 0), 0x4f93b8, 0xd8f4ff), tint(new THREE.ConeGeometry(r * 0.5, h * 0.42, 6).rotateX(0.4).translate(0, h * 0.18, r * 0.8), 0x4f93b8, 0xd8f4ff)];
    else gs = [tint(new THREE.ConeGeometry(r, h, 5).translate(0, h / 2, 0), 0x6d6a60, 0xc2baa2), tint(new THREE.ConeGeometry(r * 0.7, h * 0.55, 5).rotateZ(0.3).translate(-r * 0.7, h * 0.24, 0), 0x625f56, 0xb0a890)];
    return merge(gs);
  }
  /** 破土而出的尖刺或竹笋。几何共用，靠缩放变化 */
  spike(at: THREE.Vector3, h: number, r: number, kind: 'bamboo' | 'metal' | 'rock' | 'ice', lean = 0, yaw = Math.random() * 6.28) {
    const e = this.add((this.spikes[kind] ??= this.spikeGeo(kind)), kind === 'metal' || kind === 'ice' ? this.solidGlow : this.solid, at), w = r / 0.12; e.castShadow = true; e.rotation.set(0, yaw, 0); e.rotateZ(lean); e.scale.set(w, 0.001, w);
    return { e, up: (d = 0.18) => tw(d, (k) => { const q = w * (0.6 + 0.4 * k); e.scale.set(q, Math.max(0.001, k * h), q); }, ease.over), end: async (d = 0.4) => { const y = e.position.y; await tw(d, (k) => { e.position.y = y - k * h * 1.1; }, ease.in); this.drop(e); } };
  }
  /** 贴地印痕：龟裂、焦痕、水渍，缓缓淡去 */
  scar(at: THREE.Vector3, r: number, tex: THREE.Texture, c: number, o: { hi?: number; add?: number; bright?: number; hold?: number; fade?: number } = {}) {
    const m = glowMat(K.decal, c, { hi: o.hi ?? c, map: tex, add: o.add ?? 0, bright: o.bright ?? 1 }), e = this.add(this.flat, m, at.clone().add(V(0, 0.05 + Math.random() * 0.02, 0))); e.renderOrder = 6; e.rotation.y = Math.random() * 6.28; e.scale.setScalar(r); void tw(0.16, (k) => { m.uniforms.uK.value = k; }, ease.out); void wait(o.hold ?? 0.9).then(() => tw(o.fade ?? 0.8, (k) => { m.uniforms.uA.value = 1 - k; })).then(() => this.drop(e));
  }
  /** 预警朱砂痕。w：长条为宽，扇形为张角 */
  mark(k: 'circle' | 'line' | 'cone', r: number, w: number, c: number, faint = false) {
    const m = glowMat(K.mark, c, { bright: 1.25, add: 0.3 }), g = k === 'line' ? this.strip : this.flat, e = this.add(g, m); e.renderOrder = 8; m.uniforms.uS.value = k === 'circle' ? 0 : k === 'line' ? 1 : 2; m.uniforms.uA.value = faint ? 0.4 : 0.9;
    if (k === 'line') { e.scale.set(w, 1, r); m.uniforms.uH.value.setRGB(0, r / 2, w / 2); } else { e.scale.set(r, 1, r); if (k === 'cone') m.uniforms.uH.value.setRGB(0, 0, w / 2); }
    return { e, m, end: () => this.drop(e) };
  }
  private strip = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, 0, 0.5);

  /** 游龙：头随 path(k)，身躯依次相随。k 可超过 1，龙身便尽数穿出 */
  serpent(path: (k: number) => THREE.Vector3, r: number, len: number, c: number, o: { hi?: number; n?: number; head?: boolean; bright?: number; wob?: number } = {}) {
    const n = o.n ?? 38, R = 9, g = new THREE.BufferGeometry(), p = new Float32Array((n + 1) * (R + 1) * 3), nn = new Float32Array(p.length), u = new Float32Array((n + 1) * (R + 1) * 2), id: number[] = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= R; j++) { const q = i * (R + 1) + j; u.set([(j / R) * 2, (i / n) * 2.4], q * 2); if (i < n && j < R) id.push(q, q + 1, q + R + 1, q + 1, q + R + 2, q + R + 1); }
    const pa = new THREE.BufferAttribute(p, 3), na = new THREE.BufferAttribute(nn, 3); pa.setUsage(THREE.DynamicDrawUsage); na.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setIndex(id);
    const m = glowMat(K.flow, c, { hi: o.hi, add: 0.4, bright: o.bright ?? 1.35 }), e = this.add(g, m); m.uniforms.uK.value = 9; m.uniforms.uS.value = -9; const hm = glowMat(K.orb, c, { hi: o.hi, add: 0.25, bright: (o.bright ?? 1.35) * 1.05, side: THREE.DoubleSide }), hd = o.head === false ? null : this.add((this.dragonG ??= dragonHead()), hm); if (hd) hd.scale.setScalar(0.01);
    const P = V(0, 0, 0), T = V(0, 0, 0), S = V(0, 0, 0), U = V(0, 0, 0), seed = Math.random() * 9;
    const at = (k: number) => path(Math.max(0, Math.min(1, k)));
    return {
      head: hd, m, hm, move: (k: number, t = k * 6) => {
        for (let i = 0; i <= n; i++) { const q = k - (i / n) * len, on = q > 0.002 && q < 1.0; P.copy(at(q)); T.copy(at(q + 0.012)).sub(at(q - 0.012)); if (T.lengthSq() < 1e-8) T.set(0, 1, 0); T.normalize(); S.crossVectors(Math.abs(T.y) > 0.95 ? V(1, 0, 0) : Y0, T).normalize(); U.crossVectors(T, S); const f = i / n, w = on ? r * (0.72 + 0.42 * Math.sin(Math.min(1, f * 2.6) * 1.57)) * (1 - f ** 1.6) * smooth(0, 0.05, q) : 0, wob = Math.sin(f * 11 - t * 5 + seed) * r * (o.wob ?? 0.9) * f; P.addScaledVector(S, wob);
          for (let j = 0; j <= R; j++) { const a = (j / R) * 6.28319, cx = Math.cos(a), sy = Math.sin(a), z = (i * (R + 1) + j) * 3, fin = 1 + 0.55 * Math.max(0, sy) ** 12; nn[z] = S.x * cx + U.x * sy; nn[z + 1] = S.y * cx + U.y * sy; nn[z + 2] = S.z * cx + U.z * sy; p[z] = P.x + nn[z] * w * fin; p[z + 1] = P.y + nn[z + 1] * w * fin; p[z + 2] = P.z + nn[z + 2] * w * fin; } }
        pa.needsUpdate = na.needsUpdate = true; if (hd) { const a = at(Math.min(k, 1)); hd.position.copy(a); T.copy(at(Math.min(k, 1) + 0.0)).sub(at(Math.min(k, 1) - 0.02)); if (T.lengthSq() > 1e-8) hd.lookAt(a.clone().add(T)); hd.scale.setScalar(k > 1.0 ? Math.max(0.01, r * 2.1 * (1 - (k - 1) * 9)) : r * 2.1 * smooth(0, 0.06, k)); }
      }, fade: (a: number) => { m.uniforms.uA.value = hm.uniforms.uA.value = a; }, end: () => { this.drop(e, true); if (hd) this.drop(hd); else hm.dispose(); },
    };
  }
  private dragonG: THREE.BufferGeometry | null = null;
  /** 浪墙：卷曲的水面，沿 dir 推进 */
  wall(w: number, h: number, c: number, hi: number) {
    const nx = 36, ny = 14, p: number[] = [], u: number[] = [], id: number[] = []; for (let i = 0; i <= nx; i++) { const x = i / nx - 0.5, ed = (1 - (2 * Math.abs(x)) ** 5) * (0.86 + 0.14 * Math.sin(i * 1.3) * Math.sin(i * 0.47 + 1)); for (let j = 0; j <= ny; j++) { const t = j / ny, a = t * 2.5, z = -Math.cos(a * 0.75) * 0.55 + t * t * 0.75 - x * x * 2.6; p.push(x * w, Math.sin(Math.min(1.57, a * 0.72)) * h * (0.25 + 0.75 * ed) * (t > 0.8 ? 1 - (t - 0.8) * 0.9 : 1), z * h * 0.55); u.push(i / nx, t); if (i < nx && j < ny) { const q = i * (ny + 1) + j; id.push(q, q + ny + 1, q + 1, q + 1, q + ny + 1, q + ny + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(id); g.computeVertexNormals(); const m = glowMat(K.wave, c, { hi, add: 0.15, bright: 1.15 }), e = this.add(g, m); return { e, m, end: () => this.drop(e, true) };
  }
  mesh(gs: THREE.BufferGeometry[], glow = false) { const e = this.add(merge(gs), glow ? this.solidGlow : this.solid); e.castShadow = true; return e; }

  // ---------- 常用粒子组合 ----------
  sparks(at: THREE.Vector3, n: number, c: number, sp = 7, o: { up?: number; hi?: number; size?: number } = {}) { this.fx.emit(n, { tex: P.streak, at, vel: burst([sp * 0.35, sp], o.up ?? 1), life: [0.22, 0.55], size: [0.09 * (o.size ?? 1), 0.2 * (o.size ?? 1)], stretch: 0.42, col: o.hi ?? c, col1: c, bright: 1.9, add: 1, grav: 7, drag: 2.4 }); }
  dust(at: THREE.Vector3, n: number, r = 0.6, c = 0xcabd9c, sp = 2.4) { this.fx.emit(n, { tex: P.smoke, at: spread(at, r, 0.1), vel: () => { const a = Math.random() * 6.283, s = rnd(sp * 0.3, sp); return V(Math.cos(a) * s, rnd(0.2, 1), Math.sin(a) * s); }, life: [0.5, 1.2], size: [0.3, 0.65], grow: 2.2, col: c, alpha: 0.32, drag: 2.6 }); }
  chunks(at: THREE.Vector3, n: number, c: number, sp = 5, size = 0.16) { this.fx.emit(n, { tex: P.shard, at: spread(at, 0.3, 0.2), vel: () => V(rnd(sp * 0.7), rnd(sp * 0.5, sp * 1.15), rnd(sp * 0.7)), life: [0.7, 1.4], size: [size * 0.5, size * 1.2], col: c, grav: 13, spin: 9, floor: at.y + 0.04 }); }
  glints(at: THREE.Vector3, n: number, c: number, r = 0.8, up = 0.8) { this.fx.emit(n, { tex: P.glint, at: spread(at, r, r), vel: () => V(rnd(0.3), rnd(up * 0.4, up), rnd(0.3)), life: [0.4, 1], size: [0.12, 0.34], col: c, bright: 1.8, add: 1, spin: 2, delay: [0, 0.25] }); }
  /** 聚气：光点自四周收向一点 */
  gather(to: THREE.Vector3, n: number, c: number, r = 2.2, d = 0.6, tex: number = P.dot) { this.fx.emit(n, { tex, at: () => { const a = Math.random() * 6.283, b = rnd(0.9); return V(to.x + Math.cos(a) * r * Math.cos(b), to.y + Math.sin(b) * r * 0.8, to.z + Math.sin(a) * r * Math.cos(b)); }, life: [d * 0.7, d * 1.3], size: [0.1, 0.24], col: c, bright: 1.6, add: 0.9, pull: { to, k: 26 / d }, delay: [0, d * 0.7], drag: 1.5, stretch: tex === P.streak ? 0.4 : 0 }); }
  /** 命中通用反馈：闪光、冲击环、火花、镜头震动与技能光 */
  impact(at: THREE.Vector3, el: El, k = 1) {
    const h = HUE[el]; this.view.glow(at, h.c, 12 * Math.min(k, 1.5)); this.view.shake(0.13 * k); this.view.wave(at, 0.55 * k); void this.ring(at, 2.1 * k, h.c, 0.38, { hi: h.hi, flat: false }); this.sparks(at, Math.round(16 * k), h.c, 7 + k * 2, { hi: h.hi });
    this.fx.emit(1, { tex: P.dot, at, life: [0.16, 0.2], size: [1.25 * Math.min(k, 1.5), 1.25 * Math.min(k, 1.5)], grow: 1.5, col: h.hi, bright: 1.4, add: 0.9 }); this.fx.emit(Math.round(3 * k), { tex: P.glint, at: spread(at, 0.4 * k, 0.4), life: [0.16, 0.34], size: [0.7 * k, 1.5 * k], col: h.hi, bright: 2, add: 1, spin: 3 });
  }
  /** 预热：各材质与几何先画一帧，避免战斗首击卡顿 */
  warm(at: THREE.Vector3) {
    const all: THREE.Object3D[] = Object.values(K).map((k) => { const e = this.add(this.plane, glowMat(k, 0xffffff, { map: this.tex.feng }), at); e.scale.setScalar(0.01); return e; });
    // 双面、单面各留一份不销毁，着色器程序便常驻
    const keep = [THREE.DoubleSide, THREE.FrontSide].map((side) => { const e = this.add(this.plane, glowMat(K.orb, 0xffffff, { side }), at); e.scale.setScalar(0.01); return e; });
    for (const t of [this.tex.arena, this.tex.fu, this.tex.crack, this.tex.blot, ...this.tex.qi, ...this.tex.glyph]) { const e = this.add(this.plane, glowMat(K.decal, 0xffffff, { map: t }), at); e.scale.setScalar(0.01); all.push(e); }
    const g = tint(new THREE.SphereGeometry(0.01, 6, 4), 0xffffff); for (const m of [this.solid, this.solidGlow, growMat({ value: 0.5 })]) all.push(this.add(g, m, at)); return () => { all.forEach((o) => this.drop(o)); keep.forEach((o) => this.scene.remove(o)); };
  }
}
