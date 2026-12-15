import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SceneSequencer} from '../src/scene/SceneSequencer.ts';
const data=JSON.parse(readFileSync(new URL('../episodes/section3.json',import.meta.url)));
const seq=new SceneSequencer(data);
assert.equal(seq.total,210);
assert.equal(seq.sample(105).scene.set,'meadow');
assert.equal(seq.sample(105).local,0);
assert.equal(seq.sample(104).scene.set,'industrial');
assert.equal(seq.sample(47).beat.action,'reach');
assert.deepEqual(new Set(data.scenes.flatMap(x=>x.vfx)),new Set(['breath','dust','smoke','debris','trail','speed','diagram','embers']));
for(const bad of [{fxCue:{at:105}},{fxCue:{at:3,origin:[1,2]}},{fxCue:{at:4,label:' '}},{set:'meadows'},{vfx:['smok']}]){
  const input=structuredClone(data);
  Object.assign(input.scenes[0],bad);
  assert.throws(()=>new SceneSequencer(input));
}
console.log('PASS section 3 scene boundaries, effect names, invalid input');
