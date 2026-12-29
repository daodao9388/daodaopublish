import{P as y,d as Bt,U as Ze,e as Qu}from"./config.a2sozjBQ.js";import{F as Rd}from"./videos.B8KNmgCk.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ll="180",Cd=0,sh=1,Pd=2,tf=1,Id=2,ei=3,wi=0,je=1,Pe=2,yi=0,As=1,ic=2,rh=3,oh=4,Dd=5,Fi=100,Ld=101,Ud=102,Nd=103,Fd=104,Od=200,zd=201,Bd=202,kd=203,sc=204,rc=205,Hd=206,Gd=207,Vd=208,Wd=209,Xd=210,qd=211,Yd=212,$d=213,Jd=214,oc=0,ac=1,cc=2,Is=3,lc=4,hc=5,uc=6,fc=7,ef=0,Zd=1,jd=2,Si=0,Kd=1,Qd=2,tp=3,ep=4,np=5,ip=6,sp=7,nf=300,Ds=301,Ls=302,dc=303,pc=304,jo=306,mc=1e3,Bi=1001,gc=1002,dn=1003,rp=1004,Fr=1005,on=1006,ma=1007,ki=1008,In=1009,sf=1010,rf=1011,_r=1012,hl=1013,Xi=1014,zn=1015,Pr=1016,ul=1017,fl=1018,vr=1020,of=35902,af=35899,cf=1021,lf=1022,Cn=1023,xr=1026,Mr=1027,Ko=1028,dl=1029,hf=1030,pl=1031,ml=1033,bo=33776,To=33777,Ao=33778,Ro=33779,_c=35840,vc=35841,xc=35842,Mc=35843,yc=36196,Sc=37492,Ec=37496,wc=37808,bc=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Dc=37816,Lc=37817,Uc=37818,Nc=37819,Fc=37820,Oc=37821,zc=36492,Bc=36494,kc=36495,Hc=36283,Gc=36284,Vc=36285,Wc=36286,op=3200,ap=3201,uf=0,cp=1,xi="",nn="srgb",Us="srgb-linear",Io="linear",pe="srgb",ns=7680,ah=519,lp=512,hp=513,up=514,ff=515,fp=516,dp=517,pp=518,mp=519,Xc=35044,gS=35048,ch="300 es",Bn=2e3,Do=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const dr=Math.PI/180,yr=180/Math.PI;function Vn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function gl(i,t){return(i%t+t)%t}function gp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _p(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function vp(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function xp(i,t=1){return t-Math.abs(gl(i,t*2)-t)}function Mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ep(i,t){return i+Math.random()*(t-i)}function wp(i){return i*(.5-Math.random())}function bp(i){i!==void 0&&(lh=i);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(i){return i*dr}function Ap(i){return i*yr}function Rp(i){return(i&i-1)===0&&i!==0}function Cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ip(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _l={DEG2RAD:dr,RAD2DEG:yr,generateUUID:Vn,clamp:Xt,euclideanModulo:gl,mapLinear:gp,inverseLerp:_p,lerp:pr,damp:vp,pingpong:xp,smoothstep:Mp,smootherstep:yp,randInt:Sp,randFloat:Ep,randFloatSpread:wp,seededRandom:bp,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:ue,denormalize:An};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ir{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const P=Math.sqrt(M),A=Math.atan2(P,p*x);g=Math.sin(g*A)/P,a=Math.sin(a*A)/P}const v=a*x;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new C,hh=new Ir;class Kt{constructor(t,e,n,s,r,o,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],M=s[4],v=s[7],P=s[2],A=s[5],I=s[8];return r[0]=o*_+a*x+c*P,r[3]=o*g+a*M+c*A,r[6]=o*p+a*v+c*I,r[1]=l*_+h*x+u*P,r[4]=l*g+h*M+u*A,r[7]=l*p+h*v+u*I,r[2]=f*_+d*x+m*P,r[5]=f*g+d*M+m*A,r[8]=f*p+d*v+m*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Kt;function df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){const i=Lo("canvas");return i.style.display="block",i}const uh={};function Sr(i){i in uh||(uh[i]=!0,console.warn(i))}function Lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){const i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const re=Up();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class Np{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=Lo("canvas")),is.width=t.width,is.height=t.height;const s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fp=0;class vl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(va(s[o].image)):r.push(va(s[o]))}else r=va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Np.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Op=0;const xa=new C;class Be extends Bs{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Bi,s=Bi,r=on,o=ki,a=Cn,c=In,l=Be.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Vn(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mc:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mc:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=nf;Be.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(d+1)/2,P=(p+1)/2,A=(h+f)/4,I=(u+_)/4,D=(m+g)/4;return M>v&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=I/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=D/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zp extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pf extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bp extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),zr.subVectors(this.max,Gs),ss.subVectors(t.a,Gs),rs.subVectors(t.b,Gs),os.subVectors(t.c,Gs),ui.subVectors(rs,ss),fi.subVectors(os,rs),Ri.subVectors(ss,os);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ri.z,Ri.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ri.z,0,-Ri.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ri.y,Ri.x,0];return!Ma(e,ss,rs,os,zr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,ss,rs,os,zr))?!1:(Br.crossVectors(ui,fi),e=[Br.x,Br.y,Br.z],Ma(e,ss,rs,os,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new C,new C,new C,new C,new C,new C,new C,new C],Sn=new C,Or=new Ki,ss=new C,rs=new C,os=new C,ui=new C,fi=new C,Ri=new C,Gs=new C,zr=new C,Br=new C,Ci=new C;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);const a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const kp=new Ki,Vs=new C,ya=new C;class Qi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ya)),this.expandByPoint(Vs.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new C,Sa=new C,kr=new C,di=new C,Ea=new C,Hr=new C,wa=new C;class Qo{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Sa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(kr),a=di.dot(this.direction),c=-di.dot(kr),l=di.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(kr,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),Hr.subVectors(n,t),wa.crossVectors(Ea,Hr);let o=this.direction.dot(wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);const c=a*this.direction.dot(Hr.crossVectors(di,Hr));if(c<0)return null;const l=a*this.direction.dot(Ea.cross(di));if(l<0||c+l>o)return null;const h=-a*di.dot(wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Gp)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),pi.crossVectors(n,ln),pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),pi.crossVectors(n,ln)),pi.normalize(),Gr.crossVectors(ln,pi),s[0]=pi.x,s[4]=Gr.x,s[8]=ln.x,s[1]=pi.y,s[5]=Gr.y,s[9]=ln.y,s[2]=pi.z,s[6]=Gr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],M=n[7],v=n[11],P=n[15],A=s[0],I=s[4],D=s[8],w=s[12],E=s[1],U=s[5],z=s[9],k=s[13],W=s[2],Y=s[6],X=s[10],st=s[14],q=s[3],pt=s[7],yt=s[11],wt=s[15];return r[0]=o*A+a*E+c*W+l*q,r[4]=o*I+a*U+c*Y+l*pt,r[8]=o*D+a*z+c*X+l*yt,r[12]=o*w+a*k+c*st+l*wt,r[1]=h*A+u*E+f*W+d*q,r[5]=h*I+u*U+f*Y+d*pt,r[9]=h*D+u*z+f*X+d*yt,r[13]=h*w+u*k+f*st+d*wt,r[2]=m*A+_*E+g*W+p*q,r[6]=m*I+_*U+g*Y+p*pt,r[10]=m*D+_*z+g*X+p*yt,r[14]=m*w+_*k+g*st+p*wt,r[3]=x*A+M*E+v*W+P*q,r[7]=x*I+M*U+v*Y+P*pt,r[11]=x*D+M*z+v*X+P*yt,r[15]=x*w+M*k+v*st+P*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=u*g*l-_*f*l+_*c*d-a*g*d-u*c*p+a*f*p,M=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*_*l-m*u*l+m*a*d-o*_*d-h*a*p+o*u*p,P=m*u*c-h*_*c-m*a*f+o*_*f+h*a*g-o*u*g,A=e*x+n*M+s*v+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return t[0]=x*I,t[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*p-n*f*p)*I,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*I,t[4]=M*I,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*I,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*I,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*I,t[12]=P*I,t[13]=(h*_*s-m*u*s+m*n*f-e*_*f-h*n*g+e*u*g)*I,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,g=o*u,p=a*u,x=c*l,M=c*h,v=c*u,P=n.x,A=n.y,I=n.z;return s[0]=(1-(_+p))*P,s[1]=(d+v)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(m+M)*I,s[9]=(g-x)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=as.set(s[0],s[1],s[2]).length();const o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const l=1/r,h=1/o,u=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Do)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Bn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Do)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const as=new C,En=new oe,Hp=new C(0,0,0),Gp=new C(1,1,1),pi=new C,Gr=new C,ln=new C,ph=new oe,mh=new Ir;class Xn{constructor(t=0,e=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vp=0;const gh=new C,cs=new Ir,jn=new oe,Vr=new C,Ws=new C,Wp=new C,Xp=new Ir,_h=new C(1,0,0),vh=new C(0,1,0),xh=new C(0,0,1),Mh={type:"added"},qp={type:"removed"},ls={type:"childadded",child:null},ba={type:"childremoved",child:null};class Ae extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new C,e=new Xn,n=new Ir,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ws,Vr,this.up):jn.lookAt(Vr,Ws,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(jn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new C(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new C,Kn=new C,Ta=new C,Qn=new C,hs=new C,us=new C,yh=new C,Aa=new C,Ra=new C,Ca=new C,Pa=new le,Ia=new le,Da=new le;class yn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Kn.subVectors(n,e),Ta.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Kn),c=wn.dot(Ta),l=Kn.dot(Kn),h=Kn.dot(Ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),Ia.setScalar(0),Da.setScalar(0),Pa.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Kn.subVectors(t,e),wn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),wn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;hs.subVectors(s,n),us.subVectors(r,n),Aa.subVectors(t,n);const c=hs.dot(Aa),l=us.dot(Aa);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,s);const h=hs.dot(Ra),u=us.dot(Ra);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(hs,o);Ca.subVectors(t,r);const d=hs.dot(Ca),m=us.dot(Ca);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(us,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return yh.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(yh,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=gl(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=La(o,r,t+1/3),this.g=La(o,r,t),this.b=La(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return re.workingToColorSpace(Ge.copy(this),t),Math.round(Xt(Ge.r*255,0,255))*65536+Math.round(Xt(Ge.g*255,0,255))*256+Math.round(Xt(Ge.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=nn){re.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Wr);const n=pr(mi.h,Wr.h,e),s=pr(mi.s,Wr.s,e),r=pr(mi.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new Ot;Ot.NAMES=mf;let Yp=0;class bi extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=As,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ml extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new C,Xr=new it;let $p=0;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class gf extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _f extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Jp=0;const _n=new oe,Ua=new Ae,fs=new C,hn=new Ki,Xs=new Ki,Ue=new C;class ge extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?_f:gf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(hn.min,Xs.min),hn.expandByPoint(Ue),Ue.addVectors(hn.max,Xs.max),hn.expandByPoint(Ue)):(hn.expandByPoint(Xs.min),hn.expandByPoint(Xs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),Ue.add(fs)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new C,c[D]=new C;const l=new C,h=new C,u=new C,f=new it,d=new it,m=new it,_=new C,g=new C;function p(D,w,E){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(U),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(U),a[D].add(_),a[w].add(_),a[E].add(_),c[D].add(g),c[w].add(g),c[E].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,w=x.length;D<w;++D){const E=x[D],U=E.start,z=E.count;for(let k=U,W=U+z;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new C,v=new C,P=new C,A=new C;function I(D){P.fromBufferAttribute(s,D),A.copy(P);const w=a[D];M.copy(w),M.sub(P.multiplyScalar(P.dot(w))).normalize(),v.crossVectors(A,w);const U=v.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,w=x.length;D<w;++D){const E=x[D],U=E.start,z=E.count;for(let k=U,W=U+z;k<W;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new oe,Pi=new Qo,qr=new Qi,Eh=new C,Yr=new C,$r=new C,Jr=new C,Na=new C,Zr=new C,wh=new C,jr=new C;class fe extends Ae{constructor(t=new ge,e=new Ml){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Na.fromBufferAttribute(u,t),o?Zr.addScaledVector(Na,h):Zr.addScaledVector(Na.sub(e),h))}e.add(Zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(qr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(qr,Eh)===null||Pi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,P=M;v<P;v+=3){const A=a.getX(v),I=a.getX(v+1),D=a.getX(v+2);s=Kr(this,p,t,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Kr(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,P=M;v<P;v+=3){const A=v,I=v+1,D=v+2;s=Kr(this,p,t,n,l,h,u,A,I,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;s=Kr(this,o,t,n,l,h,u,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Zp(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===wi,a),c===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:i}}function Kr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,$r),i.getVertexPosition(l,Jr);const h=Zp(i,t,e,n,Yr,$r,Jr,wh);if(h){const u=new C;yn.getBarycoord(wh,Yr,$r,Jr,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,u,new it)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,c,l,u,new it)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new C,materialIndex:0};yn.getNormal(Yr,$r,Jr,f.normal),h.face=f,h.barycoord=u}return h}class Dt extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function m(_,g,p,x,M,v,P,A,I,D,w){const E=v/I,U=P/D,z=v/2,k=P/2,W=A/2,Y=I+1,X=D+1;let st=0,q=0;const pt=new C;for(let yt=0;yt<X;yt++){const wt=yt*U-k;for(let Jt=0;Jt<Y;Jt++){const ne=Jt*E-z;pt[_]=ne*x,pt[g]=wt*M,pt[p]=W,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[g]=0,pt[p]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(Jt/I),u.push(1-yt/D),st+=1}}for(let yt=0;yt<D;yt++)for(let wt=0;wt<I;wt++){const Jt=f+wt+Y*yt,ne=f+wt+Y*(yt+1),he=f+(wt+1)+Y*(yt+1),ie=f+(wt+1)+Y*yt;c.push(Jt,ne,ie),c.push(ne,he,ie),q+=6}a.addGroup(d,q,w),d+=q,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Ns(i[e]);for(const s in n)t[s]=n[s]}return t}function jp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Kp={clone:Ns,merge:Je};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xf extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new C,bh=new it,Th=new it;class Mn extends xf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Th),e.subVectors(Th,bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class e0 extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new Mn(ds,ps,t,e);r.layers=this.layers,this.add(r);const o=new Mn(ds,ps,t,e);o.layers=this.layers,this.add(o);const a=new Mn(ds,ps,t,e);a.layers=this.layers,this.add(a);const c=new Mn(ds,ps,t,e);c.layers=this.layers,this.add(c);const l=new Mn(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Mf extends Be{constructor(t=[],e=Ds,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class n0 extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:yi});r.uniforms.tEquirect.value=e;const o=new fe(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=on),new e0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class vt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i0={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class yl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _S extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class s0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new C;class Uo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class r0 extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ms;const qs=new C,gs=new C,_s=new C,vs=new it,Ys=new it,yf=new oe,Qr=new C,$s=new C,to=new C,Ah=new it,Oa=new it,Rh=new it;class vS extends Ae{constructor(t=new r0){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new s0(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Uo(n,3,0,!1)),ms.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;eo(Qr.set(-.5,-.5,0),_s,o,gs,s,r),eo($s.set(.5,-.5,0),_s,o,gs,s,r),eo(to.set(.5,.5,0),_s,o,gs,s,r),Ah.set(0,0),Oa.set(1,0),Rh.set(1,1);let a=t.ray.intersectTriangle(Qr,$s,to,!1,qs);if(a===null&&(eo($s.set(-.5,.5,0),_s,o,gs,s,r),Oa.set(0,1),a=t.ray.intersectTriangle(Qr,to,$s,!1,qs),a===null))return;const c=t.ray.origin.distanceTo(qs);c<t.near||c>t.far||e.push({distance:c,point:qs.clone(),uv:yn.getInterpolation(qs,Qr,$s,to,Ah,Oa,Rh,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function eo(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*vs.x-s*vs.y,Ys.y=s*vs.x+r*vs.y):Ys.copy(vs),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(yf)}class Sf extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ch extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new oe,Ph=new oe,no=[],Ih=new Ki,o0=new oe,Js=new fe,Zs=new Qi;class xS extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ch(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Ih.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Zs.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Ph.multiplyMatrices(n,xs),Js.matrixWorld=Ph,Js.raycast(t,no);for(let o=0,a=no.length;o<a;o++){const c=no[o];c.instanceId=r,c.object=this,e.push(c)}no.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ch(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sf(new Float32Array(s*this.count),s,this.count,Ko,zn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const za=new C,a0=new C,c0=new Kt;class Ui{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=za.subVectors(n,e).cross(a0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||c0.getNormalMatrix(t),s=this.coplanarPoint(za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Qi,l0=new it(.5,.5),io=new C;class Sl{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],M=r[13],v=r[14],P=r[15];if(s[0].setComponents(l-o,d-h,p-m,P-x).normalize(),s[1].setComponents(l+o,d+h,p+m,P+x).normalize(),s[2].setComponents(l+a,d+u,p+_,P+M).normalize(),s[3].setComponents(l-a,d-u,p-_,P-M).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,P-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,P-v).normalize(),e===Bn)s[5].setComponents(l+c,d+f,p+g,P+v).normalize();else if(e===Do)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=l0.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class El extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const No=new C,Fo=new C,Dh=new oe,js=new Qo,so=new Qi,Ba=new C,Lh=new C;class Ef extends Ae{constructor(t=new ge,e=new El){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)No.fromBufferAttribute(e,s-1),Fo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=No.distanceTo(Fo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;Dh.copy(s).invert(),js.copy(t.ray).applyMatrix4(Dh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){const p=h.getX(_),x=h.getX(_+1),M=ro(this,t,js,c,p,x,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=ro(this,t,js,c,_,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){const p=ro(this,t,js,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=ro(this,t,js,c,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ro(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(No.fromBufferAttribute(a,s),Fo.fromBufferAttribute(a,r),e.distanceSqToSegment(No,Fo,Ba,Lh)>n)return;Ba.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ba);if(!(l<t.near||l>t.far))return{distance:l,point:Lh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class wf extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new oe,qc=new Qo,oo=new Qi,ao=new C;class h0 extends Ae{constructor(t=new ge,e=new wf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Uh.copy(s).invert(),qc.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=l.getX(m);ao.fromBufferAttribute(u,g),Nh(ao,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)ao.fromBufferAttribute(u,m),Nh(ao,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nh(i,t,e,n,s,r,o){const a=qc.distanceSqToPoint(i);if(a<e){const c=new C;qc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class u0 extends Be{constructor(t,e,n,s,r=on,o=on,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class f0 extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bf extends Be{constructor(t,e,n=Xi,s,r,o,a=dn,c=dn,l,h=xr,u=1){if(h!==xr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tf extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Rn extends ge{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,_=s+1,g=new C,p=new C;for(let x=0;x<=m;x++){let M=0,v=0,P=0,A=0;if(x<=n){const w=x/n,E=w*Math.PI/2;v=-h-t*Math.cos(E),P=t*Math.sin(E),A=-t*Math.cos(E),M=w*u}else if(x<=n+r){const w=(x-n)/r;v=-h+w*e,P=t,A=0,M=u+w*f}else{const w=(x-n-r)/n,E=w*Math.PI/2;v=h+t*Math.sin(E),P=t*Math.cos(E),A=t*Math.sin(E),M=u+f+w*u}const I=Math.max(0,Math.min(1,M/d));let D=0;x===0?D=.5/s:x===m&&(D=-.5/s);for(let w=0;w<=s;w++){const E=w/s,U=E*Math.PI*2,z=Math.sin(U),k=Math.cos(U);p.x=-P*k,p.y=v,p.z=P*z,a.push(p.x,p.y,p.z),g.set(-P*k,A,P*z),g.normalize(),c.push(g.x,g.y,g.z),l.push(E+D,I)}if(x>0){const w=(x-1)*_;for(let E=0;E<s;E++){const U=w+E,z=w+E+1,k=x*_+E,W=x*_+E+1;o.push(U,z,k),o.push(z,W,k)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ta extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new C,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ct extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function x(){const v=new C,P=new C;let A=0;const I=(e-t)/n;for(let D=0;D<=r;D++){const w=[],E=D/r,U=E*(e-t)+t;for(let z=0;z<=s;z++){const k=z/s,W=k*c+a,Y=Math.sin(W),X=Math.cos(W);P.x=U*Y,P.y=-E*n+g,P.z=U*X,u.push(P.x,P.y,P.z),v.set(Y,I,X).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-E),w.push(m++)}_.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const E=_[w][D],U=_[w+1][D],z=_[w+1][D+1],k=_[w][D+1];(t>0||w!==0)&&(h.push(E,U,k),A+=3),(e>0||w!==r-1)&&(h.push(U,z,k),A+=3)}l.addGroup(p,A,0),p+=A}function M(v){const P=m,A=new it,I=new C;let D=0;const w=v===!0?t:e,E=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),m++;const U=m;for(let z=0;z<=s;z++){const W=z/s*c+a,Y=Math.cos(W),X=Math.sin(W);I.x=w*X,I.y=g*E,I.z=w*Y,u.push(I.x,I.y,I.z),f.push(0,E,0),A.x=Y*.5+.5,A.y=X*.5*E+.5,d.push(A.x,A.y),m++}for(let z=0;z<s;z++){const k=P+z,W=U+z;v===!0?h.push(W,W+1,k):h.push(W+1,W,k),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qe extends ct{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new C,v=new C,P=new C;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],v),d(e[A+2],P),c(M,v,P,x)}function c(x,M,v,P){const A=P+1,I=[];for(let D=0;D<=A;D++){I[D]=[];const w=x.clone().lerp(v,D/A),E=M.clone().lerp(v,D/A),U=A-D;for(let z=0;z<=U;z++)z===0&&D===A?I[D][z]=w:I[D][z]=w.clone().lerp(E,z/U)}for(let D=0;D<A;D++)for(let w=0;w<2*(A-D)-1;w++){const E=Math.floor(w/2);w%2===0?(f(I[D][E+1]),f(I[D+1][E]),f(I[D][E])):(f(I[D][E+1]),f(I[D+1][E+1]),f(I[D+1][E]))}}function l(x){const M=new C;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new C;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=g(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(v,1-P)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],P=o[x+4],A=Math.max(M,v,P),I=Math.min(M,v,P);A>.9&&I<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const x=new C,M=new C,v=new C,P=new C,A=new it,I=new it,D=new it;for(let w=0,E=0;w<r.length;w+=9,E+=6){x.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),A.set(o[E+0],o[E+1]),I.set(o[E+2],o[E+3]),D.set(o[E+4],o[E+5]),P.copy(x).add(M).add(v).divideScalar(3);const U=g(P);_(A,E+0,x,U),_(I,E+2,M,U),_(D,E+4,v,U)}}function _(x,M,v,P){P<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class Dr extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Dr(t.radius,t.detail)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new it:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],o=[],a=new C,c=new oe;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wl extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class d0 extends wl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const co=new C,ka=new bl,Ha=new bl,Ga=new bl;class Af extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(co.subVectors(s[0],s[1]).add(s[0]),l=co);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ka.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),Ha.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),Ga.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ha.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ga.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ka.calc(c),Ha.calc(c),Ga.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function p0(i,t){const e=1-i;return e*e*t}function m0(i,t){return 2*(1-i)*i*t}function g0(i,t){return i*i*t}function mr(i,t,e,n){return p0(i,t)+m0(i,e)+g0(i,n)}function _0(i,t){const e=1-i;return e*e*e*t}function v0(i,t){const e=1-i;return 3*e*e*i*t}function x0(i,t){return 3*(1-i)*i*i*t}function M0(i,t){return i*i*i*t}function gr(i,t,e,n,s){return _0(i,t)+v0(i,e)+x0(i,n)+M0(i,s)}class Rf extends Yn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class y0 extends Yn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cf extends Yn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S0 extends Yn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pf extends Yn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends Yn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fh(a,c.x,l.x,h.x,u.x),Fh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var Oo=Object.freeze({__proto__:null,ArcCurve:d0,CatmullRomCurve3:Af,CubicBezierCurve:Rf,CubicBezierCurve3:y0,EllipseCurve:wl,LineCurve:Cf,LineCurve3:S0,QuadraticBezierCurve:Pf,QuadraticBezierCurve3:If,SplineCurve:Df});class E0 extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this}}class Oh extends E0{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Cf(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Pf(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Rf(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Df(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new wl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hi extends Oh{constructor(t){super(t),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Oh().fromJSON(s))}return this}}function w0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Lf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=C0(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Er(r,o,e,a,c,l,0),o}function Lf(i,t,e,n,s){let r;if(s===k0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zh(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(br(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Ee(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&U0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?T0(i,n,s,r):b0(i)){t.push(c.i,i.i,l.i),br(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=A0(Yi(i),t),Er(i,t,e,n,s,r,2)):o===2&&R0(i,t,e,n,s,r):Er(Yi(i),t,e,n,s,r,1);break}}}function b0(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&rr(s,a,r,c,o,l,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),_=Math.max(a,c,l),g=Math.max(h,u,f),p=Yc(d,m,t,e,n),x=Yc(_,g,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&rr(a,h,c,u,l,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&rr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&rr(a,h,c,u,l,f,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&rr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function A0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Fs(n,s)&&Nf(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),br(e),br(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function R0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O0(o,a)){let c=Ff(o,a);o=Yi(o,o.next),c=Yi(c,c.next),Er(o,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function C0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Lf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(F0(l))}s.sort(P0);for(let r=0;r<s.length;r++)e=I0(s[r],e);return e}function P0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function I0(i,t){const e=D0(i,t);if(!e)return t;const n=Ff(e,i);return Yi(n,n.next),Yi(e,e.next)}function D0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Uf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&L0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function L0(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function U0(i,t,e,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N0(s)}function N0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Yc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function F0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function rr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Uf(i,t,e,n,s,r,o,a)}function O0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!z0(i,t)&&(wr(i,t)&&wr(t,i)&&B0(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Fs(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){const s=ho(Ee(i,t,e)),r=ho(Ee(i,t,n)),o=ho(Ee(e,n,i)),a=ho(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||o===0&&lo(e,i,n)||a===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function z0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function B0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ff(i,t){const e=$c(i.i,i.x,i.y),n=$c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){const s=$c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function k0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class H0{static triangulate(t,e,n=2){return w0(t,e,n)}}class si{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return si.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Bh(t),kh(n,t);let o=t.length;e.forEach(Bh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,kh(n,e[c]);const a=H0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ts extends ge{constructor(t=new hi([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:G0;let M,v=!1,P,A,I,D;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,P=p.computeFrenetFrames(h,!1),A=new C,I=new C,D=new C),f||(g=0,d=0,m=0,_=0);const w=a.extractPoints(l);let E=w.shape;const U=w.holes;if(!si.isClockWise(E)){E=E.reverse();for(let et=0,K=U.length;et<K;et++){const j=U[et];si.isClockWise(j)&&(U[et]=j.reverse())}}function k(et){const j=10000000000000001e-36;let Z=et[0];for(let ft=1;ft<=et.length;ft++){const rt=ft%et.length,dt=et[rt],Yt=dt.x-Z.x,qt=dt.y-Z.y,R=Yt*Yt+qt*qt,S=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Z.x),Math.abs(Z.y)),B=j*S*S;if(R<=B){et.splice(rt,1),ft--;continue}Z=dt}}k(E),U.forEach(k);const W=U.length,Y=E;for(let et=0;et<W;et++){const K=U[et];E=E.concat(K)}function X(et,K,j){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(K,j)}const st=E.length;function q(et,K,j){let Z,ft,rt;const dt=et.x-K.x,Yt=et.y-K.y,qt=j.x-et.x,R=j.y-et.y,S=dt*dt+Yt*Yt,B=dt*R-Yt*qt;if(Math.abs(B)>Number.EPSILON){const V=Math.sqrt(S),tt=Math.sqrt(qt*qt+R*R),$=K.x-Yt/V,It=K.y+dt/V,ut=j.x-R/tt,Rt=j.y+qt/tt,Ct=((ut-$)*R-(Rt-It)*qt)/(dt*R-Yt*qt);Z=$+dt*Ct-et.x,ft=It+Yt*Ct-et.y;const ot=Z*Z+ft*ft;if(ot<=2)return new it(Z,ft);rt=Math.sqrt(ot/2)}else{let V=!1;dt>Number.EPSILON?qt>Number.EPSILON&&(V=!0):dt<-Number.EPSILON?qt<-Number.EPSILON&&(V=!0):Math.sign(Yt)===Math.sign(R)&&(V=!0),V?(Z=-Yt,ft=dt,rt=Math.sqrt(S)):(Z=dt,ft=Yt,rt=Math.sqrt(S/2))}return new it(Z/rt,ft/rt)}const pt=[];for(let et=0,K=Y.length,j=K-1,Z=et+1;et<K;et++,j++,Z++)j===K&&(j=0),Z===K&&(Z=0),pt[et]=q(Y[et],Y[j],Y[Z]);const yt=[];let wt,Jt=pt.concat();for(let et=0,K=W;et<K;et++){const j=U[et];wt=[];for(let Z=0,ft=j.length,rt=ft-1,dt=Z+1;Z<ft;Z++,rt++,dt++)rt===ft&&(rt=0),dt===ft&&(dt=0),wt[Z]=q(j[Z],j[rt],j[dt]);yt.push(wt),Jt=Jt.concat(wt)}let ne;if(g===0)ne=si.triangulateShape(Y,U);else{const et=[],K=[];for(let j=0;j<g;j++){const Z=j/g,ft=d*Math.cos(Z*Math.PI/2),rt=m*Math.sin(Z*Math.PI/2)+_;for(let dt=0,Yt=Y.length;dt<Yt;dt++){const qt=X(Y[dt],pt[dt],rt);Ft(qt.x,qt.y,-ft),Z===0&&et.push(qt)}for(let dt=0,Yt=W;dt<Yt;dt++){const qt=U[dt];wt=yt[dt];const R=[];for(let S=0,B=qt.length;S<B;S++){const V=X(qt[S],wt[S],rt);Ft(V.x,V.y,-ft),Z===0&&R.push(V)}Z===0&&K.push(R)}}ne=si.triangulateShape(et,K)}const he=ne.length,ie=m+_;for(let et=0;et<st;et++){const K=f?X(E[et],Jt[et],ie):E[et];v?(I.copy(P.normals[0]).multiplyScalar(K.x),A.copy(P.binormals[0]).multiplyScalar(K.y),D.copy(M[0]).add(I).add(A),Ft(D.x,D.y,D.z)):Ft(K.x,K.y,0)}for(let et=1;et<=h;et++)for(let K=0;K<st;K++){const j=f?X(E[K],Jt[K],ie):E[K];v?(I.copy(P.normals[et]).multiplyScalar(j.x),A.copy(P.binormals[et]).multiplyScalar(j.y),D.copy(M[et]).add(I).add(A),Ft(D.x,D.y,D.z)):Ft(j.x,j.y,u/h*et)}for(let et=g-1;et>=0;et--){const K=et/g,j=d*Math.cos(K*Math.PI/2),Z=m*Math.sin(K*Math.PI/2)+_;for(let ft=0,rt=Y.length;ft<rt;ft++){const dt=X(Y[ft],pt[ft],Z);Ft(dt.x,dt.y,u+j)}for(let ft=0,rt=U.length;ft<rt;ft++){const dt=U[ft];wt=yt[ft];for(let Yt=0,qt=dt.length;Yt<qt;Yt++){const R=X(dt[Yt],wt[Yt],Z);v?Ft(R.x,R.y+M[h-1].y,M[h-1].x+j):Ft(R.x,R.y,u+j)}}}J(),nt();function J(){const et=s.length/3;if(f){let K=0,j=st*K;for(let Z=0;Z<he;Z++){const ft=ne[Z];At(ft[2]+j,ft[1]+j,ft[0]+j)}K=h+g*2,j=st*K;for(let Z=0;Z<he;Z++){const ft=ne[Z];At(ft[0]+j,ft[1]+j,ft[2]+j)}}else{for(let K=0;K<he;K++){const j=ne[K];At(j[2],j[1],j[0])}for(let K=0;K<he;K++){const j=ne[K];At(j[0]+st*h,j[1]+st*h,j[2]+st*h)}}n.addGroup(et,s.length/3-et,0)}function nt(){const et=s.length/3;let K=0;Et(Y,K),K+=Y.length;for(let j=0,Z=U.length;j<Z;j++){const ft=U[j];Et(ft,K),K+=ft.length}n.addGroup(et,s.length/3-et,1)}function Et(et,K){let j=et.length;for(;--j>=0;){const Z=j;let ft=j-1;ft<0&&(ft=et.length-1);for(let rt=0,dt=h+g*2;rt<dt;rt++){const Yt=st*rt,qt=st*(rt+1),R=K+Z+Yt,S=K+ft+Yt,B=K+ft+qt,V=K+Z+qt;te(R,S,B,V)}}}function Ft(et,K,j){c.push(et),c.push(K),c.push(j)}function At(et,K,j){_e(et),_e(K),_e(j);const Z=s.length/3,ft=x.generateTopUV(n,s,Z-3,Z-2,Z-1);L(ft[0]),L(ft[1]),L(ft[2])}function te(et,K,j,Z){_e(et),_e(K),_e(Z),_e(K),_e(j),_e(Z);const ft=s.length/3,rt=x.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);L(rt[0]),L(rt[1]),L(rt[3]),L(rt[1]),L(rt[2]),L(rt[3])}function _e(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function L(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return V0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new ts(n,t.options)}}const G0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,c),new it(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new it(o,1-c),new it(l,1-u),new it(f,1-m),new it(_,1-p)]:[new it(a,1-c),new it(h,1-u),new it(d,1-m),new it(g,1-p)]}};function V0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class na extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new na(t.radius,t.detail)}}class Tl extends ge{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new C,f=new it,d=new C,m=new C,_=new C;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){const M=n+x*h*s,v=Math.sin(M),P=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*P,o.push(u.x,u.y,u.z),f.x=x/e,f.y=A/(t.length-1),a.push(f.x,f.y);const I=c[3*A+0]*v,D=c[3*A+1],w=c[3*A+0]*P;l.push(I,D,w)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,P=v,A=v+t.length,I=v+t.length+1,D=v+1;r.push(P,A,D),r.push(I,D,A)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*f-o;for(let M=0;M<l;M++){const v=M*u-r;m.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,v=x+l*(p+1),P=x+1+l*(p+1),A=x+1+l*p;d.push(M,v,A),d.push(v,P,A)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class ia extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new C,m=new it;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const x=p+g,M=x,v=x+n+1,P=x+n+2,A=x+1;a.push(M,v,A),a.push(v,P,A)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sa extends ge{constructor(t=new hi([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const x=m[g];si.isClockWise(x)===!0&&(m[g]=x.reverse())}const _=si.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){const x=d[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){const x=_[g],M=x[0]+u,v=x[1]+u,P=x[2]+u;n.push(M,v,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return W0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new sa(n,t.curveSegments)}}function W0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Lt extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new C,f=new C,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+v,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],P=h[p+1][x],A=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,A),(p!==n-1||c<Math.PI)&&d.push(v,P,A)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ke extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Of extends ge{constructor(t=new If(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,c=new C,l=new it;let h=new C;const u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),p()}function g(M){h=t.getPointAt(M/e,h);const v=o.normals[M],P=o.binormals[M];for(let A=0;A<=s;A++){const I=A/s*Math.PI*2,D=Math.sin(I),w=-Math.cos(I);c.x=w*v.x+D*P.x,c.y=w*v.y+D*P.y,c.z=w*v.z+D*P.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const P=(s+1)*(M-1)+(v-1),A=(s+1)*M+(v-1),I=(s+1)*M+v,D=(s+1)*(M-1)+v;m.push(P,A,D),m.push(A,I,D)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Of(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ze extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class MS extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class X0 extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class q0 extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Al extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Y0 extends Al{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Va=new oe,Hh=new C,Gh=new C;class zf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vh=new oe,Ks=new C,Wa=new C;class $0 extends zf{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),Wa.copy(n.position),Wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wa),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,n.coordinateSystem,n.reversedDepth)}}class Bf extends Al{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kf extends xf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class J0 extends zf{constructor(){super(new kf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Z0 extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new J0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class j0 extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Wh=new oe;class K0{constructor(t,e,n=0,s=1/0){this.ray=new Qo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,n=[]){return Jc(t,this,n,e),n.sort(Xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jc(t[s],this,n,e);return n.sort(Xh),n}}function Xh(i,t){return i.distance-t.distance}function Jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Jc(r[o],t,e,!0)}}const qh=new C,uo=new C,Ms=new C,ys=new C,Xa=new C,Q0=new C,tm=new C;class yS{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qh.subVectors(t,this.start),uo.subVectors(this.end,this.start);const n=uo.dot(uo);let r=uo.dot(qh)/n;return e&&(r=Xt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Q0,n=tm){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,h=t.end;Ms.subVectors(l,a),ys.subVectors(h,c),Xa.subVectors(a,c);const u=Ms.dot(Ms),f=ys.dot(ys),d=ys.dot(Xa);if(u<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(u<=s)r=0,o=d/f,o=Xt(o,0,1);else{const m=Ms.dot(Xa);if(f<=s)o=0,r=Xt(-m/u,0,1);else{const _=Ms.dot(ys),g=u*f-_*_;g!==0?r=Xt((_*d-m*f)/g,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=Xt(-m/u,0,1)):o>1&&(o=1,r=Xt((_-m)/u,0,1))}}return e.copy(a).add(Ms.multiplyScalar(r)),n.copy(c).add(ys.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Yh(i,t,e,n){const s=em(n);switch(e){case cf:return i*t;case Ko:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case hf:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case xc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zc:case Bc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case In:case sf:return{byteLength:1,components:1};case _r:case rf:case Pr:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case Xi:case hl:case zn:return{byteLength:4,components:1};case of:case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ll);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nm(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Jm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,eg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ng=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M_=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,E_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,w_=`#define PHONG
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
}`,b_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,R_=`#define TOON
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
}`,C_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,L_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,U_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:cm,aomap_fragment:lm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:vm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:ym,color_fragment:Sm,color_pars_fragment:Em,color_pars_vertex:wm,color_vertex:bm,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Dm,colorspace_fragment:Lm,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:Bm,fog_vertex:km,fog_pars_vertex:Hm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:$m,lights_toon_fragment:Zm,lights_toon_pars_fragment:jm,lights_phong_fragment:Km,lights_phong_pars_fragment:Qm,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:cg,map_fragment:lg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:fg,metalnessmap_fragment:dg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:_g,morphtarget_pars_vertex:vg,morphtarget_vertex:xg,normal_fragment_begin:Mg,normal_fragment_maps:yg,normal_pars_fragment:Sg,normal_pars_vertex:Eg,normal_vertex:wg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Ig,premultiplied_alpha_fragment:Dg,project_vertex:Lg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:$g,tonemapping_pars_fragment:Jg,transmission_fragment:Zg,transmission_pars_fragment:jg,uv_pars_fragment:Kg,uv_pars_vertex:Qg,uv_vertex:t_,worldpos_vertex:e_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:o_,cube_frag:a_,depth_vert:c_,depth_frag:l_,distanceRGBA_vert:h_,distanceRGBA_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:x_,meshmatcap_vert:M_,meshmatcap_frag:y_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:w_,meshphong_frag:b_,meshphysical_vert:T_,meshphysical_frag:A_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:P_,points_frag:I_,shadow_vert:D_,shadow_frag:L_,sprite_vert:U_,sprite_frag:N_},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},On={basic:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Je([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Je([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Je([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Je([gt.common,gt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Je([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};On.physical={uniforms:Je([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const fo={r:0,b:0,g:0},Di=new Xn,F_=new oe;function O_(i,t,e,n,s,r,o){const a=new Ot(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const P=m(M);P===null?p(a,c):P&&P.isColor&&(p(P,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){const P=m(v);P&&(P.isCubeTexture||P.mapping===jo)?(h===void 0&&(h=new fe(new Dt(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ns(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(v.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(Di)),h.material.toneMapped=re.getTransfer(P.colorSpace)!==pe,(u!==P||f!==P.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new fe(new li(2,2),new qn({name:"BackgroundMaterial",uniforms:Ns(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(P.colorSpace)!==pe,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(fo,vf(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g,dispose:x}}function z_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(E,U,z,k,W){let Y=!1;const X=u(k,z,U);r!==X&&(r=X,l(r.object)),Y=d(E,k,z,W),Y&&m(E,k,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(E,U,z,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,U,z){const k=z.wireframe===!0;let W=n[E.id];W===void 0&&(W={},n[E.id]=W);let Y=W[U.id];Y===void 0&&(Y={},W[U.id]=Y);let X=Y[k];return X===void 0&&(X=f(c()),Y[k]=X),X}function f(E){const U=[],z=[],k=[];for(let W=0;W<e;W++)U[W]=0,z[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,U,z,k){const W=r.attributes,Y=U.attributes;let X=0;const st=z.getAttributes();for(const q in st)if(st[q].location>=0){const yt=W[q];let wt=Y[q];if(wt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(wt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(wt=E.instanceColor)),yt===void 0||yt.attribute!==wt||wt&&yt.data!==wt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function m(E,U,z,k){const W={},Y=U.attributes;let X=0;const st=z.getAttributes();for(const q in st)if(st[q].location>=0){let yt=Y[q];yt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor));const wt={};wt.attribute=yt,yt&&yt.data&&(wt.data=yt.data),W[q]=wt,X++}r.attributes=W,r.attributesNum=X,r.index=k}function _(){const E=r.newAttributes;for(let U=0,z=E.length;U<z;U++)E[U]=0}function g(E){p(E,0)}function p(E,U){const z=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;z[E]=1,k[E]===0&&(i.enableVertexAttribArray(E),k[E]=1),W[E]!==U&&(i.vertexAttribDivisor(E,U),W[E]=U)}function x(){const E=r.newAttributes,U=r.enabledAttributes;for(let z=0,k=U.length;z<k;z++)U[z]!==E[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function M(E,U,z,k,W,Y,X){X===!0?i.vertexAttribIPointer(E,U,z,W,Y):i.vertexAttribPointer(E,U,z,k,W,Y)}function v(E,U,z,k){_();const W=k.attributes,Y=z.getAttributes(),X=U.defaultAttributeValues;for(const st in Y){const q=Y[st];if(q.location>=0){let pt=W[st];if(pt===void 0&&(st==="instanceMatrix"&&E.instanceMatrix&&(pt=E.instanceMatrix),st==="instanceColor"&&E.instanceColor&&(pt=E.instanceColor)),pt!==void 0){const yt=pt.normalized,wt=pt.itemSize,Jt=t.get(pt);if(Jt===void 0)continue;const ne=Jt.buffer,he=Jt.type,ie=Jt.bytesPerElement,J=he===i.INT||he===i.UNSIGNED_INT||pt.gpuType===hl;if(pt.isInterleavedBufferAttribute){const nt=pt.data,Et=nt.stride,Ft=pt.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<q.locationSize;At++)p(q.location+At,nt.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<q.locationSize;At++)g(q.location+At);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let At=0;At<q.locationSize;At++)M(q.location+At,wt/q.locationSize,he,yt,Et*ie,(Ft+wt/q.locationSize*At)*ie,J)}else{if(pt.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt,pt.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let nt=0;nt<q.locationSize;nt++)g(q.location+nt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let nt=0;nt<q.locationSize;nt++)M(q.location+nt,wt/q.locationSize,he,yt,wt*ie,wt/q.locationSize*nt*ie,J)}}else if(X!==void 0){const yt=X[st];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(q.location,yt);break;case 3:i.vertexAttrib3fv(q.location,yt);break;case 4:i.vertexAttrib4fv(q.location,yt);break;default:i.vertexAttrib1fv(q.location,yt)}}}}x()}function P(){D();for(const E in n){const U=n[E];for(const z in U){const k=U[z];for(const W in k)h(k[W].object),delete k[W];delete U[z]}delete n[E]}}function A(E){if(n[E.id]===void 0)return;const U=n[E.id];for(const z in U){const k=U[z];for(const W in k)h(k[W].object),delete k[W];delete U[z]}delete n[E.id]}function I(E){for(const U in n){const z=n[U];if(z[E.id]===void 0)continue;const k=z[E.id];for(const W in k)h(k[W].object),delete k[W];delete z[E.id]}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function B_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Cn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const D=I===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==In&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zn&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function H_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ui,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const x=r?0:n,M=x*4;let v=p.clippingState||null;c.value=v,v=h(m,f,M,d);for(let P=0;P!==M;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function G_(i){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=Ds:a===pc&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===dc||a===pc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new n0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ws=4,$h=[.125,.215,.35,.446,.526,.582],Oi=20,qa=new kf,Jh=new Ot;let Ya=null,$a=0,Ja=0,Za=!1;const Ni=(1+Math.sqrt(5))/2,Ss=1/Ni,Zh=[new C(-Ni,Ss,0),new C(Ni,Ss,0),new C(-Ss,0,Ni),new C(Ss,0,Ni),new C(0,Ni,-Ss),new C(0,Ni,Ss),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],V_=new C;class jh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=V_}=r;Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,$a,Ja),this._renderer.xr.enabled=Za,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Pr,format:Cn,colorSpace:Us,depthBuffer:!1},s=Kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W_(r)),this._blurMaterial=X_(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,n,s,r){const c=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jh),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Ml({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new fe(new Dt,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(Jh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const P=this._cubeSize;po(s,v*P,M>2?P:0,P,P),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ds||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(s-r-1)%Zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new fe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const p=[];let x=0;for(let I=0;I<Oi;++I){const D=I/_,w=Math.exp(-D*D/2);p.push(w),I===0?x+=w:I<g&&(x+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const v=this._sizeLods[s],P=3*v*(s>M-ws?s-M+ws:0),A=4*(this._cubeSize-v);po(e,P,A,3*v,2*v),c.setRenderTarget(e),c.render(u,qa)}}function W_(i){const t=[],e=[],n=[];let s=i;const r=i-ws+1+$h.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ws?c=$h[o-i+ws-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),M=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){const I=A%3*2/3-1,D=A>2?0:-1,w=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];x.set(w,_*m*A),M.set(f,g*m*A);const E=[A,A,A,A,A,A];v.set(E,p*m*A)}const P=new ge;P.setAttribute("position",new ke(x,_)),P.setAttribute("uv",new ke(M,g)),P.setAttribute("faceIndex",new ke(v,p)),t.push(P),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kh(i,t,e){const n=new qi(i,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function X_(i,t,e){const n=new Float32Array(Oi),s=new C(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Qh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function tu(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Rl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function q_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===dc||c===pc,h=c===Ds||c===Ls;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new jh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new jh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Y_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $_(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const P=x[M+0],A=x[M+1],I=x[M+2];f.push(P,A,A,I,I,P)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const P=M+0,A=M+1,I=M+2;f.push(P,A,A,I,I,P)}}else return;const g=new(df(f)?_f:gf)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function J_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j_(i,t,e){const n=new WeakMap,s=new le;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*P*4*u),I=new pf(A,v,P,u);I.type=zn,I.needsUpdate=!0;const D=M*4;for(let E=0;E<u;E++){const U=g[E],z=p[E],k=x[E],W=v*P*4*E;for(let Y=0;Y<U.count;Y++){const X=Y*D;d===!0&&(s.fromBufferAttribute(U,Y),A[W+X+0]=s.x,A[W+X+1]=s.y,A[W+X+2]=s.z,A[W+X+3]=0),m===!0&&(s.fromBufferAttribute(z,Y),A[W+X+4]=s.x,A[W+X+5]=s.y,A[W+X+6]=s.z,A[W+X+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),A[W+X+8]=s.x,A[W+X+9]=s.y,A[W+X+10]=s.z,A[W+X+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new it(v,P)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function K_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Gf=new Be,eu=new bf(1,1),Vf=new pf,Wf=new Bp,Xf=new Mf,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=iu[t];e===void 0&&(e=new Int32Array(t),iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function iv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),Le(e,n)}}function sv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),Le(e,n)}}function rv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),Le(e,n)}}function ov(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function hv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=ff,r=eu):r=Gf,e.setTexture2D(t||r,s)}function mv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wf,s)}function gv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xf,s)}function _v(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function vv(i){switch(i){case 5126:return Q_;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}function xv(i,t){i.uniform1fv(this.addr,t)}function Mv(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function yv(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Sv(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Ev(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wv(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function Av(i,t){i.uniform2iv(this.addr,t)}function Rv(i,t){i.uniform3iv(this.addr,t)}function Cv(i,t){i.uniform4iv(this.addr,t)}function Pv(i,t){i.uniform1uiv(this.addr,t)}function Iv(i,t){i.uniform2uiv(this.addr,t)}function Dv(i,t){i.uniform3uiv(this.addr,t)}function Lv(i,t){i.uniform4uiv(this.addr,t)}function Uv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gf,r[o])}function Nv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wf,r[o])}function Fv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xf,r[o])}function Ov(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function zv(i){switch(i){case 5126:return xv;case 35664:return Mv;case 35665:return yv;case 35666:return Sv;case 35674:return Ev;case 35675:return wv;case 35676:return bv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Dv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}class Bv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}}class kv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zv(e.type)}}class Hv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function au(i,t){i.seq.push(t),i.map[t.id]=t}function Gv(i,t,e){const n=i.name,s=n.length;for(ja.lastIndex=0;;){const r=ja.exec(n),o=ja.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){au(e,l===void 0?new Bv(a,i,t):new kv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hv(a),au(e,u)),e=u}}}class Co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vv=37297;let Wv=0;function Xv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const lu=new Kt;function qv(i){re._getMatrix(lu,re.workingColorSpace,i);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xv(i.getShaderSource(t),a)}else return r}function Yv(i,t){const e=qv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $v(i,t){let e;switch(t){case Kd:e="Linear";break;case Qd:e="Reinhard";break;case tp:e="Cineon";break;case ep:e="ACESFilmic";break;case ip:e="AgX";break;case sp:e="Neutral";break;case np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mo=new C;function Jv(){re.getLuminanceCoefficients(mo);const i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function jv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function or(i){return i!==""}function uu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Qv,ex)}const tx=new Map;function ex(i,t){let e=Qt[t];if(e===void 0){const n=tx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Ls:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Zd:t="ENVMAP_BLENDING_MIX";break;case jd:t="ENVMAP_BLENDING_ADD";break}return t}function cx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=sx(e),l=rx(e),h=ox(e),u=ax(e),f=cx(e),d=Zv(e),m=jv(r),_=s.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`)):(g=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Si?$v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Yv("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=Zc(o),o=uu(o,e),o=fu(o,e),a=Zc(a),a=uu(a,e),a=fu(a,e),o=du(o),a=du(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+o,v=x+p+a,P=cu(s,s.VERTEX_SHADER,M),A=cu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(U){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(P)||"",W=s.getShaderInfoLog(A)||"",Y=z.trim(),X=k.trim(),st=W.trim();let q=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,A);else{const yt=hu(s,P,"vertex"),wt=hu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+yt+`
`+wt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||st==="")&&(pt=!1);pt&&(U.diagnostics={runnable:q,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:st,prefix:p}})}s.deleteShader(P),s.deleteShader(A),D=new Co(s,_),w=Kv(s,_)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,Vv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let hx=0;class ux{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fx(t),e.set(t,n)),n}}class fx{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}}function dx(i,t,e,n,s,r,o){const a=new xl,c=new ux,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,E,U,z,k){const W=z.fog,Y=k.geometry,X=w.isMeshStandardMaterial?z.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),q=st&&st.mapping===jo?st.image.height:null,pt=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=yt!==void 0?yt.length:0;let Jt=0;Y.morphAttributes.position!==void 0&&(Jt=1),Y.morphAttributes.normal!==void 0&&(Jt=2),Y.morphAttributes.color!==void 0&&(Jt=3);let ne,he,ie,J;if(pt){const ae=On[pt];ne=ae.vertexShader,he=ae.fragmentShader}else ne=w.vertexShader,he=w.fragmentShader,c.update(w),ie=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);const nt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ft=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,te=!!w.map,_e=!!w.matcap,L=!!st,et=!!w.aoMap,K=!!w.lightMap,j=!!w.bumpMap,Z=!!w.normalMap,ft=!!w.displacementMap,rt=!!w.emissiveMap,dt=!!w.metalnessMap,Yt=!!w.roughnessMap,qt=w.anisotropy>0,R=w.clearcoat>0,S=w.dispersion>0,B=w.iridescence>0,V=w.sheen>0,tt=w.transmission>0,$=qt&&!!w.anisotropyMap,It=R&&!!w.clearcoatMap,ut=R&&!!w.clearcoatNormalMap,Rt=R&&!!w.clearcoatRoughnessMap,Ct=B&&!!w.iridescenceMap,ot=B&&!!w.iridescenceThicknessMap,Mt=V&&!!w.sheenColorMap,Gt=V&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,_t=!!w.specularColorMap,jt=!!w.specularIntensityMap,N=tt&&!!w.transmissionMap,ht=tt&&!!w.thicknessMap,mt=!!w.gradientMap,bt=!!w.alphaMap,at=w.alphaTest>0,Q=!!w.alphaHash,Pt=!!w.extensions;let $t=Si;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&($t=i.toneMapping);const ve={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:ne,fragmentShader:he,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&k.instanceColor!==null,instancingMorph:Ft&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Us,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:_e,envMap:L,envMapMode:L&&st.mapping,envMapCubeUVHeight:q,aoMap:et,lightMap:K,bumpMap:j,normalMap:Z,displacementMap:f&&ft,emissiveMap:rt,normalMapObjectSpace:Z&&w.normalMapType===cp,normalMapTangentSpace:Z&&w.normalMapType===uf,metalnessMap:dt,roughnessMap:Yt,anisotropy:qt,anisotropyMap:$,clearcoat:R,clearcoatMap:It,clearcoatNormalMap:ut,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:B,iridescenceMap:Ct,iridescenceThicknessMap:ot,sheen:V,sheenColorMap:Mt,sheenRoughnessMap:Gt,specularMap:Nt,specularColorMap:_t,specularIntensityMap:jt,transmission:tt,transmissionMap:N,thicknessMap:ht,gradientMap:mt,opaque:w.transparent===!1&&w.blending===As&&w.alphaToCoverage===!1,alphaMap:bt,alphaTest:at,alphaHash:Q,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:et&&_(w.aoMap.channel),lightMapUv:K&&_(w.lightMap.channel),bumpMapUv:j&&_(w.bumpMap.channel),normalMapUv:Z&&_(w.normalMap.channel),displacementMapUv:ft&&_(w.displacementMap.channel),emissiveMapUv:rt&&_(w.emissiveMap.channel),metalnessMapUv:dt&&_(w.metalnessMap.channel),roughnessMapUv:Yt&&_(w.roughnessMap.channel),anisotropyMapUv:$&&_(w.anisotropyMap.channel),clearcoatMapUv:It&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(w.sheenRoughnessMap.channel),specularMapUv:Nt&&_(w.specularMap.channel),specularColorMapUv:_t&&_(w.specularColorMap.channel),specularIntensityMapUv:jt&&_(w.specularIntensityMap.channel),transmissionMapUv:N&&_(w.transmissionMap.channel),thicknessMapUv:ht&&_(w.thicknessMap.channel),alphaMapUv:bt&&_(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Z||qt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(te||bt),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Jt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&re.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&re.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pe,flipSided:w.side===je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const U in w.defines)E.push(U),E.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(x(E,w),M(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function x(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function M(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const E=m[w.type];let U;if(E){const z=On[E];U=Kp.clone(z.uniforms)}else U=w.uniforms;return U}function P(w,E){let U;for(let z=0,k=h.length;z<k;z++){const W=h[z];if(W.cacheKey===E){U=W,++U.usedTimes;break}}return U===void 0&&(U=new lx(i,E,w,r),h.push(U)),U}function A(w){if(--w.usedTimes===0){const E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:D}}function px(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,_,g){const p=o(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||mx),n.length>1&&n.sort(f||mu),s.length>1&&s.sort(f||mu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function gx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gu,i.set(n,[o])):s>=r.length?(o=new gu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _x(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ot};break;case"SpotLight":e={position:new C,direction:new C,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function vx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xx=0;function Mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yx(i){const t=new _x,e=vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new oe,o=new oe;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,P=0,A=0,I=0;l.sort(Mx);for(let w=0,E=l.length;w<E;w++){const U=l[w],z=U.color,k=U.intensity,W=U.distance,Y=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(U.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(U.sh.coefficients[X],k);I++}else if(U.isDirectionalLight){const X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const st=U.shadow,q=e.get(U);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=U.shadow.matrix,x++}n.directional[d]=X,d++}else if(U.isSpotLight){const X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(z).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,n.spot[_]=X;const st=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,st.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[_]=st.matrix,U.castShadow){const q=e.get(U);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Y,v++}_++}else if(U.isRectAreaLight){const X=t.get(U);X.color.copy(z).multiplyScalar(k),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=X,g++}else if(U.isPointLight){const X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){const st=U.shadow,q=e.get(U);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=U.shadow.matrix,M++}n.point[m]=X,m++}else if(U.isHemisphereLight){const X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(k),X.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==P||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,D.directionalLength=d,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=P,D.numLightProbes=I,n.version=xx++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function _u(i){const t=new yx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _u(i),t.set(s,[a])):r>=o.length?(a=new _u(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bx(i,t,e){let n=new Sl;const s=new it,r=new it,o=new le,a=new X0({depthPacking:ap}),c=new q0,l={},h=e.maxTextureSize,u={[wi]:je,[je]:wi,[Pe]:Pe},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ex,fragmentShader:wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let p=this.type;this.render=function(A,I,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(yi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==ei&&this.type===ei,W=p===ei&&this.type!==ei;for(let Y=0,X=A.length;Y<X;Y++){const st=A[Y],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const pt=q.getFrameExtents();if(s.multiply(pt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,q.mapSize.y=r.y)),q.map===null||k===!0||W===!0){const wt=this.type!==ei?{minFilter:dn,magFilter:dn}:{};q.map!==null&&q.map.dispose(),q.map=new qi(s.x,s.y,wt),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const yt=q.getViewportCount();for(let wt=0;wt<yt;wt++){const Jt=q.getViewport(wt);o.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),z.viewport(o),q.updateMatrices(st,wt),n=q.getFrustum(),v(I,D,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===ei&&x(q,D),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,U)};function x(A,I){const D=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,D,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,D,d,_,null)}function M(A,I,D,w){let E=null;const U=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)E=U;else if(E=D.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const z=E.uuid,k=I.uuid;let W=l[z];W===void 0&&(W={},l[z]=W);let Y=W[k];Y===void 0&&(Y=E.clone(),W[k]=Y,I.addEventListener("dispose",P)),E=Y}if(E.visible=I.visible,E.wireframe=I.wireframe,w===ei?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:u[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const z=i.properties.get(E);z.light=D}return E}function v(A,I,D,w,E){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===ei)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const k=t.update(A),W=A.material;if(Array.isArray(W)){const Y=k.groups;for(let X=0,st=Y.length;X<st;X++){const q=Y[X],pt=W[q.materialIndex];if(pt&&pt.visible){const yt=M(A,pt,w,E);A.onBeforeShadow(i,A,I,D,k,yt,q),i.renderBufferDirect(D,null,k,yt,A,q),A.onAfterShadow(i,A,I,D,k,yt,q)}}}else if(W.visible){const Y=M(A,W,w,E);A.onBeforeShadow(i,A,I,D,k,Y,null),i.renderBufferDirect(D,null,k,Y,A,null),A.onAfterShadow(i,A,I,D,k,Y,null)}}const z=A.children;for(let k=0,W=z.length;k<W;k++)v(z[k],I,D,w,E)}function P(A){A.target.removeEventListener("dispose",P);for(const D in l){const w=l[D],E=A.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}const Tx={[oc]:ac,[cc]:uc,[lc]:fc,[Is]:hc,[ac]:oc,[uc]:cc,[fc]:lc,[hc]:Is};function Ax(i,t){function e(){let N=!1;const ht=new le;let mt=null;const bt=new le(0,0,0,0);return{setMask:function(at){mt!==at&&!N&&(i.colorMask(at,at,at,at),mt=at)},setLocked:function(at){N=at},setClear:function(at,Q,Pt,$t,ve){ve===!0&&(at*=$t,Q*=$t,Pt*=$t),ht.set(at,Q,Pt,$t),bt.equals(ht)===!1&&(i.clearColor(at,Q,Pt,$t),bt.copy(ht))},reset:function(){N=!1,mt=null,bt.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,mt=null,bt=null,at=null;return{setReversed:function(Q){if(ht!==Q){const Pt=t.get("EXT_clip_control");Q?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=Q;const $t=at;at=null,this.setClear($t)}},getReversed:function(){return ht},setTest:function(Q){Q?nt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(Q){mt!==Q&&!N&&(i.depthMask(Q),mt=Q)},setFunc:function(Q){if(ht&&(Q=Tx[Q]),bt!==Q){switch(Q){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Q}},setLocked:function(Q){N=Q},setClear:function(Q){at!==Q&&(ht&&(Q=1-Q),i.clearDepth(Q),at=Q)},reset:function(){N=!1,mt=null,bt=null,at=null,ht=!1}}}function s(){let N=!1,ht=null,mt=null,bt=null,at=null,Q=null,Pt=null,$t=null,ve=null;return{setTest:function(ae){N||(ae?nt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(ae){ht!==ae&&!N&&(i.stencilMask(ae),ht=ae)},setFunc:function(ae,$n,Un){(mt!==ae||bt!==$n||at!==Un)&&(i.stencilFunc(ae,$n,Un),mt=ae,bt=$n,at=Un)},setOp:function(ae,$n,Un){(Q!==ae||Pt!==$n||$t!==Un)&&(i.stencilOp(ae,$n,Un),Q=ae,Pt=$n,$t=Un)},setLocked:function(ae){N=ae},setClear:function(ae){ve!==ae&&(i.clearStencil(ae),ve=ae)},reset:function(){N=!1,ht=null,mt=null,bt=null,at=null,Q=null,Pt=null,$t=null,ve=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,P=null,A=null,I=new Ot(0,0,0),D=0,w=!1,E=null,U=null,z=null,k=null,W=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,st=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=st>=2);let pt=null,yt={};const wt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ne=new le().fromArray(wt),he=new le().fromArray(Jt);function ie(N,ht,mt,bt){const at=new Uint8Array(4),Q=i.createTexture();i.bindTexture(N,Q),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<mt;Pt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(ht+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return Q}const J={};J[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Is),j(!1),Z(sh),nt(i.CULL_FACE),et(yi);function nt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ft(N,ht){return u[N]!==ht?(i.bindFramebuffer(N,ht),u[N]=ht,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(N,ht){let mt=d,bt=!1;if(N){mt=f.get(ht),mt===void 0&&(mt=[],f.set(ht,mt));const at=N.textures;if(mt.length!==at.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Pt=at.length;Q<Pt;Q++)mt[Q]=i.COLOR_ATTACHMENT0+Q;mt.length=at.length,bt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(mt)}function te(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const _e={[Fi]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};_e[Nd]=i.MIN,_e[Fd]=i.MAX;const L={[Od]:i.ZERO,[zd]:i.ONE,[Bd]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function et(N,ht,mt,bt,at,Q,Pt,$t,ve,ae){if(N===yi){_===!0&&(Et(i.BLEND),_=!1);return}if(_===!1&&(nt(i.BLEND),_=!0),N!==Dd){if(N!==g||ae!==w){if((p!==Fi||v!==Fi)&&(i.blendEquation(i.FUNC_ADD),p=Fi,v=Fi),ae)switch(N){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,P=null,A=null,I.set(0,0,0),D=0,g=N,w=ae}return}at=at||ht,Q=Q||mt,Pt=Pt||bt,(ht!==p||at!==v)&&(i.blendEquationSeparate(_e[ht],_e[at]),p=ht,v=at),(mt!==x||bt!==M||Q!==P||Pt!==A)&&(i.blendFuncSeparate(L[mt],L[bt],L[Q],L[Pt]),x=mt,M=bt,P=Q,A=Pt),($t.equals(I)===!1||ve!==D)&&(i.blendColor($t.r,$t.g,$t.b,ve),I.copy($t),D=ve),g=N,w=!1}function K(N,ht){N.side===Pe?Et(i.CULL_FACE):nt(i.CULL_FACE);let mt=N.side===je;ht&&(mt=!mt),j(mt),N.blending===As&&N.transparent===!1?et(yi):et(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const bt=N.stencilWrite;a.setTest(bt),bt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function Z(N){N!==Cd?(nt(i.CULL_FACE),N!==U&&(N===sh?i.cullFace(i.BACK):N===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),U=N}function ft(N){N!==z&&(X&&i.lineWidth(N),z=N)}function rt(N,ht,mt){N?(nt(i.POLYGON_OFFSET_FILL),(k!==ht||W!==mt)&&(i.polygonOffset(ht,mt),k=ht,W=mt)):Et(i.POLYGON_OFFSET_FILL)}function dt(N){N?nt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Yt(N){N===void 0&&(N=i.TEXTURE0+Y-1),pt!==N&&(i.activeTexture(N),pt=N)}function qt(N,ht,mt){mt===void 0&&(pt===null?mt=i.TEXTURE0+Y-1:mt=pt);let bt=yt[mt];bt===void 0&&(bt={type:void 0,texture:void 0},yt[mt]=bt),(bt.type!==N||bt.texture!==ht)&&(pt!==mt&&(i.activeTexture(mt),pt=mt),i.bindTexture(N,ht||J[N]),bt.type=N,bt.texture=ht)}function R(){const N=yt[pt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(N){ne.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function Gt(N){he.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),he.copy(N))}function Nt(N,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let bt=mt.get(N);bt===void 0&&(bt=i.getUniformBlockIndex(ht,N.name),mt.set(N,bt))}function _t(N,ht){const bt=l.get(ht).get(N);c.get(ht)!==bt&&(i.uniformBlockBinding(ht,bt,N.__bindingPointIndex),c.set(ht,bt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,yt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,P=null,A=null,I=new Ot(0,0,0),D=0,w=!1,E=null,U=null,z=null,k=null,W=null,ne.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Et,bindFramebuffer:Ft,drawBuffers:At,useProgram:te,setBlending:et,setMaterial:K,setFlipSided:j,setCullFace:Z,setLineWidth:ft,setPolygonOffset:rt,setScissorTest:dt,activeTexture:Yt,bindTexture:qt,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Ct,texImage3D:ot,updateUBOMapping:Nt,uniformBlockBinding:_t,texStorage2D:ut,texStorage3D:Rt,texSubImage2D:V,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:It,scissor:Mt,viewport:Gt,reset:jt}}function Rx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return d?new OffscreenCanvas(R,S):Lo("canvas")}function _(R,S,B){let V=1;const tt=qt(R);if((tt.width>B||tt.height>B)&&(V=B/Math.max(tt.width,tt.height)),V<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(V*tt.width),It=Math.floor(V*tt.height);u===void 0&&(u=m($,It));const ut=S?m($,It):u;return ut.width=$,ut.height=It,ut.getContext("2d").drawImage(R,0,0,$,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+It+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,B,V,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),S===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){const It=tt?Io:re.getTransfer(V);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=It===pe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,S){let B;return R?S===null||S===Xi||S===vr?B=i.DEPTH24_STENCIL8:S===zn?B=i.DEPTH32F_STENCIL8:S===_r&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===vr?B=i.DEPTH_COMPONENT24:S===zn?B=i.DEPTH_COMPONENT32F:S===_r&&(B=i.DEPTH_COMPONENT16),B}function P(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),D(S),S.isVideoTexture&&h.delete(S)}function I(R){const S=R.target;S.removeEventListener("dispose",I),E(S)}function D(R){const S=n.get(R);if(S.__webglInit===void 0)return;const B=R.source,V=f.get(B);if(V){const tt=V[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(R),Object.keys(V).length===0&&f.delete(B)}n.remove(R)}function w(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const B=R.source,V=f.get(B);delete V[S.__cacheKey],o.memory.textures--}function E(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(S.__webglFramebuffer[V]))for(let tt=0;tt<S.__webglFramebuffer[V].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[V][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[V]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[V])}else{if(Array.isArray(S.__webglFramebuffer))for(let V=0;V<S.__webglFramebuffer.length;V++)i.deleteFramebuffer(S.__webglFramebuffer[V]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let V=0;V<S.__webglColorRenderbuffer.length;V++)S.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[V]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=R.textures;for(let V=0,tt=B.length;V<tt;V++){const $=n.get(B[V]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(B[V])}n.remove(R)}let U=0;function z(){U=0}function k(){const R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function W(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){const B=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const V=R.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function X(R,S){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function st(R,S){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,S);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function q(R,S){const B=n.get(R);if(R.version>0&&B.__version!==R.version){nt(B,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}const pt={[mc]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},yt={[dn]:i.NEAREST,[rp]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},wt={[lp]:i.NEVER,[mp]:i.ALWAYS,[hp]:i.LESS,[ff]:i.LEQUAL,[up]:i.EQUAL,[pp]:i.GEQUAL,[fp]:i.GREATER,[dp]:i.NOTEQUAL};function Jt(R,S){if(S.type===zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===ma||S.magFilter===Fr||S.magFilter===ki||S.minFilter===on||S.minFilter===ma||S.minFilter===Fr||S.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,pt[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,pt[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,pt[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,yt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==Fr&&S.minFilter!==ki||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ne(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const V=S.source;let tt=f.get(V);tt===void 0&&(tt={},f.set(V,tt));const $=W(S);if($!==R.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),tt[$].usedTimes++;const It=tt[R.__cacheKey];It!==void 0&&(tt[R.__cacheKey].usedTimes--,It.usedTimes===0&&w(S)),R.__cacheKey=$,R.__webglTexture=tt[$].texture}return B}function he(R,S,B){return Math.floor(Math.floor(R/B)/S)}function ie(R,S,B,V){const $=R.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,V,S.data);else{$.sort((ot,Mt)=>ot.start-Mt.start);let It=0;for(let ot=1;ot<$.length;ot++){const Mt=$[It],Gt=$[ot],Nt=Mt.start+Mt.count,_t=he(Gt.start,S.width,4),jt=he(Mt.start,S.width,4);Gt.start<=Nt+1&&_t===jt&&he(Gt.start+Gt.count-1,S.width,4)===_t?Mt.count=Math.max(Mt.count,Gt.start+Gt.count-Mt.start):(++It,$[It]=Gt)}$.length=It+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ot=0,Mt=$.length;ot<Mt;ot++){const Gt=$[ot],Nt=Math.floor(Gt.start/4),_t=Math.ceil(Gt.count/4),jt=Nt%S.width,N=Math.floor(Nt/S.width),ht=_t,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,jt,N,ht,mt,B,V,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function J(R,S,B){let V=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(V=i.TEXTURE_3D);const tt=ne(R,S),$=S.source;e.bindTexture(V,R.__webglTexture,i.TEXTURE0+B);const It=n.get($);if($.version!==It.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);const ut=re.getPrimaries(re.workingColorSpace),Rt=S.colorSpace===xi?null:re.getPrimaries(S.colorSpace),Ct=S.colorSpace===xi||ut===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ot=_(S.image,!1,s.maxTextureSize);ot=Yt(S,ot);const Mt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type);let Nt=M(S.internalFormat,Mt,Gt,S.colorSpace,S.isVideoTexture);Jt(V,S);let _t;const jt=S.mipmaps,N=S.isVideoTexture!==!0,ht=It.__version===void 0||tt===!0,mt=$.dataReady,bt=P(S,ot);if(S.isDepthTexture)Nt=v(S.format===Mr,S.type),ht&&(N?e.texStorage2D(i.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Mt,Gt,null));else if(S.isDataTexture)if(jt.length>0){N&&ht&&e.texStorage2D(i.TEXTURE_2D,bt,Nt,jt[0].width,jt[0].height);for(let at=0,Q=jt.length;at<Q;at++)_t=jt[at],N?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,Mt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,at,Nt,_t.width,_t.height,0,Mt,Gt,_t.data);S.generateMipmaps=!1}else N?(ht&&e.texStorage2D(i.TEXTURE_2D,bt,Nt,ot.width,ot.height),mt&&ie(S,ot,Mt,Gt)):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Mt,Gt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Nt,jt[0].width,jt[0].height,ot.depth);for(let at=0,Q=jt.length;at<Q;at++)if(_t=jt[at],S.format!==Cn)if(Mt!==null)if(N){if(mt)if(S.layerUpdates.size>0){const Pt=Yh(_t.width,_t.height,S.format,S.type);for(const $t of S.layerUpdates){const ve=_t.data.subarray($t*Pt/_t.data.BYTES_PER_ELEMENT,($t+1)*Pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,$t,_t.width,_t.height,1,Mt,ve)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,Mt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Nt,_t.width,_t.height,ot.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,Mt,Gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Nt,_t.width,_t.height,ot.depth,0,Mt,Gt,_t.data)}else{N&&ht&&e.texStorage2D(i.TEXTURE_2D,bt,Nt,jt[0].width,jt[0].height);for(let at=0,Q=jt.length;at<Q;at++)_t=jt[at],S.format!==Cn?Mt!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,Mt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,Mt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,at,Nt,_t.width,_t.height,0,Mt,Gt,_t.data)}else if(S.isDataArrayTexture)if(N){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Nt,ot.width,ot.height,ot.depth),mt)if(S.layerUpdates.size>0){const at=Yh(ot.width,ot.height,S.format,S.type);for(const Q of S.layerUpdates){const Pt=ot.data.subarray(Q*at/ot.data.BYTES_PER_ELEMENT,(Q+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,Mt,Gt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Gt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,Mt,Gt,ot.data);else if(S.isData3DTexture)N?(ht&&e.texStorage3D(i.TEXTURE_3D,bt,Nt,ot.width,ot.height,ot.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Gt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,Mt,Gt,ot.data);else if(S.isFramebufferTexture){if(ht)if(N)e.texStorage2D(i.TEXTURE_2D,bt,Nt,ot.width,ot.height);else{let at=ot.width,Q=ot.height;for(let Pt=0;Pt<bt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Nt,at,Q,0,Mt,Gt,null),at>>=1,Q>>=1}}else if(jt.length>0){if(N&&ht){const at=qt(jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Nt,at.width,at.height)}for(let at=0,Q=jt.length;at<Q;at++)_t=jt[at],N?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Mt,Gt,_t):e.texImage2D(i.TEXTURE_2D,at,Nt,Mt,Gt,_t);S.generateMipmaps=!1}else if(N){if(ht){const at=qt(ot);e.texStorage2D(i.TEXTURE_2D,bt,Nt,at.width,at.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Gt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Mt,Gt,ot);g(S)&&p(V),It.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function nt(R,S,B){if(S.image.length!==6)return;const V=ne(R,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);const $=n.get(tt);if(tt.version!==$.__version||V===!0){e.activeTexture(i.TEXTURE0+B);const It=re.getPrimaries(re.workingColorSpace),ut=S.colorSpace===xi?null:re.getPrimaries(S.colorSpace),Rt=S.colorSpace===xi||It===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ct=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Ct&&!ot?Mt[Q]=_(S.image[Q],!0,s.maxCubemapSize):Mt[Q]=ot?S.image[Q].image:S.image[Q],Mt[Q]=Yt(S,Mt[Q]);const Gt=Mt[0],Nt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),jt=M(S.internalFormat,Nt,_t,S.colorSpace),N=S.isVideoTexture!==!0,ht=$.__version===void 0||V===!0,mt=tt.dataReady;let bt=P(S,Gt);Jt(i.TEXTURE_CUBE_MAP,S);let at;if(Ct){N&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Gt.width,Gt.height);for(let Q=0;Q<6;Q++){at=Mt[Q].mipmaps;for(let Pt=0;Pt<at.length;Pt++){const $t=at[Pt];S.format!==Cn?Nt!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,$t.width,$t.height,Nt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,jt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,$t.width,$t.height,Nt,_t,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,jt,$t.width,$t.height,0,Nt,_t,$t.data)}}}else{if(at=S.mipmaps,N&&ht){at.length>0&&bt++;const Q=qt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,_t,Mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Mt[Q].width,Mt[Q].height,0,Nt,_t,Mt[Q].data);for(let Pt=0;Pt<at.length;Pt++){const ve=at[Pt].image[Q].image;N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,ve.width,ve.height,Nt,_t,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,jt,ve.width,ve.height,0,Nt,_t,ve.data)}}else{N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,_t,Mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Nt,_t,Mt[Q]);for(let Pt=0;Pt<at.length;Pt++){const $t=at[Pt];N?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,Nt,_t,$t.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,jt,Nt,_t,$t.image[Q])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Et(R,S,B,V,tt,$){const It=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),Rt=M(B.internalFormat,It,ut,B.colorSpace),Ct=n.get(S),ot=n.get(B);if(ot.__renderTarget=S,!Ct.__hasExternalTextures){const Mt=Math.max(1,S.width>>$),Gt=Math.max(1,S.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,Rt,Mt,Gt,S.depth,0,It,ut,null):e.texImage2D(tt,$,Rt,Mt,Gt,0,It,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,tt,ot.__webglTexture,0,ft(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,tt,ot.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const V=S.depthTexture,tt=V&&V.isDepthTexture?V.type:null,$=v(S.stencilBuffer,tt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ft(S);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,R)}else{const V=S.textures;for(let tt=0;tt<V.length;tt++){const $=V[tt],It=r.convert($.format,$.colorSpace),ut=r.convert($.type),Rt=M($.internalFormat,It,ut,$.colorSpace),Ct=ft(S);B&&rt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Rt,S.width,S.height):rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(S.depthTexture);V.__renderTarget=S,(!V.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const tt=V.__webglTexture,$=ft(S);if(S.depthTexture.format===xr)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Mr)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function te(R){const S=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const V=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),V){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,V.removeEventListener("dispose",tt)};V.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=V}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const V=R.texture.mipmaps;V&&V.length>0?At(S.__webglFramebuffer[0],R):At(S.__webglFramebuffer,R)}else if(B){S.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[V]),S.__webglDepthbuffer[V]===void 0)S.__webglDepthbuffer[V]=i.createRenderbuffer(),Ft(S.__webglDepthbuffer[V],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{const V=R.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ft(S.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,S,B){const V=n.get(R);S!==void 0&&Et(V.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&te(R)}function L(R){const S=R.texture,B=n.get(R),V=n.get(S);R.addEventListener("dispose",I);const tt=R.textures,$=R.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=S.version,o.memory.textures++),$){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)B.__webglFramebuffer[ut][Rt]=i.createFramebuffer()}else B.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)B.__webglFramebuffer[ut]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(It)for(let ut=0,Rt=tt.length;ut<Rt;ut++){const Ct=n.get(tt[ut]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&rt(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const Rt=tt[ut];B.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);const Ct=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),Mt=M(Rt.internalFormat,Ct,ot,Rt.colorSpace,R.isXRRenderTarget===!0),Gt=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Et(B.__webglFramebuffer[ut][Rt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt);else Et(B.__webglFramebuffer[ut],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ut=0,Rt=tt.length;ut<Rt;ut++){const Ct=tt[ut],ot=n.get(Ct);let Mt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ot.__webglTexture),Jt(Mt,Ct),Et(B.__webglFramebuffer,R,Ct,i.COLOR_ATTACHMENT0+ut,Mt,0),g(Ct)&&p(Mt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,V.__webglTexture),Jt(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)Et(B.__webglFramebuffer[Rt],R,S,i.COLOR_ATTACHMENT0,ut,Rt);else Et(B.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ut,0);g(S)&&p(ut),e.unbindTexture()}R.depthBuffer&&te(R)}function et(R){const S=R.textures;for(let B=0,V=S.length;B<V;B++){const tt=S[B];if(g(tt)){const $=x(R),It=n.get(tt).__webglTexture;e.bindTexture($,It),p($),e.unbindTexture()}}}const K=[],j=[];function Z(R){if(R.samples>0){if(rt(R)===!1){const S=R.textures,B=R.width,V=R.height;let tt=i.COLOR_BUFFER_BIT;const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(R),ut=S.length>1;if(ut)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Rt=R.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const ot=n.get(S[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,B,V,0,0,B,V,tt,i.NEAREST),c===!0&&(K.length=0,j.length=0,K.push(i.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(K.push($),j.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);const ot=n.get(S[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function rt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Yt(R,S){const B=R.colorSpace,V=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Us&&B!==xi&&(re.getTransfer(B)===pe?(V!==Cn||tt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=_e,this.setupRenderTarget=L,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=rt}function Cx(i,t){function e(n,s=xi){let r;const o=re.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===lf)return i.RGB;if(n===Cn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===hf)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===bo||n===To||n===Ao||n===Ro)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===xc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===Sc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===bc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Bc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Tf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:Px,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lx extends Bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Dx,p={},x=e.getContextAttributes();let M=null,v=null;const P=[],A=[],I=new it;let D=null;const w=new Mn;w.viewport=new le;const E=new Mn;E.viewport=new le;const U=[w,E],z=new j0;let k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=P[J];return nt===void 0&&(nt=new Fa,P[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=P[J];return nt===void 0&&(nt=new Fa,P[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=P[J];return nt===void 0&&(nt=new Fa,P[J]=nt),nt.getHandSpace()};function Y(J){const nt=A.indexOf(J.inputSource);if(nt===-1)return;const Et=P[nt];Et!==void 0&&(Et.update(J.inputSource,J.frame,l||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",st);for(let J=0;J<P.length;J++){const nt=A[J];nt!==null&&(A[J]=null,P[J].disconnect(nt))}k=null,W=null,g.reset();for(const J in p)delete p[J];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?Mr:xr,Ft=x.stencil?vr:Xi);const te={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new qi(f.textureWidth,f.textureHeight,{format:Cn,type:In,depthTexture:new bf(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new qi(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(J){for(let nt=0;nt<J.removed.length;nt++){const Et=J.removed[nt],Ft=A.indexOf(Et);Ft>=0&&(A[Ft]=null,P[Ft].disconnect(Et))}for(let nt=0;nt<J.added.length;nt++){const Et=J.added[nt];let Ft=A.indexOf(Et);if(Ft===-1){for(let te=0;te<P.length;te++)if(te>=A.length){A.push(Et),Ft=te;break}else if(A[te]===null){A[te]=Et,Ft=te;break}if(Ft===-1)break}const At=P[Ft];At&&At.connect(Et)}}const q=new C,pt=new C;function yt(J,nt,Et){q.setFromMatrixPosition(nt.matrixWorld),pt.setFromMatrixPosition(Et.matrixWorld);const Ft=q.distanceTo(pt),At=nt.projectionMatrix.elements,te=Et.projectionMatrix.elements,_e=At[14]/(At[10]-1),L=At[14]/(At[10]+1),et=(At[9]+1)/At[5],K=(At[9]-1)/At[5],j=(At[8]-1)/At[0],Z=(te[8]+1)/te[0],ft=_e*j,rt=_e*Z,dt=Ft/(-j+Z),Yt=dt*-j;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Yt),J.translateZ(dt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),At[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const qt=_e+dt,R=L+dt,S=ft-Yt,B=rt+(Ft-Yt),V=et*L/R*qt,tt=K*L/R*qt;J.projectionMatrix.makePerspective(S,B,V,tt,qt,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function wt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let nt=J.near,Et=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),z.near=E.near=w.near=nt,z.far=E.far=w.far=Et,(k!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,W=z.far),z.layers.mask=J.layers.mask|6,w.layers.mask=z.layers.mask&3,E.layers.mask=z.layers.mask&5;const Ft=J.parent,At=z.cameras;wt(z,Ft);for(let te=0;te<At.length;te++)wt(At[te],Ft);At.length===2?yt(z,w,E):z.projectionMatrix.copy(w.projectionMatrix),Jt(J,z,Ft)};function Jt(J,nt,Et){Et===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=yr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(J){return p[J]};let ne=null;function he(J,nt){if(h=nt.getViewerPose(l||o),m=nt,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ft=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Ft=!0);for(let L=0;L<Et.length;L++){const et=Et[L];let K=null;if(d!==null)K=d.getViewport(et);else{const Z=u.getViewSubImage(f,et);K=Z.viewport,L===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let j=U[L];j===void 0&&(j=new Mn,j.layers.enable(L),j.viewport=new le,U[L]=j),j.matrix.fromArray(et.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(et.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(K.x,K.y,K.width,K.height),L===0&&(z.matrix.copy(j.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ft===!0&&z.cameras.push(j)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(Et[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Et.length;L++){const et=Et[L].camera;if(et){let K=p[et];K||(K=new Tf,p[et]=K);const j=u.getCameraImage(et);K.sourceTexture=j}}}}for(let Et=0;Et<P.length;Et++){const Ft=A[Et],At=P[Et];Ft!==null&&At!==void 0&&At.update(Ft,nt,l||o)}ne&&ne(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const ie=new Hf;ie.setAnimationLoop(he),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}}const Li=new Xn,Ux=new oe;function Nx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(Li)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));const P=M.program;n.updateUBOMapping(x,P);const A=t.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){const M=u();x.__bindingPointIndex=M;const v=i.createBuffer(),P=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,I=v.length;A<I;A++){const D=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,E=D.length;w<E;w++){const U=D[w];if(d(U,A,w,P)===!0){const z=U.__offset,k=Array.isArray(U.value)?U.value:[U.value];let W=0;for(let Y=0;Y<k.length;Y++){const X=k[Y],st=_(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+W,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,W),W+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,P){const A=x.value,I=M+"_"+v;if(P[I]===void 0)return typeof A=="number"||typeof A=="boolean"?P[I]=A:P[I]=A.clone(),!0;{const D=P[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[I]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(x){const M=x.uniforms;let v=0;const P=16;for(let I=0,D=M.length;I<D;I++){const w=Array.isArray(M[I])?M[I]:[M[I]];for(let E=0,U=w.length;E<U;E++){const z=w[E],k=Array.isArray(z.value)?z.value:[z.value];for(let W=0,Y=k.length;W<Y;W++){const X=k[W],st=_(X),q=v%P,pt=q%st.boundary,yt=q+pt;v+=pt,yt!==0&&P-yt<st.storage&&(v+=P-yt),z.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=st.storage}}}const A=v%P;return A>0&&(v+=P-A),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class SS{constructor(t={}){const{canvas:e=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let P=!1;this._outputColorSpace=nn;let A=0,I=0,D=null,w=-1,E=null;const U=new le,z=new le;let k=null;const W=new Ot(0);let Y=0,X=e.width,st=e.height,q=1,pt=null,yt=null;const wt=new le(0,0,X,st),Jt=new le(0,0,X,st);let ne=!1;const he=new Sl;let ie=!1,J=!1;const nt=new oe,Et=new C,Ft=new le,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function _e(){return D===null?q:1}let L=n;function et(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){const F="webgl2";if(L=et(F,b),L===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let K,j,Z,ft,rt,dt,Yt,qt,R,S,B,V,tt,$,It,ut,Rt,Ct,ot,Mt,Gt,Nt,_t,jt;function N(){K=new Y_(L),K.init(),Nt=new Cx(L,K),j=new k_(L,K,t,Nt),Z=new Ax(L,K),j.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),ft=new Z_(L),rt=new px,dt=new Rx(L,K,Z,rt,j,Nt,ft),Yt=new G_(v),qt=new q_(v),R=new nm(L),_t=new z_(L,R),S=new $_(L,R,ft,_t),B=new K_(L,S,R,ft),ot=new j_(L,j,dt),ut=new H_(rt),V=new dx(v,Yt,qt,K,j,_t,ut),tt=new Nx(v,rt),$=new gx,It=new Sx(K),Ct=new O_(v,Yt,qt,Z,B,d,c),Rt=new bx(v,B,j),jt=new Fx(L,ft,j,Z),Mt=new B_(L,K,ft),Gt=new J_(L,K,ft),ft.programs=V.programs,v.capabilities=j,v.extensions=K,v.properties=rt,v.renderLists=$,v.shadowMap=Rt,v.state=Z,v.info=ft}N();const ht=new Lx(v,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=K.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=K.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(X,st,!1))},this.getSize=function(b){return b.set(X,st)},this.setSize=function(b,F,H=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,st=F,e.width=Math.floor(b*q),e.height=Math.floor(F*q),H===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*q,st*q).floor()},this.setDrawingBufferSize=function(b,F,H){X=b,st=F,q=H,e.width=Math.floor(b*H),e.height=Math.floor(F*H),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(wt)},this.setViewport=function(b,F,H,G){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,F,H,G),Z.viewport(U.copy(wt).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Jt)},this.setScissor=function(b,F,H,G){b.isVector4?Jt.set(b.x,b.y,b.z,b.w):Jt.set(b,F,H,G),Z.scissor(z.copy(Jt).multiplyScalar(q).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){Z.setScissorTest(ne=b)},this.setOpaqueSort=function(b){pt=b},this.setTransparentSort=function(b){yt=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,H=!0){let G=0;if(b){let O=!1;if(D!==null){const lt=D.texture.format;O=lt===ml||lt===pl||lt===dl}if(O){const lt=D.texture.type,xt=lt===In||lt===Xi||lt===_r||lt===vr||lt===ul||lt===fl,Tt=Ct.getClearColor(),St=Ct.getClearAlpha(),Ht=Tt.r,Vt=Tt.g,zt=Tt.b;xt?(m[0]=Ht,m[1]=Vt,m[2]=zt,m[3]=St,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Ht,_[1]=Vt,_[2]=zt,_[3]=St,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ct.dispose(),$.dispose(),It.dispose(),rt.dispose(),Yt.dispose(),qt.dispose(),B.dispose(),_t.dispose(),jt.dispose(),V.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Un),ht.removeEventListener("sessionend",Kl),Ti.stop()};function mt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=ft.autoReset,F=Rt.enabled,H=Rt.autoUpdate,G=Rt.needsUpdate,O=Rt.type;N(),ft.autoReset=b,Rt.enabled=F,Rt.autoUpdate=H,Rt.needsUpdate=G,Rt.type=O}function at(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Q(b){const F=b.target;F.removeEventListener("dispose",Q),Pt(F)}function Pt(b){$t(b),rt.remove(b)}function $t(b){const F=rt.get(b).programs;F!==void 0&&(F.forEach(function(H){V.releaseProgram(H)}),b.isShaderMaterial&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,H,G,O,lt){F===null&&(F=At);const xt=O.isMesh&&O.matrixWorld.determinant()<0,Tt=Sd(b,F,H,G,O);Z.setMaterial(G,xt);let St=H.index,Ht=1;if(G.wireframe===!0){if(St=S.getWireframeAttribute(H),St===void 0)return;Ht=2}const Vt=H.drawRange,zt=H.attributes.position;let ee=Vt.start*Ht,de=(Vt.start+Vt.count)*Ht;lt!==null&&(ee=Math.max(ee,lt.start*Ht),de=Math.min(de,(lt.start+lt.count)*Ht)),St!==null?(ee=Math.max(ee,0),de=Math.min(de,St.count)):zt!=null&&(ee=Math.max(ee,0),de=Math.min(de,zt.count));const we=de-ee;if(we<0||we===1/0)return;_t.setup(O,G,Tt,H,St);let xe,me=Mt;if(St!==null&&(xe=R.get(St),me=Gt,me.setIndex(xe)),O.isMesh)G.wireframe===!0?(Z.setLineWidth(G.wireframeLinewidth*_e()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(O.isLine){let kt=G.linewidth;kt===void 0&&(kt=1),Z.setLineWidth(kt*_e()),O.isLineSegments?me.setMode(L.LINES):O.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else O.isPoints?me.setMode(L.POINTS):O.isSprite&&me.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,Me=O._multiDrawCounts,se=O._multiDrawCount,an=St?R.get(St).bytesPerElement:1,es=rt.get(G).currentProgram.getUniforms();for(let cn=0;cn<se;cn++)es.setValue(L,"_gl_DrawID",cn),me.render(kt[cn]/an,Me[cn])}else if(O.isInstancedMesh)me.renderInstances(ee,we,O.count);else if(H.isInstancedBufferGeometry){const kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,kt);me.renderInstances(ee,we,Me)}else me.render(ee,we)};function ve(b,F,H){b.transparent===!0&&b.side===Pe&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Nr(b,F,H),b.side=wi,b.needsUpdate=!0,Nr(b,F,H),b.side=Pe):Nr(b,F,H)}this.compile=function(b,F,H=null){H===null&&(H=b),p=It.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const lt=O.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){const Tt=lt[xt];ve(Tt,H,O),G.add(Tt)}else ve(lt,H,O),G.add(lt)}),p=M.pop(),G},this.compileAsync=function(b,F,H=null){const G=this.compile(b,F,H);return new Promise(O=>{function lt(){if(G.forEach(function(xt){rt.get(xt).currentProgram.isReady()&&G.delete(xt)}),G.size===0){O(b);return}setTimeout(lt,10)}K.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ae=null;function $n(b){ae&&ae(b)}function Un(){Ti.stop()}function Kl(){Ti.start()}const Ti=new Hf;Ti.setAnimationLoop($n),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(b){ae=b,ht.setAnimationLoop(b),b===null?Ti.stop():Ti.start()},ht.addEventListener("sessionstart",Un),ht.addEventListener("sessionend",Kl),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,D),p=It.get(b,M.length),p.init(F),M.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),he.setFromProjectionMatrix(nt,Bn,F.reversedDepth),J=this.localClippingEnabled,ie=ut.init(this.clippingPlanes,J),g=$.get(b,x.length),g.init(),x.push(g),ht.enabled===!0&&ht.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&da(lt,F,-1/0,v.sortObjects)}da(b,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(pt,yt),te=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,te&&Ct.addToRenderList(g,b),this.info.render.frame++,ie===!0&&ut.beginShadows();const H=p.state.shadowsArray;Rt.render(H,b,F),ie===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(O.length>0)for(let xt=0,Tt=lt.length;xt<Tt;xt++){const St=lt[xt];th(G,O,b,St)}te&&Ct.render(b);for(let xt=0,Tt=lt.length;xt<Tt;xt++){const St=lt[xt];Ql(g,b,St,St.viewport)}}else O.length>0&&th(G,O,b,F),te&&Ct.render(b),Ql(g,b,F);D!==null&&I===0&&(dt.updateMultisampleRenderTarget(D),dt.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(v,b,F),_t.resetDefaultState(),w=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function da(b,F,H,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||he.intersectsSprite(b)){G&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(nt);const xt=B.update(b),Tt=b.material;Tt.visible&&g.push(b,xt,Tt,H,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||he.intersectsObject(b))){const xt=B.update(b),Tt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(nt)),Array.isArray(Tt)){const St=xt.groups;for(let Ht=0,Vt=St.length;Ht<Vt;Ht++){const zt=St[Ht],ee=Tt[zt.materialIndex];ee&&ee.visible&&g.push(b,xt,ee,H,Ft.z,zt)}}else Tt.visible&&g.push(b,xt,Tt,H,Ft.z,null)}}const lt=b.children;for(let xt=0,Tt=lt.length;xt<Tt;xt++)da(lt[xt],F,H,G)}function Ql(b,F,H,G){const O=b.opaque,lt=b.transmissive,xt=b.transparent;p.setupLightsView(H),ie===!0&&ut.setGlobalState(v.clippingPlanes,H),G&&Z.viewport(U.copy(G)),O.length>0&&Ur(O,F,H),lt.length>0&&Ur(lt,F,H),xt.length>0&&Ur(xt,F,H),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function th(b,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new qi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Pr:In,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const lt=p.state.transmissionRenderTarget[G.id],xt=G.viewport||U;lt.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const Tt=v.getRenderTarget(),St=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),te&&Ct.render(H);const Vt=v.toneMapping;v.toneMapping=Si;const zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ie===!0&&ut.setGlobalState(v.clippingPlanes,G),Ur(b,H,G),dt.updateMultisampleRenderTarget(lt),dt.updateRenderTargetMipmap(lt),K.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let de=0,we=F.length;de<we;de++){const xe=F[de],me=xe.object,kt=xe.geometry,Me=xe.material,se=xe.group;if(Me.side===Pe&&me.layers.test(G.layers)){const an=Me.side;Me.side=je,Me.needsUpdate=!0,eh(me,H,G,kt,Me,se),Me.side=an,Me.needsUpdate=!0,ee=!0}}ee===!0&&(dt.updateMultisampleRenderTarget(lt),dt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Tt,St,Ht),v.setClearColor(W,Y),zt!==void 0&&(G.viewport=zt),v.toneMapping=Vt}function Ur(b,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=b.length;O<lt;O++){const xt=b[O],Tt=xt.object,St=xt.geometry,Ht=xt.group;let Vt=xt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),Tt.layers.test(H.layers)&&eh(Tt,F,H,St,Vt,Ht)}}function eh(b,F,H,G,O,lt){b.onBeforeRender(v,F,H,G,O,lt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,F,H,G,b,lt),O.transparent===!0&&O.side===Pe&&O.forceSinglePass===!1?(O.side=je,O.needsUpdate=!0,v.renderBufferDirect(H,F,G,O,b,lt),O.side=wi,O.needsUpdate=!0,v.renderBufferDirect(H,F,G,O,b,lt),O.side=Pe):v.renderBufferDirect(H,F,G,O,b,lt),b.onAfterRender(v,F,H,G,O,lt)}function Nr(b,F,H){F.isScene!==!0&&(F=At);const G=rt.get(b),O=p.state.lights,lt=p.state.shadowsArray,xt=O.state.version,Tt=V.getParameters(b,O.state,lt,F,H),St=V.getProgramCacheKey(Tt);let Ht=G.programs;G.environment=b.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(b.isMeshStandardMaterial?qt:Yt).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",Q),Ht=new Map,G.programs=Ht);let Vt=Ht.get(St);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===xt)return ih(b,Tt),Vt}else Tt.uniforms=V.getUniforms(b),b.onBeforeCompile(Tt,v),Vt=V.acquireProgram(Tt,St),Ht.set(St,Vt),G.uniforms=Tt.uniforms;const zt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=ut.uniform),ih(b,Tt),G.needsLights=wd(b),G.lightsStateVersion=xt,G.needsLights&&(zt.ambientLightColor.value=O.state.ambient,zt.lightProbe.value=O.state.probe,zt.directionalLights.value=O.state.directional,zt.directionalLightShadows.value=O.state.directionalShadow,zt.spotLights.value=O.state.spot,zt.spotLightShadows.value=O.state.spotShadow,zt.rectAreaLights.value=O.state.rectArea,zt.ltc_1.value=O.state.rectAreaLTC1,zt.ltc_2.value=O.state.rectAreaLTC2,zt.pointLights.value=O.state.point,zt.pointLightShadows.value=O.state.pointShadow,zt.hemisphereLights.value=O.state.hemi,zt.directionalShadowMap.value=O.state.directionalShadowMap,zt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,zt.spotShadowMap.value=O.state.spotShadowMap,zt.spotLightMatrix.value=O.state.spotLightMatrix,zt.spotLightMap.value=O.state.spotLightMap,zt.pointShadowMap.value=O.state.pointShadowMap,zt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function nh(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Co.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ih(b,F){const H=rt.get(b);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Sd(b,F,H,G,O){F.isScene!==!0&&(F=At),dt.resetTextureUnits();const lt=F.fog,xt=G.isMeshStandardMaterial?F.environment:null,Tt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Us,St=(G.isMeshStandardMaterial?qt:Yt).get(G.envMap||xt),Ht=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),zt=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,de=!!H.morphAttributes.color;let we=Si;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(we=v.toneMapping);const xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=xe!==void 0?xe.length:0,kt=rt.get(G),Me=p.state.lights;if(ie===!0&&(J===!0||b!==E)){const Ye=b===E&&G.id===w;ut.setState(G,b,Ye)}let se=!1;G.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Me.state.version||kt.outputColorSpace!==Tt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==St||G.fog===!0&&kt.fog!==lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Vt||kt.morphTargets!==zt||kt.morphNormals!==ee||kt.morphColors!==de||kt.toneMapping!==we||kt.morphTargetsCount!==me)&&(se=!0):(se=!0,kt.__version=G.version);let an=kt.currentProgram;se===!0&&(an=Nr(G,F,O));let es=!1,cn=!1,Hs=!1;const ye=an.getUniforms(),mn=kt.uniforms;if(Z.useProgram(an.program)&&(es=!0,cn=!0,Hs=!0),G.id!==w&&(w=G.id,cn=!0),es||E!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(L,"projectionMatrix",b.projectionMatrix),ye.setValue(L,"viewMatrix",b.matrixWorldInverse);const en=ye.map.cameraPosition;en!==void 0&&en.setValue(L,Et.setFromMatrixPosition(b.matrixWorld)),j.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ye.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,cn=!0,Hs=!0)}if(O.isSkinnedMesh){ye.setOptional(L,O,"bindMatrix"),ye.setOptional(L,O,"bindMatrixInverse");const Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ye.setValue(L,"boneTexture",Ye.boneTexture,dt))}O.isBatchedMesh&&(ye.setOptional(L,O,"batchingTexture"),ye.setValue(L,"batchingTexture",O._matricesTexture,dt),ye.setOptional(L,O,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",O._indirectTexture,dt),ye.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",O._colorsTexture,dt));const gn=H.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ot.update(O,H,an),(cn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,ye.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mn.envMap.value=St,mn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),cn&&(ye.setValue(L,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Ed(mn,Hs),lt&&G.fog===!0&&tt.refreshFogUniforms(mn,lt),tt.refreshMaterialUniforms(mn,G,q,st,p.state.transmissionRenderTarget[b.id]),Co.upload(L,nh(kt),mn,dt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Co.upload(L,nh(kt),mn,dt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ye.setValue(L,"center",O.center),ye.setValue(L,"modelViewMatrix",O.modelViewMatrix),ye.setValue(L,"normalMatrix",O.normalMatrix),ye.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ye=G.uniformsGroups;for(let en=0,pa=Ye.length;en<pa;en++){const Ai=Ye[en];jt.update(Ai,an),jt.bind(Ai,an)}}return an}function Ed(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function wd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,F,H){const G=rt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),rt.get(b.texture).__webglTexture=F,rt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const H=rt.get(b);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const bd=L.createFramebuffer();this.setRenderTarget=function(b,F=0,H=0){D=b,A=F,I=H;let G=!0,O=null,lt=!1,xt=!1;if(b){const St=rt.get(b);if(St.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(St.__webglFramebuffer===void 0)dt.setupRenderTarget(b);else if(St.__hasExternalTextures)dt.rebindTextures(b,rt.get(b.texture).__webglTexture,rt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const zt=b.depthTexture;if(St.__boundDepthTexture!==zt){if(zt!==null&&rt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(b)}}const Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);const Vt=rt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?O=Vt[F][H]:O=Vt[F],lt=!0):b.samples>0&&dt.useMultisampledRTT(b)===!1?O=rt.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[H]:O=Vt,U.copy(b.viewport),z.copy(b.scissor),k=b.scissorTest}else U.copy(wt).multiplyScalar(q).floor(),z.copy(Jt).multiplyScalar(q).floor(),k=ne;if(H!==0&&(O=bd),Z.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&Z.drawBuffers(b,O),Z.viewport(U),Z.scissor(z),Z.setScissorTest(k),lt){const St=rt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,H)}else if(xt){const St=F;for(let Ht=0;Ht<b.textures.length;Ht++){const Vt=rt.get(b.textures[Ht]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ht,Vt.__webglTexture,H,St)}}else if(b!==null&&H!==0){const St=rt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(b,F,H,G,O,lt,xt,Tt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){Z.bindFramebuffer(L.FRAMEBUFFER,St);try{const Ht=b.textures[Tt],Vt=Ht.format,zt=Ht.type;if(!j.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&H>=0&&H<=b.height-O&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(F,H,G,O,Nt.convert(Vt),Nt.convert(zt),lt))}finally{const Ht=D!==null?rt.get(D).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,F,H,G,O,lt,xt,Tt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St)if(F>=0&&F<=b.width-G&&H>=0&&H<=b.height-O){Z.bindFramebuffer(L.FRAMEBUFFER,St);const Ht=b.textures[Tt],Vt=Ht.format,zt=Ht.type;if(!j.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(F,H,G,O,Nt.convert(Vt),Nt.convert(zt),0);const de=D!==null?rt.get(D).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,de);const we=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Lp(L,we,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(ee),L.deleteSync(we),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(b.image.width*G),lt=Math.floor(b.image.height*G),xt=F!==null?F.x:0,Tt=F!==null?F.y:0;dt.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,xt,Tt,O,lt),Z.unbindTexture()};const Td=L.createFramebuffer(),Ad=L.createFramebuffer();this.copyTextureToTexture=function(b,F,H=null,G=null,O=0,lt=null){lt===null&&(O!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let xt,Tt,St,Ht,Vt,zt,ee,de,we;const xe=b.isCompressedTexture?b.mipmaps[lt]:b.image;if(H!==null)xt=H.max.x-H.min.x,Tt=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Ht=H.min.x,Vt=H.min.y,zt=H.isBox3?H.min.z:0;else{const gn=Math.pow(2,-O);xt=Math.floor(xe.width*gn),Tt=Math.floor(xe.height*gn),b.isDataArrayTexture?St=xe.depth:b.isData3DTexture?St=Math.floor(xe.depth*gn):St=1,Ht=0,Vt=0,zt=0}G!==null?(ee=G.x,de=G.y,we=G.z):(ee=0,de=0,we=0);const me=Nt.convert(F.format),kt=Nt.convert(F.type);let Me;F.isData3DTexture?(dt.setTexture3D(F,0),Me=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),Me=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const se=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),es=L.getParameter(L.UNPACK_SKIP_PIXELS),cn=L.getParameter(L.UNPACK_SKIP_ROWS),Hs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);const ye=b.isDataArrayTexture||b.isData3DTexture,mn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const gn=rt.get(b),Ye=rt.get(F),en=rt.get(gn.__renderTarget),pa=rt.get(Ye.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,pa.__webglFramebuffer);for(let Ai=0;Ai<St;Ai++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(b).__webglTexture,O,zt+Ai),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,lt,we+Ai)),L.blitFramebuffer(Ht,Vt,xt,Tt,ee,de,xt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||rt.has(b)){const gn=rt.get(b),Ye=rt.get(F);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Td),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ad);for(let en=0;en<St;en++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,O,zt+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,O),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,lt,we+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,lt),O!==0?L.blitFramebuffer(Ht,Vt,xt,Tt,ee,de,xt,Tt,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(Me,lt,ee,de,we+en,Ht,Vt,xt,Tt):L.copyTexSubImage2D(Me,lt,ee,de,Ht,Vt,xt,Tt);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Me,lt,ee,de,we,xt,Tt,St,me,kt,xe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,lt,ee,de,we,xt,Tt,St,me,xe.data):L.texSubImage3D(Me,lt,ee,de,we,xt,Tt,St,me,kt,xe):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,lt,ee,de,xt,Tt,me,kt,xe.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,lt,ee,de,xe.width,xe.height,me,xe.data):L.texSubImage2D(L.TEXTURE_2D,lt,ee,de,xt,Tt,me,kt,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,es),L.pixelStorei(L.UNPACK_SKIP_ROWS,cn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Hs),lt===0&&F.generateMipmaps&&L.generateMipmap(Me),Z.unbindTexture()},this.initRenderTarget=function(b){rt.get(b).__webglFramebuffer===void 0&&dt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?dt.setTextureCube(b,0):b.isData3DTexture?dt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?dt.setTexture2DArray(b,0):dt.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,Z.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function Cl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ge;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=vu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const m=vu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function vu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ke(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class ES{cache=new Map;onCreate;window=new ze({color:"#4f6d70",emissive:"#ffcf87",emissiveIntensity:0,roughness:.4});bulb=new ze({color:"#fff1d6",emissive:"#ffc76e",emissiveIntensity:0,roughness:.4});lantern=new ze({color:"#fff3d0",emissive:"#ffd27a",emissiveIntensity:.5,roughness:.3});vertexColored=new ze({vertexColors:!0,roughness:.8});rock=new ze({vertexColors:!0,flatShading:!0,roughness:.92});get(t,e={}){const n=t+JSON.stringify(e);let s=this.cache.get(n);return s||(s=new ze({color:t,roughness:.82,metalness:0,...e}),this.cache.set(n,s),this.onCreate?.(s)),s}}function Ut(i,t,e,n){if(n<=0){const u=new Dt(i,t,e);return u.translate(0,t/2,0),u}const s=n*.6,r=n*.4,o=i/2-r,a=e/2-r,c=Math.max(.001,Math.min(n,o,a)-r),l=new hi;l.moveTo(-o+c,-a),l.lineTo(o-c,-a),l.quadraticCurveTo(o,-a,o,-a+c),l.lineTo(o,a-c),l.quadraticCurveTo(o,a,o-c,a),l.lineTo(-o+c,a),l.quadraticCurveTo(-o,a,-o,a-c),l.lineTo(-o,-a+c),l.quadraticCurveTo(-o,-a,-o+c,-a);const h=new ts(l,{depth:Math.max(.01,t-2*s),bevelEnabled:!0,bevelThickness:s,bevelSize:r,bevelSegments:3,curveSegments:4});return h.rotateX(-Math.PI/2),h.translate(0,s,0),h}function Pl(i,t,e){const n=new hi;n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,e),n.lineTo(-i/2,0);const s=new ts(n,{depth:t,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:2});return s.translate(0,0,-t/2),s}function T(i,t,e,n=0,s=0,r=0,o={}){const a=new fe(t,e);return a.position.set(n,s,r),a.castShadow=o.cast??!0,a.receiveShadow=o.receive??!0,o.dynamic&&(a.userData.dynamic=!0),i.add(a),a}function Ox(i){i.updateMatrixWorld(!0);const t=i.matrixWorld.clone().invert(),e=new oe,n=new Map,s=[],r=new Set;i.traverse(c=>{c.userData.dynamic&&c.traverse(l=>r.add(l))}),i.traverse(c=>{if(!(c instanceof fe)||r.has(c)||Array.isArray(c.material)||"map"in c.material&&c.material.map)return;const l=`${c.material.uuid}|${c.castShadow}|${c.receiveShadow}`;let h=n.get(l);h||n.set(l,h={mat:c.material,cast:c.castShadow,receive:c.receiveShadow,geos:[]});const u=(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone()).applyMatrix4(e.multiplyMatrices(t,c.matrixWorld)),f=c.material.vertexColors?["position","normal","color"]:["position","normal"];for(const d of Object.keys(u.attributes))f.includes(d)||u.deleteAttribute(d);h.geos.push(u),s.push(c)});const o=new Set(s.map(c=>c.geometry));for(const c of s)c.removeFromParent();i.traverse(c=>{c instanceof fe&&o.delete(c.geometry)}),o.forEach(c=>c.dispose());const a=new vt;a.name="static-batch";for(const c of n.values()){const l=Cl(c.geos,!1);if(c.geos.forEach(u=>u.dispose()),!l)throw new Error(`[island] batchStatic: 合并失败（材质 ${c.mat.uuid}）`);const h=new fe(l,c.mat);h.castShadow=c.cast,h.receiveShadow=c.receive,h.matrixAutoUpdate=!1,a.add(h)}return i.add(a),a}function qf(i,t){const e=i.children.filter(o=>o instanceof fe&&!Array.isArray(o.material));if(e.length<2)return;const n=e.map(o=>{o.updateMatrix();const a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix);for(const u of Object.keys(a.attributes))u!=="position"&&u!=="normal"&&a.deleteAttribute(u);const c=o.material.color,l=a.attributes.position.count,h=new Float32Array(l*3);for(let u=0;u<l;u++)h.set([c.r,c.g,c.b],u*3);return a.setAttribute("color",new ke(h,3)),a}),s=Cl(n,!1);if(n.forEach(o=>o.dispose()),!s)throw new Error("[island] bakeVertexColors: 合并失败");e.forEach(o=>o.removeFromParent());const r=new fe(s,t);r.castShadow=!1,i.add(r)}function Ln(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}const Il=-.2,zo=[{k:[.08,0],w:.9,a:.12,ph:0},{k:[0,.07],w:.7,a:.12,ph:Math.PI/2},{k:[.05,.05],w:.5,a:.08,ph:0}];function Yf(i,t,e){let n=0;for(const s of zo)n+=Math.sin(s.k[0]*i+s.k[1]*t+s.w*e+s.ph)*s.a;return n}function zx(i,t,e){let n=0,s=0;for(const r of zo){const o=Math.cos(r.k[0]*i+r.k[1]*t+r.w*e+r.ph)*r.a;n+=o*r.k[0],s+=o*r.k[1]}return[n,s]}const $f=(i,t,e)=>Il+Yf(i,t,e),Mi=i=>i.toFixed(4),xu=i=>`p.x*${Mi(i.k[0])} + p.y*${Mi(i.k[1])} + t*${Mi(i.w)} + ${Mi(i.ph)}`,Bx=`
float waveH(vec2 p, float t){ return ${zo.map(i=>`sin(${xu(i)})*${Mi(i.a)}`).join(" + ")}; }
vec2 waveD(vec2 p, float t){ return ${zo.map(i=>`cos(${xu(i)})*${Mi(i.a)}*vec2(${Mi(i.k[0])}, ${Mi(i.k[1])})`).join(" + ")}; }
`,kx=.38;function ar(i,t,e,n,s,r=0,o=4){const[a,c]=zx(t,e,s),l=Math.cos(n),h=Math.sin(n);i.position.set(t,Yf(t,e,s)+r,e),i.rotation.order="YXZ",i.rotation.set(-Math.atan((-a*h+c*l)*o),-n,Math.atan((a*l+c*h)*o))}const vn={arrive:32,dock:26,depart:26,wait:6},Mu=[-2.7,31],Hx=.62;function Jf(i=1){const t=new hi;t.moveTo(-1.9,-.75),t.lineTo(.9,-.75),t.quadraticCurveTo(2.3,-.5,2.6,0),t.quadraticCurveTo(2.3,.5,.9,.75),t.lineTo(-1.9,.75),t.quadraticCurveTo(-2.2,0,-1.9,-.75);const e=new ts(t,{depth:.7,bevelEnabled:!0,bevelThickness:.18,bevelSize:.18,bevelSegments:3,curveSegments:8});return e.rotateX(-Math.PI/2),e.scale(i,1,1),e}function cr(i,t,e=1){const n=new vt;n.userData.dynamic=!0,n.scale.setScalar(e),T(n,Jf(),i.get(y.hull),0,0,0,{receive:!1}),T(n,new Dt(3.4,.12,1.25),i.get(t),-.2,.72,0,{cast:!1}),T(n,new ct(.07,.09,4.2,6),i.get(y.wood),.2,2.8,0);const s=new hi;return s.moveTo(0,0),s.lineTo(0,3.4),s.lineTo(-2.2,0),s.lineTo(0,0),T(n,new sa(s),i.get(y.sail,{side:Pe}),.1,1.1,0,{receive:!1}),T(n,new Dt(.5,.3,.02),i.get(t,{side:Pe}),.45,4.75,0,{cast:!1}),n}function Gx(i){const t=new vt;return t.userData.dynamic=!0,T(t,Jf(.9),i.get(y.roofBlue),0,0,0,{receive:!1}),T(t,Ut(1.4,1.1,1.1,.15),i.get(y.wall),-.5,.8,0),T(t,new Dt(.5,.35,1.12),i.window,-.2,1.4,0,{cast:!1,receive:!1}),T(t,Ut(.9,.4,.7,.08),i.get(y.paper),1.1,.85,0),T(t,new ct(.04,.04,1.6,5),i.get(y.trim),-1.1,2.1,0),T(t,new Dt(.6,.38,.02),i.get(y.roofRed,{side:Pe}),-.78,2.7,0,{cast:!1}),t}const go=(i,t,e,n,s)=>s.set(0,0,0).addScaledVector(i,(1-n)**2).addScaledVector(t,2*(1-n)*n).addScaledVector(e,n*n),yu=i=>i*i*(3-2*i);function wS(i){const t=new vt;t.userData.dynamic=!0;const e=cr(i,y.roofRed,1.15),n=Gx(i),s=cr(i,y.roofGreen,.8),r=cr(i,y.roofBlue,1),o=cr(i,y.roofYellow,.9);t.add(e,n,s,r,o);const a=new C(120,0,130),c=new C(30,0,70),l=new C(2.9,0,34),h=new C(-20,0,70),u=new C(-130,0,120),f=vn.arrive+vn.dock+vn.depart+vn.wait,d=Hx*vn.arrive,m=new C,_=new C;let g="arrive";function p(x){let M=(x+d)%f;if(M<vn.arrive){g="arrive";const v=yu(M/vn.arrive);go(a,c,l,v,m),go(a,c,l,Math.min(1,v+.01),_)}else if((M-=vn.arrive)<vn.dock)g="dock",m.copy(l),_.set(l.x-.2,0,l.z-1);else if((M-=vn.dock)<vn.depart){g="depart";const v=yu(M/vn.depart);go(l,h,u,v,m),go(l,h,u,Math.min(1,v+.01),_)}else{g="wait",m.copy(u),_.set(u.x-1,0,u.z+1),e.visible=!1;return}e.visible=!0,ar(e,m.x,m.z,Math.atan2(_.z-m.z,_.x-m.x),x),e.rotation.x+=Math.sin(x*1.1)*.03}return{group:t,ship:e,mail:n,floaters:[{obj:e,shape:"hull",size:2,wake:!0},{obj:n,shape:"hull",size:1.55},{obj:s,shape:"hull",size:1.4,wake:!0},{obj:r,shape:"hull",size:1.75,wake:!0},{obj:o,shape:"hull",size:1.55,wake:!0}],get shipPhase(){return g},update(x){p(x),ar(n,Mu[0],Mu[1],-Math.PI/2,x);const M=(Math.sin(x*.045)+1)/2;ar(s,34+16*M,10+12*M,Math.atan2(12,16)+(Math.cos(x*.045)>=0?0:Math.PI),x);for(const[v,P,A,I]of[[r,95,.02,1.2],[o,120,-.015,4]]){const D=I+x*A;ar(v,Math.cos(D)*P,Math.sin(D)*P,D+(A>0?Math.PI/2:-Math.PI/2),x)}}}}const Su="/island/cinema-loop.mp4";function bS(i){let t=null;function e(){if(t)return;const n=t=document.createElement("video");n.muted=!0,n.loop=!0,n.playsInline=!0,n.setAttribute("muted",""),n.setAttribute("playsinline",""),n.preload="auto",n.src=Su;const s=new u0(n);s.colorSpace=nn,n.addEventListener("playing",()=>{const r=i.map;i.map=s,i.emissiveMap=s,i.needsUpdate=!0,r?.dispose()},{once:!0}),n.addEventListener("error",()=>console.warn(`[island] 银幕视频 ${Su} 加载失败，保持静态画面`,n.error)),n.play().catch(r=>console.warn("[island] 银幕视频没能自动播放，保持静态画面",r))}return document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.pause():t.play().catch(n=>console.warn("[island] 银幕视频恢复播放失败",n)))}),{start:e}}const rn={x:-11,z:-12,rx:8.5,ry:10,rz:7.5},Zf=.97,jf=Bt.upper+rn.ry*Zf,Es=[[0,"#86b07c"],[.2,"#7fa577"],[.38,"#97a48a"],[.58,"#a8a597"],[.8,"#bdb8aa"],[1,"#cfcabd"]];function Vx(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return(n-Math.floor(n))*2-1}function Ka(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,a=t-s,c=e-r,l=o*o*(3-2*o),h=a*a*(3-2*a),u=c*c*(3-2*c),f=(m,_,g)=>m+(_-m)*g,d=(m,_,g)=>Vx(n+m,s+_,r+g);return f(f(f(d(0,0,0),d(1,0,0),l),f(d(0,1,0),d(1,1,0),l),h),f(f(d(0,0,1),d(1,0,1),l),f(d(0,1,1),d(1,1,1),l),h),u)}function Wx(i,t,e){for(let n=1;n<Es.length;n++)if(i<=Es[n][0]){const[s,r]=Es[n-1],[o,a]=Es[n];return t.set(r).lerp(e.set(a),(i-s)/(o-s))}return t.set(Es[Es.length-1][1])}function Xx(i,t,e,n,s){const r=new na(1,4),o=r.attributes.position,a=new Float32Array(o.count*3),c=new Ot,l=new Ot,h=Ln(n),u=new Map;for(let f=0;f<o.count;f++){const d=o.getX(f),m=o.getY(f),_=o.getZ(f),g=(1-Math.abs(Ka(d*2.2+n,m*2.2,_*2.2)))**2,p=1+Ka(d*1.6+n,m*1.6,_*1.6)*.22+Ka(d*3.4,m*3.4+n,_*3.4)*.1+g*.12;let x=m<0?m*t*.12:m*p*t;x=Math.min(x,t*s),o.setXYZ(f,d*p*i,x,_*p*e);const M=`${d.toFixed(3)},${m.toFixed(3)},${_.toFixed(3)}`;u.has(M)||u.set(M,(h()-.5)*.08),Wx(Math.max(0,x/t-(1-Math.abs(m))*.1),c,l).offsetHSL(0,0,u.get(M)??0),a.set([c.r,c.g,c.b],f*3)}return r.setAttribute("color",new ke(a,3)),r.computeVertexNormals(),r}function qx(i,t){const e=Ln(203),n=new Dr(1,0);for(const[s,r,o]of[[-17.5,-9,1.1],[-6.5,-18.5,.9],[-14,-16.5,1.3],[-3.2,-10.5,.7],[-18.5,-3,.8]]){const a=T(t,n,i.get("#a8a597",{flatShading:!0}),s,Bt.upper+o*.3,r);a.scale.set(o*(1+e()*.4),o*.75,o),a.rotation.set(e(),e()*6,e())}}function Yx(i,t){const n=[[rn.x,rn.z,rn.rx,rn.ry,rn.rz,3.1,Zf],[-4,-15,6,7,5.5,7.7,1/0],[-15.5,-5,5.5,5.5,5,11.3,1/0],[-7.5,-8.5,4,3.2,3.6,5.9,1/0]].map(([s,r,o,a,c,l,h])=>T(t,Xx(o,a,c,l,h),i.rock,s,Bt.upper-.05,r));return qx(i,t),n}const $x=1.25,Eu=1.18,Jx=.1,Zx=Math.atan2(-3-rn.z,-2-rn.x),jx=.72,_o={w:1.15,h:.7,d:.62},Kx=9,Qx=1.4,wu=["#cbc4b2","#bdb6a3","#d6cfbd","#b3ad9b"],Fe=[];function Dl(i,t,e=Qx){return Fe.some(n=>(n.x-i)**2+(n.z-t)**2<e*e)}function t1(){const i=[];for(let s=0;s<=800;s++){const r=s/800,o=Zx+r*$x*Math.PI*2,a=Eu+(Jx-Eu)*Math.pow(r,.85);i.push(new it(rn.x+Math.cos(o)*rn.rx*a,rn.z+Math.sin(o)*rn.rz*a))}const e=[i[0].clone()];let n=0;for(let s=1;s<i.length;s++)n+=i[s].distanceTo(i[s-1]),n>=jx&&(e.push(i[s].clone()),n=0);return e}function e1(i,t,e){const n=new vt;n.position.copy(e),t.add(n),T(n,new ct(.16,.2,.5,6),i.get(y.stone),0,.25,0),T(n,new Dt(.32,.26,.32),i.bulb,0,.62,0,{cast:!1,receive:!1}),T(n,new Qe(.3,.22,4),i.get("#a8a597"),0,.86,0).rotation.y=Math.PI/4}function n1(i,t,e){t.updateMatrixWorld(!0);const n=new K0,s=new C(0,-1,0),r=Ln(61),o=(c,l)=>{n.set(new C(c,Bt.upper+30,l),s);const h=n.intersectObjects(e,!1)[0];return Math.min(jf,h?h.point.y:Bt.upper)};Fe.length=0;for(const c of t1())Fe.push(new C(c.x,o(c.x,c.y),c.y));const a=new Dt(_o.w,_o.h,_o.d);Fe.forEach((c,l)=>{const h=Fe[Math.min(Fe.length-1,l+1)],u=Fe[Math.max(0,l-1)],f=new C().subVectors(h,u).setY(0).normalize(),d=T(t,a,i.get(wu[Math.floor(r()*wu.length)]),c.x,c.y-_o.h/2+.07,c.z);if(d.rotation.y=Math.atan2(f.x,f.z)+(r()-.5)*.25,d.scale.set(.85+r()*.3,1,.9+r()*.2),l>0&&l%Kx===0&&l<Fe.length-3){const m=c.x+f.z*.95,_=c.z-f.x*.95;e1(i,t,new C(m,o(m,_)-.05,_))}})}const Cs=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gi={th:2,amp:.62,width:.1,jetty:2.2};function tn(i,t,e=0){let n=1+.09*Math.sin(3*i+.6+e)+.05*Math.sin(5*i+2.1+e)+.03*Math.sin(9*i+.3);return e===0&&(n+=.2*Math.exp(-(Cs(i)**2)/.018),n-=.12*Math.exp(-(Cs(i-Math.PI/2)**2)/.04),t>=.8&&(n+=Gi.amp*Math.exp(-(Cs(i-Gi.th)**2)/Gi.width))),Qu*t*n}const jc={cx:0,cz:0,s:1,k:0},Tr={sand:.8,grass:1.7},kn={next:{cx:56,cz:26,s:.2,k:1.3},pencil:{cx:-50,cz:30,s:.19,k:2.4}};function Vi(i,t,e,n=0,s=0,r=0,o=0){const a=i-n,c=t-s;return Math.hypot(a,c)<tn(Math.atan2(c,a),e,o)-r}function Te(i,t){return Vi(i,t,Ze.s,Ze.cx,Ze.cz,.6)?Bt.upper:Vi(i,t,.84,0,0,.6)?Bt.grass:Vi(i,t,1,0,0,.4)?Bt.sand:-1}function Bo(i,t){let e=1/0;for(const n of[jc,kn.next,kn.pencil]){const s=i-n.cx,r=t-n.cz;e=Math.min(e,Math.hypot(s,r)-tn(Math.atan2(r,s),n.s,n.k))}return e}function Qs(i,t,e,n,s,r,o,a){const l=new hi;let h=[];for(let d=0;d<=140;d++){const m=d/140*Math.PI*2,_=tn(m,e.s*n,e.k);h.push([e.cx+_*Math.cos(m),e.cz+_*Math.sin(m)])}a&&(h=a(h)),h.forEach(([d,m],_)=>{_?l.lineTo(d,-m):l.moveTo(d,-m)});const u=.55,f=new ts(l,{depth:r,bevelEnabled:!0,bevelThickness:u,bevelSize:.75,bevelSegments:4});return f.rotateX(-Math.PI/2),T(t,f,i.get(o),0,s-r-u,0,{cast:!1})}function i1(i,t,e){const n=new Lt(1,12,9);for(let s=0;s<24;s++){const r=e()*Math.PI*2;if(Math.abs(Cs(r-Math.PI/2))<.38||Math.abs(Cs(r))<.12||Math.abs(Cs(r-Gi.jetty))<.1)continue;const o=tn(r,1.02),a=.7+e()*.9,c=T(t,n,i.get(y.rock),Math.cos(r)*o,.3,Math.sin(r)*o);c.scale.set(a*(1+e()*.5),a*.7,a),c.rotation.set(e(),e()*6,e())}}const Pn=Math.PI/4,sn={reach:3.2,overlap:.4,halfWidth:1.5,steps:9};function ko(){const i=tn(Pn,Ze.s)+sn.reach;return[Ze.cx+Math.cos(Pn)*i,Ze.cz+Math.sin(Pn)*i]}function s1(i,t){const e=Math.cos(Pn),n=Math.sin(Pn),s=i-Ze.cx,r=t-Ze.cz,o=s*e+r*n,a=Math.abs(-s*n+r*e),c=tn(Pn,Ze.s);if(a>sn.halfWidth||o<c-sn.overlap||o>c+sn.reach)return null;const l=(c+sn.reach-o)/(sn.reach+sn.overlap);return Bt.grass+l*(Bt.upper-Bt.grass)}function r1(i,t){const e=(sn.reach+sn.overlap)/sn.steps,n=tn(Pn,Ze.s),s=Math.cos(Pn),r=Math.sin(Pn);for(let o=0;o<sn.steps;o++){const a=n+sn.reach-(o+.5)*e,c=Bt.grass+(o+1)/sn.steps*(Bt.upper-Bt.grass),l=c-Bt.grass+.1,h=T(t,new Dt(sn.halfWidth*2,l,e+.02),i.get(y.path),Ze.cx+s*a,c-l/2,Ze.cz+r*a);h.rotation.y=Math.atan2(s,r)}}function o1(i,t,e={}){const n=Ln(772);Qs(i,t,jc,1,Bt.sand,1.4,y.sand),Qs(i,t,jc,.84,Bt.grass,1.4,y.grass,e.grassEdge),Qs(i,t,{cx:Ze.cx,cz:Ze.cz,s:Ze.s,k:0},1,Bt.upper,2.6,y.upper,e.upperEdge);for(const s of Object.values(kn))Qs(i,t,s,1,Tr.sand,1.2,y.sand),Qs(i,t,s,.78,Tr.grass,1.2,y.grass);n1(i,t,Yx(i,t)),i1(i,t,n),r1(i,t)}const Kc=(i,t)=>[Math.cos(i)*t,Math.sin(i)*t],vo={from:[Gi.th+.07,27.8],to:[Gi.th+.02,37.6]},Ho={from:Kc(vo.from[0],vo.from[1]),to:Kc(vo.to[0],vo.to[1])},a1=[-8.5,17.95],ri={w:1.5,d:.9,off:1.85,perSide:6,first:1.1,gap:1.75},[Ll,Ul]=Ho.from,[Kf,Qf]=Ho.to,Ar=Math.hypot(Kf-Ll,Qf-Ul),Os=[(Kf-Ll)/Ar,(Qf-Ul)/Ar],Go=[-Os[1],Os[0]],Vo=Ar;function Hn(i,t){return[Ll+Os[0]*i+Go[0]*t,Ul+Os[1]*i+Go[1]*t]}function c1(i,t,e){const n=Math.cos(e),s=Math.sin(e);return[[-1,-1],[1,-1],[-1,1],[1,1]].every(([r,o])=>{const a=r*ri.w/2,c=o*ri.d/2;return Te(i+a*n+c*s,t-a*s+c*n)===Bt.grass})}const Nl=(()=>{const i=[],t=(e,n)=>Math.atan2(e,n);for(let e=0;e<ri.perSide;e++)for(const n of[-1,1]){const[s,r]=Hn(ri.first+e*ri.gap,n*ri.off);i.push({x:s,z:r,rot:t(-Go[0]*n,-Go[1]*n),slot:0})}return i.filter(e=>c1(e.x,e.z,e.rot)).map((e,n)=>({...e,slot:n}))})(),lr=.95,Fl=[Hn(Ar+1.7,-1.05),Hn(Ar+1.7,1.05)].filter(([i,t])=>[[0,0],[lr,0],[-lr,0],[0,lr],[0,-lr]].every(([e,n])=>Te(i+e,t+n)===Bt.grass)),tr=Gi.jetty,fn=(()=>{const i=tn(tr,.95),t=7,e=[Math.cos(tr),Math.sin(tr)];return{start:Kc(tr,i),dir:e,len:t,th:tr}})(),Hi=(()=>{const[i,t]=fn.start,[e,n]=fn.dir;return{x:i-e*1.4+n*2.2,z:t-n*1.4-e*2.2,rot:Math.atan2(e,n)}})(),zs=[-3,13.6],Wt={x:4,z:17,r:2.9},l1=[Math.PI/4,Math.PI*5/4],h1=[Wt.x+2.6,Wt.z-2.6],Tn={x:0,zTop:19.6,zBottom:23.2},Ol=[{id:"harbor",width:2.4,pts:[[0,Tn.zTop],[1.6,18.6],[Wt.x-1.2,Wt.z+.6]]},{id:"east",width:2.4,pts:[[Wt.x+2.4,Wt.z-.6],[9,16.6],[14.5,14.2],[19.5,9.6],[23.5,5],[26.6,2]]},{id:"west",width:2.2,pts:[[Wt.x-2.4,Wt.z+.4],[-1.5,18],[-6.5,18.5],[-12,17],[-17.5,13.8],[-21.5,10.8]]},{id:"centre",width:1.8,pts:[[Wt.x,Wt.z-2.6],[4.8,11.5],ko()]},{id:"north",width:1.6,pts:[[25.6,-1.5],[21.5,-6],[17,-10],[11,-11.8],[5,-12]]},{id:"market",width:2,pts:[a1,Ho.from,Ho.to]}],oa=[[10.5,-15.5,0,y.roofYellow,y.wall,y.roofBlue],[17.07,6.95,.75,y.roofBlue,y.wallWarm,y.roofRed],[-10.2,13.6,.1,y.roofGreen,y.wall,y.roofYellow],[-15.6,9.4,.5,y.roofYellow,y.wallWarm,y.roofGreen],[15.6,-5.2,Math.PI,y.roofGreen,y.wall,y.roofRed],[12,-8.2,Math.PI-.15,y.roofRed,y.wallWarm,y.roofBlue],[-19,2,.3,y.roofBlue,y.wall,y.roofYellow]],$i={w:4.4,d:3.6},Rr=[[1.5,7.5,1.48,"bbq"],[8,2.5,-.72,"craft"],[20,2.5,.8,"mart"],[-14.5,20,2.69,"pool"],[4,-15.5,.28,"gym"]],Gn={w:3.4,d:2.9,plinth:.24},Qa={fenceZ:Gn.d/2+1.65,fenceHalfW:Gn.w/2+.7,mailbox:[Gn.w/2+.45,Gn.d/2+1.25]};function Dn(i,t,e,n,s){const r=Math.cos(e),o=Math.sin(e);return[i+n*r+s*o,t-n*o+s*r]}function u1(i){const[t,e,n]=oa[i],[s,r]=Dn(t,e,n,...Qa.mailbox),o=[-1,1].map(a=>Dn(t,e,n,a*Qa.fenceHalfW,Qa.fenceZ));return{mailbox:i%2===0&&Wo(s,r)>.3&&!zl(s,r,.2),fence:i%3===0&&o.every(([a,c])=>Wo(a,c)>.3)}}const f1=[...oa.map(([i,t,e],n)=>({id:`home${n}`,x:i,z:t,w:Gn.w+Gn.plinth,d:Gn.d+Gn.plinth,rot:e})),{id:"press",x:zs[0],z:zs[1],w:7.24,d:5.24},{id:"keeper",x:-2,z:-3,w:4.04,d:3.44,rot:.6},{id:"shipyard",x:-25,z:9,w:6.7,d:5.9,rot:-Math.PI*.45},{id:"cinema",x:12,z:8,w:5.6,d:4.6,rot:-.5},{id:"cinema-chairs",...(([i,t])=>({x:i,z:t}))(Dn(12,8,-.5,.15,4.65)),w:5.6,d:3.6,rot:-.5},...Rr.map(([i,t,e,n])=>({id:`shop-${n}`,x:i,z:t,w:$i.w+.3,d:$i.d+.3,rot:e})),{id:"lighthouse",x:30,z:0,r:2.9},{id:"lighthouse-hut",x:30.3,z:-3,w:2.6,d:2.2},...Nl.map(i=>({id:`stall${i.slot}`,x:i.x,z:i.z,w:ri.w,d:ri.d,rot:i.rot})),...Fl.map(([i,t],e)=>({id:`banquet${e}`,x:i,z:t,r:lr}))];function zl(i,t,e=0){for(const n of f1){if(n.r!==void 0){if(Math.hypot(i-n.x,t-n.z)<n.r+e)return n.id;continue}const s=Math.cos(n.rot??0),r=Math.sin(n.rot??0),o=i-n.x,a=t-n.z,c=o*s-a*r,l=o*r+a*s;if(Math.abs(c)<(n.w??0)/2+e&&Math.abs(l)<(n.d??0)/2+e)return n.id}return null}const d1=[[Wt.x-2.1,Wt.z-1.7,Math.PI*.25],[Wt.x+2.1,Wt.z-1.7,-Math.PI*.25],[Wt.x,Wt.z+2.5,Math.PI],[12.4,17.6,-.35+Math.PI],[21.8,11.2,-2.29],[-7.2,20.9,Math.PI+.25],[27.4,-4.2,1.9]],Oe={inner:.878,outer:.912,gaps:[[Math.PI/2,.16],[2.8,.22],[fn.th,.07]]},oi={from:3.06,to:Math.PI/2-.2+Math.PI*2,meters:500},td=[[30,0,6.5],[zs[0],zs[1],6],[-2,-3,4.5],[-25,9,6.5],[12,8,5.5],[...Dn(12,8,-.5,0,4.6),3.4],[-11,-12,9.5],[-4,-15,6.5],[-15.5,-5,6],[-7.5,-8.5,4.4],[Wt.x,Wt.z,Wt.r+1.5],...oa.map(([i,t])=>[i,t,3.6]),...Rr.map(([i,t])=>[i,t,3.8]),...Rr.map(([i,t,e])=>[...Dn(i,t,e,0,$i.d/2+1.2),2.6]),[ko()[0]-Math.cos(Pn)*1.8,ko()[1]-Math.sin(Pn)*1.8,2.6],...Array.from({length:Math.ceil(Vo/2)+2},(i,t)=>[...Hn(t*2,0),3.4])],ed=[];for(const i of Ol)for(let t=0;t<i.pts.length-1;t++){const[e,n]=i.pts[t],[s,r]=i.pts[t+1],o=Math.max(1,Math.ceil(Math.hypot(s-e,r-n)/.8));for(let a=0;a<=o;a++)ed.push({x:e+(s-e)*a/o,z:n+(r-n)*a/o,w:i.width/2})}const ci={x:12,z:8,rot:-.5},nd=[3.3,4.2,5.1,6],p1=[-2.4,-1.2,0,1.2,2.4],m1=.3,g1=.6,bs=.49,bu=Dn(ci.x,ci.z,ci.rot,0,nd[0]);function Wo(i,t){let e=1/0;for(const n of ed)e=Math.min(e,Math.hypot(i-n.x,t-n.z)-n.w);return e}const Qc=nd.flatMap((i,t)=>p1.map(e=>Dn(ci.x,ci.z,ci.rot,e+(t%2?m1:0),i))).filter(([i,t])=>Wo(i,t)>g1);function Bl(i,t,e=0){return Wo(i,t)>.6+e&&!td.some(([n,s,r])=>Math.hypot(i-n,t-s)<r+e)}const Ie=Bt.grass;function _1(i,t,e=0){return!td.some(([n,s,r])=>Math.hypot(i-n,t-s)<r+e)}function v1(i,t){const e=s1(i,t);if(e!==null)return e;if(Math.abs(i-Tn.x)<1.4&&t>Tn.zTop&&t<Tn.zBottom){const s=(t-Tn.zTop)/(Tn.zBottom-Tn.zTop);return Bt.grass-s*(Bt.grass-Bt.sand)}const n=Te(i,t);if(n>=0)return n;for(const s of Object.values(kn)){if(Vi(i,t,s.s*.78,s.cx,s.cz,.3,s.k))return Tr.grass;if(Vi(i,t,s.s,s.cx,s.cz,.3,s.k))return Tr.sand}return null}const er=.5,Tu='-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';function id(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("[island] signs: 浏览器不支持 2D canvas");return{c:e,ctx:n}}function sd(i){const t=new f0(i);return t.colorSpace=nn,t.anisotropy=4,t}function Lr(i,t={}){const e=t.w??512,n=t.h??160,{c:s,ctx:r}=id(e,n);r.fillStyle=t.bg??y.trim,r.fillRect(0,0,e,n),t.border&&(r.strokeStyle=t.border,r.lineWidth=Math.max(4,n*.06),r.strokeRect(r.lineWidth,r.lineWidth,e-r.lineWidth*2,n-r.lineWidth*2)),r.fillStyle=t.fg??y.paper;let o=t.font??84;r.font=`600 ${o}px ${Tu}`;const a=e*(t.border?.78:.82),c=r.measureText(i).width;return c>a&&(o=Math.floor(o*a/c),r.font=`600 ${o}px ${Tu}`),r.textAlign="center",r.textBaseline="middle",r.fillText(i,e/2,n/2+4),sd(s)}function rd(i,t,e=8){const{c:n,ctx:s}=id(256,64);for(let r=0;r<e;r++)s.fillStyle=r%2?t:i,s.fillRect(r*256/e,0,256/e+1,64);return sd(n)}function pn(i,t,e,n,s,r,o,a={}){const c=new ze({map:Lr(t,{w:Math.round(160*e),h:Math.round(160*n),font:Math.round(100*n),...a}),roughness:.7});return T(i,new Dt(e,n,.1),c,s,r,o,{cast:!1})}const Au=new Map;function aa(i,t,e,n,s,r,o,a){let c=Au.get(o+a);c||Au.set(o+a,c=new ze({map:rd(o,a),roughness:.85,side:Pe}));const l=new vt;l.position.set(n,s,r),i.add(l);const h=T(l,new li(t,e),c,0,-e/2*Math.sin(er),e/2*Math.cos(er));return h.rotation.x=-Math.PI/2+er,T(l,new li(t,.28),c,0,-e*Math.sin(er)-.14,e*Math.cos(er),{cast:!1}),l}const od=[{slug:"sengoku",name:"战国人物",desc:"从 1560 年桶狭间奇袭开始的日本战国人物谱。",title:/战国|武将|大名|人物|织田|武田|上杉|桶狭间|信长|谦信|信玄/i},{slug:"battle",name:"战场与战法",desc:"铁炮兵、专属战法与战场计略。",title:/战法|铁炮|计略|战场|三段击|风林火山|军神|兵种|威力/i},{slug:"devlog",name:"开发日志",desc:"地图、势力、历史事件和持续优化的记录。",title:/开发|日志|更新|地图|城市|势力|事件|版本|优化/i}],x1={agent:"Agent 工程","skill-mcp":"Skill·MCP",models:"模型发布",evals:"评测跑分",multimodal:"图像视频",industry:"行业公司",robotics:"机器人",compute:"算力"},Ru=[[y.roofRed,y.paper],[y.roofBlue,y.paper],[y.roofYellow,y.paper],[y.roofGreen,y.paper],["#c46a86",y.paper]],tl=["#e8cf8a","#d65a4a","#f3e6d3","#a7cf96","#c9805a","#e9b350"],nr={y:2.75,every:.9,swing:1.25,sag:.18},Nn={span:2.9,h:3.1},M1=(i,t)=>x1[i]??t;function y1(i,t,e){const n=od[e.slot];if(!n)return;const s=new vt;s.position.set(e.x,Bt.grass,e.z),s.rotation.y=e.rot,t.add(s);const{w:r,d:o}=ri,[a,c]=Ru[e.slot%Ru.length],l=i.get("#c9b27a");T(s,Ut(r,.85,.55,.06),i.get(y.wood),0,0,o/2-.3),T(s,Ut(r+.04,.06,.6,.03),i.get(y.woodDark),0,.85,o/2-.3);for(const h of[-1,1])for(const[u,f]of[[-o/2+.05,2.25],[o/2-.05,1.95]])T(s,new ct(.035,.04,f,6),l,h*(r/2-.05),f/2,u);aa(s,r+.12,o+.25,0,2.05,.05,a,c),pn(s,M1(n.slug,n.name),r-.08,.3,0,2.42,o/2-.02,{bg:a,fg:c});for(let h=0;h<3;h++)T(s,new ct(.11,.08,.1,10),i.get(y.paper),-.4+h*.4,.93,o/2-.3,{cast:!1}),T(s,new Lt(.06,8,6),i.get(tl[(e.slot+h)%tl.length]),-.4+h*.4,1,o/2-.3,{cast:!1});T(s,new Dt(.5,.05,.12),i.bulb,0,1.92,.05,{cast:!1,receive:!1}),T(s,new Lt(.16,10,8),i.get(y.roofRed),r/2-.05,1.6,o/2+.02,{cast:!1}).scale.set(1,1.2,1),T(s,new Lt(.08,8,6),i.bulb,r/2-.05,1.42,o/2+.02,{cast:!1,receive:!1})}function S1(i,t){const e=new vt,[n,s]=Hn(-.4,0);e.position.set(n,Bt.grass,s),e.rotation.y=Math.atan2(-Os[0],-Os[1]),t.add(e);for(const r of[-1,1])T(e,new ct(.12,.14,Nn.h,8),i.get(y.roofRed),r*(Nn.span/2),Nn.h/2,0),T(e,new Lt(.2,10,8),i.get(y.roofRed),r*(Nn.span/2-.45),Nn.h-.75,.18,{cast:!1}).scale.set(1,1.2,1),T(e,new Lt(.1,8,6),i.bulb,r*(Nn.span/2-.45),Nn.h-.98,.18,{cast:!1,receive:!1});T(e,Ut(Nn.span+.6,.18,.3,.05),i.get(y.woodDark),0,Nn.h-.05,0),pn(e,"渔港夜市",2.2,.55,0,Nn.h-.42,.08,{bg:y.roofRed,fg:"#ffe7b0",border:y.roofYellow})}function E1(i,t){const e=[],n=Math.floor((Vo+.6)/nr.every);for(let r=0;r<=n;r++){const o=r*nr.every,[a,c]=Hn(o,(r%2?1:-1)*nr.swing);e.push(new C(a,Bt.grass+nr.y-(r%2?0:nr.sag),c))}t.add(new Ef(new ge().setFromPoints(e),new El({color:"#3a3a3e"})));const s=new Lt(.07,8,6);for(const r of e)T(t,s,i.bulb,r.x,r.y-.08,r.z,{cast:!1,receive:!1})}function Cu(i,t,e,n,s,r){const o=new vt;o.position.set(e,-.15,n),o.rotation.y=s,t.add(o),T(o,Ut(1.5,.55,3.4,.25),i.get(r),0,0,0),T(o,Ut(1.3,.12,3.1,.05),i.get(y.wood),0,.5,0),T(o,Ut(.9,.7,.9,.1),i.get(y.paper),0,.58,-.6),T(o,new ct(.04,.05,2.2,6),i.get(y.woodDark),0,1.6,.6),T(o,new Ke(.22,.05,6,12),i.get(y.roofRed),.76,.42,.4).rotation.y=Math.PI/2}function w1(i,t){const[e,n]=fn.start,[s,r]=fn.dir,o=Math.atan2(s,r),a=new Dt(1.8,.2,.75),c=new ct(.1,.1,1.8,6);for(let u=0;u<fn.len;u+=.8)T(t,a,i.get(y.wood),e+s*u,Bt.sand+.05,n+r*u).rotation.y=o;for(let u=1.2;u<fn.len;u+=2.4)for(const f of[-1,1])T(t,c,i.get(y.woodDark),e+s*u-r*f*.85,-.2,n+r*u+s*f*.85);Cu(i,t,e+s*4.4-r*1.9,n+r*4.4+s*1.9,o+.08,y.roofBlue),Cu(i,t,e+s*5.6+r*1.9,n+r*5.6-s*1.9,o-.06,y.roofRed);const l=new vt;l.position.set(Hi.x,Bt.sand,Hi.z),l.rotation.y=Hi.rot,t.add(l),T(l,Ut(.45,.4,.4,.05),i.get(y.woodDark),.3,0,.9);for(const u of[-1.2,1.2])T(l,new ct(.04,.05,1.9,6),i.get("#c9b27a"),u,.95,0);const h=i.get("#5a6b6a");for(let u=0;u<5;u++)T(l,new ct(.012,.012,2.4,3),h,0,.75+u*.25,0,{cast:!1}).rotation.z=Math.PI/2;for(let u=0;u<9;u++)T(l,new ct(.012,.012,1,3),h,-1+u*.25,1.25,0,{cast:!1});for(const[u,f,d]of[[1.4,.9,y.roofBlue],[1.9,.5,y.roofYellow]])T(t,new ct(.3,.24,.32,10),i.get(d),e-s*.8+r*u+s*f,Bt.sand+.16,n-r*.8-s*u+r*f)}function b1(i,t,[e,n]){const s=new vt;s.position.set(e,Bt.grass,n),t.add(s),T(s,new ct(.6,.6,.06,18),i.get(y.paper),0,.74,0),T(s,new ct(.06,.1,.74,8),i.get(y.woodDark),0,.37,0);for(const r of ad)T(s,Ut(.36,.42,.36,.06),i.get("#7a5a3e"),Math.cos(r)*.85,0,Math.sin(r)*.85);for(let r=0;r<3;r++)T(s,new Lt(.07,8,6),i.get(tl[r]),-.2+r*.2,.8,.1,{cast:!1});T(s,new ct(.035,.04,2.4,6),i.get("#c9b27a"),.75,1.2,-.6),T(s,new Lt(.16,10,8),i.get(y.roofRed),.75,2.2,-.42,{cast:!1}).scale.set(1,1.2,1),T(s,new Lt(.08,8,6),i.bulb,.75,2.02,-.42,{cast:!1,receive:!1})}const ad=[.4,2.5,4.4];function T1(i,t){for(const e of Fl)b1(i,t,e);for(const e of Nl)y1(i,t,e);S1(i,t),E1(i,t),w1(i,t)}const Cr=["#f3d2b3","#e6b791","#c99572","#9c6b4e"],Xo=["#3a2a22","#5b3a26","#8a5a34","#2a2a2e","#c98b4a"],Ps="#2b2b30",A1="#f2a3a0",R1=1.3;function Pu(i,t,e,n,s,r,o){const a=new vt;return a.position.set(n,s,0),t.add(a),T(a,new Rn(o,r,4,10),i.get(e),0,-r/2-o*.4,0,{receive:!1}),a}function C1(i,t,e){const n=i.get(e.hairColor);if(e.hair==="none")return;const s=T(t,new Lt(.26,16,12,0,Math.PI*2,0,Math.PI*.5),n,0,.02,-.03,{receive:!1});if(s.scale.set(1.04,1.02,1.06),s.rotation.x=-.42,e.hair==="bob"&&T(t,new Lt(.27,14,10),n,0,-.06,-.06,{receive:!1}).scale.set(1.05,.85,.9),e.hair==="bun"&&T(t,new Lt(.1,10,8),n,0,.24,-.14,{receive:!1}),e.hair==="curly"){const r=new Lt(1,8,6),o=Ln(27);for(let a=0;a<26;a++){const c=a/26*Math.PI*2*3.1+o(),l=.15+a/26*1.25,h=Math.cos(c)*Math.cos(l)*.25,u=Math.sin(c)*Math.cos(l)*.25-.03,f=Math.sin(l)*.25+.03;u>.12&&f<.17||T(t,r,n,h,f,u,{receive:!1}).scale.setScalar(.085+o()*.04)}for(const a of[-.09,.02,.12])T(t,r,n,a,.2,.17,{receive:!1}).scale.setScalar(.075)}e.hair==="pony"&&(T(t,new Rn(.06,.22,4,8),n,0,-.08,-.27,{receive:!1}).rotation.x=.4)}function P1(i,t,e){if(!e.hat)return;const n=i.get(e.hatColor??y.roofRed);if(e.hat==="cap")T(t,new Lt(.27,14,10,0,Math.PI*2,0,Math.PI/2),n,0,.06,0,{receive:!1}),T(t,new ct(.16,.16,.03,14,1,!1,-Math.PI/2,Math.PI),n,0,.07,.2,{receive:!1});else if(e.hat==="straw")T(t,new ct(.42,.42,.03,20),n,0,.14,0,{receive:!1}),T(t,new ct(.2,.24,.16,16),n,0,.22,0,{receive:!1}),T(t,new ct(.245,.245,.05,16),i.get(y.roofRed),0,.17,0,{receive:!1});else if(e.hat==="beanie")T(t,new Lt(.275,14,10,0,Math.PI*2,0,Math.PI/2),n,0,.04,0,{receive:!1}),T(t,new Lt(.07,8,6),i.get(y.paper),0,.33,0,{receive:!1});else{const s=e.hat==="sailor"?i.get(y.paper):n;T(t,new ct(.24,.26,.14,16),s,0,.2,0,{receive:!1}),T(t,new ct(.3,.3,.03,18),e.hat==="keeper"?i.get(y.trim):s,0,.13,.03,{receive:!1})}}function I1(i,t){const e=new Lt(.034,8,6),n=new ta(.045,12);for(const r of[-1,1]){T(t,e,i.get(Ps),r*.085,.03,.225,{cast:!1,receive:!1});const o=T(t,n,i.get(A1),r*.14,-.04,.215,{cast:!1,receive:!1});o.rotation.y=r*.55,o.position.z+=.004}const s=T(t,new Ke(.045,.013,6,12,Math.PI),i.get("#8a3b36"),0,-.06,.236,{cast:!1,receive:!1});s.rotation.z=Math.PI}function D1(i,t,e,n){for(const s of n.extras??[])if(s==="backpack"&&T(t,Ut(.36,.42,.2,.07),i.get(y.roofYellow),0,.68,-.24,{receive:!1}),s==="mailbag"&&(T(t,Ut(.34,.28,.14,.05),i.get("#8a5a34"),.25,.62,.08,{receive:!1}),T(t,new Ke(.26,.02,4,16),i.get("#8a5a34"),.05,.92,0,{receive:!1}).rotation.set(0,Math.PI/2,.5)),s==="scarf"&&(T(t,new Ke(.15,.06,8,16),i.get(y.roofRed),0,1.07,0,{receive:!1}).rotation.x=Math.PI/2),s==="collar"&&(T(t,Ut(.12,.11,.03,.015),i.get(y.paper),0,.9,.155,{receive:!1}),T(t,new Lt(.022,6,5),i.get(Ps),0,.74,.19,{cast:!1,receive:!1})),s==="tee"&&T(t,Ut(.2,.44,.05,.02),i.get(y.paper),0,.6,.135,{receive:!1}),s==="glasses"){for(const r of[-1,1])T(e,new Ke(.055,.012,6,14),i.get(Ps),r*.085,.03,.252,{cast:!1,receive:!1});T(e,new Dt(.06,.012,.012),i.get(Ps),0,.035,.256,{cast:!1,receive:!1})}}function L1(i,t,e){const n=[-.1,.1].map(r=>{const o=Pu(i,t,e.pants,r,.58,.3,.085);return T(o,Ut(.17,.12,.26,.05),i.get(e.shoes),0,-.58,.04,{receive:!1}),o});T(t,new Rn(.2,.26,4,12),i.get(e.shirt),0,.82,0,{receive:!1}).scale.set(1.08,1,.82);const s=[-.27,.27].map(r=>{const o=Pu(i,t,e.shirt,r,1,.26,.065);return T(o,new Lt(.07,10,8),i.get(e.skin),0,-.42,0,{receive:!1}),o.rotation.z=r>0?.12:-.12,o});return{legs:n,arms:s}}function cd(i,t){const e=new vt;e.userData.dynamic=!0;const n=new vt;e.add(n);const{legs:s,arms:r}=L1(i,n,t),o=new vt;o.position.y=R1,n.add(o),T(o,new Lt(.24,18,14),i.get(t.skin),0,0,0,{receive:!1}),I1(i,o),C1(i,o,t),P1(i,o,t),D1(i,n,o,t),t.extras?.includes("book")&&T(r[1],Ut(.22,.28,.06,.02),i.get(y.roofBlue),0,-.42,.1,{receive:!1}),t.extras?.includes("brush")&&(T(r[1],new ct(.02,.02,.4,5),i.get(y.roofRed),0,-.5,.1,{receive:!1}).rotation.x=1.2);for(const c of[n,o,...s,...r])qf(c,i.vertexColored);let a=!1;return{root:e,parts:{body:n,head:o,legs:s,arms:r},pose(c,l){if(a)return;const h=Math.sin(c)*.55*l;s[0].rotation.x=h,s[1].rotation.x=-h,r[0].rotation.x=-h*.8,r[1].rotation.x=h*.8,n.position.y=Math.abs(Math.cos(c))*.05*l,o.rotation.z=Math.sin(c*.5)*.04*l},arms(c,l){r[0].rotation.x=c,r[1].rotation.x=l},stand(){a&&(a=!1,s.forEach(c=>c.rotation.x=0),r.forEach(c=>c.rotation.x=0),n.position.y=0)},sit(){a||(a=!0,s.forEach(c=>c.rotation.x=-Math.PI/2),r.forEach(c=>c.rotation.x=-.5),n.position.y=-.42)}}}const U1={mutt:{fur:"#d9a066",dark:"#7a4f2e",scale:1},teddy:{fur:"#a9683a",dark:"#93582f",scale:.8}};function N1(i,t,e,n){const s=new Lt(1,8,6),r=(o,a,c,l,h)=>T(o,s,n,c,l,h,{receive:!1}).scale.setScalar(a);r(t,.1,0,.12,-.02);for(const o of[-1,1])r(t,.075,o*.08,-.06,.06);r(e,.13,0,.5,.2),r(e,.12,0,.42,-.3)}function F1(i,t="mutt"){const e=U1[t],n=t==="teddy",s=new vt;s.userData.dynamic=!0,s.scale.setScalar(e.scale);const r=i.get(e.fur),o=i.get(e.dark);T(s,new Rn(n?.19:.16,.34,4,10),r,0,.36,0,{receive:!1}).rotation.x=Math.PI/2;const a=new vt;a.position.set(0,.55,.3),s.add(a),T(a,new Lt(.15,12,10),r,0,0,0,{receive:!1}),T(a,new Lt(.07,8,6),r,0,-.04,.13,{receive:!1}).scale.set(1,.8,1.2),T(a,new Lt(.03,6,5),i.get(Ps),0,-.02,.21,{cast:!1,receive:!1});for(const h of[-1,1])T(a,new Lt(.025,6,5),i.get(Ps),h*.06,.03,.13,{cast:!1,receive:!1}),n?T(a,new Rn(.055,.12,3,6),o,h*.14,-.05,-.01,{receive:!1}).rotation.z=h*.15:T(a,new Rn(.04,.1,3,6),o,h*.11,.06,-.02,{receive:!1}).rotation.z=h*.5;const c=[[-.09,.16],[.09,.16],[-.09,-.16],[.09,-.16]].map(([h,u])=>{const f=new vt;return f.position.set(h,.3,u),s.add(f),T(f,new Rn(n?.06:.045,.16,3,6),r,0,-.14,0,{receive:!1}),f}),l=new vt;l.position.set(0,.45,-.3),n?N1(i,a,s,r):(s.add(l),T(l,new Rn(.035,.18,3,6),o,0,.1,-.03,{receive:!1}).rotation.x=-.6);for(const h of[s,a])qf(h,i.vertexColored);return{root:s,pose(h,u,f){c.forEach((d,m)=>d.rotation.x=Math.sin(h*1.4+(m%2?Math.PI:0)+(m>1?Math.PI/2:0))*.6*u),l.rotation.z=Math.sin(f*12)*.5}}}function ld(i,t){return i?i.some(([e,n])=>e<=n?t>=e&&t<n:t>=e||t<n):!0}const qo={walk:1.05,jog:2.6,kidBoost:1.3},kl=4.2,O1=.16,z1=.49,B1={mutt:{back:1.1,right:.5},teddy:{back:.35,right:.85}},xo={hand:[.3,.6,.12],neck:[0,.5,.22],sag:.22,color:"#8a3b36"},k1=.6,Iu=oi,TS=7,Ve=(i,t)=>({skin:Cr[t%Cr.length],pants:"#3b4a5a",shoes:"#4a3a30",hair:"short",hairColor:Xo[t%Xo.length],...i}),[Du,Lu]=ko(),Uu=[2.4,2.4],Mo=kn.pencil,yo=kn.next,H1=1.08,Nu=[{name:"阿海",hours:[[6,20]],say:"mail",kind:"walk",look:Ve({shirt:y.roofBlue,pants:"#2f3f55",hat:"cap",hatColor:y.roofBlue,extras:["mailbag"]},0),route:[[.3,20.6,3],[1.6,18.6],[3,17.6],[-1.5,18],[-3,17,4],[-1.5,18],[3,17.6],[6.4,16.4],[9,16.6],[14.5,14.2],[19,10.1],[18.5,8.7,2],[19,10.1],[14.5,14.2],[9,16.6],[6.4,16.4],[3,17.6],[1.6,18.6]]},{name:"老林",say:"keeper",kind:"walk",look:Ve({shirt:"#f2efe4",pants:"#2f3f55",hat:"keeper",hatColor:"#2f3f55",extras:["scarf"]},1),route:[[26,3.4,5],[26.4,-1.4,3],[24.6,.4,2]]},{name:"小满",hours:[[6,10],[17,19.5]],say:"jog",kind:"jog",look:Ve({shirt:y.roofRed,pants:"#2f3f55",shoes:y.paper,hat:"cap",hatColor:y.paper,hair:"pony"},2)},{name:"周伯",hours:[[5.5,18.5]],say:"fish",kind:"sit",look:Ve({shirt:y.trim,pants:"#6b5a44",hat:"straw",hatColor:"#e8cf8a"},3),at:[-.6,37.6,0],seat:H1,rod:!0},{name:"阿秀",hours:[[8,18]],say:"reader",kind:"sit",look:Ve({shirt:"#f0b8b0",hair:"bob",extras:["book","glasses"]},4),at:[Wt.x-2.1,Wt.z-1.7,Math.PI*.25]},{name:"于秀兰",hours:[[7,19]],say:"walkdog",kind:"walk",look:Ve({skin:Cr[0],shirt:"#2f4f86",pants:"#2b4473",shoes:"#3a3030",hair:"short",hairColor:"#d9d6cf",extras:["collar"]},5),pace:k1,dog:"teddy",route:[[9,16.6,4],[14.5,14.2],[19.5,9.6],[23.2,5.4,10],[19.5,9.6],[14.5,14.2]]},{name:"阿杰",hours:[[9,20]],say:"stroll",kind:"walk",look:Ve({shirt:y.roofYellow,hat:"straw",hatColor:"#e8cf8a",extras:["backpack"]},5),route:[[6.4,16.4],[9,16.6],[14.5,14.2],[19.5,9.6,2],[23.5,5],[26.2,2.4,4],[23.5,5],[19.5,9.6],[14.5,14.2],[9,16.6]]},{name:"阿婷",hours:[[8,18]],say:"shipyard",kind:"walk",look:Ve({shirt:y.roofGreen,hair:"bun",extras:["scarf"]},6),route:[[-1.5,18],[-6.5,18.5],[-12,17,2],[-17.5,13.8],[-21.2,11,5],[-17.5,13.8],[-12,17],[-6.5,18.5]]},{name:"阿文",hours:[[7,22]],say:"climb",kind:"walk",look:Ve({shirt:"#b58ad6",hair:"short",extras:["glasses"]},7),route:[[Wt.x,Wt.z-2.4],[4.8,11.5],[Du,Lu],Uu,[-.6,-.9,5],Uu,[Du,Lu],[4.8,11.5]]},{name:"小豆",hours:[[8,20]],say:"kid",kind:"walk",look:Ve({shirt:y.roofRed,pants:y.roofBlue,hair:"short"},8),kid:!0,route:Array.from({length:10},(i,t)=>[Wt.x+Math.cos(t/10*Math.PI*2)*1.5,Wt.z+Math.sin(t/10*Math.PI*2)*1.5])},{name:"阿波",say:"cinema",kind:"sit",look:Ve({shirt:y.roofBlue,hat:"beanie",hatColor:y.roofRed},9),at:[...bu,ci.rot+Math.PI],seat:Te(...bu)+bs},{name:"阿彩",hours:[[8,17]],say:"painter",kind:"walk",look:Ve({shirt:y.paper,pants:"#6b5a44",hat:"beanie",hatColor:y.roofYellow,extras:["brush"]},10),route:[[Mo.cx-.8+Math.sin(.6)*1.1,Mo.cz+2.3+Math.cos(.6)*1.1,8],[Mo.cx-1.6,Mo.cz+3.1,3]]},{name:"小舟",hours:[[7,18]],say:"scout",kind:"walk",look:Ve({shirt:y.roofYellow,hair:"bob",hairColor:"#c98b4a",hat:"straw",hatColor:"#e8cf8a",extras:["backpack"]},11),route:[[yo.cx+1.5,yo.cz+2.2,6],[yo.cx-.5,yo.cz+3,4]]},{name:"阿明",hours:[[18.5,23]],say:"market",kind:"walk",look:Ve({shirt:y.roofBlue,hair:"short"},13),pace:.8,route:[[...Hn(.4,-.35),3],[...Hn(Vo+.5,-.35),6]]},{name:"阿珍",hours:[[18.5,23]],say:"market",kind:"walk",look:Ve({shirt:"#f0b8b0",hair:"bob"},14),pace:.8,route:[[...Hn(Vo+.5,.35),6],[...Hn(.4,.35),3]]},{name:"阿山",hours:[[5.5,17.5]],say:"hiker",kind:"trail",look:Ve({shirt:"#5aa58c",pants:"#6b5a44",hat:"cap",hatColor:y.roofYellow,extras:["backpack"]},12)}],ca=(i,t,e=Bt.sand)=>v1(i,t)??e;function G1(i,t,e){const[n,s,r]=e.at;if(t.sit(),t.root.position.set(n,(e.seat??ca(n,s)+z1)-O1,s),t.root.rotation.y=r,!e.rod)return null;const o=new vt;o.position.set(.2,.75,.15);const a=new fe(new ct(.02,.03,2.6,5),i.get(y.woodDark));a.position.y=1.2,o.add(a),o.rotation.x=.9;const c=new Ae;return c.position.y=2.5,o.add(c),o.userData.tip=c,t.root.add(o),o}const hd={near:1.8,aside:.55},Hl=(i,t)=>!!t&&Math.hypot(i.root.position.x-t.x,i.root.position.z-t.z)<hd.near;function V1(i,t,e){const n=i.role.route,s=Hl(i.fig,e);if(e||i.aside){const p=n[i.seg],x=n[(i.seg+1)%n.length]??p,M=-(x[1]-p[1]),v=x[0]-p[0],P=Math.hypot(M,v)||1,A=s&&e?Math.sign((i.fig.root.position.x-e.x)*M+(i.fig.root.position.z-e.z)*v||1)*hd.aside:0,I=i.aside??0;i.aside=I+(A-I)*Math.min(1,t*4),i.fig.root.position.x+=M/P*(i.aside-I),i.fig.root.position.z+=v/P*(i.aside-I)}const r=n.length>1&&i.pause<=0&&!s;if(i.amount+=((r?1:0)-i.amount)*Math.min(1,t*6),i.fig.pose(i.phase,i.amount),!r){s||(i.pause-=t);return}const o=n[i.seg],a=n[(i.seg+1)%n.length],c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=qo.walk*(i.role.kid?qo.kidBoost:1)*(i.role.pace??1)*t;if(i.along+=l,i.phase+=l*kl,i.along>=c){i.along=0,i.seg=(i.seg+1)%n.length,i.pause=a[2]??0;return}const h=i.along/c,u=-(a[1]-o[1])/c,f=(a[0]-o[0])/c,d=o[0]+(a[0]-o[0])*h+u*(i.aside??0),m=o[1]+(a[1]-o[1])*h+f*(i.aside??0);i.y+=(ca(d,m,i.y)-i.y)*Math.min(1,t*10),i.fig.root.position.set(d,i.y,m);const _=Math.atan2(a[0]-o[0],a[1]-o[1]),g=Math.atan2(Math.sin(_-i.fig.root.rotation.y),Math.cos(_-i.fig.root.rotation.y));i.fig.root.rotation.y+=g*Math.min(1,t*6)}const W1=(Oe.inner+Oe.outer)/2;function X1(i,t,e){if(Hl(i.fig,e)){i.fig.pose(i.phase,0);return}const n=tn(i.a,W1);i.a+=i.dir*(qo.jog/n)*t,i.a>Iu.to&&(i.dir=-1),i.a<Iu.from&&(i.dir=1),i.phase+=qo.jog*t*kl*.8,i.fig.root.position.set(Math.cos(i.a)*n,Bt.sand+.03,Math.sin(i.a)*n),i.fig.root.rotation.y=Math.atan2(-Math.sin(i.a)*i.dir,Math.cos(i.a)*i.dir),i.fig.pose(i.phase,1.25)}function q1(i){const t=new ge().setFromPoints([new C,new C,new C]),e=new Ef(t,new El({color:xo.color}));i.add(e);const n=t.getAttribute("position"),s=new C,r=new C;return(o,a)=>{e.visible=o.visible,e.visible&&(o.localToWorld(s.set(...xo.hand)),a.localToWorld(r.set(...xo.neck)),n.setXYZ(0,s.x,s.y,s.z),n.setXYZ(1,(s.x+r.x)/2,(s.y+r.y)/2-xo.sag,(s.z+r.z)/2),n.setXYZ(2,r.x,r.y,r.z),n.needsUpdate=!0)}}function Y1(i,t,e,n){const s=F1(i,n),r=B1[n],o=n==="teddy"?q1(t):null;t.add(s.root);const a=e.fig.root.position.clone();return(c,l)=>{if(s.root.visible=e.fig.root.visible,o?.(e.fig.root,s.root),!s.root.visible)return;const h=e.fig.root.rotation.y,u=e.fig.root.position,f=u.x-Math.sin(h)*r.back+Math.cos(h)*r.right,d=u.z-Math.cos(h)*r.back-Math.sin(h)*r.right,m=f-a.x,_=d-a.z,g=Math.hypot(m,_)>.25;if(g){const p=Math.min(1,l*3);a.x+=m*p,a.z+=_*p,s.root.rotation.y=Math.atan2(m,_)}a.y+=(ca(a.x,a.z,a.y)-a.y)*Math.min(1,l*10),s.root.position.copy(a),s.pose(c*9,g?1:0,c)}}const So={speed:.75,topPause:6,bottomPause:4};function $1(i,t,e){if(Fe.length<2)return;if(Hl(i.fig,e)){i.fig.pose(i.phase,0);return}if(i.pause>0){i.pause-=t,i.fig.pose(i.phase,0);return}const n=Fe[Math.floor(i.i)],s=Fe[Math.min(Fe.length-1,Math.floor(i.i)+1)],r=Math.max(.2,n.distanceTo(s));i.i+=i.dir*So.speed*t/r,i.phase+=So.speed*t*kl,i.i>=Fe.length-1&&(i.i=Fe.length-1.001,i.dir=-1,i.pause=So.topPause),i.i<=0&&(i.i=0,i.dir=1,i.pause=So.bottomPause);const o=i.i-Math.floor(i.i),a=Fe[Math.floor(i.i)],c=Fe[Math.min(Fe.length-1,Math.floor(i.i)+1)];i.fig.root.position.lerpVectors(a,c,o).y+=.07,i.fig.root.rotation.y=Math.atan2((c.x-a.x)*i.dir,(c.z-a.z)*i.dir),i.fig.pose(i.phase,1)}function J1(i,t,e,n){const s=cd(i,t.look);if(t.kind==="sit")return{fig:s,rod:G1(i,s,t)};if(t.kind==="jog")n.joggers.push({fig:s,a:3.6,dir:1,phase:0});else if(t.kind==="trail")n.hikers.push({fig:s,i:0,dir:1,phase:0,pause:0});else{t.kid&&s.root.scale.setScalar(.72);const[r,o]=t.route[0],a=ca(r,o);s.root.position.set(r,a,o),n.walkers.push({fig:s,role:t,seg:0,along:e*1.7%2,pause:0,y:a,phase:0,amount:0})}return{fig:s,rod:null}}function AS(i,t=Nu.length){const e=new vt;e.userData.dynamic=!0;const n={walkers:[],joggers:[],hikers:[]},s=[],r=[];let o=null;Nu.slice(0,t).forEach((l,h)=>{const u=J1(i,l,h,n);e.add(u.fig.root),o=u.rod??o,s.push({name:l.name,say:l.say,root:u.fig.root,fig:u.fig,hours:l.hours}),r.push([l.hours,u.fig.root])});const a=n.walkers.flatMap((l,h)=>{const u=l.role.dog??(h===0?"mutt":null);return u?[Y1(i,e,l,u)]:[]}),c=o;return{group:e,actors:s,angler:c?{rod:c,tip:c.userData.tip,root:c.parent}:null,update(l,h,u,f){for(const[m,_]of r)_.visible=ld(m,u);for(const m of n.walkers)V1(m,h,f);for(const m of n.joggers)X1(m,h,f);for(const m of n.hikers)$1(m,h,f);const d=o;d&&(d.rotation.x=.9+Math.sin(l*.8)*.06);for(const m of a)m(l,h)}}}const el=y.stone,Wi=y.paper,Z1="#c9a45c",Fu=y.flowers,Eo=.22;function Yo(i,t,e,n,s,r={}){const o=r.size??.78;if(T(t,new Dt(o+.16,o+.16,.08),i.get(Wi),e,n,s,{cast:!1}),T(t,new Dt(o,o,.06),i.window,e,n,s+.03,{cast:!1,receive:!1}),T(t,new Dt(.05,o,.04),i.get(Wi),e,n,s+.07,{cast:!1}),T(t,new Dt(o,.05,.04),i.get(Wi),e,n,s+.07,{cast:!1}),r.shutter)for(const a of[-1,1])T(t,Ut(.3,o+.1,.06,.03),i.get(r.shutter),e+a*(o/2+.26),n-(o+.1)/2,s+.02,{cast:!1});if(r.flowers!==!1){T(t,new Dt(o+.2,.18,.24),i.get(y.wood),e,n-o/2-.17,s+.12);const a=new Lt(.09,8,6);for(let c=0;c<5;c++)T(t,a,i.get(Fu[c%Fu.length]),e-o/2+.08+c*(o-.16)/4,n-o/2-.03,s+.13,{cast:!1})}}function Gl(i,t,e,n,s,r){T(t,Ut(1.12,1.78,.12,.05),i.get(Wi),e,n,s,{cast:!1}),T(t,Ut(.88,1.6,.1,.06),i.get(r),e,n,s+.05,{cast:!1}),T(t,new Lt(.055,8,6),i.get(Z1),e+.28,n+.82,s+.13,{cast:!1}),T(t,new Dt(1.4,.16,.5),i.get(el),e,n-.08,s+.3)}function j1(i,t,e,n,s,r,o){T(t,Pl(e,n,s),i.get(o),0,r,0);const a=T(t,new ct(.11,.11,n+.3,8),i.get(y.trim),0,r+s+.02,0);a.rotation.x=Math.PI/2}function ud(i,t,e,n,s=.8){const r=new Qe(.07,.12,4),o=new Dt(.08,.55,.06);for(let a=-e;a<=e+.001;a+=.34)Math.abs(a)<s||(T(t,o,i.get(Wi),a,.28,n,{cast:!1}),T(t,r,i.get(Wi),a,.61,n,{cast:!1}).rotation.y=Math.PI/4);for(const a of[-1,1]){const c=e-s+.1,l=a*(s+c/2-.05);for(const h of[.18,.42])T(t,new Dt(c,.05,.04),i.get(Wi),l,h,n-.04,{cast:!1})}}function K1(i,t,e,n,s){T(t,new Dt(.1,1,.1),i.get(y.woodDark),e,.5,n),T(t,Ut(.36,.3,.5,.1),i.get(s),e,1,n),T(t,new Dt(.04,.18,.06),i.get(y.roofRed),e+.2,1.22,n-.1,{cast:!1})}function Vl(i,t,e,n,s){T(t,new Dt(.08,.08,.22),i.get(y.trim),e,n,s+.08,{cast:!1}),T(t,new Lt(.11,10,8),i.bulb,e,n-.08,s+.2,{cast:!1,receive:!1})}function la(i,t,e,n,s={}){const r=s.w??4,o=s.d??3.4,a=s.h??2.6,c=s.rh??1.7,l=s.y??Te(e,n),h=new vt;h.position.set(e,l,n),h.rotation.y=s.rot??0,t.add(h);const u=s.roof??y.roofRed,f=s.shutter??y.roofBlue;T(h,Ut(r+.24,Eo,o+.24,.08),i.get(el)),T(h,Ut(r,a,o,.32),i.get(s.wall??y.wall),0,Eo-.02,0),j1(i,h,r+.7,o+.7,c,Eo+a-.06,u);const d=o/2+.01,m=Eo;Gl(i,h,0,m,d,s.door??f);const _=m+a*.56,g=r>=4.6,p=s.windows??(g?[-r*.3,r*.3]:[-(r/2-.62),r/2-.62]);for(const x of p)Yo(i,h,x,_,d,{shutter:g?f:void 0,size:g?.82:.62});if(s.side)for(const x of[-o*.22,o*.22]){const M=new vt;M.position.set(r/2+.01,0,x),M.rotation.y=Math.PI/2,h.add(M),Yo(i,M,0,_,0,{flowers:!1,size:.6})}return s.chimney!==!1&&(T(h,Ut(.52,1.25,.52,.1),i.get(el),r*.24,m+a+c*.35,-o*.18),T(h,new Dt(.66,.12,.66),i.get(y.trim),r*.24,m+a+c*.35+1.28,-o*.18)),s.porchLamp!==!1&&Vl(i,h,.8,m+1.85,d),s.mailbox&&K1(i,h,r/2+.45,o/2+1.25,u),s.fence&&ud(i,h,r/2+.7,o/2+1.65),h}const Ji=3,qe=.2,Ce=$i.d/2+.01,Ei={lx:-1.6,lz:.6,top:1.05},$o={lx:2.6,lz:.55},Q1={mart:{wall:"#f4f1e6",trim:y.roofGreen,awn:[y.roofGreen,y.paper],name:"兰兰超市 MART",signBg:y.roofGreen,signFg:y.paper},gym:{wall:"#e9edf0",trim:"#34445a",awn:["#34445a",y.paper],name:"健身房 GYM",signBg:"#34445a",signFg:y.roofYellow},craft:{wall:"#fbeef0",trim:"#c46a86",awn:["#c46a86",y.paper],name:"彤彤手工坊",signBg:y.paper,signFg:"#c46a86"},bbq:{wall:"#f3e6d3",trim:"#7a3b2e",awn:["#b5482f","#f3e6d3"],name:"戴戴烧烤店",signBg:"#7a3b2e",signFg:"#ffd9a0"},pool:{wall:"#eaf4f6",trim:y.roofBlue,awn:[y.roofBlue,y.paper],name:"玉玉游泳馆",signBg:y.roofBlue,signFg:y.paper}};function tM(i,t,e){const n=$i.w;T(t,new Dt(2.3,1.5,.1),i.get(e.trim),-.75,qe+1.15,Ce,{cast:!1}),T(t,new Dt(2.1,1.3,.08),i.window,-.75,qe+1.15,Ce+.04,{cast:!1,receive:!1}),T(t,new Dt(.05,1.3,.06),i.get(e.trim),-.75,qe+1.15,Ce+.08,{cast:!1}),Gl(i,t,1.3,qe,Ce,e.trim),aa(t,n-.3,.85,0,qe+2.15,Ce,e.awn[0],e.awn[1]),pn(t,e.name,3.2,.5,0,qe+2.62,Ce+.02,{bg:e.signBg,fg:e.signFg}),Vl(i,t,2.05,qe+2,Ce)}function eM(i,t,e){const{w:n,d:s}=$i;T(t,Ut(n+.2,qe,s+.2,.06),i.get(y.stone)),T(t,Ut(n,Ji,s,.25),i.get(e.wall),0,qe-.02,0),T(t,Ut(n+.24,.24,s+.24,.06),i.get(e.trim),0,qe+Ji-.05,0)}function Ou(i,t,e,n){const s=new vt;s.position.set(e,qe*0,n),s.rotation.y=.3,t.add(s),T(s,new Dt(.6,.38,.85),i.get("#cfd6d8"),0,.6,0),T(s,new Dt(.04,.5,.04),i.get("#8a9496"),0,.3,-.38),T(s,new Dt(.62,.04,.04),i.get(y.roofRed),0,.95,-.5);for(const[r,o]of[[-.24,.32],[.24,.32],[-.24,-.32],[.24,-.32]])T(s,new Lt(.07,8,6),i.get("#3a4a4a"),r,.07,o,{cast:!1})}function nM(i,t){const e=new Lt(.11,8,6);[[y.roofRed,-1.4],[y.roofYellow,-.7],[y.roofGreen,0]].forEach(([n,s])=>{T(t,Ut(.62,.32,.45,.04),i.get(y.wood),s,0,Ce+.55);for(let r=0;r<6;r++)T(t,e,i.get(n),s-.2+r%3*.2,.38,Ce+.45+Math.floor(r/3)*.2,{cast:!1})})}function iM(i,t){const e=T(t,new ct(.1,.1,2.6,8),i.get("#8a9496"),0,qe+Ji+.75,0);e.rotation.z=Math.PI/2;for(const n of[-1,1])for(const s of[0,1]){const r=T(t,new ct(.62-s*.12,.62-s*.12,.2,18),i.get(s?y.roofRed:"#34445a"),n*(.95+s*.22),qe+Ji+.75,0);r.rotation.z=Math.PI/2}}function sM(i,t){const e=qe+Ji+.9;T(t,new ct(.05,.05,3.2,6),i.get("#d9c08a"),0,e,0).rotation.z=Math.PI/2;const n=Ut(.5,.5,.5,.12);[-1,-.45,.1,.65].forEach((s,r)=>{const o=T(t,n,i.get(r%2?"#5f9a4e":"#8a4a2e"),s,e-.25,-.25);o.rotation.x=.3*r})}function rM(i,t){const e=Ei.lx,n=Ce+Ei.lz;T(t,Ut(1.1,.45,.45,.05),i.get("#3a3a3e"),e,.55,n),T(t,new Dt(.95,.04,.3),i.bulb,e,Ei.top-.04,n,{cast:!1,receive:!1});for(const s of[-.45,.45])T(t,new ct(.03,.03,.55,5),i.get("#3a3a3e"),e+s,.27,n);for(const s of[-.2,1.4]){T(t,new ct(.4,.4,.05,16),i.get(y.paper),s,.75,Ce+1.5),T(t,new ct(.04,.06,.75,6),i.get(y.trim),s,.37,Ce+1.5);for(const r of[-.55,.55])T(t,Ut(.36,.45,.36,.06),i.get("#7a5a3e"),s+r,0,Ce+1.5)}}function oM(i,t){const e=qe+Ji+.75,n=i.get("#e79aae"),s=i.get("#c46a86");T(t,new Lt(.75,18,14),n,0,e,0);for(const r of[.4,-.5])T(t,new Ke(.76,.04,6,24),s,0,e,0).rotation.set(r,r*1.6,0);for(const r of[.5,-.5]){const o=T(t,new ct(.04,.04,2.2,6),i.get(y.wood),r*.4,e+.4,.3);o.rotation.z=r}}function aM(i,t){const e=$o.lx,n=Ce+$o.lz;T(t,Ut(1.3,.6,.5,.05),i.get(y.wood),e,0,n),[["#c9805a",-.45,.34],["#e8cf8a",0,.26],["#7fb0a6",.45,.3]].forEach(([s,r,o])=>T(t,new ct(.1,.14,o,12),i.get(s),e+r,.6+o/2,n))}function cM(i,t){const e=qe+Ji+.95;for(let n=0;n<4;n++){const s=T(t,new Ke(.75,.26,10,10,Math.PI/2),i.get(n%2?y.paper:y.roofRed),0,e,0);s.rotation.z=n*Math.PI/2}}function lM(i,t){[y.roofBlue,y.paper,y.roofYellow].forEach((n,s)=>T(t,Ut(.7,.14,.45,.05),i.get(n),-1.4,s*.14,Ce+.5));const e=T(t,Ut(.5,.8,.08,.1),i.get(y.roofYellow),-.6,0,Ce+.35);e.rotation.x=-.15}const hM={mart:(i,t)=>{nM(i,t),Ou(i,t,1.9,Ce+1),Ou(i,t,2.6,Ce+.9)},gym:(i,t)=>{iM(i,t),T(t,new Lt(.28,12,10),i.get("#34445a"),-1.9,.28,Ce+.5)},craft:(i,t)=>{oM(i,t),aM(i,t)},bbq:(i,t)=>{sM(i,t),rM(i,t)},pool:(i,t)=>{cM(i,t),lM(i,t)}};function uM(i,t){for(const[e,n,s,r]of Rr){const o=Q1[r],a=new vt;a.position.set(e,Te(e,n),n),a.rotation.y=s,t.add(a),eM(i,a,o),tM(i,a,o),hM[r](i,a)}return{update:e=>{}}}const fM=$i.d/2+.01,dM=.16,nl=.45,hr=1.25,zu=.45,pM=1,ir={puffs:5,rise:1.8,period:2.6,opacity:.8},un=(i,t)=>({skin:Cr[t%Cr.length],pants:"#3b4a5a",shoes:"#4a3a30",hair:"short",hairColor:Xo[t%Xo.length],...i});function vi(i,t,e,n){const[s,r,o]=Rr.find(l=>l[3]===i)??[0,0,0],[a,c]=Dn(s,r,o,t,fM+e);return[a,c,n==="in"?o+Math.PI:o]}const _i=([i,t])=>Te(i,t),Ts={x:-25,z:9,rot:-Math.PI*.45},mM=[...Dn(Ts.x,Ts.z,Ts.rot,-1.5,.6),Ts.rot+Math.PI/2],gM=["阿梅","老陈","阿珠","海生","阿娣","老黄","细妹","阿炳","阿凤","阿坤","莲姐","阿旺"],_M=4,Bu={lx:-.38,lz:.78},vM=[[16,23.5]],xM=[[5.5,15]],ku=[y.roofRed,y.paper,y.roofBlue,"#e8cf8a",y.roofGreen,"#f0b8b0","#b58ad6","#d9a45c"];function MM(){const i=[];for(const r of Nl){const o=gM[r.slot];if(!o)continue;const[a,c]=Dn(r.x,r.z,r.rot,Bu.lx,Bu.lz);i.push({name:o,say:"vendor",act:"stock",hours:vM,at:[a,c,r.rot],y:Bt.grass,topic:od[r.slot]?.slug,mobile:r.slot<_M,look:un({shirt:ku[r.slot%ku.length],extras:r.slot%3===1?["scarf"]:[],hair:r.slot%2?"short":"bun",...r.slot%4===3?{hat:"straw",hatColor:"#e8cf8a"}:{}},20+r.slot)})}Fl.forEach(([r,o],a)=>ad.slice(0,2).forEach((c,l)=>{const h=r+Math.cos(c)*.85,u=o+Math.sin(c)*.85;i.push({name:"食客",say:"diner",act:"sit",hours:[[18.5,23]],at:[h,u,Math.atan2(r-h,o-u)],y:Bt.grass,seated:nl,look:un({shirt:[y.roofYellow,y.roofGreen,"#b58ad6",y.roofRed][a*2+l],hair:l?"bob":"short"},24+a*2+l)})}));const[t,e]=Dn(Hi.x,Hi.z,Hi.rot,.3,.9);i.push({name:"老海",say:"net",act:"pottery",hours:xM,at:[t,e,Hi.rot+Math.PI],y:Bt.sand,seated:.4,look:un({shirt:"#5aa58c",pants:"#6b5a44",hat:"straw",hatColor:"#e8cf8a"},28)});const[n,s]=[fn.start[0]+fn.dir[0]*3,fn.start[1]+fn.dir[1]*3];return i.push({name:"阿水",say:"unload",act:"stock",hours:[[5.5,11]],at:[n,s,Math.atan2(fn.dir[1],-fn.dir[0])],y:Bt.sand+.15,look:un({shirt:y.roofBlue,pants:"#2f3f55",hat:"cap",hatColor:y.roofYellow},29)}),i}function yM(){const i=vi("bbq",Ei.lx-.75,Ei.lz,"out"),t=[i[0],i[1],i[2]+Math.PI/2],e=vi("gym",2.5,.9,"out"),n=vi("craft",$o.lx,$o.lz+.6,"in"),s=vi("pool",2.3,.9,"out"),r=vi("mart",-.7,1.1,"in"),o=vi("bbq",-.75,1.5,"out"),a=vi("bbq",1.95,1.5,"out"),c=[3,6,8,11,13].filter(l=>l<Qc.length).map(l=>[...Qc[l],ci.rot+Math.PI]);return[{name:"阿强",say:"grill",act:"grill",hours:[[16.5,1]],at:t,y:_i(t),mobile:!0,look:un({shirt:y.paper,pants:"#3b4a5a",hat:"beanie",hatColor:y.paper,extras:["scarf"]},0)},{name:"阿芳",say:"stock",act:"stock",hours:[[7.5,21.5]],at:r,y:_i(r),mobile:!0,look:un({shirt:y.roofGreen,hair:"pony"},1)},{name:"阿龙",say:"lift",act:"lift",hours:[[6,9.5],[17.5,20.5]],at:e,y:_i(e),mobile:!0,look:un({shirt:"#34445a",pants:"#2b2b30",shoes:y.paper},2)},{name:"老郑",say:"paint",act:"paint",hours:[[8,17]],at:mM,y:Te(Ts.x,Ts.z),look:un({shirt:"#d9a45c",pants:"#2f3f55",hat:"cap",hatColor:y.roofBlue,extras:["brush"]},3)},{name:"小悠",say:"pottery",act:"pottery",hours:[[9.5,18]],at:n,y:_i(n),look:un({shirt:"#e79aae",hair:"bun",extras:["glasses"]},4)},{name:"阿浪",say:"guard",act:"guard",hours:[[9,18]],at:s,y:_i(s),seated:hr,look:un({shirt:y.roofRed,pants:y.roofBlue,hat:"straw",hatColor:"#e8cf8a"},5)},{name:"食客",say:"diner",act:"sit",hours:[[18,23.5]],at:o,y:_i(o),seated:nl,look:un({shirt:y.roofYellow},6)},{name:"食客",say:"diner",act:"sit",hours:[[18.5,.5]],at:a,y:_i(a),seated:nl,look:un({shirt:"#b58ad6",hair:"bob"},7)},...c.map((l,h)=>({name:"观众",say:"audience",act:"sit",hours:[[19,23]],at:l,y:_i(l),seated:bs,look:un({shirt:[y.roofBlue,y.roofRed,y.roofGreen,y.roofYellow,y.paper][h%5],hair:h%2?"bob":"short"},8+h)})),...MM()]}function SM(i,t,[e,n,s],r){const o=new vt;o.position.set(e,r,n),o.rotation.y=s,t.add(o);const a=new ct(.04,.05,hr,6),c=i.get(y.paper);for(const l of[-.25,.25])for(const h of[-.22,.22])T(o,a,c,l,hr/2,h);T(o,Ut(.6,.07,.5,.03),i.get(y.roofRed),0,hr-.04,0),T(o,Ut(.6,.5,.06,.03),i.get(y.roofRed),0,hr+.2,-.24)}function EM(i,t){const e=new vt;T(e,new ct(.03,.03,1.4,6),i.get("#8a9496"),0,0,0,{receive:!1}).rotation.z=Math.PI/2;for(const n of[-.6,.6])T(e,new ct(.2,.2,.08,14),i.get(y.roofRed),n,0,0,{receive:!1}).rotation.z=Math.PI/2;return t.root.add(e),e}function wM(i){const[t,e]=vi("bbq",Ei.lx,Ei.lz,"out"),n=new vt;n.position.set(t,Te(t,e)+Ei.top,e),i.add(n);const s=new Lt(.2,8,6),r=Array.from({length:ir.puffs},()=>{const o=new fe(s,new ze({color:"#f4f2ec",emissive:"#55524c",transparent:!0,depthWrite:!1,roughness:1}));return n.add(o),o});return{group:n,update(o){r.forEach((a,c)=>{const l=(o/ir.period+c/ir.puffs)%1;a.position.set(Math.sin(o*.7+c)*.12*l,l*ir.rise,0),a.scale.setScalar(.6+l*1.6),a.material.opacity=ir.opacity*(1-l)})}}}function bM(i,t){const e=i.fig,n=Math.sin(t*3);if(i.job.act==="grill")e.arms(-1.2+n*.25,-1.2-n*.25);else if(i.job.act==="stock")e.arms(-.4,-.9+Math.sin(t*1.5)*.4);else if(i.job.act==="paint")e.arms(-.3,-1.4+Math.sin(t*2.5)*.5);else if(i.job.act==="pottery")e.arms(-1+Math.sin(t*4)*.06,-1-Math.sin(t*4)*.06);else if(i.job.act==="guard")e.arms(-.5,t%9<1.2?-2.8:-.5);else if(i.job.act==="lift"&&i.bar){const s=(1-Math.cos(t/3*Math.PI*2))/2,r=-1.6-s*1.4;e.arms(r,r),i.bar.position.set(0,pM-zu*Math.cos(r),-zu*Math.sin(r))}}function RS(i,t,e){const n=new vt;n.userData.dynamic=!0;const s=[],r=[];let o=null;for(const a of yM()){if(a.act==="guard"&&SM(i,t,a.at,a.y),e.mobile&&!a.mobile)continue;const c=cd(i,a.look),[l,h,u]=a.at;a.seated!==void 0&&c.sit(),c.root.position.set(l,a.y+(a.seated!==void 0?a.seated-dM:0),h),c.root.rotation.y=u,n.add(c.root);const f={job:a,fig:c,bar:a.act==="lift"?EM(i,c):void 0};a.act==="grill"&&(o=wM(n)),s.push(f),r.push({name:a.name,say:a.say,root:c.root,topic:a.topic,hours:a.hours})}return{group:n,actors:r,update(a,c){for(const h of s)h.fig.root.visible=ld(h.job.hours,c),h.fig.root.visible&&bM(h,a);const l=s.find(h=>h.job.act==="grill");o&&(o.group.visible=!!l?.fig.root.visible,o.group.visible&&o.update(a))}}}function Ne(i,t){const e=i.index?i.toNonIndexed():i;for(const l of Object.keys(e.attributes))l!=="position"&&l!=="normal"&&e.deleteAttribute(l);const n=e.attributes.position,s=e.attributes.normal,r=new Float32Array(n.count*3),o=new C,a=new C,c=typeof t=="string"?new Ot(t):null;for(let l=0;l<n.count;l++){const h=c??t(o.fromBufferAttribute(n,l),a.fromBufferAttribute(s,l));r.set([h.r,h.g,h.b],l*3)}return e.setAttribute("color",new ke(r,3)),e}function Wl(i,t,e=0){const n=new Ot(i),s=new Ot(t),r=new Ot;return(o,a)=>r.copy(s).lerp(n,_l.smoothstep(a.y-e,-.4,.35))}function Jo(i,t=[1,1],e=18){const n=new Tl(i.map(([s,r])=>new it(Math.max(s,.001),r)),e);return n.rotateZ(-Math.PI/2),n.scale(1,t[0],t[1]),n}function Zi(i,t,e=!1){const n=new hi(i.map(([r,o])=>new it(r,o))),s=new ts(n,{depth:t,bevelEnabled:!0,bevelThickness:t*.4,bevelSize:t*.5,bevelSegments:2,curveSegments:6});return s.translate(0,0,-t/2),e&&s.rotateX(Math.PI/2),s}const Wn=(i,t,e,n,s=0,r=0,o=0)=>i.rotateX(s).rotateY(r).rotateZ(o).translate(t,e,n),Zo=(i,t,e,n)=>Wn(new Lt(n,8,6),i,t,e);function il(i,t){const e=Cl(t,!1);if(t.forEach(s=>s.dispose()),!e)throw new Error("[island] creature-models: 合并动物零件失败");const n=new fe(e,i.vertexColored);return n.castShadow=!1,n}const Xl=[[0,0],[-.12,.17],[-.28,.38],[-.38,.36],[-.3,.13],[-.33,0],[-.3,-.13],[-.38,-.36],[-.28,-.38],[-.12,-.17]];function ql(i,t,e,n){const s=new vt,r=new vt;return s.add(il(i,t),r),r.position.x=n,r.add(il(i,e)),{root:s,tail:r}}function TM(i){const t="#6c8ca4",e="#e6ece8",n=Wl(t,e),s=Ne(Jo([[0,-1],[.07,-.94],[.12,-.72],[.21,-.4],[.29,-.05],[.31,.2],[.28,.48],[.21,.7],[.13,.84],[.075,.92],[.065,1.04],[.045,1.14],[0,1.18]]),n),r=Ne(Wn(Zi([[-.26,0],[.18,0],[-.04,.18],[-.28,.4],[-.33,.36],[-.22,.14]],.05),-.05,.24,0),t),o=[-1,1].map(l=>Ne(Wn(new Lt(1,10,6).scale(.26,.03,.1),.32,-.15,l*.28,l*.5,l*.5,0),n)),a=[-1,1].map(l=>Ne(Zo(.7,.05,l*.16,.035),"#1d2a33")),c=Ne(Wn(Zi(Xl,.035,!0),-.02,0,0),t);return ql(i,[s,r,...o,...a],[c],-.98)}function AM(i){const t="#ee6a3a",e=Wl("#f08a2c","#ffd98a",.1),n=Ne(Jo([[0,-.3],[.05,-.27],[.1,-.17],[.17,0],[.18,.1],[.15,.22],[.09,.32],[0,.36]],[1.1,.62]),e),s=Ne(Wn(Zi([[-.14,0],[.1,0],[0,.13],[-.18,.1]],.025),0,.17,0),t),r=[-1,1].map(c=>Ne(Wn(new Lt(1,8,5).scale(.09,.02,.05),.12,-.06,c*.1,c*.6,0,0),t)),o=[-1,1].flatMap(c=>[Ne(Zo(.22,.05,c*.085,.04),"#fffaf0"),Ne(Zo(.235,.05,c*.1,.025),"#1d2a33")]),a=Ne(Wn(Zi(Xl,.025).scale(.85,.75,1),0,0,0),t);return ql(i,[n,s,...r,...o],[a],-.27)}function RM(i){const t="#4f6f84",e=Wl(t,"#d6dedb",-.1),n=Ne(Jo([[0,-2.5],[.3,-2.3],[.55,-1.7],[.92,-.8],[1.1,.2],[1.1,1.1],[.96,1.9],[.62,2.45],[0,2.7]],[.86,1]),e),s=Ne(Wn(Zi([[-.3,0],[.2,0],[-.2,.28],[-.36,.24]],.12),-1.3,.86,0),t),r=[-1,1].map(l=>Ne(Wn(new Lt(1,12,8).scale(1.25,.07,.32),.9,-.55,l*1.25,l*.35,l*.75,-.25),e)),o=[-1,1].map(l=>Ne(Zo(1.75,-.1,l*.86,.07),"#1f2a30")),a=Ne(Jo([[.32,-1.3],[.42,-.6],[.5,0]]),e),c=Ne(Wn(Zi(Xl,.08,!0).scale(2.6,1,2.6),-1.2,0,0),t);return ql(i,[n,s,...r,...o],[a,c],-2.4)}function CM(i){const t=new Ot("#66767d"),e=new Ot("#1d2328"),n=new Ot,s=Ne(Zi([[-.12,0],[.22,0],[0,.36],[-.1,.34]],.04),r=>n.copy(t).lerp(e,_l.smoothstep(r.y,.24,.3)));return il(i,[s])}const Yl=[],$l=(i,t)=>Yl.some(([e,n,s])=>(e-i)**2+(n-t)**2<s*s),CS=()=>{Yl.length=0},sl=new Set,PS=(...i)=>{sl.clear();for(const t of i)sl.add(t)},fd={banyan:{cands:[[-6.5,9.5],[-9,7],[13,19],[-4,8],[16,16]],clear:2.6,level:Ie},clothes:{cands:[[-12.5,10.5],[12.5,15.5],[-20,4],[22,6],[-7,2]],clear:1.4,level:Ie},fish:{cands:[[-2.75,25.3],[2.75,25.3]],clear:0,level:Bt.sand},cart:{cands:[[7.5,20.2],[.5,13],[8.6,14.6],[-2,21]],clear:1,level:Ie}};function PM(i,t){const e=Math.atan2(t,i),n=Math.hypot(i,t)/tn(e,1),s=1.5/tn(e,1);return n>Oe.inner-s&&n<Oe.outer+s}const wo={radius:12,step:.5};function IM(i){const{cands:t,clear:e,level:n}=fd[i],s=(l,h)=>Te(l,h)===n&&!PM(l,h)&&!zl(l,h,e)&&!Dl(l,h,e+.5)&&!$l(l,h)&&(n!==Ie||Bl(l,h,e-.6));for(const[l,h]of t)if(s(l,h))return[l,h];const[r,o]=t[0];let a=null,c=1/0;for(let l=-12;l<=wo.radius;l+=wo.step)for(let h=-12;h<=wo.radius;h+=wo.step){const u=l*l+h*h;u<c&&s(r+l,o+h)&&(a=[r+l,o+h],c=u)}return a||console.warn(`[island] village: 没找到放「${i}」的空地，跳过`),a}function DM(i,t,[e,n]){const s=new vt,r=Ln(17);s.position.set(e,Ie,n),t.add(s),T(s,new ct(.55,.85,3.2,9),i.get("#7a5a3e"),0,1.6,0);for(let c=0;c<5;c++){const l=c/5*Math.PI*2+.3,h=1.6+r()*.8;T(s,new ct(.05,.07,3,5),i.get("#8a6845"),Math.cos(l)*h,1.5,Math.sin(l)*h)}const o=new Dr(1,1),a=[[0,4.1,0,2.6],[1.8,3.6,.6,1.8],[-1.7,3.7,-.4,1.9],[.4,3.5,-1.8,1.7],[-.6,3.6,1.8,1.7]];for(const[c,l,h,u]of a)T(s,o,i.get(r()>.5?"#4f8a5f":"#5f9a6a",{flatShading:!0}),c,l,h).scale.set(u,u*.62,u);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=T(s,Ut(.9,.42,.42,.08),i.get(y.stone),Math.cos(l)*1.35,0,Math.sin(l)*1.35);h.rotation.y=-l+Math.PI/2}}function LM(i,t,[e,n]){const s=new vt;s.position.set(e,Ie,n),s.rotation.y=.4,t.add(s);for(const o of[-1.6,1.6])T(s,new ct(.05,.06,2.1,6),i.get("#c9b27a"),o,1.05,0);T(s,new ct(.012,.012,3.2,4),i.get(y.paper),0,1.95,0,{cast:!1}).rotation.z=Math.PI/2,[y.roofRed,y.roofBlue,y.roofYellow,y.paper,y.roofGreen].forEach((o,a)=>{const c=T(s,Ut(.42,.55,.03,.02),i.get(o,{side:Pe}),-1.2+a*.6,1.38,0,{cast:!1});c.rotation.z=(a%2?1:-1)*.05})}function UM(i,t,[e,n]){const s=new vt;s.position.set(e,Bt.sand,n),s.rotation.y=.2,t.add(s);for(const o of[-1.1,1.1])for(const a of[-.35,.35])T(s,new ct(.04,.05,1.5,5),i.get("#c9b27a"),o,.75,a);for(const o of[-.35,.35])T(s,new ct(.03,.03,2.3,5),i.get("#c9b27a"),0,1.45,o).rotation.z=Math.PI/2;const r=new Lt(1,8,6);for(const o of[-.35,.35])for(let a=0;a<6;a++)T(s,r,i.get(a%2?"#c9a46c":"#b88d55"),-.95+a*.38,1.18,o,{cast:!1}).scale.set(.07,.24,.04);T(s,Ut(.6,.32,.45,.06),i.get(y.woodDark),-.2,0,.75)}function NM(i,t,[e,n]){const s=new vt;s.position.set(e,Ie,n),s.rotation.y=-.6,t.add(s),T(s,Ut(1.6,.9,.8,.1),i.get("#f3e6d3"),0,.25,0);for(const r of[-.6,.6])T(s,new ct(.22,.22,.08,14),i.get(y.trim),r,.22,.42).rotation.x=Math.PI/2;for(const r of[-.72,.72])T(s,new ct(.03,.03,1.3,5),i.get(y.trim),r,1.8,-.3);aa(s,1.8,.7,0,2.45,-.3,y.roofRed,y.paper),pn(s,"糖水铺",1,.3,0,1,.42,{bg:y.roofRed,fg:y.paper});for(let r=0;r<3;r++)T(s,new ct(.14,.1,.12,12),i.get(y.paper),-.45+r*.45,1.21,0,{cast:!1}),T(s,new ct(.12,.12,.02,12),i.get(["#e9b350","#d65a4a","#a7cf96"][r]),-.45+r*.45,1.27,0,{cast:!1})}function FM(i,t){const e={banyan:DM,clothes:LM,fish:UM,cart:NM};for(const n of Object.keys(e)){const s=IM(n);s&&(sl.has(n)||e[n](i,t,s),Yl.push([s[0],s[1],fd[n].clear+1.2]))}}const Hu=["#3f7a5a","#4f8a5f","#5b9468"],Jl={flatShading:!0};function OM(i,t,e){const n=new Lt(1,14,10),s=[[0,2,0,1.15],[.55,1.6,.2,.8],[-.45,1.7,-.25,.8]];for(const[r,o,a,c]of s)T(t,n,i.get(e),r,o,a).scale.setScalar(c)}function zM(i,t,e,n){const s=new Dr(1,0),r=[[0,2.15,0,1.15],[.65,1.75,.15,.78],[-.55,1.8,-.3,.82],[.1,2.75,-.1,.7]];for(const[o,a,c,l]of r){const h=T(t,s,i.get(e,Jl),o,a,c);h.scale.setScalar(l),h.rotation.set(n()*3,n()*3,n()*3)}}function BM(i,t,e){const n=[[1.35,1.5,1.55],[1.05,1.3,2.35],[.72,1.1,3.05]];for(const[s,r,o]of n)T(t,new Qe(s,r,7),i.get(e,Jl),0,o,0)}function kM(i,t,e){T(t,new na(1,1),i.get(e,Jl),0,2.6,0).scale.set(.75,1.9,.75)}function Gu(i,t,e,n,s,r,o=1,a="round"){const c=new vt;c.position.set(e,s,n),c.scale.setScalar(o*(.8+r()*.45)),c.rotation.y=r()*6,t.add(c);const l=a==="pine"||a==="cypress",h=l?Hu[Math.floor(r()*Hu.length)]:y.tree[Math.floor(r()*y.tree.length)];T(c,new ct(.14,.22,l?1:1.3,7),i.get(y.trunk),0,l?.5:.65,0),a==="round"?OM(i,c,h):a==="oak"?zM(i,c,h,r):a==="pine"?BM(i,c,h):kM(i,c,h)}function HM(i,t){return i>=Bt.upper?t<.55?"pine":t<.8?"cypress":"oak":t<.4?"round":t<.75?"oak":t<.88?"cypress":"pine"}const GM=96;function VM(i,t,e){const n=Ln(331);let s=0;for(let r=0;r<900&&s<GM;r++){const o=n()*Math.PI*2,a=Math.sqrt(n())*27,c=Math.cos(o)*a,l=Math.sin(o)*a,h=Te(c,l);h<Bt.grass||!Vi(c,l,.84,0,0,1.6)||!Bl(c,l,.8)||Dl(c,l)||$l(c,l)||e?.(c,l)||(Gu(i,t,c,l,h,n,1,HM(h,n())),s++)}for(const[r,o]of[[56,26],[-50,30]])for(let a=0;a<4;a++){const c=a*1.6+.5;Gu(i,t,r+Math.cos(c)*3.6,o+Math.sin(c)*3.6,1.7,n,.8,a%2?"oak":"round")}}const dd=[24.5,28.1,31.7,35.3].flatMap(i=>[[-1.4,i],[1.4,i]]),rl=.14;function WM(i,t){const e=new Dt(3,.25,1.1);for(let s=23.5;s<38.5;s+=1.3)T(t,e,i.get(y.wood),0,.95,s);const n=new ct(rl,rl,2.2,7);for(const[s,r]of dd)T(t,n,i.get(y.woodDark),s,.1,r);T(t,new ct(.16,.2,.5,10),i.get(y.woodDark),-1.3,1.3,37.75),T(t,Ut(.8,.7,.8,.1),i.get(y.woodDark),1,1.07,36.6),T(t,Ut(.6,.5,.6,.1),i.get(y.wood),1.05,1.77,36.6),qM(i,t)}const XM={x:.45,y:1.08,z:37.25,r:.24,h:.42};function qM(i,t){const{x:e,y:n,z:s,r,h:o}=XM,a=i.get("#7d8582");T(t,new ct(r,r*.84,o,16,1,!0),i.get(y.wood,{side:Pe}),e,n+o/2,s),T(t,new ct(r*.84,r*.84,.03,16),i.get(y.woodDark),e,n+.015,s);for(const c of[.22,.82])T(t,new Ke(r*(.86+.14*c)+.012,.016,5,20),a,e,n+o*c,s).rotation.x=Math.PI/2;T(t,new ta(r*.95,16),i.get(y.seaShallow),e,n+o*.78,s).rotation.x=-Math.PI/2,T(t,new Ke(r*.95,.012,4,14,Math.PI),a,e,n+o,s).rotation.y=Math.PI/2}const bn={manta:{members:[{th0:.9,dir:1,offset:6.5,speed:1.1},{th0:3.5,dir:-1,offset:7.5,speed:.9},{th0:5.3,dir:1,offset:5.5,speed:1.25}],beatSeconds:2.8,wander:1.6},shark:{members:[{th0:1.8,dir:-1,offset:3.6,speed:1.6},{th0:4.4,dir:1,offset:4.2,speed:1.4}],beatSeconds:1.2,wander:.8},school:{members:[{th0:2.6,dir:1,offset:5,speed:.8},{th0:.15,dir:-1,offset:6,speed:.7}],beatSeconds:9,wander:1.2},jelly:{members:[{th0:.5,dir:1,offset:11,speed:.12},{th0:1.3,dir:1,offset:10.5,speed:.1},{th0:3.1,dir:-1,offset:12,speed:.12},{th0:4.8,dir:-1,offset:10,speed:.09}],beatSeconds:2.4,wander:1.5},eagle:{members:[{th0:2.2,dir:1,offset:8,speed:1.2},{th0:4,dir:-1,offset:6.5,speed:1}],beatSeconds:2.2,wander:1.4},stingray:{members:[{th0:1.1,dir:1,offset:3.2,speed:.35},{th0:3.9,dir:-1,offset:3.6,speed:.3},{th0:5.7,dir:1,offset:4,speed:.4}],beatSeconds:1.6,wander:.6},goldJelly:{members:[{th0:2.4,dir:1,offset:10,speed:.1},{th0:5.9,dir:-1,offset:11,speed:.08}],beatSeconds:2.8,wander:1.2}},YM=5,$M=.004;function pd(i,t,e){const n=bn[i],s=n.members[t],r=tn(e,1)+s.offset+n.wander*Math.sin(YM*e+t*2.1);return[Math.cos(e)*r,Math.sin(e)*r]}function md(i,t,e){const n=bn[i].members[t],s=n.th0+n.dir*n.speed*e/(Qu+n.offset);return{th:s,p:pd(i,t,s)}}const ur={radius:9,seconds:8,keep:3,flapBoost:6},Vu={manta:4,eagle:4.5,stingray:2.5,shark:7,school:4,jelly:0,goldJelly:0},Wu=1.2,Po=[];function JM(i,t,e){Po.push({x:i,z:t,t:e}),Po.length>ur.keep&&Po.shift()}function Xu(i,t,e){let n=0,s=0,r=0,o=!1;for(const a of Po){const c=e-a.t;if(c<0||c>ur.seconds||Vu[i]===0)continue;const[l,h]=md(i,t,a.t).p,u=Math.hypot(l-a.x,h-a.z);if(u>ur.radius)continue;const f=Vu[i]*(1-u/ur.radius*.5)*(1-Math.exp(-c*6))*Math.exp(-c/1.8)/Math.max(u,.5);n+=(l-a.x)*f,s+=(h-a.z)*f,r+=ur.flapBoost*(1-Math.exp(-c*1.5))*Math.exp(-c/3),o=!0}return{dx:n,dz:s,phase:r,active:o}}function ZM(i,t,e,n){return Bo(i+e,t+n)>Wu?1:Bo(i+e*.5,t+n*.5)>Wu?.5:0}const qu=.08;function gd(i,t,e){const n=bn[i],s=n.members[t],r=md(i,t,e),[o,a]=r.p,c=Xu(i,t,e),l=c.active?ZM(o,a,c.dx,c.dz):0,[h,u]=pd(i,t,r.th+s.dir*$M);let f=h-o,d=u-a;if(l>0){const m=Xu(i,t,e+qu),_=(m.dx-c.dx)*l,g=(m.dz-c.dz)*l;if(_*c.dx+g*c.dz>0){const p=Math.hypot(f,d)||1,x=s.speed*qu;f=f/p*x+_,d=d/p*x+g}}return[o+c.dx*l,a+c.dz*l,Math.atan2(d,f),e/n.beatSeconds%1*Math.PI*2+t+c.phase]}const jM=[30,0],tc=9,KM=3.2,ec=.55,QM=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,ty=`
uniform float opacity; uniform vec3 color; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main(){ float along = pow(vUv.y, 2.2); float edge = pow(abs(dot(vN, vV)), 2.0);
  gl_FragColor = vec4(color * opacity * along * edge, 1.); }`;function ey(i,t){const[e,n]=jM,s=Te(e,n),r=new vt;r.position.set(e,s,n),t.add(r);const o=32;T(r,new ct(2.6,2.9,.6,o),i.get(y.rock),0,.3,0);const a=5;for(let p=0;p<a;p++){const x=1.7-p*.14,M=1.7-(p+1)*.14;T(r,new ct(M,x,tc/a,o),i.get(p%2?y.lhRed:y.lhWhite),0,.6+(p+.5)*tc/a,0)}const c=.6+tc;T(r,new ct(1.5,1.5,.25,o),i.get(y.trim),0,c+.12,0);const l=new ct(.04,.04,.5,4);for(let p=0;p<16;p++){const x=p/16*Math.PI*2;T(r,l,i.get(y.trim),Math.cos(x)*1.4,c+.5,Math.sin(x)*1.4,{cast:!1})}T(r,new Ke(1.4,.04,4,32),i.get(y.trim),0,c+.75,0,{cast:!1}).rotation.x=Math.PI/2,T(r,new ct(.85,.85,1.3,o),i.lantern,0,c+.9,0,{cast:!1,receive:!1}),T(r,new Qe(1.15,1.1,o),i.get(y.lhRed),0,c+2.1,0),T(r,new Lt(.18,10,8),i.get(y.trim),0,c+2.7,0);const h=new vt;h.rotation.y=-Math.PI/2,r.add(h),Gl(i,h,0,.6,1.62,y.trim),Yo(i,h,0,4.2,1.5,{flowers:!1,size:.45}),Yo(i,h,0,7,1.36,{flowers:!1,size:.4}),T(r,Ut(2.6,1.8,2.2,.25),i.get(y.wall),.3,.6,-3),T(r,Pl(3.1,2.7,1),i.get(y.lhRed),.3,2.35,-3),T(r,new Dt(.12,.6,.6),i.window,-1,1.5,-3,{cast:!1,receive:!1});const u=new vt;u.position.set(0,c+.9,0),u.userData.dynamic=!0,r.add(u);const f=[];for(const p of[1,-1]){const x=new Qe(4.5,46,24,1,!0);x.translate(0,-23,0),x.rotateZ(p*Math.PI/2);const M=new qn({uniforms:{opacity:{value:0},color:{value:new Ot("#ffdc96")}},vertexShader:QM,fragmentShader:ty,transparent:!0,depthWrite:!1,side:Pe,blending:ic});f.push(M),u.add(new fe(x,M))}const d=new Bf("#ffc982",0,60,1.2);d.position.set(0,c+.9,0),r.add(d);let m=0,_=0,g=0;return{update(p,x,M,v){const P=v===null?null:-v;if(_>0)_-=x;else if(P!==null&&g>Math.PI*2/ec){const I=Math.atan2(Math.sin(P-m),Math.cos(P-m));m+=Math.sign(I)*Math.min(Math.abs(I),ec*1.6*x),Math.abs(I)<.01&&(_=KM,g=0)}else m+=ec*x,g+=x;u.rotation.y=m;const A=Math.max(0,M-.1);f.forEach(I=>I.uniforms.opacity.value=A*.9),d.intensity=M*40,i.lantern.emissiveIntensity=.5+M*3}}}const Se={rise:3,cruise:8,dive:3.5,hidden:14,speed:1.1,spoutAt:1.5,spoutFor:2.6},sr={x:42,z:46,heading:Math.PI*1.06},ni={x:-34,z:56,r:9,w:.32,every:2.8,air:1.1,height:1.9},_d=3,Yu={dolphin:1,whale:2.4};function vd(i,t){const e=ni.w*t+i*.45,n=ni.r+(i-1)*1.2,s=(t+i*.9)%ni.every/ni.air,r=(s-1)/(ni.every/ni.air-1);return{x:ni.x+Math.cos(e)*n,z:ni.z+Math.sin(e)*n,heading:Math.atan2(Math.cos(e),-Math.sin(e)),u:s,visibleUnder:s<1?0:Math.sqrt(Math.sin(r*Math.PI))}}function ny(i){const t=new vt,e=new Lt(.22,8,6),n=Array.from({length:12},(s,r)=>{const o=T(t,e,i.get(y.paper),0,0,0,{cast:!1,receive:!1});return o.userData.a=r/12*Math.PI*2,o.userData.k=.6+r%3*.25,o});return{g:t,parts:n}}function IS(i,t){const e=new vt;e.userData.dynamic=!0;const n=RM(i),s=ny(i);e.add(n.root,s.g);const r=Array.from({length:_d},()=>{const f=TM(i);return f.root.rotation.order="YZX",e.add(f.root),{...f,wasAir:!1}});let o=0;const a=Se.rise+Se.cruise+Se.dive+Se.hidden,c=new C(Math.cos(sr.heading),0,Math.sin(sr.heading));function l(f){let d=f%a;const m=Math.min(d,Se.rise+Se.cruise+Se.dive)*Se.speed;if(n.root.position.set(sr.x+c.x*m,0,sr.z+c.z*m),n.root.rotation.set(0,-sr.heading,0),n.tail.rotation.z=Math.sin(f*1.4)*.12,n.root.visible=d<Se.rise+Se.cruise+Se.dive,s.g.visible=!1,d<Se.rise)n.root.position.y=-2.6+d/Se.rise*2.25,n.root.rotation.z=.12;else if((d-=Se.rise)<Se.cruise){n.root.position.y=-.35+Math.sin(f*.9)*.08;const p=(d-Se.spoutAt)/Se.spoutFor;p>0&&p<1&&h(p)}else if((d-=Se.cruise)<Se.dive){const p=d/Se.dive;n.root.position.y=-.35-p*2.8,n.root.rotation.z=-p*.55,n.tail.rotation.z=-p*1.1}const _=f%a,g=Se.rise+Se.cruise+Se.dive*.85;o<g&&_>=g&&t.trigger(n.root.position.x-c.x*3.5,n.root.position.z-c.z*3.5,Yu.whale,f),o=_}function h(f){s.g.visible=!0;const d=new C(1.9,0,0).applyEuler(n.root.rotation).add(n.root.position);s.g.position.set(d.x,d.y+1,d.z);for(const m of s.parts){const _=m.userData.k,g=m.userData.a,p=f*3.2*_;m.position.set(Math.cos(g)*f*.8*_,p,Math.sin(g)*f*.8*_),m.scale.setScalar(Math.sin(f*Math.PI)*(.8+_*.6))}}function u(f){r.forEach((d,m)=>{const _=vd(m,f),g=_.u<1;g!==d.wasAir&&t.trigger(_.x,_.z,Yu.dolphin,f),d.wasAir=g,d.root.visible=g,g&&(d.root.position.set(_.x,Math.sin(_.u*Math.PI)*ni.height-.4,_.z),d.root.rotation.set(0,-_.heading,(.5-_.u)*1.6),d.tail.rotation.z=Math.sin(f*9+m)*.35)})}return{group:e,floaters:[{obj:n.root,shape:"hull",size:3.2}],update(f){l(f),u(f)}}}const ce={manta:bn.manta.members.length,shark:bn.shark.members.length,school:bn.school.members.length,jelly:bn.jelly.members.length,eagle:bn.eagle.members.length,stingray:bn.stingray.members.length,goldJelly:bn.goldJelly.members.length,dolphin:_d},We={manta:.8,eagle:.9,stingray:1.1,dolphin:.6,school:.7,shark:.45,jelly:.3,goldJelly:.35},Xe=i=>i.toFixed(2),iy=`
vec2 toLocal(vec2 p, vec4 r){ vec2 q = p - r.xy; float c = cos(r.z), s = sin(r.z); return vec2(c * q.x + s * q.y, -s * q.x + c * q.y); }
float sdTri(vec2 p, vec2 a, vec2 b, vec2 c){
  vec2 e0 = b - a, e1 = c - b, e2 = a - c, v0 = p - a, v1 = p - b, v2 = p - c;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0., 1.);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0., 1.);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0., 1.);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)), vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
               vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
  return -sqrt(d.x) * sign(d.y); }
