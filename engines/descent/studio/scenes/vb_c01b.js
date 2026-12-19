// villain_body c01 part 2 (shots c01_s031-s049): local t = 0 is chunk time 51.11 s, 32.37 s at 30 fps.
// Laundromat (match cut from the screen cracks to the cape folds, fold, stack, rack, 312 capes, the gala TV),
// the walk home (street, alley), the dying Vale against the dumpster (grey light leaking from his eyes), the
// bottle lifting, "Hey. Hey. I'm calling an ambulance.", the wrist grab with every puddle lifting, "He said
// goodnight.", the splash and the run to the street, four minutes, the empty alley with tyre marks and tail lights.
// Kirito's own body: the 3D studio hero (skyline outfit, slim) with the apron, then hood up + earbuds (bible 2.2).
import * as T from 'three'
import {studio,v,smooth,smoother,noise1} from '../core.js'
import {World} from '../world.js'
import {rig} from '../camera.js'
import {createHero,STAND,HERO} from '../cast/hero.js'
import {createVale} from '../cast/human.js'
import {LIGHT,lightFrame,cel,finish} from '../cast/toon.js'
import {stand,aimHead,blendPose,frame} from '../cast/poses.js'
import {pathThrough,travel,walk} from '../cast/gait.js'
import {laundromat} from '../sets/laundromat.js'
import {alley,AL} from '../sets/alley.js'
import * as FX from '../fx/toonfx.js'
import {sweep} from '../qa.js'
import {phone as propPhone,bottle as propBottle,note as propNote} from '../sets/props.js'

const T0=51.11
// shot boundaries (local time) from film/villain_body/shots/c01.yml
const SH={s031:[0,1.4],s032:[1.4,2.9],s033:[2.9,4.52],s034:[4.52,6.51],s035:[6.51,9.0],s036:[9.0,10.4],s037:[10.4,11.9],s038:[11.9,13.3],s039:[13.3,14.8],
 s040:[14.8,16.47],s041:[16.47,18.14],s042:[18.14,19.8],s043:[19.8,23.66],s044:[23.66,25.06],s045:[25.06,26.92],s046:[26.92,28.32],s047:[28.32,29.82],s048:[29.82,30.87],s049:[30.87,32.37]}
const DUR=32.37,ALLEY_T=9.0
const apronExtras=({spine})=>{ // laundromat apron: dark teal canvas, white PELL ST. LAUNDRY on the chest pocket, ties at the back
 const m=cel({lit:'#2f5a5c',shade:'#10282a'}),g=new T.Mesh(new T.CylinderGeometry(.175,.205,.86,18,1,true,-1.05,2.1),m);g.material.side=T.DoubleSide
 g.scale.z=.95;g.position.y=.12;spine.add(g)
 const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='#2f5a5c';x.fillRect(0,0,256,96);x.strokeStyle='#e9ecef';x.lineWidth=4;x.strokeRect(6,6,244,84)
 x.fillStyle='#f4f6f8';x.font='bold 30px sans-serif';x.textAlign='center';x.fillText('PELL ST.',128,42);x.fillText('LAUNDRY',128,78)
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace
 const pk=new T.Mesh(new T.PlaneGeometry(.12,.05),new T.MeshBasicMaterial({map:tx}));pk.position.set(.06,.38,.172);spine.add(pk)
 const strap=new T.Mesh(new T.TorusGeometry(.12,.01,6,20,Math.PI),m);strap.position.set(0,.52,.06);strap.rotation.x=-.4;spine.add(strap)
 for(const s of[-1,1]){const tie=new T.Mesh(new T.BoxGeometry(.02,.22,.01),m);tie.position.set(s*.04,.0,-.175);tie.rotation.z=s*.25;spine.add(tie)}}
const earbudExtras=({headG,spine})=>{ // earbuds with white cables into the hood
 const w=cel({lit:'#f2f2f6',shade:'#9a9aa8'})
 for(const s of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.028,10,8),w);b.position.set(s*.235,-.02,.03);headG.add(b)
  const cb=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([v(s*.235,-.05,.03),v(s*.17,-.3,.09),v(s*.06,-.55,.13)]),12,.005,5,false),w);headG.add(cb)}}

