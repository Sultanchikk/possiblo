// Torso-local elliptical proxy with a tapered shoulder. Positive values mean penetration.
// Hook enabled only by the headless test runner.
function torsoDepth(p){
 const u=(p.z/.90+.105)/.916
 const taper=1+.07*Math.cos(u*4.6)-.88*ss((u-.868)/.132)
 return Math.min(p.z+.084,.713-p.z,.134*(taper-Math.hypot(p.x/.134,p.y/.1936)))
}
function inspectPose(J,t,fl,fr){
 const inverse=heroZ.o.chest.quaternion.clone().invert()
 const local=p=>p.clone().sub(heroZ.o.chest.position).applyQuaternion(inverse)
 for(const [side,foot] of [['L',fl],['R',fr]]){
  const requested=V3(-1.74+(side==='L'?.108:-.108),28-xxZ-foot.x,FD.ank+foot.z)
  const actual=J['an'+side],H=heroZ.hands[side],wr=J['wr'+side],el=J['el'+side]
  let hand=-1,forearm=-1
  for(const mesh of [H.palm,...H.f.flat(),...H.th]){
   mesh.updateMatrix()
   const v=mesh.geometry.attributes.position
   for(let k=0;k<v.count;k++)hand=Math.max(hand,torsoDepth(local(V3().fromBufferAttribute(v,k).applyMatrix4(mesh.matrix))))
  }
  for(let k=0;k<=16;k++)forearm=Math.max(forearm,.032+torsoDepth(local(el.clone().lerp(wr,k/16))))
  const flex=(a,b,c)=>a.clone().sub(b).angleTo(b.clone().sub(c))*180/Math.PI
  window.results.push({t,side,error:actual.distanceTo(requested),ground:foot.z===0,world:actual.toArray(),hand,forearm,
   elbow:flex(J['sh'+side],el,wr),knee:flex(J['hj'+side],J['kn'+side],actual),reach:wr.distanceTo(J['tg'+side])})
 }
}
