import * as THREE from 'three';

/** 触屏设备，与多重采样数：手机屏幕小、枝叶栏杆细，用四倍；电脑本就清楚，两倍够了，省约三毫秒 */
export const TOUCH = matchMedia('(pointer: coarse)').matches, MSAA = TOUCH ? 4 : 2;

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
  // 当前场景的调色(见 world/looks.ts，由 world/mats.ts 写入)
  uRkA: { value: new THREE.Color(0x787f84) }, uRkB: { value: new THREE.Color(0xc8c5c0) },
  /** 岩上苔或雪的两色与偏多程度 */
  uCapA: { value: new THREE.Color(0x597c5b) }, uCapB: { value: new THREE.Color(0x8ea573) }, uCapK: { value: 0 },
  /** 屋顶、摆件顶面的积雪或苔 */
  uTopC: { value: new THREE.Color(0xffffff) }, uTopK: { value: 0 },
  /** 水下光纹 */
  uCaust: { value: 0 },
  /** 场景里有没有水面：有则水线附近不作岩壁 */
  uBed: { value: 1 },
  /** 焦土裂隙的火光 */
  uCrack: { value: 0 },
  /** 施展大招时天地压暗的程度，与样貌自带的昼夜分开 */
  uDusk: { value: 0 },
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
uniform vec3 uRkA; uniform vec3 uRkB; uniform vec3 uCapA; uniform vec3 uCapB; uniform float uCapK;
vec3 rockCol(vec3 wp, vec3 n, float mossBias){
  float streak=vn3(vec3(wp.x*1.1,wp.y*.10,wp.z*1.1));
  float fine=vn3(vec3(wp.x*3.4,wp.y*.42,wp.z*3.4)+11.);
  float grain=vn3(wp*2.6);
  float strata=vn3(vec3(wp.x*.12,wp.y*1.1,wp.z*.12)+5.);
  float t=streak*.5+fine*.28+grain*.12+strata*.10;
  vec3 c=mix(uRkA,uRkB,smoothstep(.22,.74,t));
  c=mix(c,mix(uRkA,uCapB,.62),smoothstep(.55,.8,vn3(wp*vec3(.35,.12,.35)+21.))*.4);
  float m=n.y+(vn3(wp*.55)-.5)*.75+(grain-.5)*.25+mossBias+uCapK;
  vec3 moss=mix(uCapA,uCapB,vn3(wp*.9+3.));
  return mix(c,moss,smoothstep(.42,.62,m));
}
`;

/** 水下光纹：两层交叠的亮网 */
export const GLSL_CAUST = /* glsl */ `
uniform float uCaust;
vec3 caust(vec3 wp, float ny){ if(uCaust<=0.) return vec3(0.); vec2 p=wp.xz*.55+wp.y*.2; float a=worley(p+vec2(uTime*.22,uTime*.13)), b=worley(p*1.3-vec2(uTime*.17,-uTime*.2)+7.);
  return vec3(.55,.95,1.)*pow(clamp(a*.62+b*.55,0.,1.),4.)*uCaust*smoothstep(-.1,.8,ny)*.9; }
`;

/** 挡在镜头与主角之间的枝叶、梁柱淡出：按多重采样的档数过渡，档与档之间再用网点，比单纯的网点细得多，走动时不闪。 */
export const GLSL_FADE = /* glsl */ `
float occK=1.;
void occFade(vec3 wp){
  vec3 a=cameraPosition, ab=uFocus+vec3(0.,1.1,0.)-a; float t=dot(wp-a,ab)/dot(ab,ab);
  float d=length(wp-a-ab*clamp(t,0.,1.))+smoothstep(.86,.96,t)*9.;
  float f=min(smoothstep(1.8,5.0,d),smoothstep(2.4,7.2,length(wp-a)));
  occK=min(1.,floor(f*${MSAA}.+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/${MSAA}.); if(occK<=0.) discard;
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
  const fades = !!p.fColor?.includes('occFade('); if (fades && !mat.transparent) mat.alphaToCoverage = true;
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
      .replace('#include <opaque_fragment>', `${p.fEnd ?? ''}\n${fades ? 'diffuseColor.a*=occK;' : ''}\n#include <opaque_fragment>`);
    if (p.fNormal) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', p.fNormal);
  };
  mat.customProgramCacheKey = () => p.key;
  return mat;
}

export const rockMaterial = (moss = 0, fade = false) =>
  patch(new THREE.MeshLambertMaterial(), {
    key: `rock${moss}${fade}`,
    fPars: GLSL_ROCK + GLSL_CAUST + (fade ? GLSL_FADE : ''),
    fColor: `${fade ? 'occFade(vWP);' : ''}diffuseColor.rgb=rockCol(vWP,normalize(vWN),${moss.toFixed(2)});`,
    fEnd: 'outgoingLight+=diffuseColor.rgb*caust(vWP,vWN.y);',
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

// ---------- 卡通角色材质 ----------
const ramp = new THREE.DataTexture(new Uint8Array([135, 135, 215, 255, 255]), 5, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
ramp.needsUpdate = true;

/** 更柔的明暗：用在脸上，免得脸颊横着一道硬影 */
export const SOFT = new THREE.DataTexture(new Uint8Array([196, 196, 236, 255, 255]), 5, 1, THREE.RedFormat); SOFT.minFilter = SOFT.magFilter = THREE.LinearFilter; SOFT.needsUpdate = true;
export function toon(o: THREE.MeshToonMaterialParameters & { rim?: number; more?: Patch } = {}) {
  const { rim = 0.35, more, ...rest } = o;
  return patch(new THREE.MeshToonMaterial({ gradientMap: ramp, ...rest }), {
    ...more, key: `toon${rim}${more?.key ?? ''}`,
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