/** 纺锤形身体：x 在 [tail, nose] 之间，最宽 w 处靠前，尾柄收到 neck。返回到轮廓的近似距离（米，里面为负）。 */
float sdBody(vec2 q, float tail, float nose, float w, float neck){
  float s = clamp((q.x - tail) / (nose - tail), 0., 1.);
  float hw = neck + w * pow(s, .6) * pow(1. - s, .4) * 1.9;
  return max(abs(q.y) - hw, max(tail - q.x, q.x - nose)); }

/** 蝠鲼（阿氏前口蝠鲼）：头部圆钝、前缘斜着掠向翼尖、后缘内凹，带一根细尾巴，背上两块白色肩斑；r.w 是扇翅相位。 */
float manta(vec2 p, vec4 r, out float shoulder){
  shoulder = 0.;
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 7.) return 0.;
  float span = 1.5 * (.82 + .18 * sin(r.w)), w = abs(q.y) / span;
  float front = .62 * (1. - pow(w, 1.15)) - .38 * w;
  float back = mix(-.55, -.38, w) + .28 * w * (1. - w);
  float edge = min(min(front - q.x, q.x - back) * span, (1. - w) * span * .5);
  float tail = (1. - smoothstep(.025, .06, abs(q.y))) * step(-2.3, q.x) * step(q.x, -.3);
  float body = smoothstep(0., .06, edge);
  // 白肩斑：顺着翅膀前缘的一道长条，边缘很软
  vec2 sq = vec2(q.x, abs(q.y)) - vec2(.12, .55);
  sq = vec2(.87 * sq.x + .5 * sq.y, -.5 * sq.x + .87 * sq.y);
  shoulder = (1. - smoothstep(.5, 1., length(sq / vec2(.13, .4)))) * body * .7;
  return max(body, tail); }

