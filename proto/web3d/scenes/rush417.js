// Breakout, second choreography. The prior film remains selectable.
globalThis.usePlastic417=true;
globalThis.motionPreview=true;
//#include scenes/breakout417.js
//#include sets/fracture417.js
const PI417=Math.PI, tau417=2*PI417;
const marks417=[1.53,2.6,8.73,8.98,9.12,11.17,11.73,12.63,13.77];
const sat417=x=>clamp(x,0,1);
const phase417=(t,a,b)=>sat417((t-a)/(b-a));
const approach417=(t,a,b)=>1-(1-phase417(t,a,b))**3;
const wall417=makeFracture417(1.3);
// Carry the first dodge from the pelvis into the shoulders and finally the head.
globalThis.rushLean417=t=>ease(t,.57,.773)*(1-ease(t,.83,1.036));
AnimeMotionConfig.stepRate=1;
for(const state of Object.values(AnimeMotionConfig.states))state.stepRate=1;
for(const actor of Object.values(AnimeMotionConfig.actors))actor.contacts=[];
Object.assign(gait417.run,{period:.424,stance:.318,arm:.99,twist:.31,lift:.354});
Object.assign(cloth417,{wind:.083,flutter:.021,sleeveLag:.31,cuffLag:.23});
routes417.splice(0,routes417.length,{kind:'run',start:0,end:.98,x:-7.1,speed:3.64,fadeIn:0,fadeOut:.22});
const slide417=(x,e={})=>at(x,{hz:.255,lean:.68,hp:-.42,roll:.44,twist:-.41,
 LF:[x+.753,.105],RF:[x-.52,-.183],RH:[-.23,-.4,.71],LH:[.62,.26,.985],cL:.2,cR:.23,stepH:0,...e});
const clutch417=(x,e={})=>at(x,{hz:.66,lean:.47,twist:.36,hp:-.39,LF:[x+.43,.136],RF:[x-.49,-.152],
 RH:[.88,-.13,1.49],LH:[-.14,.29,.9],cR:.32,wfR:.26,stepH:.028,...e});
const carry417=(x,e={})=>at(x,{hz:.895,lean:.046,twist:.22,hp:-.19,
 RH:[.543,-.314,1.575],LH:[.035,.228,.708],cR:.39,wfR:.19,...e});
const wait417=(x,e={})=>at(x,{hz:.776,lean:.24,twist:-.33,hp:-.06,
 LF:[x+.27,.156],RF:[x-.26,-.156],RH:[.21,-.198,1.13],LH:[.45,.067,1.28],cR:1,cL:.88,...e});
const jab417=(x,s)=>wait417(x,{hz:.82,lean:.475,twist:s*.517,
 RH:s>0?[.96,-.028,1.44]:[.215,-.28,1.04],LH:s<0?[.93,.03,1.49]:[.16,.25,1.09]});
const turn417=(angle,extra={})=>at(2.48,{hz:.685,lean:.33,yaw:angle,twist:.35,
 LF:[2.64,.15],RF:[2.32,-.19],RH:[.81,-.23,1.38],LH:[-.22,.46,1.26],cR:.45,hp:-.17,...extra});
