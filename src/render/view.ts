import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { G, MSAA, TOUCH } from './shared';
import { clamp, lerp } from '../core/noise';

/** 触屏设备：屏幕密、像素小，细碎的枝叶栏杆最容易闪，宁可少几帧也不把分辨率降得太低 */
const FULL = TOUCH ? 2 : 1.5, FLOOR = TOUCH ? 1.25 : 0.85, SLOW = TOUCH ? 27 : 21;
import { eyeH, terrainH } from '../world/layout';
import type { Pal } from '../world/looks';

/** 压暗时天地趋近的深蓝黑 */
const DEEP = new THREE.Color(0x0b1424);
const mix = (a: number, b: number, t: number, out: THREE.Color) => out.set(a).lerp(new THREE.Color(b), t);

/** 渲染器、光照、昼夜、后期与镜头。 */
export class View {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(44, 1, 0.25, 400);
  sun = new THREE.DirectionalLight(0xffffff, 1); hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1); fog = new THREE.Fog(0xffffff, 30, 170);
  /** 技能光：常驻一盏，避免临时加灯引起着色器重编译 */
  flashLight = new THREE.PointLight(0xffffff, 0, 16, 1.4);
  composer: EffectComposer; bloom: UnrealBloomPass; grade: ShaderPass;
  night = 0; nightTo = 0; mist = 0; mistTo = 0; ratio: number; lockRatio = false; frame = 0;
  // 镜头
  yaw = 0; pitch = 0.3; dist = 18; look = new THREE.Vector3(); private shakeA = 0; private lead = new THREE.Vector3();
  /** 战斗导演镜头；非空时接管 */
  shot: { p: THREE.Vector3; l: THREE.Vector3; fov: number; k: number } | null = null;
  private cp = new THREE.Vector3(); private cl = new THREE.Vector3(); private fov = 44; private blend = 0; private rise = 0;
  debugCam: { p: [number, number, number]; l: [number, number, number] } | null = null;

  constructor(canvas: HTMLCanvasElement) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, powerPreference: 'high-performance' }));
    this.ratio = Math.min(devicePixelRatio, FULL); r.setPixelRatio(this.ratio); r.shadowMap.enabled = true; r.toneMapping = THREE.NeutralToneMapping;
    const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.autoUpdate = false; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.05;
    Object.assign(s.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 130 });
    this.scene.fog = this.fog; this.scene.add(this.hemi, s, s.target, this.flashLight);
    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: MSAA }));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.2, 0.6, 1);
    if (TOUCH) { const b = this.bloom, set = b.setSize.bind(b); b.setSize = (w, h) => set(w / 2, h / 2); } // 泛光本就模糊，减半省下的算力拿去提清晰度
    this.grade = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uBlur: { value: new THREE.Vector3(0.5, 0.5, 0) }, uWave: { value: new THREE.Vector4(0.5, 0.5, 0, 0) }, uInk: { value: 0 }, uAsp: { value: 1.7 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse; uniform vec4 uFlash; uniform vec3 uBlur; uniform vec4 uWave; uniform float uInk; uniform float uAsp; varying vec2 vUv;
        void main(){
          vec2 uv=vUv;
          if(uWave.w>0.){ vec2 d=(uv-uWave.xy)*vec2(uAsp,1.); float r=length(d), w=exp(-pow((r-uWave.z)*13.,2.)); uv-=d/max(r,1e-3)*w*uWave.w*.045/vec2(uAsp,1.); }
          vec3 c=texture2D(tDiffuse,uv).rgb;
          if(uBlur.z>0.){ vec2 d=(uBlur.xy-uv)*uBlur.z*.09; for(int i=1;i<8;i++) c+=texture2D(tDiffuse,uv+d*float(i)/7.*2.).rgb; c/=8.; }
          float l=dot(c,vec3(.299,.587,.114));
          c=mix(vec3(l),c,.93); c=mix(c,c*c*(3.-2.*c),.16);
          c=mix(c,vec3(.985,.955,.90)*l+vec3(.015,.02,.03),.10);
          c=mix(c,mix(vec3(.05,.07,.09),vec3(.96,.94,.89),smoothstep(.12,.72,l)),max(uInk,0.));
          if(uInk<0.) c=mix(c,mix(vec3(.96,.94,.89),vec3(.06,.08,.10),smoothstep(.42,.86,l)),-uInk);
          c*=1.-smoothstep(.5,1.,length((vUv-.5)*vec2(1.05,.95)))*.26;
          c=mix(c,uFlash.rgb,uFlash.a);
          gl_FragColor=vec4(c,1.);
        }`,
    });
    this.composer.addPass(new RenderPass(this.scene, this.camera)); this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass()); this.composer.addPass(this.grade);
    addEventListener('resize', () => this.resize()); this.resize(); this.light();
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(this.ratio); this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.grade.uniforms.uAsp.value = w / h;
  }
  /** 当前场景的调色，由 world.load 写入 */
  pal: Pal | null = null;
  /** 场景调色、战斗雾与压暗共同决定光色。night 高出样貌自带昼夜的部分即为压暗 */
  light() {
    const n = this.night, m = this.mist, f = this.fog, n0 = this.pal?.night ?? 0, d = this.pal && n0 < 1 ? clamp((n - n0) / (1 - n0)) : 0;
    G.uNight.value = n; G.uMist.value = m; G.uDusk.value = d;
    if (this.pal) {
      const p = this.pal; this.sun.color.set(p.sun[0]); this.sun.intensity = p.sun[1] * (1 - 0.6 * d); this.hemi.color.set(p.hemi[0]); this.hemi.groundColor.set(p.hemi[1]); this.hemi.intensity = p.hemi[2] * (1 - 0.45 * d);
      f.color.set(p.fog[0]).lerp(new THREE.Color(p.mist), m * 0.85).lerp(DEEP, d * 0.9); G.uFogC.value.copy(f.color); f.near = lerp(p.fog[1], this.haze, m); f.far = lerp(p.fog[2], this.haze + 22, m);
      this.bloom.strength = p.bloom[0] + m * 0.05 + d * 0.18; this.bloom.threshold = p.bloom[1]; return;
    }
    mix(0xfff1dc, 0x9db4e8, n, this.sun.color); this.sun.intensity = lerp(2.55, 0.8, n);
    mix(0xcfe2e8, 0x3d5c96, n, this.hemi.color); mix(0x8a9a80, 0x18283c, n, this.hemi.groundColor); this.hemi.intensity = lerp(2.15, 1.05, n);
    mix(0xb9d3d2, 0x14293f, n, f.color); f.color.lerp(new THREE.Color(0xe4e9e2).lerp(new THREE.Color(0x1b3047), Math.min(1, n * 1.35)), m * 0.85); G.uFogC.value.copy(f.color);
    f.near = lerp(lerp(38, 24, n), this.haze, m); f.far = lerp(lerp(185, 135, n), this.haze + 22, m);
    this.bloom.strength = lerp(0.14, 0.32, n) + m * 0.05; this.bloom.threshold = lerp(1.05, 0.95, n);
  }
  private sx = new THREE.Vector3(); private sy = new THREE.Vector3();
  /** 阴影范围跟着人走，但只按整格挪动，影子边缘才不会一路发抖 */
  private snap(x: number, z: number) {
    const s = this.sun.shadow, c = s.camera, d = G.uSun.value, px = (c.right - c.left) / s.mapSize.x, X = this.sx.set(d.z, 0, -d.x).normalize(), Y = this.sy.crossVectors(d, X), T = this.sun.target.position.set(x, 0, z), u = T.dot(X), v = T.dot(Y);
    T.addScaledVector(X, Math.round(u / px) * px - u).addScaledVector(Y, Math.round(v / px) * px - v);
  }
  /** 战斗雾的起点，随镜头远近而动，角色始终在雾外 */
  private haze = 11.5;
  shake(a: number) { this.shakeA = Math.max(this.shakeA, a); }
  /** 切换导演镜头,k 越大跟得越紧;cut 为硬切 */
  to(p: THREE.Vector3, l: THREE.Vector3, fov = 42, k = 3.2, cut = false) { this.shot = { p: p.clone(), l: l.clone(), fov, k }; if (cut) { this.cp.copy(p); this.cl.copy(l); this.fov = fov; } }
  release() { this.shot = null; }
  update(dt: number, raw: number, t: number, focus: THREE.Vector3, vel: THREE.Vector3) {
    if (this.night !== this.nightTo || this.mist !== this.mistTo) { const go = (a: number, b: number, r: number) => a + clamp(b - a, -r, r); this.night = go(this.night, this.nightTo, raw * (this.shot ? 1.7 : 0.8)); this.mist = go(this.mist, this.mistTo, raw * 0.9); this.light(); }
    const F = G.uFocus.value;
    this.snap(focus.x, focus.z - 8); this.sun.position.copy(this.sun.target.position).addScaledVector(G.uSun.value, 62);
    this.lead.lerp(vel, 1 - Math.exp(-raw * 1.6)); // 镜头略微领先于移动方向
    const cam = this.camera, up = 1.2 + this.dist * 0.05;
    this.look.lerp(new THREE.Vector3(focus.x + this.lead.x * 0.3, focus.y + up, focus.z + this.lead.z * 0.3), 1 - Math.exp(-raw * 5));
    const c = Math.cos(this.pitch), ep = new THREE.Vector3(this.look.x + Math.sin(this.yaw) * c * this.dist, this.look.y + Math.sin(this.pitch) * this.dist, this.look.z + Math.cos(this.yaw) * c * this.dist);
    { const want = eyeH(this.look, ep) - ep.y; this.rise += (want - this.rise) * (1 - Math.exp(-raw * (want > this.rise ? 9 : 3))); ep.y = Math.max(ep.y + this.rise, terrainH(ep.x, ep.z) + 0.6); } // 山丘挡在中间时，镜头升高越过去
    if (this.shot) { const s = this.shot, k = 1 - Math.exp(-raw * s.k); if (this.blend === 0) { this.cp.copy(cam.position); this.cl.copy(this.look); this.fov = cam.fov; this.blend = 1; } this.cp.lerp(s.p, k); this.cl.lerp(s.l, k); this.fov = lerp(this.fov, s.fov, k); F.copy(this.cl).y -= 1; }
    else { if (this.blend > 0) { const k = 1 - Math.exp(-raw * 3); this.cp.lerp(ep, k); this.cl.lerp(this.look, k); this.fov = lerp(this.fov, 44, k); this.blend = this.cp.distanceTo(ep) < 0.08 ? 0 : 1; } F.copy(focus); }
    if (this.blend > 0) { cam.position.copy(this.cp); cam.position.x += Math.sin(t * 0.5) * 0.06; cam.position.y = Math.max(cam.position.y + Math.sin(t * 0.37) * 0.05, terrainH(cam.position.x, cam.position.z) + 0.5); cam.lookAt(this.cl); } else { cam.position.copy(ep); cam.lookAt(this.look); this.fov = 44; }
    if (this.mist > 0) { const h = Math.max(11.5, cam.position.distanceTo(focus) + 1.5); if (Math.abs(h - this.haze) > 0.05) { this.haze = h; this.light(); } }
    if (Math.abs(cam.fov - this.fov) > 0.01) { cam.fov = this.fov; cam.updateProjectionMatrix(); }
    if (this.shakeA > 0.002) { const a = this.shakeA; cam.position.add(new THREE.Vector3((Math.random() - 0.5) * a, (Math.random() - 0.5) * a, (Math.random() - 0.5) * a)); cam.rotateZ((Math.random() - 0.5) * a * 0.05); this.shakeA *= Math.exp(-raw * 7); }
    if (this.debugCam) { cam.position.set(...this.debugCam.p); cam.lookAt(...this.debugCam.l); F.copy(focus); }
    const u = this.grade.uniforms; u.uFlash.value.w *= Math.exp(-raw * 9); if (u.uFlash.value.w < 0.004) u.uFlash.value.w = 0;
    u.uBlur.value.z *= Math.exp(-raw * 5); if (u.uBlur.value.z < 0.01) u.uBlur.value.z = 0;
    if (u.uWave.value.w > 0) { u.uWave.value.z += raw * 1.7; u.uWave.value.w -= raw * 1.6; }
    this.flashLight.intensity *= Math.exp(-dt * 6);
  }
  /** 单独渲染某个物体为头像。沿用主场景的灯光，顺便完成其着色器编译 */
  portrait(o: THREE.Object3D, from: THREE.Vector3, at: THREE.Vector3, px = 200) {
    const r = this.renderer, rt = new THREE.WebGLRenderTarget(px, px, { samples: 4 }), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60); cam.position.copy(from); cam.lookAt(at); cam.layers.set(1); o.traverse((c) => c.layers.enable(1)); this.scene.traverse((c) => { if ((c as THREE.Light).isLight) c.layers.enable(1); });
    // 头像一律用晴昼的光，不随所在场景变色
    const { sun, hemi, fog } = this, keep = [sun.color.getHex(), sun.intensity, hemi.color.getHex(), hemi.groundColor.getHex(), hemi.intensity, fog.near, fog.far, G.uNight.value, G.uMist.value]; sun.color.set(0xfff1dc); sun.intensity = 2.5; hemi.color.set(0xdfe8e8); hemi.groundColor.set(0xa09a88); hemi.intensity = 2.2; fog.near = 900; fog.far = 1000; G.uNight.value = G.uMist.value = 0;
    r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(this.scene, cam); sun.color.set(keep[0]); sun.intensity = keep[1]; hemi.color.set(keep[2]); hemi.groundColor.set(keep[3]); hemi.intensity = keep[4]; fog.near = keep[5]; fog.far = keep[6]; G.uNight.value = keep[7]; G.uMist.value = keep[8]; const b = new Uint8Array(px * px * 4); r.readRenderTargetPixels(rt, 0, 0, px, px, b); r.setRenderTarget(null); rt.dispose();
    const cv = document.createElement('canvas'); cv.width = cv.height = px; const c = cv.getContext('2d')!, im = c.createImageData(px, px), g = Uint8Array.from({ length: 256 }, (_, i) => { const x = i / 255; return 255 * (x < 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055); });
    for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) { const a = ((px - 1 - y) * px + x) * 4, d = (y * px + x) * 4; for (let k = 0; k < 3; k++) im.data[d + k] = g[b[a + k]]; im.data[d + 3] = b[a + 3]; } c.putImageData(im, 0, 0); return cv.toDataURL();
  }
  private scr(p: THREE.Vector3) { const v = p.clone().project(this.camera); return [(v.x + 1) / 2, (v.y + 1) / 2]; }
  flash(col: number, a: number) { if (this.shot && a < 1) a *= 0.6; const c = new THREE.Color(col); this.grade.uniforms.uFlash.value.set(c.r, c.g, c.b, a); }
  wave(p: THREE.Vector3, a = 1) { const [x, y] = this.scr(p); this.grade.uniforms.uWave.value.set(x, y, 0, a); }
  blur(p: THREE.Vector3, a = 1) { const [x, y] = this.scr(p); this.grade.uniforms.uBlur.value.set(x, y, a); }
  glow(p: THREE.Vector3, col: number, i: number) { this.flashLight.position.copy(p); this.flashLight.color.set(col); this.flashLight.intensity = Math.max(this.flashLight.intensity, i); }
  private winT = 0; private winN = 0; private born = 0; private slow = 0; private last = 0;
  /** 上一次降档前的分辨率与帧时；calm 为已知降了也没用的帧时，慢过它两成才再试 */
  private tried: { ratio: number; ms: number } | null = null; private calm = 0;
  render(now: number) {
    // 画质自适应：跳过载入期；连续两个统计窗太慢(电脑约 48 帧、触屏约 37 帧以下)才降一档渲染分辨率
    if (!this.born) this.born = now;
    // 有的手机(省电模式)把帧率锁在三十，降分辨率并不会变快：降一档后若没有起色，便退回原来的清晰度
    const gap = now - this.last; this.last = now; this.winN++; if (!this.winT || document.hidden || now - this.born < 4000 || gap > 250) { this.winT = now; this.winN = 0; }
    else if (now - this.winT > 1500) {
      const ms = (now - this.winT) / this.winN, was = this.tried; this.winT = now; this.winN = 0;
      if (this.lockRatio) this.slow = 0;
      else if (was) { this.tried = null; this.slow = 0; if (ms > was.ms * 0.93) { this.calm = was.ms; this.ratio = was.ratio; this.resize(); } }
      else { this.slow = ms > Math.max(SLOW, this.calm * 1.2) ? this.slow + 1 : 0; if (this.slow >= 2 && this.ratio > FLOOR) { this.slow = 0; this.tried = { ratio: this.ratio, ms }; this.ratio = Math.max(FLOOR, this.ratio * 0.8); this.resize(); } }
    }
    this.sun.shadow.needsUpdate = (this.frame++ & 1) === 0; // 阴影隔帧更新
    this.composer.render();
  }
}
