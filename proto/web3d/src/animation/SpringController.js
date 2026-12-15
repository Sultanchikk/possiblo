// Reconstruct a damped relative lag from parent trajectories. No state carried between renders.
class SpringController {
  constructor(fps){this.fps=fps;}
  lag(time,parent,cfg){
    const dt=1/this.fps;
    const n=Math.min(32,Math.floor(time*this.fps+1e-6));
    let prev=parent(time-n*dt).clone();
    const delta=prev.clone().setScalar(0), velocity=delta.clone();
    const k=Math.max(0,cfg.springStiffness), damping=Math.max(0,cfg.springDamping);
    const steps=Math.max(3,Math.ceil(dt*Math.sqrt(k)*3)), h=dt/steps;
    for(let i=n-1;i>=0;i--){
      const now=parent(time-i*dt);
      delta.addScaledVector(prev.sub(now),cfg.springGain);
      for(let j=0;j<steps;j++){
        velocity.addScaledVector(delta,-k*h).multiplyScalar(Math.exp(-damping*h));
        delta.addScaledVector(velocity,h);
      }
      prev.copy(now);
    }
    return delta.clampLength(0,cfg.springLimit);
  }
  // Attach a loose accessory to a keyed parent. Preserve its authored rest orientation.
  attach(child,axis,length){
    const rest=child.quaternion.clone(), unit=axis.clone().normalize();
    return lag=>{
      const aim=unit.clone().multiplyScalar(length).add(lag).normalize();
      child.quaternion.setFromUnitVectors(unit,aim).multiply(rest);
    };
  }
}