/** 黑鳍礁鲨：身体往后越摆越大；tip 返回鳍尖（黑色）的覆盖度。r.w 是摆尾相位。 */
float shark(vec2 p, vec4 r, out float tip){
  tip = 0.;
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 2.2) return 0.;
  q.y -= sin(q.x * 2.4 + r.w) * .1 * smoothstep(.4, -1.1, q.x);
  vec2 m = vec2(q.x, abs(q.y));
  float body = sdBody(q, -.82, .92, .1, .025);
  float fin = sdTri(m, vec2(.38, .08), vec2(.12, .08), vec2(-.06, .44));
  float caudal = min(sdTri(q, vec2(-.74, 0.), vec2(-1.12, .3), vec2(-.98, 0.)), sdTri(q, vec2(-.74, 0.), vec2(-1.04, -.2), vec2(-.96, 0.)));
  float d = min(body, min(fin, caudal));
  tip = (1. - smoothstep(.07, .1, length(m - vec2(-.04, .41)))) + (1. - smoothstep(.07, .1, length(q - vec2(-1.09, .28))));
  tip *= step(d, 0.);
  return smoothstep(.015, -.015, d); }
/** 鲨鱼背鳍露出水面，身后拖出 V 形白浪（不受摆尾影响，用原始局部坐标）。 */
float sharkWake(vec2 p, vec4 r){
  vec2 q = toLocal(p, r);
  float b = .15 - q.x;
  if (b < 0. || b > 4.5 || abs(q.y) > 2.2) return 0.;
  return (1. - smoothstep(.02, .09, abs(abs(q.y) - b * .4))) * exp(-b * .6) * smoothstep(0., .25, b); }

