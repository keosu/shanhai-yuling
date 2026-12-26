var vr=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)vr(n,r,{get:e[r],enumerable:!0});return t&1||vr(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sd=`attached`,cd=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,ee=1022,E=1023,te=1026,ne=1027,D=1028,O=1029,re=1030,ie=1031,k=1033,A=33776,ae=33777,oe=33778,se=33779,j=35840,ce=35841,M=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2201,ft=2202,N=2300,pt=2301,mt=2302,ht=2303,P=2400,gt=2401,_t=2402,vt=2500,yt=2501,bt=3200,xt=`srgb`,St=`srgb-linear`,Ct=`linear`,wt=`srgb`,Tt=7680,Et=35044,en=35048,tn=2e3;function nn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function sn(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,F(...e))}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n){return(1-n)*e+n*t}function vn(e){return 2**Math.floor(Math.log2(e))}function yn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Sn={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:I,euclideanModulo:gn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_n,damp:function(e,t,n,r){return _n(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:vn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xn,denormalize:bn},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new R,Tn=new Cn,En=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new En,tr=new En().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new En().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:St,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[St]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:t,whitePoint:r,transfer:wt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=nn(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new R,pr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=E,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=hn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cd:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cd:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],te=r[13],ne=r[2],D=r[6],O=r[10],re=r[14],ie=r[3],k=r[7],A=r[11],ae=r[15];return i[0]=a*x+o*T+s*ne+c*ie,i[4]=a*S+o*ee+s*D+c*k,i[8]=a*C+o*E+s*O+c*A,i[12]=a*w+o*te+s*re+c*ae,i[1]=l*x+u*T+d*ne+f*ie,i[5]=l*S+u*ee+d*D+f*k,i[9]=l*C+u*E+d*O+f*A,i[13]=l*w+u*te+d*re+f*ae,i[2]=p*x+m*T+h*ne+g*ie,i[6]=p*S+m*ee+h*D+g*k,i[10]=p*C+m*E+h*O+g*A,i[14]=p*w+m*te+h*re+g*ae,i[3]=_*x+v*T+y*ne+b*ie,i[7]=_*S+v*ee+y*D+b*k,i[11]=_*C+v*E+y*O+b*A,i[15]=_*w+v*te+y*re+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,E=u*g-f*m,te=d*g-f*h,ne=_*te-v*E+y*ee+b*T-x*w+S*C;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/ne;return e[0]=(o*te-s*E+c*ee)*D,e[1]=(r*E-n*te-i*ee)*D,e[2]=(m*S-h*x+g*b)*D,e[3]=(d*x-u*S-f*b)*D,e[4]=(s*T-a*te-c*w)*D,e[5]=(t*te-r*T+i*w)*D,e[6]=(h*y-p*S-g*v)*D,e[7]=(l*S-d*y+f*v)*D,e[8]=(a*E-o*T+c*C)*D,e[9]=(n*T-t*E-i*C)*D,e[10]=(p*x-m*y+g*_)*D,e[11]=(u*y-l*x-f*_)*D,e[12]=(o*w-a*ee-s*C)*D,e[13]=(t*ee-n*w+r*C)*D,e[14]=(m*v-p*b-h*_)*D,e[15]=(l*b-u*v+d*_)*D,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new R,xr=new yr,Sr=new R(0,0,0),Cr=new R(1,1,1),wr=new R,Tr=new R,Er=new R,ei=new yr,ti=new Cn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new R,oi=new Cn,si=new yr,ci=new R,li=new R,ui=new R,di=new Cn,fi=new R(1,0,0),pi=new R(0,1,0),mi=new R(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=!0,bi=!0,xi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new ni,r=new Cn,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new En}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=yi,this.matrixWorldAutoUpdate=bi,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?sn(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):sn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi=e}};xi.DEFAULT_UP=new R(0,1,0);var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=gn(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Ti[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return rr.workingToColorSpace(na.copy(this),e),Math.round(I(na.r*255,0,255))*65536+Math.round(I(na.g*255,0,255))*256+Math.round(I(na.b*255,0,255))}getHexString(e=xt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=xt){rr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea),Ei.s===0&&(Ei.h=ea.h),ea.s===0&&(ea.h=Ei.h);let n=_n(Ei.h,ea.h,t),r=_n(Ei.s,ea.s,t),i=_n(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new z;z.NAMES=Ti;var ra=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=new R,oa=new R,sa=new R,ca=new R,la=new R,ua=new R,da=new R,fa=new R,pa=new R,ma=new R,ha=new mr,ga=new mr,_a=new mr,va=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),aa.subVectors(e,t),r.cross(aa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){aa.subVectors(r,t),oa.subVectors(n,t),sa.subVectors(e,t);let a=aa.dot(aa),o=aa.dot(oa),s=aa.dot(sa),c=oa.dot(oa),l=oa.dot(sa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ca)!==null&&ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ca)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ca.x),s.addScaledVector(a,ca.y),s.addScaledVector(o,ca.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ha.setScalar(0),ga.setScalar(0),_a.setScalar(0),ha.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ha,i.x),a.addScaledVector(ga,i.y),a.addScaledVector(_a,i.z),a}static isFrontFacing(e,t,n,r){return aa.subVectors(n,t),oa.subVectors(e,t),aa.cross(oa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),aa.cross(oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;la.subVectors(r,n),ua.subVectors(i,n),fa.subVectors(e,n);let s=la.dot(fa),c=ua.dot(fa);if(s<=0&&c<=0)return t.copy(n);pa.subVectors(e,r);let l=la.dot(pa),u=ua.dot(pa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(la,a);ma.subVectors(e,i);let f=la.dot(ma),p=ua.dot(ma);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ua,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return da.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(da,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(la,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ya=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xa):xa.fromBufferAttribute(r,t),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(no),ro.subVectors(this.max,no),Ca.subVectors(e.a,no),wa.subVectors(e.b,no),Ta.subVectors(e.c,no),!so(oo,Ca,wa,Ta,ro)))return!1;Ea.subVectors(wa,Ca),eo.subVectors(Ta,wa),to.subVectors(Ca,Ta);let t=[0,-Ea.z,Ea.y,0,-eo.z,eo.y,0,-to.z,to.y,Ea.z,0,-Ea.x,eo.z,0,-eo.x,to.z,0,-to.x,-Ea.y,Ea.x,0,-eo.y,eo.x,0,-to.y,to.x,0];return so(t,Ca,wa,Ta,ro)?(io.crossVectors(Ea,eo),t=[io.x,io.y,io.z],so(t,Ca,wa,Ta,ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ba=[new R,new R,new R,new R,new R,new R,new R,new R],xa=new R,Sa=new ya,Ca=new R,wa=new R,Ta=new R,Ea=new R,eo=new R,to=new R,no=new R,ro=new R,io=new R,ao=new R,oo=[1,0,0,0,1,0,0,0,1];function so(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ao.fromArray(e,a);let o=i.x*Math.abs(ao.x)+i.y*Math.abs(ao.y)+i.z*Math.abs(ao.z),s=t.dot(ao),c=n.dot(ao),l=r.dot(ao);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var co=new R,lo=new L,uo=0,fo=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Et,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:yn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix4(e),this.setXYZ(t,co.x,co.y,co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyNormalMatrix(e),this.setXYZ(t,co.x,co.y,co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.transformDirection(e),this.setXYZ(t,co.x,co.y,co.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.round(e*t)}},po=class extends fo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends fo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends fo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new ya,go=new R,_o=new R,vo=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new yr,xo=new xi,So=new R,Co=new ya,wo=new ya,To=new R,Eo=new R,es=new R,ts=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?mo:po)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new En().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new B(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Co.min),es.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(Co.min,wo.min),es.addVectors(Co.max,wo.max),Co.expandByPoint(Eo),Co.expandByPoint(es)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&sn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){sn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fo(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Et,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=hn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var is=new R,as=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:yn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix4(e),this.setXYZ(t,is.x,is.y,is.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyNormalMatrix(e),this.setXYZ(t,is.x,is.y,is.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.transformDirection(e),this.setXYZ(t,is.x,is.y,is.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){an(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){an(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.data.array):Math.round(e*t)}},os=new R,ss=new R,cs=new En,ls=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=os.subVectors(n,t).cross(ss.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(os),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cs.getNormalMatrix(e),r=this.coplanarPoint(os).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},us=0,ds=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tt,this.stencilZFail=Tt,this.stencilZPass=Tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ls().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends ds{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,ms=new R,hs=new R,gs=new R,_s=new L,vs=new L,ys=new yr,bs=new R,xs=new R,Ss=new R,Cs=new L,ws=new L,Ts=new L,Es=class extends xi{constructor(e=new fs){if(super(),this.isSprite=!0,this.type=`Sprite`,ps===void 0){ps=new ts;let e=new ns(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute(`position`,new as(e,3,0,!1)),ps.setAttribute(`uv`,new as(e,2,3,!1))}this.geometry=ps,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&sn(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),hs.setFromMatrixScale(this.matrixWorld),ys.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-gs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ec(bs.set(-.5,-.5,0),gs,a,hs,r,i),ec(xs.set(.5,-.5,0),gs,a,hs,r,i),ec(Ss.set(.5,.5,0),gs,a,hs,r,i),Cs.set(0,0),ws.set(1,0),Ts.set(1,1);let o=e.ray.intersectTriangle(bs,xs,Ss,!1,ms);if(o===null&&(ec(xs.set(-.5,.5,0),gs,a,hs,r,i),ws.set(0,1),(o=e.ray.intersectTriangle(bs,Ss,xs,!1,ms))===null))return;let s=e.ray.origin.distanceTo(ms);s<e.near||s>e.far||t.push({distance:s,point:ms.clone(),uv:va.getInterpolation(ms,bs,xs,Ss,Cs,ws,Ts,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ec(e,t,n,r,i,a){_s.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?vs.copy(_s):(vs.x=a*_s.x-i*_s.y,vs.y=i*_s.x+a*_s.y),e.copy(t),e.x+=vs.x,e.y+=vs.y,e.applyMatrix4(ys)}var tc=new R,nc=new R,rc=new R,ic=new R,ac=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tc.copy(this.origin).addScaledVector(this.direction,t),tc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){nc.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),ic.copy(this.origin).sub(nc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rc),o=ic.dot(this.direction),s=-ic.dot(rc),c=ic.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nc).addScaledVector(rc,d),f}intersectSphere(e,t){if(e.radius<0)return null;tc.subVectors(e.center,this.origin);let n=tc.dot(this.direction),r=tc.dot(tc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,ee,E,te,ne,D,O,re,ie;if(y>=b&&y>=x?(w=s,E=u,D=p,ie=g,s>=0?(S=c,C=l,T=d,ee=f,te=m,ne=h,O=_,re=v):(S=l,C=c,T=f,ee=d,te=h,ne=m,O=v,re=_)):b>=x?(w=c,E=d,D=m,ie=_,c>=0?(S=l,C=s,T=f,ee=u,te=h,ne=p,O=v,re=g):(S=s,C=l,T=u,ee=f,te=p,ne=h,O=g,re=v)):(w=l,E=f,D=h,ie=v,l>=0?(S=s,C=c,T=u,ee=d,te=p,ne=m,O=g,re=_):(S=c,C=s,T=d,ee=u,te=m,ne=p,O=_,re=g)),w===0)return null;let k=S/w,A=C/w,ae=1/w,oe=T-k*E,se=ee-A*E,j=te-k*D,ce=ne-A*D,M=O-k*ie,le=re-A*ie,ue=M*ce-le*j,de=oe*le-se*M,fe=j*se-ce*oe;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ae*(ue*E+de*D+fe*ie);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oc=class extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sc=new yr,cc=new ac,lc=new vo,uc=new R,dc=new R,fc=new R,pc=new R,mc=new R,hc=new R,gc=new R,_c=new L,vc=new L,yc=new L,bc=new mr,xc=new mr,Sc=new R,Cc=new R,V=class extends xi{constructor(e=new ts,t=new oc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bc.fromBufferAttribute(a[e],t),o?xc.addScaledVector(bc,r):xc.addScaledVector(bc.sub(n),r))}n.add(xc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(i),cc.copy(e.ray).recast(e.near),lc.containsPoint(cc.origin)===!1&&(cc.intersectSphere(lc,uc)===null||cc.origin.distanceToSquared(uc)>(e.far-e.near)**2)||(sc.copy(i).invert(),cc.copy(e.ray).applyMatrix4(sc),(n.boundingBox===null||cc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,dc),e.getVertexAttribute(`position`,c,fc),e.getVertexAttribute(`position`,l,pc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cc.copy(s),Cc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cc);return c<n.near||c>n.far?null:{distance:c,point:Cc.clone(),object:e}}(e,t,n,r,dc,fc,pc,Sc);if(u){let t=new R;va.getBarycoord(Sc,dc,fc,pc,t),i&&(e.getVertexAttribute(`uv`,s,_c),e.getVertexAttribute(`uv`,c,vc),e.getVertexAttribute(`uv`,l,yc),u.uv=new L().addScaledVector(_c,t.x).addScaledVector(vc,t.y).addScaledVector(yc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_c),e.getVertexAttribute(`uv1`,c,vc),e.getVertexAttribute(`uv1`,l,yc),u.uv1=new L().addScaledVector(_c,t.x).addScaledVector(vc,t.y).addScaledVector(yc,t.z)),o&&(e.getVertexAttribute(`normal`,s,mc),e.getVertexAttribute(`normal`,c,hc),e.getVertexAttribute(`normal`,l,gc),u.normal=new R().addScaledVector(mc,t.x).addScaledVector(hc,t.y).addScaledVector(gc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};va.getNormal(dc,fc,pc,n.normal),u.face=n,u.barycoord=t}return u}var Tc=new mr,Ec=new mr,el=new mr,tl=new mr,nl=new mr,rl=new R,il=new vo,al=new yr,ol=new ac,sl=class extends V{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=sd,this.bindMatrix=new yr,this.bindMatrixInverse=new yr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ya),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(r),e.ray.intersectsSphere(il)!==!1&&(al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al),this.boundingBox===null||ol.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ol))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(nl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,nl),n.x=nl.x,n.y=nl.y,n.z=nl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ec.fromBufferAttribute(r.attributes.skinIndex,e),el.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Tc.copy(t),t.set(0,0,0,0)):(Tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=el.getComponent(e);if(r!==0){let i=Ec.getComponent(e);tl.copy(Tc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(tl,r)}}return t.isVector4&&(t.w=Tc.w),t.applyMatrix4(this.bindMatrixInverse)}},cl=class extends xi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ll=class extends pr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ul=new yr,dl=new yr,fl=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new yr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new yr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:dl;ul.multiplyMatrices(i,t[r]),ul.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ll(t,e,e,E,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new cl),this.bones.push(i),this.boneInverses.push(new yr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pl=class extends fo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ml=new yr,hl=new yr,gl=[],_l=new ya,vl=new yr,yl=new V,bl=new vo,xl=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ya),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),_l.copy(e.boundingBox).applyMatrix4(ml),this.boundingBox.union(_l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),bl.copy(e.boundingSphere).applyMatrix4(ml),this.boundingSphere.union(bl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),e.ray.intersectsSphere(bl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ml),hl.multiplyMatrices(n,ml),yl.matrixWorld=hl,yl.raycast(e,gl);for(let e=0,n=gl.length;e<n;e++){let n=gl[e];n.instanceId=i,n.object=this,t.push(n)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(r*this.count),r,this.count,D,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sl=new vo,Cl=new L(.5,.5),wl=new R,Tl=class{constructor(e=new ls,t=new ls,n=new ls,r=new ls,i=new ls,a=new ls){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sl)}intersectsSprite(e){return Sl.center.set(0,0,0),Sl.radius=.7071067811865476+Cl.distanceTo(e.center),Sl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},El=new yr,eu=class e{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];El.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tl),n[e].setFromProjectionMatrix(El,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tu=class extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new R,ru=new R,iu=new yr,au=new ac,ou=new vo,su=new R,cu=new R,lu=class extends xi{constructor(e=new ts,t=new tu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nu.fromBufferAttribute(t,e-1),ru.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nu.distanceTo(ru);e.setAttribute(`lineDistance`,new B(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),ou.radius+=i,e.ray.intersectsSphere(ou)===!1)return;iu.copy(r).invert(),au.copy(e.ray).applyMatrix4(iu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uu(this,e,au,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uu(this,e,au,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uu(this,e,au,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uu(this,e,au,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nu.fromBufferAttribute(s,i),ru.fromBufferAttribute(s,a),n.distanceSqToSegment(nu,ru,su,cu)>r)return;su.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var du=new R,fu=new R,pu=class extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)du.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+du.distanceTo(fu);e.setAttribute(`lineDistance`,new B(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mu=class extends lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},hu=class extends ds{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new yr,_u=new ac,vu=new vo,yu=new R,bu=class extends xi{constructor(e=new ts,t=new hu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),vu.radius+=i,e.ray.intersectsSphere(vu)===!1)return;gu.copy(r).invert(),_u.copy(e.ray).applyMatrix4(gu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yu.fromBufferAttribute(l,n),xu(yu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yu.fromBufferAttribute(l,a),xu(yu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xu(e,t,n,r,i,a,o){let s=_u.distanceSqToPoint(e);if(s<n){let n=new R;_u.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Su=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends pr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wu=class extends pr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=te,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tu=class extends wu{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=te){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eu=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ed=class e extends ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},td=class e extends ts{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`normal`,new B(o,3)),this.setAttribute(`uv`,new B(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nd=class e extends ts{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends nd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},id=class e extends ts{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new B(i,3)),this.setAttribute(`normal`,new B(i.slice(),3)),this.setAttribute(`uv`,new B(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ad=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new L:new R);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new yr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(I(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(I(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},od=class extends ad{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends od{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ld=new R,ud=new R,dd=new r,fd=new r,pd=new r,md=class extends ad{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ud.subVectors(n[0],n[1]).add(n[0]),s=ud);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ld.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ld),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dd.calc(o),fd.calc(o),pd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function gd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function _d(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var vd=class extends ad{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_d(e,n.x,r.x,i.x,a.x),_d(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends ad{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(_d(e,n.x,r.x,i.x,a.x),_d(e,n.y,r.y,i.y,a.y),_d(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bd=class extends ad{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends ad{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends ad{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=this.v0,r=this.v1,i=this.v2;return t.set(gd(e,n.x,r.x,i.x),gd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends ad{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(gd(e,n.x,r.x,i.x),gd(e,n.y,r.y,i.y),gd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wd=class extends ad{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(hd(a,o.x,s.x,c.x,l.x),hd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:md,CubicBezierCurve:vd,CubicBezierCurve3:yd,EllipseCurve:od,LineCurve:bd,LineCurve3:xd,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:Cd,SplineCurve:wd}),Ed=class extends ad{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ef=class extends Ed{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bd(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sd(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new vd(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new od(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tf=class extends ef{constructor(e){super(e),this.uuid=hn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ef().fromJSON(n))}return this}};function nf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hf(o))}i.sort(df);for(let e=0;e<i.length;e++)n=ff(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return of(a,o,n,s,c,l,0),o}function rf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ef(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ef(i/r|0,e[i],e[i+1],a);return a&&bf(a,a.next)&&(ep(a),a=a.next),a}function af(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bf(n,n.next)||yf(n.prev,n,n.next)===0)){if(ep(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function of(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cf(e,r,i,a):sf(e))t.push(c.i,e.i,l.i),ep(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lf(af(e),t),of(e,t,n,r,i,a,2)):o===2&&uf(e,t,n,r,i,a):of(af(e),t,n,r,i,a,1);break}}}function sf(e){let t=e.prev,n=e.next;if(yf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_f(r,o,i,s,a,c,p.x,p.y)&&yf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cf(e,t,n,r){let i=e.prev,a=e.next;if(yf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mf(f,p,t,n,r),_=mf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_f(o,l,s,u,c,d,v.x,v.y)&&yf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_f(o,l,s,u,c,d,y.x,y.y)&&yf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_f(o,l,s,u,c,d,v.x,v.y)&&yf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_f(o,l,s,u,c,d,y.x,y.y)&&yf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bf(r,i)&&xf(r,n,n.next,i)&&wf(r,i)&&wf(i,r)&&(t.push(r.i,n.i,i.i),ep(n),ep(n.next),n=e=i),n=n.next}while(n!==e);return af(n)}function uf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vf(o,e)){let s=Tf(o,e);o=af(o,o.next),s=af(s,s.next),of(o,t,n,r,i,a,0),of(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function df(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ff(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bf(e,n))return n;do{if(bf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Tf(n,e);return af(r,r.next),af(n,n.next)}function pf(e,t){return yf(e.prev,e,t.prev)<0&&yf(t.next,e,e.next)<0}function mf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _f(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gf(e,t,n,r,i,a,o,s)}function vf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wf(e,t)&&wf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yf(e.prev,e,t.prev)||yf(e,t.prev,t))||bf(e,t)&&yf(e.prev,e,e.next)>0&&yf(t.prev,t,t.next)>0)}function yf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bf(e,t){return e.x===t.x&&e.y===t.y}function xf(e,t,n,r){let i=Cf(yf(e,t,n)),a=Cf(yf(e,t,r)),o=Cf(yf(n,r,e)),s=Cf(yf(n,r,t));return!!(i!==a&&o!==s||i===0&&Sf(e,n,t)||a===0&&Sf(e,r,t)||o===0&&Sf(n,e,r)||s===0&&Sf(n,t,r))}function Sf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cf(e){return e>0?1:e<0?-1:0}function wf(e,t){return yf(e.prev,e,e.next)<0?yf(e,t,e.next)>=0&&yf(e,e.prev,t)>=0:yf(e,t,e.prev)<0||yf(e,e.next,t)<0}function Tf(e,t){let n=tp(e.i,e.x,e.y),r=tp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ef(e,t,n,r){let i=tp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ep(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var np=class{static triangulate(e,t,n=2){return nf(e,t,n)}},rp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ip(e),ap(n,e);let a=e.length;t.forEach(ip);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ap(n,t[e]);let o=np.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ip(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ap(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var op=class e extends ts{constructor(e=new tf([new L(.5,.5),new L(-.5,.5),new L(-.5,-.5),new L(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new B(r,3)),this.setAttribute(`uv`,new B(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?sp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new R,b=new R,x=new R}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let ee=w.length,E=C;for(let e=0;e<ee;e++){let t=w[e];C=C.concat(t)}function te(e,t,n){return t||sn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ne=C.length;function D(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new L(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new L(r/a,i/a)}let O=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),O[e]=D(E[e],E[n],E[r]);let re=[],ie,k=O.concat();for(let e=0,t=ee;e<t;e++){let t=w[e];ie=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ie[e]=D(t[e],t[r],t[i]);re.push(ie),k=k.concat(ie)}let A;if(p===0)A=rp.triangulateShape(E,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=E.length;t<n;t++){let n=te(E[t],O[t],a);j(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=ee;e<n;e++){let n=w[e];ie=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=te(n[e],ie[e],a);j(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}A=rp.triangulateShape(e,t)}let ae=A.length,oe=d+f;for(let e=0;e<ne;e++){let t=l?te(C[e],k[e],oe):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),j(x.x,x.y,x.z)):j(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ne;t++){let n=l?te(C[t],k[t],oe):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),j(x.x,x.y,x.z)):j(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=te(E[e],O[e],r);j(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ie=re[e];for(let e=0,i=t.length;e<i;e++){let i=te(t[e],ie[e],r);_?j(i.x,i.y+g[s-1].y,g[s-1].x+n):j(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ne*e;for(let e=0;e<ae;e++){let n=A[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ne*e;for(let e=0;e<ae;e++){let n=A[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ae;e++){let t=A[e];ce(t[2],t[1],t[0])}for(let e=0;e<ae;e++){let t=A[e];ce(t[0]+ne*s,t[1]+ne*s,t[2]+ne*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;se(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ne*e,a=ne*(e+1);M(t+r+n,t+i+n,t+i+a,t+r+a)}}}function j(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function M(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Td[i.type]().fromJSON(i)),new e(r,t.options)}},sp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new L(a,o),new L(s,c),new L(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new L(o,1-c),new L(l,1-d),new L(f,1-m),new L(h,1-_)]:[new L(s,1-c),new L(u,1-d),new L(p,1-m),new L(g,1-_)]}},cp=class e extends id{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lp=class e extends ts{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=I(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},up=class e extends ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dp=class e extends ts{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new R,p=new L;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new B(s,3)),this.setAttribute(`normal`,new B(c,3)),this.setAttribute(`uv`,new B(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fp=class e extends ts{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pp=class e extends ts{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function mp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gp(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hp(e){let t={};for(let n=0;n<e.length;n++){let r=mp(e[n]);for(let e in r)t[e]=r[e]}return t}function gp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _p(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var vp={clone:mp,merge:hp},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xp=class extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sp=class extends xp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cp=class extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wp=class extends Cp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return I(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Tp=class extends ds{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new z(0xffffff),this.specular=new z(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ep=class extends ds{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new z(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},em=class extends ds{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tm=class extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nm=class extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function im(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function am(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function om(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var sm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cm=class extends sm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lm=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},um=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dm=class extends sm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mm(n,t,g,y,r);i[p]=fm(x,o,_,b,m)}return i}};function fm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rm(t,this.TimeBufferType),this.values=rm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rm(e.times,Array),values:rm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),im(e.settings)&&(n.settings={inTangents:rm(e.settings.inTangents,Array),outTangents:rm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case N:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return N;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;im(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;im(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(sn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(sn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){sn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){sn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){sn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,im(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _m(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hm.prototype.ValueTypeName=``,hm.prototype.TimeBufferType=Float32Array,hm.prototype.ValueBufferType=Float32Array,hm.prototype.DefaultInterpolation=pt;var vm=class extends hm{constructor(e,t,n){super(e,t,n)}};vm.prototype.ValueTypeName=`bool`,vm.prototype.ValueBufferType=Array,vm.prototype.DefaultInterpolation=N,vm.prototype.InterpolantFactoryMethodLinear=void 0,vm.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};ym.prototype.ValueTypeName=`color`;var bm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`number`;var xm=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}};Sm.prototype.ValueTypeName=`quaternion`,Sm.prototype.InterpolantFactoryMethodSmooth=void 0;var Cm=class extends hm{constructor(e,t,n){super(e,t,n)}};Cm.prototype.ValueTypeName=`string`,Cm.prototype.ValueBufferType=Array,Cm.prototype.DefaultInterpolation=N,Cm.prototype.InterpolantFactoryMethodLinear=void 0,Cm.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends hm{constructor(e,t,n,r){super(e,t,n,r)}};wm.prototype.ValueTypeName=`vector`;var Tm=class{constructor(e=``,t=-1,n=[],r=vt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Em(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(hm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=am(o);o=om(o,1,c),s=om(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new bm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Em(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return bm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return wm;case`color`:return ym;case`quaternion`:return Sm;case`bool`:case`boolean`:return vm;case`string`:return Cm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),im(e.settings)&&(n.settings={inTangents:rm(e.settings.inTangents,Float32Array),outTangents:rm(e.settings.outTangents,Float32Array)}),n}var eh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(th(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!th(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function th(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var nh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},rh=class{constructor(e){this.manager=e===void 0?nh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ih={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},oh=class extends rh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=eh.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ih[e]!==void 0){ih[e].push({onLoad:t,onProgress:n,onError:r});return}ih[e]=[],ih[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ih[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ah(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{eh.add(`file:${e}`,t);let n=ih[e];delete ih[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ih[e];if(n===void 0)throw this.manager.itemError(e),t;delete ih[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},sh=new WeakMap,ch=class extends rh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=eh.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=sh.get(a);e===void 0&&(e=[],sh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=nn(`img`);function s(){l(),t&&t(this);let n=sh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}sh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),eh.remove(`image:${e}`);let n=sh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}sh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),eh.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},lh=class extends rh{constructor(e){super(e)}load(e,t,n,r){let i=new pr,a=new ch(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},uh=class extends xi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dh=class extends uh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new yr,ph=new R,mh=new R,hh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new yr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new mr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=new R,_h=new Cn,vh=new R,yh=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gh,_h,vh),vh.x===1&&vh.y===1&&vh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,_h,vh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gh,_h,vh),vh.x===1&&vh.y===1&&vh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,_h,vh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bh=new R,xh=new L,Sh=new L,Ch=class extends yh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bh.x,bh.y).multiplyScalar(-e/bh.z),bh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bh.x,bh.y).multiplyScalar(-e/bh.z)}getViewSize(e,t){return this.getViewBounds(e,xh,Sh),t.subVectors(Sh,xh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends hh{constructor(){super(new Ch(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Th=class extends uh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eh=class extends hh{constructor(){super(new Ch(90,1,.5,500)),this.isPointLightShadow=!0}},eg=class extends uh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tg=class extends yh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ng=class extends hh{constructor(){super(new tg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rg=class extends uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new ng}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ig=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ag=class extends ts{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},og=new WeakMap,sg=class extends rh{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=eh.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{og.has(a)===!0?(r&&r(og.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return eh.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),og.set(s,t),eh.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});eh.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cg=-90,lg=1,ug=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ch(cg,lg,e,t);r.layers=this.layers,this.add(r);let i=new Ch(cg,lg,e,t);i.layers=this.layers,this.add(i);let a=new Ch(cg,lg,e,t);a.layers=this.layers,this.add(a);let o=new Ch(cg,lg,e,t);o.layers=this.layers,this.add(o);let s=new Ch(cg,lg,e,t);s.layers=this.layers,this.add(s);let c=new Ch(cg,lg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dg=class extends Ch{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fg=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pg.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function pg(){this._document.hidden===!1&&this.reset()}var mg=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Cn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Cn.multiplyQuaternionsFlat(e,a,e,t,e,n),Cn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},hg=RegExp(`[\\[\\]\\.:\\/]`,`g`),gg=`[^\\[\\]\\.:\\/]`,_g=`((?:WC+[\\/:])*)`.replace(`WC`,gg),vg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gg),yg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gg),bg=RegExp(`^`+_g+`([^\\[\\]:\\/]+)?`+vg+yg+`$`),xg=[`material`,`materials`,`bones`,`map`],Sg=[`__proto__`,`constructor`,`prototype`],Cg=class{constructor(e,t,n){let r=n||wg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hg,``)}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sg.includes(r)||Sg.includes(n.objectIndex)||Sg.includes(i)||Sg.includes(a)){sn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){sn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){sn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){sn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){sn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){sn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){sn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){sn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wg.Composite=Cg,wg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wg.prototype.GetterByBindingType=[wg.prototype._getValue_direct,wg.prototype._getValue_array,wg.prototype._getValue_arrayElement,wg.prototype._getValue_toArray],wg.prototype.SetterByBindingTypeAndVersioning=[[wg.prototype._setValue_direct,wg.prototype._setValue_direct_setNeedsUpdate,wg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_array,wg.prototype._setValue_array_setNeedsUpdate,wg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_arrayElement,wg.prototype._setValue_arrayElement_setNeedsUpdate,wg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wg.prototype._setValue_fromArray,wg.prototype._setValue_fromArray_setNeedsUpdate,wg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:P,endingEnd:P};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=dt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case yt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case vt:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ft;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=gt,r.endingEnd=gt):(r.endingStart=e?this.zeroSlopeAtStart?gt:P:_t,r.endingEnd=t?this.zeroSlopeAtEnd?gt:P:_t),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Eg=new Float32Array(1),e_=class extends un{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new mg(wg.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new lm(new Float32Array(2),new Float32Array(2),1,Eg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Tm.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?vt:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Tg(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Tm.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},t_=new yr,n_=class{constructor(e,t,n=0,r=1/0){this.ray=new ac(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ri,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):sn(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return t_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t_),this}intersectObject(e,t=!0,n=[]){return i_(e,this,n,t),n.sort(r_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)i_(e[r],this,n,t);return n.sort(r_),n}};function r_(e,t){return e.distance-t.distance}function i_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)i_(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var a_=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),o_=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&F(`DataUtils.toHalfFloat(): Value out of range.`),e=I(e,-65504,65504),a_.floatView[0]=e;let t=a_.uint32View[0],n=t>>23&511;return a_.baseTable[n]+((t&8388607)>>a_.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return a_.uint32View[0]=a_.mantissaTable[a_.offsetTable[t]+(e&1023)]+a_.exponentTable[t],a_.floatView[0]}(e)}};function s_(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case D:case O:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case E:case k:return e*t*4/i.components*i.byteLength;case A:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case le:return Math.max(e,16)*Math.max(t,8)/4;case j:case M:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function c_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function l_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var u_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},d_=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ed(5,5,5),i=new xp({name:`CubemapFromEquirect`,uniforms:mp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new ug(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},f_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ug(1,10,null),this._boxMesh=new V(new ed(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function p_(e,t,n){return new d_(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:St,depthBuffer:n})}function m_(e,t,n){return new xp({name:e,uniforms:t,vertexShader:u_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function h_(e){return m_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g_(e){return m_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var __=256,v_=256,y_=512,b_=class{constructor(e){this._cubeMapGenerator=new f_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vn(6/i),16),__),o=Math.min(2*a,v_),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=p_(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vn(n),v_),y_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=p_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},H={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},envMapRotation:{value:new En},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},x_={basic:{uniforms:hp([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:u_.meshbasic_vert,fragmentShader:u_.meshbasic_frag},lambert:{uniforms:hp([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:u_.meshlambert_vert,fragmentShader:u_.meshlambert_frag},phong:{uniforms:hp([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:u_.meshphong_vert,fragmentShader:u_.meshphong_frag},standard:{uniforms:hp([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:u_.meshphysical_vert,fragmentShader:u_.meshphysical_frag},toon:{uniforms:hp([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new z(0)}}]),vertexShader:u_.meshtoon_vert,fragmentShader:u_.meshtoon_frag},matcap:{uniforms:hp([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:u_.meshmatcap_vert,fragmentShader:u_.meshmatcap_frag},points:{uniforms:hp([H.points,H.fog]),vertexShader:u_.points_vert,fragmentShader:u_.points_frag},dashed:{uniforms:hp([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:u_.linedashed_vert,fragmentShader:u_.linedashed_frag},depth:{uniforms:hp([H.common,H.displacementmap]),vertexShader:u_.depth_vert,fragmentShader:u_.depth_frag},normal:{uniforms:hp([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:u_.meshnormal_vert,fragmentShader:u_.meshnormal_frag},sprite:{uniforms:hp([H.sprite,H.fog]),vertexShader:u_.sprite_vert,fragmentShader:u_.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:u_.background_vert,fragmentShader:u_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new En}},vertexShader:u_.backgroundCube_vert,fragmentShader:u_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:u_.cube_vert,fragmentShader:u_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:u_.equirect_vert,fragmentShader:u_.equirect_frag},distance:{uniforms:hp([H.common,H.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:u_.distance_vert,fragmentShader:u_.distance_frag},shadow:{uniforms:hp([H.lights,H.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:u_.shadow_vert,fragmentShader:u_.shadow_frag}};x_.physical={uniforms:hp([x_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new En},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:u_.meshphysical_vert,fragmentShader:u_.meshphysical_frag};var S_={r:0,b:0,g:0},C_=new yr,w_=new En;w_.set(-1,0,0,0,1,0,0,0,1);function T_(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new b_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(S_,_p(e)),n.buffers.color.setClear(S_.r,S_.g,S_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new ed(1,1,1),new xp({name:`BackgroundCubeMaterial`,uniforms:mp(x_.backgroundCube.uniforms),vertexShader:x_.backgroundCube.vertexShader,fragmentShader:x_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(w_),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==wt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new up(2,2),new xp({name:`BackgroundMaterial`,uniforms:mp(x_.background.uniforms),vertexShader:x_.background.vertexShader,fragmentShader:x_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==wt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function E_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ls,s=new En,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r1=256,i1=3,a1=20,o1=256,s1=16,c1=3,l1=new R,u1=new z,d1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new f_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u1));let h=new ug(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r1,vn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p_(e,!1,!1),n=Math.log2(e)-i1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=m_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new d1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new d_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mo:po)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sn(`WebGLInfo: Unknown draw mode:`,r)}}}}function _1(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _r(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new L(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b1(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ts;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new tg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new gr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wu(t,n),a===!0&&(l.format=ne,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x1=new pr,S1=new wu(1,1),C1=new Tu(1),w1=new _r,T1=new t,E1=new Su,e0=[],t0=[],n0=new Float32Array(16),r0=new Float32Array(9),i0=new Float32Array(4);function a0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e0[i];if(a===void 0&&(a=new Float32Array(i),e0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c0(e,t){let n=t0[t];n===void 0&&(n=new Int32Array(t),t0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o0(n,t))return;e.uniform2fv(this.addr,t),s0(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o0(n,t))return;e.uniform3fv(this.addr,t),s0(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o0(n,t))return;e.uniform4fv(this.addr,t),s0(n,t)}}function p0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s0(n,t)}else{if(o0(n,r))return;i0.set(r),e.uniformMatrix2fv(this.addr,!1,i0),s0(n,r)}}function m0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s0(n,t)}else{if(o0(n,r))return;r0.set(r),e.uniformMatrix3fv(this.addr,!1,r0),s0(n,r)}}function h0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s0(n,t)}else{if(o0(n,r))return;n0.set(r),e.uniformMatrix4fv(this.addr,!1,n0),s0(n,r)}}function g0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o0(n,t))return;e.uniform2iv(this.addr,t),s0(n,t)}}function v0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o0(n,t))return;e.uniform3iv(this.addr,t),s0(n,t)}}function y0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o0(n,t))return;e.uniform4iv(this.addr,t),s0(n,t)}}function b0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o0(n,t))return;e.uniform2uiv(this.addr,t),s0(n,t)}}function S0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o0(n,t))return;e.uniform3uiv(this.addr,t),s0(n,t)}}function C0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o0(n,t))return;e.uniform4uiv(this.addr,t),s0(n,t)}}function w0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w0(S1):x1,n.setTexture2D(t||a,i)}function E0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T1,i)}function ev(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w0(C1):E1,n.setTextureCube(t||a,i)}function tv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w1,i)}function nv(e,t){e.uniform1fv(this.addr,t)}function rv(e,t){let n=a0(t,this.size,2);e.uniform2fv(this.addr,n)}function iv(e,t){let n=a0(t,this.size,3);e.uniform3fv(this.addr,n)}function av(e,t){let n=a0(t,this.size,4);e.uniform4fv(this.addr,n)}function ov(e,t){let n=a0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sv(e,t){let n=a0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cv(e,t){let n=a0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lv(e,t){e.uniform1iv(this.addr,t)}function uv(e,t){e.uniform2iv(this.addr,t)}function dv(e,t){e.uniform3iv(this.addr,t)}function fv(e,t){e.uniform4iv(this.addr,t)}function pv(e,t){e.uniform1uiv(this.addr,t)}function mv(e,t){e.uniform2uiv(this.addr,t)}function hv(e,t){e.uniform3uiv(this.addr,t)}function gv(e,t){e.uniform4uiv(this.addr,t)}function _v(e,t,n){let r=this.cache,i=t.length,a=c0(n,i),o;o0(r,a)||(e.uniform1iv(this.addr,a),s0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w0(S1):x1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vv(e,t,n){let r=this.cache,i=t.length,a=c0(n,i);o0(r,a)||(e.uniform1iv(this.addr,a),s0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T1,a[e])}function yv(e,t,n){let r=this.cache,i=t.length,a=c0(n,i),o;o0(r,a)||(e.uniform1iv(this.addr,a),s0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w0(C1):E1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bv(e,t,n){let r=this.cache,i=t.length,a=c0(n,i);o0(r,a)||(e.uniform1iv(this.addr,a),s0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w1,a[e])}var xv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return l0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return h0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return b0;case 36294:return x0;case 36295:return S0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}(t.type)}},Sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return nv;case 35664:return rv;case 35665:return iv;case 35666:return av;case 35674:return ov;case 35675:return sv;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return hv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return bv}}(t.type)}},Cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wv=/(\w+)(\])?(\[|\.)?/g;function Tv(e,t){e.seq.push(t),e.map[t.id]=t}function Ev(e,t,n){let r=e.name,i=r.length;for(wv.lastIndex=0;;){let a=wv.exec(r),o=wv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tv(n,l===void 0?new xv(s,e,t):new Sv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cv(s),Tv(n,e)),n=e}}}var ey=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ev(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ty(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ny=37297,ry=0,iy=new En;function ay(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var oy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sy=new R;function cy(e){return e!==``}function ly(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fy(e){return e.replace(dy,py)}function py(e,t){let n=u_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fy(n)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hy(e){return e.replace(my,gy)}function gy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _y(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yy={302:`ENVMAP_MODE_REFRACTION`},by={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:by[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cy).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cy).join(`
`)).length>0&&(g+=`
`)):(h=[_y(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cy).join(`
`),g=[_y(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:u_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=oy[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,u_.colorspace_pars_fragment,function(e,t){let n=function(e){rr._getMatrix(iy,rr.workingColorSpace,e);let t=`mat3( ${iy.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case Ct:return[t,`LinearTransferOETF`];case wt:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(sy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sy.x.toFixed(4)}, ${sy.y.toFixed(4)}, ${sy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cy).join(`
`)),o=fy(o),o=ly(o,n),o=uy(o,n),s=fy(s),s=ly(s,n),s=uy(s,n),o=hy(o),s=hy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ty(i,i.VERTEX_SHADER,v),x=ty(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ay(i,b,`vertex`),n=ay(i,x,`fragment`);sn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ey(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ny)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sy=0,Cy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wy(e),t.set(e,n)),n}},wy=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function Ty(e,t,n,r,i,a){let o=new ri,s=new Cy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,ee=0,E,te,ne,D;if(v.morphAttributes.position!==void 0&&(ee=1),v.morphAttributes.normal!==void 0&&(ee=2),v.morphAttributes.color!==void 0&&(ee=3),S){let e=x_[S];E=e.vertexShader,te=e.fragmentShader}else{E=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,D=t.id}let O=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,A=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,j=!!i.aoMap,ce=!!i.lightMap,M=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,N=!!i.extensions,pt=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?mt.length-1:null,envMapSize:se?mt[0].width:null,aoMap:j,lightMap:ce,bumpMap:M,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:j&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:M&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(A||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=x_[t];n=vp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ey(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e2),r.length>1&&r.sort(t||t2),i.length>1&&i.sort(t||t2)}}}function r2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n2,e.set(t,[i])):n>=r.length?(i=new n2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new z};break;case`SpotLight`:n={position:new R,direction:new R,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var a2=0;function o2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s2(e){let t=new i2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c2(e){let t=new s2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c2(e),t.set(n,[a])):r>=i.length?(a=new c2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f2=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],p2=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],m2=new yr,h2=new R,g2=new R;function _2(e,t,n){let r=new Tl,i=new L,a=new L,s=new mr,c=new tm,u=new nm,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new xp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:u2,fragmentShader:d2}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ts;g.setAttribute(`position`,new fo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){F(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gr(i.x,i.y,{format:re,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new wu(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=te,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new d_(i.x),p.map.depthTexture=new Tu(i.x,_)):(p.map=new gr(i.x,i.y),p.map.depthTexture=new wu(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=te,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h2.setFromMatrixPosition(d.matrixWorld),e.position.copy(h2),g2.copy(e.position),g2.add(f2[t]),e.up.copy(p2[t]),e.lookAt(g2),e.updateMatrixWorld(),n.makeTranslation(-h2.x,-h2.y,-h2.z),m2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(m2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(i.x,i.y,{format:re,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v2(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(re)[1]),D=O>=1);let ie=null,k={},A=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new mr().fromArray(A),se=new mr().fromArray(ae);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),M(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),M(e.CULL_FACE),fe(0);function M(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(M(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(M(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(M(e.POLYGON_OFFSET_FILL),(E!==n||te!==i)&&(E=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:M,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):M(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==ee&&(D&&e.lineWidth(t),ee=t)},setPolygonOffset:he,setScissorTest:function(t){t?M(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,k={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,te=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y2(e,t,n,r,f,p,m){let h=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new L,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):nn(`canvas`)}function ee(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function te(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ct:rr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ie(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,S.add(t),C.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function ae(e){se(e.target)}function oe(e){j(e.target)}function se(e){e.removeEventListener(`dispose`,ae),A(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function j(t){t.removeEventListener(`dispose`,oe),A(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),m.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],m.memory.textures--}let M=0;function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=he(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=rr.getPrimaries(rr.workingColorSpace),r=i.colorSpace===``?null:rr.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!d?m[e]=ee(i.image[e],!0,f.maxCubemapSize):m[e]=d?i.image[e].image:i.image[e],m[e]=Te(i,m[e]);let h=m[0],g=p.convert(i.format,i.colorSpace),_=p.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=ie(i,h),C;if(me(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=re(i.format===ne,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&te(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[cd]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},fe={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,i){let a=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||c!==1003&&c!==1004)&&cn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=o,c=c!==1003&&c!==1006&&i.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,f.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),k(n));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=he(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=i.colorSpace===``?null:rr.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=ee(i.image,!1,f.maxTextureSize);r=Te(i,r);let u=p.convert(i.format,i.colorSpace),d=p.convert(i.type),m=O(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);me(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,b=c.dataReady,x=ie(i,r);if(i.isDepthTexture)m=re(i.format===ne,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=s_(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,d,h.data):u===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=s_(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),y.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,m,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,d,r);E(i)&&i.mipmapsAutoUpdate===!0&&te(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a,o,s,c){let l=p.convert(a.format,a.colorSpace),u=p.convert(a.type),d=O(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),m=r.get(a);if(m.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,m.__webglTexture,0,Ce(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,m.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=p.convert(a.format,a.colorSpace),s=p.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);we(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):le(i.depthTexture,0);let l=s.__webglTexture,u=Ce(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)we(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(f.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sn(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=function(){let e=M;return e>=f.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+f.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,oe),k(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,m.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),m.memory.textures++)}if(t.samples>0&&we(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=p.convert(r.format,r.colorSpace),o=p.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?te(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),me(l,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&te(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?te(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),te(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):se(t))}S.clear(),y.clear()}}function b2(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,C2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xp({vertexShader:x2,fragmentShader:S2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new up(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w2=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new C2,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new L,ee=null,D=null,O=new Ch;O.viewport=new mr;let re=new Ch;re.viewport=new mr;let ie=[O,re],k=new dg,A=null,ae=null;function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}A=null,ae=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,j),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ne:te,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gr(d.textureWidth,d.textureHeight,{format:E,type:f,depthTexture:new wu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new gr(p.framebufferWidth,p.framebufferHeight,{format:E,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=re.near=O.near=t,k.far=re.far=O.far=n,(A!==k.near||ae!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,ae=k.far),k.layers.mask=e.layers.mask|6,O.layers.mask=k.layers.mask&-5,re.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ce(k,i);for(let e=0;e<a.length;e++)ce(a[e],i);k.projectionMatrix.copy(O.projectionMatrix),k.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let M=null,le=new c_;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ie[n];o===void 0&&(o=new Ch,o.layers.enable(n),o.viewport=new mr,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Eu,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},T2=new yr,E2=new En;E2.set(-1,0,0,0,1,0,0,0,1);function e4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_p(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r4=null,i4=class{constructor(e={}){let{canvas:t=function(){let e=nn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=f}=e;this.isWebGLRenderer=!0;let C;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=n.getContextAttributes().alpha}else C=o;let w=v,T=new Set([k,ie,O]),ee=new Set([f,_,h,S,b,x]),E=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,ae=[],oe=[],se=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ce=!1,M=null,le=null,ue=null,de=null;this._outputColorSpace=xt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new mr,ve=new mr,ye=null,be=new z(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new mr(0,0,Se,Ce),tt=new mr(0,0,Se,Ce),nt=!1,rt=new Tl,it=new eu,at=!1,ot=!1,st=new yr,ct=new R,lt=new mr,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let N=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,P,gt,_t,vt,yt,bt,St,Ct,wt,Tt,Et,en,rn,on,cn,ln,un,dn,fn,pn,mn;try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),N===null){let t=`webgl2`;if((N=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}hn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),sn(`WebGLRenderer: `+e.message),e}function hn(){mt=new p1(N),mt.init(),fn=new b2(N,mt),ht=new t1(N,mt,e,fn),P=new v2(N,mt),ht.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),le=N.createFramebuffer(),ue=N.createFramebuffer(),de=N.createFramebuffer(),gt=new g1(N),_t=new Ey,vt=new y2(N,mt,P,_t,ht,fn,gt),yt=new f1(j),bt=new l_(N),pn=new E_(N,bt),St=new m1(N,bt,gt,pn),Ct=new v1(N,St,bt,pn,gt),ln=new _1(N,ht,vt),rn=new n1(_t),wt=new Ty(j,yt,mt,ht,pn,rn),Tt=new e4(j,_t),Et=new r2,en=new l2(mt),cn=new T_(j,yt,P,Ct,C,c),on=new _2(j,Ct,ht),mn=new t4(N,gt,ht,P),un=new e1(N,mt,gt),dn=new h1(N,mt,gt),gt.programs=wt.programs,j.capabilities=ht,j.extensions=mt,j.properties=_t,j.renderLists=Et,j.shadowMap=on,j.state=P,j.info=gt}w!==1009&&(se=new b1(w,t.width,t.height,s,r,a));let I=new w2(j,N);function gn(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),ce=!0}function _n(){an(`WebGLRenderer: Context Restored.`),ce=!1;let e=gt.autoReset,t=on.enabled,n=on.autoUpdate,r=on.needsUpdate,i=on.type;hn(),gt.autoReset=e,on.enabled=t,on.autoUpdate=n,on.needsUpdate=r,on.type=i}function vn(e){sn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yn(e){let t=e.target;t.removeEventListener(`dispose`,yn),function(e){(function(e){let t=_t.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),_t.remove(e)}(t)}function bn(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),at===!0&&rn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ir(e,t,r),e.side=0,e.needsUpdate=!0,ir(e,t,r),e.side=2):ir(e,t,r)}this.xr=I,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){I.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),se!==null&&se.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)sn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}se.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),P.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){P.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=T.has(t)}if(e){let e=me.texture.type,t=ee.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,N.clearBufferiv(N.COLOR,0,te))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),se!==null&&se.dispose(),cn.dispose(),Et.dispose(),en.dispose(),vt.dispose(),_t.dispose(),yt.dispose(),Ct.dispose(),St.dispose(),pn.dispose(),mn.dispose(),wt.dispose(),I.dispose(),I.removeEventListener(`sessionstart`,Sn),I.removeEventListener(`sessionend`,L),Cn.stop()},this.renderBufferDirect=function(e,t,n,r,a,o){t===null&&(t=ut);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,a){t.isScene!==!0&&(t=ut),vt.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:rr.workingColorSpace,u=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=yt.get(r.envMap||s,u),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=v===void 0?0:v.length,x=_t.get(r),S=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;rn.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||a.isBatchedMesh&&x.batching===!1||!a.isBatchedMesh&&x.batching===!0||a.isBatchedMesh&&x.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&x.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&x.instancing===!1||!a.isInstancedMesh&&x.instancing===!0||a.isSkinnedMesh&&x.skinning===!1||!a.isSkinnedMesh&&x.skinning===!0||a.isInstancedMesh&&x.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&x.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&x.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&x.instancingMorph===!1&&a.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==rn.numPlanes||x.numIntersection!==rn.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===b&&x.numLightProbeGrids===nr(A.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=_t.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ir(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,a,c,_):ir(r,t,a),M&&r.isNodeMaterial&&M.onUpdateProgram(r,T,x));let ee=!1,E=!1,te=!1,D=T.getUniforms(),O=x.uniforms;if(P.useProgram(T.program)&&(te=E=ee=!0),r.id!==he&&(he=r.id,E=!0),ee||ge!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(N,`projectionMatrix`,e.projectionMatrix),D.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(N,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&D.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,te=E=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&D.setValue(N,`sunShadowMap`,S.state.sunShadowMap,vt),S.state.directionalShadowMap.length>0&&D.setValue(N,`directionalShadowMap`,S.state.directionalShadowMap,vt),S.state.spotShadowMap.length>0&&D.setValue(N,`spotShadowMap`,S.state.spotShadowMap,vt),S.state.pointShadowMap.length>0&&D.setValue(N,`pointShadowMap`,S.state.pointShadowMap,vt)),a.isSkinnedMesh){D.setOptional(N,a,`bindMatrix`),D.setOptional(N,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(N,`boneTexture`,e.boneTexture,vt))}a.isBatchedMesh&&(D.setOptional(N,a,`batchingTexture`),D.setValue(N,`batchingTexture`,a._matricesTexture,vt),D.setOptional(N,a,`batchingIdTexture`),D.setValue(N,`batchingIdTexture`,a._indirectTexture,vt),D.setOptional(N,a,`batchingColorTexture`),a._colorsTexture!==null&&D.setValue(N,`batchingColorTexture`,a._colorsTexture,vt));let ie=n.morphAttributes;if((ie.position!==void 0||ie.normal!==void 0||ie.color!==void 0)&&ln.update(a,n,T),(E||x.receiveShadow!==a.receiveShadow)&&(x.receiveShadow=a.receiveShadow,D.setValue(N,`receiveShadow`,a.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(r4===null&&(r4=new ll(n4,16,16,re,y),r4.name=`DFG_LUT`,r4.minFilter=l,r4.magFilter=l,r4.wrapS=i,r4.wrapT=i,r4.generateMipmaps=!1,r4.needsUpdate=!0),r4)),E){if(D.setValue(N,`toneMappingExposure`,j.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,te),o&&r.fog===!0&&Tt.refreshFogUniforms(O,o),Tt.refreshMaterialUniforms(O,r,we,Ce,A.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=ne,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ey.upload(N,ar(x),O,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ey.upload(N,ar(x),O,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(N,`center`,a.center),D.setValue(N,`modelViewMatrix`,a.modelViewMatrix),D.setValue(N,`normalMatrix`,a.normalMatrix),D.setValue(N,`modelMatrix`,a.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mn.update(n,T),mn.bind(n,T)}}return T}(e,t,n,r,a);P.setMaterial(r,s);let u=n.index,d=1;if(r.wireframe===!0){if((u=St.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),u===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,u.count));let g=h-m;if(g<0||g===1/0)return;pn.setup(a,r,c,n,u);let _,v=un;if(u!==null&&(_=bt.get(u),(v=dn).setIndex(_)),a.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(a.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*ft()),a.isLineSegments?v.setMode(N.LINES):a.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else a.isPoints?v.setMode(N.POINTS):a.isSprite&&v.setMode(N.TRIANGLES);if(a.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let e=a._multiDrawStarts,t=a._multiDrawCounts,n=a._multiDrawCount,i=u?bt.get(u).bytesPerElement:1,o=_t.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/i,t[r])}}else if(a.isInstancedMesh)v.renderInstances(m,g,a.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),A=en.get(n),A.init(t),oe.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),M!==null&&M.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=rn.init(this.clippingPlanes,ot))===!0&&rn.setGlobalState(this.clippingPlanes,t),M!==null&&on.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bn(o,n,t,e),r.add(o)}else bn(i,n,t,e),r.add(i)}}),A=oe.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=_t.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xn=null;function Sn(){Cn.stop()}function L(){Cn.start()}let Cn=new c_;function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Ct.update(e),a=e.material;a.visible&&D.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,lt.z,s,t)}}else a.visible&&D.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function Tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&rn.setGlobalState(j.clippingPlanes,n),r&&P.viewport(_e.copy(r)),i.length>0&&er(i,t,n),a.length>0&&er(a,t,n),o.length>0&&er(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function En(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,ht.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let i=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&cn.render(n);let u=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&rn.setGlobalState(j.clippingPlanes,r),er(e,n,r),vt.updateMultisampleRenderTarget(i),vt.updateRenderTargetMipmap(i),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(i),vt.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=u}function er(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tr(o,t,n,s,l,c)}}function tr(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function nr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ir(e,t,n){t.isScene!==!0&&(t=ut);let r=_t.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return or(e,s),d}else s.uniforms=wt.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rn.uniform),or(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nr(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ar(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ey.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function or(e,t){let n=_t.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sr(e){let t=_t.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Cn.setAnimationLoop(function(e){xn&&xn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){xn=e,I.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},I.addEventListener(`sessionstart`,Sn),I.addEventListener(`sessionend`,L),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ce===!0)return;M!==null&&M.renderStart(e,t);let n=I.enabled===!0&&I.isPresenting===!0,r=se!==null&&(me===null||n)&&se.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(se===null||se.isCompositing()===!1)&&(I.cameraAutoUpdate===!0&&I.updateCamera(t),t=I.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=en.get(e,oe.length),A.init(t),A.state.textureUnits=vt.getTextureUnits(),oe.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,tn,t.reversedDepth),ot=this.localClippingEnabled,at=rn.init(this.clippingPlanes,ot),D=Et.get(e,ae.length),D.init(),ae.push(D),this.info.render.frame++,I.enabled===!0&&I.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,j.sortObjects)}wn(e,t,0,j.sortObjects),D.finish(),M!==null&&M.updateLights(A.state.lightsArray),j.sortObjects===!0&&D.sort(Te,Ee),(dt=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1)&&cn.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&rn.beginShadows();let i=A.state.shadowsArray;if(on.render(i,e,t),at===!0&&rn.endShadows(),(r&&se.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)En(n,r,e,i[t]);dt&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tn(D,e,n,n.viewport)}}else r.length>0&&En(n,r,e,t),dt&&cn.render(e),Tn(D,e,t)}me!==null&&pe===0&&(vt.updateMultisampleRenderTarget(me),vt.updateRenderTargetMipmap(me)),r&&se.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),pn.resetDefaultState(),he=-1,ge=null,oe.pop(),oe.length>0?(A=oe[oe.length-1],vt.setTextureUnits(A.state.textureUnits),at===!0&&rn.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ae.pop(),D=ae.length>0?ae[ae.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=_t.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),_t.get(e.texture).__webglTexture=t,_t.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=_t.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=_t.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,_t.get(e.texture).__webglTexture,_t.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&_t.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=_t.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?_t.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),i){let r=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=_t.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=_t.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=_t.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,fn.convert(u),fn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=_t.get(e),r=_t.get(t),h=_t.get(n.__renderTarget),g=_t.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||_t.has(e)){let n=_t.get(e),r=_t.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ue),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){_t.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,P.reset(),pn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}},a4={uTime:{value:0},uNight:{value:0},uSun:{value:new R(-.55,.62,.45).normalize()},uPlayer:{value:new R},uFocus:{value:new R},uMist:{value:0},uFogC:{value:new z},uTramp:{value:null},uRip:{value:Array.from({length:12},()=>new mr(0,0,-99,0))}},o4=`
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
`,s4=`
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
`,c4=`
void occFade(vec3 wp){
  vec3 a=cameraPosition, ab=uFocus+vec3(0.,1.1,0.)-a; float t=dot(wp-a,ab)/dot(ab,ab);
  float d=length(wp-a-ab*clamp(t,0.,1.))+smoothstep(.86,.96,t)*9.;
  float f=min(smoothstep(1.8,5.0,d),smoothstep(2.4,7.2,length(wp-a)));
  if(f<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))) discard;
}
`;function l4(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,a4,t.uniforms);let n=`varying vec3 vWP; varying vec3 vWN;
`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${n}${o4}${t.vPars??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        mat4 wM=modelMatrix;
        #ifdef USE_INSTANCING
          wM=modelMatrix*instanceMatrix;
        #endif
        vWP=(wM*vec4(transformed,1.)).xyz;
        vWN=normalize(mat3(wM)*normal);
        ${t.vBegin??``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${n}${o4}${t.fPars??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.fColor??``}`).replace(`#include <opaque_fragment>`,`${t.fEnd??``}
#include <opaque_fragment>`),t.fNormal&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,t.fNormal))},e.customProgramCacheKey=()=>t.key,e}var u4=(e=0)=>l4(new em,{key:`rock${e}`,fPars:s4,fColor:`diffuseColor.rgb=rockCol(vWP,normalize(vWN),${e.toFixed(2)});`}),d4=e=>l4(e,{key:`fade`,fPars:c4,fColor:`occFade(vWP);`}),f4=new ll(new Uint8Array([135,135,215,255,255]),5,1,D);f4.minFilter=f4.magFilter=o,f4.needsUpdate=!0;function p4(e={}){let{rim:t=.35,...n}=e;return l4(new Ep({gradientMap:f4,...n}),{key:`toon${t}`,fEnd:`
      float rimF=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.2);
      outgoingLight=mix(outgoingLight*.70,diffuseColor.rgb*mix(vec3(.88,.86,.88),vec3(.13,.19,.34),uNight),.38);
      outgoingLight+=mix(vec3(.55,.8,.9),vec3(.3,.55,1.),uNight)*rimF*${t.toFixed(2)}*(.35+.65*clamp(vWN.y*.5+.5,0.,1.));`})}function m4(e,t=.012,n=1452090){let r=new oc({color:n,side:1}),i;if(r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed+=normalize(normal)*${t.toFixed(4)};`)},r.customProgramCacheKey=()=>`ol${t}`,e instanceof sl){let t=new sl(e.geometry,r);t.bind(e.skeleton,e.bindMatrix),i=t,e.parent.add(i),i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale)}else i=new V(e.geometry,r),e.add(i);return i.frustumCulled=!1,i}var h4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},g4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_4=new tg(-1,1,1,-1,0,1),v4=new class extends ts{constructor(){super(),this.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new B([0,2,0,0,2,0],2))}},y4=class{constructor(e){this._mesh=new V(v4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b4=class extends g4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vp.clone(e.uniforms),this.material=new xp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},x4=class extends g4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},S4=class extends g4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},C4=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new L);this._width=n.width,this._height=n.height,t=new gr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:y}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b4(h4),this.copyPass.material.blending=0,this.timer=new fg}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}x4!==void 0&&(r instanceof x4?n=!0:r instanceof S4&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},w4=class extends g4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},T4={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},E4=class e extends g4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new L(256,256):new L(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gr(i,a,{type:y,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new gr(i,a,{type:y,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new gr(i,a,{type:y,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=T4;this.highPassUniforms=vp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vp.clone(h4.uniforms),this.blendMaterial=new xp({uniforms:this.copyUniforms,vertexShader:h4.vertexShader,fragmentShader:h4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new oc,this._fsQuad=new y4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new xp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};E4.BlurDirectionX=new L(1,0),E4.BlurDirectionY=new L(0,1);var e3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},t3=class extends g4{constructor(){super(),this.isOutputPass=!0,this.uniforms=vp.clone(e3.uniforms),this.material=new Sp({name:e3.name,uniforms:this.uniforms,vertexShader:e3.vertexShader,fragmentShader:e3.fragmentShader}),this._fsQuad=new y4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rr.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function n3(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function r3(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}var i3=e=>e*e*(3-2*e),U=(e,t,n)=>e+(t-e)*n,a3=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),W=(e,t,n)=>i3(a3((n-e)/(t-e)));function o3(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=i3(e-r),s=i3(t-i),c=i3(n-a),l=e=>U(U(r3(r,i,a+e),r3(r+1,i,a+e),o),U(r3(r,i+1,a+e),r3(r+1,i+1,a+e),o),s);return U(l(0),l(1),c)}function s3(e,t,n,r=4){let i=0,a=.5,o=0;for(let s=0;s<r;s++)i+=a*o3(e,t,n),o+=a,a*=.5,e=e*2.03+17.1,t=t*2.03+5.3,n=n*2.03+9.7;return i/o}var c3=e({ALTAR:()=>p3,BRIDGE:()=>g3,DECK:()=>v3,GLADE:()=>h3,MEADOW:()=>m3,PATH:()=>d3,PAVILION:()=>_3,SIZE:()=>170,WATER_Y:()=>0,blockers:()=>S3,bridgeY:()=>b3,groundH:()=>x3,pathDist:()=>f3,riverW:()=>u3,riverZ:()=>l3,terrainH:()=>y3,walkable:()=>C3}),l3=e=>6+5*Math.sin(e*.07)+2*Math.sin(e*.17+1),u3=e=>3.2+4.5*Math.exp(-(((e+14)/9)**2))+.5*Math.sin(e*.4),d3=[[2.5,38],[2,27],[3.5,20],[4,16],[4,3],[5,-5],[7.2,-11],[7.5,-17],[6.6,-21.5]];function f3(e,t){let n=1e9;for(let r=0;r<d3.length-1;r++){let[i,a]=d3[r],[o,s]=d3[r+1],c=o-i,l=s-a,u=a3(((e-i)*c+(t-a)*l)/(c*c+l*l));n=Math.min(n,Math.hypot(e-i-c*u,t-a-l*u))}return n}var p3={x:6,z:-29.5,r:7.5},m3={x:15.5,z:-4.5,r:8},h3={x:13,z:23.5,r:8},g3={x:4,z:9.4,half:6.2,w:1.7},_3={x:-11,z:0,r:4.1,y:.95},v3={x0:-8.6,x1:-2.6,z:-3.4,half:1.05,y:.95};function y3(e,t){let n=1-W(1.6,4.5,f3(e,t)),r=1.05+.9*s3(e*.09,0,t*.09,3)*(1-n*.7),i=-13.6+(s3(e*.18,3,0,3)-.5)*5*(1-n),a=U(.7,2.6,n);r+=2.7*W(i+a,i-a,t);let o=Math.hypot(e*.95,t+2);r+=W(36,66,o)*(7+9*s3(e*.045,8,t*.045,4)),r+=W(26,40,Math.abs(e))*2.2*s3(e*.12,2,t*.12,3);let s=Math.hypot(e-p3.x,t-p3.z);r=U(4.25,r,W(p3.r,p3.r+3,s)),r=U(1.35,r,W(m3.r*.7,m3.r+3,Math.hypot(e-m3.x,t-m3.z))),r=U(1.35,r,W(h3.r*.7,h3.r+3,Math.hypot(e-h3.x,t-h3.z)));let c=Math.abs(t-l3(e))-u3(e)+(s3(e*.35,1,t*.35,2)-.5)*1.4;return U(-1.9,r,W(-2.6,1.9,c))}function b3(e){let t=(e-g3.z)/g3.half;return 1.42+1.45*Math.cos(a3(t,-1,1)*Math.PI/2)**1.3}function x3(e,t){if(Math.hypot(e-p3.x,t-p3.z)<p3.r-.1)return 4.37;let n=y3(e,t);return Math.abs(e-g3.x)<g3.w&&Math.abs(t-g3.z)<g3.half&&(n=Math.max(n,b3(t))),Math.hypot(e-_3.x,t-_3.z)<_3.r&&(n=Math.max(n,_3.y)),e>v3.x0&&e<v3.x1&&Math.abs(t-v3.z)<v3.half&&(n=Math.max(n,v3.y)),n}var S3=[];function C3(e,t,n){let r=x3(e,t);return r<-.42||Math.abs(r-n)>.55||Math.hypot(e,t)>44?!1:!S3.some(n=>(n.x-e)**2+(n.z-t)**2<(n.r+.3)**2)}var w3=(e,t,n,r)=>r.set(e).lerp(new z(t),n),T3=class{renderer;scene=new ia;camera=new Ch(44,1,.1,400);sun=new rg(0xffffff,1);hemi=new dh(0xffffff,0xffffff,1);fog=new ra(0xffffff,30,170);flashLight=new eg(0xffffff,0,16,1.4);composer;bloom;grade;night=0;nightTo=0;mist=0;mistTo=0;ratio;lockRatio=!1;frame=0;yaw=0;pitch=.3;dist=18;look=new R;shakeA=0;lead=new R;shot=null;cp=new R;cl=new R;fov=44;blend=0;debugCam=null;constructor(e){let t=this.renderer=new i4({canvas:e,powerPreference:`high-performance`});this.ratio=Math.min(devicePixelRatio,1.5),t.setPixelRatio(this.ratio),t.shadowMap.enabled=!0,t.toneMapping=7;let n=this.sun;n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.autoUpdate=!1,n.shadow.bias=-6e-4,n.shadow.normalBias=.05,Object.assign(n.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:130}),this.scene.fog=this.fog,this.scene.add(this.hemi,n,n.target,this.flashLight),this.composer=new C4(t,new gr(1,1,{type:y,samples:2})),this.bloom=new E4(new L(1,1),.2,.6,1),this.grade=new b4({uniforms:{tDiffuse:{value:null},uFlash:{value:new mr(1,1,1,0)},uBlur:{value:new R(.5,.5,0)},uWave:{value:new mr(.5,.5,0,0)},uInk:{value:0},uAsp:{value:1.7}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`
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
        }`}),this.composer.addPass(new w4(this.scene,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new t3),this.composer.addPass(this.grade),addEventListener(`resize`,()=>this.resize()),this.resize(),this.light()}resize(){let e=innerWidth,t=innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(this.ratio),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.grade.uniforms.uAsp.value=e/t}light(){let e=this.night,t=this.mist,n=this.fog;a4.uNight.value=e,a4.uMist.value=t,w3(0xfff1dc,0x9db4e8,e,this.sun.color),this.sun.intensity=U(2.55,.8,e),w3(0xcfe2e8,4021398,e,this.hemi.color),w3(9083520,1583164,e,this.hemi.groundColor),this.hemi.intensity=U(2.15,1.05,e),w3(0xb9d3d2,1321279,e,n.color),n.color.lerp(new z(0xe4e9e2).lerp(new z(1781831),Math.min(1,e*1.35)),t*.85),a4.uFogC.value.copy(n.color),n.near=U(U(38,24,e),this.haze,t),n.far=U(U(185,135,e),this.haze+22,t),this.bloom.strength=U(.14,.32,e)+t*.05,this.bloom.threshold=U(1.05,.95,e)}haze=11.5;shake(e){this.shakeA=Math.max(this.shakeA,e)}to(e,t,n=42,r=3.2,i=!1){this.shot={p:e.clone(),l:t.clone(),fov:n,k:r},i&&(this.cp.copy(e),this.cl.copy(t),this.fov=n)}release(){this.shot=null}update(e,t,n,r,i){if(this.night!==this.nightTo||this.mist!==this.mistTo){let e=(e,t,n)=>e+a3(t-e,-n,n);this.night=e(this.night,this.nightTo,t*(this.shot?1.7:.8)),this.mist=e(this.mist,this.mistTo,t*.9),this.light()}let a=a4.uFocus.value;this.sun.target.position.set(r.x,0,r.z-8),this.sun.position.copy(this.sun.target.position).addScaledVector(a4.uSun.value,62),this.lead.lerp(i,1-Math.exp(-t*1.6));let o=this.camera,s=1.2+this.dist*.05;this.look.lerp(new R(r.x+this.lead.x*.3,r.y+s,r.z+this.lead.z*.3),1-Math.exp(-t*5));let c=Math.cos(this.pitch),l=new R(this.look.x+Math.sin(this.yaw)*c*this.dist,this.look.y+Math.sin(this.pitch)*this.dist,this.look.z+Math.cos(this.yaw)*c*this.dist);if(l.y=Math.max(l.y,y3(l.x,l.z)+.8),this.shot){let e=this.shot,n=1-Math.exp(-t*e.k);this.blend===0&&(this.cp.copy(o.position),this.cl.copy(this.look),this.fov=o.fov,this.blend=1),this.cp.lerp(e.p,n),this.cl.lerp(e.l,n),this.fov=U(this.fov,e.fov,n),--a.copy(this.cl).y}else{if(this.blend>0){let e=1-Math.exp(-t*3);this.cp.lerp(l,e),this.cl.lerp(this.look,e),this.fov=U(this.fov,44,e),this.blend=this.cp.distanceTo(l)<.08?0:1}a.copy(r)}if(this.blend>0?(o.position.copy(this.cp),o.position.x+=Math.sin(n*.5)*.06,o.position.y+=Math.sin(n*.37)*.05,o.lookAt(this.cl)):(o.position.copy(l),o.lookAt(this.look),this.fov=44),this.mist>0){let e=Math.max(11.5,o.position.distanceTo(r)+1.5);Math.abs(e-this.haze)>.05&&(this.haze=e,this.light())}if(Math.abs(o.fov-this.fov)>.01&&(o.fov=this.fov,o.updateProjectionMatrix()),this.shakeA>.002){let e=this.shakeA;o.position.add(new R((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)),o.rotateZ((Math.random()-.5)*e*.05),this.shakeA*=Math.exp(-t*7)}this.debugCam&&(o.position.set(...this.debugCam.p),o.lookAt(...this.debugCam.l),a.copy(r));let u=this.grade.uniforms;u.uFlash.value.w*=Math.exp(-t*9),u.uFlash.value.w<.004&&(u.uFlash.value.w=0),u.uBlur.value.z*=Math.exp(-t*5),u.uBlur.value.z<.01&&(u.uBlur.value.z=0),u.uWave.value.w>0&&(u.uWave.value.z+=t*1.7,u.uWave.value.w-=t*1.6),this.flashLight.intensity*=Math.exp(-e*6)}portrait(e,t,n,r=200){let i=this.renderer,a=new gr(r,r,{samples:4}),o=new Ch(30,1,.1,60);o.position.copy(t),o.lookAt(n),o.layers.set(1),e.traverse(e=>e.layers.enable(1)),this.scene.traverse(e=>{e.isLight&&e.layers.enable(1)}),i.setRenderTarget(a),i.setClearColor(0,0),i.clear(),i.render(this.scene,o);let s=new Uint8Array(r*r*4);i.readRenderTargetPixels(a,0,0,r,r,s),i.setRenderTarget(null),a.dispose();let c=document.createElement(`canvas`);c.width=c.height=r;let l=c.getContext(`2d`),u=l.createImageData(r,r),d=Uint8Array.from({length:256},(e,t)=>{let n=t/255;return 255*(n<.0031308?n*12.92:1.055*n**(1/2.4)-.055)});for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=((r-1-e)*r+t)*4,i=(e*r+t)*4;for(let e=0;e<3;e++)u.data[i+e]=d[s[n+e]];u.data[i+3]=s[n+3]}return l.putImageData(u,0,0),c.toDataURL()}scr(e){let t=e.clone().project(this.camera);return[(t.x+1)/2,(t.y+1)/2]}flash(e,t){this.shot&&t<1&&(t*=.6);let n=new z(e);this.grade.uniforms.uFlash.value.set(n.r,n.g,n.b,t)}wave(e,t=1){let[n,r]=this.scr(e);this.grade.uniforms.uWave.value.set(n,r,0,t)}blur(e,t=1){let[n,r]=this.scr(e);this.grade.uniforms.uBlur.value.set(n,r,t)}glow(e,t,n){this.flashLight.position.copy(e),this.flashLight.color.set(t),this.flashLight.intensity=Math.max(this.flashLight.intensity,n)}winT=0;winN=0;born=0;slow=0;render(e){if(this.born||=e,this.winN++,!this.winT||document.hidden||e-this.born<4e3)this.winT=e,this.winN=0;else if(e-this.winT>1500){let t=(e-this.winT)/this.winN;this.winT=e,this.winN=0,this.slow=t>21?this.slow+1:0,this.slow>=2&&this.ratio>.7&&!this.lockRatio&&(this.slow=0,this.ratio=Math.max(.7,this.ratio*.88),this.resize())}this.sun.shadow.needsUpdate=!(this.frame++&1),this.composer.render()}};function E3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ts;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=e6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=e6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function e6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?v:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function t6(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function G(e,t,n){let r=new z(t),i=new z(n??t),a=new z;e.computeBoundingBox();let{min:o,max:s}=e.boundingBox,c=e.attributes.position,l=new Float32Array(c.count*3);for(let e=0;e<c.count;e++)a.copy(r).lerp(i,(c.getY(e)-o.y)/Math.max(1e-5,s.y-o.y)).toArray(l,e*3);return e.setAttribute(`color`,new fo(l,3)),e}function n6(e){return E3(e.map(e=>{let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||t.deleteAttribute(e);return t.attributes.uv||t.setAttribute(`uv`,new fo(new Float32Array(t.attributes.position.count*2),2)),t.attributes.color||G(t,0xffffff),t}))}function r6(e,t,n={}){let{seg:r=14,rad:i=8,flat:a=1}=n,o=new md(e),s=o.computeFrenetFrames(r),c=[],l=[],u=[],d=new R,f=new R,p=null;for(let e=0;e<=r;e++){let n=e/r;o.getPoint(n,d);let m=n*(t.length-1),h=Math.min(t.length-2,Math.floor(m)),g=t[h]+(t[h+1]-t[h])*(m-h),_=s.tangents[Math.round(n*r)],v=a===1&&p?p.clone().addScaledVector(_,-p.dot(_)).normalize():Math.abs(_.y)>.95?new R(1,0,0):new R(0,1,0).cross(_).normalize(),y=f.crossVectors(_,v).normalize().clone();v.crossVectors(y,_).normalize(),p=v;for(let t=0;t<=i;t++){let o=t/i*Math.PI*2;if(c.push(d.x+g*(Math.cos(o)*v.x+Math.sin(o)*y.x*a),d.y+g*(Math.cos(o)*v.y+Math.sin(o)*y.y*a),d.z+g*(Math.cos(o)*v.z+Math.sin(o)*y.z*a)),l.push(t/i,n),e<r&&t<i){let n=e*(i+1)+t,r=n+i+1;u.push(n,n+1,r,r,n+1,r+1)}}}let m=new ts;return m.setAttribute(`position`,new B(c,3)),m.setAttribute(`uv`,new B(l,2)),m.setIndex(u),m.computeVertexNormals(),m}function i6(e,t,n,r=0,i=0,a=0,o=0){let s=new ed(e,t,n);return o&&s.rotateY(o),s.translate(r,i,a),s}function a6(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new Cu(i);return r&&(a.colorSpace=xt),a.anisotropy=4,a}var K=(e,t,n)=>new R(e,t,n);function o6(e,t,n,r,i,a,o=.5,s=46){let c=Math.round(s*2/o),l=e=>Math.round((e+s)/o),u=e=>e*o-s,d=l(t)*c+l(e),f=l(r)*c+l(n),p=new Float32Array(c*c).fill(1/0),m=new Int32Array(c*c).fill(-1),h=new Uint8Array(c*c),g=[],_=(e,t)=>{let n=g.push([e,t])-1;for(;n;){let e=n-1>>1;if(g[e][0]<=g[n][0])break;[g[e],g[n]]=[g[n],g[e]],n=e}},v=()=>{let e=g[0],t=g.pop();if(g.length){g[0]=t;let e=0;for(;;){let t=e*2+1;if(t>=g.length||(t+1<g.length&&g[t+1][0]<g[t][0]&&t++,g[e][0]<=g[t][0]))break;[g[t],g[e]]=[g[e],g[t]],e=t}}return e[1]},y=f%c,b=f/c|0,x=e=>Math.hypot(e%c-y,(e/c|0)-b);p[d]=0,_(x(d),d);let S=d,C=x(d);for(;g.length;){let e=v();if(h[e])continue;h[e]=1;let t=x(e);if(t<C&&(C=t,S=e),e===f)break;let n=e%c,r=e/c|0,o=a(u(n),u(r));for(let t=-1;t<=1;t++)for(let s=-1;s<=1;s++){if(!s&&!t||n+s<0||r+t<0||n+s>=c||r+t>=c)continue;let l=(r+t)*c+n+s;if(h[l])continue;let d=u(n+s),f=u(r+t);if(!i(d,f,o))continue;let g=a(d,f)<0?2.5:1,v=p[e]+Math.hypot(s,t)*g;v<p[l]&&(p[l]=v,m[l]=e,_(v+x(l),l))}}if(S===d)return null;let w=[];for(let e=S;e!==-1;e=m[e])w.push([u(e%c),u(e/c|0)]);w.reverse(),w[0]=[e,t],S===f&&(w[w.length-1]=[n,r]);let T=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(n/.2),o=a(e[0],e[1]);for(let n=1;n<=r;n++){let s=e[0]+(t[0]-e[0])*n/r,c=e[1]+(t[1]-e[1])*n/r;if(!i(s,c,o))return!1;o=a(s,c)}return!0},ee=[w[0]];for(let e=0;e<w.length-1;){let t=Math.min(w.length-1,e+40);for(;t>e+1&&!T(w[e],w[t]);)t--;ee.push(w[t]),e=t}return ee.slice(1)}var s6=[],q={lin:e=>e,out:e=>1-(1-e)**3,in:e=>e**3,io:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,back:e=>2.7*e**3-1.7*e*e,over:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,arc:e=>Math.sin(e*Math.PI)},J=(e,t,n=q.io)=>new Promise(r=>{t(n(0)),s6.push({t:0,d:e,f:t,e:n,done:r})}),Y=e=>new Promise(t=>{s6.push({t:0,d:e,f:null,e:q.lin,done:t})}),c6={scale:1,hold:0},l6=e=>{c6.hold=Math.max(c6.hold,e)},u6=[`木`,`火`,`土`,`金`,`水`],d6=(e,t)=>e!==null&&(e+1)%5===t,f6=(e,t)=>(e+2)%5===t,p6=1.5,m6=e=>1+.1*(e-1),h6={lushu:{id:`lushu`,name:`鹿蜀`,el:0,skills:[{name:`青藤`,cost:1,mult:1,armor:1,cd:0,desc:`藤蔓破土，缠击敌人`},{name:`如谣`,cost:2,mult:2,armor:2,cd:2,desc:`清歌唤木，重击敌人；气血最低的灵兽回复一成`,fx:`heal`}]},wenyao:{id:`wenyao`,name:`文鳐`,el:4,skills:[{name:`水箭`,cost:1,mult:1,armor:1,cd:0,desc:`凝水成箭`},{name:`夜飞`,cost:2,mult:2,armor:2,cd:2,desc:`唤来夜色，化流星俯冲；本回合不会被选为目标`,fx:`veil`}]},bifang:{id:`bifang`,name:`毕方`,el:1,skills:[{name:`火羽`,cost:1,mult:1,armor:1,cd:0,desc:`振翅射出火羽`},{name:`讹火`,cost:2,mult:2,armor:2,cd:2,desc:`化作火凤贯穿敌人，灼烧两回合`,fx:`burn`,turns:2}]},dangkang:{id:`dangkang`,name:`当康`,el:2,skills:[{name:`獠击`,cost:1,mult:1,armor:1,cd:0,desc:`猛冲而上，獠牙上挑`},{name:`大穰`,cost:2,mult:0,armor:0,cd:2,desc:`其鸣自叫，五谷丰登：不伤敌，下回合灵力加二`,fx:`boon`,gain:2}]}},g6={lushu:[{name:`春霖`,desc:`如谣改为全体灵兽各回复一成`,set:{fx:`healAll`,desc:`清歌唤木，重击敌人；全体灵兽各回复一成`}},{name:`惊蛰`,desc:`如谣多削一层护甲`,set:{armor:3,desc:`清歌唤木，重击敌人，可削三层护甲；气血最低的灵兽回复一成`}}],wenyao:[{name:`沉星`,desc:`夜飞伤害提高四分之一`,set:{mult:2.5}},{name:`归潮`,desc:`夜飞冷却减为一回合`,set:{cd:1}}],bifang:[{name:`燎原`,desc:`讹火灼烧延至三回合，且加倍`,set:{turns:3,hot:2,desc:`化作火凤贯穿敌人，烈火灼烧三回合`}},{name:`焚势`,desc:`讹火对破势之敌伤害再加一半`,set:{vs:1.5,desc:`化作火凤贯穿敌人，灼烧两回合；对破势之敌伤害再加一半`}}],dangkang:[{name:`满仓`,desc:`大穰所得灵力加至三点`,set:{gain:3,desc:`五谷丰登：不伤敌，下回合灵力加三`}},{name:`分穗`,desc:`大穰同时为全体回复一成`,set:{mend:!0,desc:`五谷丰登：下回合灵力加二，全体灵兽回复一成`}}]},_6={dangkang:{id:`dangkang`,name:`当康`,el:2,hp:240,atk:25,armor:2,boss:!1,script:[`攻`,`蓄`,`击`,`扫`]},bifang:{id:`bifang`,name:`毕方`,el:1,hp:250,atk:25,armor:2,boss:!1,script:[`扫`,`攻`,`蓄`,`击`]},wenyao:{id:`wenyao`,name:`文鳐`,el:4,hp:230,atk:26,armor:2,boss:!1,script:[`攻`,`蓄`,`击`,`扫`]},taotie:{id:`taotie`,name:`饕餮`,el:2,hp:820,atk:34,armor:5,boss:!0,script:[`攻`,`扫`,`吞`,`蓄`,`击`]}},v6=.4,y6=class{turn=1;sp=3;qi=null;units;foe;intent;over=null;arts;lv;next=0;free=!1;linger=0;constructor(e,t,n={}){let r=this.lv=n.lv??1,i=m6(r),a=n.foeLv??1,o=m6(a),s=Math.round(100*i);this.arts=[...n.arts??[]],this.has(`xu`)&&(this.sp=5),this.free=this.has(`liu`),this.units=e.map(e=>{let t=h6[e],a=n.mods?.[e];return{...t,skills:[t.skills[0],a===void 0?t.skills[1]:{...t.skills[1],...g6[e][a].set}],lv:r,hp:s,max:s,atk:20*i,cd:0,acted:!1,guard:!1,veil:!1}});let c=_6[t],l=Math.round(c.hp*o);this.foe={...c,lv:a,hp:l,atk:c.atk*o,max:l,maxArmor:c.armor,broken:0,burn:0,step:0},this.plan()}has(e){return this.arts.includes(e)}cost(e,t){return!t&&this.free?0:this.units[e].skills[+t].cost}spent(){return this.sp===0&&!this.units.some((e,t)=>!this.why(t,!1))}alive(){return this.units.map((e,t)=>({u:e,i:t})).filter(e=>e.u.hp>0)}aim(e){let t=this.alive(),n=t.filter(e=>!e.u.veil),r=n.length?n:t;return e===`击`?r.reduce((e,t)=>t.u.hp>e.u.hp?t:e).i:(r.find(e=>f6(this.foe.el,e.u.el))??r.reduce((e,t)=>t.u.hp<e.u.hp?t:e)).i}plan(){let e=this.foe.script[this.foe.step%this.foe.script.length],t=this.aim(e),n=this.units[t].name,r={攻:`攻击${n}`,扫:`横扫全体`,蓄:`蓄力，下回合重击`,击:`重击${n}`,吞:`吞噬场上之气`}[e];this.intent={kind:e,target:t,text:r}}preview(e,t){let n=this.units[e],r=n.skills[+t],i=d6(this.qi,n.el),a=f6(n.el,this.foe.el),o=this.foe.broken>0;return r.mult?{dmg:Math.round(n.atk*r.mult*(i?p6:1)*(a?this.has(`feng`)?1.75:p6:1)*(o?p6*(r.vs??1):1)),sheng:i,ke:a,broken:o,armor:a&&!o?Math.min(this.foe.armor,r.armor):0}:{dmg:0,sheng:i,ke:!1,broken:o,armor:0}}why(e,t){let n=this.units[e];return this.over?`战斗已结束`:n.hp<=0?`已力竭`:n.acted?`本回合已出手`:t&&n.cd>0?`冷却 ${n.cd} 回合`:this.sp<this.cost(e,t)?`灵力不足`:null}act(e,t){if(this.why(e,t))return[];let n=this.units[e],r=n.skills[+t],i=this.foe,a=this.preview(e,t),o=[{t:`cast`,u:e,big:t,el:n.el,sheng:a.sheng}];if(this.sp-=this.cost(e,t),t||(this.free=!1),n.acted=!0,t&&(n.cd=r.cd+1),r.mult&&(i.hp=Math.max(0,i.hp-a.dmg),o.push({t:`hit`,...a,hp:i.hp})),a.armor&&(i.armor-=a.armor,o.push({t:`armor`,left:i.armor,lost:a.armor}),i.armor<=0&&(i.broken=2,this.linger=+!!this.has(`cheng`),o.push({t:`break`}),this.has(`gui`)&&this.mend(o,.1))),r.fx===`heal`){let e=this.alive().reduce((e,t)=>t.u.hp/t.u.max<e.u.hp/e.u.max?t:e);this.mend(o,.1,e.i)}return(r.fx===`healAll`||r.mend)&&this.mend(o,.1),r.gain&&(this.next+=r.gain,o.push({t:`boon`,u:e,n:r.gain})),a.sheng&&this.has(`sheng`)&&this.mend(o,.08,e),r.fx===`veil`&&(n.veil=!0,o.push({t:`veil`,u:e}),this.intent.target===e&&this.plan()),r.fx===`burn`&&i.hp>0&&(i.burn=r.turns??2,this.hot=r.hot??1,o.push({t:`burnSet`})),this.qi=n.el,o.push({t:`qi`,el:n.el}),i.hp<=0&&this.finish(`win`,o),o}hot=1;mend(e,t,n){for(let{u:r,i}of this.alive()){if(n!==void 0&&i!==n)continue;let a=Math.min(Math.round(r.max*t),r.max-r.hp);a>0&&(r.hp+=a,e.push({t:`heal`,u:i,n:a,hp:r.hp}))}}canGuard(e){let t=this.units[e];return!this.over&&this.sp>=1&&t.hp>0&&!t.guard}guard(e){return this.canGuard(e)?(this.sp--,this.units[e].guard=!0,[{t:`guard`,u:e}]):[]}whySeal(){let e=this.foe;return this.over?`战斗已结束`:e.boss?`恶兽不可收服`:e.broken?e.hp>e.max*.4?`气血须低于四成`:this.sp<1?`灵力不足`:null:`须先破势`}seal(){if(this.whySeal())return[];this.sp--;let e=[{t:`seal`}];return this.finish(`sealed`,e),e}finish(e,t){this.over=e,t.push({t:`over`,r:e})}end(){if(this.over)return[];let e=this.foe,t=[];if(e.burn>0){let n=Math.round(10*m6(this.lv)*this.hot*(this.has(`yu`)?2:1));if(e.burn--,e.hp=Math.max(0,e.hp-n),t.push({t:`burn`,n,hp:e.hp,left:e.burn}),e.hp<=0)return this.finish(`win`,t),t}if(e.broken===2?(e.broken=1,t.push({t:`stun`}),this.intent.kind===`蓄`&&e.step++):(e.broken===1&&this.linger>0?this.linger--:e.broken===1&&(e.broken=0,e.armor=e.maxArmor,t.push({t:`recover`})),this.foeAct(t)),!this.alive().length)return this.finish(`lose`,t),t;if(e.hp<=0)return this.finish(`win`,t),t;e.step++,this.turn++,this.sp=Math.min(6,3+this.next+(this.has(`cang`)?Math.min(2,this.sp):0)),this.next=0,this.free=this.has(`liu`);for(let e of this.units)e.acted=!1,e.guard=!1,e.veil=!1,e.cd>0&&e.cd--;return this.plan(),t.push({t:`turn`,n:this.turn}),t}get ward(){return this.has(`hou`)?.25:.5}get swallow(){let e=m6(this.foe.lv);return{heal:Math.round(80*e),choke:Math.round(60*e)}}threat(e,t=this.qi){let n={攻:1,扫:.6,击:2,蓄:0,吞:0}[this.intent.kind],r=this.foe,i=this.units[e];return Math.round(r.atk*n*(d6(t,r.el)?p6:1)*(f6(r.el,i.el)?p6:1)*(i.guard?this.ward:1))}foeAct(e){let t=this.foe,n=this.intent.kind,r=d6(this.qi,t.el);(this.units[this.intent.target].veil||this.units[this.intent.target].hp<=0)&&this.plan();let i=this.intent.target;if(e.push({t:`foe`,kind:n,target:i,fed:r&&n!==`蓄`&&n!==`吞`}),n===`蓄`)return;if(n===`吞`){let n=this.qi,i=`none`,a=0;r?(i=`heal`,a=Math.min(this.swallow.heal,t.max-t.hp),t.hp+=a):n!==null&&f6(n,t.el)&&(i=`choke`,a=this.swallow.choke,t.hp=Math.max(0,t.hp-a)),e.push({t:`swallow`,el:n,r:i,n:a,hp:t.hp}),this.qi=null,e.push({t:`qi`,el:null});return}let a={攻:1,扫:.6,击:2}[n];for(let{u:o,i:s}of n===`扫`?this.alive().filter(e=>!e.u.veil):[{u:this.units[i],i}]){let n=f6(t.el,o.el),i=Math.round(t.atk*a*(r?p6:1)*(n?p6:1)*(o.guard?this.ward:1));o.hp=Math.max(0,o.hp-i),e.push({t:`hurt`,u:s,dmg:i,ke:n,fed:r,guard:o.guard,hp:o.hp}),o.hp<=0&&e.push({t:`down`,u:s})}this.qi=t.el,e.push({t:`qi`,el:t.el})}},b6=`零一二三四五六七八九十`,x6=e=>b6[e]??String(e),S6=[{lv:3,name:`初窥门径`,list:[{id:`xu`,name:`蓄灵`,desc:`每场战斗首回合灵力加二`},{id:`sheng`,name:`生生`,desc:`借相生出手的灵兽，回复自身气血`},{id:`hou`,name:`厚土`,desc:`护灵只受四分之一伤害`}]},{lv:6,name:`登堂入室`,list:[{id:`feng`,name:`锋芒`,desc:`相克之伤由一倍半增至一又四分之三`},{id:`cang`,name:`藏锋`,desc:`未用的灵力留到下回合，至多两点`},{id:`gui`,name:`归元`,desc:`破势之时，全体灵兽回复一成`}]},{lv:9,name:`炉火纯青`,list:[{id:`liu`,name:`流云`,desc:`每回合首个本命技不耗灵力`},{id:`cheng`,name:`乘胜`,desc:`破势的增伤多延续一回合`},{id:`yu`,name:`余烬`,desc:`灼烧伤害加倍`}]}],C6=()=>({v:1,lv:1,xp:0,team:[`lushu`,`wenyao`,`bifang`],owned:[`lushu`,`wenyao`,`bifang`],marks:[],mods:{},arts:[],wins:{},night:!1,mute:!1,fast:!1}),w6=e=>50+25*e,T6=e=>S6.find(t=>e.lv>=t.lv&&!t.list.some(t=>e.arts.includes(t.id)))??null;function E6(e,t){let n=S6.find(e=>e.list.some(e=>e.id===t));return!n||e.lv<n.lv?!1:(e.arts=e.arts.filter(e=>!n.list.some(t=>t.id===e)),e.arts.push(t),!0)}var eb=(e,t)=>t===`taotie`?e.wins.taotie?10:6:t===`dangkang`&&!e.wins.dangkang?1:e.lv;function tb(e,t,n){if(!e.owned.includes(n))return;let r=e.team.indexOf(n);r>=0&&(e.team[r]=e.team[t]),e.team[t]=n}var nb=`shanhai-yuling`,rb=(e,t)=>{try{return e.setItem(nb,JSON.stringify(t)),!0}catch{return!1}},ib=e=>{try{e.removeItem(nb)}catch{}},X={dot:0,smoke:1,leaf:2,petal:3,flame:4,shard:5,streak:6,ring:7,drop:8,feather:9,glint:10,ink:11,blade:12,paper:13},ab=class{max;list=[];geo=new ag;a={};constructor(e,t=5e3){this.max=t;let n=new up(1,1);this.geo.index=n.index,this.geo.setAttribute(`position`,n.attributes.position),this.geo.setAttribute(`uv`,n.attributes.uv);for(let[e,n]of[[`aP`,4],[`aC`,4],[`aV`,4],[`aM`,2]]){let r=new pl(new Float32Array(t*n),n);r.setUsage(en),this.a[e]=r,this.geo.setAttribute(e,r)}let r=new V(this.geo,new xp({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{tA:{value:a6(1024,1024,e=>{let t=n3(5),n=(t,n)=>{e.save(),e.beginPath(),e.rect(t%4*256,Math.floor(t/4)*256,256,256),e.clip(),e.translate(t%4*256+128,Math.floor(t/4)*256+128),e.fillStyle=`#fff`,e.strokeStyle=`#fff`,n(),e.restore()},r=(t,n,r,i,a=.35)=>{let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,`rgba(255,255,255,${i})`),o.addColorStop(a,`rgba(255,255,255,${i*.55})`),o.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=o,e.fillRect(-128,-128,256,256)};n(0,()=>r(0,0,118,1)),n(1,()=>{for(let e=0;e<26;e++){let e=t()*6.28,n=t()*58;r(Math.cos(e)*n,Math.sin(e)*n,26+t()*34,.26,.6)}}),n(2,()=>{e.beginPath(),e.moveTo(0,-104),e.quadraticCurveTo(74,-14,0,104),e.quadraticCurveTo(-74,-14,0,-104),e.fill(),e.strokeStyle=`rgba(150,150,150,.9)`,e.lineWidth=6,e.beginPath(),e.moveTo(0,-90),e.lineTo(0,96),e.stroke()}),n(3,()=>{e.beginPath(),e.moveTo(0,96),e.bezierCurveTo(-104,30,-74,-104,0,-70),e.bezierCurveTo(74,-104,104,30,0,96),e.fill()}),n(4,()=>{let t=(t,n,r,i)=>{let a=e.createLinearGradient(0,96,0,96-n);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.28,`rgba(255,255,255,${i})`),a.addColorStop(.7,`rgba(255,255,255,${i*.8})`),a.addColorStop(1,`rgba(255,255,255,.08)`),e.fillStyle=a,e.beginPath(),e.moveTo(t-r,96),e.bezierCurveTo(t-r*1.5,96-n*.45,t+r*.3,96-n*.55,t+r*.25,96-n),e.bezierCurveTo(t+r*.75,96-n*.6,t+r*1.6,96-n*.4,t+r,96),e.fill()};t(-34,118,26,.55),t(36,138,26,.55),t(2,204,38,.75),t(4,120,22,.9)}),n(5,()=>{e.beginPath(),e.moveTo(-20,-88),e.lineTo(58,-50),e.lineTo(78,40),e.lineTo(-8,92),e.lineTo(-74,28),e.closePath(),e.fill(),e.fillStyle=`rgba(140,140,140,.9)`,e.beginPath(),e.moveTo(-20,-88),e.lineTo(10,4),e.lineTo(-8,92),e.lineTo(-74,28),e.closePath(),e.fill()}),n(6,()=>{let t=e.createLinearGradient(-120,0,120,0);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.75,`#fff`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.beginPath(),e.ellipse(0,0,120,15,0,0,7),e.fill()}),n(7,()=>{e.lineWidth=12,e.globalAlpha=.95,e.beginPath(),e.arc(0,0,104,0,7),e.stroke(),e.lineWidth=34,e.globalAlpha=.2,e.beginPath(),e.arc(0,0,92,0,7),e.stroke()}),n(8,()=>{e.globalAlpha=.9,e.beginPath(),e.arc(0,0,74,0,7),e.fill(),e.globalCompositeOperation=`destination-out`,e.globalAlpha=.4,e.beginPath(),e.arc(12,14,50,0,7),e.fill(),e.globalCompositeOperation=`source-over`,e.globalAlpha=1,e.beginPath(),e.arc(-26,-30,15,0,7),e.fill()}),n(9,()=>{e.rotate(.2),e.beginPath(),e.moveTo(0,-116),e.quadraticCurveTo(48,-50,26,58),e.lineTo(0,116),e.quadraticCurveTo(-44,30,0,-116),e.fill(),e.strokeStyle=`rgba(150,150,150,1)`,e.lineWidth=5,e.beginPath(),e.moveTo(0,-100),e.quadraticCurveTo(10,0,0,116),e.stroke()}),n(10,()=>{r(0,0,44,1),e.fillStyle=`#fff`;for(let t=0;t<2;t++)e.rotate(1.5708),e.beginPath(),e.moveTo(0,-122),e.quadraticCurveTo(5,-5,122,0),e.quadraticCurveTo(5,5,0,122),e.quadraticCurveTo(-5,5,-122,0),e.quadraticCurveTo(-5,-5,0,-122),e.fill()}),n(11,()=>{for(let n=0;n<70;n++){let n=t()*6.28,r=30+t()**2*84;e.globalAlpha=.9,e.beginPath(),e.arc(Math.cos(n)*r,Math.sin(n)*r,3+t()*15*(1-r/130),0,7),e.fill()}e.beginPath(),e.arc(0,0,58,0,7),e.fill()}),n(12,()=>{e.beginPath(),e.moveTo(-9,100),e.quadraticCurveTo(-4,0,14,-104),e.quadraticCurveTo(16,0,9,100),e.fill()}),n(13,()=>{e.fillRect(-44,-96,88,192),e.fillStyle=`rgba(170,40,20,1)`,e.fillRect(-32,-80,64,9),e.fillRect(-5,-80,10,150);for(let t=0;t<4;t++)e.fillRect(-28+t%2*8,-48+t*30,44,8)})},!0)},uNight:a4.uNight},vertexShader:`
        attribute vec4 aP; attribute vec4 aC; attribute vec4 aV; attribute vec2 aM; varying vec2 vU; varying vec4 vC; varying float vAdd;
        void main(){ vec4 mv=viewMatrix*vec4(aP.xyz,1.); vec2 q=position.xy*aP.w; float s=sin(aV.w), c=cos(aV.w);
          vec3 vv=mat3(viewMatrix)*aV.xyz; float sp=length(vv.xy);
          if(dot(aV.xyz,aV.xyz)>1e-5){ vec2 d=vv.xy/max(sp,1e-3); q.x*=1.+sp; q=vec2(q.x*d.x-q.y*d.y,q.x*d.y+q.y*d.x); } else q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
          mv.xy+=q; gl_Position=projectionMatrix*mv; float i=aM.x; vU=(vec2(mod(i,4.),3.-floor(i/4.))+uv)/4.; vC=aC; vAdd=aM.y; }`,fragmentShader:`
        uniform sampler2D tA; uniform float uNight; varying vec2 vU; varying vec4 vC; varying float vAdd;
        void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=vC.rgb*t.rgb*mix(mix(1.,.4,uNight),1.,vAdd); gl_FragColor=vec4(c*a,a*(1.-vAdd)); }`}));r.frustumCulled=!1,r.renderOrder=50,e.add(r)}emit(e,t){let n=e=>e[0]+Math.random()*(e[1]-e[0]),r=t.bright??1;for(let i=0;i<e&&this.list.length<this.max;i++)this.list.push({p:(typeof t.at==`function`?t.at(i):t.at).clone(),v:t.vel?t.vel(i).clone():new R,t:-(t.delay?n(t.delay):0),L:n(t.life),s:n(t.size),g:t.grow??1,r:t.tex===X.flame?(Math.random()-.5)*.7:Math.random()*6.28,w:(Math.random()-.5)*2*(t.tex===X.flame?.6:t.spin??0),c0:new z(t.col).multiplyScalar(r),c1:new z(t.col1??t.col).multiplyScalar(r),e:t,seed:Math.random()*100})}tmp=new R;update(e){let{aP:t,aC:n,aV:r,aM:i}=this.a,a=new z,o=0,s=0;for(let c of this.list){if(c.t+=e,c.t>=c.L||(this.list[s++]=c,c.t<0))continue;let l=c.e,u=c.t/c.L;if(c.v.y-=(l.grav??0)*e,l.drag&&c.v.multiplyScalar(Math.exp(-l.drag*e)),l.turb&&(c.v.x+=Math.sin(c.t*5+c.seed)*l.turb*e,c.v.z+=Math.cos(c.t*4.3+c.seed*1.7)*l.turb*e),l.pull){this.tmp.copy(l.pull.to).sub(c.p);let t=this.tmp.length();if(t<.25){c.t=c.L;continue}c.v.addScaledVector(this.tmp,l.pull.k*e/Math.max(t,.4))}c.p.addScaledVector(c.v,e),l.floor!==void 0&&c.p.y<l.floor&&(c.p.y=l.floor,c.v.y*=-.28,c.v.x*=.55,c.v.z*=.55,c.w*=.4),c.r+=c.w*e;let d=c.s*(1+(c.g-1)*(1-(1-u)**2)),f=(l.alpha??1)*Math.min(1,u*9)*Math.min(1,(1-u)*2.2),p=l.stretch??0;t.setXYZW(o,c.p.x,c.p.y,c.p.z,d),a.copy(c.c0).lerp(c.c1,u),n.setXYZW(o,a.r,a.g,a.b,f),r.setXYZW(o,c.v.x*p,c.v.y*p,c.v.z*p,c.r),i.setXY(o,l.tex,l.add??0),o++}this.list.length=s,this.geo.instanceCount=o;for(let e of[t,n,r,i])e.clearUpdateRanges(),e.addUpdateRange(0,o*e.itemSize),e.needsUpdate=!0}get count(){return this.list.length}},Z=(e=1,t)=>t===void 0?(Math.random()-.5)*2*e:e+Math.random()*(t-e),ob=(e,t=0)=>()=>{let n=Math.random()*6.283,r=Math.random()*2-1,i=Math.sqrt(1-r*r),a=Z(e[0],e[1]);return new R(Math.cos(n)*i*a,r*a+t,Math.sin(n)*i*a)},sb=(e,t,n=0)=>()=>{let r=Math.random()*6.283,i=Math.sqrt(Math.random())*t;return new R(e.x+Math.cos(r)*i,e.y+Math.random()*n,e.z+Math.sin(r)*i)},Q={0:{c:8367722,hi:0xe2f0b4,lo:4155976},1:{c:0xe0713c,hi:0xffe2a0,lo:9384740},2:{c:0xbf9560,hi:0xf6e2ae,lo:7230008},3:{c:0xd9b45c,hi:0xfff6d8,lo:8021046},4:{c:6989508,hi:0xe0f6fb,lo:3103360}},cb={ring:0,pillar:1,slash:2,flow:3,decal:4,fire:5,ribbon:6,vortex:7,orb:8},lb=a6(2,2,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,2,2)}),ub=`varying vec2 vU; varying vec3 vN; varying vec3 vE; void main(){ vU=uv; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vE=-m.xyz; gl_Position=projectionMatrix*m; }`,db=`${o4}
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
    else { float f=1.-abs(normalize(vN).z), n=vn3(vec3(vU*7.,T*1.6)); a=.32+pow(f,1.6)*.8+smoothstep(.62,.8,n)*.3; h=pow(f,3.)+smoothstep(.7,.85,n)*.5; }
    a=clamp(a*uA,0.,1.); if(a<.004) discard; vec3 c=mix(uC,uH,clamp(h,0.,1.))*tc; gl_FragColor=vec4(c*a,a*(1.-uAdd));
  }`;function fb(e,t,n={}){let r=n.bright??1.5;return new xp({vertexShader:ub,fragmentShader:db,transparent:!0,depthWrite:!1,side:n.side??2,blending:5,blendSrc:201,blendDst:205,uniforms:{...a4,uKind:{value:e},uMap:{value:n.map??lb},uC:{value:new z(t).multiplyScalar(r)},uH:{value:new z(n.hi??0xffffff).multiplyScalar(r*1.35)},uK:{value:0},uA:{value:1},uAdd:{value:n.add??.75},uS:{value:Math.random()*20}}})}var pb=[7,6,5,4,0,1,2,3],mb=(e,t=512)=>{e.translate(t/2,t/2),e.strokeStyle=e.fillStyle=`#fff`,e.lineCap=`round`},hb=(e,t,n)=>{e.lineWidth=n,e.beginPath(),e.arc(0,0,t,0,7),e.stroke()},gb=`"Yuling Brush","STKaiti","KaiTi","Kaiti SC",serif`,_b=e=>a6(512,512,t=>{mb(t),hb(t,246,5),hb(t,234,2),hb(t,168,4),hb(t,100,3),pb.forEach((e,n)=>{t.save(),t.rotate(n*Math.PI/4);for(let n=0;n<3;n++){let r=-222+n*17;e&1<<n?t.fillRect(-34,r,68,9):(t.fillRect(-34,r,28,9),t.fillRect(6,r,28,9))}t.restore()}),t.save();for(let e=0;e<24;e++)t.rotate(Math.PI/12),t.fillRect(-1.5,-160,3,e%3?12:26);t.restore(),t.lineWidth=3;for(let e=0;e<2;e++){t.beginPath();for(let n=0;n<=4;n++){let r=n*Math.PI/2+e*Math.PI/4;t.lineTo(Math.cos(r)*130,Math.sin(r)*130)}t.stroke()}t.font=`700 118px ${gb}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,0,6)}),vb=[`木`,`火`,`土`,`金`,`水`],yb=e=>a6(256,256,t=>{mb(t,256),hb(t,112,7),hb(t,98,2),t.font=`700 128px ${gb}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,0,8)});function bb(e){let t=p4({vertexColors:!0,rim:.4,side:2}),n=t.onBeforeCompile;return t.onBeforeCompile=(r,i)=>{n.call(t,r,i),r.uniforms.uGrow=e,r.vertexShader=`uniform float uGrow; varying float vGy;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vGy=uv.y; transformed-=normalize(normal)*.16*smoothstep(uGrow-.28,uGrow,uv.y)*(1.-step(.999,uGrow))*step(uv.x,1.01);`),r.fragmentShader=`uniform float uGrow; varying float vGy;
`+r.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 if(vGy>uGrow) discard;`)},t.customProgramCacheKey=()=>`toon-grow`,t}var xb=class{scene;view;fx;ticks=new Set;camP=new R;tex={feng:_b(`封`),qi:vb.map(_b),arena:a6(1024,1024,e=>{mb(e,1024),e.globalAlpha=.9,hb(e,500,5),hb(e,484,2),hb(e,330,3);let t=(e,t)=>[Math.sin(e*6.2832/5)*t,-Math.cos(e*6.2832/5)*t];e.save();for(let t=0;t<60;t++)e.rotate(Math.PI/30),e.fillRect(-1.5,-480,3,t%5?10:24);e.restore(),e.lineWidth=3,e.globalAlpha=.55,e.beginPath();for(let n=0;n<=5;n++){let[r,i]=t(n*2%5,330);e.lineTo(r,i)}e.stroke(),e.globalAlpha=.9;for(let t=0;t<5;t++){let n=(t+.5)*6.2832/5;e.save(),e.rotate(n),e.beginPath(),e.moveTo(-12,-342),e.lineTo(14,-330),e.lineTo(-12,-318),e.fill(),e.restore()}}),glyph:vb.map(yb),fu:a6(128,256,e=>{let t=e.createLinearGradient(0,0,128,256);t.addColorStop(0,`#f2dc9c`),t.addColorStop(1,`#e2c478`),e.fillStyle=t,e.fillRect(6,4,116,248),e.strokeStyle=e.fillStyle=`#a8321f`,e.lineWidth=3,e.strokeRect(13,11,102,234),e.font=`700 34px ${gb}`,e.textAlign=`center`,e.fillText(`敕令`,64,48),e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.moveTo(64,60),e.lineTo(64,84);for(let t=0;t<5;t++)e.bezierCurveTo(t%2?24:104,90+t*22,t%2?24:104,104+t*22,64,110+t*22);e.stroke(),e.font=`700 30px ${gb}`,e.fillText(`封`,64,236)})};plane=new up(2,2);flat=new up(2,2).rotateX(-Math.PI/2);tubeG=new nd(.8,1,1,40,1,!0).translate(0,.5,0);sph=new cp(1,4);solid=p4({vertexColors:!0,rim:.5});solidGlow=p4({vertexColors:!0,rim:.6,emissive:0xffffff,emissiveIntensity:.18});constructor(e,t,n){this.scene=e,this.view=t,this.fx=n}every(e){return this.ticks.add(e),()=>{this.ticks.delete(e)}}update(e,t){this.camP.copy(this.view.camera.position);for(let n of[...this.ticks])n(e,t)&&this.ticks.delete(n)}get busy(){return this.ticks.size}add(e,t,n){let r=new V(e,t);return r.frustumCulled=!1,t instanceof xp&&(r.renderOrder=40),n&&r.position.copy(n),this.scene.add(r),r}drop(e,t=!1){this.scene.remove(e),e.traverse(e=>{e instanceof V&&(t&&e.geometry.dispose(),e.material instanceof xp&&e.material.dispose())})}async ring(e,t,n,r=.5,i={}){let a=fb(cb.ring,n,{hi:i.hi,bright:i.bright}),o=this.add(i.flat===!1||i.tilt?this.plane:this.flat,a,e);i.flat===!1&&(o.quaternion.copy(this.view.camera.quaternion),a.depthTest=!1),i.tilt&&o.lookAt(e.clone().add(i.tilt)),await J(r,e=>{o.scale.setScalar(U(i.from??.15,t,e)),a.uniforms.uK.value=e},q.out),this.drop(o)}async pillar(e,t,n,r,i=.8,a={}){let o=(a.bright??1)*.95,s=fb(cb.pillar,r,{hi:a.hi,bright:o,add:.35}),c=this.add(this.tubeG,s,e),l=fb(cb.pillar,a.hi??r,{hi:0xffffff,bright:o,add:.6}),u=this.add(this.tubeG,l,e);await J(i,e=>{let r=q.out(Math.min(1,e*4))*.76,i=t*(.55+r*.45+e*.12);c.scale.set(i,n*r,i),u.scale.set(i*.42,n*r*1.15,i*.42),s.uniforms.uK.value=l.uniforms.uK.value=W(.35,1,e),l.uniforms.uA.value=.6,c.rotation.y=e*1.4,u.rotation.y=-e*2},q.lin),this.drop(c),this.drop(u)}async slash(e,t,n,r,i={}){let a=i.arc??3.4,o=new dp(1-(i.wid??.42),1,56,1,-a/2,a),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,e%57/56,e<57?0:1);let c=fb(cb.slash,r,{hi:i.hi,bright:i.bright??1.8}),l=this.add(o,c),u=t.clone().normalize(),d=u.clone(),f=K(0,1,0),p=new R().crossVectors(f,u).normalize(),m=f.clone().applyAxisAngle(u,i.roll??.5),h=new R().crossVectors(m,d).normalize();l.quaternion.setFromRotationMatrix(new yr().makeBasis(d,h,new R().crossVectors(d,h))),l.position.copy(e).addScaledVector(u,-n*.55).addScaledVector(p,0),await J(i.d??.34,e=>{c.uniforms.uK.value=.12+e*.98,l.scale.setScalar(n*(.86+e*.2)),c.uniforms.uA.value=1-W(.62,1,e)},q.out),this.drop(l,!0)}circle(e,t,n,r,i={}){let a=fb(cb.decal,r,{hi:i.hi,map:n,bright:i.bright??1.4,add:i.add??.6}),o=this.add(i.tilt?this.plane:this.flat,a,e);i.tilt&&o.lookAt(e.clone().add(i.tilt));let s=!1;J(.45,e=>{a.uniforms.uK.value=e,o.scale.setScalar(t*(.7+.3*e))},q.out);let c=i.spin??.8,l=this.every(e=>{i.tilt?o.rotateZ(e*c):o.rotation.y+=e*c});return Object.assign(async(e=.3)=>{s||(s=!0,await J(e,e=>{a.uniforms.uA.value=1-e,o.scale.setScalar(t*(1+e*.12))},q.out),l(),this.drop(o))},{mesh:o,mat:a})}ribbon(e,t,n,r={}){let i=r.n??26,a=new ts,o=new Float32Array(i*6),s=new Float32Array(i*4),c=[];for(let e=0;e<i;e++)s.set([1-e/(i-1),0,1-e/(i-1),1],e*4),e<i-1&&c.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);let l=new fo(o,3);l.setUsage(en),a.setAttribute(`position`,l),a.setAttribute(`normal`,new fo(new Float32Array(i*6).fill(.577),3)),a.setAttribute(`uv`,new fo(s,2)),a.setIndex(c);let u=fb(cb.ribbon,n,{hi:r.hi,bright:r.bright??1.7,add:r.add}),d=this.add(a,u),f=e().clone(),p=Array.from({length:i},()=>f.clone()),m=K(0,0,0),h=K(0,0,0),g=K(0,0,0),_=!0,v=1,y=0;return this.every(n=>{if(!_&&(v-=n*3.6)<=0)return this.drop(d,!0),!0;if(u.uniforms.uA.value=v,(y+=n)>1/90){y=0;for(let e=i-1;e>0;e--)p[e].copy(p[e-1])}_&&p[0].copy(e());for(let e=0;e<i;e++){m.copy(p[Math.max(0,e-1)]).sub(p[Math.min(i-1,e+1)]),g.copy(this.camP).sub(p[e]),h.crossVectors(m,g);let n=h.length();n>1e-5?h.multiplyScalar(t*(1-e/i*.7)/n):h.set(0,0,0),o.set([p[e].x+h.x,p[e].y+h.y,p[e].z+h.z,p[e].x-h.x,p[e].y-h.y,p[e].z-h.z],e*6)}l.needsUpdate=!0}),()=>{_=!1}}flow(e,t,n,r={}){let i=r6(e,t,{seg:r.seg??40,rad:18}),a=fb(cb.flow,n,{hi:r.hi,add:r.add??.45,bright:r.bright??1.3});a.uniforms.uK.value=0,a.uniforms.uS.value=-.2;let o=this.add(i,a);return{m:a,head:e=>{a.uniforms.uK.value=e*1.12},tail:e=>{a.uniforms.uS.value=-.2+e*1.35},end:()=>this.drop(o,!0)}}orb(e,t,n,r={}){let i=fb(cb.orb,n,{hi:r.hi,add:r.add??.5,bright:r.bright??1.4,side:0}),a=this.add(this.sph,i,e);return a.scale.setScalar(t),Object.assign(a,{mat:i,end:()=>this.drop(a)})}vortex(e,t,n,r,i){let a=fb(cb.vortex,r,{hi:i,add:.25,bright:1.5}),o=this.add(this.plane,a,e);return o.lookAt(e.clone().add(t)),o.scale.setScalar(.01),{e:o,m:a,size:e=>o.scale.setScalar(Math.max(.01,e*n)),end:()=>this.drop(o)}}vine(e,t,n,r){let i=new md(e),a=[G(r6(e,[t,t*.92,t*.75,t*.5,t*.12],{seg:60,rad:9}),n,r)],o=Math.round(i.getLength()*3.2);for(let e=1;e<o;e++){let n=e/o,r=i.getPoint(n),s=e*2.4,c=t*(1.35+e%3*.5)*(1-n*.4),l=new fp(1,6,4).scale(c*.42,c*.06,c).translate(0,0,c).rotateX(-.5).rotateY(s).translate(r.x,r.y,r.z),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,2,n);a.push(G(l,e%2?9418355:7314528,0xc6d99a))}let s={value:0},c=bb(s),l=this.add(n6(a),c);return l.castShadow=!0,{grow:e=>{s.value=e},end:async(e=.35)=>{await J(e,e=>{s.value=1-e},q.in),this.drop(l,!0),c.dispose()},tip:()=>i.getPoint(a3(s.value)),curve:i}}spike(e,t,n,r,i=0,a=Math.random()*6.28){let o;if(r===`bamboo`){o=[];for(let e=0;e<5;e++){let r=n*(1-e*.14),i=t/5;if(o.push(G(e===4?new rd(r,i*1.5,10).translate(0,i*(e+.75),0):new nd(r*.94,r,i*.94,10).translate(0,i*(e+.5),0),8233052,0xb9cf86),G(new nd(r*1.1,r*1.1,i*.07,10).translate(0,i*e,0),0xe0e4b0)),e>1)for(let n of[-1,1])o.push(G(new fp(1,6,4).scale(t*.02,t*.006,t*.11).translate(0,0,t*.12).rotateX(-.35).rotateY(n*1.4+e).translate(0,i*e,0),8825702))}}else o=r===`metal`?[G(new rd(n,t,4).scale(1,1,.42).translate(0,t/2,0),0xa08048,0xfaeec4),G(new rd(n*.6,t*.55,4).scale(1,1,.45).rotateZ(-.42).translate(n*.9,t*.24,0),9729087,0xe8d08c)]:[G(new rd(n,t,5).translate(0,t/2,0),7170656,0xc2baa2)];let s=this.add(n6(o),r===`metal`?this.solidGlow:this.solid,e);return s.castShadow=!0,s.rotation.set(0,a,0),s.rotateZ(i),s.scale.set(1,.001,1),{e:s,up:(e=.18)=>J(e,e=>{s.scale.set(.6+.4*e,Math.max(.001,e),.6+.4*e)},q.over),end:async(n=.4)=>{await J(n,n=>{s.position.y=e.y-n*t*1.1},q.in),this.drop(s,!0)}}}mesh(e,t=!1){let n=this.add(n6(e),t?this.solidGlow:this.solid);return n.castShadow=!0,n}sparks(e,t,n,r=7,i={}){this.fx.emit(t,{tex:X.streak,at:e,vel:ob([r*.35,r],i.up??1),life:[.22,.55],size:[.09*(i.size??1),.2*(i.size??1)],stretch:.42,col:i.hi??n,col1:n,bright:1.9,add:1,grav:7,drag:2.4})}dust(e,t,n=.6,r=0xcabd9c,i=2.4){this.fx.emit(t,{tex:X.smoke,at:sb(e,n,.1),vel:()=>{let e=Math.random()*6.283,t=Z(i*.3,i);return K(Math.cos(e)*t,Z(.2,1),Math.sin(e)*t)},life:[.5,1.2],size:[.3,.65],grow:2.2,col:r,alpha:.32,drag:2.6})}chunks(e,t,n,r=5,i=.16){this.fx.emit(t,{tex:X.shard,at:sb(e,.3,.2),vel:()=>K(Z(r*.7),Z(r*.5,r*1.15),Z(r*.7)),life:[.7,1.4],size:[i*.5,i*1.2],col:n,grav:13,spin:9,floor:e.y+.04})}glints(e,t,n,r=.8,i=.8){this.fx.emit(t,{tex:X.glint,at:sb(e,r,r),vel:()=>K(Z(.3),Z(i*.4,i),Z(.3)),life:[.4,1],size:[.12,.34],col:n,bright:1.8,add:1,spin:2,delay:[0,.25]})}gather(e,t,n,r=2.2,i=.6,a=X.dot){this.fx.emit(t,{tex:a,at:()=>{let t=Math.random()*6.283,n=Z(.9);return K(e.x+Math.cos(t)*r*Math.cos(n),e.y+Math.sin(n)*r*.8,e.z+Math.sin(t)*r*Math.cos(n))},life:[i*.7,i*1.3],size:[.1,.24],col:n,bright:1.6,add:.9,pull:{to:e,k:26/i},delay:[0,i*.7],drag:1.5,stretch:a===X.streak?.4:0})}impact(e,t,n=1){let r=Q[t];this.view.glow(e,r.c,12*Math.min(n,1.5)),this.view.shake(.13*n),this.view.wave(e,.55*n),this.ring(e,2.1*n,r.c,.38,{hi:r.hi,flat:!1}),this.sparks(e,Math.round(16*n),r.c,7+n*2,{hi:r.hi}),this.fx.emit(1,{tex:X.dot,at:e,life:[.16,.2],size:[1.25*Math.min(n,1.5),1.25*Math.min(n,1.5)],grow:1.5,col:r.hi,bright:1.4,add:.9}),this.fx.emit(Math.round(3*n),{tex:X.glint,at:sb(e,.4*n,.4),life:[.16,.34],size:[.7*n,1.5*n],col:r.hi,bright:2,add:1,spin:3})}warm(e){let t=Object.values(cb).map(t=>{let n=this.add(this.plane,fb(t,0xffffff,{map:this.tex.feng}),e);return n.scale.setScalar(.01),n}),n=[2,0].map(t=>{let n=this.add(this.plane,fb(cb.orb,0xffffff,{side:t}),e);return n.scale.setScalar(.01),n});for(let n of[this.tex.arena,this.tex.fu,...this.tex.qi,...this.tex.glyph]){let r=this.add(this.plane,fb(cb.decal,0xffffff,{map:n}),e);r.scale.setScalar(.01),t.push(r)}let r=G(new fp(.01,6,4),0xffffff);for(let n of[this.solid,this.solidGlow,bb({value:.5})])t.push(this.add(r,n,e));return()=>{t.forEach(e=>this.drop(e)),n.forEach(e=>this.scene.remove(e))}}},Sb=[329.63,392,261.63,293.66,440],Cb=null,wb,Tb,Eb,e8,t8=!1,n8=`calm`,r8=0,i8=0;function a8(){if(Cb)return;Cb=new AudioContext;let e=Cb,t=e.createDynamicsCompressor();Tb=e.createGain(),Tb.gain.value=t8?0:.5,Tb.connect(t),t.connect(e.destination),wb=e.createAnalyser(),wb.fftSize=2048,t.connect(wb),e8=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=e8.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createBuffer(2,e.sampleRate*2.4,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}Eb=e.createConvolver(),Eb.buffer=r;let i=e.createGain();i.gain.value=.32,Eb.connect(i),i.connect(Tb),setInterval(p8,220);let a=s8(0,9e6,`bandpass`,420,420,.5),o=e.createOscillator(),s=e.createGain();o.frequency.value=.09,s.gain.value=.012,a.gain.value=.022,o.connect(s),s.connect(a.gain),o.start()}for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{a8(),Cb?.resume()},{capture:!0});var o8=(e,t,n,r)=>{let i=Cb.createGain();return i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(r,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+n),i.connect(Tb),i};function s8(e,t,n,r,i,a=1){let o=Cb,s=o.currentTime+e,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();return c.buffer=e8,c.loop=!0,l.type=n,l.Q.value=a,l.frequency.setValueAtTime(r,s),l.frequency.exponentialRampToValueAtTime(i,s+Math.min(t,60)),c.connect(l),l.connect(u),u.connect(Tb),c.start(s,Math.random()),t<1e6&&c.stop(s+t+.1),u}var c8=(e,t,n,r,i,a,o=1,s=.02)=>{let c=Cb.currentTime+e,l=s8(e,t,n,r,i,o);l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(a,c+s),l.gain.exponentialRampToValueAtTime(1e-4,c+t)},l8=(e,t,n,r,i,a=`sine`,o=!1,s=.004)=>{let c=Cb,l=c.currentTime+e,u=c.createOscillator(),d=o8(l,s,r,i);u.type=a,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r*.6),u.connect(d),o&&d.connect(Eb),u.start(l),u.stop(l+r+.1)},u8=(e,t=0,n=.16)=>{l8(t,e*1.006,e,1.5,n,`triangle`,!0),l8(t,e*2.003,e*2,.7,n*.35,`sine`,!0),l8(t,e*3.01,e*3,.32,n*.16,`sine`)},d8=(e,t=0,n=.12)=>{for(let[r,i,a]of[[1,1,2.8],[2.4,.5,1.8],[3.9,.3,1.1],[5.4,.18,.7]])l8(t,e*r,e*r,a,n*i,`sine`,!0)},f8=(e=0,t=.5,n=92)=>{l8(e,n,n*.42,.42,t,`sine`,!0),c8(e,.09,`lowpass`,900,200,t*.5)};function p8(){if(!Cb||n8===`off`||t8||document.hidden)return;let e=Cb.currentTime;if(e<i8)return;let t=[261.63,293.66,329.63,392,440,523.25,587.33],n=()=>t[Math.floor(Math.random()*t.length)];if(n8===`calm`)u8(n()*(Math.random()<.3?.5:1),0,.055),Math.random()<.45&&u8(n(),.28,.04),i8=e+1.4+Math.random()*2.2;else{let n=r8++%8;(n===0||n===3)&&f8(0,.26,70),n===6&&f8(0,.16,110),n%2==0&&u8(t[[0,3,4,3,1,3,5,4][(r8>>1)%8]]*.5,0,.06),i8=e+.3}}var $=new Proxy({note:(e,t=1)=>u8(Sb[e]*t,0,.2),sheng:e=>{u8(Sb[(e+4)%5],0,.2),u8(Sb[e],.12,.2),u8(Sb[e]*2,.24,.16)},ke:e=>{d8(Sb[e]*1.5,0,.16)},whoosh:(e=1)=>c8(0,.32/e,`bandpass`,380,2200*e,.6,1.2,.08),hit:(e=1)=>{f8(0,.6*e,120),c8(0,.16,`highpass`,1400,500,.3*e)},boom:()=>{f8(0,.95,74),l8(0,52,28,1.1,.55,`sine`,!0),c8(0,.8,`lowpass`,1500,90,.6)},metal:()=>{for(let e of[1180,1730,2640,3510])l8(0,e,e*.995,.5,.05,`triangle`,!0);c8(0,.08,`highpass`,5e3,3e3,.18)},water:()=>{c8(0,.5,`bandpass`,1500,420,.4,.8);for(let e=0;e<5;e++)l8(e*.05,420+Math.random()*500,900+Math.random()*700,.1,.05)},fire:()=>{c8(0,.85,`lowpass`,1900,260,.5,.7,.05);for(let e=0;e<8;e++)c8(.05+Math.random()*.6,.03,`highpass`,2600,1800,.16)},vine:()=>{c8(0,.5,`bandpass`,260,900,.95,3,.05);for(let e=0;e<6;e++)c8(e*.05,.03,`bandpass`,1400,900,.2,5)},rock:()=>{c8(0,.4,`lowpass`,700,120,.6),f8(0,.4,60)},roar:()=>{for(let e of[62,78,95])l8(0,e*1.6,e,1.2,.2,`sawtooth`,!0,.12);c8(0,1.2,`bandpass`,240,420,.4,1.6,.15)},squeal:()=>l8(0,520,820,.22,.13,`sawtooth`,!0,.03),suck:()=>c8(0,1.3,`bandpass`,160,1500,.95,2.4,.9),sword:()=>{c8(0,.22,`highpass`,3200,6800,.16,2),l8(0,2300,2900,.4,.035,`triangle`,!0)},shatter:()=>{for(let e=0;e<10;e++)l8(Math.random()*.2,1500+Math.random()*3e3,1200+Math.random()*2e3,.25,.045,`triangle`,!0);c8(0,.4,`highpass`,2600,1500,.34)},bell:(e=2)=>d8(Sb[e]*.5,0,.2),heal:()=>{[0,1,2,3].forEach(e=>u8([523,659,784,1047][e],e*.08,.1))},win:()=>{[392,440,523.25,587.33,783.99].forEach((e,t)=>u8(e,t*.14,.2)),d8(196,.7,.2),f8(.7,.6)},lose:()=>{[440,392,293.66,220].forEach((e,t)=>u8(e,t*.32,.16))},click:()=>u8(880,0,.06),grass:()=>c8(0,.09,`highpass`,3200,2200,.022),stone:()=>c8(0,.05,`bandpass`,900,500,.05,1.5),splash:()=>c8(0,.2,`bandpass`,1300,520,.09)},{get:(e,t)=>(...n)=>{Cb&&!t8&&Cb.state===`running`&&e[t](...n)}}),m8=e=>{n8=e,i8=r8=0},h8=()=>(t8=!t8,Cb&&Tb.gain.setTargetAtTime(t8?0:.5,Cb.currentTime,.05),t8),g8=()=>{if(!Cb)return-1;let e=new Float32Array(2048);return wb.getFloatTimeDomainData(e),Math.max(...e.map(Math.abs))},_8={y:0,pitch:0,roll:0,squash:0,headP:0,headY:0,jaw:0,wing:0,rear:0,crouch:0,glow:0},v8=class{root=new Si;body=new Si;pos=new R;yaw=0;pose={..._8};touch;speed=0;phase=Math.random();stride=1.1;onStep=null;look=0;lookTo=0;hitV=new R;hitP=new R;prev=new R;blob;lastStep=0;uDis={value:0};uHit={value:new mr(1,1,1,0)};lines=[];mats=[];constructor(){this.root.add(this.body)}finish(e,t=1){this.root.traverse(e=>{if(!(e instanceof V))return;e.frustumCulled=!1;let t=e.material;if(t instanceof oc&&t.side===1){this.lines.push(e);return}if(e.castShadow=!0,this.mats.includes(t)||!(t instanceof Ep))return;this.mats.push(t);let n=t.onBeforeCompile,r=t.customProgramCacheKey.call(t);t.onBeforeCompile=(e,r)=>{n.call(t,e,r),e.uniforms.uDis=this.uDis,e.uniforms.uHit=this.uHit,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uDis; uniform vec4 uHit;`).replace(`#include <opaque_fragment>`,`if(uDis>0.){ float dn=vn3(vWP*3.1)*.7+vn3(vWP*8.)*.3; if(dn<uDis) discard; outgoingLight+=vec3(1.6,1.15,.55)*smoothstep(uDis+.09,uDis,dn); }
outgoingLight=mix(outgoingLight,uHit.rgb,uHit.a);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>r+`|fx`});let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,`#fff`),i.addColorStop(.5,`rgba(255,255,255,.5)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,64,64),this.blob=new V(new up(2*t,2*t).rotateX(-Math.PI/2),new oc({map:new Cu(n),color:1845796,transparent:!0,opacity:.45,depthWrite:!1})),this.touch=new V(new fp(Math.max(this.h*.55,1),8,6),new oc({visible:!1})),this.touch.position.y=this.mid,this.root.add(this.touch),e.add(this.blob,this.root)}get center(){return K(this.pos.x,this.pos.y+this.mid+this.pose.y,this.pos.z)}get dir(){return K(Math.sin(this.yaw),0,Math.cos(this.yaw))}place(e,t){return this.pos.copy(e),this.prev.copy(e),this.yaw=t,this}show(e){this.root.visible=e,this.blob.visible=e}dissolve(e){this.uDis.value=e;for(let t of this.lines)t.visible=e<=.02;this.blob.material.opacity=.45*(1-e),e>=1&&this.show(!1)}struck(e,t,n=1){let r=new z(t);this.uHit.value.set(r.r*1.25,r.g*1.25,r.b*1.25,Math.min(.8,n*1.05));let i=this.pos.clone().sub(e).setY(0).normalize();this.hitV.addScaledVector(i,3.4*n)}tintGlow(e,t){let n=new z(e);this.uHit.value.set(n.r,n.g,n.b,t)}lookAtDir(e){this.lookTo=e===null?0:a3(((e-this.yaw+Math.PI)%6.283+6.283)%6.283-Math.PI,-.9,.9)}update(e,t){let n=this.pose;this.look=U(this.look,this.lookTo,1-Math.exp(-e*5));let r=Math.hypot(this.pos.x-this.prev.x,this.pos.z-this.prev.z)/Math.max(e,1e-4);if(this.prev.copy(this.pos),this.speed=U(this.speed,Math.min(r,14),1-Math.exp(-e*14)),this.phase=(this.phase+e*this.speed/this.stride)%1,this.speed>.5&&n.y<.1){let e=Math.floor(this.phase*4);e!==this.lastStep&&(this.lastStep=e,this.onStep?.(this.pos.clone().add(K(e%2?.2:-.2,0,0))))}this.hitV.addScaledVector(this.hitP,-150*e).multiplyScalar(Math.exp(-e*9)),this.hitP.addScaledVector(this.hitV,e),this.uHit.value.w*=Math.exp(-e*9),this.uHit.value.w<.01&&(this.uHit.value.w=0),this.root.position.copy(this.pos).add(this.hitP).y+=n.y,this.root.rotation.y=this.yaw;let i=n.squash,a=this.hitP.dot(this.dir);this.body.scale.set(1+i*.5,1-i,1+i*.5),this.body.rotation.set(n.pitch+a*.7,0,n.roll),this.blob.position.set(this.pos.x,this.pos.y+.04,this.pos.z),this.blob.scale.setScalar(a3(1-n.y*.16,.3,1)),this.animate(e,t)}};function y8(e,t,n,r,i,a,o,s){let c=[],l=[],u=[],d=new z(o),f=new z(s),p=new z,m=t.clone().normalize(),h=n.clone().normalize();for(let t=0;t<=9;t++){let n=t/9,o=i*Math.sin(Math.PI*(n*.9+.06)**.75),s=e.clone().addScaledVector(m,r*n);s.y+=a*n*n,p.copy(d).lerp(f,n);for(let e of[-1,0,1])c.push(s.x+h.x*e*o,s.y+h.y*e*o+(e?0:.02),s.z+h.z*e*o),p.toArray(l,l.length);if(t<9)for(let e of[0,1]){let n=t*3+e;u.push(n,n+1,n+3,n+1,n+4,n+3)}}let g=new ts;return g.setAttribute(`position`,new B(c,3)),g.setAttribute(`color`,new B(l,3)),g.setIndex(u),g.computeVertexNormals(),g}function b8(e,t,n=30,r=24){let i=new md(e.map(([e,t])=>K(0,t,e))),a=[],o=[],s=[],c=K(0,0,0),l=e.length-1;for(let u=0;u<=n;u++){let d=u/n,f=d*l,p=Math.min(l-1,Math.floor(f)),m=f-p,h=m*m*(3-2*m),g=U(e[p][2],e[p+1][2],h),_=U(e[p][3],e[p+1][3],h);i.getPoint(d,c);for(let i=0;i<=r;i++){let f=i/r*6.28319,p=Math.cos(f);if(a.push(Math.sin(f)*g,c.y+p*_,c.z),t(d,p,f).toArray(o,o.length),u<n&&i<r){let t=u*(r+1)+i;e[0][0]>e[l][0]?s.push(t,t+1,t+r+1,t+1,t+r+2,t+r+1):s.push(t,t+r+1,t+1,t+1,t+r+1,t+r+2)}}}let u=new ts;return u.setAttribute(`position`,new B(a,3)),u.setAttribute(`color`,new B(o,3)),u.setIndex(s),u.computeVertexNormals(),u}var x8=(e=.45)=>p4({vertexColors:!0,rim:e}),S8=()=>p4({vertexColors:!0,side:2,rim:.4});function C8(e,t,n=x8(),r=.014){let i=new V(n6(t),n);return e.add(i),r&&m4(i,r,1713200),i}var w8=(e,t,n,r)=>{let i=new Si;return i.position.set(t,n,r),e.add(i),i},T8=(e,t,n,r,i,a=1,o=1,s=1)=>G(new fp(e,18,14).scale(a,o,s).translate(t,n,r),i);function E8(e,t,n,r,i,a,o=0){let s=[-1,1].map(s=>{let c=w8(e,s*t,n,r);return c.rotation.y=s*.62,c.rotation.z=s*o,C8(c,[T8(i,0,0,0,1581100,.92,1,.42),T8(i*.7,0,-i*.22,i*.2,a,.9,.85,.35),T8(i*.3,i*.26,i*.36,i*.36,0xffffff,1,1,.5),T8(i*.13,-i*.24,-i*.3,i*.42,0xffffff,1,1,.5)],p4({vertexColors:!0,rim:.05}),0),c}),c=1+Math.random()*3;return e=>{c-=e;let t=c<.12?.1:1;for(let e of s)e.scale.y=U(e.scale.y,t,.5);c<0&&(c=2+Math.random()*3.5)}}function ex(e,t,n,r,i,a,o,s,c,l,u){let d=w8(e,t,n,r),f=w8(d,0,-i*.5,0),p=u?.05:-.03;return C8(d,[G(r6([K(0,.05,0),K(0,-i*.25,p),K(0,-i*.52,0)],[a*1.35,a*1.1,a*.82],{seg:8,rad:10}),s,o)]),C8(f,[G(r6([K(0,.03,0),K(0,-i*.25,-p),K(0,-i*.42,0)],[a*.82,a*.7,a*.78],{seg:8,rad:10}),s,o),G(new nd(a*.85,a*1.1,i*.12,12).translate(0,-i*.45,.01),c)]),{hip:d,knee:f,off:l,back:u}}function tx(e,t,n,r=.62){let i=(t+e.off)%1*6.28319,a=Math.sin(i),o=Math.max(0,Math.cos(i));e.hip.rotation.x=-a*r*n-o*.18*n,e.knee.rotation.x=o*(e.back?.95:1.1)*n}function nx(e,t,n,r,i,a,o,s=.014){let c=G(r6(n,r,{seg:26,rad:14}),a,o),l=c.attributes.position,u=[],d=[],f=[],p=0;for(let e of i){let t=new cl;t.position.y=e-p,p=e,f.length&&f[f.length-1].add(t),f.push(t)}for(let e=0;e<l.count;e++){let t=l.getY(e),n=0;for(;n<i.length-1&&t>(i[n]+i[n+1])/2;)n++;let r=t>i[n]?Math.min(n+1,i.length-1):Math.max(n-1,0),a=r===n?0:.5-Math.min(.5,Math.abs(t-(i[n]+i[r])/2)/Math.abs(i[r]-i[n]));u.push(n,r,0,0),d.push(1-a,a,0,0)}c.setAttribute(`skinIndex`,new po(u,4)),c.setAttribute(`skinWeight`,new B(d,4));let m=w8(e,t.x,t.y,t.z),h=new sl(c,x8());return m.add(h),h.add(f[0]),h.updateMatrixWorld(!0),h.bind(new fl(f)),m4(h,s,1713200),f}function rx(e,t,n,r,i,a=S8(),o=0){let s=[],c=e,l=t;for(let e=0;e<n;e++){let t=w8(c,l.x,l.y,l.z);C8(t,i(e),a,o),s.push(t),c=t,l=K(0,0,-r)}return s}function ix(e,t,n,r,i,a){let o=S8();return[-1,1].map(s=>{let c=w8(e,s*t,n,r),l=w8(c,s*.8*i,0,.04),u=[],d=[];for(let e=0;e<6;e++){let t=(.08+e*.13)*i;u.push(y8(K(s*t,0,.02),K(s*(.12+e*.05),0,-1),K(s,0,.1),(.78+e*.05)*i,.12*i,-.04,a.mid,a.light),y8(K(s*t,.03,.06),K(s*.15,0,-1),K(s,0,0),.44*i,.11*i,0,a.dark,a.mid))}for(let e=0;e<8;e++){let t=.35+e*.165,n=K(s*Math.sin(t),0,-Math.cos(t)),r=K(s*Math.cos(t),0,Math.sin(t));d.push(y8(K(s*e*.055*i,0,.02),n,r,(.88+e*.075)*i,.105*i,.05,a.mid,a.tip)),e<6&&d.push(y8(K(s*e*.06*i,.03,.05),n,r,.48*i,.1*i,.02,a.dark,a.mid))}return u.push(G(r6([K(0,0,0),K(s*.4*i,.05,.12),K(s*.8*i,0,.04)],[.1*i,.08*i,.06*i],{seg:10,rad:8}),a.arm)),d.push(G(r6([K(0,0,0),K(s*.25*i,.02,.05),K(s*.5*i,0,-.06)],[.06*i,.05*i,.02*i],{seg:8,rad:8}),a.arm)),C8(c,u,o,0),C8(l,d,o,0),{s,inner:c,outer:l}})}var ax=K(0,1,0),ox=6.28319,sx=(e,t,n,r,i=0)=>{let a=e.clone().lerp(t,n),o=t.clone().sub(e).setY(0).normalize(),s=Math.sin(n*Math.PI);return a.y+=s*r,a.x+=-o.z*i*s,a.z+=o.x*i*s,a},cx=(e,t,n)=>{t.distanceToSquared(n)>1e-6&&(e.position.copy(n),e.lookAt(n.clone().multiplyScalar(2).sub(t)))},lx=async(e,t,n)=>{let{e:r}=e,i=e.foe,a=Q[0],o=e.big;e.camCast(t);let s=r.circle(t.pos.clone().add(K(0,.09,0)),1.35,r.tex.qi[0],a.c,{hi:a.hi,spin:1.6});r.gather(t.center,14,a.hi,1.8,.35,X.leaf),await e.pose(t,{rear:1,headP:-.3},.34,q.out),await Y(.07),await e.pose(t,{rear:0,crouch:.5,headP:.2},.13,q.in),$.rock(),e.view.shake(.12);let c=t.pos.clone().addScaledVector(t.dir,.55);r.dust(c,9,.4),r.ring(c.clone().add(K(0,.1,0)),1.9,a.c,.4,{hi:a.hi}),s(.4),e.rest(t,.45),e.camFoe(4.4);let l=c,u=i.pos.clone();for(let t=1;t<=9;t++)Y(t*.032).then(()=>{let n=e.g(sx(l,u,t/10,0,.5*Math.sin(t*1.7)));r.dust(n,2,.2,0xa89a78,1.2),r.chunks(n,3,8022608,3,.12),e.burstEl(n.clone().add(K(0,.2,0)),0,3,1.8);let i=K(Z(.3),0,Z(.3)),o=r.vine([n.clone().add(K(0,-.2,0)),n.clone().add(K(0,.32,0)).addScaledVector(e.f,.12).add(i),n.clone().add(K(0,.42,0)).addScaledVector(e.f,.42).add(i),n.clone().add(K(0,.05,0)).addScaledVector(e.f,.66).add(i)],.055,a.lo,a.c);J(.14,o.grow,q.out).then(()=>Y(.12)).then(()=>o.end(.22))});await Y(.31),$.vine();let d=.95*o+.1,f=[0,1,2,3,4].map(e=>{let t=e*ox/5,n=e%2?1:-1,s=[];for(let r=0;r<=8;r++){let a=r/8,o=U(d*1.75,d*.94,W(0,.35,a))*(1-.32*W(.6,1,a)),c=t+n*a*3.7;s.push(K(i.pos.x+Math.sin(c)*o,i.pos.y-.3+W(0,1,a)*i.h*.92+Math.sin(a*9+e)*.06,i.pos.z+Math.cos(c)*o))}return r.vine(s,.12*(.75+o*.3),a.lo,0x9cbf78)});for(let t=0;t<5;t++){let n=e.g(i.pos.clone().add(K(Math.sin(t*ox/5)*d*1.75,0,Math.cos(t*ox/5)*d*1.75)));r.chunks(n,6,8022608,5,.17),r.dust(n,3,.25,0xa89a78)}await Promise.all(f.map((e,t)=>Y(t*.025).then(()=>J(.34,e.grow,q.out)))),await Y(.05),e.pose(i,{squash:-.12,headP:-.25},.1),await Y(.1),n(1),e.burstEl(i.center,0,26,5),Promise.all(f.map(e=>e.end(.4))),await Y(.42),e.camHome(),await Y(.12)},ux=async(e,t,n)=>{let{e:r}=e,i=e.foe,a=Q[0],o=e.big,s=e.dusk(.5);e.camCast(t,!0);let c=r.circle(t.pos.clone().add(K(0,.09,0)),1.9,r.tex.qi[0],a.c,{hi:a.hi,spin:1.1});r.pillar(t.pos,1.1,3.6,a.c,1.5,{hi:a.hi,bright:.9}),r.fx.emit(26,{tex:X.petal,at:sb(t.pos.clone().add(K(0,.3,0)),1.5,.6),vel:()=>K(Z(.5),Z(.9,2.2),Z(.5)),life:[1.1,2],size:[.1,.2],col:0xf2ccd4,col1:0xf8e6dc,spin:5,turb:6,drag:.6}),await e.pose(t,{headP:-.7,rear:.16,squash:-.05},.42);let l=t.center.addScaledVector(t.dir,.75).add(K(0,.75,0));e.pose(t,{headP:-.35,squash:.03},.8);for(let t=0;t<5;t++)Y(t*.13).then(()=>{$.note([0,1,4,0,1][t],[1,1,1,2,2][t]);let n=fb(cb.ring,t%2?0xf0c4cc:a.c,{hi:a.hi,bright:1.3}),s=r.add(new up(2,2),n,l),c=i.center,u=t%2?X.petal:X.leaf;s.lookAt(c);let d=0;J(.62,e=>{if(s.position.lerpVectors(l,c,e),s.scale.setScalar(.35+e*1.75*o),n.uniforms.uK.value=.42+e*.34,n.uniforms.uA.value=W(0,.2,e)*(1-W(.8,1,e)),e-d>.09){d=e;let n=Math.random()*ox,i=s.scale.x*.8;r.fx.emit(2,{tex:u,at:s.position.clone().add(K(Math.cos(n)*i*.5,Math.sin(n)*i,Math.cos(n)*i*.5)),vel:ob([.2,.9]),life:[.6,1.2],size:[.1,.22],col:t%2?0xf2ccd4:a.c,spin:5,turb:4})}},q.in).then(()=>{r.drop(s,!0),e.pose(i,{squash:.05},.05).then(()=>e.pose(i,{squash:0},.08))})});await Y(.5),e.camFoe(4.6,1.05),await Y(.52),c(.4);let u=r.circle(i.pos.clone().add(K(0,.1,0)),2.2*o,r.tex.qi[0],a.c,{hi:a.hi,spin:-1.4});await Y(.14);let d=[],f=async(t,n,a,s)=>{$.vine(),$.rock();for(let c=0;c<t;c++){let l=c/t*ox+n,u=e.g(i.pos.clone().add(K(Math.sin(l)*n*o,0,Math.cos(l)*n*o))),f=r.spike(u.add(K(0,-.12,0)),(a+Z(.3))*o,s*(.7+o*.3),`bamboo`,.26,0);f.e.rotation.set(0,l+Math.PI,0),f.e.rotateX(.24+Z(.06)),d.push(f),f.up(.17),r.chunks(u,4,8022608,4.5,.15),r.dust(u,2,.2,0xa89a78),c%3==0&&await Y(.016)}};f(11,1.5,1.7,.12),e.view.shake(.12),await Y(.17),f(7,.62,2.7,.15),e.view.shake(.24),e.pose(i,{y:.95/o,pitch:-.2,roll:.16},.17,q.out),await Y(.07),n(1.5),r.pillar(i.pos,1.5*o,5,a.c,.85,{hi:a.hi}),r.ring(i.pos.clone().add(K(0,.16,0)),4.2*o,a.c,.6,{hi:a.hi}),e.burstEl(i.center,0,40,6.5),r.fx.emit(54,{tex:X.petal,at:sb(i.pos.clone().add(K(0,3.2,0)),2.6*o,1.4),vel:()=>K(Z(1),Z(-.9,.4),Z(1)),life:[1.4,2.6],size:[.11,.22],col:0xf2ccd4,col1:0xfaeee4,spin:5,turb:6,delay:[0,.35]}),await Y(.42),e.pose(i,{y:0,pitch:0,roll:0,squash:.12},.2,q.in).then(()=>{r.dust(i.pos,9,o),e.pose(i,{squash:0},.2)});for(let e of d)Y(Math.random()*.18).then(()=>e.end(.35));u(.4),e.rest(t),s(),await Y(.4),e.camHome(),await Y(.15)},dx=async(e,t,n)=>{let{e:r}=e,i=e.foe,a=Q[4];e.camCast(t),e.pose(t,{wing:.8,y:.3,rear:.3},.3,q.out),$.water();let o=t.center.add(K(0,.3,0));r.ring(o,1.5,a.c,.45,{hi:a.hi,flat:!1});let s=[K(0,1.15,0),e.s.clone().multiplyScalar(1.05).add(K(0,.45,0)),e.s.clone().multiplyScalar(-1.05).add(K(0,.45,0))].map(t=>o.clone().add(t).addScaledVector(e.f,.25)),c=s.map(e=>r.orb(e,.01,a.c,{hi:a.hi,add:.2,bright:1.15}));for(let e of s)r.gather(e,9,a.hi,1,.3,X.drop);await J(.36,e=>c.forEach((t,n)=>{t.scale.setScalar(Math.max(.01,e*.27)),t.position.y=s[n].y+Math.sin(e*9+n)*.04}),q.over),e.camFoe(3.4,1.1),e.pose(t,{wing:0,y:0,rear:0,headP:.3},.12).then(()=>e.rest(t,.4)),await Promise.all(c.map(async(o,c)=>{await Y(c*.1),$.whoosh(1.3);let l=s[c],u=i.center.add(K(Z(.15),.1-c*.12,Z(.15))),d=r.ribbon(()=>o.position,.17,a.c,{hi:a.hi,add:.4}),f=l.clone(),p=0;await J(.27,e=>{let t=sx(l,u,e,.25,[0,.8,-.8][c]);cx(o,f,t),f.copy(t),o.scale.set(.15,.15,.27+e*.6),e-p>.12&&(p=e,r.fx.emit(2,{tex:X.drop,at:t,vel:ob([.2,1]),life:[.3,.6],size:[.05,.12],col:a.hi,grav:6}))},q.in),d(),o.end(),e.burstEl(u,4,9,3.6),c===2?n(1):(r.sparks(u,5,a.hi,5),i.struck(t.pos,a.hi,.3),$.water(),r.ring(u,1,a.c,.25,{flat:!1,hi:a.hi}))})),e.burstEl(i.center,4,14,5);let l=i.pos.clone().add(K(0,.12,0));r.ring(l,2.4,a.hi,.7,{bright:.8}),await Y(.42),e.camHome(),await Y(.1)},fx=async(e,t,n)=>{let{e:r,view:i}=e,a=e.foe,o=Q[4],s=e.big,c=i.nightTo,l=i.mistTo;i.nightTo=1,i.mistTo=.35,$.bell(4),e.camCast(t,!0);let u=r.circle(t.pos.clone().add(K(0,.1,0)),1.9,r.tex.qi[4],o.c,{hi:o.hi,spin:1.8});e.pose(t,{crouch:.7,y:-.25,wing:.2},.34),r.gather(t.center,30,0xdceaff,2.6,.5),await Y(.42),u(.4);let d=t.pos.clone(),f=[r.ribbon(()=>t.center.addScaledVector(e.s,.7),.13,o.c,{hi:o.hi,n:34}),r.ribbon(()=>t.center.addScaledVector(e.s,-.7),.13,0x9fb4e6,{hi:0xffffff,n:34}),r.ribbon(()=>t.center,.34,o.c,{hi:0xffffff,n:40})];$.whoosh(.8),e.burstEl(t.pos.clone().add(K(0,.3,0)),4,14,4),r.ring(t.pos.clone().add(K(0,.12,0)),2.6,o.c,.45,{hi:o.hi}),t.pose.crouch=0,e.pose(t,{wing:1,crouch:0,pitch:-1.15},.16);let p=e.C.clone().add(K(0,9.2,0));e.cam(e.C.clone().add(K(1.8,.9,6.6)),e.C.clone().add(K(-.9,6.6,-1.4)),58,4);let m=0;await J(.78,e=>{let n=e*5.2,i=2.6*Math.sin(e*3)+.1;t.pos.set(U(d.x,p.x,e)+Math.sin(n)*i,d.y,U(d.z,p.z,e)+Math.cos(n)*i-i*(1-e)),t.pose.y=e*9.2,t.yaw=n+1.6,t.pose.roll=-.5*Math.sin(e*3),e-m>.05&&(m=e,r.fx.emit(3,{tex:X.glint,at:sb(t.center,.4,.4),vel:()=>K(Z(.3),-.3,Z(.3)),life:[.7,1.5],size:[.1,.26],col:0xe4eeff,bright:2,add:1}))},q.out);let h=r.circle(p.clone().add(K(.6,1,-3.2)),2.4,r.tex.qi[4],0xcfdcff,{hi:0xffffff,spin:.6,tilt:K(-.15,-.35,1),bright:1.3});r.fx.emit(26,{tex:X.glint,at:sb(p.clone().add(K(0,-.5,-2)),5,2.4),life:[.5,1.1],size:[.18,.5],col:0xe8f0ff,bright:2,add:1,delay:[0,.3]}),e.turn(t,t.yaw+e.yawTo(t.pos,a.pos)-t.yaw,.25),e.pose(t,{pitch:.35,roll:0,rear:.4},.25),await Y(.36),h(.5);let g=r.orb(t.center,.2,o.c,{hi:0xffffff,bright:1.7}),_=t.pos.clone(),v=t.pose.y,y=a.mid-1.2,b=r.every(()=>{g.position.copy(t.center).addScaledVector(e.f,.25)});e.camFoe(7,1.35),$.whoosh(.7),e.pose(t,{pitch:1.05,rear:0,wing:0,crouch:.9},.12),m=0,await J(.36,e=>{t.pos.lerpVectors(_,a.pos,e*.97),t.pose.y=U(v,y,e),g.scale.set(.5+e*.45,.5+e*.45,.5+e*.45),e-m>.06&&(m=e,r.fx.emit(5,{tex:X.streak,at:sb(t.center,.5,.5),vel:()=>K(Z(1.5),Z(3,6),Z(1.5)),life:[.25,.5],size:[.12,.26],stretch:.3,col:0xe4f2ff,col1:o.c,bright:2,add:1}))},q.in),b(),g.end();for(let e of f)e();n(1.7),$.boom(),$.water(),i.flash(0xdceeff,.4),i.blur(a.center,.55),l6(.13);let x=a.pos.clone().add(K(0,.14,0));r.pillar(a.pos,1.7*s,7.5,o.c,1.05,{hi:0xffffff}),r.ring(x,5.2*s,o.c,.7,{hi:0xffffff}),Y(.09).then(()=>r.ring(x,3.6*s,0xb8cdf4,.6,{hi:0xffffff}));for(let e=0;e<44;e++){let t=e/44*ox,n=K(Math.sin(t)*Z(2.6,4.2),Z(4,7.4),Math.cos(t)*Z(2.6,4.2));r.fx.emit(2,{tex:X.drop,at:x.clone().add(K(Math.sin(t)*s,.1,Math.cos(t)*s)),vel:()=>n.clone().multiplyScalar(Z(.75,1.05)),life:[.7,1.25],size:[.1,.28],col:o.hi,alpha:.9,grav:11})}r.fx.emit(24,{tex:X.glint,at:sb(a.center,1.8,1.8),vel:ob([.4,2.4],.8),life:[.6,1.4],size:[.16,.5],col:0xe8f2ff,bright:2,add:1}),e.pose(a,{crouch:.6,headP:.4},.1).then(()=>e.pose(a,{crouch:0,headP:0},.5)),t.show(!1),await Y(.5),t.pos.copy(e.home.get(t).p),t.yaw=e.home.get(t).yaw,t.pose={..._8,y:2.4},t.show(!0),r.glints(t.center,12,0xcfe0ff,.9,.5),i.nightTo=c,i.mistTo=l,e.pose(t,_8,.6,q.out),await Y(.25),e.camHome(),await Y(.3)},px=async(e,t,n)=>{let{e:r}=e,i=e.foe,a=Q[1];e.camCast(t),$.fire(),e.pose(t,{wing:1,y:.55,rear:.5},.32,q.out);let o=t.center.add(K(0,.65,0));e.burstEl(t.center,1,10,2),r.ring(t.pos.clone().add(K(0,.1,0)),1.8,a.c,.45,{hi:a.hi});let s=n6([y8(K(0,0,-.38),K(0,0,1),K(1,0,0),.76,.1,0,a.c,a.hi),y8(K(0,.01,-.38),K(0,0,1),K(0,1,0),.76,.05,0,a.c,a.hi)]),c=Array.from({length:7},(t,n)=>{let i=(n/6-.5)*2.3,c=o.clone().addScaledVector(e.s,Math.sin(i)*1.35).add(K(0,Math.cos(i)*1.1-.2,0)).addScaledVector(e.f,-.25),l=r.add(s,fb(cb.orb,a.c,{hi:a.hi,bright:1.7,add:.5}),c);return l.lookAt(c.clone().add(c.clone().sub(o))),l.scale.setScalar(.01),{m:l,p:c,i:n}});await Promise.all(c.map(({m:e,p:t,i:n})=>Y(Math.abs(n-3)*.035).then(()=>(r.fx.emit(3,{tex:X.flame,at:t,vel:ob([.2,.8],.8),life:[.25,.5],size:[.2,.4],col:0xffc070,col1:a.c,bright:1.5,add:.8}),J(.24,t=>e.scale.setScalar(Math.max(.01,t*1.15)),q.over))))),await Y(.06),e.camFoe(3.6,1.12),e.pose(t,{rear:-.2,headP:.4},.1).then(()=>e.rest(t,.5)),await Promise.all([3,2,4,1,5,0,6].map(async(o,s)=>{let{m:l,p:u}=c[o];await Y(s*.055),$.whoosh(1.5);let d=i.center.add(K(Z(.35)*e.big,Z(.35)*e.big,Z(.2))),f=u.clone(),p=r.ribbon(()=>l.position,.13,a.c,{hi:a.hi}),m=0;await J(.29,e=>{let t=sx(u,d,e,.35+(3-Math.abs(o-3))*.12,(o-3)*-.5);cx(l,f,t),f.copy(t),e-m>.14&&(m=e,r.fx.emit(1,{tex:X.flame,at:t,vel:ob([.1,.5],.5),life:[.2,.45],size:[.16,.34],grow:.4,col:0xffc070,col1:a.c,bright:1.5,add:.8}))},q.in),p(),r.drop(l),s===6?(n(1),e.burstEl(i.center,1,26,5),r.pillar(i.pos,.9*e.big,2.8,a.c,.6,{hi:a.hi}),$.fire()):(e.burstEl(d,1,4,2.4),i.struck(t.pos,a.hi,.16),e.view.glow(d,a.c,9),r.ring(d,.8,a.c,.22,{flat:!1,hi:a.hi}),s%2&&$.hit(.35))})),await Y(.42),s.dispose(),e.camHome(),await Y(.1)},mx=null;function hx(e){let{g:t,m:n,w:r}=mx??=function(){let e=Q[1],t=new Si,n=fb(cb.orb,e.c,{hi:e.hi,bright:1.25,add:.35}),r=ix(t,.25,.1,.1,2,{dark:0,mid:0,light:0,tip:0,arm:0}),i=new V(n6([r6([K(0,.75,1.65),K(0,.55,1.2),K(0,.12,.55),K(0,0,-.5),K(0,.05,-1.2)],[.1,.17,.4,.36,.05],{seg:26,rad:14}),new fp(.27,16,12).translate(0,.8,1.7),new rd(.1,.5,8).rotateX(Math.PI/2+.15).translate(0,.76,2.1),...[0,1,2].map(e=>y8(K(0,1,1.62),K(0,.8-e*.2,-.7-e*.2),K(1,0,0),.75,.08,0,0,0)),...[-2,-1,0,1,2].map(e=>y8(K(e*.06,.05,-1),K(e*.2,.05,-1),K(1,0,0),2.7-Math.abs(e)*.4,.16,.5,0,0))]),n);return t.add(i),t.traverse(e=>{e instanceof V&&(e.material=n,e.renderOrder=41,e.frustumCulled=!1)}),{g:t,m:n,w:r}}();return n.uniforms.uA.value=1,t.rotation.set(0,0,0),e.e.scene.add(t),{g:t,m:n,flap:(e,t=.6)=>{for(let n of r)n.inner.rotation.z=n.s*(.3+Math.sin(e)*t),n.outer.rotation.z=n.s*(.12+Math.sin(e-.9)*t)},end:()=>e.e.scene.remove(t)}}var gx={lushu:[lx,ux],wenyao:[dx,fx],bifang:[px,async(e,t,n)=>{let{e:r,view:i}=e,a=e.foe,o=Q[1],s=e.big,c=e.dusk(.66);e.camCast(t,!0),$.fire();let l=r.circle(t.pos.clone().add(K(0,.1,0)),2,r.tex.qi[1],o.c,{hi:o.hi,spin:2.2,bright:1.7});e.pose(t,{crouch:.7,headP:.3},.3),r.gather(t.center,34,o.hi,2.8,.55,X.flame);for(let n=0;n<12;n++)Y(n*.035).then(()=>{let i=n/12*ox,a=e.g(t.pos.clone().add(K(Math.sin(i)*1.55,0,Math.cos(i)*1.55)));r.fx.emit(4,{tex:X.flame,at:sb(a,.12,.1),vel:()=>K(Z(.2),Z(1.6,3.2),Z(.2)),life:[.4,.8],size:[.35,.7],grow:.35,col:0xffc070,col1:o.c,bright:1.5,add:.75})});await Y(.52);let u=hx(e);u.g.scale.setScalar(.1),t.tintGlow(o.hi,1),e.pose(t,{crouch:0,wing:1,y:1},.3,q.out),$.whoosh(.6),r.pillar(t.pos,1.3,5,o.c,.8,{hi:o.hi}),i.glow(t.center,o.c,14);let d=t.pos.clone(),f=.82+s*.18,p=d.clone().addScaledVector(e.f,-1.6).add(K(0,2.6,0)),m=0,h=r.every(e=>{m+=e,u.flap(m*13,.7);let t=u.g.position;r.fx.emit(3,{tex:X.flame,at:sb(t,.9*f,.7),vel:()=>K(Z(.8),Z(.3,1.6),Z(.8)),life:[.3,.7],size:[.3,.75],grow:.35,col:0xffc070,col1:o.c,bright:1.4,add:.75}),i.glow(t,o.c,11)});e.cam(d.clone().addScaledVector(e.f,5.2).addScaledVector(e.s,1.6).add(K(0,.9,0)),d.clone().addScaledVector(e.f,-1).add(K(0,2.5,0)),56,4.5),u.g.position.copy(t.center),u.g.rotation.y=t.yaw,await J(.42,e=>{u.g.position.lerpVectors(d.clone().add(K(0,1.2,0)),p,e),u.g.scale.setScalar(f*e),u.g.rotation.x=-.45*e,t.pos.copy(u.g.position).y-=t.mid,t.pose.y=0},q.out),t.show(!1),l(.4),await Y(.12);let g=u.g.position.clone(),_=a.center,v=_.clone().addScaledVector(e.f,5.2).add(K(0,2.4,0)),y=[-1,1].map(t=>r.ribbon(()=>u.g.position.clone().addScaledVector(e.s,t*1.7*f),.24,o.c,{hi:o.hi,n:30})),b=r.ribbon(()=>u.g.position,.6*f,o.c,{hi:o.hi,n:30});e.camFoe(6,1.4),e.view.to(e.view.shot.p,e.view.shot.l,44,6,!0),$.whoosh(.8);let x=0,S=!1;J(.12,e=>{u.g.rotation.x=U(-.45,.24,e)}),await J(.5,t=>{if(t<.5){let e=t*2;u.g.position.lerpVectors(g,_,e),u.g.position.y-=Math.sin(e*3.1416)*.7}else{let e=(t-.5)*2;u.g.position.lerpVectors(_,v,e),u.g.rotation.x=U(.24,-.5,e),u.m.uniforms.uA.value=1-W(.35,1,e)}if(t-x>.035){x=t;let n=e.g(u.g.position);n.distanceTo(e.C)<e.R+1.6&&(r.fx.emit(5,{tex:X.flame,at:sb(n,.35,.1),vel:()=>K(Z(.3),Z(1.2,3.4),Z(.3)),life:[.5,1.1],size:[.35,.85],grow:.4,col:0xffc070,col1:o.c,bright:1.4,add:.7}),r.fx.emit(1,{tex:X.smoke,at:n,vel:()=>K(0,1,0),life:[.8,1.4],size:[.6,1],grow:2,col:5785664,alpha:.35}))}!S&&t>=.5&&(S=!0,n(1.7),$.boom(),$.fire(),i.flash(0xffc98a,.4),i.blur(a.center,.6),l6(.14),r.pillar(a.pos,1.7*s,7.2,o.c,1.2,{hi:o.hi}),r.ring(a.pos.clone().add(K(0,.15,0)),5*s,o.c,.65,{hi:o.hi}),e.burstEl(a.center,1,50,7),r.fx.emit(26,{tex:X.feather,at:a.center,vel:ob([1.5,5],2.2),life:[1,2],size:[.16,.34],col:o.hi,col1:o.c,bright:1.3,add:.5,spin:5,drag:1.8,turb:5,grav:.8}),e.pose(a,{rear:.7,headP:-.4},.1).then(()=>e.rest(a,.55)))},e=>.5*(e<.55?(e/.55)**2:1+(e-.55)/.45)),h();for(let e of y)e();b(),u.end(),await Y(.28);let C=e.home.get(t);t.pos.copy(C.p),t.yaw=C.yaw,t.pose={..._8,y:2.8,wing:1},t.dissolve(.9),t.show(!0),J(.4,e=>t.dissolve(.9*(1-e))),e.burstEl(t.center,1,10,2),c(),e.camHome(),await e.pose(t,_8,.6,q.out),r.dust(t.pos,4,.3),await Y(.1)}],dangkang:[async(e,t,n)=>{let{e:r}=e,i=e.foe,a=Q[2],o=e.big;e.camCast(t),e.turn(t,e.yawTo(t.pos,i.pos),.18);for(let n=0;n<2;n++){e.pose(t,{crouch:.75,headP:.4,pitch:n?.05:-.03},.1);let i=t.pos.clone().addScaledVector(t.dir,-.5);r.dust(i,4,.25,0xb8a888,1.6),r.chunks(i,4,8022608,3.5,.12),$.stone(),await Y(.12)}e.camFoe(3.6,1.12);let s=i.pos.clone().sub(t.pos).setY(0).normalize(),c=e.g(i.pos.clone().addScaledVector(s,-1.15-.75*(o-1)*2)),l=r.ribbon(()=>t.center,.32,a.c,{hi:a.hi}),u=0,d=r.every(n=>{(u+=n)<.04||(u=0,r.dust(t.pos,2,.35,0xb8a078,2),r.chunks(t.pos,2,8022608,4,.14),e.env.press(t.pos.x,t.pos.z,1.1,1))});$.whoosh(),$.rock(),await e.move(t,c,.38,{e:q.in,face:!1}),d(),l(),e.pose(t,{headP:-.8,rear:.6,crouch:0},.12,q.out);let f=i.center;r.slash(f,t.dir,2*o,a.c,{hi:a.hi,roll:1.35,d:.36}),r.slash(f.clone().addScaledVector(e.s,.35),t.dir,1.8*o,a.hi,{roll:1.8,d:.42}),await Y(.05),n(1),$.rock();let p=Array.from({length:7},(t,n)=>{let a=n/7*ox,s=e.g(i.pos.clone().add(K(Math.sin(a)*1.25*o,0,Math.cos(a)*1.25*o))),c=r.spike(s.add(K(0,-.1,0)),Z(.9,1.5)*o,.2,`rock`);return c.e.rotation.set(0,a,0),c.e.rotateX(.42),c.up(.13),c});r.chunks(i.pos,16,9075292,6,.2),r.dust(i.pos,10,.9*o,0xcabd9c,3.2),await Y(.42),p.forEach(e=>void e.end(.3)),e.camHome(),await e.back(t,.5,.9),r.dust(t.pos,5,.6)},async(e,t,n)=>{let{e:r}=e,i=Q[2],a=e.dusk(.4);e.camCast(t,!0);let o=t.pos.clone().add(K(0,.1,0)),s=r.circle(o,2.1,r.tex.qi[2],i.c,{hi:i.hi,spin:1});$.bell(2),r.gather(t.center,26,i.hi,2.6,.5),await e.pose(t,{crouch:.5,headP:.3},.32),$.squeal(),e.pose(t,{crouch:0,rear:.75,headP:-.6},.22,q.out),r.ring(o,3.4,i.c,.6,{hi:i.hi}),r.pillar(t.pos,1.2,4.6,i.c,1.2,{hi:i.hi});let c=Array.from({length:22},(n,i)=>{let a=i*2.4,o=1.25+Math.sqrt(i)*.42,s=e.g(t.pos.clone().add(K(Math.sin(a)*o,0,Math.cos(a)*o))),c=Z(.85,1.25),l=[G(r6([K(0,0,0),K(.02,c*.6,0),K(.16,c,0)],[.022,.018,.012],{seg:8,rad:5}),9083472,0xd2b45c)];for(let e=0;e<7;e++)l.push(G(new fp(.05,6,5).scale(.8,1.5,.8).translate(.05+e*.022+(e%2?.035:-.035),c*(.72+e*.05),e%2?.02:-.02),0xd9a63e,0xf8dc8c));let u=r.mesh(l,!0);return u.position.copy(s),u.rotation.y=a,u.scale.setScalar(.01),Y(i*.022).then(()=>J(.3,e=>u.scale.setScalar(Math.max(.01,e)),q.over)),u}),l=r.every((e,t)=>{c.forEach((e,n)=>{e.rotation.z=Math.sin(t*3+n)*.09})});await Y(.62),$.note(2,1),$.note(3,2),r.glints(t.center,30,i.hi,2.2,1.8),n(1),await Y(.35),l();let u=e.C.clone().add(K(0,1.6,0));e.camHome(4),c.forEach((e,t)=>{let n=e.position.clone().add(K(0,.9,0)),a=n.clone(),o=t%3?null:r.ribbon(()=>a,.09,i.c,{hi:i.hi,n:18});Y(t*.012).then(()=>J(.2,t=>e.scale.setScalar(Math.max(.01,1-t)))).then(()=>(r.drop(e,!0),r.glints(n,2,i.hi,.2,.5),J(.45,e=>{a.copy(sx(n,u,e,1.2,t%3-1))},q.in))).then(()=>o?.())}),e.rest(t,.4),s(.4),a(),await Y(.72),r.ring(u,2.2,i.c,.45,{hi:i.hi,flat:!1}),r.glints(u,18,i.hi,1,1),e.view.glow(u,i.c,10),await Y(.2)}]},_x=Q[3],vx=async(e,t)=>{let{e:n}=e,r=e.hue,i=e.foe.el===2?3:e.foe.el;e.camFoe(4,1.05),e.cry(),e.pose(t,{crouch:.8,headP:.25,glow:1,squash:.06},.45),$.suck(),n.gather(t.center,46,r.hi,3.6*e.big,.9,X.streak);let a=n.circle(t.pos.clone().add(K(0,.1,0)),1.9*e.big,n.tex.qi[i],r.c,{hi:r.hi,spin:2.4});for(let i=0;i<3;i++)n.ring(t.pos.clone().add(K(0,.14,0)),.3,r.c,.42,{from:3.4*e.big,hi:r.hi}),await Y(.2);t.tintGlow(r.hi,.8),e.view.wave(t.center,.6),i===3?$.metal():$.note(i,2),n.pillar(t.pos,1.2*e.big,3.6,r.c,.7,{hi:r.hi}),e.charge=!0,await Y(.3),a(.5),await Y(.25),e.camHome()},yx=(e,t,n,r)=>{let i=e.units[n].pos,a=t.pos.clone().sub(i).setY(0).normalize();return e.g(i.clone().addScaledVector(a,r))},bx={攻:async(e,t,n)=>{let{e:r}=e,i=e.units[n.target];e.turn(t,e.yawTo(t.pos,i.pos),.2),$.squeal();for(let n=0;n<3;n++){e.pose(t,{crouch:.75,headP:.4,pitch:n%2?.05:-.03},.1);let i=t.pos.clone().addScaledVector(t.dir,-.5);r.dust(i,4,.25,0xb8a888,1.6),r.chunks(i,3,8022608,3.5,.12),$.stone(),await Y(.13)}e.camAlly(n.target,4.4);let a=r.ribbon(()=>t.center,.3,_x.c,{hi:_x.hi}),o=r.every(()=>{r.dust(t.pos,1,.3),e.env.press(t.pos.x,t.pos.z,1.1,1)});$.whoosh(),await e.move(t,yx(e,t,n.target,1.15),.42,{e:q.in,face:!1}),o(),a(),e.pose(t,{headP:-.75,rear:.55,crouch:0},.12,q.out);let s=i.center;r.slash(s,t.dir,1.9,_x.c,{hi:_x.hi,roll:1.35,d:.36}),r.slash(s.clone().addScaledVector(e.s,.35),t.dir,1.7,_x.hi,{roll:1.75,d:.42}),await Y(.05),n.hurt(n.target,1),e.pose(i,{y:.55},.14,q.out).then(()=>e.pose(i,{y:0},.22,q.in)),await Y(.45),e.camHome(),await e.back(t,.5,.8),r.dust(t.pos,5,.6)},扫:async(e,t,n)=>{let{e:r}=e;e.camHome(5),e.pose(t,{rear:.7,headP:-.3},.3);let i=Array.from({length:12},(e,t)=>{let n=t/12*ox,i=r.mesh([G(new fp(.13,8,6).scale(.55,.55,2.1),0xe2bc62,0xfff0c0)],!0);return i.scale.setScalar(.01),{m:i,a:n}});r.gather(t.center,22,_x.hi,2.2,.4),$.metal(),await J(.55,e=>i.forEach(({m:n,a:r})=>{let i=r+e*5;n.position.set(t.pos.x+Math.sin(i)*1.5,t.pos.y+.9+e*.5,t.pos.z+Math.cos(i)*1.5),n.rotation.y=i+1.57,n.scale.setScalar(Math.max(.01,Math.min(1,e*2.4)))}),q.lin),e.pose(t,{rear:0,headP:.4,crouch:.4},.12,q.in),$.sword(),$.whoosh();let a=t.center.addScaledVector(e.f,-2.4);r.slash(a,e.f.clone().negate(),5,_x.c,{hi:_x.hi,roll:.05,arc:2.5,wid:.3,d:.5}),await Promise.all(i.map(async({m:t},i)=>{let a=n.targets[i%Math.max(1,n.targets.length)],o=e.units[a??0],s=t.position.clone(),c=o.center.add(K(Z(.4),Z(.3),Z(.4))),l=s.clone(),u=i%2?r.ribbon(()=>t.position,.07,_x.c,{hi:_x.hi,n:16}):null;await Y(.02*i),await J(.3,e=>{let n=sx(s,c,e,.4,Z(.05)+(i%3-1)*.8);cx(t,l,n),l.copy(n)},q.in),u?.(),r.drop(t,!0),r.sparks(c,3,_x.c,5,{hi:_x.hi}),(i>=12-n.targets.length||i<n.targets.length)&&n.hurt(a,.75)})),await e.rest(t,.35),await Y(.15)},蓄:vx,击:async(e,t,n)=>{let{e:r}=e,i=e.units[n.target],a=yx(e,t,n.target,.9);e.charge=!1,e.camAlly(n.target,3.4),e.pose(t,{crouch:1},.16),await Y(.2),$.whoosh(.7),r.dust(t.pos,12,.7);let o=t.pos.clone(),s=r.ribbon(()=>t.center,.5,_x.c,{hi:_x.hi,n:34}),c=r.orb(t.center,1.15,_x.c,{hi:_x.hi,bright:1.1,add:.8}),l=r.every(()=>{c.position.copy(t.center)});e.pose(t,{crouch:0,rear:.5,glow:1},.15),e.turn(t,e.yawTo(o,a),.15),await J(.46,e=>{t.pos.lerpVectors(o,a,e*.85),t.pose.y=Math.sin(e*1.5708)*4.4,t.pose.pitch=-.4*e},q.out),await Y(.1);let u=t.pos.clone();await J(.17,e=>{t.pos.lerpVectors(u,a,e),t.pose.y=4.4*(1-e),t.pose.pitch=.6*e,t.pose.rear=0},q.in),l(),c.end(),s(),t.pose.pitch=0,t.pose.squash=.3,$.boom(),$.metal(),e.view.shake(.42),e.view.flash(0xfff0c0,.35),e.view.blur(i.center,.7),n.hurt(n.target,1.5);let d=a.clone().add(K(0,.13,0));r.ring(d,4.6,_x.c,.6,{hi:_x.hi}),r.pillar(a,1.4,5.4,_x.c,.85,{hi:_x.hi}),r.chunks(d,26,9075292,7,.22),r.dust(d,20,1,0xcabd9c,4.4);let f=Array.from({length:9},(t,n)=>{let i=n/9*ox,o=e.g(a.clone().add(K(Math.sin(i)*1.6,0,Math.cos(i)*1.6))),s=r.spike(o.add(K(0,-.1,0)),Z(1.1,1.8),.17,`metal`);return s.e.rotation.set(0,i,0),s.e.rotateX(.45),s.up(.13),s});e.pose(t,{squash:0,glow:0},.3,q.over),await Y(.55),f.forEach(e=>void e.end(.35)),e.camHome(),await e.back(t,.55,1.1)},吞:async()=>{}},xx={攻:async(e,t,n)=>{let{e:r}=e,i=e.units[n.target],a=yx(e,t,n.target,2.35);e.camAlly(n.target,3.4),e.pose(t,{rear:.35,jaw:.5,headP:-.12},.3),$.roar();let o=r.every(()=>{r.dust(t.pos,1,.9),e.env.press(t.pos.x,t.pos.z,1.8,1)});await e.move(t,a,.5,{e:q.io}),o(),await e.pose(t,{rear:1,jaw:.8},.16,q.out),await Y(.06),e.pose(t,{rear:-.12,crouch:.45,jaw:.25},.12,q.in),$.sword(),$.whoosh(.8);for(let n=0;n<3;n++)r.slash(i.center.add(K(0,.36-n*.36,0)).addScaledVector(e.s,(n-1)*.22),t.dir,2.4,n===1?_x.hi:_x.c,{hi:_x.hi,roll:1,d:.36+n*.03,wid:.3});await Y(.07),n.hurt(n.target,1.15),e.view.shake(.24),r.chunks(i.pos,12,9077360,5,.17),r.dust(i.pos,8,.7),await Y(.42),e.camHome(),await Promise.all([e.move(t,e.home.get(t).p,.6,{face:!1}),e.turn(t,e.home.get(t).yaw,.5),e.rest(t,.5)])},扫:async(e,t,n)=>{let{e:r}=e;e.camHome(5),$.roar(),await e.pose(t,{rear:1,jaw:.9,headP:-.25},.4,q.out),await Y(.12),await e.pose(t,{rear:-.1,crouch:.7,jaw:.3,headP:.1},.13,q.in),$.boom(),e.view.shake(.4);let i=t.pos.clone().addScaledVector(t.dir,1.7);r.dust(i,22,1.4,0xb8ae98,4),r.chunks(i,18,9077360,6.5,.22),r.ring(i.clone().add(K(0,.15,0)),6.4,_x.c,.7,{hi:_x.hi}),e.view.wave(i,.8);let a=[];for(let o=0;o<5;o++){let s=1.1+o*1.12,c=3+o;$.metal();for(let n=0;n<c;n++){let o=(n/(c-1)-.5)*1.55,l=t.dir.applyAxisAngle(ax,o),u=e.g(i.clone().addScaledVector(l,s)),d=r.spike(u.clone().add(K(0,-.15,0)),Z(1,1.7),Z(.17,.25),`metal`,0,0);d.e.rotation.set(0,Math.atan2(l.x,l.z),0),d.e.rotateX(.42),a.push(d),d.up(.12).then(()=>Y(.24)).then(()=>d.end(.26)),r.chunks(u,2,9077360,4,.14),n%2&&r.sparks(u.clone().add(K(0,.6,0)),4,_x.c,5,{hi:_x.hi})}if(o===3)for(let e of n.targets)n.hurt(e,.9);await Y(.075)}await Y(.35),await e.rest(t,.45)},蓄:vx,击:async(e,t,n)=>{let{e:r,view:i}=e,a=e.units[n.target],o=a.pos.clone(),s=e.dusk(.6);e.charge=!1,e.camFoe(5,1),e.turn(t,e.yawTo(t.pos,o),.3),$.roar(),e.pose(t,{crouch:.2,rear:.5,jaw:1.1,glow:1.6,headP:-.2},.35,q.out),r.gather(t.center.addScaledVector(t.dir,1.2),30,_x.hi,3,.45,X.streak),await Y(.45),e.camAlly(n.target,5);let c=e=>{let n=[];for(let t=0;t<13;t++){let r=-1.5+t/12*3,i=t===3||t===9?1.35:.72+t%2*.18;n.push(G(new rd(.2,i,8).rotateX(e?Math.PI:0).translate(Math.sin(r)*1.75,e?-i/2:i/2,Math.cos(r)*1.75),0xc9a860,0xfff4d4))}n.push(G(new pp(1.78,.17,10,40,3.3).rotateX(Math.PI/2).rotateY(.08),5204572));let i=r.mesh(n,!0);i.rotation.y=t.yaw+Math.PI;let a=r.orb(K(0,0,0),1.72,7031340,{hi:_x.c,add:.4,bright:.8});return a.scale.set(1.74,.72,1.74),a.removeFromParent(),i.add(a),{m:i,back:a}},l=c(!0),u=c(!1),d=(e,t)=>{l.m.position.copy(o).y+=U(4.6,1.45,e),u.m.position.copy(o).y+=U(-1.4,.12,e),l.m.scale.setScalar(t),u.m.scale.setScalar(t),l.m.rotation.x=-.4*(1-e),u.m.rotation.x=.4*(1-e)};$.suck();let f=r.circle(o.clone().add(K(0,.12,0)),2.3,r.tex.qi[3],0xb8843c,{hi:_x.hi,spin:-3,bright:1.5});e.pose(a,{crouch:.6,headP:.3},.3),await J(.42,e=>d(0,Math.max(.01,e)),q.over),await Y(.16),await J(.12,e=>d(e,1),q.in),e.pose(t,{jaw:0,rear:-.1,glow:.2},.08),n.hurt(n.target,1.7),l6(.16),$.boom(),$.metal(),i.shake(.55),i.flash(0xfff0c8,.55),i.blur(a.center,1),r.ring(a.center,3.6,_x.c,.5,{hi:_x.hi,flat:!1}),r.ring(o.clone().add(K(0,.15,0)),5.4,_x.c,.7,{hi:_x.hi}),r.sparks(a.center,34,_x.c,11,{hi:_x.hi}),r.chunks(o,24,9077360,7,.24),r.dust(o,18,1,0xb8ae98,4.4),await Y(.3);for(let e of[l,u])r.chunks(e.m.position,22,0xc9a860,5,.24),r.sparks(e.m.position,14,_x.c,7,{hi:_x.hi}),e.back.material.dispose(),e.back.removeFromParent(),r.drop(e.m,!0);$.shatter(),f(.3),s(),await Y(.25),e.camHome(),await Promise.all([e.rest(t,.45),e.turn(t,e.home.get(t).yaw,.4)])},吞:async(e,t,n)=>{let{e:r,view:i}=e,a=n.swallow,o=a?.el??null,s=e.dusk(.55);e.camFoe(4.4,1.15),$.roar(),e.pose(t,{rear:.18,jaw:1.15,headP:-.15,glow:1.2},.4,q.out),await Y(.3),$.suck();let c=()=>t.pos.clone().add(K(0,1.62,0)).addScaledVector(t.dir,1.75),l=r.vortex(c(),t.dir.addScaledVector(e.s,.75),1.45,2890276,o===null?_x.hi:Q[o].hi);J(.35,e=>l.size(e),q.over),J(1.3,t=>{e.view.grade.uniforms.uBlur.value.z=Math.max(e.view.grade.uniforms.uBlur.value.z,.22*Math.sin(t*3.14))});let u=c(),d=o===null?0xd8d2c0:Q[o].hi,f=r.every(()=>{let t=Math.random()*ox,n=Z(2,6),i=e.g(e.C.clone().add(K(Math.sin(t)*n,0,Math.cos(t)*n))).add(K(0,Z(.1,1.6),0));r.fx.emit(1,{tex:X.streak,at:i,vel:()=>K(0,.6,0),life:[.5,.9],size:[.12,.26],stretch:.35,col:d,bright:1.6,add:.9,pull:{to:u,k:34},drag:.8}),Math.random()<.35&&r.fx.emit(1,{tex:X.blade,at:i,vel:()=>K(0,1,0),life:[.5,1],size:[.1,.18],col:0x9fb56c,pull:{to:u,k:26},spin:8})});if(o!==null){let t=e.glyphAt(o),n=r.orb(t,.34,Q[o].c,{hi:Q[o].hi,bright:1.5}),i=r.ribbon(()=>n.position,.22,Q[o].c,{hi:Q[o].hi});await Y(.35),await J(.5,e=>{n.position.copy(sx(t,u,e,1.3,1.1)),n.scale.setScalar(.34*(1-e*.6))},q.in),i(),n.end()}else await Y(.8);f(),i.wave(u,.8),await e.pose(t,{jaw:0,squash:-.05},.12,q.in),$.hit(.8),l.end(),a&&n.sync(a);let p=t.center.add(K(0,t.mid*.6,0));if(a?.r===`heal`)t.tintGlow(Q[0].hi,.8),e.hud.pop(p,`+${a.n}`,`heal`),e.hud.pop(p.clone().add(K(-1,.5,0)),`饱`,`sheng e2`),r.pillar(t.pos,1.8,5,_x.c,.9,{hi:_x.hi}),r.glints(t.center,24,_x.hi,1.6,1.8),e.pose(t,{squash:.1,glow:1.4},.2).then(()=>e.rest(t,.5)),await Y(.8);else if(a?.r===`choke`){e.hud.pop(p.clone().add(K(-1,.6,0)),`噎`,`big`);let n=o??1;for(let n=0;n<3;n++)e.pose(t,{squash:.13,jaw:.35,headP:.2},.09).then(()=>e.pose(t,{squash:-.06,jaw:0},.09)),await Y(.19);e.pose(t,{jaw:1.15,headP:-.45,rear:.4},.12,q.out),e.burstEl(u,n,40,6.5),r.impact(u,n,1.5),$.fire(),$.boom(),l6(.1),e.hud.pop(p,String(a.n),`dmg ke`),n===1&&r.pillar(u.clone().add(K(0,-.4,0)),.9,4.5,Q[1].c,.8,{hi:Q[1].hi}),t.struck(e.C,Q[n].hi,1),await Y(.6),await e.rest(t,.4)}else e.hud.pop(p,o===null?`空吞`:`无效`,`note`),await e.rest(t,.4);s(),e.camHome(),await Y(.1)}},Sx=e=>{let t=Q[e],n=e===1?X.flame:X.drop,r=()=>e===1?$.fire():$.water(),i=(r,i,a=3)=>{let o=0;return r.e.every(s=>{(o+=s)<.03||(o=0,r.e.fx.emit(a,{tex:n,at:sb(i(),.35,.35),vel:()=>K(Z(.7),Z(-.2,1),Z(.7)),life:[.3,.65],size:e===1?[.25,.6]:[.08,.2],grow:e===1?.35:1,col:e===1?0xffc070:t.hi,col1:t.c,bright:1.4,add:e===1?.75:.3,grav:e===1?-1:6}))})};return{攻:async(a,o,s)=>{let{e:c}=a,l=a.units[s.target];a.turn(o,a.yawTo(o.pos,l.pos),.2),a.cry(),c.ring(o.center,1.7,t.c,.45,{hi:t.hi,flat:!1}),c.gather(o.center,16,t.hi,1.8,.35,n),await a.pose(o,{wing:1,y:.7,rear:.35},.36,q.out),a.camAlly(s.target,4.4);let u=[-.7,.7].map(e=>c.ribbon(()=>o.center.addScaledVector(a.s,e),.16,t.c,{hi:t.hi})),d=i(a,()=>o.center);$.whoosh(1.1),a.pose(o,{y:.1,rear:0,wing:.2,pitch:.25},.34,q.in),await a.move(o,yx(a,o,s.target,1.2),.38,{e:q.in,face:!1}),d();for(let e of u)e();for(let e of[.8,-.8])c.slash(l.center,o.dir,2,e>0?t.c:t.hi,{hi:t.hi,roll:e,d:.38});r(),await Y(.05),s.hurt(s.target,1),a.burstEl(l.center,e,20,4.4),a.pose(o,{pitch:-.3,wing:1,y:.8},.2,q.out),await Y(.4),a.camHome(),await a.back(o,.55,1.2)},扫:async(n,i,a)=>{let{e:o}=n,s=n.dusk(.35);n.camHome(5),n.cry(),await n.pose(i,{wing:1,y:1.3,rear:.4},.42,q.out);let c=Array.from({length:12},(e,t)=>{let r=(t/11-.5)*2.6;return i.center.addScaledVector(n.s,Math.sin(r)*1.9).add(K(0,.5+Math.cos(r)*1.3,0))}),l=c.map(n=>o.orb(n,.01,t.c,{hi:t.hi,bright:1.3,add:e===1?.6:.25}));r(),await J(.4,e=>l.forEach((t,n)=>t.scale.setScalar(Math.max(.01,Math.min(1,e*2-n/12)*.19))),q.lin),n.pose(i,{wing:.1,rear:-.1,headP:.35},.12,q.in),$.whoosh(1.3),n.view.shake(.1),await Promise.all(l.map(async(i,s)=>{let l=a.targets[s%Math.max(1,a.targets.length)],u=n.units[l??0],d=c[s],f=u.center.add(K(Z(.35),Z(.3),Z(.35))),p=d.clone(),m=s%2?o.ribbon(()=>i.position,.1,t.c,{hi:t.hi,n:16}):null;await Y(s*.035),await J(.3,e=>{let t=sx(d,f,e,.5,(s%3-1)*.9);cx(i,p,t),p.copy(t),i.scale.set(.12,.12,.2+e*.5)},q.in),m?.(),i.end(),n.burstEl(f,e,5,3),s>=12-a.targets.length&&(a.hurt(l,.8),r())})),n.rest(i,.5),s(),await Y(.4)},蓄:vx,击:async(n,a,o)=>{let{e:s,view:c}=n,l=n.units[o.target],u=yx(n,a,o.target,.9),d=n.dusk(.5),f=a.pos.clone();n.charge=!1,await n.pose(a,{crouch:.8,y:-.1},.2),n.cry(),$.whoosh(.7),s.dust(a.pos,10,.7),s.ring(a.pos.clone().add(K(0,.12,0)),2.6,t.c,.45,{hi:t.hi});let p=i(n,()=>a.center,4),m=s.ribbon(()=>a.center,.45,t.c,{hi:t.hi,n:34});n.camAlly(o.target,2.6),n.turn(a,n.yawTo(f,u),.2),await J(.5,e=>{a.pos.lerpVectors(f,u,e*.6),a.pose.y=5.4*Math.sin(e*1.5708),a.pose.pitch=-.7*Math.sin(e*3.1416),a.pose.wing=1,a.pose.crouch=0},q.out);let h=s.orb(a.center,.3,t.c,{hi:t.hi,bright:1.5}),g=s.every(()=>{h.position.copy(a.center)});await J(.16,e=>h.scale.setScalar(.3+e*.8));let _=a.pos.clone();await J(.2,e=>{a.pos.lerpVectors(_,u,e),a.pose.y=5.4*(1-e),a.pose.pitch=+e,a.pose.wing=.1},q.in),g(),h.end(),p(),m(),a.pose.pitch=0,$.boom(),r(),c.shake(.4),c.flash(t.hi,.35),c.blur(l.center,.7),l6(.08),o.hurt(o.target,1.5);let v=u.clone().add(K(0,.13,0));s.ring(v,4.6,t.c,.6,{hi:t.hi}),s.ring(v,3,t.hi,.5,{hi:0xffffff}),s.pillar(u,1.4,5.8,t.c,.95,{hi:t.hi}),n.burstEl(l.center,e,44,6.5),s.dust(v,12,1,0xcabd9c,4),n.pose(a,{wing:.8,y:.5},.25,q.out),await Y(.55),d(),n.camHome(),await n.back(a,.6,1.4)},吞:async()=>{}}},Cx=e=>{let t=[[.001,0],[.2,.01],[.33,.13],[.36,.28],[.27,.45],[.13,.54],[.17,.62],[.21,.72],[.16,.84],[.06,.92],[.055,1],[.08,1.02]].map(([e,t])=>new L(e,t));return e.e.mesh([G(new lp(new wd(t).getPoints(40),26),0x9a4a34,0xd9a25c),G(new pp(.145,.032,8,20).rotateX(Math.PI/2).translate(0,.55,0),0xa8321f),G(new pp(.07,.02,8,16).rotateX(Math.PI/2).translate(0,1,0),0xf0dca0)],!0)},wx=Object.assign({dangkang:bx,taotie:xx,bifang:Sx(1),wenyao:Sx(4)},{seal:async function(e,t){let{e:n,view:r,hero:i}=e,a=Q[3],o=t.center,s=e.dusk(.45);e.camFoe(3,1.4),i.play(`Spellcast_Long`,1.4),$.bell(),e.clearPlates(),e.dizzy=e.burn=!1;let c=Array.from({length:8},()=>e.talisman(e.heroPos.clone().add(K(0,1.4,0)),.36)),l=e.heroPos.clone().add(K(0,1.4,0)),u=0,d=1.9,f=n.every(e=>{u+=e*2.6});await Promise.all(c.map(async(e,t)=>{await Y(t*.05),$.whoosh(1.7),await J(.42,n=>{let r=u+t/8*ox,i=o.clone().add(K(Math.sin(r)*d,.1+Math.sin(t*2.4)*.25,Math.cos(r)*d));e.position.copy(sx(l,i,n,1.2,(t%2?1:-1)*.7)),e.rotation.set(0,r,0)},q.io)}));let p=n.every(()=>{c.forEach((e,t)=>{let n=u+t/8*ox;e.position.set(o.x+Math.sin(n)*d,o.y+.1+Math.sin(t*2.4+u)*.22,o.z+Math.cos(n)*d),e.rotation.set(0,n,0)})}),m=n.circle(t.pos.clone().add(K(0,.12,0)),2.7,n.tex.feng,a.c,{hi:a.hi,spin:1.2,bright:1.6}),h=n.circle(t.pos.clone().add(K(0,3.6,0)),2.1,n.tex.feng,a.c,{hi:a.hi,spin:-1.2,bright:1.5});$.bell(3),n.pillar(t.pos,2,4.4,a.c,2.6,{hi:a.hi,bright:.8}),e.pose(t,{crouch:.3,headP:-.4},.4),await Y(.5);let g=Cx(e),_=e.C.clone().addScaledVector(e.f,-.6).add(K(0,2.9,0));g.position.copy(_),await J(.35,e=>{g.scale.setScalar(Math.max(.01,e*1.25)),g.rotation.set(0,e*6,-1.05*e)},q.over);let v=_.clone().addScaledVector(e.f,1.05).add(K(0,.6,0));e.cam(e.C.clone().add(K(3.4,3.4,11.4)),e.C.clone().addScaledVector(e.f,1).add(K(0,2,0)),40,2.6),$.suck(),J(.9,e=>{d=1.9-e*1.3},q.in);let y=n.flow([o,o.clone().lerp(v,.35).add(K(0,.9,0)),o.clone().lerp(v,.75).add(K(0,.5,0)),v],[.62,.36,.2,.06],a.c,{hi:a.hi,bright:1.4,add:.8}),b=n.every(()=>{n.fx.emit(4,{tex:Math.random()<.5?X.streak:X.dot,at:sb(o,.8,.6),vel:ob([.4,1.6],1),life:[.5,1],size:[.08,.2],stretch:.25,col:a.hi,bright:1.8,add:1,pull:{to:v,k:36},drag:.9})});J(.4,y.head,q.out),t.tintGlow(a.hi,.6),await J(1.05,e=>{t.dissolve(e),t.pose.y=e*.7,t.pose.squash=-.2*e},q.in),t.show(!1),p(),f(),c.forEach((e,t)=>{let r=e.position.clone();Y(t*.03).then(()=>J(.28,t=>{e.position.lerpVectors(r,v,t),e.scale.setScalar(.36*(1-t*.8))},q.in)).then(()=>n.drop(e))}),J(.4,y.tail).then(()=>y.end()),await Y(.42),b(),m(.4),h(.4),await J(.22,e=>{g.rotation.z=-1.05*(1-e)},q.over),$.bell(2),$.metal(),r.wave(_,.8),r.glow(_,a.c,30),n.ring(_.clone().add(K(0,.6,0)),2.6,a.c,.6,{flat:!1,hi:a.hi}),n.glints(_.clone().add(K(0,.5,0)),26,a.hi,.9,1.4),e.hud.pop(_.clone().add(K(0,.5,0)),`收`,`stamp`);for(let e=0;e<3;e++)J(.24,e=>{g.rotation.z=Math.sin(e*ox)*.2}),await Y(.36);let x=g.position.clone(),S=e.heroPos.clone().add(K(0,1.2,0));i.play(`Cheer`,1.2),await J(.45,e=>{g.position.copy(sx(x,S,e,.8)),g.scale.setScalar(1.25*(1-e*.85)),g.rotation.y=e*9},q.io),n.drop(g,!0),n.glints(S,10,a.hi,.5),s(),await Y(.3)},finish:async function(e,t){let{e:n,view:r,hero:i}=e,a=Q[3],o=e.big,s=e.dusk(.6);i.play(`Spellcast_Raise`,1.1),e.dizzy=e.burn=!1,e.clearPlates(),e.cam(e.heroPos.clone().addScaledVector(e.f,-2.7).addScaledVector(e.s,.9).add(K(0,3.5,0)),e.C.clone().add(K(0,2.7,0)),50,5),$.sword(),i.swordHeld=!0;let c=i.sword,l=c.position.clone(),u=t.pos.clone().add(K(0,6.2,0)),d=n.ribbon(()=>c.position,.13,0xbcd6e4,{hi:0xffffff});await J(.55,e=>{c.position.copy(sx(l,u,e,1.2,1.2)),c.rotation.set(0,e*14,0)},q.io),d();let f=n.circle(u.clone().add(K(0,.3,0)),3.4*o,n.tex.feng,0xd8e4ea,{hi:0xffffff,spin:2,bright:1.5});r.glow(u,0xdceaf4,30),$.bell(3);let p=Array.from({length:22},(e,t)=>{let r=c.clone(),i=t*2.399,a=Math.sqrt((t+.5)/22)*2.5*o;return r.traverse(e=>{e instanceof V&&(e.castShadow=!1)}),r.position.set(u.x+Math.sin(i)*a,u.y+Z(.4),u.z+Math.cos(i)*a),r.rotation.set(Math.PI,i,0),r.scale.setScalar(.01),n.scene.add(r),r});e.cam(t.pos.clone().addScaledVector(e.f,-4.2*o).addScaledVector(e.s,7.6*o).add(K(0,1.7,0)),t.pos.clone().add(K(0,3,0)),50,4),await Promise.all(p.map((e,t)=>Y(t*.018).then(()=>J(.22,t=>e.scale.setScalar(Math.max(.01,t*1.25)),q.over)))),await Y(.12),await Promise.all(p.map(async(i,a)=>{await Y(a*.034),a%3==0&&$.sword();let o=i.position.y,s=e.g(i.position).y+.55,c=a%2?n.ribbon(()=>i.position,.08,0xc6dbe6,{hi:0xffffff,n:14}):null;await J(.15,e=>{i.position.y=U(o,s,e)},q.in),c?.();let l=i.position.clone();n.sparks(l,5,0xdceaf4,6,{hi:0xffffff}),n.chunks(l.setY(s-.5),2,9077360,4,.13),t.struck(e.heroPos,0xffffff,.14),a%4==0&&(r.shake(.1),$.hit(.4),n.ring(l,1.2,0xdceaf4,.3))}));let m=c6.scale;c6.scale=m*.45,await J(.09,e=>{c.position.set(t.pos.x,U(u.y,t.pos.y+t.mid,e),t.pos.z),c.rotation.set(Math.PI,0,0),c.scale.setScalar(1.05+e*1.2)},q.in);let h=r.grade.uniforms;$.boom(),r.shake(.6),r.blur(t.center,1),r.flash(0xffffff,.7),l6(.15),n.pillar(t.pos,2.2*o,9,0xd2e2ea,1.4,{hi:0xffffff}),n.ring(t.pos.clone().add(K(0,.15,0)),6.4*o,a.c,.8,{hi:0xffffff}),n.slash(t.center,e.f,3.4*o,0xe8f2f6,{roll:1.3,d:.5}),J(.04,e=>{h.uInk.value=-e}).then(()=>Y(.12)).then(()=>J(.16,e=>{h.uInk.value=e-1})),e.hud.pop(t.center.add(K(0,.5,0)),`斩`,`big`),e.pose(t,{rear:.9,headP:-.5,jaw:1,crouch:0},.12,q.out),await Y(.32),c6.scale=m,e.pose(t,{rear:0,crouch:1,headP:.5,jaw:.2,glow:0},.5,q.in);let g=n.every(()=>{n.fx.emit(2,{tex:Math.random()<.4?X.ink:X.smoke,at:sb(t.center.add(K(0,-t.mid*.4,0)),1.1*o,t.mid),vel:()=>K(Z(.5),Z(.7,2),Z(.5)),life:[.8,1.7],size:[.3,1.1],grow:1.8,col:2238508,alpha:.6,turb:3,spin:1}),n.fx.emit(2,{tex:X.dot,at:sb(t.center,o,t.mid),vel:()=>K(Z(.4),Z(1,2.6),Z(.4)),life:[.9,1.8],size:[.06,.15],col:a.hi,bright:1.7,add:1,turb:5})});await Y(.35),await J(1.25,e=>t.dissolve(e),q.lin),g(),t.show(!1),f(.5),s();for(let e of p)n.glints(e.position,2,0xe8f2f6,.2,1),n.scene.remove(e);c.scale.setScalar(1.05);let _=c.position.clone(),v=e.heroPos.clone().add(K(.6,1.7,-.5));$.sword(),await J(.5,e=>{c.position.copy(sx(_,v,e,1.6,-1)),c.rotation.set(Math.PI*(1-e),e*9,0)},q.io),i.swordHeld=!1,i.play(`Cheer`,1.1),await Y(.4)}});K(0,1,0);var Tx=class{e;view;env;hero;hud;beasts;C=K(0,0,0);f=K(.93,0,-.37).normalize();s=K(.37,0,.93).normalize();R=5.6;big=1;units=[];foe;battle;home=new Map;active=!1;off=[];plates=[];plateSpin=0;glyphs=[];qi=null;shields=new Map;burn=!1;charge=!1;dizzy=!1;veiled=null;heroPos=K(0,0,0);acc=0;constructor(e,t,n,r,i,a){this.e=e,this.view=t,this.env=n,this.hero=r,this.hud=i,this.beasts=a}g(e){return K(e.x,x3(e.x,e.z),e.z)}at(e,t,n=0){let r=this.C.clone().addScaledVector(this.f,e).addScaledVector(this.s,t);return r.y=x3(r.x,r.z)+n,r}yawTo(e,t){return Math.atan2(t.x-e.x,t.z-e.z)}cam(e,t,n=42,r=3.2,i=!1){e.y=Math.max(e.y,x3(e.x,e.z)+.5),this.view.to(e,t,n,r,i)}camHome(e=2.6,t=!1){let n=this.big;this.cam(this.C.clone().add(K(.2,8.6+(n-1)*2,20.4+(n-1)*3.4)),this.C.clone().add(K(-.7,-.9+n*.35,0)),35,e,t)}camCast(e,t=!1){let n=e.pos,r=this.big;if(t){let t=this.units.indexOf(e);this.cam(n.clone().addScaledVector(this.f,[3.2,5.9,3.2][t]).addScaledVector(this.s,[4.6,.7,-4.6][t]).add(K(0,2,0)),n.clone().add(K(0,e.mid+.35,0)),40,3,!0)}else this.cam(this.C.clone().add(K(-.4,7.6+(r-1)*2,18.2+(r-1)*3.2)),this.C.clone().lerp(n,.25).add(K(-.2,.2,0)),35,3.6)}camFoe(e=5,t=1){let n=(this.big+1)/2,r=this.foe.pos;this.cam(r.clone().addScaledVector(this.f,-5.6*n*t).addScaledVector(this.s,7.8*n*t).add(K(0,3.2*n,0)),r.clone().add(K(0,this.foe.mid*.8,0)),40,e)}camAlly(e,t=5){let n=this.units[e].pos,[r,i,a]=e===1?[3.4,7.4,4.2]:[2.8,7.6,3.4];this.cam(n.clone().addScaledVector(this.f,r).addScaledVector(this.s,i).add(K(0,a,0)),n.clone().add(K(0,.8,0)),40,t)}dusk(e=.62){let t=this.view,n=t.nightTo;return t.nightTo=Math.max(n,e),()=>{t.nightTo=n}}pose(e,t,n=.25,r=q.io){let i={...e.pose},a=Object.keys(t);return J(n,n=>{for(let r of a)e.pose[r]=U(i[r],t[r],n)},r)}rest(e,t=.35){return this.pose(e,_8,t)}move(e,t,n,r={}){let i=e.pos.clone(),a=e.pose.y;return r.face!==!1&&i.distanceTo(t)>.3&&this.turn(e,this.yawTo(i,t),Math.min(.16,n*.4)),J(n,n=>{e.pos.lerpVectors(i,t,n),r.arc&&(e.pose.y=a*(1-n)+Math.sin(n*Math.PI)*r.arc)},r.e??q.io)}turn(e,t,n=.2){let r=e.yaw,i=((t-r+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;return J(n,t=>{e.yaw=r+i*t})}back(e,t=.45,n=.9){let r=this.home.get(e);return Promise.all([this.move(e,r.p,t,{arc:n,face:!1}),this.turn(e,r.yaw,t),this.rest(e,t)])}enter(e,t,n,r){this.active=!0,this.battle=e,this.foe=t,this.big=r,this.C.set(n.x,x3(n.x,n.z),n.z),this.qi=null,this.burn=this.charge=this.dizzy=!1,this.veiled=null,this.units=e.units.map(e=>this.beasts[e.id]);let i=[[-1.2,-3.1],[-3.9,-1.3],[-2.9,1.7]];this.units.forEach((e,t)=>{let n=this.at(i[t][0]-(r-1)*1.1,i[t][1]);this.home.set(e,{p:n,yaw:this.yawTo(n,this.at(2.5+r*.8,0))})});let a=this.at(2.5+r*.8,0);this.home.set(t,{p:a,yaw:this.yawTo(a,this.at(-3,0))}),this.heroPos=this.at(-5.7,.6),`ground`in t&&t.ground(),t.place(a,this.home.get(t).yaw),t.pose={..._8},t.dissolve(0),t.show(!0);for(let e of this.units)e.show(!1);this.off.push(this.e.every((e,t)=>this.status(e,t)))}async intro(){let{e,view:t}=this;t.mistTo=1,this.camFoe(20,.95),t.update(.001,.4,0,this.C,K(0,0,0)),this.camFoe(1.6,.72),this.pose(this.foe,{rear:.9,jaw:.9,headP:-.25,glow:.8},.4,q.out),await Y(.15),this.cry(),t.shake(.08*this.big),e.dust(this.foe.pos,14,1.2*this.big);for(let t=0;t<(this.big>1?4:2);t++)Y(t*.12).then(()=>e.ring(this.foe.center.add(K(0,.4,0)),3.4*this.big,0xe8dcb8,.55,{flat:!1,bright:.7}));await Y(.85),this.rest(this.foe,.5),this.camHome(2.4),$.bell();let n=this.C.clone().add(K(0,.07,0)),r=e.circle(n,this.R,e.tex.arena,0xf0e4ba,{spin:0,bright:.95,add:.35});this.off.push(()=>void r(.5)),r.mat.uniforms.uA.value=.7,J(.7,e=>{this.env.press(this.C.x,this.C.z,.5+(this.R+1.2)*e,1)},q.out),e.dust(n,16,this.R*.8,0xd8d8b8,3);for(let t=0;t<5;t++){let n=t*6.28319/5,r=this.C.clone().add(K(Math.sin(n)*this.R*.795,.09,-Math.cos(n)*this.R*.795)),i=e.circle(r,.62,e.tex.glyph[t],Q[t].c,{spin:0,bright:1});i.mat.uniforms.uA.value=.35,this.glyphs.push(i),this.off.push(()=>void i(.4))}this.setPlates(this.battle.foe.armor),this.hero.play(`Spellcast_Raise`,1.5),await Y(.35),await Promise.all(this.units.map(async(t,n)=>{await Y(n*.16);let r=this.home.get(t),i=this.heroPos.clone().add(K(0,1.5,0)),a=t.el,o=this.talisman(i);await J(.38,e=>{o.position.lerpVectors(i,r.p.clone().add(K(0,t.mid,0)),e).y+=Math.sin(e*3.14)*1.1,o.rotation.y=e*9},q.io),this.e.drop(o),$.note(a),`ground`in t&&t.ground(),t.place(r.p,r.yaw),t.pose={..._8,squash:.35,glow:0},t.dissolve(0),t.show(!0),t.tintGlow(Q[a].hi,1),this.burstEl(t.center,a,14),e.ring(r.p.clone().add(K(0,.1,0)),1.7,Q[a].c,.5,{hi:Q[a].hi}),e.pillar(r.p,.7,2.8,Q[a].c,.55,{hi:Q[a].hi}),await this.pose(t,{squash:0,y:0},.4,q.over)})),await Y(.15)}async leave(){this.view.mistTo=0;for(let e of this.shields.values())e();this.shields.clear(),this.clearPlates();for(let e of this.off)e();this.off=[],this.glyphs=[];for(let e of this.units)e.pose={..._8},e.show(!1);this.active=!1,this.view.release()}cry(){let e=this.battle.foe.id;e===`taotie`?$.roar():e===`dangkang`?$.squeal():($.note(this.foe.el,2),Y(.12).then(()=>$.note(this.foe.el,3)),this.foe.el===4?$.water():$.whoosh(1.2))}get hue(){return Q[this.foe.el===2?3:this.foe.el]}talisman(e,t=.34){let n=new V(this.fuG,this.fuM);return n.scale.setScalar(t),n.position.copy(e),this.e.scene.add(n),n}fuG=new up(1,2);fuM=null;fuW=null;warmFu(e=!1){return e?this.fuW?.removeFromParent():(this.fuM=new em({map:this.e.tex.fu,side:2,emissive:0xffe0a0,emissiveIntensity:.25,emissiveMap:this.e.tex.fu}),this.fuW=new V(this.fuG,this.fuM),this.fuW.scale.setScalar(.01),this.fuW.position.set(3,3,20)),this.fuW}burstEl(e,t,n=16,r=3.4){let i=Q[t],a=this.e.fx;t===0?a.emit(n,{tex:X.leaf,at:e,vel:ob([r*.4,r],1.2),life:[.7,1.5],size:[.14,.3],col:i.c,col1:i.lo,spin:6,drag:2,grav:1.6,turb:5}):t===1?(a.emit(n,{tex:X.flame,at:e,vel:ob([r*.4,r],1.6),life:[.35,.8],size:[.35,.8],grow:.4,col:0xffc070,col1:i.c,bright:1.4,add:.7,drag:2.6,grav:-2.2}),a.emit(n>>1,{tex:X.dot,at:e,vel:ob([r*.6,r*1.5],1.5),life:[.6,1.3],size:[.05,.11],col:i.hi,col1:i.c,bright:2,add:1,turb:7,drag:1.6,grav:-.8})):t===4?(a.emit(n*2,{tex:X.drop,at:e,vel:ob([r*.5,r*1.3],2),life:[.45,.95],size:[.07,.2],col:i.hi,alpha:.9,grav:9}),a.emit(n>>2,{tex:X.smoke,at:e,vel:ob([.4,1.4],.8),life:[.4,.8],size:[.5,.9],grow:1.8,col:i.hi,alpha:.4})):t===3?this.e.sparks(e,n,i.c,r*2,{hi:i.hi}):a.emit(n,{tex:X.streak,at:e,vel:ob([r*.7,r*1.8],1),life:[.3,.7],size:[.1,.22],stretch:.4,col:i.hi,col1:i.c,bright:1.7,add:1,grav:5,drag:2})}setPlates(e){this.clearPlates();for(let t=0;t<e;t++){let e=this.e.mesh([G(new nd(.21,.17,.06,6).rotateX(Math.PI/2),0x9a7c3e,0xe8c878),G(new pp(.21,.026,6,6).rotateZ(Math.PI/6),0xfff0c0),G(new pp(.09,.018,6,4),0xfff0c0)],!0);e.scale.setScalar(.01),this.plates.push(e),J(.5,t=>e.scale.setScalar(Math.max(.01,t*(.8+this.big*.2))),q.over)}}clearPlates(){for(let e of this.plates)this.e.drop(e,!0);this.plates=[]}status(e,t){let n=this.foe,r=this.e.fx,i=1.15*this.big+.35;if(this.plateSpin+=e*.7,this.plates.forEach((e,r)=>{let a=this.plateSpin+r*6.28319/this.plates.length;e.position.set(n.pos.x+Math.sin(a)*i,n.pos.y+n.pose.y+n.mid*.9+Math.sin(t*1.7+r*1.9)*.14,n.pos.z+Math.cos(a)*i),e.rotation.y=a}),this.acc+=e,!(this.acc<.07)){if(this.acc=0,this.env.press(this.C.x,this.C.z,this.R+1.7,1),this.burn&&r.emit(2,{tex:X.flame,at:sb(n.pos.clone().add(K(0,.3,0)),.7*this.big,n.h*.7),vel:()=>K(0,Z(.8,1.7),0),life:[.35,.7],size:[.2,.45],grow:.4,col:Q[1].hi,col1:Q[1].c,bright:1.4,add:.8}),this.charge&&this.e.gather(n.center,3,this.hue.hi,2.3*this.big,.5,X.streak),this.dizzy){let e=t*3.4;for(let t of[0,2.1,4.2])r.emit(1,{tex:X.glint,at:n.pos.clone().add(K(Math.sin(e+t)*.55*this.big,n.h*.92+.12,Math.cos(e+t)*.55*this.big)),life:[.2,.3],size:[.24,.36],col:0xfff0b8,bright:1.6,add:1})}if(this.veiled!==null){let e=this.units[this.veiled];e.tintGlow(5929144,.42),Math.random()<.6&&this.e.glints(e.center,1,0xcfe0ff,.9,.4)}if(this.qi!==null&&Math.random()<.5){let e=this.glyphAt(this.qi);r.emit(1,{tex:X.dot,at:sb(e,.5),vel:()=>K(0,Z(.5,1.1),0),life:[.7,1.3],size:[.07,.15],col:Q[this.qi].hi,bright:1.4,add:.9})}}}glyphAt(e){return this.glyphs[e]?.mesh.position.clone()??this.C.clone()}light(e){this.glyphs.forEach((t,n)=>{let r=n===e,i=t.mat.uniforms.uA.value;J(.3,e=>{t.mat.uniforms.uA.value=U(i,r?1:.3,e),t.mesh.scale.setScalar(r?.62+.24*e:.62)})})}async feed(e,t,n){let r=Q[n],i=this.glyphAt(e),a=this.glyphAt(n),o=i.clone(),s=Q[e];$.sheng(n),this.hud.pop(t.center.add(K(0,t.h*.55,0)),`相生`,`sheng e${n}`);let c=this.e.ribbon(()=>o,.2,s.c,{hi:s.hi}),l=t.center;await J(.24,e=>{o.lerpVectors(i,a,e).y+=Math.sin(e*3.14)*.5+.1},q.io),this.e.glints(a,6,r.hi,.5),await J(.2,e=>{o.lerpVectors(a,l,e)},q.in),c(),t.tintGlow(r.hi,.9),this.e.ring(t.center,1.5,r.c,.35,{flat:!1,hi:r.hi}),this.e.gather(t.center,16,r.hi,1.6,.25)}land(e,t){let n=!1;return(r=1)=>{if(n)return;n=!0;let i=this.foe,a=i.center;for(let n of e){if(this.hud.sync(n),n.t===`hit`){let e=r*(n.ke?1.25:1);this.e.impact(a,t,e),i.struck(this.units[1].pos,Q[t].hi,.75*e),l6(.05+.05*e),this.hud.pop(a.clone().add(K(Z(.4),.5,0)),String(n.dmg),`dmg${n.ke?` ke`:n.sheng?` sheng`:``}`),$.hit(Math.min(1.2,e)),n.ke&&($.ke(t),this.hud.pop(a.clone().add(K(-.9,i.mid*.7+.3,0)),`相克`,`ke e${t}`),this.e.slash(a,this.f,2.2*this.big,Q[t].hi,{roll:.9,d:.4}),this.e.slash(a,this.f,2.2*this.big,Q[t].c,{roll:-.8,d:.46})),J(.3,t=>{i.pose.squash=Math.sin(t*3.14)*.14*e},q.out)}if(n.t===`armor`)for(let e=0;e<n.lost;e++){let e=this.plates.pop();e&&(this.e.chunks(e.position,10,0xc9b27a,4.5,.13),this.e.sparks(e.position,8,Q[3].c,6,{hi:Q[3].hi}),this.e.drop(e,!0),$.shatter())}if(n.t===`boon`){let e=this.units[n.u];$.heal(),this.hud.pop(e.center.add(K(0,.9,0)),`灵力 +${n.n}`,`heal`)}n.t===`break`&&this.breakFoe(),n.t===`burnSet`&&(this.burn=!0)}}}breaking=null;breakFoe(){return this.breaking=(async()=>{let e=this.foe,t=this.view.grade.uniforms,n=c6.scale;this.charge=!1,c6.scale=n*.28,$.boom(),$.shatter(),this.view.shake(.4),this.view.blur(e.center,.9),this.hud.pop(e.center.add(K(0,.3,0)),`破势`,`big`),J(.04,e=>{t.uInk.value=-e}).then(()=>Y(.06)).then(()=>J(.07,e=>{t.uInk.value=e-1})),this.e.chunks(e.center,34,0xc9b27a,8,.2),this.e.fx.emit(9,{tex:X.ink,at:sb(e.center,1.1,.8),life:[.25,.5],size:[.8,2.2],grow:1.6,col:1777700,alpha:.75,spin:1}),this.e.ring(e.pos.clone().add(K(0,.15,0)),4.6*this.big,Q[3].c,.6,{hi:Q[3].hi}),this.e.ring(e.center,3.4*this.big,0xffffff,.4,{flat:!1}),this.pose(e,{rear:.7,headP:-.4,jaw:.8,glow:0},.12,q.out),await Y(.22),c6.scale=n,await this.pose(e,{..._8,crouch:.95,headP:.35,jaw:.25},.3,q.in),this.view.shake(.18),this.e.dust(e.pos,16,1.1*this.big),$.rock(),this.dizzy=!0,await Y(.35)})()}async play(e){for(let t=0;t<e.length;t++){let n=e[t];if(n.t===`cast`){let r=[];for(;t+1<e.length&&![`cast`,`over`,`heal`,`veil`,`qi`].includes(e[t+1].t);)r.push(e[++t]);let i=this.units[n.u];this.breaking=null,this.hud.sync(n),this.hero.play(`Spellcast_Shoot`,1.7),n.sheng&&this.qi!==null?await this.feed(this.qi,i,n.el):$.note(n.el);let a=this.land(r,n.el);await gx[this.battle.units[n.u].id][+n.big](this,i,a),a(),this.breaking&&await this.breaking}else if(n.t===`foe`){this.hud.sync(n);let r=[],i=[],a=null;for(;t+1<e.length&&[`hurt`,`down`,`swallow`].includes(e[t+1].t);){let n=e[++t];n.t===`hurt`?r.push(n):n.t===`down`?i.push(n.u):n.t===`swallow`&&(a=n)}n.fed&&this.qi!==null&&await this.feed(this.qi,this.foe,this.foe.el);let o=new Set,s=(e,t=1)=>{if(o.has(e))return;o.add(e);let n=r.find(t=>t.u===e);n&&this.hurt(n,t)};await wx[this.battle.foe.id][n.kind](this,this.foe,{target:n.target,targets:r.map(e=>e.u),hurt:s,swallow:a,sync:e=>this.hud.sync(e)});for(let e of r)s(e.u);i.length&&await Promise.all(i.map(e=>this.down(e)))}else if(n.t===`heal`){let r=[n];for(;e[t+1]?.t===`heal`;)r.push(e[++t]);await Promise.all(r.map((e,t)=>Y(t*.09).then(()=>this.minor(e))))}else await this.minor(n)}}hurt(e,t){let n=this.units[e.u],r=n.center;this.hud.sync(e);let i=this.foe.el===2?3:this.foe.el;this.e.impact(r,i,.8*t),l6(.06*t),$.hit(.8*t),i===3?$.metal():this.burstEl(r,i,8,3),this.hud.pop(r.clone().add(K(0,.6,0)),String(e.dmg),`hurt${e.ke?` ke`:``}`),e.guard?(this.hud.pop(r.clone().add(K(.7,.2,0)),`护`,`ke e2`),this.e.ring(r,1.6,0xf0dca0,.4,{flat:!1}),n.struck(this.foe.pos,0xf0dca0,.35),this.unshield(e.u)):(n.struck(this.foe.pos,0xe89a80,.85*t),J(.35,e=>{n.pose.squash=Math.sin(e*3.14)*.2,n.pose.headP=Math.sin(e*3.14)*-.5}))}async down(e){let t=this.units[e];$.lose(),await this.pose(t,{crouch:1,headP:.6},.35);let n=t.center;this.e.fx.emit(40,{tex:X.dot,at:sb(n,.6,.6),vel:()=>K(Z(.4),Z(.8,2.2),Z(.4)),life:[.7,1.4],size:[.06,.16],col:Q[t.el].hi,bright:1.6,add:1,turb:3,delay:[0,.5]}),await J(.7,e=>t.dissolve(e),q.lin),t.show(!1)}unshield(e){this.shields.get(e)?.(),this.shields.delete(e)}async minor(e){let{e:t,foe:n}=this;switch(e.t!==`heal`&&e.t!==`burn`&&this.hud.sync(e),e.t){case`qi`:if(this.qi=e.el,this.light(e.el),e.el!==null){let n=this.glyphAt(e.el),r=Q[e.el];t.pillar(n,.55,1.6,r.c,.6,{hi:r.hi,bright:1}),t.glints(n,5,r.hi,.5)}break;case`heal`:{let n=this.units[e.u],r=n.center;$.heal(),this.hud.sync(e),t.pillar(n.pos.clone(),.8,2.4,Q[0].c,.9,{hi:Q[0].hi,bright:1}),t.fx.emit(16,{tex:X.petal,at:sb(n.pos.clone().add(K(0,2.2,0)),.8,.8),vel:()=>K(Z(.4),Z(-1.1,-.5),Z(.4)),life:[.9,1.6],size:[.1,.18],col:0xf2c8d0,spin:4,turb:4}),t.glints(r,12,Q[0].hi,.8,1.6),n.tintGlow(Q[0].hi,.7),this.hud.pop(r.add(K(0,.5,0)),`+${e.n}`,`heal`),await Y(.35);break}case`veil`:this.veiled=e.u,t.glints(this.units[e.u].center,14,0xcfe0ff,1,.6);break;case`guard`:{this.hero.play(`Spellcast_Shoot`,1.8);let n=this.units[e.u],r=this.heroPos.clone().add(K(0,1.4,0)),i=this.talisman(r,.28),a=n.center;$.whoosh(1.4),await J(.28,e=>{i.position.lerpVectors(r,a,e).y+=Math.sin(e*3.14)*.7,i.rotation.y=e*8},q.io),t.drop(i),$.bell(2);let o=Math.max(.95,n.h*.62),s=t.orb(a,o,0xd8bc78,{hi:0xfff2cc,bright:.9,add:.65}),c=t.circle(n.pos.clone().add(K(0,.1,0)),o*1.15,t.tex.qi[2],0xe0c684,{bright:.9});t.ring(a,o*1.8,0xf0dca0,.4,{flat:!1}),s.mat.uniforms.uA.value=.55,J(.3,e=>s.scale.setScalar(o*e),q.over);let l=t.every(()=>{s.position.copy(n.center)});this.unshield(e.u),this.shields.set(e.u,()=>{l(),c(.25),J(.22,e=>{s.scale.setScalar(o*(1+e*.4)),s.mat.uniforms.uA.value=.55*(1-e)}).then(()=>s.end())}),await Y(.2);break}case`burn`:this.hud.sync(e),this.burstEl(n.center,1,16),this.view.glow(n.center,Q[1].c,14),n.struck(this.units[2].pos,Q[1].hi,.25),$.fire(),this.hud.pop(n.center.add(K(.4,.3,0)),String(e.n),`dmg burn`),e.left<=0&&(this.burn=!1),await Y(.5);break;case`stun`:this.camFoe(4,1.15),this.pose(n,{crouch:.45,headP:-.1},.3).then(()=>this.pose(n,{crouch:.95,headP:.35},.25,q.in)),this.hud.pop(n.center.add(K(0,.8,0)),`破势 · 无法行动`,`note`),await Y(.9),this.camHome();break;case`recover`:this.dizzy=!1,this.camFoe(4,1.1),await this.pose(n,{..._8,rear:.7,jaw:.8,headP:-.3,glow:.6},.35,q.out),this.cry(),this.view.shake(.08*this.big),t.dust(n.pos,10,this.big),this.setPlates(this.battle.foe.maxArmor),await this.rest(n,.35),this.camHome(),await Y(.1);break;case`turn`:for(let e of[...this.shields.keys()])this.unshield(e);this.veiled!==null&&(this.units[this.veiled].tintGlow(0xcfe0ff,.5),this.veiled=null);break;case`seal`:await wx.seal(this,n);break;case`over`:e.r===`win`&&await wx.finish(this,n)}}},Ex=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r instanceof HTMLButtonElement&&(r.type=`button`),r},e5=(e,t,n=``)=>`<em class="el e${e} ${n}">${t}</em>`,t5=(e,t,n,r=``)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}"${r}>${n}</svg>`)}")`,n5=(e,t=96)=>[0,90,180,270].map(n=>`<g transform="rotate(${n} ${t/2} ${t/2})">${e}</g>`).join(``),r5=(e,t,n=!0)=>t5(96,96,`<g fill="none" stroke-linecap="square">${n5(`<path d="M1.5 32V11H6V6H11V1.5H64" stroke="${e}" stroke-width="1.7"/><path d="M5.6 32V14.6H10V10H14.6V5.6H64" stroke="${t}" stroke-width=".9"/>${n?`<path d="M10 24V18.4H18.4V10H24M13.4 21.6H21.6V13.4" stroke="${t}" stroke-width="1.1"/>`:``}`)}</g>`),i5=e=>t5(120,34,`<g fill="none" stroke="${e}" stroke-width="1.6" stroke-linecap="round"><path d="M60 31C44 31 36 26 36 17c0-7 8-10 12-6 3 4 0 9-4 7M60 31C76 31 84 26 84 17c0-7-8-10-12-6-3 4 0 9 4 7M48 11C49 1 71 1 72 11M54 18c0-7 12-7 12 0 0 5-3 7-6 10-3-3-6-5-6-10Z"/><path d="M34 22C26 22 24 13 18 15s-3 9 1 7M2 22H17M86 22c8 0 10-9 16-7s3 9-1 7M103 22h15"/></g>`),a5=e=>t5(150,90,`<g fill="none" stroke="${e}" stroke-width="1.5" stroke-linecap="round"><path id="a" d="M12 40c-8-10 6-20 14-12 2-14 24-14 26 0 10-6 20 6 12 14H18c-3 0-5-1-6-2M26 28c-1 6 5 9 9 5 3-4-2-8-5-5M52 28c-4 1-5 7 0 8 4 0 5-5 2-6"/><path d="M88 78c-8-9 5-18 12-11 2-12 21-12 23 0 9-5 17 5 11 12H94c-3 0-5 0-6-1M100 67c0 5 5 8 8 4 2-3-2-6-5-4M123 67c-4 1-4 6 0 7 3 0 4-4 2-5"/></g>`),o5=(e,t,n)=>t5(100,100,`<defs><radialGradient id="g" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#g)" stroke="${e}" stroke-width="2.4"/><circle cx="50" cy="50" r="38.5" fill="none" stroke="${e}" stroke-width="1" opacity=".85"/><g fill="${e}">${Array.from({length:28},(e,t)=>`<circle cx="${(50+Math.cos(t*6.2832/28)*43.4).toFixed(2)}" cy="${(50+Math.sin(t*6.2832/28)*43.4).toFixed(2)}" r="${t%7?1:2.1}" opacity="${t%7?.7:1}"/>`).join(``)}</g>`),s5=e=>t5(120,120,`<g fill="none" stroke="${e}"><circle cx="60" cy="60" r="57.6" stroke-width="2.6"/><circle cx="60" cy="60" r="50.5" stroke-width="1.1"/>${Array.from({length:16},(e,t)=>`<path transform="rotate(${t*22.5} 60 60)" d="M60 3.6v5.6M55 9.4c0-3 10-3 10 0" stroke-width=".9"/>`).join(``)}</g>`),c5=e=>t5(600,70,`<defs><filter id="r" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".018 .32" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter></defs><path filter="url(#r)" d="M20 36C60 6 180 4 300 6s240-3 284 22c-10 26-100 36-280 37S50 62 20 36Z" fill="${e}"/>`,` preserveAspectRatio="none"`);function l5(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=360;let i=r.getContext(`2d`),a=n,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;i.fillStyle=e,i.fillRect(0,0,360,360);for(let e=0;e<46;e++){let n=o()*360,r=o()*360,a=30+o()*70;for(let o of[-360,0,360])for(let s of[-360,0,360]){let c=i.createRadialGradient(n+o,r+s,0,n+o,r+s,a);c.addColorStop(0,e%3?t:`#ffffff`),c.addColorStop(1,`rgba(255,255,255,0)`),i.globalAlpha=.045,i.fillStyle=c,i.fillRect(0,0,360,360)}}i.lineCap=`round`;for(let e=0;e<420;e++){let n=o()*360,r=o()*360,a=o()*6.28,s=3+o()*14;i.globalAlpha=.05+o()*.09,i.strokeStyle=e%4?t:`#fffaf0`,i.lineWidth=.4+o()*.5,i.beginPath(),i.moveTo(n,r),i.quadraticCurveTo(n+Math.cos(a)*s+o()*5,r+Math.sin(a)*s,n+Math.cos(a+.5)*s*1.6,r+Math.sin(a+.5)*s*1.6),i.stroke()}return i.globalAlpha=1,`url(${r.toDataURL(`image/webp`,.9)})`}var u5=[`111`,`110`,`101`,`100`,`000`,`001`,`010`,`011`],d5=[`罗盘外圈为<b>相生</b>：先让木系出手，再接火系，后者伤害提高一半`,`<b>克制</b>敌人的灵兽能削去它的护甲；护甲削尽即<b>破势</b>，它会停手一回合`,`看准敌人的意图：重击来时用<b>护灵</b>减半，或让文鳐<b>夜飞</b>避开`,`破势且气血低于四成时，可以<b>封灵</b>收服`],f5=class{view;root=Ex(`div`,`off`);b;cards=[];foe;sp;tip;endB;sealB;wheel=[];pops=Ex(`div`);locked=!0;onAct=()=>{};hover=null;hp=[];fhp=0;guide=0;constructor(e){this.view=e,this.root.id=`battle`,this.pops.id=`pops`,document.body.append(this.root,this.pops),addEventListener(`keydown`,e=>{if(this.locked||e.repeat||this.root.classList.contains(`off`))return;let t=e.key.toLowerCase(),n=`123`.indexOf(t),r=`qwe`.indexOf(t),i=`asd`.indexOf(t);n>=0?this.fire({t:`act`,u:n,big:!1}):r>=0?this.fire({t:`act`,u:r,big:!0}):i>=0?this.fire({t:`guard`,u:i}):t===`f`?this.fire({t:`seal`}):(t===` `||t===`enter`)&&(e.preventDefault(),this.fire({t:`end`}))})}fire(e){if(this.locked)return;let t=e.t===`act`?this.b.why(e.u,e.big):e.t===`guard`?this.b.canGuard(e.u)?null:this.b.sp<1?`灵力不足`:`已有护灵`:e.t===`seal`?this.b.whySeal():null;t?this.say(t,!0):($.click(),this.hover=null,this.onAct(e))}open(e,t,n){this.b=e,this.guide=+!!n;let r=this.root;r.innerHTML=``,this.cards=[],this.hp=e.units.map(e=>e.hp),this.fhp=e.foe.hp;let i=Ex(`section`,`foe`,`<div class="plq"><header>${e5(e.foe.el,u6[e.foe.el])}<h2>${e.foe.name}</h2><small>${x6(e.foe.lv)}层</small><span class="st"></span><span class="arm"></span></header><div class="bar"><i class="lag"></i><i class="hp"></i><i class="pre"></i>${e.foe.boss?``:`<u style="left:${v6*100}%" title="低于此线且破势时可封灵"></u>`}<b class="num"></b></div></div><div class="int"></div>`),a=e=>i.querySelector(e);this.foe={hp:a(`.hp`),lag:a(`.lag`),pre:a(`.pre`),num:a(`.num`),arm:a(`.arm`),st:a(`.st`),int:a(`.int`)},r.append(i);let o=Ex(`section`,`dock`);e.units.forEach((n,r)=>{let i=Ex(`article`,`unit e${n.el}`,`<div class="sheet"></div><div class="face"><i style="background-image:url(${t[n.id]})"></i></div><div class="info"><h3>${n.name}${e5(n.el,u6[n.el])}<b class="num"></b></h3><div class="bar"><i class="lag"></i><i class="hp"></i></div></div><span class="hit"></span>`),a=Ex(`div`,`row`),s=n.skills.map((e,t)=>{let n=Ex(`button`,`sk`);return n.onclick=()=>this.fire({t:`act`,u:r,big:!!t}),n.onpointerenter=n.onfocus=()=>{this.hover=[r,!!t],this.refresh(),this.say(`<b>${e.name}</b> ${e.desc}`)},n.onpointerleave=n.onblur=()=>{this.hover=null,this.refresh(),this.say(``)},a.append(n),n}),c=Ex(`button`,`gd`,`<span>护</span>`);c.ariaLabel=`护灵${n.name}`,c.onclick=()=>this.fire({t:`guard`,u:r}),c.onpointerenter=()=>this.say(`<b>护灵</b> 耗一点灵力，本回合该灵兽只受${e.has(`hou`)?`四分之一`:`一半`}伤害`),c.onpointerleave=()=>this.say(``),a.append(c),i.append(a),o.append(i),this.cards.push({el:i,hp:i.querySelector(`.hp`),lag:i.querySelector(`.lag`),num:i.querySelector(`.num`),hit:i.querySelector(`.hit`),sk:s,gd:c})}),r.append(o);let s=Ex(`section`,`side`,`<div class="sp"></div>`);this.sp=s.firstChild;let c=Ex(`div`,`acts`);this.sealB=Ex(`button`,`seal`,`<span>封灵</span>`),this.sealB.onclick=()=>this.fire({t:`seal`}),this.sealB.hidden=e.foe.boss,this.endB=Ex(`button`,`end`,`<span>收势</span>`),this.endB.title=`结束回合`,this.endB.onclick=()=>this.fire({t:`end`}),this.endB.onpointerenter=()=>this.say(`<b>收势</b> 结束本回合，轮到敌人出手`),this.endB.onpointerleave=()=>this.say(``),c.append(this.sealB,this.endB),s.append(c),r.append(s);let l=Ex(`section`,`wheel`,`${function(e){let t=(e,t)=>[100+Math.sin(e*6.28319/5)*t,100-Math.cos(e*6.28319/5)*t].map(e=>+e.toFixed(2)),n=`<svg viewBox="0 0 200 200"><defs><radialGradient id="lp"><stop offset="0" stop-color="#4a3122"/><stop offset=".8" stop-color="#271812"/><stop offset="1" stop-color="#3a251a"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="url(#lp)" stroke="#d3b479" stroke-width="2.4"/><circle cx="100" cy="100" r="92.5" class="ln"/><circle cx="100" cy="100" r="80" class="ln"/><circle cx="100" cy="100" r="59" class="o"/><circle cx="100" cy="100" r="20" class="ln"/>`;for(let e=0;e<60;e++)n+=`<path class="ln" transform="rotate(${e*6} 100 100)" d="M100 7.5v${e%5?2.6:0}"/>`;u5.forEach((e,t)=>{n+=`<g transform="rotate(${t*45+22.5} 100 100)" class="tg">${[...e].map((e,t)=>{let n=10.5+t*3.1;return e===`1`?`<path d="M93 ${n}h14"/>`:`<path d="M93 ${n}h5.6M101.4 ${n}h5.6"/>`}).join(``)}</g>`});for(let e=0;e<5;e++){let[r,i]=t(e,47),[a,o]=t(e+2,47);n+=`<path class="k" d="M${r} ${i}L${a} ${o}"/>`}for(let e=0;e<5;e++){let[r,i]=t(e+.5,59);n+=`<path class="ar" transform="translate(${r} ${i}) rotate(${e*72+36})" d="M-4.5-4.5L5 0-4.5 4.5-2 0Z"/>`}n+=`<g transform="translate(100 100)"><circle r="13" fill="#efe4c8"/><path d="M0-13A13 13 0 0 1 0 13 6.5 6.5 0 0 1 0 0 6.5 6.5 0 0 0 0-13Z" fill="#1d1612"/><circle cy="-6.5" r="2" fill="#1d1612"/><circle cy="6.5" r="2" fill="#efe4c8"/></g>`;for(let r=0;r<5;r++){let[i,a]=t(r,59);n+=`<g class="n e${r}" transform="translate(${i} ${a})"><circle r="17.5"/><circle r="14.4" class="in"/><text y="7">${e[r]}</text></g>`}return n+`</svg>`}(u6)}<p>外环相生 · 内星相克</p>`);this.wheel=[...l.querySelectorAll(`.n`)],r.append(l),this.tip=Ex(`p`,`tip`),r.append(this.tip),r.classList.remove(`off`),this.refresh(),this.say(``)}close(){this.root.classList.add(`off`),this.locked=!0}lock(e){this.locked=e,this.root.classList.toggle(`lock`,e),e&&(this.hover=null),this.refresh(),e||this.say(``)}say(e,t=!1){!e&&this.guide&&this.b.turn<=d5.length&&(e=d5[Math.min(d5.length,this.b.turn)-1]),this.tip.innerHTML=e,this.tip.classList.toggle(`warn`,t),this.tip.classList.toggle(`show`,!!e)}lost(e){`hp`in e&&(e.t===`hurt`||e.t===`heal`?this.hp[e.u]=e.hp:this.fhp=e.hp)}arm=null;qi=null;sync(e){if(this.lost(e),e.t===`armor`&&(this.arm=e.left),e.t===`recover`&&(this.arm=null),e.t===`qi`&&(this.qi=e.el),e.t===`turn`&&(this.arm=null),e.t===`hurt`){let t=this.cards[e.u].el;t.classList.remove(`shake`),t.offsetWidth,t.classList.add(`shake`)}this.refresh()}refresh(){let e=this.b;if(!e)return;let t=e.foe,n=e=>`${Math.max(0,e*100)}%`;this.foe.hp.style.width=this.foe.lag.style.width=n(this.fhp/t.max),this.foe.num.textContent=`${this.fhp} / ${t.max}`;let r=this.arm??t.armor;this.foe.arm.innerHTML=Array.from({length:t.maxArmor},(e,t)=>`<i class="${t<r?``:`x`}"></i>`).join(``),this.foe.st.textContent=[r<=0&&t.broken?`破势`:``,t.burn>0?`灼烧 ${t.burn}`:``].filter(Boolean).join(` · `);let i=this.hover&&!e.why(...this.hover)?e.preview(...this.hover):null;this.foe.pre.style.right=n(1-this.fhp/t.max),this.foe.pre.style.width=i?n(Math.min(i.dmg,this.fhp)/t.max):`0`,[...this.foe.arm.children].forEach((e,t)=>e.classList.toggle(`will`,!!i&&t<r&&t>=r-i.armor));let a=e.intent,o=t.broken===2,s={攻:1,扫:.6,蓄:0,击:2,吞:0}[a.kind],c=t=>e.threat(t),l=a.kind===`扫`;this.foe.int.innerHTML=e.over?``:o?`<em>停</em><span>破势，本回合无法行动</span>`:`<em class="k${a.kind}">${a.kind}</em><span>${a.text}${s&&!l?` <b>${c(a.target)}</b>`:``}${a.kind===`吞`?` · 得火气则愈，遇木气则噎`:``}</span>`,e.units.forEach((t,r)=>{let i=this.cards[r],u=this.hp[r];i.hp.style.width=i.lag.style.width=n(u/t.max),i.num.innerHTML=`${u}<small>/${t.max}</small>`;let d=!this.locked&&!o&&s>0&&t.hp>0&&!t.veil&&(l||a.target===r);i.hit.textContent=d?`将受 ${c(r)}`:``,i.el.classList.toggle(`aim`,d),i.el.classList.toggle(`dead`,u<=0),i.el.classList.toggle(`guard`,t.guard),i.el.classList.toggle(`veil`,t.veil),i.el.classList.toggle(`acted`,t.acted),t.skills.forEach((n,a)=>{let o=i.sk[a],s=e.why(r,!!a),c=e.preview(r,!!a);o.classList.toggle(`no`,!!s||this.locked),o.title=`${`1 2 3`.split(` `)[r]&&(a?`QWE`[r]:r+1)}`;let l=`<b>${n.name}</b><span class="cost">${`<i></i>`.repeat(e.cost(r,!!a))}</span><span class="d">${t.cd>0&&a?`冷却 ${t.cd}`:n.mult?`伤 ${c.dmg}`:`灵 +${n.gain}`}</span>${c.ke?`<em class="c">克</em>`:``}${c.sheng&&n.mult?`<em class="s">生</em>`:``}`;o.dataset.h!==l&&(o.innerHTML=l,o.dataset.h=l)}),i.gd.classList.toggle(`no`,this.locked||!e.canGuard(r)),i.gd.classList.toggle(`on`,t.guard)}),this.sp.innerHTML=`<span>灵力</span><div>${Array.from({length:Math.max(3,e.sp)},(t,n)=>`<i class="${n<e.sp?``:`x`}"></i>`).join(``)}</div><small>第${e.turn>10?e.turn:x6(e.turn)}回合</small>`,this.sealB.classList.toggle(`no`,this.locked||!!e.whySeal()),this.sealB.classList.toggle(`ready`,!this.locked&&!e.whySeal()),this.sealB.title=e.whySeal()??`收服它`,this.endB.classList.toggle(`no`,this.locked),this.endB.classList.toggle(`ready`,!this.locked&&e.spent()),this.wheel.forEach((e,t)=>{e.classList.toggle(`on`,this.qi===t),e.classList.toggle(`next`,this.qi!==null&&(this.qi+1)%5===t)})}begin(){this.qi=this.b.qi,this.arm=null,this.fhp=this.b.foe.hp,this.hp=this.b.units.map(e=>e.hp),this.lock(!1)}pop(e,t,n){let r=e.clone().project(this.view.camera),i=Ex(`div`,`pop ${n}`,`<span>${t}</span>`);r.z>1||(i.style.left=`${Math.min(94,Math.max(6,(r.x+1)*50))}%`,i.style.top=`${Math.min(80,Math.max(12,(1-r.y)*50))}%`,this.pops.append(i),setTimeout(()=>i.remove(),n===`big`||n===`stamp`?1700:1300))}},p5=[[`beast`,`灵兽`],[`art`,`心法`],[`set`,`起居`]],m5=class{s;faces;lore;on;hud=Ex(`div`);place;quest;card=Ex(`aside`);veil=Ex(`div`,`veil`);tab=`beast`;pick=`lushu`;from=null;asked=!1;dots={};nightB;constructor(e,t,n,r){this.s=e,this.faces=t,this.lore=n,this.on=r,this.hud.id=`hud`,this.card.id=`card`,this.card.hidden=!0,this.veil.hidden=!0,this.place=Ex(`section`,`place`),this.quest=Ex(`section`,`quest`);let i=Ex(`nav`),a=(e,t,n)=>{let r=Ex(`button`,`md`,`<span>${e}</span><small>${t}</small><i></i>`);return r.ariaLabel=t,r.onclick=()=>{$.click(),n()},i.append(r),r};this.dots.beast=a(`灵`,`灵兽`,()=>this.open(`beast`)),this.dots.art=a(`法`,`心法`,()=>this.open(`art`)),this.nightB=a(`夜`,`入夜`,()=>this.on.night()),this.nightB.id=`time`,this.dots.set=a(`居`,`起居`,()=>this.open(`set`)),this.hud.append(this.place,this.quest,i),document.body.append(this.hud,this.card,this.veil),this.veil.onclick=e=>{e.target===this.veil&&this.close()},addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.close(),this.show(null))}),this.refresh()}get isOpen(){return!this.veil.hidden}refresh(){let e=this.s,t=e.lv>=10,[n,r]=function(e){if(!e.owned.includes(`dangkang`))return[`收服当康`,`过石桥往草甸，以鹿蜀破其势，待气血低于四成时封灵`];if(!e.wins.taotie)return e.lv<6?[`历练至炼气${x6(6)}层`,`南坡昼有毕方、夜有文鳐，草甸仍有当康出没`]:[`斩饕餮`,`拾级而上，祭坛之上恶兽正眠`];let t=[`bifang`,`wenyao`,`dangkang`].filter(t=>!e.marks.includes(t));return t.length?[`集齐灵印`,`再度封灵可得灵印，尚缺${t.map(e=>({bifang:`毕方`,wenyao:`文鳐`,dangkang:`当康`})[e]).join(`、`)}`]:e.lv<10?[`修至炼气${x6(10)}层`,`饕餮戾气复聚，已是十层修为`]:[`第一境圆满`,`炼气大成，山海尚远`]}(e);this.place.innerHTML=`<div class="rod"></div><div class="strip"><h1>招摇山</h1><span>第一境</span><em>御灵</em></div><div class="rod"></div><i class="tas"></i>`,this.quest.innerHTML=`<div class="lv"><b>炼气${x6(e.lv)}层</b><div class="bar"><i class="hp" style="width:${t?100:e.xp/w6(e.lv)*100}%"></i></div><small>${t?`圆满`:`${e.xp} / ${w6(e.lv)}`}</small></div><p><b>${n}</b>${r}</p>`,this.dots.art.classList.toggle(`new`,!!T6(e)),this.dots.beast.classList.toggle(`new`,e.marks.some(t=>e.mods[t]===void 0)),this.nightB.querySelector(`span`).textContent=e.night?`晨`:`夜`,this.nightB.querySelector(`small`).textContent=e.night?`破晓`:`入夜`,this.nightB.ariaLabel=e.night?`破晓`:`入夜`}show(e){if(this.card.hidden=!e,!e)return;let t=this.lore[e.id];this.card.innerHTML=`<div class="rod"></div><div class="body"><div class="face big"><i style="background-image:url(${this.faces[e.id]})"></i></div><header><h2>${t.name}</h2>${e5(t.el,u6[t.el])}</header><p class="note">${e.note}</p><blockquote><q>${t.text}</q><cite>${t.cite}</cite></blockquote><dl>${e.rows.map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl></div><div class="rod"></div>`;let n=Ex(`button`,`btn`,`<span>${e.act}</span>`);n.onclick=()=>{$.click(),e.go()},this.card.querySelector(`.body`).append(n)}open(e,t){this.veil.hidden&&(this.from=document.activeElement),this.tab=e,t&&this.s.owned.includes(t)&&(this.pick=t),this.asked=!1,this.show(null),this.veil.hidden=!1,this.on.opened(!0),this.draw(),this.veil.querySelector(`.tabs .on`).focus()}close(){this.veil.hidden||(this.veil.hidden=!0,this.on.opened(!1),this.refresh(),this.from?.focus?.())}draw(){let e=Ex(`div`,`book`),t=Ex(`div`,`tabs`),n=Ex(`div`,`page l`),r=Ex(`div`,`page r`);e.setAttribute(`role`,`dialog`),e.ariaLabel=`山海册页`;for(let[e,n]of p5){let r=Ex(`button`,e===this.tab?`on`:``,`<span>${n}</span>`);r.onclick=()=>{$.click(),this.tab=e,this.draw()},t.append(r)}let i=Ex(`button`,`shut`,`<span>合卷</span>`);i.onclick=()=>{$.click(),this.close()},e.append(t,n,r,i),{beast:()=>this.beasts(n,r),art:()=>this.arts(n,r),set:()=>this.settings(n,r)}[this.tab](),this.veil.replaceChildren(e)}beasts(e,t){let n=this.s,r=m6(n.lv);e.innerHTML=`<h2 class="hd">随行灵兽</h2><p class="sub">三席出战，居首者伴你同游</p>`;let i=Ex(`div`,`seats`);n.team.forEach((e,t)=>{let n=h6[e],r=Ex(`button`,`seat e${n.el} ${e===this.pick?`on`:``}`,`<div class="face"><i style="background-image:url(${this.faces[e]})"></i></div><b>${n.name}</b><small>${[`首席`,`次席`,`末席`][t]}</small>`);r.onclick=()=>{$.click(),this.pick=e,this.draw()},i.append(r)}),e.append(i);let a=n.owned.filter(e=>!n.team.includes(e));e.append(Ex(`h3`,`sec`,`山中休憩`));let o=Ex(`div`,`seats rest`);for(let e of a){let t=h6[e],n=Ex(`button`,`seat e${t.el} ${e===this.pick?`on`:``}`,`<div class="face"><i style="background-image:url(${this.faces[e]})"></i></div><b>${t.name}</b>`);n.onclick=()=>{$.click(),this.pick=e,this.draw()},o.append(n)}a.length||o.append(Ex(`p`,`sub`,n.owned.includes(`dangkang`)?`无`:`草甸之上，当康正在寻食`)),e.append(o);let s=this.pick,c=h6[s],l=this.lore[s],u=n.mods[s],d=u===void 0?c.skills[1]:{...c.skills[1],...g6[s][u].set},f=n.team.indexOf(s);t.innerHTML=`<header class="who"><div class="face big"><i style="background-image:url(${this.faces[s]})"></i></div><div><h2>${l.name}${e5(c.el,u6[c.el])}</h2><p>气血 ${Math.round(100*r)}　攻击 ${Math.round(20*r)}</p><p class="sub">${l.text}</p></div></header><dl class="sks"><dt>${c.skills[0].name}<small>一灵力</small></dt><dd>${c.skills[0].desc}，伤害 ${Math.round(20*r)}</dd><dt>${d.name}<small>二灵力</small></dt><dd>${d.desc}${d.mult?`，伤害 ${Math.round(20*r*d.mult)}`:``}，冷却${x6(d.cd)}回合</dd></dl><h3 class="sec">灵印</h3>`;let p=n.marks.includes(s),m=Ex(`div`,`mods`);if(g6[s].forEach((e,t)=>{let r=Ex(`button`,`mod ${u===t?`on`:``}`,`<b>${e.name}</b><span>${e.desc}</span>`);r.disabled=!p,r.setAttribute(`aria-pressed`,String(u===t)),r.onclick=()=>{$.sheng(c.el),n.mods[s]=t,this.on.change(),this.draw()},m.append(r)}),t.append(m),p?u===void 0&&t.append(Ex(`p`,`sub`,`灵印已得，择其一，日后可随时改换`)):t.append(Ex(`p`,`sub`,s===`lushu`?`斩饕餮可得此印，择一改易神通`:`再度封灵${c.name}可得此印，择一改易神通`)),f<0){let e=Ex(`div`,`swap`,`<span>换下</span>`);n.team.forEach((t,r)=>{let i=Ex(`button`,`btn sm`,`<span>${h6[t].name}</span>`);i.onclick=()=>{$.sheng(c.el),tb(n,r,s),this.on.change(),this.draw()},e.append(i)}),t.append(e)}else if(f>0){let e=Ex(`button`,`btn sm`,`<span>移至首席</span>`);e.onclick=()=>{$.click(),tb(n,0,s),this.on.change(),this.draw()};let r=Ex(`div`,`swap`);r.append(e),t.append(r)}}arts(e,t){let n=this.s,r=T6(n);e.innerHTML=`<h2 class="hd">炼气心法</h2>`,t.innerHTML=``,S6.forEach((i,a)=>{let o=n.lv>=i.lv,s=Ex(`section`,`tier ${o?``:`closed`} ${r===i?`wait`:``}`,`<h3 class="sec">${i.name}<small>${o?r===i?`三择其一`:`已悟，可改换`:`炼气${x6(i.lv)}层可悟`}</small></h3>`),c=Ex(`div`,`mods`);for(let e of i.list){let t=n.arts.includes(e.id),r=Ex(`button`,`mod ${t?`on`:``}`,`<b>${e.name}</b><span>${e.desc}</span>`);r.disabled=!o,r.setAttribute(`aria-pressed`,String(t)),r.onclick=()=>{$.heal(),E6(n,e.id),this.on.change(),this.draw()},c.append(r)}s.append(c),(a<2?e:t).append(s)}),t.append(Ex(`div`,`rule`,`<h3 class="sec">五行要诀</h3><p>木生火，火生土，土生金，金生水，水生木。<br>承前一招之气而生，伤害加半。</p><p>木克土，土克水，水克火，火克金，金克木。<br>克敌则伤害加半，并削其护甲。</p><p>护甲削尽即破势，敌停手一回合，其间受伤再加半。气血低于${x6(v6*10)}成，便可封灵。</p>`))}settings(e,t){let n=this.s;e.innerHTML=`<h2 class="hd">起居</h2>`;let r=(t,n,r,i)=>{let a=Ex(`div`,`opt`,`<div><b>${t}</b><span>${n}</span></div>`),o=Ex(`button`,`btn sm`,`<span>${r}</span>`);o.onclick=()=>{$.click(),i(),this.isOpen&&this.draw()},a.append(o),e.append(a)};r(`音律`,`五行五音，随招而起`,n.mute?`已静`:`已开`,()=>this.on.mute()),r(`时辰`,`夜里宫灯亮起，文鳐出没`,n.night?`夜`:`昼`,()=>this.on.night()),r(`战速`,`疾速为常速的一倍半有余`,n.fast?`疾速`:`常速`,()=>{n.fast=!n.fast,this.on.change()}),r(`重入山门`,this.asked?`修为、灵兽、灵印尽数抹去，不可复原`:`抹去存档，从头来过`,this.asked?`确定抹去`:`重来`,()=>{this.asked?this.on.reset():this.asked=!0}),t.innerHTML=`<h2 class="hd">行止</h2><dl class="keys"><dt>行走</dt><dd>点击地面，或按 W A S D</dd><dt>视角</dt><dd>按住右键拖动，滚轮远近<br>触屏单指拖动，双指缩放</dd><dt>战斗</dt><dd>1 2 3 本命技，Q W E 神通<br>A S D 护灵，F 封灵，空格收势</dd></dl><h3 class="sec">存档</h3><p class="sub">进度自动存于此浏览器，清除网站数据会一并抹去。</p><h3 class="sec">鸣谢</h3><p class="sub">主角骨架与动作：KayKit Adventurers（CC0）<br>字体：马善政毛笔楷书、霞鹜文楷（SIL OFL 1.1）</p>`}result(e,t,n){let r={win:[`斩`,`${t}已散作清气`,`山中暂得安宁。戾气过些时日还会复聚。`],lose:[`退`,`灵兽力竭`,`暂避锋芒，歇息片刻再来。留意敌人蓄力之后的重击。`],sealed:[`收`,`收服${t}`,n.joined?`它愿随你同行，已入册页「灵兽」。`:`封灵已成，山中情谊更深一分。`]}[e],i=this.s,a=[n.xp?`修为 <b>+${n.xp}</b>`:``,n.to>n.from?`炼气${x6(n.from)}层 → <b>${x6(n.to)}层</b>`:``,n.mark?`得<b>${h6[n.mark].name}灵印</b>，可改易神通`:``,T6(i)?`<b>有心法待悟</b>`:``].filter(Boolean),o=e===`win`&&t===`饕餮`&&n.first;return new Promise(t=>{let s=Ex(`div`,`result ${e}`,`<div class="scroll"><div class="rod"></div><div class="body"><em class="chop">${r[0]}</em><h2>${o?`第一境，破`:r[1]}</h2><p>${o?`饕餮伏诛，招摇山云开雾散。前路玉山雪岭，尚待来日；山中戾气复聚，亦可再试锋芒。`:r[2]}</p>${a.length?`<ul>${a.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``}${e===`lose`||n.to>=10?``:`<div class="bar"><i class="hp" style="width:${i.xp/w6(i.lv)*100}%"></i></div>`}</div><div class="rod"></div></div>`),c=Ex(`button`,`btn`,`<span>归山</span>`);c.onclick=()=>{$.click(),s.classList.add(`out`),setTimeout(()=>s.remove(),400),t()},s.querySelector(`.body`).append(c),document.body.append(s),c.focus()})}toast(e){let t=Ex(`p`,`toast`,e);document.body.append(t),setTimeout(()=>t.remove(),3200)}},h5=class{b;c;r;sleepy;wait=0;on=!0;fade=0;goal=K(0,0,0);rest=1;wake=0;sp=0;constructor(e,t,n,r){this.b=e,this.c=t,this.r=n,this.sleepy=r}spawn(){let{b:e,c:t}=this,n=K(t.x,0,t.z);`ground`in e&&e.ground(),e.pose={..._8},this.fade=0,n.y=x3(n.x,n.z),e.place(n,this.sleepy?0:.6),e.dissolve(0),e.show(!0),this.goal.copy(n),this.rest=1.5,this.wake=0}update(e,t,n,r){let i=this.b;if(!this.on){i.root.visible&&(this.fade=Math.min(1,this.fade+e*.9),i.dissolve(this.fade),i.update(e,t)),this.wait=0;return}if(this.fade>0&&i.root.visible&&(this.fade=Math.max(0,this.fade-e*1.5),i.dissolve(this.fade)),!i.root.visible){if(this.wait-=e,this.wait>0)return;this.spawn(),r.glints(i.center,20,Q[i.el].hi,1.2,1),r.ring(i.pos.clone().add(K(0,.1,0)),2,Q[i.el].c,.6,{hi:Q[i.el].hi});return}let a=i.pose,o=Math.hypot(n.x-i.pos.x,n.z-i.pos.z),s=t=>1-Math.exp(-e*t),c=Math.atan2(n.x-i.pos.x,n.z-i.pos.z);if(this.sleepy){let n=+(o<10.5);this.wake=U(this.wake,n,s(n?2.4:.9));let r=this.wake;a.crouch=U(1,0,r),a.headP=U(.28,0,r),a.jaw=Math.max(0,Math.sin(t*.8))*.12*(1-r)+(o<7?.18+Math.sin(t*2.4)*.08:0)*r,a.glow=r*(o<7?.7:.25),r>.4&&this.face(c,e*1.6),i.lookAtDir(r>.4?c:null),i.update(e,t);return}let l=this.goal.x-i.pos.x,u=this.goal.z-i.pos.z,d=Math.hypot(l,u),f=o<4.6,p=0;if(f)this.rest=1.2;else if(this.rest>0){if(this.rest-=e,this.rest<=0){let e=Math.random()*6.283,t=Math.sqrt(Math.random())*this.r;this.goal.set(this.c.x+Math.cos(e)*t,0,this.c.z+Math.sin(e)*t)}}else d>.35?(p=1.15,this.face(Math.atan2(l,u),e*2.4)):this.rest=2.5+Math.random()*3.5;if(this.sp=U(this.sp,p,s(5)),this.sp>.03){let t=i.pos.x+Math.sin(i.yaw)*this.sp*e,n=i.pos.z+Math.cos(i.yaw)*this.sp*e;Math.hypot(t-this.c.x,n-this.c.z)<this.r+2&&(i.pos.x=t,i.pos.z=n)}i.pos.y=U(i.pos.y,x3(i.pos.x,i.pos.z),s(10));let m=p===0&&!f&&this.rest>.5;a.headP=U(a.headP,m?.62+Math.sin(t*7)*.06:0,s(4)),i.lookAtDir(f?c:null),f&&p===0&&this.face(c,e*1.4),a.y=U(a.y,0,s(10)),i.update(e,t)}face(e,t){let n=((e-this.b.yaw+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;this.b.yaw+=a3(n,-t,t)}},g5=class{b=null;trail=[];sp=0;idle=0;set(e,t,n){if(this.b&&this.b!==e&&this.b.show(!1),this.b=e,this.trail=[],this.sp=0,!e)return;let r=K(t.x-Math.sin(n)*2,0,t.z-Math.cos(n)*2);r.y=x3(r.x,r.z),Math.abs(r.y-t.y)>.6&&r.copy(t),e.pose={..._8},e.place(r,n),e.dissolve(0),e.show(!0)}update(e,t,n){let r=this.b;if(!r)return;let i=this.trail,a=i[i.length-1],o=t=>1-Math.exp(-e*t);(!a||a.distanceTo(n)>.35)&&i.push(n.clone()),i.length>90&&i.shift();let s=Math.hypot(n.x-r.pos.x,n.z-r.pos.z);if(s>16){this.set(r,n,r.yaw);return}for(;i.length>1&&Math.hypot(i[0].x-r.pos.x,i[0].z-r.pos.z)<.5;)i.shift();let c=i[0],l=s>2.7&&!!c,u=(((l?Math.atan2(c.x-r.pos.x,c.z-r.pos.z):Math.atan2(n.x-r.pos.x,n.z-r.pos.z))-r.yaw+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;(l||Math.abs(u)>.9)&&(r.yaw+=a3(u,-e*6,e*6)),this.sp=U(this.sp,l?a3((s-2.2)*2.6,1,6.4):0,o(6)),this.sp>.04&&(r.pos.x+=Math.sin(r.yaw)*this.sp*e,r.pos.z+=Math.cos(r.yaw)*this.sp*e),r.pos.y=U(r.pos.y,x3(r.pos.x,r.pos.z),o(12)),this.idle=l?0:this.idle+e;let d=this.idle>4&&this.idle%9>5.5;r.pose.headP=U(r.pose.headP,d?.55+Math.sin(t*6)*.05:0,o(4)),r.lookAtDir(d?null:Math.atan2(n.x-r.pos.x,n.z-r.pos.z)),r.update(e,t)}},_5=new z(6061910),v5=new z(9940332),y5=new z(0xab9a80),b5=new z(0xcfc6a8);function x5(e,t,n=new z){return n.copy(_5).lerp(v5,a3(s3(e*.13,4,t*.13,3)*1.5-.25))}var S5=(e,t)=>Math.hypot(e-p3.x,t-p3.z)<p3.r+.3||Math.abs(e-g3.x)<g3.w+.4&&Math.abs(t-g3.z)<g3.half||Math.hypot(e-_3.x,t-_3.z)<_3.r+.3||e>v3.x0&&e<v3.x1+.3&&Math.abs(t-v3.z)<v3.half+.2,C5={peach:{lo:0xb87a8c,hi:0xf4d3d9,tex:`petal`,card:.66,dens:46},round:{lo:3826770,hi:0x9db67c,tex:`leaf`,card:.66,dens:42},pine:{lo:2774096,hi:7314562,tex:`needle`,card:.66,dens:36},maple:{lo:0xa9694c,hi:0xe3b68c,tex:`leaf`,card:.66,dens:42},bush:{lo:4418645,hi:0xa0b97e,tex:`leaf`,card:.46,dens:40},azalea:{lo:0xb4778c,hi:0xf0ccd6,tex:`petal`,card:.46,dens:42}},w5=new oc({colorWrite:!1,depthWrite:!1}),T5={},E5={},e7=`
  float gr=clamp(vAO,0.,1.); gr=gr*gr*(3.-2.*gr);
  diffuseColor.rgb*=mix(uLo,uHi,clamp(gr*.86+(vn3(vWP*.7)-.5)*.42,0.,1.));`;function t7(e,t,n=!1){let r=n3(t),i=[],a=[],o=e===`pine`?[3810329,7029289]:[2956312,5584940],s=(e,t,r=10)=>i.push(G(r6(e,t,n?{seg:Math.max(2,Math.round(r/3)),rad:4}:{seg:Math.max(3,Math.round(r*.7)),rad:6}),o[0],o[1]));if(e===`bush`||e===`azalea`)for(let e=0;e<4;e++){let t=r()*6.28,n=e?.45:0;a.push({c:K(Math.cos(t)*n,.32+r()*.12,Math.sin(t)*n),r:.5+r()*.22,sy:.82})}else if(e===`pine`){let e=4.6+r()*1.2,t=1.1+r()*.8,n=[K(0,-.3,0),K(-.35,e*.3,.1),K(.35,e*.6,-.1),K(t,e,0)];s(n,[.34,.24,.17,.08],14);let i=new md(n);for(let e=0;e<7;e++){let t=.42+e*.09,n=i.getPoint(t),o=e*2.4+r(),c=(1.9-e*.18)*(.8+r()*.4),l=n.clone().add(K(Math.cos(o)*c,.25,Math.sin(o)*c));s([n,n.clone().lerp(l,.5).add(K(0,-.1,0)),l],[.09,.06,.03],6),a.push({c:l.clone().add(K(0,.18,0)),r:.95+r()*.35,sy:.36}),r()<.6&&a.push({c:l.clone().add(K((r()-.5)*1.4,.1,(r()-.5)*1.4)),r:.7,sy:.36})}a.push({c:K(t,e+.2,0),r:1.1,sy:.42})}else{let t=e===`peach`?1.25:1,n=e===`peach`?2.3:2.7+r()*.7,i=(r()-.5)*.9,o=K(i,n,(r()-.5)*.6);s([K(0,-.4,0),K(-i*.5,n*.45,.1),o],[.38,.23,.2],10);for(let e=0;e<5;e++){let t=e*1.257+r()*.5;s([K(0,.25,0),K(Math.cos(t)*.35,.02,Math.sin(t)*.35),K(Math.cos(t)*.75,-.2,Math.sin(t)*.75)],[.15,.11,.04],4)}for(let e=0;e<5;e++){let n=e/5*6.283+r()*.7,i=(1.35+r()*.6)*t,c=.75+r()*.75,l=o.clone().add(K(Math.cos(n)*i,c,Math.sin(n)*i));if(s([o.clone().add(K(0,-.15,0)),o.clone().lerp(l,.5).add(K(0,-.12,0)),l],[.15,.1,.05],7),a.push({c:l.clone().add(K(0,.3,0)),r:1+r()*.4,sy:.78}),r()<.75){let e=l.clone().add(K(Math.cos(n)*.85,-.05+r()*.4,Math.sin(n)*.85));s([l,e],[.05,.03],3),a.push({c:e,r:.75+r()*.25,sy:.75})}}a.push({c:o.clone().add(K(0,1.9,0)),r:1.35,sy:.8},{c:o.clone().add(K(.5,1.2,.5)),r:1.15,sy:.8})}let c=function(e,t,n,r){let i=C5[e],a=r?{...i,card:i.card*1.6,dens:i.dens*.8}:i,o=n3(n),s=[],c=[],l=[],u=[],d=[],f=Math.max(...t.map(e=>e.c.y+e.r*e.sy)),p=Math.min(...t.map(e=>e.c.y-e.r*e.sy)),m=t.reduce((e,t)=>e.add(t.c),K(0,0,0)).multiplyScalar(1/t.length),h=K(0,0,0),g=K(0,0,0),_=K(0,0,0),v=K(0,0,0),y=K(0,0,0);for(let e of t){let t=Math.round(a.dens*e.r*e.r*4*(.55+.45*e.sy)/(a.card*a.card*4));for(let n=0;n<t;n++){let t=o()*1.8-.8,n=o()*6.283,r=Math.sqrt(1-t*t);h.set(r*Math.cos(n),t,r*Math.sin(n));let i=e.r*(.78+o()*.3),b=K(e.c.x+h.x*i,e.c.y+h.y*i*e.sy,e.c.z+h.z*i);g.set(h.x+(o()-.5)*1.1,h.y/e.sy+(o()-.5)*1.1,h.z+(o()-.5)*1.1).normalize(),_.set(o()-.5,o()-.5,o()-.5).cross(g).normalize(),v.crossVectors(g,_);let x=a.card*(.7+o()*.6)*(.75+.25*e.r)*.62,S=y.copy(h).multiplyScalar(.75).add(b.clone().sub(m).normalize().multiplyScalar(.45));S.y+=.22,S.normalize();let C=a3((h.y*.5+.5)*.72+.34*(b.y-p)/(f-p)),w=s.length/3;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(b.x+(_.x*e+v.x*t)*x,b.y+(_.y*e+v.y*t)*x,b.z+(_.z*e+v.z*t)*x),c.push(S.x,S.y,S.z),l.push(e*.5+.5,t*.5+.5),u.push(C);d.push(w,w+1,w+2,w,w+2,w+3)}}let b=new ts;b.setAttribute(`position`,new B(s,3)),b.setAttribute(`normal`,new B(c,3)),b.setAttribute(`uv`,new B(l,2)),b.setAttribute(`aAO`,new B(u,1)),b.setIndex(d);let x=new z(a.lo),S=new z(a.hi);return{leaves:b,cores:t.map(e=>G(new fp(e.r*.66,r?5:8,r?4:5).scale(1,e.sy,1).translate(e.c.x,e.c.y,e.c.z),x.clone().multiplyScalar(.8),x.clone().lerp(S,.12)))}}(e,a,t+99,n),l=n6([...i.map(e=>e.clone()),...a.map(e=>new fp(e.r*.94,8,5).scale(1,e.sy,1).translate(e.c.x,e.c.y,e.c.z))]);return{wood:n6([...i,...c.cores]),leaves:c.leaves,mat:function(e){let t=C5[e],n=T5[t.tex]??=function(e){let t=n3(e.length*31);return a6(256,256,n=>{let r=e===`needle`?150:e===`petal`?58:74;for(let i=0;i<r;i++){let a=t()*6.283,o=Math.sqrt(t())*98,s=Math.floor(165+i/r*90);if(n.save(),n.translate(128+Math.cos(a)*o,128+Math.sin(a)*o),n.rotate(e===`needle`?a+(t()-.5):t()*6.283),n.fillStyle=`rgb(${s},${s},${s})`,e===`needle`)n.fillRect(-2,-20,4,34);else if(e===`leaf`)n.beginPath(),n.moveTo(0,-19),n.quadraticCurveTo(13,0,0,19),n.quadraticCurveTo(-13,0,0,-19),n.fill();else{for(let e=0;e<5;e++)n.rotate(1.2566),n.beginPath(),n.ellipse(0,-9,6.6,9.5,0,0,7),n.fill();n.fillStyle=`rgb(${s-70},${s-70},${s-70})`,n.beginPath(),n.arc(0,0,4,0,7),n.fill()}n.restore()}},!1)}(t.tex);return E5[e]??=l4(new em({map:n,alphaTest:.42,side:2}),{key:`leaf`,uniforms:{uLo:{value:new z(t.lo)},uHi:{value:new z(t.hi)}},vPars:`attribute float aAO; varying float vAO;`,vBegin:`
      vAO=aAO;
      float gu=vn2(vWP.xz*.13+vec2(-uTime*.5,uTime*.18));
      vec3 wd=vec3(.75,.12,-.35)*(gu*.20+.045*sin(uTime*2.6+vWP.x*1.7+vWP.y*2.+vWP.z))*clamp((vWP.y-wM[3].y)*.35,0.,1.);
      vec2 bd=vWP.xz-uPlayer.xz; float bl=length(bd), br=smoothstep(1.5,.35,bl)*smoothstep(2.6,1.2,vWP.y-uPlayer.y)*smoothstep(-.1,.4,vWP.y-wM[3].y);
      wd.xz+=normalize(bd+1e-4)*br*(.28+.05*sin(uTime*17.+vWP.x*5.));
      transformed+=(transpose(mat3(wM))*wd)/dot(wM[1].xyz,wM[1].xyz);`,fPars:c4+`uniform vec3 uLo; uniform vec3 uHi; varying float vAO;`,fColor:`occFade(vWP);`+e7,fNormal:`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`,fEnd:`outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.92,.97,1.04)*mix(1.,.16,uNight),.42);
      outgoingLight+=diffuseColor.rgb*pow(max(dot(normalize(vWP-cameraPosition),uSun),0.),3.)*.55*(1.-uNight)*vAO;`})}(e),caster:l}}var n7=0x9c4a3c,r7=7032378,i7=0xb4b1a4,a7=9144960,o7=0xc9a660,s7=()=>d4(new em({vertexColors:!0})),c7=a6(64,128,e=>{e.fillStyle=`#3b5f62`,e.fillRect(0,0,64,128);let t=e.createLinearGradient(12,0,52,0);t.addColorStop(0,`#38595d`),t.addColorStop(.4,`#86aea9`),t.addColorStop(.6,`#729e9b`),t.addColorStop(1,`#334f54`),e.fillStyle=t,e.fillRect(12,0,40,128);for(let t=0;t<128;t+=32)e.fillStyle=`rgba(5,35,45,.55)`,e.fillRect(0,t,64,4),e.fillStyle=`rgba(225,245,238,.2)`,e.fillRect(12,t+4,40,3)});c7.wrapS=c7.wrapT=cd;var l7=d4(new em({map:c7})),u7=d4(new em({color:9068616,emissive:2167822,side:1}));function d7(e,t,n,r=1.55){let i=new Si,a=[],o=[],s=e.length,c=(i,a,o)=>{let c=e[i],l=e[(i+1)%s],u=t[i],d=t[(i+1)%s],f=(a+1)/2,p=c.clone().lerp(l,f),m=u.clone().lerp(d,f),h=Math.abs(a)**3.2*(1-o)**2,g=p.clone().sub(m).setY(0).normalize(),_=p.clone().lerp(m,o);return _.y=p.y+(m.y-p.y)*o**r+n*h,_.addScaledVector(g,h*n*.55)};for(let n=0;n<s;n++){let r=[],i=[],l=[],u=e[n].distanceTo(e[(n+1)%s]),d=e[n].distanceTo(t[n]);for(let e=0;e<=12;e++)for(let t=0;t<=22;t++){let a=e/12,o=t/22*2-1,s=c(n,o,a),u=c(n,-1,a),f=c(n,1,a);if(r.push(s.x,s.y,s.z),i.push(o*u.distanceTo(f)/2/.3,a*d/1),e<12&&t<22){let n=e*23+t;l.push(n,n+1,n+22+1,n+1,n+22+2,n+22+1)}}let f=new ts;if(f.setAttribute(`position`,new B(r,3)),f.setAttribute(`uv`,new B(i,2)),f.setIndex(l),f.computeVertexNormals(),f.attributes.normal.getY(66)<0){for(let e=0;e<l.length;e+=3)[l[e],l[e+1]]=[l[e+1],l[e]];f.setIndex(l),f.computeVertexNormals()}a.push(f);let p=[];for(let e=0;e<=14;e++)p.push(c(n,e/14*2-1,0).add(K(0,-.03,0)));o.push(G(r6(p,[.055,.055],{seg:28,rad:6}),o7));for(let e=0;e<u/.3;e++){let t=c(n,(e+.5)/(u/.3)*2-1,0);o.push(G(new fp(.062,6,5).translate(t.x,t.y+.03,t.z),7182999))}let m=[];for(let e=0;e<=8;e++)m.push(c(n,-1,1-e/8).add(K(0,.07,0)));let h=m[8],g=h.clone().sub(m[7]).setY(0).normalize();m.push(h.clone().addScaledVector(g,.2).add(K(0,.16,0))),o.push(G(r6(m,[.09,.09,.085,.04],{seg:22,rad:7}),4614508));let _=m[9];o.push(G(new fp(.075,8,6).translate(_.x,_.y,_.z),o7))}let l=n6(a),u=new V(l,l7),d=new V(l,u7),f=new V(n6(o),s7());d.position.y=-.09;for(let e of[u,d,f])e.castShadow=e.receiveShadow=!0,i.add(e);return i}var f7=[],p7=new oc({map:a6(128,64,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,128,64);for(let t=0;t<12;t++)e.fillStyle=`rgba(120,10,0,.5)`,e.fillRect(t*10.67,0,1.6,64)})});f7.push(p7);var m7=new lp([[.1,-.2],[.2,-.15],[.25,0],[.2,.15],[.1,.2]].map(([e,t])=>new L(e,t)),16),h7=n6([G(new nd(.12,.12,.06,12).translate(0,.22,0),o7),G(new nd(.12,.12,.06,12).translate(0,-.22,0),o7),G(new nd(.012,.012,.3,4).translate(0,.38,0),3809302),G(new nd(.035,.05,.26,7).translate(0,-.38,0),0xd8402a)]),g7=s7(),_7=[];function v7(e,t,n,r=1){let i=new Si;return i.add(new V(m7,p7),new V(h7,g7)),i.children.forEach(e=>{e.position.y=-.52}),i.position.set(e,t,n),i.scale.setScalar(r),_7.push(i),i}var y7=(e,t=s7())=>{let n=new V(n6(e),t);return n.castShadow=n.receiveShadow=!0,n},b7=d4(new em({map:a6(512,64,e=>{e.fillStyle=`#3d6478`,e.fillRect(0,0,512,64),e.fillStyle=`#5a8a74`;for(let t=0;t<4;t++)e.fillRect(64+t*128-34,8,68,48);e.strokeStyle=`#cfb27a`,e.lineWidth=4,e.strokeRect(3,4,506,56);for(let t=0;t<8;t++)e.beginPath(),e.arc(32+t*64,32,14,0,7),e.stroke(),e.fillStyle=t%2?`#b8624c`:`#e9d9ae`,e.beginPath(),e.arc(32+t*64,32,6,0,7),e.fill()})})),x7=class{fx;N=192;data=new Uint8Array(36864);live=new Map;tex;ri=0;flies=[];constructor(e,t){this.fx=t,this.tex=new ll(this.data,this.N,this.N,D),this.tex.magFilter=this.tex.minFilter=l,this.tex.needsUpdate=!0,a4.uTramp.value=this.tex;let n=new td(.075,7).scale(1,1.25,1).rotateX(-Math.PI/2).translate(.07,0,0),r=n3(31),i=[0xf6efe0,0xe9c9a0,0xb9cfe0];for(let t=0;t<9;t++){let a=new em({color:i[t%3],side:2,emissive:i[t%3],emissiveIntensity:.15}),o=new Si,s=new V(n,a),c=new V(n,a);c.scale.x=-1,o.add(c,s),e.add(o);let l={g:o,l:c,r:s,home:new R,ph:r()*9,calm:0};this.rehome(l.home,4+r()*12,14+r()*12),o.position.copy(l.home),this.flies.push(l)}}rehome(e,t,n){for(let r=0;r<20;r++){let r=t+Z(7),i=n+Z(7);if(y3(r,i)>.6){e.set(r,y3(r,i)+.45+Math.random()*.6,i);return}}}press(e,t,n,r=1){let i=this.N,a=(e/96+.5)*i,o=(t/96+.5)*i,s=n/96*i,c=Math.ceil(s);for(let e=-c;e<=c;e++)for(let t=-c;t<=c;t++){let n=Math.round(a)+t,c=Math.round(o)+e;if(n<0||c<0||n>=i||c>=i)continue;let l=r*Math.max(0,1-Math.hypot(n-a,c-o)/s),u=c*i+n;l>(this.live.get(u)??0)&&this.live.set(u,l)}}ripple(e,t,n=1){a4.uRip.value[this.ri=(this.ri+1)%12].set(e,t,a4.uTime.value,n)}splash(e,t=1){this.ripple(e.x,e.z,.7*t),this.fx.emit(Math.round(9*t),{tex:X.drop,at:sb(e.clone().setY(.03),.12*t),vel:()=>new R(Z(1.1*t),Z(1.2,2.6)*Math.sqrt(t),Z(1.1*t)),life:[.35,.65],size:[.04,.09],col:0xdff2f2,alpha:.85,grav:8}),this.fx.emit(Math.round(2*t),{tex:X.smoke,at:e.clone().setY(.08),vel:ob([.1,.4],.3),life:[.3,.6],size:[.25,.45],grow:1.8,col:0xf2fafa,alpha:.35})}step(e,t){let n=y3(e.x,e.z),r=Math.min(1.4,t/4);if(n<.02&&x3(e.x,e.z)-n<.05)return this.splash(e,.6+r*.7),`water`;let i=x3(e.x,e.z)-n>.05||f3(e.x,e.z)<1.35;return i?this.fx.emit(2,{tex:X.smoke,at:sb(e,.08),vel:ob([.1,.35],.15),life:[.35,.7],size:[.14,.26],grow:2.2,col:0xcfc4ad,alpha:.28*r,drag:2}):(this.press(e.x,e.z,.75,.9),this.fx.emit(Math.round(3*r),{tex:X.blade,at:sb(e,.12,.05),vel:()=>new R(Z(.8),Z(.8,1.7),Z(.8)),life:[.4,.8],size:[.08,.15],col:0x9fb56c,col1:8033368,grav:4.5,spin:9,drag:1.2})),i?`stone`:`grass`}update(e,t){if(this.live.size){for(let[t,n]of this.live){let r=n-e*(.16+n*.34);r<=.01?(this.live.delete(t),this.data[t]=0):(this.live.set(t,r),this.data[t]=Math.min(255,r*255))}this.tex.needsUpdate=!0}let n=a4.uPlayer.value;for(let r of this.flies){let i=r.g.position;if(Math.hypot(i.x-n.x,i.z-n.z)<2.3&&r.calm<=0){r.calm=2.5;let e=Math.atan2(i.z-n.z,i.x-n.x)+Z(.7);this.rehome(r.home,i.x+Math.cos(e)*9,i.z+Math.sin(e)*9)}r.calm-=e;let a=r.calm>0?3.2:1,o=t*.9+r.ph,s=r.home.x+Math.sin(o)*1.1,c=r.home.z+Math.sin(o*1.7+1)*.9,l=r.home.y+Math.sin(o*2.3)*.22+(r.calm>0?1.3:0),u=1-Math.exp(-e*.9*a),d=i.x,f=i.z;i.x+=(s-i.x)*u,i.z+=(c-i.z)*u,i.y+=(l-i.y)*u,Math.hypot(i.x-d,i.z-f)>1e-4&&(r.g.rotation.y=Math.atan2(i.x-d,i.z-f));let p=.35+Math.sin(t*17*(.7+a*.25)+r.ph*7)*.95;r.r.rotation.z=p,r.l.rotation.z=-p}}};function S7(e){let t=new Map,n=new Map,r=e.clone();return C7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function C7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)C7(e.children[r],t.children[r],n)}var w7=class extends rh{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new i9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new h9(e)}),this.register(function(e){return new g9(e)}),this.register(function(e){return new _9(e)}),this.register(function(e){return new c9(e)}),this.register(function(e){return new l9(e)}),this.register(function(e){return new u9(e)}),this.register(function(e){return new d9(e)}),this.register(function(e){return new r9(e)}),this.register(function(e){return new f9(e)}),this.register(function(e){return new s9(e)}),this.register(function(e){return new m9(e)}),this.register(function(e){return new p9(e)}),this.register(function(e){return new t9(e)}),this.register(function(e){return new v9(e,e9.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new v9(e,e9.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new y9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ig.extractUrlBase(e);a=ig.resolveURL(t,this.path)}else a=ig.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new oh(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===b9){try{a[e9.KHR_BINARY_GLTF]=new C9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[e9.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new bS(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case e9.KHR_MATERIALS_UNLIT:a[t]=new n9;break;case e9.KHR_DRACO_MESH_COMPRESSION:a[t]=new w9(i,this.dracoLoader);break;case e9.KHR_TEXTURE_TRANSFORM:a[t]=new T9;break;case e9.KHR_MESH_QUANTIZATION:a[t]=new E9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function T7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function E7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var e9={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},t9=class{constructor(e){this.parser=e,this.name=e9.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new z(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],St);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new rg(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new eg(s),o.distance=c;break;case`spot`:o=new Th(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),mS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},n9=class{constructor(){this.name=e9.KHR_MATERIALS_UNLIT}getMaterialType(){return oc}extendParams(e,t,n){let r=[];e.color=new z(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],St),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,xt))}return Promise.all(r)}},r9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},i9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new L(e,e)}return Promise.all(r)}},a9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},o9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_DISPERSION}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},s9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},c9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_SHEEN}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new z(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],St)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},l9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},u9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_VOLUME}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new z().setRGB(i[0],i[1],i[2],St),Promise.all(r)}},d9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_IOR}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},f9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_SPECULAR}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new z().setRGB(i[0],i[1],i[2],St),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,xt)),Promise.all(r)}},p9=class{constructor(e){this.parser=e,this.name=e9.EXT_MATERIALS_BUMP}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},m9=class{constructor(e){this.parser=e,this.name=e9.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return E7(this.parser,e,this.name)===null?null:wp}extendMaterialParams(e,t){let n=E7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},h9=class{constructor(e){this.parser=e,this.name=e9.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},g9=class{constructor(e){this.parser=e,this.name=e9.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_9=class{constructor(e){this.parser=e,this.name=e9.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},v9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},y9=class{constructor(e){this.name=e9.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==rS.TRIANGLES&&e.mode!==rS.TRIANGLE_STRIP&&e.mode!==rS.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new yr,n=new R,a=new Cn,s=new R(1,1,1),c=new xl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new pl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ts,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new pl(t.array,t.itemSize,t.normalized))}xi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},b9=`glTF`,x9=12,S9={JSON:0x4e4f534a,BIN:5130562},C9=class{constructor(e){this.name=e9.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,x9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==b9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-x9,i=new DataView(e,x9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===S9.JSON){let r=new Uint8Array(e,x9+a,t);this.content=n.decode(r)}else if(r===S9.BIN){let n=x9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},w9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=e9.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=cS[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=cS[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=iS[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,St,n)})})}},T9=class{constructor(){this.name=e9.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},E9=class{constructor(){this.name=e9.KHR_MESH_QUANTIZATION}},eS=class extends sm{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},tS=new Cn,nS=class extends eS{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return tS.fromArray(i).normalize().toArray(i),i}},rS={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},iS={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},aS={9728:o,9729:l,9984:s,9985:u,9986:c,9987:d},oS={33071:i,33648:a,10497:cd},sS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cS={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},lS={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},uS={CUBICSPLINE:void 0,LINEAR:pt,STEP:N},dS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function fS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Cp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function pS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function mS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function hS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function gS(e){let t,n=e.extensions&&e.extensions[e9.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+_S(n.attributes):e.indices+`:`+_S(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+_S(e.targets[n]);return t}function _S(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function vS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var yS=new yr,bS=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new T7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new lh(this.options.manager):new sg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return pS(i,a,r),mS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[e9.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ig.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=sS[r.type],t=iS[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new fo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=sS[r.type],o=iS[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ns(f,u/s),t.cache.add(n,c)),p=new as(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new fo(f,a,d);if(r.sparse!==void 0){let t=sS.SCALAR,n=iS[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new fo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=aS[n.magFilter]||1006,t.minFilter=aS[n.minFilter]||1008,t.wrapS=oS[n.wrapS]||1e3,t.wrapT=oS[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new pr(e);t.needsUpdate=!0,n(t)}),t.load(ig.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),mS(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[e9.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[e9.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[e9.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hu,ds.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tu,ds.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Cp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[e9.KHR_MATERIALS_UNLIT]){let e=r[e9.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new z(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],St),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,xt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||dS.OPAQUE;if(l===dS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===dS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==oc&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new L(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==oc&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==oc){let e=i.emissiveFactor;o.emissive=new z().setRGB(e[0],e[1],e[2],St)}return i.emissiveTexture!==void 0&&a!==oc&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,xt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),mS(n,i),t.associations.set(n,{materials:e}),i.extensions&&pS(r,n,i),n})}createUniqueName(e){let t=wg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[e9.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return xS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=gS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[e9.KHR_DRACO_MESH_COMPRESSION]?i(o):xS(new ts,o,t),o.mode===rS.TRIANGLE_STRIP?e=e.then(e=>t6(e,1)):o.mode===rS.TRIANGLE_FAN&&(e=e.then(e=>t6(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?fS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===rS.TRIANGLES||u.mode===rS.TRIANGLE_STRIP||u.mode===rS.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new sl(l,f):new V(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===rS.LINES)d=new pu(l,f);else if(u.mode===rS.LINE_STRIP)d=new lu(l,f);else if(u.mode===rS.LINE_LOOP)d=new mu(l,f);else if(u.mode===rS.POINTS)d=new bu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&hS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),mS(d,i),u.extensions&&pS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&pS(r,c[0],i),c[0];let l=new Si;i.extensions&&pS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Ch(Sn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new tg(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new yr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new fl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Tm(i,void 0,l);return mS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,yS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new R().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new cl:t.length>1?new Si:t.length===1?t[0]:new xi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),mS(o,i),i.extensions&&pS(n,o,i),i.matrix!==void 0){let e=new yr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Si;n.name&&(i.name=r.createUniqueName(n.name)),mS(i,n),n.extensions&&pS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(S7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ds||e instanceof pr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(lS[i.path]===lS.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),lS[i.path]){case lS.weights:c=bm;break;case lS.rotation:c=Sm;break;case lS.translation:case lS.scale:c=wm;break;default:c=n.itemSize===1?bm:wm}let u=r.interpolation===void 0?pt:uS[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+lS[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=vS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Sm?nS:eS)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=cS[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return rr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rr.workingColorSpace}" not supported.`),mS(e,t),function(e,t,n){let r=t.attributes,i=new ya;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new R(t[0],t[1],t[2]),new R(a[0],a[1],a[2])),e.normalized){let t=vS(iS[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new R,t=new R;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=vS(iS[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new vo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var SS=(e=!1)=>a6(1024,1024,t=>{t.fillStyle=`#fbe4d4`,t.fillRect(0,0,1024,1024);for(let n of[-1,1]){let r=t.createRadialGradient(512+n*250,640,0,512+n*250,640,95);if(r.addColorStop(0,`rgba(240,140,130,.38)`),r.addColorStop(1,`rgba(255,120,120,0)`),t.fillStyle=r,t.fillRect(0,0,1024,1024),t.save(),t.translate(512+n*180,520),t.scale(n,1),e){t.strokeStyle=`#1a2233`,t.lineCap=`round`,t.lineWidth=16,t.beginPath(),t.moveTo(-66,20),t.quadraticCurveTo(0,62,72,16),t.stroke(),t.lineWidth=15,t.strokeStyle=`#2a3046`,t.beginPath(),t.moveTo(-58,-146),t.quadraticCurveTo(10,-186,82,-150),t.stroke(),t.restore();continue}t.fillStyle=`#fff`,t.beginPath(),t.ellipse(0,6,72,92,0,0,7),t.fill();let i=t.createLinearGradient(0,-80,0,95);i.addColorStop(0,`#0c2f45`),i.addColorStop(.5,`#157f93`),i.addColorStop(1,`#6fe6d6`),t.fillStyle=i,t.beginPath(),t.ellipse(-3,10,58,84,0,0,7),t.fill(),t.fillStyle=`#07202f`,t.beginPath(),t.ellipse(-3,2,26,42,0,0,7),t.fill(),t.fillStyle=`#fff`,t.beginPath(),t.ellipse(-24*n,-30,19,25,0,0,7),t.fill(),t.beginPath(),t.ellipse(20*n,44,9,12,0,0,7),t.fill(),t.strokeStyle=`#1a2233`,t.lineCap=`round`,t.lineWidth=21,t.beginPath(),t.moveTo(-70,-36),t.quadraticCurveTo(-6,-116,74,-44),t.lineTo(97,-60),t.stroke(),t.lineWidth=6,t.beginPath(),t.moveTo(-36,100),t.quadraticCurveTo(5,112,46,88),t.stroke(),t.lineWidth=15,t.strokeStyle=`#2a3046`,t.beginPath(),t.moveTo(-58,-146),t.quadraticCurveTo(10,-186,82,-150),t.stroke(),t.restore()}t.strokeStyle=`#b0503f`,t.lineWidth=9,t.lineCap=`round`,t.beginPath(),t.moveTo(472,716),t.quadraticCurveTo(512,748,552,716),t.stroke(),t.fillStyle=`rgba(224,140,112,.8)`,t.beginPath(),t.ellipse(512,634,9,6,0,0,7),t.fill(),t.fillStyle=`#d8322a`,t.beginPath(),t.moveTo(512,322),t.quadraticCurveTo(530,358,512,384),t.quadraticCurveTo(494,358,512,322),t.fill()}),CS={value:new R},wS=(e,t,n)=>r=>function(e,t,n,r,i){let a=e.onBeforeCompile,o=e.customProgramCacheKey.call(e);return e.onBeforeCompile=(t,o)=>{a.call(e,t,o),Object.assign(t.uniforms,r),t.vertexShader=i+`
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ ${n} }`)},e.customProgramCacheKey=()=>`${o}|${t}`,e}(r,`sway${e}${t}${n}`,`float k=smoothstep(${e.toFixed(2)},${t.toFixed(2)},transformed.y); transformed+=uSway*k*k*${n.toFixed(2)};`,{uSway:CS},`uniform vec3 uSway;`),TS={"0,0":[`#ffe6d6`,`#ffcdb4`],"0,2":[`#ffffff`,`#cfe6ea`],"4,0":[`#5f9695`,`#3f6f73`],"7,4":[`#ffe0cd`,`#f7c0a4`],"7,2":[`#f2f7f7`,`#b9ced8`],"3,4":[`#3b4a66`,`#1f2942`]},ES=class extends v8{el=4;name=`文鳐`;h=2.1;mid=1.3;w;pearl;bank=0;drops;hover=0;constructor(e){super();let{root:t,body:n}=this,r=(e,t)=>{let n=e.onBeforeCompile;return e.onBeforeCompile=(t,r)=>{n.call(e,t,r),t.uniforms.uTime=a4.uTime,t.vertexShader.includes(`uniform float uTime`)||(t.vertexShader=`uniform float uTime;
`+t.vertexShader),t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        { float k=clamp((.35-position.z)/2.2,0.,1.4); transformed.x+=sin(position.z*2.3+uTime*4.2)*.24*k*k; transformed.y+=sin(position.z*1.6+uTime*2.1)*.07*k; }`)},e.customProgramCacheKey=()=>t,e},i=[],a=[],o=[],s=new z,c=new z(4157336),l=new z(8828614),u=new z(0xfaf2e0),d=new z(2903152),f=new z(0xffffff);for(let e=0;e<=40;e++){let t=e/40,n=1-t*2.5,r=.56*Math.sqrt(a3(1-((t-.27)/.29)**2))*W(.6,.2,t)+.52*W(.13,.32,t)*(1-W(.3,1.02,t)*.88),p=Math.max(e===0?.001:.05,Math.min(r,.6));for(let r=0;r<=26;r++){let m=r/26*6.28319,h=Math.cos(m),g=Math.sin(m)*p*.86,_=h*p*(h>0?1.02:.88);i.push(g,_,n),s.copy(u).lerp(l,W(-.45,.05,h)).lerp(c,W(.1,.75,h));let v=Math.sin(t*34+Math.abs(h)*2.2);if(t>.36&&h>-.25&&s.lerp(d,W(.35,.75,v)*.62*W(-.25,.2,h)),s.lerp(f,1-W(.24,.36,t+.03*Math.sin(m*5))),a.push(s.r,s.g,s.b),e<40&&r<26){let t=e*27+r;o.push(t,t+1,t+26+1,t+1,t+26+2,t+26+1)}}}let p=new ts;p.setAttribute(`position`,new B(i,3)),p.setAttribute(`color`,new B(a,3)),p.setIndex(o),p.computeVertexNormals();let m=new V(p,r(p4({vertexColors:!0,rim:.6}),`wy-skin`));n.add(m),r(m4(m,.018,861e3).material,`wy-ol`);let h=(e,t,n,r,i=.1)=>G(r6(e,t,{seg:18,rad:8,flat:i}),n,r),g=[];for(let[e,t,n]of[[.75,0,1.25],[-.6,0,1.1],[.35,0,1.45],[-.15,0,1.35]])g.push(y8(K(0,0,-1.4),K(t,e,-1).normalize(),K(0,1,e).normalize(),n,.2,e*.2,6987964,0xeaf5f4));for(let e=0;e<6;e++)g.push(y8(K(0,.5-e*.045,.12-e*.2),K(0,.75,-.8).normalize(),K(0,.4,.6).normalize(),.6-e*.06,.12,0,5211046,0xcfe6e8));for(let e of[-1,1])g.push(h([K(e*.2,-.12,.9),K(e*.42,-.2,1.05),K(e*.62,-.42,.7),K(e*.7,-.4,.1)],[.03,.026,.02,.006],0xe9cf8c,0xdba866,.8)),g.push(y8(K(e*.25,-.34,-.5),K(e*.5,-.5,-.7).normalize(),K(0,.3,-.7).normalize(),.5,.1,0,8828614,0xeaf5f4));let _=new V(n6(g),r(p4({vertexColors:!0,side:2,rim:.7}),`wy-fin`));n.add(_);let v=[G(new rd(.17,.34,16).scale(1.05,1,.72).rotateX(Math.PI/2+.14).translate(0,-.06,1.06),0xc8553f,0xe08a62),...[-1,1].flatMap(e=>[G(new fp(.155,20,16).scale(.62,1,.95).translate(e*.375,.11,.64),728888),G(new fp(.1,14,10).scale(.5,.85,.9).translate(e*.424,.06,.665),3065814),G(new fp(.046,10,8).translate(e*.462,.175,.7),0xffffff),G(new fp(.02,8,6).translate(e*.47,.06,.63),0xffffff),G(new fp(.07,10,8).scale(.3,.6,1).translate(e*.4,-.1,.72),0xffa9a0)])];n.add(new V(n6(v),p4({vertexColors:!0,rim:.1})));let y=new V(new fp(.075,16,12),new oc({color:new z(.9,2.2,2.4)}));y.position.set(0,.46,.66),n.add(y),this.pearl=y,this.w=ix(n,.36,.16,.2,1,{dark:4157336,mid:7316416,light:0xf1f6f2,tip:0xffffff,arm:0xffffff});let b=n3(9),x=new ag,S=new fp(.045,8,6);x.index=S.index,x.setAttribute(`position`,S.attributes.position),x.setAttribute(`normal`,S.attributes.normal),x.setAttribute(`aS`,new pl(new Float32Array(210).map(()=>b()),3)),x.instanceCount=70;let C=new V(x,new xp({transparent:!0,depthWrite:!1,uniforms:{...a4},vertexShader:`${o4} attribute vec3 aS; varying float vF; void main(){ float l=fract(aS.x+uTime*(.16+aS.y*.12)); float a=aS.y*6.283+l*7.+uTime*.6; float R=.35+l*.75;
      vec3 p=vec3(cos(a)*R,sin(a)*R*.8-l*.35,.5-l*3.4); vF=smoothstep(0.,.12,l)*(1.-l); vec4 m=modelViewMatrix*vec4(p+position*(.5+aS.z)*vF*1.5,1.); vF*=.55+.45*dot(normalize(normalMatrix*normal),normalize(vec3(.3,.8,.6))); gl_Position=projectionMatrix*m; }`,fragmentShader:`varying float vF; void main(){ gl_FragColor=vec4(vec3(.55,1.05,1.2),clamp(vF*1.6,0.,.9)); }`}));C.frustumCulled=!1,t.add(C),this.drops=C,t.scale.setScalar(.96),this.finish(e,.7),this.lines.push(this.pearl,C),this.blob.visible=!1,this.touch.position.y=0,this.touch.scale.setScalar(1.3)}p=K(0,3,8);look3=K(0,0,1);goal=K(0,0,0);last=K(0,3,8);roam(e,t,n,r){let i=t*.36,a=this.p,o=this.goal;this.hover=0,n?o.copy(n).y+=Math.sin(t*1.6)*.12:o.set(-3+Math.sin(i)*8,2.5+Math.sin(t*.55)*1.55+Math.sin(t*.9)*.3,6.6+Math.sin(i*2)*2.4),a.lerp(o,1-Math.exp(-e*(n?2.6:1.8)));let s=a.clone().sub(this.last).divideScalar(Math.max(e,.001));this.last.copy(a);let c=n&&a.distanceTo(o)<1.2?r.clone().sub(a).setY(0):s;c.lengthSq()>.02&&this.look3.lerp(c.normalize(),1-Math.exp(-e*4)).normalize(),this.pos.copy(a),this.yaw=Math.atan2(this.look3.x,this.look3.z),this.pose.pitch=-Math.asin(a3(this.look3.y,-1,1)),this.pose.roll=U(this.pose.roll,a3(-s.x*.02,-.3,.3),.05),this.update(e,t),this.blob.visible=!1}ground(){this.hover=1.25,this.pose.pitch=this.pose.roll=0,this.blob.visible=!0}free(){this.p.copy(this.pos).y+=this.hover+this.pose.y,this.last.copy(this.p)}animate(e,t){let n=this.pose,r=5.2+n.wing*7,i=Math.sin(t*r),a=Math.sin(t*r-.9),o=n.crouch;for(let e of this.w)e.inner.rotation.z=e.s*(.28+i*(.42+n.wing*.25)),e.outer.rotation.z=e.s*(.1+a*.5),e.inner.rotation.y=e.s*U(-.12,1.15,o),e.outer.rotation.y=e.s*o*.7;this.body.position.y=(this.hover-i*.07)/.96,this.bank=U(this.bank,this.look,1-Math.exp(-e*5)),this.body.rotation.x+=n.headP*.5-n.rear*.5,this.body.rotation.y=this.bank*.6,this.drops.position.y=this.body.position.y,this.pearl.scale.setScalar(1+Math.sin(t*3)*.12+n.glow)}},eC=e=>new z(e),tC=class extends v8{el=0;name=`鹿蜀`;h=1.95;mid=.85;neck;head;legs;tail;blink;ears;barrel;constructor(e){super(),this.stride=1.5;let t=eC(0xecd6a6),n=eC(0xfaf0d8),r=eC(4864560),i=eC(0),a=this.barrel=w8(this.body,0,.8,0);C8(a,[b8([[.62,.02,.02,.02],[.56,.02,.2,.22],[.36,0,.31,.33],[0,-.03,.31,.31],[-.36,.01,.33,.34],[-.56,.03,.22,.24],[-.64,.04,.02,.02]],(e,a,o)=>{i.copy(n).lerp(t,W(-.5,.1,a));let s=Math.sin(e*40+Math.sin(o*2)*1.4);return i.lerp(r,W(.45,.8,s)*W(-.35,.25,a)*W(.12,.2,e)*.85)},40,26)]);let o=this.neck=w8(a,0,.12,.44);C8(o,[G(r6([K(0,-.08,-.06),K(0,.2,.08),K(0,.48,.16)],[.24,.185,.17],{seg:12,rad:16}),0xecd6a6,0xfffaf0)]),C8(o,[0,1,2,3,4,5,6].flatMap(e=>[-1,0,1].map(t=>y8(K(t*.04,.02+e*.09,-.12+e*.03),K(t*.55,.3-e*.03,-.9),K(.3,1,0),.32,.085,-.16,6130290,0xb9d3a4))),S8(),0);let s=this.head=w8(o,0,.52,.16),c=eC(0xfffaf0),l=eC(0xf0cfc0);C8(s,[b8([[.56,-.1,.02,.02],[.52,-.1,.12,.1],[.36,-.06,.16,.145],[.12,.06,.255,.27],[-.1,.09,.26,.28],[-.24,.08,.02,.02]],e=>i.copy(l).lerp(c,W(.08,.3,e))),T8(.022,-.055,-.07,.53,0x9a6a60),T8(.022,.055,-.07,.53,0x9a6a60),T8(.055,-.2,-.02,.24,0xf2b8a8,.4,.8,1),T8(.055,.2,-.02,.24,0xf2b8a8,.4,.8,1)]),C8(s,[-1,0,1].map(e=>y8(K(e*.05,.31,0),K(e*.35,.15,.8),K(1,0,0),.24,.07,-.14,6130290,0xb9d3a4)),S8(),0),this.ears=[-1,1].map(e=>{let t=w8(s,e*.15,.29,-.05);return t.rotation.z=-e*.35,C8(t,[G(new rd(.075,.26,10).scale(1,1,.5).translate(0,.11,0),0xf6e4c4,0xfffaf0)]),t}),this.blink=E8(s,.2,.07,.2,.085,6265464),C8(o,[0,1,2,3,4,5].map(e=>T8(.045,Math.sin(e*1.05)*.2,.05+Math.cos(e*1.05)*.03,.05+Math.cos(e*1.05)*.2,e%2?0xf0b8c4:8824944)),x8(.1),0),this.legs=[[-.17,.32,0,!1],[.17,.32,.5,!1],[-.18,-.38,.62,!0],[.18,-.38,.12,!0]].map(([e,t,n,r])=>ex(a,e,-.18,t,.64,.085,0xf4e6c4,0xecd6a6,4864560,n,r)),this.tail=rx(a,K(0,.16,-.58),4,.19,e=>[-1,0,1].map(t=>y8(K(t*.03,0,.03),K(t*.18,-.1,-1),K(1,0,0),.34+(e===3?.14:0),.085-e*.008,0,e?0xb4533c:0xe0b48c,0xc96a4c))),this.finish(e,.8)}animate(e,t){let n=this.pose,r=W(.1,2.2,this.speed),i=W(3,7,this.speed),a=Math.sin(t*2.1)*.012;this.legs.forEach((e,a)=>{tx(e,this.phase,r,.5+i*.35),n.rear>.01&&a<2&&(e.hip.rotation.x=U(e.hip.rotation.x,-1.25+Math.sin(t*13+a*2)*.22,n.rear),e.knee.rotation.x=U(e.knee.rotation.x,1.5,n.rear)),n.rear>.01&&a>1&&(e.hip.rotation.x+=n.rear*.62)}),this.barrel.rotation.x=-n.rear*.68+n.crouch*.12+Math.sin(this.phase*12.57)*.035*r,this.barrel.position.y=.8+a-n.crouch*.16+Math.abs(Math.sin(this.phase*6.283))*.07*r+n.rear*.16,this.barrel.position.z=-n.rear*.12,this.neck.rotation.x=.1+a*3+n.headP*.6+n.rear*.35+Math.sin(this.phase*12.57+1)*.07*r,this.neck.rotation.y=this.look*.5,this.head.rotation.x=.12+n.headP*.5-Math.sin(t*1.3)*.03,this.head.rotation.y=this.look*.5,this.head.rotation.z=Math.sin(t*.6)*.05,this.ears.forEach((e,n)=>{e.rotation.x=Math.sin(t*.9+n*2)>.93?Math.sin(t*30)*.3:0}),this.tail.forEach((e,n)=>{e.rotation.x=(n?.1:-.75)+r*.32*(n?.3:1)+Math.sin(t*1.9-n*.7)*.06,e.rotation.y=Math.sin(t*2.3-n*.75)*(.18+r*.1)}),this.blink(e)}},nC=class extends v8{el=2;name=`当康`;h=1.55;mid=.65;barrel;head;legs;ears;blink;wheat;tail;constructor(e){super(),this.stride=.85;let t=eC(0xb58c62),n=eC(0xd9b98c),r=eC(0xf6e8cc),i=eC(0),a=this.barrel=w8(this.body,0,.66,0);C8(a,[b8([[.6,0,.02,.02],[.5,0,.34,.32],[.2,.02,.46,.44],[-.2,.02,.48,.45],[-.5,.02,.36,.34],[-.64,.02,.02,.02]],(e,a)=>(i.copy(r).lerp(n,W(-.6,0,a)).lerp(t,W(.25,.85,a)),i.lerp(eC(9398856),W(.86,.95,Math.sin(e*9+a*6))*W(.2,.7,a)*.6)))]);let o=this.head=w8(a,0,.1,.44);C8(o,[b8([[.56,-.09,.02,.02],[.54,-.09,.125,.11],[.4,-.08,.14,.13],[.26,-.03,.26,.24],[.06,.04,.37,.35],[-.18,.05,.3,.3],[-.3,.05,.02,.02]],(e,r)=>i.copy(eC(0xe9a994)).lerp(n,W(.14,.32,e)).lerp(t,W(.3,.9,r)*W(.3,.5,e))),T8(.026,-.05,-.08,.55,9064260,1,1.4,.5),T8(.026,.05,-.08,.55,9064260,1,1.4,.5),T8(.07,-.27,-.05,.22,0xf0a894,.4,.8,1),T8(.07,.27,-.05,.22,0xf0a894,.4,.8,1)]),C8(o,[-1,1].map(e=>G(r6([K(e*.14,-.17,.34),K(e*.23,-.13,.46),K(e*.25,.06,.5)],[.05,.042,.008],{seg:10,rad:9}),0xfff6e0)),x8(.2),.01),this.ears=[-1,1].map(e=>{let t=w8(o,e*.25,.31,.02);return C8(t,[y8(K(0,0,0),K(e*.7,.35,.35),K(0,.2,1),.34,.14,-.16,0xb58c62,0xe0b48c)],S8(),0),t}),this.blink=E8(o,.23,.1,.23,.08,0xa9793c),C8(this.wheat=w8(a,0,.42,-.02),[0,1,2,3,4].flatMap(e=>{let t=.24-e*.15,n=.34+Math.sin(e*1.3+.6)*.09,r=[G(r6([K(0,-.08,t),K(0,n*.6,t-.04),K(0,n,t-.12)],[.018,.014,.01],{seg:6,rad:5}),9412700,0xd9b45c)];for(let e=0;e<6;e++)for(let i of[-1,1])r.push(G(new fp(.036,8,6).scale(.8,1.6,.8).rotateZ(-i*.5).translate(i*.038,n*.62+e*.045,t-.05-e*.014),0xe6bd62,0xf4d98e));return r}),x8(.2),.007),this.legs=[[-.24,.3,0,!1],[.24,.3,.5,!1],[-.25,-.34,.55,!0],[.25,-.34,.05,!0]].map(([e,t,n,r])=>ex(a,e,-.24,t,.42,.115,0xd9b98c,0xc9a678,5915444,n,r)),this.tail=w8(a,0,.18,-.58),C8(this.tail,[G(r6([K(0,0,0),K(.08,.08,-.08),K(0,.16,-.12),K(-.07,.1,-.16),K(0,.05,-.2)],[.03,.028,.024,.02,.01],{seg:16,rad:7}),0xd9a988)],x8(),.008),this.finish(e,.85)}animate(e,t){let n=this.pose,r=W(.1,1.8,this.speed),i=Math.sin(t*2.6)*.014;this.legs.forEach((e,t)=>{tx(e,this.phase,r,.6),n.rear>.01&&(t<2?(e.hip.rotation.x=U(e.hip.rotation.x,-1,n.rear),e.knee.rotation.x=U(e.knee.rotation.x,1.2,n.rear)):e.hip.rotation.x+=n.rear*.55)}),this.barrel.rotation.x=-n.rear*.6+n.crouch*.16,this.barrel.rotation.z=Math.sin(this.phase*6.283)*.06*r,this.barrel.position.y=.66+i-n.crouch*.12+Math.abs(Math.sin(this.phase*6.283))*.05*r+n.rear*.1,this.head.rotation.x=.06+n.headP*.8+n.crouch*.25+Math.sin(this.phase*12.57)*.06*r,this.head.rotation.y=this.look,this.head.rotation.z=Math.sin(t*.7)*.05,this.ears.forEach((e,n)=>{let i=n?1:-1;e.rotation.z=i*(Math.sin(t*2.2+n)*.08-r*Math.abs(Math.sin(this.phase*6.283))*.4)}),this.wheat.rotation.x=Math.sin(t*1.7)*.05-r*.14,this.wheat.rotation.z=Math.sin(t*1.3)*.05,this.tail.rotation.y=Math.sin(t*9)*.3*(.4+r),this.blink(e)}},rC=class extends v8{el=1;name=`毕方`;h=2;mid=1.05;torso;neck;head;L;w;tail;blink;crest;constructor(e){super(),this.stride=1.2;let t=eC(5081748),n=eC(3500664),r=eC(0xc45a42),i=eC(0xe6efe6),a=eC(0),o=this.torso=w8(this.body,0,1.02,0);C8(o,[b8([[.42,.06,.02,.02],[.34,.05,.2,.22],[.1,0,.3,.32],[-.18,.02,.26,.27],[-.44,.1,.1,.1],[-.54,.13,.02,.02]],(e,o,s)=>(a.copy(i).lerp(t,W(-.7,-.1,o)).lerp(n,W(.4,.95,o)),a.lerp(r,W(.5,.85,Math.sin(e*24+Math.abs(Math.sin(s))*4))*W(-.5,.1,o)*W(.2,.3,e)*.9)))]),this.neck=nx(o,K(0,.12,.24),[K(0,-.08,-.06),K(0,.14,.05),K(0,.36,.08),K(0,.6,.02),K(0,.82,.03)],[.15,.12,.092,.08,.085],[0,.27,.54,.8],6264736,5081748);let s=this.head=w8(this.neck[3],0,.1,.05);C8(s,[T8(.215,0,.05,.02,5081748,1,.96,1.05),T8(.05,-.17,-.02,.1,0xe08a6c,.4,.8,1),T8(.05,.17,-.02,.1,0xe08a6c,.4,.8,1)]),C8(s,[G(new rd(.07,.46,12).scale(1,1,.8).rotateX(Math.PI/2+.1).translate(0,0,.42),0xfdf6e6)],x8(.2),.009),this.crest=w8(s,0,.22,-.02),C8(this.crest,[0,1,2,3].map(e=>y8(K(0,0,.04-e*.05),K(0,1-e*.22,-.35-e*.28),K(1,0,0),.36-e*.04,.06,-.05,0xc45a42,0xf0b070)),S8(),0),this.blink=E8(s,.145,.07,.15,.07,0xd98a3c),this.w=ix(o,.22,.14,.12,.92,{dark:3500664,mid:6265504,light:0xd8876a,tip:0xe89a5c,arm:5081748}),this.tail=rx(o,K(0,.14,-.46),3,.32,e=>[-2,-1,0,1,2].map(t=>y8(K(t*.03,0,.04),K(t*(.2-e*.04),0,-1),K(1,0,0),.5,.085-e*.014,0,[3500664,0xc45a42,0xd9764a][e],[0xc45a42,0xd9764a,0xf4c078][e]))),this.L=ex(this.body,0,.82,0,.86,.045,0xc45a42,0x9a4a3a,8010288,0,!1),C8(this.L.knee,[-1,0,1].map(e=>G(r6([K(0,-.4,0),K(e*.08,-.41,.1),K(e*.13,-.42,.2)],[.03,.026,.01],{seg:6,rad:6}),0x9a4a3a)),x8(),0),this.finish(e,.62)}animate(e,t){let n=this.pose,r=W(.1,2,this.speed),i=Math.abs(Math.sin(this.phase*3.1416*2))*.24*r,a=Math.sin(t*1.2)*.035;this.torso.position.y=1.02+i+Math.sin(t*2)*.014-n.crouch*.2,this.torso.rotation.set(-.08+n.crouch*.3-n.rear*.45+r*.18,0,a),this.L.hip.position.y=.82+i*.8;let o=a3(n.y*1.2+i*3,0,1);this.L.hip.rotation.x=-n.crouch*.5+o*.55,this.L.knee.rotation.x=n.crouch*.95+o*.5,this.L.hip.rotation.z=-a*.6;let s=Math.sin(t*1.4);this.neck.forEach((e,t)=>{e.rotation.x=[-.1,.08,.1,-.06][t]+s*.035*(t-1)+n.headP*.4+r*Math.sin(this.phase*12.57)*.1*(t-1),e.rotation.y=this.look*.22}),this.head.rotation.x=.1-n.headP*.4+n.rear*.3-this.torso.rotation.x*.5,this.head.rotation.y=this.look*.4,this.head.rotation.z=Math.sin(t*.8)>.86?.22:0;let c=a3(n.wing+o*.8,0,1),l=Math.sin(t*(7+n.wing*4))*c,u=Math.sin(t*(7+n.wing*4)-.9)*c;for(let e of this.w)e.inner.rotation.z=e.s*U(-.95,.32+l*.6,c),e.inner.rotation.y=e.s*U(1.05,-.1,c),e.inner.rotation.x=U(.25,0,c),e.outer.rotation.z=e.s*U(-.2,.1+u*.55,c),e.outer.rotation.y=e.s*U(.75,0,c);this.tail.forEach((e,n)=>{e.rotation.x=-.18+n*.1+Math.sin(t*1.5-n*.6)*.05+o*.15,e.rotation.y=Math.sin(t*1.1-n*.5)*.08}),this.crest.rotation.x=Math.sin(t*2)*.06-n.rear*.4,this.blink(e)}},iC=class extends v8{el=2;name=`饕餮`;h=3.7;mid=1.6;torso;skull;jaw;arms;legs;tail;blink;glowM=[];mane;maw;constructor(e){super(),this.stride=2.2;let t=e=>a6(1024,512,t=>{if(t.fillStyle=e?`#000`:`#6f7f6c`,t.fillRect(0,0,1024,512),!e)for(let e=0;e<260;e++)t.fillStyle=`rgba(${e%3?`60,84,78`:`150,142,104`},.13)`,t.beginPath(),t.arc(e*197%1024,e*131%512,12+e%7*9,0,7),t.fill();t.strokeStyle=e?`#ffb85a`:`#c9ab6a`,t.lineWidth=7,t.lineCap=`square`;let n=(e,n,r,i)=>{t.beginPath();let a=r,o=e-i*r,s=n-r;t.moveTo(o,s);let c=[[i,0],[0,1],[-i,0],[0,-1]];for(let e=0;e<7;e++){let n=e<1?a*2:(a-=e%2?0:r*.36)*2;o+=c[e%4][0]*n,s+=c[e%4][1]*n,t.lineTo(o,s)}t.stroke()};for(let e=0;e<16;e++)n(32+e*64,250,20,e%2?1:-1),e%2&&n(32+e*64,130,28,e%4==1?1:-1);t.beginPath(),t.moveTo(0,292),t.lineTo(1024,292),t.moveTo(0,208),t.lineTo(1024,208),t.stroke()}),n=function(e,t){return e.wrapS=t.wrapS=cd,p4({map:e,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.12,rim:.4})}(t(!1),t(!0));this.glowM.push(n);let r=this.torso=w8(this.body,0,1.5,0),i=eC(0),a=eC(6714730),o=eC(4609616),s=eC(0xb0a684);C8(r,[b8([[.5,0,.7,.72],[.1,.05,1.05,1],[-.6,0,1.02,.95],[-1.15,-.12,.62,.6],[-1.42,-.16,.02,.02]],(e,t)=>i.copy(s).lerp(a,W(-.75,-.2,t)).lerp(o,W(.4,.95,t)))],x8(),.024);let c=this.skull=w8(r,0,.18,.1),l=new V(new fp(1.16,48,22,0,6.2832,0,Math.PI*.53).scale(1.05,.9,1).translate(0,0,.42),n);l.rotation.y=0,c.add(l),C8(c,[new pp(1.15,.11,10,44,Math.PI).rotateX(Math.PI/2).scale(1.05,1,1).translate(0,-.08,.42)].map(e=>G(e,5596508)),x8(),.02);let u=this.jaw=w8(r,0,0,-.1);C8(u,[G(new fp(1.1,44,16,0,6.2832,Math.PI*.5,Math.PI*.34).scale(1.05,.8,1).translate(0,0,.62),0xa39a7a,6714730),G(new pp(1.1,.1,10,44,Math.PI).rotateX(Math.PI/2).scale(1.05,1,1).translate(0,0,.62),5596508)],p4({vertexColors:!0,side:2}),.02);let d=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)r.fill(t(n.getX(e),n.getY(e),n.getZ(e)),e*3,e*3+3);return e.setAttribute(`color`,new fo(r,3))};this.maw=new oc({color:2887698,vertexColors:!0});let f=new V(d(new fp(1.02,40,28).scale(1.02,.72,.98).translate(0,.05,.42),(e,t)=>.22+1*W(.15,.95,Math.hypot(e,(t-.05)*1.4))),this.maw);r.add(f);let p=new oc({vertexColors:!0,side:1});p.color=this.maw.color;let m=new V(d(new fp(1.12,40,20,0,6.2832,0,Math.PI*.52).scale(1.05,.9,1).translate(0,0,.42),(e,t,n)=>.35+1.15*W(-.3,1.45,n)),p);c.add(m),C8(u,[T8(.5,0,-.2,.95,0xa5564c,.9,.3,1.3)],x8(.15),0);let h=(e,t,n,r,i)=>Array.from({length:e},(a,o)=>{let s=-1.35+o/(e-1)*2.7,c=Math.abs(Math.abs(s)-.62)<.16,l=c?.52:.24+.05*Math.sin(o*2.7);return G(new rd(c?.115:.085,l,9).rotateX(r?Math.PI:0).translate(Math.sin(s)*t*1.05,n+(r?-l/2:l/2),Math.cos(s)*t+i),0xf4ead0,0xfffbef)});C8(c,h(13,1.12,-.08,!0,.42),x8(.2),.012),C8(u,h(11,1.03,.03,!1,.62),x8(.2),.012),C8(c,[-1,1].map(e=>{let t=[];for(let n=0;n<=12;n++){let r=-.5+n*.42,i=.62-n*.031;t.push(K(e*(.72+n*.052),.78+Math.sin(r)*i+.25,-.1-Math.cos(r)*i+.38))}return G(r6(t,[.24,.22,.19,.15,.1,.02],{seg:34,rad:12}),9075288,0xe0cfa2)}),x8(),.02),this.blink=E8(c,.52,.52,1.2,.2,0xf0a83c,.35),C8(c,[-1,1].map(e=>G(r6([K(e*.24,.6,1.4),K(e*.5,.82,1.32),K(e*.86,.86,1)],[.05,.13,.04],{seg:10,rad:8}),4601902)),x8(.1),.01),C8(c,[T8(.16,0,.36,1.52,5596508,1.5,.8,.8),T8(.05,-.1,.34,1.62,2761760),T8(.05,.1,.34,1.62,2761760)],x8(),.012),this.mane=w8(c,0,.55,-.35),C8(this.mane,Array.from({length:26},(e,t)=>{let n=-1.5+t/25*3,r=.75+t%3*.18;return y8(K(Math.sin(n)*.95,Math.cos(n)*.42-.1,.15-t%2*.2),K(Math.sin(n)*.8,Math.cos(n)*.7+.15,-1),K(Math.cos(n),-Math.sin(n),0),r,.17,-.12,5913136,0xb0694a)}),S8(),0),this.arms=[-1,1].map(e=>{let t=w8(r,e*1.02,.05,.42),n=w8(t,e*.3,-.72,.12);C8(t,[G(r6([K(0,.12,0),K(e*.22,-.3,.02),K(e*.3,-.74,.12)],[.42,.36,.28],{seg:12,rad:14}),6714730,5596508),T8(.44,0,.1,0,6714730,1,.9,1),T8(.29,e*.3,-.72,.12,5596508)],x8(),.02),C8(n,[G(r6([K(0,0,0),K(-e*.02,-.35,.1),K(-e*.04,-.66,.18)],[.28,.3,.26],{seg:10,rad:14}),5596508,6714730),G(new pp(.29,.06,8,22).rotateX(Math.PI/2).translate(-e*.03,-.42,.12),0xc9ab6a),T8(.33,-e*.04,-.72,.26,5596508,1,.55,1.15),...[-1.5,-.5,.5,1.5].map(t=>G(new rd(.075,.34,8).rotateX(Math.PI/2+.35).translate(-e*.04+t*.15,-.8,.68-Math.abs(t)*.05),0xf0e2bc))],x8(),.018);let i=p4({color:0xffb040,emissive:0xff8a20,emissiveIntensity:.8});this.glowM.push(i);let a=w8(t,e*.1,-.52,.46);return C8(a,[T8(.13,0,0,0,0xffffff,1.5,.9,.6)],i,.014),C8(a,[T8(.055,0,0,.07,1840144,.6,1.5,.5)],x8(0),0),{sh:t,el:n,s:e}}),this.legs=[[-.62,.3],[.62,.8]].map(([e,t])=>ex(r,e,-.55,-.72,.98,.27,5596508,6714730,3814960,t,!0)),this.tail=rx(r,K(0,-.1,-1.32),4,.3,e=>[G(r6([K(0,0,.05),K(0,0,-.16),K(0,0,-.34)],[.2-e*.045,.18-e*.045,.155-e*.045],{seg:6,rad:10}),5596508),...e===3?[-1,0,1].map(e=>y8(K(0,0,-.2),K(e*.5,.1,-1),K(1,0,0),.6,.13,0,5913136,0xb0694a)):[]],p4({vertexColors:!0,side:2}),.016),this.finish(e,2.1),this.lines.push(f,m)}animate(e,t){let n=this.pose,r=W(.1,2.5,this.speed),i=Math.sin(t*1.5),a=a3(.1+i*.035+n.jaw,0,1.2);this.torso.position.y=1.5+i*.035-n.crouch*.38+Math.abs(Math.sin(this.phase*6.283))*.1*r+n.rear*.3,this.torso.rotation.set(-n.rear*.42+n.crouch*.12,this.look*.25,Math.sin(t*.75)*.025+Math.sin(this.phase*6.283)*.06*r),this.torso.scale.set(1+i*.012,1-i*.01,1+i*.012),this.skull.rotation.x=-a*.34+n.headP,this.skull.rotation.z=Math.sin(t*.55)*.035,this.jaw.rotation.x=a*.62,this.jaw.position.y=-a*.16;for(let e of this.arms){let a=Math.sin((this.phase+(e.s>0?.5:0))*6.283)*.5*r;e.sh.rotation.x=a-n.rear*1.7-n.crouch*.1+Math.sin(t*1.5+e.s)*.03,e.sh.rotation.z=e.s*(n.rear*.5+.05+i*.02),e.el.rotation.x=-.25-n.rear*.5+n.crouch*.35-Math.max(0,a)*.6}this.legs.forEach(e=>{tx(e,this.phase,r,.4),e.hip.rotation.x+=n.rear*.42-n.crouch*.5,e.knee.rotation.x+=n.crouch*.9}),this.tail.forEach((e,n)=>{e.rotation.x=(n?.12:-.35)+Math.sin(t*1.4-n*.7)*.07,e.rotation.y=Math.sin(t*1.2-n*.8)*.2}),this.mane.rotation.x=Math.sin(t*1.5)*.03-a*.15,this.glowM.forEach((e,r)=>{e.emissiveIntensity=(r?.7:.1)+n.glow*(1.6+Math.sin(t*11)*.35)}),this.maw.color.setRGB(.045+n.jaw*.07+n.glow*.05,.012+n.jaw*.012+n.glow*.016,.014),this.blink(e)}},{ALTAR:aC,GLADE:oC,MEADOW:sC,groundH:cC,terrainH:lC,walkable:uC}=c3,dC=e=>document.getElementById(e);(function(){let e={"--fr-gold":r5(`#c9a567`,`#e6cf9a`),"--fr-ink":r5(`#6b5233`,`#a88a58`),"--fr-thin":r5(`#a88a58`,`rgba(168,138,88,.55)`,!1),"--fr-pale":r5(`#ecd9a8`,`#c9a567`,!1),"--ruyi":i5(`#a07c45`),"--ruyi-gold":i5(`#e0c48a`),"--cloud":a5(`#a88a58`),"--cloud-gold":a5(`#c9a567`),"--md-lac":o5(`#d3b479`,`#5a3b2a`,`#22150f`),"--md-red":o5(`#ecd29a`,`#b8402f`,`#701c13`),"--md-jade":o5(`#ecd9a8`,`#7fae98`,`#2f5c4c`),"--md-gold":o5(`#fff0c4`,`#dcae58`,`#8a5a1e`),"--moon":s5(`#8a6a3c`),"--moon-gold":s5(`#dcc08a`),"--rod":t5(160,24,`<defs><linearGradient id="w" x2="0" y2="1"><stop offset="0" stop-color="#7d5638"/><stop offset=".35" stop-color="#5b3a25"/><stop offset="1" stop-color="#2c1a12"/></linearGradient><linearGradient id="k" x2="0" y2="1"><stop offset="0" stop-color="#ecd9a8"/><stop offset=".5" stop-color="#b08d57"/><stop offset="1" stop-color="#6b4e2a"/></linearGradient></defs><rect x="14" y="5" width="132" height="14" fill="url(#w)"/><g fill="url(#k)"><path d="M1 6q5-3 9-3v18q-4 0-9-3z"/><rect x="10" y="2" width="5" height="20" rx="1.5"/><path d="M159 6q-5-3-9-3v18q4 0 9-3z"/><rect x="145" y="2" width="5" height="20" rx="1.5"/></g>`),"--stroke":c5(`rgba(28,22,18,.8)`),"--stroke-red":c5(`rgba(130,34,24,.9)`),"--tassel":t5(24,70,`<g stroke="#a5382a" fill="none" stroke-width="1.4"><path d="M12 0v14"/>${[6,8,10,12,14,16,18].map(e=>`<path d="M${12+(e-12)*.5} 26Q${e} 44 ${e+(e-12)*.25} 68"/>`).join(``)}</g><circle cx="12" cy="17" r="4.4" fill="#7fae98" stroke="#dcc58e"/><rect x="8" y="22" width="8" height="5" rx="1.5" fill="#dcc58e"/>`),"--hills":t5(120,120,`<defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#dfe3d2"/><stop offset="1" stop-color="#f1e7cd"/></linearGradient></defs><rect width="120" height="120" fill="url(#s)"/><circle cx="86" cy="30" r="11" fill="#c9674a" opacity=".5"/><path d="M0 74q12-26 24-18t16-18q10-10 20 12t24-6 36 26v50H0z" fill="#8fa79d" opacity=".45"/><path d="M0 92q20-20 40-10t36-8 44 14v32H0z" fill="#6d8a80" opacity=".5"/>`),"--paper":l5(`#efe4c8`,`#8a6a3c`,11),"--slip":l5(`#f6eed9`,`#a08455`,29),"--lac":function(){let e=document.createElement(`canvas`);e.width=e.height=360;let t=e.getContext(`2d`),n=77,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;t.fillStyle=`#2b1d16`,t.fillRect(0,0,360,360);for(let e=0;e<190;e++){let n=r()*360,i=1+r()*4,a=Math.floor(1+r()*3)*(6.2832/360),o=r()*6.28;t.globalAlpha=.05+r()*.12,t.strokeStyle=e%3?`#150c08`:`#6a4227`,t.lineWidth=.5+r()*1.4,t.beginPath();for(let e=0;e<=360;e+=12)t.lineTo(e,n+Math.sin(e*a+o)*i);t.stroke()}return t.globalAlpha=1,`url(${e.toDataURL(`image/webp`,.9)})`}()};for(let[t,n]of Object.entries(e))document.documentElement.style.setProperty(t,n)})(),await Promise.all([document.fonts.load(`40px "Yuling Brush"`,`木火土金水敕令`),document.fonts.load(`20px "Yuling Kai"`,`招摇`)]).catch(()=>{});var fC=(()=>{try{return localStorage}catch{return null}})(),pC=function(e){let t=C6(),n;try{n=JSON.parse(e?.getItem(nb)??`null`)}catch{return t}if(!n||typeof n!=`object`||n.v!==1)return t;let r=[`lushu`,`wenyao`,`bifang`,`dangkang`],i=(e,t)=>Array.isArray(e)?[...new Set(e)].filter(e=>t.includes(e)):[],a=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,Math.floor(e))):t;t.lv=a(n.lv,1,10),t.xp=a(n.xp,0,w6(t.lv)-1),t.owned=[...new Set([...t.owned,...i(n.owned,r)])];let o=i(n.team,t.owned);o.length===3&&(t.team=o),t.marks=i(n.marks,r);for(let e of t.marks){let r=n.mods?.[e];(r===0||r===1)&&(t.mods[e]=r)}for(let e of i(n.arts,S6.flatMap(e=>e.list.map(e=>e.id))))E6(t,e);if(n.wins&&typeof n.wins==`object`)for(let e of[...r,`taotie`]){let r=a(n.wins[e],0,9999);r&&(t.wins[e]=r)}return t.night=n.night===!0,t.mute=n.mute===!0,t.fast=n.fast===!0,t}(fC),mC=dC(`view`),hC=new T3(mC),{scene:gC,camera:_C}=hC;{let e=gC,t=new up(170,170,300,300).rotateX(-Math.PI/2),n=t.attributes.position,r=new Float32Array(n.count*3),i=new z;for(let e=0;e<n.count;e++){let t=n.getX(e),a=n.getZ(e),o=y3(t,a);n.setY(e,o),x5(t,a,i),i.lerp(y5,(1-W(.9,1.9,f3(t,a)+o3(t,0,a)*.7))*.85),i.lerp(b5,1-W(.12,.62,o)),o<0&&i.lerp(new z(6263692),W(0,-1.4,o)*.8),i.toArray(r,e*3)}t.setAttribute(`color`,new fo(r,3)),t.computeVertexNormals();let a=new V(t,l4(new em({vertexColors:!0}),{key:`terrain`,fPars:s4,fColor:`
      vec3 wn=normalize(vWN);
      float gn=vn2(vWP.xz*1.7)*.6+vn2(vWP.xz*6.)*.4;
      diffuseColor.rgb*=.78+gn*.5;
      float steep=smoothstep(.80,.62,wn.y+(vn2(vWP.xz*.8)-.5)*.18)*step(.3,vWP.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,rockCol(vWP,wn,-.15),steep);`}));a.receiveShadow=!0,e.add(a)}var vC=function(e){let t=new xp({side:1,depthWrite:!1,uniforms:{...a4},vertexShader:`varying vec3 vD; void main(){ vD=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww; }`,fragmentShader:`
      ${o4}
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
      }`}),n=new V(new fp(10,48,32),t);n.renderOrder=100,n.frustumCulled=!1,e.add(n);let r=a6(256,128,e=>{let t=n3(3);for(let n=0;n<26;n++){let n=50+t()*156,r=64+(t()-.5)*34,i=18+t()*30*(1-Math.abs(n-128)/150),a=e.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`rgba(255,255,255,.26)`),a.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=a,e.fillRect(0,0,256,128)}}),i=n3(12),a=[];for(let t=0;t<30;t++){let t=new Es(new fs({map:r,transparent:!0,depthWrite:!1,opacity:.5+i()*.35,fog:!1})),n=-Math.PI/2+(i()-.5)*3.5,o=52+i()*48;t.position.set(Math.cos(n)*o,7+i()*15,Math.sin(n)*o-4);let s=30+i()*34;t.scale.set(s,s*.3,1),t.userData={x:t.position.x,v:.25+i()*.5,ph:i()*9,o:t.material.opacity},e.add(t),a.push(t)}return(e,t)=>{for(let n of a)n.position.x=n.userData.x+Math.sin(e*.04*n.userData.v+n.userData.ph)*9,n.material.color.setRGB(.93-t*.78,1-t*.76,1-t*.62),n.material.opacity=n.userData.o*(1-t*.45)*(1-a4.uMist.value)}}(gC),yC=function(e){e.add(function(){let e=new Si,t=[],n=[],r=_3.y,i=(e,t,n)=>K(Math.cos(e/6*6.2832+.26)*t,n,Math.sin(e/6*6.2832+.26)*t);t.push(G(new nd(_3.r-.12,_3.r+.1,3,6,1).rotateY(-.26+Math.PI/2).translate(0,r-1.62,0),a7,i7)),t.push(G(new nd(_3.r+.06,_3.r+.06,.14,6).rotateY(-.26+Math.PI/2).translate(0,r-.07,0),0xd2cdbb));for(let e=0;e<6;e++){let a=i(e,3,r),o=i(e+1,3,r),s=a.clone().add(o).multiplyScalar(.5),c=a.distanceTo(o),l=-Math.atan2(o.z-a.z,o.x-a.x);t.push(G(new nd(.15,.17,3.1,14).translate(a.x,r+1.6,a.z),n7)),t.push(G(new nd(.24,.29,.18,14).translate(a.x,r+.09,a.z),i7)),n.push(i6(c,.3,.16,0,0,0).rotateY(l).translate(s.x,r+3,s.z)),t.push(G(i6(c,.07,.1).rotateY(l).translate(s.x,r+2.45,s.z),7615787));for(let e=1;e<9;e++){let n=a.clone().lerp(o,e/9);t.push(G(i6(.035,.4,.05).rotateY(l).translate(n.x,r+2.65,n.z),7615787))}for(let[e,n]of[[a,1],[o,-1]])t.push(G(i6(.42,.13,.07).translate(n*.32,0,0).rotateY(l).translate(e.x,r+2.36,e.z),2067050));if(e!==5){t.push(G(i6(c-.3,.08,.42).rotateY(l).translate(s.x,r+.5,s.z),r7),G(i6(c-.3,.07,.07).rotateY(l).translate(s.x*1.07,r+.98,s.z*1.07),n7));for(let e=1;e<10;e++){let n=a.clone().lerp(o,e/10);t.push(G(i6(.04,.95,.04).rotateY(l).translate(n.x*1.05,r+.5,n.z*1.05),n7))}}}t.push(G(new nd(.62,.55,.12,20).translate(0,r+.72,0),0xc9c5b6),G(new nd(.2,.28,.66,12).translate(0,r+.33,0),a7));for(let e=0;e<4;e++)t.push(G(new nd(.22,.2,.42,12).translate(Math.cos(e*1.57)*1.15,r+.21,Math.sin(e*1.57)*1.15),i7));e.add(y7(t),y7(n,b7));let a=Array.from({length:6},(e,t)=>i(t,4.35,r+3.05));e.add(d7(a,Array.from({length:6},()=>K(0,r+5.75,0)),.85,1.6));let o=new V(new lp([[0,.95],[.05,.8],[.17,.62],[.2,.5],[.1,.36],[.24,.24],[.3,.12],[.22,0],[.34,-.2]].map(([e,t])=>new L(e,t)),18),new Tp({color:o7,shininess:60,specular:0xffe0a0}));o.position.y=r+5.75,o.castShadow=!0,e.add(o);for(let t=0;t<6;t++){let n=i(t,4.05,r+3.36);e.add(v7(n.x,n.y,n.z,.95))}e.position.set(_3.x,0,_3.z);for(let e=0;e<6;e++){let t=i(e,3,0);S3.push({x:_3.x+t.x,z:_3.z+t.z,r:.2})}return S3.push({x:_3.x,z:_3.z,r:.6}),e}(),function(){let e=[];for(let t=v3.x0+.1,n=0;t<v3.x1;t+=.27,n++)e.push(G(i6(.24,.09,v3.half*2,t,v3.y-.05,v3.z),n%3?8016182:9265731));for(let t=v3.x0+.4;t<v3.x1;t+=1.8)for(let n of[-1,1]){let r=v3.z+n*(v3.half-.05);e.push(G(new nd(.08,.09,3.6,8).translate(t,v3.y-1,r),4861214),G(new fp(.1,8,6).translate(t,v3.y+.85,r),o7)),t+1.8<v3.x1&&e.push(G(r6([K(t,v3.y+.7,r),K(t+.9,v3.y+.5,r),K(t+1.8,v3.y+.7,r)],[.03,.03],{seg:8,rad:5}),0xc8a468))}return y7(e)}(),function(){let{x:e,z:t,half:n,w:r}=g3,i=[],a=new tf,o=n+.4;a.moveTo(-o,-1.6);for(let e=0;e<=26;e++){let n=-o+e/26*2*o;a.lineTo(n,b3(t+n)-.02)}a.lineTo(o,-1.6),a.lineTo(3.3,-1.6);for(let e=0;e<=20;e++){let t=e/20*Math.PI;a.lineTo(Math.cos(t)*3.1,-.9+Math.sin(t)*3)}a.lineTo(-3.3,-1.6),i.push(G(new op(a,{depth:r*2,bevelEnabled:!1,curveSegments:1}).translate(0,0,-r).rotateY(-Math.PI/2),9407874,0xc0bcac));for(let e=0;e<17;e++){let t=(e+.5)/17*Math.PI;for(let n of[-1,1])i.push(G(new ed(.1,.36,.52).rotateX(Math.PI/2-t).translate(n*(r+.03),-.9+Math.sin(t)*3.22,Math.cos(t)*3.28),e%2?0xcac6b6:0xb3af9f))}for(let e=0;e<26;e++){let n=-o+(e+.5)/26*2*o;i.push(G(i6(r*2-.12,.1,2*o/26-.035,0,b3(t+n),n),e%2?0xc4bfad:0xaeaa9b))}for(let a of[-1,1]){let o=a*(r-.08);for(let r=0;r<=8;r++){let a=-n+r/8*2*n,s=b3(t+a);if(i.push(G(i6(.2,.95,.2,o,s+.46,a),0xcfcbba),G(new fp(.13,10,8).scale(1,1.25,1).translate(o,s+1.06,a),0xddd8c6)),r<8){let e=-n+(r+1)/8*2*n,c=b3(t+e),l=Math.hypot(e-a,c-s),u=Math.atan2(c-s,e-a);for(let[t,n]of[[.72,.12],[.36,.34]])i.push(G(new ed(.1,n,l).rotateX(-u).translate(o,(s+c)/2+t,(a+e)/2),t>.5?0xd6d1bf:0xaeb0a2))}S3.push({x:e+o,z:t+a,r:.12}),S3.push({x:e+o,z:t+a+.75,r:.12})}}let s=y7(i);return s.position.set(e,0,t),s}(),function(){let e=new Si,t=[],n=[];for(let[e,n]of[[-2.3,5],[2.3,5],[-4.3,3.7],[4.3,3.7]]){t.push(G(new nd(.21,.24,n,16).translate(e,n/2,0),n7),G(i6(.72,.62,.95,e,.2,0),a7,i7));for(let n of[-1,1])t.push(G(new nd(.3,.3,.2,18).rotateZ(Math.PI/2).translate(e,.75,n*.4),0xc7c3b3));S3.push({x:5+e,z:-5,r:.45})}n.push(i6(5.2,.42,.3,0,4.6,0),i6(4.7,.3,.24,0,3.75,0));for(let e of[-1,1])n.push(i6(2.3,.34,.26,e*3.3,3.35,0));for(let e of[-1,1])for(let n=0;n<5;n++)t.push(G(i6(.3,.12,.46,e*(2.3+.35*(n+1)),3.6,0),n%2?2067050:1732492));for(let e=0;e<9;e++)t.push(G(i6(.32,.16,.56,-2.2+e*.55,4.92,0),e%2?2067050:1732492));for(let e of[-1,1])t.push(G(i6(.5,.16,.1,e*1.85,3.52,0),2067050));e.add(y7(t),y7(n,b7));let r=(t,n,r,i,a,o)=>{let s=[K(a-t,r,n),K(a+t,r,n),K(a+t,r,-n),K(a-t,r,-n)],c=t-n*.75,l=[K(a-c,r+i,0),K(a+c,r+i,0),K(a+c,r+i,0),K(a-c,r+i,0)];e.add(d7(s,l,o,1.4)),e.add(y7([G(r6([K(a-c-.25,r+i+.22,0),K(a-c*.6,r+i+.06,0),K(a+c*.6,r+i+.06,0),K(a+c+.25,r+i+.22,0)],[.11,.11],{seg:20,rad:8}),4614508,o7)]))};r(3.2,1.15,5,.95,0,.55),r(1.55,.9,3.68,.7,-3.55,.4),r(1.55,.9,3.68,.7,3.55,.4);let i=a6(512,192,e=>{e.fillStyle=`#d8a43a`,e.fillRect(0,0,512,192),e.fillStyle=`#0c3b4e`,e.fillRect(14,14,484,164),e.fillStyle=`#ffe7a6`,e.font=`bold 128px "Yuling Brush","LXGW WenKai","STKaiti","KaiTi",serif`,e.textAlign=`center`,e.textBaseline=`middle`,`山摇招`.split(``).forEach((t,n)=>e.fillText(t,106+n*150,102))}),a=new V(new ed(1.9,.68,.12),[0,0,0,0,1,1].map(e=>new em(e?{map:i}:{color:o7})));return a.position.set(0,4.18,.22),a.rotation.x=.1,e.add(a),e.add(v7(-1.35,3.62,0,1.15),v7(1.35,3.62,0,1.15),v7(-3.3,3.2,0,.95),v7(3.3,3.2,0,.95)),e.position.set(5,y3(5,-5)-.05,-5),e}(),function(){let e=[];for(let t=0;t<14;t++){let n=-10.7-t*.48,r=7.2+(-n-11)/6*.3,i=Math.max(y3(r,n),y3(r,n-.24));e.push(G(i6(3.3,.6,.56,r,i-.24,n,.03),t%2?0xb6b2a2:0xc6c2b1));for(let t of[-1,1])e.push(G(i6(.34,.72,.52,r+t*1.8,i-.14,n),0x98968a))}return y7(e)}(),function(){let e=new Si,t=a6(1024,1024,e=>{e.fillStyle=`#a9a797`,e.fillRect(0,0,1024,1024),e.translate(512,512),e.strokeStyle=`#77766b`,e.lineWidth=5;for(let t of[500,410,300,175])e.beginPath(),e.arc(0,0,t,0,7),e.stroke();for(let t=0;t<24;t++)e.save(),e.rotate(t/24*6.2832),e.beginPath(),e.moveTo(0,410),e.lineTo(0,500),e.stroke(),e.restore();e.fillStyle=`#2b5f63`,[`101`,`000`,`110`,`111`,`010`,`001`,`100`,`011`].forEach((t,n)=>{e.save(),e.rotate(n/8*6.2832),t.split(``).forEach((t,n)=>{let r=316+n*30;t===`1`?e.fillRect(-55,r,110,17):(e.fillRect(-55,r,46,17),e.fillRect(9,r,46,17))}),e.restore()}),e.fillStyle=`#e9e6d6`,e.beginPath(),e.arc(0,0,165,0,7),e.fill(),e.fillStyle=`#25474c`,e.beginPath(),e.arc(0,0,165,Math.PI/2,-Math.PI/2),e.arc(0,-82.5,82.5,-Math.PI/2,Math.PI/2),e.arc(0,82.5,82.5,-Math.PI/2,Math.PI/2,!0),e.fill(),e.fillStyle=`#e9e6d6`,e.beginPath(),e.arc(0,-82.5,24,0,7),e.fill(),e.fillStyle=`#25474c`,e.beginPath(),e.arc(0,82.5,24,0,7),e.fill()}),n=new V(new td(p3.r-.1,56).rotateX(-Math.PI/2),new em({map:t}));n.position.y=4.37,n.receiveShadow=!0,e.add(n,y7([G(new nd(p3.r-.1,p3.r+.12,.8,56).translate(0,3.95,0),9407872,0xbdb9a8)]));let r=[];for(let e=0;e<6;e++){let t=e/6*6.2832,n=Math.cos(t)*6.9,i=Math.sin(t)*6.9;r.push(G(i6(.5,1.7,.34,n,5.15,i,-t),8355960,0xc1bfae),G(i6(.66,.16,.5,n,6.03,i,-t),0xa3a294)),S3.push({x:p3.x+n,z:p3.z+i,r:.35})}return e.add(y7(r)),e.position.set(p3.x,0,p3.z),e}(),function(){let e=new Si,t=[];for(let[n,r,i]of[[.6,23.5,1],[6.2,17.6,-1],[1.7,1.2,1],[9.1,-8.6,-1],[4.3,-19.4,1]]){let a=y3(n,r);t.push(G(new nd(.06,.085,2.9,8).translate(n,a+1.4,r),r7),G(i6(.36,.26,.36,n,a+.08,r),a7),G(r6([K(n-i*.15,a+2.62,r),K(n+i*.3,a+2.86,r),K(n+i*.72,a+2.72,r)],[.045,.035],{seg:8,rad:6}),r7),G(new fp(.1,8,6).translate(n,a+2.9,r),o7)),e.add(v7(n+i*.62,a+2.76,r,1.1)),S3.push({x:n,z:r,r:.15})}return e.add(y7(t)),e}());let t=[[_3.x,3.6,_3.z,15],[5,4.2,-4,12],[1.2,3.2,23.3,9],[5.6,3.2,17.4,9],[2.3,3.2,1.2,9],[8.6,4.6,-8.8,9],[4.9,6.6,-19.4,11]].map(([e,t,n,r])=>({p:K(e,t,n),d:r})),n=[0,1].map(()=>{let t=new eg(0xffb36a,0,12,1.5);return e.add(t),t}),r=new V(new up(9,9).rotateX(-Math.PI/2),l4(new oc({transparent:!0,depthWrite:!1,blending:2,color:0xff9a3c}),{key:`refl`,fColor:`float rr=length(vWP.xz-vec2(-11.,3.5)); diffuseColor.a=uNight*.34*smoothstep(4.4,.5,rr)*(.55+.45*vn2(vWP.xz*vec2(1.2,4.)+vec2(0.,uTime*.7)));`}));r.position.set(-11,.04,3.5),e.add(r);let i=K(0,0,0);return(e,r,a)=>{_7.forEach((t,n)=>{t.rotation.z=Math.sin(e*1.3+n*1.7)*.06,t.rotation.x=Math.cos(e*1.1+n)*.04}),p7.color.setRGB(.66+r*1.1,.16+r*.68,.1+r*.24);let o=t.map(e=>({s:e,d:e.p.distanceToSquared(a4.uPlayer.value)})).sort((e,t)=>e.d-t.d);n.forEach((t,n)=>{let i=o[n].s,a=t.position.distanceToSquared(i.p)>.01,s=r*(7+Math.sin(e*5+n*2)*.35);t.intensity=a?t.intensity*.8:t.intensity+(s-t.intensity)*.12,a&&t.intensity<.05&&(t.position.copy(i.p),t.distance=i.d)}),_7.forEach(e=>{let t=e.userData;e.getWorldPosition(i);let n=Math.hypot(i.x-a4.uPlayer.value.x,i.z-a4.uPlayer.value.z);t.v=(t.v??0)*.965-(t.a??0)*.05+(n<1.6?a*.0022*(1.6-n):0),t.a=(t.a??0)+t.v,e.rotation.x+=t.a})}}(gC);(function(e,t){let n=n3(404),r=d4(new em({vertexColors:!0})),i=new Map,a=[],o=(e,t,r,o,s=y3(t,r),c=!0,l=!c||Math.hypot(t,r)>47)=>{let u=`${e}:${Math.floor(n()*(e===`bush`||e===`azalea`?2:3))}:${+!!l}`;i.has(u)||i.set(u,[]),i.get(u).push(new yr().compose(K(t,s-.05,r),new Cn().setFromAxisAngle(K(0,1,0),n()*6.283),K(o,o*(.92+n()*.2),o))),c&&(a.push([t,r,o]),e!==`bush`&&e!==`azalea`&&S3.push({x:t,z:r,r:.42*o}))};[[`peach`,8,3.4,1],[`peach`,-4.5,-9.8,1.15],[`peach`,-19.5,-9.5,1.3],[`peach`,-10.5,21,1.2],[`peach`,24.5,18.5,1.2],[`round`,26,-10,1.3],[`round`,-20,17,1.3],[`pine`,16.5,-17.5,1.15],[`pine`,-3.5,-19,1.2],[`pine`,-25,-15,1.3],[`maple`,27,5,1.2]].forEach(([e,t,n,r])=>o(e,t,n,r));let s=(e,t,n)=>y3(e,t)>.7&&f3(e,t)>3.2+n*.4&&Math.hypot(e-p3.x,t-p3.z)>p3.r+3.5&&Math.hypot(e-m3.x,t-m3.z)>m3.r+2&&Math.hypot(e-h3.x,t-h3.z)>h3.r+2&&Math.hypot(e-_3.x,t-_3.z)>_3.r+2&&Math.abs(t-l3(e))-u3(e)>.8&&!a.some(([r,i,a])=>Math.hypot(r-e,i-t)<n*(.6+.4*a));for(let e=0;e<900;e++){let e=n()*6.283,t=13+Math.sqrt(n())*46,r=Math.cos(e)*t,i=Math.sin(e)*t*.95-2;if(i>8&&Math.abs(r-7)<16||t<26||!s(r,i,t<38?7.2:5))continue;let a=o3(r*.07,6,i*.07);o(a>.66?`peach`:a<.17?`maple`:i<-16&&n()<.6?`pine`:`round`,r,i,.95+n()*.6)}for(let e=0;e<150;e++){let e=n()*6.283,t=9+Math.sqrt(n())*33,r=Math.cos(e)*t,i=Math.sin(e)*t;s(r,i,2.6)&&o(o3(r*.15,2,i*.15)>.6?`azalea`:`bush`,r,i,.6+n()*.5)}t.forEach(e=>o(e.k,e.p.x,e.p.z,e.s,e.p.y,!1));for(let[t,n]of i){let[i,a,o]=t.split(`:`),s=o===`1`,c=t7(i,1e3+Number(a)*77+i.length*13,s);for(let[t,i,a]of[[c.wood,r,!1],[c.leaves,c.mat,!0]]){let r=new xl(t,i,n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e),r.setColorAt(t,new z().setScalar(.88+t*37%10*.025))}),r.receiveShadow=!a&&!s,r.frustumCulled=!1,e.add(r)}if(!s){let t=new xl(c.caster,w5,n.length);n.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=!0,t.frustumCulled=!1,e.add(t)}}{let t=n3(61),n=[],r=[],i=[],a=[],o=[];for(let e=0;e<9;e++){let e=t()*6.28,s=t()*.9,c=Math.cos(e)*s,l=Math.sin(e)*s,u=5.5+t()*2.6,d=(t()-.5)*1.4,f=(t()-.5)*1.4,p=[K(c,-.2,l),K(c+d*.15,u*.5,l+f*.15),K(c+d,u,l+f)];n.push(G(r6(p,[.075,.065,.02],{seg:12,rad:6}),6064730,0xa8bd78));let m=new md(p);for(let e=1;e<9;e++){let t=m.getPoint(e/9.5);n.push(G(new nd(.082,.082,.035,6).translate(t.x,t.y,t.z),0xcfe08a))}for(let e=0;e<46;e++){let e=m.getPoint(.38+t()*.62),n=t()*6.28,s=.32+t()*.3,c=K(Math.cos(n),-.35-t()*.5,Math.sin(n)).normalize(),l=K(-c.z,0,c.x).normalize().multiplyScalar(.055);e.addScaledVector(c,t()*.5);let d=e.clone().addScaledVector(c,s),f=e.clone().addScaledVector(c,s*.35),p=.35+e.y/u*.6;for(let t of[e,f.clone().add(l),d,e,d,f.clone().sub(l)])r.push(t.x,t.y,t.z),i.push(c.x*.5,.75,c.z*.5),a.push(p),o.push(.5,.5)}}let s=new ts;s.setAttribute(`position`,new B(r,3)),s.setAttribute(`normal`,new B(i,3)),s.setAttribute(`aAO`,new B(a,1)),s.setAttribute(`uv`,new B(o,2));let c=[];for(let e=0;e<400&&c.length<24;e++){let e=t()<.65,n=(e?-29:32)+(t()-.5)*12,r=(e?13:-10)+(t()-.5)*15;if(y3(n,r)<.8||Math.abs(r-l3(n))-u3(n)<1||S3.some(e=>Math.hypot(e.x-n,e.z-r)<1.6))continue;let i=.8+t()*.45;c.push(new yr().compose(K(n,y3(n,r),r),new Cn().setFromAxisAngle(K(0,1,0),t()*6.28),K(i,i,i))),S3.push({x:n,z:r,r:.9})}let l=l4(new em({side:2}),{key:`bamboo`,uniforms:{uLo:{value:new z(4156240)},uHi:{value:new z(0xa9c27c)}},vPars:`attribute float aAO; varying float vAO;`,vBegin:`vAO=aAO; transformed.xz+=vec2(.7,-.3)*(vn2(wM[3].xz*.13+vec2(-uTime*.5,uTime*.2))*.5)*pow(max(transformed.y,0.)*.13,2.);`,fPars:c4+`uniform vec3 uLo; uniform vec3 uHi; varying float vAO;`,fColor:`occFade(vWP);`+e7,fNormal:`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`});for(let[t,r]of[[n6(n),d4(new em({vertexColors:!0}))],[s,l]]){let n=new xl(t,r,c.length);c.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,e.add(n)}}})(gC,function(e){let t=[],n=u4(.02),r=n3(88);return[[-27,-58,6.2,25],[-15,-70,5.6,33],[24,-62,6,27],[36,-70,7,36],[-46,-56,8,30],[-62,-34,9,27],[58,-40,9,26],[-36,-104,10,46],[3,-118,9,34],[15,-112,8,42],[52,-104,11,50],[-74,-80,12,44],[84,-74,12,40],[-72,6,10,24],[72,8,10,22]].forEach(([i,a,o,s],c)=>{let l=[],u=[],d=(r()-.5)*o*.5,f=(e,t)=>{let n=Math.cos(t),r=Math.sin(t),l=Math.min(1,e/.86)*s,u=e>.86?Math.sqrt(Math.max(0,1-((e-.86)/.14)**2)):1,f=o*(1.16-.42*e)*(1+.45*Math.max(0,.16-e)*6);f*=.74+.62*s3(n*1.5+c*7,l*.028,r*1.5,4),f+=(o3(n*5+c,l*.05,r*5)-.5)*o*.26+(o3(n*11+c,l*.07,r*11)-.5)*o*.17+Math.floor(l*.22+o3(n*2,c,r*2)*2)%2*o*.045;let p=e>.86?Math.sin((e-.86)/.14*1.57)*o*.34*(.6+.8*o3(n+c,4,r)):0;return K(i+d*e*e+n*f*u,l+p-1,a+r*f*u*.85)};for(let e=0;e<=52;e++)for(let t=0;t<=84;t++){let n=f(e/52,t%84/84*6.2832);if(l.push(n.x,n.y,n.z),e<52&&t<84){let n=e*85+t,r=n+84+1;u.push(n,r,n+1,r,r+1,n+1)}}let p=new ts;p.setAttribute(`position`,new B(l,3)),p.setIndex(u),p.computeVertexNormals();let m=new V(p,n);m.receiveShadow=!1,e.add(m);let h=a3(o/6,.95,1.7);for(let e=0;e<6;e++){let n=e*1.05+r(),i=f(.93+r()*.04,n);t.push({p:i.setY(i.y-.4),s:h*(.85+r()*.5),k:r()<.24?`peach`:r()<.55?`pine`:`round`})}for(let e=0;e<7;e++){let e=.1+r()*2.95,n=f(.2+r()*.6,e);t.push({p:n,s:h*(.55+r()*.4),k:r()<.3?`pine`:`round`})}}),t}(gC)),function(e){let t=n3(21),n=u4(-.12),r=[1,2,3,4].map(e=>{let t=new cp(1,5),n=t.attributes.position,r=new R;for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let i=.72+.55*o3(r.x*1.3+e*9,r.y*1.3,r.z*1.3)+.1*o3(r.x*4+e,r.y*4,r.z*4);n.setXYZ(t,r.x*i,r.y*i*.72,r.z*i)}t.computeVertexNormals();let i=new Map,a=t.attributes.normal,o=e=>`${n.getX(e).toFixed(3)},${n.getY(e).toFixed(3)},${n.getZ(e).toFixed(3)}`;for(let e=0;e<n.count;e++){let t=o(e),n=i.get(t)??new R;n.add(r.fromBufferAttribute(a,e)),i.set(t,n)}for(let e=0;e<n.count;e++)r.copy(i.get(o(e))).normalize(),a.setXYZ(e,r.x,r.y,r.z);return t}),i=[[],[],[],[]],a=(e,n,r,a=.25)=>{let o=y3(e,n);i[Math.floor(t()*4)].push(new yr().compose(new R(e,o-r*a,n),new Cn().setFromEuler(new ni(t()*.4,t()*6.28,t()*.4)),new R(r*(.8+t()*.5),r,r*(.8+t()*.5)))),r>.55&&S3.push({x:e,z:n,r:r*.75})};for(let e=-44;e<44;e+=.62)for(let n of[-1,1]){if(t()<.62)continue;let r=l3(e)+n*(u3(e)+.1+t()*1.1);Math.abs(e-g3.x)<3||S5(e,r)||a(e+t()*.5,r,.2+t()**3*.85)}for(let e=0;e<26;e++){let e=-44+t()*88;Math.abs(e-g3.x)<3.4||a(e,l3(e)+(t()-.5)*u3(e),.5+t()*.5,-.9)}for(let e=-40;e<42;e+=2.4){let n=-11.6+t()*1.6;f3(e,n)>3.4&&a(e,n,.4+t()**2*1.3)}for(let e=0;e<26;e++){let e=t()*6.28,n=14+t()*28,r=Math.cos(e)*n,i=Math.sin(e)*n;f3(r,i)>2.8&&y3(r,i)>.8&&!S5(r,i)&&Math.hypot(r-h3.x,i-h3.z)>h3.r-.5&&a(r,i,.25+t()**2*.9)}i.forEach((t,i)=>{let a=new xl(r[i],n,t.length);t.forEach((e,t)=>a.setMatrixAt(t,e)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,e.add(a)});let o=[];for(let e=0;e<d3.length-1;e++){let[n,r]=d3[e],[i,a]=d3[e+1],s=Math.hypot(i-n,a-r);for(let e=0;e<s;e+=.52)for(let c of[-1,0,1]){let l=e/s,u=-(a-r)/s,d=(i-n)/s,f=c*.78+(t()-.5)*.25,p=n+(i-n)*l+u*f,m=r+(a-r)*l+d*f;if(Math.abs(m-g3.z)<g3.half+.1||m<-10.4&&m>-17.4||t()<.12)continue;let h=.27+t()*.14,g=new nd(h*.92,h,.12,5+Math.floor(t()*3));g.scale(1.15,1,.9).rotateY(t()*6.28).translate(p,y3(p,m)+.025,m);let _=.82+t()*.3;o.push(G(g,new z(.52*_,.5*_,.44*_)))}}let s=new V(n6(o),new em({vertexColors:!0}));s.receiveShadow=!0,e.add(s)}(gC),function(e){let t=n3(7),n=[],r=[],i=[];for(let e=0;e<6;e++){let e=t()*6.28,a=t()*.2,o=Math.cos(e)*a,s=Math.sin(e)*a,c=.2+t()*.2,l=.028+t()*.018,u=.1+t()*.2,d=t()*6.28,f=Math.cos(d),p=Math.sin(d),m=-p*l,h=f*l,g=(e,t)=>[o+f*u*e*e+m*t*(1-e*.55),c*e,s+p*u*e*e+h*t*(1-e*.55)],_=(...e)=>e.forEach(([e,t])=>{n.push(...g(e,t)),r.push(0,1,0),i.push(e)});_([0,-1],[0,1],[.55,1]),_([0,-1],[.55,1],[.55,-1]),_([.55,-1],[.55,1],[1,0])}let a=new ts;a.setAttribute(`position`,new B(n,3)),a.setAttribute(`normal`,new B(r,3)),a.setAttribute(`aT`,new B(i,1));let o=l4(new em({side:2}),{key:`grass`,vPars:`attribute float aT; varying float vT; uniform sampler2D uTramp;`,vBegin:`
      vT=aT;
      vec3 o=wM[3].xyz;
      float gust=vn2(o.xz*.12+vec2(-uTime*.55,uTime*.2));
      vec2 tuv=o.xz/96.+.5; float tr=texture2D(uTramp,tuv).r; vec2 te=vec2(.9/96.,0.);
      vec2 tg=vec2(texture2D(uTramp,tuv+te).r-texture2D(uTramp,tuv-te).r,texture2D(uTramp,tuv+te.yx).r-texture2D(uTramp,tuv-te.yx).r);
      vec3 wd=vec3(.75,0.,-.35)*(.10+.34*gust+.05*sin(uTime*3.+o.x*2.+o.z))*aT*aT;
      vec2 dp=o.xz-uPlayer.xz; float dl=length(dp);
      float pr=smoothstep(.75,.1,dl)*step(abs(uPlayer.y-o.y),.6);
      wd.xz+=(normalize(dp+1e-4)*pr*.3-tg*.42)*aT; wd.y-=max(pr*.16,tr*.24)*aT;
      float s2=dot(wM[1].xyz,wM[1].xyz);
      transformed+=(transpose(mat3(wM))*wd)/s2;`,fPars:`varying float vT;`,fColor:`diffuseColor.rgb*=mix(vec3(.80,.84,.82),vec3(1.36,1.28,1.12),vT*vT);`,fNormal:`vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`}),s=[],c=[],l=new Cn,u=new R(0,1,0),d=[];for(let e=0;e<62e3&&s.length<17e3;e++){let e=t()*6.283,n=Math.sqrt(t())*45,r=Math.cos(e)*n,i=Math.sin(e)*n-1,a=y3(r,i);if(a<.42||S5(r,i)||f3(r,i)<1.4+o3(r,0,i)*.9||t()>W(.36,.62,s3(r*.11,21,i*.11,2))+.14||Math.abs(y3(r+.4,i)-a)+Math.abs(y3(r,i+.4)-a)>.42)continue;let o=(.7+t()*.65)*(.7+.6*s3(r*.2,9,i*.2,2));s.push(new yr().compose(new R(r,a-.03,i),l.setFromAxisAngle(u,t()*6.283),new R(o,o,o))),c.push(x5(r,i).multiplyScalar(.9+t()*.25)),t()<.05&&o3(r*.25,3,i*.25)>.52&&d.push(new R(r,a,i))}let f=new xl(a,o,s.length);s.forEach((e,t)=>{f.setMatrixAt(t,e),f.setColorAt(t,c[t])}),f.receiveShadow=!0,f.frustumCulled=!1,e.add(f);let p=a6(64,64,e=>{e.translate(32,32);for(let t=0;t<5;t++)e.rotate(1.2566),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(0,-15,9,14,0,0,7),e.fill();e.fillStyle=`#ffd23e`,e.beginPath(),e.arc(0,0,7,0,7),e.fill()}),m=new xl(n6([0,1,2].map(e=>new up(.2,.2).rotateX(-1).rotateY(e*2.1).translate(Math.cos(e*2.1)*.13,.42+e*.05,Math.sin(e*2.1)*.13))),new em({map:p,alphaTest:.5,side:2}),d.length),h=[0xffffff,0xff8fc0,0xffd257,0xc9a2ff].map(e=>new z(e));d.forEach((e,t)=>{m.setMatrixAt(t,new yr().makeRotationY(t).setPosition(e)),m.setColorAt(t,h[Math.floor(o3(e.x*.2,5,e.z*.2)*3.99)])}),e.add(m)}(gC),function(e){let t=new Uint16Array(147456);for(let e=0;e<384;e++)for(let n=0;n<384;n++)t[e*384+n]=o_.toHalfFloat(y3((n/383-.5)*170,(e/383-.5)*170));let n=new ll(t,384,384,D,y);n.minFilter=n.magFilter=l,n.needsUpdate=!0;let r=new xp({transparent:!0,depthWrite:!1,fog:!0,uniforms:vp.merge([H.fog,{}]),vertexShader:`
      #include <fog_pars_vertex>
      varying vec3 vP;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      ${o4}
      uniform sampler2D tH; uniform vec4 uRip[12]; varying vec3 vP;
      void main(){
        vec2 uv=vP.xz/${170 .toFixed(1)}+.5;
        float depth=${0 .toFixed(1)}-texture2D(tH,uv).r;
        vec2 p=vP.xz; vec2 fl=vec2(uTime*.35,sin(uTime*.2)*.1);
        float n1=vn2(p*1.1-fl), n2=vn2(p*2.3-fl*1.7+9.);
        float e=.12; float hx=vn2((p+vec2(e,0))*1.1-fl)-n1+(vn2((p+vec2(e,0))*2.3-fl*1.7+9.)-n2)*.6;
        float hz=vn2((p+vec2(0,e))*1.1-fl)-n1+(vn2((p+vec2(0,e))*2.3-fl*1.7+9.)-n2)*.6;
        float rip=0.;
        for(int i=0;i<12;i++){ vec4 q=uRip[i]; float age=uTime-q.z; if(age<0.||age>3.) continue; vec2 dv=p-q.xy; float d=length(dv);
          float wv=exp(-pow((d-age*1.15)*5.,2.))+.55*exp(-pow((d-age*1.15+.42)*6.,2.)); wv*=q.w*exp(-age*1.3); vec2 dn=dv/max(d,.02); hx+=dn.x*wv*.5; hz+=dn.y*wv*.5; rip+=wv; }
        vec3 N=normalize(vec3(-hx*1.6,1.,-hz*1.6)), Vd=normalize(cameraPosition-vP);
        float k=1.-exp(-max(depth,0.)*1.25);
        vec3 col=mix(vec3(.36,.62,.57),vec3(.055,.24,.31),k);
        float ca=worley(p*.75+vec2(n1,n2)*.6-fl*.5); col+=vec3(.10,.26,.24)*smoothstep(.62,.95,ca)*(1.-k*.55);
        float fr=pow(1.-max(dot(N,Vd),0.),3.);
        col=mix(col,vec3(.60,.78,.83),fr*.6);
        vec3 R=reflect(-Vd,N); col+=vec3(1.,.95,.8)*pow(max(dot(R,uSun),0.),180.)*2.2*(1.-uNight);
        float wob=(n1-.5)*.35+(n2-.5)*.22;
        float foam=smoothstep(.24,.12,depth+wob*.45);
        float ring=smoothstep(.72,.92,sin(depth*13.-uTime*1.5+n1*5.))*smoothstep(.72,.25,depth)*step(.42,n2);
        float str=smoothstep(.70,.80,vn2(vec2(p.x*.5-uTime*.6,p.y*2.6)))*.22*smoothstep(.3,.9,depth);
        float w=clamp(foam*.85+ring*.55+str*.8+smoothstep(.22,.6,rip)*.75,0.,1.);
        col=mix(col,vec3(.93,.99,.97),w);
        col*=mix(vec3(1.),vec3(.16,.27,.48),uNight);
        col+=uNight*vec3(.55,.7,1.)*pow(max(dot(R,normalize(vec3(.25,.42,-.85))),0.),60.)*.9;
        gl_FragColor=vec4(col,clamp(mix(.5,.94,k)+w*.4+fr*.3,0.,1.)*smoothstep(-.06,.03,depth));
        #include <fog_fragment>
      }`});Object.assign(r.uniforms,a4,{tH:{value:n}});let i=new V(new up(170,170).rotateX(-Math.PI/2),r);i.position.y=0,e.add(i);let a=n3(5),o=[],s=[];for(let e=0;e<400&&s.length<58;e++){let e=(a()<.6?-17:-5)+(a()-.5)*9,t=l3(e)+(a()-.2)*u3(e)*.95;if(y3(e,t)>-.5||S5(e,t)||s.some(([n,r])=>Math.hypot(n-e,r-t)<.75))continue;s.push([e,t]);let n=new td(.35+a()*.42,22,.25,5.8).rotateX(-Math.PI/2),r=n.attributes.position;for(let e=1;e<r.count;e++)r.setY(e,.05+.04*Math.sin(e*1.9));if(n.computeVertexNormals(),n.rotateY(a()*6.28).translate(e,.05,t),o.push(G(n,new z(.13+a()*.06,.27+a()*.08,.16))),a()<.36)for(let[n,r,i,a]of[[8,.2,.32,.55],[6,.13,.36,1]])for(let s=0;s<n;s++){let c=new fp(.13,6,5).scale(.55,1.25,.22).translate(0,.13,0).rotateX(Math.PI/2-a).translate(0,0,r*.35).rotateY(s/n*6.283+a).translate(e+.1,i,t);o.push(G(c,0xf8e6ea,0xe0a0b4))}}let c=new V(n6(o),new em({vertexColors:!0,side:2}));c.castShadow=c.receiveShadow=!0,e.add(c)}(gC),function(e){let t=n3(77),n=new ag,r=new td(.075,6).scale(1,.68,1);n.index=r.index,n.setAttribute(`position`,r.attributes.position),n.setAttribute(`aS`,new pl(new Float32Array(480).map(()=>t()),4)),n.instanceCount=120;let i=new V(n,new xp({side:2,uniforms:{...a4},vertexShader:`
      ${o4}
      attribute vec4 aS; varying float vK;
      void main(){
        vec3 B=vec3(44.,13.,44.); float t=uTime;
        vec3 p=aS.xyz*B+vec3(t*(.7+aS.w*.5)+sin(t*.8+aS.x*20.)*.6,-t*(.5+aS.w*.35),-t*.3+cos(t*.7+aS.z*20.)*.5);
        p=mod(p-uPlayer*vec3(1.,0.,1.)+vec3(22.,0.,30.),B)-vec3(22.,0.,30.)+uPlayer*vec3(1.,0.,1.); p.y+=.2;
        float a=t*(1.2+aS.w*2.)+aS.x*30.; float b=t*1.7+aS.y*30.;
        vec3 q=position; q=vec3(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a),0.); q=vec3(q.x,q.y*cos(b),q.y*sin(b));
        vK=aS.w; gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);
      }`,fragmentShader:`uniform float uNight; varying float vK; void main(){ gl_FragColor=vec4(mix(vec3(.80,.52,.60),vec3(.96,.82,.85),vK)*mix(1.,.35,uNight),1.); }`}));i.frustumCulled=!1,e.add(i)}(gC);var bC=new ab(gC),xC=new x7(gC,bC),SC=await async function(e){let t=await new w7().loadAsync(`models/Mage.glb`),n=t.scene,r=e=>n.getObjectByName(e);for(let e of[`Mage_Head`,`Mage_Body`,`Mage_Hat`,`Mage_Cape`,`Spellbook`,`Spellbook_open`,`1H_Wand`,`2H_Staff`]){let t=n.getObjectByName(e)??n.getObjectByName(wg.sanitizeNodeName(e));t&&(t.visible=!1)}let i=a6(1024,1024,e=>{for(let[t,[n,r]]of Object.entries(TS)){let[i,a]=t.split(`,`).map(Number),o=e.createLinearGradient(0,a*128,0,(a+2)*128);o.addColorStop(0,n),o.addColorStop(1,r),e.fillStyle=o,e.fillRect(i*128,a*128,128,256)}});i.flipY=!1;let a=p4({map:i}),o=[`Mage_ArmLeft`,`Mage_ArmRight`,`Mage_LegLeft`,`Mage_LegRight`].map(e=>r(e));for(let e of o)e.material=a,e.castShadow=!0,e.frustumCulled=!1,m4(e,.011);let s=o[0],c=s.skeleton.bones,l=e=>c.findIndex(t=>t.name===e),u={chest:l(`chest`),spine:l(`spine`),hips:l(`hips`),l:l(`upperlegl`),r:l(`upperlegr`)},d=[[1.3,.13,.12],[1.24,.2,.16],[1.16,.34,.21],[1.02,.365,.265],[.88,.345,.27],[.76,.325,.265],[.66,.335,.28],[.54,.385,.33],[.4,.435,.39],[.27,.485,.44],[.16,.53,.49]],f=[],p=[],m=[],h=[],g=[];d.forEach(([e,t,n],r)=>{for(let i=0;i<=44;i++){let a=i/44*6.28319-Math.PI,o=1+Math.sin(a*9)*.028*W(.6,.16,e),s=Math.sin(a)*t*o,c=Math.cos(a)*n*o;f.push(s,e,c),p.push(i/44,1-(1.3-e)/1.14);let l=W(.58,.18,e)*.62,_=W(-.22,.22,s),v=W(.7,.95,e),y=W(.72,.56,e);if(h.push(e>.7?u.chest:u.l,e>.7?u.spine:u.r,u.hips,0),e>.7?g.push(v*(1-y),(1-v)*(1-y),y,0):g.push(l*_,l*(1-_),1-l,0),r<d.length-1&&i<44){let e=r*45+i;m.push(e,e+44+1,e+1,e+1,e+44+1,e+44+2)}}});let _=new ts;_.setAttribute(`position`,new B(f,3)),_.setAttribute(`uv`,new B(p,2)),_.setAttribute(`skinIndex`,new po(h,4)),_.setAttribute(`skinWeight`,new B(g,4)),_.setIndex(m),_.computeVertexNormals();let v=_.attributes.normal;for(let e=0;e<d.length;e++){let t=e*45,n=t+44,r=K(v.getX(t)+v.getX(n),v.getY(t)+v.getY(n),v.getZ(t)+v.getZ(n)).normalize();v.setXYZ(t,r.x,r.y,r.z),v.setXYZ(n,r.x,r.y,r.z)}let y=new sl(_,p4({map:a6(1024,1024,e=>{let t=e.createLinearGradient(0,0,0,1024);t.addColorStop(0,`#fbfdfb`),t.addColorStop(.55,`#eef6f4`),t.addColorStop(1,`#bfe3e0`),e.fillStyle=t,e.fillRect(0,0,1024,1024),e.strokeStyle=`rgba(110,160,175,.4)`,e.lineWidth=5;for(let t=0;t<20;t++)e.beginPath(),e.moveTo(t*52+14,540),e.lineTo(t*52+(t%3-1)*12+14,930),e.stroke();let n=(t,n,r)=>{e.strokeStyle=r,e.lineWidth=n,e.lineJoin=`round`,e.lineCap=`butt`,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()};e.fillStyle=`#ffd9c4`,e.beginPath(),e.moveTo(440,0),e.lineTo(584,0),e.lineTo(508,120),e.fill(),n([[418,0],[508,160]],50,`#4d8587`),n([[418,0],[508,160]],8,`#d8bd84`),n([[606,0],[508,160],[386,420]],50,`#4d8587`),n([[606,0],[508,160],[386,420]],8,`#d8bd84`),n([[470,520],[440,1024]],40,`#5f9695`),n([[470,520],[440,1024]],6,`#d8bd84`),e.fillStyle=`#a34f43`,e.fillRect(0,420,1024,104),e.fillStyle=`#d8bd84`,e.fillRect(0,416,1024,9),e.fillRect(0,519,1024,9),e.fillStyle=`#a8d6c4`,e.beginPath(),e.arc(512,472,36,0,7),e.fill(),e.strokeStyle=`#d8bd84`,e.lineWidth=9,e.stroke(),e.fillStyle=`#4d8587`,e.fillRect(0,930,1024,94),e.fillStyle=`#d8bd84`,e.fillRect(0,924,1024,9),e.strokeStyle=`#cfe4dc`,e.lineWidth=7;for(let t=0;t<13;t++){let n=t*79+34;e.beginPath();for(let t=0;t<=26;t++){let r=t*.42,i=23-t*.78;e.lineTo(n+Math.cos(r)*i,978-Math.sin(r)*i)}e.moveTo(n+23,978),e.quadraticCurveTo(n+26,1006,n+56,1002),e.stroke()}}),side:2})),b=wS(.66,.14,.42);b(y.material),y.bind(s.skeleton,s.bindMatrix),y.castShadow=!0,y.frustumCulled=!1,s.parent.add(y),b(m4(y,.012).material);for(let e of[`l`,`r`]){let t=new lp([[.105,-.1],[.125,.02],[.165,.14],[.235,.27],[.225,.275],[.12,.1]].map(([e,t])=>new L(e,t)),22);G(t,0xffffff);let n=t.attributes.color,i=t.attributes.position;for(let e=0;e<i.count;e++)i.getY(e)>.2&&n.setXYZ(e,.085,.235,.24);let a=new V(t,p4({vertexColors:!0,side:2}));a.castShadow=!0,r(`lowerarm`+e).add(a),m4(a,.011)}let x=function(){let e=new Si,t=new fp(.5,48,36),n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=W(-.02,-.5,i);t*=1-o*.3,a*=.93-o*.1,i*=.92,a>0&&(a+=.02*W(.1,-.35,i)),n.setXYZ(e,t,i+.44,a),a>0?r.setXY(e,t/1.02+.5,i/.98+.5):r.setXY(e,.02,.98)}t.computeVertexNormals();let i=SS(),a=SS(!0),o=p4({map:i,rim:.15}),s=new V(t,o);e.add(s),m4(s,.011,5910314);let c=new V(n6([-1,1].map(e=>new fp(.095,14,10).scale(.5,1,.75).translate(e*.485,.4,-.02))),p4({color:0xffd3bd}));e.add(c);let l=[],u=new fp(.535,48,32,0,Math.PI*2,0,Math.PI*.86).toNonIndexed().attributes.position,d=[];for(let e=0;e<u.count;e+=3){let t=0,n=0,r=0;for(let i=0;i<3;i++)t+=u.getX(e+i)/3,n+=u.getY(e+i)/3,r+=u.getZ(e+i)/3;if(!(r>.02&&n<.3-Math.abs(t)*.25)&&!(r>-.1&&n<-.05))for(let t=0;t<3;t++)d.push(u.getX(e+t),u.getY(e+t)*.95+.44,u.getZ(e+t)*.97)}let f=new ts;f.setAttribute(`position`,new B(d,3));let p=new Float32Array(d.length);for(let e=0;e<d.length;e+=3)K(d[e],d[e+1]-.44,d[e+2]).normalize().toArray(p,e);f.setAttribute(`normal`,new fo(p,3)),l.push(f);let m=(e,t,n=.42)=>l.push(r6(e.map(([e,t,n])=>K(e,t+.44,n)),t,{seg:16,rad:9,flat:n}));for(let e of[-1,1])m([[e*.02,.47,.24],[e*.14,.38,.43],[e*.3,.17,.46],[e*.37,0,.41]],[.1,.15,.11,.01]),m([[e*0,.48,.24],[e*.06,.36,.47],[e*.15,.2,.52],[e*.21,.1,.5]],[.08,.11,.07,.008]),m([[e*.2,.45,.2],[e*.38,.3,.33],[e*.49,.05,.28],[e*.48,-.16,.24]],[.1,.15,.1,.01]),m([[e*.42,.24,.16],[e*.52,-.08,.2],[e*.49,-.42,.2],[e*.42,-.74,.24]],[.09,.1,.07,.008],.5);for(let[e,t,n]of[[0,.15,-.98],[-.17,.13,-.9],[.17,.13,-.9],[-.31,.1,-.7],[.31,.1,-.7]])m([[e*1.05,.12,-.42+Math.abs(e)*.35],[e*1.12,-.22,-.5+Math.abs(e)*.3],[e*.86,(n-.2)/2-.1,-.44+Math.abs(e)*.12],[e*.7,n,-.5]],[t*.8,t,t*.8,.012],.55);l.push(new fp(.2,22,16).scale(1,.95,1).translate(0,1.06,-.06)),m([[.12,.52,.04],[.02,.62,.16],[-.14,.68,.04]],[.05,.075,.02],.6);let h=wS(.39,-.6600000000000001,1),g=new V(n6(l),h(p4({color:4146784,rim:.35})));e.add(g),h(m4(g,.012,1317416).material);let _=new V(n6([G(new nd(.155,.185,.13,20,1).translate(0,.94,-.05),0xd3b06c),G(new pp(.175,.022,8,24).rotateX(Math.PI/2).translate(0,1.005,-.05),0xffdf8a),G(new fp(.05,12,9).translate(0,.96,.125),6283456),G(new nd(.018,.018,.62,8).rotateZ(Math.PI/2-.12).translate(0,1.04,-.06),9433300),G(new fp(.045,10,8).translate(.31,1.08,-.06),0xffd66b)]),p4({vertexColors:!0}));e.add(_);let v=new Si;for(let e of[-1,1]){let t=new V(r6([K(0,0,0),K(e*.12,-.12,-.2),K(e*.2,-.5,-.36),K(e*.17,-.95,-.42)],[.045,.055,.055,.05],{seg:16,rad:6,flat:.14}),p4({color:7317666,side:2}));v.add(t)}return v.position.set(0,.96,-.24),e.add(v),e.traverse(e=>{e.castShadow=e instanceof V&&!(e.material instanceof oc)}),{g:e,ribbon:v,blink:e=>{o.map=e?a:i}}}();r(`head`).add(x.g);let S=new Si,C=new V(n6([G(new nd(.05,.05,.95,4).scale(1,1,.28).translate(0,-.6,0),0xd9fbff,9431541),G(new rd(.05,.16,4).rotateX(Math.PI).scale(1,1,.28).translate(0,-1.155,0),0xe9fdff),G(new fp(.1,12,8).scale(1.5,.42,.5).translate(0,-.1,0),0xd3b06c),G(new nd(.032,.032,.27,10).translate(0,.06,0),1923686),G(new fp(.05,10,8).translate(0,.22,0),0xd3b06c),G(r6([K(0,.24,0),K(.07,.32,0),K(.14,.2,0),K(.15,0,0)],[.012,.014,.03,.035],{seg:12,rad:6}),0xa8483c)]),p4({vertexColors:!0,rim:.8}));m4(C,.01),C.castShadow=!0,S.add(C),S.scale.setScalar(1.05),e.add(S),e.add(n);let w=new V(new up(1.5,1.5).rotateX(-Math.PI/2),new oc({transparent:!0,depthWrite:!1,color:1845796,opacity:.42,map:a6(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.45,`rgba(255,255,255,.55)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})}));e.add(w);let T=new e_(n),ee=e=>Tm.findByName(t.animations,e),E=[r(`footl`),r(`footr`)],te=r(`head`),ne=r(`chest`),D=K(0,0,0),O=e=>{let t=T.clipAction(ee(e));t.reset().play();let r=t.getClip().duration,i=[];for(let e=0;e<=60;e++)t.time=e/60*r,T.update(0),n.updateMatrixWorld(!0),E[0].getWorldPosition(D),i.push({y:D.y,z:D.z});t.stop();let a=Math.min(...i.map(e=>e.y)),o=0,s=0;for(let e=0;e<60;e++)i[e].y<a+.045&&i[e+1].y<a+.045&&i[e+1].z<i[e].z&&(o+=i[e].z-i[e+1].z,s++);return{stride:s?o/s*60:1.6,D:r,lo:a}},re=O(`Walking_A`),ie=O(`Running_A`),k=e=>{let t=T.clipAction(ee(e));return t.play(),t.setEffectiveWeight(0),t},A=k(`Idle`),ae=k(`Walking_A`),oe=k(`Running_A`);ae.timeScale=oe.timeScale=0,A.timeScale=.75;let se=0,j=0,ce=0,M=null,le=0,ue=0,de=0,fe=2,pe=0,me=K(0,0,0),he=K(0,0,0),ge=K(0,0,0),_e=K(0,0,0),ve=K(0,0,0),ye=[!0,!0],be=K(0,1,0),xe=te.quaternion.clone(),Se=ne.quaternion.clone();return{root:n,sword:S,gait:{walk:re,run:ie},onStep:null,play(e,t=1){M?.stop(),M=T.clipAction(ee(e)),M.reset().setLoop(2200,1),M.clampWhenFinished=!0,M.timeScale=t,M.play(),ue=M.getClip().duration/t},update(e,t,r,i,a){if(e<=0)return;let o=Math.hypot(r.x,r.z),s=e=>((e+Math.PI)%6.28319+6.28319)%6.28319-Math.PI,c=s(i-j);ce+=(c*95-ce*17)*e,ce=a3(ce,-11,11),j=s(j+ce*e),n.rotation.order=`YXZ`,n.rotation.y=j;let l=(r.x-me.x)/e,u=(r.z-me.z)/e;me.copy(r);let d=l*Math.sin(j)+u*Math.cos(j);n.rotation.x=U(n.rotation.x,a3(o*.013+d*.006,-.12,.17),1-Math.exp(-e*8)),n.rotation.z=U(n.rotation.z,a3(-ce*o*.0062,-.16,.16),1-Math.exp(-e*7));let f=W(2.1,3.9,o),p=W(.08,.9,o),m=U(re.stride,ie.stride,f);se=(se+e*o/Math.max(.4,m))%1,ae.time=se*re.D,oe.time=se*ie.D,M&&(ue-=e,le=ue>.18?Math.min(1,le+e*8):Math.max(0,le-e*6),M.setEffectiveWeight(le),ue<=0&&le<=0&&(M.stop(),M=null));let h=1-le;A.setEffectiveWeight(h*(1-p)),ae.setEffectiveWeight(h*p*(1-f)),oe.setEffectiveWeight(h*p*f),te.quaternion.copy(xe),ne.quaternion.copy(Se),T.update(e),xe.copy(te.quaternion),Se.copy(ne.quaternion);let g=a===null?a3(c*.7,-.7,.7):a3(s(a-j),-1.05,1.05);de=U(de,g,1-Math.exp(-e*6)),te.rotateY(de*.62),ne.rotateY(de*.24),te.rotateX(Math.sin(t*.7)*.025*(1-p)),fe-=e,x.blink(fe<.11),fe<0&&(fe=2.2+Math.random()*3);let _=Math.cos(-j),v=Math.sin(-j),y=r.x*_+r.z*v,b=-r.x*v+r.z*_,C=-y*.05-ce*.035+Math.sin(t*1.3)*.035,ee=-Math.max(0,b)*.085-.02+Math.sin(t*1.9)*.02,O=o*.035+Math.abs(Math.sin(se*12.566))*.05*p;ge.x+=((C-he.x)*70-ge.x*7.5)*e,ge.y+=((O-he.y)*90-ge.y*9)*e,ge.z+=((ee-he.z)*70-ge.z*7.5)*e,he.addScaledVector(ge,e),CS.value.copy(he),pe=U(pe,Math.min(1,o/5),1-Math.exp(-e*5)),x.ribbon.rotation.x=.1+Math.sin(t*2.2)*.06-he.z*1.5,x.ribbon.rotation.z=Math.sin(t*1.7)*.07-he.x*.8,n.updateMatrixWorld(!0),o>.5&&E.forEach((e,t)=>{e.getWorldPosition(D);let r=D.y-n.position.y<Math.min(re.lo,ie.lo)+.07;r&&!ye[t]&&this.onStep?.(D.setY(n.position.y).clone(),o),ye[t]=r}),w.position.set(n.position.x,n.position.y+.035,n.position.z);let k=K(.62,1.62+Math.sin(t*1.6)*.07,-.72).applyAxisAngle(be,j).add(n.position);_e.lengthSq()===0&&_e.copy(k),ve.addScaledVector(k.sub(_e),46*e).multiplyScalar(Math.exp(-e*8.5)),_e.addScaledVector(ve,+e),this.swordHeld||(S.position.copy(_e),S.rotation.set(.12+pe*.75,j,.2+Math.sin(t*1.1)*.05))},swordHeld:!1,get yaw(){return j},face(e){j=e,ce=0}}}(gC),CC=new ES(gC),wC={lushu:new tC(gC),wenyao:CC,bifang:new rC(gC),dangkang:new nC(gC)},TC={dangkang:new nC(gC),bifang:new rC(gC),wenyao:new ES(gC),taotie:new iC(gC)},EC=new f5(hC),ew=new xb(gC,hC,bC),tw=new Tx(ew,hC,xC,SC,EC,wC),nw=new g5,rw={dangkang:new h5(TC.dangkang,sC,5.5,!1),bifang:new h5(TC.bifang,oC,5,!1),wenyao:new h5(TC.wenyao,oC,5,!1),taotie:new h5(TC.taotie,aC,2.2,!0)};for(let e of[...Object.values(wC),...Object.values(TC)])e.onStep=t=>{xC.press(t.x,t.z,e===TC.taotie?1.5:.7,.9)};var iw={};{let e=new R(0,60,0),t={lushu:[1.5,1.75,3.2,1.38],wenyao:[2.6,.7,4,.1],bifang:[1.5,2,3,1.85],dangkang:[1.8,1.25,3.4,.8],taotie:[3.4,3.2,9,2]};for(let[n,r]of Object.entries({...wC,taotie:TC.taotie})){r.place(e,0),r.show(!0),r.update(.016,.4);let[i,a,o,s]=t[n];r.root.updateMatrixWorld(!0),iw[n]=hC.portrait(r.root,e.clone().add(new R(i,a,o)),e.clone().add(new R(0,s,0)),256),r.show(!1)}CC.show(!0);for(let e of Object.values(TC))e.show(!1);rw.bifang.on=!pC.night,rw.wenyao.on=pC.night,rw.dangkang.spawn(),rw.taotie.spawn(),(pC.night?rw.wenyao:rw.bifang).spawn()}var aw={lushu:{el:0,name:`鹿蜀`,text:`其状如马而白首，其文如虎而赤尾，其音如谣，佩之宜子孙。`,cite:`《山海经·南山经》`},wenyao:{el:4,name:`文鳐鱼`,text:`状如鲤鱼，鱼身而鸟翼，苍文而白首赤喙。常行西海，游于东海，以夜飞。`,cite:`《山海经·西山经》`,habit:`头一击便冲弱处，次回合蓄力`},bifang:{el:1,name:`毕方`,text:`其状如鹤，一足，赤文青质而白喙，名曰毕方，其鸣自叫也，见则其邑有讹火。`,cite:`《山海经·西山经》`,habit:`先以火羽横扫，再逐个击破`},dangkang:{el:2,name:`当康`,text:`其状如豚而有牙，其名曰当康，其鸣自叫，见则天下大穰。`,cite:`《山海经·东山经》`,habit:`蓄力之后必有重击`},taotie:{el:2,name:`饕餮`,text:`羊身人面，其目在腋下，虎齿人爪，其音如婴儿，是食人。`,cite:`《山海经·北山经》狍鸮，郭璞注为饕餮`,habit:`吞食场上之气：得火气则愈，遇木气则噎`}},ow=()=>{rb(fC,pC)},sw=new m5(pC,iw,aw,{change:()=>{ow(),dw(),c6.scale=pC.fast?1.6:1,lw(),sw.refresh()},night:()=>uw(),mute:()=>{pC.mute=h8(),ow(),cw()},reset:()=>{ib(fC),Object.assign(pC,C6()),location.reload()},opened:e=>{tT.clear(),e&&aT()}}),cw=()=>{dC(`mute`).classList.toggle(`x`,pC.mute)},lw=()=>{dC(`fast`).firstElementChild.textContent=pC.fast?`疾`:`常`},uw=()=>{pC.night=!pC.night,hC.nightTo=+!!pC.night,rw.bifang.on=!pC.night,rw.wenyao.on=pC.night,pw&&!gw(pw).root.visible&&cT(null),ow(),sw.refresh()};dC(`mute`).onclick=()=>{pC.mute=h8(),ow(),cw()},dC(`fast`).onclick=()=>{pC.fast=!pC.fast,c6.scale=pC.fast?1.6:1,ow(),lw()},pC.mute&&h8(),pC.night&&(hC.night=hC.nightTo=1),hC.light(),c6.scale=pC.fast?1.6:1,cw(),lw();var dw=()=>{let e=pC.team[0],t=e===`wenyao`?null:wC[e];nw.b!==t&&nw.set(t,xw,Tw)},fw=`walk`,pw=null,mw=null,hw=Object.values(pC.wins).reduce((e,t)=>e+t,0),gw=e=>e===`mine`?CC:TC[e],_w={dangkang:sC,bifang:oC,wenyao:oC,taotie:aC};async function vw(e){if(fw!==`walk`)return;fw=`busy`,cT(null),sw.close(),aT(),Sw.set(0,0,0),document.body.classList.add(`fight`),$.bell();let t=hC.grade.uniforms;await J(.4,e=>{t.uInk.value=e}),hC.flash(0xf6efdc,1),nw.set(null,xw,Tw),mw=new y6(pC.team,e,{lv:pC.lv,foeLv:eb(pC,e),arts:pC.arts,mods:pC.mods}),tw.enter(mw,TC[e],_w[e],e===`taotie`?1.45:1),xw.copy(tw.heroPos),Tw=tw.yawTo(xw,TC[e].pos),SC.face(Tw),pC.team.includes(`wenyao`)||CC.show(!1),CC.free(),fw=`fight`,J(.5,e=>{t.uInk.value=1-e}),m8(`battle`),EC.onAct=e=>void yw(e),await tw.intro(),EC.open(mw,iw,!hw++),EC.begin()}async function yw(e){let t=mw;EC.lock(!0),await tw.play(e.t===`act`?t.act(e.u,e.big):e.t===`guard`?t.guard(e.u):e.t===`seal`?t.seal():t.end()),!t.over&&t.spent()&&e.t!==`end`&&(await Y(.25),await tw.play(t.end())),t.over?await bw(t):(tw.camHome(),EC.begin())}async function bw(e){let t=e.over,n=e.foe.id,r=function(e,t,n,r){let i={xp:0,from:e.lv,to:e.lv,joined:!1,mark:null,first:!1};if(r===`lose`)return i;let a=t===`taotie`?200+30*n:70+15*n;i.first=!e.wins[t],e.wins[t]=(e.wins[t]??0)+1;let o=t===`taotie`?`lushu`:t;for(r===`sealed`&&!e.owned.includes(t)?(e.owned.push(t),i.joined=!0,a=Math.round(a/2)):r!==`sealed`&&t!==`taotie`||e.marks.includes(o)||(e.marks.push(o),i.mark=o,r===`sealed`&&(a=Math.round(a/2))),i.xp=e.lv>=10?0:a,e.xp+=i.xp;e.lv<10&&e.xp>=w6(e.lv);)e.xp-=w6(e.lv),e.lv++;return e.lv>=10&&(e.xp=0),i.to=e.lv,i}(pC,n,e.foe.lv,t);ow(),EC.close(),m8(`off`),await Y(.35),t===`lose`?$.lose():$.win(),fw=`busy`,await sw.result(t,e.foe.name,r);let i=hC.grade.uniforms;await J(.3,e=>{i.uInk.value=e}),hC.flash(0xf6efdc,1),await tw.leave(),mw=null,CC.free(),CC.dissolve(0),CC.show(!0),TC[n].show(!1),rw[n].wait=t===`lose`?.1:14,t===`lose`&&(xw.set(3.2,cC(3.2,22.5),22.5),Tw=Math.PI),SC.face(Tw),hC.look.copy(xw).y+=2,fw=`walk`,dw(),J(.5,e=>{i.uInk.value=1-e}),document.body.classList.remove(`fight`),m8(`calm`),sw.refresh(),T6(pC)?sw.open(`art`):(r.joined||r.mark)&&sw.open(`beast`,r.mark??n)}var xw=SC.root.position.set(3.2,0,22.5);xw.y=cC(xw.x,xw.z),SC.face(Math.PI),hC.look.copy(xw).y+=2;var Sw=new R,Cw=new L,ww=[],Tw=Math.PI,Ew=!1,eT=0;SC.onStep=(e,t)=>{let n=xC.step(e,t);n===`water`?$.splash():n===`grass`?$.grass():$.stone()};var tT=new Set,nT=new n_,rT=new L,iT=new V(new up(1.3,1.3).rotateX(-Math.PI/2),new oc({transparent:!0,depthWrite:!1,opacity:0,map:a6(256,256,e=>{e.translate(128,128),e.strokeStyle=`#fff`,e.lineWidth=6,e.beginPath(),e.arc(0,0,112,0,7),e.stroke();for(let t=0;t<8;t++)e.rotate(Math.PI/4),e.fillStyle=t%2?`rgba(240,224,180,.9)`:`rgba(255,255,255,.8)`,e.beginPath(),e.moveTo(0,-26),e.quadraticCurveTo(30,-62,0,-96),e.quadraticCurveTo(-30,-62,0,-26),e.fill()})}));gC.add(iT);var aT=()=>{ww=[]};function oT(e,t){let n=o6(xw.x,xw.z,e,t,uC,cC);if(!n)return!1;ww=n,eT=0;let r=n[n.length-1];return iT.position.set(r[0],Math.max(.05,cC(r[0],r[1]))+.07,r[1]),iT.material.opacity=1,!0}var sT=e=>e>=3?`凶险异常`:e>=1?`略胜于你`:e<=-2?`不足为惧`:`旗鼓相当`;function cT(e){if(pw=e,Ew=e===`mine`,!e){sw.show(null);return}if(e===`mine`){sw.show({id:`wenyao`,note:`随行灵兽`,rows:[[`克`,`火`],[`畏`,`土`],[`习性`,`昼游溪上，入夜则飞`]],act:`翻看册页`,go:()=>sw.open(`beast`,`wenyao`)});return}let t=_6[e],n=eb(pC,e),r=pC.owned.includes(e),i=[0,1,2,3,4].find(e=>f6(e,t.el)),a=pC.team.filter(e=>aw[e].el===i).map(e=>aw[e].name.slice(0,2));sw.show({id:e,note:`炼气${x6(n)}层 · ${sT(n-pC.lv)}`,rows:[[`畏`,`${u6[i]}${a.length?` · ${a.join(`、`)}可破其势`:` · 队中无此属`}`],[`护甲`,x6(t.armor)],[`习性`,aw[e].habit],[t.boss?`所得`:`封灵`,t.boss?pC.marks.includes(`lushu`)?`大量修为`:`鹿蜀灵印，大量修为`:r?pC.marks.includes(e)?`灵印已得，只增修为`:`可得灵印`:`可收为同伴`]],act:t.boss?`讨伐`:r?`切磋`:`迎战`,go:()=>void vw(e)})}var lT=!1,uT=new Map,dT=0,fT=0,pT=(e,t,n=1)=>{fw===`walk`&&(hC.yaw-=e*.005*n,hC.pitch=a3(hC.pitch+t*.004*n,.06,1.15))},mT=e=>{hC.dist=a3(hC.dist*e,7,26)};function hT(e){if(fw!==`walk`)return;let t=function(e){rT.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),nT.setFromCamera(rT,_C);for(let e of[`dangkang`,`bifang`,`wenyao`,`taotie`])if(rw[e].on&&TC[e].root.visible&&nT.intersectObject(TC[e].touch).length)return e;if(nT.intersectObject(CC.touch).length)return`mine`;if(nw.b&&nT.intersectObject(nw.b.touch).length)return`pal`;let t=nT.ray.origin.clone(),n=nT.ray.direction;for(let e=0;e<700;e++)if(t.addScaledVector(n,.12),t.y<=Math.max(cC(t.x,t.z),-.05))return t;return null}(e);t===`pal`?(aT(),$.click(),sw.open(`beast`,pC.team[0])):typeof t==`string`?(cT(t),aT(),$.click()):t&&(cT(null),oT(t.x,t.z)&&(dC(`hint`).style.opacity=`0`))}mC.addEventListener(`contextmenu`,e=>e.preventDefault()),mC.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`?(uT.size||(dT=0),uT.set(e.pointerId,{x:e.clientX,y:e.clientY}),fT=0,mC.setPointerCapture(e.pointerId)):e.button===2?(lT=!0,mC.setPointerCapture(e.pointerId)):hT(e)}),mC.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`){lT&&pT(e.movementX,e.movementY);return}let t=uT.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,dT+=Math.abs(n)+Math.abs(r),uT.size===1)dT>12&&pT(n,r,1.5);else{let[e,t]=[...uT.values()],n=Math.hypot(e.x-t.x,e.y-t.y);fT&&mT(fT/n),fT=n,dT=99}});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,t=>{lT=!1,uT.delete(t.pointerId)&&!uT.size&&dT<=12&&e===`pointerup`&&hT(t)});addEventListener(`wheel`,e=>{sw.isOpen||mT(1+e.deltaY*.001)},{passive:!0}),addEventListener(`keydown`,e=>{e.key===`Escape`&&cT(null),sw.isOpen||tT.add(e.key.toLowerCase())}),addEventListener(`keyup`,e=>tT.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>tT.clear());var gT=performance.now(),_T=0,vT=0,yT=new R;function bT(e){let t=function(e){let t=e*c6.scale;c6.hold>0&&(c6.hold-=e,t*=.04);for(let e of s6.slice()){e.t+=t;let n=Math.min(1,e.t/e.d);e.f?.(e.e(n)),n>=1&&(s6.splice(s6.indexOf(e),1),e.done())}return t}(e);_T+=t,a4.uTime.value=_T;let n=fw===`fight`||tw.active;if(fw===`walk`&&function(e){let t=(e,t)=>+(tT.has(e)||tT.has(t));Cw.set(t(`d`,`arrowright`)-t(`a`,`arrowleft`),t(`s`,`arrowdown`)-t(`w`,`arrowup`));let n=4.9;if(Cw.lengthSq())Cw.normalize().rotateAround(new L,-hC.yaw),ww=[],pw&&cT(null);else if(ww.length){let[e,t]=ww[0];for(Cw.set(e-xw.x,t-xw.z);ww.length>1&&Cw.length()<.45;)ww.shift(),[e,t]=ww[0],Cw.set(e-xw.x,t-xw.z);let r=Cw.length();ww.length===1&&(n=Math.min(n,Math.sqrt(15*Math.max(0,r-.04))+.25),r<.1&&(ww=[],Cw.set(0,0))),Cw.lengthSq()&&Cw.normalize()}lC(xw.x,xw.z)<-.02&&xw.y<.05&&(n*=.52),cC(xw.x+Cw.x*.4,xw.z+Cw.y*.4)-xw.y>.12&&(n*=.86);let r=Cw.x*n,i=Cw.y*n,a=r-Sw.x,o=i-Sw.z,s=Math.hypot(a,o),c=(Cw.lengthSq()?17:15)*e;s>c?(Sw.x+=a/s*c,Sw.z+=o/s*c):(Sw.x=r,Sw.z=i);let l=Math.hypot(Sw.x,Sw.z);if(l<.01)return;let u=!1;for(let t of[0,.4,-.4,.8,-.8,1.2,-1.2,1.5,-1.5]){let n=Math.cos(t),r=Math.sin(t),i=Sw.x*n-Sw.z*r,a=Sw.x*r+Sw.z*n;if(uC(xw.x+i*e,xw.z+a*e,xw.y)){let n=Math.abs(t)>.1?Math.cos(t)*.5+.5:1;xw.x+=i*e*n,xw.z+=a*e*n,t&&(Sw.x=U(Sw.x,i,.25),Sw.z=U(Sw.z,a,.25)),u=!0;break}}u||Sw.set(0,0,0),(eT=u&&l>.4?0:eT+e)>.5&&(ww=[],eT=0),l>.35&&(Tw=Math.atan2(Sw.x,Sw.z))}(t),xw.y=U(xw.y,cC(xw.x,xw.z),1-Math.exp(-t*13)),a4.uPlayer.value.copy(xw),n){let e=tw.foe,n=tw.yawTo(xw,e.pos);SC.update(t,_T,Sw,n,n);for(let e of tw.units)e.update(t,_T);e.update(t,_T)}else{let e=pw?gw(pw).pos:CC.pos,n=Math.hypot(e.x-xw.x,e.z-xw.z),r=Math.atan2(e.x-xw.x,e.z-xw.z),i=Sw.lengthSq()<.5;SC.update(t,_T,Sw,pw&&i?r:Tw,pw&&i||n<6&&i?r:null);let a=hC.yaw;yT.set(xw.x-Math.cos(a)*2.1-Math.sin(a)*1.2,xw.y+1.7,xw.z+Math.sin(a)*2.1-Math.cos(a)*1.2),CC.roam(t,_T,Ew?yT:null,Ew?_C.position:xw),nw.update(t,_T,xw);let o=CC.root.position;vT-=t,o.y<1.5&&lC(o.x,o.z)<-.2&&vT<0&&(vT=.22,xC.ripple(o.x,o.z,.55),o.y<.95&&xC.splash(o.clone().setY(0),.7))}for(let e of Object.values(rw))n&&e.b===tw.foe||e.update(t,_T,xw,ew);let r=iT.material;iT.rotation.y+=t*.8,r.opacity=U(r.opacity,ww.length?.85:0,1-Math.exp(-t*6)),iT.visible=r.opacity>.02,vC(_T,hC.night),yC(_T,hC.night,Math.hypot(Sw.x,Sw.z)),xC.update(t,_T),ew.update(t,_T),bC.update(t),hC.update(t,e,_T,n?tw.C:xw,Sw)}var xT=!1;{gC.add(tw.warmFu());let e=ew.warm(xw.clone().add(new R(0,1,0))),t=hx(tw);t.g.position.copy(xw),t.g.scale.setScalar(.01),bT(.016),bC.emit(1,{tex:0,at:xw,life:[.05,.05],size:[.01,.01],col:0xffffff}),hC.render(performance.now()),e(),t.end(),tw.warmFu(!0)}hC.renderer.setAnimationLoop(()=>{let e=performance.now(),t=Math.min(.05,(e-gT)/1e3);gT=e,xT||bT(t),hC.render(e)}),dw(),dC(`load`).classList.add(`done`),matchMedia(`(pointer: coarse)`).matches&&(dC(`hint`).textContent=`轻点地面行走 · 轻点灵兽迎战 · 单指拖动转视角 · 双指缩放`),setTimeout(()=>{dC(`hint`).style.opacity=`0`},14e3),Object.assign(window,{__g:{G:a4,L:c3,sfx:$,level:g8,view:hC,eff:ew,stage:tw,ui:EC,wild:rw,fight:vw,save:pC,book:sw,mine:wC,pal:nw,persist:ow,act:e=>EC.onAct(e),get battle(){return mw},get mode(){return fw},clock:c6,pos:xw,vel:Sw,fish:CC,beasts:TC,hero:SC,env:xC,fx:bC,keys:tT,go:oT,toggleNight:uw,get route(){return ww},get T(){return _T},pause:e=>{xT=e},setNight:e=>{pC.night!==!!e&&uw(),hC.night=hC.nightTo=e,hC.light()},sim:async e=>{let t=new MessageChannel,n;t.port1.onmessage=()=>n();for(let r=0;r<e*60;r++)bT(1/60),await new Promise(e=>{n=e,t.port2.postMessage(0)});t.port1.close()}}});