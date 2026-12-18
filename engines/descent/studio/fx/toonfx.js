// Stylised anime effects for studio scenes: toon smoke, fire, dust, motes, sparks, light shafts.
// Y up, metres, seconds. Every effect is a pure function of absolute scene time t:
// all randomness is drawn from rng(seed) at build time, every update recomputes the state from t
// (continuous emitters use cyclic slots, physics is re-integrated from the start time), so frames
// can be rendered in any order by parallel workers.
//
// Each factory: make(scene, opts) -> {root, update(t, camera), light?}
// Call update() every frame after the camera is placed and before S.frame(t).
//
// Toon puffs (smoke, dust, explosions) are camera-facing quads that draw a union of 5 spheres
// (a cauliflower silhouette). Each lobe gets its own fake sphere normal, banded into 3 flat tones
// (lit top, mid, dark underside) with a thin darker rim. Puffs are opaque, alpha-to-coverage edged,
// and write sphere-correct depth (gl_FragDepth), so they need no sorting, sit in the floor with a
// clean contact, take depth of field and get ink outlines from the post pass. They fade out by
// eroding (noise dissolve), never by going milky.
import * as T from 'three'
import {rng,mix,sat,noise1,smooth} from '../core.js'

const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
`
const col=c=>new T.Color(c)
const D=new T.Vector3(),Q=new T.Vector3()

// ---------- instancing helper ----------
function instanced(n,attrs,material){
 const base=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry()
 g.index=base.index;g.setAttribute('position',base.attributes.position);g.setAttribute('uv',base.attributes.uv)
 const A={}
 for(const k in attrs){A[k]=new T.InstancedBufferAttribute(new Float32Array(n*attrs[k]),attrs[k]);A[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,A[k])}
 g.instanceCount=n
 const m=new T.Mesh(g,material);m.frustumCulled=false
 return {mesh:m,A,dirty(){for(const k in A)A[k].needsUpdate=true}}
}

// ---------- toon puff material ----------
const PUFF_V=`
attribute vec3 iPos;attribute vec4 iData; // size(radius m), dissolve 0..1, seed, heat 0..1
varying vec2 vUv;varying vec4 vD;varying vec3 vC;
void main(){
 vec4 c=modelViewMatrix*vec4(iPos,1.);vC=c.xyz;vD=iData;vUv=position.xy*2.;
 // push the quad to the sphere front so the near half is never clipped by a wall behind it
 vec4 p=c;p.xy+=position.xy*2.*iData.x;p.z+=iData.x*.98;
 gl_Position=projectionMatrix*p;
 if(iData.x<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`
const PUFF_F=`
uniform vec3 cHi,cMid,cDark,hHi,hMid,hDark,Lv,plPos,plCol;uniform float plI,rimK,bandSoft,erode;uniform vec2 uP;
varying vec2 vUv;varying vec4 vD;varying vec3 vC;
${NOISE}
void main(){
 float s=vD.x,seed=vD.z;vec2 p=vUv;
 float bestZ=-9.,field=-9.;vec3 n=vec3(0.,0.,1.);
 for(int k=0;k<5;k++){
  float fk=float(k),hh=h21(vec2(seed*13.1,fk*7.7));
  float ang=seed*6.2832+fk*1.5708+hh*.7;
  float dist=k==0?0.:.36+.12*hh;
  float rad=k==0?.6:.3+.12*h21(vec2(fk*3.1,seed*5.3));
  vec2 cc=vec2(cos(ang),sin(ang)*.85)*dist;if(k==0)cc.y-=.06;
  vec2 d=p-cc;float r=length(d);
  field=max(field,rad-r);
  if(r<rad){vec2 q=d/rad;float nz=sqrt(1.-dot(q,q));float z=nz*rad+(k==0?0.:-.08);
   if(z>bestZ){bestZ=z;n=vec3(q,nz);}}
 }
 // erosion dissolve: noise eats the puff from its thin parts inward, leaving clean islands
 float nn=fbm(p*2.6+seed*31.)*.7+vn(p*6.+seed*11.)*.3;
 float edge=field-vD.y*(.15+erode*nn)-vD.y*vD.y*.25;
 float fw=max(fwidth(edge),1e-4);
 float a=smoothstep(-fw*.75,fw*.75,edge);
 if(a<.02)discard;
 // light: three flat tones from the lobe normal, band edges wobble a little with noise
 float l=dot(n,Lv)*.5+.5+(vn(p*4.+seed*7.)-.5)*.12;
 float bw=fwidth(l)*bandSoft+.012;
 float t1=smoothstep(.62-bw,.62+bw,l),t2=smoothstep(.36-bw,.36+bw,l);
 vec3 base=mix(cDark,mix(cMid,cHi,t1),t2);
 // heat: fire colours from inside out (the core of a lobe stays hot longest)
 float heat=sat(vD.w*(.55+.9*n.z));
 vec3 hot=mix(hDark,mix(hMid,hHi,t1),t2);
 base=mix(base,hot,smoothstep(.15,.55,heat));
 // local warm light (fire): banded lambert from the light position, falls off with distance
 vec3 sp=vC+vec3(p*s,bestZ*s);vec3 ld=plPos-sp;float dl=length(ld);
 float lam=max(dot(n,ld/dl),0.);float att=plI/(1.+dl*dl*1.5);
 base+=plCol*base*smoothstep(.2,.45,lam)*att;
 // darker rim just inside the silhouette, keeps the puff edge crisp against light surroundings
 base*=mix(rimK,1.,smoothstep(0.,.06,edge));
 gl_FragColor=vec4(base,a);
 float vz=vC.z+bestZ*s;gl_FragDepth=((uP.x*vz+uP.y)/(-vz))*.5+.5;
}`
function puffMaterial(o={}){
 const c=o.colors||['#c9ccd8','#8a8ea6','#4b4d66'],h=o.heatColors||['#ffd870','#ff8226','#a82c16']
 return new T.ShaderMaterial({vertexShader:PUFF_V,fragmentShader:`float sat(float x){return clamp(x,0.,1.);}\n`+PUFF_F,
  uniforms:{cHi:{value:col(c[0])},cMid:{value:col(c[1])},cDark:{value:col(c[2])},hHi:{value:col(h[0])},hMid:{value:col(h[1])},hDark:{value:col(h[2])},
   Lv:{value:new T.Vector3(0,1,0)},plPos:{value:new T.Vector3()},plCol:{value:col('#ff8a3a')},plI:{value:0},rimK:{value:o.rim??.78},erode:{value:o.erode??.75},bandSoft:{value:1.2},uP:{value:new T.Vector2()}},
  transparent:false,alphaToCoverage:true,depthWrite:true,side:T.DoubleSide})
}
// world-space key light direction for puffs (from above, a little from camera-left)
const KEY=new T.Vector3(-.35,1,.25).normalize()
function puffUniforms(m,camera,o){
 camera.updateMatrixWorld()
 const u=m.uniforms,e=camera.projectionMatrix.elements
 u.uP.value.set(e[10],e[14])
 u.Lv.value.copy(o.keyDir||KEY).transformDirection(camera.matrixWorldInverse)
 const L=o.light
 if(L){L.getWorldPosition(u.plPos.value).applyMatrix4(camera.matrixWorldInverse);u.plCol.value.copy(L.color);u.plI.value=L.intensity*(o.lightGain??.12)}
 else u.plI.value=0
}
function puffMesh(n,o){
 const I=instanced(n,{iPos:3,iData:4},puffMaterial(o))
 I.set=(i,p,size,diss,seed,heat)=>{I.A.iPos.setXYZ(i,p.x,p.y,p.z);I.A.iData.setXYZW(i,Math.max(0,size),sat(diss),seed,heat)}
 return I
}

// ---------- streak material (sparks, embers): screen-facing segments tail->head ----------
const STREAK_V=`
attribute vec3 iA,iB;attribute vec4 iC; // tail, head, rgb*brightness, width
varying vec2 vUv;varying vec3 vCol;
void main(){
 vec3 a=(modelViewMatrix*vec4(iA,1.)).xyz,b=(modelViewMatrix*vec4(iB,1.)).xyz;
 vec3 d=b-a;if(length(d)<1e-5)d=vec3(0.,1e-5,0.);
 vec3 side=normalize(cross(d,mix(a,b,.5)));
 float u=position.x+.5,v=position.y*2.;
 // extend past the head by half a width so the head is round, not cut
 vec3 dn=normalize(d);
 vec3 p=mix(a,b,u)+dn*iC.w*.5*(u*2.-1.)+side*iC.w*v;
 vUv=vec2(u,v);vCol=iC.rgb;
 gl_Position=projectionMatrix*vec4(p,1.);
 if(iC.w<=0.)gl_Position=vec4(2.,2.,2.,1.);
}`
const STREAK_F=`
varying vec2 vUv;varying vec3 vCol;
void main(){
 float across=1.-vUv.y*vUv.y;float along=smoothstep(0.,.85,vUv.x);
 float a=across*along;if(a<.01)discard;
 // hot white core, colour at the sides
 vec3 c=mix(vCol,vec3(max(max(vCol.r,vCol.g),1.)),smoothstep(.55,1.,across)*.6);
 gl_FragColor=vec4(c,a);
}`
function streakMesh(n){
 const m=new T.ShaderMaterial({vertexShader:STREAK_V,fragmentShader:STREAK_F,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const I=instanced(n,{iA:3,iB:3,iC:4},m);I.mesh.renderOrder=3
 I.set=(i,a,b,c,bright,w)=>{I.A.iA.setXYZ(i,a.x,a.y,a.z);I.A.iB.setXYZ(i,b.x,b.y,b.z);I.A.iC.setXYZW(i,c.r*bright,c.g*bright,c.b*bright,w)}
 return I
}

// ---------- glow dot material (motes, flashes): camera-facing soft discs, additive ----------
const DOT_V=`
attribute vec3 iPos;attribute vec4 iC; // rgb*brightness, size (radius m)
varying vec2 vUv;varying vec3 vCol;
void main(){vec4 c=modelViewMatrix*vec4(iPos,1.);c.xy+=position.xy*2.*iC.w;vUv=position.xy*2.;vCol=iC.rgb;
 gl_Position=projectionMatrix*c;if(iC.w<=0.)gl_Position=vec4(2.,2.,2.,1.);}`
const DOT_F=`
varying vec2 vUv;varying vec3 vCol;
void main(){float r=length(vUv);if(r>1.)discard;float a=smoothstep(1.,.35,r);a=a*a;gl_FragColor=vec4(vCol*(1.+smoothstep(.4,0.,r)),a);}`
function dotMesh(n){
 const m=new T.ShaderMaterial({vertexShader:DOT_V,fragmentShader:DOT_F,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const I=instanced(n,{iPos:3,iC:4},m);I.mesh.renderOrder=4
 I.set=(i,p,c,bright,size)=>{I.A.iPos.setXYZ(i,p.x,p.y,p.z);I.A.iC.setXYZW(i,c.r*bright,c.g*bright,c.b*bright,size)}
 return I
}

const expOut=(x,k)=>1-Math.exp(-k*Math.max(0,x))
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)}

// =====================================================================
// smokePuffs: a burst (explosion, impact cloud). start = time it begins.
//  origin Vector3, count 28, duration 2.4 s (life of the cloud), rise m/s 0.6, spread m 0.9,
//  colors [hi,mid,dark], heatColors [hi,mid,dark], heat 0..1 (1 = explosion: fire-coloured at first, orange cores linger),
//  scale (puff size multiplier), light (PointLight to tint from), flash (bool: own orange flash light)
// =====================================================================
export function smokePuffs(scene,o={}){
 const n=o.count??28,R=rng(o.seed??7),org=o.origin.clone(),dur=o.duration??2.4,spread=o.spread??.9,rise=o.rise??.6,sc=o.scale??1,heat0=o.heat??1
 const P=[]
 for(let i=0;i<n;i++){
  // directions favour the upper hemisphere and the outside of the cloud
  const th=R()*Math.PI*2,y=mix(-.15,1,Math.pow(R(),.7)),r=Math.sqrt(1-y*y)
  const d=new T.Vector3(Math.cos(th)*r,y*.8+.2,Math.sin(th)*r).normalize()
  const out=Math.pow(R(),.5)
  P.push({d,dist:spread*mix(.25,1,out),size:sc*mix(.16,.34,R())*mix(1.15,.75,out),delay:R()*.09*out,life:dur*mix(.6,1,R()),seed:R(),
   turb:R()*100,heatK:mix(1.4,2.6,R())*mix(.7,1.3,out),drag:mix(4,7,R())})
 }
 // sort big inner puffs first so the instance order is stable (depth handles visibility)
 const I=puffMesh(n,o),root=new T.Group();root.add(I.mesh);scene.add(root)
 let light=null
 if(o.flash!==false&&heat0>.3){light=new T.PointLight('#ff9a40',0,spread*8,2);light.position.copy(org).add(new T.Vector3(0,spread*.4,0));root.add(light)}
 const p=new T.Vector3()
 return {root,light,update(t,camera){
  const tau0=t-(o.start??0)
  for(let i=0;i<n;i++){const q=P[i],tau=tau0-q.delay
   if(tau<0){I.set(i,org,0,0,q.seed,0);continue}
   const go=expOut(tau,q.drag),u=tau/q.life
   // outward with drag, buoyant rise (accelerates as the cloud cools), turbulence grows with time
   const buoy=rise*(tau-(1-Math.exp(-2.5*tau))/2.5)
   p.copy(q.d).multiplyScalar(q.dist*go).add(org)
   p.y+=buoy+q.d.y*.05
   const tw=.12*spread*sat(tau*1.5)
   p.x+=noise1(tau*.9+q.turb,1)*tw;p.z+=noise1(tau*.9+q.turb,2)*tw;p.y+=noise1(tau*.7+q.turb,3)*tw*.5
   const size=q.size*(mix(.3,1,expOut(tau,9))+.35*u)
   const diss=smooth(u,.42,1.)
   const heat=heat0*Math.exp(-tau*q.heatK)*1.25
   I.set(i,p,u>=1?0:size,diss,q.seed,heat)
  }
  I.dirty();puffUniforms(I.mesh.material,camera,o)
  if(light)light.intensity=tau0<0?0:(o.flashI??25)*Math.exp(-tau0*5)*(tau0<.03?tau0/.03:1)*(1+.2*noise1(t*30,5))
 }}
}

// =====================================================================
// smokeColumn: continuous plume (chimney, burning barrel). Pre-warmed: the column is full at t=0.
//  origin, rate puffs/s 9, height m 2.6, wind Vector3 (m/s drift at the top), life s 3.2,
//  width m 0.25 (at the source), colors, scale, light (PointLight to tint from), seed
// =====================================================================
export function smokeColumn(scene,o={}){
 const rate=o.rate??9,life=o.life??3.2,H=o.height??2.6,wind=o.wind||new T.Vector3(.35,0,0),w0=o.width??.25,sc=o.scale??1,seed=o.seed??3
 const n=Math.ceil(rate*life),org=o.origin.clone()
 const I=puffMesh(n,{colors:o.colors||['#6f6c7e','#4a4859','#2a2833'],...o}),root=new T.Group();root.add(I.mesh);scene.add(root)
 const p=new T.Vector3()
 return {root,update(t,camera){
  for(let i=0;i<n;i++){
   const ph=t-i/rate+life*4,cyc=Math.floor(ph/life),age=ph-cyc*life,u=age/life
   const h=k=>hash(i*7.3+k,cyc*1.37+seed)
   // rise fast near the source, slow and spread near the top
   const y=H*(1-Math.pow(1-u,1.7))
   const sw=w0*(.4+2.2*Math.pow(u,.8))
   p.set(org.x+(h(1)-.5)*sw+noise1(t*.6+h(2)*40,1)*sw*.5,org.y+y,org.z+(h(3)-.5)*sw+noise1(t*.6+h(4)*40,2)*sw*.5)
   p.addScaledVector(wind,life*u*u)
   const size=sc*w0*mix(.7,1.2,h(5))*(mix(.2,1,expOut(u,9))+1.0*u)
   const diss=smooth(u,.35,1)
   const heat=(o.heat??.7)*Math.exp(-u*14)
   I.set(i,p,size,diss,h(7),heat)
  }
  I.dirty();puffUniforms(I.mesh.material,camera,o)
 }}
}

// =====================================================================
// fire: continuous stylised flame (layered flat tongues) + embers + flickering PointLight (.light).
//  origin (base centre of the flame), size m (flame height ~2.2*size... default .45), intensity 1, seed
// =====================================================================
const FIRE_V=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const FIRE_F=`
uniform float time,seed,sway;uniform vec3 c0,c1,c2,c3;
varying vec2 vUv;
${NOISE}
void main(){
 float y=vUv.y,x=(vUv.x-.5)*2.,t=time;
 // sway grows with height; the whole flame leans with a slow wind
 float wob=(vn(vec2(y*2.2-t*1.7,seed))-.5)*.55*y+sway*y*y;
 float xs=x-wob;
 float wdt=.78*pow(1.-y,.55)*smoothstep(-.05,.18,y)+.02;
 float body=1.-abs(xs)/wdt;
 // upward scrolling turbulence; stretched vertically so it reads as licking tongues
 float n=fbm(vec2(xs*2.3,y*1.6-t*2.7)+seed*7.)*.75+vn(vec2(xs*5.,y*3.5-t*4.6)+seed*3.)*.25;
 float f=body*.7+(1.-y)*.7-.3+(n-.5)*(.5+.8*y);
 // detached tongue tips: islands above the body
 f=max(f,(n-.62)*2.2*(1.-y)*smoothstep(.35,.7,y)-.02);
 // never touch the quad border (no straight cut edges)
 f-=smoothstep(.6,.95,abs(x))*.8+smoothstep(.8,.98,y)*.8;
 float fw=fwidth(f)*.8+1e-4;
 float a=smoothstep(0.,fw,f);if(a<.01)discard;
 vec3 c=c0;
 c=mix(c,c1,smoothstep(.16-fw,.16+fw,f));
 c=mix(c,c2,smoothstep(.34-fw,.34+fw,f));
 c=mix(c,c3,smoothstep(.54-fw,.54+fw,f));
 gl_FragColor=vec4(c,a);
}`
export function fire(scene,o={}){
 const R=rng(o.seed??11),org=o.origin.clone(),sz=o.size??.45,I0=o.intensity??1,root=new T.Group();scene.add(root)
 const tongues=[]
 const mk=(w,h,dx,dz,sd,bright,order)=>{
  const m=new T.ShaderMaterial({vertexShader:FIRE_V,fragmentShader:FIRE_F,transparent:true,depthWrite:false,side:T.DoubleSide,
   uniforms:{time:{value:0},seed:{value:sd},sway:{value:0},c0:{value:col('#c2261a').multiplyScalar(bright)},c1:{value:col('#ff6a14').multiplyScalar(bright)},
    c2:{value:col('#ffc23a').multiplyScalar(bright*1.15)},c3:{value:col('#fff6d6').multiplyScalar(bright*1.5)}}})
  const g=new T.PlaneGeometry(w,h);g.translate(0,h/2,0)
  const mesh=new T.Mesh(g,m);mesh.renderOrder=2+order;mesh.position.set(org.x+dx,org.y,org.z+dz);root.add(mesh)
  tongues.push({mesh,dx,dz,speed:mix(.85,1.15,R()),ph:R()*10})
 }
 mk(sz*1.7,sz*2.7,0,0,R()*50,1,0)
 mk(sz*1.0,sz*1.7,-sz*.42,R()*.1*sz,R()*50,1.05,1)
 mk(sz*.95,sz*1.6,sz*.45,-R()*.1*sz,R()*50,1.05,1)
 // embers: cyclic slots, each rises with a turbulent drift and burns out
 const ne=o.embers??26,E=streakMesh(ne);root.add(E.mesh)
 const ember=col('#ff8a2a'),a=new T.Vector3(),b=new T.Vector3()
 const light=new T.PointLight('#ff8636',0,0,2);root.add(light)
 const emberPos=(i,age,cyc,out)=>{
  const h=k=>hash(i*5.1+k,cyc*2.3+(o.seed??11))
  const r=sz*.45*Math.sqrt(h(1)),th=h(2)*6.283
  const up=sz*(1.2+1.6*h(3))*age+sz*.5*age*age
  out.set(org.x+Math.cos(th)*r+noise1(age*2.2+h(4)*30,1)*sz*.5*age,org.y+sz*.3+up,org.z+Math.sin(th)*r+noise1(age*2.2+h(5)*30,2)*sz*.5*age)
  return out
 }
 return {root,light,update(t,camera){
  camera.updateMatrixWorld()
  const cp=camera.getWorldPosition(D)
  for(const q of tongues){
   // cylindrical billboard: stays upright, turns around Y to face the camera
   q.mesh.lookAt(cp.x,q.mesh.position.y,cp.z)
   const u=q.mesh.material.uniforms;u.time.value=t*q.speed+q.ph;u.sway.value=.12*noise1(t*.5,9)
  }
  for(let i=0;i<ne;i++){
   const life=1.6,ph=t+i*life/ne+life*3,cyc=Math.floor(ph/life),age=ph-cyc*life,hh=hash(i,cyc+.5)
   const L=life*mix(.55,1,hh)
   if(age>L){E.set(i,a,a,ember,0,0);continue}
   emberPos(i,age,cyc,b);emberPos(i,Math.max(0,age-.045),cyc,a)
   const fl=.6+.4*Math.abs(noise1(t*14+i*3,4))
   E.set(i,a,b,ember,3.2*fl*(1-smooth(age/L,.5,1)),.009*(1-.4*age/L))
  }
  E.dirty()
  const f=1+.18*noise1(t*7.5,o.seed??11)+.09*noise1(t*19,(o.seed??11)+3)
  light.intensity=(o.lightI??11)*I0*f
  light.position.set(org.x+noise1(t*3,21)*sz*.08,org.y+sz*.9,org.z+noise1(t*3,22)*sz*.08)
 }}
}

// =====================================================================
// dustBurst: ground ring of dust (footstep, landing, impact): rolls outward low, settles, erodes.
//  origin (on the floor), start, radius m 0.8, count 22, color hex (mid tone), seed, life s 1.6
// =====================================================================
export function dustBurst(scene,o={}){
 const R=rng(o.seed??5),org=o.origin.clone(),rad=o.radius??.8,n=o.count??30,life=o.life??1.6
 const c=col(o.color||'#a89a86'),hi=c.clone().lerp(col('#fff4e0'),.22),dk=c.clone().multiplyScalar(.55)
 const I=puffMesh(n,{colors:['#'+hi.getHexString(),'#'+c.getHexString(),'#'+dk.getHexString()],rim:.82,erode:.3,...o}),root=new T.Group();root.add(I.mesh);scene.add(root)
 // kicked grit: a few short dark specks thrown up and falling back
 const ng=o.grit??10,G=streakMesh(ng);G.mesh.material.blending=T.NormalBlending;G.mesh.renderOrder=1;root.add(G.mesh)
 const P=[]
 for(let i=0;i<n;i++){const ring=i<n*.75
  P.push({ring,th:(i/n)*6.283+R()*.5,far:ring?mix(.75,1.1,R()):mix(0,.3,R()),size:ring?mix(.17,.26,R()):mix(.18,.28,R()),
   lift:ring?mix(.02,.1,R()):mix(.12,.3,R()),k:mix(3.5,5.5,R()),life:life*mix(.65,1,R()),seed:R(),delay:R()*.05})}
 const GR=[];for(let i=0;i<ng;i++)GR.push({th:R()*6.283,v:mix(1.2,2.4,R()),up:mix(1.4,2.6,R())})
 const p=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),gc=c.clone().multiplyScalar(.35)
 const fy=o.floorY??org.y
 return {root,update(t,camera){
  const tau0=t-(o.start??0)
  for(let i=0;i<n;i++){const q=P[i],tau=tau0-q.delay
   if(tau<0||tau>q.life){I.set(i,org,0,0,q.seed,0);continue}
   const go=expOut(tau,q.k),u=tau/q.life,r=rad*q.far*go
   // roll outward along the ground, lift a little, then settle (sink) as it thins
   const sz=rad*q.size*(mix(.25,1,expOut(tau,8))+.5*u)
   p.set(org.x+Math.cos(q.th)*r,org.y+sz*.2+q.lift*rad*go*(1-.5*u)-.15*sz*u,org.z+Math.sin(q.th)*r)
   p.x+=noise1(tau*1.3+q.seed*50,1)*.04*rad;p.z+=noise1(tau*1.3+q.seed*50,2)*.04*rad
   I.set(i,p,sz,smooth(u,.25,.95),q.seed,0)
  }
  I.dirty();puffUniforms(I.mesh.material,camera,o)
  for(let i=0;i<ng;i++){const q=GR[i],tau=tau0
   const pos=(s,out)=>{const y=q.up*s-4.9*s*s;return out.set(org.x+Math.cos(q.th)*q.v*rad*.5*s,org.y+Math.max(0,y)*rad,org.z+Math.sin(q.th)*q.v*rad*.5*s)}
   const land=q.up/4.9
   if(tau<0||tau>land){G.set(i,a,a,gc,0,0);continue}
   pos(tau,b);pos(Math.max(0,tau-.03),a);G.set(i,a,b,gc,1,.007)
  }
  G.dirty()
 }}
}

// =====================================================================
// motes: floating dust in the air: slow drift, slow fall that wraps inside the box, twinkle.
//  box [min,max] Vector3s, count 160, color, seed, size m .006,
//  shaft {from,to,radius} (optional): motes inside the beam are lit and twinkle, outside they are dim
// =====================================================================
export function motes(scene,o={}){
 const R=rng(o.seed??9),[mn,mx]=o.box,n=o.count??160,c=col(o.color||'#ffe9c4'),sz=o.size??.006
 const I=dotMesh(n),root=new T.Group();root.add(I.mesh);scene.add(root)
 const P=[];for(let i=0;i<n;i++)P.push({x:R(),y:R(),z:R(),s:mix(.5,1.4,R()),fall:mix(.015,.05,R()),ph:R()*100,tw:mix(1.5,4,R())})
 const sh=o.shaft,ax=new T.Vector3(),p=new T.Vector3(),size=new T.Vector3().subVectors(mx,mn)
 if(sh)ax.subVectors(sh.to,sh.from)
 const L2=sh?ax.lengthSq():1
 return {root,update(t){
  for(let i=0;i<n;i++){const q=P[i]
   let y=q.y-(q.fall*t)/size.y;y-=Math.floor(y)
   p.set(mn.x+size.x*q.x+noise1(t*.25+q.ph,1)*.12,mn.y+size.y*y,mn.z+size.z*q.z+noise1(t*.25+q.ph,2)*.12)
   let lit=.08
   if(sh){const s=sat(Q.subVectors(p,sh.from).dot(ax)/L2),d=Q.sub(D.copy(ax).multiplyScalar(s)).length(),r=sh.radius*mix(1,1.15,s)
    lit=mix(.06,1,1-smooth(d/r,.6,1.05))*smooth(s,0,.08)*(1-smooth(s,.9,1))}
   // fade at the wrap so motes never pop in or out
   const edge=smooth(y,0,.06)*(1-smooth(y,.94,1))
   const tw=.55+.45*Math.max(0,noise1(t*q.tw+q.ph,3))
   I.set(i,p,c,(o.bright??1.6)*lit*tw*edge,sz*q.s)
  }
  I.dirty()
 }}
}

// =====================================================================
// sparks: burst of bright streaks with drag, gravity and floor bounces; short flash light (.light).
//  origin, start, count 40, seed, dir Vector3 (main direction, default up), speed 4, cone 0..1 .6,
//  floorY 0, color hex
// =====================================================================
export function sparks(scene,o={}){
 const R=rng(o.seed??13),org=o.origin.clone(),n=o.count??40,dir=(o.dir||new T.Vector3(0,1,0)).clone().normalize(),cone=o.cone??.6,sp0=o.speed??4
 const fy=o.floorY??0,hot=col(o.color||'#ffd27a'),root=new T.Group();scene.add(root)
 const S=streakMesh(n),F=dotMesh(1);root.add(S.mesh);root.add(F.mesh)
 const P=[]
 for(let i=0;i<n;i++){
  const v=new T.Vector3(R()*2-1,R()*2-1,R()*2-1).normalize().multiplyScalar(cone).add(dir).normalize().multiplyScalar(sp0*mix(.45,1.3,R()))
  P.push({v,life:mix(.35,1.1,R()),drag:mix(1,2.5,R()),w:mix(.006,.012,R()),delay:R()*.03})
 }
 // the flash light sits off the emitting surface, so it lights the room instead of burning a disc into the wall
 const light=new T.PointLight('#ffc070',0,6,2);light.position.copy(org).addScaledVector(dir,.45);root.add(light)
 const p=new T.Vector3(),vel=new T.Vector3(),tail=new T.Vector3(),orange=col('#ff7a2a'),tmpc=new T.Color()
 const dt=1/240,TRAIL=.03
 return {root,light,update(t){
  const tau0=t-(o.start??0)
  for(let i=0;i<n;i++){const q=P[i],tau=tau0-q.delay
   if(tau<0||tau>q.life){S.set(i,org,org,hot,0,0);continue}
   // re-integrate from the start every frame (pure function of t), with floor bounces
   p.copy(org);vel.copy(q.v);tail.copy(org)
   const steps=Math.ceil(tau/dt)
   for(let k=0;k<steps;k++){const h=Math.min(dt,tau-k*dt)
    vel.multiplyScalar(Math.exp(-q.drag*h));vel.y-=9.8*h;p.addScaledVector(vel,h)
    if(p.y<fy){p.y=fy;vel.y*=-.35;vel.x*=.6;vel.z*=.6}
    if((k+1)*dt<=tau-TRAIL)tail.copy(p)
   }
   const u=tau/q.life
   tmpc.copy(hot).lerp(orange,smooth(u,.15,.7))
   S.set(i,tail,p,tmpc,mix(5,1.2,u)*(1-smooth(u,.75,1)),q.w*(1-.5*u))
  }
  S.dirty()
  const fl=tau0<0?0:Math.exp(-tau0*18)
  F.set(0,org,hot,1.1*fl,.08*(1+tau0*3));F.dirty()
  light.intensity=(o.lightI??8)*fl
 }}
}

// =====================================================================
// lightShaft: soft volumetric-looking beam (additive, no depth write). Fades at both ends
//  and at grazing angles; faint slow streaks inside. from (window), to (floor), radius m, color, opacity
// =====================================================================
const SHAFT_V=`varying vec3 vN,vP;varying vec2 vUv;
void main(){vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(normalMatrix*normal);vUv=uv;gl_Position=projectionMatrix*p;}`
const SHAFT_F=`uniform vec3 color;uniform float opacity,time;varying vec3 vN,vP;varying vec2 vUv;
${NOISE}
void main(){
 float f=abs(dot(normalize(vN),normalize(-vP)));f=pow(f,1.8);
 float y=1.-vUv.y; // 0 at 'from', 1 at 'to'
 float ends=smoothstep(0.,.18,y)*(1.-smoothstep(.62,1.,y));
 float streak=.75+.25*vn(vec2(vUv.x*18.,y*1.5-time*.05));
 gl_FragColor=vec4(color*opacity*f*ends*streak,1.);
}`
export function lightShaft(scene,o={}){
 const from=o.from.clone(),to=o.to.clone(),r=o.radius??.4,dir=new T.Vector3().subVectors(to,from),L=dir.length()
 // three nested shells: a brighter core inside a wide soft beam (reads as volume, not as a tube)
 const root=new T.Group();scene.add(root);const mats=[]
 for(const [k,op] of [[1,1],[.72,.8],[.45,.7]]){
  const g=new T.CylinderGeometry(r*k,r*k*(o.spreadK??1.18),L,40,1,true) // +Y = 'from' after rotation below
  const m=new T.ShaderMaterial({vertexShader:SHAFT_V,fragmentShader:`${SHAFT_F}`,uniforms:{color:{value:col(o.color||'#ffe2b0')},opacity:{value:(o.opacity??.12)*op},time:{value:0}},
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
  const mesh=new T.Mesh(g,m);mesh.renderOrder=5
  mesh.position.copy(from).addScaledVector(dir,.5)
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().negate().normalize())
  root.add(mesh);mats.push(m)
 }
 return {root,update(t){for(const m of mats)m.uniforms.time.value=t}}
}
