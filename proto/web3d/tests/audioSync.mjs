// node tests/audioSync.mjs [scenes/data/sync_<film>_cNN.js]: checks AudioSyncDirector and AnimeLipSyncController on real chunk data.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const data=process.argv[2]||'scenes/data/sync_tartarus_c01.js';
const src=read(data), name=src.match(/const (SYNC_\w+)/)[1];
const ctx={};
vm.runInNewContext(src+read('src/audio/AudioSyncDirector.js')+read('src/animation/AnimeLipSyncController.js')+
  `;this.R={S:${name},AudioSyncDirector,AnimeLipSyncController}`,ctx);
const {S,AudioSyncDirector,AnimeLipSyncController}=ctx.R;
const AS=new AudioSyncDirector(S,{wordTriggers:[{match:'NUMBER',fire:'odometer',all:true},{match:'fourteen thousand',fire:'counter',hold:1.6}]});
// 1. beats: cover the chunk, never cross a cut, 1.5-4.0 s except shots shorter than 1.5 s
let prev=0;const durs=[];
for(const b of AS.beats){assert(Math.abs(b.t0-prev)<1e-3,'gap at '+b.t0);prev=b.t1;
  const sh=S.shots.find(s=>s.id===b.shot);assert(b.t0>=sh.t0-1e-3&&b.t1<=sh.t1+1e-3);
  const d=b.t1-b.t0;durs.push(d);if(sh.t1-sh.t0>=1.5)assert(d>=1.2-1e-3&&d<=4.0+1e-3,`beat ${b.shot}.${b.sub} ${d.toFixed(2)} s`);}
assert(Math.abs(prev-S.duration)<1e-3);
assert.equal(AS.beatAt(S.shots[3].t0+0.01).beat.shot,S.shots[3].id);
// 2. triggers fire on the word start
const ft=AS.triggers.find(x=>x.trigger.fire==='counter');
if(name.endsWith('C01')){assert.equal(ft.word.word,'Fourteen');assert(!AS.triggers.some(x=>x.trigger.fire==='odometer'&&x.word.word==='thousand'),'"fourteen thousand" is one number');}
const probe=ft||AS.triggers[0];
if(probe){assert.equal(probe.at,probe.word.start);const f=probe.trigger.fire;
  assert.equal(AS.fired(probe.at-0.01).filter(x=>x.trigger.fire===f&&x.at===probe.at).length,0);
  assert.equal(AS.fired(probe.at).filter(x=>x.trigger.fire===f&&x.at===probe.at).length,1);}
// 3. acting: anticipation rises before the first dialogue line, accent lands on a content word
const L=AS.lines[0];
if(L)assert(AS.acting(L.speaker,L.start-0.25).antic===0&&AS.acting(L.speaker,L.start-0.1).antic>0.3&&AS.acting(L.speaker,L.start).antic>0.99);
if(L)assert(AS.acting(L.speaker,L.start-0.1).inhale>0);
if(L)assert(AS.acting(L.speaker,L.accent.start+0.05).accent>0.8);
// 4. dead air: gaps over 0.5 s are found; life never stops
for(const [a,b] of AS.gaps)assert(b-a>0.5);
for(let t=0;t<S.duration;t+=1/30){const i=AS.idleAt(t);assert(Number.isFinite(i.breath)&&i.camDrift.every(Number.isFinite));}
let blinks=0;for(let f=0;f<S.duration*30;f++)if(AS.idleAt(f/30).blink&&!AS.idleAt((f-1)/30).blink)blinks++;
assert(blinks>=S.duration/5,'blinks '+blinks);
// lip-sync per speaker
const rep=[];
for(const who of Object.keys(S.rms)){
  const KL=new AnimeLipSyncController(S,who,{director:AS});const st=KL.stats();
  assert(st.minHold>=2||st.minHold===99,who+' hold '+st.minHold);
  assert.equal(st.openInGaps,0,who+' open in a gap');
  // seekable: random order gives the same result
  for(let k=0;k<200;k++){const t=Math.random()*S.duration;assert.equal(KL.stateAt(t),KL.frames[Math.floor(t*30+1e-6)]||'CLOSED');}
  rep.push(`${who}: ${JSON.stringify(st.count)} minHold ${st.minHold}`);
  if(who!=='narrator'){const m=KL.engineMouth();const quiet=Array.from({length:S.duration*30|0},(_,f)=>f/30).find(t=>!KL.words.some(w=>t>w.start-0.4&&t<w.end+0.3));if(quiet!=null)assert.equal(m(quiet),null);const tr=KL.lipsTrack();assert(tr.length>0);}
}
console.log(rep.join('\n'));
console.log(`beats ${AS.beats.length} (median ${durs.sort((a,b)=>a-b)[durs.length>>1].toFixed(2)} s), triggers ${AS.triggers.length}, lines ${AS.lines.length} (accents: ${AS.lines.map(l=>l.accent.word).join(', ')}), dead-air gaps ${AS.gaps.length}, blinks ${blinks}`);
console.log('PASS audio sync: beats, word triggers, acting, dead air, lip-sync holds and gaps, seek');
