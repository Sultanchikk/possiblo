// Set: street_night (villain_body c01 s036, s047). Wet night avenue at the alley's street mouth. Helper c1.
// Court.sets.street_night(stage, opts) -> {update(t), ground:0, anchors, layers, state}
// Camera stands on the near sidewalk looking across the road. Depths: sky (0), far skyline (.06), opposite
// shopfronts with cold window spill and the dark alley mouth with the pink bakery glow and grate steam (.45,
// anchors.alleyMouth), far lane with cars (.62), near lane with cars (.8), kerb + traffic light + sodium lamp
// (.95), near sidewalk = action plane (1), edge foreground (1.4).
// Clear action zone: x -1200..1200 (Kirito at the kerb ≈ x 0).
// Suggested framings: wide {x:0,y:-500,zoom:.55}; medium {x:0,y:-330,zoom:1}; close {zoom 2.2..3}.
// opts: {rain:true, traffic:.6 (0 = empty street, .3 = a car now and then, 1 = steady)}
// state: traffic 0..1 (live), lightPhase (null = automatic cycle, or 'red'|'yellow'|'green')
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max}=Math
const SODIUM=0xffb45a,COLD=0x9fc0ff
function mkCar(parent,d,col,seed){const s=d,c=new PIXI.Container();parent.addChild(c);const L=4.3*240*s,H=1.42*240*s
 const body=K.paint(c,-L/2-20,-H-20,L+40,H+40,(g)=>{
  K.poly(g,[[-L/2,-H*.3],[-L/2+L*.03,-H*.56],[-L*.26,-H*.6],[-L*.14,-H],[L*.18,-H],[L*.31,-H*.6],[L/2-L*.02,-H*.54],[L/2,-H*.3],[L/2,-H*.12],[-L/2,-H*.12]],col)
  K.poly(g,[[-L*.12,-H*.93],[L*.16,-H*.93],[L*.27,-H*.62],[-L*.23,-H*.62]],'#141c2c');K.line(g,[[L*.02,-H*.93],[L*.02,-H*.62]],6*s,col)
  K.line(g,[[-L/2+6,-H*.55],[L/2-6,-H*.52]],3*s,'rgba(255,200,140,.5)');K.line(g,[[-L*.14,-H],[L*.18,-H]],4*s,'rgba(200,220,255,.4)')
  K.box(g,-L/2,-H*.3,L,H*.05,'rgba(0,0,0,.3)')
  for(const w of [-L*.3,L*.3]){K.oval(g,w,-H*.12,H*.22,H*.22,'#0b0b10');K.oval(g,w,-H*.12,H*.1,H*.1,'#4a4e58')}
  K.box(g,L/2-12*s,-H*.44,12*s,9*s,'#fff2d8');K.box(g,-L/2,-H*.44,10*s,9*s,'#c8242c')},{res:.8})
 const head=K.glow(c,L/2+60*s,-H*.4,320*s,0xf4f8ff,.55,70*s),headC=K.glow(c,L/2-6*s,-H*.4,30*s,0xffffff,1),tail=K.glow(c,-L/2,-H*.4,60*s,0xff2a2a,.8)
 const beam=new PIXI.Graphics();beam.poly([L/2,-H*.44,L/2,-H*.36,L/2+900*s,-H*.1+40*s,L/2+900*s,-H*.6]).fill({color:0xf4f8ff,alpha:.07});beam.blendMode='add';c.addChild(beam)
 const refl=new PIXI.Graphics();refl.rect(-L/2,6,L,H*.5).fill({color:C.hex(col),alpha:.18});refl.rect(L/2-20*s,6,26*s,260*s).fill({color:0xfff2d8,alpha:.12});refl.rect(-L/2,6,20*s,180*s).fill({color:0xff2a2a,alpha:.15});c.addChildAt(refl,0)
 const spray=new PIXI.Graphics();c.addChild(spray)
 return{c,L,H,spray,seed}}
