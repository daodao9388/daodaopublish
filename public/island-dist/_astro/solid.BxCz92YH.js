import{P as ie}from"./config.a2sozjBQ.js";import{G as X,V as N,h as Z,J as B,b2 as _e,aM as le,C as Xe,bb as Qe,ar as ve,b as te,aU as He,A as Je,O as et,z as tt,Q as me,ap as ot,v as at,am as nt,an as rt,bt as st,I as it,E as lt,bu as ct,W as Ie,bv as Oe,bw as ut,w as Fe,ai as pe,bx as Ue,aR as ft,k as vt,by as mt,bz as ht,bA as dt,bB as xt,av as pt,bC as yt,bD as gt,br as qe,bE as wt,bF as bt,bG as Mt,bH as St,bI as Ft,bJ as Ct,bK as Dt,ak as Le}from"./world.BYTuO9QQ.js";const he={skin:"#f3d2b3",shirt:"#2f3a4a",pants:"#3b4a5a",shoes:"#fffaf0",hair:"curly",hairColor:"#2a2a2e",extras:["tee","glasses"]},zt="#8a6a52",H={top:.125,len:1,wheel:.05},Ce={yaw:-1.2,head:.95},Ge=.25,We={x:.1,y:.58},ae=.3,de=.3;function Nt(l,A){const g=l.clone();return g.onBeforeCompile=E=>{E.uniforms.uRimColor={value:A.color},E.uniforms.uRimDir={value:A.dir},E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor; uniform vec3 uRimDir;`).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6);
        outgoingLight += uRimColor * rimF * smoothstep(-0.35, 0.5, dot(normal, uRimDir));
        #include <opaque_fragment>`)},g}function Ut(l){const A=new X;A.userData.dynamic=!0;const g={color:new Z,dir:new N(0,0,-1)},E=new Map,$=e=>{let n=E.get(e);return n||E.set(e,n=Nt(e,g)),n},z=new X;A.add(z);const h=new X;z.add(h),B(h,_e(.27,.05,H.len,.045),l.get(ie.roofYellow),0,H.top-.05,0,{receive:!1}),B(h,new le(.22,.012,H.len-.2),l.get("#3a4444"),0,H.top+.004,0,{receive:!1}),B(h,new le(.23,.014,.07),l.get(ie.roofRed),0,H.top+.005,H.len/2-.13,{receive:!1});const S=new Xe(H.wheel,H.wheel,.05,10).rotateZ(Math.PI/2),v=new le(.056,.03,.06),P=[];for(const e of[-.3,.3]){B(h,new le(.2,.035,.07),l.get("#8d9aa3"),0,H.top-.065,e,{receive:!1});for(const n of[-.125,.125]){const u=new X;u.position.set(n,H.wheel,e),h.add(u),B(u,S,l.get(ie.paper),0,0,0,{receive:!1}),B(u,v,l.get(ie.roofRed),0,0,0,{receive:!1}),P.push(u)}}const x=new X;x.position.y=H.top,x.rotation.y=Ce.yaw,z.add(x);const m=Qe(l,he);x.add(m.root);const{body:w,head:i,arms:d}=m.parts;m.parts.legs.forEach(e=>e.visible=!1);const O=new ve(.088,ae-.06,4,10),T=new ve(.078,de-.04,4,10),R=l.get(he.pants),U=l.get(he.shoes),F=[-1,1].map(e=>{const n=B(x,O,R,0,0,0,{receive:!1}),u=B(x,T,R,0,0,0,{receive:!1}),f=B(x,_e(.16,.11,.27,.05),U,e*Ge,0,.03,{receive:!1});return B(f,new le(.165,.03,.275),l.get(ie.roofRed),0,.015,0,{receive:!1}),{side:e,thigh:n,shin:u,foot:f}});i.traverse(e=>{if(!(e instanceof te)||!e.geometry.attributes.color)return;e.geometry=e.geometry.clone();const n=e.geometry.attributes.color,u=e.geometry.attributes.normal,f=new Z(he.hairColor),C=new Z(zt),b=new Z;for(let W=0;W<n.count;W++){if(b.fromBufferAttribute(n,W),Math.abs(b.r-f.r)+Math.abs(b.g-f.g)+Math.abs(b.b-f.b)>.01)continue;const j=Math.min(1,Math.max(0,u.getY(W)*.75+.3));b.lerp(C,j*j*.85),n.setXYZ(W,b.r,b.g,b.b)}});const M=(e,n)=>{const u=new nt;return u.moveTo(0,0),u.quadraticCurveTo(n*.62,-e*.25,n*.5,-e*.72),u.quadraticCurveTo(n*.3,-e*.98,0,-e),u.quadraticCurveTo(-n*.3,-e*.98,-n*.5,-e*.72),u.quadraticCurveTo(-n*.62,-e*.25,0,0),new rt(u,5)},L=e=>l.get(e,{side:at,roughness:.9,emissive:e,emissiveIntensity:.12}),_="#fff6e6",I="#ffe1c4",G="#f6cf9c",o=["#d65a4a","#e9b350","#5aa58c","#3f88a6"],r={x:1,y:.26},s=[-1,1].map(e=>{const n=new X,u=new X;n.position.set(e*.1,1,-.19),x.add(n),u.position.set(e*r.x,r.y,0),n.add(u);const f=B(n,new ve(.07,Math.hypot(r.x,r.y),4,8),l.get(I),e*r.x/2,r.y/2,0,{receive:!1});f.rotation.z=e*(-Math.PI/2+Math.atan2(r.y,r.x)),B(u,new ve(.05,.7,4,8),l.get(I),e*.36,-.03,0,{receive:!1}).rotation.z=e*(-Math.PI/2-.1);for(let C=0;C<9;C++){const b=(C+.5)/9,W=e*r.x*b,j=r.y*b;B(n,M(.78+b*.2,.26),L(C%4===3?G:_),W,j,-.012-C*.002,{receive:!1}).rotation.z=e*(.06+b*.16),B(n,M(.44,.24),L(I),W,j+.03,.02,{receive:!1}).rotation.z=e*(.05+b*.12),C%2===0&&(B(n,M(.26,.2),L(G),W,j+.05,.04,{receive:!1}).rotation.z=e*.05)}for(let C=0;C<7;C++){const b=C/6;B(u,M(.95+b*.35,.24),L(C>=5?o[(C+(e>0?0:2))%o.length]:C%2?G:_),e*(.1+b*.6),-.02,-.01-C*.003,{receive:!1}).rotation.z=e*(.3+b*1.05)}return{root:n,outer:u,side:e}});x.traverse(e=>{e instanceof te&&(e.material=$(e.material),e.castShadow=!0)}),h.traverse(e=>{e instanceof te&&(e.castShadow=!0)});const t=64,c=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let n=0;n<t;n++){const u=Math.hypot(n+.5-t/2,e+.5-t/2)/(t/2),f=Math.max(0,1-u)**2.2*.75+Math.max(0,1-u*4)**2*.25;c.set([255,255,255,Math.round(f*255)],(e*t+n)*4)}const p=new He(c,t,t);p.needsUpdate=!0;const a=new Je({map:p,color:new Z("#ffd98f").multiplyScalar(1.6),transparent:!0,opacity:0,blending:et,depthWrite:!1,fog:!1}),K=[-1,1].map(e=>{const n=new tt(a);return n.position.set(e*.16,1.02,-.17),n.visible=!1,x.add(n),n}),ce=new N(0,.5,-.25),Q=new me().setFromEuler(new ot(Math.PI/2-.12,0,0)),Y=new me,oe=new me,ye=new me,ue=new N,Ne=new N,Ve=new N(0,0,1),$e=new N(0,1,0),re=new N,fe=new N,ge=new N,se=new N,we=new N,Pe=(e,n,u)=>{e.position.copy(n).add(u).multiplyScalar(.5),e.quaternion.setFromUnitVectors($e,se.copy(u).sub(n).normalize())};return{root:A,rim:g,pose(e){const n=e.air>=0,u=n?Math.sin(e.air*Math.PI):0,f=e.fly,C=(.09+e.crouch*.17+u*.13+e.duck*.27+Math.sin(e.t*2.1)*.006)*(1-f);w.position.y=-C;const b=e.stumble*Math.sin(e.t*23);w.rotation.x=.1+e.crouch*.22+e.lean*.16+e.wobble*.1+e.duck*.55+e.stumble*.35-e.flare*.3,w.rotation.z=e.wobble*.14-u*.06+b*.22,i.rotation.y=(Ce.head-e.lean*.12)*(1-f),i.rotation.x=-.06-e.crouch*.12*(1-e.lookUp)-e.duck*.35-f*.95-e.lookUp*.5;const W=Math.sin(e.t*3.3)*.05,j=1-e.duck*.75;d[0].rotation.set(.15+e.duck*.6,0,-((.75+u*.75+e.lean*.4+e.crouch*.25+W+e.wobble*.5)*j+b*.9)),d[1].rotation.set(-.2+e.duck*.6,0,(.85+u*.65-e.lean*.4+e.crouch*.25-W-e.wobble*.5)*j+b*.9);for(const y of F){re.set(y.side*We.x,We.y-C,0),fe.set(y.side*(Ge-f*.13),.1-f*.06,.02);const Me=Math.min(ae+de-.005,re.distanceTo(fe)),Se=(ae*ae-de*de+Me*Me)/(2*Me),Ye=Math.sqrt(Math.max(0,ae*ae-Se*Se));se.copy(fe).sub(re).normalize(),we.set(y.side*.45,0,1).addScaledVector(se,-se.dot(we.set(y.side*.45,0,1))).normalize(),ge.copy(re).addScaledVector(se,Se).addScaledVector(we,Ye),Pe(y.thigh,re,ge),Pe(y.shin,ge,fe)}const Te=e.flip>0&&e.flip<1?e.flip:0;if(h.rotation.set(n?-Math.sin(Math.min(1,e.air*1.6)*Math.PI)*.32+Math.sin(Math.max(0,e.air-.6)*2.5*Math.PI)*.1:-e.crouch*.04,0,e.lean*.1+Te*Math.PI*2),h.position.set(0,-Math.sin(Te*Math.PI)*.16,0),x.position.y=H.top+f*.5,x.rotation.set(h.rotation.x*.6*(1-f)*(1-e.carry)+f*1.12-e.flare*.22,Ce.yaw*(1-f),0),f>0&&(d[0].rotation.set(-2.5*f+d[0].rotation.x*(1-f),0,d[0].rotation.z*(1-f*.7)),d[1].rotation.set(-2.5*f+d[1].rotation.x*(1-f),0,d[1].rotation.z*(1-f*.7))),e.carry>0){const y=e.carry;Y.copy(h.quaternion),ue.copy(h.position),oe.copy(x.quaternion).multiply(Q),Ne.copy(ce).applyQuaternion(x.quaternion).add(x.position),h.position.lerpVectors(ue,Ne,y),h.position.y+=Math.sin(y*Math.PI)*.32,h.position.z-=Math.sin(y*Math.PI)*.22,h.quaternion.copy(Y).slerp(oe,y).multiply(ye.setFromAxisAngle(Ve,y*Math.PI*2))}for(const y of K)y.visible=e.glow>.01,y.scale.setScalar(.3+e.glow*.8+Math.sin(e.t*31)*.05*e.glow);a.opacity=Math.min(1,e.glow);const J=Math.min(1,Math.max(0,e.wings)),ke=J**1.7,je=1+2.70158*(ke-1)**3+1.70158*(ke-1)**2,be=J*J*(3-2*J),Ae=Math.min(1,Math.max(0,(J-.25)/.75))**2*(3-2*Math.min(1,Math.max(0,(J-.25)/.75))),Be=e.settle>=0&&e.settle<1.2?Math.sin(e.settle*26)*Math.exp(-e.settle*4.5)*.22:0,Ee=4.6+f*1.6+e.beat*5.5,Re=be*(.35+.65*Math.min(1,Math.max(0,e.settle)*1.2+f)),Ze=Math.sin(e.t*Ee)*(.12+.2*f+.5*e.beat)*Re,Ke=Math.sin(e.t*Ee-.9)*(.1+.26*f+.45*e.beat)*Re;for(const y of s)y.root.visible=J>.004,y.root.scale.setScalar(Math.max(.001,.05+.95*je)),y.root.rotation.set(-e.flare*.5,y.side*(1-be)*.35,y.side*(.12+Ze+Be*.5+e.flare*.3-(1-be)*1.35)+e.bank*.3),y.outer.rotation.set(0,y.side*(1-Ae)*.3,y.side*(Ke-.05+Be-(1-Ae)*.9));z.rotation.z=(e.lean*.34+e.wobble*.07+b*.08)*(1-f)+e.bank*.5*f;for(const y of P)y.rotation.x=e.roll}}}const V={near:[.7,1.5],los:[.22,.45],losEnd:.82,boy:[.45,.7],tall:1.6,mid:.8,below:.7},Pt=.75,ee={max:4,r:.45,h:2.4};function qt(l={}){const A=Array.from({length:ee.max},()=>new st(0,0,0,0)),g={uNearFadeOn:{value:0},uNearFadeBoy:{value:new N}};l.ghosts&&(g.uNearGhost={value:A},g.uNearLos={value:1});const E=new WeakSet,$=`varying vec3 vNearFadeW;
`,z=`
  {
    vec4 nfw = vec4( transformed, 1.0 );
    #ifdef USE_INSTANCING
      nfw = instanceMatrix * nfw;
    #endif
    vNearFadeW = ( modelMatrix * nfw ).xyz;
  }`,h=`varying vec3 vNearFadeW;
uniform float uNearFadeOn;
uniform vec3 uNearFadeBoy;
`+(l.ghosts?`uniform vec4 uNearGhost[ ${ee.max} ];
uniform float uNearLos;
`:""),S=l.ghosts?` && uNearLos > 0.5 && vNearFadeW.y > uNearFadeBoy.y + ${Pt.toFixed(2)}`:"",v=l.ghosts?`
  if ( uNearFadeOn > 0.5 ) {
    float ng = 0.0;
    for ( int i = 0; i < ${ee.max}; i++ ) {
      vec4 g = uNearGhost[ i ];
      vec2 gd = vNearFadeW.xz - g.xz;
      if ( g.w > 0.0 && dot( gd, gd ) < ${(ee.r*ee.r).toFixed(4)} && vNearFadeW.y > g.y + 0.03 && vNearFadeW.y < g.y + ${ee.h.toFixed(2)} ) ng = max( ng, g.w );
    }
    if ( ng > 0.0 && fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) < ng ) discard;
  }`:"",P=`
  if ( uNearFadeOn > 0.5 && vNearFadeW.y >= cameraPosition.y - ${V.below.toFixed(2)} ) {
    vec3 nfd = vNearFadeW - cameraPosition, nfa = uNearFadeBoy + vec3( 0.0, ${V.mid.toFixed(2)}, 0.0 ) - cameraPosition;
    float nfNear = 1.0 - smoothstep( ${V.near[0].toFixed(2)}, ${V.near[1].toFixed(2)}, length( nfd ) );
    float nft = clamp( dot( nfd, nfa ) / max( dot( nfa, nfa ), 1e-4 ), 0.0, 1.0 );
    float nfLos = nft < ${V.losEnd.toFixed(2)}${S} ? 1.0 - smoothstep( ${V.los[0].toFixed(2)}, ${V.los[1].toFixed(2)}, length( nfd - nfa * nft ) ) : 0.0;
    vec3 nfq = vec3( uNearFadeBoy.x, clamp( vNearFadeW.y, uNearFadeBoy.y, uNearFadeBoy.y + ${V.tall.toFixed(2)} ), uNearFadeBoy.z );
    float nf = max( nfNear, nfLos ) * smoothstep( ${V.boy[0].toFixed(2)}, ${V.boy[1].toFixed(2)}, length( vNearFadeW - nfq ) );
    float nfNoise = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    if ( nfNoise < nf ) discard;
  }`;function x(m){if(E.has(m)||!(m instanceof it))return;E.add(m);const w=m.onBeforeCompile.bind(m),i=m.customProgramCacheKey.bind(m);m.onBeforeCompile=(d,O)=>{w(d,O),Object.assign(d.uniforms,g),d.vertexShader=$+d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>${z}`),d.fragmentShader=h+d.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>${P}${v}`)},m.customProgramCacheKey=()=>`${i()}|nearfade${l.ghosts?"g":""}`,m.needsUpdate=!0}return{uniforms:g,patchTree(m,w=[]){const i=new Set;for(const d of w)d.traverse(O=>i.add(O));m.traverse(d=>{if(!(i.has(d)||!(d instanceof te)))for(const O of Array.isArray(d.material)?d.material:[d.material])x(O)})},set(m,w,i=!0){g.uNearFadeOn.value=m?1:0,g.uNearFadeBoy.value.copy(w),g.uNearLos&&(g.uNearLos.value=i?1:0)},setGhosts(m){for(let w=0;w<ee.max;w++){const i=m[w];i?A[w].set(i[0],i[1],i[2],i[3]):A[w].set(0,0,0,0)}}}}const Tt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",kt=`uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uClamp; varying vec2 vUv;