KEYS.K=[
 [0,run(-7.1,1)],[.5,run(-5.28,-1),'lin'],[.81,run(-4.152,1),'lin'],
 [.99,at(-3.49,{hz:.61,roll:.78,lean:.68,hp:-.34,twist:-.52,LF:[-3.1,.07],RF:[-3.91,-.13],RH:[-.24,-.34,.8],LH:[.72,.2,1.05]}),'lin'],
 [1.15,slide417(-2.87,{roll:.76,lean:.84}),'lin'],[1.35,slide417(-2.17,{lean:.4,roll:.52,twist:-.58,RH:[.18,-.41,.88]}),'lin'],
 [1.53,clutch417(-1.65,{hz:.43,lean:.62,LF:[-1.01,.12],RH:[.97,-.1,1.54],LH:[-.23,.29,.74]}),'in'],
 [1.79,clutch417(-1.275,{hz:.53,lean:.52,LF:[-.74,.12]})],[2.21,clutch417(-.85,{lean:.69,hz:.57,twist:.1,RH:[.68,-.17,1.28]}),'lin'],
 [2.43,clutch417(-.63,{hz:.61,twist:-.24,lean:.35,RH:[.43,-.22,1.4]})],
 [2.6,clutch417(-.18,{lean:.68,twist:.69,RH:[1,-.02,1.5]}),'in'],
 [2.99,clutch417(1.56,{hz:.71,lean:.44,stepH:.17}),'out'],[3.26,carry417(2.12,{hyw:.04,hr:.18})],
 [3.83,carry417(2.16,{hp:-.31,hr:-.08})],[4.29,carry417(2.18,{hyw:-.42,hp:-.076})],
 [4.57,carry417(2.18,{hz:.845,hp:.034,LF:[2.41,.155],RF:[1.94,-.165]})],
 [5.17,carry417(2.32,{hz:.905,lean:-.052,LF:[2.41,.155],RF:[2.17,-.16],RH:[.47,-.315,1.677]})],
 [5.61,carry417(2.38,{hyw:.26,hp:-.055,LF:[2.56,.14],RF:[2.17,-.16]})],
 [6.41,carry417(2.38,{hp:-.12,twist:.31,hr:.087,LF:[2.56,.14],RF:[2.17,-.16]})],
 [6.96,carry417(2.38,{lean:-.09,hyw:.19,LF:[2.56,.14],RF:[2.17,-.16]})],
 [7.43,carry417(2.38,{lean:-.09,twist:.41})],
 [7.81,turn417(.74,{hz:.62,lean:-.18,twist:.71,RH:[.34,-.42,1.37],RF:[2.05,-.38],LF:[2.76,.27]})],
 [8.02,turn417(.87,{hz:.48,lean:.37,twist:.51,hy:-.16,RH:[.49,-.4,1.05],RF:[2.07,-.41],LF:[2.76,.27]})],
 [8.29,turn417(-.56,{hz:.61,lean:-.16,hy:-.48,twist:.54,RF:[2.24,-.67],LF:[2.73,-.31]}),'in'],
 [8.52,turn417(-2.36,{hz:.74,lean:-.32,hy:-.91,twist:.27,RF:[2.72,-.8],LF:[2.26,-1.01]}),'lin'],
 [8.73,turn417(-4.71,{hy:-1.27,hz:.76,lean:.27,twist:-.17,RH:[.93,-.16,1.29],RF:[2.73,-1.31],LF:[2.29,-1.17]}),'lin'],
 [8.94,turn417(-6.68,{hy:-.84,lean:.86,hz:.55,twist:-.68,RH:[.67,-.42,.86]})],
 [9.45,turn417(-tau417-.35,{lean:.38,twist:.12,hz:.71,RH:[.48,-.23,1.02]})],
 [9.89,turn417(-tau417,{lean:.31,hz:.748,twist:-.14,hy:0,RH:[.18,-.24,.96]})],
 [10.13,turn417(-tau417,{hz:.47,lean:1.04,twist:-.5,LF:[2.88,.11],RF:[2.01,-.13],RH:[-.14,-.22,.9]})],
 [10.24,turn417(-tau417,{hx:3.2,hz:.49,lean:1,LF:[3.75,.12],RF:[2.65,-.16],RH:[-.13,-.32,.95]}),'in'],
 [10.47,turn417(-tau417,{hx:7.62,hz:.58,lean:.83,RF:[7.02,-.14],LF:[8.12,.15],RH:[-.125,-.32,1.03]}),'lin'],
 [10.69,wait417(7.95,{yaw:-tau417,lean:.1,hyw:.1}),'out'],
 [10.86,wait417(7.88,{lean:.81,roll:.55,hz:.32,hp:-.68,LH:[.41,.12,.81],RH:[.33,-.29,.96]})],
 [11.01,wait417(7.92,{twist:-.48,hz:.52,RH:[.54,-.23,1.31]})],[11.17,add(jab417(8.14,1),{RH:[.56,-.14,1.39]}),'in'],
 [11.39,wait417(8.23,{lean:.35,twist:.42,LH:[.08,.28,1.12]})],
 [11.5,wait417(8.35,{twist:.66,lean:-.32,hz:.53,hp:.15})],[11.73,jab417(8.59,-1),'in'],
 [11.94,wait417(8.67,{lean:.37,twist:-.69,hyw:-.76,LH:[.69,.055,1.25]})],
 [12.2,wait417(8.58,{yaw:-1.61,lean:.14,hp:-.08,hyw:-.89,twist:-.59})],
 [12.32,wait417(8.49,{yaw:-2.92,lean:.18,hz:.84,twist:-.48})],
 [12.51,wait417(8.47,{yaw:-PI417,hz:.31,lean:.94,roll:.56,twist:-.51,hp:-.54,RF:[8.76,.15],LF:[8.14,-.14],RH:[.27,-.31,1.14],cR:.08}),'in'],
 [12.63,clutch417(8.46,{yaw:-PI417,hz:.41,lean:.62,roll:.31,twist:.13,RF:[8.76,.15],LF:[8.14,-.14],RH:[.49,-.32,1.32],cR:.65})],
 [12.88,clutch417(8.35,{yaw:-4.28,hz:.54,lean:.41,twist:.44,RF:[8.65,.19],LF:[8.12,-.16],RH:[.19,-.42,1.18],cR:.77})],
 [13.14,clutch417(8.46,{yaw:-5.96,hz:.49,lean:.47,twist:-.48,RF:[8.24,-.18],LF:[8.88,.15],RH:[.31,-.26,1.25],cR:.81,LH:[-.16,.25,1.29]})],
 [13.32,clutch417(8.62,{yaw:-6.06,hz:.83,lean:.36,twist:-.24,RF:[8.24,-.18],LF:[9.08,.15],RH:[.51,-.19,1.58],cR:.74})],
 [13.45,clutch417(8.81,{yaw:-6.24,hz:.72,lean:.84,twist:.46,RF:[8.29,-.18],LF:[9.32,.15],RH:[.93,-.09,1.24],cR:.18}),'in'],
 [13.77,clutch417(8.85,{yaw:-5.93,hz:.499,lean:1.02,twist:.42,LF:[9.34,.13],RF:[8.39,-.16],RH:[.68,-.08,.57],cR:.12}),'in'],
 [14.02,clutch417(8.89,{yaw:-tau417,hz:.55,lean:.79,RF:[8.39,-.16],LF:[9.34,.13],RH:[.58,-.12,.72]})],
 [14.59,at(8.95,{hp:.16,hyw:-.2,hr:.07,yaw:-tau417,LF:[9.14,.12],RF:[8.81,-.12]})],
 [15,at(8.95,{hp:-.02,hyw:-.1,hr:0,yaw:-tau417,LF:[9.14,.12],RF:[8.81,-.12]})]
];
for(const [t,p] of KEYS.K)if(t>10.7&&t<13.77)p.yaw-=tau417;
// Both sides of the flip must share one unwrapped turn.
for(const [t,p] of KEYS.K)if(t>=13.77)p.yaw-=tau417;
// The original rig interprets hip offsets in the animated yaw frame. Keep
// the authored root path in stage coordinates while rotating the body.
POSE_LIFE=(who,p,t)=>{
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw);
  return {...p,hx:p.hx*c+p.hy*s,hy:p.hy*c-p.hx*s};
};
const float417=defend(0,{hz:.86,lean:0,twist:0,air:1,LFa:[.07,.133,-.78],RFa:[-.13,-.18,-.756],
  LH:[-.01,.26,.735],RH:[.091,-.26,.75]});
