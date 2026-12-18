// Showcase (2026-12-18): what the studio can do in one 10 s piece, on an original set (sets/cellblock.js).
// Crane down into a two-tier orbital cell block; the hero walks the walkway, bends around a maintenance cart
// left on his authored path (auto detour), passes a broken light that bursts into sparks above him (flinch,
// lamp dies, shake), steam from floor grates, dust in the light shafts; the alarm starts, the red beacon
// sweeps, the blast door cracks open and floods the block with white light. QA must be clean before render.
import * as T from 'three'
import {studio,v,smooth,smoother} from '../core.js'
import {World} from '../world.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand,aimHead,blendPose} from '../cast/poses.js'
import {pathThrough,travel,walk,strikes} from '../cast/gait.js'
import {rig} from '../camera.js'
import {cellblock,CB} from '../sets/cellblock.js'
import {toon,TEX} from '../sets/toon.js'
import * as FX from '../fx/toonfx.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true}),world=new World()
 S.scene.background=new T.Color('#05060c')
 const SET=cellblock(S.scene,world,{seed:417}),A=SET.anchors
 // ---- maintenance cart on the walkway (deliberately on the hero's authored line) ----
 const cartP=v(-.2,0,-1.2),cart=new T.Group();cart.position.copy(cartP);cart.rotation.y=.12;S.scene.add(cart)
 const cm=toon({map:TEX.metal(88,'#3f6f8a',{bolts:true}),rim:.25}),dk=toon({color:'#22252f'}),box=toon({map:TEX.cardboard(5)})
 const add=(g,m,p)=>{const o=new T.Mesh(g,m);o.position.copy(p);o.castShadow=o.receiveShadow=true;cart.add(o);return o}
 add(new T.BoxGeometry(.8,.05,1.1),cm,v(0,.32,0));add(new T.BoxGeometry(.8,.05,1.1),cm,v(0,.78,0))
 for(const[x,z]of[[-.37,-.52],[.37,-.52],[-.37,.52],[.37,.52]]){add(new T.BoxGeometry(.04,.8,.04),dk,v(x,.42,z));add(new T.CylinderGeometry(.07,.07,.05,14),dk,v(x,.08,z)).rotation.z=Math.PI/2}
 add(new T.BoxGeometry(.4,.3,.35),box,v(-.12,.96,-.22));add(new T.BoxGeometry(.3,.22,.3),box,v(.18,.92,.25)).rotation.y=.5
 add(new T.CylinderGeometry(.12,.12,.36,16),toon({color:'#c0392b',rim:.3}),v(.2,.53,-.25))
 world.addBox('cart',cartP.clone().setY(.55),v(.9,1.1,1.2),{kind:'prop',quat:new T.Quaternion().setFromAxisAngle(v(0,1,0),.12)})
 // ---- hero walk: straight authored line, bent around the cart by the World ----
 const start=v(0,0,2.6),stop=v(.05,0,-9.0),T0=.35,T1=7.4
 const raw=pathThrough([start,start.clone().lerp(stop,.5),stop]),rawRoot=t=>raw.at(travel(T0,T1,raw.len,.6)(t))
 world.checkPath('hero',rawRoot,0,8)
 const bent=world.detour('hero',rawRoot,0,8,{clearance:.17})
 const pts=[];for(let i=0;i<=80;i++){const q=bent(T0+(T1-T0)*i/80);if(!pts.length||q.distanceTo(pts.at(-1))>.03)pts.push(q)}
 const path=pathThrough(pts),go=walk(path,travel(T0,T1,path.len,.6)),steps=strikes(go,0,T1+.2)
 // when is he under the broken lamp?
 let tLamp=T0;for(let t=T0;t<T1;t+=.02)if(go(t).root.z<A.lamp.z+.6){tLamp=t;break}
 const SPARK=tLamp,ALARM=6.9,DOOR0=8.15
 SET.set({deadAt:SPARK});console.log('QA timing',JSON.stringify({SPARK,T1}))
 const hero=createHero(S.scene,{tone:'black'})
 const beacon=A.beacon,doorC=A.door.clone().add(v(0,1.9,.9))
 function poseAll(t){
  let P=go(t);P.t=t
  if(t>T1-.3){const st=stand(stop.x,stop.z,P.yaw,t,{});P={...blendPose(P,st,smooth(t,T1-.3,T1+.3)),t}}
  // flinch under the sparks: head snaps up to the lamp, shoulders drop, then back
  const fl=smooth(t,SPARK,SPARK+.08)*(1-smooth(t,SPARK+.6,SPARK+1.1))
  if(fl>0){aimHead(P,A.lamp,fl*.8);P.root=P.root.clone().add(v(0,-.04*fl,0));P.bend=(P.bend||0)+.12*fl}
  if(t>ALARM){const k=smoother(t,ALARM,ALARM+.6);aimHead(P,t<DOOR0?beacon:doorC,t<DOOR0?k*.9:.9)}
  P.face=Object.assign({},P.face,{shock:fl+smooth(t,DOOR0+.1,DOOR0+.4)*.7,squint:smooth(t,DOOR0+.6,DOOR0+1.2)*.6,
   blink:(t>SPARK&&t<SPARK+.12)||(t>3.1&&t<3.2)?1:0,angry:smooth(t,ALARM+.3,ALARM+.8)*(1-smooth(t,DOOR0,DOOR0+.3))*.5})
  hero.pose(P,world)
 }
 // ---- FX ----
 const shaftFX=A.lamps.slice(0,4).map((p,i)=>FX.lightShaft(S.scene,{from:p.clone().add(v(0,-.05,0)),to:v(0,0,p.z-.5),radius:.8,color:i===2?'#d6e4ff':'#c8d8ff',opacity:.03}))
 const mot=FX.motes(S.scene,{box:[v(-1.6,.2,CB.ZD+1),v(1.6,4.8,3.8)],count:260,seed:11,color:'#dfe8ff'})
 const steam=A.grates.map((g,i)=>FX.smokeColumn(S.scene,{origin:g.clone().setY(.02),height:2.4,rate:7,width:.3,wind:v(.1,0,-.15),seed:30+i,colors:['#e9eef8','#aeb8cc','#6d7790']}))
 const spark=FX.sparks(S.scene,{origin:A.lamp.clone().add(v(0,-.08,0)),start:SPARK,count:130,dir:v(0,-1,.1),speed:4.2,cone:.95,seed:9,color:'#e6f2ff'})
 const spark2=FX.sparks(S.scene,{origin:A.lamp.clone().add(v(.1,-.08,-.3)),start:SPARK+.35,count:50,dir:v(0,-1,0),speed:3,cone:.7,seed:19,color:'#ffe1a0'})
 const dust=steps.filter(s=>s.t>4.4).map((s,i)=>FX.dustBurst(S.scene,{origin:s.p.clone().setY(0),start:s.t,radius:.35,count:10,seed:40+i,color:'#7d8597'}))
 const doorDust=FX.dustBurst(S.scene,{origin:A.door.clone().add(v(0,0,.6)),start:DOOR0+.1,radius:1.8,count:40,seed:77,color:'#9aa4b8'})
 const fxs=[...shaftFX,mot,...steam,spark,spark2,doorDust,...dust]
 // ---- cameras ----
 const H=()=>hero.root.position.clone()
 const shots=[
  {name:'crane',t0:0,t1:2.7,lens:[[0,18],[1,22]],pos:[[0,v(-.55,5.1,3.7)],[1,v(-.35,2.3,3.55)]],aim:[[0,v(0,1.2,-9)],[1,v(0,1.2,-2)]],ease:'out',focus:t=>H().add(v(0,1,0))},
  {name:'bars',t0:2.7,t1:4.55,lens:45,pos:(u,t)=>{const h=H();return v(1.42,1.15,h.z-2.6+.25*u)},aim:t=>H().add(v(0,.95,0)),aperture:.015},
  {name:'sparks',t0:4.55,t1:6.85,lens:[[0,30],[1,36]],pos:(u,t)=>H().add(v(-1.15,.75-.08*u,-2.15)),aim:t=>{const k=smooth(t,SPARK-.15,SPARK+.1)*(1-smooth(t,SPARK+1.1,SPARK+1.7));return H().add(v(0,.95,0)).lerp(A.lamp.clone().add(v(0,-1.2,0)),k*.55)},aperture:.012},
  {name:'reveal',t0:6.85,t1:10,lens:[[0,24],[1,28]],pos:[[0,stop.clone().add(v(1.15,.42,3.1))],[1,stop.clone().add(v(1.0,.5,2.35))]],aim:[[0,doorC.clone().add(v(0,.5,0))],[1,doorC.clone().add(v(0,.2,0))]],focus:stop.clone().setY(1.2),aperture:.008},
 ]
 const cam=rig(S,world,shots,{impacts:[{t:SPARK,amp:.02},{t:DOOR0,amp:.045}],avoid:t=>hero.last().proxies})
 const red=new T.Color('#ff3a2a'),cool=new T.Color('#9fc0ff'),white=new T.Color('#e6f0ff')
 return {duration:10,fps:30,
  draw(t){
   poseAll(t)
   const c=cam.apply(t)
   const alarm=smooth(t,ALARM,ALARM+.15),door=.42*smoother(t,DOOR0,DOOR0+1.6)
   SET.set({alarm,door});SET.update(t)
   // character light: overhead key from the panels; rim cool -> sparks white-blue -> red beacon pulse -> door white
   LIGHT.keyDir.value.set(.15,1,.35).normalize();LIGHT.keyColor.value.set('#e8eeff')
   const pulse=alarm*Math.max(0,Math.cos(t*4.2)),sp=Math.exp(-Math.max(0,t-SPARK)*3)*(t>=SPARK?1:0)
   LIGHT.rimColor.value.copy(cool).lerp(red,pulse*.8).lerp(white,Math.max(sp,smooth(t,DOOR0+.1,DOOR0+.8)))
   LIGHT.rimDir.value.copy(t>DOOR0?v(0,.25,-1):v(-.4,.5,-.75)).normalize()
   LIGHT.rimAmount.value=.65+.5*sp+.35*pulse+.6*smooth(t,DOOR0+.1,DOOR0+.8)
   for(const f of fxs)f.update(t,S.cam)
   lightFrame(S.cam,S.H)
   S.set({focus:c.focus,aperture:c.aperture,glowCut:.9,glow:.2+.3*smooth(t,DOOR0,DOOR0+.6),grain:.012,vignette:.42,
    flash:t>=SPARK&&t<SPARK+.05?1:0,lift:new T.Color(.012+.03*pulse,.012,.02)})
   S.frame(t)},
  qa(){return sweep({duration:10,fps:30,pose:poseAll,world,cams:t=>cam.apply(t),characters:[{name:'hero',h:hero}]})}}
}
