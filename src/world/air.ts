import * as THREE from 'three';
import { G, GLSL_NOISE } from '../render/shared';
import { canvasTex, tint } from '../render/geo';
import { clamp, rng } from '../core/noise';
import type { Bag } from './kit';
import type { Look, Weather } from './looks';
import { SHAFT, keep } from './mats';
import type { Site } from './site';

/** 天空、云海、山岚、天气。全部常驻，换场景只改参数 */
const C = (v = 0) => ({ value: new THREE.Color(v) }), N = (v = 0) => ({ value: v });
const S = { uHor: C(), uMid: C(), uTop: C(), uGl: C(), uGlK: N(), uDisc: C(), uDiscK: N(), uClA: C(), uClB: C(), uClK: N(), uCir: C(), uCirK: N(), uStar: N(), uMoon: N(), uAur: N(), uGal: N(), uShaft: N(), uMet: N(), uSoft: N() };
const SKY = keep(new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, uniforms: { ...G, ...S },
  // 深度压到最远并在不透明物体之后绘制：被山树挡住的天空不再计算云层
  vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww; }',
  fragmentShader: /* glsl */ `
    ${GLSL_NOISE}
    uniform float uMist,uDusk; uniform vec3 uFogC; uniform vec3 uHor,uMid,uTop,uGl,uDisc,uClA,uClB,uCir; uniform float uGlK,uDiscK,uClK,uCirK,uStar,uMoon,uAur,uGal,uShaft,uMet; varying vec3 vD;
    float puff(vec2 p){ float s=0.,a=.56; for(int i=0;i<4;i++){ s+=a*(1.-worley(p)); p=p*2.1+3.7; a*=.46; } return s; }
    float cum(vec2 p,float el){ float cov=vn2(p*.42+vec2(4.,1.)); return puff(p)+cov*.8-.90-(1.-uClK)*.35-smoothstep(.16,.60,el)*.55-smoothstep(.05,.0,el)*.3; }
    void main(){
      vec3 d=normalize(vD); float el=d.y, an=atan(d.x,-d.z);
      vec3 c=mix(uHor,uMid,smoothstep(-.02,.34,el)); c=mix(c,uTop,smoothstep(.22,.9,el));
      float sd=max(dot(d,uSun),0.); c+=uGl*(pow(sd,5.)*.35+pow(sd,24.)*.5)*uGlK;
      if(uGal>0.){ // 星河
        vec3 ax=normalize(vec3(.55,.62,.32)); float b=dot(d,ax), w=exp(-b*b*9.); vec2 q=vec2(dot(d,normalize(cross(ax,vec3(0.,1.,0.)))),d.y)*3.4; float n=fbm2(q+vec2(uTime*.003,0.)), n2=fbm2(q*2.3+9.);
        c+=uGal*w*(mix(vec3(.10,.05,.26),vec3(.30,.20,.46),n)*smoothstep(.30,.8,n)*1.5+vec3(.75,.62,.72)*pow(n*n2*2.3,3.)*.75)*smoothstep(-.12,.2,el); c*=1.-uGal*w*.55*smoothstep(.5,.72,n2); }
      float sk=max(uStar,uDusk*.5*step(uShaft,.01)); if(sk>0.){ vec2 st=floor(d.xz/(abs(d.y)+.35)*110.); float star=step(.9965-.003*uGal,h21(st))*h21(st+3.); c+=sk*star*smoothstep(.03,.3,el)*(.65+.35*sin(uTime*2.+h21(st)*40.)); }
      if(uDiscK>0.){ float red=step(.95,uDiscK), o=acos(clamp(dot(d,mix(uSun,normalize(vec3(-.42,.30,-.86)),red)),-1.,1.))+red*(vn2(d.xy*60.)-.5)*.004, r=mix(.05,.072,red); c=mix(c,uDisc*mix(1.25,1.,red),smoothstep(r+.0035,r,o)*mix(1.,.93,red)); }
      if(uMoon>0.){ vec3 md=normalize(vec3(.25,.42,-.85)); float mo=dot(d,md); c=mix(c,vec3(1.05,1.08,1.)*(.82+.18*vn2(d.xy*60.)),smoothstep(.9972,.9977,mo)*uMoon); c+=uMoon*vec3(.2,.35,.6)*pow(max(mo,0.),60.)*.55; }
      if(uAur>0.){ // 极光：三层垂幕
        for(int i=0;i<3;i++){ float fi=float(i), a=an*(1.6+fi*.5)+fi*1.9, wv=.30+.10*fi+.07*sin(a*1.7+uTime*.12+fi)+.05*sin(a*3.9-uTime*.2)+.03*vn2(vec2(a*4.,uTime*.1)); float ray=.45+.55*vn2(vec2(a*15.+fi*7.,uTime*.35)), h=(el-wv)*(4.2-fi*.5); float k=smoothstep(-.03,.04,h)*exp(-max(h,0.)*2.3)*ray*smoothstep(2.9,1.6,abs(an)); c+=mix(vec3(.10,.95,.58),vec3(.42,.28,.95),clamp(h*1.25,0.,1.))*k*(.50-.11*fi)*uAur; } }
      if(uMet>0.) for(int i=0;i<3;i++){ // 流星
        float fi=float(i), T=uTime*.19+fi*.37, id=floor(T), f=fract(T); vec2 o=vec2(h21(vec2(id,fi))*2.4-1.2,.38+h21(vec2(fi,id))*.4), v=normalize(vec2(-.8,-.42)), q=vec2(an,el)-o-v*f*1.5; float l=dot(q,-v), w=abs(dot(q,vec2(v.y,-v.x))); c+=vec3(.9,.9,1.2)*smoothstep(.006,.0,w)*smoothstep(.34,.0,l)*step(0.,l)*smoothstep(0.,.08,f)*smoothstep(.55,.3,f)*uMet*1.4; }
      vec2 wp=d.xz/(el+.22)*1.4; if(uCirK>0.){ float wi=fbm2(vec2(wp.x*.7+wp.y*.5+uTime*.004,wp.y*2.2)); wi=smoothstep(.50,.86,wi)*smoothstep(.12,.42,el); c=mix(c,uCir,wi*uCirK); }
      if(uClK>0.){ // 积云：团块随高度收束，朝阳面提亮
        float sm=.5*smoothstep(2.6,3.14159,abs(an)); vec2 p=vec2(an*3.1+uTime*.004,el*7.2), lo=vec2(uSun.x>0.?.10:-.10,.16);
        float dn=cum(p,el), dl=cum(p+lo,el);
        if(sm>0.){ vec2 q=p-vec2(sign(an)*6.28319*3.1,0.); dn=mix(dn,cum(q,el),sm); dl=mix(dl,cum(q+lo,el),sm); } // 正南接缝：两侧云形交叉过渡
        float a=smoothstep(.0,.12,dn), lit=clamp(.62+(dn-dl)*2.4+el*.9,0.,1.); c=mix(c,mix(uClA,uClB,lit),a*smoothstep(-.02,.05,el)*min(1.,uClK*1.6)); }
      if(uShaft>0.){ // 水下天光：自水面垂下的光束
        float r=0.; for(int i=0;i<2;i++){ float fi=float(i); r+=pow(vn2(vec2(an*(5.+fi*6.)+uTime*(.05+fi*.04),fi*7.)),2.6); } c+=vec3(.25,.7,.78)*r*smoothstep(-.05,.95,el)*uShaft*1.1; c+=vec3(.35,.85,.85)*pow(max(el,0.),3.)*uShaft*(.7+.3*worley(d.xz/(el+.1)*2.2+uTime*.1)); }
      c=mix(c,vec3(.004,.008,.020)+dot(c,vec3(.33))*vec3(.05,.07,.12),uDusk*.94);
      c=mix(c,uFogC,uMist*mix(.96,.55,smoothstep(.1,.7,el)));
      gl_FragColor=vec4(c,1.);
    }`,
}));

