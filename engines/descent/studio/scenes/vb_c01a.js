// villain_body c01, part 1 (s001-s030, chunk time 0-51.11 s): the cold open on the night plaza.
// Ice fist and skid, cars lifted and cut by lightning, fire punch on the gravity shell, plank flight through the
// fountain, Alden lands on the tower wall and tears off the giant LED screen, throws it, the one-finger catch freeze
// (cracks across Vale's own face, hanging drops ring), the price on his legs, Alden's public image, every screen calls
// him a monster, "Goodnight, Dorian.", VHS rewind. Shot list: film/villain_body/shots/c01.yml (t0/dur from the voice).
// Story clock: st(t) = edit time, held during the freeze (s013 -> mid s016), reversed during the rewind (s030).
import * as T from 'three'
import {studio,v,smooth,smoother,sat,noise1,mix} from '../core.js'
import {World} from '../world.js'
import {createVale,createAlden} from '../cast/human.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand,aimHead,blendPose} from '../cast/poses.js'
import {STAND,HERO} from '../cast/hero.js'
import {rig} from '../camera.js'
import {plaza,PZ} from '../sets/plaza.js'
import * as FX from '../fx/toonfx.js'
import * as VB from '../fx/vbfx.js'
import {sweep} from '../qa.js'

// ---- edit: shots (chunk time) ----
import {SHOTS as ALL} from './data/vb_c01_shots.js'
const SHOTS=ALL.slice(0,ALL.findIndex(x=>x[0]==='s031')).map(([n,a,b,type,reason])=>[n,a,b,type||'wide',reason||n])
const TS=n=>SHOTS.find(x=>x[0]===n)[1],TE=n=>SHOTS.find(x=>x[0]===n)[2],inS=(t,n)=>t>=TS(n)&&t<TE(n)
const DUR=TE('s030'),FPS=30
const FREEZE0=19.6,FREEZE1=24.75,HOLD=FREEZE1-FREEZE0   // story-time freeze (old clock)
const OFF=TS('s007')-11.15,EF0=FREEZE0+OFF,EF1=FREEZE1+OFF   // edit times of the freeze
// the fight (s001-s006, user 2026-12-19: slower, every power seen close): edit time -> story time keys, with holds on the hits
const WARP=[[0,-2.6],[TS('s001b'),-1.3],[TS('s001c'),-.75],[TS('s001d'),0],[TS('s001d')+.3,.15],[TS('s001d')+.45,.15],[TS('s001e'),.35],[TS('s002'),1.05],[TS('s003'),3.6],[TS('s003b'),4.05],[TS('s003c'),4.4],[TS('s003d'),4.44],[TS('s004'),4.66],[TS('s005'),5.9],[TS('s005b'),6.16],[TS('s005c'),6.5],[TS('s005d'),6.57],[TS('s005d')+.24,6.6],[TS('s005d')+.39,6.6],[TS('s005e'),6.85],[TS('s006'),7.15],[TS('s007'),11.15]]
function warp(t){for(let i=0;i<WARP.length-1;i++){const [a,x]=WARP[i],[b,y]=WARP[i+1];if(t<b)return x+(y-x)*sat((t-a)/(b-a))}return 11.15}
const editOf=st=>{for(let i=0;i<WARP.length-1;i++){const [a,x]=WARP[i],[b,y]=WARP[i+1];if(st>=x&&st<=y&&y>x)return a+(b-a)*(st-x)/(y-x)}return 0}
const EDIT_ICE=editOf(.15),EDIT_PUNCH=editOf(6.6),EDIT_LAND=editOf(8),EDIT_CRASH=editOf(5.05)
function storyOld(t){
 if(t<FREEZE0)return t
 if(t<FREEZE1)return FREEZE0+(t-FREEZE0)*.004
 if(t<49.71)return t-HOLD
 const k=smoother(t,49.71,51.1);return mix(49.71-HOLD,.4,k)}
function story(t){return t<TS('s007')?warp(t):storyOld(t-OFF)}
const frozen=t=>t>=EF0&&t<EF1

// ---- geography (plaza metres) ----
const X=-3.5,SKID0=-19,SKID1=-10.5,LAND=8,CATCH=15.5
const ALDEN0=v(5,12.5,-25),ALDEN_UP=v(4,16,-14),WALL=v(13.2,20,-35.25),HOLD_AT=v(0,25.5,-27),ALDEN_AFTER=v(7,16,3)
const ease=(t,a,b)=>smoother(t,a,b)

