//#include scenes/lab417.js
//#include src/animation/FaceActing417.js
// FaceActing417 check on the 417 portrait. t 0.95-1.3: blend 'normal, level, dash' -> 'rage, frown, zigzag' (anticipation, twos, overshoot);
// t = 2, 3, 4 ...: the shot-table faces below, one per second (snapped).
const FC_FACES=['happy, level, smile','normal, sad, dash','normal, raised, o','normal, frown, grim','normal, raised, dash','rage, frown, shout','closed, level, dash'];
const FC_SYNC={fps:30,duration:2+FC_FACES.length,shots:[{id:'a',t0:0,t1:9,cast:[{who:'k',face:'normal, level, dash'}]}],sentences:[],words:[],rms:{}};
const FC=new FaceActing417(FC_SYNC,'k',{});
FC.add(1,'rage, frown, zigzag');
FC_FACES.forEach((f,i)=>FC.add(2+i,f,true));
window.renderFrame=t=>{
  cache.clear();
  const J=poseChar(lead417,.32);
  poseChar(foe417,0);
  face417(lead417.o.face,FC.sample(t));
  look(J.hc.clone().add(ap(J.Mh,1.05,.355,0)),J.hc.clone().add(V3(0,0,-.033)),37);
  finish417(0,0);
};
