// Cel rain for studio scenes (bible §1, §3.3, §3.4; rule 7: flat cel look, never photo particles).
// rain(scene, {area:Box3, density, seed, wind, puddles, edges, floorY, color}) ->
//   {root, update(t,cam), hang(t,center,radius,k), lift(k), set({lift,hang})}
//  * streaks at three depths: far (whole area, thin), mid (a box around the camera), near (close, wide, few);
//    drops live only inside `area` (an alley, a street, outside a window) and wrap deterministically in t;
//  * splashes: crowns + ripple rings on the floor around the camera, re-seeded every cycle from a hash;
//  * drips: drops swell on edges ({a,b} segments, e.g. gutters, the dumpster lid, a fire escape), fall, splash;
//  * hang(tFreeze, center, radius, k): every drop near `center` stops at its tFreeze position; with k the drops
//    bend into a ring of `radius` around the point (in the plane facing the camera) and the rest stay as short
//    frozen lines; k = 0 releases them; call it every frame before update (k 0..1, eased by the scene);
//  * lift(k): the water of each puddle ({p, r}) rises as hanging drops (slow spin and bob); k 0 = in the puddle.
// Pure function of t: every random value is drawn from rng(seed) at build time.
import * as T from 'three'
import {rng,noise1,smooth,smoother} from '../core.js'
import {toon} from '../sets/toon.js'

const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7+.123)*43758.5453;return s-Math.floor(s)}
const wrap=(x,lo,len)=>lo+((x-lo)%len+len)%len

