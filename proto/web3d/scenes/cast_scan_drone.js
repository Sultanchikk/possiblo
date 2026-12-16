// Paired cast study: scan_drone next to Kirito (STUDIO417): hover beside his head; 4-6 close: focus, scan, alarm; 7-9 orbit, stop, turn to lens.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include characters/c03kit.js
//#include characters/kirito_office_torn.js
//#include characters/scan_drone.js
//#include scenes/lib/c03_caststudy.js
castStudy({id:'scan_drone',height:1.7,face:V3(0,.55,1.55),faceDir:V3(.9,-.3,.05),make:()=>(CAND=scanDrone417()),place:(t,ph)=>{
  const d=CAND;const k=rig('K',t);const head=k.hc.clone();
  let pos=V3(0,.55,1.55),aim=pos.clone().add(V3(1,0,0)),scan=null,focus=.5;
  if(t>=5&&t<6){focus=1;aim=head;scan={a:head.clone().add(V3(.2,-.18,.15-((t*1.2)%1)*.3)),b:head.clone().add(V3(.2,.18,.15-((t*1.2)%1)*.3))};}
  if(t>=6&&t<7){focus=0;}
  if(t>=7){const a=(t-7)*2.2;pos=head.clone().add(V3(Math.cos(a)*.6,Math.sin(a)*.6+.0,.15));aim=t>9?V3(9,0,1.5):head;}
  d.update(t,{pos,aim,scan,focus});}});
var CAND;
