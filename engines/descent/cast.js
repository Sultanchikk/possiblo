import {kick} from './force.mjs'
import {dress,sleeves,stride,shoe,smallHand} from './anatomy'
import {grasp} from './grasp'
import {cel} from './white'
import * as T from 'three'
import {group,mesh,texture,ball,tube,band,ring,taper,link,toon,glow} from './forms'
import {v,ease,mix,sat,joint} from './motion.mjs'
import {use,at,end,leon} from './ink'
const ink=cel(false,true),matte=cel(),slate=toon('#65637d','#eee5ed',.32),pearl=toon('#fff8ed'),gold=toon('#f5ad39'),skin=toon('#ffc896'),obsidian='#100e21',snow='#fff7dc'
function crest(g){
 let shape=new T.Shape();for(let i=0;i<16;i++){let r=i%2?.029:i%4?.073:.096,a=i*Math.PI/8;shape[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}
 mesh(g,new T.ExtrudeGeometry(shape,{depth:.006,bevelThickness:.003,bevelSize:.002,bevelSegments:1}),gold,0,.412,.181)
 ball(g,0,.412,.196,.025,.025,.009,'#fff4ae')
}
function head(g,angel){
 let h=group(g,0,angel?.847:1.03,0)
 if(angel){
 ball(h,0,0,-.014,.174,.213,.168,skin)
 ball(h,0,.085,-.044,.192,.173,.173, gold)
 for(let d of [-1,1])ball(h,d*.163,-.016,-.008,.036,.059,.036,skin)
 let map=texture(512,640,c=>{use(c);at(256,319,4.4,0,3.75);leon(0,.1);end()})
 let geo=new T.PlaneGeometry(.385,.48,40,15),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),a=x*6.55;pos.setXYZ(i,.18*Math.sin(a),y,.174*Math.cos(a)+.005-.037*(y/.24)**2)}
 mesh(h,geo,new T.MeshBasicMaterial({map,transparent:true,alphaTest:.12,side:T.DoubleSide}))
 let halo=group(h,0,.038,-.213)
 ring(halo,0,0,0,.305,.011,'#ffe070');ring(halo,0,0,0,.312,.004,'#fffaca')
 for(let i=0;i<16;i++){let a=Math.PI*i/8;glow(halo,.31*Math.cos(a),.31*Math.sin(a),0,.28,'#ffa137',.42)}
 for(let j=0;j<7;j++){
 let x=(j-3)*.044
 let lock=mesh(h,new T.ConeGeometry(.043,.116+.028*(j%3),5),j%2?gold:toon('#ffde96'),x,.171+.02*Math.cos(j),.137-3*x*x)
 lock.rotation.z=Math.PI-.24*Math.sin(j*3);lock.scale.z=.54
 }
 return (t,m)=>{h.rotation.set(-.08+.23*m.whip,.31+.09*Math.sin(t*2.6),-.055*m.wind)}
 }
 h.name="skull";const portrait=cel(true)
 const headMesh=mesh(h,new T.SphereGeometry(1,64,48),portrait)
 headMesh.scale.setScalar(.274)
 tube(h,[[0,.262,0],[-.016,.32,0],[.028,.35,0],[.046,.322,0],[.018,.31,0]],.014,obsidian)
 return (t,m)=>{
 let shut=ease(t,.81,.91)-ease(t,1.19,1.35)+ease(t,2,2.1)-ease(t,3.45,3.78)+ease(t,7.31,7.59)-ease(t,9.21,9.45)
 h.position.y=1.03-.061*ease(t,5.47,5.99)
 portrait.uniforms.blink.value=Math.max(shut,.75*m.crush)
 portrait.uniforms.focus.value=Math.max(ease(t,9.35,10.82),m.strain*.91)
 portrait.uniforms.exert.value=Math.max(.74*m.strain,m.crush,ease(t,5.34,5.85)-ease(t,7.91,8.15),.7*(ease(t,9,9.36)-ease(t,10.35,11.06)))
 h.rotation.set(-.14+.17*Math.sin(t*2)*(.5-m.p)-.58*m.crouch+.11*ease(t,10.68,11.68),-.53+.45*ease(t,4.8,6.2)-.38*ease(t,10.7,11.8),.09*Math.cos(t*1.5)-.38*m.tilt+.2*m.crush)
 h.rotation.y+=.42*m.crush-.49*m.brace+.59*m.flinch
 h.rotation.z+=m.flinch*.79
 h.rotation.x+=.21*m.tug+.18*(ease(t,9.8,10.34)-ease(t,10.36,11.15))
 }
}
function hand(parent,angel,side){
 const g=group(parent),mat=angel?skin:matte,knuckles=[]
 ball(g,0,0,0,.074,.086,.048,mat)
 for(let i=0;i<4;i++){
 let finger=group(g,(1.5-i)*.033,-.05,.009)
 let m=mesh(finger,new T.CapsuleGeometry(.0178,.052-.004*Math.abs(i-1),6,12),mat,0,-.037,0)
 let tip=group(finger,0,-.077,0);mesh(tip,new T.CapsuleGeometry(.0168,.038,6,12),mat,0,-.019,0)
 knuckles.push({finger,tip})
 }
 let thumb=group(g,.049*side,.029,.005)
 ball(thumb,.034*side,-.025,0,.031,.057,.03,mat).rotation.z=side*.6
 return (pt,curl,angle,turn=0)=>{
 g.position.copy(pt);g.rotation.set(turn,0,angle)
 knuckles.forEach(({finger,tip},i)=>{let f=sat(curl*1.2-i*.055);finger.rotation.x=f*(angel&&side===1?-.34:.8);finger.rotation.z=(1.5-i)*.12*(1-f);tip.rotation.x=f*(angel&&side===1?1.46:1.12)})
 thumb.rotation.z=side*curl*1.64
 }
}
function limb(parent,mat,r,fore){
 let g=group(parent)
 taper(g,[[0,0],[.018,r*.83],[.17,r*1.05],[.4,r],[.74,r*(fore?.66:.81)],[.97,r*(fore?.56:.71)],[1,0]],mat,.94)
 return g
}
export function actor(scene,angel=false){
 const body=group(scene),spine=group(body),cloth=angel?pearl:ink,legs=angel?pearl:slate
 const r=angel?1.18:1
 if(angel){
 let torso=taper(spine,[[-.06,.01],[0,.17],[.14,.157],[.23,.18],[.39,.243],[.53,.255],[.59,.208],[.64,.102],[.648,0]],cloth,.753)
 torso.scale.x=r
 band(spine,.672,.09,.19,angel?skin:matte)
 band(body,.022,.191,.072,angel?gold:slate,.78)
 ball(body,0,-.024,0,.193,.105,.144,legs)
 }else{
 dress(spine,ink,slate,matte)
 taper(body,[[-.169,.115],[-.124,.175],[-.084,.184],[-.037,.18],[.019,.164]],slate,.70)
 }
 let headPose=head(spine,angel),cape
 if(angel){
 crest(spine)
 band(spine,.62,.154,.107,pearl,.85)
 band(spine,.672,.16,.014,gold,.85)
 for(let d of [-1,1])tube(spine,[[d*.143,.045,.083],[d*.12,.25,.129],[d*.209,.48,.139],[d*.158,.575,.124]],.009,gold)
 const geom=new T.PlaneGeometry(1,1,16,24)
 cape=mesh(spine,geom,new T.MeshBasicMaterial({color:'#b56a29',side:T.DoubleSide}))
 cape.frustumCulled=false
 }
 const drive=[]
 for(let d of [-1,1]){
 let leg,armPose,foot=group(body)
 if(angel){
 let thigh=limb(body,legs,.104,false),shin=limb(body,legs,.085,true),knee=ball(body,0,0,0,.076,.076,.076,legs)
 ball(foot,0,.076,.049,.077,.075,.147,pearl)
 ball(foot,0,.029,.057,.082,.029,.155,gold)
 let upper=limb(body,cloth,.086*r,false),lower=limb(body,cloth,.077*r,true),elbow=ball(body,0,0,0,.066,.066,.066,cloth)
 ball(spine,d*.251*r,.529,0,.093*r,.103*r,.102*r,cloth)
 band(lower,.89,.056*r,.097,gold)
 leg=(a,b,c)=>{link(thigh,a,b);link(shin,b,c);knee.position.copy(b)}
 armPose=(a,b,c)=>{link(upper,a,b);link(lower,b,c);elbow.position.copy(b)}
 }else{
 leg=stride(body,slate,matte,d);shoe(foot,matte,d)
 armPose=sleeves(body,ink,slate,matte,d)
 }
 const fist=angel?(d===1?grasp(body,skin):hand(body,true,d)):smallHand(body,matte,d)
 drive.push((m)=>{
 let {t,p,crouch:q,h,dt,waist,wrist,wind,whip}=m
 const hip=v(d*.102,-.02,0),ankle=v(d*.144,-.88,.03)
 if(angel)ankle.add(v(.055*wind,.072+d*.048*Math.sin(t*1.8)+.19*wind,-.27+d*.1))
 else if(h<0){
 let hang=1-ease(t,5.18,5.72),sway=Math.sin(4*t+d)*.065,flutter=Math.sin(p*6.28)
 ankle.set(d*(.145+.092*q+.11*flutter)-.17*flutter,-.895+.067*flutter+.022*sway,-.04+d*(.12*q+.23*flutter))
 ankle.x+=hang*(.098*Math.sin(2.92*t-.62)+.12*wind-.16*whip)
 ankle.z+=hang*(.13*d+.072*Math.sin(2*t+d))
 ankle.y+=hang*(.026+.025*d*Math.sin(t*3.1))
 }else ankle.set(d*(.145+.092*q),.088-m.root.y,-.04+d*.12*q)
 if(!angel){
 if(h<0){
 const k=kick(t,d),weight=1-ease(t,4.84,5.2)
 const folded=d===1?.44:.75
 ankle.lerp(v(d*.129+.16*Math.sin(4*t+d)-.24*k,-.91+folded*k,.09*d-.63*k+.14*Math.sin(7*t+d)),weight)
 ankle.y+=.18*Math.sin(p*6.28)**2
 ankle.x+=m.lag*(d>0?1.19:.76)
 ankle.z+=.75*m.swing*d
 ankle.y+=Math.abs(m.lag)*.67+.65*m.tug
 }else ankle.y=.088-m.root.y
 ankle.lerp(v(d*.105,-.83+.07*d+.17*ease(h,0,.11)*(1-ease(h,.12,.48)),.16+.17*d+.14*Math.sin(h*17)*Math.exp(-Math.max(0,h)*5)*ease(h,0,.04)),ease(h,-.34,0)*m.flat)
 }
 if(angel){
 let k=kick(t-.025,d)
 ankle.x+=m.lean*(d<0?.88:.43)+d*.2*k
 ankle.y+=Math.abs(m.lean)*(d<0?.45:.25)+k*(d<0?.21:.37)
 ankle.z-=k*(d<0?.42:.2);ankle.x+=m.lag*.76;ankle.y+=.46*m.tug
 }
 if(h<0||angel||m.flat>0){const dif=ankle.clone().sub(hip);if(dif.length()>.92)ankle.copy(hip).add(dif.setLength(.92))}
 const k=joint(hip,ankle,.464,.463,v(.15*d-.67*m.strain,0,1))
 leg(hip,k,ankle)
 foot.position.copy(ankle);foot.position.y-=.088;foot.rotation.y=.18*d-.59*m.strain
 foot.rotation.x=(angel?.66:.38*(1-ease(h,-.44,0)))
 let shoulder=v(d*(angel?.251*r:.224),angel?.529:.509,0).applyQuaternion(spine.quaternion)
 let palm,angle=0,turn=0,curl=.42,pole=angel?v(d,-.2,-1):v(.36*d,-.35,-1)
 if(angel&&d===1){
 palm=wrist.clone().sub(waist)
 angle=1.52-.23*whip;turn=.03;curl=1-ease(dt,-.11,.09)
 pole=v(-.2,-1,-.86)
 }else if(angel){
 let a=wind-whip+.78*Math.sin(t*5.8)*(1-wind)+.58*m.crush
 palm=shoulder.clone().add(v(-.23-.27*a,-.65+.67*a,.13+.23*a));angle=-.41-1.23*a;curl=.8; palm.x+=.42*m.lean+.93*m.lag;palm.y+=.43*m.crush
 }else{
 let sweep=Math.sin(p*Math.PI)
 const relaxed=.24+.06*Math.sin(2.5*t+d)
 curl=mix(relaxed,.05,sweep)+.65*ease(h,1.04,2.84)-.14*ease(h,3.01,3.6)
 palm=shoulder.clone().add(v(.079*d+.48*d*sweep,-.746+.315*sweep,.064-.29*sweep+.04*Math.sin(t*3+d)))
 palm.x+=.055*Math.sin(t*3-.15+d*.2)*(1-ease(t,5.1,5.47))
 angle=d*(.085+.9*sweep+.08*Math.sin(t*3.1)*sweep)
 palm.z+=.092*d*Math.sin(7*p)*sweep+.082*ease(h,1.7,2.4)
 palm.y+=.107*ease(h,1.1,2.14)-.085*ease(h,2.14,2.85)
 if(h<0){
 const k=kick(t,d),weight=1-ease(t,4.85,5.17)
 if(d<0){
 // Free hand claws at the captor, then falls away under acceleration.
 const cling=m.strain*(1-ease(t,3.61,4.2))
 palm.lerp(v(-.32-.10*k,.01+.56*cling,.24+.21*k),weight)
 palm.x+=.59*m.swing;palm.y+=.68*m.tug;pole.set(-.7,-1,.63)
 curl=mix(curl,.18+.65*cling,weight);angle=mix(angle,-2.37*cling,weight)
 }else{
 let plant=m.brace
 const follow=v(.17-.43*k+.82*m.lag,-.18+.53*k+m.tug,.29+.22*m.crush)
 palm.lerp(follow,weight)
 let x=.274-.0315-1.03*Math.sin(m.tilt)
 let toGlass=v(x,.46+.19*Math.sin(10*t)+.115*m.crush,.37)
 
 palm.lerp(toGlass,plant)
 pole.set(-.86,-1,.62)
 angle=mix(angle,.53-1.3*k,weight);angle=mix(angle,0,plant)
 curl=mix(curl,.06,plant)
 }
 }
 if(q>0){
 let braced=d<0?v(-.36,.087-m.root.y,.505):v(.69,.09,-.08)
 if(h<.145)braced.y=d<0?-.39:braced.y
 let b=ease(h,1.1,1.74)-ease(h,2.14,2.75)
 if(d<0&&h>=0)braced=v(-.307,.0437-m.root.y,.426)
 palm.lerp(braced,b)
 turn=d<0?-Math.PI*.5*b:0;curl*=1-b;angle*=1-b
 }
 }
 if(!angel){
 let prone=ease(h,-.34,0)*m.flat
 palm.lerp(d<0?v(-.21,.19,.47):v(.19,.75,.42),prone)
 if(prone>0){pole.lerp(v(d*.14,-1,.29),prone);curl*=1-prone;angle=mix(angle,d*.98,prone)}
 }
 let max=angel?.869:.797,offset=palm.clone().sub(shoulder)
 if(offset.length()>max)palm.copy(shoulder).add(offset.setLength(max))
 if(!angel&&h>=0&&m.flat===0){
 const bottom=.0437+.18*Math.abs(Math.cos(turn))
 palm.y=Math.max(palm.y,bottom-m.root.y)
 }
 let arm=joint(shoulder,palm,angel?.43:.4,angel?.44:.398,pole)
 armPose(shoulder,arm,palm)
 fist(palm,angel&&d===1?t:curl,angle,turn)
 if(angel&&d===1)body.getObjectByName('contact').rotation.z=m.tilt
 if(!angel&&d===1&&m.brace>0){
 let hand=body.getObjectByName('other-hand');hand.rotation.y=mix(hand.rotation.y,Math.PI/2,m.brace)
 }
 if(!angel&&m.h>=0&&m.flat===0&&foot.position.y+m.root.y<-.0001)throw Error("Foot under floor");if(angel&&d===1&&dt<=0&&palm.clone().add(waist).distanceTo(wrist)>.001)throw Error('Lost grip')
 })
 }
 return m=>{
 let {t,h,p,crouch:q}=m;body.position.copy(angel?m.waist:m.root)
 if(!angel){
 body.rotation.z=h<0?-Math.PI*2*ease(p,0,.89)-1.51*p:-1.51*m.flat+.13*Math.sin(h*22)*Math.exp(-h*5)+.022*Math.sin(h*6.1)*m.flat
 body.rotation.x=.21*Math.sin(6.28*p)+(.12+.17*Math.sin(17*h)*Math.exp(-Math.max(0,h)*4)*ease(h,0,.05))*m.flat*ease(h,-.36,0)
 spine.rotation.z=m.tilt
 body.position.x+=.695*Math.sin(m.tilt)
 body.position.y+=.695*(1-Math.cos(m.tilt))
 spine.rotation.x=1.006*q+.128*(ease(h,2.1,2.54)-ease(h,2.54,3.42))-.13*Math.sin(Math.PI*p)+.021*Math.sin(4*t)*ease(h,2,3)
 }else{
 spine.rotation.z=m.lean
 const pos=cape.geometry.attributes.position
 for(let i=0;i<pos.count;i++){let u=i%17/16-.5,w=Math.floor(i/17)/24
 pos.setXYZ(i,u*(.41+.33*w)-w*w*(.42-.72*m.lean-.94*m.lag+.14*Math.sin(6*t-4*w)),.58-1.39*w+w*w*.12*Math.sin(5*t+u*9),-.156-.39*w+.49*m.tug*w*w-.067*Math.cos(25*u+4*w+t*5))}
 pos.needsUpdate=true
 }
 headPose(t,m);drive.forEach(fn=>fn(m))
 if(!angel&&(h>=0||m.root.x>2.32&&t<5)){
 // Resolve the actual deformed vertices against the floor or the glass.
 body.updateMatrixWorld(true)
 const floor=h>=0, pt=v()
 let edge=-Infinity
 body.traverse(o=>{
 if(!o.isMesh)return
 const a=o.geometry.attributes.position
 for(let i=0;i<a.count;i++){
 pt.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld)
 edge=Math.max(edge,floor?-pt.y:pt.x)
 }
 })
 if(floor){body.position.y+=edge;m.root.y=body.position.y}
 else{
 const shift=Math.min(0,3.9999-edge)
 body.position.x+=shift;m.root.x+=shift;m.waist.x+=shift;m.wrist.x+=shift
 }
 }
 }
}
