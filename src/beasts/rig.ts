import * as THREE from 'three';
import { G, toon } from '../render/shared';
import { clamp, lerp } from '../core/noise';
import { dist, field, grad, polygonize, type Prim } from './sdf';
import { V, tint, tube } from '../render/geo';

export type P3 = [number, number, number];
export const C = (h: number) => new THREE.Color(h);
interface Opt { k?: number; c?: number; rot?: P3; cut?: boolean; s?: P3 }
interface Bit { geo: THREE.BufferGeometry; b: number; auto: boolean; at: THREE.Vector3 | null; mask: number; /** 各顶点自带的骨权重 */ w?: [number, number, number][]; /** 改写着色坐标(眼睛用) */ r?: Float32Array }
export type Paint = (p: THREE.Vector3, n: THREE.Vector3, c: THREE.Color, bone: string) => number;

/** 一副骨架加一身皮：体块按骨绑定，融合成一张蒙皮；毛发、角爪、饰件并入同一网格。
 * 坐标一律相对所属骨节，骨节静止时都不带旋转。同种多只共用几何。 */
export class Rig {
  names: string[] = []; parent: number[] = []; rest: THREE.Vector3[] = []; prims: Prim[] = []; bits: Bit[] = []; thinBits: Bit[] = []; glowBits: Bit[] = []; part = 0; base = C(0xffffff); paint: Paint = () => 0; cell = 0.03; cells: number[] = []; sharp = 0.03; line = 0.01;
  /** 图样着色：可用 vR.xyz(静止位姿坐标)、vR.w(图样强度)、diffuseColor */
  pattern = ''; rim = 0.35;
  constructor(public id: string) {}
  i(n: string) { const k = this.names.indexOf(n); if (k < 0) throw new Error(`no bone ${n}`); return k; }
  bone(n: string, up: string | null, x: number, y: number, z: number) { this.names.push(n); const u = up === null ? -1 : this.i(up); this.parent.push(u); this.rest.push(V(x, y, z).add(u < 0 ? V(0, 0, 0) : this.rest[u])); return n; }
  o(n: string) { return this.rest[this.i(n)]; }
  /** 变径胶囊 */
  cap(b: string, a: P3, e: P3, ra: number, rb = ra, o: Opt = {}) {
    const k = this.i(b), O = this.rest[k], [sx, sy, sz] = o.s ?? [1, 1, 1], m = o.rot ? new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...o.rot)).invert() : null, el = m?.elements;
    const d = V(e[0] - a[0], e[1] - a[1], e[2] - a[2]); if (m) d.applyMatrix4(m); const dx = d.x / sx, dy = d.y / sy, dz = d.z / sz;
    this.prims.push({ b: k, part: this.part, ax: O.x + a[0], ay: O.y + a[1], az: O.z + a[2], dx, dy, dz, dd: dx * dx + dy * dy + dz * dz, ra, rb, ix: 1 / sx, iy: 1 / sy, iz: 1 / sz, m: el ? [el[0], el[4], el[8], el[1], el[5], el[9], el[2], el[6], el[10]] : null, k: o.k ?? 0.08, c: o.c === undefined ? null : C(o.c), cut: !!o.cut, reach: d.length() + Math.max(ra, rb) * Math.max(sx, sy, sz) }); return this;
  }
  /** 椭球 */
  ball(b: string, a: P3, r: number | P3, o: Opt = {}) { const R = typeof r === 'number' ? ([r, r, r] as P3) : r, m = Math.max(...R); return this.cap(b, a, a, m, m, { ...o, s: [R[0] / m, R[1] / m, R[2] / m] }); }
  two(f: (s: number, side: string) => void) { f(-1, 'L'); f(1, 'R'); return this; }
  /** 硬件：mask 为图样强度，-1 为不受光(眼、口) */
  add(b: string, geo: THREE.BufferGeometry | THREE.BufferGeometry[], mask = 0) { for (const g of Array.isArray(geo) ? geo : [geo]) this.bits.push({ geo: g, b: this.i(b), auto: false, at: null, mask }); return this; }
  thin(b: string, geo: THREE.BufferGeometry | THREE.BufferGeometry[]) { for (const g of Array.isArray(geo) ? geo : [geo]) this.thinBits.push({ geo: g, b: this.i(b), auto: false, at: null, mask: 0 }); return this; }
  glow(b: string, geo: THREE.BufferGeometry | THREE.BufferGeometry[]) { for (const g of Array.isArray(geo) ? geo : [geo]) this.glowBits.push({ geo: g, b: this.i(b), auto: false, at: null, mask: 0 }); return this; }
  /** 一绺毛：根部随皮肤而动 */
  lock(b: string, root: P3, dir: P3, len: number, wid: number, bend: P3, c0: number, c1: number, o: { thick?: number; face?: P3; seg?: number; auto?: boolean; tip?: number } = {}) { this.bits.push({ geo: lock(root, dir, len, wid, bend, c0, c1, o), b: this.i(b), auto: o.auto ?? true, at: V(...root), mask: 0 }); return this; }
  /** 软管：一串骨节共用的圆管，弯折处连续。末节之后再延伸 end */
  hose(bs: string[], end: P3, radii: number[], c0: number, c1: number, o: { rad?: number; per?: number; mask?: number; thin?: boolean; pow?: number } = {}) {
    const ps = bs.map((b) => this.o(b).clone()); ps.push(ps[ps.length - 1].clone().add(V(...end))); const n = bs.length, per = o.per ?? 4, rad = o.rad ?? 10, seg = n * per, O = ps[0].clone(), g = tube(ps.map((p) => p.clone().sub(O)), radii, { seg, rad }), q = g.attributes.position, a = new Float32Array(q.count * 3), A = C(c0), B = C(c1), c = C(0), w: [number, number, number][] = [];
    for (let i = 0; i < q.count; i++) { const f = Math.floor(i / (rad + 1)) / seg; c.copy(A).lerp(B, Math.pow(f, o.pow ?? 1)).toArray(a, i * 3); const u = clamp(f * n - 0.5, 0, n - 1), k = Math.min(n - 1, Math.floor(u)), r = u - k; w.push([this.i(bs[k]), this.i(bs[Math.min(n - 1, k + 1)]), r * r * (3 - 2 * r)]); }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); (o.thin ? this.thinBits : this.bits).push({ geo: g, b: this.i(bs[0]), auto: false, at: null, mask: o.mask ?? 0, w }); return this;
  }
  /** 从骨节内一点沿方向找皮面，返回相对坐标与法线 */
  surf(b: string, from: P3, dir: P3, part = 0) {
    const O = this.o(b), ps = this.prims.filter((p) => p.part === part), d = V(...dir).normalize(), p = V(...from).add(O); let t = 0;
    for (let i = 0; i < 90; i++) { const f = field(ps, p.x + d.x * t, p.y + d.y * t, p.z + d.z * t); if (f > -0.0005 && t > 0) break; t += Math.max(0.002, -f * 0.7); }
    p.addScaledVector(d, t); const n = grad(ps, p.x, p.y, p.z, V(0, 0, 0)).normalize(); return { p: p.sub(O).toArray() as P3, n };
  }
  private weigh(ps: Prim[], x: number, y: number, z: number) {
    const w = new Map<number, number>(); for (const p of ps) if (!p.cut) { const d = dist(p, x, y, z), v = Math.exp(-Math.max(0, d + 0.05) / this.sharp / 1.6); if (v > (w.get(p.b) ?? 0)) w.set(p.b, v); }
    const L = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4); while (L.length < 4) L.push([0, 0]); const s = L.reduce((a, b) => a + b[1], 0) || 1; return L.map(([i, v]) => [i, v / s]);
  }
  build(): Proto {
    const pos: number[] = [], nor: number[] = [], col: number[] = [], aR: number[] = [], si: number[] = [], sw: number[] = [], idx: number[] = [], c = C(0), t = C(0), P = V(0, 0, 0), N = V(0, 0, 0);
    for (const part of new Set(this.prims.map((p) => p.part))) {
      const ps = this.prims.filter((p) => p.part === part), s = polygonize(ps, this.cells[part] ?? this.cell), o = pos.length / 3; for (const i of s.idx) idx.push(i + o);
      for (let i = 0; i < s.pos.length; i += 3) {
        P.fromArray(s.pos, i); N.fromArray(s.nor, i); const nr = s.near[i / 3], W = this.weigh(nr, P.x, P.y, P.z); let sum = 0; t.setRGB(0, 0, 0);
        for (const p of nr) if (!p.cut) { const d = dist(p, P.x, P.y, P.z), w = Math.exp(-(d + p.k * 0.25) / 0.02) + 1e-9; const q = p.c ?? this.base; t.r += q.r * w; t.g += q.g * w; t.b += q.b * w; sum += w; }
        c.copy(t).multiplyScalar(1 / sum); const m = this.paint(P, N, c, this.names[W[0][0]]), a = clamp(s.ao[i / 3]), k = lerp(0.5, 1, a); c.r *= lerp(k, 1, 0.12); c.g *= k; c.b *= lerp(k, 1, 0.1);
        pos.push(P.x, P.y, P.z); nor.push(N.x, N.y, N.z); col.push(c.r, c.g, c.b); aR.push(P.x, P.y, P.z, m); for (const [b, w] of W) { si.push(b); sw.push(w); }
      }
    }
    const all = this.prims.filter((p) => p.part === 0), put = (bits: Bit[], T: { pos: number[]; nor: number[]; col: number[]; aR: number[]; si: number[]; sw: number[]; idx: number[] }) => {
      for (const b of bits) {
        const g = b.geo, p = g.attributes.position, n = g.attributes.normal, q = g.attributes.color, O = this.rest[b.b], o = T.pos.length / 3, mw = b.mask === 0 ? g.attributes.mw : undefined, W = b.auto && b.at ? this.weigh(all, b.at.x + O.x, b.at.y + O.y, b.at.z + O.z) : [[b.b, 1], [0, 0], [0, 0], [0, 0]];
        for (let i = 0; i < p.count; i++) { T.pos.push(p.getX(i) + O.x, p.getY(i) + O.y, p.getZ(i) + O.z); T.nor.push(n.getX(i), n.getY(i), n.getZ(i)); if (q) T.col.push(q.getX(i), q.getY(i), q.getZ(i)); else T.col.push(1, 1, 1); if (b.r) T.aR.push(b.r[i * 3], b.r[i * 3 + 1], b.r[i * 3 + 2], b.mask); else T.aR.push(p.getX(i) + O.x, p.getY(i) + O.y, p.getZ(i) + O.z, mw ? mw.getX(i) : b.mask); if (b.w) { const [k, l, w] = b.w[i]; T.si.push(k, l, 0, 0); T.sw.push(1 - w, w, 0, 0); } else for (const [k, w] of W) { T.si.push(k); T.sw.push(w); } }
        if (g.index) for (let i = 0; i < g.index.count; i++) T.idx.push(g.index.getX(i) + o); else for (let i = 0; i < p.count; i++) T.idx.push(i + o);
      }
    }, geo = (T: { pos: number[]; nor: number[]; col: number[]; aR: number[]; si: number[]; sw: number[]; idx: number[] }) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(T.nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(T.col, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(T.aR, 4)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(T.si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(T.sw, 4)); g.setIndex(T.idx); return g; };
    const M = { pos, nor, col, aR, si, sw, idx }; put(this.bits, M); const more = (b: Bit[]) => { if (!b.length) return null; const T = { pos: [], nor: [], col: [], aR: [], si: [], sw: [], idx: [] }; put(b, T); return geo(T); };
    return new Proto(this, geo(M), more(this.thinBits), more(this.glowBits));
  }
}

