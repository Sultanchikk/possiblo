// Set kit test: apartment (0-2 s) then warehouse (2-4 s), each with a slow high three-quarter camera drift.
// The camera goes through world.clampCamera every frame. Logs the registered solid count of each set.
import * as T from 'three'
import {studio,v,smoother,mix} from '../core.js'
import {World} from '../world.js'
import {room} from '../sets/rooms.js'
export function build(canvas,cfg={}){
 const S=studio(canvas,{fov:40,shadows:true,near:.05,far:120})
 S.scene.background=new T.Color('#0b0d1c')
 const time=new URLSearchParams(location.search).get('time')||'day'
 const wA=new World(),wB=new World()
 const A=room(S.scene,wA,{type:'apartment',seed:3,time,openSide:'south'})
 const B=room(S.scene,wB,{type:'warehouse',seed:5,time,openSide:'south'})
 console.log(`SOLID apartment ${wA.solids.length}, warehouse ${wB.solids.length}`)
 const shots=[
  {set:A,world:wA,t0:0,t1:2,p0:v(2.4,2.1,3.3),p1:v(.9,1.95,3.45),q0:v(-.6,.55,-1.2),q1:v(.2,.6,-1.6),focus:4.2},
  {set:B,world:wB,t0:2,t1:4,p0:v(-2.0,3.4,5.8),p1:v(-.3,3.15,5.7),q0:v(-1.0,.6,-2.4),q1:v(.6,.8,-2.8),focus:8},
 ]
 let noted=new Set()
 return {duration:4,fps:30,draw(t){
  const sh=shots.find(s=>t<s.t1)||shots[1]
  A.root.visible=sh.set===A;B.root.visible=sh.set===B
  const u=smoother(t,sh.t0,sh.t1),pos=sh.p0.clone().lerp(sh.p1,u),tgt=sh.q0.clone().lerp(sh.q1,u)
  const c=sh.world.clampCamera(pos,tgt);if(c.note&&!noted.has(c.note)){noted.add(c.note);console.log('CAM_ '+c.note)}
  S.cam.position.copy(c.p);S.cam.lookAt(tgt)
  sh.set.update(t)
  S.set({focus:sh.focus,aperture:.0016,ink:.95,glow:.3,glowCut:.82,vignette:.34,grain:.014})
  S.frame(t)}}
}