/** 云海：脚下翻涌的白浪 */
const Q = { uA: C(), uB: C() };
const SEA = keep(new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { ...G, ...Q },
  vertexShader: /* glsl */ `${GLSL_NOISE} varying vec3 vP; varying float vH; void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; float h=fbm2(p.xz*.045+vec2(uTime*.012,0.)); vH=h; p.y+=(h-.5)*7.; vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader: /* glsl */ `${GLSL_NOISE} uniform vec3 uA,uB; uniform float uMist,uDusk; uniform vec3 uFogC; varying vec3 vP; varying float vH;
    void main(){ vec2 p=vP.xz*.09+vec2(uTime*.02,uTime*.006); float n=fbm2(p), n2=fbm2(p+uSun.xz*.35), l=clamp(.5+(n-n2)*2.6+(vH-.5)*1.5,0.,1.); vec3 c=mix(uA,uB,l); c=mix(c,vec3(.006,.011,.024)+dot(c,vec3(.33))*vec3(.06,.08,.13),uDusk*.92); float d=length(vP.xz-cameraPosition.xz); c=mix(c,uFogC,smoothstep(60.,190.,d)*.85); c=mix(c,uFogC,uMist*.7); float a=smoothstep(.0,.35,n+vH-.45)*.35+.62; gl_FragColor=vec4(c,a*smoothstep(235.,170.,d)); }`,
}));

const SHAPES = { petal: 0, leaf: 1, maple: 2, flake: 3, mote: 4, bubble: 5, ink: 6 };
/** 一层天气：绕主角循环的面片，形状在片元里裁出 */
class Layer {
  mesh: THREE.Mesh; u = { uA: C(), uB: C(), uSize: N(), uFall: N(), uWind: N(), uSway: N(), uShape: N(), uDim: N(1) };
  constructor(scene: THREE.Object3D, solid: boolean, seed: number) {
    const n = 240, r = rng(seed), g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(n * 4).map(() => r()), 4)); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: !solid, depthWrite: solid, blending: solid ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: { ...G, ...this.u },
      vertexShader: /* glsl */ `
        ${GLSL_NOISE}
        attribute vec4 aS; uniform float uSize,uFall,uWind,uSway,uShape; varying vec2 vU; varying float vK, vF;
        void main(){
          vec3 B=vec3(44.,13.,44.); float t=uTime;
          vec3 p=aS.xyz*B+vec3(t*uWind*(.7+aS.w*.5)+sin(t*.8+aS.x*20.)*uSway,-t*uFall*(.8+aS.w*.6)+sin(t*.6+aS.y*30.)*uSway*.25,-t*uWind*.35+cos(t*.7+aS.z*20.)*uSway*.8);
          vec3 off=vec3(22.,0.,30.), me=uPlayer*vec3(1.,1.,1.); me.y=floor(me.y/2.)*2.; p=mod(p-me+off,B)-off+me; p.y+=.2-smoothstep(1.,0.,0.);
          vU=uv*2.-1.; vK=aS.w; float s=uSize*(.6+aS.x*.8);
          if(uShape>2.5&&uShape<5.5){ vec4 mv=viewMatrix*vec4(p,1.); mv.xy+=position.xy*2.*s; gl_Position=projectionMatrix*mv; float y=p.y-me.y; vF=(uShape>3.5?.55+.45*sin(t*(1.+aS.y*2.)+aS.z*40.):1.)*smoothstep(0.,1.2,y)*smoothstep(13.,10.,y)*smoothstep(1.2,3.5,-mv.z); }
          else { float a=t*(1.2+aS.w*2.)+aS.x*30., b=t*1.7+aS.y*30.; vec3 q=vec3(position.xy*2.*s,0.); q=vec3(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a),0.); q=vec3(q.x,q.y*cos(b),q.y*sin(b)); gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.); vF=1.; }
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA,uB; uniform float uShape,uDim; varying vec2 vU; varying float vK, vF;
        void main(){ vec2 p=vU; float r=length(p), a=1.; vec3 c=mix(uA,uB,vK);
          if(uShape<.5){ if(length(p*vec2(1.,1.5))>1.) discard; }
          else if(uShape<1.5){ if(abs(p.x)>.26*(1.-p.y*p.y)) discard; }
          else if(uShape<2.5){ float an=atan(p.x,p.y); if(r>.42+.5*pow(abs(cos(an*2.5)),1.6)*step(-.75,p.y)) discard; }
          else if(uShape<3.5){ a=smoothstep(1.,.35,r); }
          else if(uShape<4.5){ a=pow(max(0.,1.-r),2.2)*1.5+smoothstep(.22,.1,r); }
          else if(uShape<5.5){ a=smoothstep(1.,.9,r)*(smoothstep(.62,.95,r)*.8+.10)+smoothstep(.24,.1,length(p-vec2(-.35,.4)))*.8; }
          else { if(r>.5+.35*sin(atan(p.x,p.y)*3.+vK*20.)*vK) discard; }
          gl_FragColor=vec4(c*uDim,a*vF); }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; scene.add(this.mesh);
  }
  set(w: Weather | null, dim: number) { this.mesh.visible = !!w; if (!w) return; const u = this.u; (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = w.n; u.uA.value.set(w.a); u.uB.value.set(w.b); u.uSize.value = w.size; u.uFall.value = w.fall; u.uWind.value = w.wind; u.uSway.value = w.sway; u.uShape.value = SHAPES[w.shape]; u.uDim.value = w.glow ? 0.6 + w.glow : dim; }
}
const DUSK = new THREE.Color(0x26344c);
const isSoft = (w: Weather) => w.shape === 'flake' || w.shape === 'mote' || w.shape === 'bubble';