/** 造好的一种，可多次出身。 */
export class Proto {
  constructor(public r: Rig, private geo: THREE.BufferGeometry, private thinG: THREE.BufferGeometry | null, private glowG: THREE.BufferGeometry | null) {}
  get tris() { return ((this.geo.index!.count * 2 + (this.thinG?.index!.count ?? 0) + (this.glowG?.index!.count ?? 0)) / 3) | 0; }
  make(body: THREE.Object3D) {
    const r = this.r, B: Record<string, THREE.Bone> = {}, bones = r.names.map((n, i) => { const b = new THREE.Bone(), u = r.parent[i]; b.name = n; b.position.copy(r.rest[i]); if (u >= 0) b.position.sub(r.rest[u]); B[n] = b; return b; }); bones.forEach((b, i) => (r.parent[i] < 0 ? body : bones[r.parent[i]]).add(b));
    const sk = new THREE.Skeleton(bones, r.rest.map((p) => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z))), put = (g: THREE.BufferGeometry, m: THREE.Material) => { const s = new THREE.SkinnedMesh(g, m); s.bindMode = THREE.AttachedBindMode; s.bind(sk, new THREE.Matrix4()); s.frustumCulled = false; body.add(s); return s; };
    const mat = hide(r.id, r.pattern, r.rim), mesh = put(this.geo, mat), glowM = this.glowG ? new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }) : null; put(this.geo, lineMat(r.line)); const thin = this.thinG ? put(this.thinG, toon({ vertexColors: true, side: THREE.DoubleSide, rim: 0.4 })) : null, glow = this.glowG ? put(this.glowG, glowM!) : null;
    return { B, bones, mesh, mat, thin, glow, glowM };
  }
}
export type Made = ReturnType<Proto['make']>;

