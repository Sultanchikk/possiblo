// Extras sheet (villain_body, bible §2.11): the 14 presets of cast/extras.js.
// t=0 line-up front, t=1 line-up 3/4 back, t=2 every preset doing an action, t=3..6 faces (4 groups),
// t=7 the far-row LOD crowd on steps, t=8 hands close: the point (index finger out), film_phone, cheer fists.
import * as T from 'three'
import {studio,v} from '../core.js'
import {createExtra,crowdLOD,EXTRA_PRESETS} from '../cast/extras.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
const ACTS=['cheer','point','film_phone','duck','cover_head','scream','shield_child','idle','film_phone','cheer','point','idle','scream','cover_head']
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#232838')
 const floor=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshLambertMaterial({color:'#343a4e'}));floor.rotation.x=-Math.PI/2;S.scene.add(floor)
 const wall=new T.Mesh(new T.PlaneGeometry(80,20),new T.MeshLambertMaterial({color:'#2b3144'}));wall.position.set(0,10,-3);S.scene.add(wall)
 for(const y of[1,1.5,1.75,1.93]){const l=new T.Mesh(new T.PlaneGeometry(40,.008),new T.MeshBasicMaterial({color:'#56607a'}));l.position.set(0,y,-2.9);S.scene.add(l)}
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.2))
 const X=EXTRA_PRESETS.map((_,i)=>createExtra(S.scene,{preset:i,seed:i+1}))
 const seats=[];for(let r=0;r<6;r++)for(let k=0;k<30;k++)seats.push({p:v(-9+k*.62,r*.5,20+r*1.2),dir:v(0,0,-1),side:v(1,0,0)})
 const steps=[];for(let r=0;r<6;r++){const b=new T.Mesh(new T.BoxGeometry(20,(r+1)*.5,1.2),new T.MeshLambertMaterial({color:'#2d3446'}));b.position.set(0,(r+1)*.25,20+r*1.2);S.scene.add(b);steps.push(b)}
 const lod=crowdLOD(S.scene,seats,{seed:4})
 LIGHT.keyDir.value.set(.55,.75,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#9ab8ff')
 const head=x=>x.H.last().proxies.find(p=>p.name==='head').p.clone()
 return {duration:9,fps:1,draw(t){
  const k=Math.floor(t+1e-6);lod.root.visible=k===7;for(const b of steps)b.visible=k===7
  X.forEach((x,i)=>{x.H.root.visible=k!==7;const xx=(i-6.5)*.95
   const yaw=k===1?2.4:0
   if(k===2||k===8)x.act(ACTS[i],2.3,{x:xx,z:0,yaw:0,k:1,target:ACTS[i]==='point'?v(xx+2,2,6):null})
   else x.act('idle',1,{x:xx,z:0,yaw})})
  if(k<=2){S.cam.position.set(0,1.2,15.5);S.cam.lookAt(0,1.0,0);S.cam.fov=30}
  else if(k<7){const g=k-3,ids=[0,1,2,3].map(j=>g*4+j).filter(j=>j<X.length),hs=ids.map(j=>head(X[j]))
   const c=hs.reduce((a,b)=>a.add(b),v()).divideScalar(hs.length);S.cam.position.copy(c).add(v(0,.02,4.6));S.cam.lookAt(c);S.cam.fov=36}
  else if(k===8){const h=X[1].H.last().proxies.find(p=>p.name==='handR').p;S.cam.position.copy(h).add(v(-.1,.1,1.7));S.cam.lookAt(h.clone().add(v(-.45,0,0)));S.cam.fov=34}
  else{lod.update(3,1.2);S.cam.position.set(0,4,8);S.cam.lookAt(0,1.8,24);S.cam.fov=40}
  S.cam.updateProjectionMatrix();lightFrame(S.cam,S.H);S.set({focus:8,aperture:0,glowCut:.92,grain:.006,vignette:.2});S.frame(t)}}
}
