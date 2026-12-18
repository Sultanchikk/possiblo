// Interior set kit: room(scene, world, opts) -> {root, anchors, lights, walkable, update(t)}
// opts = {type:'apartment'|'warehouse', seed, time:'day'|'night', size:[w,d], openSide:'south'|null}
// Floor at y=0, origin at the room centre, north = -z, south = +z (the usual camera side).
// Every solid is registered in the World (walls/floor/ceiling block the camera; furniture and props block limbs and bodies).
// Doorways and windows are real openings: the walls are split around them.
// The scene must create its studio with {shadows:true}: the key light casts the window/door gobo through real geometry.
import * as T from 'three'
import {v,rng,noise1,sat} from '../core.js'
import {toon,paint,TEX,edge,blotch,scratches} from './toon.js'
import {kit} from './kit.js'

export function room(scene,world,opts={}){
 const o={type:'apartment',seed:1,time:'day',openSide:'south',...opts}
 const root=new T.Group();root.name='room.'+o.type;scene.add(root)
 const f=o.type==='warehouse'?warehouse:o.type==='apartment'?apartment:null
 if(!f)throw Error('room: unknown type '+o.type)
 const r=f(root,world,o);r.root=root;return r
}

// ---------- shared painted bits ----------
const sky=(seed,night,city=true)=>paint(1024,512,seed,(g,w,h,r)=>{
 const gr=g.createLinearGradient(0,0,0,h)
 if(night){gr.addColorStop(0,'#070b22');gr.addColorStop(.7,'#1d2752');gr.addColorStop(1,'#3a3a66')}else{gr.addColorStop(0,'#7fa9de');gr.addColorStop(.75,'#cfe0f2');gr.addColorStop(1,'#f3ead8')}
 g.fillStyle=gr;g.fillRect(0,0,w,h)
 if(!night)for(let i=0;i<7;i++){g.fillStyle='rgba(255,255,255,.55)';const x=r()*w,y=h*(.1+.3*r());for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*28,y+(r()-.5)*10,40+r()*30,12+r()*8,0,0,7);g.fill()}}
 else for(let i=0;i<80;i++){g.fillStyle=`rgba(220,230,255,${.3+.5*r()})`;g.fillRect(r()*w,r()*h*.5,1.5,1.5)}
 if(!city)return
 for(const[layer,col,wc]of[[0,night?'#161c3a':'#a6b4cc',.0],[1,night?'#0c1028':'#7a88a3',1]]){
  let x=-20;while(x<w){const bw=40+r()*90,bh=h*(.25+.35*r())*(layer?1.1:.8);g.fillStyle=col;g.fillRect(x,h-bh,bw,bh)
   if(wc)for(let yy=h-bh+10;yy<h-8;yy+=16)for(let xx=x+6;xx<x+bw-8;xx+=13){const lit=night?r()<.32:r()<.15;g.fillStyle=lit?(night?(r()<.8?'#ffb35c':'#9fd0ff'):'#dfe8f5'):(night?'#141832':'#6c7892');g.fillRect(xx,yy,7,9)}
   x+=bw+r()*6}}
})
const glassMat=()=>new T.MeshBasicMaterial({color:'#9fc3ff',transparent:true,opacity:.08,depthWrite:false})
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)})
// instanced boxes (books, cartons): items [{p,s,ry,c}] -> one InstancedMesh with per-instance colour
function instBoxes(parent,items,mat){
 const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,items.length),M=new T.Matrix4(),q=new T.Quaternion(),col=new T.Color()
 items.forEach((it,i)=>{q.setFromEuler(new T.Euler(it.rx||0,it.ry||0,it.rz||0));M.compose(it.p,q,it.s);m.setMatrixAt(i,M);m.setColorAt(i,col.set(it.c||'#ffffff'))})
 m.castShadow=m.receiveShadow=true;parent.add(m);return m
}
function addLight(root,lights,l,pos,target){l.position.copy(pos);root.add(l);if(target){l.target.position.copy(target);root.add(l.target)}lights.push(l);return l}
function shadowDir(l,ext,size=2048){l.castShadow=true;l.shadow.mapSize.set(size,size);const c=l.shadow.camera;c.left=-ext;c.right=ext;c.top=ext;c.bottom=-ext;c.near=.5;c.far=80;l.shadow.bias=-.0004;l.shadow.normalBias=.015}

