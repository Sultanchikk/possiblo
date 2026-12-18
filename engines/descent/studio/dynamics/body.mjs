import {Vector3 as V,MathUtils} from 'three'
const clamp=MathUtils.clamp
// Sweep a sphere through a static box expanded by the proxy radius.
// Slab time is independent of speed. Retain displacement parallel to the face.
export function slide(start,end,r,boxes){
 const p=start.clone(),goal=end.clone()
 for(let bounce=0;bounce<5;bounce++){
 let hit=null,earliest=1
 for(const box of boxes){
 let near=-Infinity,far=Infinity,axis,normal,depth=Infinity,escape,sign
 for(const k of ['x','y','z']){
 const lo=box.min[k]-r,hi=box.max[k]+r,x=p[k],v=goal[k]-x
 if(Math.min(x-lo,hi-x)<depth){depth=Math.min(x-lo,hi-x);escape=k;sign=x-lo<hi-x?-1:1}
 if(Math.abs(v)<1e-10){if(x<lo||x>hi)far=-Infinity;continue}
 const a=(lo-x)/v,b=(hi-x)/v
 if(Math.min(a,b)>near){near=Math.min(a,b);axis=k;normal=-Math.sign(v)}
 far=Math.min(far,Math.max(a,b))
 }
 if(depth>0){hit={axis:escape,normal:sign,depth};earliest=0;break}
 if(near>=0&&near<=far&&near<earliest){hit={axis,normal,depth:0};earliest=near}
 }
 if(!hit)return goal
 const {axis,normal,depth}=hit
 p.lerp(goal,earliest);p[axis]+=normal*(depth+.00001)
 if((goal[axis]-p[axis])*normal<0)goal[axis]=p[axis]
 }
 return p
}
// One graph for articulated proxies, IK goals and cloth. Bake at 120 Hz
// from the initial pose, so worker order and backward seeks never alter state.
export function bake({nodes,links,boxes=[],frames,fps=60,iterations=12,gravity=-9.81,
 targets=()=>({}),events=[],wind=()=>new V(),self=true,drag=.018}){
 const ids=Object.keys(nodes),edges=new Set(),cache=[]
 if(!Number.isInteger(frames)||frames<1||!(fps>0)||iterations<1)throw Error('Invalid bake')
 const points=ids.map(id=>{
 const {at,r=.06,mass=1}=nodes[id]
 if(!at?.isVector3||!(mass>0)||!(r>=0))throw Error('Bad node '+id)
 return {id,p:at.clone(),prev:at.clone(),v:new V(),r,w:1/mass}
 })
 const by=Object.fromEntries(points.map(p=>[p.id,p]))
 const graph=links.map(([a,b,stiff=1])=>{
 const A=by[a],B=by[b],length=A.p.distanceTo(B.p)
 if(!(length>0))throw Error('Zero length '+a+'/'+b)
 edges.add(a+'|'+b);edges.add(b+'|'+a)
 return [A,B,length,stiff]
 })
 const pairs=[]
 if(self)points.forEach((p,i)=>{for(const q of points.slice(i+1))if(!edges.has(p.id+'|'+q.id))pairs.push([p,q,p.r+q.r])})
 const steps=Math.max(1,Math.ceil(120/fps)),dt=1/(steps*fps)
 const impulses=new Map()
 for(const e of events){
 if(!by[e.id]||!Number.isInteger(e.frame)||e.frame<0||e.frame>=frames)throw Error('Invalid impulse')
 const list=impulses.get(e.frame)||[];list.push(e);impulses.set(e.frame,list)
 }
 function project(a,b,l,stiff=1,contact=false){
 const d=b.p.clone().sub(a.p),n=d.length()
 if(contact&&n>=l)return
 if(n<1e-9)d.set(1,0,0);else d.divideScalar(n)
 const scale=(n-l)*stiff/(a.w+b.w||1)
 a.p.addScaledVector(d,scale*a.w);b.p.addScaledVector(d,-scale*b.w)
 }
 for(let f=0;f<frames;f++){
 for(const e of impulses.get(f)||[])by[e.id].v.addScaledVector(e.impulse,1/(nodes[e.id].mass||1))
 for(let step=0;step<steps;step++){
 const t=(f+step/steps)/fps,goals=targets(t)
 for(const a of points){
 const g=goals[a.id];a.w=g?.pin?0:1/(nodes[a.id].mass||1)
 a.prev.copy(a.p)
 if(!a.w){a.p.copy(g.at);continue}
 a.v.multiplyScalar(1-drag);a.v.y+=gravity*dt
 a.v.addScaledVector(wind(t,a.id),dt)
 if(g){const k=clamp(g.drive??140,0,.24/(dt*dt))
 a.v.addScaledVector(g.at.clone().sub(a.p),k*dt).multiplyScalar(Math.exp(-1.6*Math.sqrt(k)*dt))}
 a.p.addScaledVector(a.v,dt)
 }
 // Preserve the separating plane at the first sphere/sphere contact.
 const planes=[]
 for(const [a,b,r] of pairs){
 const p=a.prev.clone().sub(b.prev),v=a.p.clone().sub(b.p).sub(p)
 const A=v.lengthSq(),B=p.dot(v),C=p.lengthSq()-r*r,D=B*B-A*C
 if(B>=0||D<0||A<1e-12)continue
 const u=Math.max(0,(-B-Math.sqrt(D))/A)
 if(u<=1)planes.push([a,b,r,p.addScaledVector(v,u).normalize()])
 }
 for(let i=0;i<iterations;i++){
 for(const edge of graph)project(...edge)
 for(const [a,b,l] of pairs)project(a,b,l,1,true)
 for(const [a,b,r,n] of planes){
 const d=(r-a.p.clone().sub(b.p).dot(n))/(a.w+b.w||1)
 if(d>0){a.p.addScaledVector(n,d*a.w);b.p.addScaledVector(n,-d*b.w)}
 }
 for(const a of points)if(boxes.length)a.p.copy(slide(a.prev,a.p,a.r,boxes))
 }
 for(const a of points)a.v.subVectors(a.p,a.prev).divideScalar(dt)
 }
 let stretch=0,overlap=0,miss=0
 for(const [a,b,l,k] of graph)if(k===1)stretch=Math.max(stretch,Math.abs(a.p.distanceTo(b.p)-l))
 for(const [a,b,l] of pairs)overlap=Math.max(overlap,l-a.p.distanceTo(b.p))
 const goals=targets((f+(steps-1)/steps)/fps)
 for(const a of points){
 if(!Number.isFinite(a.p.lengthSq()))throw Error('Non-finite '+a.id+' frame '+f)
 if(goals[a.id]?.pin)miss=Math.max(miss,a.p.distanceTo(goals[a.id].at))
 }
 cache.push({pose:Object.fromEntries(points.map(a=>[a.id,a.p.clone()])),stretch,overlap,miss})
 }
 return {at(f){return Object.fromEntries(Object.entries(cache[f].pose).map(([id,p])=>[id,p.clone()]))},
 audit(tolerance=.008){const errors=[]
 cache.forEach(({stretch,overlap,miss},frame)=>{if(Math.max(stretch,overlap,miss)>tolerance)errors.push({frame,stretch,overlap,miss})})
 return {pass:!errors.length,errors}}}
}
export function humanoid(scale=1){
 const nodes={},links=[]
 function add(id,x,y,z,r,mass,parent){nodes[id]={at:new V(x,y,z).multiplyScalar(scale),r:r*scale,mass};if(parent)links.push([parent,id])}
 add('hips',0,.91,0,.14,10);add('chest',0,1.38,0,.18,16,'hips');add('head',0,1.72,0,.14,5,'chest')
 for(const [side,s] of [['L',-1],['R',1]]){
 add(side+'shoulder',s*.21,1.42,0,.09,2,'chest')
 add(side+'elbow',s*.32,1.12,-.035,.065,1.8,side+'shoulder')
 add(side+'hand',s*.34,.87,.09,.065,1,side+'elbow')
 add(side+'knee',s*.14,.5,.095,.09,5,'hips')
 add(side+'foot',s*.15,.09,0,.09,2,side+'knee')
 links.push(['hips',side+'shoulder'],['head',side+'shoulder',.55])
 }
 links.push(['Lshoulder','Rshoulder'])
 return {nodes,links}
}
export function motion(nodes,kind,t,scale=1){
 const goals={},run=kind==='run',walking=run||kind==='walk',phase=t*Math.PI*(run?5:3.4)
 const pulse=(start,end)=>Math.sin(Math.PI*clamp((t-start)/(end-start),0,1))**2
 for(const [id,node] of Object.entries(nodes)){
 const at=node.at.clone(),s=id.startsWith('L')?-1:1
 const swing=Math.sin(phase)*s
 if(walking){
 if(/foot|knee/.test(id)){at.z+=scale*swing*(run?.32:.19);at.y+=scale*Math.max(0,s*Math.cos(phase))*(run?.2:.09)}
 else if(/hand|elbow/.test(id))at.z-=scale*swing*(run?.34:.21)
 else at.y+=scale*.035*Math.sin(2*phase)
 }
 if(kind==='jump')at.y+=scale*(.55*pulse(.18,.92)-.14*pulse(0,.23))
 if(kind==='punch'&&id==='Rhand')at.addScaledVector(new V(-.14,.49,.53),scale*pulse(.12,.54))
 if(kind==='reach'&&id==='Rhand')at.addScaledVector(new V(-.14,.38,.47),scale*MathUtils.smootherstep(t,0,.6))
 if(kind==='brace'&&/hand|elbow/.test(id))at.addScaledVector(new V(-s*.12,.46,.22),scale)
 goals[id]={at,drive:kind==='fall'?0:420}
 }
 return goals
}
// A pinned rectangular sheet with shear and bend resistance.
export function cloth(cols,rows,spacing,anchor,opts){
 const nodes={},links=[],key=(i,j)=>i+':'+j
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
 const id=key(i,j)
 nodes[id]={at:anchor(0,i).clone().add(new V(0,-j*spacing,0)),r:.005,mass:.04}
 for(const [x,y,k] of [[i-1,j,1],[i,j-1,1],[i-1,j-1,.38],[i+1,j-1,.38],[i,j-2,.11]])
 if(nodes[key(x,y)])links.push([id,key(x,y),k])
 }
 return bake({...opts,nodes,links,self:false,targets:t=>Object.fromEntries(
 Array.from({length:cols},(_,i)=>[key(i,0),{at:anchor(t,i),pin:true}]))})
}