export function rain(scene,o={}){
 const area=o.area||new T.Box3(new T.Vector3(-20,0,-20),new T.Vector3(20,14,20)),R=rng((o.seed??5)*977+3)
 const dens=o.density??1,wind=(o.wind||new T.Vector3(.8,0,.3)).clone(),floorY=o.floorY??area.min.y,fall=o.speed??10
 const root=new T.Group();root.name='rain';scene.add(root)
 const col=new T.Color(o.color||'#b8c8e6')
 // ---- streak layers: instanced quads oriented along the fall, facing the camera ----
 const LAYERS=[
  {name:'far',n:Math.round(2600*dens),box:null,len:.3,w:.006,op:.3},
  {name:'mid',n:Math.round(1600*dens),box:new T.Vector3(14,10,14),len:.32,w:.0035,op:.4},
  {name:'near',n:Math.round(300*dens),box:new T.Vector3(5,4,5),len:.36,w:.0028,op:.45},
 ].filter(L=>L.n>0)
 for(const L of LAYERS){L.d=[];for(let i=0;i<L.n;i++)L.d.push([R(),R(),R(),.8+.45*R()])
  const g=new T.BufferGeometry(),pos=new Float32Array(L.n*12),idx=[]
  for(let i=0;i<L.n;i++){const b=i*4;idx.push(b,b+1,b+2,b,b+2,b+3)}
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx)
  L.mat=new T.MeshBasicMaterial({color:col,transparent:true,opacity:L.op,depthWrite:false,side:T.DoubleSide,fog:true})
  L.mesh=new T.Mesh(g,L.mat);L.mesh.frustumCulled=false;L.mesh.renderOrder=3;root.add(L.mesh)}
 // ---- drops (hanging, lifted puddle water, drips): cel spheres with a bright rim ----
 const dropMat=toon({color:'#8fb0dc',emissive:'#1c3050',rim:.8,rimColor:'#e8f2ff'})
 const sphere=new T.SphereGeometry(1,10,8)
 const puddles=o.puddles||[],LIFT=[]
 for(const[pi,pd]of puddles.entries()){const n=Math.max(6,Math.round(pd.r*pd.r*70*(o.liftDensity??1)))
  for(let i=0;i<n;i++){const a=R()*6.283,rr=pd.r*Math.sqrt(R());LIFT.push({x:pd.p.x+Math.cos(a)*rr,z:pd.p.z+Math.sin(a)*rr,y0:(pd.p.y??floorY)+.01,h:.06+1.35*R()**1.6,s:.008+.008*R(),ph:R()*40,delay:R()*.35,pi,keep:R()})}}
 const liftI=new T.InstancedMesh(sphere,dropMat,Math.max(1,LIFT.length));liftI.frustumCulled=false;liftI.castShadow=false;root.add(liftI)
 const edges=o.edges||[],DRIP=[]
 for(const e of edges){const L=e.a.distanceTo(e.b),n=Math.max(1,Math.round(L*(e.rate??2.5)))
  for(let i=0;i<n;i++){const u=R();DRIP.push({p:e.a.clone().lerp(e.b,u),per:.7+1.6*R(),ph:R()*5,floor:e.floor??floorY,s:.018+.012*R()})}}
 const dripI=new T.InstancedMesh(sphere,dropMat,Math.max(1,DRIP.length));dripI.frustumCulled=false;root.add(dripI)
 // hang set: drops that stop in the air around the point (ring + frozen field); visible only while hanging
 const NH=o.hangDrops??140,HANG=[]
 for(let i=0;i<NH;i++){const ring=i<NH*.45,u=R(),a=R()*6.283,b=Math.acos(2*R()-1),d=ring?1:1.25+2.6*Math.cbrt(R())
  HANG.push({ring,ang:i/(NH*.45)*6.283+(R()-.5)*.12,off:(R()-.5)*.12,dir:new T.Vector3(Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)),d,s:.6+.6*R(),ph:R()*30,len:1.6+1.4*R()})}
 const hangI=new T.InstancedMesh(sphere,dropMat,NH);hangI.frustumCulled=false;root.add(hangI)
 const e1=new T.Vector3(),e2=new T.Vector3()
 // ---- splashes: crowns (flared open cylinders) + flat ripple rings ----
 const NS=Math.round((o.splashes??180)*dens)
 const crownM=new T.MeshBasicMaterial({color:col.clone().multiplyScalar(1.1),transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide})
 const ringM=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide})
 const crownI=new T.InstancedMesh(new T.CylinderGeometry(1,.35,1,9,1,true),crownM,NS+DRIP.length),ringI=new T.InstancedMesh(new T.RingGeometry(.82,1,22).rotateX(-Math.PI/2),ringM,NS+DRIP.length)
 crownI.frustumCulled=ringI.frustumCulled=false;root.add(crownI,ringI)
 const SPL=[];for(let i=0;i<NS;i++)SPL.push({per:.35+.4*R(),ph:R()*3})
 // ---- state set by the scene each frame ----
 let H=null,liftK=0,liftFrac=1,liftPrev=0
 const M=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),P=new T.Vector3(),Z=new T.Vector3(),I4=new T.Quaternion()
 const vd=new T.Vector3(),side=new T.Vector3(),ax=new T.Vector3(),tmp=new T.Vector3(),rp=new T.Vector3()
 const size=area.getSize(new T.Vector3())
 // position of drop d of layer L at time tt (inside its box, then clipped to the area)
 function dropAt(L,d,tt,c,out){const[a,b,e,sp]=d,vy=fall*sp
  if(!L.box){out.set(wrap(area.min.x+a*size.x+wind.x*tt*sp,area.min.x,size.x),wrap(area.min.y+b*size.y-vy*tt,area.min.y,size.y),wrap(area.min.z+e*size.z+wind.z*tt*sp,area.min.z,size.z));return true}
  const B=L.box,lo=tmp.set(c.x-B.x/2,c.y-B.y/2,c.z-B.z/2)
  out.set(wrap(a*B.x+wind.x*tt*sp,lo.x,B.x),wrap(b*B.y-vy*tt,lo.y,B.y),wrap(e*B.z+wind.z*tt*sp,lo.z,B.z))
  return area.containsPoint(out)}
 function update(t,cam){
  const c=cam?cam.position:area.getCenter(new T.Vector3())
  if(cam)cam.getWorldDirection(vd);else vd.set(0,0,-1)
  const hk=H?smoother(H.k,0,1):0
  for(const L of LAYERS){const pos=L.mesh.geometry.attributes.position.array
   for(let i=0;i<L.n;i++){const d=L.d[i],sp=d[3];let tt=t,len=L.len*sp,ok
    // hanging: drops near the centre use the freeze time; then bend toward the ring
    let w=0
    if(H&&H.k>0){ok=dropAt(L,d,H.t,c,P);const dist=P.distanceTo(H.c);w=hk*(1-smooth(dist,H.r*2.6,H.r*4.2));if(w>.001)tt=t+(H.t-t)*Math.min(1,w*1.6)}
    ok=dropAt(L,d,tt,c,P);if(!ok||P.distanceToSquared(c)<1.44||(w>.35)){pos.fill(0,i*12,i*12+12);continue}   // never on the lens; the hang set replaces streaks near the point
    ax.set(wind.x*sp,-fall*sp,wind.z*sp).normalize()
    if(w>.001){rp.copy(P).sub(H.c);rp.addScaledVector(vd,-rp.dot(vd));const dr=rp.length()||1e-4
     const ringW=w*(1-smooth(dr,H.r*1.9,H.r*2.6))
     if(ringW>0){tmp.copy(rp).multiplyScalar(H.r*(1+.08*(hash(i,7)-.5))/dr).add(H.c).addScaledVector(vd,(P.clone().sub(H.c)).dot(vd)*.15);P.addScaledVector(tmp.sub(P),ringW)
      ax.lerp(rp.clone().normalize().cross(vd).normalize(),ringW).normalize()}   // ring drops lie along the ring
     len*=1-.78*w}
    side.crossVectors(ax,vd);if(side.lengthSq()<1e-6)side.set(1,0,0);side.normalize().multiplyScalar(L.w*(1+.6*(w>.5)))
    const hx=ax.x*len,hy=ax.y*len,hz=ax.z*len,b=i*12
    pos[b]=P.x-side.x;pos[b+1]=P.y-side.y;pos[b+2]=P.z-side.z
    pos[b+3]=P.x+side.x;pos[b+4]=P.y+side.y;pos[b+5]=P.z+side.z
    pos[b+6]=P.x+side.x-hx;pos[b+7]=P.y+side.y-hy;pos[b+8]=P.z+side.z-hz
    pos[b+9]=P.x-side.x-hx;pos[b+10]=P.y-side.y-hy;pos[b+11]=P.z-side.z-hz}
   L.mesh.geometry.attributes.position.needsUpdate=true}
  // hang set
  if(H&&H.k>0){e1.crossVectors(vd,new T.Vector3(0,1,0));if(e1.lengthSq()<1e-6)e1.set(1,0,0);e1.normalize();e2.crossVectors(e1,vd).normalize()
   HANG.forEach((q,i)=>{const kk=smooth(hk,q.ring?.15:0,q.ring?1:.6),r=H.r
    let sc=.011*q.s*kk
    if(q.ring){const a=q.ang;P.copy(H.c).addScaledVector(e1,Math.cos(a)*r*(1+q.off)).addScaledVector(e2,Math.sin(a)*r*(1+q.off))
     tmp.copy(e1).multiplyScalar(-Math.sin(a)).addScaledVector(e2,Math.cos(a));Q.setFromUnitVectors(ax.set(0,1,0),tmp)    // ring drops stretch along the ring
     P.y+=(1-kk)*.4;hangI.setMatrixAt(i,M.compose(P,Q,S.set(sc,sc*2.2,sc)))}
    else{P.copy(H.c).addScaledVector(q.dir,q.d*r*1.4);P.y+=.002*Math.sin(t*1.3+q.ph)
     Q.setFromUnitVectors(ax.set(0,1,0),tmp.set(wind.x*.08,-1,wind.z*.08).normalize());hangI.setMatrixAt(i,M.compose(P,Q,S.set(sc*.8,sc*q.len,sc*.8)))}})}
  else HANG.forEach((q,i)=>hangI.setMatrixAt(i,M.compose(P.set(0,-50,0),I4,Z.set(0,0,0))))
  hangI.instanceMatrix.needsUpdate=true
  // lifted puddle water
  LIFT.forEach((q,i)=>{const k=smoother(liftK,q.delay*.6,q.delay*.6+.65)
   if(k<=.001||q.keep>liftFrac){liftI.setMatrixAt(i,M.compose(P.set(q.x,q.y0,q.z),I4,Z.set(0,0,0)));return}
   const k2=smoother(liftPrev,q.delay*.6,q.delay*.6+.65),vel=Math.abs(k-k2)*q.h*30   // m/s: motion stretch
   const y=q.y0+q.h*k+.03*Math.sin(t*1.7+q.ph)*k,sx=q.s*(1+.15*Math.sin(t*2.3+q.ph))
   P.set(q.x+.02*noise1(t*.8+q.ph,1)*k,y,q.z+.02*noise1(t*.8+q.ph,2)*k);Q.setFromAxisAngle(tmp.set(.3,1,.2).normalize(),t*.9+q.ph)
   liftI.setMatrixAt(i,M.compose(P,I4,S.set(sx,q.s*(1.45+Math.min(3,vel*.6)),sx)))})
  liftI.instanceMatrix.needsUpdate=true
  // drips: swell 55 % of the period, fall under gravity, splash on the floor
  let si=0
  DRIP.forEach((q,i)=>{const u=((t+q.ph)%q.per)/q.per,tf=(u-.55)*q.per,hgt=q.p.y-q.floor
   const tFall=Math.sqrt(2*Math.max(.01,hgt)/9.81)
   if(u<.55){const s=q.s*smooth(u,0,.5);dripI.setMatrixAt(i,M.compose(P.set(q.p.x,q.p.y-s,q.p.z),I4,S.set(s,s*1.25,s)))}
   else if(tf<tFall){const y=q.p.y-.5*9.81*tf*tf;dripI.setMatrixAt(i,M.compose(P.set(q.p.x,y,q.p.z),I4,S.set(q.s*.8,q.s*(1.3+2*tf),q.s*.8)))}
   else dripI.setMatrixAt(i,M.compose(P,I4,Z.set(0,0,0)))
   const age=tf-tFall;splashAt(si++,q.p.x,q.floor,q.p.z,age,.18,i+900)})
  dripI.instanceMatrix.needsUpdate=true
  // rain splashes on the floor around the camera, inside the area
  SPL.forEach((q,i)=>{const ph=t/q.per+q.ph,cyc=Math.floor(ph),u=ph-cyc
   const x=c.x+(hash(i,cyc)-.5)*18,z=c.z+(hash(cyc,i+.5)-.5)*18
   if(x<area.min.x||x>area.max.x||z<area.min.z||z>area.max.z||(H&&H.k>.3&&Math.hypot(x-H.c.x,z-H.c.z)<H.r*4)){hideSplash(si++);return}
   splashAt(si++,x,floorY,z,u*q.per,q.per,i)})
  crownI.instanceMatrix.needsUpdate=ringI.instanceMatrix.needsUpdate=true
 }
 function hideSplash(i){M.compose(P.set(0,-50,0),I4,Z.set(0,0,0));crownI.setMatrixAt(i,M);ringI.setMatrixAt(i,M)}
 function splashAt(i,x,y,z,age,life,seed){
  if(age<0||age>life){hideSplash(i);return}
  const u=age/life,r=.035+.11*smooth(u,0,1),hc=.04*Math.sin(Math.PI*Math.min(1,u*1.6))
  crownI.setMatrixAt(i,M.compose(P.set(x,y+hc/2,z),I4,S.set(r*.7,Math.max(.001,hc),r*.7)))
  const rr=.03+.16*smooth(u,0,1);ringI.setMatrixAt(i,M.compose(P.set(x,y+.006,z),I4,S.set(rr,1,rr)))}
 return {root,update,
  hang(tFreeze,center,radius=.3,k=1){H=k>0?{t:tFreeze,c:center.clone(),r:radius,k}:null},
  lift(k,kPrev){liftK=Math.max(0,Math.min(1,k));liftPrev=kPrev??liftK},
  set(p){if(p.lift!=null){liftK=p.lift;liftPrev=p.liftPrev??p.lift}if(p.liftFrac!=null)liftFrac=p.liftFrac;if(p.wind)wind.copy(p.wind)}}
}
