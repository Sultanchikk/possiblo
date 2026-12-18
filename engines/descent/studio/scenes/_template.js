// Minimal studio scene: copy this to start a scene. build(canvas) -> {duration,fps,draw(t)}; draw must be a pure function of t.
import * as T from 'three'
import {studio,v,smooth} from '../core.js'
import {World} from '../world.js'
export function build(canvas){
 const S=studio(canvas,{fov:40}),world=new World()
 S.scene.background=new T.Color('#1b2040')
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.2))
 const sun=new T.DirectionalLight('#ffd2a0',2.2);sun.position.set(3,6,2);S.scene.add(sun)
 const floor=new T.Mesh(new T.BoxGeometry(10,.2,10),new T.MeshLambertMaterial({color:'#4a4766'}));floor.position.y=-.1;S.scene.add(floor)
 world.addMesh(floor,{id:'floor',kind:'floor'})
 const box=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color:'#c07850'}));box.position.set(0,.5,0);S.scene.add(box)
 world.addMesh(box,{id:'crate',kind:'prop'})
 return {duration:2,fps:30,draw(t){
  const a=t*.6;S.cam.position.set(Math.sin(a)*4,1.6,Math.cos(a)*4)
  const c=world.clampCamera(S.cam.position,v(0,.5,0));S.cam.position.copy(c.p);S.cam.lookAt(0,.5,0)
  S.set({focus:S.cam.position.distanceTo(box.position),aperture:.004*smooth(t,0,1)});S.frame(t)}}
}
