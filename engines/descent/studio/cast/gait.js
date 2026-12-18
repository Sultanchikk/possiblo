// Walk generator for the studio hero. Feet are planted on fixed points of the path (no sliding):
// the stride is a function of travelled distance s, so any speed curve keeps the feet locked.
// path(s) -> Vector3 on the floor (y = floor height), s in metres along the path; dist(t) -> s.
import * as T from 'three'
import {HERO,STAND} from './hero.js'
import {stand} from './poses.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sat=x=>Math.min(1,Math.max(0,x))
const sm=(t,a,b)=>{const q=sat((t-a)/(b-a));return q*q*(3-2*q)},smr=q=>q*q*q*(q*(q*6-15)+10)
// Polyline path through points, parametrised by arc length (Catmull-Rom centripetal, sampled).
export function pathThrough(points){
 const c=new T.CatmullRomCurve3(points,false,'centripetal'),len=c.getLength()
 return {len,at:s=>c.getPointAt(Math.min(1,Math.max(0,s/len))),tan:s=>c.getTangentAt(Math.min(1,Math.max(0,s/len)))}
}
// Distance over time: accelerate, cruise, decelerate (eased, no linear starts).
export function travel(t0,t1,len,acc=.45){
 const T_=t1-t0,a=Math.min(acc,T_/2.2),vmax=len/(T_-a)
 return t=>{const u=t-t0;if(u<=0)return 0;if(u>=T_)return len
  if(u<a)return vmax*u*u/(2*a);if(u>T_-a){const r=T_-u;return len-vmax*r*r/(2*a)}return vmax*(u-a/2)}
}
export function walk(path,dist,o={}){
 const L=o.step||.46,width=o.width||.13,floor=o.floor||0
 const frameAt=(s,dx,y=0)=>{const p=path.at(s),t=path.tan(s),side=v(t.z,0,-t.x);return p.clone().addScaledVector(side,dx).setY(floor+y)}
 const yawAt=s=>{const t=path.tan(s);return Math.atan2(t.x,t.z)}
 function foot(s,off,d){
  const S=s+off,k=Math.floor(S/(2*L)),ph=S/(2*L)-k,stanceEnd=.62
  const plant=j=>Math.min(path.len,Math.max(0,2*L*j+.6*L-off))
  if(ph<stanceEnd){const ps=plant(k);return {p:frameAt(ps,d*width,HERO.sole),yaw:yawAt(ps),pitch:0,swing:0}}
  const u=(ph-stanceEnd)/(1-stanceEnd),a=plant(k),b=plant(k+1),h=smr(u)
  const p=frameAt(a+(b-a)*h,d*width,HERO.sole+.11*Math.sin(Math.PI*u)**1.2)
  return {p,yaw:yawAt(a+(b-a)*h),pitch:-.5*Math.sin(Math.PI*u)*(1-u)+.25*Math.sin(Math.PI*u)*u,swing:Math.sin(Math.PI*u)}
 }
 return (t,extra={})=>{
  const s=dist(t),speed=(dist(t+.02)-dist(t-.02))/.04,go=sat(speed/1.2)
  const yaw=yawAt(s),q=new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw)
  const fL=foot(s,0,-1),fR=foot(s,L,1)
  const ph=(s/L)%1,bob=Math.cos(ph*2*Math.PI)
  const base=path.at(s)
  const root=base.clone().setY(floor+HERO.sole+(HERO.thigh+HERO.shin)*.985+.02+.006*Math.sin(t*2.1))
  root.addScaledVector(v(1,0,0).applyQuaternion(q),.018*go*Math.sin(ph*Math.PI)*(fL.swing>0?-1:1))
  // pelvis height from foot reach: the hip never goes higher than the planted legs allow (natural bob)
  const legMax=(HERO.thigh+HERO.shin)*.993
  for(const [f,d] of [[fL,-1],[fR,1]]){if(f.swing>0)continue
   const hip=v(d*HERO.hip,-.02,0).applyQuaternion(q).add(root),dx=Math.hypot(f.p.x-hip.x,f.p.z-hip.z)
   const allow=f.p.y+Math.sqrt(Math.max(0,legMax*legMax-dx*dx))+.02
   if(root.y>allow)root.y=allow}
  root.y=Math.max(root.y,floor+STAND-.09)
  const W=(x,y,z)=>v(x,y,z).applyQuaternion(q).add(root)
  const sw=Math.sin((s/(2*L))*2*Math.PI+.4)*go
  let P={root,yaw,lean:.035*go,bend:.02+.015*go,twist:-.09*sw,side:0,headPitch:-.04*go,headYaw:.06*sw,
   footL:fL,footR:fR,
   handL:{p:W(-.24,-.27+.06*Math.max(0,sw),.03+.27*sw),curl:.35,angle:-.1-.35*sw},
   handR:{p:W(.24,-.27+.06*Math.max(0,-sw),.03-.27*sw),curl:.35,angle:.1+.35*sw},face:extra.face||{}}
  // ease into a standing pose when stopped (start and end of the walk)
  const rest=1-go
  if(rest>0&&o.settle!==false){const st=stand(base.x,base.z,yaw,t,{floor,face:extra.face})
   const blend=(a,b)=>a.clone().lerp(b,rest*rest)
   P.root=blend(P.root,st.root);P.handL.p=blend(P.handL.p,st.handL.p);P.handR.p=blend(P.handR.p,st.handR.p)}
  return P
 }
}
// Foot strikes of a walk (for dust, sound, camera accents): [{t, side, p}] where a swing ends.
export function strikes(go,t0,t1,hz=120){
 const out=[];let prev=go(t0)
 for(let i=1;i<=Math.round((t1-t0)*hz);i++){const t=t0+i/hz,P=go(t)
  for(const k of ['footL','footR'])if(prev[k].swing>0&&P[k].swing===0)out.push({t,side:k,p:P[k].p.clone()})
  prev=P}
 return out
}
