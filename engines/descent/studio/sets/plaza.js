// Plaza set (original design, film villain_body sets 8 / c01, c11, c12): a city plaza at night in the rain.
// A tower block with a giant LED news screen (20 x 11 m, steel frame bolted to the wall; the screen is a separate
// object the scene can tear off, move, and crack), a fountain with jets, sodium lampposts, a concert stage, two
// crowd stands with real 3D extras in the near rows and an instanced LOD crowd behind (cast/extras.js), café fronts with tables and chairs,
// a news van with a turning dish and monitors, parked cars (3 liftable), city flags, steam vents, news drones,
// a second street screen on the side building, a far skyline in two layers, clouds with distant lightning, rain.
// Every solid is registered in the World. Static parts are built once; live parts move in update(t, cam).
// plaza(scene, world, {seed, time:'night', camera, fog}) -> {root, anchors, walkable, screen, screen2, cars, drones, lights, update(t, cam)}
// Y up, metres. The tower front faces +z at z = PZ.TOWER_Z; the main crowd stand faces -z at z >= PZ.STAND_Z.
import * as T from 'three'
import {v,rng,noise1,smooth} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,speckle,blotch,scratches,edge} from './toon.js'
import * as FX from '../fx/toonfx.js'
import {createExtra,crowdLOD,EXTRA_PRESETS} from '../cast/extras.js'
import {vehicle} from './vehicles.js'
import {building} from './buildings.js'
import {drone} from './props.js'

export const PZ={X0:-36,X1:30,Z0:-26,Z1:22,TOWER_Z:-36,STREET:[-34,-26],STAND_Z:22,SCREEN:{w:20,h:11,y:20,x:0},FOUNTAIN:v(0,0,-4)}
const SODIUM='#ffb45a',COLD='#e8f0ff'
const rgba=(c,a)=>{const k=new T.Color(c);return `rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`}
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)})
const wave=(t,a)=>Math.sin(t)*a   // shorthand for periodic secondary motion

// ---------------- painted textures ----------------
const paving=seed=>paint(1024,1024,seed,(g,w,h,r)=>{
 const n=8,s=w/n;g.fillStyle='#1b2130';g.fillRect(0,0,w,h)
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const off=(j%2)*s/2,c=new T.Color('#2f384d').offsetHSL(0,(r()-.5)*.05,(r()-.5)*.07)
  g.fillStyle='#'+c.getHexString();g.fillRect(i*s+off+3,j*s+3,s-6,s-6);if(off&&i===n-1){g.fillRect(3-s/2,j*s+3,s-6,s-6)}
  const gr=g.createLinearGradient(i*s,j*s,i*s+s,j*s+s);gr.addColorStop(0,rgba('#8fa0c8',.08));gr.addColorStop(1,rgba('#000',.12));g.fillStyle=gr;g.fillRect(i*s+off+3,j*s+3,s-6,s-6)}
 blotch(g,w,h,r,30,'#0c1020',.22,30,120)            // wet patches
 blotch(g,w,h,r,12,'#6c7ea8',.07,40,140)            // sheen
 speckle(g,w,h,r,2500,'#0e1220',.08,.25,.5,1.5);scratches(g,w,h,r,40,'#0c0f1a',.25,40,1)
})
const asphalt=seed=>paint(1024,1024,seed,(g,w,h,r)=>{g.fillStyle='#1a1e28';g.fillRect(0,0,w,h)
 speckle(g,w,h,r,6000,'#3a4152',.08,.3,.5,1.6);blotch(g,w,h,r,24,'#0a0c14',.3,40,160)
 g.fillStyle=rgba('#e9e3cf',.75);for(let x=0;x<w;x+=160)g.fillRect(x,h*.5-5,90,10)   // dashed centre line
 g.fillStyle=rgba('#e9e3cf',.55);g.fillRect(0,h*.06,w,6);g.fillRect(0,h*.94,w,6)})
