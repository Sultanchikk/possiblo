// Vale's penthouse (original design; villain_body set 4 / c02): the 60th-floor bedroom at dawn and its marble
// bathroom. Bedroom: a floor-to-ceiling glass wall over the city, a low bed with silk sheets (a separate grid the
// scene can float and settle), a chair with the long dark coat thrown over it (wine lining), a rug, a side table,
// a long low cabinet, art, a floor lamp. Outside: a balcony rail, near towers, two skyline layers, river haze,
// a dawn sky with drifting clouds, a helicopter and traffic streams far below. Bathroom (x > 4.6): marble walls,
// a real mirror (Reflector), double sink, vanity light strip, towel, the door frame 1.95 m high (Vale bumps it).
// penthouse(scene, world, {seed, mirror}) -> {root, anchors, walkable, sheet, coat, mirror, lights, set({float}), update(t, cam)}
// Y up, metres. Bedroom x in [-4.5, 4.5], z in [-3.5, 3.5]; the glass wall at z = +3.5; bathroom x in [4.6, 8].
import * as T from 'three'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {v,rng,noise1,smooth} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,speckle,edge} from './toon.js'
import {facade} from './plaza.js'
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const marble=seed=>paint(1024,1024,seed,(g,w,h,r)=>{g.fillStyle='#e9e6e0';g.fillRect(0,0,w,h);blotch(g,w,h,r,20,'#c9c2b8',.25,40,180)
 for(let i=0;i<26;i++){g.strokeStyle=`rgba(120,110,100,${.15+.25*r()})`;g.lineWidth=.6+r()*2;g.beginPath();let x=r()*w,y=r()*h,a=r()*6;g.moveTo(x,y);for(let k=0;k<30;k++){a+=(r()-.5)*.5;x+=Math.cos(a)*14;y+=Math.sin(a)*14;g.lineTo(x,y)}g.stroke()}
 g.strokeStyle='rgba(90,85,80,.5)';g.lineWidth=2;for(let x=0;x<=w;x+=256)g.strokeRect(x,0,256,512),g.strokeRect(x,512,256,512)})
const dawnSky=seed=>paint(1024,512,seed,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5a6a90');gr.addColorStop(.55,'#d9a5a0');gr.addColorStop(.8,'#ffc89a');gr.addColorStop(1,'#ffe2c0');g.fillStyle=gr;g.fillRect(0,0,w,h)
 const sun=g.createRadialGradient(w*.25,h*.82,0,w*.25,h*.82,120);sun.addColorStop(0,'rgba(255,245,220,1)');sun.addColorStop(1,'rgba(255,220,180,0)');g.fillStyle=sun;g.fillRect(0,0,w,h)},{repeat:false})
const cloudTex=seed=>paint(1024,256,seed,(g,w,h,r)=>{g.clearRect(0,0,w,h);for(let i=0;i<9;i++){const x=r()*w,y=h*(.3+.4*r());for(let k=0;k<6;k++){g.fillStyle=`rgba(${240-k*6},${200-k*8},${200-k*6},.85)`;g.beginPath();g.ellipse(x+k*34,y+(r()-.5)*16,46+r()*30,16+r()*8,0,0,7);g.fill()}
 g.fillStyle='rgba(120,110,150,.4)';g.fillRect(x,y+10,200,8)}},{repeat:true})
