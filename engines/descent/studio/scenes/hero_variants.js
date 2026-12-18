// Identity variants for the white hero (user 2026-12-18: hair or something on the head, a different neck).
// t=0: full bodies at 3/4; t=1: heads close (3/4 left); t=2: heads close (profile-ish right).
import * as T from 'three'
import {studio} from '../core.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
export const VARIANTS=[
 {hair:'fringe',headY:.86,shirt:'#7b58c8',shirtShade:'#2f2163',longSleeves:true,pants:'#3b3a52',pantsShade:'#18172a',longPants:true,hood:true,scar:true,bolt:false},
 {hair:'messy',headY:.88,shirt:'#2d3558',shirtShade:'#121730',pants:'#8a8aa0',longPants:true,scarf:true},
 {beanie:true,plaster:true,headY:.86,shirt:'#f08a2c',shirtShade:'#8f3a1c',pants:'#f08a2c',pantsShade:'#8f3a1c',longSleeves:true,longPants:true,collar:true,egg:true},
 {headY:.9,shirt:'#3a3c48',shirtShade:'#15161e',pants:'#3a3c48',pantsShade:'#15161e',longSleeves:true,longPants:true,hood:'#3a3c48',hoodUp:true,scar:true,bolt:false},
]
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#2a2f55')
 const floor=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshLambertMaterial({color:'#3d3d62'}));floor.rotation.x=-Math.PI/2;S.scene.add(floor)
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.4))
 const heroes=VARIANTS.map(o=>createHero(S.scene,o))
 LIGHT.keyDir.value.set(.55,.7,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#ff9a5a')
 return {duration:3,fps:30,draw(t){
  const yaw=t<1?.45:t<2?.55:-.7
  heroes.forEach((h,i)=>{h.pose(stand((i-1.5)*(t<1?1.2:.75),0,yaw,0,{face:t>=2?{smile:i%2?0:1,angry:i%2}:{}}));h.band?.swing(1.3);h.scarf?.swing(1,.5)})
  if(t<1){S.cam.position.set(0,1.25,7.6);S.cam.lookAt(0,1.0,0)}
  else{S.cam.position.set(0,1.95,4.4);S.cam.lookAt(0,1.82,0)}
  lightFrame(S.cam,S.H);S.set({focus:5,aperture:0,glowCut:.92,grain:.008});S.frame(t)}}
}
