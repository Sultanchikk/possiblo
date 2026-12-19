// Alley behind the bakery + its street mouth (original design; villain_body sets 2 and street_night / c01).
// The alley runs along -z from the street (z > 0) between brick walls at x = +-AL.HW; at the far end it turns right
// (a car can leave round the corner). Clutter: a dumpster with a liftable lid, puddles (liftable water via fx/rain),
// a steaming grate, a fire escape, pipes with drips, the bakery back door with a flickering sign, bin bags, bins,
// a cat on a bin, crates, tyre marks (shown by set({tyres})). The street: wet asphalt, kerbs, sodium lamps, the
// opposite shop fronts, a traffic light, cars passing both ways with headlight sweeps. Every solid is in the World.
// alley(scene, world, {seed, camera}) -> {root, anchors, walkable, lid, puddles, rain, lights, set({lid,lift,tyres,tail,cat}), update(t, cam)}
// Y up, metres.
import * as T from 'three'
import {v,rng,noise1,smooth,smoother} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,speckle,edge,scratches} from './toon.js'
import * as FX from '../fx/toonfx.js'
import {rain} from '../fx/rain.js'
import {vehicle} from './vehicles.js'
import {building} from './buildings.js'
import {cat as catProp,binBag} from './props.js'
import {sky} from './sky.js'

export const AL={HW:2.2,Z0:3.2,Z1:-16,H:9,STREET:[5.6,13.5]}
const SODIUM='#ffb45a'
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const rgba=(c,a)=>{const k=new T.Color(c);return `rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`}
const brick=(seed,base='#5a3a34')=>paint(1024,1024,seed,(g,w,h,r)=>{g.fillStyle='#2a2226';g.fillRect(0,0,w,h)
 const bw=64,bh=24;for(let y=0,row=0;y<h;y+=bh,row++)for(let x=-(row%2)*bw/2;x<w;x+=bw){const c=new T.Color(base).offsetHSL((r()-.5)*.03,(r()-.5)*.1,(r()-.5)*.09)
  g.fillStyle='#'+c.getHexString();g.fillRect(x+2,y+2,bw-4,bh-4);g.fillStyle=rgba('#000',.12*r());g.fillRect(x+2,y+bh-7,bw-4,5)}
 blotch(g,w,h,r,30,'#0d0a10',.25,30,140);blotch(g,w,h,r,10,'#3c4a3e',.12,20,90)    // grime, moss
 for(let i=0;i<20;i++){const x=r()*w,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,rgba('#0a0810',.0));gr.addColorStop(1,rgba('#0a0810',.35));g.fillStyle=gr;g.fillRect(x,r()*h*.4,2+r()*5,h)}  // rain streaks
 const gr=g.createLinearGradient(0,h,0,h*.82);gr.addColorStop(0,rgba('#08060c',.6));gr.addColorStop(1,rgba('#08060c',0));g.fillStyle=gr;g.fillRect(0,0,w,h)})
