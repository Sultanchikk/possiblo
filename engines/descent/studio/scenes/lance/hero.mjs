import {cel} from './toon.mjs'
import './hero417.js'
import {T,V,mesh,group,box,ball,loft,tube,PI,sin,cos,ease} from './mesh.mjs'
import {throwRig,reachRig,release} from './rig.mjs'
export const unit=.00486
export const world=([x,y])=>V((x-676)*unit,(615-y)*unit,0)
export function wide(scene){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1152
 const c=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 const sprite=mesh(scene,new T.PlaneGeometry(576*unit,576*unit),new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.18,side:T.DoubleSide}))
 sprite.position.copy(world([676,369]))
 function grip(d){
 c.save();c.scale(1,-d)
 c.fillStyle='#35334d';c.strokeStyle='#100d22';c.lineWidth=1.7
 const shape=(s,fill)=>{const p=new Path2D(s);c.fillStyle=fill;c.fill(p);c.stroke(p)}
 shape('M-10 -8Q-2 -15 7 -10Q17 -8 13 6Q8 15 -8 10Z','#29283e')
 for(let i=0;i<4;i++){
 c.save();c.translate(-1+i*.36,-9+i*5.5)
 shape('M-10 0Q-13 -4 -6 -4L3 -3Q10 -2 9 2Q7 4 -5 3Q-10 3 -10 0Z','#3b3954')
 c.fillStyle='#a69dc5';c.fillRect(-8,-2,4,.78);c.restore()
 }
 shape('M11 6Q14 -3 8 -7Q2 -11 -3 -7Q-5 -4 2 -3L6 2','#45415f')
 c.restore()
 }
 return {sprite,update(t){
 c.setTransform(2,0,0,2,-776,-162);c.clearRect(388,81,576,576)
 let reach=t<3,p=reach?reachRig(t):throwRig(t),{R,L,x,y,lean,yaw,legs,off,angle}=p
 c.save();c.translate(x,y);c.rotate(lean);if(reach)c.scale(1.08,1.08)
 Hero417.draw(c,{yaw,look:[-.95,-.46],angry:.68,act:{R,L,legs,head:-lean*.62,open:t>=release,angle:Math.atan2(R.tip[1]-R.joint[1],R.tip[0]-R.joint[0])-PI,axis:(reach?-.035:angle)-lean,support:off===0,grip:((reach&&p.q>.975)||(!reach&&t<release))?grip:null}})
 c.restore();tex.needsUpdate=true
 }}
}
const skin='#222338',white='#e7e7ff',ink='!#101128'
export function solid(scene){
 const root=group(scene),g=group(root);g.scale.set(unit,-unit,unit)
 const skull=group(g,0,-188,0)
 // Authoritative portrait from Descent studio/cast/hero.js. Invert the
 // local Y scale to compensate for the drawing-space parent.
 const portrait=cel({lit:'#3c3a53',shade:'#131222',faceInk:'#f6f4ff',defines:{PORTRAIT:1,FACE_K:1,BOLT:1}})
 const head=mesh(skull,new T.SphereGeometry(1,64,48),portrait)
 head.scale.set(52,-52,52)
 const F=portrait.uniforms
 loft(g,skin,[[-155,14],[-102,15]])
 loft(g,white,[[-121,19,22],[-109,45,27],[-91,45,29],[-37,31,23],[2,34,24],[6,34,25]])
 loft(g,'#747594',[[-125,20,20],[-120,21,23],[-117,25,24]])
 const digits=[[[0,0,0],[0,6,0],[6,6,0],[6,0,0],[6,11,0]],[[2,2,0],[5,0,0],[5,11,0]],[[0,0,0],[7,0,0],[2,11,0]]]
 digits.forEach((p,i)=>tube(g,ink,p.map(([x,y])=>[x-12+i*9,y-81,29]),.85))
 for(let s of [-1,1]){
 const leg=group(g,s*18,0,0);leg.rotation.z=-s*.34
 loft(leg,skin,[[0,14],[86,9],[107,11],[181,6]])
 loft(leg,'#545274',[[-4,19],[43,18],[48,20]])
 ball(leg,white,0,185,7,10,9,21)
 }
 let arms=[]
 for(let s of [-1,1]){
 const arm=group(g,37*s,-101,0);arms.push(arm)
 loft(arm,skin,[[0,10],[68,7],[86,8],[130,5]])
 loft(arm,white,[[-12,3],[-7,14],[30,15],[34,16]])
 ball(arm,skin,0,137,0,9,13,7)
 for(let j=0;j<4;j++)ball(arm,skin,-6+j*4,148,2,2.4,8,3)
 }
 return {root,skull,update(t){
 const u=ease(t,8.53,9.41)
 F.angry.value=.77-.39*u
 F.squint.value=.18*(1-u)
 F.blink.value=ease(t,8.69,8.74)-ease(t,8.75,8.81)
 F.talk.value=.165*(1-u)
 F.look.value.set(-.58+.16*u,.31-.22*u)
 g.rotation.set(-.16+.1*u,-.67,-.27+.19*u)
 skull.rotation.set(.08-.22*u,-.27+.23*u,.19-.14*u)
 arms[0].rotation.z=1.13-.61*u;arms[0].rotation.x=.45-.18*u
 arms[1].rotation.z=-.38+.11*u
 }}
}
