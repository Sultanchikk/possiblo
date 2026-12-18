//#include src/animation/AnimeMotionConfig.js
//#include src/animation/SteppedMixer.js
//#include src/animation/SpringController.js
//#include src/animation/SquashStretchModifier.js
//#include src/shaders/AnimeDeform.js
//#include src/animation/Locomotion.js
//#include src/animation/FlexibleArm.js
//#include src/animation/Garment417.js
function breakoutMotion(lead,team,hits){
  const tracks={
    K:[[0,'run'],[32,'catch'],[62,'idle'],[242,'throw'],[278,'idle'],[307,'walk'],
       [347,'dodge'],[368,'launch'],[400,'walk'],[425,'finish']],
    C:[[0,'catch'],[74,'idle'],[243,'throw'],[257,'flight']],
    default:[[0,'idle'],[239,'flight'],[303,'walk'],[344,'launch'],[391,'flight']]
  };
  const mixer=new SteppedMixer(AnimeMotionConfig,FPS,tracks,hits);
  const springs=new SpringController(FPS);
  const bindings=new Map();
  for(const ch of [lead,...team.map(e=>e.ch)]){
    const parent=ch.o.head.parent, root=new THREE.Group();
    parent.add(root);
    for(const part of Object.values(ch.o))if(part.parent===parent)root.add(part);
    const cuffs=['L','R'].map(s=>{
      const sleeve=ch.o['sleeve'+s];
      const cuff=sleeve.children.find(m=>m.geometry.type==='TorusGeometry');
      return {s,sleeve,follow:springs.attach(cuff,V3(0,0,1),.19)};
    });
    const arms=ch===lead?['L','R'].map(side=>flexibleArm417(ch,side)):[];
    const cloth=ch===lead?wardrobe417(ch,springs):null;
    bindings.set(ch,{cloth,arms,squash:new SquashStretchModifier(root),cuffs,u:bindAnimeDeform(ch.o.chest)});
  }
  function pose(ch,time){
    const id=ch.who,sample=mixer.sample(id,time),cfg=sample.cfg;
    const routeAt=f=>routes417.find(r=>f>=r.start&&f<=r.end);
    const performing=ch===lead&&ch.actionTrack;
    const flowing=ch===lead&&cfg.enabled&&routeAt(time);
    const exited=ch===lead&&cfg.enabled&&routes417.findLast(r=>r.end<time);
    const t=performing||flowing?time:Math.max(exited?.end??0,sample.time);
    const poses=new Map();
    function history(f){
      const stamp=Math.max(0,f);
      if(!poses.has(stamp)){
        const raw=rig(id,stamp);
        poses.set(stamp,performing?ch.actionTrack(raw,stamp):ch===lead&&cfg.enabled?locomotion417(raw,stamp,routeAt(stamp)):raw);
      }
      return poses.get(stamp);
    }
    const J=ch.poseVisual(history(t),t), {cloth,arms,squash,cuffs,u}=bindings.get(ch);
    const rest=V3();
    for(const update of arms)update(J);
    for(const s of ['L','R'])if(J['footRoll'+s])ch.o['ft'+s].rotateY(J['footRoll'+s]);
    // Sample recent velocity peaks, including vertical launches. A single peak has finite support.
    let amount=0,axis=V3(0,0,1);
    for(let i=0;i<5 && cfg.enabled;i++){
      const b=t-i/FPS;
      const v=history(b).hip.clone().sub(history(b-1/FPS).hip).multiplyScalar(FPS);
      const mag=clamp((v.length()-cfg.velocityThreshold)/5,0,1);
      const a=mag*SquashStretchModifier.pulse(i,cfg.resetFrames);
      if(Math.abs(a)>Math.abs(amount)){amount=a;axis=v;}
    }
    // Freeze deformation too. The remaining release fits inside the five-frame envelope.
    const held=(sample.hold??1)-1;
    const age=Math.max(0,sample.age-held);
    const hit=cfg.enabled?SquashStretchModifier.pulse(age,Math.max(3,cfg.resetFrames-held)):0;
    if(sample.age<cfg.resetFrames){axis=V3(1,0,.13);amount=-hit;}
    if(flowing||performing)amount=0;
    const pivot=J.p.air>.5?J.hip:J.hip.clone().setZ(0);
    const matrix=squash.apply(pivot,axis,cfg.intensity*cfg.stretchFactor*amount);
    const inv=ch.o.chest.quaternion.clone().invert();
    const hem=cfg.enabled?springs.lag(t,f=>history(f).hip,cfg).applyQuaternion(inv):rest;
    u.animeHem.value.copy(hem).multiplyScalar(cloth?.22:.46);
    u.animeForce.value.fromArray(cfg.force).multiplyScalar(hit*cfg.intensity*cfg.deformStrength);
    u.animeCenter.value.fromArray(cfg.impactCenter);
    u.animeRadius.value=cfg.radius;u.animeFalloff.value=cfg.falloff;
    for(const {s,sleeve,follow} of cuffs){
      const lag=cfg.enabled?springs.lag(t,f=>history(f)['el'+s],cfg):rest;
      lag.applyQuaternion(sleeve.quaternion.clone().invert()).multiplyScalar(.36);
      follow(lag);
      sleeve.rotateX(-lag.y*.83);sleeve.rotateY(lag.x*.83);
    }
    if(cloth)cloth(J,t,history,cfg,u);
    // Return visual anchors only. Never write into the IK cache.
    const visual={...J,exposure:{...sample,time:t}};
    for(const [key,v] of Object.entries(J))if(v?.isVector3)visual[key]=v.clone().applyMatrix4(matrix);
    return visual;
  }
  return {pose,mixer};
}
