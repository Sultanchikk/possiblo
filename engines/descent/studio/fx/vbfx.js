// Fight FX for villain_body (bible §3): every effect is a pure function of time t (scrub-safe, parallel render).
// iceFist, shards/debris (low-poly with ink), lightning (branching arcs, 2-3 frames), shell (gravity bubble with ripple
// rings from impact points, flicker), hitSpark (white anime spikes), shockRing, trenches (skid grooves), drops (hanging
// rain bent into a ring), waterSheet (fountain water hanging in a curved sheet), and HUD: a 2D canvas drawn over the
// frame for the channel devices (live overlay, odometer, chalk arrows and stopwatch, speed lines, radial burst,
// impact-frame lines, scope POV, VHS scan lines, cards).
import * as T from 'three'
import {cel,finish} from '../cast/toon.js'
import {rng,noise1,smooth,smoother} from '../core.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sat=x=>Math.min(1,Math.max(0,x)),mix=(a,b,p)=>a+(b-a)*p
const pulse=(t,a,b)=>t>=a&&t<b

// ---------------------------------------------------------------- ice
// A car-sized fist of faceted crystals. set(pos, dir, scale, t, burst 0..1): burst breaks it into flying shards.
export function iceFist(scene,o={}){
 const R=rng(o.seed??21),g=new T.Group();scene.add(g)
 const mat=cel({lit:'#9fdcff',shade:'#2a5f96'}),core=cel({lit:'#e6f8ff',shade:'#6aa6d6'})
 const parts=[]
 for(let i=0;i<22;i++){const geo=new T.OctahedronGeometry(1,0);geo.scale(.22+.18*R(),.22+.18*R(),.6+.7*R())
  const m=new T.Mesh(geo,i<4?core:mat);const d=v(R()-.5,R()-.5,R()*.8+.2).normalize()
  m.position.copy(d).multiplyScalar(.5+.6*R());m.lookAt(m.position.clone().multiplyScalar(2));g.add(m)
  parts.push({m,home:m.position.clone(),q:m.quaternion.clone(),vel:d.clone().multiplyScalar(6+8*R()).add(v(0,3*R(),0)),spin:v(R()-.5,R()-.5,R()-.5).multiplyScalar(14)})}
 finish(g)
 const q=new T.Quaternion()
 return {root:g,set(pos,dir,scale,t,burst=0,grow=1){
  g.visible=scale>0;if(!g.visible)return
  g.position.copy(pos);g.quaternion.setFromUnitVectors(v(0,0,1),dir.clone().normalize());g.scale.setScalar(scale)
  for(const [i,p] of parts.entries()){const b=burst,gk=sat(grow*1.6-i*.04)
   p.m.position.copy(p.home).addScaledVector(p.vel,b*.5).add(v(0,-4.9*b*b*.25,0))
   q.setFromEuler(new T.Euler(p.spin.x*b,p.spin.y*b,p.spin.z*b));p.m.quaternion.copy(p.q).premultiply(q)
   p.m.scale.setScalar(Math.max(.001,gk*(1-b)**2))}
 }}
}

// ---------------------------------------------------------------- debris and shards
// n low-poly chunks thrown from origin at t0 along dir (cone), ballistic with one bounce on floorY, ink edges.
export function debris(scene,o={}){
 const R=rng(o.seed??31),n=o.count??14,g=new T.Group(),floor=o.floorY??0;scene.add(g)
 const mats=(o.colors||['#5a6278','#3c4255','#7a8299']).map((c,i)=>cel({lit:c,shade:new T.Color(c).multiplyScalar(.45).getStyle()}))
 const P=[]
 for(let i=0;i<n;i++){const geo=(R()<.5?new T.TetrahedronGeometry(1,0):new T.DodecahedronGeometry(1,0));const s=(o.size??.18)*(.4+R())
  geo.scale(s*(.7+.6*R()),s*(.5+.5*R()),s*(.7+.6*R()));const m=new T.Mesh(geo,mats[i%mats.length]);g.add(m)
  const d=(o.dir||v(0,1,0)).clone().normalize().add(v(R()-.5,R()-.5,R()-.5).multiplyScalar(2*(o.cone??.8))).normalize()
  P.push({m,vel:d.multiplyScalar((o.speed??6)*(.5+R())),spin:v(R()-.5,R()-.5,R()-.5).multiplyScalar(18),off:v(R()-.5,R()-.5,R()-.5).multiplyScalar(o.spread??.3),r:s})}
 finish(g)
 return {root:g,update(t,origin=o.origin,t0=o.t0??0){const u=t-t0;g.visible=u>=0&&u<(o.life??3);if(!g.visible)return
  for(const p of P){let x=p.vel.x*u,y=p.vel.y*u-4.9*u*u,z=p.vel.z*u,yy=origin.y+p.off.y+y
   if(yy<floor+p.r*.5){// first bounce: time of impact, then a damped hop and a slide
    const a=-4.9,b=p.vel.y,c=origin.y+p.off.y-floor-p.r*.5,ti=(-b-Math.sqrt(Math.max(0,b*b-4*a*c)))/(2*a),dt=u-ti,vb=-(b+2*a*ti)*.3
    x=p.vel.x*(ti+dt*.4*Math.exp(-dt*2));z=p.vel.z*(ti+dt*.4*Math.exp(-dt*2));yy=floor+p.r*.5+Math.max(0,vb*dt-4.9*dt*dt)}
   p.m.position.set(origin.x+p.off.x+x,yy,origin.z+p.off.z+z);const k=Math.min(u,1.2);p.m.rotation.set(p.spin.x*k,p.spin.y*k,p.spin.z*k)}}}
}

