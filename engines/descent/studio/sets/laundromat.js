// Pell Street laundromat (original design; villain_body sets 1 / c01, c12): a narrow night laundromat at 1 a.m.
// Back wall: two stacked rows of dryers with turning drums and tumbling clothes; left wall: front-load washers;
// a folding counter with a stack of hero capes; a cape rack on wheels with TOWER ORDER tags (the scene can push it);
// a steam press, a corner TV playing a hero gala, a vending machine, plastic chairs, posters, a cat-shaped clock,
// tube lights (one flickers), a ceiling fan; a big rainy window with the street outside (a car passing with a
// headlight sweep) and the ivory hero tower far over the rooftops. Every solid is registered in the World.
// laundromat(scene, world, {seed, camera}) -> {root, anchors, walkable, rack, capeStack, tv, lights, set({rack}), update(t, cam)}
// Y up, metres. Room x in [-5, 5], z in [-3.5, 3.5] (window wall at z = +3.5), ceiling 3.2.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {v,rng,noise1,smooth,smoother} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,speckle,edge,scratches} from './toon.js'
import * as FX from '../fx/toonfx.js'
import {rain} from '../fx/rain.js'
import {sky} from './sky.js'
import {vehicle} from './vehicles.js'
import {building} from './buildings.js'

export const LM={X:5,Z:3.5,H:3.2}
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const rgba=(c,a)=>{const k=new T.Color(c);return `rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`}
const capeTex=seed=>paint(256,512,seed,(g,w,h,r)=>{g.fillStyle='#eef0f4';g.fillRect(0,0,w,h)
 for(let i=0;i<9;i++){const x=r()*w;const gr=g.createLinearGradient(x-20,0,x+20,0);gr.addColorStop(0,rgba('#9aa3b8',0));gr.addColorStop(.5,rgba('#9aa3b8',.35));gr.addColorStop(1,rgba('#9aa3b8',0));g.fillStyle=gr;g.fillRect(x-20,0,40,h)}
 g.fillStyle='#b9bec6';g.fillRect(0,0,w,10);g.fillRect(0,h-12,w,12);g.fillRect(0,0,8,h);g.fillRect(w-8,0,8,h)},{repeat:false})
const tagTex=seed=>paint(128,64,seed,(g,w,h)=>{g.fillStyle='#f6eed8';g.fillRect(0,0,w,h);g.fillStyle='#1d1f2a';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('TOWER',w/2,26);g.fillText('ORDER',w/2,48);edge(g,w,h,3,.6)},{repeat:false})
const posterTex=(seed,txt,a,b)=>paint(256,360,seed,(g,w,h,r)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;g.beginPath();g.arc(w/2,h*.4,w*.28,0,7);g.fill();g.fillStyle='#f4ecd8';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText(txt,w/2,h*.85);blotch(g,w,h,r,5,'#fff',.08,20,80);edge(g,w,h,4,.5)},{repeat:false})
const digits=txt=>paint(128,52,txt.length*7,(g,w,h)=>{g.fillStyle='#0a1210';g.fillRect(0,0,w,h);g.fillStyle='#7dffb0';g.font='bold 36px monospace';g.textAlign='center';g.fillText(txt,w/2,38)},{repeat:false})
const tileTex=seed=>TEX.tiles(seed,'#c9c2ad',{n:8,checker:true,groutColor:'#5a5448'})
function towerAd(g,w,h,t){   // hero tower ad (the tower's own ivory, silver and laurel green; bible §1)
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1a2338');gr.addColorStop(1,'#3a4a66');g.fillStyle=gr;g.fillRect(0,0,w,h)
 const x=w*.3;g.fillStyle='#efe8da';g.beginPath();g.moveTo(x-w*.06,h);g.lineTo(x-w*.025,h*.18);g.lineTo(x,h*.05);g.lineTo(x+w*.025,h*.18);g.lineTo(x+w*.06,h);g.fill()
 g.fillStyle='#b9bec6';g.beginPath();g.arc(x,h*.2,w*.022,0,7);g.fill()
 for(let i=0;i<3;i++){g.fillStyle='#3f6b4a';g.fillRect(x-w*.05+i*w*.035,h*(.35+.05*Math.sin(t*3+i)),w*.022,h*.32)}
 const k=.6+.4*Math.sin(t*2);g.fillStyle=`rgba(255,248,230,${.15*k})`;g.beginPath();g.arc(x,h*.12,w*.12,0,7);g.fill()
 g.fillStyle='#efe8da';g.font=`bold ${h*.11|0}px serif`;g.fillText('THE TOWER',w*.48,h*.42);g.font=`${h*.07|0}px serif`;g.fillText('always watching',w*.48,h*.56);g.fillText('over you',w*.48,h*.66)
 g.fillStyle='#3f6b4a';g.fillRect(w*.48,h*.74,w*.42,h*.015)}
