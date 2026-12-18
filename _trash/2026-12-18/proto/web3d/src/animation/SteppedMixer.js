// Absolute-time sampler. An exposure begins at a cut, an action boundary or a contact.
class SteppedMixer {
  constructor(config,fps,tracks,contacts){
    this.config=config;this.fps=fps;this.tracks=tracks;
    this.contacts=contacts.map(t=>({time:t,frame:Math.round(t*fps)}));
  }
  settings(id,state){
    const c=this.config,actor=c.actors?.[id];
    return {...c,...c.states?.[state],...actor,...actor?.states?.[state]};
  }
  sample(id,time){
    const frame=Math.max(0,Math.floor(time*this.fps+1e-6));
    const track=this.tracks[id]||this.tracks.default;
    const [start,state]=track.findLast(([a])=>a<=frame);
    const cfg=this.settings(id,state);
    const out={state,cfg,frame,time,contact:null,age:Infinity,locked:false};
    if(!cfg.enabled)return out;
    const rate=Math.max(1,Math.round(cfg.stepRate));
    const strength=Math.max(0,cfg.intensity);
    const pre=Math.max(1,Math.round(cfg.anticipationFrames*strength));
    const recover=Math.max(1,Math.round(cfg.recoveryFrames));
    const hold=Math.min(3,Math.max(2,Math.round(cfg.hitStopFrames*strength)));
    const active=this.contacts.filter(h=>!cfg.contacts||cfg.contacts.includes(h.time));
    const last=active.findLast(h=>h.frame<=frame);
    const next=active.find(h=>h.frame>frame);
    let anchor=start;
    if(last && strength>0){
      const age=frame-last.frame;
      Object.assign(out,{contact:last.time,age,hold});
      if(age<hold)return {...out,time:last.time,locked:true};
      anchor=Math.max(anchor,last.frame+hold);
      if(age<hold+recover){
        const u=(age-hold+1)/(recover+1);
        const catchup=1-Math.pow(1-u,1+.6*strength);
        out.time=last.time+((last.frame+hold+recover)/this.fps-last.time)*catchup;
        return out;
      }
      anchor=Math.max(anchor,last.frame+hold+recover);
    }
    const sampled=frame-(frame-anchor)%rate;
    if(next && strength>0 && frame>=next.frame-pre){
      const origin=Math.max(0,next.frame-pre);
      const f=frame-(frame-origin)%rate;
      const u=(f-origin)/pre;
      // Leave a deliberate gap to the extreme key. The contact itself always wins.
      out.time=Math.min(next.time,Math.max(start/this.fps,origin/this.fps+(next.time-origin/this.fps)*Math.pow(u,Math.max(1,cfg.snapPower*strength))));
    }else out.time=rate===1?time:sampled/this.fps;
    return out;
  }
}
