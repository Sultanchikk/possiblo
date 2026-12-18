import {Vector3} from 'three'
import {sweep} from '../director/index.mjs'
// Read deformed geometry in world coordinates. Works with procedural hand meshes.
export function support(mesh,direction){
 mesh.updateWorldMatrix(true,true)
 const p=new Vector3(),result=new Vector3()
 let best=-Infinity
 mesh.traverseVisible(o=>{
 if(!o.isMesh)return
 for(let i=0;i<o.geometry.attributes.position.count;i++){
 o.getVertexPosition(i,p).applyMatrix4(o.matrixWorld)
 const d=p.dot(direction)
 if(d>best){best=d;result.copy(p)}
 }
 })
 if(!Number.isFinite(best))throw Error('No visible contact surface')
 return result
}
// Solve once per action. Keep the same stance across the entire edit.
export function selectStance(options,check){
 const rejected=[]
 for(const stance of options){
 const result=check(stance)
 if(result.pass)return {stance,rejected}
 rejected.push(result.errors?.[0])
 }
 throw Error('No reachable stance '+JSON.stringify(rejected))
}
export function validateActor(frames,pose,{pairs=[],tolerance=.004}={}){
 let prev,errors=[],maxMiss=0
 for(let f=0;f<frames;f++){
 const {proxies,notes=[],contacts=[]}=pose(f)
 const now=new Map(proxies.map(a=>[a.name,{...a,p:a.p.clone()}]))
 for(const a of now.values()){
 if(!Number.isFinite(a.p.lengthSq()+a.r+(a.miss??0)))throw Error('Invalid joint '+a.name)
 maxMiss=Math.max(maxMiss,a.miss||0)
 if(a.miss>tolerance)errors.push([f,'IK_MISS',a.name,a.miss])
 }
 for(const [i,j] of pairs){
 const a=now.get(i),b=now.get(j)
 if(!a||!b)throw Error('Unknown contact '+i+'/'+j)
 const gap=sweep(prev?.get(i).p||a.p,a.p,prev?.get(j).p||b.p,b.p,a.r+b.r)
 if(gap< -tolerance)errors.push([f,'CROSSING',i,j,gap])
 }
 for(const {id,gap,touch} of contacts){
 if(!Number.isFinite(gap)||gap< -tolerance||touch&&gap>tolerance)errors.push([f,'SURFACE',id,gap])
 }
 for(const message of notes)if(message.includes('BLOCKED'))errors.push([f,message])
 prev=now
 }
 return {pass:errors.length===0,errors:errors.slice(0,12),maxMiss}
}