// ---------------------------------------------------------------- lightning
// strike(from,to,t,t0): a branching white-violet arc visible for 3 frames from t0 (flickers on frame 2), then an afterglow.
export function lightning(scene,o={}){
 const g=new T.Group();scene.add(g)
 const coreM=new T.MeshBasicMaterial({color:new T.Color('#ffffff').multiplyScalar(2.2)}),glowM=new T.MeshBasicMaterial({color:new T.Color('#b49cff').multiplyScalar(1.6),transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false})
 const cache=new Map()
 function bolt(from,to,seed,thin=1){const R=rng(seed),pts=[from.clone()],n=14,d=to.clone().sub(from),L=d.length(),side=v().crossVectors(d,v(0,1,0)).normalize(),up=v().crossVectors(side,d).normalize()
  for(let i=1;i<n;i++){const u=i/n,j=L*.07*Math.sin(Math.PI*u);pts.push(from.clone().addScaledVector(d,u).addScaledVector(side,(R()-.5)*2*j).addScaledVector(up,(R()-.5)*2*j))}
  pts.push(to.clone());const out=[pts]
  for(let b=0;b<3;b++){const k=2+Math.floor(R()*(n-5)),p0=pts[k],bd=d.clone().normalize().add(side.clone().multiplyScalar((R()-.5)*1.6)).add(up.clone().multiplyScalar((R()-.5)*1.2)).normalize(),bl=L*(.12+.15*R()),bp=[p0.clone()]
   for(let i=1;i<=5;i++)bp.push(p0.clone().addScaledVector(bd,bl*i/5).addScaledVector(side,(R()-.5)*bl*.25));out.push(bp)}
  const grp=new T.Group()
  out.forEach((p,i)=>{const c=new T.CatmullRomCurve3(p,false,'chordal',0);grp.add(new T.Mesh(new T.TubeGeometry(c,p.length*3,(i?.03:.06)*thin,5,false),coreM));const gm=new T.Mesh(new T.TubeGeometry(c,p.length*3,(i?.12:.25)*thin*(thin<1?.5:1),6,false),glowM);gm.userData.noInk=true;grp.add(gm)})
  grp.traverse(m=>m.userData.noInk=true);return grp}
 return {root:g,update(t,strikes){for(const c of g.children)c.visible=false
  for(const s of strikes){const f=(t-s.t0)*30;if(f<0||f>=3)continue
   const key=s.seed+'|'+(f>=1.5?1:0);let b=cache.get(key);if(!b){b=bolt(s.from,s.to,s.seed+(f>=1.5?7:0),s.thin??1);cache.set(key,b);g.add(b)}b.visible=true}}}
}

