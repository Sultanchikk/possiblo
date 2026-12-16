//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include vfx/action417.js
const width417=globalThis.preview417 ? W/2 : W,height417=width417*9/16;
gl.setSize(width417,height417,false); cv.width=width417;cv.height=height417;
const drift417=hall417(width417,height417);
K_BLIND=K_BAND=false; CALM=1;
const rest417=P({hz:.915,lean:0,twist:0,hp:0,LH:[.06,.228,.706],RH:[.06,-.228,.706],LF:[.025,.12],RF:[-.025,-.12]});
// All times below are in story seconds. Rendering never integrates from a previous frame.
const impacts417=[1.5,2.8], hold417=anime.stopFrames/FPS;
story=t=>{
  for(const hit of impacts417) if(t>=hit)t=Math.max(hit,t-hold417);
  return t;
};
const restAt=(x,extras={})=>add(rest417,{hx:x,LF:[x+.06,.12],RF:[x-.06,-.12],...extras});
const stride=(x,s)=>restAt(x,{hz:.785,lean:.53,twist:-s*.36,
  LF:[x+s*.31,.1],RF:[x-s*.31,-.1],LFz:s<0?.215:0,RFz:s>0?.215:0,
  LH:[.19-s*.31,.24,1.02-s*.18],RH:[.19+s*.31,-.24,1.02+s*.18]});
const crouch417=restAt(.05,{hz:.55,lean:.84,hp:-.24,LF:[.34,.18],RF:[-.34,-.17],RH:[-.04,-.29,.81],LH:[.61,.21,.95]});
const guard417=restAt(.39,{hz:.81,lean:.18,twist:-.28,LH:[.38,.09,1.31],RH:[.24,-.14,1.25],cR:1,cL:1,LF:[.64,.13],RF:[.14,-.13]});
const palm417=add(guard417,{hx:.49,lean:.41,twist:.43,RH:[.89,-.035,1.28],LH:[-.07,.29,1.01],cR:0,puR:1,wfR:.48});
const punch417=add(palm417,{hx:.68,hz:.83,lean:.56,RH:[.97,-.01,1.32],cR:1,puR:0,wfR:0,LF:[.97,.14],RF:[.4,-.16]});
KEYS.K=[[0,restAt(-1.32)],[.53,restAt(-1.32,{hyw:-.36,hp:-.07})],[.76,stride(-1.05,1)],
  [.96,stride(-.57,-1),'lin'],[1.13,stride(-.14,1),'lin'],[1.3,crouch417,'out'],
  [1.5,palm417,'in'],[1.72,add(palm417,{lean:.33})],[1.98,guard417],
  [2.25,add(guard417,{lean:-.31,hr:.37,hp:-.4}),'snap'],[2.49,add(guard417,{hz:.65,lean:.45,twist:-.65,RH:[-.11,-.28,1.02]})],
  [2.64,add(guard417,{twist:-.77,RH:[-.16,-.31,1.18]})],[2.8,punch417,'in'],
  [3.04,add(punch417,{lean:.5})],[3.51,guard417],[4.1,restAt(.46)]];
const foePose=P({hz:.85,twist:.26,cR:1,cL:1});
KEYS.C=[[0,foePose],[.98,foePose],[1.24,add(foePose,{RH:[.77,-.07,1.22],lean:.45})],
  [1.5,foePose],[1.75,add(foePose,{hx:-.49,lean:-.49,RF:[-.68,-.13],LF:[-.32,.13]}),'out'],
  [2,foePose],[2.23,add(foePose,{hx:.22,lean:.49,LH:[.78,.08,1.35]}),'in'],
  [2.58,add(foePose,{hx:-.21})],[2.8,add(foePose,{hx:-.23})],
  [3.18,add(foePose,{hx:-1.98,air:1,hz:1.11,pitch:-1.07,lean:0,LH:[.1,.36,1.45],RH:[-.25,-.26,1.22]}),'out'],
  [3.53,add(foePose,{hx:-2.9,air:1,hz:.245,pitch:-1.5,lean:0,LH:[-.52,.33,.82],RH:[-.57,-.28,.8]}),'in']];
function expression417(t){
  if(t<.55 || t>3.68)return 'idle';
  if(t<1.12)return 'run';
  if(t<1.4)return 'dodge';
  if(t<1.94)return 'palm_strike';
  if(t>=2.19 && t<2.4)return 'hit';
  return t<2.6?'crouch':'punch';
}
const lead417=actor417('K',false,expression417), foe417=actor417('C',true);
const finish417=compose417(width417,height417), burst417=action417();
function renderFrame(t){
  cache.clear();
  const st=story(t), hero=poseChar(lead417,t);
  poseChar(foe417,t);drift417(st);
  const hit=st>=impacts417[1]?impacts417[1]:impacts417[0],age=st-hit;
  const contact=rig('K',hit).wrR.clone().add(V3(.116,0,0));
  const dash=st>.56 && st<1.15;
  const speed=clamp((hero.wrR.distanceTo(rig('K',Math.max(0,st-.04)).wrR)/.04-1.9)/5,0,1);
  burst417(st,age,contact,speed,dash);
  let eye,target,lens;
  if(st<.56){eye=V3(.12,-1.82+.29*st,1.45);target=V3(-1.91,0,1.47);lens=51;}
  else if(st<1.12){eye=V3(hero.hip.x-2.21,-1.31,1.43);target=V3(hero.hip.x+.34,0,1.16);lens=35;}
  else if(st<1.93){eye=V3(.27,-3.67,.45);target=V3(.16,0,.95);lens=34;}
  else if(st<2.52){eye=V3(.31,-.56,5.23);target=V3(.28,0,.81);lens=40;}
  else if(st<3.45){eye=V3(-.87,-3.03,.68);target=V3(.32+.53*Math.max(0,st-2.8),0,1.06);lens=31;}
  else {eye=V3(2.6,-2.42,1.13);target=V3(-.19,0,1.17);lens=39;}
  const shake=age>=0?.052*Math.exp(-12*age):0;
  eye.add(V3(Math.sin(t*123),0,Math.cos(t*91)).multiplyScalar(shake));
  look(eye,target,lens,shake*Math.cos(t*104));
  finish417(t,speed);
}
Object.assign(window,{READY:true,DUR:4.2+hold417*2,renderFrame});
