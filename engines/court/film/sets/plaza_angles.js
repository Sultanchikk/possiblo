// Angle plates for the plaza (user 2026-12-19: epic shots like the reference, drawn in 2D, no 3D camera).
// The side-view set (plaza_night.js) cannot show a worm's-eye or a top-down shot, so these are separate plates of
// the same place, same palette, same light:
//  C.sets.plaza_low(stage,o)  worm's-eye: night sky, the plaza towers converging up to a vanishing point, the giant
//     screen (a photo of the real Vale, tilted in perspective), lamp posts and banners leaning in, a thin wet ground
//     strip at the bottom. Stand the actor at y=0 (feet near the frame bottom) and add post.angle .15-.3.
//     o: {vp:[x,y] vanishing point (default [0,-4200]), screen:true, lightning:false}
//  C.sets.plaza_top(stage,o)  straight down on the plaza: granite slabs with a ring pattern, the fountain (live
//     water), tree planters, lamps with light pools, the road with parked cars from above, crowd behind barriers,
//     optional crater with broken slabs (o.crater:{x,y,r}). Lying actors: real rig, rotated (a body seen from
//     above reads as a side view lying down).
//  C.frame.live(stage,o)  news-camera POV overlay: corner brackets, blinking LIVE, channel bug, running timecode.
// Everything except the characters is drawn with volume (top faces lit, sides in shadow, cast shadows, AO).
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max,floor,hypot,atan2}=Math
C.sets=C.sets||{};C.frame=C.frame||{}
const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]
const quad=(c,p,col)=>{c.beginPath();c.moveTo(...p[0]);for(let i=1;i<4;i++)c.lineTo(...p[i]);c.closePath();c.fillStyle=col;c.fill()}