/** 小鱼群：在鱼群自己的坐标里错位排格子，每格一条小鱼，各自轻轻摆头。r.w 让整群慢慢打转。 */
float school(vec2 p, vec4 r){
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 9.) return 0.;
  float c = cos(sin(r.w) * .5), s = sin(sin(r.w) * .5);
  q = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  vec2 e = q / vec2(2.3, 1.4);
  const vec2 cell = vec2(.44, .3);
  float row = floor(q.y / cell.y);
  vec2 g = vec2(q.x / cell.x + mod(row, 2.) * .5, q.y / cell.y);
  vec2 id = floor(g), fp = fract(g) - .5;
  float h = oHash(id + 17.);
  if (h < .3 || dot(e, e) > 1. - h * .35) return 0.;
  vec2 fq = (fp - (oHash2(id + 4.2) - .5) * .2) * cell;
  float a = sin(uTime * 2.3 + h * 30.) * .22, ca = cos(a), sa = sin(a);
  fq = vec2(ca * fq.x + sa * fq.y, -sa * fq.x + ca * fq.y);
  float d = min((length(fq / vec2(.12, .036)) - 1.) * .036, sdTri(fq, vec2(-.1, 0.), vec2(-.18, .048), vec2(-.18, -.048)));
  return smoothstep(.012, -.012, d); }

