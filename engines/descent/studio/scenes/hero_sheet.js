// Hero design sheet. t=0: turnaround (front, 3/4, side, back). t=1: face A close-up, 6 expressions in a row.
import * as T from 'three'
import {studio} from '../core.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#2a2f55')
 const floor=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshLambertMaterial({color:'#3d3d62'}));floor.rotation.x=-Math.PI/2;S.scene.add(floor)
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.4))
 const N=6,heroes=Array.from({length:N},()=>createHero(S.scene,{tone:'black'}))
 LIGHT.keyDir.value.set(.55,.7,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#ff9a5a')
 const ex=[{},{smile:1},{angry:1},{shock:1},{sad:1},{talk:.9,look:[.6,.2]}]
 return {duration:2,fps:30,draw(t){
  if(t<1){const yaws=[0,.8,1.57,3.14];heroes.forEach((h,i)=>{h.root.visible=i<4;if(i<4)h.pose(stand((i-1.5)*1.15,0,yaws[i],0))})
   S.cam.position.set(0,1.2,7.2);S.cam.lookAt(0,1.0,0)}
  else{heroes.forEach((h,i)=>{h.root.visible=true;h.pose(stand((i-2.5)*.66,0,0,0,{face:ex[i]}))})
   S.cam.position.set(0,1.92,3.9);S.cam.lookAt(0,1.88,0)}
  lightFrame(S.cam,S.H);S.set({focus:5,aperture:0,glowCut:.92,grain:.008});S.frame(t)}}
}
