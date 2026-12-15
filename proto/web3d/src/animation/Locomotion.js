//#include src/animation/BodyContacts.js
// Continuous locomotion in the film's Z-up, +X-forward coordinate system.
// A stance foot stays on one world-space mark until toe-off.
const gait417={
  run:{period:.456,stance:.345,arm:.85,twist:.256,lift:.315,lag:.36},
  walk:{period:.84,stance:.585,arm:.349,twist:.138,lift:.083,lag:.29}
};
const routes417=[
  {kind:'run',start:0,end:1.024,x:-4.38,speed:2.695,fadeIn:0,fadeOut:.128},
  {kind:'walk',start:10.24,end:11.61,x:.88,speed:1.44/1.37,fadeIn:.165,fadeOut:.175},
  {kind:'walk',start:13.65,end:14.7,x:2.91,speed:.93/1.05,fadeIn:.16,fadeOut:.195}
];
function gaitWeight417(t,r){
  return (r.fadeIn?ease(t,r.start,r.start+r.fadeIn):1)*
    (r.fadeOut?1-ease(t,r.end-r.fadeOut,r.end):1);
}
function mixRotation417(a,b,w){
  const q=new THREE.Quaternion().setFromRotationMatrix(a);
  q.slerp(new THREE.Quaternion().setFromRotationMatrix(b),w);
  return new THREE.Matrix4().makeRotationFromQuaternion(q);
}
function step417(t,route,side){
  const {kind,start,speed,x}=route, run=kind==='run';
  const {period,stance,lift}=gait417[kind], stride=speed*period;
  const cycles=(t-start)/period+(side<0?.5:0);
  const u=cycles-Math.floor(cycles), swing=clamp((u-stance)/(1-stance),0,1);
  const mark=x+speed*(t-start-u*period)+stride*stance*.48;
  const drive=ss(swing), arch=Math.sin(Math.PI*swing);
  const pickup=run?.146:.034;
  const forward=mark+drive*stride-pickup*Math.sin(2*Math.PI*swing);
  const height=lift*arch*(1+(run?.36:.19)*Math.cos(Math.PI*swing));
  const roll=(run?1.05:.54)*Math.sin(Math.PI*clamp(swing/.8,0,1))-
    (run?.18:.21)*Math.sin(Math.PI*clamp((swing-.72)/.28,0,1));
  const toeClearance=Math.max(0,.155*Math.sin(roll)+.074*(Math.cos(roll)-1));
  return {u,roll,point:V3(forward,side*((run?.082:.093)+.019*arch),DIM.ank+Math.max(toeClearance,height))};
}
// Blend directions instead of interpolating endpoints through the body.
function swingDirection417(from,to,weight){
  const a=from.clone().normalize(),b=to.clone().normalize();
  const q=new THREE.Quaternion().setFromUnitVectors(a,b);
  return a.applyQuaternion(new THREE.Quaternion().slerp(q,weight));
}
function locomotion417(base,t,route){
  const w=route?gaitWeight417(t,route):0;
  const run=route?.kind==='run', cfg=gait417[route?.kind||'walk'];
  const phase=route?2*Math.PI*(t-route.start)/cfg.period:0;
  const body=AnimeMotionConfig.body,active=body.enabled,anchors={};
  const J={...base,p:{...base.p},gaitWeight:w};
  const swing=Math.cos(phase+.19), bounce=Math.cos(2*phase-(run?1.99:.84));
  const yaw=cfg.twist*(active?Math.cos(phase+.19-body.shoulderLag):swing), lean=run?.37+.047*bounce:.053+.012*bounce;
  const dodge=globalThis.rushLean417?.(t)??0;
  const roll=(run?.066:.042)*Math.sin(phase-.22)+.65*dodge;
  if(w>0){
    const height=run?.821-.062*bounce:.885-.017*bounce;
    const load=Math.cos(phase-Math.PI*cfg.stance);
    const lateral=(active?(run?body.runShift:body.walkShift)*load:(run?.018:.031)*Math.sin(phase+.13))-.18*dodge;
    const push=active?body.drive*(run?1:.45)*Math.sin(2*phase-2*Math.PI*cfg.stance):0;
    J.hip=base.hip.clone().lerp(V3(route.x+route.speed*(t-route.start)+push,lateral,height-.095*dodge),w);
    J.Mp=mixRotation417(base.Mp,mul(Rz(active?-cfg.twist*swing*.68:-yaw*.53),Rx(-roll*.6)),w);
    J.Mc=mixRotation417(base.Mc,mul(Rz(yaw),Ry(lean),Rx(roll+(active?.056*load:0))),w);
    J.Mh=mixRotation417(base.Mh,mul(Rz(.14*yaw),Ry((run?.077:.016)+.018*Math.sin(2*phase-(active?body.headLag:0))),Rx(-.28*roll)),w);
    J.neck=J.hip.clone().add(ap(J.Mc,0,0,DIM.torso+.003*Math.sin(4*t)));
    J.hc=J.neck.clone().add(ap(J.Mc,.015,0,DIM.neck)).add(ap(J.Mh,0,0,R_HEAD*.93));
  }
  for(const [s,side] of [['L',1],['R',-1]]){
    if(w>0){
      const foot=step417(t,route,side);
      const hip=J.hip.clone().add(ap(J.Mp,0,side*DIM.hipW,-.05));
      const ankle=base['an'+s].clone().lerp(foot.point,w);
      anchors['foot'+s]=ankle;
      const [knee,solved]=ik(hip,ankle,DIM.th,DIM.sh,V3(1,side*.1,.08));
      J['hj'+s]=hip;J['kn'+s]=knee;J['an'+s]=solved;J['footRoll'+s]=w*foot.roll;
    }
    // A loose arm also hangs under gravity between actions. Preserve aimed hands.
    const rest=(1-ease(base.p[s+'H'][2],.72,.93))*(1-ease(Math.abs(base.p.lean),.13,.43));
    const free=Math.max(rest,w);
    if(free<1e-6)continue;
    const a=phase-(active?body.shoulderLag:0)+(side<0?Math.PI:0);
    const back=Math.cos(a), driven=w*cfg.arm;
    const shoulder=J.neck.clone().add(ap(J.Mc,-.026*w*Math.cos(a+.28),side*.174,
        -.065+.017*w*Math.cos(a+.47)+.003*Math.sin(4*t)));
    const sh=base['sh'+s].clone().lerp(shoulder,free);
    const upper=(active?w*(run?.18:.09)*Math.sin(2*a-.37):0)-.115-(run?.53:.01)*w-driven*back+.026*Math.sin(4.2*t+side);
    const fore=(active?w*(run?.27:.16)*Math.sin(a-.72):0)+.169+(run?.782:.04)*w-driven*Math.cos(a-cfg.lag)*(run?.89:1.13);
    const spread=.135+(active?.085*w*Math.sin(a-.25):0)+.045*w*back;
    const upperAxis=V3(Math.sin(upper),side*spread,-Math.cos(upper));
    const foreAxis=V3(Math.sin(fore),-side*(.018+w*(run?.12:.028)*(1-back)*.5),-Math.cos(fore));
    const el=sh.clone().addScaledVector(swingDirection417(base['el'+s].clone().sub(base['sh'+s]),upperAxis,free),DIM.ua);
    const wr=el.clone().addScaledVector(swingDirection417(base['wr'+s].clone().sub(base['el'+s]),foreAxis,free),DIM.fa);
    J['sh'+s]=sh;J['el'+s]=el;J['wr'+s]=wr;
    J.p['wf'+s]=lerp(base.p['wf'+s],-.065-.115*w*Math.sin(a-.54),free);
    J.p['pr'+s]=lerp(base.p['pr'+s],.12+.17*w*Math.cos(a-.48),free);
    J.p['c'+s]=lerp(base.p['c'+s],.29+(run?.42:.05)*w+.04*Math.sin(a-.4),free);
  }
  const interaction=active&&route?.contacts?.(t,J);
  if(active&&(w>0||interaction))return bodyContacts417(J,{...anchors,...interaction},body);
  return J;
}
