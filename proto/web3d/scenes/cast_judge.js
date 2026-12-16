// Paired cast study: judge (2.9 m hologram) next to Kirito; 4-6 close: level stare, verdict (lids, delayed mouth, gavel), glitch; 7-9 collapse to a line, a dot, off.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include characters/c03kit.js
//#include characters/kirito_office_torn.js
//#include characters/judge.js
//#include scenes/lib/c03_caststudy.js
castStudy({id:'judge',height:3.0,face:V3(0,.9,2.45),faceDir:V3(2.2,0,-.2),make:()=>(CAND=judge417()),place:(t,ph)=>{
  CAND.update(t,{pos:V3(0,.9,0),yaw:0,lid:t>=5&&t<7?.55:.35,talk:t>=5&&t<6?{open:.4+.4*Math.sin(t*18)}:null,glitch:t>=6&&t<7?1:0,gavel:t>=5.5&&t<6?ezC(t,5.5,5.7):0,
    collapse:t<7?0:ezC(t,7.2,8.2)*.5+ezC(t,8.4,9.2)*.5,tilt:t>=5&&t<6?.18:0});}});
var CAND;
