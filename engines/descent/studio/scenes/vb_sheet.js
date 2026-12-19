// villain_body cast study (bible §2.1, §2.3): Dorian Vale's body and Magister Cyrus Alden on the studio rig.
// t=0 Vale turnaround, t=1 Vale torn turnaround (finale wear), t=2..8 Vale expressions, t=9..12 Vale signature poses,
// t=13 Alden turnaround, t=14 Alden floating + standing, t=15..18 Alden expressions, t=19 both side by side (heights).
import * as T from 'three'
import {studio,v} from '../core.js'
import {createVale,createAlden} from '../cast/human.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
import {STAND,HERO} from '../cast/hero.js'
const VALE_EX=[['neutral',{}],['shock',{shock:1}],['polite confusion',{confused:1,look:[.4,.1]}],['pain',{pain:1}],['strain',{strain:1}],['quiet smile, split lip',{smile:.7,split:1}],['calm focus',{calm:1,look:[0,-.1]}]]
const ALDEN_EX=[['public smile',{smile:1}],['private flat stare',{cold:1}],['frown',{frown:1,angry:.25}],['shock',{shock:1}]]
export const SHEET={VALE_EX,ALDEN_EX}
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#232838')
 const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshLambertMaterial({color:'#343a4e'}));floor.rotation.x=-Math.PI/2;S.scene.add(floor)
 const wall=new T.Mesh(new T.PlaneGeometry(60,20),new T.MeshLambertMaterial({color:'#2b3144'}));wall.position.set(0,10,-3);S.scene.add(wall)
 // height ruler on the back wall: 1.0, 1.5, 1.88, 1.93 m
 for(const [y,c] of [[1,'#56607a'],[1.5,'#56607a'],[1.88,'#7f8b6e'],[1.93,'#8a6a74']]){const l=new T.Mesh(new T.PlaneGeometry(14,.008),new T.MeshBasicMaterial({color:c}));l.position.set(0,y,-.6);S.scene.add(l)}
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.2))
 const V=[0,1,2,3].map(()=>createVale(S.scene)),VT=[0,1,2,3].map(()=>createVale(S.scene,{torn:1})),A=[0,1,2,3].map(()=>createAlden(S.scene))
 const all=[...V,...VT,...A]
 LIGHT.keyDir.value.set(.55,.75,.6).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#9ab8ff')
 const yaws=[0,.75,1.57,3.14]
 const P=(x,z,yaw,o={})=>{const p=stand(x,z,yaw,1,o);const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),yaw).add(p.root)
  p.handL.p=R(-.31,-.27,.03);p.handR.p=R(.31,-.27,.03);p.t=1;return p}
 const head=H=>{const p=new T.Vector3();H.head.getWorldPosition(p);return p}
 function face(H,fc,yaw=.5){H.root.visible=true;H.pose(Object.assign(P(0,0,yaw,{face:fc}),{headYaw:0}));const h=head(H)
  S.cam.position.copy(h).add(v(0,.005,1.15));S.cam.lookAt(h.clone().add(v(0,-.01,0)))}
 function wide(list,o={}){list.forEach((H,i)=>{H.root.visible=true;H.pose(P((i-1.5)*1.25,0,yaws[i]))});S.cam.position.set(0,1.15,8.4);S.cam.lookAt(0,1.0,0)}
 return {duration:25,fps:1,draw(t){
  all.forEach(H=>H.root.visible=false);const k=Math.floor(t+1e-6);S.cam.fov=30
  if(k===0)wide(V)
  else if(k===1)wide(VT)
  else if(k<=8){const [,fc]=VALE_EX[k-2];face(V[0],fc);S.cam.fov=20}
  else if(k<=12){const H=V[0],i=k-9;H.root.visible=true;const p=P(0,0,.45)
   const R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),.45).add(p.root)
   if(i===0){p.handL.p=R(-.36,.48,.12);p.handR.p=R(.36,.48,.12);p.handL.turn=p.handR.turn=0;p.handL.angle=-2.9;p.handR.angle=2.9;p.handL.curl=p.handR.curl=.08;p.face={confused:.6,shock:.4}}
   if(i===1){p.handR.p=R(.12,.92,.2);p.handR.angle=3.1;p.handR.spin=Math.PI*.5;p.handR.curl=[1,0,1.35,1.4,1.45];p.face={strain:1,look:[0,.8]};p.headPitch=-.3}
   if(i===2){p.handR.p=R(.14,.36,.5);p.handR.angle=2.95;p.handR.turn=0;p.handR.curl=.05;p.face={calm:.8}}
   if(i===3){p.root.y-=.48;p.footL.p=R(-.16,-STAND+.48+HERO.sole,.42);p.footR.p=R(.15,-STAND+.48+.1,-.48);p.footR.pitch=1.2;p.handL.p=R(-.08,-.05,.5);p.handR.p=R(.33,-.5,.1);p.bend=.28;p.face={pain:.6,strain:.4};p.headPitch=.15}
   H.pose(p);S.cam.position.set(1.2,i===1?1.5:1.25,i===1?6:5.2);S.cam.lookAt(0,i===3?.75:i===1?1.3:1.05,0)}
  else if(k===13)wide(A)
  else if(k===14){const a=P(-1,0,.4),b=P(1,0,-.2);b.root.y+=.9;b.footL.p.y+=.97;b.footR.p.y+=.97;b.footL.pitch=b.footR.pitch=.5;b.footL.p.x+=.04;b.footR.p.x-=.04;b.face={smile:.8}
   A[0].root.visible=A[1].root.visible=true;A[0].pose(a);A[1].pose(b);S.cam.position.set(0,1.6,8.2);S.cam.lookAt(0,1.4,0)}
  else if(k<=18){face(A[0],ALDEN_EX[k-15][1]);S.cam.fov=20}
  else if(k===24){const H=V[0];H.root.visible=true;const p=P(0,0,.45),R=(lx,ly,lz)=>v(lx,ly,lz).applyAxisAngle(v(0,1,0),.45).add(p.root);p.handR.p=R(.12,.92,.2);p.handR.angle=3.1;p.handR.curl=[1,0,1.35,1.4,1.45];p.handR.spin=Math.PI*.5;H.pose(p);const h=p.handR.p;S.cam.position.copy(h).add(v(.25,0,.75));S.cam.lookAt(h.clone().add(v(0,.06,0)));S.cam.fov=24}
  else if(k===23){const H=V[0];H.root.visible=true;H.pose(P(0,0,.25));S.cam.position.set(.25,1.45,2.3);S.cam.lookAt(0,1.4,0);S.cam.fov=26}
  else if(k>=20){const H=k===22?A[0]:V[0];H.root.visible=true;H.pose(Object.assign(P(0,0,k===21?1.57:0),{headYaw:0}));const h=head(H);S.cam.position.copy(h).add(v(0,0,1.3));S.cam.lookAt(h);S.cam.fov=18}
  else{V[0].root.visible=A[0].root.visible=true;V[0].pose(P(-.45,0,.35));A[0].pose(P(.45,0,-.35));S.cam.position.set(0,1.2,5.4);S.cam.lookAt(0,1.0,0)}
  S.cam.updateProjectionMatrix();lightFrame(S.cam,S.H);S.set({focus:5,aperture:0,glowCut:.92,grain:.006,vignette:.2});S.frame(t)}}
}