const slam417=add(float417,{LFa:[.28,.18,-.71],RFa:[-.28,-.17,-.721],LH:[-.35,.35,1.17],RH:[.25,-.41,1.43]});
HOME.C=[V3(),Math.PI];
KEYS.C=[[0,defend(-.69)],[1.19,defend(-.79,{RH:[.86,-.06,1.3],lean:.67})],
  [1.53,defend(-.44,{hz:.65,lean:.39})],[2.6,slam417],[3.48,float417],
  [6.41,add(float417,{RH:[-.095,-.37,.79],LFa:[.15,.13,-.8]})],[8.32,slam417],
  [9.17,add(slam417,{RH:[.59,-.31,1.41],LFa:[.41,.15,-.65]})],[10.1,float417]];
const homeY417=[-.45,.42,-1.13,1.42];
for(let i=0;i<4;i++)HOME['guard'+i]=[V3(0,homeY417[i],0),PI417];
for(let i=0;i<2;i++){
  const x=i?7.29:5.69,hit=i?9.12:8.98;
  KEYS['guard'+i]=[[0,defend(x)],[6.17,defend(x,{lean:.18})],[7.86,defend(x-.17,{RH:[.71,-.16,1.37],lean:.33})],
    [hit-.19,defend(x,{lean:.27})],[hit,defend(x,{lean:-.32,roll:i?.43:-.43,hz:.61})],[hit+.23,fly(x+.71,1.52,-1.01),'out'],[hit+.57,fall(x+1.22),'in'],[hit+.81,fall(x+1.48)]];
}
KEYS.guard2=[[0,defend(9.7)],[9.77,defend(9.4)],[10.52,defend(9.23,{lean:.13})],
 [10.69,defend(9.08,{twist:.56,LH:[.16,.35,1.62]})],[10.86,defend(9.08,{lean:.54,LH:[.94,.14,1.46]})],[11.01,defend(9.18,{lean:.5,LH:[.89,.14,1.09],cL:.12})],[11.17,defend(9.32,{lean:.22})],
 [11.34,defend(9.55,{lean:-.36,hp:-.53,LH:[.21,.4,1.09]}),'out'],[11.49,defend(9.21,{RH:[1.02,-.06,1.48],lean:.67,twist:-.57})],[11.73,defend(9.72,{lean:.22})],
 [12.01,fly(10.76,1.53,-.85),'out'],[12.41,fall(11.32),'in'],[12.62,fall(11.44)]];
