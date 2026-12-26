import * as THREE from 'three';
import { G, GLSL_NOISE } from '../render/shared';
import { canvasTex } from '../render/geo';
import { rng } from '../core/noise';

export function buildSky(scene: THREE.Scene) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { ...G },
    // 深度压到最远并在不透明物体之后绘制：被山树挡住的天空不再计算云层
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww; }',
    fragmentShader: /* glsl */ `
      ${GLSL_NOISE}
      uniform float uMist; uniform vec3 uFogC; varying vec3 vD;
      float puff(vec2 p){ float s=0.,a=.56; for(int i=0;i<4;i++){ s+=a*(1.-worley(p)); p=p*2.1+3.7; a*=.46; } return s; }
      float cum(vec2 p,float el){ float cov=vn2(p*.42+vec2(4.,1.)); return puff(p)+cov*.8-.90-smoothstep(.16,.60,el)*.55-smoothstep(.05,.0,el)*.3; }
      void main(){
        vec3 d=normalize(vD); float el=d.y;
        vec3 day=mix(vec3(.70,.83,.81),vec3(.30,.54,.68),smoothstep(-.02,.34,el)); day=mix(day,vec3(.13,.32,.50),smoothstep(.22,.9,el));
        vec3 nig=mix(vec3(.030,.115,.24),vec3(.004,.018,.075),smoothstep(-.05,.5,el));
        vec3 c=mix(day,nig,uNight);
        float sd=max(dot(d,uSun),0.); c+=(1.-uNight)*vec3(1.,.8,.5)*(pow(sd,12.)*.16+pow(sd,900.)*3.);
        vec2 st=floor(d.xz/(abs(d.y)+.35)*110.); float star=step(.9965,h21(st))*h21(st+3.); c+=uNight*star*smoothstep(.05,.3,el)*.8;
        vec3 md=normalize(vec3(.25,.42,-.85)); float mo=dot(d,md);
        float disc=smoothstep(.9972,.9977,mo); c=mix(c,vec3(1.05,1.08,1.)*(.82+.18*vn2(d.xy*60.)),disc*uNight); c+=uNight*vec3(.2,.35,.6)*pow(max(mo,0.),60.)*.55;
        // 卷云
        vec2 wp=d.xz/(el+.22)*1.4; float wi=fbm2(vec2(wp.x*.7+wp.y*.5+uTime*.004,wp.y*2.2)); wi=smoothstep(.50,.86,wi)*smoothstep(.12,.42,el)*.55;
        c=mix(c,mix(vec3(.95,.99,1.),vec3(.10,.17,.30),uNight),wi);
        // 积云：团块随高度收束，朝阳面提亮
        float an=atan(d.x,-d.z), sm=.5*smoothstep(2.6,3.14159,abs(an)); vec2 p=vec2(an*3.1+uTime*.004,el*7.2), lo=vec2(-.10,.16);
        float dn=cum(p,el), dl=cum(p+lo,el);
        if(sm>0.){ vec2 q=p-vec2(sign(an)*6.28319*3.1,0.); dn=mix(dn,cum(q,el),sm); dl=mix(dl,cum(q+lo,el),sm); } // 正南接缝：两侧云形交叉过渡
        float a=smoothstep(.0,.12,dn), lit=clamp(.62+(dn-dl)*2.4+el*.9,0.,1.);
        vec3 cl=mix(vec3(.60,.71,.76),vec3(1.,.975,.93),lit); cl=mix(cl,mix(vec3(.02,.05,.12),vec3(.13,.21,.36),lit),uNight);
        c=mix(c,cl,a*smoothstep(-.02,.05,el));
        c=mix(c,uFogC,uMist*mix(.96,.55,smoothstep(.1,.7,el)));
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), mat);
  m.renderOrder = 100;
  m.frustumCulled = false;
  scene.add(m);

  // 山间云雾
  const tex = canvasTex(256, 128, (c) => {
    const r = rng(3);
    for (let i = 0; i < 26; i++) {
      const x = 50 + r() * 156, y = 64 + (r() - 0.5) * 34, R = 18 + r() * 30 * (1 - Math.abs(x - 128) / 150);
      const g = c.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.fillRect(0, 0, 256, 128);
    }
  });
  const r = rng(12), mists: THREE.Sprite[] = [];
  for (let i = 0; i < 30; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.5 + r() * 0.35, fog: false }));
    const a = -Math.PI / 2 + (r() - 0.5) * 3.5, d = 52 + r() * 48;
    s.position.set(Math.cos(a) * d, 7 + r() * 15, Math.sin(a) * d - 4);
    const w = 30 + r() * 34;
    s.scale.set(w, w * 0.3, 1);
    s.userData = { x: s.position.x, v: 0.25 + r() * 0.5, ph: r() * 9, o: s.material.opacity };
    scene.add(s); mists.push(s);
  }
  return (t: number, night: number) => {
    for (const s of mists) {
      s.position.x = s.userData.x + Math.sin(t * 0.04 * s.userData.v + s.userData.ph) * 9;
      s.material.color.setRGB(0.93 - night * 0.78, 1 - night * 0.76, 1 - night * 0.62);
      s.material.opacity = s.userData.o * (1 - night * 0.45) * (1 - G.uMist.value);
    }
  };
}

/** 随风飘落的桃花瓣，始终环绕主角一带。 */
export function buildPetals(scene: THREE.Scene) {
  const n = 120, r = rng(77), g = new THREE.InstancedBufferGeometry();
  const q = new THREE.CircleGeometry(0.075, 6).scale(1, 0.68, 1);
  g.index = q.index; g.setAttribute('position', q.attributes.position);
  g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(n * 4).map(() => r()), 4));
  g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...G },
    vertexShader: /* glsl */ `
      ${GLSL_NOISE}
      attribute vec4 aS; varying float vK;
      void main(){
        vec3 B=vec3(44.,13.,44.); float t=uTime;
        vec3 p=aS.xyz*B+vec3(t*(.7+aS.w*.5)+sin(t*.8+aS.x*20.)*.6,-t*(.5+aS.w*.35),-t*.3+cos(t*.7+aS.z*20.)*.5);
        p=mod(p-uPlayer*vec3(1.,0.,1.)+vec3(22.,0.,30.),B)-vec3(22.,0.,30.)+uPlayer*vec3(1.,0.,1.); p.y+=.2;
        float a=t*(1.2+aS.w*2.)+aS.x*30.; float b=t*1.7+aS.y*30.;
        vec3 q=position; q=vec3(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a),0.); q=vec3(q.x,q.y*cos(b),q.y*sin(b));
        vK=aS.w; gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);
      }`,
    fragmentShader: 'uniform float uNight; varying float vK; void main(){ gl_FragColor=vec4(mix(vec3(.80,.52,.60),vec3(.96,.82,.85),vK)*mix(1.,.35,uNight),1.); }',
  }));
  m.frustumCulled = false;
  scene.add(m);
}
