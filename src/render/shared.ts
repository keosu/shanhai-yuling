import * as THREE from 'three';

/** 全场共享的 uniform:时间、昼夜、太阳方向、主角位置。 */
export const G = {
  uTime: { value: 0 },
  uNight: { value: 0 },
  uSun: { value: new THREE.Vector3(-0.55, 0.62, 0.45).normalize() },
  uPlayer: { value: new THREE.Vector3() },
  /** 镜头关注点：平时是主角，战斗时是战场中心 */
  uFocus: { value: new THREE.Vector3() },
  /** 战斗时四周化雾的程度与雾色 */
  uMist: { value: 0 },
  uFogC: { value: new THREE.Color() },
  /** 草地踩踏图 */
  uTramp: { value: null as THREE.Texture | null },
  /** 水面涟漪:x, z, 起始时刻, 强度 */
  uRip: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, -99, 0)) },
};

export const GLSL_NOISE = /* glsl */ `
uniform float uTime; uniform float uNight; uniform vec3 uSun; uniform vec3 uPlayer; uniform vec3 uFocus;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm2(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=.5; } return s; }
float worley(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+37.)); d=min(d,length(g+o-f)); } return d; }
`;

/** 岩石着色：竖向皴纹 + 裂隙，朝上的面长青苔。 */
export const GLSL_ROCK = /* glsl */ `
vec3 rockCol(vec3 wp, vec3 n, float mossBias){
  float streak=vn3(vec3(wp.x*1.1,wp.y*.10,wp.z*1.1));
  float fine=vn3(vec3(wp.x*3.4,wp.y*.42,wp.z*3.4)+11.);
  float grain=vn3(wp*2.6);
  float strata=vn3(vec3(wp.x*.12,wp.y*1.1,wp.z*.12)+5.);
  float t=streak*.5+fine*.28+grain*.12+strata*.10;
  vec3 c=mix(vec3(.19,.215,.235),vec3(.58,.565,.53),smoothstep(.22,.74,t));
  c=mix(c,vec3(.24,.32,.28),smoothstep(.55,.8,vn3(wp*vec3(.35,.12,.35)+21.))*.4);
  float m=n.y+(vn3(wp*.55)-.5)*.75+(grain-.5)*.25+mossBias;
  vec3 moss=mix(vec3(.10,.20,.105),vec3(.27,.37,.175),vn3(wp*.9+3.));
  return mix(c,moss,smoothstep(.42,.62,m));
}
`;

/** 挡在镜头与主角之间的枝叶、梁柱以网点方式淡出。 */
export const GLSL_FADE = /* glsl */ `
void occFade(vec3 wp){
  vec3 a=cameraPosition, ab=uFocus+vec3(0.,1.1,0.)-a; float t=dot(wp-a,ab)/dot(ab,ab);
  float d=length(wp-a-ab*clamp(t,0.,1.))+smoothstep(.86,.96,t)*9.;
  float f=min(smoothstep(1.8,5.0,d),smoothstep(2.4,7.2,length(wp-a)));
  if(f<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))) discard;
}
`;

interface Patch {
  key: string;
  uniforms?: Record<string, THREE.IUniform>;
  vPars?: string; vBegin?: string;
  fPars?: string; fColor?: string; fNormal?: string; fEnd?: string;
}

/** 在 three 内置材质上插入自定义着色，保留阴影、雾、实例化。 */
export function patch<T extends THREE.Material>(mat: T, p: Patch): T {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, G, p.uniforms);
    const vary = 'varying vec3 vWP; varying vec3 vWN;\n';
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${vary}${GLSL_NOISE}${p.vPars ?? ''}`)
      .replace('#include <begin_vertex>', /* glsl */ `#include <begin_vertex>
        mat4 wM=modelMatrix;
        #ifdef USE_INSTANCING
          wM=modelMatrix*instanceMatrix;
        #endif
        vWP=(wM*vec4(transformed,1.)).xyz;
        vWN=normalize(mat3(wM)*normal);
        ${p.vBegin ?? ''}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${vary}${GLSL_NOISE}${p.fPars ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${p.fColor ?? ''}`)
      .replace('#include <opaque_fragment>', `${p.fEnd ?? ''}\n#include <opaque_fragment>`);
    if (p.fNormal) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', p.fNormal);
  };
  mat.customProgramCacheKey = () => p.key;
  return mat;
}

export const rockMaterial = (moss = 0) =>
  patch(new THREE.MeshLambertMaterial(), {
    key: `rock${moss}`,
    fPars: GLSL_ROCK,
    fColor: `diffuseColor.rgb=rockCol(vWP,normalize(vWN),${moss.toFixed(2)});`,
  });

/** 给内置材质加上遮挡淡出。 */
export const fadeable = <T extends THREE.Material>(m: T) => patch(m, { key: 'fade', fPars: GLSL_FADE, fColor: 'occFade(vWP);' });

/** 在已有材质上追加顶点形变(发丝、衣摆、鱼身)。 */
export function deform<T extends THREE.Material>(m: T, key: string, glsl: string, uniforms: Record<string, THREE.IUniform>, pars: string): T {
  const prev = m.onBeforeCompile, pk = m.customProgramCacheKey.call(m);
  m.onBeforeCompile = (s, r) => {
    prev.call(m, s, r);
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = pars + '\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n{ ${glsl} }`);
  };
  m.customProgramCacheKey = () => `${pk}|${key}`;
  return m;
}

/** 纯色/顶点色的木、石、漆面材质。 */
export const plain = (color: THREE.ColorRepresentation, o: THREE.MeshLambertMaterialParameters = {}) =>
  new THREE.MeshLambertMaterial({ color, ...o });

// ---------- 卡通角色材质 ----------
const ramp = new THREE.DataTexture(new Uint8Array([135, 135, 215, 255, 255]), 5, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
ramp.needsUpdate = true;

export function toon(o: THREE.MeshToonMaterialParameters & { rim?: number } = {}) {
  const { rim = 0.35, ...rest } = o;
  return patch(new THREE.MeshToonMaterial({ gradientMap: ramp, ...rest }), {
    key: `toon${rim}`,
    fEnd: /* glsl */ `
      float rimF=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.2);
      outgoingLight=mix(outgoingLight*.70,diffuseColor.rgb*mix(vec3(.88,.86,.88),vec3(.13,.19,.34),uNight),.38);
      outgoingLight+=mix(vec3(.55,.8,.9),vec3(.3,.55,1.),uNight)*rimF*${rim.toFixed(2)}*(.35+.65*clamp(vWN.y*.5+.5,0.,1.));`,
  });
}

/** 反面外扩描边。蒙皮网格共用骨架。 */
export function outline(mesh: THREE.Mesh, width = 0.012, color = 0x16283a) {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>\n transformed+=normalize(normal)*${width.toFixed(4)};`);
  };
  m.customProgramCacheKey = () => `ol${width}`;
  let o: THREE.Mesh;
  if (mesh instanceof THREE.SkinnedMesh) {
    const s = new THREE.SkinnedMesh(mesh.geometry, m);
    s.bind(mesh.skeleton, mesh.bindMatrix);
    o = s;
    mesh.parent!.add(o);
    o.position.copy(mesh.position); o.quaternion.copy(mesh.quaternion); o.scale.copy(mesh.scale);
  } else {
    o = new THREE.Mesh(mesh.geometry, m);
    mesh.add(o);
  }
  o.frustumCulled = false;
  return o;
}
