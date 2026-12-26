import * as THREE from 'three';
import { G, GLSL_NOISE, outline, toon } from '../render/shared';
import { V, merge, tint, tube } from '../render/geo';
import { clamp, lerp, rng, smooth } from '../core/noise';
import { Beast, blade, wings } from './kit';

/** 文鳐鱼：状如鲤鱼，鱼身而鸟翼，苍文而白首赤喙。 */
export class Wenyao extends Beast {
  el = 4 as const; name = '文鳐'; h = 2.1; mid = 1.3; private w: ReturnType<typeof wings>; private pearl: THREE.Mesh; private bank = 0; private drops: THREE.Mesh;
  /** 离地悬停高度；巡游时为 0,位置即鱼身所在 */
  hover = 0;
  constructor(scene: THREE.Scene) {
  super(); const { root, body } = this;
  const swim = (m: THREE.Material, key: string) => {
    const prev = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      prev.call(m, s, r); s.uniforms.uTime = G.uTime;
      if (!s.vertexShader.includes('uniform float uTime')) s.vertexShader = 'uniform float uTime;\n' + s.vertexShader;
      s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        { float k=clamp((.35-position.z)/2.2,0.,1.4); transformed.x+=sin(position.z*2.3+uTime*4.2)*.24*k*k; transformed.y+=sin(position.z*1.6+uTime*2.1)*.07*k; }`);
    };
    m.customProgramCacheKey = () => key;
    return m;
  };

  // 鱼身
  const S = 40, R = 26, pos: number[] = [], col: number[] = [], idx: number[] = [], c = new THREE.Color();
  const back = new THREE.Color(0x3f6f98), mid = new THREE.Color(0x86b6c6), belly = new THREE.Color(0xfaf2e0), stripe = new THREE.Color(0x2c4c70), white = new THREE.Color(0xffffff);
  for (let i = 0; i <= S; i++) {
    const t = i / S, z = 1.0 - t * 2.5;
    const r = 0.56 * Math.sqrt(clamp(1 - ((t - 0.27) / 0.29) ** 2)) * smooth(0.6, 0.2, t) + 0.52 * smooth(0.13, 0.32, t) * (1 - smooth(0.3, 1.02, t) * 0.88);
    const rr = Math.max(i === 0 ? 0.001 : 0.05, Math.min(r, 0.6));
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * 6.28319, u = Math.cos(a), x = Math.sin(a) * rr * 0.86, y = u * rr * (u > 0 ? 1.02 : 0.88);
      pos.push(x, y, z);
      c.copy(belly).lerp(mid, smooth(-0.45, 0.05, u)).lerp(back, smooth(0.1, 0.75, u));
      const st = Math.sin(t * 34 + Math.abs(u) * 2.2); if (t > 0.36 && u > -0.25) c.lerp(stripe, smooth(0.35, 0.75, st) * 0.62 * smooth(-0.25, 0.2, u));
      c.lerp(white, 1 - smooth(0.24, 0.36, t + 0.03 * Math.sin(a * 5)));
      col.push(c.r, c.g, c.b);
      if (i < S && j < R) { const k = i * (R + 1) + j; idx.push(k, k + 1, k + R + 1, k + 1, k + R + 2, k + R + 1); }
    }
  }
  const bg = new THREE.BufferGeometry();
  bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); bg.setIndex(idx); bg.computeVertexNormals();
  const sk = swim(toon({ vertexColors: true, rim: 0.6 }), 'wy-skin') as THREE.MeshToonMaterial;
  const bm = new THREE.Mesh(bg, sk); body.add(bm);
  const ol = outline(bm, 0.018, 0x0d2348); swim(ol.material as THREE.Material, 'wy-ol');

  // 尾鳍、背鳍、须带：薄片，半透渐变
  const fin = (pts: THREE.Vector3[], w: number[], a: number, b: number, flat = 0.1) => tint(tube(pts, w, { seg: 18, rad: 8, flat }), a, b);
  const fins: THREE.BufferGeometry[] = [];
  for (const [dy, dx, L] of [[0.75, 0, 1.25], [-0.6, 0, 1.1], [0.35, 0, 1.45], [-0.15, 0, 1.35]]) fins.push(blade(V(0, 0, -1.4), V(dx, dy, -1).normalize(), V(0, 1, dy).normalize(), L, 0.2, dy * 0.2, 0x6aa0bc, 0xeaf5f4));
  for (let i = 0; i < 6; i++) fins.push(blade(V(0, 0.5 - i * 0.045, 0.12 - i * 0.2), V(0, 0.75, -0.8).normalize(), V(0, 0.4, 0.6).normalize(), 0.6 - i * 0.06, 0.12, 0, 0x4f83a6, 0xcfe6e8));
  for (const s of [-1, 1]) {
    fins.push(fin([V(s * 0.2, -0.12, 0.9), V(s * 0.42, -0.2, 1.05), V(s * 0.62, -0.42, 0.7), V(s * 0.7, -0.4, 0.1)], [0.03, 0.026, 0.02, 0.006], 0xe9cf8c, 0xdba866, 0.8));
    fins.push(blade(V(s * 0.25, -0.34, -0.5), V(s * 0.5, -0.5, -0.7).normalize(), V(0, 0.3, -0.7).normalize(), 0.5, 0.1, 0, 0x86b6c6, 0xeaf5f4));
  }
  const fm = new THREE.Mesh(merge(fins), swim(toon({ vertexColors: true, side: THREE.DoubleSide, rim: 0.7 }), 'wy-fin')); body.add(fm);

  // 赤喙、眼、额间灵珠
  const face = [
    tint(new THREE.ConeGeometry(0.17, 0.34, 16).scale(1.05, 1, 0.72).rotateX(Math.PI / 2 + 0.14).translate(0, -0.06, 1.06), 0xc8553f, 0xe08a62),
    ...[-1, 1].flatMap((s) => [
      tint(new THREE.SphereGeometry(0.155, 20, 16).scale(0.62, 1, 0.95).translate(s * 0.375, 0.11, 0.64), 0x0b1f38), tint(new THREE.SphereGeometry(0.1, 14, 10).scale(0.5, 0.85, 0.9).translate(s * 0.424, 0.06, 0.665), 0x2ec7d6),
      tint(new THREE.SphereGeometry(0.046, 10, 8).translate(s * 0.462, 0.175, 0.7), 0xffffff), tint(new THREE.SphereGeometry(0.02, 8, 6).translate(s * 0.47, 0.06, 0.63), 0xffffff),
      tint(new THREE.SphereGeometry(0.07, 10, 8).scale(0.3, 0.6, 1).translate(s * 0.4, -0.1, 0.72), 0xffa9a0),
    ]),
  ];
  body.add(new THREE.Mesh(merge(face), toon({ vertexColors: true, rim: 0.1 })));
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 2.2, 2.4) })); pearl.position.set(0, 0.46, 0.66); body.add(pearl);

  this.pearl = pearl; this.w = wings(body, 0.36, 0.16, 0.2, 1, { dark: 0x3f6f98, mid: 0x6fa3c0, light: 0xf1f6f2, tip: 0xffffff, arm: 0xffffff });

  // 环身水珠
  const n = 70, r = rng(9), dg = new THREE.InstancedBufferGeometry(), sp = new THREE.SphereGeometry(0.045, 8, 6);
  dg.index = sp.index; dg.setAttribute('position', sp.attributes.position); dg.setAttribute('normal', sp.attributes.normal);
  dg.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(n * 3).map(() => r()), 3)); dg.instanceCount = n;
  const drops = new THREE.Mesh(dg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...G },
    vertexShader: `${GLSL_NOISE} attribute vec3 aS; varying float vF; void main(){ float l=fract(aS.x+uTime*(.16+aS.y*.12)); float a=aS.y*6.283+l*7.+uTime*.6; float R=.35+l*.75;
      vec3 p=vec3(cos(a)*R,sin(a)*R*.8-l*.35,.5-l*3.4); vF=smoothstep(0.,.12,l)*(1.-l); vec4 m=modelViewMatrix*vec4(p+position*(.5+aS.z)*vF*1.5,1.); vF*=.55+.45*dot(normalize(normalMatrix*normal),normalize(vec3(.3,.8,.6))); gl_Position=projectionMatrix*m; }`,
    fragmentShader: 'varying float vF; void main(){ gl_FragColor=vec4(vec3(.55,1.05,1.2),clamp(vF*1.6,0.,.9)); }' }));
  drops.frustumCulled = false; root.add(drops);
  this.drops = drops;
  root.scale.setScalar(0.96); this.finish(scene, 0.7); this.lines.push(this.pearl, drops); this.blob.visible = false; this.touch.position.y = 0; this.touch.scale.setScalar(1.3);
  }
  private p = V(0, 3, 8); private look3 = V(0, 0, 1); private goal = V(0, 0, 0); private last = V(0, 3, 8);
  /** near 有值时飞到该处悬停并看向 facing,否则巡游溪上 */
  roam(dt: number, t: number, near: THREE.Vector3 | null, facing: THREE.Vector3) {
    const a = t * 0.36, p = this.p, g = this.goal; this.hover = 0;
    if (near) g.copy(near).y += Math.sin(t * 1.6) * 0.12; else g.set(-3 + Math.sin(a) * 8, 2.5 + Math.sin(t * 0.55) * 1.55 + Math.sin(t * 0.9) * 0.3, 6.6 + Math.sin(a * 2) * 2.4);
    p.lerp(g, 1 - Math.exp(-dt * (near ? 2.6 : 1.8)));
    const v = p.clone().sub(this.last).divideScalar(Math.max(dt, 1e-3)); this.last.copy(p);
    const dir = near && p.distanceTo(g) < 1.2 ? facing.clone().sub(p).setY(0) : v; if (dir.lengthSq() > 0.02) this.look3.lerp(dir.normalize(), 1 - Math.exp(-dt * 4)).normalize();
    this.pos.copy(p); this.yaw = Math.atan2(this.look3.x, this.look3.z); this.pose.pitch = -Math.asin(clamp(this.look3.y, -1, 1)); this.pose.roll = lerp(this.pose.roll, clamp(-v.x * 0.02, -0.3, 0.3), 0.05); this.update(dt, t); this.blob.visible = false;
  }
  /** 从巡游切换为战斗站位(位置改为脚下地面) */
  ground() { this.hover = 1.25; this.pose.pitch = this.pose.roll = 0; this.blob.visible = true; }
  /** 战斗结束后从当前位置继续巡游 */
  free() { this.p.copy(this.pos).y += this.hover + this.pose.y; this.last.copy(this.p); }
  protected animate(dt: number, t: number) {
    const p = this.pose, r = 5.2 + p.wing * 7, f = Math.sin(t * r), f2 = Math.sin(t * r - 0.9), fold = p.crouch;
    for (const w of this.w) { w.inner.rotation.z = w.s * (0.28 + f * (0.42 + p.wing * 0.25)); w.outer.rotation.z = w.s * (0.1 + f2 * 0.5); w.inner.rotation.y = w.s * lerp(-0.12, 1.15, fold); w.outer.rotation.y = w.s * fold * 0.7; }
    this.body.position.y = (this.hover - f * 0.07) / 0.96; this.bank = lerp(this.bank, this.look, 1 - Math.exp(-dt * 5)); this.body.rotation.x += p.headP * 0.5 - p.rear * 0.5; this.body.rotation.y = this.bank * 0.6; this.drops.position.y = this.body.position.y; this.pearl.scale.setScalar(1 + Math.sin(t * 3) * 0.12 + p.glow);
  }
}