export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true,near:.08,far:900}),world=new World()
 const BIG=[{t:EDIT_ICE,p:v(X,1.55,SKID0-.75),size:1.7,seed:1,light:1200},{t:EDIT_PUNCH,p:v(X,1.5,SKID1-.78),size:1.9,seed:2,light:1500},{t:EDIT_LAND,p:v(X,.4,LAND),size:.75,seed:3,light:350},{t:EF0,p:v(X,2.55,CATCH),size:.9,seed:4,light:700}]
 S.renderer.localClippingEnabled=true
 S.scene.background=new T.Color('#070a14')
 const SET=plaza(S.scene,world,{seed:808,camera:S.cam})
 const vale=createVale(S.scene,{torn:1}),alden=createAlden(S.scene)
 LIGHT.keyDir.value.set(-.45,.75,.5).normalize();LIGHT.rimDir.value.set(.6,.35,-.7).normalize();LIGHT.rimColor.value.set('#9fc0ff');LIGHT.keyColor.value.set('#ffd9a8')
 // FX
 const ice=VB.iceFist(S.scene),bolts=VB.lightning(S.scene),shellV=VB.shell(S.scene),sparksHit=VB.hitSparks(S.scene),rings=VB.shockRings(S.scene)
 // level-2 FX (user 2026-12-19, reference video): craters with glowing seams, grit storms, cel smoke clouds, trails, focus ticks
 const craters={land:VB.crater(S.scene,{seed:3}),crash:VB.crater(S.scene,{seed:5}),feet:VB.crater(S.scene,{seed:7}),ice:VB.crater(S.scene,{seed:9})}
 const grits={ice:VB.grit(S.scene,{seed:1,count:180,color:'#bfe8ff',speed:9,dir:v(0,.4,-1),cone:.9,size:.05}),iceStone:VB.grit(S.scene,{seed:2,count:120,speed:6,dir:v(0,1,0),cone:.8}),
  skid:[0,1,2].map(i=>VB.grit(S.scene,{seed:10+i,count:70,speed:4,dir:v(0,1,-.6),cone:.6,size:.035})),crash:VB.grit(S.scene,{seed:20,count:220,speed:9,dir:v(0,1,0),cone:.9,size:.07}),
  punch:VB.grit(S.scene,{seed:21,count:160,speed:8,dir:v(0,.5,-1),cone:1,size:.04,color:'#ffb070'}),land:VB.grit(S.scene,{seed:22,count:260,speed:8,dir:v(0,1,0),cone:.9,size:.07}),feet:VB.grit(S.scene,{seed:23,count:90,speed:3,dir:v(0,1,0),cone:.9,size:.04})}
 const smokeCol=['#f6dfba','#c9a8c9','#6c5a88']
 const clouds={crash:FX.smokePuffs(S.scene,{origin:v(-6,.4,-14),count:46,duration:3.4,spread:1.9,rise:1.1,scale:2.4,seed:31,colors:smokeCol,heat:0}),land:FX.smokePuffs(S.scene,{origin:v(X,.3,LAND),count:50,duration:3.4,spread:2.0,rise:1.0,scale:2.5,seed:32,colors:smokeCol,heat:0}),
  ice:FX.smokePuffs(S.scene,{origin:v(X,1.4,SKID0-.6),count:30,duration:2.4,spread:2,rise:.4,scale:1.6,seed:33,colors:['#f4fbff','#bcd6ee','#7d96bc'],heat:0}),punch:FX.smokePuffs(S.scene,{origin:v(X,1.5,SKID1-.7),count:30,duration:2.2,spread:1.8,rise:.7,scale:1.6,seed:34,colors:smokeCol,heat:0})}
 const trails={ice:VB.trail(S.scene,{color:'#dff4ff',width:1.4,bright:1.3}),dive:VB.trail(S.scene,{color:'#ffb050',width:.9,bright:1.5,additive:true}),plank:VB.trail(S.scene,{color:'#f0f4ff',width:.8})}
 const IMP=VB.impacts(S.scene),fireSplash=[0,1,2,3,4].map(i=>FX.fire(S.scene,{origin:v(),size:.3,seed:60+i})),contactSparks=[FX.sparks(S.scene,{origin:v(X,1.55,SKID0-.75),count:60,dir:v(0,.3,-1),cone:1.1,speed:7,seed:71,color:'#dff6ff'}),FX.sparks(S.scene,{origin:v(X,1.5,SKID1-.78),count:80,dir:v(0,.3,-1),cone:1.1,speed:8,seed:72})]
 const trench=VB.trenches(S.scene),ring=VB.drops(S.scene,{count:110}),sheet=VB.waterSheet(S.scene),H=VB.hud(S)
 const deb=[VB.debris(S.scene,{seed:3,count:16,size:.2,speed:5,dir:v(0,1,1),t0:.15}),VB.debris(S.scene,{seed:4,count:22,size:.35,speed:7,dir:v(0,1,0),colors:['#3a3f4c','#5d3a36','#2b2f3a'],t0:5.0}),
  VB.debris(S.scene,{seed:5,count:12,size:.12,speed:3,dir:v(0,1,0),t0:FREEZE1+1})]
 const iceShards=VB.debris(S.scene,{seed:7,count:30,size:.16,speed:9,dir:v(0,.6,-1),colors:['#d8f6ff','#9cd0ee','#f4feff'],t0:.15})
 const heelSparks=FX.sparks(S.scene,{origin:v(X,.05,SKID0),count:50,dir:v(0,.6,-1),cone:.7,speed:4,seed:9})
 const dustSkid=FX.dustBurst(S.scene,{origin:v(X,0,SKID1),radius:1.4,count:34,seed:11,color:'#6d7488'})
 const dustLand=FX.dustBurst(S.scene,{origin:v(X,0,LAND),radius:1.8,count:40,seed:12,color:'#6d7488'})
 const dustFeet=FX.dustBurst(S.scene,{origin:v(X,0,CATCH),radius:.9,count:26,seed:13,color:'#6d7488'})
 const carSparks=FX.sparks(S.scene,{origin:v(-8,.2,-20),count:70,dir:v(0,1,.5),cone:.9,speed:6,seed:15})
 const fistFire=FX.fire(S.scene,{origin:v(),size:.55,seed:21}),handFire=FX.fire(S.scene,{origin:v(),size:.22,seed:22})
 const frost=FX.smokePuffs(S.scene,{origin:v(X,1.4,-18),count:22,duration:1.6,spread:1.4,rise:.3,seed:23,colors:['#eef8ff','#bcd6ea','#8aa4c4'],heat:0})
 const handIce=VB.iceFist(S.scene,{seed:44}),frostHand=FX.smokePuffs(S.scene,{origin:v(),count:22,duration:2.6,spread:.5,rise:.05,scale:.35,seed:24,colors:['#f2fbff','#c4def0','#8fb0d0'],heat:0})
 // car halves: each liftable car is rebuilt as two halves cut at its middle (boxes spanning the cut are split)
 const halves=SET.cars.map((c,ci)=>{const hs=[-1,1].map(s=>{const g=new T.Group();S.scene.add(g)
   c.root.traverse(m=>{if(!m.isMesh||m===c.root)return;const geo=m.geometry,p=m.position.clone(),P=geo.parameters||{}
    if(geo.type==='BoxGeometry'&&p.x-P.width/2<0&&p.x+P.width/2>0){const l=s<0?(0-(p.x-P.width/2)):(p.x+P.width/2);const nm=new T.Mesh(new T.BoxGeometry(l,P.height,P.depth),m.material);nm.position.set(s<0?p.x-P.width/2+l/2:l/2+0*p.x,p.y,p.z);if(s>0)nm.position.x=l/2;nm.rotation.copy(m.rotation);g.add(nm)}
    else if(Math.sign(p.x||1e-3)===s){const nm=m.clone();g.add(nm)}})
   // molten cut face
   const cut=new T.Mesh(new T.PlaneGeometry(1.8,1.5),new T.MeshBasicMaterial({color:new T.Color('#ff8a2a').multiplyScalar(1.6),side:T.DoubleSide}));cut.position.set(s*.01,.95,0);cut.rotation.y=Math.PI/2;cut.userData.noInk=true;g.add(cut)
   g.visible=false;return g});return {car:c,hs,ci}})
 // the crowd energy and the screens
 SET.screen2.setFace('most_dangerous')

 // ---------------- story: positions ----------------
 const scr=SET.screen,SH=scr.h
 // fingertip height when the arm is straight up
 const TIP=v(X,2.5,CATCH)
 function screenState(st){
  const home=scr.home.clone()
  if(st<11.6)return {p:home,rx:0,ry:0,torn:0,crack:0}
  if(st<12.55){const k=ease(st,11.6,12.5);return {p:home.clone().add(v(0,.25*k,.6*k)),rx:-.06*k,ry:0,torn:k,crack:0}}
  // lifted overhead with Alden: face down
  const over=HOLD_AT.clone().add(v(0,3.6,0))
  if(st<15.2){const k=ease(st,12.55,14.4);const from=home.clone().add(v(0,.25,.6)),p=from.clone().lerp(over,k);p.y+=Math.sin(Math.PI*k)*2;return {p,rx:mix(-.06,Math.PI/2,k),ry:0,torn:1,crack:0}}
  // thrown: spins edge over edge (1.5 turns) to land flat, face down, on the fingertip at FREEZE0
  const k=sat((st-15.2)/(FREEZE0-15.2)),e=1-(1-k)**2.2,tgt=TIP.clone().add(v(0,.55,0))
  if(st<FREEZE0){const p=over.clone().lerp(tgt,e);p.y+=Math.sin(Math.PI*e)*4;return {p,rx:Math.PI/2+Math.PI*3*(1-e)**1.3,ry:.15*(1-e),torn:1,crack:0}}
  // caught: bobs with each heartbeat after the freeze, cracks spread
  const after=st-FREEZE0,beat=after>.1?.012*Math.max(0,Math.sin(after*Math.PI*2*1.2)):0
  return {p:tgt.clone().add(v(0,-beat,0)),rx:Math.PI/2,ry:0,torn:1,crack:mix(.55,1,sat(after/12))}
 }
 // Vale: a pose for story time st
 function valePose(st,t){
  let x=X,z=SKID0,yaw=Math.PI,dip=0,lean=0,face={}
  let P
  const R=(P,lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root)
  if(st<-.75){ // waits, looks up; arms come up as the ice fist forms
   P=stand(x,z,yaw,st,{face:{shock:ease(st,-1.25,-.95)*.7,strain:ease(st,-1.0,-.8)}});const k=ease(st,-1.2,-.8)
   P.handL.p=R(P,mix(-.31,-.1,k),mix(-.27,.42,k),mix(.03,.32,k));P.handR.p=R(P,mix(.31,.12,k),mix(-.27,.48,k),mix(.03,.3,k));P.handL.curl=P.handR.curl=mix(.3,.9,k);P.handL.angle=-1.2*k;P.handR.angle=1.2*k;dip=.12*k}
  else if(st<1.05){ // brace, hit at .15, skid back to SKID1 on the heels
   const k=1-(1-sat((st-.15)/.85))**2.4;z=mix(SKID0,SKID1,st<.15?0:k)
   P=stand(x,z,yaw,st,{face:{strain:1,squint:.4}});dip=.24;lean=.18
   P.handL.p=R(P,-.1,.42,.32);P.handR.p=R(P,.12,.48,.3);P.handL.curl=P.handR.curl=.9;P.handL.angle=-1.2;P.handR.angle=1.2
   P.footL.p=R(P,-.16,HERO.sole-P.root.y,-.18);P.footR.p=R(P,.16,HERO.sole-P.root.y,.25);P.footL.pitch=P.footR.pitch=-.35}
  else if(st<3.9){ // skid stop, rise from the crouch
   z=SKID1;const k=ease(st,1.3,2.7);P=stand(x,z,yaw,st,{face:{strain:1-k*.6}});dip=.28*(1-k);lean=.2*(1-k)
   P.handL.p=R(P,-.3,mix(-.05,-.27,k),mix(.25,.05,k));P.handR.p=R(P,.3,mix(-.05,-.27,k),mix(.25,.05,k))}
  else if(st<6.3){ // flick two fingers, cars rise, lower the hand
   z=SKID1;P=stand(x,z,yaw,st,{face:{strain:.5,calm:.3}})
   const up=ease(st,3.75,3.96)*(1-ease(st,4.9,5.8)),snap=ease(st,3.96,4.03)
   P.handR.p=R(P,mix(.3,.34,up),mix(-.27,.38,up),mix(.05,.36,up));P.handR.angle=mix(.1,2.6,up);P.handR.curl=[mix(.3,1,snap),mix(.3,0,snap),mix(.3,0,snap),mix(.3,1,snap),mix(.3,1,snap)]}
  else if(st<6.75){ // brace against the dive
   z=SKID1;P=stand(x,z,yaw,st,{face:{shock:.6,strain:.6}});dip=.15
   P.handL.p=R(P,-.1,.42,.32);P.handR.p=R(P,.12,.48,.3);P.handL.curl=P.handR.curl=.9;P.handL.angle=-1.2;P.handR.angle=1.2}
  else if(st<8.0){ // plank flight backward through the fountain spray
   const k=sat((st-6.75)/1.25),e=k<.5?k*1.25:mix(.625,1,(k-.5)/.5)    // slower through the fountain
   z=mix(SKID1,LAND,e);P=stand(x,z,yaw,st,{face:{shock:.5,strain:.6}})
   P.root.y=1.35+.6*Math.sin(Math.PI*e);lean=-1.15
   {const B=new T.Euler(lean,yaw,0,'YXZ'),L=(lx,ly,lz)=>v(lx,ly,lz).applyEuler(B).add(P.root);P.footL.p=L(-.13,-STAND+HERO.sole+.06,0);P.footR.p=L(.13,-STAND+HERO.sole+.06,0);P.footL.pitch=P.footR.pitch=-.4}
   P.handL.p=R(P,-.42,.12,-.05);P.handR.p=R(P,.42,.12,-.05)}
  else if(st<10){ // land and skid to the front of the stands, rise
   const k=1-(1-sat((st-8)/1.0))**2.5;z=mix(LAND,CATCH,k);P=stand(x,z,yaw,st,{face:{strain:.8}});const r=ease(st,8.9,9.9);dip=.3*(1-r);lean=.25*(1-r)
   P.handL.p=R(P,-.36,mix(-.1,-.27,r),mix(.25,.05,r));P.handR.p=R(P,.36,mix(-.1,-.27,r),mix(.25,.05,r))}
  else{ // braced under the throw, then the catch
   z=CATCH;P=stand(x,z,yaw,st,{face:{strain:.4,squint:.2}})
   const raise=ease(st,18.95,19.5),caught=st>=FREEZE0-.02
   if(raise>0){P.handR.p=v(TIP.x,mix(P.root.y-.27,TIP.y-.19,raise),mix(z-.05,TIP.z,raise));P.handR.angle=3.1;P.handR.spin=Math.PI*.5;P.handR.curl=[1,0,1.35,1.4,1.45]}
   if(caught){const after=st-FREEZE0,beat=Math.max(0,Math.sin(after*Math.PI*2*1.2));dip=.05+.02*beat;P.face={strain:1,squint:.3,pain:after>6?.3:0}
    // tremble: the whole arm shakes a few mm, more as the minutes pass
    const sh=.004+.006*sat(after/15);P.handR.p.x+=sh*noise1(t*40,1);P.handR.p.z+=sh*noise1(t*37,2)
    P.handL.p=R(P,-.36,-.22,.06);P.handL.curl=1}
   else{P.handL.p=R(P,-.36,-.24,.06)}
   P.face.hairSwing=raise}
  P.root.y-=dip;P.lean=lean;P.t=st
  // the coat flares in the wind of the fight
  P.coat={swing:v(0,0,st<1.05&&st>.15?-.25:st>6.75&&st<8?-.35:.05*Math.sin(st*1.7)),flutter:st<10?.8:.3}
  return P
 }
 // Alden: floating poses
 function floatPose(p,yaw,st,face={}){const P=stand(p.x,p.z,yaw,st,{face});const dy=p.y-0+.04*Math.sin(st*1.3);P.root.y+=dy;P.footL.p.y+=dy+.04;P.footR.p.y+=dy+.04;P.footL.p.x+=.05;P.footR.p.x-=.05;P.footL.pitch=P.footR.pitch=.55;P.bend=0;P.t=st;P.floor=-99;return P}
 function aldenPose(st){
  const look=v(X,1.6,st<10?mix(SKID1,CATCH,ease(st,6.8,9)):CATCH)
  let P
  if(st<6.16){P=floatPose(ALDEN0,Math.atan2(X-ALDEN0.x,SKID0-ALDEN0.z),st,{smile:st<-1?.2:.7,cold:st<-1?.8:0});const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root)
   const cast=st<.6?ease(st,-2.6,-2.0):ease(st,4.2,4.35)*(1-ease(st,4.7,5.2));const fire=ease(st,5.9,6.05),dV=v(X,1.6,SKID0).sub(P.root).normalize(),side=v(dV.z,0,-dV.x).normalize()
   const dV2=v(dV.x,dV.y*.3,dV.z).normalize(),reach=P.root.clone().add(v(0,.52,0)).addScaledVector(side,-.14).addScaledVector(dV2,.8),rest=R(.27,-.25,.05),fist=R(.24,.3,.38)
   P.handR.p=rest.clone().lerp(reach,cast).lerp(fist,fire);P.handR.curl=fire?1:.05;P.handR.angle=1.6*cast}
  else if(st<6.75){ // dive with the fire fist
   const k=ease(st,6.16,6.6),p=ALDEN0.clone().lerp(v(X+.1,1.0,SKID1-1.25),k);P=floatPose(p,Math.atan2(X-p.x,SKID1-p.z),st,{angry:.3});P.lean=.5*k
   const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root);P.handR.p=R(.18,.42,.55);P.handR.curl=1}
  else if(st<11.15){const k=ease(st,6.9,9.5),p=v(X+.1,1.0,SKID1-1.25).lerp(ALDEN_UP,k);P=floatPose(p,Math.atan2(look.x-p.x,look.z-p.z),st,{smile:.8})
   const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root);const c=ease(st,8.6,9.4);P.handL.p=R(-.32,mix(-.25,.05,c),mix(.05,.3,c));P.handR.p=R(.32,mix(-.25,.05,c),mix(.05,.3,c));P.handL.curl=P.handR.curl=.25}
  else if(st<12.6){ // fly to the wall and land on it, body at 90 degrees (feet on the facade)
   const k=ease(st,11.15,11.6),p=ALDEN_UP.clone().lerp(WALL,k);P=floatPose(p,0,st,{smile:.4});P.lean=mix(0,1.45,k)
   const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root);P.handL.p=R(-.5,.25,.2).applyAxisAngle(v(1,0,0),0);P.handR.p=R(.5,.25,.2)
   if(k>.5){P.root.set(WALL.x,WALL.y,WALL.z+1.05);P.lean=1.5708;const B=new T.Euler(1.5708,0,0,'YXZ'),L=(lx,ly,lz)=>v(lx,ly,lz).applyEuler(B).add(P.root)
    P.footL.p=L(-.12,-STAND+.08+HERO.sole,0);P.footR.p=L(.12,-STAND+.08+HERO.sole,0);P.footL.pitch=P.footR.pitch=0;P.handL.p=L(-.5,.25,.15);P.handR.p=L(.5,.25,.15)}}
  else{ // overhead lift, throw, then hang above the catch
   const up=ease(st,12.55,14.4),thr=ease(st,15.0,15.25),after=ease(st,15.4,18.5)
   const p=HOLD_AT.clone().lerp(ALDEN_AFTER,after);P=floatPose(p,st<15.4?0:Math.atan2(X-p.x,CATCH-p.z),st,{smile:st>16?.85:.4})
   const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),P.yaw).add(P.root)
   if(st<15.5){P.handL.p=R(-.3,mix(-.25,.95,up)-.4*thr,mix(.05,.1,up)+.6*thr);P.handR.p=R(.3,mix(-.25,.95,up)-.4*thr,mix(.05,.1,up)+.6*thr);P.handL.angle=-3;P.handR.angle=3;P.handL.curl=P.handR.curl=.15}
   else{const c=.6+.4*Math.sin(st*1.1);P.handL.p=R(-.34,.0,.32);P.handR.p=R(.34,.0,.32);P.handL.curl=P.handR.curl=.25;P.handL.angle=-.6*c;P.handR.angle=.6*c}
   // "Goodnight, Dorian." (s029, story 42.7-44.6): the smile drops on "Dorian"
   if(st>42.6&&st<44.8){const d=ease(st,43.6,43.8);P.face={smile:1-d,cold:d,talk:st<44.3?.7:0}}
   if(st>39&&st<42.6)P.face={smile:1}}
  aimHead(P,look,.8);P.coat={swing:v(0,0,0),flutter:.15}
  return P
 }

 // ---------------- camera ----------------
 const head=()=>vale.head.getWorldPosition(v()),aHead=()=>alden.head.getWorldPosition(v())
 const sh=(n,o)=>{const s=SHOTS.find(x=>x[0]===n);return {name:n,t0:s[1],t1:s[2],drift:.02,...o}}
 const V=(st)=>{const P=valePose(st,st);return P.root.clone()}
 const iceAt=st=>{const hp=alden.last().proxies?.find(p=>p.name==='handR')?.p||ALDEN0.clone(),d=v(X,1.5,SKID0).sub(hp).normalize(),d2=v(d.x,d.y*.3,d.z).normalize(),palm=hp.clone().addScaledVector(d2,1.4)
  if(st<-.75)return {p:palm,d,grow:ease(st,-2.6,-1.5)};const tgt=v(X,1.5,SKID0-1.6);if(st<0){const k=ease(st,-.75,0);return {p:palm.clone().lerp(tgt,k*k),d,grow:1}}return {p:tgt.clone().add(v(0,0,.7*sat(st/.15))),d,grow:1}}
 const vHand=()=>vale.last().proxies?.find(p=>p.name==='handR')?.p||v(X,1.4,SKID1),aHand=()=>alden.last().proxies?.find(p=>p.name==='handR')?.p||ALDEN0.clone()
 const toV=()=>v(X,1.6,SKID0).sub(ALDEN0).normalize(),toH=()=>{const d=toV();d.y=0;return d.normalize()},sideH=()=>{const d=toH();return v(d.z,0,-d.x)}
 const shots=[
  sh('s001',{lens:32,pos:u=>aHead().addScaledVector(sideH(),5.0-.8*u).addScaledVector(toH(),2.2).add(v(0,-.8,0)),aim:()=>aHead().lerp(iceAt(story(0)).p,.5),ease:'inout',aperture:.006,clamp:false,roll:.04}),
  sh('s001b',{lens:50,pos:u=>head().add(v(.45,-.15,-1.15+.1*u)),aim:()=>head().add(v(0,.05,0)),aperture:.012,minDist:.5}),
  sh('s001c',{lens:28,pos:u=>{const c=iceAt(story(TS('s001c')+u*(TE('s001c')-TS('s001c'))));return c.p.clone().addScaledVector(c.d,-3.4).add(v(.6,.6,0))},aim:()=>v(X,1.4,SKID0),ease:'lin',aperture:.004,clamp:false}),
  sh('s001d',{lens:35,pos:u=>v(X+2.4,1.1,SKID0-.9+.15*u),aim:v(X,1.55,SKID0-.5),roll:-.12,aperture:.008,focus:v(X,1.6,SKID0)}),
  sh('s003',{lens:35,pos:u=>v(X-1.3,1.2,SKID1-1.9+.2*u),aim:()=>v(X-.3,1.35,SKID1-.3),ease:'lin',aperture:.01,clamp:false}),
  sh('s003c',{lens:40,pos:u=>aHead().addScaledVector(toH(),2.6-.3*u).addScaledVector(sideH(),-.9).add(v(0,-.25,0)),aim:()=>aHand().clone().lerp(aHead(),.5),aperture:.01,clamp:false}),
  sh('s005',{lens:35,pos:u=>aHead().addScaledVector(toH(),3.0-.4*u).addScaledVector(sideH(),1.0).add(v(0,-.3,0)),aim:()=>aHand().clone().lerp(aHead(),.55),aperture:.01,clamp:false}),
  sh('s005c',{lens:50,pos:u=>head().add(v(-.4,-.1,-1.1+.08*u)),aim:()=>head().add(v(0,.06,0)),aperture:.012,minDist:.5}),
  sh('s005e',{lens:28,pos:v(X-8,1.5,SKID1+2.5),aim:u=>v(X,1.8,mix(SKID1+.5,SKID1+4,u)),ease:'lin',aperture:.004}),
  sh('s001e',{lens:24,pos:u=>v(X-4.6,.6,mix(SKID0,SKID1,1-(1-u)**2)+1.2),aim:u=>v(X,1.1,mix(SKID0,SKID1,1-(1-u)**2)-1.2),ease:'lin',focus:v(X,1,-15),aperture:.004}),
  sh('s002',{lens:18,pos:[[0,v(X+9,6,4)],[1,v(X+14,15,16)]],aim:[[0,v(X-1,3,-14)],[1,v(X-2,6,-22)]],focus:v(X,1,SKID1),aperture:.002}),
  sh('s003b',{lens:35,pos:v(X+1.6,.9,SKID1+2.4),aim:v(X-3,2.6,SKID1-12),focus:v(X,1.6,SKID1),aperture:.02,drift:.01}),
  sh('s003d',{lens:24,pos:v(X+3,1.4,SKID1+3),aim:[[0,v(-9,4,-26)],[1,v(2,11,-25)]],ease:'in',focus:v(-6,8,-26),aperture:.004}),
  sh('s004',{lens:20,pos:v(X-5,1.2,SKID1+2),aim:v(X+1,2.4,SKID1-7),focus:v(X,1.4,SKID1),aperture:.006}),
  sh('s005b',{lens:50,pos:u=>{const a=aldenPose(mix(6.16,6.5,u)).root;return a.clone().add(v(1.2,.4,3.2))},aim:u=>aldenPose(mix(6.16,6.5,u)).root.clone().add(v(0,.3,0)),ease:'lin',aperture:.03,clamp:false}),
  sh('s005d',{lens:35,pos:v(X-5.2,1.4,SKID1-.6),aim:v(X,1.4,SKID1-.6),focus:v(X,1.4,SKID1-.6),aperture:.02}),
  sh('s006',{lens:28,pos:u=>{const r=valePose(story(TS('s006')+Math.min(u,.62)*(TE('s006')-TS('s006'))),0).root;return r.clone().add(v(-7.5,.5,-1.5+2*u))},aim:u=>{const r=valePose(story(TS('s006')+Math.min(u,.62)*(TE('s006')-TS('s006'))),0).root.clone().add(v(0,.2,0));return u<.62?r:r.lerp(aHead(),smooth(u,.62,1))},ease:'lin',aperture:.006}),
  sh('s007',{lens:28,pos:[[0,v(17,15,-27)],[1,v(16.5,16.5,-28)]],aim:[[0,v(12.5,18.5,-35)],[1,v(10,20,-35)]],focus:v(11,20,-35),aperture:.002,clamp:false}),
  sh('s008',{lens:24,pos:[[0,v(-2,2.2,20.5)],[1,v(-1.5,2.6,17.5)]],aim:[[0,v(0,22,-26)],[1,v(0,26,-26)]],focus:v(0,26,-26),aperture:.003}),
  sh('s009',{lens:32,pos:[[0,v(1.5,22.2,-21)],[1,v(1,22.6,-22.5)]],aim:v(0,29,-27),focus:v(0,28,-27),aperture:.004,clamp:false}),
  sh('s010',{lens:18,pos:v(X+.7,.5,CATCH+1.6),aim:()=>scr.root.position.clone(),focus:v(X,10,-10),aperture:.003}),
  sh('s011',{lens:22,pos:[[0,v(X-13,3.5,6)],[1,v(X-11,3.2,8)]],aim:v(X,1.8,CATCH+3),focus:v(X,1.6,CATCH),aperture:.006}),
  sh('s012',{lens:50,pos:u=>head().add(v(.55,-.05,-1.15+.15*u)),aim:()=>head().add(v(0,-.05,0)),ease:'lin',aperture:.05,minDist:.5}),
  sh('s013',{lens:20,pos:v(X+4.5,.45,CATCH-6),aim:v(X,3.2,CATCH),focus:v(X,2.2,CATCH),aperture:.002,drift:.004}),
  sh('s014',{lens:24,pos:u=>{const a=mix(-.55,-.1,u);return v(X+Math.sin(a)*8,1.0,CATCH+Math.cos(a)*-8)},aim:v(X,2.6,CATCH),ease:'inout',focus:v(X,2.4,CATCH),aperture:.003}),
  sh('s015',{lens:45,pos:u=>TIP.clone().add(v(.5,-.28+.03*u,-.4+.05*u)),aim:()=>TIP.clone().add(v(0,-.04,0)),ease:'lin',aperture:.015,focus:TIP.clone(),clamp:false}),
  sh('s016',{lens:35,pos:[[0,TIP.clone().add(v(.6,-.2,-.6))],[1,v(X+3.2,1.6,CATCH-5)]],aim:[[0,TIP.clone().add(v(0,.1,0))],[1,v(X,2.2,CATCH)]],focus:v(X,2.2,CATCH),aperture:.01}),
  sh('s017',{lens:40,pos:v(X+.9,.35,CATCH-1.3),aim:v(X,.4,CATCH),focus:v(X,.4,CATCH),aperture:.04}),
  sh('s018',{lens:35,pos:[[0,v(X+3.2,1.3,CATCH)],[1,v(X+2.6,1.3,CATCH)]],aim:v(X,1.5,CATCH),focus:v(X,1.4,CATCH),aperture:.02}),
  sh('s019',{lens:35,pos:v(X+2.4,1.4,CATCH-2.6),aim:v(X-.8,1.6,CATCH),focus:v(X,1.4,CATCH),aperture:.02}),
  sh('s020',{lens:50,pos:()=>TIP.clone().add(v(.75,-.45,-.6)),aim:()=>TIP.clone().add(v(0,-.25,0)),aperture:.05,clamp:false}),
  sh('s021',{lens:28,pos:[[0,v(-14,7.5,10)],[1,v(10,7.5,10)]],aim:[[0,v(-16,8,30)],[1,v(12,8,30)]],focus:v(0,4,24),aperture:.006}),
  sh('s022',{lens:35,pos:[[0,v(X+9,1.8,CATCH-8)],[1,v(X+13,6,CATCH-10)]],aim:[[0,v(X,3,CATCH)],[.35,v(X+5,10,CATCH-6)],[1,()=>aHead()]],ease:'in',aperture:.01}),
  sh('s023',{lens:45,pos:[[0,v(X+8,2.2,CATCH-9)],[1,v(X+6,2,CATCH-7)]],aim:v(X,1.7,CATCH),focus:v(X,1.6,CATCH),aperture:.004}),
  sh('s024',{lens:50,pos:()=>SET.screen2.root.position.clone().add(v(-10,-4,14)),aim:()=>SET.screen2.root.position.clone(),aperture:.003,clamp:false}),
  sh('s025',{lens:28,pos:[[0,v(-18,2,4)],[1,v(6,2.4,2)]],aim:[[0,v(-33,2,-10)],[.5,v(14,2.4,-20)],[1,v(14,3,24)]],focus:v(0,2,0),aperture:.004}),
  sh('s026',{lens:50,pos:u=>head().add(v(.35,-.15,-1.3+.3*u)),aim:()=>head().add(v(0,-.04,0)),ease:'lin',aperture:.05,minDist:.5}),
  sh('s027',{lens:60,pos:()=>vale.head.localToWorld(v(.045,.012,.45)),aim:()=>vale.head.localToWorld(v(.04,.012,.1)),aperture:.06,clamp:false,minDist:.3}),
  sh('s028',{lens:45,pos:()=>head().add(v(.85,-.2,-.7)),aim:()=>head().add(v(.1,.35,0)),aperture:.05,minDist:.5}),
  sh('s029',{lens:50,pos:u=>aHead().add(v(-.4,-.1,1.1-.15*u)),aim:()=>aHead(),ease:'lin',aperture:.05,minDist:.5,clamp:false}),
  sh('s030',{lens:24,pos:v(X+9,4,CATCH-14),aim:v(X,6,-10),focus:v(0,8,-10),aperture:.002}),
 ]
 const impacts=[{t:EDIT_ICE,amp:.25},{t:EDIT_CRASH,amp:.15},{t:EDIT_PUNCH,amp:.3},{t:EDIT_LAND,amp:.2},{t:EF0,amp:.12},{t:EF1+1.6,amp:.05}]
 const cam=rig(S,world,shots,{impacts,avoid:()=>[...vale.last().proxies,...alden.last().proxies]})

 // ---------------- animate one moment ----------------
 const tmp=v()
 function animate(t){
  const st=story(t),sd=frozen(t)?FREEZE0+(t-EF0)*.02:st   // frozen: background life drifts a hair
  // screen
  const ss=screenState(st);scr.brightness=st>FREEZE0-.5?.45:st>12.6?.75:1;scr.root.position.copy(ss.p);scr.root.rotation.set(ss.rx,ss.ry,0);scr.torn(ss.torn);scr.crack(ss.crack,.5,.5)
  // cars: rise 3.96-4.45 toward Alden, cut at 4.45-4.55, halves tumble and crash by 5.05
  SET.cars.forEach((c,i)=>{const H=halves[i],cutT=4.45+i*.05,lift=ease(st,3.96,4.4)
   const home=c.home.clone(),air=home.clone().add(v(2*(i-1),6+1.5*i,4)),fly=ALDEN0.clone().add(v((i-1)*3,-3,-1))
   const p=home.clone().lerp(air,lift).lerp(fly,ease(st,4.3,cutT)*.35)
   c.root.visible=st<cutT;c.root.position.copy(p);c.root.rotation.set(.3*lift*Math.sin(i+st*2),c.homeYaw+.4*lift*(i-1),.2*lift*Math.cos(i+st*3))
   for(const [j,h] of H.hs.entries()){const s=j?1:-1;h.visible=st>=cutT&&st<49.6;if(!h.visible)continue
    const u=st-cutT,land=.55+.1*i,ground=Math.min(u,land),q=p.clone().add(v(s*(1.2+3*ground),6*ground-9.8*ground*ground/2,(1-i)*2*ground))
    if(u>land){const k=u-land;q.y=.4;q.x+=s*Math.min(k,.5)*3;q.z+=(1-i)*Math.min(k,.5)}
    q.y=Math.max(q.y,.4);h.position.copy(q);h.rotation.set(u<land?u*4*s:1.2*s,c.homeYaw+s*u*.6,u<land?u*3:.4)}})
  // Vale and Alden
  const VP=valePose(st,t),AP=aldenPose(st)
  aimHead(VP,st<10?aHead():st<19?(st>16.8&&st<17.5?v(X,1.6,CATCH+6):scr.root.position.clone()):TIP.clone().add(v(0,.5,0)),.85)
  if(inS(t,'s028'))aimHead(VP,TIP.clone().add(v(0,-.15,0)),1)   // s028: looks at his own hand
  vale.pose(VP,world);alden.pose(AP,world)
  // shell: on through the fight; ripples from the hits; flickers when tired (s020)
  const center=vale.spine.getWorldPosition(tmp).clone().add(v(0,.25,0)),hits=[{p:center.clone().add(v(0,.3,-.7)),t:.15},{p:center.clone().add(v(0,.35,-.7)),t:6.6},{p:TIP.clone(),t:FREEZE0}]
  const on=st<1.4||(st>6.45&&st<8.4)||(st>FREEZE0-.05)?1:0,flick=(t>TS('s020')+.54&&t<TS('s020')+.61)?1:0
  shellV.update(sd,center,1.25,hits.filter(h=>Math.abs(st-h.t)<.7),on*(inS(t,'s015')?0:st>FREEZE0+.6?.25:1),flick)
  // ice fist: 1 m from him at frame 0, contact .15, shatters
  {const c=iceAt(st);ice.set(c.p,c.d,st<.8?(st<-.75?.3+.45*c.grow:mix(.75,1.5,ease(st,-.75,-.3))):0,st,sat((st-.15)/.45),c.grow)}
  {const hp=iceAt(st).p,on=st>-2.6&&st<-.6;frostHand.root.visible=on;frostHand.root.position.copy(hp);frostHand.update(st+2.6,S.cam)}
  iceShards.update(st,v(X,1.4,SKID0-.9));frost.update(st,S.cam)
  frost.root.position.set(0,0,0)
  // skid: trenches, heel sparks, dust
  trench.update(v(X,0,SKID0),v(X,0,mix(SKID0,SKID1,st<.15?0:1-(1-sat((st-.15)/.85))**2.4)))
  heelSparks.root.position.set(0,0,mix(0,SKID1-SKID0,sat((st-.15)/.85)));heelSparks.update(st<.15||st>1.1?-1:st-.15)
  dustSkid.update(st-1.0,S.cam);dustLand.update(st-8,S.cam);dustFeet.update(st-(FREEZE1-HOLD+1.6),S.cam)
  deb[0].update(st,v(X,.2,SKID0+.4),.15);deb[1].update(st,v(-6,.4,-14),5.05);deb[2].update(st,v(X,.05,CATCH),FREEZE0+1.6)
  carSparks.update(st-5.0)
  // lightning: three arcs from Alden's raised hand to each car
  const crawl=st>4.39&&st<4.445?[0,1,2].map(i=>{const f=Math.floor(t*15),hp=aHand(),R=k=>Math.sin(f*12.9898+i*78.233+k)*.5;return {t0:st-.01,seed:500+f*3+i,from:hp.clone().add(v(R(1)*.15,R(2)*.15+.05,R(3)*.15)),to:hp.clone().add(v(R(4)*.6,R(5)*.6+.2,R(6)*.6)),thin:.2}}):[]
  bolts.update(st,[...crawl,...[0,1,2].map(i=>({t0:4.45+i*.05,seed:100+i,from:alden.root.position.clone().add(v(.3,1.2,.3)),to:SET.cars[i].home.clone().add(v(2*(i-1),6+1.5*i,4))}))])
  // fire on the diving fist; fire and ice curl around his hands later
  const fistOn=st>5.92&&st<6.95;fistFire.root.visible=fistOn;if(fistOn){alden.root.updateMatrixWorld(true);const hp=alden.last().proxies.find(p=>p.name==='handR').p;fistFire.root.position.copy(hp).sub(v(0,.08,0));fistFire.update(st,S.cam)}
  const handsOn=st>8.6&&!(st>11.2&&st<15.6);handFire.root.visible=handsOn
  if(handsOn){const hl=alden.last().proxies.find(p=>p.name==='handL').p,hr=alden.last().proxies.find(p=>p.name==='handR').p;handFire.root.position.copy(hl).sub(v(0,.18,0));handFire.update(sd,S.cam)
   handIce.set(hr.clone().add(v(0,.08,0)),v(0,1,0),.18*(1+.15*Math.sin(sd*3)),sd,0,1)}else handIce.set(v(),v(0,1,0),0,0)
  // the water sheet hangs behind him at the fountain (slow motion)
  const ws=st>7.15&&st<8.6?Math.min(1,(st-7.15)*4)*(1-sat((st-8.2)/.4)):0;sheet.update(sd,v(X,.6,-7.2),v(X,.6,-1),ws,1.6)
  // sparks on contact, shock rings
  IMP.update(t,BIG.filter(h=>!(t>=TS('s015')&&t<EF1&&h.t===EF0)).map(h=>h.t===EF0&&frozen(t)?{...h,t:Math.min(t,EF0+5/FPS)}:h))
  contactSparks[0].update(t-EDIT_ICE);contactSparks[1].update(t-EDIT_PUNCH)
  // fire splashing round the shell on the fire punch: tongues spread over the bubble surface for 0.5 s
  fireSplash.forEach((F,i)=>{const u=t-EDIT_PUNCH,on=u>0&&u<.55;F.root.visible=on;if(!on)return;const a=(i-2)*.55,r=1.2*Math.min(1,u*5)
   F.root.position.set(X+Math.sin(a)*r*.75,1.1+Math.cos(a*1.3)*r*.5,SKID1-.8+(1-Math.cos(a))*.4);F.update(u*3,S.cam)})
  {const tr=(f,a,b,n=14)=>{const out=[];for(let k=0;k<n;k++){const s2=st-k*.03;if(s2<a)break;out.push(f(s2))}return st>a&&st<b?out:null}
   trails.ice.update(tr(s2=>iceAt(s2).p,-.75,.15),S.cam,1.4);trails.dive.update(tr(s2=>aldenPose(s2).root.clone().add(v(0,.3,0)),6.16,6.62),S.cam,.9);trails.plank.update(tr(s2=>valePose(s2,s2).root.clone(),6.8,8.0),S.cam,.8)}
  craters.ice.update(st,v(X,0,SKID0),.15,.7);craters.crash.update(st,v(-6,0,-14),5.05,1.3);craters.land.update(st,v(X,0,LAND),8.0,1.6);craters.feet.update(st,v(X,0,CATCH),FREEZE0+.02,.8)
  grits.ice.update(st,v(X,1.55,SKID0-.75),.15);grits.iceStone.update(st,v(X,.1,SKID0),.17);grits.skid.forEach((g,i)=>g.update(st,v(X,.05,mix(SKID0,SKID1,.2+.25*i)),.3+.2*i))
  grits.crash.update(st,v(-6,.3,-14),5.05);grits.punch.update(st,v(X,1.5,SKID1-.78),6.6);grits.land.update(st,v(X,.2,LAND),8.0);grits.feet.update(st,v(X,.05,CATCH),FREEZE0+1.6)
  clouds.crash.update(st-5.05,S.cam);clouds.land.update(st-8.0,S.cam);clouds.ice.update(st-.15,S.cam);clouds.punch.update(st-6.6,S.cam)
  for(const [k,t0] of [['crash',5.05],['land',8.0],['ice',.15],['punch',6.6]])clouds[k].root.visible=st>=t0&&st<t0+3.6
  sparksHit.update(st,[{p:TIP.clone().add(v(0,.05,0)),t:FREEZE0-.01,size:(t>=TS('s015')&&t<EF1)?0:frozen(t)?.55:.6,life:frozen(t)?99:.3}].map(h=>frozen(t)&&h.t===FREEZE0-.01?{...h,t:st-.05}:h))
  rings.update(st,[{p:v(X,1.5,SKID0-.7),t:.15,n:v(0,0,1),size:3},{p:v(X,.05,SKID1),t:1.0,size:3.5},{p:v(X,1.5,SKID1-.7),t:6.6,n:v(0,0,1),size:3.2},{p:v(X,.05,LAND),t:8,size:4},{p:TIP.clone(),t:FREEZE0,size:2.5,life:.5},{p:v(X,.05,CATCH),t:FREEZE0+1.6,size:3}])
  // hanging drops around the finger (freeze), released later
  const rk=st>=FREEZE0-.3?(frozen(t)?1:1-sat((t-EF1)/.5)):0;ring.update(sd,TIP.clone().add(v(0,.02,0)),rk,.3,1)
  // the set
  SET.set({crowd:st<FREEZE0?1:frozen(t)?0:.7});SET.update(sd,S.cam)
  return {st,VP,AP}
 }

 // ---------------- HUD ----------------
 function hudDraw(t,st){
  H.clear();const c=H.ctx,W=H.W,Hh=H.H
  const inShot=n=>{const s=SHOTS.find(x=>x[0]===n);return t>=s[1]&&t<s[2]},u=n=>{const s=SHOTS.find(x=>x[0]===n);return sat((t-s[1])/(s[2]-s[1]))}
  if(inShot('s002')){VB.liveOverlay(c,W,Hh,t);VB.odometer(c,1260,620,'50,000',smooth(u('s002'),.05,.55),104)}
  if(inShot('s005b'))VB.speedLines(c,W,Hh,t,1,{angle:.05,count:60})
  if(inShot('s003d')||inShot('s009')&&u('s009')>.75||inShot('s010'))VB.speedLines(c,W,Hh,t,.7,{angle:inShot('s010')?.0:-.4,count:40})
  if(inShot('s006')&&u('s006')>.62)VB.odometer(c,1340,300,'+38',smooth(u('s006'),.66,.86),110)
  if(inShot('s013')){VB.speedLines(c,W,Hh,t,.9,{radial:true,cx:W*.5,cy:Hh*.55,r0:.36,count:70,seed:5})}
  if(inShot('s014'))VB.odometer(c,1380,260,'20 t',smooth(u('s014'),.1,.6),110)
  if(inShot('s016')){const tp=VB.toScreen(S.cam,TIP,W,Hh),k=smooth(u('s016'),.35,.9);for(const [i,cn] of [[0,[-10,-5.5]],[1,[10,-5.5]],[2,[-10,5.5]],[3,[10,5.5]]].entries()){const cp=VB.toScreen(S.cam,TIP.clone().add(v(cn[1][0]*0+cn[0]*.9,.55,cn[1][1]*.9)),W,Hh);VB.chalkArrow(c,[cp[0],cp[1]],[mix(cp[0],tp[0],.92),mix(cp[1],tp[1],.92)],k,20+i)}
   if(k>.95){c.save();c.fillStyle='#f5f5f0';c.beginPath();c.arc(tp[0],tp[1],10,0,7);c.fill();c.restore();VB.chalkText(c,tp[0]+30,tp[1]-30,'ONE POINT',k-.95,54)}}
  if(inShot('s019')){const k=u('s019'),cx=1380,cy=520;VB.chalkLine(c,Array.from({length:41},(_,i)=>[cx+Math.cos(i/40*6.283)*150,cy+Math.sin(i/40*6.283)*150]),smooth(k,0,.3),31);VB.chalkLine(c,[[cx,cy-150],[cx,cy-190]],smooth(k,.2,.3),32)
   const sec=k<.55?0:1;VB.odometer(c,cx-112,cy+38,sec?'2:59':'3:00',sec?smooth(k,.55,.75):1,92);VB.chalkLine(c,[[cx,cy],[cx+Math.sin(k*6)*110,cy-Math.cos(k*6)*110]],smooth(k,.25,.35),33)}
  if(inShot('s022')&&u('s022')>.7)VB.liveOverlay(c,W,Hh,t)
  if(inShot('s023')){VB.scope(c,W,Hh,t,1);VB.liveOverlay(c,W,Hh,t,'DORIAN VALE')}
  if(inShot('s029'))VB.card(c,W,Hh,'NINE DAYS EARLIER',smooth(u('s029'),.72,.85))
  if(inShot('s030'))VB.vhs(c,W,Hh,t,1)
  for(const h of BIG)if(!(h.t===EF0&&t>EF0+.3))VB.impactHud(c,W,Hh,S.cam,h.p,t,h.t,FPS,h.seed)
  if(t>=EDIT_ICE&&t<EDIT_ICE+3/FPS){const k=Math.floor((t-EDIT_ICE)*FPS);if(k<2)VB.impactLines(c,W,Hh,W*.48,Hh*.48,7)}
  for(const h of BIG){const f=(t-h.t)*FPS;if(f<0||f>12||(h.t===EF0&&!frozen(t)&&f>12))continue;const [cx,cy,fr2]=VB.toScreen(S.cam,h.p,W,Hh);if(fr2)VB.focusTicks(c,W,Hh,cx,cy,1-f/12,h.seed,.65)}
  if(frozen(t)&&inShot('s013')){const [cx,cy,fr2]=VB.toScreen(S.cam,TIP,W,Hh);if(fr2)VB.focusTicks(c,W,Hh,cx,cy,.8,9,.5)}
  H.commit()
 }

 // ---------------- frame ----------------
 function draw(t){
  const {st}=animate(t)
  const c=cam.apply(t)
  // post: impact frames (1 line-negative 2 frames + 60% white), sketch frame on the fire punch, flash on the catch
  const fr=(t0)=>Math.floor((t-t0)*FPS)
  let flash=0,gain=1
  if(t>=EDIT_ICE&&fr(EDIT_ICE)<2)flash=1;else if(fr(EDIT_ICE)===2)gain=1.6
  if(fr(EDIT_PUNCH)===0||fr(EDIT_PUNCH)===1)flash=2
  if(fr(EF0)===0)flash=1
  // VHS rewind: cold, washed
  const vhs=t>=TS('s030')
  // faces are never blurred (user 2026-12-19): focus sits on the nearest face in view, the aperture is capped so the
  // background still softens a little behind the actors but every actor in frame stays sharp
  let fd=c.focus,near=1e9
  for(const h of [head(),aHead()]){const q=h.clone().project(S.cam);if(q.z<1&&Math.abs(q.x)<1.1&&Math.abs(q.y)<1.1){const d=S.cam.position.distanceTo(h);if(d<.7&&Math.abs(q.x)>.45)continue;if(d<near){near=d;fd=d}}}   // a face pressed against the lens at the frame edge (a foreground occluder) may blur
  const ap=Math.min(c.aperture,near<6?.012:.006)
  S.set({focus:fd,aperture:ap,ink:.9,inkFar:160,glow:.5,glowCut:.78,vignette:.38,grain:vhs?.06:.016,flash,
   lift:vhs?new T.Color(.05,.04,.08):new T.Color(.01,.012,.022),gain:new T.Color(gain,gain,gain*(vhs?1.1:1))})
  lightFrame(S.cam,S.H);hudDraw(t,st)
  S.frame(t)
 }
 return {duration:DUR,fps:FPS,draw,
  qa(){const count=Math.round(DUR*FPS)
   const r=sweep({duration:DUR,fps:FPS,step:2,pose:t=>animate(t),world,cams:t=>cam.apply(t),characters:[{name:'vale',h:vale,floorCheck:false},{name:'alden',h:alden,floorCheck:false}]})
   const shots=SHOTS.map(([n,a,b,type,reason],i)=>({name:n,type,reason,first:Math.round(a*FPS),end:i===SHOTS.length-1?count:Math.round(SHOTS[i+1][1]*FPS)}))
   return {...r,pass:!r.fail,frames:count,shots}}}
}
