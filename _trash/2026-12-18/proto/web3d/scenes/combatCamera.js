//#include src/camera/AnimeCameraRig.ts
const cinema417=new AnimeCameraRig(cam,AnimeMotionConfig.camera);
const cameraConfig417=cinema417.config;
const closeDuration417=clamp(Math.round(cameraConfig417.closeupFrames),6,10)/FPS;
const shots417=[
  [1.06,"DYNAMIC_ACTION_3Q"],[1.91,"DYNAMIC_ACTION_3Q"],[2.49,"DYNAMIC_ACTION_3Q"],
  [7.24,'DYNAMIC_ACTION_3Q'],[8.51,'TOP_DOWN_TACTICAL'],
  [9.95,'EXTREME_CLOSEUP'],[9.95+closeDuration417,'LOW_ANGLE_HERO'],
  [10.64,'DYNAMIC_ACTION_3Q'],[11.46+(8/FPS-closeDuration417),'EXTREME_CLOSEUP'],
  [11.73,'DYNAMIC_ACTION_3Q'],[12.05,'DYNAMIC_ACTION_3Q'],
  [12.59,'EXTREME_CLOSEUP'],[13.06,'DYNAMIC_ACTION_3Q'],
  [14.39,'EXTREME_CLOSEUP']
];
const impacts417=[
  [1.53,[1,0,.12],.58],[2.6,[1,.1,-.12],1],
  [11.17,[1,.05,.22],.89],[11.73,[1,-.2,.27],1],
  [12.63,[-1,.13,-.29],.48],[13.77,[.54,.08,-1],1]
];
for(const [time,axis,power] of impacts417){
  const frames=Math.min(3,Math.max(2,Math.round(AnimeMotionConfig.hitStopFrames*power)));
  cinema417.hitStop(time,V3(...axis),power,frames/FPS);
}
function cameraShot417(t){return shots417.findLast(([start])=>start<=t+1e-7);}
function direct417(time,t,J){
  const shot=cameraShot417(time),cfg=cameraConfig417;
  let [eye,focus,lens,roll]=cameraRush417(t,J);
  if(!shot||(time>=3.16&&time<7.24)){look(eye,focus,lens,roll);return;}
  const [start,preset]=shot;
  cinema417.cutToPreset(preset,start);
  // Translate the old 36 mm horizontal film gate into a dolly distance.
  const ratio=Math.min(1,18/(lens*cam.aspect*Math.tan(50*Math.PI/360)));
  eye.sub(focus).multiplyScalar(ratio).add(focus);
  const hip=s=>rig('K',motion417.mixer.sample('K',moment417(s)[0]).time).hip;
  let anticipation=0,dash=-Infinity;
  if(start===2.49){anticipation=1-ease(time,2.51,2.57);}
  else if(preset==="TOP_DOWN_TACTICAL"){
    const x=4.42+4.86*ease(time,8.71,9.54);
    focus=V3(x,0,0);eye=V3(x,cfg.overheadOffset,cfg.overheadHeight);roll=0;
  }else if(preset==='LOW_ANGLE_HERO'){
    focus=J.hip.clone().add(V3(...cfg.heroFocus));
    eye=focus.clone().add(V3(...cfg.heroEye));
    eye.z=cfg.heroEye[2];
    dash=start;
  }else if(preset==='EXTREME_CLOSEUP'&&start===9.95){
    focus=J.hc.clone().add(V3(...cfg.faceFocus));eye=focus.clone().add(V3(...cfg.faceEye));
    anticipation=ease(time,start,10.14);roll=cfg.faceRoll;
  }else if(preset==='EXTREME_CLOSEUP'&&start===11.46+(8/FPS-closeDuration417)){
    focus=J.hc.clone().lerp(V3(...cfg.fistTarget),cfg.fistBlend);
    eye=focus.clone().add(V3(...cfg.fistEye));roll=cfg.fistRoll;
    anticipation=ease(time,start,11.66);
  }else if(start===11.73){
    focus=V3(...cfg.impactFocus);eye=V3(...cfg.impactEye);roll=cfg.impactRoll;
  }else if(start===7.24){
    anticipation=ease(time,7.58,7.98)*(1-ease(time,8,8.29));
  }else if(start===10.64){
    anticipation=ease(time,10.91,11.12)*(1-ease(time,11.12,11.15));
  }
  cinema417.apply(time,eye,focus,roll,hip,anticipation,dash);
}