export class Air {
  private solid: Layer; private soft: Layer[]; private snow: Layer; private sea: THREE.Mesh; private mists: THREE.Sprite[] = []; private mc = new THREE.Color(); private mk = 0.5; private dim = 1;
  constructor(scene: THREE.Object3D) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), SKY); dome.renderOrder = 100; dome.frustumCulled = false; scene.add(dome);
    this.sea = new THREE.Mesh(new THREE.RingGeometry(0.5, 240, 72, 44).rotateX(-Math.PI / 2), SEA); this.sea.position.y = -7.5; this.sea.frustumCulled = false; this.sea.renderOrder = 1; scene.add(this.sea);
    this.solid = new Layer(scene, true, 77); this.soft = [new Layer(scene, false, 78), new Layer(scene, false, 79)]; this.snow = new Layer(scene, false, 80); (this.snow.mesh.material as THREE.ShaderMaterial).blending = THREE.NormalBlending;
    const tex = canvasTex(256, 128, (c) => { const r = rng(3); for (let i = 0; i < 26; i++) { const x = 50 + r() * 156, y = 64 + (r() - 0.5) * 34, R = 18 + r() * 30 * (1 - Math.abs(x - 128) / 150), g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 128); } });
    const r = rng(12); for (let i = 0; i < 44; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false })), a = i * 2.39996 + r() * 0.6, d = r(), w = 34 + r() * 36; s.scale.set(w, w * 0.3, 1); s.userData = { x: 0, a, d, h: r(), v: 0.25 + r() * 0.5, ph: r() * 9, o: 0.5 + r() * 0.35 }; scene.add(s); this.mists.push(s); }
  }
  set(L: Look, s: Site) {
    const p = L.pal, k = p.sky; S.uHor.value.set(k.hor); S.uMid.value.set(k.mid); S.uTop.value.set(k.top); S.uGl.value.set(k.glow[0]); S.uGlK.value = k.glow[1]; S.uDisc.value.set(k.disc?.[0] ?? 0); S.uDiscK.value = k.disc?.[1] ?? 0; S.uClA.value.set(k.cloud[0]); S.uClB.value.set(k.cloud[1]); S.uClK.value = k.cloud[2]; S.uCir.value.set(k.cirrus[0]); S.uCirK.value = k.cirrus[1];
    S.uStar.value = k.star ?? 0; S.uMoon.value = k.moon ?? 0; S.uAur.value = k.aur ?? 0; S.uGal.value = k.gal ?? 0; S.uShaft.value = k.shaft ?? 0; S.uMet.value = k.met ?? 0;
    const deep = s.relief.fall; this.sea.visible = deep && !!p.sea; if (p.sea) { Q.uA.value.set(p.sea[0]); Q.uB.value.set(p.sea[1]); }
    const dim = (this.dim = 1 - p.night * 0.55), hard = L.weather.find((w) => !isSoft(w)) ?? null, glow = L.weather.filter((w) => w.glow), snow = L.weather.find((w) => w.shape === 'flake') ?? null; this.solid.set(hard, dim); this.soft[0].set(glow[0] ?? null, 1); this.soft[1].set(glow[1] ?? null, 1); this.snow.set(snow, dim);
    // 山岚的颜色：雾色提亮；高低随场景
    this.mc.set(p.fog[0]).lerp(new THREE.Color(k.cloud[2] ? k.cloud[1] : p.fog[0]), 0.55).multiplyScalar(p.night > 0.5 ? 0.8 : 1.12); this.mk = 1 - p.night * 0.4; const n = L.mistN ?? 24; this.mists.forEach((m, i) => { const u = m.userData, R = s.half + (deep ? 2 : 10) + u.d * 40; m.visible = i < n; u.x = Math.cos(u.a) * R; m.position.set(u.x, deep ? -5 + u.h * 14 : 11 + u.h * 16, Math.sin(u.a) * R); });
  }
  tick(t: number, cam: THREE.Vector3) {
    this.sea.position.x = cam.x; this.sea.position.z = cam.z; const d = G.uDusk.value; this.solid.u.uDim.value = this.dim * (1 - 0.6 * d); this.snow.u.uDim.value = this.dim * (1 - 0.6 * d); for (const s of this.mists) if (s.visible) { s.position.x = s.userData.x + Math.sin(t * 0.04 * s.userData.v + s.userData.ph) * 9; s.material.color.copy(this.mc).lerp(DUSK, d * 0.93); s.material.opacity = s.userData.o * this.mk * (1 - G.uMist.value) * clamp((Math.hypot(s.position.x - cam.x, s.position.z - cam.z) - 34) / 26); } }
}
/** 林隙斜光 */
export function shafts(b: Bag, s: Site) {
  const r = rng(s.seed + 5), d = G.uSun.value; for (const F of s.camps) for (let i = 0; i < 6; i++) { b.at(F.x, 0, F.z); const a = r() * 6.283, R = F.r * (0.3 + r() * 1.1), x = Math.cos(a) * R, z = -4 + Math.sin(a) * R, w = 0.7 + r() * 1.5, H = 17, g = new THREE.PlaneGeometry(w, H, 1, 6), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) + H / 2; p.setXYZ(k, x + p.getX(k) + (d.x / d.y) * y, y + 1, z + (d.z / d.y) * y); } b.add(SHAFT, tint(g, 0xfff4d0)); }
}
