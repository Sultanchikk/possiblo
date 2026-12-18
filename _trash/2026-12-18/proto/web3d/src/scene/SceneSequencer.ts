// No dependency on WebGL or mutable playback state. Intervals are [start, end).
const setsV1=['laboratory','hospital','apartment','classroom','office','industrial','meadow'] as const;
const lightingV1=['cold','sunset','day'] as const;
const actionsV1=['stand','self_hug','study_hands','reach'] as const;
const emotionsV1=['neutral','worried','determined','sad'] as const;
const gesturesV1=['relaxed','grip','point','shiver','rub','hold','trace'] as const;
const effectsV1=['dust','breath','embers','smoke','debris','trail','speed','diagram'] as const;
const viewsV1=['EXTREME_CLOSEUP_EYES','HAND_INSERT','LOW_ANGLE_HERO','OVER_SHOULDER','TOP_DOWN_TACTICAL','WIDE_ESTABLISHING'] as const;
type BeatV1={at:number,action:typeof actionsV1[number],emotion:typeof emotionsV1[number],gesture:typeof gesturesV1[number],step?:1|2|3};
const renderBounds417={"ink": [0, 1], "bloom": [0, 3], "maxBlur": [0, 0.06], "grain": [0, 0.1], "vignette": [0, 1], "band": [0, 1], "period": [0.12, 4], "threshold": [-1, 1], "rim": [0, 1], "aperture": [0, 0.06]} as const;
function checkRange417(value:unknown,path:string,[min,max]:readonly number[]){
  if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max) throw new Error(path+' outside '+min+'..'+max);
}
type CutV1={whip?:number,drift?:number,dash?:boolean,focus?:number,aperture?:number,at:number,camera:typeof viewsV1[number]};
type SequenceV1={impact?:{at:number,hold:2|3,direction:[number,number,number],trauma:number},fxCue?:{at:number,origin?:[number,number,number],anchor?:[number,number,number],label?:string},render?:Partial<Record<keyof typeof renderBounds417,number>>,frames:number,set:typeof setsV1[number],lighting:typeof lightingV1[number],vfx:(typeof effectsV1[number])[],beats:BeatV1[],shots:CutV1[]};
export type SceneScript={version:1,fps:30,actor:'417',scenes:SequenceV1[]};

