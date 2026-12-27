import * as THREE from 'three';
import { G, GLSL_CAUST, GLSL_FADE, patch, rockMaterial } from '../render/shared';
import { canvasTex } from '../render/geo';
import type { Look } from './looks';

/** 常驻材质：跨场景复用，换场景只改 uniform，不重编译着色器。 */
const TOP = /* glsl */ `uniform vec3 uTopC; uniform float uTopK;
vec3 cap(vec3 c, vec3 wp, vec3 n){ if(uTopK<=0.) return c; float k=smoothstep(.45,.8,n.y+(vn3(wp*1.9)-.5)*.5)*uTopK; return mix(c,uTopC*(.9+.12*vn3(wp*3.)),k*smoothstep(.95-uTopK,1.15-uTopK*.8,vn3(wp*.8+4.)+uTopK*.55)); }
`;
const FULL = GLSL_FADE + GLSL_CAUST + TOP;
const kit = <T extends THREE.Material>(m: T, key: string) => patch(m, { key: `kit${key}`, fPars: FULL, fColor: `occFade(vWP); vec3 wn0=normalize(vWN)*(gl_FrontFacing?1.:-1.); diffuseColor.rgb*=.86+.24*vn3(vWP*2.7); diffuseColor.rgb=cap(diffuseColor.rgb,vWP,wn0);`, fEnd: 'outgoingLight+=diffuseColor.rgb*caust(vWP,vWN.y);' });

/** 木石漆器：顶点色 */
export const VC = kit(new THREE.MeshLambertMaterial({ vertexColors: true }), 'vc');
export const ROCK = rockMaterial(-0.12), ROCKF = rockMaterial(-0.05, true), PEAK = rockMaterial(0.02);
/** 近旁大石也要能让开镜头 */

