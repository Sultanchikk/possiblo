import assert from 'node:assert/strict'
import {Vector3 as V,Box3} from 'three'
import {bake,humanoid,motion,cloth,slide} from './body.mjs'
const wall=new Box3(new V(-.005,-2,-2),new V(.005,2,2))
const stop=slide(new V(-10,0,0),new V(10,1,0),.08,[wall])
assert.ok(stop.x<-.085&&Math.abs(stop.y-1)<1e-6)
const fast=bake({nodes:{hand:{at:new V(-1,0,0),r:.08},head:{at:new V(),r:.15}},links:[],frames:2,gravity:0,
 targets:()=>({head:{pin:true,at:new V()}}),events:[{id:'hand',frame:0,impulse:new V(400,0,0)}]})
assert.ok(fast.at(1).hand.x<=-.229)
const floor=new Box3(new V(-10,-1,-10),new V(10,0,10))
const rig=humanoid(),clip=bake({...rig,boxes:[floor],frames:90,iterations:24,
 targets:t=>motion(rig.nodes,t<.3?'brace':'fall',t),events:[{id:'chest',frame:18,impulse:new V(19,10,-71)}]})
assert.ok(clip.audit().pass);const pose=clip.at(80);clip.at(10);assert.deepEqual(clip.at(80),pose)
assert.ok(pose.chest.z<-.25&&pose.head.y<1)
for(let i=0;i<90;i++)for(const [id,p] of Object.entries(clip.at(i)))assert.ok(p.y>=rig.nodes[id].r-1e-6)
const reach=(x)=>bake({...rig,frames:12,gravity:0,iterations:40,targets:()=>({
 Rhand:{pin:true,at:new V(x,1.15,.3)},hips:{pin:true,at:rig.nodes.hips.at}})})
assert.ok(!reach(4).audit().pass)
assert.ok(reach(.35).audit().pass)
const flag=cloth(4,6,.1,(t,i)=>new V(i*.1,1,0),{frames:48,wind:()=>new V(0,0,6)})
assert.ok(flag.at(40)['2:5'].z>.05&&flag.at(40)['2:0'].z===0)
console.log('PASS swept wall, hand/head, impulse, floor, IK rejection, cloth and seek',clip.audit().errors.slice(0,1))