// tower / building facade: window grid. mode 'map' (lit by the scene) or 'glow' (emissive map: lit windows only)
export const facade=(seed,base,mode,lit=.3)=>paint(512,1024,seed,(g,w,h,r)=>{
 g.fillStyle=mode==='glow'?'#000':base;g.fillRect(0,0,w,h)
 const cols=4,rows=10,cw=w/cols,rh=h/rows
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*cw+22,y=j*rh+22,ww=cw-44,hh=rh-46,on=r()<lit,cool=r()<.3
  if(mode==='glow'){if(on){g.fillStyle=cool?'#9fc4ff':'#ffbf6e';g.fillRect(x,y,ww,hh);g.fillStyle=rgba('#000',.35+.3*r());g.fillRect(x,y+hh*(.3+.5*r()),ww,hh)   // blinds
    }}
  else{g.fillStyle=on?'#6b5a48':'#182033';g.fillRect(x,y,ww,hh);g.fillStyle=rgba('#a8b8e0',.08);g.fillRect(x,y,ww*.35,hh)
   g.fillStyle='#0c0f18';g.fillRect(x+ww/2-2,y,4,hh);g.fillRect(x-4,y+hh,ww+8,6)}}
 if(mode!=='glow'){blotch(g,w,h,r,18,'#0a0c14',.18,20,90);for(let i=0;i<14;i++){const x=r()*w,gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,rgba('#05060c',0));gr.addColorStop(1,rgba('#05060c',.25));g.fillStyle=gr;g.fillRect(x,r()*h*.5,3,h)}}
},{})
// LED screen faces (original news graphics; no real channel). kind: 'wanted' | 'most_dangerous' | 'news'
export function drawFace(g,w,h,kind,r){
 const bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#0d1838');bg.addColorStop(1,'#1d2f5c');g.fillStyle=bg;g.fillRect(0,0,w,h)
 for(let i=0;i<9;i++){g.strokeStyle=rgba('#5d7fc8',.12);g.lineWidth=2;g.beginPath();g.arc(w*.72,h*.42,60+i*55,0,7);g.stroke()}
 if(kind!=='news'){
  // portrait placeholder: a handsome dark-haired man, 3/4, painted flat (the lead swaps in Vale's render later)
  const cx=w*.33,cy=h*.47,s=h*.36
  g.fillStyle='#1a1a1f';g.beginPath();g.moveTo(cx-s*1.5,h);g.quadraticCurveTo(cx-s*1.2,cy+s*.95,cx,cy+s*.9);g.quadraticCurveTo(cx+s*1.2,cy+s*.95,cx+s*1.5,h);g.fill()   // coat
  g.fillStyle='#5a1a2a';g.beginPath();g.moveTo(cx-s*.35,cy+s*.92);g.lineTo(cx,h);g.lineTo(cx+s*.35,cy+s*.92);g.fill()                                           // wine lining
  g.fillStyle='#0d0d10';g.beginPath();g.moveTo(cx-s*.28,cy+s*.9);g.lineTo(cx,cy+s*1.35);g.lineTo(cx+s*.28,cy+s*.9);g.fill()
  g.fillStyle='#b8876a';g.fillRect(cx-s*.17,cy+s*.45,s*.34,s*.5)                                                                                               // neck
  g.fillStyle='#c99a78';g.beginPath();g.ellipse(cx,cy,s*.42,s*.56,0,0,7);g.fill()                                                                             // face
  g.fillStyle='#8a6250';g.beginPath();g.ellipse(cx+s*.2,cy+s*.05,s*.2,s*.5,0,0,7);g.fill()                                                                    // shade side
  g.fillStyle='#14110f';g.beginPath();g.moveTo(cx-s*.46,cy-s*.1);g.quadraticCurveTo(cx-s*.52,cy-s*.72,cx,cy-s*.68);g.quadraticCurveTo(cx+s*.55,cy-s*.7,cx+s*.47,cy-s*.1)
  g.quadraticCurveTo(cx+s*.38,cy-s*.42,cx+s*.05,cy-s*.4);g.quadraticCurveTo(cx-s*.3,cy-s*.42,cx-s*.46,cy-s*.1);g.fill()                                       // swept-back hair
  g.strokeStyle='#14110f';g.lineWidth=s*.05;g.beginPath();g.moveTo(cx+s*.05,cy-s*.42);g.quadraticCurveTo(cx+s*.22,cy-s*.25,cx+s*.16,cy-s*.08);g.stroke()       // loose lock
  g.lineWidth=s*.045;g.lineCap='round';for(const sx of[-1,1]){g.beginPath();g.moveTo(cx+sx*s*.08,cy-s*.17);g.lineTo(cx+sx*s*.3,cy-s*.2);g.stroke()}         // brows
  g.fillStyle='#2b2a2a';for(const sx of[-1,1]){g.beginPath();g.ellipse(cx+sx*s*.19,cy-s*.06,s*.07,s*.035,0,0,7);g.fill()}
  g.strokeStyle='#6d4a3c';g.lineWidth=s*.03;g.beginPath();g.moveTo(cx,cy-s*.02);g.lineTo(cx-s*.04,cy+s*.17);g.lineTo(cx+s*.03,cy+s*.19);g.stroke()             // nose
  g.strokeStyle='#5a3328';g.lineWidth=s*.035;g.beginPath();g.moveTo(cx-s*.16,cy+s*.3);g.quadraticCurveTo(cx,cy+s*.36,cx+s*.17,cy+s*.28);g.stroke()             // slight smile
  g.fillStyle=rgba('#2a1d18',.25);g.beginPath();g.ellipse(cx,cy+s*.33,s*.34,s*.2,0,0,7);g.fill()                                                              // stubble
  // banner
  const by=h*.74;g.fillStyle='#c8141e';g.fillRect(0,by,w,h*.15);g.fillStyle='#7a0a10';g.fillRect(0,by+h*.15,w,h*.02)
  g.fillStyle='#fff6ea';g.textBaseline='middle';g.textAlign='left'
  if(kind==='wanted'){g.font=`900 ${h*.12|0}px sans-serif`;g.fillText('WANTED',w*.04,by+h*.077)
   g.font=`700 ${h*.045|0}px sans-serif`;g.fillText('DORIAN VALE  ·  DO NOT APPROACH',w*.42,by+h*.077)}
  else{const txt=typeof kind==='object'?kind.banner:'DORIAN VALE · MOST DANGEROUS MAN ALIVE';g.font=`900 ${h*(txt.length>40?.055:.065)|0}px sans-serif`;g.fillText(txt,w*.04,by+h*.077)}
  g.fillStyle='#0a0f22';g.fillRect(0,h*.91,w,h*.09);g.fillStyle='#d8e2ff';g.font=`600 ${h*.04|0}px sans-serif`
  g.fillText('BREAKING  ·  PLAZA STAND-OFF ENTERS SECOND HOUR  ·  RESIDENTS TOLD TO STAY INDOORS  ·  ',w*.02,h*.955)
 }else{g.fillStyle='#d8e2ff';g.font=`800 ${h*.1|0}px sans-serif`;g.textAlign='center';g.fillText('CITYWATCH 24',w/2,h*.45);g.font=`500 ${h*.05|0}px sans-serif`;g.fillText('NIGHT DESK · LIVE',w/2,h*.6)}
 // bug: original channel + LIVE
 g.fillStyle='#0a0f22';g.fillRect(w*.03,h*.05,w*.2,h*.08);g.fillStyle='#d8e2ff';g.font=`800 ${h*.045|0}px sans-serif`;g.textAlign='left';g.fillText('CITYWATCH 24',w*.045,h*.093)
 g.fillStyle='#c8141e';g.fillRect(w*.24,h*.05,w*.09,h*.08);g.fillStyle='#fff';g.fillText('● LIVE',w*.25,h*.093)
 // LED pixel grid
 g.fillStyle=rgba('#000',.22);for(let x=0;x<w;x+=5)g.fillRect(x,0,1,h);for(let y=0;y<h;y+=5)g.fillRect(0,y,w,1)
}
// crack overlay: radial white cracks from (u,v) growing with k (deterministic, redrawn only when k changes)
function drawCracks(g,w,h,u,vv,k,seed){
 g.clearRect(0,0,w,h);if(k<=0)return;const r=rng(seed),x0=u*w,y0=(1-vv)*h,n=14
 g.lineCap='round';g.lineJoin='round'
 // the crack paths are the same for every k (the random stream never depends on k); k only says how far they have run,
 // so the cracks grow continuously and a frame never depends on the frame seeked before it
 const branch=(x,y,a,len,lw,depth,reach)=>{g.lineWidth=lw;g.strokeStyle=rgba('#f4f8ff',.92);g.beginPath();g.moveTo(x,y)
  let L=0;while(L<len){a+=(r()-.5)*.5;const st=10+r()*16;x+=Math.cos(a)*st;y+=Math.sin(a)*st;L+=st;if(L<=reach)g.lineTo(x,y)
   if(depth<2&&r()<.08)branch(x,y,a+(r()<.5?-1:1)*(.5+r()*.6),len*.35*(1-L/len),lw*.6,depth+1,reach-L)}
  g.stroke()}
 for(let i=0;i<n;i++){const len=Math.max(w,h)*.75*(.45+.55*r());branch(x0,y0,i/n*6.283+r()*.4,len,5,0,len*k)}
 g.fillStyle=rgba('#f4f8ff',.85);g.beginPath();g.arc(x0,y0,8+18*k,0,7);g.fill()
 for(let ring=1;ring<=3;ring++){if(k<ring*.2)continue;g.strokeStyle=rgba('#e8f0ff',.6);g.lineWidth=2.5;g.beginPath()
  for(let i=0;i<=n;i++){const a=i/n*6.283,rr=(30+ring*45)*(.8+.4*r());i?g.lineTo(x0+Math.cos(a)*rr,y0+Math.sin(a)*rr):g.moveTo(x0+Math.cos(a)*rr,y0+Math.sin(a)*rr)}g.stroke()}
}
const flagTex=seed=>paint(256,160,seed,(g,w,h,r)=>{g.fillStyle='#1d2a52';g.fillRect(0,0,w,h);g.fillStyle='#efe2c4';g.beginPath();g.moveTo(0,h*.62)
 for(let x=0;x<=w;x+=8)g.lineTo(x,h*.55+Math.sin(x*.05)*10);g.lineTo(w,h*.78);for(let x=w;x>=0;x-=8)g.lineTo(x,h*.72+Math.sin(x*.05)*10);g.fill()
 g.fillStyle='#b5332a';g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?9:22;g.lineTo(w*.2+Math.cos(a)*rr,h*.3+Math.sin(a)*rr)}g.fill()},{repeat:false})
const awningTex=(seed,a,b)=>paint(256,128,seed,(g,w,h)=>{for(let x=0;x<w;x+=32){g.fillStyle=(x/32)%2?a:b;g.fillRect(x,0,32,h)}edge(g,w,h,4,.5)})
const signTex=(seed,txt,fg,bg)=>paint(512,96,seed,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='700 54px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+3);edge(g,w,h,4,.5)},{repeat:false})
const interiorTex=(seed,tv)=>paint(512,256,seed,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffcf8a');gr.addColorStop(1,'#a86a3a');g.fillStyle=gr;g.fillRect(0,0,w,h)
 for(let i=0;i<6;i++){g.fillStyle='#ffe9b8';g.beginPath();g.arc(40+i*85,18,9,0,7);g.fill()}
 g.fillStyle='#5b3a24';g.fillRect(0,h*.72,w,h*.28)
 for(let i=0;i<5;i++){const x=30+r()*(w-60);g.fillStyle='#2a1c14';g.beginPath();g.ellipse(x,h*.5,12,15,0,0,7);g.fill();g.fillRect(x-16,h*.56,32,h*.3)}
 if(tv){g.fillStyle='#0a0a10';g.fillRect(w*.6,h*.12,w*.3,h*.36);const c=document.createElement('canvas');c.width=320;c.height=176;drawFace(c.getContext('2d'),320,176,'wanted',r);g.drawImage(c,w*.61,h*.14,w*.28,h*.32)}},{repeat:false})