const cache = new Map<string, Proto>();
/** 同一 id 只造一次 */
export function proto(id: string, make: (r: Rig) => void) { let p = cache.get(id); if (!p) { const r = new Rig(id); make(r); cache.set(id, (p = r.build())); } return p; }

/** 描边：眼口等不受光的部分不描 */
function lineMat(w: number) {
  const m = new THREE.MeshBasicMaterial({ color: 0x232730, side: THREE.BackSide });
  m.onBeforeCompile = (s) => { s.vertexShader = 'attribute vec4 aR;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed+=normalize(normal)*${w.toFixed(4)}*step(-.5,aR.w)*(1.+2.*min(aR.w,0.));`); };
  m.customProgramCacheKey = () => `bl${w}`; return m;
}
/** 方折回旋的雷纹。u 为展开坐标，返回 0..1 */
const LEI = `float lei(vec2 u){ vec2 g=floor(u), f=fract(u)-.5; if(mod(g.x+g.y,2.)>.5) f.x=-f.x; float d=max(abs(f.x),abs(f.y)), a=atan(f.y,f.x)/6.2832+.5; float s=fract(d*6.2-a); return smoothstep(.02,.14,s)*smoothstep(.56,.44,s)*smoothstep(.5,.45,d); }`;
/** 毛皮：顶点色打底，图样在片元里按静止位姿画，近看也不糊 */
export function hide(key: string, glsl: string, rim = 0.35) {
  const m = toon({ vertexColors: true, rim }), glow = { value: 0 }, el = { value: C(0xffffff) }, prev = m.onBeforeCompile, pk = m.customProgramCacheKey.call(m);
  m.onBeforeCompile = (s, r) => {
    prev.call(m, s, r); s.uniforms.uTime = G.uTime; s.uniforms.uGlow = glow; s.uniforms.uEl = el; s.vertexShader = 'attribute vec4 aR; varying vec4 vR;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aR;');
    s.fragmentShader = `varying vec4 vR; uniform float uGlow; uniform vec3 uEl; vec3 em;\n${LEI}\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n em=vec3(0.); if(vR.w>-.5){ ${glsl}\n diffuseColor.rgb*=.95+.1*vn3(vR.xyz*vec3(34.,30.,11.)); }`).replace('#include <opaque_fragment>', `if(vR.w<-1.5){ vec2 e=vR.xy; vec3 I=diffuseColor.rgb, K=vec3(.011,.013,.022); float w=fwidth(e.y)*1.2+.012; vec3 c;
      if(vR.w>-2.5){ float ir=length((e-vec2(0.,-.1))*vec2(1.08,1.)); c=mix(K,mix(I*1.75+.10,I*.22,smoothstep(-.62,.42,e.y)),smoothstep(.76+w,.76-w,ir)); c=mix(c,K,smoothstep(.43+w,.36-w,length((e-vec2(0.,.02))*vec2(1.1,.95)))*.96); c+=I*.55*smoothstep(.2,.0,abs(ir-.56))*smoothstep(-.1,-.6,e.y); }
      else { float d=length(e); c=mix(K,mix(I*1.5,I*.55,smoothstep(.2,.9,d)),smoothstep(.9+w,.9-w,d)); c=mix(c,K,smoothstep(w,-w,abs(e.x)-.2*(1.-e.y*e.y*1.35))); float L=e.y-(.40-.12*abs(vR.z)+e.x*vR.z), M=smoothstep(w,-w,L); c=mix(K*1.6,c*mix(.45,1.,smoothstep(.0,-.32,L)),M); em=I*uGlow*1.6*smoothstep(.95,.5,d)*M; }
      c=mix(c,vec3(1.),smoothstep(.27+w,.27-w,length((e-(vR.w>-2.5?vec2(-.27,.38):vec2(-.3,.0)))*(vR.w>-2.5?vec2(1.05,.9):vec2(2.2,2.0))))); c=mix(c,vec3(1.),smoothstep(.12+w,.12-w,length(e-vec2(.32,-.36)))*(vR.w>-2.5?.9:.4)); outgoingLight=c*mix(1.,.7,uNight); }
    else if(vR.w<-.5) outgoingLight=diffuseColor.rgb*mix(.95,.62,uNight); outgoingLight+=em;\n#include <opaque_fragment>`);
  };
  m.userData.glow = glow; m.userData.el = el; m.customProgramCacheKey = () => `${pk}|hide:${glsl ? key : ''}`; return m;
}