// =====================================================================================
// APARTMENT: living room, window with blinds (west), doorway to a warm kitchen (north), open south side.
// =====================================================================================
function apartment(root,world,o){
 const R=rng(o.seed*131+7),night=o.time==='night',K=kit(root,world)
 const W=o.size?.[0]||7,D=o.size?.[1]||6,H=2.7,th=.12,lights=[],live=[]
 const x0=-W/2,x1=W/2,z0=-D/2,z1=D/2
 // ---- materials ----
 const M={
  floor:toon({map:TEX.planks(o.seed+1,'#8d5f3e',{n:10,worn:true})}),
  wall:toon({map:TEX.wall(o.seed+2,'#8494b8',{patches:true})}),
  wallE:toon({map:TEX.wall(o.seed+3,'#7f8fb4')}),
  ceil:toon({map:TEX.wall(o.seed+4,'#c9cde0'),color:'#b8bdd4'}),
  trim:toon({color:'#e4e2da',map:paint(64,64,5,(g,w,h)=>{g.fillStyle='#e8e5dc';g.fillRect(0,0,w,h);edge(g,w,h,4,.5)})}),
  wood:toon({map:TEX.wood(o.seed+6,'#6b4529'),rim:.25}),
  woodL:toon({map:TEX.wood(o.seed+7,'#b08158'),rim:.25}),
  fabric:toon({map:TEX.fabric(o.seed+8,'#4f6f7d'),rim:.35}),
  fabricD:toon({map:TEX.fabric(o.seed+9,'#3c5664'),rim:.3}),
  pillow:toon({map:TEX.fabric(o.seed+10,'#d9873e'),rim:.4,rimColor:'#ffd9a0'}),
  pillow2:toon({map:TEX.fabric(o.seed+11,'#8a5a8f'),rim:.4}),
  throwB:toon({map:TEX.fabric(o.seed+12,'#c9b79a',{edge:false}),rim:.3}),
  chair:toon({map:TEX.fabric(o.seed+13,'#7d4b3c'),rim:.35}),
  metal:toon({map:TEX.metal(o.seed+14,'#30333f'),rim:.4}),
  metalL:toon({map:TEX.metal(o.seed+15,'#c8ccd8'),rim:.3}),
  black:toon({color:'#1a1b24',rim:.2}),
  plastic:toon({color:'#e8e4da',rim:.3}),
  rug:toon({map:TEX.rug(o.seed+16)}),
  leaf:toon({color:'#3f7a4a',rim:.35,rimColor:'#c8ffb0'}),
  leafD:toon({color:'#2d5a3a',rim:.3}),
  pot:toon({map:TEX.metal(o.seed+17,'#b0603a',{edge:true}),rim:.25}),
  soil:toon({color:'#2e2018'}),
  orange:toon({color:'#f08a2a',rim:.4,rimColor:'#ffe0a0'}),
  ceramic:toon({color:'#d7dde8',rim:.35}),
  paper:toon({map:paint(256,256,18,(g,w,h,r)=>{g.fillStyle='#e9e4d6';g.fillRect(0,0,w,h);g.fillStyle='#c8453b';g.fillRect(0,0,w,h*.3);g.fillStyle='#1c2238';for(let i=0;i<8;i++)g.fillRect(14,h*.38+i*18,w*(.4+.5*r()),6);g.fillStyle='#58c4c0';g.fillRect(w*.55,h*.5,w*.35,h*.35)},{repeat:false}),rim:.2}),
 }
 const kWarm=c=>toon({map:c.map,emissive:'#ff9a4a',emissiveMap:c.map,emissiveIntensity:.42})
 // ---- shell ----
 K.arch('floor','floor',v(x0-th,-.12,z0-th),v(x1+th,0,z1+.02),M.floor,2.0,2.0)
 K.arch('ceiling','ceiling',v(x0-th,H,z0-th),v(x1+th,H+.12,z1),M.ceil,3,3)
 const dX=x1-1.45,dw=.95,dH=2.1,wZ=-1.05,ww=1.75,wy0=.85,wy1=2.25
 K.wall('wall.north','x',x0-th,x1+th,z0-th/2,th,H,M.wall,3.2,[{a0:dX-dw/2,a1:dX+dw/2,y0:0,y1:dH}])
 K.wall('wall.west','z',z0,z1,x0-th/2,th,H,M.wall,3.2,[{a0:wZ-ww/2,a1:wZ+ww/2,y0:wy0,y1:wy1}])
 K.wall('wall.east','z',z0,z1,x1+th/2,th,H,M.wallE,3.2)
 if(o.openSide!=='south')K.wall('wall.south','x',x0-th,x1+th,z1+th/2,th,H,M.wall,3.2)
 // skirting boards + ceiling cornice (decor, inside the wall's skin depth so not registered)
 for(const[a,b,c,d]of[[x0,z0+.012,x1,z0+.012],[x0+.012,z0,x0+.012,z1],[x1-.012,z0,x1-.012,z1]]){
  const len=Math.hypot(c-a,d-b),along=Math.abs(c-a)>Math.abs(d-b)
  K.box(along?[len,.09,.024]:[.024,.09,len],M.trim,v((a+c)/2,.045,(b+d)/2),{cast:false})
  K.box(along?[len,.06,.05]:[.05,.06,len],M.trim,v((a+c)/2,H-.03,(b+d)/2),{cast:false})}
 // ---- doorway: frame + open door leaf into the kitchen ----
 for(const s of[-1,1])K.box([.07,dH+.05,th+.05],M.trim,v(dX+s*(dw/2+.035),(dH+.05)/2,z0-th/2),{cast:true})
 K.box([dw+.21,.07,th+.05],M.trim,v(dX,dH+.035,z0-th/2))
 const door=new T.Group();door.position.set(dX+dw/2,0,z0-th);door.rotation.y=-1.35;root.add(door)
 const doorMat=toon({map:paint(256,512,19,(g,w,h,r)=>{g.fillStyle='#d9d4c6';g.fillRect(0,0,w,h);g.strokeStyle='rgba(40,30,40,.45)';g.lineWidth=5;g.strokeRect(30,30,w-60,h*.42);g.strokeRect(30,h*.5,w-60,h*.45);edge(g,w,h,6,.55)},{repeat:false}),rim:.2})
 const leaf=K.box([dw-.04,dH-.02,.04],doorMat,v(-(dw-.04)/2,dH/2,-.02),{parent:door});K.box([.03,.03,.12],M.metalL,v(-dw+.14,1.0,-.02),{parent:door})
 leaf.updateWorldMatrix(true,false);world.addMesh(leaf,{id:'door.leaf',kind:'furniture'})
 // ---- kitchen (warm background room behind the doorway) ----
 const kx0=dX-1.6,kx1=x1,kz1=z0-th,kz0=kz1-2.6
 const kFloor=kWarm({map:TEX.tiles(o.seed+20,'#cbbd9c',{n:8,checker:true})}),kWall=kWarm({map:TEX.wall(o.seed+21,'#d8b98a')}),kTile=kWarm({map:TEX.tiles(o.seed+22,'#e8e2d4',{n:12,grout:4,groutColor:'#9a948a'})})
 const kCab=kWarm({map:TEX.wood(o.seed+23,'#5f7f78')}),kTop=kWarm({map:TEX.wood(o.seed+24,'#c9b79a')})
 K.arch('kitchen.floor','floor',v(kx0-th,-.12,kz0-th),v(kx1+th,0,kz1),kFloor,1.6,1.6)
 K.arch('kitchen.ceiling','ceiling',v(kx0-th,H,kz0-th),v(kx1+th,H+.12,kz1),kWall,3,3)
 K.wall('kitchen.wall.north','x',kx0-th,kx1+th,kz0-th/2,th,H,kWall,3.2)
 K.wall('kitchen.wall.west','z',kz0,kz1,kx0-th/2,th,H,kWall,3.2)
 K.wall('kitchen.wall.east','z',kz0,kz1,kx1+th/2,th,H,kWall,3.2)
 // counter run along the north wall + upper cabinets + backsplash
 const cx0=kx0+.85,cx1=kx1-.02,cz=kz0+.31
 K.box([cx1-cx0,.86,.6],kCab,v((cx0+cx1)/2,.43,cz),{id:'kitchen.counter',kind:'furniture'})
 K.box([cx1-cx0+.02,.04,.64],kTop,v((cx0+cx1)/2,.88,cz+.02))
 for(let x=cx0+.3;x<cx1-.1;x+=.6){K.box([.012,.7,.005],M.black,v(x,.45,cz+.302),{cast:false});K.box([.14,.02,.03],M.metalL,v(x-.12,.8,cz+.31),{cast:false})}
 K.box([cx1-cx0,.62,.04],kTile,v((cx0+cx1)/2,1.21,kz0+.02),{cast:false})
 K.box([cx1-cx0,.7,.34],kCab,v((cx0+cx1)/2,1.95,kz0+.17),{id:'kitchen.upper',kind:'furniture'})
 // fridge
 K.box([.7,1.85,.66],kWarm({map:TEX.metal(o.seed+25,'#e6e2d8')}),v(kx0+.4,.925,kz0+.36),{id:'kitchen.fridge',kind:'furniture'})
 K.box([.025,.5,.04],M.metalL,v(kx0+.7,1.3,kz0+.71),{cast:false});K.box([.12,.16,.005],kWarm({map:TEX.poster(26,2)}),v(kx0+.3,1.45,kz0+.695),{cast:false})
 // kettle, pots, jars, towel
 K.cyl(.08,.1,.22,toon({color:'#c8453b',rim:.4}),v(cx0+.5,1.01,cz),{id:'kitchen.kettle'})
 K.cyl(.13,.13,.14,M.metalL,v(cx0+1.2,.97,cz-.05),{id:'kitchen.pot'})
 for(let i=0;i<3;i++)K.cyl(.045,.045,.14+i*.03,toon({color:['#e0c080','#9fc3a0','#d9a35a'][i],rim:.3}),v(cx1-.5+i*.12,.97+i*.015,kz0+.1))
 K.box([.3,.4,.01],kWarm({map:TEX.fabric(27,'#c8453b')}),v(cx0+.9,.7,cz+.31),{cast:false})
 // clock on the kitchen wall + pendant lamp
 const clock=K.cyl(.16,.16,.03,toon({map:paint(128,128,28,(g,w,h)=>{g.fillStyle='#f2ede0';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#1c1a22';g.lineWidth=5;g.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;g.fillRect(64+Math.cos(a)*48-2,64+Math.sin(a)*48-2,4,4)}},{repeat:false}),rim:.2}),v(kx1-.4,2.05,kz0+.03),{rot:[Math.PI/2,0,0]})
 const kHands=[0,1].map(i=>{const m=K.box([.012,i?.1:.07,.006],M.black,v(0,i?.05:.035,0),{cast:false});const p=new T.Group();p.position.set(kx1-.4,2.05,kz0+.05);p.add(m);root.add(p);return p})
 K.cyl(.004,.004,.55,M.black,v(dX,H-.27,kz0+1.3),{cast:false})
 K.cyl(.06,.24,.18,toon({color:'#2d4a46',rim:.3,side:T.DoubleSide}),v(dX,H-.6,kz0+1.3),{open:true})
 const kBulb=K.mesh(new T.SphereGeometry(.06,12,8),emit('#ffd29a',1.4),v(dX,H-.66,kz0+1.3),{cast:false})
 // a small table + stool in view through the door
 K.box([.8,.04,.6],kTop,v(dX-.2,.74,kz0+1.55),{id:'kitchen.table.top',kind:'furniture'})
 for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])K.box([.04,.72,.04],kCab,v(dX-.2+sx*.35,.36,kz0+1.55+sz*.26),{id:`kitchen.table.leg${sx}${sz}`,kind:'furniture'})
 K.cyl(.17,.15,.04,kCab,v(dX+.5,.62,kz0+1.85),{id:'kitchen.stool.seat',kind:'furniture'});K.cyl(.02,.02,.6,M.metal,v(dX+.5,.3,kz0+1.85),{id:'kitchen.stool.leg',kind:'furniture'})
 K.cyl(.11,.09,.03,M.ceramic,v(dX-.35,.775,kz0+1.5));K.box([.22,.02,.3],M.paper,v(dX-.05,.77,kz0+1.6),{rot:[0,.4,0],cast:false})
 // warm lights: shadowed spot through the doorway (door-shaped spill on the living-room floor) + short point fill
 const kSpot=new T.SpotLight('#ffab5e',night?90:70,9,.78,.35,2);kSpot.castShadow=true;kSpot.shadow.mapSize.set(1024,1024);kSpot.shadow.bias=-.0006;kSpot.shadow.normalBias=.02
 addLight(root,lights,kSpot,v(dX-.1,H-.25,kz0+.75),v(dX-.5,0,z0+1.4))
 const kFill=addLight(root,lights,new T.PointLight('#ffb070',night?7:5,2.7,2),v(dX,H-.75,kz0+1.3))
 // ---- window (west): opening, casing, mullion, sill, glass, blinds, radiator, sky ----
 const wx=x0-th/2
 for(const s of[-1,1])K.box([.05,wy1-wy0+.1,.06],M.trim,v(x0+.02,(wy0+wy1)/2,wZ+s*(ww/2+.03)))
 K.box([.05,.06,ww+.12],M.trim,v(x0+.02,wy1+.03,wZ))
 K.box([.2,.04,ww+.16],M.trim,v(x0+.03,wy0-.02,wZ),{id:'window.sill',kind:'prop'})
 K.box([.05,wy1-wy0,.05],M.trim,v(wx,(wy0+wy1)/2,wZ));K.box([.05,.05,ww],M.trim,v(wx,wy0+(wy1-wy0)*.62,wZ))
 const glass=K.mesh(new T.PlaneGeometry(ww,wy1-wy0),glassMat(),v(wx-.01,(wy0+wy1)/2,wZ),{rot:[0,Math.PI/2,0],cast:false,recv:false})
 world.addBox('window.glass',v(wx,(wy0+wy1)/2,wZ),v(.03,wy1-wy0,ww),{kind:'glass'})
 // blinds: lowered over the upper 70 %, tilted half open -> striped gobo on the floor
 const bTop=wy1-.05,bBot=wy0+(wy1-wy0)*.32,slats=[],slatMat=toon({color:'#ece6d6',rim:.2})
 K.box([.06,.05,ww-.02],slatMat,v(x0+.06,bTop+.02,wZ))
 for(let y=bTop-.03;y>bBot;y-=.068){const s=K.mesh(new T.BoxGeometry(.058,.004,ww-.04),slatMat,v(x0+.06,y,wZ));s.userData.base=y;slats.push(s)}
 const bRail=K.box([.06,.016,ww-.03],slatMat,v(x0+.06,bBot-.01,wZ))
 for(const s of[-.6,.6])K.cyl(.002,.002,bTop-bBot,M.black,v(x0+.075,(bTop+bBot)/2,wZ+s*ww/2*.8),{cast:false})
 // radiator under the window
 const rad=new T.Group();root.add(rad)
 for(let i=0;i<14;i++)K.box([.07,.52,.05],M.metalL,v(x0+.07,.38,wZ-.6+i*.093),{parent:rad})
 world.addBox('radiator',v(x0+.07,.38,wZ),v(.08,.54,1.3),{kind:'furniture'})
 // sill pot with a small cactus
 K.cyl(.055,.045,.09,M.pot,v(x0+.08,wy0+.045,wZ+.6),{id:'window.pot'});K.cyl(.03,.035,.13,M.leaf,v(x0+.08,wy0+.15,wZ+.6))
 const skyM=new T.MeshBasicMaterial({map:sky(o.seed+30,night)})
 const skyCard=K.mesh(new T.PlaneGeometry(26,13),skyM,v(x0-7,2.2,wZ),{rot:[0,Math.PI/2,0],cast:false,recv:false})
 // key light through the window
 const sunDir=v(1,-.62,.34).normalize()
 const sun=new T.DirectionalLight(night?'#86a8ff':'#ffe8c4',night?4:7);shadowDir(sun,6.5)
 addLight(root,lights,sun,v(0,1.3,-1.3).addScaledVector(sunDir,-22),v(0,1.3,-1.3))
 const hemi=addLight(root,lights,new T.HemisphereLight(night?'#5468b0':'#a9bde8',night?'#1d1830':'#3d3550',night?.5:.7),v(0,H,0))
 // ---- TV wall (north, west of the door) ----
 const tvX=-1.0
 K.box([1.7,.46,.44],M.wood,v(tvX,.23,z0+.22),{id:'tvstand',kind:'furniture'})
 for(const s of[-1,0,1])K.box([.5,.34,.005],M.woodL,v(tvX+s*.55,.23,z0+.441),{cast:false})
 K.box([.08,.06,.25],M.black,v(tvX,.49,z0+.22),{id:'tv.foot'});K.box([.04,.18,.04],M.black,v(tvX,.58,z0+.2))
 K.box([1.28,.74,.05],M.black,v(tvX,1.03,z0+.17),{id:'tv',kind:'prop'})
 const tvTex=paint(512,288,31,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3d6fd6');gr.addColorStop(1,'#a8e0ff');g.fillStyle=gr;g.fillRect(0,0,w,h)
  g.fillStyle='#ffd45a';g.beginPath();g.arc(w*.78,h*.25,28,0,7);g.fill();g.fillStyle='#3fae6a';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=32)g.lineTo(x,h*.62+Math.sin(x*.02)*20);g.lineTo(w,h);g.fill()
  g.fillStyle='#ff6a3d';g.fillRect(w*.3,h*.45,40,60);g.fillStyle='#1c1a22';g.beginPath();g.arc(w*.3+20,h*.42,18,0,7);g.fill();g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,h-26,w,26);g.fillStyle='#fff';g.fillRect(14,h-17,w*.4,7)},{repeat:false})
 const screen=K.mesh(new T.PlaneGeometry(1.22,.68),new T.MeshBasicMaterial({map:tvTex}),v(tvX,1.03,z0+.196),{cast:false,recv:false})
 const tvGlow=addLight(root,lights,new T.PointLight('#8fbcff',1,4,2),v(tvX,1.0,z0+.8))
 K.box([.22,.04,.16],M.plastic,v(tvX-.45,.48,z0+.18),{id:'router'});const led=K.mesh(new T.SphereGeometry(.007,6,4),emit('#55ff88',2),v(tvX-.38,.49,z0+.262),{cast:false})
 K.box([.3,.06,.24],M.black,v(tvX+.5,.49,z0+.2),{id:'console'});K.box([.012,.012,.012],emit('#4ab0ff',2),v(tvX+.4,.49,z0+.322),{cast:false})
 for(const s of[-1,1])K.box([.12,.3,.14],M.black,v(tvX+s*.75,.61,z0+.12),{id:'speaker'+(s<0?'L':'R')})
 // cable from TV to wall outlet
 const cab=new T.CatmullRomCurve3([v(tvX+.3,.7,z0+.14),v(tvX+.35,.45,z0+.05),v(tvX+.5,.02,z0+.04),v(tvX+.85,.01,z0+.03),v(tvX+1.05,.25,z0+.01)])
 K.mesh(new T.TubeGeometry(cab,24,.006,5),M.black,v(0,0,0),{cast:false});K.box([.08,.12,.01],M.plastic,v(tvX+1.05,.3,z0+.005),{cast:false})
 // wall clock above TV + poster between TV and door + light switch by the door
 K.cyl(.18,.18,.04,clock.material,v(tvX,2.15,z0+.02),{rot:[Math.PI/2,0,0]})
 const lHands=[0,1].map(i=>{const p=new T.Group();p.position.set(tvX,2.15,z0+.045);p.add(K.box([.012,i?.12:.08,.006],M.black,v(0,i?.06:.04,0),{cast:false,parent:p}));root.add(p);return p})
 K.box([.5,.7,.01],toon({map:TEX.poster(o.seed+32,0)}),v(tvX+1.55,1.55,z0+.006),{cast:false,rot:[0,0,.02]})
 K.box([.07,.11,.01],M.plastic,v(dX-dw/2-.18,1.1,z0+.006),{cast:false})
 // ---- sofa (faces north, back to the open side: foreground layer) ----
 const sx=-1.0,sz=z1-1.35,sw=2.15
 K.rbox([sw,.38,.9],M.fabricD,v(sx,.25,sz),{id:'sofa.base',kind:'furniture'})
 K.rbox([sw-.4,.5,.24],M.fabricD,v(sx,.69,sz+.33),{id:'sofa.back',kind:'furniture'})
 for(const s of[-1,1])K.rbox([.22,.62,.9],M.fabric,v(sx+s*(sw/2-.11),.37,sz),{id:'sofa.arm'+(s<0?'L':'R'),kind:'furniture'})
 for(let i=0;i<2;i++){K.rbox([.84,.15,.66],M.fabric,v(sx-.43+i*.86,.515,sz-.08),{id:'sofa.seat'+i,kind:'furniture'})
  K.rbox([.82,.44,.17],M.fabric,v(sx-.43+i*.86,.8,sz+.18),{rot:[-.18,0,0],id:'sofa.cushion'+i,kind:'furniture'})}
 K.rbox([.42,.4,.13],M.pillow,v(sx-.78,.75,sz+.05),{rot:[-.25,.35,.12]});K.rbox([.38,.36,.12],M.pillow2,v(sx+.75,.74,sz+.06),{rot:[-.2,-.4,-.1]})
 K.box([.7,.03,.6],M.throwB,v(sx+.55,.605,sz-.12),{rot:[.03,.12,.04],cast:false});K.box([.7,.4,.03],M.throwB,v(sx+.58,.4,sz-.43),{rot:[.12,.15,0]})
 for(const s of[-1,1])for(const t of[-1,1])K.cyl(.025,.02,.06,M.black,v(sx+s*(sw/2-.08),.0+.03,sz+t*.38))
 K.box([.15,.03,.05],M.black,v(sx+.25,.605,sz-.1),{rot:[0,.6,0],cast:false})
 // ---- rug + coffee table + table-top clutter ----
 const tx=sx,tz=sz-1.32
 K.mesh(new T.BoxGeometry(2.3,.012,1.6),M.rug,v(tx+.15,.006,tz+.3),{cast:false})
 K.box([1.15,.045,.62],M.woodL,v(tx,.4,tz),{id:'table.top',kind:'furniture'})
 K.box([1.0,.02,.5],M.wood,v(tx,.13,tz),{id:'table.shelf',kind:'furniture'})
 for(const a of[-1,1])for(const b of[-1,1])K.box([.045,.4,.045],M.wood,v(tx+a*.52,.2,tz+b*.26),{id:`table.leg${a>0?'R':'L'}${b>0?'S':'N'}`,kind:'furniture'})
 K.box([.3,.012,.22],M.paper,v(tx-.3,.429,tz+.05),{rot:[0,.25,0],cast:false});K.box([.28,.01,.21],M.paper,v(tx-.27,.44,tz+.02),{rot:[0,-.2,0],cast:false})
 K.cyl(.045,.04,.1,M.ceramic,v(tx+.2,.47,tz-.12),{id:'mug'});K.mesh(new T.TorusGeometry(.03,.008,6,12),M.ceramic,v(tx+.25,.47,tz-.12),{rot:[0,0,0]})
 K.cyl(.14,.09,.07,M.ceramic,v(tx+.32,.458,tz+.12),{id:'bowl'})
 for(let i=0;i<3;i++)K.mesh(new T.SphereGeometry(.045,12,8),M.orange,v(tx+.3+(i-1)*.06,.5+(i===1?.03:0),tz+.12+(i%2)*.03))
 K.box([.16,.022,.045],M.black,v(tx-.05,.434,tz-.2),{rot:[0,.5,0],id:'remote'})
 K.box([.4,.05,.3],M.paper,v(tx-.1,.165,tz),{cast:false})
 // ---- armchair (turned toward the table) + side table ----
 const ac=new T.Group();ac.position.set(x1-1.75,0,tz+.35);ac.rotation.y=1.25;root.add(ac)
 K.rbox([.86,.4,.82],M.chair,v(0,.2,0),{parent:ac});K.rbox([.86,.5,.18],M.chair,v(0,.65,.33),{parent:ac,rot:[-.12,0,0]})
 for(const s of[-1,1])K.rbox([.16,.58,.82],M.chair,v(s*.36,.29,0),{parent:ac});K.rbox([.56,.12,.6],M.fabric,v(0,.46,-.06),{parent:ac})
 ac.updateWorldMatrix(true,true);world.addBox('armchair',ac.localToWorld(v(0,.45,.02)),v(.88,.9,.86),{kind:'furniture',quat:ac.quaternion})
 K.cyl(.22,.22,.03,M.woodL,v(x1-1.35,.55,tz-.55),{id:'sidetable.top',kind:'furniture'});K.cyl(.03,.12,.55,M.wood,v(x1-1.35,.27,tz-.55),{id:'sidetable.leg',kind:'furniture'})
 K.cyl(.035,.03,.18,toon({color:'#58c4c0',rim:.4}),v(x1-1.35,.66,tz-.5));K.box([.18,.03,.13],M.paper,v(x1-1.4,.58,tz-.6),{rot:[0,.7,0],cast:false})
 // ---- bookshelf (east wall) ----
 const bx=x1-.19,bz=-.45,bw=1.3,bh=2.05,bd=.34
 const shelf=new T.Group();root.add(shelf)
 for(const s of[-1,1])K.box([bd,bh,.03],M.wood,v(bx,bh/2,bz+s*(bw/2-.015)),{parent:shelf})
 K.box([.02,bh,bw],M.wood,v(x1-.01,bh/2,bz),{parent:shelf,cast:false})
 const books=[],pal=['#8a3b3b','#2f4f7a','#c79a3a','#3f6b52','#5b3f73','#d6cdb8','#273042','#a45a2a','#5d8aa8']
 for(let k=0;k<6;k++){const y=.03+k*(bh-.06)/5;K.box([bd,.03,bw-.06],M.wood,v(bx,y,bz),{parent:shelf})
  if(k===5)break
  let z=bz-bw/2+.05;const lim=bz+bw/2-.05-(R()<.5?.35:.08)
  while(z<lim){const t=.025+R()*.045,hh=.2+R()*.12,dd=.15+R()*.08
   const lean=z>lim-.12&&R()<.6?.25:0
   books.push({p:v(bx+.02,y+.015+hh/2,z+t/2+lean*.1),s:v(dd,hh,t),rx:lean,c:pal[R()*pal.length|0]});z+=t+.003}
  if(R()<.6){const h=.02+R()*.02;for(let i=0;i<3;i++)books.push({p:v(bx,y+.015+h/2+i*h,lim+.15),s:v(.2,h,.26),ry:(R()-.5)*.3,c:pal[R()*pal.length|0]})}}
 instBoxes(shelf,books,toon({map:paint(64,64,33,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h*.15,w,3);g.fillRect(0,h*.8,w,3);edge(g,w,h,4,.55)}),rim:.25}))
 world.addBox('bookshelf',v(bx,bh/2,bz),v(bd,bh,bw),{kind:'furniture'})
 K.cyl(.06,.05,.1,M.pot,v(bx,1.69,bz+.45));for(let i=0;i<5;i++)K.mesh(new T.SphereGeometry(.06,8,6),M.leaf,v(bx+(R()-.5)*.08,1.79+R()*.04,bz+.45+(R()-.5)*.1),{rot:[0,R()*3,0]})
 K.box([.02,.2,.15],toon({map:TEX.poster(34,1)}),v(bx+.05,1.33,bz+.48),{rot:[0,0,-.12]})
 // ---- plant (NW corner): pot + leaves ----
 const px=x0+.42,pz=z0+.42
 K.cyl(.2,.15,.38,M.pot,v(px,.19,pz),{id:'plant.pot',kind:'prop'});K.cyl(.19,.19,.02,M.soil,v(px,.37,pz),{cast:false})
 const leaves=new T.Group();leaves.position.set(px,.38,pz);root.add(leaves)
 for(let i=0;i<14;i++){const a=i*2.39+R(),el=.5+R()*.9,len=.45+R()*.4,stem=new T.Group();stem.rotation.set(0,a,el);leaves.add(stem)
  const lf=K.mesh(new T.SphereGeometry(1,10,6),i%3?M.leaf:M.leafD,v(len*.55,0,0),{parent:stem});lf.scale.set(len*.5,.015,.09+R()*.05)}
 world.addCylinder('plant.leaves',v(px,.85,pz),.4,.95,{kind:'prop'})
 // ---- floor lamp (by the sofa) ----
 const lx=x0+.45,lz=sz+.25
 K.cyl(.16,.18,.03,M.metal,v(lx,.015,lz));K.cyl(.014,.014,1.5,M.metal,v(lx,.77,lz))
 const shadeM=toon({color:'#efd8b0',emissive:'#ffb060',emissiveIntensity:night?.9:.35,side:T.DoubleSide,rim:.2})
 K.cyl(.14,.22,.26,shadeM,v(lx,1.58,lz),{open:true,cast:false})
 world.addCylinder('floorlamp',v(lx,.82,lz),.22,1.64,{kind:'prop'})
 const lampL=addLight(root,lights,new T.PointLight('#ffae62',night?5:1.2,4.5,2),v(lx,1.48,lz))
 // ---- by the door: shoe rack, shoes, coat hooks with a jacket, laundry basket, backpack ----
 K.box([.75,.32,.3],M.wood,v(dX+dw/2+.55,.16,z0+.16),{id:'shoerack',kind:'furniture'})
 for(let i=0;i<3;i++){const c=['#e8e4da','#2b2d3a','#c8453b'][i];for(const s of[0,1])K.box([.1,.08,.27],toon({color:c,rim:.3}),v(dX+dw/2+.3+i*.24+s*.1,.04,z0+.48+(i%2)*.05),{rot:[0,(R()-.5)*.4,0],id:`shoe${i}${s}`})}
 K.box([.5,.04,.03],M.wood,v(dX+dw/2+.55,1.7,z0+.015),{cast:false})
 const jacket=K.rbox([.42,.65,.12],toon({map:TEX.fabric(35,'#b8863a'),rim:.3}),v(dX+dw/2+.5,1.33,z0+.08),{rot:[.05,0,.04]})
 K.cyl(.22,.19,.45,toon({map:TEX.fabric(36,'#c9b79a'),rim:.3}),v(x1-.35,.225,z1-.5),{id:'laundry',kind:'prop'})
 K.rbox([.36,.12,.2],toon({map:TEX.fabric(37,'#e8e4da',{edge:false})}),v(x1-.35,.48,z1-.5),{rot:[.2,.4,.1],cast:false})
 K.rbox([.32,.42,.18],toon({map:TEX.fabric(38,'#2f6f6a'),rim:.35}),v(sx+sw/2+.25,.21,sz-.05),{rot:[-.12,.5,0],id:'backpack'})
 // framed picture on the west wall south of the window, poster on the east wall south of the shelf
 K.box([.03,.55,.8],toon({map:TEX.poster(o.seed+39,1)}),v(x0+.015,1.6,z1-1.4),{cast:false})
 K.box([.01,.72,.5],toon({map:TEX.poster(o.seed+40,2)}),v(x1-.006,1.5,z1-1.3),{cast:false,rot:[.0,0,.01]})
 // ceiling fixture
 K.cyl(.24,.2,.07,toon({color:'#e9e6f0',emissive:'#fff2d8',emissiveIntensity:night?.2:0}),v(0,H-.035,0),{cast:false})
 // ---- staging ----
 const anchors={
  centre:v(0,0,0),door:v(dX,0,z0),doorIn:v(dX,0,z0+.6),kitchen:v(dX-.2,0,kz0+1.0),
  window:v(x0+.55,0,wZ),windowLight:v(x0+1.6,0,wZ+.6),sunDir,
  sofaSeat:v(sx,.59,sz-.1),sofaSeatL:v(sx-.45,.59,sz-.1),sofaSeatR:v(sx+.45,.59,sz-.1),sofaFront:v(sx,0,sz-.72),
  tableTop:v(tx,.425,tz),tv:v(tvX,1.03,z0+.2),tvView:v(tvX,0,tz+.7),lamp:v(lx,1.48,lz),
  shelf:v(bx-.55,0,bz),armchairSeat:ac.localToWorld(v(0,.52,-.05)),plant:v(px,0,pz),
 }
 const walkable={min:v(x0+.35,0,z0+.6),max:v(x1-.5,0,z1-.25)}
 // ---- live details ----
 const tvBase=tvGlow.intensity
 function update(t){
  // TV: picture flicker (cuts every ~1.7 s, small shimmer) and its glow on the room
  const cut=Math.floor(t/1.7),sh=.85+.15*noise1(t*9,3)+.12*Math.sin(cut*2.1)
  screen.material.color.setScalar(sh);tvGlow.intensity=tvBase*(night?2.2:.9)*sh;tvGlow.color.setHSL(.6+.03*Math.sin(cut*1.3),.6,.7)
  led.visible=(Math.floor(t*7.3)%5)!==0&&noise1(t*3,9)>-.6
  // blinds sway in the window draught (shadow stripes breathe)
  slats.forEach((s,i)=>{const w=noise1(t*.7+i*.13,11)*.05;s.rotation.z=-.08+w;s.position.x=x0+.06+w*.04})
  bRail.rotation.z=noise1(t*.7,11)*.04
  // clock hands
  for(const[h,base]of[[kHands,0],[lHands,1]]){h[0].rotation.z=-(.8+t*.0015+base);h[1].rotation.z=-(t*.105+base*2)}
  lampL.intensity=(night?5:1.2)*(1+.03*noise1(t*5,4))
  kSpot.intensity=(night?90:70)*(1+.02*noise1(t*4,6))
 }
 update(0)
 return {anchors,lights,walkable,update,root}
}

