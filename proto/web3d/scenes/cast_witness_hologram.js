// Paired cast study: witness_hologram (five builds) next to Kirito; 4-6 close: snap-on glitch, point, settle; 7-9 the row of five pointing at him.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include characters/c03kit.js
//#include characters/kirito_office_torn.js
//#include characters/witness_hologram.js
//#include scenes/lib/c03_caststudy.js
castStudy({id:'witness_hologram',height:1.2,face:V3(.0,.55,1.25),faceDir:V3(1.3,0,.05),make:()=>(CAND=[0,1,2,3,4].map(i=>witnessHologram417(i))),place:(t,ph)=>{
  const k=rig('K',t),tgt=k.hc.clone().add(V3(0,0,-.3));
  CAND.forEach((w,i)=>{const row=t>=7;const pos=row?V3(1.2+i*.05,-1.6+i*.75,.6):V3(0,.55,.6);const on=row||i===(ph%5)?1:0;
    const u=t<4?1:t<5?0:t<6?ezC(t,5,5.07):1;w.update(t,{pos,face:row?k.hc:V3(1,.55,.6),target:row?tgt:V3(1,.55+(t<4?0:-.3),1.1),on,u:row?ezC(t,7+i*.15,7.07+i*.15):u,tear:t>=4&&t<5?1:0});});}});
var CAND;
