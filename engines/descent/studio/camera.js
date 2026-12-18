// Studio camera rig: keyed shots with spline moves, constant drift, impact shake, collision clamp.
// shot = {t0,t1, pos:[[u,V3]...] or fn(u), aim:[[u,V3]...] or fn(u), lens:[[u,mm]...], roll, drift, ease}
// Positions may be functions of (u,t) so they can follow a character. u is eased by shot.ease ('inout','out','in','lin').
import * as T from 'three'
import {noise1} from './core.js'
const sat=x=>Math.min(1,Math.max(0,x))
const EASE={inout:q=>q*q*q*(q*(q*6-15)+10),out:q=>1-(1-q)**3,in:q=>q*q*q,lin:q=>q}
function keyed(k,u,t){
 if(typeof k==='function')return k(u,t)
 if(!Array.isArray(k)||!Array.isArray(k[0]))return k
 if(u<=k[0][0])return val(k[0][1],t);if(u>=k.at(-1)[0])return val(k.at(-1)[1],t)
 // Catmull-Rom through the keys (C1-smooth moves, never a kinked linear blend)
 let i=0;while(u>k[i+1][0])i++
 const p=j=>val(k[Math.min(k.length-1,Math.max(0,j))][1],t),f=(u-k[i][0])/(k[i+1][0]-k[i][0])
 const a=p(i-1),b=p(i),c=p(i+1),d=p(i+2)
 if(typeof b==='number'){const f2=f*f,f3=f2*f;return .5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f2+(-a+3*b-3*c+d)*f3)}
 const r=new T.Vector3(),f2=f*f,f3=f2*f
 return r.copy(b).multiplyScalar(2).addScaledVector(c.clone().sub(a),f).addScaledVector(a.clone().multiplyScalar(2).addScaledVector(b,-5).addScaledVector(c,4).sub(d),f2).addScaledVector(b.clone().multiplyScalar(3).sub(a).addScaledVector(c,-3).add(d),f3).multiplyScalar(.5)
}
const val=(x,t)=>typeof x==='function'?x(t):x.clone?x.clone():x
export function rig(S,world,shots,o={}){
 const impacts=o.impacts||[] // [{t, amp, dir?}]
 const notes=new Map()
 return {
  shotAt:t=>shots.find(s=>t>=s.t0&&t<s.t1)||shots.at(-1),
  apply(t){
   const sh=this.shotAt(t),u0=sat((t-sh.t0)/(sh.t1-sh.t0)),u=(EASE[sh.ease||'inout'])(u0)
   const pos=keyed(sh.pos,u,t).clone(),aim=keyed(sh.aim,u,t).clone()
   const mm=keyed(sh.lens??35,u,t),roll=keyed(sh.roll??0,u,t)
   // constant drift: the camera is never dead still (reference: 1-2 px/frame)
   const dr=sh.drift??.012
   pos.x+=dr*noise1(t*.7,1);pos.y+=dr*noise1(t*.6,2);pos.z+=dr*noise1(t*.65,3)
   aim.x+=dr*.5*noise1(t*.5,4);aim.y+=dr*.5*noise1(t*.55,5)
   // impact shake: decaying, high frequency, mostly vertical
   let shake=0
   for(const im of impacts){const d=t-im.t;if(d<0||d>.6)continue;shake+=im.amp*Math.exp(-d*9)}
   if(shake){pos.x+=shake*noise1(t*38,7);pos.y+=shake*noise1(t*41,8);aim.x+=shake*.6*noise1(t*36,9);aim.y+=shake*.6*noise1(t*40,10)}
   // collision: never inside a solid, never behind a wall looking through it
   let note=null
   if(world&&sh.clamp!==false){const c=world.clampCamera(pos,aim,{radius:.15,ignore:sh.ignore,avoid:o.avoid?o.avoid(t):[],minDist:sh.minDist??.6});if(c.note){note=c.note;if(!notes.has(sh.name))notes.set(sh.name,c.note)}pos.copy(c.p)}
   S.cam.position.copy(pos);S.cam.up.set(0,1,0);S.cam.lookAt(aim);S.cam.rotateZ(roll+shake*.4*noise1(t*30,11))
   S.cam.fov=2*Math.atan(12/mm)*180/Math.PI;S.cam.updateProjectionMatrix()
   const focus=sh.focus?keyed(sh.focus,u,t):aim
   return {shot:sh,focus:pos.distanceTo(focus),note,aperture:sh.aperture??(mm>45?.06:mm>30?.035:.015)}
  },
  notes
 }
}