/** 筒瓦贴图：竖向瓦垄 + 横向叠瓦，灰度，由顶点色着色 */
const tileTex = canvasTex(64, 128, (c) => {
  c.fillStyle = '#6a6a6a'; c.fillRect(0, 0, 64, 128);
  const g = c.createLinearGradient(12, 0, 52, 0); g.addColorStop(0, '#666'); g.addColorStop(0.4, '#f4f4f4'); g.addColorStop(0.6, '#d8d8d8'); g.addColorStop(1, '#5c5c5c'); c.fillStyle = g; c.fillRect(12, 0, 40, 128);
  for (let y = 0; y < 128; y += 32) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, y, 64, 4); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(12, y + 4, 40, 3); }
});
tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
export const ROOF = kit(new THREE.MeshLambertMaterial({ map: tileTex, vertexColors: true }), 'roof');
export const UNDER = kit(new THREE.MeshLambertMaterial({ color: 0x8a6048, emissive: 0x21140e, side: THREE.BackSide }), 'under');
const beamTex = canvasTex(512, 64, (c) => {
  c.fillStyle = '#3d6478'; c.fillRect(0, 0, 512, 64); c.fillStyle = '#5a8a74'; for (let i = 0; i < 4; i++) c.fillRect(64 + i * 128 - 34, 8, 68, 48);
  c.strokeStyle = '#cfb27a'; c.lineWidth = 4; c.strokeRect(3, 4, 506, 56);
  for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(32 + i * 64, 32, 14, 0, 7); c.stroke(); c.fillStyle = i % 2 ? '#b8624c' : '#e9d9ae'; c.beginPath(); c.arc(32 + i * 64, 32, 6, 0, 7); c.fill(); }
});
export const BEAM = kit(new THREE.MeshLambertMaterial({ map: beamTex, vertexColors: true }), 'beam');
/** 自发光件：灯芯、符纹、珠光。顶点色可大于 1 */
export const GLOW = patch(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), { key: 'glow', fPars: GLSL_FADE, fColor: 'occFade(vWP); diffuseColor.rgb*=.9+.1*sin(uTime*1.7+vWP.x*2.+vWP.z*3.);' });
/** 冰晶、星石、发光珊瑚：边缘透亮、内有丝缕 */
export const CRY = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), {
  key: 'cry', fPars: GLSL_FADE + GLSL_CAUST, fColor: 'occFade(vWP);',
  fEnd: /* glsl */ `vec3 vd=normalize(cameraPosition-vWP), nn=normalize(vWN); float fr=pow(1.-abs(dot(vd,nn)),2.2), vein=smoothstep(.55,.75,vn3(vWP*vec3(2.2,.9,2.2)))*.35, ss=pow(max(dot(reflect(-vd,nn),uSun),0.),40.);
    outgoingLight=mix(outgoingLight,diffuseColor.rgb,.45)+diffuseColor.rgb*(fr*1.25+vein+.06*sin(uTime*1.3+vWP.x+vWP.z))+vec3(ss)*.7; outgoingLight+=diffuseColor.rgb*caust(vWP,vWN.y)*.6;`,
});
/** 旗幡、布帘：uv.x 自系绳端向外，飘动渐强 */
export const CLOTH = patch(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { key: 'cloth', vBegin: 'float cw=uv.x; transformed+=vec3(.12,.05,.3)*cw*sin(uTime*3.2+vWP.x*1.3+vWP.z*1.1+uv.y*2.-cw*3.)*.8;', fPars: GLSL_FADE, fColor: 'occFade(vWP);' });
/** 瀑布：竖向水丝，边缘与底部化成白沫 */
export const FALL = patch(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexColors: true }), {
  key: 'fall', vPars: 'varying vec2 vU;', vBegin: 'vU=uv;', fPars: 'varying vec2 vU;',
  fColor: /* glsl */ `float a=vn2(vec2(vU.x*22.,vU.y*3.2+uTime*2.6)), b=vn2(vec2(vU.x*52.,vU.y*7.+uTime*4.1)), e=smoothstep(0.,.16,vU.x)*smoothstep(1.,.84,vU.x);
    float w=smoothstep(.42,.86,a*.62+b*.5+(1.-vU.y)*.12); diffuseColor.rgb=mix(diffuseColor.rgb*.72,vec3(1.,1.02,1.04)*mix(1.,.55,uNight),w); diffuseColor.a=e*(.42+w*.55)*smoothstep(0.,.1,vU.y)*smoothstep(1.02,.94,vU.y);`,
});
/** 光柱：林隙、水面透下的斜光 */
export const SHAFT = patch(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexColors: true, fog: false }), {
  key: 'shaft', vPars: 'varying vec2 vU;', vBegin: 'vU=uv;', fPars: 'varying vec2 vU; uniform float uMist,uDusk;', fColor: 'float sx=smoothstep(0.,.5,vU.x)*smoothstep(1.,.5,vU.x); diffuseColor.a=sx*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y)*.15*(.7+.3*sin(uTime*.4+vWP.x*.7))*smoothstep(3.,11.,length(cameraPosition-vWP))*(1.-uMist*.7)*(1.-uDusk*.85);',
});
export const KEEP = new Set<THREE.Material>([VC, ROCK, ROCKF, PEAK, ROOF, UNDER, BEAM, GLOW, CRY, CLOTH, FALL, SHAFT]);
/** 登记为常驻，换场景时不释放 */
export const keep = <T extends THREE.Material>(m: T) => { KEEP.add(m); return m; };

export function applyLook(L: Look) {
  const p = L.pal; G.uSun.value.set(...p.dir).normalize();
  G.uRkA.value.set(p.rock[0]); G.uRkB.value.set(p.rock[1]); G.uCapA.value.set(p.cap[0]); G.uCapB.value.set(p.cap[1]); G.uCapK.value = p.cap[2]; G.uTopC.value.set(p.top[0]); G.uTopK.value = p.top[1]; G.uCaust.value = L.caust ?? 0; G.uCrack.value = L.crack ?? 0;
}
/** 拆掉一处场景：几何、实例缓冲、非常驻的材质与贴图 */
export function dispose(root: THREE.Object3D) {
  root.removeFromParent(); const seen = new Set<THREE.Material>();
  root.traverse((o) => {
    const m = o as THREE.Mesh; if (!m.isMesh && !(o as THREE.Sprite).isSprite) return; if (m.geometry && !m.geometry.userData.keep && m.isMesh) m.geometry.dispose(); if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    for (const t of [m.material].flat()) { if (KEEP.has(t) || seen.has(t)) continue; seen.add(t); const map = (t as THREE.MeshBasicMaterial).map; if (map && !map.userData.keep) map.dispose(); t.dispose(); }
  });
}