// ======================= WORM'S-EYE =======================
C.sets.plaza_low=(stage,opts={})=>{
 const o=Object.assign({vp:[0,-4200],screen:true,lightning:false,scale:.32},opts),VP=o.vp
 const L={},movers=[]
 // the plate is drawn in big units and shown at o.scale, so the towers converge just above the frame of a
 // full/medium shot of an actor standing at y=0; depths near 1 keep its ground under the actor's feet
 const lay=(name,d)=>{const l=stage.layer(name,d),b=new PIXI.Container();b.scale.set(o.scale);l.addChild(b);return b}
 // sky (fixed): deep at the zenith, warm city glow low
 L.sky=stage.layer('low_sky',0)
 K.paint(L.sky,-960,-540,1920,1080,(c)=>{c.fillStyle=K.lin(c,0,-540,0,540,[0,'#070a14'],[.45,'#121a2c'],[.8,'#2c2a3e'],[1,'#4a3644']);c.fillRect(-960,-540,1920,1080)
  K.haze(c,0,-300,700,'#3a4a7a',.25,.6);const r=K.rng(3);for(let i=0;i<26;i++)K.oval(c,-960+r()*1920,-540+r()*700,180+r()*420,14+r()*36,`rgba(80,78,104,${.12+r()*.2})`)},{res:.5,blur:5})
 const flash=new PIXI.Graphics().rect(-960,-540,1920,1080).fill({color:0xcfd8ff});flash.alpha=0;flash.blendMode='add';L.sky.addChild(flash)
 // towers converging to VP (depth .25)
 L.towers=lay('low_towers',.9)
 const blds=[[-3600,-2350,.86,'#20273a',0],[-2350,-1450,.93,'#283048',1],[-1450,-900,.74,'#1d2334',2],
  [900,1500,.78,'#222a3e',3],[1500,2500,.95,'#2a3147',4],[2500,3700,.84,'#1f2536',5]]
 const fac=(x0,x1,h)=>{const B0=[x0,0],B1=[x1,0];return{B0,B1,T0:L2(B0,VP,h),T1:L2(B1,VP,h)}}
 const at=(f,u,v)=>L2(L2(f.B0,f.T0,u),L2(f.B1,f.T1,u),v)
 K.paint(L.towers,-4000,-4300,8000,4700,(c)=>{
  for(const [x0,x1,h,col,seed] of blds){const f=fac(x0,x1,h),r=K.rng(seed+50)
   // side face toward the viewer's centre gives the volume: the inner edge returns toward VP
   const inner=x0>0?[f.B0,f.T0]:[f.B1,f.T1],dirx=x0>0?-1:1
   const sd=[inner[0],[inner[0][0]+dirx*110,inner[0][1]],L2([inner[0][0]+dirx*110,0],VP,h),inner[1]]
   quad(c,sd,K.css(K.mixc(col,0x000000,.45)))
   c.fillStyle=K.lin(c,0,0,0,f.T0[1],col,K.css(K.mixc(col,0x0a0d18,.35)));quad(c,[f.B0,f.B1,f.T1,f.T0],c.fillStyle)
   // floors: perspective spacing (denser toward the top), ledges with a lit lower lip (seen from below)
   const rows=26,cols=Math.max(4,Math.round((x1-x0)/120))
   const U=k=>{const a=k/rows;return h*(1-Math.pow(1-a,1.9))/h}
   for(let k=0;k<rows;k++){const u0=U(k),u1=U(k+1)
    const la=at(f,u0,0),lb=at(f,u0,1);K.line(c,[la,lb],max(1.5,7*(1-u0)),'rgba(10,12,20,.75)');K.line(c,[[la[0],la[1]-2],[lb[0],lb[1]-2]],max(1,3*(1-u0)),'rgba(255,190,140,.16)')
    for(let j=0;j<cols;j++){const v0=(j+.18)/cols,v1=(j+.82)/cols,uu0=u0+(u1-u0)*.22,uu1=u0+(u1-u0)*.86
     const p=[at(f,uu0,v0),at(f,uu0,v1),at(f,uu1,v1),at(f,uu1,v0)],lit=r()<.38,warm=r()<.65
     quad(c,p,lit?(warm?'#f3b878':'#a9c2ee'):'#151a28')
     // recess: the sill is the lower edge seen from below -> dark band on the bottom of each window
     const q=[p[0],p[1],L2(p[1],p[2],.22),L2(p[0],p[3],.22)];quad(c,q,lit?'rgba(90,50,30,.55)':'rgba(0,0,0,.45)')}}
   // rooftop parapet lit from the street below
   K.line(c,[f.T0,f.T1],10,'#0b0e16');K.line(c,[[f.T0[0],f.T0[1]+8],[f.T1[0],f.T1[1]+8]],3,'rgba(255,200,150,.25)')
   // edge highlight of the street-side corner
   K.line(c,[x0>0?f.B1:f.B0,x0>0?f.T1:f.T0],4,'rgba(170,190,240,.25)')}
  // fog at the feet of the towers, city glow
  c.fillStyle=K.lin(c,0,-900,0,200,'rgba(70,56,70,0)','rgba(90,66,70,.6)');c.fillRect(-4000,-900,8000,1300)
 },{res:.5,blur:.8})
 const avi=blds.map(([x0,x1,h],i)=>{const p=L2([x0+(x1-x0)*.5,0],VP,h);return K.glow(L.towers,p[0],p[1]-20,26,0xff3030,.9)})
 movers.push(t=>avi.forEach((g,i)=>g.alpha=((t*.9+i*.37)%1)<.2?1:.2))
 // the giant screen block in the middle, its LED face is a photo of the real Vale in perspective
 if(o.screen){const f=fac(-900,900,.62)
  K.paint(L.towers,-1000,-2700,2000,2800,(c)=>{c.fillStyle=K.lin(c,0,0,0,f.T0[1],'#30384e','#1e2434');quad(c,[f.B0,f.B1,f.T1,f.T0],c.fillStyle)
   K.line(c,[f.B0,f.T0],8,'rgba(0,0,0,.5)');K.line(c,[f.B1,f.T1],5,'rgba(170,190,240,.22)')},{res:.5})
  if(!(C.cast&&C.cast.photo&&C.cast.vale))throw Error('plaza_low: include cast/stick.js and cast/villain_body.js (the screen shows the real Vale)')
  const ph=C.cast.photo(l=>C.cast.vale(l,'coat'),{w:640,h:360,pose:'stand',extra:{yaw:.2,face:'cold',look:0},scale:1.6,head:[.5,.4],res:1})
  const p=[at(f,.32,.08),at(f,.32,.92),at(f,.9,.92),at(f,.9,.08)]
  const frame=new PIXI.Graphics().poly([...p[0],...p[1],...p[2],...p[3]]).fill(0x0b0d12);frame.scale.set(1.03);L.towers.addChild(frame)
  const fc=[(p[0][0]+p[2][0])/2,(p[0][1]+p[2][1])/2];frame.position.set(-fc[0]*.03,-fc[1]*.03)
  const m=new PIXI.PerspectiveMesh({texture:ph.texture,verticesX:12,verticesY:12,x0:p[3][0],y0:p[3][1],x1:p[2][0],y1:p[2][1],x2:p[1][0],y2:p[1][1],x3:p[0][0],y3:p[0][1]})
  m.tint=0xc8d8ff;L.towers.addChild(m)
  const spill=K.glow(L.towers,fc[0],fc[1],900,0x7fa6ff,.28,700);movers.push(t=>{spill.alpha=.24+.05*sin(t*7)})}
 // lamps and banner poles leaning in (depth .6)
 L.poles=lay('low_poles',.95)
 const poles=[-1650,-1050,1150,1750]
 K.paint(L.poles,-2200,-4300,4400,4400,(c)=>{for(const x of poles){const top=L2([x,0],VP,.55),w=26
   c.fillStyle=K.lin(c,x-w,0,x+w,0,'#0c0e14','#3a4152','#151820');quad(c,[[x-w,0],[x+w,0],[top[0]+w*.5,top[1]],[top[0]-w*.5,top[1]]],c.fillStyle)
   const arm=L2([x,0],VP,.5),dx=x<0?160:-160;K.vtube(c,[arm,[arm[0]+dx,arm[1]-40]],12,'#20242e')
   K.rrect(c,arm[0]+dx-34,arm[1]-52,68,26,8,'#16181f');K.rrect(c,arm[0]+dx-26,arm[1]-30,52,8,4,'#ffe2b0')
   // green banner on the pole (the Tower's colour), seen from below: the hem is closest, widest
   const b0=L2([x,0],VP,.2),b1=L2([x,0],VP,.36),bx=x<0?1:-1
   K.poly(c,[b1,[b1[0]+bx*130,b1[1]+10],[b0[0]+bx*150,b0[1]+30],[b0[0]+bx*75,b0[1]+80],b0],'#2f5a42');K.line(c,[b1,b0],5,'#efe8da')}},{res:.6})
 const lampGlow=poles.map(x=>{const arm=L2([x,0],VP,.5),dx=x<0?160:-160;return K.glow(L.poles,arm[0]+dx,arm[1]-20,260,0xffd9a0,.5)})
 // drones passing overhead, red tally blinking
 const dr=[0,1].map(i=>{const g=new PIXI.Container(),b=new PIXI.Graphics();b.ellipse(0,0,60,22).fill(0x1b1e26).stroke({width:3,color:0x0b0c10})
   for(const s of [-1,1])b.moveTo(s*30,0).lineTo(s*90,-30).stroke({width:6,color:0x0f1014});g.addChild(b);const red=K.glow(g,0,8,30,0xff2a2a,.9);L.poles.addChild(g);return{g,red,i}})
 movers.push(t=>dr.forEach(d=>{d.g.position.set(-1400+((t*180+d.i*1300)%2800),-2600+d.i*500+40*sin(t+d.i));d.red.alpha=((t*1.4+d.i*.5)%1)<.2?1:.25}))
 // ground strip (action plane): wet paving with smeared reflections of the lit windows and the screen
 L.ground=lay('low_ground',.999)
 K.paint(L.ground,-3000,-20,6000,700,(c)=>{c.fillStyle=K.lin(c,0,-20,0,500,'#262b38','#12151d');c.fillRect(-3000,-20,6000,720)
  const r=K.rng(9);for(let i=0;i<70;i++){const x=-3000+r()*6000;c.fillStyle=`rgba(${r()<.6?'255,190,130':'150,180,240'},${.05+r()*.12})`;c.fillRect(x,0,6+r()*16,60+r()*260)}
  c.fillStyle='rgba(120,150,230,.18)';c.fillRect(-500,0,1000,300)
  for(let x=-3000;x<3000;x+=160)K.line(c,[[x,-4],[x-80+x*.05,700]],2,'rgba(0,0,0,.35)')
  K.line(c,[[-3000,-6],[3000,-6]],5,'rgba(200,210,240,.25)')},{res:.5,blur:2})
 const api={layers:L,ground:0,state:{lightning:0},
  update(t){for(const m of movers)m(t);flash.alpha=o.lightning?api.state.lightning*.5:0;return api}}
 return api}