export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true,near:.05,far:300})
 const wL=new World(),wA=new World()
 const L=laundromat(S.scene,wL,{seed:312,camera:S.cam}),A=alley(S.scene,wA,{seed:77,camera:S.cam})
 const kA=createHero(S.scene,{skyline:true,body:'slim',extras:apronExtras})
 const kW=createHero(S.scene,{skyline:true,body:'slim',hood:'#2c2a3c',hoodUp:true,extras:earbudExtras})
 const vale=createVale(S.scene)
 // declared contact: Vale sits against the dumpster; the wrist grab (s044)
 for(const p of['pelvis','chest','head','elbowR','handR'])wA.allow(p,'dumpster')
 wA.allow('handR','char:kirito');wA.allow('handL','char:vale');wA.allow('elbowL','char:vale');wA.allow('elbowR','char:kirito')
 const fogL=new T.FogExp2('#2a2630',.012),fogA=new T.FogExp2('#1d2433',.022)
 // ---------------- props ----------------
 const capeM=L.capeMat
 const cape=new T.Group();S.scene.add(cape)                       // the cape being folded (s031-s033)
 // cloth halves: subdivided sheets with soft wrinkles and a rolled edge (not boxes)
 const clothGeo=(seed)=>{const g=new T.PlaneGeometry(.5,.22,20,10).rotateX(-Math.PI/2),P=g.attributes.position
  for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,.004*Math.sin(x*38+seed)+.003*Math.sin(z*55+x*9+seed)+.006*Math.exp(-Math.pow((z+.11)/.02,2)))}g.computeVertexNormals();return g}
 const halfA=new T.Mesh(clothGeo(1),capeM);halfA.position.set(0,.006,0);cape.add(halfA)
 const flapPivot=new T.Group();flapPivot.position.set(0,.012,.11);cape.add(flapPivot)
 const flap=new T.Mesh(clothGeo(4),capeM);flap.position.set(0,0,.11);flapPivot.add(flap)
 const trim=new T.Mesh(new T.BoxGeometry(.5,.014,.02),cel({lit:'#c9ced6',shade:'#6c7280'}));trim.position.set(0,0,.21);flap.add(trim)
 for(const m of[halfA,flap])m.castShadow=true
 const PH=propPhone(S.scene),phone=PH.root;const phL=new T.PointLight('#cfe4ff',0,2.2,2);phone.add(phL)
 const bottle=propBottle(S.scene,{color:'#3f7a5a'});bottle.position.set(-.05,0,-8.7)
 const NOTE=propNote(S.scene,{open:1}),note=NOTE.root
 // ---------------- Kirito: a head shorter than Vale (1.75 m to the top of the curl; Vale 1.93 m) ----------------
 // The rig is scaled uniformly (root.scale); every Kirito pose is authored in "k-space" (world / KS) and mapped
 // back by KS, so planted feet stay planted and limb reach matches the smaller body.
 const KS=.76,kv=(x,y,z)=>v(x/KS,y/KS,z/KS),kk=p=>p.clone().divideScalar(KS)
 kA.root.scale.setScalar(KS);kW.root.scale.setScalar(KS)
 const mapP=P=>{P.root=P.root.clone().multiplyScalar(KS);for(const k of['footL','footR','handL','handR'])P[k]={...P[k],p:P[k].p.clone().multiplyScalar(KS)};return P}
 const aimK=(P,target,w)=>aimHead(P,kk(target),w)
 for(const p of['chest','pelvis','handL','handR','elbowL','elbowR'])for(const id of['counter.top','counter.base','rack'])wL.allow(p,id)
 // ---------------- Kirito in the laundromat ----------------
 L.capeStack.position.set(3.05,.98,-.1)
 const KP=v(2.85,0,.45),KYAW=Math.PI                 // at the counter, facing it (-z)
 const capeHome=v(2.55,.985,-.05),stackTop=v(3.05,.98+6*.036,-.1)
 // cape (folded in half once more): the near half flips over the far half 0.25-1.15, slides onto the stack 1.9-2.6
 const capeState=t=>{const fold=smoother(t,.25,1.15),slide=smoother(t,1.9,2.6)
  const p=capeHome.clone();p.x+=(stackTop.x-capeHome.x)*slide;p.y+=(stackTop.y+.01-capeHome.y)*slide+.1*Math.sin(Math.PI*slide);p.z+=(stackTop.z-capeHome.z)*slide
  return {p,fold,show:t<2.9}}
 const rackWalk=pathThrough([kv(2.85,0,.45),kv(1.6,0,.95),kv(.2,0,2.0),kv(-.6,0,2.05)])
 const goRack=walk(rackWalk,travel(3.0/1,4.25,rackWalk.len,.4))
 const pushPath=pathThrough([kv(-.6,0,2.05),kv(.2,0,2.05),kv(.85,0,2.05)])
 const goPush=walk(pushPath,travel(4.85,6.35,pushPath.len,.5))
 function kirLaund(t){
  let P
  if(t<2.9){P=stand(KP.x/KS,KP.z/KS,KYAW,t,{});const c=capeState(t)
   P.bend=.3+.12*Math.sin(Math.PI*smooth(t,.25,1.15));P.headPitch=.45
   const tip=c.p.clone().add(v(0,.045+.22*Math.sin(Math.PI*c.fold),.11+.2*Math.cos(Math.PI*c.fold)))
   const sideL=c.p.clone().add(v(.25,.05,0)),sideR=c.p.clone().add(v(-.25,.05,0))
   P.handR={p:kk(t<1.6?tip.clone().add(v(-.16,0,0)):sideR),curl:.5,angle:.1};P.handL={p:kk(t<1.6?tip.clone().add(v(.16,0,0)):sideL),curl:.5,angle:-.1}
   if(t>1.15&&t<1.9){const r=smooth(t,1.15,1.4)*(1-smooth(t,1.6,1.9));P.handR.p.y+=.08*r;P.handL.p.y+=.08*r}
   P.face={squint:.3,sad:.15,blink:(t>.9&&t<.98)||(t>2.4&&t<2.48)?1:0,look:[0,.3]}}
  else if(t<4.52){P=goRack(t);if(t>4.0){const w=smooth(t,4.0,4.35);P.yaw=P.yaw+Math.atan2(Math.sin(Math.PI-P.yaw),Math.cos(Math.PI-P.yaw))*w
    aimK(P,v(-.6,1.75,1.5),w);P.handR={p:kk(v(-.5,1.5+.2*smooth(t,4.05,4.4),1.9)),curl:.6,angle:.3}}
   P.face={squint:.25,sad:.1}}
  else if(t<6.51){P=goPush(t);const rx=L.rack.position.x;P.handL={p:kk(v(rx+1.62,1.0,1.86)),curl:.8,angle:-.2};P.handR={p:kk(v(rx+1.7,.9,1.88)),curl:.8,angle:.2}
   P.lean=.12*smooth(t,4.8,5.1)*(1-smooth(t,6.2,6.5));P.face={squint:.3};aimK(P,v(-1.5,1.3,1.5),.5)}
  else{P=stand(4.05/KS,1.0/KS,Math.PI*.82,t,{});aimK(P,L.anchors.tv,1);P.face=Object.assign(P.face,{smile:.35*smooth(t,7.4,7.9),sad:.25,squint:.15,blink:(t>8.2&&t<8.28)?1:0})}
  P.t=t;return mapP(P)}
 const rackAt=t=>t<4.52?0:smoother(t,4.85,6.35)*1.25
 // ---------------- Kirito walking home ----------------
 const KW={step:.6}
 const homePath=pathThrough([kv(-1.6,0,4.4),kv(-.6,0,4.2),kv(.05,0,2.8),kv(.1,0,1.0),kv(-.2,0,-1.8)])
 const goHome=walk(homePath,travel(8.0,11.95,homePath.len,.3),KW)
 const STOP=v(-.75,0,-6.6),yawToVale=Math.atan2(.45-(-.75),-7.8-(-6.6))
 const arrivePath=pathThrough([kv(-.45,0,-5.0),kv(-.6,0,-5.8),kv(-.75,0,-6.6)])
 const goArrive=walk(arrivePath,travel(13.0,14.1,arrivePath.len,.35),KW)
 const runPath=pathThrough([kv(-.6,0,-7.0),kv(-.35,0,-5),kv(-.2,0,-1),kv(-.4,0,3.6),kv(-.5,0,4.6)])
 const goRun=walk(runPath,travel(27.1,28.6,runPath.len,.25),{step:.8})
 const backPath=pathThrough([kv(-.3,0,1.4),kv(-.1,0,-.4),kv(0,0,-2.8)])
 const goBack=walk(backPath,travel(29.82,31.4,backPath.len,.45),KW)
 for(const[n,f,a,b]of[['home',goHome,8.0,11.95],['arrive',goArrive,13.0,14.1],['run',goRun,27.1,28.6],['back',goBack,29.82,31.4]])wA.checkPath('kirito.'+n,t=>f(t).root.clone().multiplyScalar(KS).setY(0),a,b)
 const crouch=(t)=>{const C=kv(-.6,0,-7.0),P=stand(C.x,C.z,yawToVale+.15,t,{}),W=frame(v(C.x,0,C.z),P.yaw)
  const k=smoother(t,19.85,20.5);P.root.y-=.44*k;P.bend=.25*k;P.lean=.1*k
  P.footL={p:W(-.16,HERO.sole+.02,.22*k),yaw:P.yaw-.2,pitch:0};P.footR={p:W(.17,HERO.sole+.05+.08*k,-.2*k),yaw:P.yaw+.15,pitch:.8*k}
  return P}
 function kirAlley(t){
  let P
  if(t<11.95)P=goHome(Math.max(8.6,t))
  else if(t<13.0)P=goArrive(13.0)
  else if(t<19.8){P=goArrive(Math.min(t,14.1));if(t>14.1){const g=goArrive(14.1);P=stand(STOP.x/KS,STOP.z/KS,g.yaw+Math.atan2(Math.sin(yawToVale-g.yaw),Math.cos(yawToVale-g.yaw))*smooth(t,14.1,14.5),t,{})}
   const W=frame(P.root,P.yaw)
   // pulls out the right earbud (s039), hesitates half-turned (s041), looks at the bottle (s042)
   const pull=smooth(t,13.9,14.3)*(1-smooth(t,14.6,15.0));if(pull>0)P.handR={p:W(.2,.78-.4*(1-pull),.1),curl:.8,angle:.4}
   if(t>16.4&&t<18.2){const h=smooth(t,16.5,16.9)*(1-smooth(t,17.8,18.1));P.yaw+=-.55*h;P.headYaw=.45*h}
   P.face={shock:.25*smooth(t,13.6,14.0),sad:.2,squint:.1,blink:(t>15.1&&t<15.18)||(t>17.2&&t<17.28)?1:0}
   aimK(P,vale.root.position.clone().add(v(0,.8,0)),t<16.4||t>18.2?.8:.2)}
  else if(t<26.92){P=crouch(t);const Rf=frame(P.root,P.yaw)
   P.handR={p:Rf(.18,.52,.32),curl:.9,angle:.6};const reach=smooth(t,23.0,23.7)
   P.handL={p:Rf(-.1,.02+.08*reach,.3+.32*reach),curl:.3,angle:-.2}
   const tk=(t>19.95&&t<20.6)||(t>20.75&&t<21.2)||(t>21.45&&t<23.4)
   P.face={talk:tk?.5+.4*Math.abs(Math.sin(t*14)):0,shock:smooth(t,23.75,23.9)*.9,sad:.25*(1-smooth(t,23.7,23.9)),blink:(t>22.1&&t<22.18)?1:0}
   aimK(P,vale.root.position.clone().add(v(0,.7,0)),.9)
   if(t>23.85){P.handL.p=kk(valeGrip(t));P.handL.curl=.4}}
  else if(t<29.82){if(t<27.1){P=crouch(t);const k=smoother(t,26.92,27.1);P.root.y+=.44*k}else P=goRun(Math.min(t,28.6))
   if(t>28.32){P=stand(-.5/KS,4.6/KS,0,t,{});const W=frame(P.root,0),wv=Math.sin(t*9);P.handR={p:W(.32+.08*wv,1.05,.1),curl:.9,angle:.6};P.handL={p:W(-.34-.1*wv,1.15,.08),curl:.2,angle:-1.2}
    aimK(P,v(4,1,9),.8);P.face={shock:.4,talk:.3*Math.abs(Math.sin(t*7))}}
   else P.face={shock:.6,squint:.2}}
  else{P=goBack(t);aimK(P,v(.4,1,-8),smooth(t,30.3,30.8));if(t>31.4){P=stand(0,-2.8/KS,Math.PI,t,{});aimK(P,v(.6+1.2*Math.sin(t*.9),1,-8),1)}
   P.face={shock:.35+.2*smooth(t,30.3,30.6),sad:.3,blink:(t>31.6&&t<31.68)?1:0}}
  P.t=t;return mapP(P)}
 // ---------------- Vale against the dumpster ----------------
 const VS=v(.42,0,-7.8),VYAW=-Math.PI/2
 const valeBase=t=>{const P=stand(VS.x,VS.z,VYAW,t,{}),W=frame(v(VS.x,0,VS.z),VYAW),Rf=frame(v(VS.x,.25,VS.z),VYAW)
  P.root=v(VS.x,.31+.004*Math.sin(t*1.3),VS.z);P.lean=-.2;P.bend=.12;P.side=.05
  P.footL={p:W(-.17,HERO.sole+.03,.78),yaw:VYAW-.25,pitch:0};P.footR={p:W(.18,HERO.sole+.03,.6),yaw:VYAW+.2,pitch:0}
  P.handL={p:Rf(-.2,.08,.36),curl:.55,angle:-.5};P.handR={p:Rf(.2,.06,.4),curl:.6,angle:.3}
  P.headPitch=.15;P.headRoll=.12;P.face={pain:.7,squint:.4};return P}
 const valeGrip=t=>{const P=valeBase(t),Rf=frame(v(VS.x,.25,VS.z),VYAW);return Rf(-.02,.12,.78)}   // where Kirito's wrist is held
 function valePose(t){const P=valeBase(t),Rf=frame(v(VS.x,.25,VS.z),VYAW)
  if(t<13.3)P.face={pain:.6,squint:.6+.2*Math.sin(t*2),look:[0,-.3]}
  else if(t<19.8){P.headPitch=.05;P.face={pain:.55,look:[-.5,.1],blink:(t>16.0&&t<16.1)?1:0};if(t>14.8&&t<16.47)P.headRoll=.12+.05*Math.sin(t*1.5)}
  // grab: the right hand shoots out and closes on Kirito's wrist (2 frames of snap), holds
  if(t>=23.6&&t<26.92){const g=smoother(t,23.62,23.72),wr=valeGrip(t);P.handR={p:P.handR.p.clone().lerp(wr.clone().add(v(0,.03,0)),g),curl:.4+.5*smooth(t,23.72,23.82),angle:.2}
   P.lean=-.2+.18*g;P.bend=.12+.12*g;P.headPitch=-.05*g
   P.face={pain:.3,shock:.4*(1-smooth(t,24.5,25)),strain:.3,talk:t>25.06&&t<26.6?.25+.3*Math.abs(Math.sin(t*11)):0,look:[-.4,0]}}
  if(t>=27.0){const w=smooth(t,27.0,27.3),Wr=frame(v(VS.x,.25,VS.z),VYAW);P.handR={p:Wr(.05,.05+.02*Math.sin(t*22),.45),curl:.85,angle:.5};P.handL={p:Wr(-.08,.04,.45),curl:.2,angle:-.6};P.headPitch=.35*w;P.face={pain:.6,strain:.4}}
  P.t=t;return P}
 // grey light leaking from his eyes (bible 2.3 erase smoke look, soft)
 vale.pose(valePose(12.5),wA);const H0=vale.last().proxies.find(p=>p.name==='head').p.clone()
 const EYE=H0.clone().add(v(-.15,-.1,0))
 const eyeSmoke=[-1,1].map((s,i)=>FX.smokeColumn(S.scene,{origin:EYE.clone().add(v(0,0,s*.034)),height:.14,rate:18,width:.02,scale:.45,life:1.0,wind:v(-.3,.08,s*.05),seed:500+i,colors:['#e2e5ec','#a7acba','#6a6f82'],heat:0}))
 const eyeGlow=new T.PointLight('#d8dce8',0,2.5,2);S.scene.add(eyeGlow)
 // ---------------- cameras ----------------
 const head=H=>H.last().proxies.find(p=>p.name==='head').p.clone()
 const vHead=()=>head(vale),kHead=K=>head(K)
 const shots=[
  {name:'s031_fold_insert',t0:0,t1:1.4,lens:35,pos:[[0,v(2.42,1.55,-.6)],[1,v(2.45,1.5,-.55)]],aim:v(2.6,1.02,.06),focus:v(2.6,1.05,.08),aperture:.05},
  {name:'s032_fold_medium',t0:1.4,t1:2.9,lens:[[0,32],[1,35]],pos:[[0,v(1.0,1.45,-1.3)],[1,v(1.1,1.42,-1.15)]],aim:v(2.8,1.25,.3),aperture:.03,focus:v(2.9,1.3,.6)},
  {name:'s033_laundromat_wide',t0:2.9,t1:4.52,lens:20,pos:v(4.35,2.2,-2.05),aim:v(-.8,1.15,1.9),aperture:.008,focus:v(-.5,1.2,2.2)},
  {name:'s034_rack_pan',t0:4.52,t1:6.51,lens:28,pos:[[0,v(-.2,1.5,-.6)],[1,v(.6,1.5,-.55)]],aim:[[0,v(-.6,1.35,2.2)],[1,v(.7,1.35,2.2)]],aperture:.02},
  {name:'s035_tv_close',t0:6.51,t1:9.0,lens:40,ease:'lin',pos:(u,t)=>{const k=smoother(t,7.3,8.2);return v(4.45-.85*k-1.0*Math.sin(Math.PI*k),1.62+.12*k,1.75-2.15*k)},aim:(u,t)=>{const k=smoother(t,7.3,8.2),h=kHead(kA);return L.anchors.tv.clone().lerp(h,.25+.75*k)},aperture:.05,focus:(u,t)=>smoother(t,7.3,8.2)>.5?kHead(kA):L.anchors.tv.clone()},
  {name:'s036_street_mouth',t0:9.0,t1:10.4,lens:37,pos:v(1.6,1.5,-.7),aim:(u,t)=>kHead(kW).add(v(0,-.35,0)),aperture:.012,focus:(u,t)=>kHead(kW)},
  {name:'s037_alley_track',t0:10.4,t1:11.9,lens:28,pos:(u,t)=>kW.root.position.clone().setY(0).add(v(.85,2.05,2.7)),aim:(u,t)=>kW.root.position.clone().setY(0).add(v(-.3,1.2,-3.2)),aperture:.015,focus:(u,t)=>kHead(kW)},
  {name:'s038_vale_dolly',t0:11.9,t1:13.3,lens:35,pos:[[0,v(-1.6,1.3,-4.6)],[1,v(-1.2,1.2,-5.6)]],aim:v(.35,.85,-7.8),aperture:.03,focus:v(.35,.9,-7.8)},
  {name:'s039_two_shot',t0:13.3,t1:14.8,lens:30,pos:v(-1.7,1.45,-9.9),aim:v(-.2,1.05,-7.1),aperture:.012},
  {name:'s040_vale_close',t0:14.8,t1:16.47,lens:[[0,50],[1,55]],pos:(u,t)=>vHead().add(v(-1.18+.12*u,.1,.3)),aim:(u,t)=>vHead().add(v(0,.08,0)),aperture:.07,focus:(u,t)=>vHead()},
  {name:'s041_kirito_close',t0:16.47,t1:18.14,lens:45,pos:(u,t)=>kHead(kW).setY(1.85).add(v(.55,0,-1.15)),aim:(u,t)=>kHead(kW).add(v(0,-.08,0)),aperture:.06,focus:(u,t)=>kHead(kW)},
  {name:'s042_bottle_insert',t0:18.14,t1:19.8,lens:45,pos:v(-.65,.35,-8.15),aim:v(-.05,.12,-8.7),aperture:.07,focus:v(-.05,.15,-8.7)},
  {name:'s043_crouch_phone',t0:19.8,t1:23.66,lens:32,pos:[[0,v(-1.4,1.25,-9.6)],[1,v(-1.3,1.2,-9.45)]],aim:v(-.05,.9,-7.45),aperture:.02,focus:v(-.2,.95,-7.4)},
  {name:'s044_grab',t0:23.66,t1:25.06,lens:[[0,30],[1,34]],pos:[[0,v(-1.9,1.05,-8.8)],[1,v(-1.7,1.0,-8.7)]],aim:v(-.05,.75,-7.45),aperture:.02,focus:v(-.1,.8,-7.45)},
  {name:'s045_whisper',t0:25.06,t1:26.92,lens:55,pos:(u,t)=>vHead().add(v(-1.1+.06*u,.09,-.45)),aim:(u,t)=>vHead().add(v(0,.08,0)),aperture:.08,focus:(u,t)=>vHead()},
  {name:'s046_run',t0:26.92,t1:28.32,lens:24,pos:v(.2,1.4,2.6),aim:v(0,1.1,-6),aperture:.008,focus:(u,t)=>kHead(kW)},
  {name:'s047_kerb',t0:28.32,t1:29.82,lens:32,pos:v(2.9,1.5,4.0),aim:v(-2.4,1.6,5.6),aperture:.025,focus:v(-.5,1.6,4.8)},
  {name:'s048_empty_alley',t0:29.82,t1:30.87,lens:24,pos:v(.3,1.6,4.2),aim:v(.6,.9,-9),aperture:.006},
  {name:'s049_hold',t0:30.87,t1:32.37,lens:[[0,24],[1,28]],pos:[[0,v(-.4,1.7,5.2)],[1,v(-.3,1.65,4.4)]],aim:v(.3,1.1,-6),aperture:.006},
 ]
 const actors=t=>t<ALLEY_T?[kA]:t<29.82?[kW,vale]:[kW]
 const camL=rig(S,wL,shots,{avoid:t=>kA.last().proxies}),camA=rig(S,wA,shots,{avoid:t=>[...kW.last().proxies,...(t<29.82?vale.last().proxies:[])],impacts:[{t:27.0,amp:.012}]})
 // ---------------- overlays: match-cut cracks, odometers (Kirito purple) ----------------
 const oc=document.createElement('canvas');oc.width=S.W;oc.height=S.H;const og=oc.getContext('2d'),otex=new T.CanvasTexture(oc);otex.colorSpace=T.SRGBColorSpace
 const ov=new T.Mesh(new T.PlaneGeometry(S.W,S.H),new T.MeshBasicMaterial({map:otex,transparent:true,depthTest:false,toneMapped:false}));ov.position.set(S.W/2,-S.H/2,0);S.overlay.add(ov)
 const crackLines=(()=>{let s=9;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),L=[]
  for(let i=0;i<16;i++){let x=S.W*.5,y=S.H*.62,a=i/16*6.283,pts=[[x,y]];for(let k=0;k<22;k++){a+=(r()-.5)*.5;x+=Math.cos(a)*48;y+=Math.sin(a)*48;pts.push([x,y])}L.push(pts)}return L})()
 function odometer(x,y,val,digits,label,k,sep){og.save();og.globalAlpha=k;og.translate(x,y)
  const W=74,Hh=104,n=digits;og.fillStyle='rgba(14,10,30,.78)';og.fillRect(-16,-Hh-16,n*W+32+(sep?30:0),Hh+64)
  let cx=0;for(let i=0;i<n;i++){if(sep&&i===n-2){og.fillStyle='#b48cff';og.font='bold 84px sans-serif';og.fillText(':',cx+2,-18);cx+=30}
   const place=10**(n-1-i),f=val/place,d=Math.floor(f)%10,frac=i===n-1?f-Math.floor(f):Math.max(0,Math.min(1,(f-Math.floor(f))*place>place-1?(f*place%place)-(place-1):0))
   og.save();og.beginPath();og.rect(cx,-Hh,W-6,Hh);og.clip();og.fillStyle='#7b54c9';og.fillRect(cx,-Hh,W-6,Hh)
   og.fillStyle='#ffffff';og.font='bold 92px sans-serif';og.textAlign='center';og.fillText(String(d),cx+(W-6)/2,-14-frac*Hh);og.fillText(String((d+1)%10),cx+(W-6)/2,-14+Hh-frac*Hh);og.restore();cx+=W}
  og.fillStyle='#e9e0ff';og.font='bold 30px sans-serif';og.textAlign='left';og.fillText(label,0,40);og.restore()}
 function overlay(t){og.clearRect(0,0,S.W,S.H)
  if(t<.45){const k=1-smooth(t,.08,.45);og.strokeStyle=`rgba(245,248,255,${.9*k})`;og.lineWidth=5;og.lineCap='round';for(const pts of crackLines){og.beginPath();pts.forEach(([x,y],i)=>i?og.lineTo(x,y):og.moveTo(x,y));og.stroke()}}
  if(t>SH.s034[0]+.15&&t<SH.s034[1]){const k=smooth(t,SH.s034[0]+.15,SH.s034[0]+.4)*(1-smooth(t,SH.s034[1]-.2,SH.s034[1]));odometer(S.W*.36,S.H*.24,312*smoother(t,SH.s034[0]+.2,SH.s034[0]+1.25),3,'CAPES A WEEK',k)}
  if(t>SH.s047[0]+.1&&t<SH.s047[1]){const k=smooth(t,SH.s047[0]+.1,SH.s047[0]+.3)*(1-smooth(t,SH.s047[1]-.15,SH.s047[1]));const m=4*smoother(t,SH.s047[0]+.2,SH.s047[0]+1.05);odometer(S.W*.62,S.H*.26,Math.floor(m)*100+Math.round((m%1)*60)*0,3,'MINUTES · NO AMBULANCE YET',k,true)}
  otex.needsUpdate=true}
 // ---------------- per frame ----------------
 function poseAll(t){
  const inL=t<ALLEY_T
  L.root.visible=inL;A.root.visible=!inL;kA.root.visible=inL;kW.root.visible=!inL&&!(t>=11.9&&t<13.3);vale.root.visible=!inL&&t<29.82&&t>=11.9
  S.scene.fog=inL?fogL:fogA
  // cape prop
  const c=capeState(t);cape.visible=inL&&c.show;cape.position.copy(c.p);flapPivot.rotation.x=Math.PI*c.fold*.985;flap.position.y=.012*c.fold;cape.rotation.y=.04
  L.set({rack:rackAt(t),rackSpeed:t>4.85&&t<6.35?1:0})
  if(inL){kA.pose(kirLaund(t),wL)}
  else{
   vale.pose(valePose(t),wA)
   kW.pose(kirAlley(t),wA)
   const ph=t>19.95&&t<26.92;phone.visible=ph||(t>28.32&&t<29.82);phL.intensity=phone.visible?.8:0
   if(phone.visible){const h=kW.last().proxies.find(p=>p.name==='handR');phone.position.copy(h.p).add(v(0,.06,0));phone.lookAt(S.cam.position);PH.setScreen(t<26.92?t-19.95:t-28.32+220)}
   // bottle lifts a centimetre and wobbles (s042), falls back with the drops (s046)
   const bl=smooth(t,18.4,18.9)*(1-smooth(t,26.92,27.05))+smooth(t,23.7,24.2)*(1-smooth(t,26.92,27.0))*1.5
   bottle.position.y=.012*bl+.004*bl*Math.sin(t*9);bottle.rotation.z=.08*bl*Math.sin(t*5.3);bottle.visible=t<29.82
   const liftAt=u=>smoother(u,23.68,24.4)*(1-smooth(u,26.92,27.05))+.08*smooth(u,18.3,18.9)*(1-smooth(u,23.6,23.7)),lift=liftAt(t)
   A.rain.set({liftFrac:(t>=25.06&&t<26.92)?.3:(t>=23.66&&t<25.06)?.7:1})
   A.set({lid:smoother(t,23.7,24.2)*(1-smooth(t,26.92,27.02)),lift,liftPrev:liftAt(t-1/30),tyres:smooth(t,29.82,29.9),tail:t>29.82?smoother(t,29.85,30.85):-1,cat:smooth(t,10.6,11.2)})
   note.visible=t>27&&t<29.82;if(note.visible){const h=vale.last().proxies.find(p=>p.name==='handL');note.position.copy(h.p).add(v(0,.03,0));note.rotation.set(-Math.PI/2,0,.3);NOTE.unfold(1)}
   const eg=t>=11.9&&t<29.82?(t<19.8?1:.6):0;eyeGlow.intensity=1.2*eg*(1+.2*Math.sin(t*6));eyeGlow.position.copy(EYE).add(v(-.25,0,0))
  }
 }
 const cams=t=>t<ALLEY_T?camL.apply(t):camA.apply(t)
 function draw(t){
  poseAll(t)
  const c=cams(t)
  if(t<ALLEY_T){L.update(t,S.cam);LIGHT.keyDir.value.set(.1,1,.25).normalize();LIGHT.keyColor.value.set('#fff1dc');LIGHT.rimDir.value.set(-.3,.3,1).normalize();LIGHT.rimColor.value.set('#9fc0ff');LIGHT.rimAmount.value=.7}
  else{A.update(t,S.cam);LIGHT.keyDir.value.set(-.6,.75,.1).normalize();LIGHT.keyColor.value.set('#ffc890');LIGHT.rimDir.value.set(.2,.35,1).normalize();LIGHT.rimColor.value.set('#9fb8ff');LIGHT.rimAmount.value=.85
   if(t>23.66&&t<26.92)LIGHT.rimColor.value.set('#c8dcff')
   if(t>=11.9&&t<19.8&&!(t>=16.47&&t<18.14)){LIGHT.rimColor.value.set('#c4c8d4');LIGHT.rimAmount.value=1.0}}
  if(t>=11.9&&t<29.82)for(const s of eyeSmoke)s.update(t,S.cam)
  for(const s of eyeSmoke)s.root.visible=t>=11.9&&t<23.66
  lightFrame(S.cam,S.H);overlay(t)
  // faces are never blurred (user 2026-12-19): focus on the nearest visible face in frame and cap the aperture
  // (<= .012 under 6 m, <= .006 beyond) so only the background softens; a face pressed against the lens at the frame
  // edge (foreground occluder) is skipped. Inserts with no face in frame keep their designed depth of field.
  let fd=c.focus,ap=c.aperture,near=1e9
  for(const [R,h] of [[kA,()=>kHead(kA)],[kW,()=>kHead(kW)],[vale,vHead]]){if(!R.root.visible)continue;const p=h(),q=p.clone().project(S.cam)
   if(!(q.z<1&&Math.abs(q.x)<1.05&&Math.abs(q.y)<1.05))continue;const d=S.cam.position.distanceTo(p);if(d<.7&&Math.abs(q.x)>.45)continue;if(d<near){near=d;fd=d}}
  if(near<1e9)ap=Math.min(ap,near<6?.012:.006)
  S.set({focus:fd,aperture:ap,ink:.9,inkFar:70,glow:.4,glowCut:.8,vignette:.38,grain:.016,lift:new T.Color(.01,.011,.02)})
  S.frame(t)}
 function qa(){
  const a=sweep({duration:ALLEY_T-1/30,fps:30,pose:poseAll,world:wL,cams:t=>camL.apply(t),characters:[{name:'kirito',h:kA}]})
  const shift=r=>r.replace(/(\d+\.\d+)-(\d+\.\d+) s/,(m,x,y)=>`${(+x+ALLEY_T).toFixed(2)}-${(+y+ALLEY_T).toFixed(2)} s`)
  const b=sweep({duration:29.82-ALLEY_T-1/30,fps:30,pose:t=>poseAll(t+ALLEY_T),world:wA,cams:t=>camA.apply(t+ALLEY_T),characters:[{name:'kirito',h:kW},{name:'vale',h:vale,floorCheck:true}]})
  const c=sweep({duration:DUR-29.82-1/30,fps:30,pose:t=>poseAll(t+29.82),world:wA,cams:t=>camA.apply(t+29.82),characters:[{name:'kirito',h:kW}]})
  const fail=a.fail||b.fail||c.fail
  return {fail,pass:!fail,frames:Math.round(DUR*30),issues:[...a.issues,...b.issues.map(shift),...c.issues.map(r=>r.replace(/(\d+\.\d+)-(\d+\.\d+) s/,(m,x,y)=>`${(+x+29.82).toFixed(2)}-${(+y+29.82).toFixed(2)} s`))],log:[...wL.log,...wA.log],
   shots:shots.map((s,i)=>({name:s.name,type:'shot',first:Math.round(s.t0*30),end:Math.round(s.t1*30),reason:'c01.yml '+s.name.slice(0,4)}))}}
 return {duration:DUR,fps:30,draw,qa}
}
