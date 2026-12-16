//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/hall417.js
//#include vfx/action417.js
const wFilm=globalThis.testFilm?640:(globalThis.motionPreview?960:1280),hFilm=wFilm*9/16;
gl.setSize(wFilm,hFilm,false);cv.width=wFilm;cv.height=hFilm;
const air417=hall417(wFilm,hFilm), grade417=compose417(wFilm,hFilm);
const vfx417=action417();
K_BLIND=K_BAND=false;CALM=1;
const ease=(x,a,b)=>ss(clamp((x-a)/(b-a),0,1));
const neutral={hz:.915,lean:0,twist:0,hp:0,LH:[.06,.23,.704],RH:[.06,-.23,.704],idle:.4,stepH:.1};
const at=(x,extra={})=>P({...neutral,hx:x,LF:[x+.085,.114],RF:[x-.085,-.114],...extra});
HOME.K=[V3(),0];
const run=(x,s)=>at(x,{hz:.79,lean:.62,hp:-.14,twist:-s*.34,roll:s*.055,
  LF:[x+s*.32,.1],RF:[x-s*.32,-.1],LFz:s<0?.23:0,RFz:s>0?.23:0,
  LH:[.13-s*.43,.25,1.09-s*.18],RH:[.13+s*.43,-.25,1.09+s*.18],cR:.68,cL:.68});
const dip=(x)=>at(x,{hz:.48,lean:.93,hp:-.31,LF:[x+.36,.17],RF:[x-.4,-.17],
  twist:-.45,RH:[-.17,-.27,.71],LH:[.63,.22,1.04],stepH:.04});
const catchPose=at(-.51,{hz:.63,lean:.59,twist:.41,hp:-.32,LF:[-.09,.12],RF:[-1.08,-.14],
  RH:[.91,-.025,1.52],LH:[-.17,.31,.78],cR:.05,wfR:.44});
const lift=at(0,{hz:.91,lean:.045,hp:-.23,twist:.21,
  RH:[.56,-.32,1.59],LH:[-.012,.24,.707],cR:.35,wfR:.41});
const recoil=add(lift,{lean:-.11,hp:-.34,RH:[.43,-.095,1.53]});
const strike=at(.42,{hz:.73,lean:.78,twist:.59,hp:-.23,LF:[.93,.12],RF:[-.13,-.15],
  RH:[1.02,-.036,1.35],LH:[-.21,.29,.89],cR:.08});
const K=[[0,run(-4.38,1)]];
for(let i=1;i<=6;i++)K.push([i*.16,run(-4.38+.431*i,i%2?-1:1),'lin']);
K.push([1.11,dip(-1.39),'out'],[1.29,add(dip(-1.28),{lean:1.12,twist:-.65})],
 [1.4,catchPose,'in'],[1.58,add(catchPose,{hx:-.44,lean:.47,hz:.68})],
 [1.91,at(-.21,{hz:.79,lean:.27,twist:.32,RH:[.74,-.08,1.52],LH:[-.1,.26,.77],hp:-.29})],
 [2.52,lift,'out'],[3.14,add(lift,{hp:-.11,hyw:-.04})],[3.66,add(lift,{hp:-.28,hr:.09})],
 [4.26,add(lift,{hp:-.14,hr:-.04,hyw:-.24})],[4.9,lift],[5.56,add(lift,{hz:.897,hp:-.125})],
 [6.04,add(lift,{hp:-.22,hyw:.41})],[6.45,lift],[7.24,add(lift,{lean:-.045,hp:-.07})],
 [7.87,add(lift,{hp:.055,hr:.08})],[8.14,recoil],[8.31,add(recoil,{hz:.70,twist:-.42,lean:-.23})],
 [8.47,strike,'in'],[8.72,add(strike,{lean:.91,hz:.65})],[9.17,at(.76,{lean:.22,twist:.15,hp:-.1,RH:[.61,-.07,1.25]})],
 [9.66,at(.88,{hp:-.05})],[10.24,at(.88,{hyw:-.39})]);