// ---------------- the set ----------------
export function plaza(scene,world,opts={}){
 const o={seed:808,time:'night',fog:true,...opts},R=rng(o.seed*13+1)
 const root=new T.Group();root.name='plaza';scene.add(root)
 const K=kit(root,world),lights=[],live=[]
 if(o.fog)scene.fog=new T.FogExp2('#1d2433',.0065)
 // materials
 const pavM=toon({map:paving(o.seed+1)}),asphM=toon({map:asphalt(o.seed+2)}),kerbM=toon({color:'#4a5468'})
 const steelM=toon({color:'#3b4150',rim:.25,rimColor:'#8fa6d8'}),darkM=toon({color:'#1a1e28'}),blackM=toon({color:'#111318'})
 const concM=toon({color:'#4e5870'}),stoneM=toon({color:'#46506a',rim:.15,rimColor:'#9fb4e0'}),waterM=toon({color:'#5d86b8',transparent:true,opacity:.78,rim:.5,rimColor:'#cfe2ff'})
 const lampHead=emit(SODIUM,1.8),flickM=emit(SODIUM,1.8),poleM=toon({color:'#22262f',rim:.3,rimColor:'#ffcf96'})
 // ---- ground: plaza paving, kerb, street, sidewalk ----
 const [s0,s1]=PZ.STREET
 K.arch('floor.plaza','floor',v(-60,-.3,s1),v(60,0,60),pavM,8,8,{cast:false})
 K.arch('floor.street','floor',v(-60,-.3,s0),v(60,0,s1),asphM,16,8,{cast:false})
 K.arch('floor.walk','floor',v(-60,-.3,PZ.TOWER_Z),v(60,0,s0),pavM,8,8,{cast:false})
 K.box([120,.04,.3],kerbM,v(0,.02,s1),{cast:false});K.box([120,.04,.3],kerbM,v(0,.02,s0),{cast:false})
 // puddles (dark mirror patches) + rain ripple rings on them
 const puddleM=new T.MeshBasicMaterial({color:'#5a6c92',transparent:true,opacity:.12,depthWrite:false}),puddles=[]
 for(let i=0;i<34;i++){const p=v(-30+R()*58,.012,-30+R()*50);if(p.distanceTo(PZ.FOUNTAIN)<7.5)continue
  const m=K.mesh(new T.CircleGeometry(1,20),puddleM,p,{rot:[-Math.PI/2,0,R()*3],cast:false});m.scale.set(.6+R()*1.6,.4+R()*.9,1);puddles.push(m)}
 // ---- tower block with the screen wall ----
 const TZ=PZ.TOWER_Z,towerMap=facade(o.seed+3,'#2c3448','map',.2),towerGlow=facade(o.seed+3,'#2c3448','glow',.2)
 for(const t of[towerMap,towerGlow])t.repeat.set(1,1)
 const towerM=toon({map:towerMap,emissiveMap:towerGlow,emissive:'#ffffff',emissiveIntensity:.6})
 const blds=[]
 blds.push(building(root,world,{id:'tower',min:v(-24,0,TZ-24),max:v(24,74,TZ),faces:['+z','-x','+x'],seed:o.seed+3,style:'concrete',base:5.2,floorH:3.4,night:true,lit:.22}))
 // screen recess (the scar left when the screen is torn off) + cable conduits + mounting brackets
 const {w:SW,h:SH,y:SY,x:SX}=PZ.SCREEN
 K.box([SW+1.2,SH+1.2,.36],toon({color:'#151821'}),v(SX,SY,TZ+.18),{cast:false})
 for(let i=0;i<6;i++)K.box([.18,SH,.16],toon({color:'#2a2f3c'}),v(SX-SW/2+2+i*3.2,SY,TZ+.42),{cast:false})
 const brackets=[];for(const bx of[-SW/2+1,-SW/4,0,SW/4,SW/2-1])for(const by of[SY-SH/2+.8,SY+SH/2-.8])brackets.push(K.box([.6,.6,.5],steelM,v(SX+bx,by,TZ+.5),{cast:false}))
 // ground floor lobby band + canopy
 K.box([40,4.2,.2],emit('#c9d6ee',.38),v(0,2.4,TZ+.12),{cast:false});for(let x=-19;x<=19;x+=2)K.box([.12,4.2,.1],darkM,v(x,2.4,TZ+.26),{cast:false})
 K.box([42,.35,3],steelM,v(0,4.8,TZ+1.5),{id:'tower.canopy',kind:'prop'})
 for(const x of[-20,-10,10,20])K.cyl(.18,.18,4.6,steelM,v(x,2.3,TZ+2.8),{id:'canopy.col'+x,kind:'prop',seg:10})
 // ---- the LED screen: separate object (group) ----
 const screen=(()=>{
  const g=new T.Group();g.position.set(SX,SY,TZ+.75);root.add(g)
  const fc=document.createElement('canvas');fc.width=1600;fc.height=880;const fg=fc.getContext('2d')
  const faceT=new T.CanvasTexture(fc);faceT.colorSpace=T.SRGBColorSpace;faceT.anisotropy=8
  const faceM=new T.MeshBasicMaterial({map:faceT,color:new T.Color(1,1,1).multiplyScalar(1.15),toneMapped:false})
  const face=new T.Mesh(new T.PlaneGeometry(SW,SH),faceM);face.position.z=.42;g.add(face)
  const cc=document.createElement('canvas');cc.width=1600;cc.height=880;const cg=cc.getContext('2d')
  const crackT=new T.CanvasTexture(cc);crackT.colorSpace=T.SRGBColorSpace
  const crackM=new T.MeshBasicMaterial({map:crackT,transparent:true,depthWrite:false,toneMapped:false,color:new T.Color(1,1,1).multiplyScalar(1.4)})
  const cracks=new T.Mesh(new T.PlaneGeometry(SW,SH),crackM);cracks.position.z=.44;g.add(cracks)
  // frame: border beams, back truss, bolts
  const add=(geo,m,p,rot)=>{const x=new T.Mesh(geo,m);x.position.copy(p);if(rot)x.rotation.set(...rot);x.castShadow=x.receiveShadow=true;g.add(x);return x}
  for(const s of[-1,1]){add(new T.BoxGeometry(SW+.8,.4,.8),steelM,v(0,s*(SH/2+.2),0));add(new T.BoxGeometry(.4,SH+.8,.8),steelM,v(s*(SW/2+.2),0,0))}
  add(new T.BoxGeometry(SW,SH,.3),darkM,v(0,0,.1))
  for(let i=1;i<8;i++)add(new T.BoxGeometry(.18,SH,.22),steelM,v(-SW/2+i*SW/8,0,-.2))
  for(let j=1;j<4;j++)add(new T.BoxGeometry(SW,.18,.22),steelM,v(0,-SH/2+j*SH/4,-.2))
  const boltM=toon({color:'#7d8496',rim:.4,rimColor:'#dfe8ff'})
  for(let i=0;i<=20;i++)for(const s of[-1,1])add(new T.CylinderGeometry(.06,.06,.12,8),boltM,v(-SW/2+i*SW/20,s*(SH/2+.2),.42),[Math.PI/2,0,0])
  // cables at the back: hidden while mounted, they whip loose when torn (scene drives screen.torn(k,t))
  const cableM=new T.LineBasicMaterial({color:'#0b0c12'}),cables=[]
  for(let i=0;i<6;i++){const geo=new T.BufferGeometry().setFromPoints(Array.from({length:12},()=>v()));const l=new T.Line(geo,cableM);l.visible=false;g.add(l);cables.push({l,x:-SW/2+2+i*3.2,ph:R()*6})}
  const light=new T.SpotLight(COLD,900,70,.75,.7,1.6);light.position.set(0,0,1.5);light.target.position.set(0,-SY+1,30);g.add(light,light.target);lights.push(light)
  const solid=world.addBox('screen',g.position.clone().add(v(0,0,.1)),v(SW+.8,SH+.8,.9),{kind:'prop',dynamic:true,blocksCamera:false})
  let kind=null,crackKey=null,tornK=0
  const api={root:g,face,light,solid,w:SW,h:SH,home:g.position.clone(),
   setFace(k){if(k===kind)return;kind=k;if(typeof k==='function')k(fg,fc.width,fc.height);else drawFace(fg,fc.width,fc.height,k,rng(o.seed+9));faceT.needsUpdate=true},
   // cracks spreading from the face point (u,v in 0..1, v up), k = 0..1
   crack(k,u=.5,vv=.12){const key=`${Math.round(k*40)}|${u.toFixed(3)}|${vv.toFixed(3)}`;if(key===crackKey)return;crackKey=key;drawCracks(cg,cc.width,cc.height,u,vv,Math.round(k*40)/40,o.seed+77);crackT.needsUpdate=true},
   torn(k){tornK=k},
   // re-register the collider after the scene moved/rotated root
   sync(){g.updateWorldMatrix(true,true);const box=new T.Mesh(new T.BoxGeometry(SW+.8,SH+.8,.9));box.position.set(0,0,.1);g.add(box);box.updateWorldMatrix(true,false)
    world.solids.splice(world.solids.indexOf(api.solid),1);api.solid=world.addMesh(box,{id:'screen',kind:'prop',dynamic:true,blocksCamera:false});g.remove(box)},
   brightness:1,
   update(t){faceM.color.setScalar(1.15*api.brightness*(1+.04*noise1(t*6,3)));light.intensity=900*api.brightness*(1+.05*noise1(t*6,3))
    for(const c of cables){c.l.visible=tornK>0;if(!tornK)continue;const p=c.l.geometry.attributes.position
     for(let i=0;i<12;i++){const s=i/11;p.setXYZ(i,c.x+Math.sin(t*7+c.ph+s*4)*s*s*1.6*tornK,-SH/2-s*5*tornK,-.3-Math.cos(t*5+c.ph+s*3)*s*1.2*tornK)}p.needsUpdate=true}}}
  api.setFace('wanted');api.crack(0);return api})()
 // ---- side building (right) with the second street screen; side building (left) with cafés ----
 const sideMap=facade(o.seed+4,'#262d40','map',.17),sideGlow=facade(o.seed+4,'#262d40','glow',.17)
 const sideM=toon({map:sideMap,emissiveMap:sideGlow,emissive:'#ffffff',emissiveIntensity:.5})
 blds.push(building(root,world,{id:'bldg.right',min:v(30,0,-50),max:v(54,46,12),faces:['-x','+z'],seed:o.seed+4,style:'stone',base:4.6,night:true}))
 blds.push(building(root,world,{id:'bldg.left',min:v(-62,0,-40),max:v(-36,30,20),faces:['+x','+z'],seed:o.seed+5,style:'brick',base:5,night:true}))
 blds.push(building(root,world,{id:'bldg.backL',min:v(-62,0,-70),max:v(-26,52,-40),faces:['+z','+x'],seed:o.seed+6,style:'glass',night:true}))
 blds.push(building(root,world,{id:'bldg.backR',min:v(26,0,-72),max:v(60,60,-50),faces:['+z','-x'],seed:o.seed+7,style:'concrete',night:true}))
 const screen2=(()=>{const c=document.createElement('canvas');c.width=1280;c.height=720;const t2=new T.CanvasTexture(c);t2.colorSpace=T.SRGBColorSpace
  const m=new T.MeshBasicMaterial({map:t2,toneMapped:false,color:new T.Color(1.1,1.1,1.1)})
  const g=new T.Group();g.position.set(29.4,15,-14);g.rotation.y=-Math.PI/2;root.add(g)
  const f=new T.Mesh(new T.PlaneGeometry(14,7.9),m);f.position.z=.3;g.add(f)
  const fr=new T.Mesh(new T.BoxGeometry(14.6,8.5,.5),steelM);fr.castShadow=true;g.add(fr)
  const L=new T.SpotLight('#dfe9ff',260,50,.8,.8,1.6);L.position.set(0,0,1);L.target.position.set(0,-15,20);g.add(L,L.target);lights.push(L)
  let kind=null
  return {root:g,face:f,light:L,setFace(k){if(k===kind)return;kind=k;if(typeof k==='function')k(c.getContext('2d'),c.width,c.height);else drawFace(c.getContext('2d'),c.width,c.height,k,rng(o.seed+10));t2.needsUpdate=true},
   update(t){m.color.setScalar(1.1*(1+.05*noise1(t*5,8)))}}})()
 screen2.setFace('most_dangerous')
 // café fronts on the left building (x = -36, facing +x)
 const cafes=[['LUMA','#c45a3a','#efe2c4'],['CORNER 9','#2f4a6e','#e6dcc6'],['BREWHALL','#8a3b2e','#e8d6b0']]
 const cafeWin=[]
 cafes.forEach(([name,a,b],i)=>{const zc=-16+i*11
  const win=K.mesh(new T.PlaneGeometry(8,3),new T.MeshBasicMaterial({map:interiorTex(o.seed+20+i,i===1),toneMapped:false}),v(-35.9,1.8,zc),{rot:[0,Math.PI/2,0],cast:false});cafeWin.push(win)
  K.box([.15,3.3,.25],darkM,v(-35.85,1.8,zc-4.1));K.box([.15,3.3,.25],darkM,v(-35.85,1.8,zc+4.1));K.box([.2,.25,8.4],darkM,v(-35.85,3.45,zc))
  K.mesh(new T.PlaneGeometry(6,1),new T.MeshBasicMaterial({map:signTex(o.seed+30+i,name,'#f4e9d0',a),color:new T.Color(1.15,1.1,1.05)}),v(-35.8,4.2,zc),{rot:[0,Math.PI/2,0],cast:false})
  const aw=K.mesh(new T.BoxGeometry(2.2,.06,8.6),toon({map:awningTex(o.seed+40+i,a,b)}),v(-34.9,3.75,zc),{rot:[0,0,-.32]})
  world.addMesh(aw,{id:'awning'+i,kind:'prop'})
  // string lights under the awning
  for(let k=0;k<12;k++)K.mesh(new T.SphereGeometry(.05,6,4),emit('#ffd9a0',1.6),v(-34.3,3.35-Math.sin(k/11*Math.PI)*.25,zc-4+k*8/11),{cast:false})
  // tables and chairs (registered)
  for(let k=0;k<3;k++){const tp=v(-32.8+(k%2)*.4,0,zc-2.8+k*2.8)
   K.cyl(.42,.42,.04,toon({color:'#2a2e38',rim:.2}),tp.clone().setY(.74),{seg:16});K.cyl(.04,.04,.72,blackM,tp.clone().setY(.36),{seg:8})
   world.addCylinder(`cafe${i}.table${k}`,tp.clone().setY(.38),.44,.76,{kind:'furniture'})
   for(const ang of[0,Math.PI*.9+R()*.3]){const cp=tp.clone().add(v(Math.cos(ang)*.72,0,Math.sin(ang)*.72)),ch=new T.Group();ch.position.copy(cp);ch.rotation.y=-ang+Math.PI/2+(R()-.5)*.4;root.add(ch)
    const cm=toon({color:i===1?'#3c5274':'#7a3a2c',rim:.2})
    for(const[gx,gy,gz,sx,sy,sz]of[[0,.45,0,.42,.04,.42],[0,.72,-.2,.42,.5,.04],[-.18,.22,-.18,.03,.45,.03],[.18,.22,-.18,.03,.45,.03],[-.18,.22,.18,.03,.45,.03],[.18,.22,.18,.03,.45,.03]]){const x=new T.Mesh(new T.BoxGeometry(sx,sy,sz),cm);x.position.set(gx,gy,gz);x.castShadow=true;ch.add(x)}
    ch.updateWorldMatrix(true,true);world.addBox(`cafe${i}.chair${k}${ang>1?'b':'a'}`,cp.clone().setY(.5),v(.45,1,.45),{kind:'furniture',quat:ch.quaternion})}}
  const cl=new T.PointLight('#ffc07a',45,12,2);cl.position.set(-33.6,2.6,zc);root.add(cl);lights.push(cl)
  // menu A-board
  const ab=K.box([.06,.9,.6],toon({color:'#1d1f26'}),v(-33.6,.45,zc+3.6),{id:`cafe${i}.board`,kind:'prop'});ab.rotation.z=.12})
 // ---- crowd stands ----
 const standM=toon({color:'#2d3446',rim:.15,rimColor:'#9fb4e0'}),railM=toon({color:'#8b93a6',rim:.3})
 const stands=[]  // {seats:[{p, face}]}
 // grandstands: concrete risers and treads, folding seats in rows, aisles with half steps and handrails every 10 m,
 // scaffold frames at the open ends, an LED ribbon fascia with scrolling text along the front, exit signs at the aisles
 const seatM=toon({color:'#3a4a6a',rim:.3,rimColor:'#cfe4ff'}),riserM=toon({map:TEX.concrete(o.seed+90,'#5a6070',1)}),treadM=toon({color:'#4a5060',rim:.1}),scafM=toon({color:'#8a8e96',rim:.4})
 const ribbons=[]
 const mkStand=(id,origin,dir,width,tiers,depth,rise)=>{   // dir: unit vector the crowd FACES (toward the plaza)
  const back=dir.clone().negate(),side=v(-dir.z,0,dir.x),seats=[],alongX=Math.abs(dir.z)>.5,yaw=Math.atan2(dir.x,dir.z)
  const aisles=[];for(let a=-width/2+5;a<width/2-2;a+=10)aisles.push(a)
  const isAisle=s=>aisles.some(a=>Math.abs(s-a)<.7)
  const seatPos=[]
  for(let i=0;i<tiers;i++){const c=origin.clone().addScaledVector(back,depth*(i+.5)),hgt=rise*(i+1)
   const size=alongX?v(width,hgt,depth):v(depth,hgt,width)
   K.box([size.x,size.y,size.z],riserM,c.clone().setY(hgt/2),{id:`${id}.tier${i}`,kind:'prop'})
   const nose=c.clone().addScaledVector(dir,depth/2-.03).setY(hgt-.03);K.box(alongX?[width,.06,.08]:[.08,.06,width],treadM,nose,{cast:false})   // tread nosing
   for(const a of aisles){const ap=c.clone().addScaledVector(side,a);K.box(alongX?[1.2,.06,depth*.5]:[depth*.5,.06,1.2],treadM,ap.clone().addScaledVector(dir,depth*.25).setY(hgt-rise/2+.03),{cast:false})   // half step
    const hr=ap.clone().setY(hgt+.95);K.cyl(.025,.025,.95,scafM,hr.clone().setY(hgt+.47),{seg:6})}
   for(let k=0;k<width/.62-1;k++){const s=-width/2+.5+k*.62+(R()-.5)*.06;if(isAisle(s))continue
    seatPos.push({p:c.clone().addScaledVector(side,s).addScaledVector(back,depth*.3).setY(hgt)})
    if(R()<.06)continue
    seats.push({p:c.clone().addScaledVector(side,s).addScaledVector(dir,depth*.05).addScaledVector(back,(R()-.5)*.15).setY(hgt),dir,side,tier:i})}}
  // handrail line along each aisle
  for(const a of aisles){const a0=origin.clone().addScaledVector(side,a).setY(rise+.95),a1=origin.clone().addScaledVector(side,a).addScaledVector(back,depth*tiers).setY(rise*tiers+.95)
   const m=K.mesh(new T.CylinderGeometry(.03,.03,a0.distanceTo(a1),8),scafM,a0.clone().lerp(a1,.5));m.lookAt(a1);m.rotateX(Math.PI/2)
   const ex=K.mesh(new T.BoxGeometry(.5,.22,.06),new T.MeshBasicMaterial({map:paint(128,56,o.seed+91,(g,w,h)=>{g.fillStyle='#b5332a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('EXIT',w/2,40)},{repeat:false}),toneMapped:false}),a1.clone().add(v(0,1.4,0)),{cast:false});ex.rotation.y=yaw}
  // folding seats (instanced): seat pan + back
  const nS=seatPos.length,pan=new T.InstancedMesh(new T.BoxGeometry(.44,.05,.4),seatM,nS),sb=new T.InstancedMesh(new T.BoxGeometry(.44,.42,.05),seatM,nS),Ms=new T.Matrix4(),Qs=new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw)
  seatPos.forEach((q,i)=>{Ms.compose(q.p.clone().setY(q.p.y+.42),Qs,v(1,1,1));pan.setMatrixAt(i,Ms);Ms.compose(q.p.clone().addScaledVector(back,.2).setY(q.p.y+.66),Qs,v(1,1,1));sb.setMatrixAt(i,Ms)})
  for(const m of[pan,sb]){m.castShadow=m.receiveShadow=true;root.add(m)}
  // scaffold at the open ends: posts, ledgers and diagonals
  for(const e of[-1,1]){const endP=origin.clone().addScaledVector(side,e*(width/2+.15))
   for(let i=0;i<=tiers;i+=2){const p=endP.clone().addScaledVector(back,depth*i),h=rise*Math.max(1,i)+1.1;K.cyl(.05,.05,h,scafM,p.clone().setY(h/2),{seg:8})}
   for(let i=0;i<tiers;i+=2){const a=endP.clone().addScaledVector(back,depth*i).setY(.2),b=endP.clone().addScaledVector(back,depth*(i+2)).setY(rise*(i+2));const m=K.mesh(new T.CylinderGeometry(.035,.035,a.distanceTo(b),6),scafM,a.clone().lerp(b,.5));m.lookAt(b);m.rotateX(Math.PI/2)}}
  // front barrier fence + LED ribbon fascia with scrolling text
  const fz=origin.clone().addScaledVector(dir,1.2)
  for(let k=0;k<=width/2.2;k++){const p=fz.clone().addScaledVector(side,-width/2+k*2.2);K.cyl(.03,.03,1.1,railM,p.clone().setY(.55),{seg:6})}
  K.box(alongX?[width,.06,.06]:[.06,.06,width],railM,fz.clone().setY(1.08))
  world.addBox(id+'.barrier',fz.clone().setY(.55),alongX?v(width,1.1,.1):v(.1,1.1,width),{kind:'prop'})
  const rt=paint(2048,64,o.seed+92,(g,w,h)=>{g.fillStyle='#05060a';g.fillRect(0,0,w,h);g.fillStyle='#ff4a3a';g.font='bold 44px sans-serif';for(let x=0;x<w;x+=1024){g.fillText('CITYWATCH 24 · LIVE FROM THE PLAZA · ',x+10,48)}g.fillStyle='rgba(0,0,0,.35)';for(let x=0;x<w;x+=4)g.fillRect(x,0,1,h)})
  rt.wrapS=T.RepeatWrapping;rt.repeat.set(width/20,1)
  const rib=K.mesh(new T.PlaneGeometry(width,.32),new T.MeshBasicMaterial({map:rt,toneMapped:false}),origin.clone().addScaledVector(dir,.02).setY(rise*.55),{cast:false});rib.rotation.y=yaw;ribbons.push(rt)
  // crowd volume over each tier (the camera stays out of the people)
  for(let i=0;i<tiers;i++){const c=origin.clone().addScaledVector(back,depth*(i+.5));world.addBox(`${id}.crowd${i}`,c.clone().setY(rise*(i+1)+.85),alongX?v(width,1.7,depth):v(depth,1.7,width),{kind:'prop',blocksCamera:false})}
  stands.push({id,seats});return seats}
 mkStand('standF',v(0,0,PZ.STAND_Z),v(0,0,-1),60,12,1.3,.5)
 mkStand('standR',v(19,0,4),v(-1,0,0),20,7,1.3,.45)
 // the plaza edge crowd: standing people behind the café barrier (left) – a short standing row
 const standSeats=[];for(let k=0;k<26;k++)standSeats.push({p:v(-29.5+(R()-.5)*.6,0,-10+k*.85),dir:v(1,0,0),side:v(0,0,1),tier:-1})
 world.addBox('crowd.left',v(-29.5,.9,1),v(1.2,1.8,22.5),{kind:'prop',blocksCamera:false})
 K.box([.06,.06,23],railM,v(-28.6,1.05,1));world.addBox('barrier.left',v(-28.6,.55,1),v(.1,1.1,23),{kind:'prop'})
 for(let k=0;k<=10;k++)K.cyl(.03,.03,1.1,railM,v(-28.6,.55,-10.5+k*2.3),{seg:6})
 // crowd: the rows nearest the action are real 3D extras (cast/extras.js), every other seat is the instanced LOD.
 // o.nearExtras (default 30) caps the real ones; set({crowd: energy, crowdAct: 'duck'|'cover_head'|'scream'|...}) for big beats.
 const people=[...stands.flatMap(s=>s.seats),...standSeats]
 const nearCap=o.nearExtras??30,nearPick=people.map((q,i)=>({q,i,d:q.tier===0?Math.abs(q.p.x):q.tier===1?Math.abs(q.p.x)+3:q.tier===-1?Math.abs(q.p.z-4)+2.5:99}))
  .filter(a=>a.d<99&&(a.q.tier!==-1||true)).sort((a,b)=>a.d-b.d).slice(0,nearCap)
 const nearSet=new Set(nearPick.map(a=>a.i))
 const far=people.filter((_,i)=>!nearSet.has(i))
 const lod=crowdLOD(root,far,{seed:o.seed+5})
 const ACTS=['cheer','film_phone','point','idle','cheer','film_phone','idle','cheer']
 const near=nearPick.map((a,j)=>{const x=createExtra(root,{preset:(j*5+3)%EXTRA_PRESETS.length,seed:o.seed+j*13});return {x,q:a.q,act:ACTS[(j*3+1)%ACTS.length],ph:R()*6}})
 const M=new T.Matrix4()
 let crowdEnergy=1,crowdAct=null
 const BIG={duck:['duck','cover_head','shield_child','scream'],cover_head:['cover_head','duck','scream'],scream:['scream','cover_head','point']}
 function crowd(t){
  lod.update(t,crowdEnergy)
  for(const [j,n] of near.entries()){const yaw=Math.atan2(n.q.dir.x,n.q.dir.z)
   const name=crowdAct?(BIG[crowdAct]||[crowdAct])[j%(BIG[crowdAct]||[crowdAct]).length]:n.act
   const cyc=smooth(Math.sin(t*.45+n.ph),-.2,.4)*Math.min(1,crowdEnergy)
   const k=crowdAct?1:(name==='idle'?0:name==='film_phone'?1:cyc)
   n.x.act(name,t,{x:n.q.p.x,z:n.q.p.z,yaw,floor:n.q.p.y,k,target:name==='point'?PZ.FOUNTAIN.clone().setY(2):null},null)}
 }
 // ---- fountain ----
 const F=PZ.FOUNTAIN
 K.cyl(6,6.2,.6,stoneM,F.clone().setY(.3),{seg:40,id:'fountain.rim',kind:'prop'})
 K.cyl(5.6,5.6,.05,waterM,F.clone().setY(.5),{seg:40})
 K.cyl(1.6,2,1.4,stoneM,F.clone().setY(.7),{seg:24,id:'fountain.base',kind:'prop'})
 K.cyl(.5,.7,2.6,stoneM,F.clone().setY(2.2),{seg:16,id:'fountain.column',kind:'prop'})
 K.cyl(2.6,2.4,.3,stoneM,F.clone().setY(2.6),{seg:28});K.cyl(1.2,1.1,.25,stoneM,F.clone().setY(3.6),{seg:20})
 world.addCylinder('fountain.bowl',F.clone().setY(2.6),2.6,.3,{kind:'prop'})
 const jetM=toon({color:'#a9c8f0',transparent:true,opacity:.75,rim:.6,rimColor:'#ffffff'}),jets=[]
 const jet0=K.mesh(new T.CylinderGeometry(.08,.22,2.4,10,1,true),jetM,F.clone().setY(4.9),{cast:false});jets.push({m:jet0,base:4.9,amp:.25})
 for(let i=0;i<8;i++){const a=i/8*6.283,dx=Math.cos(a),dz=Math.sin(a)
  const curve=new T.CatmullRomCurve3([v(dx*5.5,.62,dz*5.5),v(dx*4.6,1.9,dz*4.6),v(dx*3.3,1.5,dz*3.3),v(dx*2.6,.55,dz*2.6)])
  const m=K.mesh(new T.TubeGeometry(curve,20,.06,6,false),jetM,F.clone(),{cast:false});jets.push({m,base:0,amp:.06,i,arc:true})}
 const fLight=new T.PointLight('#ffd7a0',60,14,2);fLight.position.copy(F).setY(.9);root.add(fLight);lights.push(fLight)
 // ---- lampposts (sodium) ----
 const lampPos=[];for(let i=0;i<8;i++){const a=i/8*6.283+.2;lampPos.push(F.clone().add(v(Math.cos(a)*11,0,Math.sin(a)*11)))}
 for(const x of[-26,-13,13,26])lampPos.push(v(x,0,-24.6))
 lampPos.push(v(-27,0,14),v(16,0,16))
 const lampHeads=[],pools=[]
 const poolT=paint(128,128,5,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,180,90,.32)');gr.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)},{repeat:false})
 const poolM=new T.MeshBasicMaterial({map:poolT,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 lampPos.forEach((p,i)=>{K.cyl(.09,.14,7.4,poleM,p.clone().setY(3.7),{id:'lamp'+i,kind:'prop',seg:10});K.cyl(.22,.26,.3,poleM,p.clone().setY(.15),{seg:10})
  K.box([.9,.08,.08],poleM,p.clone().add(v(.3,7.2,0)),{cast:false})
  lampHeads.push(K.mesh(new T.SphereGeometry(.28,14,8,0,6.283,0,Math.PI/2),i===3?flickM:lampHead,p.clone().add(v(.7,7.05,0)),{rot:[Math.PI,0,0],cast:false}))
  K.mesh(new T.CylinderGeometry(.34,.34,.12,14),poleM,p.clone().add(v(.7,7.12,0)),{cast:false})
  pools.push(K.mesh(new T.PlaneGeometry(12,12),poolM,p.clone().add(v(.7,.015,0)),{rot:[-Math.PI/2,0,0],cast:false}))})
 const lampLights=[];for(const i of[0,2,4,6,9,10,12,13]){const p=lampPos[i];const L=new T.PointLight(SODIUM,70,22,2);L.position.copy(p).add(v(.7,6.8,0));root.add(L);lights.push(L);lampLights.push(L)}
 const FLICK=3  // one lamp buzzes and flickers
 // ---- stage (left, in front of the tower): deck with a pleated skirt, front stairs, square lattice truss, moving heads on
 // yokes, par cans, speaker stacks with grilles, monitor wedges, an LED backdrop, cable runs ----
 const SG=v(-15,0,-20.5)
 K.box([14,1.2,7],toon({color:'#20242e'}),SG.clone().setY(.6),{id:'stage',kind:'prop'})
 K.box([14.1,.08,7.1],toon({map:TEX.planks(o.seed+93,'#3a3430',{n:12})}),SG.clone().setY(1.24),{cast:false})
 const skirtT=paint(512,64,o.seed+94,(g,w,h)=>{g.fillStyle='#0c0c10';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=12){const gr=g.createLinearGradient(x,0,x+12,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=gr;g.fillRect(x,0,12,h)}})
 skirtT.wrapS=T.RepeatWrapping;skirtT.repeat.set(6,1);K.mesh(new T.PlaneGeometry(14,1.2),toon({map:skirtT}),SG.clone().add(v(0,.6,3.52)),{cast:false})
 for(let i=0;i<5;i++)K.box([2.4,.24*(i+1),.35],toon({color:'#2a2c34'}),SG.clone().add(v(4.5,.12*(i+1),3.5+.35*(5-i)-.17)),{id:'stage.step'+i,kind:'prop'})
 // square truss: four chords and lattice diagonals per segment (instanced tubes)
 const trussM=toon({color:'#b5b8c2',rim:.5,rimColor:'#ffffff'}),tubes=[]
 const chord=(a,b,r)=>tubes.push({a,b,r})
 const truss=(a,b,s=.4)=>{const d=b.clone().sub(a),L=d.length(),dn=d.clone().normalize(),u=Math.abs(dn.y)>.9?v(1,0,0):v(0,1,0),e1=u.clone().cross(dn).normalize().multiplyScalar(s/2),e2=dn.clone().cross(e1).normalize().multiplyScalar(s/2)
  const C=[e1.clone().add(e2),e1.clone().sub(e2),e1.clone().negate().sub(e2),e1.clone().negate().add(e2)]
  for(const c of C)chord(a.clone().add(c),b.clone().add(c),.03)
  const n=Math.max(1,Math.round(L/.5));for(let k=0;k<n;k++){const p0=a.clone().addScaledVector(d,k/n),p1=a.clone().addScaledVector(d,(k+1)/n);for(let j=0;j<4;j++)chord(p0.clone().add(C[j]),p1.clone().add(C[(j+1)%4]),.012)}}
 const tops=[[-21.8,-23.8],[-8.2,-23.8],[-8.2,-17.2],[-21.8,-17.2]].map(([x,z])=>v(x,8.2,z))
 for(const[x,z]of[[-21.8,-23.8],[-8.2,-23.8],[-21.8,-17.2],[-8.2,-17.2]]){truss(v(x,1.25,z),v(x,8.2,z));world.addBox(`truss${x}${z}`,v(x,4.7,z),v(.45,7,.45),{kind:'prop'})}
 for(let i=0;i<4;i++)truss(tops[i],tops[(i+1)%4])
 const tg=new T.CylinderGeometry(1,1,1,6),tI=new T.InstancedMesh(tg,trussM,tubes.length),Mt=new T.Matrix4(),Qt=new T.Quaternion()
 tubes.forEach((q,i)=>{const d=q.b.clone().sub(q.a),L=d.length();Qt.setFromUnitVectors(v(0,1,0),d.normalize());Mt.compose(q.a.clone().lerp(q.b,.5),Qt,v(q.r,L,q.r));tI.setMatrixAt(i,Mt)});tI.castShadow=true;root.add(tI)
 // moving heads (yoke + head) and par cans along the front truss; beams in the rain
 const heads=[],parM=[]
 for(let i=0;i<5;i++){const p=v(-20.4+i*2.7,7.75,-17.2),yk=new T.Group();yk.position.copy(p);root.add(yk)
  const base=new T.Mesh(new T.BoxGeometry(.4,.14,.3),toon({color:'#1a1a20'}));base.position.y=.25;yk.add(base)
  for(const s of[-1,1]){const arm=new T.Mesh(new T.BoxGeometry(.06,.36,.14),toon({color:'#1a1a20'}));arm.position.set(s*.2,.02,0);yk.add(arm)}
  const hd=new T.Group();hd.position.y=-.08;yk.add(hd);const can=new T.Mesh(new T.CylinderGeometry(.14,.17,.36,14),toon({color:'#202026',rim:.4}));can.rotation.x=Math.PI/2;hd.add(can)
  const lens=new T.Mesh(new T.CircleGeometry(.12,14),emit('#e8f0ff',1.8));lens.position.z=.19;hd.add(lens)
  const beam=new T.Mesh(new T.ConeGeometry(1.4,14,16,1,true),new T.MeshBasicMaterial({color:'#c8d8ff',transparent:true,opacity:.032,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));beam.geometry.translate(0,-7,0);beam.rotation.x=-Math.PI/2;beam.position.z=.2;hd.add(beam)
  heads.push({yk,hd,i})}
 for(let i=0;i<6;i++){const g=new T.Group();g.position.set(-20+i*2,7.8,-23.8);root.add(g);const c=new T.Mesh(new T.CylinderGeometry(.14,.16,.36,12),toon({color:'#1a1a20'}));c.rotation.x=Math.PI/2+.5;g.add(c)
  const l=new T.Mesh(new T.CircleGeometry(.12,12),emit('#ffffff',1));l.position.set(0,-.08,.17);l.rotation.x=.5;g.add(l);parM.push(l)}
 // speaker stacks with grilles, monitor wedges
 const grilleT=paint(128,256,o.seed+95,(g,w,h)=>{g.fillStyle='#141418';g.fillRect(0,0,w,h);for(let y=4;y<h;y+=6)for(let x=4;x<w;x+=6){g.fillStyle='#2a2a32';g.fillRect(x,y,3,3)}g.strokeStyle='#3a3a42';g.lineWidth=4;g.strokeRect(2,2,w-4,h-4)},{repeat:false})
 for(const x of[-21,-9])for(let k=0;k<3;k++){const b=K.box([1.4,.8,1.2],toon({color:'#16161a'}),v(x,1.65+k*.82,-18),{id:`speaker${x}_${k}`,kind:'prop'});K.mesh(new T.PlaneGeometry(1.3,.72),toon({map:grilleT}),v(x,1.65+k*.82,-17.39),{cast:false})}
 for(const x of[-17,-13]){const w=K.box([.8,.4,.5],toon({color:'#16161a'}),v(x,1.45,-17.6),{});w.rotation.x=-.5}
 K.box([.7,1.2,.5],toon({color:'#3a3f4c'}),v(-15,1.8,-18.5),{id:'podium',kind:'prop'})
 K.mesh(new T.CylinderGeometry(.012,.012,1.1,6),toon({color:'#1a1a20'}),v(-15,2.9,-18.4),{rot:[.3,0,0]})
 // LED backdrop at the back of the stage (animated pattern) and cable runs on the paving
 const bdC=document.createElement('canvas');bdC.width=512;bdC.height=256;const bdT=new T.CanvasTexture(bdC);bdT.colorSpace=T.SRGBColorSpace
 const backdrop=K.mesh(new T.PlaneGeometry(12,5.5),new T.MeshBasicMaterial({map:bdT,toneMapped:false}),v(-15,4.1,-23.7),{cast:false})
 for(const[a,b]of[[v(-21,.03,-17),v(-24,.03,-10)],[v(-9,.03,-17),v(-6,.03,-12)]]){const c=new T.CatmullRomCurve3([a,a.clone().lerp(b,.5).add(v(.6,0,.4)),b]);K.mesh(new T.TubeGeometry(c,16,.03,6,false),toon({color:'#0c0c10'}),v(),{cast:false})}
 const stageLive=t=>{for(const h of heads){h.yk.rotation.y=.5*Math.sin(t*.6+h.i);h.hd.rotation.x=-.9+.35*Math.sin(t*.8+h.i*1.3)}
  const g=bdC.getContext('2d');g.fillStyle='#0a0c18';g.fillRect(0,0,512,256);for(let i=0;i<9;i++){g.strokeStyle=`rgba(${120+i*10},${140+i*8},255,.5)`;g.lineWidth=6;g.beginPath();for(let x=0;x<=512;x+=16)g.lineTo(x,128+60*Math.sin(x*.02+t*1.5+i*.7));g.stroke()}
  g.fillStyle='rgba(0,0,0,.4)';for(let x=0;x<512;x+=4)g.fillRect(x,0,1,256);bdT.needsUpdate=true}
 // ---- street furniture: bollards, flags, vents, bins, bus shelter ----
 for(let x=-30;x<=30;x+=3){if(Math.abs(x)<1)continue;K.cyl(.12,.14,.9,poleM,v(x,.45,-25.5),{id:'bollard'+x,kind:'prop',seg:8})}
 const flags=[],flagM=toon({map:flagTex(o.seed+50),side:T.DoubleSide,rim:.2})
 for(const x of[-23,-17,17,23]){K.cyl(.06,.08,11,poleM,v(x,5.5,-24.8),{id:'flagpole'+x,kind:'prop',seg:8})
  const geo=new T.PlaneGeometry(3,1.8,14,6);geo.translate(1.5,0,0);const m=K.mesh(geo,flagM,v(x+.07,10,-24.8),{cast:true});flags.push({m,base:geo.attributes.position.array.slice(),ph:R()*6})}
 const grateM=toon({color:'#1b1e26'})
 const vents=[v(-12,0,8),v(13,0,6),v(8,0,-15),v(-20,0,-6)]
 for(const g of vents)K.box([1.2,.02,.8],grateM,g.clone().setY(.012),{cast:false})
 const steam=vents.map((g,i)=>FX.smokeColumn(root,{origin:g.clone().setY(.03),height:2.2,rate:7,width:.22,scale:.8,life:2.6,wind:v(.35,0,-.1),seed:60+i,colors:['#9aa6bd','#6d7890','#454e66'],heat:0}))
 const roofSteam=[v(-48,30,-10),v(40,46,-30),v(-10,74,-48)].map((g,i)=>FX.smokeColumn(root,{origin:g,height:6,rate:4,width:.9,life:4,wind:v(1.4,0,0),seed:80+i,colors:['#5f6a84','#46506a','#2f3648'],heat:0}))
 for(const p of[v(-24,0,-12),v(24,0,-22),v(12,0,18)])K.cyl(.32,.3,1,toon({color:'#2a3a3a'}),p.clone().setY(.5),{id:'bin'+p.x,kind:'prop',seg:12})
 // ---- parked cars (3 liftable) ----
 const carCols=['#2b3f6b','#7a2c2c','#c9b99a','#1c1e24','#a85a2a','#3d4a5a','#5c2f4a']
 function mkCar(id,pos,yaw,color,liftable,kind='sedan'){const car=vehicle(root,kind,{color,seed:o.seed+id.length*7+pos.x|0,lights:.15}),g=car.root;g.position.copy(pos);g.rotation.y=yaw
  g.updateWorldMatrix(true,true);const sz=car.size.clone().add(v(.2,0,.2)),cy=sz.y/2
  const solid=world.addBox(id,pos.clone().setY(cy),sz,{kind:'prop',dynamic:liftable,quat:new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw)})
  const api={id,root:g,car,home:pos.clone(),homeYaw:yaw,solid,
   sync(){g.updateWorldMatrix(true,true);const c=v(0,cy,0).applyMatrix4(g.matrixWorld);world.solids.splice(world.solids.indexOf(api.solid),1)
    api.solid=world.addBox(id,c,sz,{kind:'prop',dynamic:true,quat:g.getWorldQuaternion(new T.Quaternion())})}}
  return api}
 const cars=[-16,-10,-4].map((x,i)=>mkCar('car.lift'+i,v(x,0,-27.6),0,carCols[i],true,['sedan','hatch','suv'][i]))
 const parked=[[6,-27.6,0],[12.5,-27.6,0],[-24,-27.6,0],[24,-32.4,Math.PI],[0,-32.4,Math.PI],[-15,-32.4,Math.PI]].map(([x,z,y],i)=>mkCar('car.park'+i,v(x,0,z),y,carCols[3+i%4],false,['taxi','sedan','van','hatch','suv','sedan'][i]))
 // ---- news van with a turning dish and a monitor rack ----
 const vanCar=vehicle(root,'news_van',{color:'#d9dce2',livery:'CITYWATCH 24',seed:o.seed+61,lights:.2}),van=vanCar.root;van.position.set(15,0,-20.5);van.rotation.y=.12
 const vadd=(geo,m,p)=>{const x=new T.Mesh(geo,m);x.position.copy(p);x.castShadow=x.receiveShadow=true;van.add(x);return x}
 vadd(new T.CylinderGeometry(.08,.08,1.4,8),steelM,v(-1.6,2.9,0))
 const dish=new T.Group();dish.position.set(-1.6,3.7,0);van.add(dish)
 const dm=new T.Mesh(new T.SphereGeometry(.8,18,8,0,6.283,0,1.1),toon({color:'#e3e6ec',side:T.DoubleSide,rim:.3}));dm.rotation.x=-Math.PI/2-.5;dm.castShadow=true;dish.add(dm)
 const vanBeacon=new T.Mesh(new T.SphereGeometry(.12,8,6),emit('#ff3020',1.6));vanBeacon.position.set(1.6,2.42,0);van.add(vanBeacon)
 van.updateWorldMatrix(true,true);world.addBox('van',v(15,1.5,-20.5),v(6.4,3,2.4),{kind:'prop',quat:van.quaternion})
 // monitor rack beside the van (two monitors with his face)
 const monC=document.createElement('canvas');monC.width=320;monC.height=180;drawFace(monC.getContext('2d'),320,180,'wanted',rng(3))
 const monT=new T.CanvasTexture(monC);monT.colorSpace=T.SRGBColorSpace
 K.box([1.6,1.1,.7],toon({color:'#2a2e38'}),v(11.2,.55,-18.2),{id:'monitor.cart',kind:'prop'})
 const monitors=[0,1].map(i=>K.mesh(new T.PlaneGeometry(.7,.42),new T.MeshBasicMaterial({map:monT,toneMapped:false}),v(10.8+i*.8,1.35,-17.88),{cast:false}))
 for(let i=0;i<2;i++)K.box([.76,.48,.12],blackM,v(10.8+i*.8,1.35,-17.96))
 // ---- news drones (orbiting, red recording lights) ----
 const drones=[0,1,2].map(i=>{const D=drone(root,{seed:i});D.root.scale.setScalar(1.3);return {...D,i,r:7+i*3.5,h:14+i*3,sp:.18+.05*i,ph:i*2.1}})
 // ---- far city: two skyline layers (hazier with distance), sky dome, clouds with distant lightning ----
 // far city: two rings of real buildings in far mode (massing, setbacks, crowns, lit window rows, roof beacons)
 const farLayer=(n,r0,r1,h0,h1,seed)=>{const rr=rng(seed)
  for(let i=0;i<n;i++){const a=-Math.PI*.95+rr()*Math.PI*1.9,dist=r0+rr()*(r1-r0),w=10+rr()*18,d=10+rr()*16,h=h0+rr()*(h1-h0)
   const x=Math.sin(a)*dist,z=-Math.cos(a)*dist+(-10);if(z>25&&Math.abs(x)<40)continue
   blds.push(building(root,null,{min:v(x-w/2,0,z-d/2),max:v(x+w/2,h,z+d/2),faces:[x>0?'-x':'+x',z>0?'-z':'+z'],seed:seed+i,style:['concrete','glass','stone','brick'][i%4],mode:'far',night:true,crown:rr()<.3}))}}
 farLayer(36,95,140,25,70,o.seed+70);farLayer(50,170,260,30,110,o.seed+71)
 const skyT=paint(1024,512,o.seed+90,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05070f');gr.addColorStop(.6,'#151c30');gr.addColorStop(1,'#3a3a52');g.fillStyle=gr;g.fillRect(0,0,w,h)
  for(let i=0;i<40;i++){g.fillStyle=rgba('#2b3248',.5);const x=r()*w,y=h*(.15+.5*r());for(let k=0;k<6;k++){g.beginPath();g.ellipse(x+k*30,y+(r()-.5)*14,50+r()*40,14+r()*10,0,0,7);g.fill()}}
  const gl=g.createLinearGradient(0,h*.7,0,h);gl.addColorStop(0,rgba('#ff9d4a',0));gl.addColorStop(1,rgba('#ff9d4a',.18));g.fillStyle=gl;g.fillRect(0,0,w,h)})  // sodium glow on the clouds
 const skyM=new T.MeshBasicMaterial({map:skyT,side:T.BackSide,fog:false,depthWrite:false})
 const sky=new T.Mesh(new T.SphereGeometry(380,32,16,0,6.283,0,Math.PI/2),skyM);root.add(sky)
 const boltT=paint(256,512,o.seed+91,(g,w,h,r)=>{g.strokeStyle='#e8e0ff';g.lineWidth=4;g.beginPath();let x=w/2,y=0;g.moveTo(x,y);while(y<h){x+=(r()-.5)*50;y+=20+r()*30;g.lineTo(x,y)}g.stroke()},{repeat:false})
 const boltM=new T.MeshBasicMaterial({map:boltT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:0})
 const bolt=new T.Mesh(new T.PlaneGeometry(30,60),boltM);bolt.position.set(-120,90,-300);bolt.lookAt(0,40,0);root.add(bolt)
 // ---- lights: cold key from the tower side (shadows), sodium points, slate ambience ----
 const key=new T.DirectionalLight(COLD,.55);key.position.set(-20,60,-70);key.target.position.set(0,0,0);key.castShadow=true
 key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-50,right:50,top:50,bottom:-50,near:10,far:200});key.shadow.bias=-.0004;key.shadow.normalBias=.03
 root.add(key,key.target);lights.push(key)
 const hemi=new T.HemisphereLight('#3a4a66','#1d2433',.55);root.add(hemi);lights.push(hemi)
 // ---- rain: streaks in a box around the camera (3 depths fall out of the box naturally), wraps deterministically ----
 const NR=5200,rainBox=v(46,26,46),RP=[]
 for(let i=0;i<NR;i++)RP.push([R(),R(),R(),.85+R()*.4])
 const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(NR*6),3))
 const rainM=new T.LineBasicMaterial({color:'#a9bbd8',transparent:true,opacity:.42,depthWrite:false,fog:true})
 const rain=new T.LineSegments(rainGeo,rainM);rain.frustumCulled=false;root.add(rain)
 const wind=v(1.4,0,.6),fall=11
 // ripple rings on puddles (rain hits)
 const ringI=new T.InstancedMesh(new T.RingGeometry(.8,1,20),new T.MeshBasicMaterial({color:'#9fb4d8',transparent:true,opacity:.2,depthWrite:false}),puddles.length*4);ringI.frustumCulled=false;root.add(ringI)
 const ringPh=[];for(let i=0;i<puddles.length*4;i++)ringPh.push([R(),R()*2-1,R()*2-1,.6+R()*.6])
 // ---- update ----
 const cp=v()
 function update(t,cam=o.camera){
  screen.update(t);screen2.update(t)
  // lamps: slow sodium breathing, one buzzing lamp
  lampLights.forEach((L,i)=>{L.intensity=70*(1+.03*noise1(t*2+i,i))});const fl=noise1(t*9,4)>-.2?1:.25+.3*Math.abs(noise1(t*27,5))
  flickM.color.set(SODIUM).multiplyScalar(.5+1.3*fl);pools[FLICK].visible=fl>.6
  // fountain jets
  for(const j of jets){const k=1+j.amp*noise1(t*3+(j.i||0),7);j.m.scale.set(j.arc?k:1,j.arc?1+.5*(k-1):k,j.arc?k:1)}
  fLight.intensity=60*(1+.08*noise1(t*4,9))
  // crowd, stage pars chase
  crowd(t);parM.forEach((m,i)=>{const on=.4+.6*Math.max(0,Math.sin(t*2.4-i*.9));m.material.color.setRGB(1.6*on,1.45*on,1.2*on)});stageLive(t);for(const r of ribbons)r.offset.x=(t*.04)%1
  // flags
  for(const f of flags){const p=f.m.geometry.attributes.position,b=f.base
   for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1],k=x/3;p.setZ(i,(Math.sin(x*1.6-t*5.2+f.ph)*.28+Math.sin(x*3.1-t*7.3+y*2)*.08)*k);p.setY(i,y-k*k*.25)}
   p.needsUpdate=true;f.m.geometry.computeVertexNormals()}
  // news van dish + beacon; drones
  dish.rotation.y=Math.sin(t*.35)*1.2;vanBeacon.visible=Math.sin(t*5)>0
  for(const d of drones){const a=t*d.sp+d.ph;d.root.position.set(SX+Math.cos(a)*d.r,d.h+Math.sin(t*.7+d.i)*.6,-14+Math.sin(a)*d.r*.6);d.root.rotation.set(Math.sin(t*1.3+d.i)*.06,-a+Math.PI,Math.cos(t*1.1+d.i)*.06)
   d.update(t+d.i*.3)}
  // café windows: TV flicker; monitors
  cafeWin[1].material.color.setScalar(1+.06*noise1(t*8,12))
  // distant lightning: rare double flash
  const lt=(t+3.7)%9.5,flash=lt<.08||(lt>.16&&lt<.22)?1:0;boltM.opacity=flash*.9;skyM.color.setScalar(1+flash*.6)
  for(const f of live)f(t)
  for(const b of blds)b.update(t)
  // rain around the camera
  const c=cam?cp.copy(cam.position):cp.set(0,6,0),pos=rainGeo.attributes.position.array
  for(let i=0;i<NR;i++){const[a,b,d,sp]=RP[i],fy=fall*sp
   let x=a*rainBox.x+wind.x*t*sp,y=b*rainBox.y-fy*t,z=d*rainBox.z+wind.z*t*sp
   x=((x-c.x+rainBox.x/2)%rainBox.x+rainBox.x)%rainBox.x+c.x-rainBox.x/2
   y=((y-c.y+rainBox.y/2)%rainBox.y+rainBox.y)%rainBox.y+c.y-rainBox.y/2
   z=((z-c.z+rainBox.z/2)%rainBox.z+rainBox.z)%rainBox.z+c.z-rainBox.z/2
   if(y<0)y+=rainBox.y*Math.ceil(-y/rainBox.y)
   const L=.34*sp;pos.set([x,y,z,x-wind.x/fy*L,y+L,z-wind.z/fy*L],i*6)}
  rainGeo.attributes.position.needsUpdate=true
  puddles.forEach((pd,j)=>{for(let k=0;k<4;k++){const i=j*4+k,[ph,dx,dz,sp]=ringPh[i],u=((t*sp+ph)%1),s=(.04+u*.26)*(1-u*.3)
   M.compose(v(pd.position.x+dx*pd.scale.x*.6,.02,pd.position.z+dz*pd.scale.y*.6),new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0)),v(s,s,s));ringI.setMatrixAt(i,M)}})
  ringI.instanceMatrix.needsUpdate=true
  if(cam){for(const s of steam)s.update(t,cam);for(const s of roofSteam)s.update(t,cam)}
 }
 const anchors={
  fountain:F.clone(),screenMount:screen.home.clone(),screenFloor:v(SX,0,PZ.STREET[1]+2),
  valeCatch:v(0,0,15.5),skid0:v(-9,0,-14),skid1:v(-9,0,-5),aldenFloat:v(2,21,-8),aldenWall:v(13,20,TZ),
  carHomes:cars.map(c=>c.home.clone()),van:v(15,0,-20.5),stage:v(-15,1.2,-20.5),standFront:v(0,0,PZ.STAND_Z),standRight:v(19,0,4),
  cafes:cafes.map((_,i)=>v(-33,0,-16+i*11)),screen2:screen2.root.position.clone(),lamps:lampPos.map(p=>p.clone()),vents
 }
 return {root,lights,anchors,screen,screen2,cars,parked,drones,
  walkable:{min:v(-28,0,-25),max:v(18,0,20)},
  set(p){if(p.crowd!=null)crowdEnergy=p.crowd;if(p.crowdAct!==undefined)crowdAct=p.crowdAct},
  extras:near.map(n=>n.x),
  update}
}
