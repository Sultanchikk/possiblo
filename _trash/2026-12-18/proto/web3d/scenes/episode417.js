// JSON scene adapter. The shared rig and legacy scenes are left intact.
//#include src/scene/SceneSequencer.ts
//#include src/render/ToonMaterial.ts
//#include src/render/SobelDoFComposer.ts
const paint417=new ToonMaterial();
const optics417={ink:.84,bloom:.32,maxBlur:.003,grain:.024,vignette:.28,band:.79,period:.53,threshold:.495,rim:.25,aperture:.0012};
//#include src/interiors/Rooms.js
//#include src/interiors/Section3.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/AnimeMotion.js
//#include src/animation/InteractionTrack.js
const ease=(x,a,b)=>ss((x-a)/(b-a));
const timeline417=new SceneSequencer(episodeData417);
const stageList417=new Map();
let activeStage417=null;
function switchSet417(index,spec){
  const key=spec.set+'-'+spec.lighting;
  if(!stageList417.has(key)){
    const room=["industrial","meadow"].includes(spec.set)?location417(spec):interiors.createRoom({type:spec.set,cinematic:true,time:spec.lighting==='cold'?'night':spec.lighting});
    paint417.attach(room.root);stageList417.set(key,room.root);
  }
  const next=stageList417.get(key);
  if(next!==activeStage417){
    if(activeStage417)scene.remove(activeStage417);
    scene.add(next);activeStage417=next;
  }
  scene.background=hex(spec.lighting==='sunset'?'#edc698':'#35415a');
}
let playing417;
//#include src/animation/HandActing417.js
//#include src/animation/AnimeActingController.js
const lead417=actor417('K',false,()=>actingFace417(playing417));
const stageNode417=new THREE.Group();scene.add(stageNode417);
for(const part of Object.values(lead417.o))if(part.parent===scene)stageNode417.add(part);
HOME.K=[V3(),0];KEYS.K=[[0,P({})],[1,P({})]];
lead417.o.chest.userData.creaseInk=0x101218;
const stageMotion417=breakoutMotion(lead417,[],[]);
routes417.length=0;AnimeMotionConfig.actors.K.contacts=[];
const gestures417={
  stand:[[.07,.238,.79],[.12,-.24,.806],-.024],
  self_hug:[[.19,-.171,1.203],[.201,.153,1.103],.104],
  study_hands:[[.39,.078,1.24],[.428,-.082,1.284],.326],
  reach:[[.089,.221,.795],[.705,-.167,1.38],-.07]
};
lead417.actionTrack=actingSample417;
const dustRng417=rng(417);
const dustData417=Array.from({length:280},()=>[dustRng417()*8-4,dustRng417()*6-3,dustRng417()*3]);
const dustGeo417=new THREE.BufferGeometry();
dustGeo417.setAttribute('position',new THREE.BufferAttribute(new Float32Array(840),3));
const dustCloud417=new THREE.Points(dustGeo417,new THREE.PointsMaterial({color:0xffedcb,size:.014,transparent:true,opacity:.58,depthWrite:false}));
dustCloud417.frustumCulled=false;scene.add(dustCloud417);
const vapor417=Array.from({length:9},()=>{
  const puff=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,color:0xc4e2ff,depthWrite:false}));
  stageNode417.add(puff);return puff;
});
function sceneFx417(t,J,vfx){
  dustCloud417.visible=vfx.includes('dust');
  const p=dustGeo417.attributes.position;
  dustData417.forEach(([x,y,z],i)=>p.setXYZ(i,x+.16*Math.cos(i+t),y+.13*Math.sin(t+i),z+.2*Math.sin(i+t*.7)));
  p.needsUpdate=true;
  vapor417.forEach((m,i)=>{
    const u=(t%2.15-.042*i)/.95;
    m.visible=vfx.includes('breath')&&u>0&&u<1;
    if(!m.visible)return;
    m.position.copy(J.hc).add(ap(J.Mh,.228+.36*u,.035*Math.sin(i*2),-.095+.24*u*u));
    m.scale.setScalar(.014+.092*u);m.material.opacity=.125*Math.sin(Math.PI*u);
  });
}
//#include src/camera/AnimeCameraRig.ts
const episodeRig417=new AnimeCameraRig(cam,{...AnimeMotionConfig.camera});
function frameCamera417(J,s,frame){
  const t=s.local/FPS,head=J.hc,hand=lead417.o.glR.position;
  const shots={
    WIDE_ESTABLISHING:[V3(2.6,-3.7,1.52),V3(-.15,.22,1.27),22],
    LOW_ANGLE_HERO:[V3(1.64,-1.71,.32),V3(0,0,1.22),25],
    EXTREME_CLOSEUP_EYES:[head.clone().add(V3(.609,-.167,.012)),head.clone().add(V3(.065,0,-.018)),36],
    HAND_INSERT:[hand.clone().add(V3(.421,-.512,.33)),hand.clone().lerp(lead417.o.glL.position,.34),33],
    OVER_SHOULDER:[V3(-.53,-.407,1.726),hand.clone().add(V3(.061,.014,.212)),31],
    TOP_DOWN_TACTICAL:[V3(.2,-.13,3.37),V3(.17,0,.95),19]
  };
  if(s.beat.gesture==='trace'||(s.beat.gesture==='point'&&s.scene.beats.some(b=>b.gesture==='trace'))){
    shots.HAND_INSERT=[V3(.36,-.81,1.63),V3(.51,-.16,1.29),30];
  }else if(s.beat.gesture==='hold'){
    shots.HAND_INSERT=[V3(.62,-.44,1.75),V3(.437,-.065,1.32),29];
  }
  if(s.scene.set==="industrial")shots.WIDE_ESTABLISHING=[V3(4.9,-.68,1.38).applyAxisAngle(ZUP,-.72),V3(-4,0,1.45).applyAxisAngle(ZUP,-.72),26];
  if(s.scene.set==="meadow")shots.WIDE_ESTABLISHING=[V3(4.1,-.42,.88),V3(0,.46,.99),29];
  if(s.scene.set==='industrial')shots.LOW_ANGLE_HERO=[V3(2.7,-1.28,.43).applyAxisAngle(ZUP,-.72),V3(0,.47,1.02).applyAxisAngle(ZUP,-.72),24];
  if(s.scene.set==='meadow')shots.EXTREME_CLOSEUP_EYES=[head.clone().add(V3(.91,-.48,.05)),head.clone().add(V3(.04,.1,-.085)),31];
  const view=s.shot.camera, tNow=frame/FPS, hit=s.scene.impact;
  const [eye,target,lens]=shots[view];
  const fov=mm=>2*Math.atan(18/mm/(W/H))*180/Math.PI;
  let base=fov(lens),roll=0;
  const pan=cinemaFx417.pan.set(0,0);
  if(s.shot.whip&&s.shotFrame<s.shot.whip){
    const prev=s.scene.shots[s.scene.shots.indexOf(s.shot)-1];
    const [from,aim,mm]=shots[prev.camera];
    const u=s.shotFrame/s.shot.whip,q=ease(u,0,1),peak=Math.sin(u*Math.PI)**2;
    const delta=eye.clone().sub(from),axis=aim.clone().sub(from).normalize();
    const side=axis.clone().cross(ZUP).normalize(),up=side.clone().cross(axis);
    pan.set(delta.dot(side),delta.dot(up)*cam.aspect);
    if(pan.lengthSq()<.0001)pan.set(1,0);
    pan.normalize().multiplyScalar(.073*peak);
    roll=peak*.062*Math.sign(pan.x);
    eye.lerp(from,1-q);target.lerp(aim,1-q);base=lerp(fov(mm),base,q)+peak*8;
  }
  const drift=s.shot.drift??1;
  eye.add(V3(.014*Math.sin(t*1.7),.011*Math.sin(1.28*t),.008*Math.cos(2.16*t)).multiplyScalar(drift));
  const rigCam=episodeRig417,cfg=AnimeMotionConfig.camera;
  // Preserve the preset focal length and scale combat impulses relative to it.
  Object.assign(rigCam.config,cfg,{baseFov:base,anticipationFov:base*cfg.anticipationFov/cfg.baseFov,
    whipFovMax:Math.min(86,base*cfg.whipFovMax/cfg.baseFov),punchIn:base*cfg.punchIn/cfg.baseFov});
  rigCam.cutToPreset(view,s.shot.at/FPS);
  rigCam.hits.length=0;
  if(hit)rigCam.hitStop(hit.at/FPS,V3(...hit.direction),hit.trauma,hit.hold/FPS);
  const history=new Map();
  const track=seconds=>{
    const f=Math.max(0,Math.floor(seconds*FPS+1e-6));
    if(!history.has(f)){
      const pose=actingSample417(rig('K',f/FPS),f/FPS);
      history.set(f,stageNode417.localToWorld(pose.neck.clone().lerp(pose.wrR,.42)));
    }
    return history.get(f);
  };
  const wind=hit&&frame<hit.at?ease(frame,hit.at-8,hit.at):0;
  rigCam.apply(tNow,stageNode417.localToWorld(eye),stageNode417.localToWorld(target),
    roll+drift*.009*Math.sin(t*1.5),track,wind,s.shot.dash?s.shot.at/FPS:-Infinity);
  const point=view==='EXTREME_CLOSEUP_EYES'?head.clone().add(ap(J.Mh,.204,0,.026)):
    view==='HAND_INSERT'||view==='OVER_SHOULDER'?hand.clone():J.neck.clone();
  return -stageNode417.localToWorld(point).applyMatrix4(cam.matrixWorldInverse).z;
}
cv.width=1088;cv.height=512;gl.setSize(cv.width,cv.height,false);cam.aspect=cv.width/cv.height;
const details417=actingDetails417(lead417.o);
const fingers417=handRig417(lead417.o);
paint417.attach(stageNode417);
//#include vfx/action417.js
//#include vfx/EpisodeEffects417.js
const effects417=episodeEffects417();
const cinemaFx417=SobelDoFComposer(gl,scene,cam,cv.width,cv.height);
window.renderFrame=time=>{
  cache.clear();
  const current=timeline417.sample(time*FPS+1e-6),hit=current.scene.impact;
  const held=hit&&current.local>=hit.at&&current.local<hit.at+hit.hold;
  const s=playing417=held?{...timeline417.sample(timeline417.starts[current.index]+hit.at),shot:current.shot,shotFrame:current.shotFrame}:current;
  switchSet417(s.index,s.scene);
  activeStage417.userData.tick?.(s.local/FPS);
  stageNode417.rotation.z=s.scene.set==="apartment"?Math.PI/2:s.scene.set==="industrial"?.72:0;
  stageNode417.position.y=s.scene.set==="apartment"?-.74:0;
  const J=stageMotion417.pose(lead417,s.poseFrame/FPS);
  details417(s);
  fingers417(J,s);
  const focus=frameCamera417(J,s,current.local);sceneFx417(s.local/FPS,J,s.scene.vfx);
  const config={...optics417,...s.scene.render};
  paint417.mood(s.scene.lighting==='sunset',config.band,config.period,config.threshold,config.rim);
  const aperture=s.shot.aperture??config.aperture*(s.shot.camera==='WIDE_ESTABLISHING'?.29:1);
  effects417.update(s);
  cinemaFx417.render(s.local/FPS,s.shot.focus??focus,aperture,config);
  g.drawImage(gl.domElement,0,0);
  effects417.overlay(s);
};
window.DUR=timeline417.total/FPS;window.READY=true;
