// Demo (2026-12-18): the new studio layer on the Descent engine.
// Night warehouse with clutter and window light; the white hero walks in through the door, around a pallet
// that was deliberately placed on his authored path (auto detour), past racks (camera swings instead of
// going through them), kicks up dust on every footstep, stops at a burning barrel (fire light on his face,
// sparks, shake), turns: the golden hero stands in the window light. QA must be clean before render.
import * as T from 'three'
import {studio,v,smooth,smoother,sat} from '../core.js'
import {World} from '../world.js'
import {createHero} from '../cast/hero.js'
import {createGoldHero} from '../cast/goldhero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand,aimHead,blendPose} from '../cast/poses.js'
import {pathThrough,travel,walk,strikes} from '../cast/gait.js'
import {rig} from '../camera.js'
import {room} from '../sets/rooms.js'
import * as FX from '../fx/toonfx.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true}),world=new World()
 const R=room(S.scene,world,{type:'warehouse',seed:417,time:'night',openSide:null})
 const A=R.anchors,W=R.walkable
 // find a free floor spot near p for a body of radius r (spiral search), so staging never lands in a prop
 const free=(p,r=.45)=>{for(let k=0;k<200;k++){const a=k*2.4,d=.12*Math.sqrt(k),q=p.clone().add(v(Math.cos(a)*d,0,Math.sin(a)*d))
  q.x=Math.max(W.min.x+r,Math.min(W.max.x-r,q.x));q.z=Math.max(W.min.z+r,Math.min(W.max.z-r,q.z))
  if(world.clearAt('stage',q,r-.24))return q}return p.clone()}
 // ---- staging (from the set's anchors) ----
 const entry=free(A.doorIn.clone(),.4)
 const barrel=free(A.centre.clone().add(v(1.4,0,.2)),.75)
 const stopAt=free(barrel.clone().add(entry.clone().sub(barrel).setY(0).setLength(1.0)),.4)
 const goldSpot=free(A.sunPool.clone(),.5)
 console.log('QA layout',JSON.stringify({entry,barrel,stopAt,goldSpot,door:A.door,doorIn:A.doorIn,centre:A.centre,sunPool:A.sunPool,window:A.window,W,sun:A.sunDir}))
 LIGHT.keyDir.value.copy(A.sunDir).negate().normalize()
 // barrel (fire) and a pallet stack on the route
 const barrelM=new T.Mesh(new T.CylinderGeometry(.3,.3,.9,24),new T.MeshLambertMaterial({color:'#9a3b26'}));barrelM.position.copy(barrel).setY(.45);S.scene.add(barrelM)
 world.addCylinder('barrel',barrelM.position,.3,.9,{kind:'prop',mesh:barrelM})
 const mid=entry.clone().lerp(stopAt,.5)
 const pallet=new T.Group();pallet.position.copy(mid);S.scene.add(pallet)
 const wood=new T.MeshLambertMaterial({color:'#a77a4a'}),boxM=new T.MeshLambertMaterial({color:'#b8895a'})
 for(let i=0;i<3;i++){const b=new T.Mesh(new T.BoxGeometry(1.2,.045,.1),wood);b.position.set(0,.13,(i-1)*.45);pallet.add(b)}
 const deck=new T.Mesh(new T.BoxGeometry(1.2,.03,1.0),wood);deck.position.y=.17;pallet.add(deck)
 for(const [x,y,z,s] of [[-.25,.42,-.2,.45],[.28,.4,.15,.42],[0,.82,0,.38]]){const b=new T.Mesh(new T.BoxGeometry(s,s*.9,s),boxM);b.position.set(x,y,z);b.rotation.y=x*2;pallet.add(b)}
 pallet.updateMatrixWorld(true);world.addBox('pallet',mid.clone().setY(.5),v(1.25,1.0,1.05),{kind:'prop'})
 // ---- cast ----
 const hero=createHero(S.scene,{tone:'black'})
 const gold=createGoldHero(S.scene)
 // ---- motion: authored straight path, checked and bent around the pallet automatically ----
 const T0=.4,T1=6.0,raw=pathThrough([entry,entry.clone().lerp(stopAt,.5),stopAt])
 const rawRoot=t=>raw.at(travel(T0,T1,raw.len,.7)(t))
 world.checkPath('hero',rawRoot,0,7)
 const bent=world.detour('hero',rawRoot,0,7,{clearance:.17})
 const pts=[];for(let i=0;i<=60;i++){const q=bent(T0+(T1-T0)*i/60);if(!pts.length||q.distanceTo(pts.at(-1))>.03)pts.push(q)}
 const path=pathThrough(pts),go=walk(path,travel(T0,T1,path.len,.7))
 const steps=strikes(go,0,6.2)
 const goldYaw=Math.atan2(stopAt.x-goldSpot.x,stopAt.z-goldSpot.z)
 const LAND=7.35
 function poseAll(t){
  let P=go(t);P.t=t
  if(t>6.1){ // at the barrel: settle, then turn toward the golden hero
   const st=stand(stopAt.x,stopAt.z,P.yaw,t,{})
   const turnYaw=Math.atan2(goldSpot.x-stopAt.x,goldSpot.z-stopAt.z),k=smoother(t,7.7,8.5)
   const turned=stand(stopAt.x,stopAt.z,P.yaw+Math.atan2(Math.sin(turnYaw-P.yaw),Math.cos(turnYaw-P.yaw))*.55,t,{})
   P={...blendPose(P,st,smooth(t,6.1,6.5)),t}
   if(k>0)P={...blendPose(P,turned,k),t}
   aimHead(P,t<7.6?barrel.clone().setY(1.0):goldSpot.clone().setY(1.9),t<7.6?.6:k)
  }
  P.face=Object.assign({},P.face,{squint:smooth(t,6.4,6.6)-smooth(t,7.2,7.6),blink:t>6.55&&t<6.65?1:0,shock:smooth(t,8.3,8.45)})
  hero.pose(P,world)
  gold.root.visible=t>=LAND
  const G=stand(goldSpot.x,goldSpot.z,goldYaw,t,{face:{look:[0,-.1],smile:smooth(t,8.6,9.2)}});G.t=t;G.wind=.3+.6*(1-smooth(t,LAND,LAND+.9))
  const up=smoother(t,LAND+.25,LAND+1.0),cr=1-up
  if(cr>0){G.root.y-=.38*cr;G.lean=.35*cr;G.bend=.25*cr;G.headPitch=-.2*cr
   const fw=v(Math.sin(goldYaw),0,Math.cos(goldYaw)),sd=v(fw.z,0,-fw.x)
   G.handR.p=goldSpot.clone().addScaledVector(fw,.35).addScaledVector(sd,.25).setY(.05+.75*up);G.handR.curl=.1
   G.handL.p.lerp(G.root.clone().addScaledVector(sd,-.45).add(v(0,.1,0)),cr)
   G.footL.p.addScaledVector(fw,-.12*cr);G.footR.p.addScaledVector(fw,.18*cr)}
  gold.pose(G,world)
 }
 // ---- light: night key through the windows, warm fire on the hero ----
 const fire=FX.fire(S.scene,{origin:barrel.clone().setY(.9),size:.5,seed:3})
 const smoke=FX.smokeColumn(S.scene,{origin:barrel.clone().setY(1.3),height:3,seed:5})
 const dust=steps.filter(s=>s.t>4.2&&s.t<6.1).map((s,i)=>FX.dustBurst(S.scene,{origin:s.p.clone().setY(0),start:s.t,radius:.45,count:14,seed:20+i}))
 const spark=FX.sparks(S.scene,{origin:barrel.clone().setY(1.05),start:6.6,count:40,dir:v(-.3,1,0),seed:9})
 const mot=FX.motes(S.scene,{box:[v(W.min.x,.2,W.min.z),v(W.max.x,3.5,W.max.z)],count:180,seed:11})
 const landDust=FX.dustBurst(S.scene,{origin:goldSpot.clone(),start:7.35,radius:1.1,count:30,seed:77})
 const flash=new T.PointLight('#ffd27a',0,9);flash.position.copy(goldSpot).setY(1.2);S.scene.add(flash)
 const fxs=[fire,smoke,spark,mot,landDust,...dust]
 // ---- cameras ----
 const H=()=>hero.root.position.clone()
 const faceDir=()=>{const q=new T.Quaternion();hero.head.getWorldQuaternion(q);const f=v(0,0,1).applyQuaternion(q);f.y=0;return f.normalize()}
 // fire-face: the camera keeps one side for the whole shot (the side away from the barrel at the stop)
 const SIDE=(()=>{const P=go(6.2),yaw=P.yaw,f=v(Math.sin(yaw),0,Math.cos(yaw)),r=v(f.z,0,-f.x);return Math.sign(r.dot(barrel.clone().sub(stopAt)))||1})()
 const toB=barrel.clone().sub(stopAt).setY(0).normalize(),sideB=v(toB.z,0,-toB.x)
 const toG=goldSpot.clone().sub(stopAt).setY(0).normalize(),sideG=v(toG.z,0,-toG.x)
 const shots=[
  {name:'establish',t0:0,t1:2.6,lens:20,pos:[[0,v(-4.6,4.0,-1.2)],[1,v(-4.0,3.4,-1.6)]],aim:[[0,v(3.2,.4,-4.4)],[1,v(1.8,.5,-2.6)]]},
  {name:'track',t0:2.6,t1:4.3,lens:30,pos:(u,t)=>H().add(v(-2.6,.75,2.0)),aim:t=>H().add(v(.3,.6,-.3))},
  {name:'feet',t0:4.3,t1:5.5,lens:28,pos:(u,t)=>H().add(v(1.6-.4*u,.28,.9)),aim:t=>H().add(v(0,-.75,0)),aperture:.05},
  {name:'fire-face',t0:5.5,t1:7.6,pos:(u,t)=>{const f=faceDir(),hd=H().add(v(0,.95,0)),r=v(f.z,0,-f.x),sg=SIDE;return hd.addScaledVector(f,1.75-.2*u).addScaledVector(r,-.5*sg).add(v(0,-.05,0))},aim:t=>H().add(v(0,.82,0)),lens:40,aperture:.05},
  {name:'reveal',t0:7.6,t1:10,lens:38,pos:[[0,stopAt.clone().addScaledVector(toG,-1.5).addScaledVector(sideG,.8).setY(2.25)],[1,stopAt.clone().addScaledVector(toG,-1.2).addScaledVector(sideG,.72).setY(2.2)]],aim:[[0,goldSpot.clone().setY(1.5)],[1,goldSpot.clone().setY(1.85)]],focus:goldSpot.clone().setY(1.8),aperture:.04,ignoreAvoid:true},
 ]
 const cam=rig(S,world,shots,{impacts:[{t:6.6,amp:.025},{t:LAND,amp:.06}],avoid:t=>[...hero.last().proxies,...gold.last().proxies]})
 return {duration:10,fps:30,
  draw(t){
   poseAll(t)
   const c=cam.apply(t)
   // fire light on the hero: warm rim from the barrel side when near it
   const near=smooth(t,5.2,6.2),fl=.85+.15*Math.sin(t*23)*Math.sin(t*7.3)
   LIGHT.rimColor.value.set('#8fb0ff').lerp(new T.Color('#ff9440'),near);LIGHT.rimAmount.value=.7+.25*near*fl
   LIGHT.rimDir.value.copy(barrel.clone().setY(1.2).sub(hero.root.position)).normalize().lerp(v(-.5,.4,-.7).normalize(),1-near).normalize()
   for(const f of fxs)f.update(t,S.cam)
   flash.intensity=t>=7.35?60*Math.exp(-(t-7.35)*5):0
   R.update(t);lightFrame(S.cam,S.H)
   S.set({focus:c.focus,aperture:c.aperture,glowCut:.9,grain:.01,vignette:.4})
   S.frame(t)},
  qa(){return sweep({duration:10,fps:30,pose:poseAll,world,cams:t=>cam.apply(t),characters:[{name:'hero',h:hero},{name:'gold',h:gold}]})}}
}