HOME.guard3=[V3(0,1.42,0),0];
KEYS.guard3=[[0,defend(-8.24,{yaw:PI417})],[10.37,defend(-7.01,{yaw:1.13})],[11.88,defend(-6.62)],
 [12.28,defend(-7.12,{twist:-.62,lean:.14,RH:[-.13,-.34,1.45]})],
 [12.51,defend(-7.51,{lean:.71,twist:.56,RH:[.91,-.08,1.69],LH:[.11,.26,1.12] }),'in'],
 [12.63,defend(-7.57,{lean:.58,twist:.41,RH:[.75,-.09,1.36],LH:[.04,.28,.74]})],
 [13.08,defend(-7.97,{lean:.75,twist:.34,RH:[.86,-.21,1.14],LH:[.05,.35,.84]})],
 [13.31,add(float417,{lean:.27,RH:[.71,-.15,1.19],LH:[.41,.32,1.29]})],
 [13.45,add(float417,{RH:[.46,-.15,1.41],LH:[.31,.3,1.12]})],
 [13.66,add(float417,{RH:[.16,-.33,1.03],LH:[.23,.32,1.24],RFa:[.32,-.18,-.61]})],
 [13.8,add(float417,{RH:[.11,-.44,.85],LH:[.16,.41,1.12]})]];