function walkKeys(start,x,n,step,dt){
  for(let i=0;i<n;i++){
    const s=i%2?-1:1,base=x+i*step;
    const feet={LF:[base+(s>0?step:0),.096],RF:[base+(s<0?step:0),-.096]};
    K.push([start+(i+.5)*dt,at(base+step*.5,{...feet,hz:.894,roll:s*.026,lean:.067,twist:-s*.16,
      RH:[.052+s*.19,-.219,.748],LH:[.052-s*.19,.219,.748],hp:.03,stepH:.072}),'lin']);
  }
}
walkKeys(10.24,.88,4,.36,.32);
K.push([11.61,at(2.32,{hyw:-.4,hp:-.06})],[11.76,at(2.32,{lean:-.37,hr:.23,hp:-.38,hz:.78}),'snap'],
 [11.99,at(2.37,{lean:-.16,hp:-.11,twist:.47,LH:[.52,.19,1.45],cL:0})],
 [12.24,at(2.38,{hyw:.84,twist:.42,LH:[.28,.41,.94]})],[12.52,dip(2.46),'snap'],
 [12.72,add(dip(2.54),{twist:-.83,lean:1.05})],
 [12.86,at(2.76,{hz:.84,twist:.81,lean:.21,LF:[3,.14],RF:[2.4,-.18],RH:[.64,.33,1.46],LH:[-.4,.14,1.29]}),'in'],
 [13.07,at(2.85,{lean:.14,twist:.41,RH:[.54,.04,1.16],LH:[-.2,.29,1.04]})],
 [13.39,at(2.91,{hyw:-.42,hp:-.17})],[13.65,at(2.91,{hyw:-.37,hp:.035})]);
walkKeys(13.65,2.91,3,.31,.32);
K.push([14.7,at(3.84,{hp:.09})],[15,at(3.84,{hp:-.03,hyw:.09})]);
KEYS.K=K;
const moods=t=>t<1.07?'run':t<1.36?'dodge':t<2.44?'palm_strike':t>8.19&&t<8.98?'punch':
  t>11.71&&t<13.1?'dodge':'idle';
const hero417=actor417('K',false,moods);
const closed417=new Face();
for(const s of [-1,1])closed417.stroke(quad([s*.071-.034,-.043],[s*.071,-.055],[s*.071+.034,-.043]),.009,.01,0,.002);
closed417.stroke(quad([-.05,-.139],[0,-.144],[.05,-.142]),.012,.012,0,.002);
const team=[];
function adversary(id,y,color){
  HOME[id]=[V3(0,y,0),Math.PI];
  const ch=actor417(id,true),root=new THREE.Group();scene.add(root);
  for(const m of Object.values(ch.o))if(m.parent===scene)root.add(m);
  if(color){
    const suit=cel417(color,'#252838','#495064',.35);
    ch.o.chest.material=suit;
    for(const s of ['L','R'])ch.o['sleeve'+s].material=suit;
    const band=new THREE.Mesh(new THREE.CylinderGeometry(.221,.22,.055,40).rotateX(Math.PI/2),suit);
    band.position.z=.084;ch.o.head.add(band);
  }
  team.push({root,ch});return root;
}
const first=adversary('C',0);
const defend=(x,more={})=>at(-x,{hz:.82,lean:.27,twist:.22,cL:1,cR:1,RH:[.42,-.16,1.26],LH:[.28,.16,1.3],...more});
const fall=(x,more={})=>defend(x,{air:1,hz:.24,pitch:-1.53,lean:0,roll:.13,
  LFa:[0,.17,-.8],RFa:[-.02,-.16,-.73],LH:[-.37,.42,.75],RH:[-.52,-.3,.69],...more});
const fly=(x,z,rot)=>fall(x,{hz:z,pitch:rot,roll:.57,LFa:[.38,.1,-.65],RFa:[-.19,-.35,-.7],LH:[-.53,.32,1.37],RH:[.14,-.54,.56]});
KEYS.C=[[0,defend(1.05)],[.82,defend(.97)],[1.22,defend(.86,{lean:.73,RH:[.95,-.1,1.37]})],
 [1.4,defend(.91,{lean:.39,hz:.66})],[1.7,defend(.96,{lean:.32})],[2.45,defend(.96,{lean:.045,hp:.12,air:1,LFa:[.09,.12,-.76],RFa:[-.12,-.14,-.73],RH:[.1,-.31,.72],LH:[.14,.34,.74]})],
 [7.94,defend(.96,{lean:.09,air:1,LFa:[.17,.11,-.75],RFa:[-.22,-.13,-.72],LH:[.1,.23,.73],RH:[.02,-.26,.71]})],
 [8.47,defend(1.63,{lean:.04,hz:.66,air:1})],[8.81,fly(4.23,1.46,-1.1),'lin'],[9.24,fly(7.42,1.47,-3.45),'lin'],
 [9.68,fall(9.23,{pitch:-7.81}),'in'],[9.84,fall(9.65,{pitch:-7.81})]];
