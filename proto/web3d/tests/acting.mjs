import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SceneSequencer} from '../src/scene/SceneSequencer.ts';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const seq=new SceneSequencer(JSON.parse(read('episodes/acting.json')));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const {actingFace417:face,actingSpring417:spring}=vm.runInNewContext(
  read('src/animation/AnimeActingController.js')+';({actingFace417,actingSpring417})',
  {FPS:30,clamp,ease(x,a,b){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}});
assert.equal(seq.total,240);
assert.equal(face(seq.sample(49)).open,0);
assert.equal(face(seq.sample(51)).state,'sad');
assert(face(seq.sample(42)).tear>face(seq.sample(10)).tear);
assert.equal(face(seq.sample(120)).tear,0);
assert.equal(spring(0,14),0);
assert.equal(spring(14,14),1);
assert(spring(9,14)>1);
const frames=Array.from({length:240},(_,i)=>face(seq.sample(i)));
for(let i=239;i>=0;i--)assert.deepEqual(face(seq.sample(i)),frames[i]);
console.log('PASS acting, tear timing, blink, spring overshoot and reverse seek');