/** 海月水母：一张一缩的伞盖，花边伞缘，中间四个环（月水母的标志）。返回 (伞, 伞缘, 四叶环)。 */
vec3 jelly(vec2 p, vec4 r){
  vec2 q = p - r.xy;
  float d = length(q);
  if (d > .8) return vec3(0.);
  float R = .5 * (1. + .1 * sin(r.w)), edge = R * (1. + .035 * sin(atan(q.y, q.x) * 16.));
  float bell = smoothstep(edge, edge - .03, d);
  float rim = bell * smoothstep(edge - .09, edge - .02, d);
  float ring = 9.;
  for (int k = 0; k < 4; k++) {
    float a = float(k) * 1.5708 + .785;
    ring = min(ring, abs(length(q - vec2(cos(a), sin(a)) * R * .3) - R * .15));
  }
  return vec3(bell, rim, (1. - smoothstep(.012, .03, ring)) * bell); }

/** 海豚在两跳之间的水下身影；r.w 是可见度（跳出水面时为 0，那时画的是 3D 模型）。 */
float dolphin(vec2 p, vec4 r){
  if (r.w <= 0.) return 0.;
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 2.6) return 0.;
  q.y -= sin(q.x * 2. + uTime * 4.) * .04 * smoothstep(.2, -.8, q.x);
  vec2 m = vec2(q.x, abs(q.y));
  float body = sdBody(q, -.78, .88, .11, .02);
  float beak = max(abs(q.y) - .035, max(.8 - q.x, q.x - 1.1));
  float fin = sdTri(m, vec2(.38, .09), vec2(.16, .09), vec2(.04, .32));
  float fluke = sdTri(m, vec2(-.7, 0.), vec2(-.98, .3), vec2(-.88, 0.));
  return smoothstep(.015, -.015, min(min(body, beak), min(fin, fluke))) * r.w; }