function shapeV1(x:unknown,path:string,keys:string[]):asserts x is Record<string,unknown>{
  if(!x||typeof x!=='object'||Array.isArray(x))throw Error(path+' must be an object');
  for(const k of Object.keys(x))if(!keys.includes(k))throw Error(path+'.'+k+' is unknown');
}
function listV1(x:unknown,path:string):asserts x is unknown[]{
  if(!Array.isArray(x))throw Error(path+' must be an array');
}
function choiceV1(x:unknown,choices:readonly unknown[],path:string){
  if(!choices.includes(x))throw Error(path+' expected '+choices.join(' | '));
}
export function validateSceneScript(input:unknown):asserts input is SceneScript{
  shapeV1(input,'episode',['version','fps','actor','scenes']);
  choiceV1(input.version,[1],'version');choiceV1(input.fps,[30],'fps');choiceV1(input.actor,['417'],'actor');
  listV1(input.scenes,'scenes');
  if(!input.scenes.length)throw Error('Empty episode');
  input.scenes.forEach((seq,i)=>{
    const path='scenes['+i+']';
    shapeV1(seq,path,['frames','set','lighting','vfx','beats','shots','render','fxCue','impact']);
    if(seq.render!==undefined){
      shapeV1(seq.render,path+'.render',Object.keys(renderBounds417));
      for(const [k,v] of Object.entries(seq.render))checkRange417(v,path+'.render.'+k,renderBounds417[k as keyof typeof renderBounds417]);
    }
    const n=seq.frames;
    if(typeof n!=='number'||!Number.isSafeInteger(n)||n<1)throw Error(path+'.frames invalid');
    if(seq.impact!==undefined){
      const hit=seq.impact;
      shapeV1(hit,path+'.impact',['at','hold','direction','trauma']);
      if(typeof hit.at!=='number'||!Number.isInteger(hit.at)||hit.at<0||(hit.hold!==2&&hit.hold!==3)||hit.at+hit.hold>n)throw Error(path+'.impact timing invalid');
      checkRange417(hit.trauma,path+'.impact.trauma',[0,1]);
      listV1(hit.direction,path+'.impact.direction');
      hit.direction.forEach(x=>checkRange417(x,path+'.impact.direction',[-100,100]));
      if(hit.direction.length!==3||hit.direction.every(x=>x===0))throw Error(path+'.impact direction invalid');
    }
    if(seq.fxCue!==undefined){
      const fx=seq.fxCue,where=path+'.fxCue';
      shapeV1(fx,where,['at','origin','anchor','label']);
      if(typeof fx.at!=='number'||!Number.isInteger(fx.at)||fx.at<0||fx.at>=n)throw Error(where+'.at outside scene');
      for(const key of ['origin','anchor']){
        const v=fx[key];
        if(v!==undefined){
          listV1(v,where+'.'+key);
          if(v.length!==3)throw Error(where+'.'+key+' expects XYZ');
          v.forEach(x=>checkRange417(x,where+'.'+key,[-100,100]));
        }
      }
      if(fx.label!==undefined&&(typeof fx.label!=='string'||!fx.label.trim()||fx.label.length>32))throw Error(where+'.label invalid');
    }
    choiceV1(seq.set,setsV1,path+'.set');choiceV1(seq.lighting,lightingV1,path+'.lighting');
    listV1(seq.vfx,path+'.vfx');
    seq.vfx.forEach(v=>choiceV1(v,effectsV1,path+'.vfx'));
    for(const key of ['beats','shots']){
      const arr=seq[key],p=path+'.'+key;
      listV1(arr,p);if(!arr.length)throw Error(p+' is empty');
      let prev=-1;
      arr.forEach((entry,j)=>{
        const where=p+'['+j+']';
        shapeV1(entry,where,key==='shots'?['at','camera','focus','aperture','whip','drift','dash']:['at','action','emotion','gesture','step']);
        if(entry.whip!==undefined&&(!j||typeof entry.whip!=='number'||!Number.isInteger(entry.whip)||entry.whip<3||entry.whip>12))throw Error(where+'.whip expects 3..12 frames after first shot');
        if(entry.drift!==undefined)checkRange417(entry.drift,where+'.drift',[0,3]);
        if(entry.dash!==undefined&&typeof entry.dash!=='boolean')throw Error(where+'.dash expects boolean');
        if(entry.focus!==undefined)checkRange417(entry.focus,where+'.focus',[.08,200]);
        if(entry.aperture!==undefined)checkRange417(entry.aperture,where+'.aperture',renderBounds417.aperture);
        const f=entry.at;
        if(typeof f!=='number'||!Number.isInteger(f)||f>=n||f<=prev||(!j&&f!==0))throw Error(where+'.at must start at 0 and increase within scene');
        prev=f;
        if(key==='shots')choiceV1(entry.camera,viewsV1,where+'.camera');
        else{
          choiceV1(entry.action,actionsV1,where+'.action');
          choiceV1(entry.gesture,gesturesV1,where+'.gesture');
          choiceV1(entry.emotion,emotionsV1,where+'.emotion');
          if('step' in entry)choiceV1(entry.step,[1,2,3],where+'.step');
        }
      });
    }
  });
}
export class SceneSequencer{
  readonly script:SceneScript;
  readonly starts:number[];
  readonly total:number;
  constructor(input:unknown){
    validateSceneScript(input);
    this.script=structuredClone(input);
    let offset=0;
    this.starts=this.script.scenes.map(s=>{const start=offset;offset+=s.frames;return start});
    this.total=offset;
  }
  sample(frame:number){
    if(!Number.isFinite(frame))throw Error('Invalid frame');
    const f=Math.min(this.total-1,Math.max(0,Math.floor(frame)));
    const index=this.starts.findLastIndex(s=>s<=f),local=f-this.starts[index];
    const scene=this.script.scenes[index];
    const shot=scene.shots.findLast(s=>s.at<=local)!;
    const beatIndex=scene.beats.findLastIndex(b=>b.at<=local);
    const beat=scene.beats[beatIndex],step=beat.step??1;
    const poseFrame=local-(local-beat.at)%step;
    return {index,scene,local,shot,shotFrame:local-shot.at,beat,previous:scene.beats[Math.max(0,beatIndex-1)],poseFrame};
  }
}
