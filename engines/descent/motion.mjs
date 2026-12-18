import {reaction} from './force.mjs'
import {Vector3} from 'three'
export const v=(...xyz)=>new Vector3(...xyz),sat=x=>Math.min(1,Math.max(0,x)), mix=(a,b,p)=>a+(b-a)*p
export function ease(t,l,r){let q=sat((t-l)/(r-l));return q*q*(3-2*q)}
export const release=5.3,hit=7.8,duration=12.4
// All solid scenery registers its bounds here. Segment vs expanded box is conservative at corners.
export class Space {
 solids=[]
 add(id,x,y,z,w,h,d){let mid=v(x,y,z),r=v(w,h,d).multiplyScalar(.5);this.solids.push({id,lo:mid.clone().sub(r),hi:mid.add(r)})}
 sweep(from,to,pad){
 let first=null
 for(const {id,lo,hi} of this.solids){
 let enter=0,exit=1
 for(const k of ['x','y','z']){
 let change=to[k]-from[k],a=lo[k]-pad[k]-from[k],b=hi[k]+pad[k]-from[k]
 if(Math.abs(change)<1e-10){if(a>0||b<0){exit=-1;break}}
 else {let i=a/change,j=b/change;enter=Math.max(enter,Math.min(i,j));exit=Math.min(exit,Math.max(i,j))}
 }
 if(enter<=exit&&(!first||enter<first.fraction))first={id,fraction:enter}
 }
 return first
 }
 requireFree(from,to,pad){const result=this.sweep(from,to,pad);if(result)throw Error('Blocked by '+result.id+' at '+result.fraction);return to}
}
export const obstacles=[
 ['glass tower',-11,24,0,14,48,16],['hotel',21,19,-15,14,38,13],
 ['arcade',-1,8,-20,14,16,8],['station',8,3,-12,12,6,4],
 ['monument',0,2.5,0,5,5,5],['pool',14,1,6,7,2,7]
]
for(let i=-2;i<=3;i++)for(let z of [-7,10])obstacles.push(['lamp',i*4,2,z,.65,4,.65])
for(let x of [-1,4,9,14])obstacles.push(['tree',x,2.4,-5,3,4.8,3])
export function makeSpace(){
 const s=new Space();for(const o of obstacles)s.add(...o);return s
}
export const wall=4, strikes=[.9,2.1]
function path(t){
 const beats=[
 [0,-1.2,34.5,-.7],[.38,-1.39,35.65,-.35],[.62,-1.17,35.53,.08],
 [.9,3.73,34.4,.5],[1.01,3.73,34.4,.5],[1.27,2.21,34,.71],[1.7,.23,35.84,1.28],[1.88,.58,36.08,1.16],
 [2.1,3.73,35.55,.82],[2.21,3.73,35.55,.82],[2.62,3.73,33.8,.27],[3.55,3.73,26.2,-2.65],
 [3.84,2.69,25.6,-2.8],[4.37,-.88,28.26,-1.84],[4.71,-1.27,29.16,-1.12],[5.01,-1.27,29.78,-.8],[5.3,.56,27.97,-.15],[5.49,1.25,27.24,.05]]
 for(let i=1;i<beats.length;i++){
 let [a,x,y,z]=beats[i-1], [b,X,Y,Z]=beats[i]
 if(t>b)continue
 let u=sat((t-a)/(b-a))
 let k=(i===3||i===8)?u*u:i===9?u*u*.18:i===10?u*(.6+.4*u):i===11?u+.036*Math.sin(u*4*Math.PI):i===5||i===11||i===16?1-(1-u)**2:i===15?u*u:ease(u,0,1)
 return v(mix(x,X,k),mix(y,Y,k),mix(z,Z,k))
 }
 return v(1.25,27.24,.05)
}
import {solve} from './inertia.mjs'
const inertia=solve(path)
function grip(t){
 let {tilt,lean,crush,strain,brace}=reaction(t)
 const impulse=inertia(t)
 tilt+=.69*impulse.swing-.068*crush*crush
 lean-=.34*impulse.swing
 let wind=ease(t,3.44,4.92),whip=ease(t,5.01,5.38)
 let push=ease(t,.54,.9)-ease(t,1.05,1.62)+ease(t,1.78,2.1)-ease(t,3.57,4.2)
 let theta=.04+.97*wind-1.63*whip+.49*Math.sin(4.3*t)*(1-push)*(1-wind)-.13*push
 let reach=.59+.15*push+.124*wind-.245*crush
 theta+=lean*.49+crush*.26
 let waist=path(t).sub(v(.461+reach*Math.cos(theta),-.145+reach*Math.sin(theta),.237+.103*whip))
 let wrist=v(.30+reach*Math.cos(theta),.55+reach*Math.sin(theta),.285+.103*whip).add(waist)
 let root=wrist.clone().add(v(.161,-.695,-.048))
 const axis=v(0,0,1)
 // Pivot around the centre of the grasp, keeping the thumb on the neck.
 const pivot=root.clone().add(v(0,.695,0))
 wrist.copy(pivot).add(v(-.161,0,.048).applyAxisAngle(axis,tilt))
 const sh=v(.251*1.18,.529,0)
 waist.add(sh.clone().sub(sh.clone().applyAxisAngle(axis,lean)))
 return {...impulse,waist,root,wrist,wind,whip,tilt,lean,crush,strain,brace}
}
const start=grip(release).root, touchdown=v(7.8,.276,1.3)
export function sample(t){
 let g=grip(t),dt=t-release,h=t-hit,p=sat(dt/(hit-release))
 let root=g.root
 if(dt>=0){
 root=start.clone().lerp(touchdown,.48*p+.52*p*p)
 root.y=mix(start.y,touchdown.y,.37*p+.63*p*p)
 }
 let stand=.34*ease(h,2.08,2.63)+.66*ease(h,2.56,3.43),up=ease(h,1.13,1.93),flat=1-up
 let crouch=up*(1-stand)
 if(h>=0){
 root=touchdown.clone()
 root.x+=1.3*(1-Math.exp(-h*5.6))-.38*up-.084*Math.sin(Math.PI*stand)
 root.y=.276+.244*up+.465*stand
 }
 if(dt>0){g.wrist.x-=.22*ease(dt,0,.18);g.wrist.z+=.17*ease(dt,0,.24);g.waist.y+=Math.pow(dt,2)*1.65;g.waist.x-=dt*.45}
 g.wrist.x-=.195*ease(t,5.25,5.394)
 g.wrist.z+=.072*ease(t,5.21,5.36)
 return {...g,up,flat,root,h,dt,p,crouch,t}
}
// Reject the animation before playback if an actor would enter architecture.
export function preflight(space,hz=120){
 let prev=sample(0)
 for(let i=0;i<=duration*hz;i++){
 let next=sample(i/hz)
 for(const key of ['root','waist']){
 if(key==='waist'&&next.t>5.9)continue
 let pad=key==='root'?v(1.24,1.45,1.24):v(1.54,1.67,1.54)
 space.requireFree(prev[key],next[key],pad)
 }
 prev=next
 }
}
export function joint(a,b,l1,l2,pole){
 const dir=b.clone().sub(a),len=dir.length()
 if(len>l1+l2+.00001||len<Math.abs(l1-l2)-.00001)throw Error('Unreachable joint '+len)
 dir.normalize()
 const d=(l1*l1-l2*l2+len*len)/(2*len),height=Math.sqrt(Math.max(0,l1*l1-d*d))
 return a.clone().addScaledVector(dir,d).addScaledVector(pole.clone().addScaledVector(dir,-dir.dot(pole)).normalize(),height)
}
