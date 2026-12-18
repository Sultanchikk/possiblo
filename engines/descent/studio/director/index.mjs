import {Vector3,Ray,MathUtils} from 'three'
const V=(...a)=>new Vector3(...a),rad=MathUtils.degToRad
const smooth=x=>x*x*x*(10+x*(-15+6*x))
export const presets={
 wide:{mm:25,fill:.54,aperture:1.3},medium:{mm:42,fill:.68,aperture:3},
 portrait:{mm:62,fill:.74,aperture:6},insert:{mm:74,fill:.8,aperture:9},
 action:{mm:28,fill:.6,aperture:2},reaction:{mm:55,fill:.69,aperture:5}
}
const mix=(a,u)=>Array.isArray(a)?a[0]+(a[1]-a[0])*u:a
function blocked(a,b,box,r=0){
 const d=b.clone().sub(a),distance=d.length(),shell=box.clone().expandByScalar(r)
 if(shell.containsPoint(a))return true
 const p=new Ray(a,d.normalize()).intersectBox(shell,V())
 return p&&a.distanceTo(p)<=distance
}
// Continuous closest approach for two linearly swept sphere proxies.
export function sweep(a,b,c,d,r){
 const x=a.clone().sub(c),v=b.clone().sub(d).sub(x)
 const u=MathUtils.clamp(-x.dot(v)/(v.lengthSq()||1),0,1)
 return x.addScaledVector(v,u).length()-r
}
export function plan(cards,count){
 let end=0
 const names=new Set()
 for(const s of cards){
 if(!s.name||names.has(s.name)||!s.reason?.trim()||!presets[s.type]||!Number.isInteger(s.end)||s.end<=end)throw Error('Invalid shot after frame '+(end-1))
 names.add(s.name);end=s.end
 }
 if(end!==count||!count)throw Error('Incomplete shot coverage')
}
export function compose(cam,s,u,point,offset=0){
 const p=presets[s.type],k=smooth(u)
 const mm=mix(s.mm??p.mm,k),fill=mix(s.fill??p.fill,k)
 const range=point.height*mm/(24*fill),az=rad(mix(s.az,k)+offset),el=rad(mix(s.el??0,k))
 cam.aspect=16/9;cam.fov=2*Math.atan(12/mm)*180/Math.PI
 cam.near=.015;cam.far=220
 cam.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(range).add(point.at)
 cam.up.set(0,1,0);cam.lookAt(point.at);cam.rotateZ(rad(mix(s.roll??0,k)))
 cam.updateProjectionMatrix()
 // Principal point offsets keep look room independent of the orbit.
 cam.projectionMatrix.elements[8]=1-2*mix(s.x??.5,k)
 cam.projectionMatrix.elements[9]=2*mix(s.y??.5,k)-1
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 cam.updateMatrixWorld(true)
 return {focus:range-(point.depth??0),amount:s.aperture??p.aperture}
}
export function inspect(cam,s,p,last){
 cam.updateMatrixWorld(true)
 const ndc=p.at.clone().project(cam),q=p.at.clone().applyMatrix4(cam.matrixWorldInverse)
 const fill=p.height*cam.projectionMatrix.elements[5]/(-2*q.z)
 const x=.5+.5*ndc.x,y=.5-.5*ndc.y
 const errors=[]
 if(!Number.isFinite(x+y+fill+ndc.z)||!(p.height>0)||ndc.z< -1||ndc.z>1||q.z>=0)errors.push('BEHIND_OR_INVALID')
 if(x<.055||x>.945||y<.065||y>.935)errors.push('UNSAFE_ANCHOR')
 if(fill<(s.min??.09)||fill>(s.max??1.13))errors.push('SCALE')
 if(s.whole&&(y-fill*.5<.025||y+fill*.5>.975))errors.push('CROPPED')
 for(const b of p.blockers||[]){
 if(blocked(cam.position,p.at,b.box))errors.push('OCCLUDED '+b.id)
 if(last&&blocked(last.eye,cam.position,b.box,.08))errors.push('CAMERA_CLIP '+b.id)
 }
 for(const pair of p.pairs||[]){
 const a=last?.pairs?.find(v=>v.id===pair.id)||pair
 const gap=sweep(a.a,pair.a,a.b,pair.b,pair.r)
 if(!Number.isFinite(gap)||gap< -(pair.tolerance??.002))errors.push('PENETRATION '+pair.id)
 if(pair.touch&&pair.a.distanceTo(pair.b)>pair.r+(pair.tolerance??.002))errors.push('MISSED_CONTACT '+pair.id)
 }
 if(last){
 if(Math.hypot(last.x-x,last.y-y)>(s.speed??.12))errors.push('SCREEN_JUMP')
 if(cam.quaternion.angleTo(last.rotation)>(s.turn??.14))errors.push('CAMERA_SNAP')
 if(Math.abs(Math.log(fill/last.fill))>(s.zoom??.19))errors.push('ZOOM_POP')
 }
 return {errors,x,y,fill,eye:cam.position.clone(),rotation:cam.quaternion.clone(),pairs:p.pairs?.map(a=>({...a,a:a.a.clone(),b:a.b.clone()}))}
}
// Choose one safe orbit for the entire shot. Never switch sides mid-shot.
export function direct(cam,cards,count,track){
 plan(cards,count)
 let start=0
 const paths=cards.map(s=>{
 const first=start;start=s.end
 const frame=(f,offset)=>{const p=track(f,s),u=(f-first)/Math.max(1,s.end-first-1)
 const lens=compose(cam,s,u,p,offset);return {p,lens}}
 let failure
 for(const off of s.options??[0,-12,12,-24,24]){
 let last,ok=true
 for(let f=first;f<s.end;f++){
 const {p}=frame(f,off)
 last=inspect(cam,s,p,last)
 if(last.errors.length){failure=s.name+' frame '+f+' '+last.errors.join(',');ok=false;break}
 }
 if(ok)return {end:s.end,offset:off,apply:f=>frame(f,off)}
 }
 throw Error(failure||'No available camera path')
 })
 return f=>paths.find(p=>f<p.end).apply(f)
}
export function audit(cam,cards,count,pose){
 plan(cards,count)
 const errors=[],shots=[]
 let first=0
 for(const s of cards){
 let last,min=Infinity,max=0
 for(let f=first;f<s.end;f++){
 last=inspect(cam,s,pose(f),last)
 for(const e of last.errors)if(errors.length<40)errors.push([s.name,f,e])
 min=Math.min(min,last.fill);max=Math.max(max,last.fill)
 }
 shots.push({name:s.name,type:s.type,reason:s.reason,first,end:s.end,min,max})
 first=s.end
 }
 return {pass:!errors.length,frames:count,errors,shots}
}