// =====================================================================================
// WAREHOUSE: concrete floor, steel columns + trusses, pallet racking, barrels, high windows (west) with shafts,
// roll-up door (north) to a warm sodium-lit loading bay.
// =====================================================================================
function warehouse(root,world,o){
 const R=rng(o.seed*977+3),night=o.time==='night',K=kit(root,world)
 const W=o.size?.[0]||16,D=o.size?.[1]||12,H=6.5,th=.25,lights=[]
 const x0=-W/2,x1=W/2,z0=-D/2,z1=D/2
 const M={
  floor:toon({map:TEX.concrete(o.seed+1,'#7d8494',2)}),
  wall:toon({map:TEX.shedWall(o.seed+2,'#6d7e98')}),
  roof:toon({map:TEX.shedWall(o.seed+3,'#4b5468'),color:'#8a90a6'}),
  steel:toon({map:TEX.metal(o.seed+4,'#3d4556',{rust:true}),rim:.35}),
  yellow:toon({map:TEX.metal(o.seed+5,'#e0b83a'),rim:.3}),
  upright:toon({map:TEX.metal(o.seed+6,'#2f5fa8'),rim:.35}),
  beam:toon({map:TEX.metal(o.seed+7,'#e06a2a'),rim:.35,rimColor:'#ffd0a0'}),
  deck:toon({map:paint(128,128,8,(g,w,h)=>{g.fillStyle='#8a92a4';g.fillRect(0,0,w,h);g.fillStyle='#2a2f3c';for(let i=0;i<w;i+=16){g.fillRect(i,0,3,h);g.fillRect(0,i,w,3)}}),rim:.2}),
  pallet:toon({map:paint(256,128,9,(g,w,h,r)=>{g.fillStyle='#2a1c12';g.fillRect(0,0,w,h);for(let i=0;i<7;i++){g.fillStyle=`hsl(30,${30+r()*15}%,${42+r()*12}%)`;g.fillRect(i*37+2,0,30,h)}for(let i=0;i<7;i++){g.fillStyle='rgba(40,20,8,.4)';g.fillRect(i*37+2+r()*20,r()*h,3,8)}edge(g,w,h,4,.6)}),rim:.25}),
  box:toon({map:TEX.cardboard(o.seed+10),rim:.1}),
  wrap:toon({map:paint(256,256,17,(g,w,h,r)=>{g.fillStyle='#a8865a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(40,25,10,.7)';g.lineWidth=3;for(let y=0;y<h;y+=64)for(let x=(y/64%2)*40;x<w;x+=110)g.strokeRect(x,y,110,64)
   for(let i=0;i<26;i++){g.fillStyle=`rgba(230,240,255,${.25+.35*r()})`;g.beginPath();const y=r()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+(r()-.5)*40,w*.7,y+(r()-.5)*40,w,y+(r()-.5)*30);g.lineTo(w,y+8+r()*20);g.lineTo(0,y+6+r()*16);g.fill()}
   g.fillStyle='rgba(235,242,255,.35)';g.fillRect(0,0,w,h);g.fillStyle='#e8e2d4';g.fillRect(w*.6,h*.55,60,40);g.fillStyle='#1c1a22';for(let i=0;i<4;i++)g.fillRect(w*.6+6,h*.55+6+i*8,30+r()*20,3);edge(g,w,h,5,.5)}),rim:.35,rimColor:'#e0ecff'}),
  drumB:toon({map:TEX.metal(o.seed+11,'#2f5fa8',{rust:true,edge:false}),rim:.4}),
  drumR:toon({map:TEX.metal(o.seed+12,'#b23a2a',{rust:true,edge:false}),rim:.4,rimColor:'#ffc0a0'}),
  black:toon({color:'#1a1b24',rim:.4}),
  orange:toon({color:'#f07a22',rim:.45,rimColor:'#ffe0a0'}),
  wood:toon({map:TEX.wood(o.seed+13,'#8a6038'),rim:.25}),
  bench:toon({map:TEX.wood(o.seed+14,'#5e4a3a'),rim:.25}),
  guard:toon({map:paint(128,256,16,(g,w,h,r)=>{g.fillStyle='#16151c';g.fillRect(0,0,w,h);g.fillStyle='#e8c030';for(let y=-w;y<h+w;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+w*.6);g.lineTo(w,y+w*.6+32);g.lineTo(0,y+32);g.fill()}for(let i=0;i<70;i++){g.fillStyle=`rgba(120,110,100,${.5*r()})`;g.fillRect(r()*w,r()*h,2+r()*9,2+r()*5)}edge(g,w,h,5,.6)}),rim:.3}),
  paint:toon({map:paint(256,64,15,(g,w,h,r)=>{g.fillStyle='#e8c030';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle=`rgba(90,90,100,${.3+.5*r()})`;g.beginPath();g.ellipse(r()*w,r()*h,1+r()*6,1+r()*4,r()*3,0,7);g.fill()}})}),
 }
 const bayWarm=c=>toon({map:c.map,color:c.color,emissive:'#ff9440',emissiveMap:c.map,emissiveIntensity:.62})
 // ---- shell ----
 K.arch('floor','floor',v(x0-th,-.2,z0-th),v(x1+th,0,z1+.02),M.floor,8,8)
 K.arch('ceiling','ceiling',v(x0-th,H,z0-th),v(x1+th,H+.2,z1),M.roof,4,4)
 const winZ=[-4.5,-1.5,1.5,4.5].map(z=>z*D/12),wy0=3.9,wy1=5.7,wwid=2.2
 const dX0=1.9,dX1=6.1,dH=4.3,doorBot=3.35
 K.wall('wall.west','z',z0,z1,x0-th/2,th,H,M.wall,4,winZ.map(z=>({a0:z-wwid/2,a1:z+wwid/2,y0:wy0,y1:wy1})))
 K.wall('wall.north','x',x0-th,x1+th,z0-th/2,th,H,M.wall,4,[{a0:dX0,a1:dX1,y0:0,y1:dH}])
 K.wall('wall.east','z',z0,z1,x1+th/2,th,H,M.wall,4)
 if(o.openSide!=='south')K.wall('wall.south','x',x0-th,x1+th,z1+th/2,th,H,M.wall,4)
 // window mullions (cast the grid gobo), sills, glass
 const wx=x0-th/2
 for(const z of winZ){
  for(const k of[-1,0,1])K.box([.08,wy1-wy0,.07],M.steel,v(wx,(wy0+wy1)/2,z+k*wwid/3*1.0+(k===0?0:0)),{cast:true})
  for(const y of[wy0+.6,wy0+1.2])K.box([.07,.06,wwid],M.steel,v(wx,y,z))
  K.box([.35,.06,wwid+.1],M.steel,v(x0+.1,wy0-.03,z),{id:'window.sill.'+winZ.indexOf(z)})
  K.mesh(new T.PlaneGeometry(wwid,wy1-wy0),glassMat(),v(wx-.02,(wy0+wy1)/2,z),{rot:[0,Math.PI/2,0],cast:false,recv:false})
  world.addBox('window.glass.'+winZ.indexOf(z),v(wx,(wy0+wy1)/2,z),v(.03,wy1-wy0,wwid),{kind:'glass'})}
 K.mesh(new T.PlaneGeometry(40,18),new T.MeshBasicMaterial({map:sky(o.seed+20,night,false)}),v(x0-12,5,0),{rot:[0,Math.PI/2,0],cast:false,recv:false})
 // roll-up door: rolled drum + raised slatted curtain + guide rails
 const doorM=toon({map:paint(256,256,21,(g,w,h,r)=>{g.fillStyle='#8b96a8';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){g.fillStyle='rgba(10,10,20,.5)';g.fillRect(0,y,w,3);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,y+4,w,2)}for(let i=0;i<12;i++){g.fillStyle='rgba(110,60,20,.25)';g.fillRect(r()*w,r()*h,4+r()*10,20+r()*40)}})})
 K.arch('door.curtain','wall',v(dX0,doorBot,z0-th*.3),v(dX1,dH,z0-th*.1),doorM,2,1)
 K.cyl(.35,.35,dX1-dX0+.3,M.steel,v((dX0+dX1)/2,dH+.4,z0+.2),{rot:[0,0,Math.PI/2]})
 world.addBox('door.drum',v((dX0+dX1)/2,dH+.4,z0+.2),v(dX1-dX0+.3,.7,.7),{kind:'prop',blocksCamera:true})
 for(const[x,n]of[[dX0-.06,'L'],[dX1+.06,'R']])K.box([.12,dH,.16],M.yellow,v(x,dH/2,z0+.08),{id:'door.rail'+n,kind:'wall'})
 // hazard stripes on the floor at the door threshold
 const hz=paint(512,64,22,(g,w,h,r)=>{g.fillStyle='#1c1a22';g.fillRect(0,0,w,h);g.fillStyle='#e8c030';for(let x=-h;x<w;x+=48){g.beginPath();g.moveTo(x,h);g.lineTo(x+24,h);g.lineTo(x+24+h,0);g.lineTo(x+h,0);g.fill()}for(let i=0;i<120;i++){g.fillStyle=`rgba(80,80,90,${.4*r()})`;g.fillRect(r()*w,r()*h,2+r()*8,2+r()*5)}},{repeat:false})
 K.mesh(new T.PlaneGeometry(dX1-dX0,.4),toon({map:hz}),v((dX0+dX1)/2,.004,z0+.25),{rot:[-Math.PI/2,0,0],cast:false})
 // ---- loading bay (warm background) ----
 const bz1=z0-th,bz0=bz1-5,bx0=dX0-1.2,bx1=dX1+1.2
 K.arch('bay.floor','floor',v(bx0-th,-.2,bz0-th),v(bx1+th,0,bz1),bayWarm({map:TEX.concrete(o.seed+23,'#8a7f74')}),4,4)
 K.arch('bay.ceiling','ceiling',v(bx0-th,5.2,bz0-th),v(bx1+th,5.4,bz1),bayWarm({map:M.roof.map,color:'#8a7a70'}),4,4)
 const bayWall=bayWarm({map:TEX.shedWall(o.seed+24,'#9a8a78')})
 K.wall('bay.wall.north','x',bx0-th,bx1+th,bz0-th/2,th,5.2,bayWall,4,[],{sv:H})
 K.wall('bay.wall.west','z',bz0,bz1,bx0-th/2,th,5.2,bayWall,4,[],{sv:H})
 K.wall('bay.wall.east','z',bz0,bz1,bx1+th/2,th,5.2,bayWall,4,[],{sv:H})
 const bPal=bayWarm({map:M.pallet.map}),bBox=bayWarm({map:M.box.map})
 for(const[px,pz,n]of[[bx0+.9,bz0+.9,3],[bx0+.9,bz0+2.3,2],[bx1-1.0,bz0+1.0,4],[bx1-1.0,bz0+2.5,1]]){
  K.box([1.2,.14,1.0],bPal,v(px,.07,pz),{id:`bay.pallet.${px|0}.${pz|0}`,kind:'furniture'})
  for(let k=0;k<n;k++)K.box([1.1,.55,.92],k%2?bBox:bayWarm({map:null,color:'#e7dccb'}),v(px,.14+.275+k*.56,pz),{id:`bay.load.${px|0}.${pz|0}.${k}`,kind:'furniture'})}
 for(const x of[dX0+.4,dX1-.4])K.cyl(.1,.1,1.0,bayWarm({map:null,color:'#e8b830'}),v(x,.5,bz1-.5),{id:'bay.bollard'+(x|0),kind:'prop'})
 K.box([.5,1.4,.6],bayWarm({map:TEX.metal(25,'#7a8090')}),v(bx0+.5,.7,bz1-1.2),{id:'bay.cabinet',kind:'furniture'})
 const sodium=K.mesh(new T.BoxGeometry(.7,.1,.3),emit('#ffb860',1.6),v((dX0+dX1)/2,4.9,bz0+1.8),{cast:false})
 const bSpot=new T.SpotLight('#ffa050',night?260:200,22,.62,.4,2);bSpot.castShadow=true;bSpot.shadow.mapSize.set(1024,1024);bSpot.shadow.bias=-.0006;bSpot.shadow.normalBias=.03
 addLight(root,lights,bSpot,v((dX0+dX1)/2,4.8,bz0+.6),v((dX0+dX1)/2-.6,0,z0+4.5))
 addLight(root,lights,new T.PointLight('#ffa860',night?16:11,5.5,2),v((dX0+dX1)/2,4.4,bz0+2.4))
 // ---- columns (I-beams with a yellow-black guard band) + roof trusses ----
 const colXZ=[[-3.6,-3],[-3.6,3],[1.1,-3],[1.1,3]]
 for(const[cx,cz]of colXZ){
  K.box([.3,H,.03],M.steel,v(cx,H/2,cz-.135));K.box([.3,H,.03],M.steel,v(cx,H/2,cz+.135));K.box([.03,H,.24],M.steel,v(cx,H/2,cz))
  K.box([.34,1.2,.32],M.guard,v(cx,.6,cz),{cast:true});K.box([.4,.04,.4],M.steel,v(cx,.02,cz))
  world.addBox(`column.${cx}.${cz}`,v(cx,H/2,cz),v(.34,H,.32),{kind:'furniture'})}
 K.box([.2,.3,.12],toon({color:'#c0302a',rim:.4}),v(1.1,1.4,-3-.22),{id:'extinguisher'});K.box([.3,.42,.01],toon({map:paint(128,180,26,(g,w,h)=>{g.fillStyle='#e9e2cf';g.fillRect(0,0,w,h);g.fillStyle='#c0302a';g.fillRect(0,0,w,40);g.fillStyle='#fff';g.font='bold 26px sans-serif';g.fillText('FIRE',28,30);g.fillStyle='#1c1a22';g.font='bold 60px sans-serif';g.fillText('B4',22,120)},{repeat:false})}),v(1.1,2.2,-3-.155),{cast:false})
 for(const z of[-3,3]){const y=H-.35
  K.box([W,.12,.14],M.steel,v(0,H-.06,z));K.box([W,.1,.12],M.steel,v(0,y-.3,z))
  for(let x=x0+.5;x<x1;x+=1){K.box([.06,.62,.06],M.steel,v(x,y-.04,z),{rot:[0,0,(Math.round(x)%2?1:-1)*.6],cast:true})}
  world.addBox('truss.'+z,v(0,H-.38,z),v(W,.76,.16),{kind:'ceiling'})}
 // ---- racking: two rows of 3 bays, blue uprights, orange beams, wire decks, loads ----
 const levels=[0,1.75,3.35,4.85],bayL=2.6,rd=1.1,rz0=-3.5
 const cartons=[],wraps=[]
 for(const[ri,rx]of[[0,3.35],[1,x1-.85]]){
  for(let b=0;b<=3;b++){const z=rz0+b*bayL
   for(const s of[-1,1])K.box([.08,5.6,.08],M.upright,v(rx+s*(rd/2-.04),2.8,z))
   for(let y=.4,k=0;y<5.2;y+=.9,k++)K.box([.03,1.33,.03],M.upright,v(rx,y+.45,z),{rot:[0,0,k%2?.84:-.84]})
   K.box([.4,.02,.2],M.steel,v(rx,.01,z))}
  for(let b=0;b<3;b++){const zc=rz0+(b+.5)*bayL
   for(const y of levels){if(y>0){for(const s of[-1,1])K.box([.06,.12,bayL-.08],M.beam,v(rx+s*(rd/2-.03),y,zc));K.box([rd-.1,.02,bayL-.12],M.deck,v(rx,y+.07,zc),{cast:true})}
    for(const pz of[-.62,.62]){if(R()<.12&&y>0)continue
     const py=y+(y>0?.08:0);K.box([1.0,.14,1.15],M.pallet,v(rx,py+.07,zc+pz),{rot:[0,Math.PI/2,0]})
     const kind=R()
     if(kind<.35){wraps.push({p:v(rx,py+.14+.55,zc+pz),s:v(.98,1.1,1.1),c:'#ffffff'})}
     else{const nx=2,nz=2,ny=y>4?1:1+(R()*2|0)
      for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)for(let k=0;k<ny;k++){if(R()<.12)continue;const bw=.42+R()*.04,bh=.38+R()*.12
       cartons.push({p:v(rx-.25+i*.5+(R()-.5)*.03,py+.14+bh/2+k*.5,zc+pz-.27+j*.54),s:v(bw,bh,.5),ry:(R()-.5)*.08,c:new T.Color().setHSL(.08+R()*.03,.3+R()*.2,.75+R()*.25)})}}}}}
  world.addBox('rack.'+'AB'[ri],v(rx,2.8,rz0+1.5*bayL),v(rd,5.6,3*bayL+.1),{kind:'furniture'})}
 // floor pallets + carton stacks out in the hall
 const stacks=[[-1.3,4.3,3],[-0.1,4.4,1],[-6.2,-4.6,2],[-5.0,-4.7,0]]
 for(const[px,pz,n]of stacks){K.box([1.2,.14,1.0],M.pallet,v(px,.07,pz),{id:`pallet.${px}.${pz}`,kind:'furniture'})
  for(let k=0;k<n;k++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){if(k===n-1&&R()<.3)continue;const bh=.36+R()*.1;cartons.push({p:v(px-.28+i*.56,.14+bh/2+k*.48,pz-.23+j*.46),s:v(.52,bh,.44),ry:(R()-.5)*.15,c:new T.Color().setHSL(.08+R()*.03,.3+R()*.2,.75+R()*.25)})}
  if(n)world.addBox(`pallet.load.${px}.${pz}`,v(px,.14+n*.24,pz),v(1.2,n*.48,1.0),{kind:'furniture'})}
 for(let k=0;k<4;k++)K.box([1.2,.14,1.0],M.pallet,v(-6.6,.07+k*.145,1.0),{rot:[0,(R()-.5)*.1,0]});world.addBox('pallets.empty',v(-6.6,.29,1.0),v(1.25,.58,1.05),{kind:'furniture'})
 instBoxes(root,cartons,M.box);instBoxes(root,wraps,M.wrap)
 // drums (cylinder solids)
 for(const[i,[dx,dz,red]]of[[-6.5,3.6,0],[-5.85,3.55,1],[-6.5,4.25,0],[-5.8,4.3,0],[-5.2,4.1,1]].entries()){
  const y=.44
  const m=K.cyl(.29,.29,.88,red?M.drumR:M.drumB,v(dx,y,dz),{id:'drum.'+i,kind:'prop',seg:20})
  for(const yy of[.25,.6])K.cyl(.296,.296,.03,M.black,v(dx,yy,dz),{cast:false,seg:20});K.cyl(.05,.05,.02,M.steel,v(dx+.12,.89,dz+.08),{cast:false})}
 K.cyl(.29,.29,.88,M.drumB,v(-5.0,.29,5.0),{rot:[Math.PI/2,0,.4],seg:20});world.addBox('drum.lying',v(-5.0,.29,5.0),v(.88,.58,.58),{kind:'prop',quat:new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI/2-.4,0))})
 // workbench (west wall, south) + vise, toolbox, lamp, pegboard
 const wbz=z1-2.4
 K.box([.75,.06,2.0],M.bench,v(x0+.42,.9,wbz),{id:'bench.top',kind:'furniture'})
 for(const s of[-1,1])K.box([.7,.87,.06],M.steel,v(x0+.42,.435,wbz+s*.95),{id:'bench.leg'+(s<0?'N':'S'),kind:'furniture'})
 K.box([.7,.04,1.9],M.bench,v(x0+.42,.25,wbz))
 K.box([.02,1.0,1.8],toon({map:paint(256,256,27,(g,w,h,r)=>{g.fillStyle='#c9a77a';g.fillRect(0,0,w,h);g.fillStyle='#4a3622';for(let x=8;x<w;x+=16)for(let y=8;y<h;y+=16)g.fillRect(x,y,3,3);g.strokeStyle='#22232c';g.lineWidth=6;for(let i=0;i<6;i++){g.beginPath();const x=30+i*36;g.moveTo(x,40);g.lineTo(x+(r()-.5)*10,90+r()*80);g.stroke()}g.fillStyle='#c0302a';g.fillRect(150,150,60,20)},{repeat:false})}),v(x0+.02,1.55,wbz),{cast:false})
 K.box([.45,.22,.22],toon({color:'#c0302a',rim:.4}),v(x0+.4,1.04,wbz+.6),{id:'toolbox'});K.box([.15,.12,.2],M.steel,v(x0+.55,1.0,wbz-.6),{id:'vise'})
 K.cyl(.11,.13,.1,M.black,v(x0+.25,1.6,wbz-.2),{rot:[0,0,.9],open:true})
 // traffic cones, bin, hand truck, hose
 for(const[cx,cz]of[[-0.4,-1.2],[.3,-1.6],[2.3,-5.2]])K.cyl(.025,.17,.5,M.orange,v(cx,.25,cz),{id:`cone.${cx}`,kind:'prop'})
 K.cyl(.28,.25,.85,toon({map:TEX.metal(28,'#3f6b52',{rust:true}),rim:.4}),v(x1-1.2,.425,z1-.6),{id:'bin',kind:'prop'})
 const ht=new T.Group();ht.position.set(2.2,0,-.8);ht.rotation.set(0,.5,0);root.add(ht);const htT=new T.Group();htT.rotation.x=-.22;ht.add(htT)
 for(const s of[-1,1])K.cyl(.016,.016,1.25,M.beam,v(s*.2,.66,0),{parent:htT});for(const y of[.45,.9,1.2])K.cyl(.012,.012,.4,M.beam,v(0,y,0),{parent:htT,rot:[0,0,Math.PI/2]})
 K.box([.44,.02,.22],M.steel,v(0,.03,-.1),{parent:ht});for(const s of[-1,1])K.cyl(.11,.11,.06,M.black,v(s*.25,.11,.1),{parent:ht,rot:[0,0,Math.PI/2]})
 ht.updateWorldMatrix(true,true);world.addBox('handtruck',ht.localToWorld(v(0,.68,.05)),v(.62,1.36,.5),{kind:'prop',quat:ht.quaternion})
 // lockers on the north wall (west end), each with vents, a number plate and a padlock
 const lockM=toon({map:paint(128,512,40,(g,w,h,r)=>{g.fillStyle='#5f7f8f';g.fillRect(0,0,w,h);g.fillStyle='rgba(15,15,25,.75)';for(let i=0;i<6;i++){g.fillRect(30,30+i*10,68,4);g.fillRect(30,h-110+i*10,68,4)}
  g.fillStyle='#e8e2d4';g.fillRect(40,130,48,24);g.fillStyle='#1c1a22';g.font='bold 18px sans-serif';g.fillText(String(10+(r()*80|0)),46,149);g.fillStyle='#22232c';g.fillRect(w-26,h*.45,10,40)
  blotch(g,w,h,r,6,'#000',.15,10,40);scratches(g,w,h,r,20,'#d8dce8',.35,30,1);edge(g,w,h,5,.7)},{repeat:false}),rim:.3})
 for(let i=0;i<6;i++){const lx=x0+.9+i*.42,dent=R()<.3;K.box([.4,1.9,.45],lockM,v(lx,.95,z0+.24),{rot:[0,dent?.01:0,0]})}
 world.addBox('lockers',v(x0+.9+2.5*.42,.95,z0+.24),v(6*.42,1.9,.46),{kind:'furniture'})
 K.box([2.6,.05,.4],M.steel,v(x0+.9+2.5*.42,.45,z0+.75),{id:'lockers.bench',kind:'furniture'});for(const s of[-1,1])K.box([.05,.42,.36],M.steel,v(x0+.9+2.5*.42+s*1.1,.21,z0+.75),{id:'lockers.bench.leg'+s,kind:'furniture'})
 K.box([.4,.3,.25],toon({map:TEX.fabric(41,'#2f3f6a'),rim:.3}),v(x0+1.5,.62,z0+.75),{rot:[0,.3,0],id:'duffel'});K.cyl(.12,.1,.3,toon({color:'#e0b83a',rim:.4}),v(x0+2.6,.62,z0+.75),{id:'helmet'})
 // pallet jack parked at the rack ends (forks under a pallet edge)
 const pj=new T.Group();pj.position.set(2.0,0,4.9);pj.rotation.y=-.35;root.add(pj)
 for(const s of[-1,1])K.box([.16,.08,1.15],M.beam,v(s*.27,.06,-.3),{parent:pj})
 K.box([.66,.4,.22],M.beam,v(0,.24,.32),{parent:pj});K.cyl(.025,.025,1.1,M.black,v(0,.85,.5),{parent:pj,rot:[.35,0,0]});K.box([.32,.05,.05],M.black,v(0,1.36,.69),{parent:pj})
 for(const s of[-1,1])K.cyl(.09,.09,.06,M.black,v(s*.14,.09,.38),{parent:pj,rot:[0,0,Math.PI/2]})
 pj.updateWorldMatrix(true,true);world.addBox('palletjack',pj.localToWorld(v(0,.4,-.05)),v(.7,.8,1.6),{kind:'prop',quat:pj.quaternion})
 // broom leaning on a column, step ladder against rack A, coiled hose on the floor
 K.cyl(.012,.012,1.4,M.wood,v(-3.6+.22,.68,-3+.2),{rot:[.12,0,-.16]});K.box([.3,.08,.06],M.black,v(-3.6+.33,.04,-3+.12),{rot:[0,.1,0]})
 const lad=new T.Group();lad.position.set(2.62,0,-2.0);lad.rotation.z=.18;root.add(lad)
 for(const s of[-1,1])K.box([.04,2.2,.06],M.yellow,v(0,1.1,s*.22),{parent:lad});for(let y=.3;y<2.1;y+=.3)K.box([.035,.035,.44],M.steel,v(0,y,0),{parent:lad})
 lad.updateWorldMatrix(true,true);world.addBox('ladder',lad.localToWorld(v(0,1.1,0)),v(.08,2.2,.5),{kind:'prop',quat:lad.quaternion})
 K.mesh(new T.TorusGeometry(.32,.025,6,28),toon({color:'#2f6f4a',rim:.4}),v(-2.9,.03,-4.9),{rot:[-Math.PI/2,0,0]});K.mesh(new T.TorusGeometry(.26,.025,6,28),toon({color:'#2f6f4a',rim:.4}),v(-2.88,.08,-4.9),{rot:[-Math.PI/2,0,.4]})
 // flattened cardboard sheets on the floor
 for(let i=0;i<3;i++)K.box([.9,.01,.6],M.box,v(-.6+i*.2,.005+i*.011,1.9+i*.1),{rot:[0,R()*.8-.4,0],cast:false})
 // floor markings: aisle lines + hatched zone
 const lineM=toon({map:M.paint.map})
 for(const[x,z,l,w,rot]of[[2.55,.4,8.6,.1,0],[4.1,.4,8.6,.08,0],[6.4,.4,8.6,.08,0],[-1.2,-2.0,5.2,.1,Math.PI/2],[-1.2,4.2,5.2,.1,Math.PI/2]])K.mesh(new T.PlaneGeometry(w,l),lineM,v(x,.003,z),{rot:[-Math.PI/2,0,rot],cast:false})
 // electrical panel with a status LED (east wall, south)
 K.box([.6,.9,.2],toon({map:TEX.metal(29,'#9aa2b2',{bolts:true}),rim:.3}),v(x1-.1,1.5,z1-1.0),{id:'panel',kind:'prop'})
 const pLed=K.mesh(new T.SphereGeometry(.015,6,4),emit('#ff4030',2.5),v(x1-.21,1.75,z1-.85),{cast:false})
 K.box([.02,.6,.9],toon({map:paint(256,180,30,(g,w,h)=>{g.fillStyle='#1f4f8a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 64px sans-serif';g.fillText('ZONE C',16,90);g.font='24px sans-serif';g.fillText('keep aisle clear',20,140);edge(g,w,h,6,.5)},{repeat:false})}),v(-4,2.6,z0+.012),{cast:false,rot:[0,-Math.PI/2,0]})
 // ---- hanging lamps ----
 const lampXZ=[[-5.6,-1.5],[-1.2,-1.5],[-1.2,2.8],[5.15,-1.2],[5.15,2.6]]
 const lamps=lampXZ.map(([lx,lz],i)=>{const g=new T.Group();g.position.set(lx,H-.4,lz);root.add(g)
  K.cyl(.006,.006,1.7,M.black,v(0,-.85,0),{parent:g,cast:false})
  K.cyl(.06,.38,.28,toon({color:'#3d5a50',rim:.4,side:T.DoubleSide}),v(0,-1.8,0),{parent:g,open:true,cast:false})
  const bulb=K.mesh(new T.SphereGeometry(.09,12,8),emit('#ffe6b8',1.5),v(0,-1.9,0),{parent:g,cast:false})
  const L=new T.PointLight('#ffdcae',night?14:7,10,2);L.position.set(0,-2.0,0);g.add(L);lights.push(L)
  return {g,bulb,L,base:L.intensity,i}})
 // ---- key light: sun through the high windows + shafts + dust ----
 const sunDir=v(1,-.88,.32).normalize()
 const sun=new T.DirectionalLight(night?'#7f9fff':'#ffe6bc',night?4:7.5);shadowDir(sun,13,2048)
 addLight(root,lights,sun,v(0,3,-2.6).addScaledVector(sunDir,-30),v(0,3,-2.6))
 addLight(root,lights,new T.HemisphereLight(night?'#3f4f90':'#8ea6d6',night?'#16121e':'#302a3a',night?.45:.6),v(0,H,0))
 const shaftMat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:night?.08:.13,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
 const motes=[]
 for(const z of winZ){const c=[[x0,wy0,z-wwid/2],[x0,wy0,z+wwid/2],[x0,wy1,z+wwid/2],[x0,wy1,z-wwid/2]].map(a=>v(...a))
  const fl=c.map(p=>p.clone().addScaledVector(sunDir,p.y/-sunDir.y))
  const P=[...c,...fl],idx=[0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P.flatMap(p=>[p.x,p.y,p.z]),3))
  const ck=new T.Color(night?'#8fb0ff':'#ffe2b0');g.setAttribute('color',new T.Float32BufferAttribute(P.flatMap((p,i)=>{const k=i<4?1:.12;return[ck.r*k,ck.g*k,ck.b*k]}),3));g.setIndex(idx)
  const sm=new T.Mesh(g,shaftMat);sm.renderOrder=5;root.add(sm)
  for(let k=0;k<70;k++){const a=R(),b=R(),s=R();const top=c[0].clone().lerp(c[1],a).lerp(c[3].clone().lerp(c[2],a),b);motes.push(top.addScaledVector(sunDir,s*top.y/-sunDir.y*.92))}}
 const mg=new T.BufferGeometry(),mp=new Float32Array(motes.length*3);mg.setAttribute('position',new T.BufferAttribute(mp,3))
 const dust=new T.Points(mg,new T.PointsMaterial({color:night?'#b0c8ff':'#fff0d0',size:.03,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));root.add(dust)
 const pool=v(x0,(wy0+wy1)/2,0).addScaledVector(sunDir,(wy0+wy1)/2/-sunDir.y);pool.y=0
 const anchors={centre:v(-1.2,0,.8),door:v((dX0+dX1)/2,0,z0),doorIn:v((dX0+dX1)/2,0,z0+1.2),bay:v((dX0+dX1)/2,0,bz0+2.6),
  aisle:v((3.35+x1-.85)/2,0,.4),rackFront:v(3.35-.9,0,.4),window:v(x0,(wy0+wy1)/2,winZ[1]),sunPool:pool,sunDir,
  barrels:v(-5.3,0,3.4),workbench:v(x0+1.1,0,wbz),benchTop:v(x0+.42,.93,wbz),pallets:v(-1.3,0,3.4),column:v(1.1,0,-3)}
 const walkable={min:v(x0+.5,0,z0+.5),max:v(2.6,0,z1-.5)}
 function update(t){
  for(const l of lamps){const sw=Math.sin(t*.9+l.i*1.7)*.025+noise1(t*.4,l.i)*.015;l.g.rotation.set(sw*.6,0,sw)
   let k=1;if(l.i===1){const n=noise1(t*11,5),drop=n>.35?.15:(n>.25?.55:1);k=drop*(1+.05*noise1(t*40,8))}
   l.L.intensity=l.base*k;l.bulb.material.color.setRGB(1,.9,.72).multiplyScalar(.4+1.1*k)}
  pLed.visible=(t%1.2)<.7
  for(let i=0;i<motes.length;i++){const m=motes[i]
   mp[i*3]=m.x+noise1(t*.35+i*.71,1)*.18;mp[i*3+1]=m.y+noise1(t*.25+i*.53,2)*.22-((t*.03+i*.013)%.3);mp[i*3+2]=m.z+noise1(t*.3+i*.37,3)*.18}
  mg.attributes.position.needsUpdate=true
 }
 update(0)
 return {anchors,lights,walkable,update,root}
}
