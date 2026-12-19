// Court film camera direction: a camera that moves like an operator, not a locked wide.
// C.shot.frame(targets, opts) -> {x, y, zoom}: frames one or more actors (or points) so they fill the shot.
//   targets: Actor (uses its joints after draw) or {x, y, h} boxes (x centre, y feet, h height in px) or [x, y] points.
//   opts: {pad: 1.25 (breathing room), size: 'full'|'medium'|'close'|'face' (how much of the body), bias: [-.5..5] (look room
//          toward dir), dir: 1|-1, min: .25, max: 5 (zoom clamp)}
// C.shot.rig(stage, plan) -> {update(t)}: plan(t) returns the wanted framing {x, y, zoom, rot?} for time t; the rig follows it
//   with a damped spring (no linear moves: it eases in, overshoots a touch, settles), adds handheld drift and impact shakes.
//   rig.hit(t0, strength) registers an impact shake; rig.cut(t0) makes the camera jump (a hard cut) at t0 instead of travelling.
//   The spring is re-simulated from the last cut at a fixed step, so any frame renders the same in any order (deterministic).
(function(){
const C=Court,{min,max,abs,sin,cos,exp,PI}=Math
const box=(a)=>{
 if(Array.isArray(a))return {x0:a[0]-1,x1:a[0]+1,y0:a[1]-1,y1:a[1]+1}
 if(a&&a.joints){const j=a.joints,h=a.spec.h*(a.scale||1),r=j.r,xs=[j.hc[0],j.wN[0],j.wF[0],j.fN[0],j.fF[0]].map(v=>v+a.x)
  return {x0:min(...xs)-r,x1:max(...xs)+r,y0:a.y+j.hc[1]-r*1.15,y1:a.y+max(j.fN[1],j.fF[1]),h,head:[a.x+j.hc[0],a.y+j.hc[1]]}}
 return {x0:a.x-a.h*.22,x1:a.x+a.h*.22,y0:a.y-a.h,y1:a.y,h:a.h,head:[a.x,a.y-a.h*.88]}}
const SIZE={full:1,medium:.62,close:.38,face:.2}  // fraction of the body height (from the head down) kept in frame
C.shot={
 frame(targets,{pad=1.25,size='full',bias=0,dir=1,min:zmin=.25,max:zmax=5}={}){
  const T=(Array.isArray(targets)&&!Array.isArray(targets[0])&&typeof targets[0]!=='number')?targets:[targets]
  const bs=T.map(box),k=SIZE[size]??size
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
  for(const b of bs){x0=min(x0,b.x0);x1=max(x1,b.x1);y0=min(y0,b.y0);const yb=b.h?b.y0+(b.y1-b.y0)*k:b.y1;y1=max(y1,yb)}
  const w=max(1,x1-x0),h=max(1,y1-y0),zoom=C.clamp(min(C.W/(w*pad),C.H/(h*pad)),zmin,zmax)
  // the head sits on the upper third; look room toward where the action goes
  const cx=(x0+x1)/2+bias*dir*C.W/zoom*.12,cy=C.mix(y0,y1,.5)+h*(k<1?.06:0)
  return {x:cx,y:cy,zoom}},
 rig(stage,plan,{stiff=9,damp=.8,drift=1}={}){
  const hits=[],cuts=[0]
  const sim=(t)=>{const t0=max(...cuts.filter(c=>c<=t+1e-6)),dt=1/120
   let s=plan(t0),v={x:0,y:0,zoom:0,rot:0};s={x:s.x,y:s.y,zoom:s.zoom,rot:s.rot||0}
   const w=stiff,z=damp
   for(let u=t0;u<t-1e-9;u+=dt){const g=plan(u+dt),h=min(dt,t-u)
    for(const k of ['x','y','rot']){const target=g[k]||0;const a=w*w*(target-s[k])-2*z*w*v[k];v[k]+=a*h;s[k]+=v[k]*h}
    // zoom springs in log space so a push-in feels even at any scale
    const lz=Math.log(s.zoom),lt=Math.log(g.zoom),az=w*w*(lt-lz)-2*z*w*v.zoom;v.zoom+=az*h;s.zoom=exp(lz+v.zoom*h)}
   return s}
  const api={
   hit(t0,k=1){hits.push([t0,k]);return api},
   cut(t0){cuts.push(t0);return api},
   update(t){const s=sim(t),cam=stage.cam
    // handheld drift: slow, small, always on
    const dx=C.noise(t*.35+3)*14*drift/s.zoom,dy=C.noise(t*.3+9)*9*drift/s.zoom,dr=C.noise(t*.25+5)*.004*drift
    // impact shakes: a sharp kick that decays fast
    let sh=0,sr=0;for(const [t0,k] of hits){const a=t-t0;if(a<0||a>.6)continue;const e=exp(-a*9)*k;sh+=e*sin(a*70+t0)*26;sr+=e*sin(a*55+t0*3)*.012}
    Object.assign(cam,{x:s.x+dx+sh/s.zoom,y:s.y+dy+sh*.6/s.zoom,zoom:s.zoom*(1+sh*.0012),rot:s.rot+dr+sr})
    return cam}}
  return api}}
})()
