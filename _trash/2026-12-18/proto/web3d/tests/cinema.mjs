import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SceneSequencer} from '../src/scene/SceneSequencer.ts';
const data=JSON.parse(readFileSync(new URL('../episodes/cinema.json',import.meta.url)));
const q=new SceneSequencer(data);
assert.equal(q.total,210);
assert.equal(q.sample(27).shot.whip,7);
assert.equal(q.sample(78).shot.dash,true);
assert.equal(q.sample(120).local,0);
for(const delta of [{at:119},{hold:1},{direction:[0,0,0]},{trauma:1.1}]){
  const d=structuredClone(data);Object.assign(d.scenes[0].impact,delta);
  assert.throws(()=>new SceneSequencer(d));
}
for(const delta of [{whip:4},{dash:'no'},{drift:-1}]){
  const d=structuredClone(data);Object.assign(d.scenes[0].shots[0],delta);
  assert.throws(()=>new SceneSequencer(d));
}
console.log('PASS camera cue validation and shot boundaries');