/** 斑点鹞鲼：翼尖更尖、往后掠得更狠，鸭嘴似的吻部，深色背上撒白点，鞭子一样的长尾巴。spots 返回白点覆盖度。 */
float eagleRay(vec2 p, vec4 r, out float spots){
  spots = 0.;
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 9.) return 0.;
  float span = 1.1 * (.8 + .2 * sin(r.w)), w = abs(q.y) / span;
  float front = .42 * (1. - pow(w, .9)) - .5 * w, back = mix(-.36, -.5, w) + .1 * w * (1. - w);
  float body = smoothstep(0., .04, min(min(front - q.x, q.x - back) * span, (1. - w) * span * .4));
  float snout = 1. - smoothstep(.07, .1, length((q - vec2(.48, 0.)) / vec2(1.4, 1.)));
  float ty = q.y - sin(q.x * 2. + uTime * 2.) * .06 * smoothstep(-.4, -2., q.x);
  float tail = (1. - smoothstep(.01, .025, abs(ty))) * step(-2.7, q.x) * step(q.x, -.3);
  vec2 g = q * 9., id = floor(g);
  spots = (1. - smoothstep(.1, .18, length(fract(g) - .5 - (oHash2(id) - .5) * .4))) * step(.3, oHash(id + 2.)) * body;
  return max(max(body, snout), tail); }

