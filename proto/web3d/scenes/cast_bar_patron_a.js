// Paired cast study: bar_patron_a next to Kirito (STUDIO417). Run: node render3d.mjs cast_bar_patron_a --stills dir 0 1 2 3 4 5 6 7 8 9
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include characters/c03kit.js
//#include characters/kirito_office_torn.js
//#include characters/bar_patron.js
//#include scenes/lib/c03_caststudy.js
HOME['bar_patron_a']=[V3(0,.55,0),0];
const KC=[[0,standC(0,0)],[4.9,standC(0,0)],[5.05,standC(0,0,{lean:.18,hp:.12,RH:[.32,-.2,1.05],cR:.6})],[5.9,standC(0,0,{lean:-.14,hp:-.22,hyw:.3,LH:[.2,.25,1.0]}),'snap'],[6.9,standC(0,0)],[7,standC(-1.4)]];
walkKeysC(KC,7,-1.4,4,.35,.26);KC.push([8.25,standC(0)],[8.9,standC(0,0,{hyw:-.5})],[9.6,standC(0,0,{yaw:-Math.PI*.5})],[10,standC(0,0,{yaw:-Math.PI*.5})]);
KEYS['bar_patron_a']=KC;
castStudy({id:'bar_patron_a',height:1.7,face:V3(0,.55,1.52),make:()=>CAND=barPatron417('A','bar_patron_a'),place:(t,ph)=>{const c=CAND;c.o.state={mouth:t>=5&&t<6?'line':'down',lid:t>=5&&t<6?.2:.48,gz:t>=5.9&&t<7?.012:0};poseChar(c,t);}});
var CAND;
