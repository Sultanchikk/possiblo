//#include scenes/lab417.js
// Portrait check at t=0 (rest) and t=1 (focused).
window.renderFrame=t=>{
  cache.clear();
  const J=poseChar(lead417,.32);
  poseChar(foe417,0);
  face417(lead417.o.face,t<.5?'idle':'punch');
  const target=J.hc.clone().add(V3(0,0,-.033));
  look(J.hc.clone().add(ap(J.Mh,1.05,t<.5?.355:.56,0)),target,37);
  finish417(0,0);
};
