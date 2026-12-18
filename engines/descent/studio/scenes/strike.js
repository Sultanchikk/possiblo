import * as T from 'three'
import {lab,breakable,smear} from '../dynamics/stage.mjs'
import {bake,humanoid,motion} from '../dynamics/body.mjs'
import {support,validateActor,selectStance} from '../dynamics/contacts.mjs'
import {createGoldHero} from '../cast/goldhero.js'
import {stand} from '../cast/poses.js'
import {direct,audit} from '../director/index.mjs'
const v=(...a)=>new T.Vector3(...a),smooth=T.MathUtils.smootherstep
const hit=48,frames=120,front=.81
const cards=[
 {name:'load',type:'medium',reason:'Read the gap between fist and panel',end:39,az:[58,76],el:[3,-5],fill:[.54,.68]},
 {name:'knuckles',type:'insert',reason:'Read contact before the glass gives way',end:60,az:[89,78],el:4,fill:.76},
 {name:'return',type:'reaction',reason:'Hold recoil and recovery',end:120,az:[56,35],el:[-9,-2],fill:[.69,.83]}]
export function build(canvas){
 const gl=new T.WebGLRenderer({canvas,preserveDrawingBuffer:true,antialias:true})
 gl.shadowMap.enabled=true
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(),room=lab(scene),actor=createGoldHero(scene)
 const hand=actor.root.getObjectByName('other-hand'),axis=v(0,0,1)
 const rig=humanoid(),body=bake({...rig,frames,iterations:22,targets:t=>motion(rig.nodes,'idle',t),
 events:[{frame:hit+1,id:'chest',impulse:v(-8,1,-83)},{frame:hit+2,id:'Rhand',impulse:v(0,-1,-6)}]})
 const origin=v(.23,1.5,front),panel=new T.Mesh(new T.BoxGeometry(1.1,1.38,.04),new T.MeshStandardMaterial({color:0x7aebff,transparent:true,opacity:.46}))
 panel.position.copy(origin);panel.position.z+=.02;scene.add(panel)
 // Top clamps leave the knuckle silhouette clear from both sides.
 const fixture=(x,y,z,w,h,d,color,lit=false)=>{
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}))
 m.position.set(x,y,z);scene.add(m)
 }
 fixture(.23,2.23,.83,1.29,.08,.13,0x26354f)
 fixture(.23,2.23,.9,1.07,.014,.01,0xffcd76,true)
 fixture(-4,2,1,.12,4,8,0x1b293d)
 for(let j=0;j<7;j++){
 const z=j-.95
 fixture(-3.88,1.9,z,.18,3.8,.08,0x41526b)
 fixture(-3.88,2.68,z+.5,.16,.028,.86,0x65caff,true)
 for(let k=0;k<8;k++)fixture(-3.9,.7+k*.085,z+.5,.14,.042,.76,0x0b1527)
 }
 for(const x of [-.22,.68]){
 const bar=new T.Mesh(new T.BoxGeometry(.08,1.92,.09),new T.MeshStandardMaterial({color:0x647189}))
 bar.position.set(x,3.11,front+.02);scene.add(bar)
 }
 const burst=breakable(scene,panel,{origin,time:(hit+.5)/60,velocity:v(0,.1,5),mass:3,material:'glass'})
 function pose(f,z){
 const t=f/60,a=body.at(f),p=stand(0,z,0,t)
 const wind=smooth(f,0,31)-smooth(f,35,48),drive=smooth(f,35,48)-smooth(f,49,82)
 const kick=body.at(47).chest.z-a.chest.z
 p.t=t;p.bend=.04+.14*drive-.08*wind-1.2*kick;p.twist=.42*wind-.23*drive
 p.headYaw=.18-.25*wind;p.headPitch=.12+.65*kick;p.face.blink=smooth(f,48,51)-smooth(f,51,59)
 p.handL.p.set(-.26,1.33,z+.32-.21*drive)
 p.handR.p.set(.28+.09*wind,1.41+.09*drive,z+.27-.23*wind+.35*drive-kick)
 p.handR.turn=-1.48;p.handR.curl=1.6;p.handR.angle=0
 let result=actor.pose(p)
 if(drive>0){
 const edge=support(hand,axis)
 p.handR.p.z+=drive*(front-edge.z)*(1-smooth(f,48,53))
 result=actor.pose(p)
 }
 const tip=support(hand,axis)
 if(f===hit&&(Math.abs(tip.x-origin.x)>.55||Math.abs(tip.y-origin.y)>.69))throw Error('Contact outside panel')
 return {...result,tip,contacts:f<=hit?[{id:'knuckles',gap:front-tip.z,touch:f===hit}]:[]}
 }
 const checks={pairs:[['head','handR'],['head','handL'],['handR','handL']]}
 const {stance}=selectStance([-.25,0,.09,.14],z=>validateActor(frames,f=>pose(f,z),checks))
 const tips=Array.from({length:frames},(_,i)=>pose(i,stance).tip)
 origin.copy(tips[hit])
 const ribbon=smear(scene,t=>{const x=t*60,i=Math.floor(x);return tips[i].clone().lerp(tips[i+1],x-i)},.59,.8,.045)
 const camera=direct(cam,cards,frames,(f,s)=>s.type==='insert'?{at:v(.24,1.47,.63),height:.54}:{at:v(0,1.47,f<39?.34:stance+.06),height:1.35})
 return {duration:frames/60,fps:60,qa(){
 const report=audit(cam,cards,frames,f=>camera(f).p)
 const contact=validateActor(frames,f=>pose(f,stance),checks)
 const physics=body.audit()
 report.errors.push(...contact.errors,...physics.errors.slice(0,4));report.pass=!report.errors.length
 return {...report,stance,maxMiss:contact.maxMiss,hitFrame:hit,knuckleGap:front-tips[hit].z}
 },draw(t){
 const f=T.MathUtils.clamp(Math.round(t*60),0,frames-1)
 camera(f);pose(f,stance);room.update(f);burst(f/60);ribbon(f/60,cam);gl.render(scene,cam)
 }}
}
