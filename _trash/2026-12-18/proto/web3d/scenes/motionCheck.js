//#include scenes/plasticProof.js
function capturePose417(f){
  cache.clear();
  const j=motion417.pose(hero417,f/FPS);
  const o=hero417.o, uniforms=o.chest.children[0].material.uniforms;
  return JSON.stringify([j.wrR,j.hc,o.head.parent.matrix.elements,o.sleeveL.quaternion,
    uniforms.animeHem.value,uniforms.animeForce.value]);
}
function verify417(ok,name){if(!ok)throw Error('Motion test failed: '+name);}
for(const id of ['K','C','guard0','guard1','guard2','guard3']){
  let last=-1;
  for(let frame=0;frame<450;frame++){
    const t=motion417.mixer.sample(id,frame/FPS).time;
    verify417(Number.isFinite(t)&&t>=last-1e-7,id+' timing '+frame);
    last=t;
  }
}
for(const [f,count] of [[74,3],[42,3],[254,3],[386,3]]){
  const base=capturePose417(f);
  for(let i=1;i<count;i++)verify417(capturePose417(f+i)===base,'hold '+f);
  capturePose417(412);capturePose417(0);
  verify417(capturePose417(f)===base,'seek '+f);
}
console.log('PASS 2700 timeline samples, held transforms, uniforms and random seeks');
for(const route of routes417){
  let samples=0,error=0,armError=0;
  for(let f=0;f<450;f++){
    const t=f/FPS;
    if(t<route.start||t>route.end||gaitWeight417(t,route)<.999999)continue;
    cache.clear();
    const j=motion417.pose(hero417,t);
    for(const [s,side] of [['R',-1],['L',1]]){
      const step=step417(t,route,side);
      if(step.u<gait417[route.kind].stance){
        error=Math.max(error,j['an'+s].distanceTo(step.point));samples++;
      }
      armError=Math.max(armError,Math.abs(j['sh'+s].distanceTo(j['el'+s])-DIM.ua),
        Math.abs(j['el'+s].distanceTo(j['wr'+s])-DIM.fa));
    }
  }
  console.log('Gait',route.kind,'contacts',samples,'ankle error',error,'arm error',armError);
  verify417(samples>0&&error<.0001&&armError<.0001,'arm lengths and planted ankles');
}
for(const route of routes417){
  const f=Math.round((route.start+.26)*FPS);
  const a=capturePose417(f);
  verify417(a!==capturePose417(f+1),'continuous gait '+f);
  capturePose417(441);
  verify417(a===capturePose417(f),'gait seek '+f);
}
console.log('PASS continuous gait, repeatability and planted feet');