C.sets.street_night=(stage,opts={})=>{
 const o=Object.assign({rain:true,traffic:.6},opts)
 const state={traffic:o.traffic,lightPhase:null,dof:1},L={}
 // ===== SKY (0)
 L.sky=stage.layer('street_sky',0)
 K.paint(L.sky,-960,-540,1920,1080,(c)=>{c.fillStyle=K.lin(c,0,-540,0,540,'#090d18','#151c2e','#2c2a3c','#5a4248');c.fillRect(-960,-540,1920,1080)
  K.haze(c,0,500,1100,'#ffb45a',.2,.4);const r=K.rng(6);for(let i=0;i<30;i++)K.oval(c,-960+r()*1920,-540+r()*700,200+r()*500,20+r()*40,'rgba(60,60,84,.25)')},{res:.5,blur:8})
 // ===== FAR SKYLINE (.06)
 L.far=stage.layer('street_far',.06)
 K.paint(L.far,-2200,-1200,4400,1700,(c)=>{const r=K.rng(16);let x=-2200;while(x<2200){const w=(14+r()*26)*14,h=(25+r()*70)*14,col=['#1e2436','#242a3e','#1a1f2e'][Math.floor(r()*3)]
   K.box(c,x,-h,w,h+500,col);K.windows(c,x+8,-h+12,w-16,h-16,Math.round(w/26),Math.round(h/30),{seed:x|0,lit:.3,gx:.5,gy:.55,dark:'#151a28'});if(r()<.3)K.line(c,[[x+w/2,-h],[x+w/2,-h-120]],2,col);x+=w+r()*30}
  c.fillStyle=K.lin(c,0,-400,0,200,'rgba(70,56,70,0)','rgba(70,56,70,.6)');c.fillRect(-2200,-400,4400,600)},{res:.5,blur:2.5})
 const avi=[0,1,2,3].map(i=>K.glow(L.far,-1600+i*1000,-(50+C.rand(i)*40)*14,12,0xff3030,1))
 // ===== OPPOSITE SHOPFRONTS (.45) + the alley mouth
 const OD=.45,OPX=108;L.opp=stage.layer('street_opp',OD);const MX=700
 K.paint(L.opp,-3400,-3000,6800,3700,(c)=>{
  const blds=[[-3400,-1900,'#2a2c3c','DELI 24'],[-1900,-500,'#33303e','PELL ST. HARDWARE'],[-500,MX-150,'#2c3242','ROSA\'S BAKERY'],[MX+150,2000,'#2e2a38','PHARMACY'],[2000,3400,'#262b3a','BOOKS']]
  for(const [x0,x1,col,name] of blds){const h=(16+C.rand(x0)*10)*OPX
   c.fillStyle=K.lin(c,0,-h,0,0,col,K.css(K.mixc(col,0x4a3c48,.4)));c.fillRect(x0,-h,x1-x0,h)
   K.windows(c,x0+30,-h+40,x1-x0-60,h-4.4*OPX,Math.round((x1-x0)/120),Math.round((h-4.4*OPX)/110),{seed:x0,lit:.42,gx:.4,gy:.45,frame:'#15161e'})
   K.box(c,x0,-h,x1-x0,14,'rgba(255,200,150,.15)');K.box(c,x1-8,-h,8,h,'rgba(0,0,0,.3)')
   // shopfront: cold or warm window, mullions, display silhouettes, sign band, rolled shutter on some
   const cold=name!=='ROSA\'S BAKERY'&&name!=='DELI 24',top=-3.6*OPX
   K.box(c,x0+20,top,x1-x0-40,-top,'#15161e');c.fillStyle=K.lin(c,0,top+60,0,-20,cold?'#6a8ac8':'#e8b078',cold?'#2a3a5e':'#8a5a3a');c.fillRect(x0+50,top+80,x1-x0-100,-top-100)
   for(let x=x0+50;x<=x1-50;x+=(x1-x0-100)/4)K.box(c,x-5,top+80,10,-top-100,'#15161e')
   for(let k=0;k<6;k++)K.box(c,x0+80+k*(x1-x0-160)/6,-.9*OPX,(x1-x0-160)/8,.9*OPX-20,'rgba(20,24,36,.45)')
   if(name==='BOOKS'){K.box(c,x0+50,top+80,x1-x0-100,(-top-100)*.6,'#3a3e4a');for(let y=top+90;y<top+80+(-top-100)*.6;y+=14)K.box(c,x0+50,y,x1-x0-100,3,'#2a2e3a')}
   K.box(c,x0+20,top,x1-x0-40,64,'#1a1a22');c.fillStyle=cold?'#cfe0ff':'#ffd7a8';c.font='bold 46px sans-serif';c.textAlign='center';c.fillText(name,(x0+x1)/2,top+48);c.textAlign='left'}
  // alley mouth: dark gap between bakery and pharmacy, brick depth, pink glow inside
  K.box(c,MX-150,-14*OPX,300,14*OPX,'#0e0f15');c.fillStyle=K.lin(c,MX-150,0,MX+150,0,'#1c1416','#0a0b10');c.fillRect(MX-150,-14*OPX,300,14*OPX)
  K.haze(c,MX-40,-2.4*OPX,240,'#ff7a9a',.3);K.box(c,MX-120,-14,240,14,'#1a1a22')
  // fire-escape glimpse in the mouth
  for(let k=0;k<4;k++)K.line(c,[[MX-130,-4*OPX-k*3*OPX],[MX+40,-4*OPX-k*3*OPX]],4,'#1c1c24')
  // far sidewalk + kerb
  c.fillStyle=K.lin(c,0,0,0,140,'#34364a','#2a2c3c');c.fillRect(-3400,0,6800,140);K.box(c,-3400,130,6800,10,'#4a4c5c');K.box(c,-3400,130,6800,3,'rgba(255,200,150,.3)')
  c.fillStyle=K.lin(c,0,140,0,700,'#1c1e28','#22242e');c.fillRect(-3400,140,6800,560)
 },{res:.6,blur:.8})
 const oppGlow=[];for(const [x,col] of [[-2650,0xffb07a],[-1200,COLD],[MX-480,0xffb07a],[1350,COLD],[2700,COLD]])oppGlow.push(K.glow(L.opp,x,-1.6*OPX,560,col,.18,240))
 const bakeryGlow=K.glow(L.opp,MX-40,-2.4*OPX,160,0xff7a9a,.5)
 const steam=K.steam(L.opp,MX,0,{n:10,w:180,rise:520,life:3.4,size:150,alpha:.22,seed:12,drift:60,color:0xe8d8e0})
 const farLamps=[];for(let x=-3000;x<=3200;x+=1050){const g=new PIXI.Graphics().rect(x-5,-5.6*OPX,10,5.6*OPX+120).fill(0x131318);g.moveTo(x,-5.6*OPX).lineTo(x+50,-5.7*OPX).stroke({width:6,color:0x131318});L.opp.addChild(g);farLamps.push(K.glow(L.opp,x+56,-5.6*OPX,140,SODIUM,.6),K.glow(L.opp,x+56,-5.6*OPX,24,0xfff0d0,1))}
 // ===== ROAD: far lane (.62) and near lane (.8), wet asphalt with reflections, cars
 const road=(name,d,lineY)=>{const l=stage.layer(name,d)
  K.paint(l,-4600,-10,9200,900,(c)=>{c.fillStyle=K.lin(c,0,0,0,800,'#22242f','#262833');c.fillRect(-4600,-10,9200,910)
   for(let i=0;i<500;i++)K.box(c,-4600+C.rand(i*d*7)*9200,C.rand(i*d*3)*800,3,2,'rgba(200,200,230,.07)')
   if(lineY!==null)for(let x=-4600;x<4600;x+=300)K.box(c,x,lineY,160,8*d,'rgba(230,220,190,.55)')},{res:.5})
  K.paint(l,-4600,-10,9200,900,(c)=>{for(let x=-3000;x<=3200;x+=1050){c.fillStyle=K.lin(c,0,0,0,800,'rgba(255,180,90,.28)','rgba(255,180,90,0)');c.fillRect(x+40,0,32,800)}
   for(const [x,col] of [[-2650,'255,176,122'],[-1200,'159,192,255'],[1350,'159,192,255'],[2700,'159,192,255']]){c.fillStyle=K.lin(c,0,0,0,700,`rgba(${col},.18)`,`rgba(${col},0)`);c.fillRect(x-300,0,600,700)}},{res:.3,blur:14})
  return l}
 L.laneFar=road('street_lane_far',.62,null);L.laneNear=road('street_lane_near',.8,4)
 const carsFar=[0,1,2].map(i=>mkCar(L.laneFar,.62,['#5a3a40','#3a4a5a','#6a6250'][i],i)),carsNear=[0,1,2].map(i=>mkCar(L.laneNear,.8,['#2f3a4a','#7a2a30','#c8c0b0'][i],i+5))
 // ===== KERB (.95): kerb band, traffic light, sodium lamp, bus-stop post
 const KD=.95,KPX=228;L.kerb=stage.layer('street_kerb',KD)
 K.paint(L.kerb,-4400,-10,8800,900,(c)=>{K.box(c,-4400,-10,8800,40,'#5a5c68');K.box(c,-4400,-10,8800,6,'rgba(255,200,150,.45)');K.box(c,-4400,30,8800,14,'#2a2c36')
  c.fillStyle=K.lin(c,0,44,0,900,'#3a3a46','#30303c');c.fillRect(-4400,44,8800,860)},{res:.5})
 const TLX=900,tl=new PIXI.Container();tl.position.set(TLX,0);L.kerb.addChild(tl)
 const tlg=new PIXI.Graphics();tl.addChild(tlg);tlg.rect(-9,-4.2*KPX,18,4.2*KPX).fill(0x1a1b20);tlg.rect(-3,-4.2*KPX,5,4.2*KPX).fill({color:0xffb45a,alpha:.3});tlg.roundRect(-38,-4.2*KPX-250,76,250,12).fill(0x14151a).stroke({width:3,color:0x2a2c34})
 for(let k=0;k<3;k++){tlg.rect(-34,-4.2*KPX-240+k*80,68,8).fill(0x0a0a0e)}
 const lights=[0xff3030,0xffb020,0x40e080].map((col,k)=>{const y=-4.2*KPX-205+k*80,dot=new PIXI.Graphics().circle(0,y,26).fill(col);tl.addChild(dot);const g=K.glow(tl,0,y,140,col,.7),r=K.glow(L.laneNear,TLX*.8/.95,60,90,col,.3,300);return{dot,g,r}})
 tlg.roundRect(60,-2.0*KPX,44,60,6).fill(0x14151a);const walk=new PIXI.Graphics().circle(82,-2.0*KPX+30,12).fill(0xffffff);tl.addChild(walk)
 const lampX=-900,lamp=new PIXI.Graphics();L.kerb.addChild(lamp);lamp.rect(lampX-12,-6.2*KPX,24,6.2*KPX).fill(0x17161c);lamp.rect(lampX-4,-6.2*KPX,6,6.2*KPX).fill({color:0xffb45a,alpha:.3})
 lamp.moveTo(lampX,-6.1*KPX).quadraticCurveTo(lampX,-6.5*KPX,lampX+120,-6.5*KPX).stroke({width:14,color:0x17161c});lamp.roundRect(lampX+90,-6.5*KPX-12,100,36,12).fill(0x17161c);lamp.rect(lampX+100,-6.5*KPX+18,80,8).fill(0xffe2b0)
 const lampG=[K.glow(L.kerb,lampX+140,-6.5*KPX+22,300,SODIUM,.55),K.glow(L.kerb,lampX+140,-6.5*KPX+22,60,0xfff0d0,1),K.glow(L.kerb,lampX+140,40,640,SODIUM,.2,110)]
 const lampCone=new PIXI.Graphics();lampCone.poly([lampX+100,-6.5*KPX+26,lampX+180,-6.5*KPX+26,lampX+500,0,lampX-200,0]).fill({color:SODIUM,alpha:.05});lampCone.blendMode='add';L.kerb.addChild(lampCone)
 // bus stop sign post
 const bus=new PIXI.Graphics();L.kerb.addChild(bus);bus.rect(-2400,-3*KPX,12,3*KPX).fill(0x2a2c34);bus.roundRect(-2440,-3*KPX-110,92,110,10).fill(0x2f5a8a);bus.rect(-2430,-3*KPX-90,72,24).fill(0xffffff)
 // ===== NEAR SIDEWALK (1): paving, puddles, hydrant, news box, bin
 L.floor=stage.layer('street_floor',1)
 K.paint(L.floor,-4400,-10,8800,1500,(c)=>{c.fillStyle=K.lin(c,0,0,0,1400,'#3a3a48','#2e2e3a');c.fillRect(-4400,-10,8800,1510)
  let y=0,row=0;while(y<1400){const h=60+y*.25;K.box(c,-4400,y,8800,2,'rgba(10,10,18,.5)');for(let x=-4400+(row%2)*120;x<4400;x+=240+y*.4)K.box(c,x,y,2,h,'rgba(10,10,18,.35)');y+=h;row++}
  const r=K.rng(31);for(let i=0;i<22;i++){const x=-4200+r()*8400,yy=40+r()*700,a=80+r()*220,b=(8+r()*14)*(1+yy/400);K.oval(c,x,yy,a,b,'rgba(16,20,32,.6)');K.oval(c,x-a*.2,yy-b*.2,a*.6,b*.35,'rgba(120,140,190,.14)')}
  // hydrant, newspaper box, bin
  const hx=-1700;K.box(c,hx-26,-150,52,150,'#b8302a');K.oval(c,hx,-150,30,16,'#c84038');K.box(c,hx-40,-100,80,22,'#a02820');K.box(c,hx-8,-150,10,150,'rgba(255,200,150,.3)')
  K.rrect(c,1600,-260,150,260,6,'#2f5a8a');K.box(c,1612,-240,126,90,'#cfe0ff');K.box(c,1612,-140,126,12,'#1a2a40');c.fillStyle='#14305a';c.font='bold 22px sans-serif';c.fillText('DAILY',1640,-200)
  K.poly(c,[[2300,-230],[2440,-230],[2425,0],[2315,0]],'#2a2c34');K.box(c,2295,-240,150,14,'#3a3c44')
 },{res:.6})
 K.paint(L.floor,-4400,-10,8800,1300,(c)=>{c.fillStyle=K.lin(c,0,0,0,900,'rgba(255,180,90,.3)','rgba(255,180,90,0)');for(let k=0;k<3;k++)c.fillRect(-760-20+k*16,0,30+k*12,900-k*100);K.haze(c,-760,80,500,'#ffb45a',.28,.22)},{res:.35,blur:16})
 // ===== FOREGROUND (1.4): parking meter + litter bin at the frame edges
 L.fg=stage.layer('street_fg',1.4)
 K.paint(L.fg,-3600,-900,7200,1400,(c)=>{for(const x of [-2600,2900]){K.box(c,x-14,-700,28,800,'#0b0c10');K.rrect(c,x-40,-860,80,170,16,'#0b0c10');K.box(c,x+10,-840,10,150,'rgba(255,180,90,.3)')}},{res:.4,blur:6})
 const rain=o.rain&&C.fx.rain?C.fx.rain(stage,{splashY:[-10,900]}):null
 const dofs=[[L.far,0,3],[L.opp,0,4],[L.laneFar,0,3],[L.laneNear,0,2]].map(([l,b,p])=>K.dof(l,b,p))
 const anchors={trafficLight:{container:tl,layer:L.kerb,x:TLX},lamp:{layer:L.kerb,x:lampX+140},alleyMouth:{layer:L.opp,x:MX},
  cars:{far:carsFar,near:carsNear},layers:L,rain,framings:{wide:{x:0,y:-500,zoom:.55},medium:{x:0,y:-330,zoom:1},close:{x:0,y:-420,zoom:2.4}}}
 const drive=(cars,d,dir,base,t)=>cars.forEach((k,i)=>{const per=base+i*1.3,ph=((t+i*per*.37+k.seed)/per)%1,span=7000,on=C.rand(Math.floor((t+i*per*.37+k.seed)/per)*3.1+k.seed)<state.traffic
  k.c.visible=on;const x=dir*(ph*span-span/2);k.c.position.set(x,0);k.c.scale.x=dir
  k.spray.clear();if(on)for(let j=0;j<8;j++){const u=((t*3+j/8)%1);k.spray.circle(-k.L*.3-u*80*d+(j%2?k.L*.6:0),-6-sin(PI*u)*30*d,3*d+u*4*d).fill({color:0xdfe8ff,alpha:.35*(1-u)})}})
 return{ground:0,anchors,layers:L,state,update(t){
  avi.forEach((g,i)=>g.alpha=((t*.8+i*.3)%1)<.15?1:.2)
  drive(carsFar,.62,-1,6.2,t);drive(carsNear,.8,1,4.8,t)
  // traffic light: green 5 s, yellow 1.2 s, red 5 s (or forced)
  const cyc=t%11.2,ph=state.lightPhase||(cyc<5?'green':cyc<6.2?'yellow':'red'),idx={red:0,yellow:1,green:2}[ph]
  lights.forEach((l,k)=>{const on=k===idx;l.dot.alpha=on?1:.12;l.g.alpha=on?.7:0;l.r.alpha=on?.3:0})
  walk.tint=idx===0?0xffffff:0xff6a3a;walk.alpha=idx===0?.9:((t*2)%1<.5?.8:.2)
  const hum=1-.06*C.noise(t*12);lampG.forEach((g,i)=>g.alpha=[.55,1,.2][i]*hum);lampCone.alpha=hum
  oppGlow.forEach((g,i)=>g.alpha=.18*(.85+.15*C.noise(t*.5+i)));bakeryGlow.alpha=C.noise(t*6.1)>.45?.12:.5
  steam.update(t)
  if(rain)rain.update(t)
  for(const f of dofs)f(state.dof?stage.cam:{zoom:1})}}}
})()
