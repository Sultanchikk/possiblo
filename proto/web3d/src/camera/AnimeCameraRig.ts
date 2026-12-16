// The page builder supplies THREE. The type import disappears when Node strips types.
import type {PerspectiveCamera,Vector3} from 'three';
type Shot417 = 'EXTREME_CLOSEUP_EYES'|'HAND_INSERT'|'OVER_SHOULDER'|'WIDE_ESTABLISHING'|'LOW_ANGLE_HERO'|'TOP_DOWN_TACTICAL'|'EXTREME_CLOSEUP'|'DYNAMIC_ACTION_3Q';
type Hit417 = {time:number, direction:Vector3, trauma:number, hold:number};
type CameraSettings417 = {
  baseFov:number, anticipationFov:number, whipFovMax:number, shakeFrequency:number,
  shakeDistance:number, shakeDecay:number, rollMax:number, lagStiffness:number,
  overshootAmount:number, fovFrequency:number, fovDamping:number, punchIn:number,
  lagLimit:number, followGain:number, whipHold:number
};
export class AnimeCameraRig {
  camera:PerspectiveCamera;
  config:CameraSettings417;
  preset:Shot417='DYNAMIC_ACTION_3Q';
  cutTime=0;
  hits:Hit417[]=[];
  constructor(camera:PerspectiveCamera,config:CameraSettings417){
    this.camera=camera;
    this.config=config;
  }
  cutToPreset(name:Shot417,time:number){
    this.preset=name;
    this.cutTime=time;
  }
  hitStop(time:number,direction:Vector3,trauma:number,holdSeconds:number){
    this.hits=this.hits.filter(h=>h.time!==time);
    this.hits.push({time,direction:direction.clone().normalize(),trauma:Math.max(0,Math.min(1,trauma)),hold:holdSeconds});
    this.hits.sort((a,b)=>a.time-b.time);
  }
  // A finite replay window makes seeks and reverse-order shutter samples deterministic.
  follow(time:number,target:(t:number)=>Vector3){
    const c=this.config, k=c.lagStiffness;
    const damping=2*Math.sqrt(k)*Math.max(.35,1-c.overshootAmount);
    const start=Math.max(this.cutTime,time-.8);
    const pos=target(start).clone(),vel=pos.clone().setScalar(0);
    const steps=Math.max(1,Math.ceil((time-start)*240)),dt=(time-start)/steps;
    for(let i=1;i<=steps;i++){
      const t=start+i*dt;
      if(this.hits.some(h=>t>=h.time&&t<h.time+h.hold))continue;
      const delta=target(t).clone().sub(pos);
      vel.addScaledVector(delta,k*dt).multiplyScalar(1/(1+damping*dt));
      pos.addScaledVector(vel,dt);
    }
    return pos.sub(target(time)).clampLength(0,c.lagLimit);
  }
  apply(time:number,eye:Vector3,focus:Vector3,roll:number,target:(t:number)=>Vector3,
        anticipation=0,dash=-Infinity){
    const c=this.config,cam=this.camera;
    const h=this.hits.findLast(e=>e.time<=time+1e-7&&e.time>=this.cutTime);
    const age=h?Math.max(0,time-h.time):Infinity;
    const locked=h&&age<h.hold-1e-7;
    const releaseAge=h?age-h.hold:Infinity;
    const kick=Math.min(releaseAge,time-dash);
    let fov=c.baseFov+(c.anticipationFov-c.baseFov)*anticipation;
    if(locked) fov=c.baseFov-c.punchIn*(.55+.45*Math.sin(Math.PI*age/h.hold));
    else if(kick>=0&&kick<.6){
      const w=c.fovFrequency*2*Math.PI;
      const u=Math.max(0,kick-c.whipHold);
      const impulse=Math.exp(-u*c.fovDamping)*Math.cos(w*u);
      fov+=(c.whipFovMax-c.baseFov)*impulse*(kick===releaseAge&&h?h.trauma:1);
    }
    const center=focus.clone(),origin=eye.clone();
    if(this.preset==='DYNAMIC_ACTION_3Q'||this.preset==='LOW_ANGLE_HERO'){
      const offset=this.follow(locked?h.time:time,target).multiplyScalar(c.followGain);
      center.add(offset);origin.add(offset);
    }
    if(h&&releaseAge>=0&&releaseAge<.45){
      const trauma=h.trauma*Math.exp(-c.shakeDecay*releaseAge);
      const phase=2*Math.PI*c.shakeFrequency*releaseAge;
      const shake=trauma**2*Math.cos(phase);
      origin.addScaledVector(h.direction,c.shakeDistance*shake);
      roll+=c.rollMax*trauma**2*Math.sin(phase+.6)*(h.direction.x<0?-1:1);
    }
    cam.position.copy(origin);
    cam.up.set(0,0,1);
    cam.lookAt(center);
    cam.rotateZ(roll);
    cam.fov=Math.min(c.whipFovMax,Math.max(8,fov));
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
}
