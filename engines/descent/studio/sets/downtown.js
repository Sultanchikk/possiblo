// Downtown street (original design; villain_body set 5 / c02, c03): a six-lane avenue on an overcast morning.
// Near pavement (z < 0): a coffee cart with a striped umbrella and steam, a bus stop with a shelter, bins, a
// newsstand, bollards, trees in grates, street lamps, traffic lights; the avenue with cars and buses moving both
// ways (wrapping, deterministic), a parked city bus with seats visible through its windows; the far pavement and
// building fronts with shops; a giant LED screen on the building opposite (setFace, plaza drawFace); flags on
// poles; pigeons; pedestrians walking both ways (instanced LOD people); at the end of the avenue the ivory hero tower.
// downtown(scene, world, {seed, camera}) -> {root, anchors, walkable, screen, cart, lights, set({screen}), update(t, cam)}
// Y up, metres. The avenue runs along x; near pavement z in [-15, -10.5], road z in [-10.5, 10.5], far pavement to 15.
import * as T from 'three'
import {v,rng,noise1,smooth,smoother} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,speckle,edge} from './toon.js'
import {facade,drawFace} from './plaza.js'
import {crowdLOD} from '../cast/extras.js'
import * as FX from '../fx/toonfx.js'
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const awning=(seed,a,b)=>paint(256,128,seed,(g,w,h)=>{for(let x=0;x<w;x+=32){g.fillStyle=(x/32)%2?a:b;g.fillRect(x,0,32,h)}edge(g,w,h,4,.5)})
const shopRow=(seed,names)=>paint(2048,512,seed,(g,w,h,r)=>{g.fillStyle='#4a4540';g.fillRect(0,0,w,h);const n=names.length,cw=w/n
 names.forEach((nm,i)=>{const x=i*cw;g.fillStyle=['#7a2a2a','#2f4a6e','#a85a2a','#33465a','#6a4a6e','#5a5a40'][i%6];g.fillRect(x+8,h*.08,cw-16,h*.18)
  g.fillStyle='#f4ecd8';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText(nm,x+cw/2,h*.21)
  g.fillStyle=r()<.7?'#d9e4f0':'#ffcf8a';g.fillRect(x+16,h*.3,cw-32,h*.66);g.fillStyle='rgba(30,40,60,.35)';g.fillRect(x+16,h*.3,cw-32,h*.66)
  for(let k=0;k<4;k++){g.fillStyle='#2a2a33';g.beginPath();g.ellipse(x+40+r()*(cw-80),h*.7,12,16,0,0,7);g.fill();g.fillRect(x+30+r()*(cw-60),h*.75,24,h*.2)}
  g.fillStyle='#1a1a20';g.fillRect(x+cw/2-3,h*.3,6,h*.66)})},{repeat:false})
function vehicle(root,kind,col,R){const g=new T.Group();root.add(g)
 const bm=toon({color:col,rim:.35,rimColor:'#ffffff'}),gl=toon({color:'#2a3446',rim:.5,rimColor:'#cfe4ff'}),dk=toon({color:'#111318'})
 const add=(geo,m,p)=>{const x=new T.Mesh(geo,m);x.position.copy(p);x.castShadow=true;g.add(x);return x}
 if(kind==='bus'){add(new T.BoxGeometry(11.5,2.6,2.5),bm,v(0,1.75,0));for(let i=0;i<8;i++)for(const s of[-1,1])add(new T.BoxGeometry(1.1,.9,.02),gl,v(-4.6+i*1.3,2.25,s*1.26))
  for(let i=0;i<7;i++)for(const s of[-1,1])add(new T.BoxGeometry(.45,.5,.45),toon({color:'#2a4a7a'}),v(-4.2+i*1.3,1.55,s*.7))     // seats seen through the windows
  add(new T.BoxGeometry(.05,1.3,2.2),gl,v(5.76,2.1,0));for(const x of[-3.8,3.6])for(const z of[-1.15,1.15])add(new T.CylinderGeometry(.5,.5,.35,14),dk,v(x,.5,z)).rotation.x=Math.PI/2
  add(new T.BoxGeometry(.06,.3,2),emit('#ffb020',1.4),v(5.77,3.0,0))}
 else{const L=kind==='van'?4.8:4.3,Hh=kind==='van'?1.9:1.45;add(new T.BoxGeometry(L,.75,1.8),bm,v(0,.62,0));add(new T.BoxGeometry(L*(kind==='van'?.8:.55),Hh-.7,1.66),kind==='van'?bm:gl,v(kind==='van'?-.3:-.2,.62+Hh/2,0))
  for(const x of[-L*.33,L*.32])for(const z of[-.86,.86])add(new T.CylinderGeometry(.34,.34,.26,14),dk,v(x,.34,z)).rotation.x=Math.PI/2
  for(const z of[-.62,.62]){add(new T.BoxGeometry(.06,.14,.3),emit('#fff2d0',1.4),v(L/2+.01,.72,z));add(new T.BoxGeometry(.06,.12,.3),emit('#ff2a1a',1.3),v(-L/2-.01,.74,z))}}
 return g}