void main(){ vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., mod(float(i), 2.) < .5 ? -1. : 1.) * uTexel;
    vec3 s = texture2D(tSrc, vUv + o).rgb;
    if (isnan(s.r) || isnan(s.g) || isnan(s.b)) s = vec3(0.); // 个别材质（灯塔光锥的锥尖）会算出非数，在浮点画布上会变成一圈亮点
    c += uClamp > 0. ? min(s, vec3(uClamp)) : s; }
  gl_FragColor = vec4(c * .25, 1.); }`,At=`uniform sampler2D tSrc; uniform sampler2D tLow; uniform vec2 uTexel; varying vec2 vUv;
void main(){ vec3 l = vec3(0.);
  for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -.5 : .5, mod(float(i), 2.) < .5 ? -.5 : .5) * uTexel; l += texture2D(tLow, vUv + o).rgb; }
  gl_FragColor = vec4(mix(texture2D(tSrc, vUv).rgb, l * .25, .6), 1.); }`,Bt=`
uniform sampler2D tScene, tDepth, tBloom;
uniform vec2 uRes; uniform float uDpr, uTime, uNear, uFar;
uniform float uPencil, uBloom, uVignette, uExposure, uHaze, uBoil, uFade, uSpeed, uMist;
uniform vec3 uMistCol;
uniform vec3 uSunDir, uSunCol, uHazeCol, uPaper;
uniform vec3 uSunUv;
uniform mat4 uInvProj, uCamWorld;
varying vec2 vUv;

