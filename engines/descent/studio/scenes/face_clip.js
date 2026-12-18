// Face test clip (5 s): the hero with face K (light-blue eyes, bolt highlight) in the apartment, medium close-up.
// Blinks, a saccade, talking, then smile -> sad -> serious -> angry -> shock -> smile, with head acting.
import * as T from 'three'
import {studio,v,smooth,smoother,noise1} from '../core.js'
import {World} from '../world.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
import {room} from '../sets/rooms.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true}),world=new World()
 const R=room(S.scene,world,{type:'apartment',seed:7,time:'day'}),A=R.anchors
 const W=R.walkable
 const free=(p,r=.45)=>{for(let k=0;k<200;k++){const a=k*2.4,d=.12*Math.sqrt(k),q=p.clone().add(v(Math.cos(a)*d,0,Math.sin(a)*d))
  q.x=Math.max(W.min.x+r,Math.min(W.max.x-r,q.x));q.z=Math.max(W.min.z+r,Math.min(W.max.z-r,q.z));if(world.clearAt('stage',q,r-.24))return q}return p.clone()}
 const w0=A.window.clone().sub(A.windowLight).setY(0).normalize()
 const spot=free(A.windowLight.clone().addScaledVector(w0,-1.1),.5)
 const toWin=A.window.clone().sub(spot).setY(0).normalize(),yaw=Math.atan2(toWin.x,toWin.z) // faces the window light; the room is behind him
 const fw=v(Math.sin(yaw),0,Math.cos(yaw)),sd=v(fw.z,0,-fw.x)
 LIGHT.keyDir.value.copy(A.sunDir).negate().normalize()
 const hero=createHero(S.scene,{tone:'black',face:'K',hoodie:true})
 // emotion envelope: on between a and b with soft edges
 const env=(t,a,b,e=.18)=>smoother(t,a-e,a+e)*(1-smoother(t,b-e,b+e))
 const blinkAt=[.55,2.75,4.95-.4],blinkF=t=>Math.max(...blinkAt.map(b=>1-Math.min(1,Math.abs(t-b)/.07)))
 function face(t){
  const lookX=env(t,.75,1.25,.05)*.7-env(t,3.55,4.0,.06)*.35
  return {blink:blinkF(t),look:[lookX,-.15*env(t,3.0,3.55)+.1*env(t,4.55,4.85)],
   talk:env(t,1.1,2.0,.08)*(.5+.5*Math.abs(Math.sin(t*17)))*(.6+.4*noise1(t*6,3)),
   smile:env(t,1.8,2.95)+smoother(t,4.85,5.1),sad:env(t,3.0,3.55),squint:env(t,3.55,4.0)*.85+env(t,4.0,4.55)*.3,
   angry:env(t,4.0,4.55),shock:env(t,4.55,4.85,.05)}
 }
 function pose(t){
  const f=face(t),P=stand(spot.x,spot.z,yaw,t,{face:f});P.t=t
  P.headYaw=.18*f.look[0]+.05*noise1(t*.8,1)
  P.headPitch=-.12*f.sad+.1*f.shock-.05*f.angry+.04*f.smile+.03*Math.sin(t*1.7)
  P.lean=.05*f.angry-.03*f.shock;P.bend=(P.bend||0)+.06*f.sad
  hero.pose(P,world)
 }
 const head=()=>{const p=new T.Vector3();hero.head.getWorldPosition(p);return p}
 return {duration:5.4,fps:30,draw(t){
  pose(t)
  const h=head(),drift=.04*Math.sin(t*.5)
  const cam=h.clone().addScaledVector(fw,1.85-.15*t/5.4).addScaledVector(sd,.28+drift).add(v(0,-.05,0))
  const c=world.clampCamera(cam,h,{radius:.15,avoid:hero.last().proxies,minDist:.5})
  S.cam.position.copy(c.p);S.cam.lookAt(h.clone().add(v(0,-.12,0)));S.cam.fov=2*Math.atan(12/50)*180/Math.PI;S.cam.updateProjectionMatrix()
  R.update(t);lightFrame(S.cam,S.H)
  S.set({focus:S.cam.position.distanceTo(h),aperture:.02,glowCut:.92,grain:.008,vignette:.3});S.frame(t)}}
}