// ---------- 小件 ----------
/** 一绺毛发：扁圆截面、中段最宽、收尖，可弯 */
export function lock(root: P3, dir: P3, len: number, wid: number, bend: P3, c0: number, c1: number, o: { thick?: number; face?: P3; seg?: number; tip?: number } = {}) {
  const n = o.seg ?? 7, R = 6, th = o.thick ?? 0.42, D = V(...dir).normalize(), B = V(...bend), F = V(...(o.face ?? [0, 1, 0])), pos: number[] = [], col: number[] = [], idx: number[] = [], mw: number[] = [], a = C(c0), b = C(c1), c = C(0), q = V(0, 0, 0), T = V(0, 0, 0), S = V(0, 0, 0), U = V(0, 0, 0);
  for (let i = 0; i <= n; i++) {
    const t = i / n, w = wid * (i === n ? 0.02 : Math.min(1, 0.55 + t * 2.2) * Math.pow(1 - t, o.tip ?? 0.62)); q.set(...root).addScaledVector(D, len * t).addScaledVector(B, t * t * len); T.copy(D).addScaledVector(B, 2 * t).normalize(); S.crossVectors(T, F); if (S.lengthSq() < 0.02) S.crossVectors(T, V(1, 0, 0.3)); S.normalize(); U.crossVectors(S, T).normalize();
    c.copy(a).lerp(b, Math.pow(t, 0.8)); for (let j = 0; j < R; j++) { const A = (j / R) * 6.28319, x = Math.cos(A) * w, y = Math.sin(A) * w * th; pos.push(q.x + S.x * x + U.x * y, q.y + S.y * x + U.y * y, q.z + S.z * x + U.z * y); const k = 1 - 0.16 * Math.abs(Math.cos(A)); col.push(c.r * k, c.g * k, c.b * k); mw.push(-0.12 - 0.36 * t); if (i < n) { const p = i * R + j, r = i * R + ((j + 1) % R); idx.push(p, p + R, r, r, p + R, r + R); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('mw', new THREE.Float32BufferAttribute(mw, 1)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
/** 箍在曲线某处的环 */
export const band = (pts: P3[], f: number, R: number, w: number, c: number, c2 = c, rs = 7, ts = 20) => { const q = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), at = q.getPoint(f), t = q.getTangent(f), m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), t)).setPosition(at); return tint(new THREE.TorusGeometry(R, w, rs, ts), c, c2).applyMatrix4(m); };
export const sph = (r: number, x: number, y: number, z: number, c: number, sx = 1, sy = 1, sz = 1, c2 = c) => tint(new THREE.SphereGeometry(r, r * Math.max(sx, sy, sz) < 0.04 ? 8 : 14, r * Math.max(sx, sy, sz) < 0.04 ? 6 : 10).scale(sx, sy, sz).translate(x, y, z), c, c2);
/** 尖锥：角、牙、爪。沿曲线收尖 */
export const spike = (pts: P3[], r: number, c0: number, c1 = c0, rad = 8, seg = 10, end = 0.06) => { const g = tube(pts.map((p) => V(...p)), [r, r * 0.86, r * 0.6, r * end], { seg, rad }), p = g.attributes.position, a = new Float32Array(p.count * 3), A = C(c0), B = C(c1), c = C(0); for (let i = 0; i < p.count; i++) c.copy(A).lerp(B, Math.floor(i / (rad + 1)) / seg).toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
/** 变径管，自头至尾渐色 */
export const pipe = (pts: P3[], rs: number[], c0: number, c1 = c0, rad = 8, seg = 14, flat = 1) => { const g = tube(pts.map((p) => V(...p)), rs, { seg, rad, flat }), p = g.attributes.position, a = new Float32Array(p.count * 3), A = C(c0), B = C(c1), c = C(0); for (let i = 0; i < p.count; i++) c.copy(A).lerp(B, Math.floor(i / (rad + 1)) / seg).toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
/** 十六进制色转着色器里的线性色 */
export const lin = (h: number) => { const c = C(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
export const GOLD = 0xd9b266, JADE = 0x8fc7a4, RED = 0xb8483a;
/** 玉佩：璧、绳结、流苏 */
export function pendant(x: number, y: number, z: number, s = 1, jade = JADE, silk = RED) {
  return [tint(new THREE.TorusGeometry(0.052, 0.021, 7, 20).scale(s, s, s).translate(x, y - 0.075 * s, z), jade, 0xd8efdc), sph(0.022 * s, x, y - 0.002, z, GOLD), sph(0.02 * s, x, y - 0.15 * s, z, silk, 1.1, 0.8, 1), ...[-1, 0, 1].map((k) => pipe([[x + k * 0.008 * s, y - 0.155 * s, z], [x + k * 0.013 * s, y - 0.21 * s, z], [x + k * 0.018 * s, y - 0.27 * s, z]], [0.011 * s, 0.014 * s, 0.006 * s], silk, 0xd9745c, 5, 4))];
}
/** 铜铃 */
export const bell = (x: number, y: number, z: number, s = 1) => [sph(0.05 * s, x, y, z, 0xc8983f, 1, 0.95, 1, 0xf0d58e), tint(new THREE.TorusGeometry(0.05 * s, 0.009 * s, 5, 18).rotateX(Math.PI / 2).translate(x, y - 0.006 * s, z), 0x9a6d2c), sph(0.012 * s, x, y - 0.045 * s, z, 0x3a2a1c)];
/** 璎珞项圈：环颈一周的金圈与垂珠。ax 为倾角 */
export function collar(r: number, tilt: number, y: number, z: number, o: { band?: number; bead?: number; n?: number; sx?: number; w?: number } = {}) {
  const { band = GOLD, bead = JADE, n = 9, sx = 1, w = 0.024 } = o, m = new THREE.Matrix4().makeRotationX(tilt).setPosition(0, y, z), g: THREE.BufferGeometry[] = [tint(new THREE.TorusGeometry(r, w, 8, 36).scale(sx, 1, 1).rotateX(Math.PI / 2).scale(1, 1.5, 1), band)]; for (let i = 0; i < n; i++) { const a = ((i / (n - 1)) * 2 - 1) * 1.35, R = r + w * 0.7; g.push(sph(w * 1.15, Math.sin(a) * R * sx, -w * 1.5, Math.cos(a) * R, i % 2 ? bead : 0xf4e8cc)); } return g.map((q) => q.applyMatrix4(m));
}
/** 火焰状毛绺(肘后、肩头的焰纹) */
export const flame = (x: number, y: number, z: number, d: P3, s: number, c0: number, c1: number) => [[0, 1], [0.35, 0.75], [-0.3, 0.68]].map(([k, L]) => lock([x, y + k * 0.05 * s, z], [d[0], d[1] + k * 1.1, d[2]], 0.34 * s * L, 0.055 * s, [0, 0.45, 0], c0, c1, { thick: 0.4 }));

/** 眼：贴着皮面安放。lid 上睑压下的程度与倾斜 mood(正为怒)，line 为眼尾长 */
export function eye(r: Rig, b: string, name: string, s: number, from: P3, dir: P3, R: number, iris: number, o: { mood?: number; lid?: number; tail?: number; slit?: boolean; lidC?: number; glow?: boolean; tall?: number; part?: number } = {}) {
  const { p, n } = r.surf(b, from, dir, o.part ?? 0), tall = o.tall ?? 1.08; r.bone(name, b, p[0], p[1], p[2]);
  const z = n.clone(), x = V(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x), m = new THREE.Matrix4().makeBasis(x, y, z), put = (g: THREE.BufferGeometry, mask = -1) => r.add(name, g.applyMatrix4(m), mask), tilt = -s * (o.mood ?? 0) * 0.5;
  const lens = new THREE.SphereGeometry(R, 20, 14).scale(0.94, tall, 0.4), lp = lens.attributes.position, q = new Float32Array(lp.count * 3); for (let i = 0; i < lp.count; i++) { q[i * 3] = lp.getX(i) / R / 0.94; q[i * 3 + 1] = lp.getY(i) / R / tall; q[i * 3 + 2] = s * (o.mood ?? 0) * 0.32; }
  r.bits.push({ geo: tint(lens, iris).applyMatrix4(m), b: r.i(name), auto: false, at: null, mask: o.slit ? -3 : -2, r: q });
  // 上睑线：两头尖，眼尾上挑
  const L = o.tail ?? 0.35, pts: P3[] = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.04 - (i / 8) * 1.08), k = i / 8, out = s > 0 ? k : 1 - k; pts.push([Math.cos(a) * R * (1.02 + (out > 0.86 ? L : 0)), Math.sin(a) * R * tall * (1.02 - (o.lid ?? 0) * 0.35) + (out > 0.86 ? L * R * 0.55 : 0) + (out - 0.5) * -s * tilt * 0 + (out - 0.5) * R * (o.mood ?? 0) * 0.55, R * 0.17]); }
  if (o.slit) { const M = (o.mood ?? 0) * 0.32; pts.length = 0; for (let i = 0; i <= 6; i++) { const u = -1.05 + (i / 6) * 2.1, out = u * s, k = out > 0.9 ? L : 0; pts.push([(u + (k ? s * k : 0)) * R, (0.42 - 0.12 * M + u * s * M + (k ? k * 0.55 : 0)) * R * tall, R * (0.42 * Math.sqrt(Math.max(0, 1 - u * u * 0.8)) + 0.02)]); } }
  put(pipe(pts, [R * 0.05, R * 0.14, R * 0.17, R * 0.16, R * 0.06], 0x1c1a22, 0x1c1a22, 6, 16));
  if (o.lidC !== undefined) { const g = tint(new THREE.SphereGeometry(R * 1.1, 18, 8, 0, 6.2832, 0, Math.PI * (0.3 + (o.lid ?? 0.25) * 0.4)).scale(1, tall, 0.5), o.lidC).rotateZ(tilt * -1 * 1); put(g, 0); }
  return name;
}
export { G, V, tint, tube };