for(const [i,y,x,coat] of [[0,-1.47,5.45,'#997445'],[1,1.48,6.13,'#61768b'],[2,2.41,6.67,'#58647a'],[3,-2.28,7.38,'#8a4d42']]){
  const id='guard'+i;adversary(id,y,coat);
  const u=8.87+i*.09;
  KEYS[id]=[[0,defend(x)],[6.15,defend(x)],[7.1,defend(x-.28,{lean:.41,RH:[.61,-.1,1.31]})],
   [u,defend(x-.3,{lean:.14})]];
  if(i===2||i===3)KEYS[id].push([u+.39,fly(x+1.72,2.62-i*.16,-1.64),'out'],[u+.83,fall(x+2.58),'in']);
  else{
    const land=i===0?11.94:12.86;
    KEYS[id].push([9.34,defend(x+.46,{lean:-.49,hz:.65})],[10.12,defend(x+.18)],
      [land-.47,defend(4.27)],[land-.14,defend(3.32,{lean:.67,RH:[.93,-.12,1.39]})],
      [land,defend(3.24,{lean:.46,hz:.78})],[land+.23,fly(4.1,2.42,-.86),'out'],
      [land+.59,fly(5.36,1.25,-1.46),'in'],[land+.75,fall(5.71),'in'],[land+.96,fall(6.02)]);
  }
}
// A rolling pressure front, split into large lobes and smaller satellite billows.
const random417=rng(113), unit417=new THREE.Object3D();
function swarm417(geo,mat,count,ink=0){
  const obj=new THREE.InstancedMesh(geo,mat,count);obj.frustumCulled=false;scene.add(obj);
  const rim=ink?new THREE.InstancedMesh(geo,inkMat(ink),count):null;
  if(rim){rim.frustumCulled=false;rim.instanceMatrix=obj.instanceMatrix;rim.renderOrder=3;scene.add(rim);}
  return (active,move)=>{
    obj.visible=active;if(rim)rim.visible=active;if(!active)return;
    for(let i=0;i<count;i++){
      unit417.rotation.set(0,0,0);unit417.scale.setScalar(1);
      move(unit417,i);unit417.updateMatrix();obj.setMatrixAt(i,unit417.matrix);
    }
    obj.instanceMatrix.needsUpdate=true;
  };
}
const smoke417=swarm417(new THREE.IcosahedronGeometry(1,1),cel417('#e3e8ed','#8897b0','#b8c4d2'),164,.014);
const rubble417=swarm417(new THREE.TetrahedronGeometry(),cel417('#becbd9','#343f57'),145,.043);
const seeds417=Array.from({length:164},()=>Array.from({length:6},random417));
const hits=[1.4,2.7,8.47,9.12,11.94,12.86,13.6];
const ring417=new THREE.Mesh(new THREE.RingGeometry(.97,1,96),new THREE.MeshBasicMaterial({color:0xecfaff,side:THREE.DoubleSide,transparent:true,depthWrite:false}));
scene.add(ring417);
function atmosphere417(t,age,point){
  const a=t-2.55,boom=1-Math.exp(-4*Math.max(0,a));
  smoke417(a>0&&t<10.65,(o,i)=>{
    const [r,b,c,d,e,f]=seeds417[i],u=Math.max(0,a-.37*f);
    const wave=1-Math.exp(-5*u),second=ease(t,8.82,9.82);
    const rad=(.31+.57*d)*(1-Math.exp(-7*u)*Math.cos(13*u))*(1-ease(t,8.91+.27*c,10.14));
    o.scale.set(Math.max(.001,rad*1.18),Math.max(.001,rad),Math.max(.001,rad*.93));
    o.position.set(-2.7+(r-.5)*2*wave+.05*a+second*2.55,
      (b-.5)*5.45*boom+Math.sin(a+e*6)*.17,
      .23+wave*c*3.91+.21*Math.sin(a*1.62+c*7)+second*.41);
    o.rotation.set(b*4+a*.08,r*5,d*6);
  });
  const phase=t<8.46?t-2.7:t-8.46,late=t>=8.46;
  rubble417(phase>0,(o,i)=>{
    const [r,b,c,d,e,f]=seeds417[i],u=Math.max(0,phase-.25*c),s=.014+.087*r*r;
    const z=(late?.68:1.44)+u*(1+6*b)-5*u*u;
    o.scale.set(s*1.65,s*.43,s);
    o.position.set((late?1.28:-2.4)+(late?1:-1)*Math.min(1.25,u)*(1+5*d),(f-.5)*Math.min(7,u*8),Math.max(s*.3,z));
    o.rotation.set(z<0?0:e+u*6,z<0?0:b+u*11,5*f);if(z<=0)o.scale.z*=.23;
  });
  ring417.visible=age>=0&&age<.34;ring417.position.copy(point);
  ring417.rotation.y=Math.PI/2;ring417.scale.setScalar(.12+age*9);ring417.material.opacity=Math.max(0,.9-age*3);
}
function shot417(t,J){
  const x=J.hip.x;
  if(t<.84)return [V3(-.29+t*.67,-.96,.83),V3(x,0,.95),27,0];
  if(t<1.32)return [V3(.55,-.66,1.31),V3(x,.07,.8),22,-.062];
  if(t<2.21)return [V3(-.37+(t-1.4)*.85,-3.64,.5),V3(.15,0,1.03),30+.9*t,.028];
  if(t<2.82)return [V3(-1.67,-2.21,.54),V3(.42,0,1.48),39,-.06];
  if(t<3.19)return [V3(2.13,-2.31,1.3),V3(-2.5,0,1.71),29,.075];
  if(t<4.11)return [V3(1.53,1.02-(t-3.2)*.27,1.68),V3(.12,-.14,1.67),49,0];
  if(t<4.53)return [V3(2.54,-3.51,1.34),V3(.34,0,1.07),34,0];
  if(t<5.67)return [V3(1.35-(t-4.53)*.72,-2.18,.14),V3(.39,0,.31),49,0];
  if(t<7.32)return [V3(8.61-.31*(t-5.67),.38+.19*(t-5.67),1.51),V3(.29,0,1.34),30,.014];
  if(t<8.27)return [V3(2.16,-2.88,.95),V3(.41,0,1.14),35+(t-7.32)*5,-.053];
  if(t<8.82)return [V3(.94,-3.51,.76),V3(1.12+Math.max(0,t-8.47)*2,0,1.04),28,.066];
  if(t<9.55)return [V3(4.35+(t-8.82)*4,-3.63,1.07),V3(4.96+(t-8.82)*4,0,1.53),17,-.043];
  if(t<10.28)return [V3(2.15,-1.02,5.32),V3(2.97,0,.1),18,.09];
  if(t<11.24)return [V3(x+3.48,-2.57,1.16),V3(x+.56,0,1.04),33,-.025];
  if(t<12.22)return [V3(1.53,-3.29,.84),V3(2.61,-.17,1.28),32,.054];
  if(t<13.25)return [V3(1.62,-2.64,1.26),V3(2.86,.11,1.15),25,-.085];
  if(t<14.15)return [V3(x-.93,3.32,1.43),V3(x+1.12,0,1.12),23,0];
  return [V3(x+1.99-(t-14.15)*.58,-.44,1.59),V3(x-.01,0,1.53),43,0];
}
function overlay417(t,age,pt,velocity){
  const hash=rng(77+Math.floor(t*24));
  const screen=pt.clone().project(cam),cx=(screen.x+1)*wFilm/2,cy=(1-screen.y)*hFilm/2;
  g.save();
  if(t>5.94&&t<8.18){
    for(let i=0;i<4;i++){
      const a=(t*5.7+i*.24)%1;
      const dest=V3(.87,-.3,1.02+hash()*.84).project(cam);
      const ex=(dest.x+1)*wFilm/2,ey=(1-dest.y)*hFilm/2;
      const sx=i%2?0:wFilm,sy=hFilm*(.26+.65*hash());
      g.strokeStyle='rgba(255,229,170,.86)';g.lineWidth=1.65;g.beginPath();
      g.moveTo(lerp(sx,ex,a),lerp(sy,ey,a));g.lineTo(lerp(sx,ex,Math.min(1,a+.29)),lerp(sy,ey,Math.min(1,a+.29)));g.stroke();
      if(a>.71){
        g.fillStyle='#fff5c9';g.translate(ex,ey);g.rotate(hash()*2);
        g.beginPath();for(let k=0;k<16;k++){const r=k%2?4:hash()*49;g.lineTo(r*Math.cos(k*.393),r*Math.sin(k*.393));}g.fill();g.resetTransform();
      }
    }
  }
  if(velocity>.3){
    for(let i=0;i<53;i++){
      const x=hash()*wFilm,y=hash()*hFilm;
      if(y>hFilm*.25&&y<hFilm*.74)continue;
      g.fillStyle='rgba(234,244,255,'+hash()*.47*velocity+')';
      g.beginPath();g.moveTo(x,y);g.lineTo(x+hash()*wFilm*.43,y-7);g.lineTo(x,y+hash()*3);g.fill();
    }
  }
  if(age>=0&&age<.125){
    const k=(1-age/.125);
    if(age<.03){g.fillStyle='rgba(255,249,230,.41)';g.fillRect(0,0,wFilm,hFilm);}
    g.translate(cx,cy);
    for(let i=0;i<32;i++){
      g.rotate(hash()*1.7);g.fillStyle=i%3?'rgba(253,250,231,'+k+')':'rgba(14,17,30,'+k+')';
      const r=40+hash()*165;g.beginPath();g.moveTo(r,-1.7);g.lineTo(r+hash()*290*k,0);g.lineTo(r,1.7);g.fill();
    }
  }
  g.restore();
}
//#include src/animation/AnimeMotion.js
const motion417=globalThis.usePlastic417 ? breakoutMotion(hero417,team,hits) : null;
function renderFrame(time){
  cache.clear();
  const last=hits.filter(h=>h<=time+.00001).pop()??-9;
  const age=Math.max(0,time-last);
  const t=age<.29?last+Math.max(0,age-.062)*.29/.228:time;
  const J=motion417?motion417.pose(hero417,time):poseChar(hero417,t);
  const exposed=J.exposure?.time??t;
  for(const blink of [.91,3.77,5.45,7.85,10.31,14.39]){
    if(exposed>=blink&&exposed<blink+.097)setGeo(hero417.o.face,closed417.vs,closed417.fs,closed417.mi);
  }
  for(const [i,{root,ch}] of team.entries()){
    root.visible=i===0||t>=5.65;
    if(!root.visible)continue;
    const E=motion417?motion417.pose(ch,time):poseChar(ch,t);
    root.position.set(0,0,0);
    if(i===0){
      const grip=ease(t,1.27,1.4)*(1-ease(t,8.47,8.64));
      root.position.copy(J.wrR).add(V3(.287,.02,.045)).sub(E.hc).multiplyScalar(grip);
      root.position.z+=grip*.021*Math.sin(exposed*7);
    }else if(i<3){
      const reach=i===1?11.94:12.86;
      const actionTime=E.exposure?.time??t;
      root.position.y=(i===1?1:-1)*1.21*ease(actionTime,reach-1.1,reach-.11)*(1-ease(actionTime,reach,reach+.6));
    }
  }
  air417(t);
  const pt=last<2?V3(.53,0,1.31):last<3?V3(-2.33,0,1.51):last<9?V3(1.49,0,1.35):
    last<10?V3(6.15,0,1.63):last<12?V3(2.84,-.28,1.58):last<13?V3(3.14,.29,1.51):V3(5.89,1.42,.38);
  const speed=clamp((rig('K',exposed).wrR.distanceTo(rig('K',Math.max(0,exposed-.053)).wrR)/.053-2)/6,0,1);
  const moving=J.gaitWeight>0;
  vfx417(exposed,age*(last>11?3.9:1),pt,moving?0:speed,t<1.35);
  atmosphere417(t,age,pt);
  const [eye,tar,lens,roll]=shot417(t,moving?J:motion417?rig('K',t):J),shake=.082*Math.exp(-age*13);
  eye.addScaledVector(V3(Math.sin(time*104),0,Math.cos(time*77)),shake);
  look(eye,tar,lens,roll+shake*.53*Math.cos(122*time));
  const velocity=Math.max(moving?0:speed,t<1?.28:t>8.51&&t<9.53?.89:0);
  grade417(time,velocity*.79);overlay417(time,age,pt,velocity);
}
Object.assign(window,{READY:true,DUR:15,renderFrame});
