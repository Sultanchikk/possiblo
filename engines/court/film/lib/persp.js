// Camera tilts that feel 3D, drawn in 2D frame by frame (user 2026-12-19: "наклоняешь камеру, чтобы казалось
// будто в 3D, но это сделано в 2D просто кадрами"). Nothing is warped: every frame the set is redrawn from its
// simple 3D layout (metres) through a pinhole camera, in the flat cel style, and the actors are drawn at the
// camera's angle with the rig's own pitch (cast/stick.js p.pitch: legs/head/face construction, top view).
//  const cam=C.persp.cam({x,y,z,pitch,yaw,f})   y up, z forward, metres; pitch>0 looks up
//  cam.project([x,y,z]) -> [sx,sy,depth] screen px from the frame centre (null behind the lens)
//  cam.clip(poly3) -> projected polygon clipped at the near plane (array of [sx,sy]) or null
//  C.persp.place(actor,cam,[x,0,z],{height:1.8}) puts a rig actor on the ground point: screen position, scale and
//    rig pitch from the angle between the lens and the actor's chest. Put actors in a depth-0 layer (screen space).
(function(){
const C=Court,{sin,cos,atan2,max,min,PI}=Math
C.persp={}
C.persp.cam=(o={})=>{const c=Object.assign({x:0,y:1.6,z:0,pitch:0,yaw:0,f:1150,near:.3},o)
 const toCam=([x,y,z])=>{let dx=x-c.x,dy=y-c.y,dz=z-c.z
  const cy=cos(-c.yaw),sy=sin(-c.yaw);[dx,dz]=[dx*cy+dz*sy,-dx*sy+dz*cy]
  const cp=cos(c.pitch),sp=sin(c.pitch);return[dx,dy*cp-dz*sp,dy*sp+dz*cp]}
 c.toCam=toCam
 c.project=p=>{const q=toCam(p);if(q[2]<c.near)return null;return[c.f*q[0]/q[2],-c.f*q[1]/q[2],q[2]]}
 c.clip=poly=>{const qs=poly.map(toCam),out=[]
  for(let i=0;i<qs.length;i++){const a=qs[i],b=qs[(i+1)%qs.length],ina=a[2]>=c.near,inb=b[2]>=c.near
   if(ina)out.push(a);if(ina!==inb){const u=(c.near-a[2])/(b[2]-a[2]);out.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,c.near])}}
  if(out.length<3)return null;return out.map(q=>[c.f*q[0]/q[2],-c.f*q[1]/q[2]])}
 return c}
C.persp.place=(actor,cam,[x,y,z],{height=1.8}={})=>{const feet=cam.project([x,y,z]),head=cam.project([x,y+height,z])
 if(!feet||!head)return false
 const q=cam.toCam([x,y+height*.55,z]),dist=Math.hypot(q[0],q[2])
 // angle of the line of sight to the chest, relative to horizontal in the world: below the chest -> looking up
 const ang=atan2(y+height*.55-cam.y,Math.hypot(x-cam.x,z-cam.z))
 // looking up reads strongly early (ang/.75); looking down reaches the top view only near straight down
 const pitch=ang>0?min(1,ang/.75):max(-1,ang/(PI/2*.92))
 actor.scale=cam.f*height/dist/actor.spec.h
 actor.set(feet[0],feet[1],Object.assign({},actor.pose,{pitch}))
 return pitch}
// An actor for crane shots: two rigs of the same person, the pitched side drawing and the top view, cross-faded
// over pitch -.8 .. -.95 so a camera rising overhead never pops. Use like an actor: a.place(cam,[x,0,z]); a.draw(t)
C.persp.actor=(layer,make,pose)=>{const A=make(layer).set(0,0,pose),T=make(layer).set(0,0,pose)
 const api={side:A,top:T,pose,
  place(cam,pos,o){const pt=C.persp.place(A,cam,pos,o);if(pt===false){A.root.visible=T.root.visible=false;return api}
   C.persp.place(T,cam,pos,o)
   // the top view turns with the camera: world +x on screen at the actor's feet
   {const a=cam.project(pos),b=cam.project([pos[0]+1,pos[1],pos[2]]);if(a&&b)T.root.rotation=Math.atan2(b[1]-a[1],b[0]-a[0])}
   const k=max(0,min(1,(-pt-.8)/.15)),e=k*k*(3-2*k)
   A.root.alpha=1-e;T.root.alpha=e;A.root.visible=e<1;T.root.visible=e>0
   A.pose=Object.assign({},A.pose,{pitch:max(-.9,A.pose.pitch)});T.pose=Object.assign({},T.pose,{pitch:-1})
   return api},
  draw(t){if(A.root.visible)A.draw(t);if(T.root.visible)T.draw(t);return api}}
 return api}
})()