export function downtown(scene,world,opts={}){
 const o={seed:303,...opts},R=rng(o.seed*17+1)
 const root=new T.Group();root.name='downtown';scene.add(root)
 const K=kit(root,world),lights=[]
 const pav=toon({map:TEX.tiles(o.seed+1,'#a8a39a',{n:6,groutColor:'#6a665e'})}),road=toon({map:TEX.concrete(o.seed+2,'#4a4e58',2)}),kerb=toon({color:'#8a8a86'})
 K.arch('pave.near','floor',v(-120,-.3,-16),v(120,.15,-10.5),pav,2,2,{cast:false});K.arch('road','floor',v(-120,-.3,-10.5),v(120,0,10.5),road,8,8,{cast:false});K.arch('pave.far','floor',v(-120,-.3,10.5),v(120,.15,16),pav,2,2,{cast:false})
 const lineM=toon({color:'#e9e3cf'});for(let x=-118;x<118;x+=6){for(const z of[-3.5,3.5])K.box([3,.005,.15],lineM,v(x,.004,z),{cast:false})}
 K.box([240,.01,.2],toon({color:'#d9b030'}),v(0,.005,0),{cast:false})
 for(const z of[-5,-3,-1,1,3,5])K.box([.6,.006,1.4],lineM,v(-14,.004,z*1.6),{cast:false})   // a zebra crossing
 // buildings: near side (behind the camera's pavement) and far side, each a run of fronts with shops
 const fm=(i)=>toon({map:facade(o.seed+10+i,['#8a7a6a','#6a7080','#9a8a76','#5a6070'][i%4],'map',.14)})
 for(let i=0;i<8;i++){const x=-100+i*25,hh=26+R()*30
  K.arch('bldg.far'+i,'wall',v(x,0,16),v(x+24.6,hh,30),fm(i),12,24);K.arch('bldg.near'+i,'wall',v(x,0,-30),v(x+24.6,hh*.9,-16),fm(i+3),12,24)}
 const names=[['BAKERY','FLOWERS','BANK','SHOES'],['PHONES','CAFE 12','BOOKS','PHARMACY'],['DINER','TAILOR','KEYS','MARKET']]
 for(let i=0;i<6;i++){const x=-75+i*25;K.mesh(new T.PlaneGeometry(24,6),new T.MeshBasicMaterial({map:shopRow(o.seed+40+i,names[i%3])}),v(x+12.3,3,15.98),{rot:[0,Math.PI,0],cast:false})
  K.mesh(new T.PlaneGeometry(24,6),new T.MeshBasicMaterial({map:shopRow(o.seed+50+i,names[(i+1)%3])}),v(x+12.3,3,-15.98),{cast:false})}
 // the giant LED screen on the building opposite
 const sc=document.createElement('canvas');sc.width=1600;sc.height=880;const st=new T.CanvasTexture(sc);st.colorSpace=T.SRGBColorSpace
 const scM=new T.MeshBasicMaterial({map:st,toneMapped:false,color:new T.Color(1.1,1.1,1.1)})
 const screen=new T.Group();screen.position.set(4,17,15.7);screen.rotation.y=Math.PI;root.add(screen)
 const sf=new T.Mesh(new T.PlaneGeometry(16,8.8),scM);sf.position.z=.25;screen.add(sf);const sfr=new T.Mesh(new T.BoxGeometry(16.6,9.4,.4),toon({color:'#2a2c34'}));screen.add(sfr)
 let face=null;const setFace=k=>{if(k===face)return;face=k;if(typeof k==='function')k(sc.getContext('2d'),1600,880);else drawFace(sc.getContext('2d'),1600,880,k,rng(o.seed+9));st.needsUpdate=true}
 setFace({banner:'DORIAN VALE SIGHTED DOWNTOWN · DO NOT APPROACH'})
 const scL=new T.SpotLight('#dfe9ff',120,40,.9,.8,1.6);scL.position.set(4,17,14);scL.target.position.set(4,0,-6);root.add(scL,scL.target);lights.push(scL)
 // the hero tower far down the avenue (ivory spire, silver crest)
 const tw=new T.Group();tw.position.set(-260,0,0);root.add(tw)
 const iv=new T.MeshToonMaterial({color:'#e9e2d4'}),sil=new T.MeshToonMaterial({color:'#c9ced6'})
 const sh=new T.Mesh(new T.CylinderGeometry(6,16,170,8),iv);sh.position.y=85;tw.add(sh);const tip=new T.Mesh(new T.ConeGeometry(6,40,8),iv);tip.position.y=190;tw.add(tip)
 const crest=new T.Mesh(new T.TorusGeometry(8,1,8,24),sil);crest.position.y=160;crest.rotation.x=Math.PI/2;tw.add(crest)
 K.mesh(new T.PlaneGeometry(900,300),new T.MeshBasicMaterial({map:paint(512,256,o.seed+60,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9aa6b6');gr.addColorStop(1,'#d2d8e0');g.fillStyle=gr;g.fillRect(0,0,w,h);blotch(g,w,h,r,30,'#ffffff',.25,30,120);blotch(g,w,h,r,20,'#7a8494',.15,40,160)}),fog:false}),v(-420,120,0),{rot:[0,Math.PI/2,0],cast:false})
 K.mesh(new T.PlaneGeometry(900,300),new T.MeshBasicMaterial({color:'#b8c2cf',fog:false}),v(420,120,0),{rot:[0,-Math.PI/2,0],cast:false})
 K.mesh(new T.PlaneGeometry(900,300),new T.MeshBasicMaterial({color:'#b8c2cf',fog:false}),v(0,200,0),{rot:[Math.PI/2,0,0],cast:false})
 // near pavement clutter: coffee cart, bus stop, bins, newsstand, bollards, trees, lamps, traffic lights
 const CART=v(2,.15,-12.6),cart=new T.Group();cart.position.copy(CART);root.add(cart)
 const cartM=toon({color:'#5a7a8a',rim:.3}),steel=toon({color:'#b5b8c2',rim:.4,rimColor:'#ffffff'})
 const ca=(geo,m,p)=>{const x=new T.Mesh(geo,m);x.position.copy(p);x.castShadow=x.receiveShadow=true;cart.add(x);return x}
 ca(new T.BoxGeometry(1.8,1.0,.9),cartM,v(0,.65,0));ca(new T.BoxGeometry(1.9,.05,1.0),steel,v(0,1.17,0))
 for(const x of[-.7,.7])ca(new T.CylinderGeometry(.22,.22,.08,14),toon({color:'#1a1a20'}),v(x,.22,.47)).rotation.x=Math.PI/2
 ca(new T.CylinderGeometry(.14,.14,.4,14),steel,v(-.5,1.4,0));ca(new T.BoxGeometry(.3,.2,.3),toon({color:'#2a2a30'}),v(.4,1.3,-.1))
 for(let i=0;i<6;i++)ca(new T.CylinderGeometry(.04,.034,.1,10),toon({color:'#efe9dc'}),v(.1+i*.09,1.25,.3))
 const um=ca(new T.ConeGeometry(1.3,.45,8,1,true),toon({map:awning(o.seed+61,'#c45a3a','#efe2c4'),side:T.DoubleSide}),v(0,2.5,0));ca(new T.CylinderGeometry(.03,.03,1.4,6),steel,v(0,1.85,0))
 const menu=ca(new T.PlaneGeometry(.8,.4),new T.MeshBasicMaterial({map:paint(256,128,o.seed+62,(g,w,h)=>{g.fillStyle='#1d1f26';g.fillRect(0,0,w,h);g.fillStyle='#f4ecd8';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText('COFFEE 2.50',w/2,52);g.font='22px sans-serif';g.fillText('tea · cocoa · buns',w/2,96)},{repeat:false})}),v(0,.8,-.46));menu.rotation.y=Math.PI
 world.addBox('cart',CART.clone().add(v(0,.6,0)),v(1.9,1.2,1.0),{kind:'prop'})
 const steam=FX.smokeColumn(root,{origin:CART.clone().add(v(-.5,1.62,0)),height:1.2,rate:6,width:.1,scale:.6,life:2,wind:v(.15,0,.05),seed:o.seed+63,colors:['#f2f4f8','#c4cad6','#8a93a6'],heat:0})
 // bus stop shelter + parked city bus at the stop
 K.box([3.6,.06,1.4],toon({color:'#2a2c34'}),v(-9,2.5,-13.4),{cast:false});for(const x of[-10.7,-7.3])K.box([.08,2.5,.08],toon({color:'#2a2c34'}),v(x,1.25,-14),{id:'stop'+x,kind:'prop'})
 K.box([3.4,1.6,.04],new T.MeshBasicMaterial({color:'#a8c8e8',transparent:true,opacity:.25,depthWrite:false}),v(-9,1.4,-14.05),{cast:false});K.box([2.6,.08,.4],toon({color:'#5a5a62'}),v(-9,.55,-13.8),{id:'bench',kind:'furniture'})
 const bus=vehicle(root,'bus','#c9a23a',R);bus.position.set(-11,0,-8.4);world.addBox('bus.parked',v(-11,1.6,-8.4),v(11.6,3.2,2.6),{kind:'prop'})
 for(const x of[-20,8,26])K.cyl(.32,.3,.9,toon({color:'#2a3a3a'}),v(x,.6,-11.2),{id:'bin'+x,kind:'prop',seg:12})
 K.box([1.6,2,1],toon({color:'#2f4a3a',rim:.3}),v(14,1.15,-13.6),{id:'newsstand',kind:'prop'})
 for(let x=-30;x<=30;x+=4){if(Math.abs(x-2)<2||Math.abs(x+9)<3)continue;K.cyl(.1,.12,.8,toon({color:'#3a3a40'}),v(x,.55,-10.8),{id:'bollard'+x,kind:'prop',seg:8})}
 const leafM=toon({color:'#6a7a4a'}),trunkM=toon({color:'#4a3a2a'}),trees=[]
 for(const x of[-24,-4,18,36]){K.cyl(.12,.16,3.2,trunkM,v(x,1.75,-11.8),{id:'tree'+x,kind:'prop',seg:8});const c=K.mesh(new T.SphereGeometry(1.6,12,10),leafM,v(x,4.3,-11.8));trees.push(c)}
 const poleM=toon({color:'#2a2c34',rim:.3})
 for(const x of[-30,-10,10,30])for(const z of[-11,11]){K.cyl(.09,.12,7,poleM,v(x,3.65,z),{id:`lamp${x}_${z}`,kind:'prop',seg:8});K.box([.9,.06,.06],poleM,v(x,7.1,z-Math.sign(z)*.4),{cast:false})}
 const tls=[];for(const[x,z]of[[-16,-11],[-12,11]]){K.cyl(.08,.08,4,poleM,v(x,2.15,z),{id:`tl${x}`,kind:'prop',seg:8});K.box([.3,.85,.25],poleM,v(x,4.4,z),{cast:false})
  tls.push(['#ff3020','#ffb020','#30ff80'].map((c,i)=>K.mesh(new T.CircleGeometry(.08,12),emit(c,1.6),v(x,4.65-i*.25,z-Math.sign(z)*.13),{rot:[0,z<0?0:Math.PI,0],cast:false})))}
 // flags on the far buildings
 const flagM=toon({map:paint(256,160,o.seed+64,(g,w,h)=>{g.fillStyle='#1d2a52';g.fillRect(0,0,w,h);g.fillStyle='#efe2c4';g.fillRect(0,h*.55,w,h*.18);g.fillStyle='#b5332a';g.beginPath();g.arc(w*.2,h*.3,18,0,7);g.fill()},{repeat:false}),side:T.DoubleSide})
 const flags=[];for(const x of[-40,-15,10,35]){K.box([.05,.05,2.2],poleM,v(x,9,14.9),{cast:false});const geo=new T.PlaneGeometry(1.8,1.1,10,5);geo.translate(.9,0,0);const m=K.mesh(geo,flagM,v(x,8.4,13.8),{rot:[0,Math.PI/2,0]});flags.push({m,base:geo.attributes.position.array.slice(),ph:R()*6})}
 // traffic: cars, vans and buses in four lanes, both ways
 const traffic=[];for(let i=0;i<14;i++){const kind=i%7===3?'bus':i%4===1?'van':'car',lane=i%4,col=['#7a2c2c','#c9b99a','#2b3f6b','#1c1e24','#a85a2a','#3d4a5a','#efe9dc','#5c2f4a'][i%8]
  traffic.push({g:vehicle(root,kind,col,R),lane,dir:lane<2?1:-1,z:[-7.5,-5.2,5.2,7.5][lane],sp:9+R()*5,ph:R()*240})}
 // pedestrians: instanced people walking both ways along the far pavement (and a few on the near one, away from the cart)
 const walkers=[];for(let i=0;i<70;i++){const far=i<52;walkers.push({p:v(0,.15,far?12.5+R()*2.6:-14.5+R()*.8),dir:v(1,0,0),side:v(0,0,1),sp:(R()<.5?1:-1)*(1+R()*.5),x0:R()*240,far})}
 const lod=crowdLOD(root,walkers,{seed:o.seed+70})
 // pigeons: hop on the pavement, sometimes take off in a loop
 const NB=24,birds=new T.InstancedMesh(new T.SphereGeometry(.08,8,6).scale(1,.8,1.4),toon({color:'#7a7a86',rim:.5,rimColor:'#ffffff'}),NB);birds.frustumCulled=false;root.add(birds)
 const B=Array.from({length:NB},()=>({x:-6+R()*14,z:-14.5+R()*3,ph:R()*20}))
 const sun=new T.DirectionalLight('#eef2f8',1.1);sun.position.set(-20,40,-25);sun.target.position.set(0,0,0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:120});sun.shadow.bias=-.0004;root.add(sun,sun.target);lights.push(sun)
 const hemi=new T.HemisphereLight('#b8c2cf','#cbb89a',.75);root.add(hemi);lights.push(hemi)
 const M=new T.Matrix4(),Q=new T.Quaternion()
 function update(t,cam=o.camera){
  for(const c of traffic){const x=((c.ph+t*c.sp)%240)-120;c.g.position.set(c.dir*x,0,c.z);c.g.rotation.y=c.dir>0?0:Math.PI}
  for(const w of walkers){const x=((w.x0+t*w.sp)%240+240)%240-120;w.p.x=w.far?x:(x>0?x+6:x-14);w.dir.set(Math.sign(w.sp),0,0)}
  lod.update(t,.25)
  B.forEach((b,i)=>{const ph=(t+b.ph)%12,fly=smooth(ph,9,9.5)*(1-smooth(ph,11.4,12)),hop=Math.abs(Math.sin(t*6+i))*.04
   M.compose(v(b.x+fly*3*Math.sin((ph-9)*2),.2+hop+fly*(4+2*Math.sin(i)),b.z+fly*2*Math.cos((ph-9)*2)),Q.setFromAxisAngle(v(0,1,0),b.ph+t*.3*(1+fly*5)),v(1,1,1));birds.setMatrixAt(i,M)})
  birds.instanceMatrix.needsUpdate=true
  for(const f of flags){const p=f.m.geometry.attributes.position,b=f.base;for(let i=0;i<p.count;i++){const x=b[i*3],k=x/1.8;p.setZ(i,(Math.sin(x*2-t*4+f.ph)*.18)*k)}p.needsUpdate=true}
  const cyc=(t%10)/10;tls.forEach((L,j)=>L.forEach((m,i)=>m.visible=j?((i===2&&cyc<.45)||(i===1&&cyc>=.45&&cyc<.55)||(i===0&&cyc>=.55)):((i===0&&cyc<.45)||(i===1&&cyc>=.45&&cyc<.55)||(i===2&&cyc>=.55))))
  for(const[i,c]of trees.entries())c.rotation.z=.03*Math.sin(t*.9+i)
  scM.color.setScalar(1.1*(1+.04*noise1(t*5,8)))
  if(cam)steam.update(t,cam)
 }
 return {root,lights,screen:{root:screen,face:sf,setFace},cart,
  anchors:{cart:CART.clone(),cartFront:CART.clone().add(v(0,0,1.1)).setY(.15),seller:CART.clone().add(v(0,0,-.9)).setY(.15),walk0:v(-22,.15,-12.6),screen:screen.position.clone(),busStop:v(-9,.15,-13),towerFar:v(-260,0,0)},
  walkable:{min:v(-60,.15,-15.5),max:v(60,.15,-10.8)},floorY:.15,
  set(p){if(p.screen)setFace(p.screen)},update}
}
