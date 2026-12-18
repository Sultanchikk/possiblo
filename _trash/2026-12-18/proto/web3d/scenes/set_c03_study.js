// c03 set study: each c03 set from its main cameras, Kirito (actor417 stand-in) for scale. t selects the view.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/c03kit.js
//#include sets/interrogation_room.js
//#include sets/transport_cell.js
//#include sets/space_transit.js
//#include sets/bar.js
//#include sets/docking_bay.js
const wS=1280,hS=720;gl.setSize(wS,hS,false);cv.width=wS;cv.height=hS;
const finishS=compose417(wS,hS);
K_BLIND=K_BAND=false;CALM=1;
scene.background=hex('#050608');
const IR=interrogationRoom417();const TC=transportCell417();const ST=spaceTransit417();const BR=bar417();const DB=dockingBay417();
const ALL=[IR,TC,ST,BR,DB];
const sitP=P({hz:.47,lean:.12,hp:-.05,LH:[.42,.12,.8],RH:[.42,-.12,.8],LF:[.38,.13],RF:[.38,-.13],cL:.5,cR:.5});
HOME.K=[V3(-.02,0,0),0];KEYS.K=[[0,sitP],[20,sitP]];
const kir=actor417('K',false,()=>'serious');
const VIEWS=[
  [V3(.5,-.05,3.0),V3(.5,0,.6),24],        // 0 top-down on the table
  [V3(1.45,-.35,1.25),V3(0,0,1.15),40],    // 1 close on Kirito from across the table
  [V3(1.9,.6,1.4),V3(-1.3,0,1.4),22],      // 2 wide from the far side: Kirito, glass behind
  [V3(.9,-.8,1.5),V3(-1.4,.2,1.5),28],     // 3 from behind/over him onto the glass
  [V3(.3,-.6,.6),V3(2.05,0,2.4),18],       // 4 low angle up at the judge position
  [V3(.9,.6,1.5),V3(-.4,-.6,1.2),24],     // 5 cell wide from the door corner
  [V3(-.25,.1,1.35),V3(-.25,-1,1.35),30],  // 6 at the porthole
  [V3(-.2,-.2,1.3),V3(1.15,.1,1.3),28],    // 7 to the door
  [V3(5.2,0,1.25),V3(6,0,1.2),35],         // 8 nav console
  [V3(9,-14,2),V3(-2,0,0),24],             // 9 space transit tracking
  [V3(-9,-30,-6),V3(30,120,-10),20],       // 10 space: ship small, Moon
  [V3(-.6,-2.6,1.4),V3(.6,1.2,1.5),24],    // 11 bar wide
  [V3(1.1,.0,1.5),V3(2.35,1.25,2.25),30],  // 12 bar TV
  [V3(4,-11,2.5),V3(-3,0,2),22],           // 13 docking bay wide
  [V3(-1.3,-8.5,1.5),V3(-1.3,-2,1.4),26],  // 14 ramp medium
];
const SETOF=[0,0,0,0,0,1,1,1,1,2,2,3,3,4,4];
function renderFrame(t){
  cache.clear();const v=VIEWS[Math.min(VIEWS.length-1,Math.floor(t))];
  const si=SETOF[Math.min(14,Math.floor(t))];ALL.forEach((S,i)=>S.root.visible=i===si);const ir=si===0;
  IR.update(t,{obs:t>=3&&t<4?9:0});TC.update(t,{red:t>=7?1:0,earth:V3(-.1,-40,1.2)});ST.update(t,{});BR.update(t,{});DB.update(t,{jaw:0,ramp:1});kir.root&&0;
  for(const m of Object.values(kir.o))if(m.parent===scene)m.visible=si<2;
  HOME.K=ir?[V3(-.02,0,0),0]:[V3(-.25,-.45,0),Math.PI/2];
  poseChar(kir,t);
  look(v[0],v[1],v[2]);finishS(t,0);
}
Object.assign(window,{READY:true,DUR:15,renderFrame});