/** 蓝点魟：贴着海底慢慢滑的椭圆圆盘，边缘一波一波地起伏，黄褐底撒亮蓝点，粗尾巴带蓝纹。返回 (覆盖, 蓝点)。 */
vec2 stingray(vec2 p, vec4 r){
  vec2 q = toLocal(p, r) / 1.5;
  if (dot(q, q) > 2.2) return vec2(0.);
  float a = atan(q.y, q.x);
  float m = 1. - smoothstep(-.06, .06, length(q / vec2(.42, .33)) - 1. - .05 * sin(a * 6. - r.w * 2.));
  float tw = .045 * smoothstep(-1.3, -.35, q.x);
  float tail = (1. - smoothstep(tw, tw + .015, abs(q.y))) * step(-1.3, q.x) * step(q.x, -.3);
  vec2 g = q * 14., id = floor(g);
  float spot = (1. - smoothstep(.14, .24, length(fract(g) - .5))) * step(.5, oHash(id + 4.)) * m;
  spot = max(spot, tail * step(.5, fract(q.x * 5.)) * step(-1., q.x));
  return vec2(max(m, tail), spot); }

/** 金黄水母：橙色伞盖带放射条纹，一张一缩，身后拖四根长触手随水摆。返回 (伞, 条纹, 触手)。 */
vec3 goldJelly(vec2 p, vec4 r){
  vec2 q = toLocal(p, r);
  if (dot(q, q) > 9.) return vec3(0.);
  float R = .4 * (1. + .1 * sin(r.w)), d = length(q), a = atan(q.y, q.x);
  float bell = 1. - smoothstep(R * (1. + .03 * sin(a * 16.)) - .02, R + .01, d);
  float stripes = bell * smoothstep(.55, .9, abs(sin(a * 8.))) * smoothstep(R * .3, R * .6, d);
  float tent = 0.;
  for (int k = 0; k < 4; k++) {
    float fk = float(k), yy = (fk - 1.5) * .12 + sin(q.x * 3. + uTime * 1.5 + fk * 1.7) * .1 * smoothstep(0., -2.5, q.x);
    tent = max(tent, (1. - smoothstep(.008, .022, abs(q.y - yy))) * step(-2.7, q.x) * step(q.x, -R * .4));
  }
  return vec3(bell, stripes, tent); }
`,sy=`
uniform vec4 uMantas[${ce.manta}]; uniform vec4 uSharks[${ce.shark}]; uniform vec4 uSchools[${ce.school}];
uniform vec4 uJellies[${ce.jelly}]; uniform vec4 uDolphins[${ce.dolphin}];
uniform vec4 uEagles[${ce.eagle}]; uniform vec4 uStingrays[${ce.stingray}]; uniform vec4 uGoldJellies[${ce.goldJelly}];
uniform vec3 uMantaCol; uniform vec3 uSharkCol; uniform vec3 uSharkTip; uniform vec3 uFishCol; uniform vec3 uDolphinCol;
uniform vec3 uJellyCol; uniform vec3 uJellyRing; uniform vec3 uEagleCol; uniform vec3 uRayCol[2]; uniform vec3 uGoldCol[3]; uniform vec3 uPale;
${iy}
vec3 seen(vec3 col, vec3 scatter, vec3 c, float mask, float z, float path){
  vec3 tr = exp(-uAbsorb * z * path);
  return mix(col, c * tr + scatter * (1. - tr), mask); }

/** 海底上的影子：每种生物沿太阳方向往下投（off 是每米水深的水平偏移）。返回 0–1 的遮挡量。 */
float creatureShadow(vec2 p, vec2 off, float depth){
  float s = 0., tip, x;
  for (int i = 0; i < ${ce.manta}; i++) s = max(s, manta(p - off * max(depth - ${Xe(We.manta)}, 0.), uMantas[i], x));
  for (int i = 0; i < ${ce.eagle}; i++) s = max(s, eagleRay(p - off * max(depth - ${Xe(We.eagle)}, 0.), uEagles[i], x));
  for (int i = 0; i < ${ce.stingray}; i++) s = max(s, stingray(p - off * max(depth - ${Xe(We.stingray)}, 0.), uStingrays[i]).x);
  for (int i = 0; i < ${ce.shark}; i++) s = max(s, shark(p - off * max(depth - ${Xe(We.shark)}, 0.), uSharks[i], tip));
  for (int i = 0; i < ${ce.school}; i++) s = max(s, school(p - off * max(depth - ${Xe(We.school)}, 0.), uSchools[i]) * .7);
  for (int i = 0; i < ${ce.dolphin}; i++) s = max(s, dolphin(p - off * max(depth - ${Xe(We.dolphin)}, 0.), uDolphins[i]));
  return s; }

/** 由深到浅把生物叠到水色上；glow 累加夜光，wake 累加鲨鱼尾迹白浪。 */
vec3 drawCreatures(vec3 col, vec3 sc, vec2 p, float path, inout float glow, inout float wake){
  float m, tip, mark;
  for (int i = 0; i < ${ce.stingray}; i++) {
    vec2 st = stingray(p, uStingrays[i]);
    col = seen(col, sc, mix(uRayCol[0], uRayCol[1], st.y), st.x * .92, ${Xe(We.stingray)}, path); glow += st.x * .3 + st.y * .8; }
  for (int i = 0; i < ${ce.eagle}; i++) {
    m = eagleRay(p, uEagles[i], mark);
    col = seen(col, sc, mix(uEagleCol, uPale, mark), m * .92, ${Xe(We.eagle)}, path); glow += m * .3 + mark * .6; }
  for (int i = 0; i < ${ce.manta}; i++) {
    m = manta(p, uMantas[i], mark);
    col = seen(col, sc, mix(uMantaCol, uPale, mark * .85), m * .92, ${Xe(We.manta)}, path); glow += m * .35; }
  for (int i = 0; i < ${ce.dolphin}; i++) { m = dolphin(p, uDolphins[i]); col = seen(col, sc, uDolphinCol, m * .9, ${Xe(We.dolphin)}, path); glow += m * .4; }
  for (int i = 0; i < ${ce.school}; i++) {
    m = school(p, uSchools[i]);
    col = seen(col, sc, uFishCol * (.85 + .3 * oNoise(p * 9.)), m * .85, ${Xe(We.school)}, path); glow += m * .6; }
  for (int i = 0; i < ${ce.shark}; i++) {
    m = shark(p, uSharks[i], tip);
    col = seen(col, sc, mix(uSharkCol, uSharkTip, clamp(tip, 0., 1.)), m * .92, ${Xe(We.shark)}, path);
    glow += m * .3; wake += sharkWake(p, uSharks[i]); }
  for (int i = 0; i < ${ce.jelly}; i++) {
    vec3 j = jelly(p, uJellies[i]);
    col = seen(col, sc, uJellyCol, j.x * .42 + j.y * .4, ${Xe(We.jelly)}, path);
    col = seen(col, sc, uJellyRing, j.z * .85, ${Xe(We.jelly)}, path);
    glow += j.y * 1.6 + j.x * .4 + j.z * .8; }
  for (int i = 0; i < ${ce.goldJelly}; i++) {
    vec3 j = goldJelly(p, uGoldJellies[i]);
    col = seen(col, sc, uGoldCol[2], j.z * .6, ${Xe(We.goldJelly)}, path);
    col = seen(col, sc, mix(uGoldCol[0], uGoldCol[1], j.y), j.x * .82, ${Xe(We.goldJelly)}, path);
    glow += j.x * .9 + j.z * .7; }
  return col; }
`,ha=3,Zl=24,jl=6,ry=`
float contactFoam(vec2 p){
  float f = 0.;
  for (int i = 0; i < ${Zl}; i++) {
    vec4 c = uFloaters[i];
    if (c.w == 0.) continue;
    vec2 q = toLocal(p, vec4(c.xy, c.z, 0.));
    float L = abs(c.w), W = c.w > 0. ? L : L * ${kx.toFixed(2)};
    if (abs(q.x) > L + 1.2 || abs(q.y) > W + 1.2) continue;
    float d = (length(q / vec2(L, W)) - 1.) * W, n = oNoise(p * 3. + uTime * .8);
    // 船身：船头推起的浪最白最宽，船尾只剩一点；圆的（浮标、桩子）一圈均匀
    float bow = c.w > 0. ? 1. : .35 + .65 * smoothstep(-.6, .9, q.x / L);
    f = max(f, (1. - smoothstep(0., (.2 + .35 * n) * (.6 + .6 * bow), d)) * smoothstep(-.25, 0., d) * bow * (.7 + .3 * n));
  }
  return f; }
float boatWakes(vec2 p){
  float f = 0.;
  for (int i = 0; i < ${jl}; i++) {
    vec4 b = uWakes[i];
    if (b.w < .05) continue;
    vec2 q = toLocal(p, vec4(b.xy, b.z, 0.));
    float back = -q.x - 1.2, len = 5. + b.w * 4.5;
    if (back < -2.5 || back > len || abs(q.y) > .9 + max(back, 0.) * .4) continue;
    float fade = exp(-max(back, 0.) / len * 2.8), broken = smoothstep(.3, .62, oNoise(p * 2.4 + uTime * .4));
    float arms = (1. - smoothstep(.06, .28, abs(abs(q.y) - (.55 + max(back, 0.) * .36)))) * smoothstep(-.5, .6, back)
      * smoothstep(.25, .55, oNoise(vec2(back * 1.3 - uTime * .5, q.y * 2.)));
    float trail = (1. - smoothstep(.25, .55 + max(back, 0.) * .05, abs(q.y))) * smoothstep(-.6, .2, back);
    f = max(f, (arms * .75 + trail * broken) * fade * clamp(b.w / 2.5, 0., 1.));
  }
  return f; }
`,oy=`
float oHash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 oHash2(vec2 p){ float h = oHash(p); return vec2(h, oHash(p + h * 17.13 + 3.1)); }
float oNoise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(oHash(i), oHash(i + vec2(1, 0)), u.x), mix(oHash(i + vec2(0, 1)), oHash(i + vec2(1, 1)), u.x), u.y); }
float oFbm(vec2 p){ return oNoise(p) * .55 + oNoise(p * 2.07 + 7.3) * .3 + oNoise(p * 4.3 + 1.7) * .15; }
`,ay=`
float seaDepth(float d){ return .2 + d * .38 + smoothstep(8., 17., d) * 9. + max(d - 17., 0.) * .8; }
`,cy=`
vec2 rippleGrad(vec2 p, float t){
  p += vec2(oNoise(p * .23), oNoise(p * .23 + 5.2)) * 2.5;
  vec2 k1 = vec2(4.6, 1.3), k2 = vec2(-1.9, 3.7), k3 = vec2(2.4, -2.9), k4 = vec2(-6.3, -3.1);
  return k1 * cos(dot(k1, p) - t * 2.1) * .012 + k2 * cos(dot(k2, p) - t * 1.7) * .015
       + k3 * cos(dot(k3, p) - t * 1.9) * .013 + k4 * cos(dot(k4, p) - t * 2.6) * .006; }
`,ly=`
float tapRings(vec2 p, inout vec2 grad){
  float crest = 0.;
  for (int i = 0; i < ${ha}; i++) {
    float age = uTime - uTaps[i].z;
    if (age < 0. || age > 4.) continue;
    vec2 dv = p - uTaps[i].xy;
    float r = length(dv), front = age * 3.2;
    if (r > front + .5) continue;
    float env = exp(-age * .9) * smoothstep(front + .3, front - .3, r) * smoothstep(0., .4, r) * exp(-max(front - r, 0.) * .35);
    float w = sin(r * 5. - age * 16.) * env;
    grad += dv / max(r, .001) * w * .6;
    crest += smoothstep(.35, .9, w) * smoothstep(front - 2.2, front, r) + (1. - smoothstep(.0, .25, abs(r - front))) * env * .8;
  }
  return crest; }
`,hy=`
float caustics(vec2 p, float t){
  const mat3 m = mat3(-2., -1., 2., 3., -2., 1., 1., 2., 2.);
  vec3 a = m * vec3(p * .62, t * .5) * .5, b = m * a * .4, c = m * b * .3;
  return pow(min(min(length(.5 - fract(a)), length(.5 - fract(b))), length(.5 - fract(c))), 7.) * 25.; }
`,uy=`
vec3 grassBed(vec2 p){
  float a = oNoise(p * .05) * 1.6 + .4, blade = 0.;
  for (int k = 0; k < 2; k++) {
    float ak = a + float(k) * .45;
    vec2 dir = vec2(cos(ak), sin(ak)), q = vec2(dot(p, dir), dot(p, vec2(-dir.y, dir.x)));
    float row = q.y * (15. + float(k) * 5.), id = floor(row);
    float seg = oNoise(vec2(q.x * 3.5 + id * 7.3, id * 1.7 + float(k) * 9.));
    blade = max(blade, (1. - smoothstep(.12, .42, abs(fract(row) - .5))) * smoothstep(.32, .5, seg) * (.7 + .3 * oHash(vec2(id, float(k)))));
  }
  float clumps = smoothstep(.2, .8, oNoise(p * 2.6) * .7 + oNoise(p * 6.) * .3);
  return mix(uGrass[0] * .8, uGrass[1], blade * (.5 + .5 * clumps)) * (.85 + .25 * oNoise(p * .5)); }
vec3 sandBed(vec2 p, float depth){
  vec3 sand = uSand * mix(1., .84, oNoise(p * .17));
  sand *= 1. + sin(dot(p, vec2(.8, .6)) * 3.1 + oFbm(p * .3) * 7.) * .09;
  vec2 pc = floor(p * 3.), pf = fract(p * 3.) - .5;
  float peb = step(.86, oHash(pc + 7.)) * (1. - smoothstep(.07, .14, length(pf - (oHash2(pc) - .5) * .5)));
  return mix(sand, uSand * vec3(.58, .54, .48), peb * .85 * (1. - smoothstep(1., 3., depth))); }
/** 一格里的一件东西，叠到 col 上；to 是像素相对它中心的偏移（米），reef 控制只在礁区出现。 */
vec3 reefItem(vec3 col, vec2 p, vec2 to, vec2 id, float reef){
  vec2 h = oHash2(id);
  float kind = oHash(id + 3.7), d = length(to), a = atan(to.y, to.x);
  if (kind < .55) {
    float R = (.35 + h.y * .6) * (1. + .1 * sin(a * 3. + h.y * 30.) + .06 * sin(a * 7. + h.y * 51.));
    col *= 1. - (1. - smoothstep(R * .9, R + .4, d)) * .45 * reef;
    float dome = clamp(1. - d / R, 0., 1.), spots = smoothstep(.45, .8, oNoise(p * 4.5 + id * 3.));
    vec3 c = mix(uRock, oHash(id + 5.) < .5 ? uCoral[0] : uCoral[1], step(.7, oHash(id + 6.)) * .55);
    c *= (.5 + .5 * sqrt(dome) - .22 * dot(to / max(R, .01), vec2(.6, .5))) * (.85 + .3 * spots);
    return mix(col, c, (1. - smoothstep(R - .03, R + .01, d)) * reef);
  }
  if (kind < .87) {
    float R = .65 + h.y * .6, rr = d / R;
    col *= 1. - (1. - smoothstep(.5, 1.25, rr)) * .3 * reef;
    if (rr > 1.1) return col;
    float N = 7. + floor(h.y * 4.);
    float w1 = abs(fract(a * N / 6.2832 + oNoise(vec2(rr * 3., id.x)) * .35) - .5) * 6.2832 / N * d;
    float w2 = abs(fract(a * N / 3.1416 + .25 + oNoise(vec2(rr * 4., id.y)) * .4) - .5) * 3.1416 / N * d;
    float m = max(1. - smoothstep(.04, .07, w1 - .07 * (1. - rr)), (1. - smoothstep(.025, .05, w2 - .03 * (1. - rr))) * smoothstep(.4, .55, rr));
    m = max(m * (1. - smoothstep(.92, 1.05, rr)), 1. - smoothstep(.08, .14, d));
    return mix(col, mix(uBranch[0], uBranch[1], smoothstep(.35, 1., rr)), m * reef);
  }
  float arm = .5 + .5 * cos(a * 5. + h.y * 6.), rs = .2 * (.35 + .65 * arm * arm * arm);
  return mix(col, oHash(id + 8.) < .5 ? uStar[0] : uStar[1], (1. - smoothstep(rs - .02, rs, d)) * reef); }
vec3 seabed(vec2 p, float depth){
  vec3 col = sandBed(p, depth);
  float g = oFbm(p * .07 + 3.1) + (oNoise(p * 1.4) - .5) * .05;
  float grassZone = smoothstep(.6, 1.3, depth) * (1. - smoothstep(8., 11., depth));
  col *= 1. - smoothstep(.44, .52, g) * (1. - smoothstep(.52, .55, g)) * .4 * grassZone;
  col = mix(col, grassBed(p), smoothstep(.52, .55, g) * grassZone);
#ifdef OCEAN_LITE
  return col; }
#else
  float reef = smoothstep(1.2, 2.2, depth) * (1. - smoothstep(13., 16., depth));
  if (reef <= 0.) return col;
  const float CELL = 2.6;
  vec2 cell = floor(p / CELL), fp = fract(p / CELL);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 id = cell + vec2(i, j);
    if (oHash(id + 1.9) < .5) continue;
    col = reefItem(col, p, (fp - vec2(i, j) - .2 - oHash2(id + 9.1) * .6) * CELL, id, reef);
  }
  return col; }
#endif
`,fy=`
uniform float uTime; uniform float uExtent; uniform float uNight; uniform sampler2D uShore;
uniform vec3 uShallow; uniform vec3 uMid; uniform vec3 uDeep; uniform vec3 uFoam; uniform vec3 uGlow;
uniform vec3 uSand; uniform vec3 uRock; uniform vec3 uGrass[2]; uniform vec3 uCoral[2]; uniform vec3 uBranch[2]; uniform vec3 uStar[2];
uniform vec3 uAbsorb; uniform vec3 uSunDir; uniform vec4 uTaps[${ha}];
uniform vec4 uFloaters[${Zl}]; uniform vec4 uWakes[${jl}];
varying vec3 vWPos;
${oy}${ay}${cy}${ly}${hy}${uy}${sy}${ry}
`,dy=i=>`
vec2 suv = vWPos.xz / uExtent * .5 + .5;
float inside = step(0., suv.x) * step(0., suv.y) * step(suv.x, 1.) * step(suv.y, 1.);
float oD = mix(${i.toFixed(1)}, texture2D(uShore, suv).r * ${i.toFixed(1)}, inside);
float oDepth = seaDepth(max(oD, 0.));
vec3 oView = cameraPosition - vWPos;
float oCamDist = length(oView), oCos = clamp(oView.y / oCamDist, .05, 1.);
float oDetail = 1. - smoothstep(70., 180., oCamDist);
vec2 oGrad = rippleGrad(vWPos.xz, uTime) * oDetail;
float oTapCrest = tapRings(vWPos.xz, oGrad);
float oPath = 1. / sqrt(1. - (1. - oCos * oCos) / 1.77);
vec3 oScatter = mix(mix(uShallow, uMid, smoothstep(.5, 4., oDepth)), uDeep, smoothstep(4., 18., oDepth));
vec3 col = oScatter;
float oLife = 0., oWake = 0.;
if (oDepth < 22.) {
  vec2 bp = vWPos.xz + oGrad * min(oDepth, 4.) * .12;
  vec3 bed = seabed(bp, oDepth);
  float sunAmt = (1. - uNight) * smoothstep(.0, .25, uSunDir.y);
  float oCaust = clamp(caustics(bp, uTime), 0., 2.) * sunAmt * exp(-oDepth * .08);
  bed = bed * (1. + oCaust * .45) + vec3(.9, 1., .95) * oCaust * .4;
  bed *= 1. - creatureShadow(bp, -uSunDir.xz / max(uSunDir.y, .35), oDepth) * .4 * sunAmt;
  vec3 trans = exp(-uAbsorb * oDepth * oPath);
  col = bed * trans + oScatter * (1. - trans);
}
col = drawCreatures(col, oScatter, vWPos.xz + oGrad * .25, oPath, oLife, oWake);
col *= 1. + .14 * smoothstep(.55, 1., sin(dot(vWPos.xz, vec2(.32, .21)) - uTime * 1.1 + oNoise(vWPos.xz * .2) * 3.)) * (1. - smoothstep(10., 25., oD)) * (1. - uNight);
float oBreak = oNoise(vWPos.xz * .7 + uTime * .15);
float bands = sin(oD * 1.6 - uTime * 1.3 + oNoise(vWPos.xz * .15) * 2.5) * .5 + .5;
float foam = smoothstep(.86, 1., bands) * (1. - smoothstep(1.5, 7., oD)) * .7 * smoothstep(.25, .55, oBreak);
foam += 1. - smoothstep(.15, 1. + oBreak * .8, oD);
foam += oWake * .85 + oTapCrest * .9 + contactFoam(vWPos.xz) * .85 + boatWakes(vWPos.xz) * .8;
foam = clamp(foam, 0., 1.);
float oFres = .02 + .98 * pow(1. - oCos, 5.);
col = mix(col, uFoam, foam * .8) * (1. - oFres * .6);
vec4 diffuseColor = vec4(col, opacity);
`,py=`
normal = normalize(normal + mat3(viewMatrix) * vec3(-oGrad.x, 0., -oGrad.y));
`,my=`
#ifdef USE_FOG
totalEmissiveRadiance += fogColor * oFres * .3;
#endif
#ifndef OCEAN_LITE
vec3 oN = normalize(vec3(-oGrad.x * 2.2, 1., -oGrad.y * 2.2));
float oSpec = max(dot(reflect(-oView / oCamDist, oN), uSunDir), 0.);
// 阳光碎闪：满海面一颗颗细小亮点各自闪烁，朝着太阳反射方向的更亮
vec2 oGc = floor(vWPos.xz * 2.2), oGf = fract(vWPos.xz * 2.2) - .5 - (oHash2(oGc) - .5) * .7;
float oTw = .5 + .5 * sin(uTime * (2.5 + oHash(oGc) * 4.) + oHash(oGc + 3.) * 30.);
float oGlint = (1. - smoothstep(.04, .11, length(oGf))) * step(.6, oHash(oGc + 9.)) * oTw * oTw * oTw * (.35 + pow(oSpec, 10.) * 2.5);
oGlint += pow(oSpec, 120.) * smoothstep(.7, .92, oNoise(vWPos.xz * 6.5 + vec2(uTime * 1.3, -uTime * .9))) * .6;
oGlint *= oDetail * (1. - foam) * smoothstep(.0, 3., oD);
totalEmissiveRadiance += vec3(1., .97, .9) * oGlint * 1.5 * (1. - uNight) * smoothstep(.0, .2, uSunDir.y);
#endif
vec2 oCell = floor(vWPos.xz * 1.4);
float oSpark = step(.975, oHash(oCell)) * (.5 + .5 * sin(uTime * 2.6 + oHash(oCell + 1.3) * 40.))
  * (1. - smoothstep(.05, .3, length(fract(vWPos.xz * 1.4) - .5))) * (1. - smoothstep(1., 9., oD)) * oDetail;
