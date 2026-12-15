//#include scenes/gait417.js
window.renderFrame=time=>{
  cache.clear();
  const run=time>=studyRun.start;
  const J=motion417.pose(hero417,time);
  face417(hero417.o.face,run?'run':'idle');
  const x=J.hip.x;
  const angle=run?-.94+1.65*ease(time,3.38,6.09):1.02-.75*ease(time,.1,3.36);
  const d=run?3.16:2.96;
  const cameraPos=V3(x+d*Math.sin(angle),-d*Math.cos(angle),run?1.19:1.25);
  look(cameraPos,V3(x+(run?.158:.027),0,run?.945:1.01),run?26:29-5*ease(time,1.55,3.31));
  air417(time);grade417(time,0);
};
