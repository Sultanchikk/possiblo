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
import {building} from './buildings.js'
import {helicopter} from './props.js'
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
 // the city 190 m below: real buildings in far mode (dawn: windows mostly dark, some lit), three depths
 const blds=[],city=(n,r0,r1,h0,h1,seed)=>{const rr=rng(seed);for(let i=0;i<n;i++){const x=(rr()-.5)*r1*2.2,z=r0+rr()*(r1-r0),w=10+rr()*22,d=10+rr()*20,h=h0+rr()*(h1-h0)
  blds.push(building(root,null,{min:v(x-w/2,-190,z-d/2),max:v(x+w/2,-190+h,z+d/2),faces:['-z',x>0?'-x':'+x'],seed:seed+i,style:['glass','concrete','stone','brick'][i%4],mode:'far',night:false,lit:.12,crown:rr()<.25}))}}
 city(14,40,110,120,210,o.seed+7);city(36,120,260,80,190,o.seed+8);city(50,260,400,60,160,o.seed+9)
 K.mesh(new T.PlaneGeometry(1000,500),new T.MeshBasicMaterial({color:'#8a8aa6',transparent:true,opacity:.35,depthWrite:false}),v(0,-150,220),{rot:[-Math.PI/2,0,0],cast:false})
 // traffic streams far below: two lines of light dots moving
 const NT=160,tr=new T.InstancedMesh(new T.SphereGeometry(.6,6,4),emit('#fff2d0',1.8),NT),tr2=new T.InstancedMesh(new T.SphereGeometry(.6,6,4),emit('#ff4a3a',1.6),NT);for(const m of[tr,tr2]){m.frustumCulled=false;root.add(m)}
 const heli=helicopter(root,{color:'#2a3a5a'});heli.root.scale.setScalar(1.4)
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
 // Vale's long coat thrown over the chair: one cloth sheet draped over the back rest, the seat and down the front,
 // charcoal outside, wine satin lining inside (two-sided), sleeves hanging, the collar standing, a pocket with the note's corner
 const coat=new T.Group();coat.position.copy(CH);root.add(coat)
 const coatM=toon({color:'#2b2b33',rim:.45,rimColor:'#ffd9b0'}),lin=toon({color:'#6a1e30',rim:.6,rimColor:'#ffb0c0',side:T.BackSide})
 const drape=(u,w)=>{   // u: 0 = hem at the back (floor), 1 = hem at the front; w: -1..1 across. returns local point over the chair
  const L=2.1,s=u*L,x=w*.42*(1+.12*Math.sin(u*9+w*2))
  if(s<.55)return v(x,.12+s*1.25,-.36-.05*Math.sin(s*6))                            // hanging down behind the back rest
  if(s<.85){const k=(s-.55)/.3;return v(x,.82+.08*Math.sin(Math.PI*k),-.36+.36*k)} // over the top of the back rest
  if(s<1.15){const k=(s-.85)/.3;return v(x,.82-.36*k,-.02+.02*k)}                 // down the inside of the back rest
  if(s<1.6){const k=(s-1.15)/.45;return v(x,.47+.015*Math.sin(k*12+w*5),.0+.36*k)} // across the seat, soft folds
  const k=(s-1.6)/.5;return v(x*(1+.15*k),.47-.42*k*k-.0*k,.36+.06*k+.03*Math.sin(w*7))}   // falling off the front edge
 const U=40,Wn=12,pos=[],idx=[],uv=[]
 for(let j=0;j<=U;j++)for(let i=0;i<=Wn;i++){const p=drape(j/U,i/Wn*2-1);pos.push(p.x,p.y,p.z);uv.push(i/Wn,j/U)}
 for(let j=0;j<U;j++)for(let i=0;i<Wn;i++){const a=j*(Wn+1)+i,b=a+1,c=a+Wn+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(pos,3));cg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));cg.setIndex(idx);cg.computeVertexNormals()
 for(const m of[coatM,lin]){const x=new T.Mesh(cg,m);x.castShadow=true;x.receiveShadow=true;coat.add(x)}
 for(const sgn of[-1,1]){const c=new T.CatmullRomCurve3([v(sgn*.4,.84,-.3),v(sgn*.5,.6,-.42),v(sgn*.52,.3,-.44),v(sgn*.5,.12,-.4)]);const sl=new T.Mesh(new T.TubeGeometry(c,16,.065,10,false),coatM);sl.castShadow=true;coat.add(sl)
  const cuff=new T.Mesh(new T.TorusGeometry(.065,.012,6,14),coatM);cuff.position.copy(c.getPoint(1));cuff.rotation.x=Math.PI/2;coat.add(cuff)}
 const collar=new T.Mesh(new T.CylinderGeometry(.2,.22,.12,16,1,true,Math.PI*.2,Math.PI*1.6),coatM);collar.material.side=T.DoubleSide;collar.position.set(0,.93,-.32);collar.rotation.x=-.3;coat.add(collar)
 const pocket=new T.Mesh(new T.BoxGeometry(.22,.04,.012),coatM);pocket.position.set(.18,.42,.66);pocket.rotation.x=-1.2;coat.add(pocket)
 const corner=new T.Mesh(new T.PlaneGeometry(.06,.04),toon({color:'#e9e2cf',side:T.DoubleSide}));corner.position.set(.2,.45,.64);corner.rotation.set(-1.1,.2,.3);coat.add(corner)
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
  for(const b of blds)b.update(t)
  heli.root.position.set(-120+t*6,-20+3*Math.sin(t*.5),160);heli.root.rotation.y=Math.PI;heli.update(t)
  strip.material.color.set('#ffd9a8').multiplyScalar(1.5*(1+.02*noise1(t*9,3)))
 }
 return {root,lights,sheet,coat,mirror,
  anchors:{bed:BED.clone(),bedSit:BED.clone().add(v(0,.5,.4)),bedSide:BED.clone().add(v(1.3,0,.6)),glass:v(0,1.6,Z-.6),chair:CH.clone(),coatPocket:CH.clone().add(v(.18,.42,.66)),bathDoor:v(X,0,-1.75),mirror:MP.clone(),mirrorStand:MP.clone().setY(0).add(v(0,0,1.05))},
  walkable:{min:v(-3.5,0,-.2),max:v(7.6,0,2.8)},
  set(p){if(p.float!=null)floatK=p.float},update}
}
