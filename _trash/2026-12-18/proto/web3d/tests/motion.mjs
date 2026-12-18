// Run with node tests/motion.mjs from proto/web3d. Uses the same source as the scene loader.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import * as THREE from '../../../engine3/node_modules/three/build/three.module.js';
const names=['SteppedMixer','SpringController','SquashStretchModifier','AnimeMotionConfig'];
const sources=names.map(n=>readFileSync(new URL('../src/animation/'+n+'.js',import.meta.url),'utf8'));
const [Mixer,Spring,Modifier,defaults]=Function('THREE',sources.join('\n')+'\nreturn ['+names.join(',')+']')(THREE);
const cfg=structuredClone(defaults);
const m=new Mixer(cfg,30,{default:[[0,'run'],[12,'idle'],[21,'dodge'],[30,'throw']]},[1.4]);
const at=f=>m.sample('K',f/30);
for(const [start,rate] of [[0,2],[12,3],[21,1]]){
  for(let i=0;i<rate;i++)assert.equal(at(start+i).time,start/30);
  assert.ok(at(start+rate).time>at(start).time);
}
assert.ok(at(42).time-at(41).time>1/30);
for(const f of [42,43,44])assert.equal(at(f).time,1.4);
assert.ok(at(45).time>1.4);
cfg.actors.K.states.throw.hitStopFrames=2;
assert.equal(at(44).locked,false);
cfg.actors.K.states.throw.enabled=false;
assert.equal(at(43).time,43/30);
assert.notEqual(m.sample('C',43/30).time,43/30);
const parent=t=>new THREE.Vector3(Math.min(.5,t),0,0);
const spring=new Spring(30);
const lag=spring.lag(.5,parent,cfg);
assert.ok(lag.x<0);
assert.ok(spring.lag(2,parent,cfg).length()<1e-8);
assert.deepEqual(lag,spring.lag(.5,parent,cfg));
const pivot=new THREE.Vector3(.4,.2,.1),axis=new THREE.Vector3(.55,-1,.2);
const deform=new Modifier(new THREE.Group());
for(const sign of [-1,1]){
  for(let i=0;i<=5;i++){
    const matrix=deform.apply(pivot,axis,sign*.4*Modifier.pulse(i,5));
    assert.ok(Math.abs(matrix.determinant()-1)<1e-10);
    assert.ok(pivot.clone().applyMatrix4(matrix).distanceTo(pivot)<1e-10);
    if(i===5)assert.ok(matrix.equals(new THREE.Matrix4()));
  }
}
console.log('PASS cadence, overrides, snap, holds, spring lag/settling, seek, determinant, pivot and reset');