// ---------------------------------------------------------------- gravity shell
// A thin refracting bubble (never a coloured glow, bible §1): a faint white fresnel edge, ripple rings from up to
// four impact points, and a flicker (off frames) when he is tired.
export function shell(scene,o={}){
 const U={hits:{value:[0,1,2,3].map(()=>new T.Vector4(0,0,0,-99))},time:{value:0},alpha:{value:0},flick:{value:0}}
 const mat=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform vec4 hits[4];uniform float time,alpha,flick;varying vec3 vW,vN;
  void main(){vec3 vd=normalize(cameraPosition-vW);float fr=pow(1.-abs(dot(vd,normalize(vN))),3.);
   float ring=0.;for(int i=0;i<4;i++){float age=time-hits[i].w;if(age<0.||age>.6)continue;float d=distance(vW,hits[i].xyz);
    float r=age*5.5;float b=exp(-pow((d-r)/.05,2.))+.7*exp(-pow((d-r*.6)/.04,2.))+.5*exp(-pow((d-r*.33)/.03,2.));ring+=b*(1.-age/.6);}
   float a=(.015+.22*fr+ring*.85)*alpha*(1.-flick);if(a<.01)discard;gl_FragColor=vec4(vec3(.92,.95,1.),a);}`})
 const m=new T.Mesh(new T.SphereGeometry(1,48,32),mat);m.userData.noInk=true;m.renderOrder=5;scene.add(m)
 return {root:m,update(t,center,radius,hits,on=1,flick=0){m.position.copy(center);m.scale.set(radius*.75,radius,radius*.75);U.time.value=t;U.alpha.value=on;U.flick.value=flick
  for(let i=0;i<4;i++){const h=hits[i];U.hits.value[i].set(h?h.p.x:0,h?h.p.y:0,h?h.p.z:0,h?h.t:-99)}m.visible=on>0&&flick<.5}}
}

// ---------------------------------------------------------------- hit spark and shock ring
const spikeTex=(()=>{let tex;return()=>{if(tex)return tex;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),R=rng(5)
 g.translate(128,128);for(const [col,w] of [['#0b0a1c',1.18],['#ffffff',1]])for(let i=0;i<11;i++){const a=i/11*Math.PI*2+R()*.3,L=(60+60*R())*w,W=(9+6*R())*w;g.fillStyle=col;g.beginPath();g.moveTo(Math.cos(a+1.57)*W,Math.sin(a+1.57)*W);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.lineTo(Math.cos(a-1.57)*W,Math.sin(a-1.57)*W);g.closePath();g.fill()}
 g.fillStyle='#fff';g.beginPath();g.arc(0,0,22,0,7);g.fill();tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}})()
export function hitSparks(scene){
 const pool=[0,1,2,3,4,5].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:spikeTex(),transparent:true,depthTest:false,depthWrite:false}));s.renderOrder=20;scene.add(s);return s})
 return {update(t,list){pool.forEach(s=>s.visible=false);list.forEach((h,i)=>{const s=pool[i];if(!s)return;const u=(t-h.t)/(h.life??.2);if(u<0||u>1)return
  s.visible=true;s.position.copy(h.p);const k=(h.size??1)*(u<.25?mix(.4,1.2,u/.25):mix(1.2,.6,(u-.25)/.75));s.scale.setScalar(k);s.material.rotation=h.rot??0;s.material.opacity=1-Math.max(0,u-.7)/.3})}}
}
export function shockRings(scene){
 const mk=()=>{const m=new T.Mesh(new T.RingGeometry(.92,1,64),new T.MeshBasicMaterial({color:'#f4f6ff',transparent:true,side:T.DoubleSide,depthWrite:false}));m.userData.noInk=true;scene.add(m);return m}
 const pool=[0,1,2,3,4,5].map(mk)
 return {update(t,list){pool.forEach(m=>m.visible=false);list.forEach((r,i)=>{const m=pool[i];if(!m)return;const u=(t-r.t)/(r.life??.35);if(u<0||u>1)return
  m.visible=true;m.position.copy(r.p);m.lookAt(r.p.clone().add(r.n||v(0,1,0)));const s=(r.size??3)*(1-(1-u)**3);m.scale.setScalar(Math.max(.01,s));m.material.opacity=(1-u)*.9})}}
}

// ---------------------------------------------------------------- skid trenches
// Two grooves carved behind the heels from a to the current point: dark cut, a light lip of broken paving.
export function trenches(scene,o={}){
 const g=new T.Group();scene.add(g)
 const cut=new T.MeshBasicMaterial({color:'#0a0c14'}),lip=cel({lit:'#7c86a2',shade:'#2a3044'})
 const grooves=[-1,1].map(s=>{const a=new T.Mesh(new T.PlaneGeometry(1,1),cut);a.rotation.x=-Math.PI/2;a.userData.noInk=true;g.add(a)
  const l=[-1,1].map(k=>{const m=new T.Mesh(new T.BoxGeometry(1,1,1),lip);g.add(m);return m});return {s,a,l}})
 finish(g)
 return {root:g,update(a,b,width=.34){const d=b.clone().sub(a);d.y=0;const L=d.length();g.visible=L>.05;if(!g.visible)return
  const yaw=Math.atan2(d.x,d.z),side=v(Math.cos(yaw),0,-Math.sin(yaw))
  for(const G of grooves){const c=a.clone().add(b).multiplyScalar(.5).addScaledVector(side,G.s*width/2);c.y=.012
   G.a.position.copy(c);G.a.rotation.set(-Math.PI/2,0,yaw);G.a.scale.set(.13,L,1)
   G.l.forEach((m,k)=>{m.position.copy(c).addScaledVector(side,(k?1:-1)*.085);m.position.y=.025;m.rotation.set(0,yaw,0);m.scale.set(.05,.05,L)})}}}
}

// ---------------------------------------------------------------- hanging drops
// n raindrops that stop in mid-air; with ring>0 they bend into a ring (radius r) around a point (the finger).
export function drops(scene,o={}){
 const n=o.count??90,R=rng(o.seed??41),geo=new T.SphereGeometry(1,8,6);geo.scale(.012,.03,.012)
 const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#cfe6ff'}),n);m.userData.noInk=true;m.frustumCulled=false;scene.add(m)
 const P=[...Array(n)].map((_,i)=>({a:i/n*Math.PI*2+R()*.2,r:.7+.6*R(),y:(R()-.5)*1.2,ry:(R()-.5)*.08,ph:R()*6}))
 const M=new T.Matrix4(),q=new T.Quaternion(),s=v(1,1,1)
 return {root:m,update(t,c,ring,radius=.35,drift=0){m.visible=ring>0;if(!m.visible)return
  P.forEach((p,i)=>{const rr=mix(p.r*1.6,radius*(1+p.ry*2),ring),yy=mix(p.y,p.ry,ring)+.01*Math.sin(t*1.3+p.ph)*drift
   const pos=v(c.x+Math.cos(p.a)*rr,c.y+yy,c.z+Math.sin(p.a)*rr);q.setFromAxisAngle(v(0,0,1),0);s.set(1,mix(1,.55,ring),1);M.compose(pos,q,s);m.setMatrixAt(i,M)});m.instanceMatrix.needsUpdate=true}}
}

// ---------------------------------------------------------------- fountain water sheet
// The water a body tears through hangs behind it as a curved translucent sheet with glinting drops (slow motion).
export function waterSheet(scene){
 const geo=new T.PlaneGeometry(1,1,24,10),base=geo.attributes.position.array.slice()
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{a:{value:0},t:{value:0}},
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float a,t;varying vec2 vU;void main(){float e=smoothstep(0.,.12,vU.y)*smoothstep(1.,.7,vU.y)*smoothstep(0.,.08,vU.x)*smoothstep(1.,.92,vU.x);
   float streak=.5+.5*sin(vU.x*60.+vU.y*8.);float edge=smoothstep(.85,1.,vU.y);
   vec3 c=mix(vec3(.45,.62,.85),vec3(.9,.97,1.),.35*streak+edge);gl_FragColor=vec4(c,a*e*(.35+.35*streak));}`})
 const m=new T.Mesh(geo,mat);m.userData.noInk=true;m.frustumCulled=false;scene.add(m)
 return {root:m,update(t,from,to,k,h=1.4){m.visible=k>0;if(!m.visible)return;mat.uniforms.a.value=k;const P=geo.attributes.position,d=to.clone().sub(from)
  for(let i=0;i<P.count;i++){const u=base[i*3]+.5,w=base[i*3+1]+.5,p=from.clone().addScaledVector(d,u);p.y+=w*h*Math.sin(Math.PI*u)+.3;p.x+=Math.sin(u*9+t)*.05;P.setXYZ(i,p.x,p.y,p.z)}
  P.needsUpdate=true}}
}

