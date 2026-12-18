// Pose builders for the studio hero (world space). All curves are eased; holds keep a breath.
import * as T from 'three'
import {HERO,STAND} from './hero.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
// local offset (in the character's yaw frame) -> world
export function frame(root,yaw){const q=new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw);return (x,y,z)=>v(x,y,z).applyQuaternion(q).add(root)}
export function stand(x,z,yaw=0,t=0,o={}){
 const breath=Math.sin(t*2.1)*.006,floor=o.floor||0
 const root=v(x,floor+STAND-.012+breath,z),W=frame(v(x,floor,z),yaw),R=frame(root,yaw)
 return {root,yaw,bend:.04+breath,headPitch:o.headPitch||0,headYaw:o.headYaw||0,
  footL:{p:W(-.13,HERO.sole,.02),yaw:yaw-.12},footR:{p:W(.13,HERO.sole,.02),yaw:yaw+.12},
  handL:{p:R(-.27,-.25+breath,.05),curl:.35,angle:-.12},handR:{p:R(.27,-.25+breath,.05),curl:.35,angle:.12},face:o.face||{}}
}
// Head aim toward a world point (yaw/pitch relative to the body), limited like a real neck; eyes take the rest.
export function aimHead(P,target,w=1){
 const head=P.root.clone();head.y+=.95
 const d=target.clone().sub(head),yaw=Math.atan2(d.x,d.z)-(P.yaw||0),pitch=-Math.atan2(d.y,Math.hypot(d.x,d.z))
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),y=wrap(yaw)
 const hy=Math.max(-1.1,Math.min(1.1,y))*w,hp=Math.max(-.5,Math.min(.45,pitch))*w
 P.headYaw=(P.headYaw||0)*(1-w)+hy*.8;P.twist=(P.twist||0)+hy*.2;P.headPitch=(P.headPitch||0)*(1-w)+hp
 P.face=Object.assign({},P.face,{look:[Math.max(-1,Math.min(1,(y-hy)*2)),Math.max(-1,Math.min(1,-(pitch-hp)*2))]})
 return P
}
// Blend two poses (eased weight); vectors lerp, angles lerp on the short way.
export function blendPose(A,B,w){
 const out={...A},L=(a,b)=>a+(b-a)*w,ang=(a=0,b=0)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*w
 out.root=A.root.clone().lerp(B.root,w)
 for(const k of ['yaw','headYaw'])out[k]=ang(A[k],B[k])
 for(const k of ['lean','bend','twist','side','headPitch','headRoll'])out[k]=L(A[k]||0,B[k]||0)
 for(const k of ['footL','footR','handL','handR']){const a=A[k],b=B[k];out[k]={...a,p:a.p.clone().lerp(b.p,w),yaw:ang(a.yaw,b.yaw),pitch:L(a.pitch||0,b.pitch||0),curl:L(a.curl??.3,b.curl??.3),angle:L(a.angle||0,b.angle||0)}}
 const fa=A.face||{},fb=B.face||{};out.face={};for(const k of new Set([...Object.keys(fa),...Object.keys(fb)]))if(k!=='look')out.face[k]=L(fa[k]||0,fb[k]||0)
 out.face.look=[L((fa.look||[0,0])[0],(fb.look||[0,0])[0]),L((fa.look||[0,0])[1],(fb.look||[0,0])[1])]
 return out
}