// ======================= TOP-DOWN =======================
const topCar=(c,x,y,ang,col,{len=440,wid=200,seed=1}={})=>{c.save();c.translate(x,y);c.rotate(ang)
 const l=len,w=wid,dk=K.css(K.mixc(col,0x000000,.45)),lt=K.css(K.mixc(col,0xffffff,.28))
 c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.roundRect(-l/2+18,-w/2+22,l,w,60);c.fill()                // cast shadow
 c.fillStyle=dk;c.beginPath();c.roundRect(-l/2,-w/2,l,w,[70,70,50,50]);c.fill()                       // body side
 c.fillStyle=K.lin(c,0,-w/2,0,w/2,lt,K.css(col),dk);c.beginPath();c.roundRect(-l/2+8,-w/2+8,l-16,w-16,[64,64,44,44]);c.fill()
 c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-l/2+40,-w/2+14,l*.32,8)                              // bonnet crease light
 c.fillStyle='#141a26';K.poly(c,[[l*.12,-w*.36],[l*.28,-w*.3],[l*.28,w*.3],[l*.12,w*.36]],'#1c2638')     // windscreen
 c.fillStyle=K.lin(c,-l*.2,0,l*.14,0,K.css(K.mixc(col,0x000000,.25)),K.css(col));c.beginPath();c.roundRect(-l*.22,-w*.36,l*.34,w*.72,22);c.fill() // roof
 c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-l*.18,-w*.3,l*.24,6)
 K.poly(c,[[-l*.22,-w*.34],[-l*.34,-w*.3],[-l*.34,w*.3],[-l*.22,w*.34]],'#172030')                       // rear glass
 c.fillStyle='rgba(160,190,255,.25)';c.fillRect(l*.14,-w*.3,l*.04,w*.6)
 for(const s of [-1,1]){c.fillStyle='#0a0b0e';c.fillRect(l*.08,s*w*.5-(s>0?6:0),26,6);c.fillStyle='#ffeccc';c.fillRect(l/2-14,s*w*.32-8,8,16);c.fillStyle='#b8303a';c.fillRect(-l/2+4,s*w*.32-8,7,16)}
 c.restore()}