// ---------------------------------------------------------------- HUD (screen-space 2D, drawn over the frame)
// hud(S) -> {ctx, W, H, clear(), commit()}; helpers draw the channel devices on ctx in pixels.
export function hud(S){
 const c=document.createElement('canvas');c.width=S.W;c.height=S.H
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const plane=new T.Mesh(new T.PlaneGeometry(S.W,S.H),new T.MeshBasicMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false}))
 plane.position.set(S.W/2,-S.H/2,0);S.overlay.add(plane)
 return {ctx,W:S.W,H:S.H,clear(){ctx.clearRect(0,0,S.W,S.H)},commit(){tex.needsUpdate=true}}
}
const FONT='"DejaVu Sans","Arial Black",sans-serif'
// rolling odometer: digits roll from 0 to value (eased) in Kirito purple with an ink edge
export function odometer(ctx,x,y,text,k,size=96){
 ctx.save();ctx.font=`900 ${size}px ${FONT}`;ctx.textBaseline='alphabetic';let cx=x
 for(const ch of text){const w=ctx.measureText(ch).width
  if(/\d/.test(ch)){const tgt=+ch,roll=tgt+10*Math.round(2*(1-k)),pos=roll*(1-smoother(k,0,1))+tgt*smoother(k,0,1),fr=pos-Math.floor(pos),d0=((Math.floor(pos)%10)+10)%10,d1=(d0+1)%10
   ctx.save();ctx.beginPath();ctx.rect(cx-4,y-size*.92,w+8,size*1.1);ctx.clip()
   for(const [d,off] of [[d0,-fr],[d1,1-fr]]){ctx.lineWidth=size*.12;ctx.strokeStyle='#0b0a1c';ctx.strokeText(d,cx,y+off*size);ctx.fillStyle='#9b6cff';ctx.fillText(d,cx,y+off*size)}
   ctx.restore()}
  else{ctx.lineWidth=size*.12;ctx.strokeStyle='#0b0a1c';ctx.strokeText(ch,cx,y);ctx.fillStyle='#9b6cff';ctx.fillText(ch,cx,y)}
  cx+=w}
 ctx.restore()}
