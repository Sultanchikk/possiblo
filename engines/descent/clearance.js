import * as T from 'three'
import {sample,v,duration} from './motion.mjs'
export function checkRig(scene,hero,guardian,world){
let bounds=new T.Box3(),worst=0,low=2,peak=0,groundMin=Infinity
let prev=[]
for(let i=0;i<duration*120;i++){
 let time=i/120,state=sample(time)
 hero(state);guardian(state);scene.updateMatrixWorld(true)
 for(let j=0;j<2;j++){
 let g=scene.children[j]
 if(j&&time>5.9)continue
 bounds.makeEmpty()
 g.traverse(o=>{
 if(!o.isMesh)return
 let geo=o.geometry
 if(!geo.boundingBox||o.frustumCulled===false)geo.computeBoundingBox()
 const box=geo.boundingBox.clone().applyMatrix4(o.matrixWorld)
 if(box.min.y<-.000001){
 const pos=geo.attributes.position
 box.min.y=Infinity
 const tmp=v()
 for(let n=0;n<pos.count;n++)box.min.y=Math.min(box.min.y,tmp.fromBufferAttribute(pos,n).applyMatrix4(o.matrixWorld).y)
 }
 bounds.union(box)
 if(time<7.8&&box.max.y>=23&&box.max.x>=4){const p=geo.attributes.position,q=v();for(let n=0;n<p.count;n++){q.fromBufferAttribute(p,n).applyMatrix4(o.matrixWorld);if(q.x>4.00001&&q.y>=23)throw Error("Glass crossed "+time+" actor "+j)}}
 })
 const center=bounds.getCenter(v()),ext=bounds.getSize(v()).multiplyScalar(.5)
 try{if(prev[j])world.requireFree(prev[j].center,center,ext.clone().max(prev[j].ext))
 else world.requireFree(center,center,ext)}catch(err){throw Error('t='+time+' actor='+j+' '+err.message)}
 prev[j]={center,ext}
 if(j===0){
 if(bounds.min.y<groundMin){groundMin=bounds.min.y;worst=time}
 if(time>=7.8){peak=Math.max(peak,bounds.min.y);low=Math.min(low,bounds.min.y)}
 }
 }
}
if(groundMin < -1e-6)throw Error('Floor crossed at '+worst)
if(peak>1e-6)throw Error('Foot contact lost')
return {groundMin,worst,low,peak}
}
