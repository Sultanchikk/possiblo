// Build comparison: current hero (left) vs slim (right), front and 3/4, black tone.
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
 const hs=[createHero(S.scene,{tone:'black'}),createHero(S.scene,{tone:'black',body:'slim'}),createHero(S.scene,{tone:'black'}),createHero(S.scene,{tone:'black',body:'slim'})]
 LIGHT.keyDir.value.set(.55,.7,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#ff9a5a')
 return {duration:1,fps:30,draw(t){
  hs.forEach((h,i)=>h.pose(stand([-2.1,-.85,.85,2.1][i],0,i<2?0:.7,0)))
  S.cam.position.set(0,1.2,8.2);S.cam.lookAt(0,1.0,0);lightFrame(S.cam,S.H);S.set({focus:5,aperture:0,glowCut:.92,grain:.008});S.frame(t)}}
}
