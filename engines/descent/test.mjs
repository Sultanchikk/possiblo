import {Space,v,sample,makeSpace,preflight,duration,release} from './motion.mjs'
import assert from 'node:assert/strict'
const room=new Space(),pad=v(.25,.7,.25)
room.add('thin',0,0,0,.001,2,2)
assert.equal(room.sweep(v(-9,0,0),v(9,0,0),pad).id,'thin')
assert.equal(room.sweep(v(9,0,0),v(-9,0,0),pad).id,'thin')
assert.equal(room.sweep(v(0,0,0),v(0,0,0),pad).fraction,0)
assert.equal(room.sweep(v(-9,1.71,0),v(9,1.71,0),pad),null)
assert.throws(()=>room.requireFree(v(-2,0,0),v(2,0,0),pad))
const world=makeSpace();preflight(world)
const block=sample(6.61).root
world.add('extra wall',block.x,block.y,block.z,5,.003,3)
assert.throws(()=>preflight(world),/extra wall/)
for(let k=0;k<=5.20*120;k++){
 const m=sample(k/120)
 assert(m.wrist.distanceTo(m.root.clone().add(v(-.161,0,.048).applyAxisAngle(v(0,0,1),m.tilt).add(v(0,.695,0))))<1e-6)
 const reach=m.wrist.distanceTo(m.waist.clone().add(v(.251*1.18,.529,0).applyAxisAngle(v(0,0,1),m.lean)))
 assert(reach<.869,'reach '+reach+' at '+k)
}
console.log('Collision and contact tests OK')