export function penthouse(scene,world,opts={}){
 const o={seed:60,mirror:true,...opts},R=rng(o.seed*31+9),X=4.5,Z=3.5,H=3.4,BX=8
 const root=new T.Group();root.name='penthouse';scene.add(root)
 const K=kit(root,world),lights=[],live=[]
 const floorM=toon({map:TEX.planks(o.seed+1,'#4a3a32',{n:7})}),wallM=toon({map:TEX.wall(o.seed+2,'#cfc8bc')}),marbleM=toon({map:marble(o.seed+3)})
 K.arch('floor','floor',v(-X-.2,-.2,-Z-.2),v(BX+.2,0,Z+.2),floorM,3,3,{cast:false})
 K.arch('ceiling','ceiling',v(-X-.2,H,-Z-.2),v(BX+.2,H+.2,Z+.2),toon({color:'#e2ddd2'}),4,4)
 K.wall('wall.back','x',-X-.2,BX+.2,-Z-.1,.2,H,wallM,4)
 K.wall('wall.left','z',-Z,Z,-X-.1,.2,H,wallM,4)
 K.wall('wall.bath','z',-Z,Z,X+.1,.2,H,wallM,4,[{a0:-2.2,a1:-1.3,y0:0,y1:1.95}])        // door to the bathroom, 1.95 m high
 K.wall('wall.bathEnd','z',-Z,Z,BX+.1,.2,H,marbleM,3)
 K.wall('wall.bathFront','x',X,BX+.2,Z+.1,.2,H,marbleM,3)
 // glass wall: mullions, a thin sill, the glass (camera may see through), balcony rail outside
 const mul=toon({color:'#2a2c34',rim:.4,rimColor:'#ffd9b0'})
 for(let x=-X;x<=X+.01;x+=1.5)K.box([.07,H,.1],mul,v(x,H/2,Z),{id:'mullion'+x,kind:'wall'})
 K.box([2*X,.08,.12],mul,v(0,.04,Z),{cast:false})
 world.addBox('glasswall',v(0,H/2,Z+.02),v(2*X,H,.03),{kind:'glass',blocksCamera:false})
 K.mesh(new T.PlaneGeometry(2*X,H),new T.MeshBasicMaterial({color:'#ffe2c0',transparent:true,opacity:.06,depthWrite:false}),v(0,H/2,Z+.02),{rot:[0,Math.PI,0],cast:false})
 K.box([2*X+2,.05,1.6],toon({color:'#3a3c44'}),v(0,-.02,Z+.9),{cast:false})
 for(let x=-X-1;x<=X+1;x+=.12)K.box([.02,1.05,.02],mul,v(x,.52,Z+1.65),{cast:false});K.box([2*X+2,.05,.06],mul,v(0,1.06,Z+1.65),{cast:false})
 // the city at dawn below: near towers (lit tops), two skylines, river haze, sky, clouds, helicopter, traffic streams
 const sky=K.mesh(new T.PlaneGeometry(900,320),new T.MeshBasicMaterial({map:dawnSky(o.seed+4),fog:false}),v(0,40,420),{rot:[0,Math.PI,0],cast:false})
 const clouds=[0,1].map(i=>{const t=cloudTex(o.seed+5+i);t.wrapS=T.RepeatWrapping;const m=K.mesh(new T.PlaneGeometry(800,120),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}),v(0,60+i*40,380-i*30),{rot:[0,Math.PI,0],cast:false});return {m,t,sp:.004+.003*i}})
 const glow=facade(o.seed+6,'#000','glow',.12)
 const city=(n,r0,r1,h0,h1,col,haze,seed)=>{const rr=rng(seed);for(let i=0;i<n;i++){const x=(rr()-.5)*r1*2.2,z=r0+rr()*(r1-r0),w=8+rr()*22,h=h0+rr()*(h1-h0),y=-190+h/2
  const m=new T.Mesh(new T.BoxGeometry(w,h,w),new T.MeshToonMaterial({color:new T.Color(col).lerp(new T.Color('#e8c8c0'),haze)}));m.position.set(x,y,z);root.add(m)
  const wn=new T.Mesh(new T.PlaneGeometry(w*.9,h*.95),new T.MeshBasicMaterial({map:glow,transparent:true,opacity:.35*(1-haze),blending:T.AdditiveBlending,depthWrite:false}));wn.position.set(x,y,z-w/2-.05);wn.rotation.y=Math.PI;root.add(wn)}}
 city(14,40,110,120,210,'#3a3f52',.15,o.seed+7);city(40,120,260,80,190,'#4a4e66',.45,o.seed+8);city(60,260,400,60,160,'#6a6a86',.75,o.seed+9)
 K.mesh(new T.PlaneGeometry(1000,500),new T.MeshBasicMaterial({color:'#8a8aa6',transparent:true,opacity:.35,depthWrite:false}),v(0,-150,220),{rot:[-Math.PI/2,0,0],cast:false})
 // traffic streams far below: two lines of light dots moving
 const NT=160,tr=new T.InstancedMesh(new T.SphereGeometry(.6,6,4),emit('#fff2d0',1.8),NT),tr2=new T.InstancedMesh(new T.SphereGeometry(.6,6,4),emit('#ff4a3a',1.6),NT);for(const m of[tr,tr2]){m.frustumCulled=false;root.add(m)}
 const heli=new T.Group();root.add(heli);const hb=new T.Mesh(new T.CapsuleGeometry(1.2,3,4,8),toon({color:'#2a2e3a'}));hb.rotation.z=Math.PI/2;heli.add(hb);const rot=new T.Mesh(new T.BoxGeometry(9,.1,.4),toon({color:'#1a1a20'}));rot.position.y=1.4;heli.add(rot)
 const hl=new T.Mesh(new T.SphereGeometry(.4,6,4),emit('#ff3020',2));hl.position.set(-2,-.6,0);heli.add(hl)
 // bedroom furniture: bed + silk sheet grid, pillows, side tables, chair with the coat, rug, cabinet, art, floor lamp
 const BED=v(-.8,0,-1.4)
 K.box([2.2,.32,2.3],toon({color:'#2a2a32'}),BED.clone().add(v(0,.16,0)),{id:'bed',kind:'furniture'})
 K.box([2.4,1.1,.12],toon({map:TEX.fabric(o.seed+10,'#3a3a46')}),BED.clone().add(v(0,.65,-1.15)),{id:'headboard',kind:'furniture'})
 K.rbox([2.1,.2,2.2],toon({color:'#efe9df'}),BED.clone().add(v(0,.42,0)))
 for(const s of[-.5,.5])K.rbox([.8,.16,.42],toon({color:'#f4efe6'}),BED.clone().add(v(s,.6,-.85)))
 const sg=new T.PlaneGeometry(2.25,1.7,18,14);sg.rotateX(-Math.PI/2);const silk=toon({color:'#d9d2e6',rim:.6,rimColor:'#ffffff',side:T.DoubleSide})
 const sheet=K.mesh(sg,silk,BED.clone().add(v(0,.54,.25)),{});const sbase=sg.attributes.position.array.slice()
 for(const s of[-1.45,1.45]){K.box([.5,.5,.45],toon({map:TEX.wood(o.seed+11,'#3a2a22')}),BED.clone().add(v(s,.25,-.9)),{id:'side'+s,kind:'furniture'})
  K.mesh(new T.CylinderGeometry(.12,.16,.3,16,1,true),emit('#ffe2c0',.9),BED.clone().add(v(s,.72,-.9)),{cast:false})}
 const CH=v(2.4,0,-.6)
 K.box([.75,.42,.7],toon({color:'#5a4a40'}),CH.clone().add(v(0,.21,0)),{id:'chair',kind:'furniture'});K.box([.75,.6,.12],toon({color:'#5a4a40'}),CH.clone().add(v(0,.72,-.3)))
 const coat=new T.Group();coat.position.copy(CH).add(v(0,.45,.0));root.add(coat)
 const coatM=toon({color:'#2b2b33',rim:.4,rimColor:'#ffd9b0'}),lin=toon({color:'#5a1a2a',side:T.DoubleSide})
 const c1=new T.Mesh(new T.BoxGeometry(.8,.08,.7),coatM);coat.add(c1);const c2=new T.Mesh(new T.BoxGeometry(.7,.6,.06),coatM);c2.position.set(0,.3,-.33);coat.add(c2)
 const c3=new T.Mesh(new T.PlaneGeometry(.5,.55),lin);c3.position.set(.05,-.25,.36);coat.add(c3);const c4=new T.Mesh(new T.BoxGeometry(.6,.5,.05),coatM);c4.position.set(-.05,-.22,.38);c4.rotation.x=.15;coat.add(c4)
 K.mesh(new T.PlaneGeometry(3.2,2.4),toon({map:TEX.rug(o.seed+12,'#3a2a3a','#b9a27a','#1d2433')}),v(-.6,.01,.8),{rot:[-Math.PI/2,0,0],cast:false})
 K.box([3,.5,.45],toon({map:TEX.wood(o.seed+13,'#2a2020')}),v(-1.5,.25,-Z+.3),{id:'cabinet',kind:'furniture'})
 K.mesh(new T.PlaneGeometry(1.4,1),toon({map:TEX.poster(o.seed+14,1)}),v(-X+.02,1.8,.4),{rot:[0,Math.PI/2,0],cast:false})
 K.cyl(.02,.02,1.7,toon({color:'#2a2a30'}),v(-X+.5,.85,2.6),{id:'flamp',kind:'prop',seg:6});K.mesh(new T.CylinderGeometry(.18,.25,.3,16,1,true),emit('#ffe2c0',.8),v(-X+.5,1.75,2.6),{cast:false})
 // bathroom: double sink on a marble counter, the mirror, vanity strip, towel, a window slot with the city
 const BC=v(6.3,0,-Z+.35)
 K.box([2.6,.85,.6],marbleM,BC.clone().add(v(0,.43,0)),{id:'vanity',kind:'furniture'})
 for(const s of[-.6,.6])K.cyl(.2,.16,.08,toon({color:'#f4f2ee',rim:.3}),BC.clone().add(v(s,.86,.02)),{seg:20})
 let mirror=null;const MP=v(6.3,1.62,-Z+.02)
 if(o.mirror){mirror=new Reflector(new T.PlaneGeometry(2.4,1.3),{textureWidth:1024,textureHeight:560,color:'#c9ced6'});mirror.position.copy(MP);root.add(mirror)}
 else K.mesh(new T.PlaneGeometry(2.4,1.3),toon({color:'#9aa6b8',rim:.4}),MP,{cast:false})
 K.box([2.5,.05,.06],toon({color:'#c9ced6',rim:.4}),MP.clone().add(v(0,.68,.02)),{cast:false})
 const strip=K.box([2.4,.04,.04],emit('#ffd9a8',1.5),MP.clone().add(v(0,-.7,.03)),{cast:false})
 K.rbox([.5,.7,.06],toon({map:TEX.fabric(o.seed+15,'#efe9dc')}),v(BX-.06,1.1,.6),{})
 const bathL=new T.PointLight('#e8f0ff',12,6,2);bathL.position.set(6.3,3.1,-1.5);root.add(bathL);lights.push(bathL)
 const vanL=new T.PointLight('#ffd9a8',1.6,3,2);vanL.position.copy(MP).add(v(0,-.75,.4));root.add(vanL);lights.push(vanL)
 // light: low dawn sun through the glass, a cool sky fill, a warm bounce
 const sun=new T.DirectionalLight('#ffc89a',1.4);sun.position.set(-30,12,60);sun.target.position.set(0,0,0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:120});sun.shadow.bias=-.0004;root.add(sun,sun.target);lights.push(sun)
 const hemi=new T.HemisphereLight('#b8c2cf','#5a4a40',.6);root.add(hemi);lights.push(hemi)
 let floatK=0
 function update(t,cam){
  for(const c of clouds)c.t.offset.x=t*c.sp
  const p=sheet.geometry.attributes.position
  for(let i=0;i<p.count;i++){const x=sbase[i*3],z=sbase[i*3+2],edge=Math.min(1,Math.max(Math.abs(x)/1.12,Math.abs(z)/.85))
   p.setY(i,sbase[i*3+1]+floatK*(.025+.01*Math.sin(t*2+x*3+z*2))-(1-floatK)*.03*edge*edge+.004*Math.sin(t*.8+x*2))}
  p.needsUpdate=true;sheet.geometry.computeVertexNormals()
  const M=new T.Matrix4()
  for(let i=0;i<NT;i++){const lane=i%2,u=((t*.02*(1+(i%7)*.1)+i/NT)%1),x=-300+600*(lane?1-u:u);M.makeTranslation(x,-188,90+(i%5)*20+lane*6);(lane?tr2:tr).setMatrixAt(i,M)}
  tr.instanceMatrix.needsUpdate=tr2.instanceMatrix.needsUpdate=true
  heli.position.set(-120+t*6,-20+3*Math.sin(t*.5),160);rot.rotation.y=t*25;hl.visible=Math.sin(t*4)>0
  strip.material.color.set('#ffd9a8').multiplyScalar(1.5*(1+.02*noise1(t*9,3)))
 }
 return {root,lights,sheet,coat,mirror,
  anchors:{bed:BED.clone(),bedSit:BED.clone().add(v(0,.5,.4)),bedSide:BED.clone().add(v(1.3,0,.6)),glass:v(0,1.6,Z-.6),chair:CH.clone(),coatPocket:CH.clone().add(v(.1,.3,.4)),bathDoor:v(X,0,-1.75),mirror:MP.clone(),mirrorStand:MP.clone().setY(0).add(v(0,0,1.05))},
  walkable:{min:v(-3.5,0,-.2),max:v(7.6,0,2.8)},
  set(p){if(p.float!=null)floatK=p.float},update}
}