function pin417(root,local,world,weight=1){
  const correction=world.clone().sub(local.clone().applyQuaternion(root.quaternion));
  root.position.lerp(correction,weight);
}
// Turn the open hand tangent to the helmet. Flex the last joints around the rim.
function helmetGrip417(J,t){
  if(t>11)return;
  const w=ease(t,1.37,1.53)*(1-ease(t,8.66,8.82));
  if(w<=0)return;
  const v=ap(J.Y,.875,.485,0).normalize();
  const tangent=J.wrR.clone().sub(J.elR).normalize().lerp(V3(0,0,1),w).normalize();
  const handBasis=new THREE.Matrix4().makeBasis(V3(v.y,-v.x,0),v,V3(0,0,1));
  const handPose={...J,Mc:handBasis,p:{...J.p,cR:.18+.19*ease(t,1.53,1.69),prR:0,wfR:0}};
  poseHand(hero417.o,'R',-1,handPose,tangent);
}
const fist417=(j,s)=>j['wr'+s].clone().addScaledVector(j['wr'+s].clone().sub(j['el'+s]).normalize(),.093);
const axis417=V3(0,0,1);
function robot417(root,E,J,t){
  if(t<1.33)return;
  const flight=phase417(t,8.73,9.43);
  const throwAngle=(t<=8.73?J.p.yaw:-4.71)-13.6*flight+1.61*ease(t,8.73,8.96)-.32*ease(t,8.98,9.12);
  const tilt=-.53*ease(t,1.48,2.58)+.56*ease(t,2.67,3.38)-1.51*ease(t,7.82,8.18);
  root.quaternion.setFromRotationMatrix(mul(Rz(throwAngle),Ry(tilt),Rx(.14*Math.sin(5*t)*ease(t,1.55,2.9))));
  const palm=hero417.o.glR.position.clone();
  const center=palm.clone().add(ap(J.Y,.202,.112,.027));
  pin417(root,E.hc,center,ease(t,1.33,1.53));
  if(t>8.73){
    const u=flight;
    const pos=V3(2.64+8.83*u+.49*approach417(t,9.43,9.83),.43-.91*u,1.29+.25*u-1.32*u*u);
    pin417(root,E.hip,pos,ease(t,8.73,8.79));
  }
  return E.hc.clone().applyQuaternion(root.quaternion).add(root.position);
}
function contact417(J,s){
  return s==="R"?hero417.o.glR.position.clone().add(V3(.55,0,-.004)):fist417(J,s);
}
function cast417(J,t){
  let point;
  for(const [i,{root,ch}] of team.entries()){
    root.visible=i===0||t>=3.4;
    if(!root.visible)continue;
    root.position.setScalar(0);root.quaternion.identity();
    const E=motion417.pose(ch,t);
    if(!i){robot417(root,E,J,t);continue;}
    if(i<=2){
      const hit=i===1?8.98:9.12;
      root.position.y=(i===1?-1:1)*(.18*ease(t,hit-.19,hit)+1.72*approach417(t,hit,hit+.36));
      root.rotation.z=0;
    }else if(i===3){
      root.position.y=1.04*ease(t,9.78,10.65)-.94*ease(t,11.73,12.44);
      for(const [hit,s] of [[11.17,'R'],[11.73,'L']]){
        const factor=ease(t,hit-.142,hit)*(1-ease(t,hit,hit+.152));
        if(factor>0)pin417(root,E.hc,contact417(J,s).add(V3(.197,0,0)),factor);
      }
    }else{
      root.position.y=-1.36*ease(t,11.82,12.46);
      const u=phase417(t,13.45,13.77), slide=approach417(t,13.77,14.37);
      const spin=1.77*phase417(t,13.08,13.45)**2+2.9424*u;
      root.quaternion.setFromRotationMatrix(Ry(spin));
      if(t<=13.45){
        pin417(root,E.wrR,hero417.o.glR.position,ease(t,12.48,12.63));
      }else{
        pin417(root,E.hip,V3(9.25+2.5*u+.86*slide,.11+.18*u,1.74-.48*u-1.04*u*u+.105*Math.sin(PI417*phase417(t,13.77,13.94))));
      }
    }
  }
}
const dash417=swarm417(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:0xe3f0ff,transparent:true,opacity:.58,depthWrite:false}),27);
const shotStreak417=swarm417(new THREE.BoxGeometry(1,1,1),flatM('#ffd690',3),3);
const dustKick417=swarm417(new THREE.IcosahedronGeometry(1,1),cel417('#dce3f1','#8795ad'),38,.025);
const paths417=[0,1,2].map((i)=>{
  const ring=new THREE.Mesh(new THREE.RingGeometry(.972,1,82,1,i*1.87,1.93),
    new THREE.MeshBasicMaterial({color:0xf1f7ff,transparent:true,opacity:.77,side:THREE.DoubleSide,depthWrite:false}));
  scene.add(ring);return ring;
});
function trails417(t,J){
  shotStreak417(t>.56&&t<1.45,(o,i)=>{
    const u=phase417(t,.56+.192*i,1+.19*i);
    o.position.set(-.95-6.2*u,[.052,-.135,.13][i],[1.76,1.38,1.07][i]-.08*u);
    o.scale.set(u>0&&u<1?1.87:0,.018,.016);
  });
  const glide=t>10.09&&t<10.72,sliding=t>1.03&&t<2.56;
  const velocity=glide?Math.sin(Math.PI*phase417(t,10.09,10.72)):1;
  dash417(glide||sliding,(o,i)=>{
    const [r,b,c,d]=seeds417[i],slope=glide?.58:.052;
    o.position.copy(J.hip).add(V3(-r*(glide?4:1.36),(b-.5)*.88,glide?c*1.08-.36:-J.hip.z+.05+c*.17));
    o.rotation.y=(d-.45)*slope*.16;
    o.scale.set((.32+r*1.75)*velocity*(glide?1:.42),.008,.012*(.52+c));
  });
  const x=sliding?J.hip.x:glide?J.hip.x:9.65;
  dustKick417(sliding||glide||(t>=13.77&&t<14.44),(o,i)=>{
    const [r,b,c,d]=seeds417[i],u=(t*2+r)%1;
    const end=t>=13.77,spread=phase417(t,13.77,14.44);
    const k=end?spread:u;
    const size=(.055+.12*b)*Math.sin(Math.PI*k)*(end?1.48:1);
    o.position.set((end?11.75:x)+(end?(r-.5)*3.4*spread:-k*(glide?3:1.37)),(d-.5)*(end?2:1),.024+size*.57+c*k*.11);
    o.scale.set(size*1.43,size,size*.65);
  });
  for(const [i,m] of paths417.entries()){
    m.visible=t>8.075&&t<9.43;
    const flying=phase417(t,8.73,9.43);
    m.position.set(t<8.73?2.48:2.64+8.83*flying,t<8.73?J.hip.y:.46-.98*flying,1.18+.12*i);
    m.rotation.z=-14*t+i*.24;
    m.scale.setScalar((t<8.73?1.47:.95)+i*.155);
    m.material.opacity=.81*ease(t,8.07,8.31)*(1-ease(t,9.16,9.43));
  }
}
function cameraRush417(t,J){
  const x=J.hip.x;
  if(t<.76)return [V3(-2.19+.42*t,-1.31,.83),V3(x+.24,0,.94),26,-.022];
  if(t<1.06)return [V3(-1.36,-.87,1.38),V3(x+.28,0,1.07),25,-.081];
  if(t<1.91)return [V3(x+.21,-3.33,.43),V3(x+.47,0,.817),30,.041];
  if(t<2.49)return [V3(x-.79,-2.42,1.42),V3(x+.47,.04,1.24),29,-.059];
  if(t<3.16)return [V3(-1.64,-2.57,1.64),V3(.97,0,1.35),26,.046];
  if(t<3.99)return [V3(3.69,1.08-.42*(t-3.16),1.65),V3(2.32,-.1,1.66),49,.026];
  if(t<4.44)return [V3(5.19,-3.18,1.21),V3(2.6,0,1.04),32,0];
  if(t<5.53)return [V3(3.96-.61*(t-4.44),-2.28,.14),V3(2.79,0,.37),48,0];
  if(t<7.24)return [V3(8.38-.38*(t-5.53),.06,1.31),V3(2.72,0,1.17),23,-.016];
  if(t<8.51){
    const a=1.61*ease(t,7.56,8.32)+.61*ease(t,8.32,8.51);
    return [V3(2.48+2.38*Math.sin(a),-.33-2.71*Math.cos(a),1.03),V3(2.55,J.hip.y,1.01),17,-.053];
  }
  if(t<9.95){
    const center=4.42+4.86*ease(t,8.71,9.54);
    return [V3(center,-.08,5.58),V3(center,0,0),16.2,0];
  }
  if(t<10.64)return [V3(5.6,-3.37,.81),V3(5.3,0,.84),15.1,-.033];
  if(t<11.46)return [V3(8.45,-3.36,1.31),V3(8.54,.04,1.07),31,.017];
  if(t<12.05)return [V3(9.83,-3.49,1.42),V3(9.19,-.08,1.35),35,-.062];
  if(t>=12.59&&t<13.06)return [V3(8.66,2.06,1.43),V3(8.13,0,1.01),39,-.03];
  if(t<13.06)return [V3(7.32,-2.84,1.94),V3(8.1,0,1.07),31,.026];
  const track=ease(t,13.34,13.94);
  if(t<14.39)return [V3(8.44+3.2*track,-3.39,1.57+1.12*track),V3(8.65+3.24*track,0,1.28-.52*track),18,-.037];
  return [V3(10.79-.47*(t-14.39),-.74,1.59),V3(8.98,0,1.57),44,0];
}
//#include scenes/combatCamera.js
function moment417(time){
  const hit=marks417.findLast(v=>v<=time+.00001)??-5,age=Math.max(0,time-hit);
  if(hit>=8.73&&hit<=9.12)return [time,hit,age];
  const hold=cinema417.hits.find(h=>h.time===hit)?.hold??0;
  return [age<.235?hit+Math.max(0,age-hold)*.235/(.235-hold):time,hit,age];
}
function rushFrame417(time){
  cache.clear();
  const [t,hit,age]=moment417(time);
  const J=motion417.pose(hero417,t);
  const idle=(t>=3.18&&t<7.71)||t>14.27;
  const shut=[3.67,5.1,7.07,14.43].some(b=>t>=b&&t<b+.091);   // blinks on the approved face itself (the old closed417 card had the old layout)
  face417(hero417.o.face,{state:idle?'idle':t<1?'run':'punch',open:shut?0:1,...kiritoSaccade417(t)});
  helmetGrip417(J,t);cast417(J,t);wall417(t);air417(t);trails417(t,J);
  const point=hit===2.6?V3(1.23,-.12,1.3):hit===8.98?V3(5.64,-.45,1.31):hit===9.12?V3(7.21,.45,1.33):
    hit===13.77?V3(11.75,.29,.22):contact417(J,hit===11.73?'L':'R');
  direct417(time,t,J);
  const speed=t>10.13&&t<10.59?.98:t<1.44?.38:t>8.1&&t<8.7?.55:0;
  const impactAge=hit===8.98||hit===9.12?age*10:hit===2.6?age*3.45:hit===13.77?age*2.35:age*6.1;
  vfx417(t,hit===12.63||hit===1.53||hit===8.73||globalThis.noFlash417?-1:impactAge,point,speed,t<1.53||t>10);
  const delay=t-2.57;
  smoke417(delay>0&&t<8.55,(o,i)=>{
    const [a,b,c,d,f]=seeds417[i],k=Math.max(0,delay-d*.32);
    const grow=1-Math.exp(-4*Math.max(0,k-.25)),scale=(.24+.56*a)*grow*(1-ease(t,7.21+d*.23,8.12));
    o.position.set(.39+(c-.5)*1.31+f*.29,(b-.5)*6.4*grow,.38+grow*d*3.62+.14*Math.sin(2*t+5*a));
    o.scale.set(Math.max(.001,scale*.88),Math.max(.001,scale*1.18),Math.max(.001,scale));
    o.rotation.set(f*3,k*.17+a*5,d*6);
  });
  rubble417(delay>0,(o,i)=>{
    const [a,b,c,d,f]=seeds417[i],k=Math.max(0,delay-.13*c),v=Math.min(k,.88);
    const z=1.36+4.72*k*d-6*k*k;
    o.position.set(1.26+v*(1+3.6*b),(a-.5)*v*7.9,Math.max(.022,z));
    o.rotation.set(z>0?6*k:0,4*b,5*c);
    o.scale.set(.15*f,.063*c,z<0?.033:.097*d);
  });
  ring417.visible=false;
  baton417(t,J);wakeFrame417(t);
  grade417(time,speed*.8);
  if(!globalThis.noFlash417){
    const overlayTime=t>5.91&&t<8.02?t:t>8.02?t+1:0;
    overlay417(overlayTime,hit===12.63||hit===1.53||hit===8.73?2:age,point,speed);
  }
}
//#include scenes/spinFX.js
window.DUR=15;