// live-broadcast overlay: frame corners, LIVE tag with a blinking red dot, channel bug, optional lower third
export function liveOverlay(ctx,W,H,t,lower){
 ctx.save();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=5;const m=60,l=90
 for(const [x,y,sx,sy] of [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){ctx.beginPath();ctx.moveTo(x,y+sy*l);ctx.lineTo(x,y);ctx.lineTo(x+sx*l,y);ctx.stroke()}
 ctx.fillStyle='#d8202a';ctx.fillRect(110,96,150,54);ctx.fillStyle='#fff';ctx.font=`900 38px ${FONT}`;ctx.fillText('LIVE',140,138)
 if((t*1.6)%1<.6){ctx.beginPath();ctx.arc(126,123,9,0,7);ctx.fill()}
 ctx.font=`800 30px ${FONT}`;ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillText('CITYWATCH 24',W-380,136)
 ctx.fillStyle='rgba(255,255,255,.6)';ctx.font=`600 24px ${FONT}`;const s=Math.floor(t)%60;ctx.fillText(`REC 00:12:${String(41+s).padStart(2,'0')}`,W-380,170)
 if(lower){ctx.fillStyle='rgba(12,14,26,.82)';ctx.fillRect(110,H-230,760,96);ctx.fillStyle='#d8202a';ctx.fillRect(110,H-230,14,96)
  ctx.fillStyle='#fff';ctx.font=`900 46px ${FONT}`;ctx.fillText(lower,146,H-166)}
 ctx.restore()}
// round scope POV with a red recording dot
export function scope(ctx,W,H,t,k){ctx.save();ctx.fillStyle=`rgba(4,6,12,${.92*k})`;ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(W/2,H/2,H*.46,0,7,true);ctx.fill()
 ctx.strokeStyle=`rgba(255,255,255,${.8*k})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(W/2,H/2,H*.46,0,7);ctx.stroke()
 for(const a of [0,1,2,3]){const r=H*.46,an=a*Math.PI/2;ctx.beginPath();ctx.moveTo(W/2+Math.cos(an)*r*.86,H/2+Math.sin(an)*r*.86);ctx.lineTo(W/2+Math.cos(an)*r*.98,H/2+Math.sin(an)*r*.98);ctx.stroke()}
 ctx.beginPath();ctx.moveTo(W/2-30,H/2);ctx.lineTo(W/2+30,H/2);ctx.moveTo(W/2,H/2-30);ctx.lineTo(W/2,H/2+30);ctx.stroke()
 if((t*1.6)%1<.6){ctx.fillStyle='#e0242c';ctx.beginPath();ctx.arc(W/2+H*.33,H/2-H*.33,14,0,7);ctx.fill()}ctx.restore()}
// speed lines: thin white streaks parallel to dir (or radial around a centre when radial=true)
export function speedLines(ctx,W,H,t,k,o={}){if(k<=0)return;const R=rng(o.seed??3+Math.floor(t*15));ctx.save();ctx.strokeStyle=`rgba(255,255,255,${.75*k})`;ctx.lineCap='round'
 const n=o.count??46
 for(let i=0;i<n;i++){ctx.lineWidth=1+3*R()
  if(o.radial){const a=R()*Math.PI*2,r0=(o.r0??.32)*H+R()*H*.15,r1=r0+H*(.25+.5*R());const cx=o.cx??W/2,cy=o.cy??H/2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke()}
  else{const ang=o.angle??0,y=R()*H,x=R()*W,l=W*(.1+.3*R()),dx=Math.cos(ang)*l,dy=Math.sin(ang)*l;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);ctx.stroke()}}
 ctx.restore()}
// chalk: a hand-drawn white line (jittered) and chalk text
export function chalkLine(ctx,pts,k,seed=1){const R=rng(seed);ctx.save();ctx.strokeStyle='rgba(245,245,240,.92)';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round'
 const L=[];for(let i=1;i<pts.length;i++)L.push(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const tot=L.reduce((a,b)=>a+b,0);let left=tot*sat(k)
 ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length&&left>0;i++){const f=Math.min(1,left/L[i-1]);left-=L[i-1];ctx.lineTo(mix(pts[i-1][0],pts[i][0],f)+(R()-.5)*2,mix(pts[i-1][1],pts[i][1],f)+(R()-.5)*2)}ctx.stroke();ctx.restore()}
export function chalkArrow(ctx,a,b,k,seed){chalkLine(ctx,[a,b],k,seed);if(k<.98)return;const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const s of [-1,1])chalkLine(ctx,[b,[b[0]-Math.cos(ang+s*.45)*34,b[1]-Math.sin(ang+s*.45)*34]],1,seed+s)}
export function chalkText(ctx,x,y,text,k,size=64){ctx.save();ctx.globalAlpha=sat(k*3);ctx.font=`700 ${size}px ${FONT}`;ctx.fillStyle='rgba(245,245,240,.95)';ctx.fillText(text,x,y);ctx.restore()}
// VHS rewind: scan lines, a rolling tracking band, chroma split, REW tag
export function vhs(ctx,W,H,t,k){if(k<=0)return;ctx.save();ctx.globalAlpha=k;ctx.fillStyle='rgba(0,0,0,.22)';for(let y=0;y<H;y+=4)ctx.fillRect(0,y,W,2)
 const by=((t*900)%(H+200))-100;const gr=ctx.createLinearGradient(0,by-60,0,by+60);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(0,by-60,W,120)
 const R=rng(Math.floor(t*30));for(let i=0;i<14;i++){ctx.fillStyle=`rgba(${R()<.5?'255,80,120':'80,200,255'},.25)`;ctx.fillRect(R()*W,R()*H,40+R()*300,2+R()*3)}
 ctx.font=`900 64px ${FONT}`;ctx.fillStyle='#fff';ctx.fillText('◀◀ REW',90,140);ctx.restore()}
// title card text centred (cream on a dark band)
export function card(ctx,W,H,text,k){if(k<=0)return;ctx.save();ctx.globalAlpha=sat(k);ctx.fillStyle='rgba(8,9,16,.55)';ctx.fillRect(0,H/2-90,W,180);ctx.font=`900 88px ${FONT}`;ctx.textAlign='center';ctx.lineWidth=10;ctx.strokeStyle='#0b0a1c';ctx.strokeText(text,W/2,H/2+30);ctx.fillStyle='#f3ead6';ctx.fillText(text,W/2,H/2+30);ctx.restore()}
// impact frame lines: radial black lines from a point (drawn on the inverted post frame)
export function impactLines(ctx,W,H,cx,cy,seed){const R=rng(seed);ctx.save();ctx.fillStyle='rgba(8,8,16,.9)';for(let i=0;i<60;i++){const a=R()*Math.PI*2,w=.004+.012*R(),r0=H*(.12+.2*R());ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a-w)*W*1.5,cy+Math.sin(a-w)*W*1.5);ctx.lineTo(cx+Math.cos(a+w)*W*1.5,cy+Math.sin(a+w)*W*1.5);ctx.fill()}ctx.restore()}
// project a world point to HUD pixels
export function toScreen(cam,p,W,H){const q=p.clone().project(cam);return [(q.x+1)/2*W,(1-q.y)/2*H,q.z<1]}

// ---------------------------------------------------------------- epic impact (user 2026-12-19: "нужен эффект удара прям эпичного")
// A layered anime impact at a contact point, all pure functions of t:
//  frame 0-1: white core flash + a point light that lights the set; frames 1-8: layered spike bursts (hot orange outer,
//  white inner, ink edges) redrawn every 2 frames (hand-drawn boil), long thin kira rays, a jagged shock wave ring and a
//  thin outer ring; then the bursts shrink and break into flecks. Screen-space radial lines come from impactHud().
const burstTex=(()=>{const cache=new Map();return(variant,kind)=>{const key=kind+variant;if(cache.has(key))return cache.get(key)
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),R=rng(97+variant*13+(kind==='rays'?500:0));g.translate(256,256)
 if(kind==='burst'){
  const layers=[['#0b0a1c',1.0,1.16],['#ff7a1e',.98,1.0],['#ffd65a',.8,.84],['#ffffff',.62,.64]]
  const spikes=[...Array(15)].map((_,i)=>({a:i/15*Math.PI*2+(R()-.5)*.3,L:.55+.45*R(),W:.07+.05*R()}))
  for(const [col,k,w] of layers){g.fillStyle=col;g.beginPath()
   spikes.forEach((s,i)=>{const L=s.L*240*k,W=s.W*w,a0=s.a-W,a1=s.a+W,r0=70*k
    if(!i)g.moveTo(Math.cos(a0)*r0,Math.sin(a0)*r0);else g.lineTo(Math.cos(a0)*r0,Math.sin(a0)*r0)
    g.lineTo(Math.cos(s.a)*L,Math.sin(s.a)*L);g.lineTo(Math.cos(a1)*r0,Math.sin(a1)*r0)})
   g.closePath();g.fill()}
  const gr=g.createRadialGradient(0,0,0,0,0,90);gr.addColorStop(0,'#fff');gr.addColorStop(.6,'#fff8e0');gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,90,0,7);g.fill()}
 else if(kind==='rays'){for(let i=0;i<40;i++){const a=R()*Math.PI*2,r0=40+R()*60,r1=180+R()*76,w=.004+.01*R();g.fillStyle=i%5?'rgba(255,255,255,.95)':'rgba(255,190,90,.95)';g.beginPath();g.moveTo(Math.cos(a-w)*r0,Math.sin(a-w)*r0);g.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);g.lineTo(Math.cos(a+w)*r0,Math.sin(a+w)*r0);g.fill()}}
 else if(kind==='wave'){g.lineJoin='round';const J=[...Array(97)].map(()=>R());for(const [col,lw] of [['rgba(11,10,28,.8)',11],['#ffffff',6]]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(let i=0;i<=96;i++){const a=i/96*Math.PI*2,r=228+(J[i%96]-.5)*7;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.stroke()}}
 else if(kind==='glow'){const gr=g.createRadialGradient(0,0,0,0,0,256);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,230,180,.7)');gr.addColorStop(1,'rgba(255,160,80,0)');g.fillStyle=gr;g.fillRect(-256,-256,512,512)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;cache.set(key,tex);return tex}})()
export function impacts(scene,o={}){
 const mk=(blend=T.NormalBlending)=>{const s=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,depthWrite:false,blending:blend}));s.renderOrder=30;s.visible=false;scene.add(s);return s}
 const N=o.max??4,pool=[...Array(N)].map(()=>({glow:mk(T.AdditiveBlending),rays:mk(),wave:mk(),burst:mk(),burst2:mk(),light:(()=>{const l=new T.PointLight('#ffe2b0',0,40,1.6);scene.add(l);return l})()}))
 return {update(t,list,fps=30){
  pool.forEach(p=>{for(const k of ['glow','rays','wave','burst','burst2'])p[k].visible=false;p.light.intensity=0})
  list.slice(0,N).forEach((h,i)=>{const P=pool[i],f=(t-h.t)*fps,S=h.size??1.6;if(f<0||f>16)return
   const boil=Math.floor(f/2),u=f/16
   // core glow + light: frames 0-3
   if(f<5){P.glow.visible=true;P.glow.material.map=burstTex(0,'glow');P.glow.position.copy(h.p);P.glow.scale.setScalar(S*(f<1?3.2:2.6-f*.4));P.glow.material.opacity=1-f/5}
   P.light.position.copy(h.p);P.light.intensity=f<6?(h.light??900)*(1-f/6):0
   // spike bursts, boiling every 2 frames
   if(f<11){for(const [k,sc,ph] of [['burst',1,0],['burst2',.7,1]]){const s=P[k];s.visible=true;s.material.map=burstTex((boil+ph+h.seed)%4,'burst');s.position.copy(h.p)
     const grow=f<2?mix(.5,1.15,f/2):mix(1.15,.55,(f-2)/9);s.scale.setScalar(S*sc*2*grow);s.material.rotation=(h.seed*.7+boil*.35+ph*.6);s.material.opacity=f<8?1:1-(f-8)/3}}
   // kira rays: long, thin, frames 1-9
   if(f>=1&&f<10){P.rays.visible=true;P.rays.material.map=burstTex(boil%3,'rays');P.rays.position.copy(h.p);P.rays.scale.setScalar(S*mix(2.6,4.2,u*1.6));P.rays.material.opacity=1-Math.max(0,f-6)/4}
   // jagged shock wave: expands frames 1-16
   if(f>=1){P.wave.visible=true;P.wave.material.map=burstTex(boil%2,'wave');P.wave.position.copy(h.p);const e=1-(1-u)**2.5;P.wave.scale.setScalar(S*mix(.8,5,e));P.wave.material.opacity=(1-u)**1.5*.85}})}}
}
// screen-space impact lines around the projected contact: dense radial streaks + speed ring, for frames 0-8
export function impactHud(ctx,W,H,cam,p,t,t0,fps=30,seed=1){const f=(t-t0)*fps;if(f<0||f>8)return;const [cx,cy,front]=toScreen(cam,p,W,H);if(!front)return
 const R=rng(seed+Math.floor(f/2)*7),k=1-f/8;ctx.save()
 for(let i=0;i<90;i++){const a=R()*Math.PI*2,r0=H*(.16+.12*R()+.06*f/8),r1=r0+H*(.25+.6*R())*k,w=1+5*R()*k;ctx.strokeStyle=i%4?`rgba(255,255,255,${.85*k})`:`rgba(255,180,80,${.8*k})`;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke()}
 ctx.restore()}

// ================================================================ FX level 2 (user 2026-12-19: "не упрощай", reference-level hits)
// crater: the ground breaks under a heavy hit or landing. Paving plates (two rings of wedges) tilt up around the
// contact, hot seams glow between them, radial cracks run out, a raised rim. update(t, origin, t0, k=size).
export function crater(scene,o={}){
 const R=rng(o.seed??61),g=new T.Group();scene.add(g)
 const slab=cel({lit:o.color||'#454c60',shade:'#1a1e2a'}),seamM=new T.MeshBasicMaterial({color:new T.Color('#ffb060').multiplyScalar(1.6)}),crackM=new T.MeshBasicMaterial({color:'#0a0c14'})
 const plates=[]
 // each slab hangs on a pivot at its inner edge, so it tips up like broken paving pushed out of the ground
 for(const [r0,r1,n] of [[.05,.55,6],[.55,1.15,10],[1.15,1.75,14]]){for(let i=0;i<n;i++){const a0=(i+R()*.15)/n*Math.PI*2,a1=(i+1-R()*.15)/n*Math.PI*2,am=(a0+a1)/2,sh=new T.Shape()
   const pts=[[r0,a0],[r1,a0+(R()-.5)*.08],[r1,a1+(R()-.5)*.08],[r0,a1]].map(([r,a])=>[Math.cos(a)*r-Math.cos(am)*r0,Math.sin(a)*r-Math.sin(am)*r0])
   pts.forEach(([x,y],k)=>k?sh.lineTo(x,y):sh.moveTo(x,y));const geo=new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2)
   const pv=new T.Group();pv.position.set(Math.cos(am)*r0,-.02,-Math.sin(am)*r0);g.add(pv);const m=new T.Mesh(geo,slab);pv.add(m)
   const edge=new T.Mesh(new T.BoxGeometry(.04,.02,(r1-r0)*.9),seamM);edge.userData.noInk=true;edge.position.set(Math.cos(am)*(r1-r0)/2,.11,-Math.sin(am)*(r1-r0)/2);edge.rotation.y=am+Math.PI/2;edge.rotateY(Math.PI/2);pv.add(edge)
   plates.push({m:pv,am,r0,r1,tilt:(.18+.32*R())*(r0>.1?1:.4),lift:.02+.06*R(),spin:(R()-.5)*.3})}}
 const seams=[];for(let i=0;i<22;i++){const a=R()*Math.PI*2,l=.6+R()*1.2,m=new T.Mesh(new T.PlaneGeometry(.05,l),seamM);m.rotation.x=-Math.PI/2;m.rotation.z=a;m.position.set(Math.cos(a)*l/2,.015,-Math.sin(a)*l/2);m.userData.noInk=true;g.add(m);seams.push(m)}
 const cracks=[];for(let i=0;i<16;i++){const a=R()*Math.PI*2,l=1.8+R()*2.6,m=new T.Mesh(new T.PlaneGeometry(.035,l),crackM);m.rotation.x=-Math.PI/2;m.rotation.z=a+(R()-.5)*.3;m.userData.noInk=true;g.add(m);cracks.push({m,a,l})}
 finish(g)
 return {root:g,update(t,origin,t0,k=1){const u=t-t0;g.visible=u>=0;if(!g.visible)return;g.position.copy(origin);g.position.y=(origin.y||0)+.002;g.scale.setScalar(k)
  const e=1-Math.exp(-u*14)
  for(const p of plates){const tilt=p.tilt*e*(1+.15*Math.exp(-u*3)*Math.sin(u*22))
   const ax=v(-Math.sin(p.am),0,-Math.cos(p.am));p.m.quaternion.setFromAxisAngle(ax,tilt);p.m.position.y=-.02+p.lift*e}
  const glow=Math.max(0,1-u/2.5);seamM.color.setRGB(1.6*glow+.1,.69*1.6*glow+.05,.38*1.6*glow+.03);for(const s of seams)s.visible=glow>.05
  for(const c of cracks){const l=c.l*Math.min(1,u*6);c.m.scale.y=Math.max(.01,l/c.l);c.m.position.set(Math.cos(c.a)*l/2,.012,-Math.sin(c.a)*l/2)}}}
}
// grit: many small chunks and gravel bits with motion stretch, thrown from a point; instanced, bounces once.
export function grit(scene,o={}){
 const n=o.count??160,R=rng(o.seed??71),geo=new T.TetrahedronGeometry(1,0)
 const m=new T.InstancedMesh(geo,cel({lit:o.color||'#7c849c',shade:'#232838'}),n);m.frustumCulled=false;scene.add(m);finish(m)
 const P=[...Array(n)].map(()=>{const d=(o.dir||v(0,1,0)).clone().normalize().add(v(R()-.5,R()-.5,R()-.5).multiplyScalar(2*(o.cone??1))).normalize();return {v:d.multiplyScalar((o.speed??7)*(.3+R())),s:(o.size??.05)*(.4+R()*1.2),spin:v(R(),R(),R()).multiplyScalar(20),off:v(R()-.5,R()*.3,R()-.5).multiplyScalar(o.spread??.3)}})
 const M=new T.Matrix4(),q=new T.Quaternion(),sc=v(),p=v(),floor=o.floorY??0
 return {root:m,update(t,origin,t0){const u=t-t0;m.visible=u>=0&&u<(o.life??2.2);if(!m.visible)return
  P.forEach((a,i)=>{let y=origin.y+a.off.y+a.v.y*u-4.9*u*u,k=u;const vy=a.v.y-9.8*u
   if(y<floor){const tb=(a.v.y+Math.sqrt(a.v.y*a.v.y+19.6*(origin.y+a.off.y-floor)))/9.8,d=u-tb;k=tb+d*.3*Math.exp(-d*3);y=floor+Math.max(0,1.5*d-4.9*d*d)}
   p.set(origin.x+a.off.x+a.v.x*k,Math.max(floor+a.s*.3,y),origin.z+a.off.z+a.v.z*k)
   const sp=Math.hypot(a.v.x,vy,a.v.z),str=y>floor+.05?1+Math.min(3,sp*.12):1
   q.setFromEuler(new T.Euler(a.spin.x*Math.min(u,.8),a.spin.y*Math.min(u,.8),a.spin.z*Math.min(u,.8)));sc.set(a.s,a.s*str,a.s);M.compose(p,q,sc);m.setMatrixAt(i,M)})
  m.instanceMatrix.needsUpdate=true}}
}
// trail: a camera-facing ribbon through recent positions of a moving thing (fist, diving body, flying body).
// update(points newest-first, cam); colour fades along the tail.
export function trail(scene,o={}){
 const N=o.points??16,geo=new T.BufferGeometry(),P=new Float32Array(N*2*3),A=new Float32Array(N*2),idx=[]
 for(let i=0;i<N-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('alpha',new T.BufferAttribute(A,1));geo.setIndex(idx)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:o.additive?T.AdditiveBlending:T.NormalBlending,uniforms:{c:{value:new T.Color(o.color||'#e8f4ff').multiplyScalar(o.bright??1)}},
  vertexShader:`attribute float alpha;varying float vA;void main(){vA=alpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 c;varying float vA;void main(){gl_FragColor=vec4(c,vA);}`})
 const m=new T.Mesh(geo,mat);m.frustumCulled=false;m.userData.noInk=true;m.renderOrder=6;scene.add(m)
 return {root:m,update(pts,cam,w=o.width??.5,alpha=1){m.visible=pts&&pts.length>1&&alpha>0;if(!m.visible)return;const n=Math.min(N,pts.length),cp=cam.position
  for(let i=0;i<N;i++){const k=Math.min(i,n-1),a=pts[Math.max(0,k-1)],b=pts[Math.min(n-1,k+1)],p=pts[k],tg=b.clone().sub(a),view=cp.clone().sub(p),side=v().crossVectors(tg,view).normalize().multiplyScalar(w*(1-k/n)*.5)
   P.set(p.clone().add(side).toArray(),i*6);P.set(p.clone().sub(side).toArray(),i*6+3);const al=alpha*(1-k/(n-1))**1.4;A[i*2]=A[i*2+1]=al}
  geo.attributes.position.needsUpdate=true;geo.attributes.alpha.needsUpdate=true}}
}
// focus ticks (reference look): short white wedges pointing at the subject around a ring, plus a dark tunnel vignette.
export function focusTicks(ctx,W,H,cx,cy,k,seed=3,tunnel=.6){if(k<=0)return;const R=rng(seed);ctx.save()
 const g=ctx.createRadialGradient(cx,cy,H*.25,cx,cy,H*.95);g.addColorStop(0,'rgba(10,6,14,0)');g.addColorStop(1,`rgba(20,8,14,${tunnel*k})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2+R()*.12,r0=H*(.36+.06*R()),r1=r0+H*(.05+.05*R()),w=.012+.01*R()
  ctx.fillStyle=`rgba(255,255,255,${.95*k})`;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a+w)*r1,cy+Math.sin(a+w)*r1);ctx.lineTo(cx+Math.cos(a-w)*r1,cy+Math.sin(a-w)*r1);ctx.fill()}
 ctx.restore()}