const asphalt=seed=>paint(1024,1024,seed,(g,w,h,r)=>{g.fillStyle='#1b1f2a';g.fillRect(0,0,w,h);speckle(g,w,h,r,7000,'#3a4152',.08,.3,.5,1.6);blotch(g,w,h,r,30,'#090b12',.3,40,180);scratches(g,w,h,r,30,'#0b0d14',.4,80,2)})
const signTex=seed=>paint(512,160,seed,(g,w,h)=>{g.fillStyle='#2a1a1a';g.fillRect(0,0,w,h);g.strokeStyle='#ff9ab0';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#ffd0dc';g.font='italic bold 70px serif';g.textAlign='center';g.fillText('Hollis Bakery',w/2,h*.68)},{repeat:false})
const shopsTex=seed=>paint(2048,512,seed,(g,w,h,r)=>{g.fillStyle='#161b28';g.fillRect(0,0,w,h)
 const names=['NIGHT PHARMACY','KEY & SHOE','NOODLE BAR','PRINT SHOP','DELI 24','BARBER']
 for(let i=0;i<6;i++){const x=20+i*340,lit=i!==3;g.fillStyle=lit?(i%2?'#ffbf6e':'#a8d8ff'):'#22283a';g.fillRect(x,h*.5,300,h*.45)
  g.fillStyle='#0a0c14';g.fillRect(x+145,h*.5,8,h*.45);g.fillStyle=['#7a2a2a','#2f4a6e','#a85a2a','#33465a','#2f6a4a','#5a3a6a'][i];g.fillRect(x,h*.38,300,h*.1)
  g.fillStyle='#f4ecd8';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(names[i],x+150,h*.46)}
 for(let y=20;y<h*.33;y+=60)for(let x=30;x<w;x+=80){g.fillStyle=r()<.35?'#ffbf6e':'#141a2a';g.fillRect(x,y,44,38)}})

export function alley(scene,world,opts={}){
 const o={seed:77,...opts},R=rng(o.seed*29+7),{HW,Z0,Z1,H}=AL,[S0,S1]=AL.STREET
 const root=new T.Group();root.name='alley';scene.add(root)
 const K=kit(root,world),lights=[]
 const brickM=toon({map:brick(o.seed+1)}),brick2=toon({map:brick(o.seed+2,'#4a3a3a')}),asphM=toon({map:asphalt(o.seed+3)}),dark=toon({color:'#1b1e26'})
 const conc=toon({map:TEX.concrete(o.seed+4,'#2e3446',2)}),steel=toon({color:'#3a4150',rim:.3,rimColor:'#ffcf96'})
 // ---- ground ----
 K.arch('floor.alley','floor',v(-HW-.2,-.3,Z1-4),v(14,0,Z0),conc,4,4,{cast:false})
 K.arch('floor.walk','floor',v(-30,-.3,Z0),v(30,0,S0),conc,4,4,{cast:false})
 K.arch('floor.street','floor',v(-30,-.3,S0),v(30,0,S1+6),asphM,8,8,{cast:false})
 K.box([60,.14,.3],toon({color:'#5a6274'}),v(0,.07,S0),{cast:false});K.box([60,.14,.3],toon({color:'#5a6274'}),v(0,.07,S1),{cast:false})
 const lineM=toon({color:'#d9d2b8'});for(let x=-28;x<28;x+=4)K.box([2,.005,.14],lineM,v(x,.004,(S0+S1)/2),{cast:false})
 // ---- buildings: the alley walls, the street facades either side of the mouth, the far end ----
 K.arch('wall.L','wall',v(-HW-.4,0,Z1-4),v(-HW,H,Z0),brickM,4,4)
 K.arch('wall.R','wall',v(HW,0,Z1+3),v(HW+.4,H,Z0),brick2,4,4)
 K.arch('wall.end','wall',v(-HW-.4,0,Z1-4.4),v(14,H,Z1-4),brickM,4,4)
 K.arch('wall.cornerR','wall',v(HW,0,Z1+2.6),v(14,H,Z1+3),brick2,4,4)
 const blds=[building(root,world,{id:'bldg.streetL',min:v(-30,0,-2),max:v(-HW-.4,14,Z0),faces:['+z'],seed:o.seed+40,style:'brick',shops:true,night:true})
,building(root,world,{id:'bldg.streetR',min:v(HW+.4,0,-2),max:v(30,14,Z0),faces:['+z'],seed:o.seed+41,style:'stone',shops:true,night:true})]
 blds.push(building(root,null,{min:v(-30,0,S1+5.6),max:v(30,16,S1+12),faces:['-z'],seed:o.seed+42,style:'concrete',shops:true,night:true}))
 world.addBox('bldg.opposite',v(0,7,S1+6.2),v(60,14,1),{kind:'wall'})
 const SKY=sky(root,{preset:'night_storm',seed:o.seed+60,rMin:110,rMax:290})   // 3D cloud deck over the roofs, city glow, far lightning
 // ---- alley clutter ----
 // dumpster (body + liftable lid) against the right wall
 const DP=v(HW-.75,0,-8)
 const dumpM=toon({map:TEX.metal(o.seed+6,'#2f5a4a',{rust:true}),rim:.3,rimColor:'#ffcf96'})
 K.box([1.3,1.2,2],dumpM,DP.clone().setY(.62),{id:'dumpster',kind:'prop'})
 for(const z of[-.95,.95])K.box([1.36,.08,.08],steel,DP.clone().add(v(0,1.1,z)),{cast:false})
 for(const x of[-.5,.5])for(const z of[-.8,.8])K.cyl(.07,.07,.08,dark,DP.clone().add(v(x,.05,z)),{seg:10})
 const lid=new T.Group();lid.position.copy(DP).add(v(-.65,1.24,0));root.add(lid)
 const lidM=new T.Mesh(new T.BoxGeometry(1.36,.06,2.04),toon({color:'#1f2a2a',rim:.3}));lidM.position.x=.65;lidM.castShadow=true;lid.add(lidM)
 const lidSolid=world.addBox('dumpster.lid',DP.clone().add(v(0,1.27,0)),v(1.36,.06,2.04),{kind:'prop',dynamic:true})
 // puddles (also used by fx/rain lift)
 const puddles=[{p:v(-.4,0,-7.6),r:1.1},{p:v(.9,0,-5.2),r:.6},{p:v(-1.2,0,-11),r:.8},{p:v(.3,0,-2),r:.7},{p:v(-.6,0,-13.4),r:.9}]
 const pm=new T.MeshBasicMaterial({color:'#5a6c92',transparent:true,opacity:.14,depthWrite:false})
 for(const pd of puddles){const m=K.mesh(new T.CircleGeometry(pd.r,28),pm,pd.p.clone().setY(.01),{rot:[-Math.PI/2,0,0],cast:false});m.scale.y=.75}
 // grate with steam
 const GR=v(-1.1,0,-4);K.box([.9,.015,.6],toon({color:'#14161c'}),GR.clone().setY(.008),{cast:false})
 for(let i=0;i<6;i++)K.box([.04,.02,.58],steel,GR.clone().add(v(-.38+i*.15,.016,0)),{cast:false})
 const steam=FX.smokeColumn(root,{origin:GR.clone().setY(.03),height:1.7,rate:8,width:.12,scale:.6,life:2.2,wind:v(.1,0,.2),seed:o.seed+7,colors:['#8d98ae','#606a82','#3c4458'],heat:0})
 // bakery back door, step, sign
 const BD=v(-HW+.02,0,-6.2)
 K.box([.12,2.2,1.05],toon({color:'#5a2f2a',rim:.2}),BD.clone().add(v(.06,1.1,0)),{id:'bakery.door',kind:'wall'})
 K.box([.6,.15,1.3],conc,BD.clone().add(v(.3,.075,0)),{id:'bakery.step',kind:'prop'})
 const signM=new T.MeshBasicMaterial({map:signTex(o.seed+8),toneMapped:false})
 const sign=K.mesh(new T.PlaneGeometry(1.4,.44),signM,BD.clone().add(v(.04,2.65,0)),{rot:[0,Math.PI/2,0],cast:false})
 const signL=new T.PointLight('#ff9ab0',6,6,2);signL.position.copy(BD).add(v(.6,2.6,0));root.add(signL);lights.push(signL)
 const lampL=new T.SpotLight(SODIUM,40,14,.95,.7,1.6);lampL.position.copy(BD).add(v(.4,3.2,.8));lampL.target.position.set(.3,0,-7);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.bias=-.0006;root.add(lampL,lampL.target);lights.push(lampL)
 K.box([.4,.1,.3],steel,BD.clone().add(v(.2,3.25,.8)),{cast:false});K.mesh(new T.SphereGeometry(.12,10,6,0,6.283,0,Math.PI/2),emit(SODIUM,1.7),BD.clone().add(v(.25,3.2,.8)),{rot:[Math.PI,0,0],cast:false})
 // fire escape on the left wall
 // fire escape: grated landings on brackets, railings (top rail, mid rail, balusters), a stair between the landings
 // with treads and stringers, a drop ladder below the first landing, a window behind each landing
 const feM=toon({color:'#1d2028',rim:.35,rimColor:'#ffcf96'})
 const grT=paint(256,256,o.seed+50,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#1d2028';for(let x=0;x<w;x+=16)g.fillRect(x,0,5,h);for(let y=0;y<h;y+=32)g.fillRect(0,y,w,4)},{repeat:true});grT.repeat.set(2,6)
 const grM=new T.MeshToonMaterial({map:grT,transparent:true,alphaTest:.5,side:T.DoubleSide})
 const FX0=-HW,LZ0=-11.5,LZ1=-8.5,LW=.95
 for(const y of[3.6,6.4]){const g=K.mesh(new T.PlaneGeometry(LW,LZ1-LZ0),grM,v(FX0+LW/2,y,(LZ0+LZ1)/2),{rot:[-Math.PI/2,0,0]});world.addBox('fe.'+y,v(FX0+LW/2,y-.03,(LZ0+LZ1)/2),v(LW,.06,LZ1-LZ0),{kind:'prop'})
  K.box([.05,.06,LZ1-LZ0],feM,v(FX0+LW,y,(LZ0+LZ1)/2),{cast:false});K.box([LW,.06,.05],feM,v(FX0+LW/2,y,LZ0),{cast:false});K.box([LW,.06,.05],feM,v(FX0+LW/2,y,LZ1),{cast:false})
  for(const z of[LZ0+.2,LZ1-.2]){const b=K.box([.04,.04,.6],feM,v(FX0+.3,y-.25,z),{cast:false});b.rotation.z=.75}   // brackets into the wall
  for(const yy of[.5,1.0])K.box([.04,.04,LZ1-LZ0],feM,v(FX0+LW,y+yy,(LZ0+LZ1)/2),{cast:false})
  for(let z=LZ0;z<=LZ1+.01;z+=.12)K.box([.018,1.0,.018],feM,v(FX0+LW,y+.5,z),{cast:false})
  for(const z of[LZ0,LZ1])for(let x=FX0+.12;x<FX0+LW;x+=.12)K.box([.018,1.0,.018],feM,v(x,y+.5,z),{cast:false})
  K.mesh(new T.PlaneGeometry(1.1,1.5),new T.MeshBasicMaterial({color:y<5?'#ffbf6e':'#1a2030',toneMapped:false}),v(FX0+.005,y+1.1,(LZ0+LZ1)/2),{rot:[0,Math.PI/2,0],cast:false})}
 {const a=v(FX0+LW/2,3.6,LZ1-.15),b=v(FX0+LW/2,6.4,LZ0+.15),n=14   // the stair from the lower to the upper landing
  for(const dx of[-.38,.38]){const m=K.mesh(new T.BoxGeometry(.04,.14,a.distanceTo(b)),feM,a.clone().lerp(b,.5).add(v(dx,0,0)));m.lookAt(b.clone().add(v(dx,0,0)))}
  for(let k=1;k<n;k++){const p=a.clone().lerp(b,k/n);K.box([.74,.03,.2],feM,p,{cast:false})}}
 const ladder=new T.Group();ladder.position.set(FX0+.6,1.0,LZ0+.35);root.add(ladder)
 for(const x of[-.2,.2]){const m=new T.Mesh(new T.BoxGeometry(.035,2.6,.035),feM);m.position.set(x,1.3,0);ladder.add(m)}
 for(let y=.1;y<2.6;y+=.3){const m=new T.Mesh(new T.CylinderGeometry(.012,.012,.4,6),feM);m.rotation.z=Math.PI/2;m.position.set(0,y,0);ladder.add(m)}
 // pipes with a drip, a gutter
 const pipeM=toon({map:TEX.metal(o.seed+9,'#5a4a3e',{rust:true,edge:false})})
 K.cyl(.06,.06,H,pipeM,v(HW-.1,H/2,-3.2),{seg:10});K.cyl(.05,.05,H,pipeM,v(-HW+.1,H/2,-13),{seg:10})
 K.mesh(new T.CylinderGeometry(.07,.07,4.4,10),pipeM,v(HW-.12,4.2,-5.4),{rot:[Math.PI/2,0,0],cast:false})
 // bins, bags, crates, the cat
 const binM=toon({color:'#2b3640',rim:.25})
 K.cyl(.3,.27,.95,binM,v(-HW+.4,.48,-11.8),{id:'bin.a',kind:'prop',seg:14});K.cyl(.32,.32,.06,binM,v(-HW+.4,.97,-11.8),{seg:14})
 K.cyl(.3,.27,.95,binM,v(HW-.4,.48,-11.2),{id:'bin.b',kind:'prop',seg:14})
 for(const[x,z,sz,k]of[[HW-.55,-6.4,.42,0],[HW-.45,-5.9,.35,1],[HW-.8,-6.1,.3,2],[-HW+.5,-3,.38,3],[-HW+.45,-2.5,.3,4]]){const b=binBag(root,{seed:o.seed+k,size:sz});b.position.set(x,0,z);world.addCylinder('bag'+x+z,v(x,sz*.65,z),sz*.9,sz*1.3,{kind:'prop'})}
 for(const[x,z]of[[HW-.45,-12.6],[HW-.45,-13.3]])K.box([.6,.45,.5],toon({map:TEX.wood(o.seed+10,'#6a4a30')}),v(x,.23,z),{id:'crate'+z,kind:'prop'})
 const cat=catProp(root,{seed:3});cat.root.position.set(-HW+.4,1.0,-11.8);cat.root.rotation.y=Math.PI*.6
 // tyre marks (two black arcs to the far corner) and the tail lights of the leaving car
 const tyreM=new T.MeshBasicMaterial({color:'#050507',transparent:true,opacity:0,depthWrite:false})
 const tyres=[-.45,.45].map(dx=>{const c=new T.CatmullRomCurve3([v(.2+dx,.012,-6),v(.4+dx,.012,-10),v(1.2+dx,.012,-13.2),v(4+dx,.012,-14.2)]);const g=new T.TubeGeometry(c,40,.11,3,false);g.scale(1,.05,1);const m=new T.Mesh(g,tyreM);root.add(m);return m})
 const tail=new T.Group();root.add(tail)
 const tailCar=vehicle(tail,'sedan',{color:'#16181e',seed:o.seed+12,lights:1});tailCar.root.rotation.y=Math.PI/2
 const tailL=new T.PointLight('#ff2a1a',0,8,2);tailL.position.set(0,1,2.8);tail.add(tailL);lights.push(tailL)
 // ---- street: sodium lamps, traffic light, passing cars ----
 const poleM=toon({color:'#22262f',rim:.3,rimColor:'#ffcf96'})
 const lampXs=[-12,-4.5,5,13]
 for(const x of lampXs){K.cyl(.08,.12,6.5,poleM,v(x,3.25,S0-.6),{id:'slamp'+x,kind:'prop',seg:10});K.box([.8,.07,.07],poleM,v(x,6.4,S0-.25),{cast:false})
  K.mesh(new T.SphereGeometry(.22,12,6,0,6.283,0,Math.PI/2),emit(SODIUM,1.8),v(x,6.3,S0+.1),{rot:[Math.PI,0,0],cast:false})
  const L=new T.PointLight(SODIUM,45,18,2);L.position.set(x,6,S0+.3);root.add(L);lights.push(L)}
 K.cyl(.07,.07,4,poleM,v(HW+1.2,2,S0-.5),{id:'tlight',kind:'prop',seg:8})
 K.box([.3,.85,.25],dark,v(HW+1.2,4.3,S0-.5),{cast:false})
 const tl=['#ff3020','#ffb020','#30ff80'].map((c,i)=>K.mesh(new T.CircleGeometry(.08,12),emit(c,1.6),v(HW+1.2,4.55-i*.25,S0-.37),{cast:false}))
 const traffic=[0,1,2].map(i=>{const g=new T.Group();root.add(g)
  vehicle(g,['hatch','taxi','van'][i],{color:['#7a2c2c',undefined,'#2b3f6b'][i],seed:o.seed+20+i,lights:1})
  const hl=new T.SpotLight('#fff2d0',0,26,.45,.6,1.4);hl.position.set(2.3,.7,0);hl.target.position.set(10,0,0);g.add(hl,hl.target);lights.push(hl)
  return {g,hl,dir:i===1?-1:1,lane:i===1?S0+2.2:S1-2.2,per:6+i*1.7,ph:i*2.3}})
 const hemi=new T.HemisphereLight('#3a4a66','#1d2433',.6);root.add(hemi);lights.push(hemi)
 const streetKey=new T.DirectionalLight('#9fb4e8',.35);streetKey.position.set(-6,14,20);root.add(streetKey);lights.push(streetKey)
 const R2=rain(root,{area:new T.Box3(v(-30,0,Z1-4),v(30,12,S1+5)),density:1,seed:o.seed+11,puddles,
  edges:[{a:v(HW-.12,4.15,-3.4),b:v(HW-.12,4.15,-7.4),rate:1.2},{a:DP.clone().add(v(-.66,1.27,-.9)),b:DP.clone().add(v(-.66,1.27,.9)),rate:2,floor:0},{a:v(-HW+.9,3.57,-11.4),b:v(-HW+.9,3.57,-8.6),rate:1.5}]})
 let lidK=0,tyreK=0,tailK=-1,catLook=0
 function update(t,cam=o.camera){
  // flickering bakery sign
  const f=noise1(t*7,2)>-.25?1:.2+.3*Math.abs(noise1(t*23,3));signM.color.setScalar(f);signL.intensity=6*f
  if(cam)steam.update(t,cam)
  // cat: breathes, tail swishes, turns its head toward the walker (catLook 0..1)
  cat.update(t,{look:catLook})
  // dumpster lid lift (gravity hum) with a wobble; world solid follows
  const a=lidK*.03+lidK*.01*Math.sin(t*9);lid.position.y=DP.y+1.24+lidK*.035;lid.rotation.z=a;lidSolid.c.set(DP.x,1.27+lidK*.035,DP.z)
  tyreM.opacity=.85*tyreK
  // leaving car: tailK 0..1 drives it from the bend round the corner; < 0 hidden
  tail.visible=tailK>=0;tailL.intensity=tailK>=0?25:0
  if(tailK>=0){const c=new T.CatmullRomCurve3([v(.6,0,-12.6),v(1.6,0,-14),v(4.5,0,-14.4),v(9,0,-14.4)]),u=smoother(tailK,0,1),p=c.getPointAt(u),tn=c.getTangentAt(u);tail.position.copy(p);tail.rotation.y=Math.atan2(tn.x,tn.z)+Math.PI}
  // traffic both ways
  for(const c of traffic){const u=((t+c.ph)%c.per)/c.per,x=-34+68*u;c.g.position.set(c.dir*x,0,c.lane);c.g.rotation.y=c.dir>0?0:Math.PI;c.hl.intensity=120}
  const cyc=(t%9)/9;tl.forEach((m,i)=>m.visible=(i===0&&cyc<.45)||(i===1&&cyc>=.45&&cyc<.55)||(i===2&&cyc>=.55))
  for(const b of blds)b.update(t)
  SKY.update(t,cam)
  if(cam)R2.update(t,cam)
 }
 return {root,lights,lid,puddles,rain:R2,
  anchors:{dumpster:DP.clone(),valeSeat:DP.clone().add(v(-.95,0,.2)),grate:GR.clone(),bakeryDoor:BD.clone(),mouth:v(0,0,Z0-.4),kerb:v(-1,0,S0-.5),streetWalk0:v(-11,0,S0-1.2),cat:cat.root.position.clone(),corner:v(1.6,0,-14)},
  walkable:{min:v(-HW+.3,0,Z1+.5),max:v(HW-.3,0,Z0)},
  set(p){if(p.lid!=null)lidK=p.lid;if(p.lift!=null)R2.lift(p.lift,p.liftPrev);if(p.tyres!=null)tyreK=p.tyres;if(p.tail!=null)tailK=p.tail;if(p.cat!=null)catLook=p.cat},
  update}
}