function galaFrame(g,w,h,t){if(t%8>4.5)return towerAd(g,w,h,t)   // the corner TV: heroes waving on a red carpet (original silhouettes, no real channel)
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2b2140');gr.addColorStop(1,'#7a3242');g.fillStyle=gr;g.fillRect(0,0,w,h)
 for(let i=0;i<14;i++){const f=Math.sin(t*7+i*3.1)>.6;g.fillStyle=f?'#fff8e0':'#6a5a7a';g.beginPath();g.arc((i*53)%w,h*.18+((i*31)%40),f?5:2,0,7);g.fill()}   // camera flashes
 g.fillStyle='#a3202c';g.fillRect(0,h*.78,w,h*.22)
 const cols=['#efe8da','#c7e83a','#1f4fae','#e2462a']
 for(let i=0;i<4;i++){const x=w*(.18+.22*i),wave=Math.sin(t*4+i)*.5
  g.fillStyle=cols[i];g.beginPath();g.ellipse(x,h*.58,w*.045,h*.2,0,0,7);g.fill();g.fillStyle='#e9c2a0';g.beginPath();g.arc(x,h*.34,w*.03,0,7);g.fill()
  g.strokeStyle=cols[i];g.lineWidth=w*.02;g.beginPath();g.moveTo(x+w*.03,h*.48);g.lineTo(x+w*(.07+.02*wave),h*(.3-.05*wave));g.stroke()
  g.fillStyle=cols[i];g.globalAlpha=.6;g.beginPath();g.moveTo(x-w*.04,h*.42);g.quadraticCurveTo(x-w*.09,h*.65,x-w*.07+Math.sin(t*3+i)*w*.01,h*.8);g.lineTo(x,h*.72);g.fill();g.globalAlpha=1}
 g.fillStyle='rgba(10,10,20,.8)';g.fillRect(0,h*.86,w,h*.14);g.fillStyle='#f0f0ff';g.font=`bold ${h*.08|0}px sans-serif`;g.fillText('LIVE · TOWER GALA NIGHT',w*.03,h*.95)
}

