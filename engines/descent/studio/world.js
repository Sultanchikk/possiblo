// Collision world for studio scenes: every solid of a set, every character proxy, the camera.
// Y up, metres. Solids are oriented boxes (OBB) and vertical cylinders; all queries are signed distances.
//
// Rules this module enforces (CLAUDE.md rule 5):
//  * authoring:  world.checkPath() reports every key or path sample that enters a solid
//                (KEY_INTO_SOLID) and world.detour() bends the path around it;
//  * every frame: limb targets are pushed out of solids before IK (world.pushOut),
//                 the body root is pushed out sideways (world.pushRoot), feet stay on the floor;
//  * camera:     world.clampCamera() keeps the lens out of solids and in front of walls
//                (never behind a wall looking through it);
//  * QA:         world.audit() measures residual penetration of all proxies; > tol is a failure.
// Intentional contact: world.allow(a,b) for a beat (e.g. hand on a table top: pushOut keeps it ON the surface).
import * as T from 'three'
const tmp=new T.Vector3(),tmp2=new T.Vector3(),inv=new T.Quaternion()
export class World{
 solids=[];log=[];allowed=new Set()
 // kind: wall | floor | ceiling | prop | furniture | glass. blocksCamera: walls/ceilings by default.
 addBox(id,center,size,o={}){
  const s={id,type:'box',c:center.clone(),h:size.clone().multiplyScalar(.5),q:(o.quat||new T.Quaternion()).clone(),kind:o.kind||'prop',
   blocksCamera:o.blocksCamera??['wall','ceiling','floor'].includes(o.kind),mesh:o.mesh||null,dynamic:!!o.dynamic}
  s.qi=s.q.clone().invert();this.solids.push(s);return s
 }
 addCylinder(id,center,radius,height,o={}){
  const s={id,type:'cyl',c:center.clone(),r:radius,hh:height/2,kind:o.kind||'prop',blocksCamera:!!o.blocksCamera,mesh:o.mesh||null,dynamic:!!o.dynamic}
  this.solids.push(s);return s
 }
 // Oriented box from a mesh's geometry bounds and its current world matrix.
 addMesh(mesh,o={}){
  mesh.updateWorldMatrix(true,false);const g=mesh.geometry;if(!g.boundingBox)g.computeBoundingBox()
  const bb=g.boundingBox,pos=new T.Vector3(),q=new T.Quaternion(),sc=new T.Vector3()
  mesh.matrixWorld.decompose(pos,q,sc)
  const size=bb.getSize(new T.Vector3()).multiply(sc).max(new T.Vector3(.002,.002,.002)),c=bb.getCenter(new T.Vector3()).applyMatrix4(mesh.matrixWorld)
  return this.addBox(o.id||mesh.name||'mesh'+this.solids.length,c,size,{...o,quat:q,mesh})
 }
 // Re-read a dynamic solid from its mesh (call when a prop moves).
 sync(s){if(!s.mesh)return;const p=this.solids.indexOf(s);this.solids.splice(p,1);const n=this.addMesh(s.mesh,{id:s.id,kind:s.kind,dynamic:true,blocksCamera:s.blocksCamera});this.solids.splice(p,0,this.solids.pop());return n}
 allow(a,b){this.allowed.add(a+'|'+b)}
 disallow(a,b){this.allowed.delete(a+'|'+b)}
 isAllowed(part,s){return this.allowed.has(part+'|'+s.id)||this.allowed.has(part+'|'+s.kind)||this.allowed.has('*|'+s.id)}
 // signed distance from p to solid s, with outward gradient in n
 dist(s,p,n){
  if(s.type==='box'){
   tmp.copy(p).sub(s.c).applyQuaternion(s.qi)
   const q=tmp2.set(Math.abs(tmp.x)-s.h.x,Math.abs(tmp.y)-s.h.y,Math.abs(tmp.z)-s.h.z)
   const out=Math.hypot(Math.max(q.x,0),Math.max(q.y,0),Math.max(q.z,0)),inside=Math.min(Math.max(q.x,q.y,q.z),0),d=out+inside
   if(n){
    if(out>0)n.set(Math.max(q.x,0)*Math.sign(tmp.x),Math.max(q.y,0)*Math.sign(tmp.y),Math.max(q.z,0)*Math.sign(tmp.z))
    else{const m=Math.max(q.x,q.y,q.z);n.set(m===q.x?Math.sign(tmp.x)||1:0,m===q.y&&m!==q.x?Math.sign(tmp.y)||1:0,m===q.z&&m!==q.x&&m!==q.y?Math.sign(tmp.z)||1:0)}
    n.normalize().applyQuaternion(s.q)
   }
   return d
  }
  const dx=p.x-s.c.x,dz=p.z-s.c.z,rr=Math.hypot(dx,dz),dr=rr-s.r,dy=Math.abs(p.y-s.c.y)-s.hh
  const d=Math.min(Math.max(dr,dy),0)+Math.hypot(Math.max(dr,0),Math.max(dy,0))
  if(n){if(dr>dy)n.set(dx/(rr||1),0,dz/(rr||1));else n.set(0,Math.sign(p.y-s.c.y),0)}
  return d
 }
 // nearest solid to a sphere (p,r); returns {s,d,n} with d = gap (negative = penetration)
 probe(p,r=0,filter){let best=null;const n=new T.Vector3()
  for(const s of this.solids){if(filter&&!filter(s))continue;const d=this.dist(s,p,n)-r;if(!best||d<best.d)best={s,d,n:n.clone()}}
  return best}
 // Move a sphere out of every solid (contact = it rests on the surface). Iterative, order independent.
 pushOut(p,r,part='',filter){
  const out=p.clone(),n=new T.Vector3();let moved=0
  for(let it=0;it<6;it++){let worst=0,wn=null
   for(const s of this.solids){if(filter&&!filter(s))continue;if(part&&this.isAllowed(part,s))continue
    const d=this.dist(s,out,n)-r;if(d<worst){worst=d;wn=n.clone()}}
   if(!wn)break;out.addScaledVector(wn,-worst+1e-4);moved+=-worst}
  return {p:out,moved}
 }
 // Body root: push horizontally only (a character is shoved along the floor, never lifted into the ceiling).
 pushRoot(root,proxies,o={}){
  const shift=new T.Vector3(),n=new T.Vector3()
  for(let it=0;it<5;it++){let worst=0,wn=null
   for(const pr of proxies){const p=tmp2.copy(pr.p).add(shift)
    for(const s of this.solids){if(s.kind==='floor'||this.isAllowed(pr.name,s))continue
     const d=this.dist(s,p,n)-pr.r;if(d<worst){n.y=0;if(n.lengthSq()<1e-8)continue;n.normalize();worst=d;wn=n.clone()}}}
   if(!wn)break;shift.addScaledVector(wn,-worst+1e-4)}
  return shift
 }
 // Sphere-trace a segment; first hit fraction or null.
 trace(a,b,r=0,filter){
  const dir=new T.Vector3().copy(b).sub(a),len=dir.length();if(len<1e-9)return null;dir.divideScalar(len)
  let t=0;const p=new T.Vector3()
  for(let i=0;i<200&&t<len;i++){p.copy(a).addScaledVector(dir,t)
   const h=this.probe(p,r,filter);if(!h)return null
   if(h.d<.002)return {f:t/len,s:h.s,p:p.clone()}
   t+=Math.max(h.d,.004)}
  return null
 }
 // Camera: stays out of solids and characters, and never behind a wall looking through it.
 // If the line to the subject is blocked, the camera first swings around the subject (same distance and
 // height, up to 90 deg) to find a free view; only if none is free it moves in front of the obstacle.
 clampCamera(pos,target,o={}){
  const r=o.radius??.12,blocks=s=>s.blocksCamera&&!(o.ignore||[]).includes(s.id),avoid=o.avoid||[]
  let p=pos.clone(),note=null
  const blocked=q=>this.trace(target,q,r*.5,blocks)
  let hit=blocked(p)
  if(hit){const off=pos.clone().sub(target)
   for(const a of [.2,-.2,.4,-.4,.6,-.6,.85,-.85,1.1,-1.1,1.4,-1.4]){const q=off.clone().applyAxisAngle(new T.Vector3(0,1,0),a).add(target)
    if(!blocked(q)&&(this.probe(q,r,blocks)?.d??1)>0){p=q;note='CAM_SWING '+hit.s.id+' '+a;hit=null;break}}
   if(hit){p.copy(target).lerp(pos,Math.max(0,hit.f-.03));note='CAM_PULLED_IN '+hit.s.id}}
  const pushed=this.pushOut(p,r,'camera',o.all?null:blocks)
  if(pushed.moved>1e-4){p.copy(pushed.p);note=(note?note+'; ':'')+'CAM_IN_SOLID'}
  // characters: keep the lens outside their proxies (+ margin)
  for(let it=0;it<3;it++)for(const a of avoid){const d=p.distanceTo(a.p)-(a.r+(o.margin??.12));if(d<0){p.add(p.clone().sub(a.p).setLength(-d+1e-3));note=(note?note+'; ':'')+'CAM_IN_BODY '+a.name}}
  const dist=p.distanceTo(target);if(o.minDist&&dist<o.minDist)note=(note?note+'; ':'')+'CAM_TOO_CLOSE '+dist.toFixed(2)
  return {p,note}
 }
 // Authoring check: sample a root path fn(t)->Vector3 with body radius; report entries.
 checkPath(name,fn,t0,t1,o={}){
  const r=o.radius??.24,hz=o.hz??30,bad=[];let open=null
  for(let i=0;i<=Math.round((t1-t0)*hz);i++){const t=t0+i/hz,p=fn(t).clone();p.y+=o.height??.9
   const h=this.probe(p,r,s=>s.kind!=='floor'&&!this.isAllowed(name,s))
   if(!this.clearAt(name,fn(t).clone())&&h&&h.d<.2){if(!open)open={t0:t,s:h.s.id,depth:0};open.t1=t;open.depth=Math.max(open.depth,-h.d)}
   else if(open){bad.push(open);open=null}}
  if(open)bad.push(open)
  for(const b of bad){const m=`KEY_INTO_SOLID ${name} ${b.t0.toFixed(2)}-${b.t1.toFixed(2)} s into ${b.s} (${(b.depth*100).toFixed(1)} cm)`;this.log.push(m);console.warn(m)}
  return bad
 }
 // Body volume used for path planning: feet/knees, hips/hands, chest, head (heights above the floor).
 static BODY=[[.18,.24],[.55,.25],[.95,.3],[1.4,.24],[1.95,.27]]
 clearAt(name,p,extra=0){for(const [y,r] of World.BODY){const q=p.clone();q.y+=y
  const h=this.probe(q,r+extra,s=>s.kind!=='floor'&&!this.isAllowed(name,s));if(h&&h.d<0)return false}return true}
 // Returns a path function that bends around solids: a smooth sideways offset, perpendicular to the walk,
 // on the side that needs less; if no side clears within maxSide, the walk stops at the last free point.
 detour(name,fn,t0,t1,o={}){
  const hz=30,n=Math.round((t1-t0)*hz),pad=o.clearance??.05,maxSide=o.maxSide??1.5,P=[],need=[]
  for(let i=0;i<=n;i++)P.push(fn(t0+i/hz).clone())
  const side=i=>{const a=P[Math.max(0,i-2)],b=P[Math.min(n,i+2)],d=b.clone().sub(a).setY(0);if(d.lengthSq()<1e-8)return null;d.normalize();return new T.Vector3(-d.z,0,d.x)}
  let nSide=null
  for(let i=0;i<=n;i++){const sd=side(i)||nSide;nSide=sd
   if(this.clearAt(name,P[i],pad)){need.push(null);continue}
   let best=null
   if(sd)for(let k=1;k<=maxSide/.02&&!best;k++)for(const sg of [1,-1]){const q=P[i].clone().addScaledVector(sd,sg*k*.02);if(this.clearAt(name,q,pad)){best=sd.clone().multiplyScalar(sg*k*.02);break}}
   need.push(best||'stop')}
  // one side for the whole obstacle: the side with the smaller total offset wins
  const runs=[];for(let i=0;i<=n;i++){if(need[i]&&need[i]!=='stop'){const r=runs.at(-1);if(r&&r.end===i-1)r.end=i;else runs.push({start:i,end:i})}}
  const off=P.map(()=>new T.Vector3())
  for(const r of runs){let sum=0;for(let i=r.start;i<=r.end;i++)sum+=Math.sign(need[i].dot(side(i)||nSide))*need[i].length()
   const sg=sum>=0?1:-1
   for(let i=r.start;i<=r.end;i++){const sd=side(i)||nSide;let k=0;while(k<maxSide/.02&&!this.clearAt(name,P[i].clone().addScaledVector(sd,sg*k*.02),pad))k++;off[i].copy(sd).multiplyScalar(sg*k*.02)}}
  // widen (.45 s) and smooth with a raised-cosine kernel; never smaller than what is needed
  const K=14,raw=off.map(a=>a.clone()),sm=off.map((_,i)=>{const acc=new T.Vector3();let w=0
   for(let j=-K;j<=K;j++){let best=raw[Math.min(n,Math.max(0,i+j))];const c=.5+.5*Math.cos(Math.PI*j/(K+1));acc.addScaledVector(best,c);w+=c}
   const a=acc.divideScalar(w)
   // dilation: take the largest nearby need, faded by the kernel
   let big=new T.Vector3();for(let j=-K;j<=K;j++){const b=raw[Math.min(n,Math.max(0,i+j))],c=.5+.5*Math.cos(Math.PI*j/(K+1));if(b.length()*c>big.length())big=b.clone().multiplyScalar(c)}
   return a.length()>big.length()?a:big})
  for(let i=0;i<=n;i++)if(sm[i].length()<raw[i].length())sm[i].copy(raw[i])
  // stops: hold at the last free point
  let stopAt=-1;for(let i=0;i<=n;i++)if(need[i]==='stop'){stopAt=i;break}
  const res=P.map((p,i)=>p.clone().add(sm[i]))
  if(stopAt>=0){let k=stopAt;while(k>0&&!this.clearAt(name,res[k],pad))k--;for(let i=k;i<=n;i++)res[i]=res[k].clone()
   const m=`STOP ${name}: blocked at ${(t0+stopAt/hz).toFixed(2)} s, holds at ${(t0+k/hz).toFixed(2)} s`;this.log.push(m);console.warn(m)}
  const mx=Math.max(...sm.map(a=>a.length()))
  if(mx>.005){const m=`DETOUR ${name}: max ${(mx*100).toFixed(0)} cm`;this.log.push(m);console.warn(m)}
  return t=>{const f=Math.min(n,Math.max(0,(t-t0)*hz)),i=Math.floor(f),k=f-i,u=k*k*(3-2*k);return res[i].clone().lerp(res[Math.min(n,i+1)],u)}
 }
 // QA: residual penetration of named points (character proxies, props) — returns worst list.
 audit(points,tol=.005){const bad=[]
  for(const pr of points){const h=this.probe(pr.p,pr.r||0,s=>!this.isAllowed(pr.name,s));if(h&&h.d<-tol)bad.push({part:pr.name,solid:h.s.id,cm:+(-h.d*100).toFixed(1)})}
  return bad}
}