float oPulse = .75 + .25 * sin(uTime * 1.7 + oD * 2.);
// 夜光是一粒粒的：浪花和生物身上的荧光乘上细颗粒噪声
float oGrain = .3 + 1.1 * smoothstep(.5, .8, oNoise(vWPos.xz * 11. + uTime * .4)) * (.6 + .4 * oNoise(vWPos.xz * 3.));
totalEmissiveRadiance += uGlow * uNight * ((foam * oPulse * .9 + oLife) * oGrain + oSpark * 1.4);
`,fr=110,ti=256,ol=40,gy=[.85,.16,.07],_y=.2;function vy(){const i=new Uint8Array(ti*ti);for(let e=0;e<ti;e++)for(let n=0;n<ti;n++){const s=(n+.5)/ti*2*fr-fr,r=(e+.5)/ti*2*fr-fr,o=Math.min(ol,Math.max(0,Bo(s,r)));i[e*ti+n]=Math.round(o/ol*255)}const t=new Sf(i,ti,ti,Ko,In);return t.magFilter=on,t.minFilter=on,t.needsUpdate=!0,t}const be=i=>new Ot(i),Fn=i=>Array.from({length:i},()=>new le),$u=[["manta","uMantas"],["shark","uSharks"],["school","uSchools"],["jelly","uJellies"],["eagle","uEagles"],["stingray","uStingrays"],["goldJelly","uGoldJellies"]];function xy(){return{uTime:{value:0},uNight:{value:0},uSunDir:{value:new C(0,1,0)},uShore:{value:vy()},uExtent:{value:fr},uShallow:{value:be(y.seaShallow)},uMid:{value:be(y.seaMid)},uDeep:{value:be(y.seaDeep)},uFoam:{value:be(y.foam)},uGlow:{value:be(y.seaGlow)},uSand:{value:be(y.seabed)},uRock:{value:be(y.reefRock)},uGrass:{value:y.seagrass.map(be)},uCoral:{value:y.coral.map(be)},uBranch:{value:y.branchCoral.map(be)},uStar:{value:y.starfish.map(be)},uAbsorb:{value:new C(...gy)},uMantaCol:{value:be(y.manta)},uSharkCol:{value:be(y.shark[0])},uSharkTip:{value:be(y.shark[1])},uFishCol:{value:be(y.fishSchool)},uDolphinCol:{value:be(y.dolphin)},uJellyCol:{value:be(y.jelly[0])},uJellyRing:{value:be(y.jelly[1])},uEagleCol:{value:be(y.eagleRay)},uRayCol:{value:y.stingray.map(be)},uGoldCol:{value:y.goldJelly.map(be)},uPale:{value:be(y.creaturePale)},uMantas:{value:Fn(ce.manta)},uSharks:{value:Fn(ce.shark)},uSchools:{value:Fn(ce.school)},uJellies:{value:Fn(ce.jelly)},uDolphins:{value:Fn(ce.dolphin)},uTaps:{value:Array.from({length:ha},()=>new le(0,0,-1e3,0))},uFloaters:{value:Fn(Zl)},uWakes:{value:Fn(jl)},uEagles:{value:Fn(ce.eagle)},uStingrays:{value:Fn(ce.stingray)},uGoldJellies:{value:Fn(ce.goldJelly)}}}const My=.9,yy=20;function Sy(i,t){const e=dd.filter(([a,c])=>Bo(a,c)>0),n=new Map,s=new C;let r=[],o=0;return{track(a){r=[...r,...a];const c=r.filter(l=>l.wake).length;if(e.length+r.length>i.length||c>t.length)throw new Error(`[island] 浮物 ${e.length+r.length}/${i.length}、尾迹 ${c}/${t.length} 超出着色器槽位，调 ocean-glsl.ts 的 FLOATER_SLOTS/WAKE_SLOTS`)},update(a){const c=Math.max(a-o,.001);o=a;let l=0,h=0;for(const[u,f]of e)i[l++].set(u,f,0,rl);for(const u of r){u.obj.getWorldPosition(s);const f=u.obj.visible&&s.y>Il-My,d=-u.obj.rotation.y;if(i[l++].set(s.x,s.z,d,f?u.shape==="round"?u.size:-u.size:0),!u.wake)continue;const m=n.get(u)??{x:s.x,z:s.z,speed:0},_=Math.hypot(s.x-m.x,s.z-m.z)/c;m.speed+=((f&&_<yy?_:0)-m.speed)*(1-Math.exp(-3*c)),Object.assign(m,{x:s.x,z:s.z}),n.set(u,m),t[h++].set(s.x,s.z,d,f?m.speed:0)}for(;l<i.length;l++)i[l].w=0;for(;h<t.length;h++)t[h].w=0}}}function DS(i=!1){const t=xy(),e=new ze({color:y.seaMid,roughness:_y,metalness:0});e.onBeforeCompile=c=>{Object.assign(c.uniforms,t),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWPos;
${Bx}`).replace("#include <beginnormal_vertex>",`vec2 wd = waveD(position.xz, uTime);
vec3 objectNormal = normalize(vec3(-wd.x, 1., -wd.y));`).replace("#include <begin_vertex>",`vec3 transformed = position;
transformed.y += waveH(position.xz, uTime);
vWPos = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
${i?`#define OCEAN_LITE
`:""}${fy}`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",dy(ol)).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${py}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${my}`)};const n=new li(1600,1600,160,160);n.rotateX(-Math.PI/2);const s=new fe(n,e);s.position.y=Il,s.receiveShadow=!0,s.userData.dynamic=!0;let r=0;const o=(c,l)=>{t.uTaps.value[r].set(c,l,t.uTime.value,0),r=(r+1)%ha},a=Sy(t.uFloaters.value,t.uWakes.value);return{mesh:s,track:a.track,time:()=>t.uTime.value,tap(c,l){o(c,l),JM(c,l,t.uTime.value)},ripple:o,swimmers:()=>Object.fromEntries([...$u.map(([,c])=>c),"uDolphins"].map(c=>[c,t[c].value.map(l=>l.toArray())])),update(c,l,h){t.uTime.value=c,t.uNight.value=l,t.uSunDir.value.copy(h).normalize();for(const[u,f]of $u)t[f].value.forEach((d,m)=>d.set(...gd(u,m,c)));t.uDolphins.value.forEach((u,f)=>{const d=vd(f,c);u.set(d.x,d.z,d.heading,d.visibleUnder)}),a.update(c)}}}const xn={every:6.5,height:1.6,reach:2.4,air:.95,splash:.7,scale:1.5},Ey=.08,wy=-.15,by=7,Ty=.45;function Ay(i,t){const e=new vt;return T(e,new ct(.32,.45,.6,12),i.get(t),0,.15,0,{cast:!1}),T(e,new ct(.34,.34,.14,12),i.get(y.paper),0,.3,0,{cast:!1}),T(e,new Qe(.18,.5,8),i.get(t),0,.7,0,{cast:!1}),T(e,new Lt(.08,8,6),i.bulb,0,.98,0,{cast:!1,receive:!1}),e}function Ry(i){const t=new vt,e=i.get(y.paper),n=i.get("#9aa7a3");T(t,new Rn(.12,.35,4,8),e,0,0,0,{cast:!1}).rotation.z=Math.PI/2,T(t,new Qe(.05,.16,6),i.get(y.roofYellow),.32,.02,0,{cast:!1}).rotation.z=-Math.PI/2;const s=[-1,1].map(r=>{const o=new vt;t.add(o);const a=T(o,new Dt(.28,.03,.7),r>0?e:n,0,0,r*.36,{cast:!1});return a.userData.side=r,o});return{g:t,wings:s}}function LS(i,t){const e=new vt;e.userData.dynamic=!0;const n=[[6,30,y.roofRed],[-5,38,y.paper],[9,40,y.roofRed],[-10,42,y.roofBlue],[38,6,y.roofRed]].map(([a,c,l],h)=>{const u=Ay(i,l);return u.position.set(a,0,c),Object.assign(u.userData,{phase:h*1.3,x:a,z:c}),e.add(u),u}),s=[[38,16,.22,0],[46,20,-.18,2],[30,22,.26,4]].map(([a,c,l,h])=>{const u=Ry(i);return e.add(u.g),{...u,r:a,h:c,w:l,ph:h}}),r=[[16,34,.4],[-36,24,2.2],[40,-14,4.1]].map(([a,c,l],h)=>{const u=AM(i);return u.root.rotation.order="YZX",u.root.scale.setScalar(xn.scale),u.root.visible=!1,e.add(u.root),{...u,x:a,z:c,heading:l,offset:h*(xn.every/3),wasAir:!1}}),o=bn.shark.members.map(()=>{const a=CM(i);return e.add(a),a});return{group:e,floaters:n.map(a=>({obj:a,shape:"round",size:Ty})),update(a){for(const c of n){const l=c.userData.phase;ar(c,c.userData.x,c.userData.z,l,a,wy,by),c.rotation.x+=Math.sin(a*1.1+l)*.05}for(const c of s){const l=c.ph+a*c.w;c.g.position.set(Math.cos(l)*c.r,c.h+Math.sin(a*.7+c.ph)*1.5,Math.sin(l)*c.r),c.g.rotation.y=-l-Math.sign(c.w)*Math.PI/2;const h=Math.sin(a*6+c.ph)*.5;c.wings[0].rotation.x=-h,c.wings[1].rotation.x=h}for(const c of r){const l=(a+c.offset)%xn.every/xn.air,h=l<1,u=Math.cos(c.heading),f=Math.sin(c.heading),d=Math.min(l,1);h!==c.wasAir&&t.trigger(c.x+u*xn.reach*d,c.z+f*xn.reach*d,xn.splash,a),c.wasAir=h,c.root.visible=h,h&&(c.root.position.set(c.x+u*xn.reach*l,Math.sin(l*Math.PI)*xn.height-.2,c.z+f*xn.reach*l),c.root.rotation.set(0,-c.heading,Math.atan2(xn.height*Math.PI*Math.cos(l*Math.PI),xn.reach)),c.tail.rotation.y=Math.sin(a*24)*.5)}o.forEach((c,l)=>{const[h,u,f,d]=gd("shark",l,a);c.position.set(h,$f(h,u,a)-Ey,u),c.rotation.set(0,-f+Math.sin(d)*.12,0)})}}}const Ju=10,Cy=.9,Zu=9,Py=7;function US(i){const t=new vt;t.userData.dynamic=!0;const e=Ln(91),n=new Lt(.08,6,5),s=new ia(.75,1,32).rotateX(-Math.PI/2),r=Array.from({length:Ju},()=>{const a=new vt;a.visible=!1,t.add(a);const c=new Ml({color:y.foam,transparent:!0,opacity:0,depthWrite:!1}),l=new fe(s,c);a.add(l);const h=Array.from({length:Zu},(u,f)=>{const d=new fe(n,i.get(y.paper));return d.userData.a=f/Zu*Math.PI*2+e()*.5,d.userData.out=.6+e()*.7,d.userData.up=2.4+e()*1.6,a.add(d),d});return{g:a,ring:l,ringMat:c,drops:h,t0:-1/0,size:1}});let o=0;return{group:t,trigger(a,c,l,h){const u=r[o];o=(o+1)%Ju,u.g.position.set(a,$f(a,c,h)+.1,c),u.t0=h,u.size=l,u.g.visible=!0},update(a){for(const c of r){const l=a-c.t0,h=l/Cy;if(c.g.visible=h>=0&&h<1,!!c.g.visible){c.ring.scale.setScalar(c.size*(.3+h*1.5)),c.ringMat.opacity=(1-h)*.75;for(const u of c.drops){const f=(u.userData.up*l-.5*Py*l*l)*c.size,d=u.userData.out*h*c.size;u.visible=f>-.05,u.position.set(Math.cos(u.userData.a)*d,f,Math.sin(u.userData.a)*d),u.scale.setScalar(c.size*(1-h*.6))}}}}}}const ju=[{h:2,top:"#10224a",bottom:"#2e4c7a",sun:"#a9c1ff",si:.75,hs:"#4f6c9c",hg:"#1c2834",hi:.95,el:42,night:1,exp:1.1},{h:6.5,top:"#93b4d2",bottom:"#f7cfae",sun:"#ffc895",si:1.9,hs:"#f6dccb",hg:"#8a9a8a",hi:1.2,el:9,night:.25,exp:1},{h:9,top:"#86bfdc",bottom:"#e9f0e8",sun:"#fff0d6",si:2.4,hs:"#fdf3e4",hg:"#93a690",hi:1.45,el:35,night:0,exp:1},{h:12,top:"#7fbadb",bottom:"#e4f1ee",sun:"#fff3dc",si:2.7,hs:"#fff7e9",hg:"#98ab95",hi:1.6,el:58,night:0,exp:1},{h:16,top:"#80b5d6",bottom:"#f1ece0",sun:"#ffe2bd",si:2.5,hs:"#fdeedc",hg:"#93a38f",hi:1.45,el:30,night:0,exp:1},{h:18,top:"#7d90c2",bottom:"#f6b388",sun:"#ffaa72",si:2.2,hs:"#f6cdb2",hg:"#7d8a80",hi:1.3,el:9,night:.45,exp:1.06},{h:19.5,top:"#3d4f86",bottom:"#d38a7c",sun:"#ff9f7a",si:1.2,hs:"#b49cae",hg:"#3e4a52",hi:1.05,el:2,night:.8,exp:1.08},{h:22,top:"#10224a",bottom:"#2e4c7a",sun:"#a9c1ff",si:.75,hs:"#4f6c9c",hg:"#1c2834",hi:.95,el:40,night:1,exp:1.1}],Iy=`varying vec3 vDir; void main(){ vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Dy=`
uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; varying vec3 vDir;
void main(){ vec3 d = normalize(vDir); float h = smoothstep(-.02, .55, d.y);
  vec3 c = mix(bottom, top, h);
  float s = max(dot(d, sunDir), 0.);
  c += sunCol * (pow(s, 48.) * .55 + pow(s, 6.) * .12) * (1. - night * .6);
  float moon = smoothstep(.99945, .9997, s) * night;
  c = mix(c, vec3(1., .97, .9), moon);
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;function NS(){const i=new vt;i.userData.dynamic=!0;const t={top:{value:new Ot},bottom:{value:new Ot},sunDir:{value:new C(0,1,0)},sunCol:{value:new Ot},night:{value:0}},e=new fe(new Lt(900,32,16),new qn({uniforms:t,vertexShader:Iy,fragmentShader:Dy,side:je,depthWrite:!1,fog:!1}));e.renderOrder=-1,i.add(e);const n=Ln(9),s=700,r=new Float32Array(s*3);for(let p=0;p<s;p++){const x=n()*Math.PI*2,M=.06+n()*1.45,v=850;r.set([v*Math.cos(M)*Math.cos(x),v*Math.sin(M),v*Math.cos(M)*Math.sin(x)],p*3)}const o=new ge;o.setAttribute("position",new ke(r,3));const a=new wf({color:"#ffffff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1});i.add(new h0(o,a));const c=new vt,l=new Lt(1,16,12),h=new ze({color:y.cloud,roughness:1,emissive:"#ffffff",emissiveIntensity:.12,transparent:!0,opacity:.95});for(let p=0;p<9;p++){const x=new vt,M=p/9*Math.PI*2+n(),v=70+n()*90;x.position.set(Math.cos(M)*v,34+n()*22,Math.sin(M)*v);const P=3+Math.floor(n()*3);for(let A=0;A<P;A++){const I=new fe(l,h),D=3.5+n()*3;I.position.set((A-P/2)*4+n()*2,n()*1.5,n()*3),I.scale.set(D*1.3,D*.8,D),x.add(I)}c.add(x)}c.userData.dynamic=!0;const u=new Y0("#ffffff","#888888",1.5),f=new Z0("#ffffff",2.5);f.castShadow=!0,Object.assign(f.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:10,far:420}),f.shadow.normalBias=.04;const d=new Ot,m=new Ot,_=(p,x,M,v)=>v.copy(d.set(p)).lerp(m.set(x),M),g=new C;return{group:i,clouds:c,hemi:u,sun:f,setHour(p,x,M){const v=[...ju,{...ju[0],h:26}],P=p<2?p+24:p;let A=0;for(;A<v.length-2&&!(P>=v[A].h&&P<=v[A+1].h);)A++;const I=v[A],D=v[A+1],w=Math.min(1,Math.max(0,(P-I.h)/(D.h-I.h))),E=(Y,X)=>Y+(X-Y)*w;_(I.top,D.top,w,t.top.value),_(I.bottom,D.bottom,w,t.bottom.value),M.fog instanceof yl&&M.fog.color.copy(t.bottom.value),_(I.sun,D.sun,w,f.color),f.intensity=E(I.si,D.si),_(I.hs,D.hs,w,u.color),_(I.hg,D.hg,w,u.groundColor),u.intensity=E(I.hi,D.hi);const U=E(I.night,D.night);x.toneMappingExposure=E(I.exp,D.exp);const z=P<5||P>20.5,k=_l.degToRad(E(I.el,D.el)),W=z?2.4:(P-6)/12*Math.PI;return g.set(Math.cos(k)*Math.cos(W),Math.sin(k),Math.cos(k)*Math.sin(W)*.6+.25).normalize(),f.position.copy(g).multiplyScalar(160),t.sunDir.value.copy(g),t.sunCol.value.copy(f.color),t.night.value=U,a.opacity=Math.max(0,U-.5)*2,h.emissiveIntensity=.12*(1-U),{night:U}},update(p,x){i.position.copy(x.position),c.rotation.y+=p*.004}}}const ua="#d9c9a2",fa="#f2e6c9",Ly="#d98a6c",ii={curb:.03,pave:.055,plazaCurb:.07,plaza:.1,ring:.12,compass:.14,hub:.16};function Ku(i,t,e){const n=[],s=[];for(let o=0;o<i.length;o++){const a=i[Math.max(0,o-1)],c=i[Math.min(i.length-1,o+1)],l=c.x-a.x,h=c.z-a.z,u=Math.hypot(l,h)||1,f=-h/u,d=l/u,m=i[o],_=Math.max(Ie,Te(m.x,m.z))+e;if(n.push(m.x+f*t/2,_,m.z+d*t/2,m.x-f*t/2,_,m.z-d*t/2),o){const g=o*2;s.push(g-2,g,g-1,g-1,g,g+1)}}const r=new ge;return r.setAttribute("position",new Zt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}function xd(i,t=.5){const e=new Af(i.map(([n,s])=>new C(n,0,s)),!1,"centripetal");return e.getSpacedPoints(Math.max(8,Math.ceil(e.getLength()/t)))}function Uy(i,t){for(const e of Ol){const n=xd(e.pts);T(t,Ku(n,e.width+.5,ii.curb),i.get(ua),0,0,0,{cast:!1}),T(t,Ku(n,e.width,ii.pave),i.get(fa),0,0,0,{cast:!1})}}function Ny(i,t){const e=Ie;T(t,new ct(Wt.r+.25,Wt.r+.25,ii.plazaCurb,48),i.get(ua),Wt.x,e+ii.plazaCurb/2,Wt.z,{cast:!1}),T(t,new ct(Wt.r,Wt.r,ii.plaza,48),i.get(fa),Wt.x,e+ii.plaza/2,Wt.z,{cast:!1});const n=new ia(Wt.r*.55,Wt.r*.62,48).rotateX(-Math.PI/2);T(t,n,i.get(y.roofBlue),Wt.x,e+ii.ring,Wt.z,{cast:!1});for(let s=0;s<8;s++){const r=s%2===0,o=Wt.r*(r?.85:.5),a=r?.32:.22,c=new hi;c.moveTo(0,0),c.lineTo(a,o*.3),c.lineTo(0,o),c.lineTo(-a,o*.3),c.lineTo(0,0);const l=new sa(c).rotateX(-Math.PI/2),h=T(t,l,i.get(s===0?y.roofRed:r?y.trim:y.roofYellow),Wt.x,e+ii.compass,Wt.z,{cast:!1});h.rotation.y=s*Math.PI/4}T(t,new ct(.22,.22,.04,16),i.get(y.lhWhite),Wt.x,e+ii.hub,Wt.z,{cast:!1});for(const s of l1)Fy(i,t,Wt.x+Math.cos(s)*(Wt.r+.9),Wt.z+Math.sin(s)*(Wt.r+.9))}function Fy(i,t,e,n){const s=Math.max(Ie,Te(e,n));T(t,new ct(.62,.55,.42,20),i.get(y.rock),e,s+.21,n),T(t,new ct(.52,.52,.06,20),i.get(y.soil),e,s+.42,n,{cast:!1});const r=new Lt(.15,8,6),o=y.flowers;for(let a=0;a<9;a++){const c=a*2.4,l=.12+a%3*.13;T(t,r,i.get(o[a%o.length]),e+Math.cos(c)*l,s+.55+a%2*.06,n+Math.sin(c)*l,{cast:!1})}T(t,new Lt(.3,10,8),i.get(y.tree[1]),e,s+.5,n).scale.set(1.2,.6,1.2)}function Oy(i,t){const n=Tn.zBottom-Tn.zTop,s=n/5;for(let r=0;r<6;r++){const o=r/5,a=Tn.zTop+n*o,c=Bt.grass-(Bt.grass-Bt.sand-.04)*o,l=c-(Bt.sand-.4);T(t,new Dt(2.8,l,s+.02),i.get(r%2?fa:ua),Tn.x,c-l/2,a)}}function zy(i,t){const n=o=>Oe.gaps.some(([a,c])=>Math.abs(Math.atan2(Math.sin(o-a),Math.cos(o-a)))<c),s=(o,a,c,l)=>{let h=[];const u=()=>{if(h.length>2){const f=[],d=[];h.forEach((_,g)=>{if(f.push(_.x*o,Bt.sand+l,_.z*o,_.x*a,Bt.sand+l,_.z*a),g){const p=g*2;d.push(p-2,p,p-1,p-1,p,p+1)}});const m=new ge;m.setAttribute("position",new Zt(f,3)),m.setIndex(d),m.computeVertexNormals(),T(t,m,i.get(c),0,0,0,{cast:!1})}h=[]};for(let f=0;f<=260;f++){const d=f/260*Math.PI*2;if(n(d)){u();continue}const m=tn(d,1);h.push(new C(Math.cos(d)*m,0,Math.sin(d)*m))}u()};s(Oe.inner,Oe.outer,Ly,.03);const r=(Oe.outer-Oe.inner)/3;for(const o of[1,2])s(Oe.inner+r*o-.0012,Oe.inner+r*o+.0012,y.paper,.045)}function By(i,t){const[e,n]=h1,s=Ie;T(t,new ct(.08,.1,3.2,8),i.get(y.woodDark),e,s+1.6,n),T(t,new Lt(.13,10,8),i.get(y.roofRed),e,s+3.25,n);const r=[["灯塔",30,0,y.roofRed],["岛刊社",-3,13.6,y.roofYellow],["船坞",-25,9,y.roofBlue],["岛主小屋",-2,-3,y.roofGreen]],o=new ct(.17,.17,.06,3).rotateX(Math.PI/2).rotateZ(Math.PI/2);r.forEach(([a,c,l,h],u)=>{const f=Lr(a,{bg:h,fg:"#fffaf0",w:320,h:96,font:58}),d=new vt,m=Math.atan2(l-n,c-e);d.position.set(e+Math.cos(m)*.72,s+2.75-u*.42,n+Math.sin(m)*.72),d.rotation.y=-m,t.add(d);const _=new fe(new Dt(1.3,.34,.06),new ze({map:f,roughness:.7}));_.castShadow=!0,d.add(_),T(d,o,i.get(h),.73,0,0)})}function ky(i,t){T(t,new ct(2.6,2.6,.1,32),i.get(ua),26.6,Ie+.03,1.4,{cast:!1}),T(t,new ct(2.35,2.35,.12,32),i.get(fa),26.6,Ie+.05,1.4,{cast:!1}),T(t,Ut(.5,.9,.5,.1),i.get(y.rock),25,Ie,3.4)}function Hy(i,t){Uy(i,t),Ny(i,t),Oy(i,t),zy(i,t),By(i,t),ky(i,t)}const Gy=7.5,Vy=.8,zi=.56;function Wy(i,t,e,n,s){const r=Math.max(Ie,Te(e,n)),o=new vt;o.position.set(e,r,n),o.rotation.y=s,t.add(o),T(o,new ct(.16,.2,.25,10),i.get(y.trim),0,.12,0),T(o,new ct(.055,.07,2.9,8),i.get(y.trim),0,1.45,0),T(o,new Lt(.09,8,6),i.get(y.trim),0,2.92,0),T(o,new Dt(zi+.06,.06,.06),i.get(y.trim),zi/2,2.86,0),T(o,new ct(.02,.02,.14,4),i.get(y.trim),zi,2.78,0,{cast:!1}),T(o,new Qe(.22,.16,8),i.get(y.trim),zi,2.66,0),T(o,new ct(.13,.1,.26,8),i.bulb,zi,2.47,0,{cast:!1,receive:!1})}function Xy(){const i=[];for(const t of Ol){const e=xd(t.pts,.5),n=Math.round(Gy/.5);for(let s=Math.floor(n/2),r=0;s<e.length;s+=n,r++){const o=e[Math.max(0,s-1)],a=e[Math.min(e.length-1,s+1)],c=a.x-o.x,l=a.z-o.z,h=Math.hypot(c,l)||1,u=r%2?1:-1,f=-l/h*u,d=c/h*u,m=t.width/2+Vy,_=e[s].x+f*m,g=e[s].z+d*m;if(Te(_,g)<Ie||!_1(_,g)||zl(_,g,.8))continue;const p=Math.atan2(d,-f);i.push({x:_,z:g,facing:p,lantern:new C(_-f*zi,Math.max(Ie,Te(_,g))+2.45,g-d*zi)})}}return i.sort((t,e)=>Math.hypot(t.x,t.z-20)-Math.hypot(e.x,e.z-20))}function qy(i,t,e,n,s){const r=new vt;r.position.set(e,Math.max(Ie,Te(e,n)),n),r.rotation.y=s,t.add(r);for(const o of[-.16,0,.16])T(r,Ut(1.8,.07,.14,.03),i.get(y.wood),0,.42,o);for(const o of[.62,.8])T(r,Ut(1.8,.12,.06,.03),i.get(y.wood),0,o,-.27).rotation.x=-.12;for(const o of[-.75,.75])T(r,new Dt(.08,.45,.42),i.get(y.trim),o,.22,0),T(r,new Dt(.08,.55,.08),i.get(y.trim),o,.62,-.26)}function Yy(i,t,e){const n=Ln(91),s=new Lt(.13,8,6),r=new Qe(.08,.32,5),o=new Lt(.5,12,9);let a=0,c=0,l=0;for(let h=0;h<1400&&(a<36||c<90||l<26);h++){const u=n()*Math.PI*2,f=Math.sqrt(n())*27,d=Math.cos(u)*f,m=Math.sin(u)*f,_=Te(d,m);if(_<Ie||!Vi(d,m,.84,0,0,1.2)||!Bl(d,m)||Dl(d,m)||$l(d,m))continue;const g=n(),p=!e?.(d,m);if(g<.3&&a<36){a++;const x=y.flowers[Math.floor(n()*y.flowers.length)];for(let M=0;M<5;M++){const v=d+(n()-.5)*.7,P=m+(n()-.5)*.7;p&&T(t,s,i.get(x),v,_+.16,P,{cast:!1})}}else if(g<.8&&c<90){c++;for(let x=0;x<3;x++){const M=d+(n()-.5)*.3,v=m+(n()-.5)*.3,P=(n()-.5)*.6;p&&(T(t,r,i.get(y.tree[x%3]),M,_+.15,v,{cast:!1}).rotation.z=P)}}else if(l<26){l++;const x=y.tree[Math.floor(n()*3)];p&&T(t,o,i.get(x),d,_+.25,m).scale.set(1,.7,1)}}}function Md(i,t){const e=tn(i,t);return[Math.cos(i)*e,Math.sin(i)*e]}function $y(i,t){const e=new ze({map:rd(y.roofBlue,y.paper,6),roughness:.9}),n=[[.72,y.roofRed],[1.05,y.roofYellow],[3.55,y.roofBlue],[5.35,y.roofGreen]];for(const[s,r]of n){const[o,a]=Md(s,.958),c=Bt.sand;T(t,new ct(.04,.04,2.3,6),i.get(y.paper),o,c+1.15,a),T(t,new Qe(1.25,.5,12),i.get(r),o,c+2.3,a),T(t,new Qe(.5,.21,12),i.get(y.paper),o,c+2.47,a);const l=Math.atan2(a,o),h=new vt;h.position.set(o+Math.cos(l+1.4)*1.1,c,a+Math.sin(l+1.4)*1.1),h.rotation.y=-l+Math.PI/2,t.add(h),T(h,Ut(.6,.08,1.2,.03),i.get(y.paper),0,.28,0),T(h,Ut(.6,.08,.7,.03),i.get(y.paper),0,.5,-.75).rotation.x=.9;for(const[f,d]of[[-.25,.5],[.25,.5],[-.25,-.5],[.25,-.5]])T(h,new Dt(.05,.28,.05),i.get(y.wood),f,.14,d);const u=new fe(new Dt(.9,.02,1.7),e);u.position.set(o+Math.cos(l-1.3)*1.2,c+.02,a+Math.sin(l-1.3)*1.2),u.rotation.y=-l,u.receiveShadow=!0,t.add(u)}}function Jy(i,t){const e=new Lt(1,10,6);for(const n of[.32,.9,1.82,2.05,2.3,3.35,4.25,5.65]){const[s,r]=Md(n,.965),o=Math.atan2(r,s),a=new vt;a.position.set(s,Bt.sand,r),t.add(a);let c=0,l=-.275;for(let u=0;u<7;u++){const f=u*.09;c+=Math.sin(f)*.55,l+=Math.cos(f)*.55;const d=T(a,new ct(.15-u*.008,.18-u*.008,.58,8),i.get(u%2?"#a5815a":y.wood),Math.cos(o)*c,l,Math.sin(o)*c);d.rotation.set(0,-o,-f),d.rotation.order="YZX"}const h=new C(Math.cos(o)*c,l+.2,Math.sin(o)*c);for(let u=0;u<7;u++){const f=u/7*Math.PI*2,d=T(a,e,i.get(u%2?y.tree[0]:y.tree[1]),h.x+Math.cos(f)*.8,h.y-.15,h.z+Math.sin(f)*.8);d.scale.set(1,.08,.32),d.rotation.set(0,-f,-.35),d.rotation.order="YZX"}for(let u=0;u<3;u++)T(a,new Lt(.13,8,6),i.get(y.soil),h.x+Math.cos(u*2.1)*.2,h.y-.25,h.z+Math.sin(u*2.1)*.2)}}function Zy(i,t){const e=rn.x,n=rn.z,s=jf-.1,r=new vt;r.position.set(e,s,n),t.add(r),T(r,new ct(1.7,1.9,.3,18),i.get(y.stone),0,.15,0);for(let a=0;a<6;a++){const c=a/6*Math.PI*2;T(r,new ct(.07,.07,1.8,6),i.get(y.paper),Math.cos(c)*1.4,1.2,Math.sin(c)*1.4)}T(r,new Qe(2,1.1,6),i.get(y.roofRed),0,2.6,0),T(r,new ct(.03,.03,1,5),i.get(y.trim),0,3.6,0),T(r,new Dt(.5,.3,.02),i.get(y.roofYellow,{side:Pe}),.26,3.95,0,{cast:!1});const o=new vt;o.position.set(.6,.3,.5),r.add(o);for(const a of[0,2.1,4.2])T(o,new ct(.025,.025,.8,4),i.get(y.trim),Math.cos(a)*.18,.38,Math.sin(a)*.18).rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);T(o,new ct(.07,.1,.7,10),i.get(y.roofBlue),0,.85,.15).rotation.x=1.1}function jy(i,t,e={}){const n=Xy();for(const s of n)Wy(i,t,s.x,s.z,s.facing);for(const[s,r,o]of d1)qy(i,t,s,r,o);return Yy(i,t,e.skipMeadow),$y(i,t),Jy(i,t),Zy(i,t),n.map(s=>s.lantern)}function Ky(i,t){const e=la(i,t,zs[0],zs[1],{w:7,d:5,h:3.8,rh:2.3,roof:y.roofRed,shutter:y.roofBlue,door:y.trim,side:!0,chimney:!1});pn(e,"岛 刊",2.4,.78,0,3.05,2.6,{bg:y.trim,fg:y.paper,border:y.roofYellow}),pn(e,"ISLAND PRESS",2.2,.32,0,2.42,2.58,{bg:y.paper,fg:y.trim});for(const o of[-2.1,2.1])aa(e,1.6,.8,o,3.32,2.55,y.roofRed,y.paper);T(e,new ct(.75,.75,4.6,28),i.get(y.paper),.6,6.1,.3).rotation.set(0,.25,Math.PI/2),T(e,new ct(.78,.78,.5,28),i.get(y.roofRed),.6,6.1,.3).rotation.set(0,.25,Math.PI/2);const r=new vt;r.position.set(-2.4,.22,2.95),e.add(r),T(r,Ut(2.2,.9,.7,.1),i.get(y.wood));for(let o=0;o<3;o++){const a=T(r,new Dt(.6,.04,.46),i.get(o===1?"#f6e7cf":y.paper),-.72+o*.72,.95,0,{cast:!1});a.rotation.x=-.35,T(r,new Dt(.4,.05,.05),i.get(y.trim),-.72+o*.72,1,-.05,{cast:!1})}return e}function Qy(i,t){const e=la(i,t,-2,-3,{y:Bt.upper,w:3.8,d:3.2,roof:y.roofGreen,shutter:y.roofYellow,rot:.6,side:!0,mailbox:!0});pn(e,"岛主",.62,.32,-1,1.9,1.64,{bg:y.paper,fg:y.trim,border:y.roofGreen}),T(e,Ut(1.8,.45,.55,.1),i.get(y.wood),2.2,.2,2.4);const n=new vt;n.position.set(-3.4,0,2.2),e.add(n),T(n,Ut(2.4,.3,1.6,.06),i.get(y.woodDark)),T(n,new Dt(2.2,.06,1.4),i.get(y.soil),0,.3,0,{cast:!1});const s=new Lt(.16,8,6);for(let r=0;r<3;r++)for(let o=0;o<6;o++)T(n,s,i.get(r===1?y.roofRed:y.tree[1]),-.9+o*.36,.42,-.45+r*.45,{cast:!1});return e}const tS=-.15,al=[[-2.6,y.roofRed],[2.6,y.roofBlue],[-5.8,y.roofGreen],[5.8,y.roofYellow]];function FS(){const i=-Math.PI*.45,t=Math.cos(i),e=Math.sin(i);return al.map(([n])=>({x:-25+n*t+8.4*e,z:9-n*e+8.4*t}))}const eS={pi:"π",agent:"A",vibe:"V",llm:"模"};function nS(i,t){const s=Te(-25,9),r=new vt;r.position.set(-25,s,9),r.rotation.y=-Math.PI*.45,t.add(r),T(r,Ut(6.4,3.4,.3,.1),i.get(y.wall),0,0,-2.8);for(const a of[-3.05,3.05])T(r,Ut(.3,3.4,5.6,.1),i.get(y.wall),a,0,0);T(r,Pl(7.2,6.4,2.1),i.get(y.roofBlue),0,3.35,0),pn(r,"SHIPYARD · 下载船坞",4.2,.62,0,3,3.25,{bg:y.trim,fg:y.paper,border:y.roofYellow}),Rd.filter(a=>a.url).slice(0,al.length).forEach((a,c)=>{const[l,h]=al[c],u=cr(i,h,.95);u.position.set(l,tS-s,8.4),u.rotation.y=-Math.PI/2,r.add(u),pn(u,eS[a.id]??a.short.slice(0,1),.42,.42,.5,4.75,.04,{bg:y.trim,fg:y.paper})});for(const a of[-4.2,4.2])T(r,new ct(.16,.2,1.4,8),i.get(y.woodDark),a,-.6,6.6);for(const a of[-.7,.7])T(r,new Dt(.2,.15,8),i.get(y.woodDark),a,.05,1.2);T(r,new Dt(.25,.25,4.6),i.get(y.wood),0,.5,.4);const o=new Ke(1,.09,6,16,Math.PI);for(let a=0;a<6;a++){const c=T(r,o,i.get(y.wood),0,1.45,-1.4+a*.75);c.rotation.z=Math.PI,c.scale.setScalar(1-Math.abs(a-2.5)*.12)}for(const[a,c,l]of[[2.2,1.6,.8],[2.2,2.5,.7],[2.25,2.05,.6]])T(r,Ut(l,l,l,.08),i.get(y.woodDark),a,a===2.25?.8:0,c);return T(r,new Ke(.32,.1,8,18),i.get("#d9c48f"),-2.2,.1,2.2).rotation.x=Math.PI/2,Vl(i,r,2.6,2.6,2.85),r}function iS(i,t,e,n,s){const r=new vt;r.position.set(e,Te(e,n),n),r.rotation.y=s,t.add(r);const o=new ct(.03,.03,bs,5),a=i.get(y.wood),c=i.get(y.woodDark);for(const l of[-.2,.2])for(const h of[-.19,.19])T(r,o,c,l,bs/2,h);T(r,Ut(.52,.07,.48,.03),a,0,bs-.04,0),T(r,Ut(.52,.4,.06,.03),a,0,bs+.12,.22)}function sS(i,t){const{x:e,z:n,rot:s}=ci,r=Te(e,n),o=new vt;o.position.set(e,r,n),o.rotation.y=s,t.add(o),T(o,Ut(5.6,.5,4.2,.2),i.get(y.wood),0,0,-.4),T(o,Ut(4.8,3,.3,.12),i.get(y.trim),0,.5,-2.1);const a=new ze({map:Lr("刀刀的小岛",{bg:"#20324a",fg:"#ffe7b0",font:70}),emissive:"#ffffff",emissiveIntensity:.15,roughness:.5}),c=T(o,new Dt(4,2.2,.05),a,0,2,-1.93,{cast:!1,receive:!1,dynamic:!0});pn(o,"NOW SHOWING · 放映台",4.4,.6,0,3.85,-2,{bg:y.roofRed,fg:y.paper});const l=new Lt(.07,8,6);for(let u=0;u<14;u++)T(o,l,i.bulb,-2.1+u*4.2/13,4.2,-1.93,{cast:!1,receive:!1});T(o,Ut(.7,.5,.9,.1),i.get(y.trim),2.3,.5,2.4),T(o,new ct(.14,.18,.3,12),i.get("#3a4a4a"),2.3,.8,1.85).rotation.x=Math.PI/2;for(const u of[-.2,.25])T(o,new Ke(.22,.05,6,14),i.get("#3a4a4a"),2.3,1.2,2.4+u).rotation.y=Math.PI/2;const h=Ln(23);for(const[u,f]of Qc)iS(i,t,u,f,s+(h()-.5)*.12);return{screen:a,screenMesh:c}}function rS(i,t,e,n){const s=Tr.grass,r=new vt;r.position.set(e-.8,s,n+.2),r.rotation.y=-.6,t.add(r);const o=new ct(1.5,1.5,3,3).rotateZ(Math.PI/2).rotateX(Math.PI/6);T(r,o,i.get(y.roofYellow),0,.75,0),T(r,new li(.9,1.1),i.get(y.trim,{side:Pe}),1.52,.55,0,{cast:!1}).rotation.y=Math.PI/2;for(const[c,l,h]of[[-1.6,1.6,.6],[-1,1.9,.5],[-1.3,1.75,.4]])T(r,Ut(h,h,h,.06),i.get(y.woodDark),c,c===-1.3?.6:0,l);T(t,new ct(.05,.06,4.2,6),i.get(y.trim),e+2,s+2.1,n-1.2),T(t,new Dt(1.2,.75,.03),i.get(y.paper,{side:Pe}),e+2.62,s+3.75,n-1.2,{cast:!1});const a=new vt;a.position.set(e+2.6,s,n+2.6),a.rotation.y=-.4,t.add(a),T(a,new Dt(.1,1.3,.1),i.get(y.woodDark),0,.65,0),pn(a,"待命名",1.2,.46,0,1.4,.06,{bg:y.wood,fg:y.paper})}function oS(i,t,e,n){const s=la(i,t,e+1,n+.8,{y:1.7,roof:y.roofYellow,shutter:y.roofGreen,rot:.5,side:!0,w:3.6,d:3});ud(i,s,2.4,2.9);const r=[y.roofRed,y.roofBlue,y.roofGreen,y.roofYellow],o=new ct(.32,.32,3.2,6),a=new Qe(.32,.8,6);r.forEach((h,u)=>{const f=new vt;f.position.set(e-2.2+u*.85,1.7,n-1.6+u%2*.5),f.rotation.set((u-1.5)*.08,0,(u-1.5)*-.12),t.add(f),T(f,o,i.get(h),0,2.4,0),T(f,a,i.get(y.wallWarm),0,.4,0).rotation.x=Math.PI,T(f,new ct(.33,.33,.3,6),i.get(y.paper),0,4.05,0)});const c=new vt;c.position.set(e-.8,1.7,n+2.3),c.rotation.y=.6,t.add(c);for(const h of[-.35,.35])T(c,new Dt(.06,1.7,.06),i.get(y.wood),h,.85,0).rotation.z=h*-.15;T(c,new Dt(.06,1.6,.06),i.get(y.wood),0,.8,-.35).rotation.x=-.25;const l=new ze({map:Lr("✎ Token",{bg:"#fffaf0",fg:"#d65a4a",font:72,border:"#3f88a6"}),roughness:.8});T(c,new Dt(.9,.7,.04),l,0,1.25,.06,{cast:!1})}const aS=100,cl=(Oe.inner+Oe.outer)/2,yd=Bt.sand+.06,cS="#d98a6c",ji=(i,t)=>{const e=tn(i,t);return new C(Math.cos(i)*e,0,Math.sin(i)*e)};function lS(){const t=[],e=[0];for(let s=0;s<=600;s++)t.push(oi.from+(oi.to-oi.from)*s/600);for(let s=1;s<=600;s++)e.push(e[s-1]+ji(t[s],cl).distanceTo(ji(t[s-1],cl)));const n=e[600];return s=>{const r=s/oi.meters*n,o=Math.max(1,e.findIndex(c=>c>=r)),a=(r-e[o-1])/(e[o]-e[o-1]||1);return t[o-1]+(t[o]-t[o-1])*a}}function hS(i,t,e){const n=ji(e,Oe.inner),s=ji(e,Oe.outer),r=n.clone().add(s).multiplyScalar(.5),o=T(t,new Dt(n.distanceTo(s)+.1,.02,.32),i.get(y.paper),r.x,yd,r.z,{cast:!1});o.rotation.y=-Math.atan2(s.z-n.z,s.x-n.x)}function uS(i,t,e){const n=ji(t,cl),s=new ze({map:Lr(e,{bg:cS,fg:y.paper,w:256,h:128,font:76}),roughness:.9}),r=new fe(new li(1,.7),s);r.position.set(n.x,yd,n.z),r.rotation.set(-Math.PI/2,Math.PI-t,0,"YXZ"),r.receiveShadow=!0,i.add(r)}function fS(i,t,e,n){const s=ji(e,Oe.outer+.016),r=new vt;r.position.set(s.x,Bt.sand,s.z),r.rotation.y=-e+Math.PI/2,t.add(r),T(r,new ct(.07,.08,1.1,8),i.get(y.paper),0,.55,0),T(r,new Lt(.09,8,6),i.get(y.roofRed),0,1.13,0),pn(r,n,.8,.34,.47,.88,0,{bg:y.roofRed,fg:y.paper})}function dS(i,t){const e=lS();for(let o=0;o<=oi.meters;o+=aS){const a=e(o);(o===0||o===oi.meters)&&hS(i,t,a);const c=o===0?"起点":o===oi.meters?"折返 500m":`${o}m`;fS(i,t,a,c),o>0&&o<oi.meters&&uS(t,a,`${o}`)}const n=e(0)+.05,s=ji(n,Oe.outer+.03),r=new vt;r.position.set(s.x,Bt.sand,s.z),r.rotation.y=-n+Math.PI/2,t.add(r);for(const o of[-1.25,1.25])T(r,new ct(.06,.06,1.9,6),i.get(y.woodDark),o,.95,0);pn(r,"环岛跑道 · 往返 1 公里",2.8,.6,0,1.6,-.05,{bg:y.trim,fg:y.paper,border:y.roofYellow})}const nc={color:"#ffbf73",distance:16,decay:1.4};function OS(i,t,e,n={}){const s=new vt;i.add(s),o1(t,s,{grassEdge:n.grassEdge,upperEdge:n.upperEdge}),Hy(t,s),Ky(t,s),Qy(t,s),nS(t,s);const{screen:r,screenMesh:o}=sS(t,s);rS(t,s,kn.next.cx,kn.next.cz),oS(t,s,kn.pencil.cx,kn.pencil.cz),oa.forEach(([h,u,f,d,m,_],g)=>la(t,s,h,u,{w:Gn.w,d:Gn.d,h:2.3,rh:1.45,roof:d,wall:m,shutter:_,rot:f,...u1(g)}));const a=uM(t,s);dS(t,s),FM(t,s),T1(t,s);const c=ey(t,s);VM(t,s,n.noTrees),WM(t,s);const l=jy(t,s,{skipMeadow:n.skipMeadow}).slice(0,e).map(h=>{const u=new Bf(nc.color,0,nc.distance,nc.decay);return u.position.copy(h),s.add(u),u});return Ox(s),{root:s,lh:c,lampLights:l,screen:r,screenMesh:o,shops:a}}export{Ui as $,r0 as A,Ki as B,ct as C,Z0 as D,li as E,Xl as F,vt as G,Y0 as H,ze as I,T as J,Ef as K,El as L,_l as M,Ke as N,ic as O,Mn as P,Ir as Q,ia as R,Lt as S,Of as T,Bo as U,C as V,qi as W,ar as X,bn as Y,gd as Z,K0 as _,Wn as a,Pn as a$,yS as a0,bS as a1,SS as a2,Id as a3,ep as a4,yl as a5,NS as a6,DS as a7,OS as a8,wS as a9,Os as aA,td as aB,Hn as aC,s1 as aD,tn as aE,Tn as aF,Wt as aG,Ie as aH,kn as aI,Oe as aJ,Wo as aK,Ln as aL,Dt as aM,ta as aN,ts as aO,FS as aP,h0 as aQ,qn as aR,u0 as aS,Sl as aT,Sf as aU,Yx as aV,n1 as aW,Fe as aX,rn as aY,jf as aZ,fn as a_,AS as aa,US as ab,LS as ac,IS as ad,RS as ae,jM as af,TS as ag,gS as ah,oe as ai,Cl as aj,xS as ak,Ch as al,hi as am,sa as an,mc as ao,Xn as ap,Zt as aq,Rn as ar,f1 as as,v1 as at,zl as au,oa as av,Rr as aw,zs as ax,Ho as ay,Nl as az,fe as b,Vi as b0,Kt as b1,Ut as b2,Vo as b3,Ol as b4,Nu as b5,ld as b6,Cn as b7,zn as b8,MS as b9,nS as bA,sS as bB,la as bC,u1 as bD,uM as bE,FM as bF,T1 as bG,ey as bH,VM as bI,WM as bJ,jy as bK,wi as ba,cd as bb,qf as bc,Qo as bd,CS as be,PS as bf,Ox as bg,Bf as bh,ci as bi,d1 as bj,Dn as bk,Fl as bl,ad as bm,Qc as bn,bs as bo,yM as bp,$i as bq,Gn as br,a1 as bs,le as bt,kf as bu,Pr as bv,bf as bw,on as bx,Ky as by,Qy as bz,Wl as c,ql as d,Zo as e,Qe as f,Zi as g,Ot as h,Af as i,AM as j,ES as k,Jo as l,il as m,_S as n,Qi as o,Ne as p,XM as q,Ml as r,$f as s,ge as t,ke as u,Pe as v,it as w,f0 as x,nn as y,vS as z};
