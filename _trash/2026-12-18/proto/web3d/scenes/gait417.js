// Full-body tracking shots. Running and walking use the same rig and timing as the film.
globalThis.motionPreview=true;
//#include scenes/plastic417.js
const studyWalk={kind:'walk',start:0,end:3.36,x:-2.1,speed:1.12};
const studyRun={kind:'run',start:3.36,end:6.1,x:-3.3,speed:2.88};
routes417.splice(0,routes417.length,studyWalk,studyRun);
for(const {root} of team)root.visible=false;
KEYS.K=[[0,at(0)],[7,at(0)]];
hero417.o.face.visible=true;
vfx417(0,-1,V3(),0,false);atmosphere417(0,-1,V3());
AnimeMotionConfig.actors.K.contacts=[];
window.renderFrame=time=>{
  cache.clear();
  const run=time>=studyRun.start;
  const J=motion417.pose(hero417,time);
  face417(hero417.o.face,run?'run':'idle');
  const x=J.hip.x;
  const angle=globalThis.bodyStudy?(run?.11+1.19*ease(time,4.33,6.1):1.32-1.23*ease(time,.2,2.53)):run?.12+.52*ease(time,4.5,6.1):.61-.56*ease(time,0,2.4);
  const cameraPos=V3(x+4*Math.sin(angle),-3.5*Math.cos(angle),1.06);
  look(cameraPos,V3(x+(run?.23:.05),0,run?.94:1.02),27);
  air417(time);grade417(time,0);
};
window.DUR=6.1;
