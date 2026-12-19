// Kirito's bedroom (original design; villain_body set 3 / c02): a tiny rented room at night. Single bed with a
// rumpled duvet, a shelf with the cup (a separate object the scene slides), desk with a lamp (switchable), posters,
// laundry pile, a chair with clothes, a wall clock with a moving hand, a phone that lights up, a window with a
// curtain moving in the draft and, two metres outside, a brick wall with a neighbour's lit window (switches off).
// Layers: room foreground, bed/desk, window frame, the brick wall outside, the neighbour's room, a strip of sky.
// bedroom(scene, world, {seed}) -> {root, anchors, walkable, cup, lights, set({lamp, neighbour, phone}), update(t)}
// Y up, metres. Room x in [-1.5, 1.5], z in [-1.6, 1.6] (window wall at x = +1.5), ceiling 2.45.
import * as T from 'three'
import {v,rng,noise1,smooth} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,edge} from './toon.js'
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
export function bedroom(scene,world,opts={}){
 const o={seed:22,...opts},R=rng(o.seed*13+5),X=1.5,Z=1.6,H=2.45
 const root=new T.Group();root.name='bedroom';scene.add(root)
 const K=kit(root,world),lights=[]
 K.arch('floor','floor',v(-X-.2,-.2,-Z-.2),v(X+.2,0,Z+.2),toon({map:TEX.planks(o.seed+1,'#7a5a40',{worn:true})}),2,2,{cast:false})
 K.arch('ceiling','ceiling',v(-X-.2,H,-Z-.2),v(X+.2,H+.2,Z+.2),toon({color:'#b9b3a6'}),3,3)
 const wm=toon({map:TEX.wall(o.seed+2,'#8a8fa6',{patches:true})})
 K.wall('wall.back','x',-X-.2,X+.2,-Z-.1,.2,H,wm,3);K.wall('wall.front','x',-X-.2,X+.2,Z+.1,.2,H,wm,3)
 K.wall('wall.left','z',-Z,Z,-X-.1,.2,H,wm,3)
 K.wall('wall.window','z',-Z,Z,X+.1,.2,H,wm,3,[{a0:-.55,a1:.55,y0:.95,y1:2.05}])
 const fr=toon({color:'#e9e4d8',rim:.2})
 for(const z of[-.57,0,.57])K.box([.12,1.14,.05],fr,v(X+.02,1.5,z),{cast:false});K.box([.12,.05,1.2],fr,v(X+.02,.95,0),{cast:false});K.box([.12,.05,1.2],fr,v(X+.02,2.05,0),{cast:false})
 K.box([.22,.04,1.3],fr,v(X-.06,.93,0),{id:'sill',kind:'prop'})
 world.addBox('glass',v(X+.08,1.5,0),v(.02,1.1,1.1),{kind:'glass',blocksCamera:false})
 // curtain (cloth grid, sways in the draft)
 const cg=new T.PlaneGeometry(.7,1.25,8,12);cg.translate(0,-.62,0);const curtain=K.mesh(cg,toon({map:TEX.fabric(o.seed+3,'#6a4a6e'),side:T.DoubleSide}),v(X-.08,2.12,.42),{rot:[0,-Math.PI/2,0]});const cbase=cg.attributes.position.array.slice()
 K.cyl(.012,.012,1.4,toon({color:'#3a3a40'}),v(X-.08,2.15,0),{rot:[Math.PI/2,0,0],cast:false})
 // outside: the brick wall 2 m away, the neighbour's window, a strip of night sky
 const brickT=paint(512,512,o.seed+4,(g,w,h,r)=>{g.fillStyle='#2a2028';g.fillRect(0,0,w,h);for(let y=0,row=0;y<h;y+=16,row++)for(let x=-(row%2)*20;x<w;x+=40){const c=new T.Color('#4a3a3a').offsetHSL(0,0,(r()-.5)*.06);g.fillStyle='#'+c.getHexString();g.fillRect(x+1,y+1,38,14)}blotch(g,w,h,r,20,'#0a080c',.3,20,90)})
 K.arch('outside.wall','wall',v(X+2,-1,-4),v(X+2.3,8,4),toon({map:brickT}),2,2,{blocksCamera:true})
 const nwM=emit('#ffbf6e',1.1),nw=K.mesh(new T.PlaneGeometry(.9,1.1),nwM,v(X+1.98,2.6,.3),{rot:[0,-Math.PI/2,0],cast:false})
 const nsil=K.mesh(new T.PlaneGeometry(.25,.6),new T.MeshBasicMaterial({color:'#1a1218'}),v(X+1.97,2.45,.2),{rot:[0,-Math.PI/2,0],cast:false})
 K.mesh(new T.PlaneGeometry(6,3),new T.MeshBasicMaterial({map:paint(256,128,o.seed+5,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#070a18');gr.addColorStop(1,'#202848');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.fillStyle='rgba(220,230,255,.6)';g.fillRect(r()*w,r()*h*.6,1,1)}}),fog:false}),v(X+1.5,6.5,0),{rot:[0,-Math.PI/2,0],cast:false})
 const street=new T.PointLight('#8fa6d8',4,6,2);street.position.set(X+1.2,2.2,0);root.add(street);lights.push(street)
 // bed, duvet, pillow, phone
 K.box([.95,.36,1.95],toon({map:TEX.wood(o.seed+6,'#5a4030')}),v(-X+.55,.18,-.55),{id:'bed',kind:'furniture'})
 K.rbox([.9,.16,1.9],toon({map:TEX.fabric(o.seed+7,'#d9d4c8')}),v(-X+.55,.44,-.55))
 const duvet=K.rbox([.94,.12,1.3],toon({map:TEX.fabric(o.seed+8,'#3d5a7a')}),v(-X+.56,.56,-.25));duvet.rotation.y=.04
 K.rbox([.6,.12,.36],toon({color:'#efe9dc'}),v(-X+.55,.58,-1.3))
 const phoneM=emit('#cfe4ff',.2),phone=K.mesh(new T.PlaneGeometry(.07,.14),phoneM,v(-X+.75,.63,-.95),{rot:[-Math.PI/2,0,.4],cast:false})
 // shelf with the cup (the cup is returned for the scene), books, a plant
 K.box([.9,.03,.24],toon({map:TEX.wood(o.seed+9,'#8a6a4a')}),v(-.2,1.45,-Z+.12),{id:'shelf',kind:'prop'})
 K.mesh(new T.PlaneGeometry(.5,.18),toon({map:TEX.spines(o.seed+10)}),v(.0,1.555,-Z+.1),{cast:false})
 const cup=new T.Group();cup.position.set(-.5,1.465,-Z+.13);root.add(cup)
 const cm=toon({color:'#e8e0cc',rim:.3});const cb=new T.Mesh(new T.CylinderGeometry(.04,.034,.09,16),cm);cb.position.y=.045;cb.castShadow=true;cup.add(cb)
 const hd=new T.Mesh(new T.TorusGeometry(.025,.007,6,12,Math.PI),cm);hd.position.set(.045,.05,0);hd.rotation.z=-Math.PI/2;cup.add(hd)
 const tea=new T.Mesh(new T.CircleGeometry(.036,14),toon({color:'#7a4a2a'}));tea.rotation.x=-Math.PI/2;tea.position.y=.08;cup.add(tea)
 const pot=K.cyl(.05,.04,.1,toon({color:'#a85a3a'}),v(.25,1.515,-Z+.12),{seg:10,cast:false});K.mesh(new T.SphereGeometry(.09,8,6),toon({color:'#4a7a4a'}),v(.25,1.62,-Z+.12),{cast:false})
 // desk, lamp, chair with clothes, laundry pile, posters, clock
 K.box([.9,.04,.5],toon({map:TEX.wood(o.seed+11,'#6a5040')}),v(.9,.75,-1.3),{id:'desk',kind:'furniture'})
 for(const x of[.5,1.3])for(const z of[-1.5,-1.1])K.box([.04,.73,.04],toon({color:'#2a2a30'}),v(x,.37,z))
 const lampHead=emit('#ffd9a0',1.6),lampOn=K.mesh(new T.ConeGeometry(.09,.1,12,1,true),lampHead,v(1.1,1.0,-1.35),{cast:false})
 K.cyl(.01,.01,.24,toon({color:'#2a2a30'}),v(1.1,.88,-1.35),{seg:6});K.cyl(.06,.06,.02,toon({color:'#2a2a30'}),v(1.1,.77,-1.35),{seg:10})
 const lamp=new T.PointLight('#ffb45a',6,5,2);lamp.position.set(1.1,.95,-1.3);lamp.castShadow=true;lamp.shadow.mapSize.set(512,512);root.add(lamp);lights.push(lamp)
 K.box([.42,.45,.42],toon({color:'#3a5a6e'}),v(.75,.22,-.75),{id:'chair',kind:'furniture'});K.rbox([.4,.08,.36],toon({map:TEX.fabric(o.seed+12,'#2a2a33')}),v(.72,.5,-.75))
 for(let i=0;i<6;i++)K.rbox([.3+R()*.2,.08,.25+R()*.15],toon({map:TEX.fabric(o.seed+20+i,['#25484a','#2a2a33','#8b889e','#c9c2ad','#7a2a2a','#3a5a6e'][i])}),v(1.05+(R()-.5)*.3,.04+i*.06,1.1+(R()-.5)*.2))
 world.addBox('laundry',v(1.05,.2,1.1),v(.6,.4,.5),{kind:'prop'})
 for(const[i,z]of[[0,-.9],[1,.3]])K.mesh(new T.PlaneGeometry(.45,.63),toon({map:TEX.poster(o.seed+30+i,i)}),v(-X+.02,1.6,z),{rot:[0,Math.PI/2,0],cast:false})
 const clock=new T.Group();clock.position.set(.7,2.0,-Z+.02);root.add(clock);clock.add(new T.Mesh(new T.CircleGeometry(.14,20),toon({color:'#efe9dc'})))
 const hand=new T.Mesh(new T.BoxGeometry(.008,.11,.005),new T.MeshBasicMaterial({color:'#1a1a20'}));hand.geometry.translate(0,.05,0);hand.position.z=.005;clock.add(hand)
 const amb=new T.HemisphereLight('#5a6a9a','#2a2030',.35);root.add(amb);lights.push(amb)
 let lampK=1,neighbourK=1,phoneK=0
 function update(t){
  const p=curtain.geometry.attributes.position
  for(let i=0;i<p.count;i++){const y=cbase[i*3+1],x=cbase[i*3],k=-y/1.25;p.setZ(i,(.05*Math.sin(t*1.3+x*4+y*2)+.03*noise1(t*.7+x,2))*k)}p.needsUpdate=true;curtain.geometry.computeVertexNormals()
  hand.rotation.z=-t*.6
  lamp.intensity=6*lampK;lampOn.material.color.setRGB(1.6*lampK+.1,1.45*lampK+.1,1.1*lampK+.1)
  nwM.color.set('#ffbf6e').multiplyScalar(1.1*neighbourK+.02);nsil.visible=neighbourK>.5;nsil.position.z=.2+.15*Math.sin(t*.3)
  phoneM.color.set('#cfe4ff').multiplyScalar(.15+1.4*phoneK*(Math.sin(t*2)>-.5?1:.4))
 }
 return {root,lights,cup,
  anchors:{shelfCup:cup.position.clone(),bedSide:v(-X+1.2,0,-.4),bedLie:v(-X+.55,.62,-.5),desk:v(.9,0,-.9),window:v(X,1.5,0),standCenter:v(.2,0,.2)},
  walkable:{min:v(-.4,0,-1.0),max:v(1.2,0,1.2)},
  set(p){if(p.lamp!=null)lampK=p.lamp;if(p.neighbour!=null)neighbourK=p.neighbour;if(p.phone!=null)phoneK=p.phone},update}
}