const topTree=(c,x,y,R,seed)=>{const r=K.rng(seed)
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x+R*.35,y+R*.4,R*1.05,R*.95,0,0,PI*2);c.fill()
 // stone planter box (top face lit, inner shadow)
 K.box(c,x-R*.75,y-R*.75,R*1.5,R*1.5,'#5a5a62');K.box(c,x-R*.75,y-R*.75,R*1.5,10,'#7a7a84');K.box(c,x-R*.62,y-R*.62,R*1.24,R*1.24,'#2a2420')
 for(let k=0;k<9;k++){const a=r()*PI*2,d=r()*R*.5,rr=R*(.35+r()*.3),px=x+cos(a)*d,py=y+sin(a)*d
  c.fillStyle=K.rad(c,px-rr*.3,py-rr*.35,rr*1.2,'#4f7a4e','#2c4c33','#16281c');c.beginPath();c.arc(px,py,rr,0,PI*2);c.fill()}}
C.sets.plaza_top=(stage,opts={})=>{
 const o=Object.assign({crater:null,crowd:1,W:7200,H:4400,fountain:[-1700,900]},opts)
 const L={},movers=[],HW=o.W/2,HH=o.H/2
 L.ground=stage.layer('top_ground',1)
 K.paint(L.ground,-HW,-HH,o.W,o.H,(c)=>{const r=K.rng(41)
  // road along the top edge
  c.fillStyle='#1a1c22';c.fillRect(-HW,-HH,o.W,900)
  for(let x=-HW;x<HW;x+=260)K.box(c,x,-HH+430,140,14,'rgba(230,220,180,.55)')
  K.box(c,-HW,-HH+880,o.W,36,'#4a4a52');K.box(c,-HW,-HH+880,o.W,8,'#8a8a92')                          // kerb with lit edge
  // granite slabs
  const S=180;for(let y=-HH+916;y<HH;y+=S)for(let x=-HW;x<HW;x+=S){const v=r();c.fillStyle=`rgb(${58+v*14|0},${60+v*14|0},${70+v*14|0})`;c.fillRect(x+2,y+2,S-4,S-4)
   if(r()<.15){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x+2,y+2,S-4,S-4)}}
  // ring pattern round the centre (the plaza's rosette), each ring a slightly raised band
  for(let k=0;k<6;k++){const R=420+k*260;c.lineWidth=60;c.strokeStyle=k%2?'#4c4e58':'#6a6c76';c.beginPath();c.arc(0,600,R,0,PI*2);c.stroke()
   c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(0,600,R-28,0,PI*2);c.stroke()}
  // wet sheen and puddles reflecting the screen (cold) and lamps (warm)
  for(let i=0;i<40;i++){const x=-HW+r()*o.W,y=-HH+1000+r()*(o.H-1000),a=80+r()*260;K.haze(c,x,y,a,r()<.5?'#8fb0ff':'#ffcf9a',.08+r()*.1,.6)}
  for(let i=0;i<18;i++){const x=-HW+r()*o.W,y=-HH+1000+r()*(o.H-1000);c.fillStyle='rgba(20,26,40,.55)';c.beginPath();c.ellipse(x,y,90+r()*160,40+r()*70,r()*PI,0,PI*2);c.fill()}
  // the fountain: raised stone rim (lit top, shadow outside), dark basin, teal water
  const [fx,fy]=o.fountain
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(fx+40,fy+50,560,0,PI*2);c.fill()
  c.fillStyle=K.rad(c,fx-120,fy-120,620,'#9a9ca6','#6c6e78','#45464e');c.beginPath();c.arc(fx,fy,540,0,PI*2);c.fill()
  c.fillStyle='#1c2a30';c.beginPath();c.arc(fx,fy,470,0,PI*2);c.fill()
  c.fillStyle=K.rad(c,fx,fy,470,'#5ad0c6','#2a8a8e','#174a54');c.beginPath();c.arc(fx,fy,455,0,PI*2);c.fill()
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(fx+18,fy+18,120,0,PI*2);c.fill()
  c.fillStyle=K.rad(c,fx-30,fy-30,130,'#b0b2bc','#6a6c76');c.beginPath();c.arc(fx,fy,110,0,PI*2);c.fill()
  // planters with trees, benches, lamp posts (small discs; their light pools are glows below)
  for(const [x,y] of [[-3000,1200],[-700,-200],[1000,-260],[2600,1300],[2900,-100],[-2900,-300],[600,1900],[-600,1900]])topTree(c,x,y,190,x*7+y)
  for(const [x,y,a] of [[-1100,1500,.3],[1600,1500,-.3],[1700,200,1.2]]){c.save();c.translate(x,y);c.rotate(a);K.box(c,-150+14,-40+16,300,80,'rgba(0,0,0,.4)');K.box(c,-150,-40,300,80,'#5a3e2c');for(let k=0;k<4;k++)K.box(c,-150,-40+k*20,300,10,'#7a5638');c.restore()}
  for(const [x,y] of LAMPS){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(x+70,y+70,30,18,PI/4,0,PI*2);c.fill();c.fillStyle='#2a2e38';c.beginPath();c.arc(x,y,26,0,PI*2);c.fill();c.fillStyle='#fff2d0';c.beginPath();c.arc(x,y,14,0,PI*2);c.fill()}
  // crater: dark bowl, slabs heaved outward (lit top faces, dark sides), radial cracks, grit
  if(o.crater){const {x,y,r:R}=o.crater,q=K.rng(7)
   for(let i=0;i<26;i++){const a=q()*PI*2,l=R*(1.3+q()*1.6);let px=x+cos(a)*R*.7,py=y+sin(a)*R*.7;c.beginPath();c.moveTo(px,py)
    for(let s=0;s<5;s++){px+=cos(a+(q()-.5)*.8)*l/5;py+=sin(a+(q()-.5)*.8)*l/5;c.lineTo(px,py)}c.lineWidth=3+q()*5;c.strokeStyle='#14151a';c.stroke()}
   c.fillStyle=K.rad(c,x,y,R*1.1,'#0b0c10','#1c1d24','rgba(40,40,48,0)');c.beginPath();c.arc(x,y,R*1.1,0,PI*2);c.fill()
   for(let i=0;i<34;i++){const a=i/34*PI*2+q()*.15,d=R*(.75+q()*.45),s=R*(.12+q()*.14),px=x+cos(a)*d,py=y+sin(a)*d,rot=a+q()*.6
    c.save();c.translate(px,py);c.rotate(rot);const pts=[[-s,-s*.6],[s*.9,-s*.7],[s,s*.5],[-s*.8,s*.7]]
    K.poly(c,pts.map(p=>[p[0]+s*.25,p[1]+s*.3]),'rgba(0,0,0,.55)');K.poly(c,pts.map(p=>[p[0]+s*.12,p[1]+s*.16]),'#2a2b32')
    {const v=q()*30|0;K.poly(c,pts,`rgb(${92+v},${94+v},${104+v})`)};K.line(c,[pts[0],pts[1]],3,'rgba(255,255,255,.25)');c.restore()}
   for(let i=0;i<220;i++){const a=q()*PI*2,d=R*(1+q()*1.2);K.oval(c,x+cos(a)*d,y+sin(a)*d,4+q()*10,3+q()*7,q()<.5?'#5a5c66':'#2a2b32')}}
 },{res:.5})
 // live water: ripples rings and a sparkle in the fountain basin
 const rip=new PIXI.Graphics();L.ground.addChild(rip)
 movers.push(t=>{rip.clear();const [fx,fy]=o.fountain;for(let k=0;k<5;k++){const u=((t*.5+k/5)%1);rip.circle(fx,fy,130+u*320).stroke({width:4,color:0xbff5ef,alpha:.45*(1-u)})}})
 // lamp light pools (warm, additive)
 const pools=LAMPS.map(([x,y])=>K.glow(L.ground,x,y,360,0xffcf8a,.35))
 movers.push(t=>pools.forEach((p,i)=>p.alpha=.32+.04*sin(t*3+i)))
 // parked cars on the road, from above
 L.cars=stage.layer('top_cars',1.001)
 K.paint(L.cars,-HW,-HH,o.W,1000,(c)=>{const cols=['#3a4048','#5a2a33','#2f5d7a','#d9c35a','#2a2c30','#6a6e76'];let x=-HW+300
  for(let i=0;x<HW-300;i++){topCar(c,x,-HH+(i%3===1?650:220),i%3===1?PI:0,cols[i%cols.length],{seed:i});x+=560+(i*137%200)}},{res:.6})
 // crowd behind barriers: people from above (head, shoulders, shirt colour, some phones lit)
 L.crowd=stage.layer('top_crowd',1.002)
 // crowd behind barriers along the bottom and side edges of the plaza: people from above (shoulders in a shirt
 // colour, dark head, a few lit phones), barrier rails in front of them with a cast shadow
 K.paint(L.crowd,-HW,-HH+900,o.W,o.H-900,(c)=>{const r=K.rng(13),bands=[[-HW+120,HH-620,o.W-240,520,'h'],[-HW,-HH+1100,520,o.H-1700,'v'],[HW-520,-HH+1100,520,o.H-1700,'v']]
  for(const [x,y,w,h,dir] of bands){
   const rail=dir==='h'?[[x,y],[x+w,y]]:[[x+(x<0?w:0),y],[x+(x<0?w:0),y+h]];K.line(c,rail.map(p=>[p[0]+10,p[1]+14]),12,'rgba(0,0,0,.45)');K.line(c,rail,9,'#8a8e98');K.line(c,rail,3,'#c8ccd6')
   const n=Math.round(w*h/9000*o.crowd);for(let k=0;k<n;k++){const px=x+r()*w,py=y+r()*h;if(dir==='h'&&py<y+40)continue;if(dir==='v'&&abs(px-rail[0][0])<40)continue
    const sh=K.SHIRTS[floor(r()*K.SHIRTS.length)],a=r()*.6-.3+(dir==='h'?0:PI/2)
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(px+12,py+14,34,22,a,0,PI*2);c.fill()
    c.fillStyle=sh;c.beginPath();c.ellipse(px,py,36,20,a,0,PI*2);c.fill();c.fillStyle='#0d0d10';c.beginPath();c.arc(px,py,15,0,PI*2);c.fill()
    if(r()<.18){c.fillStyle='#cfe0ff';c.fillRect(px+14,py-26,10,14)}}}},{res:.5})
 const api={layers:L,ground:0,state:{},update(t){for(const m of movers)m(t);return api}}
 return api}
