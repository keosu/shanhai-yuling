import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** 给几何体刷一层顶点色，便于合并后共用材质。 */
export function tint(g: THREE.BufferGeometry, color: THREE.ColorRepresentation, color2?: THREE.ColorRepresentation) {
  const a = new THREE.Color(color), b = new THREE.Color(color2 ?? color), c = new THREE.Color();
  g.computeBoundingBox();
  const { min, max } = g.boundingBox!;
  const p = g.attributes.position, arr = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    c.copy(a).lerp(b, (p.getY(i) - min.y) / Math.max(1e-5, max.y - min.y)).toArray(arr, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

export function merge(list: THREE.BufferGeometry[]) {
  const fixed = list.map((g) => {
    const n = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) n.deleteAttribute(k);
    if (!n.attributes.uv) n.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
    if (!n.attributes.color) tint(n, 0xffffff);
    return n;
  });
  return mergeGeometries(fixed)!;
}

/** 沿曲线放样的管子：树干、发丝、鱼身须带都靠它。flat<1 时截面压扁。 */
export function tube(pts: THREE.Vector3[], radii: number[], o: { seg?: number; rad?: number; flat?: number } = {}) {
  const { seg = 14, rad = 8, flat = 1 } = o;
  const curve = new THREE.CatmullRomCurve3(pts);
  const fr = curve.computeFrenetFrames(seg);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const P = new THREE.Vector3(), v = new THREE.Vector3(); let last: THREE.Vector3 | null = null;
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    curve.getPoint(t, P);
    const f = t * (radii.length - 1), k = Math.min(radii.length - 2, Math.floor(f));
    const r = radii[k] + (radii[k + 1] - radii[k]) * (f - k);
    const T = fr.tangents[Math.round(t * seg)];
    // 圆截面用平行传递，扁截面固定参考方向，两者都避免标架翻转
    const side: THREE.Vector3 = flat === 1 && last ? last.clone().addScaledVector(T, -last.dot(T)).normalize() : Math.abs(T.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0).cross(T).normalize();
    if (last && side.dot(last) < 0) side.negate(); // 参考方向换边时不许翻面，否则扁带会拧成结
    const up = v.crossVectors(T, side).normalize().clone();
    side.crossVectors(up, T).normalize(); last = side;
    for (let j = 0; j <= rad; j++) {
      const a = (j / rad) * Math.PI * 2;
      pos.push(
        P.x + r * (Math.cos(a) * side.x + Math.sin(a) * up.x * flat),
        P.y + r * (Math.cos(a) * side.y + Math.sin(a) * up.y * flat),
        P.z + r * (Math.cos(a) * side.z + Math.sin(a) * up.z * flat),
      );
      uv.push(j / rad, t);
      if (i < seg && j < rad) {
        const A = i * (rad + 1) + j, B = A + rad + 1;
        idx.push(A, A + 1, B, B, A + 1, B + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function box(w: number, h: number, d: number, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  return g;
}

export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
