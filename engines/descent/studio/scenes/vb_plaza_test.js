// Plaza set test (villain_body c01/c11/c12): a 6 s look at sets/plaza.js in the night rain.
// Shot 1 (0-3.6 s): slow rising dolly from the fountain side toward the tower block, the giant LED screen
// playing the WANTED news frame, drones circling, flags, steam, both stands. Shot 2 (3.6-6 s): closer, across the
// café terrace, its tables and the standing crowd behind the barrier (depth of field on). Shot 3 (6-8 s): the
// front stand's near rows (real 3D extras), cheering and filming, then ducking at 7 s (crowdAct).
// From 1.8 s the screen cracks from its lower centre (checks the crack overlay). No characters.
import * as T from 'three'
import {studio,v,smooth} from '../core.js'
import {World} from '../world.js'
import {rig} from '../camera.js'
import {plaza} from '../sets/plaza.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true,near:.1,far:900}),world=new World()
 S.scene.background=new T.Color('#070a14')
 const SET=plaza(S.scene,world,{seed:808,camera:S.cam})
 const shots=[
  {name:'plaza_wide',t0:0,t1:3.6,lens:[[0,20],[1,22]],pos:[[0,v(9,2.4,15)],[1,v(4,6.5,12.5)]],aim:[[0,v(-1,11,-30)],[1,v(0,14,-34)]],ease:'inout',drift:.03,aperture:.004,focus:v(0,14,-34)},
  {name:'terrace',t0:3.6,t1:6,lens:[[0,30],[1,32]],pos:[[0,v(-21.5,1.8,12)],[1,v(-20.5,2.3,9)]],aim:[[0,v(-34,2.2,-6)],[1,v(-33,2.8,-10)]],ease:'inout',drift:.02,aperture:.012,focus:v(-30,1.4,1)},
 {name:'front_stand',t0:6,t1:8,lens:[[0,28],[1,30]],pos:[[0,v(-3,1.7,13.5)],[1,v(-2.4,1.75,14.2)]],aim:[[0,v(1,1.9,24)],[1,v(1.2,2,24)]],ease:'inout',drift:.015,aperture:.01,focus:v(0,1.6,22.5)},
 ]
 const cam=rig(S,world,shots,{})
 function draw(t){
  const c=cam.apply(t)
  SET.screen.crack(smooth(t,1.8,3.4),.5,.12)
  SET.set({crowdAct:t>7?'duck':null});SET.update(t,S.cam)
  S.set({focus:c.focus,aperture:c.aperture,ink:.9,inkFar:140,glow:.45,glowCut:.78,vignette:.38,grain:.016,lift:new T.Color(.01,.012,.022)})
  S.frame(t)
 }
 return {duration:8,fps:30,draw,
  qa(){return sweep({duration:8,fps:30,pose:()=>{},world,cams:t=>cam.apply(t),characters:[]})}}
}
