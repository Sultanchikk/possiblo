import {checkRig} from './clearance'
import {actor} from './cast'
import {sample,v,duration,makeSpace} from './motion.mjs'
import * as T from 'three'
import assert from 'node:assert/strict'
// Rendering is irrelevant to the pose tests. Stub only the texture painting API.
const ctx=new Proxy({},{get:()=>()=>ctx})
globalThis.Path2D=class{ellipse(){}}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const scene=new T.Scene(),hero=actor(scene,false),guardian=actor(scene,true)
const {groundMin,worst,low,peak}=checkRig(scene,hero,guardian,makeSpace())
console.log({groundMin,worst,low,peak})
assert(groundMin>=-1e-6,'Geometry crossed the floor')
assert(peak<1e-6,'Lost ground contact')
let per={},neckGap=99,headGap=99,worstT=0
const pt=v()
for(let k=0;k<=690;k++){
 const m=sample(k/120)
 hero(m);guardian(m);scene.updateMatrixWorld(true)
 const skull=scene.getObjectByName("skull").getWorldPosition(v())
 scene.getObjectByName("contact").traverse(obj=>{
 if(!obj.isMesh)return
 const a=obj.geometry.attributes.position
 for(let j=0;j<a.count;j++){
 pt.fromBufferAttribute(a,j).applyMatrix4(obj.matrixWorld)
 headGap=Math.min(headGap,pt.distanceTo(skull)-.274)
 pt.sub(m.root).sub(v(0,.695,0)).applyAxisAngle(v(0,0,1),-m.tilt).add(v(0,.695,0))
 if(pt.y>=.619&&pt.y<=.774){
 let d=Math.hypot(pt.x,pt.z)-.08
 let idx=obj.parent.children.indexOf(obj);per[idx]=Math.min(per[idx]??1,d);if(d<neckGap){neckGap=d;worstT=m.t}
 }
 }
 })
}
console.log({per,neckGap,headGap,worstT})
assert(neckGap>=0&&neckGap<.002,'Grip should meet the neck surface within 2 mm')
assert(headGap>=0,'Hand entered the head')
let distances=[]
for(let k=584;k<=598;k++){
 const m=sample(k/60);hero(m);scene.updateMatrixWorld(true)
 let min=1
 scene.getObjectByName('brace').traverse(o=>{
 if(!o.isMesh)return
 let p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++)min=Math.min(min,pt.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).y)
 })
 distances.push(+min.toFixed(5))
}
console.log('support',distances)
assert(distances.slice(4,11).every(y=>y>=0&&y<.001),'Supporting hand must stay within 1 mm of floor at frames 528–534')
for(let frame=63;frame<=106;frame+=.5){
 const m=sample(frame/30);hero(m);scene.updateMatrixWorld(true)
 let head=scene.getObjectByName('skull').getWorldPosition(v()).x+.274
 let top=0
 scene.getObjectByName('other-hand').traverse(o=>{
 if(!o.isMesh)return
 let a=o.geometry.attributes.position
 for(let i=0;i<a.count;i++)top=Math.max(top,pt.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld).x)
 })
 assert(Math.abs(4-head)<.003,'Head separated at '+frame)
 if((frame>=71&&frame<=81)||(frame>=93&&frame<=99))assert(Math.abs(4-top)<.001,'Palm separated at '+frame)
 if(frame===87)assert(4-top>.2,'Hand must slip before second brace')
}
