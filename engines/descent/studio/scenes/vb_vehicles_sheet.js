// Vehicles sheet (sets/vehicles.js): every kind, front 3/4 and rear 3/4, plus a car split into halves.
import * as T from 'three'
import {studio,v} from '../core.js'
import {vehicle,splitHalves} from '../sets/vehicles.js'
export function build(canvas){
 const S=studio(canvas,{fov:30,shadows:true})
 S.scene.background=new T.Color('#2a3040')
 const fl=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshToonMaterial({color:'#3a4050'}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.scene.add(fl)
 S.scene.add(new T.HemisphereLight('#c8d2e0','#4a4038',1.1));const sun=new T.DirectionalLight('#ffe9d0',1.6);sun.position.set(-6,14,16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30});S.scene.add(sun)
 const kinds=['sedan','hatch','suv','taxi','van','news_van','bus'],cars=kinds.map((k,i)=>{const c=vehicle(S.scene,k,{seed:i+3,livery:k==='news_van'?'CITYWATCH 24':null});c.root.position.set(-16+i*5.5+(k==='bus'?3:0),0,0);c.root.rotation.y=k==='bus'?-.5:0;return c})
 const cut=vehicle(S.scene,'sedan',{seed:9,color:'#7a2c2c'});cut.root.visible=false;const hs=splitHalves(cut,S.scene);hs[0].position.set(14,.4,6);hs[0].rotation.set(.3,.4,.5);hs[1].position.set(17,1,6);hs[1].rotation.set(-.2,-.3,-.6)
 return {duration:4,fps:1,draw(t){const k=Math.floor(t+1e-6)
  for(const c of cars)c.root.rotation.y=(k===1?Math.PI*.8:-.6)+(c.kind==='bus'?.1:0)
  if(k<2){S.cam.position.set(0,4,20);S.cam.lookAt(0,.8,0)}else if(k===2){S.cam.position.set(-6.5,1.5,5.5);S.cam.lookAt(-10.5,.8,0)}else{S.cam.position.set(15,3,14);S.cam.lookAt(15.5,.8,6)}
  S.cam.updateProjectionMatrix();S.set({focus:20,aperture:0,glowCut:.9,grain:.006,vignette:.2});S.frame(t)}}
}
