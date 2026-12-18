// Golden superhero model sheet: full body 3/4, back, and head close-ups (front 3/4, profile).
import * as T from 'three'
import {studio} from '../core.js'
import {createGoldHero} from '../cast/goldhero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#2a2f55')
 const floor=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshLambertMaterial({color:'#3d3d62'}));floor.rotation.x=-Math.PI/2;S.scene.add(floor)
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.4))
 const A=createGoldHero(S.scene),B=createGoldHero(S.scene)
 LIGHT.keyDir.value.set(.55,.7,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#ff9a5a')
 return {duration:3,fps:30,draw(t){
  if(t<1){A.pose({...stand(-.8,0,.5,0),t:1});B.pose({...stand(.8,0,2.8,0),t:1});S.cam.position.set(0,1.3,7.2);S.cam.lookAt(0,1.1,0)}
  else{const yaw=t<2?.45:1.35;A.pose({...stand(0,0,yaw,0,{face:{look:[t<2?.3:0,0]}}),t:1});B.root.visible=false;S.cam.position.set(0,2.08,1.45);S.cam.lookAt(0,2.06,0)}
  lightFrame(S.cam,S.H);S.set({focus:5,aperture:0,glowCut:.92,grain:.008});S.frame(t)}}
}