float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash12(i), hash12(i + vec2(1., 0.)), f.x), mix(hash12(i + vec2(0., 1.)), hash12(i + vec2(1., 1.)), f.x), f.y); }
float luma(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
float linZ(float d){ float z = d * 2. - 1.; return 2. * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

vec3 rrt(vec3 v){ vec3 a = v * (v + .0245786) - .000090537; vec3 b = v * (.983729 * v + .4329510) + .238081; return a / b; }
vec3 aces(vec3 c){
  const mat3 inM = mat3(vec3(.59719, .07600, .02840), vec3(.35458, .90834, .13383), vec3(.04823, .01566, .83777));
  const mat3 outM = mat3(vec3(1.60475, -.10208, -.00327), vec3(-.53108, 1.10813, -.07276), vec3(-.07367, -.00605, 1.07602));
  return clamp(outM * rrt(inM * (c * uExposure / .6)), 0., 1.); }
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }

void main(){
  vec2 px = gl_FragCoord.xy / uDpr;                 // CSS 像素：画风的线宽、纸纹不随屏幕密度变
  float boil = floor(uTime * 8.) * uBoil;          // 每秒 8 格的手绘抖动
  // 画风：采样位置轻轻晃一下，轮廓像手画的不那么直
  vec2 wob = (vec2(vnoise(px * .035 + boil * 3.1), vnoise(px * .035 + 41. + boil * 1.7)) - .5) * 1.4 * uPencil * uDpr / uRes;
  vec2 uv = vUv + wob;
  vec3 col = texture2D(tScene, uv).rgb;
  if (isnan(col.r) || isnan(col.g) || isnan(col.b)) col = texture2D(tScene, uv + vec2(2., 2.) * uDpr / uRes).rgb;
  if (isnan(col.r) || isnan(col.g) || isnan(col.b)) col = vec3(0.);
  // 速度感：画面边上顺着「从中心往外」的方向拉出一点残影，越快、越靠边越长（中间的男孩和前面的路保持清楚）
  if (uSpeed > .01) {
    vec2 c0 = vUv - .5;
    vec2 pull = c0 * dot(c0, c0) * uSpeed * .22;
    vec3 acc = col; float wsum = 1.;
    for (int i = 1; i <= 4; i++) { vec3 smp = texture2D(tScene, uv - pull * float(i)).rgb; if (!isnan(smp.r)) { float w = 1. - float(i) * .17; acc += smp * w; wsum += w; } }
    col = acc / wsum;
  }
  float d = texture2D(tDepth, uv).x, z = linZ(d);
  float sky = step(.99999, d);

  // 远景薄雾：越远越淡，朝太阳那边泛暖
  vec4 vp = uInvProj * vec4(vUv * 2. - 1., 1., 1.);
  vec3 ray = normalize((uCamWorld * vec4(vp.xyz / vp.w, 0.)).xyz);
  float toSun = pow(max(dot(ray, uSunDir), 0.), 5.);
  float haze = (1. - exp(-max(z - 14., 0.) * uHaze)) * (1. - sky);
  col = mix(col, uHazeCol * (1. + toSun * .9) + uSunCol * toSun * .22, haze * (.75 + .25 * toSun));

  // 柔光 + 太阳眩光（被挡住就没有）
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  col = mix(col, bloom, uBloom) + max(bloom - 1., 0.) * uBloom * 1.5;
  vec2 asp = vec2(uRes.x / uRes.y, 1.);
  float r = length((vUv - uSunUv.xy) * asp);
  float sunSeen = 0.;
  for (int i = 0; i < 5; i++) { vec2 so = vec2(i == 1 ? -1. : i == 2 ? 1. : 0., i == 3 ? -1. : i == 4 ? 1. : 0.) * .012;
    sunSeen += step(.99999, texture2D(tDepth, clamp(uSunUv.xy + so, 0., 1.)).x) * .2; }
  col += uSunCol * (.018 / (r * r * 9. + .02) + .1 * exp(-r * 3.4)) * uSunUv.z * (.25 + .75 * sunSeen);

  // 色调映射：地上的东西走电影曲线；天空本来就是按屏幕调的颜色，只压一下过亮的部分
  vec3 lit = aces(col);
  vec3 skyc = col * uExposure; skyc = mix(skyc, 1. - exp(-skyc * 1.25), smoothstep(.75, 1.5, max(skyc.r, max(skyc.g, skyc.b))));
  // 按距离平滑过渡（云、远处的海也算进「天空」那一侧）：只按深度是否为空来分，物体轮廓上会出一圈碎点
  col = mix(lit, clamp(skyc, 0., 1.), smoothstep(70., 150., z));
  // 调色：暗部偏一点青、亮部偏暖，轻轻的 S 曲线，饱和度提一点
  float l = luma(col);
  col *= mix(vec3(.95, 1., 1.05), vec3(1.05, 1., .94), smoothstep(.05, .6, l));
  col = mix(col, col * col * (3. - 2. * col), .14);
  col = mix(vec3(luma(col)), col, 1.08);
  col = toSRGB(clamp(col, 0., 1.));
  // 镜头在云里：整幅画面蒙上一层云色，一缕一缕往后掠（穿过云顶那一下）
  if (uMist > .001) {
    float wisp = vnoise(px * .006 + vec2(uTime * .35, -uTime * 1.1)) * .6 + vnoise(px * .017 + vec2(-uTime * .7, -uTime * 2.3)) * .4;
    col = mix(col, uMistCol * (.95 + .08 * wisp), clamp(uMist * (.8 + .32 * wisp), 0., 1.));
  }

  if (uPencil > .001) {
    // 1 勾边：深度的二阶差分（平面上不出线）+ 颜色反差
    // 深度图是按最近的像素取的：三个采样点必须落在像素正中、左右对称，否则斜着看的大平面（海面）差不干净，海平线下面会冒出深色团块
    vec2 o = max(1., floor(1.15 * uDpr + .5)) / uRes, uc = (floor(uv * uRes) + .5) / uRes;
    float zc = linZ(texture2D(tDepth, uc).x);
    float zl = linZ(texture2D(tDepth, uc - vec2(o.x, 0.)).x), zr = linZ(texture2D(tDepth, uc + vec2(o.x, 0.)).x);
    float zu = linZ(texture2D(tDepth, uc + vec2(0., o.y)).x), zd = linZ(texture2D(tDepth, uc - vec2(0., o.y)).x);
    float eDepth = smoothstep(.006, .03, (abs(zl + zr - 2. * zc) + abs(zu + zd - 2. * zc)) / zc) * (1. - sky);
    float ll = luma(texture2D(tScene, uv - vec2(o.x, 0.)).rgb), lr = luma(texture2D(tScene, uv + vec2(o.x, 0.)).rgb);
    float lu = luma(texture2D(tScene, uv + vec2(0., o.y)).rgb), ld = luma(texture2D(tScene, uv - vec2(0., o.y)).rgb);
    float eCol = smoothstep(.22, .55, abs(ll - lr) / (ll + lr + .06) + abs(lu - ld) / (lu + ld + .06)) * (1. - sky * .7);
    float edge = max(eDepth, eCol * .55) * (1. - smoothstep(45., 150., z)) * (1. - sky);
    float graphite = .5 + .5 * vnoise(px * 1.3 + boil * 5.);
    col = mix(col, mix(vec3(.26, .22, .2), col * .4, .35), edge * graphite * .82 * uPencil);

    float lum = luma(col);
    // 2 笔触：顺着一个方向的细长纹理；浓的地方颜色深一点，淡的地方露出画纸
    vec2 q = rot(.62) * px;
    float tooth = vnoise(vec2(q.x * .8, q.y * .11) + boil * 2.3) * .6 + vnoise(vec2(q.x * .3 + 9., q.y * .06)) * .4;
    col = mix(col, uPaper, uPencil * smoothstep(.58, .95, tooth) * (.05 + .17 * smoothstep(.2, .9, lum)) * (1. - sky * .55));
    col *= 1. - uPencil * .06 * smoothstep(.46, .12, tooth);
    // 3 暗部排线：一层斜线，再暗的地方交叉一层
    vec2 h1 = rot(-.78) * px, h2 = rot(.5) * px;
    float w1 = (vnoise(h1 * .04 + boil) - .5) * .5, w2 = (vnoise(h2 * .04 + 7.) - .5) * .5;
    float line1 = 1. - smoothstep(.16, .3, abs(fract(h1.x / 5.2 + w1) - .5));
    float line2 = 1. - smoothstep(.14, .28, abs(fract(h2.x / 6.1 + w2) - .5));
    float gap = .55 + .45 * vnoise(h1 * vec2(.5, .03));
    float near = (1. - sky) * (1. - smoothstep(50., 160., z));   // 远处的海和山不排线，不然海平线上一串黑团
    float dark = smoothstep(.4, .14, lum) * near, darker = smoothstep(.22, .05, lum) * near;
    col *= 1. - uPencil * (dark * line1 * gap * .22 + darker * line2 * .2);
    // 4 纸纹与纸色
    float grain = vnoise(px * 1.9) * .6 + vnoise(px * .42 + 5.) * .4;
    col *= 1. - uPencil * .07 * (grain - .5) * 2.;
    col = mix(col, col * uPaper, uPencil * .3);
    // 5 留边：画到纸边就停，边缘毛毛糙糙
    float border = min(min(px.x, uRes.x / uDpr - px.x), min(px.y, uRes.y / uDpr - px.y));
    float fade = smoothstep(20., 5., border + (vnoise(px * .08) - .5) * 16. + (tooth - .5) * 6.);
    col = mix(col, uPaper * (1. - .05 * (grain - .5)), fade * uPencil);
  }

  // 暗角
  vec2 c = (vUv - .5) * vec2(asp.x, 1.);
  float vr = smoothstep(.12, 1.05, dot(c, c) / (.25 * (asp.x * asp.x + 1.)));
  col *= 1. - uVignette * vr * vr * (3. - 2. * vr) * (1. - uPencil * .55);
  col = mix(col, uPaper, uFade);
  // 抖动：天空的渐变不出色带
  col += (hash12(gl_FragCoord.xy * 1.37 + 11.) + hash12(gl_FragCoord.xy * .71 + 3.) - 1.) / 255.;
  gl_FragColor = vec4(col, 1.);
}`;function Lt(l,A){const g=new te(new lt(2,2));g.frustumCulled=!1;const E=new ct(-1,1,1,-1,0,1),$=(F,M)=>new ft({vertexShader:Tt,fragmentShader:F,uniforms:M,depthTest:!1,depthWrite:!1,toneMapped:!1}),z=new Ie(4,4,{type:Oe,samples:A.msaa?4:0,depthBuffer:!0});z.depthTexture=new ut(4,4);const h=4,S=()=>new Ie(4,4,{type:Oe,depthBuffer:!1,minFilter:Ue,magFilter:Ue}),v=Array.from({length:h},S),P=Array.from({length:h-1},S),x=new He(new Uint8Array([0,0,0,255]),1,1);x.needsUpdate=!0;const m=$(kt,{tSrc:{value:null},uTexel:{value:new Fe},uClamp:{value:0}}),w=$(At,{tSrc:{value:null},tLow:{value:null},uTexel:{value:new Fe}}),i={tScene:{value:z.texture},tDepth:{value:z.depthTexture},tBloom:{value:x},uRes:{value:new Fe(1,1)},uDpr:{value:1},uTime:{value:0},uNear:{value:.1},uFar:{value:1e3},uPencil:{value:1},uBloom:{value:.14},uVignette:{value:.3},uExposure:{value:1},uHaze:{value:.0016},uBoil:{value:1},uFade:{value:0},uSpeed:{value:0},uMist:{value:0},uMistCol:{value:new Z("#fbf3ea")},uSunDir:{value:new N(0,1,0)},uSunCol:{value:new Z},uHazeCol:{value:new Z},uPaper:{value:new Z("#fbf6ea")},uSunUv:{value:new N(.5,.5,0)},uInvProj:{value:new pe},uCamWorld:{value:new pe}};i.uPaper.value.convertLinearToSRGB();const d=$(Bt,i),O=(F,M)=>{g.material=F,l.setRenderTarget(M),l.render(g,E)},T=new N;let R=A.bloom,U=0;return{uniforms:i,setSize(F,M,L){const _=Math.max(2,Math.round(F*L)),I=Math.max(2,Math.round(M*L));z.setSize(_,I),v.forEach((G,o)=>G.setSize(Math.max(2,_>>o+1),Math.max(2,I>>o+1))),P.forEach((G,o)=>G.setSize(Math.max(2,_>>o+1),Math.max(2,I>>o+1))),i.uRes.value.set(_,I),i.uDpr.value=L},setBloom(F){R=F},render(F,M,L,_,I,G){if(l.setRenderTarget(z),l.render(F,M),R){let s=z.texture,t=i.uRes.value.x,c=i.uRes.value.y;for(let a=0;a<h;a++)m.uniforms.tSrc.value=s,m.uniforms.uTexel.value.set(1/t,1/c),m.uniforms.uClamp.value=a===0?6:0,O(m,v[a]),s=v[a].texture,t=v[a].width,c=v[a].height;let p=v[h-1].texture;for(let a=h-2;a>=0;a--)w.uniforms.tSrc.value=v[a].texture,w.uniforms.tLow.value=p,w.uniforms.uTexel.value.set(1/v[a+1].width,1/v[a+1].height),O(w,P[a]),p=P[a].texture;i.tBloom.value=p}else i.tBloom.value=x;i.uTime.value=L,i.uNear.value=M.near,i.uFar.value=M.far,i.uExposure.value=l.toneMappingExposure,i.uInvProj.value.copy(M.projectionMatrixInverse),i.uCamWorld.value.copy(M.matrixWorld),i.uSunDir.value.copy(_).normalize(),i.uSunCol.value.copy(I),T.copy(i.uSunDir.value).multiplyScalar(500).add(M.position).project(M);const o=T.z<1?1:0,r=Math.max(Math.abs(T.x),Math.abs(T.y));U=o*Math.min(1,Math.max(0,(1.5-r)/.5))*G,i.uSunUv.value.set(T.x*.5+.5,T.y*.5+.5,U),O(d,null)},dispose(){[z,...v,...P].forEach(F=>F.dispose())}}}const k=.2,q=72,D=Math.round(q*2/k),ne={low:[.45,1],high:[1,2.6],top:5.2},Et=.45,Rt=.55,De=.85,xe=1,ze=2;function _t(){const l=new Proxy(function(){},{get:(A,g)=>g===Symbol.toPrimitive?()=>0:g==="measureText"?()=>({width:10}):l,apply:()=>l,set:()=>!0});return{createElement:()=>({width:64,height:64,style:{},getContext:()=>l,addEventListener(){},setAttribute(){}})}}function Gt(l,A,g,E,$){const z=globalThis,h=z.document===void 0;h&&(z.document=_t());const S=new vt,v=new X;try{mt(S,v),ht(S,v),dt(S,v),xt(S,v),pt.forEach(([o,r,s,t,c,p],a)=>yt(S,v,o,r,{w:qe.w,d:qe.d,h:2.3,rh:1.45,roof:t,wall:c,shutter:p,rot:s,...gt(a)})),wt(S,v),bt(S,v),Mt(S,v),St(S,v),Ft(S,v,g),Ct(S,v),Dt(S,v,{skipMeadow:$}),E?.(S,v)}finally{h&&delete z.document}v.updateMatrixWorld(!0);const P=new Uint8Array(D*D),x=new Float32Array(D*D).fill(99),m=new Float32Array(D*D).fill(-99),w=new Float32Array(D*D).fill(NaN),i=(o,r)=>{const s=Math.floor((o+q)/k),t=Math.floor((r+q)/k);return s<0||t<0||s>=D||t>=D?-1:t*D+s},d=(o,r,s)=>{let t=w[o];return Number.isNaN(t)&&(t=A(r,s)??-99,w[o]=t),t},O=(o,r,s)=>{const t=i(o,s);if(t<0)return;const c=r-d(t,o,s);c>50||(c>=ne.low[0]&&c<ne.low[1]?P[t]|=xe:c>=ne.high[0]&&c<ne.high[1]&&(P[t]|=ze),c>=ne.low[0]&&c<ne.top&&(c<x[t]&&(x[t]=c),c>m[t]&&(m[t]=c)))},T=new N,R=new N,U=new N,F=new pe,M=new pe,L=()=>{const o=Math.min(T.y,R.y,U.y);if(Math.max(T.y,R.y,U.y)<.3||o>16)return;const s=Math.max(1,Math.ceil(Math.max(T.distanceTo(R),R.distanceTo(U),U.distanceTo(T))/(k*.75)));for(let t=0;t<=s;t++)for(let c=0;c<=s-t;c++){const p=t/s,a=c/s,K=1-p-a;O(T.x*p+R.x*a+U.x*K,T.y*p+R.y*a+U.y*K,T.z*p+R.z*a+U.z*K)}};v.traverse(o=>{if(!(o instanceof te))return;const r=o.geometry.attributes.position,s=o.geometry.index;if(!r)return;const t=o instanceof Le?o.count:1,c=s?s.count:r.count;for(let p=0;p<t;p++){F.copy(o.matrixWorld),o instanceof Le&&(o.getMatrixAt(p,M),F.multiply(M));for(let a=0;a+2<c;a+=3)T.fromBufferAttribute(r,s?s.getX(a):a).applyMatrix4(F),R.fromBufferAttribute(r,s?s.getX(a+1):a+1).applyMatrix4(F),U.fromBufferAttribute(r,s?s.getX(a+2):a+2).applyMatrix4(F),L()}}),v.traverse(o=>{if(o instanceof te){o.geometry.dispose();for(const r of Array.isArray(o.material)?o.material:[o.material])r.map?.dispose(),r.dispose()}});const _=Math.ceil(De/k);for(let o=0;l&&o<l.n;o++){const r=Math.floor((l.xs[o]+q)/k),s=Math.floor((l.zs[o]+q)/k);for(let t=-_;t<=_;t++)for(let c=-_;c<=_;c++){const p=r+c,a=s+t;p<0||a<0||p>=D||a>=D||(c*c+t*t)*k*k>De*De||(P[a*D+p]=0,x[a*D+p]=99,m[a*D+p]=-99)}}const I={low:0,high:0};for(let o=0;o<P.length;o++)P[o]&xe&&I.low++,P[o]&ze&&I.high++;const G=(o,r,s,t,c)=>{const p=Math.floor((r-t+q)/k),a=Math.floor((r+t+q)/k),K=Math.floor((s-t+q)/k),ce=Math.floor((s+t+q)/k);if(p<0||K<0||a>=D||ce>=D)return!1;for(let Q=K;Q<=ce;Q++)for(let Y=p;Y<=a;Y++){const oe=Q*D+Y;if(c===void 0?!(P[oe]&o):x[oe]>c+Rt||m[oe]<c-Et)continue;const ye=Math.max(Y*k-q,Math.min(r,(Y+1)*k-q)),ue=Math.max(Q*k-q,Math.min(s,(Q+1)*k-q));if((ye-r)**2+(ue-s)**2<t*t)return!0}return!1};return{blocks:(o,r,s)=>G(xe,o,r,s),hides:(o,r,s,t)=>G(xe|ze,o,r,s,t),count:I}}export{ee as G,he as L,qt as a,Gt as b,Ut as c,Lt as d};