const LAMPS=[[-2400,1600],[-200,1250],[2100,1700],[-2500,250],[2400,300],[300,-150],[-1200,2000],[1300,2100]]

// ======================= LIVE CAMERA POV =======================
C.frame.live=(stage,o={})=>{o=Object.assign({label:'LIVE',bug:'PLAZA CAM 2',color:0xffffff},o)
 const W=C.W,H=C.H,g=new PIXI.Container();stage.overlay.addChild(g)
 const b=new PIXI.Graphics(),m=56,l=90
 for(const [x,y,sx,sy] of [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]])b.moveTo(x,y+sy*l).lineTo(x,y).lineTo(x+sx*l,y).stroke({width:5,color:o.color,alpha:.9})
 b.moveTo(W/2-26,H/2).lineTo(W/2+26,H/2).moveTo(W/2,H/2-26).lineTo(W/2,H/2+26).stroke({width:2,color:o.color,alpha:.5});g.addChild(b)
 const st={fontFamily:'DejaVu Sans, Arial',fontWeight:'bold',fontSize:30,fill:0xffffff}
 const dot=new PIXI.Graphics().circle(0,0,11).fill(0xff2a2a);dot.position.set(m+40,m+42);g.addChild(dot)
 const live=new PIXI.Text({text:o.label,style:st});live.position.set(m+62,m+24);g.addChild(live)
 const bug=new PIXI.Text({text:o.bug,style:{...st,fontSize:24}});bug.anchor.set(1,0);bug.position.set(W-m-30,m+28);g.addChild(bug)
 const tc=new PIXI.Text({text:'',style:{...st,fontSize:24,fontWeight:'normal'}});tc.position.set(m+30,H-m-56);g.addChild(tc)
 const api={container:g,update(t){dot.alpha=(t%1)<.6?1:.15;const s=Math.floor(t),f=Math.floor((t%1)*24);tc.text=`REC 21:47:${String(12+s).padStart(2,'0')}:${String(f).padStart(2,'0')}`;return api}}
 return api}
})()
