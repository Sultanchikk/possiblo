import {SceneSequencer} from '../src/scene/SceneSequencer.ts';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const input=JSON.parse(readFileSync(new URL('../episodes/quiet.json',import.meta.url),'utf8'));
const q=new SceneSequencer(input);
assert.equal(q.total,240);
assert.equal(q.sample(119).index,0);
assert.equal(q.sample(120).local,0);
assert.equal(q.sample(37).shotFrame,0);
assert.equal(q.sample(37).poseFrame,37);
assert.equal(q.sample(95).poseFrame,95);
assert.equal(q.sample(96).poseFrame,95);
assert.equal(q.sample(97).poseFrame,97);
assert.equal(q.sample(999).local,119);
const original=q.sample(67);
q.sample(159);q.sample(12);
assert.deepEqual(q.sample(67),original);
assert.equal(new Set(Array.from({length:q.total},(_,i)=>q.sample(i).shot.camera)).size,6);
for(const mutate of [
 s=>s.shots[1].at=0,s=>s.beats[0].at=4,s=>s.beats[1].at=s.frames,
 s=>s.beats[0].step=4,s=>s.beats[2].emotion='typo',s=>s.shots[1].camera='typo',
 s=>s.render={ink:2},s=>s.render={typo:0},s=>s.shots[0].focus=0,s=>s.shots[0].aperture=-1,
 s=>s.frames=3.4,s=>s.vfx=['typo'],s=>s.action='unknown',s=>s.set='unknown'
]){
  const bad=structuredClone(input); mutate(bad.scenes[0]);
  assert.throws(()=>new SceneSequencer(bad),/scenes\[0\]/);
}
console.log('PASS boundaries, independent shot clock, step holds, seeks, six presets, fourteen invalid inputs');