export function laundromat(scene,world,opts={}){
 const o={seed:312,...opts},R=rng(o.seed*17+3),{X,Z,H}=LM
 const root=new T.Group();root.name='laundromat';scene.add(root)
 const K=kit(root,world),lights=[],upd=[]
 // ---- shell: floor, ceiling, walls (window wall with a big opening + a door) ----
 K.arch('floor','floor',v(-X-.3,-.3,-Z-.3),v(X+.3,0,Z+.3),toon({map:tileTex(o.seed+1)}),2.4,2.4,{cast:false})
 K.arch('ceiling','ceiling',v(-X-.3,H,-Z-.3),v(X+.3,H+.2,Z+.3),toon({color:'#c9c6bd'}),4,4)
 const wallM=toon({map:TEX.wall(o.seed+2,'#7d9a9b',{patches:true})})
 K.wall('wall.back','x',-X-.3,X+.3,-Z-.15,.3,H,wallM,4)
 K.wall('wall.left','z',-Z,Z,-X-.15,.3,H,wallM,4)
 K.wall('wall.right','z',-Z,Z,X+.15,.3,H,wallM,4)
 K.wall('wall.front','x',-X-.3,X+.3,Z+.15,.3,H,wallM,4,[{a0:-4.3,a1:1.6,y0:.75,y1:2.7},{a0:2.4,a1:3.5,y0:0,y1:2.4}])
 // window frame, mullions, glass, painted lettering, sill
 const frameM=toon({color:'#2a3236',rim:.3,rimColor:'#9fc4ff'})
 for(const x of[-4.3,-2.33,-.36,1.6])K.box([.08,1.95,.12],frameM,v(x,1.72,Z+.02),{cast:false})
 K.box([5.9,.08,.12],frameM,v(-1.35,.75,Z+.02),{cast:false});K.box([5.9,.08,.12],frameM,v(-1.35,2.7,Z+.02),{cast:false})
 world.addBox('glass.front',v(-1.35,1.72,Z+.15),v(5.9,1.95,.04),{kind:'glass',blocksCamera:false})
 const glass=K.mesh(new T.PlaneGeometry(5.9,1.95),new T.MeshBasicMaterial({color:'#9fc3ff',transparent:true,opacity:.07,depthWrite:false}),v(-1.35,1.72,Z+.1),{cast:false,rot:[0,Math.PI,0]})
 const letters=paint(1024,128,o.seed+3,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(244,236,214,.9)';g.font='bold 76px serif';g.textAlign='center';g.fillText('PELL ST. LAUNDRY · OPEN 24H',w/2,92)},{repeat:false})
 K.mesh(new T.PlaneGeometry(4.6,.55),new T.MeshBasicMaterial({map:letters,transparent:true,depthWrite:false}),v(-1.35,2.35,Z+.06),{cast:false,rot:[0,Math.PI,0]})
 // door (glass with a push bar)
 K.box([1.1,2.4,.05],new T.MeshBasicMaterial({color:'#9fc3ff',transparent:true,opacity:.1,depthWrite:false}),v(2.95,1.2,Z+.1),{cast:false})
 world.addBox('door',v(2.95,1.2,Z+.15),v(1.1,2.4,.06),{kind:'glass',blocksCamera:false})
 K.box([.8,.05,.05],toon({color:'#b5b8c2',rim:.4}),v(2.95,1.05,Z+.05),{cast:false})
 // ---- outside: wet street, opposite shop fronts, rooftops, the hero tower far away, a passing car ----
 const out=new T.Group();root.add(out)
 K.arch('street','floor',v(-14,-.3,Z+.3),v(14,0,18),toon({map:TEX.concrete(o.seed+4,'#22283a',2)}),6,6,{cast:false})
 const outside=[building(root,null,{min:v(-16,0,16),max:v(16,14,24),faces:['-z'],seed:o.seed+90,style:'brick',shops:true,night:true})]
 // the city behind the street: a far ring of real buildings, the hero tower (ivory shaft, setbacks, spire, silver crest, lit slits), a 3D night sky
 for(let i=0;i<16;i++){const x=-70+i*9+(i%3)*2,z=48+(i%4)*14,w=7+(i*37%5),h=18+(i*53%30)
  outside.push(building(root,null,{min:v(x-w/2,0,z),max:v(x+w/2,h,z+8),faces:['-z'],seed:o.seed+120+i,style:['concrete','glass','stone','brick'][i%4],mode:'far',night:true,crown:i%3===0}))}
 const ivory=new T.MeshBasicMaterial({color:'#8d8a84'}),slitM=new T.MeshBasicMaterial({color:new T.Color('#ffe6b8').multiplyScalar(1.1)})
 const twr=new T.Group();twr.position.set(26,0,110);root.add(twr)
 ;[[14,60,0],[11,30,60],[8,22,90],[5,14,112]].forEach(([w,h,y])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,w),ivory);m.position.y=y+h/2;twr.add(m)
  for(let k=0;k<4;k++){const sl=new T.Mesh(new T.BoxGeometry(.6,h*.8,.2),slitM),ang=k*Math.PI/2;sl.position.set(Math.sin(ang)*(w/2+.05),y+h/2,Math.cos(ang)*(w/2+.05));sl.rotation.y=ang;twr.add(sl)}})
 const spire=new T.Mesh(new T.ConeGeometry(2.2,26,8),ivory);spire.position.y=139;twr.add(spire)
 const crest=new T.Mesh(new T.TorusGeometry(2.6,.45,8,24),new T.MeshBasicMaterial({color:'#9aa0aa'}));crest.position.y=128;twr.add(crest)
 const SKY=sky(root,{preset:'night_storm',seed:o.seed+6,rMin:120,rMax:300})
 const car=new T.Group();root.add(car)
 vehicle(car,'sedan',{color:'#2b3f6b',seed:o.seed+30,lights:1})
 const hl=new T.SpotLight('#fff2d0',0,30,.5,.6,1.4);hl.position.set(2.2,.7,0);hl.target.position.set(8,0,-3);car.add(hl,hl.target);lights.push(hl)
 const outRain=rain(root,{area:new T.Box3(v(-14,0,Z+.25),v(14,8,14)),density:.6,seed:o.seed+7,splashes:120})
 // ---- dryers (back wall, two rows) with turning drums and tumbling clothes ----
 const steel=toon({color:'#d7d9dd',rim:.25,rimColor:'#ffffff'}),dark=toon({color:'#22252e'}),chrome=toon({color:'#9ea3ae',rim:.5,rimColor:'#ffffff'})
 const glassDoor=new T.MeshBasicMaterial({color:'#8fb0d8',transparent:true,opacity:.22,depthWrite:false})
 const drums=[],clothCols=['#c45a3a','#efe8da','#2f4a6e','#c9a23a','#6b5a7a','#3d6b6b','#e6dcc6']
 // machines: rounded enamel cabinet, a sloped control fascia (knobs with pointers, a digit display, push buttons,
 // a coin slot), a porthole door (chrome ring, domed glass, hinge, handle), the drum inside (perforated steel) with
 // clothes tumbling (crumpled cloth clumps), a kick plate and feet; washers get a detergent drawer
 const perf=paint(256,256,o.seed+40,(g,w,h)=>{g.fillStyle='#8a8e98';g.fillRect(0,0,w,h);g.fillStyle='#3a3c44';for(let y=6;y<h;y+=12)for(let x=(y/12%2)*6+6;x<w;x+=12){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}},{repeat:true})
 const drumM=toon({map:perf,side:T.DoubleSide}),knobM=toon({color:'#d9d9dc',rim:.5,rimColor:'#ffffff'}),btnM=toon({color:'#4a4e58',rim:.3}),gasket=toon({color:'#1a1a1e'})
 const mkMachine=(id,p,yaw,w,h,d,dryer,running)=>{const g=new T.Group();g.position.copy(p);g.rotation.y=yaw;root.add(g)
  const add=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=q.receiveShadow=true;g.add(q);return q}
  const body=add(new RoundedBoxGeometry(w,h-.06,d,4,.035),steel,0,h/2+.03,0)
  for(const sx of[-1,1])for(const sz of[-1,1])add(new T.CylinderGeometry(.025,.03,.06,8),gasket,sx*(w/2-.06),.03,sz*(d/2-.06))
  add(new T.BoxGeometry(w-.04,.08,.02),gasket,0,.1,d/2+.002)                                                    // kick plate
  // control fascia (sloped), knobs, display, buttons, coin slot
  const fz=d/2-.02,fy=h-.11,fas=add(new T.BoxGeometry(w*.96,.16,.1),toon({color:'#c9ccd2',rim:.3}),0,fy,fz,-.35)
  for(const kx of[-w*.32,-w*.12]){const k=add(new T.CylinderGeometry(.035,.038,.035,18),knobM,kx,fy+.005,fz+.06,Math.PI/2-.35);add(new T.BoxGeometry(.006,.026,.004),gasket,kx,fy+.02,fz+.08,-.35)}
  const disp=add(new T.PlaneGeometry(.11,.045),new T.MeshBasicMaterial({map:digits(running?(dryer?'0:38':'1:12'):'- - -'),toneMapped:false}),w*.12,fy+.01,fz+.06,-.35)
  for(let b=0;b<3;b++)add(new T.CylinderGeometry(.011,.011,.012,10),btnM,w*.25+b*.03,fy-.01,fz+.06,Math.PI/2-.35)
  add(new T.BoxGeometry(.05,.012,.01),gasket,w*.38,fy+.02,fz+.062,-.35)
  const led=add(new T.SphereGeometry(.008,8,6),emit(running?'#7dffb0':'#ff6a4a',1.6),w*.38,fy-.03,fz+.06)
  if(!dryer)add(new T.BoxGeometry(w*.3,.05,.02),toon({color:'#b9bcc4',rim:.3}),-w*.25,h-.24,d/2+.012)       // detergent drawer
  // porthole door: gasket, drum, clothes, chrome ring, domed glass, hinge, handle
  const r=Math.min(w,h)*.31,cy=dryer?h*.48:h*.44,cz=d/2
  add(new T.TorusGeometry(r*.96,.03,10,32),gasket,0,cy,cz+.005)
  const drumIn=add(new T.CylinderGeometry(r*.92,r*.92,d*.6,24,1,true),drumM,0,cy,cz-d*.32,Math.PI/2)
  add(new T.CircleGeometry(r*.92,24),toon({color:'#3a3c44'}),0,cy,cz-d*.6)
  const drum=new T.Group();drum.position.set(0,cy,cz-.12);g.add(drum)
  if(running)for(let i=0;i<6;i++){const cl=new T.Mesh(new T.IcosahedronGeometry(r*(.2+.12*R()),1),toon({color:clothCols[(R()*clothCols.length)|0],rim:.2}));const a=i/6*6.283
   const P=cl.geometry.attributes.position;for(let k=0;k<P.count;k++){const f=.75+.5*R();P.setXYZ(k,P.getX(k)*f,P.getY(k)*(.6+.4*R()),P.getZ(k)*f)}cl.geometry.computeVertexNormals()
   cl.position.set(Math.cos(a)*r*.5,Math.sin(a)*r*.5,(R()-.5)*.1);drum.add(cl)}
  const door=new T.Group();door.position.set(-r*1.05,cy,cz+.035);g.add(door)
  const dr=new T.Mesh(new T.TorusGeometry(r,.045,12,36),chrome);dr.position.x=r*1.05;door.add(dr)
  const dg=new T.Mesh(new T.SphereGeometry(r*.98,28,10,0,Math.PI*2,0,.55),glassDoor);dg.rotation.x=Math.PI/2;dg.position.set(r*1.05,0,-.04);dg.scale.z=.45;door.add(dg)
  const hl=new T.Mesh(new T.BoxGeometry(.03,.12,.04),chrome);hl.position.set(r*2.02,0,.02);door.add(hl)
  for(const hy of[-.08,.08]){const hi=new T.Mesh(new T.CylinderGeometry(.015,.015,.05,8),chrome);hi.position.set(-.01,hy,0);door.add(hi)}
  g.updateWorldMatrix(true,true);body.updateWorldMatrix(true,false);world.addMesh(body,{id,kind:'furniture'})
  if(running)drums.push({drum,sp:(dryer?2.2:3.4)*(R()<.5?1:-1),ph:R()*6,thump:R(),body})
  return g}
 for(let i=0;i<6;i++)for(let row=0;row<2;row++)mkMachine(`dryer.${i}${row}`,v(-4.2+i*.86,row*.92,-Z+.38),0,.82,.9,.72,true,(i+row)%3!==1)
 for(let i=0;i<5;i++)mkMachine(`washer.${i}`,v(-X+.42,0,-2.2+i*.78),Math.PI/2,.74,.95,.78,false,i%2===0)
 // ---- folding counter, cape stack (the scene folds the top cape), baskets ----
 const counterM=toon({map:TEX.wood(o.seed+8,'#8a6a4a')}),capeM=toon({map:capeTex(o.seed+9),rim:.3,rimColor:'#ffffff',side:T.DoubleSide})
 K.box([3,.06,1.1],counterM,v(2.2,.95,-.3),{id:'counter.top',kind:'furniture'})
 K.box([2.9,.9,1],toon({color:'#4a5a5c'}),v(2.2,.46,-.3),{id:'counter.base',kind:'furniture'})
 const capeStack=new T.Group();capeStack.position.set(3.2,.98,-.3);root.add(capeStack)
 for(let i=0;i<6;i++){const m=new T.Mesh(new RoundedBoxGeometry(.5,.034,.42,3,.014),capeM);m.position.y=i*.036+.018;m.rotation.y=(R()-.5)*.08;m.castShadow=true;capeStack.add(m)
  const tr=new T.Mesh(new T.BoxGeometry(.5,.006,.012),toon({color:'#c9ced6',rim:.5}));tr.position.set(0,i*.036+.018,.21);tr.rotation.y=m.rotation.y;capeStack.add(tr)}
 for(const[x,z]of[[4.3,1.4],[-3.6,1.9]]){K.cyl(.32,.27,.42,toon({color:'#2f6ea0'}),v(x,.21,z),{id:'basket'+x,kind:'furniture',seg:16});K.cyl(.28,.28,.1,toon({color:'#e6dcc6'}),v(x,.4,z),{seg:14})}
 // ---- the cape rack on wheels (TOWER ORDER tags); the scene pushes it with set({rack}) ----
 const rack=new T.Group();root.add(rack);const RX=-2.4,RZ=1.5
 const rodM=toon({color:'#9ea3ae',rim:.5,rimColor:'#ffffff'})
 const rod=new T.Mesh(new T.CylinderGeometry(.02,.02,3.2,8),rodM);rod.rotation.z=Math.PI/2;rod.position.set(0,1.85,0);rack.add(rod)
 for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.02,.02,1.85,8),rodM);p.position.set(s*1.6,.95,0);rack.add(p)
  const b=new T.Mesh(new T.BoxGeometry(.05,.04,.6),rodM);b.position.set(s*1.6,.06,0);rack.add(b)
  for(const z of[-.28,.28]){const w=new T.Mesh(new T.CylinderGeometry(.04,.04,.03,10),dark);w.rotation.x=Math.PI/2;w.position.set(s*1.6,.04,z);rack.add(w)}}
 const capes=[],tagM=toon({map:tagTex(o.seed+10)})
 for(let i=0;i<14;i++){const g=new T.Group();g.position.set(-1.5+i*.23,1.85,0);rack.add(g)
  const hook=new T.Mesh(new T.TorusGeometry(.035,.008,6,10,Math.PI),rodM);hook.position.y=.02;g.add(hook)
  const geo=new T.PlaneGeometry(.55,1.15,6,10);geo.translate(0,-.62,0)
  const m=new T.Mesh(geo,capeM);m.rotation.y=Math.PI/2+(R()-.5)*.2;m.castShadow=true;g.add(m)
  const tag=new T.Mesh(new T.PlaneGeometry(.1,.05),tagM);tag.position.set(.02,-.12,.03);tag.rotation.y=Math.PI/2;g.add(tag)
  capes.push({g,m,base:geo.attributes.position.array.slice(),ph:R()*6})}
 let rackX=0
 rack.position.set(RX,0,RZ);rack.updateWorldMatrix(true,true)
 const rackSolid=world.addBox('rack',v(RX,1,RZ),v(3.3,2,.62),{kind:'furniture',dynamic:true})
 // ---- steam press, TV, vending machine, chairs, posters, cat clock, notice board ----
 K.box([1.2,.9,.7],toon({color:'#5e6a70'}),v(4.2,.45,-2.4),{id:'press',kind:'furniture'})
 const pressLid=K.box([1.1,.12,.6],steel,v(4.2,1.05,-2.4),{cast:true})
 const pressSteam=FX.smokeColumn(root,{origin:v(4.2,1.12,-2.4),height:1.1,rate:8,width:.08,scale:.4,life:1.8,wind:v(.05,0,.15),seed:o.seed+11,colors:['#f2f4f8','#c4cad6','#8a93a6'],heat:0})
 const tvC=document.createElement('canvas');tvC.width=480;tvC.height=270;const tvT=new T.CanvasTexture(tvC);tvT.colorSpace=T.SRGBColorSpace
 const tv=new T.Group();tv.position.set(4.55,2.45,-2.9);tv.rotation.y=-Math.PI/4;root.add(tv)
 const tvBox=new T.Mesh(new T.BoxGeometry(.95,.58,.12),dark);tvBox.castShadow=true;tv.add(tvBox)
 const tvFace=new T.Mesh(new T.PlaneGeometry(.88,.5),new T.MeshBasicMaterial({map:tvT,toneMapped:false}));tvFace.position.z=.065;tv.add(tvFace)
 K.box([.06,.4,.06],dark,v(4.75,2.85,-3.1),{cast:false})
 tv.updateWorldMatrix(true,true);world.addMesh(tvBox,{id:'tv',kind:'prop'})
 const tvLight=new T.PointLight('#c8a0ff',6,4,2);tvLight.position.set(4.2,2.3,-2.5);root.add(tvLight);lights.push(tvLight)
 K.box([.9,1.9,.75],toon({color:'#2e5a8a',rim:.3}),v(X-.5,.95,1.6),{id:'vending',kind:'furniture'})
 const vendFace=K.mesh(new T.PlaneGeometry(.6,1.2),emit('#b8e0ff',.8),v(X-.5,1.15,1.6),{rot:[0,-Math.PI/2,0],cast:false});vendFace.position.x=X-.94
 for(let i=0;i<4;i++){const cp=v(-1.3+i*.62,0,-1.9),ch=new T.Group();ch.position.copy(cp);root.add(ch)
  const pm=toon({color:['#d9a23a','#c45a3a','#2f6ea0','#d9a23a'][i],rim:.2})
  for(const[gx,gy,gz,sx,sy,sz]of[[0,.44,0,.44,.05,.42],[0,.72,-.19,.44,.46,.04],[-.19,.22,-.18,.03,.44,.03],[.19,.22,-.18,.03,.44,.03],[-.19,.22,.18,.03,.44,.03],[.19,.22,.18,.03,.44,.03]]){const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),pm);m.position.set(gx,gy,gz);m.castShadow=true;ch.add(m)}
  world.addBox('chair'+i,cp.clone().setY(.48),v(.46,.96,.46),{kind:'furniture'})}
 const posters=[['WASH 3.50','#2f4a6e','#d9a23a'],['DRY 25¢','#7a2c2c','#efe8da'],['LOST SOCKS','#3d6b6b','#f2c230']]
 posters.forEach(([t,a,b],i)=>K.mesh(new T.PlaneGeometry(.5,.7),toon({map:posterTex(o.seed+20+i,t,a,b)}),v(X-.02,1.9,-1.6+i*.75),{rot:[0,-Math.PI/2,0],cast:false}))
 const clock=new T.Group();clock.position.set(1.8,2.55,-Z+.02);root.add(clock)
 const face=new T.Mesh(new T.CircleGeometry(.22,24),toon({color:'#f2ecd8'}));clock.add(face)
 for(const s of[-1,1]){const ear=new T.Mesh(new T.ConeGeometry(.07,.12,3),toon({color:'#22252e'}));ear.position.set(s*.13,.24,0);clock.add(ear)}
 const handM=new T.Mesh(new T.BoxGeometry(.015,.16,.01),dark);handM.geometry.translate(0,.08,0);handM.position.z=.01;clock.add(handM)
 const handH=new T.Mesh(new T.BoxGeometry(.02,.11,.01),dark);handH.geometry.translate(0,.055,0);handH.position.z=.012;clock.add(handH)
 const tail=new T.Mesh(new T.BoxGeometry(.03,.22,.01),toon({color:'#22252e'}));tail.geometry.translate(0,-.11,0);tail.position.set(0,-.22,0);clock.add(tail)
 // ---- ceiling: tube lights (one flickers), a fan, a smoke detector ----
 const tubes=[],tubeOn=emit('#f4f8ff',1.6)
 for(const[x,z]of[[-2.5,-1.6],[1,-1.6],[-2.5,1.2],[1,1.2],[3.6,0]]){const m=K.mesh(new T.BoxGeometry(1.3,.05,.12),x===1&&z===1.2?emit('#f4f8ff',1.6):tubeOn,v(x,H-.06,z),{cast:false});tubes.push(m)}
 const flick=tubes[3]
 const keyL=[];for(const[x,z]of[[-2.5,-1.6],[1,-1.6],[-2.5,1.2],[3.6,0]]){const L=new T.PointLight('#fff1d8',9,9,2);L.position.set(x,H-.3,z);root.add(L);lights.push(L);keyL.push(L)}
 const flickL=new T.PointLight('#fff1d8',9,9,2);flickL.position.set(1,H-.3,1.2);root.add(flickL);lights.push(flickL)
 const shadowKey=new T.SpotLight('#fff1d8',22,14,.9,.8,1.5);shadowKey.position.set(1.5,H-.1,-.3);shadowKey.target.position.set(1.5,0,-.3);shadowKey.castShadow=true;shadowKey.shadow.mapSize.set(1024,1024);shadowKey.shadow.bias=-.0005;root.add(shadowKey,shadowKey.target);lights.push(shadowKey)
 const fan=new T.Group();fan.position.set(-.8,H-.35,0);root.add(fan)
 for(let i=0;i<4;i++){const b=new T.Mesh(new T.BoxGeometry(.7,.01,.12),toon({color:'#8a6a4a'}));b.position.x=.38;const arm=new T.Group();arm.rotation.y=i*Math.PI/2;arm.add(b);fan.add(arm)}
 K.cyl(.02,.02,.3,dark,v(-.8,H-.18,0),{cast:false})
 const cool=new T.HemisphereLight('#9fb4d8','#3a3028',.55);root.add(cool);lights.push(cool)
 const streetL=new T.SpotLight('#9fb8e8',10,14,.9,.9,1.5);streetL.position.set(-1,2.2,Z+3);streetL.target.position.set(-1,0,0);root.add(streetL,streetL.target);lights.push(streetL)
 const motes=FX.motes(root,{box:[v(-4.5,.3,-3),v(4.5,3,3)],count:120,seed:o.seed+12,color:'#fff4dc'})
 function update(t,cam=o.camera){
  for(const d of drums){d.drum.rotation.z=t*d.sp+d.ph;d.body.position.x=.0015*Math.sin(t*31+d.ph)}
  // the flickering tube: bursts
  const fb=noise1(t*11,3)>-.1?1:.15+.3*Math.abs(noise1(t*31,4)),k=1-Math.max(0,noise1(t*.8,9))*(1-fb)
  flick.material.color.setScalar(1.6*k);flickL.intensity=9*k
  for(const[i,L]of keyL.entries())L.intensity=9*(1+.03*noise1(t*50,i))
  fan.rotation.y=t*3.1
  handM.rotation.z=-t*.4;handH.rotation.z=-t*.033-1.1;tail.rotation.z=Math.sin(t*3.2)*.35
  pressLid.position.y=1.05+.02*Math.max(0,Math.sin(t*.9))
  galaFrame(tvC.getContext('2d'),480,270,t);tvT.needsUpdate=true;tvLight.intensity=6*(.8+.3*Math.max(0,Math.sin(t*7)))
  // passing car every 7 s, right to left, headlights sweeping the room
  const cu=((t+2.5)%7)/7,cx=12-26*smoother(cu,0,.55);car.position.set(cx,0,9);car.rotation.y=Math.PI;hl.intensity=cu<.6?260:0;car.visible=cu<.6
  // rack and capes
  rack.position.set(RX+rackX,0,RZ);rack.updateWorldMatrix(true,true);rackSolid.c.set(RX+rackX,1,RZ)
  for(const c of capes){const p=c.m.geometry.attributes.position,b=c.base,sw=.04+.05*Math.min(1,Math.abs(rackSpeed))
   for(let i=0;i<p.count;i++){const y=b[i*3+1],k=Math.min(1,-y/1.2);p.setZ(i,(Math.sin(t*2.1+c.ph+y*2)*sw-rackSpeed*.12)*k*k)}p.needsUpdate=true}
  for(const b of outside)b.update(t)
  SKY.update(t,cam)
  if(cam){pressSteam.update(t,cam);motes.update(t,cam);outRain.update(t,cam)}
 }
 let rackSpeed=0
 return {root,lights,rack,capeStack,tv,capeMat:capeM,
  anchors:{counter:v(2.2,.98,-.3),counterFront:v(2.2,0,.65),capeTop:v(3.2,.98+6*.036,-.3),rack:v(RX,0,RZ),rackFront:v(RX,0,RZ+.75),tv:tv.position.clone(),window:v(-1.35,1.6,Z),door:v(2.95,0,Z),press:v(4.2,0,-2.4)},
  walkable:{min:v(-4.2,0,-2.2),max:v(4.4,0,3)},
  set(p){if(p.rack!=null){rackSpeed=p.rackSpeed??0;rackX=p.rack}},
  update}
}
