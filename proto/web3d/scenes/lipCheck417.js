//#include scenes/lab417.js
//#include src/animation/AnimeLipSyncController.js
// Lip-sync shapes on the 417 portrait: t=0 CLOSED, 1 HALF_OPEN, 2 OPEN_WIDE, 3 EMOTION_ALT (src/animation/AnimeLipSyncController.js).
window.renderFrame=t=>{
  cache.clear();
  const J=poseChar(lead417,.32);
  poseChar(foe417,0);
  const st=['CLOSED','HALF_OPEN','OPEN_WIDE','alt'][Math.min(3,Math.round(t))];
  face417(lead417.o.face,{state:'idle',open:1,mouth:st==='alt'?LIP_417.alt.default:LIP_417[st]});
  look(J.hc.clone().add(ap(J.Mh,1.05,.355,0)),J.hc.clone().add(V3(0,0,-.033)),37);
  finish417(0,0);
};
