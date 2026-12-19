// Set: alley_bakery (villain_body c01 s037-s046, s048-s049). Wet alley behind the bakery at night. Helper c1.
// Requires props/cars.js (Court.lib.cars) in the scene includes, after sets/kit.js (cars at the street mouth).
// Court.sets.alley_bakery(stage, opts) -> {update(t), ground:0, anchors, layers, state}
// Side view along the alley: brick back wall of the bakery block with the back door, the flickering pink-warm
// bakery sign, a sodium lamp over the door, fire escape and pipes (depth .5); the street mouth at the right end
// (x > 950 on the wall layer) shows the wet avenue with passing cars (.3); bins, bags, crates, the cat on a bin,
// the steam grate (.75); the dumpster with a liftable lid right behind the actor (.96, anchors.dumpster);
// wet asphalt with puddles and reflections (1, anchors.puddles); edge foreground: drainpipe + hanging cables (1.4).
// Clear action zone: x -1100..1100 (Vale sits against the dumpster at x≈250).
// Suggested framings: wide {x:200,y:-420,zoom:.6}; medium {x:150,y:-330,zoom:1.1}; close {zoom 2.2..3}.
// opts: {rain:true, street:true}
// state: signFlicker 0..1, lidLift (px, eased by the scene), tyreMarks 0..1 (s048), tailLights 0..1 (s048: red
//   lights vanishing round the far corner, driven by the scene time), hang 0..1 (puddle drops hang; also rain.setHang)
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max}=Math
const SODIUM=0xffb45a,PINK=0xff7a9a
C.sets.alley_bakery=(stage,opts={})=>{
 const o=Object.assign({rain:true,street:true},opts)
 const state={signFlicker:1,lidLift:0,tyreMarks:0,tailLights:0,hang:0,dof:1},L={},movers=[]
 // ===== SKY (0)
 L.sky=stage.layer('alley_sky',0)
 K.paint(L.sky,-960,-540,1920,1080,(c)=>{c.fillStyle=K.lin(c,0,-540,0,540,'#090c16','#141a2a','#2a2838','#4a3a40');c.fillRect(-960,-540,1920,1080)
  K.haze(c,500,400,800,'#ffb45a',.18,.5);const r=K.rng(2);for(let i=0;i<30;i++)K.oval(c,-960+r()*1920,-540+r()*700,200+r()*400,20+r()*40,'rgba(60,60,80,.25)')},{res:.5,blur:8})
 // ===== FAR (0.1): rooftops above the alley, water tower, lit windows
 L.far=stage.layer('alley_far',.1)
 K.paint(L.far,-2000,-1500,4000,1900,(c)=>{const r=K.rng(8);let x=-2000;while(x<2000){const w=160+r()*300,h=300+r()*700,col=['#1a1f2e','#20253a','#181c28'][Math.floor(r()*3)]
   K.box(c,x,-h,w,h+600,col);K.windows(c,x+10,-h+20,w-20,h-30,Math.round(w/30),Math.round(h/34),{seed:x|0,lit:.3,gx:.5,gy:.55,dark:'#141826'});x+=w+10}
  K.box(c,600,-1150,26,200,'#1a1f2e');K.box(c,700,-1150,26,200,'#1a1f2e');K.rrect(c,560,-1400,200,260,20,'#22283a');K.oval(c,660,-1400,100,30,'#2a3044')},{res:.5,blur:2.5})
 const farRed=K.glow(L.far,660,-1440,18,0xff3030,1)
 // ===== STREET beyond the alley mouth (0.3): avenue, shop light, cars crossing
 L.street=stage.layer('alley_street',.3);const SPX=72
 K.paint(L.street,0,-1400,3400,2000,(c)=>{c.fillStyle=K.lin(c,0,-1400,0,0,'#1a2032','#2c3246');c.fillRect(0,-1400,3400,1400)
  K.windows(c,200,-1300,3000,1100,30,12,{seed:44,lit:.45,gx:.4,gy:.5})
  K.box(c,200,-3.4*SPX,3000,3.4*SPX,'#1c2030');for(const [x,w,a,b] of [[260,900,'#5a78b0','#2a3a5a'],[1300,700,'#c89868','#6a4a3a'],[2150,900,'#5a78b0','#2a3a5a']]){c.fillStyle=K.lin(c,0,-3*SPX,0,-.4*SPX,a,b);c.fillRect(x,-3*SPX,w,2.6*SPX);for(let k=1;k<4;k++)K.box(c,x+k*w/4-4,-3*SPX,8,2.6*SPX,'#1c2030');for(let k=0;k<5;k++){c.save();c.translate(x+60+k*w/5,-.4*SPX);c.scale(.3,.3);c.globalAlpha=.55;K.stick(c,'idle',{shirt:'#2a3040'});c.restore()}}
  c.fillStyle=K.lin(c,0,0,0,600,'#2a2c3a','#15171f');c.fillRect(0,0,3400,600);K.box(c,0,0,3400,8,'#4a4c5a')
  for(let x=200;x<3400;x+=500){c.fillStyle=K.lin(c,0,0,0,500,'rgba(255,180,90,.45)','rgba(255,180,90,0)');c.fillRect(x-14,10,28,500)}
  c.fillStyle=K.lin(c,0,0,0,400,'rgba(160,190,255,.3)','rgba(160,190,255,0)');c.fillRect(260,10,900,400)},{res:.5,blur:2})
 const stLamps=[];for(let x=200;x<3400;x+=500){K.box?0:0;const g=new PIXI.Graphics().rect(x-5,-5.5*SPX,10,5.5*SPX).fill(0x15151b);L.street.addChild(g);stLamps.push(K.glow(L.street,x,-5.5*SPX,90,SODIUM,.7))}
 if(!C.lib.cars)throw Error('alley_bakery needs props/cars.js in the scene includes')
 const stCars=[0,1,2].map(i=>{const car=C.lib.cars.make(L.street,{type:['sedan','van','taxi'][i],col:[0x5a3a40,0xc8c6c0,0xe3b23c][i],seed:60+i,dir:i%2?-1:1,lights:1,driver:true});return{c:car.container,car,i}})
 // ===== BACK WALL (0.5): brick, bakery door + sign, lamp, fire escape, pipes, windows; mouth cut-out at the right
 const BD=.5,BPX=120;L.wall=stage.layer('alley_wall',BD);const MOUTH=950
 K.paint(L.wall,-2800,-2400,4250,3100,(c)=>{
  const x0=-2800,x1=MOUTH,top=-2400
  c.fillStyle='#5a3a34';c.fillRect(x0,top,x1-x0,-top)
  // bricks (staggered courses, colour variation, mortar), darkened higher up and at the corners
  const bw=.24*BPX,bh=.075*BPX;let row=0
  for(let y=0;y>top;y-=bh){const off=(row++%2)*bw/2;for(let x=x0-off;x<x1;x+=bw){const v=C.rand(x*.37+y*.71);c.fillStyle=`rgb(${110+v*40|0},${62+v*22|0},${52+v*16|0})`;c.fillRect(x+1,y-bh+1,bw-2,bh-2)}}
  c.fillStyle=K.lin(c,0,top,0,0,'rgba(10,12,22,.82)','rgba(10,12,22,.45)','rgba(10,12,22,.2)');c.fillRect(x0,top,x1-x0,-top)
  // wet sheen streaks + grime
  for(let i=0;i<40;i++){const x=x0+C.rand(i*3.3)*(x1-x0),h=200+C.rand(i)*900;c.fillStyle=K.lin(c,0,-h,0,0,'rgba(20,18,26,0)','rgba(20,18,26,.35)');c.fillRect(x,-h,10+C.rand(i+1)*30,h)}
  // windows (upper floors), some lit warm
  for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=x0+180+i*560,y=-5.2*BPX-j*3.2*BPX;if(x>x1-200)continue;const lit=C.rand(i*7+j)<.35
   K.box(c,x-10,y-1.6*BPX-10,1.1*BPX+20,1.6*BPX+20,'#2a1e1c');c.fillStyle=lit?K.lin(c,0,y-1.6*BPX,0,y,'#ffcf96','#d08a50'):'#161a26';c.fillRect(x,y-1.6*BPX,1.1*BPX,1.6*BPX);K.box(c,x+.55*BPX-3,y-1.6*BPX,6,1.6*BPX,'#2a1e1c');K.reveal(c,x,y-1.6*BPX,1.1*BPX,1.6*BPX,{lit,depth:10,sill:false});K.ledge(c,x-14,x+1.1*BPX+14,y+2,9,'#6a5a54')}
  // bakery back door + step + lamp
  const dx=-300
  K.recess(c,dx-76,-2.2*BPX,152,2.2*BPX,{d:14,frame:'#2a1e1c'});K.box(c,dx-70,-2.2*BPX+12,140,2.2*BPX-12,'#5a2a2a');K.volumize(c,dx-70,-2.2*BPX+12,140,2.2*BPX-12,'box')
  for(let k=0;k<3;k++){const py=-2.1*BPX+k*.72*BPX+10;K.box(c,dx-60,py,120,.62*BPX-8,'rgba(0,0,0,.18)');K.box(c,dx-60,py,120,3,'rgba(0,0,0,.35)');K.box(c,dx-60,py+.62*BPX-11,120,2,'rgba(255,200,150,.2)')}
  K.box(c,dx+44,-1.15*BPX,16,10,'#c0c4cc');K.box(c,dx-110,-14,220,14,'#4a4a50')
  K.box(c,dx-40,-1.9*BPX,80,46,'rgba(255,207,150,.6)');K.box(c,dx-40,-1.9*BPX,80,6,'#2a1e1c')
  K.line(c,[[dx,-2.5*BPX],[dx,-2.8*BPX],[dx+70,-2.8*BPX]],6,'#1a1a1e');K.rrect(c,dx+50,-2.8*BPX,50,22,6,'#1a1a1e')
  // bakery sign box (neon letters are live)
  K.vbox(c,dx-190,-3.6*BPX,380,82,'#1a1418',{dz:18,ao:false});K.box(c,dx-180,-3.6*BPX+8,360,66,'#120e12')
  // fire escape: landings, ladders, railings on the wall
  const fx=380
  for(let k=0;k<3;k++){const y=-4.0*BPX-k*3.2*BPX
   c.fillStyle=K.lin(c,0,y+12,0,y+60,'rgba(0,0,0,.35)','rgba(0,0,0,0)');c.fillRect(fx-250,y+12,520,50)
   for(let x=fx-260;x<=fx+260;x+=26)K.line(c,[[x+8,y+10],[x+8,y-.9*BPX+10]],2.5,'rgba(0,0,0,.3)')
   K.vbox(c,fx-260,y,520,12,'#24242c',{dz:22,ao:false,ink:1.5});for(let x=fx-260;x<=fx+260;x+=26)K.vtube(c,[[x,y],[x,y-.9*BPX]],2.6,'#2e2e38',{hi:.3});K.vtube(c,[[fx-260,y-.9*BPX],[fx+260,y-.9*BPX]],5,'#2e2e38')
   K.line(c,[[fx-234,y+12],[fx+206,y+3.2*BPX]],8,'rgba(0,0,0,.3)');K.vtube(c,[[fx-240,y],[fx+200,y+3.2*BPX-12]],8,'#24242c');for(let s=0;s<12;s++){const u=s/12;K.vtube(c,[[fx-240+u*440,y+u*(3.2*BPX-12)],[fx-240+u*440+30,y+u*(3.2*BPX-12)]],4,'#2e2e38',{ink:false})}
   K.vtube(c,[[fx-260,y],[fx-300,y+40]],5,'#24242c');K.vtube(c,[[fx+260,y],[fx+300,y+40]],5,'#24242c')}
  for(const x of [fx+230,fx+270])K.vtube(c,[[x,-4*BPX],[x,-1.3*BPX]],5,'#24242c');for(let y=-4*BPX;y<-1.3*BPX;y+=24)K.vtube(c,[[fx+230,y],[fx+270,y]],3,'#2e2e38',{ink:false})
  // pipes: drainpipe + horizontal pipe with the dripping elbow at x 1050
  K.line(c,[[-1192,top],[-1192,-26],[-1150,4]],14,'rgba(0,0,0,.3)');K.vtube(c,[[-1200,top],[-1200,-30],[-1160,0]],14,'#2e3038');for(let y=-200;y>top;y-=260)K.vbox(c,-1212,y,24,8,'#3a3c44',{dz:4,ao:false,ink:1})
  K.line(c,[[-896,-2.2*BPX+8],[-552,-2.2*BPX+8]],12,'rgba(0,0,0,.3)');K.vtube(c,[[-900,-2.2*BPX],[-560,-2.2*BPX],[-560,-1.4*BPX]],12,'#3a3c44')
  // AC units, graffiti tag, electrical box
  for(const [x,y] of [[-1800,-6*BPX],[-700,-9.2*BPX],[560,-6.6*BPX]]){K.box(c,x+14,y+.7*BPX,1.0*BPX,24,'rgba(0,0,0,.35)');K.vbox(c,x,y,1.0*BPX,.7*BPX,'#5a5e68',{dz:26,ao:false});for(let k=0;k<6;k++){K.box(c,x+8,y+8+k*12,1.0*BPX-16,4,'#2a2e38');K.box(c,x+8,y+12+k*12,1.0*BPX-16,1.5,'rgba(255,255,255,.15)')}}
  c.save();c.translate(-1700,-1.1*BPX);c.rotate(-.05);c.font='italic 900 90px sans-serif';c.fillStyle='rgba(90,150,170,.55)';c.fillText('NOX',0,0);c.strokeStyle='rgba(230,230,240,.35)';c.lineWidth=3;c.strokeText('NOX',0,0);c.restore()
  K.vbox(c,-950,-1.9*BPX,.6*BPX,.8*BPX,'#4a4e58',{dz:14,ao:false});K.line(c,[[-950+.3*BPX,-1.9*BPX],[-950+.3*BPX,top]],4,'#1a1a1e')
  // wall corner at the mouth: lit edge
  K.box(c,x1-40,top,40,-top,'#3a2a28');c.fillStyle=K.lin(c,x1-200,0,x1,0,'rgba(255,180,90,0)','rgba(255,180,90,.25)');c.fillRect(x1-200,top,200,-top)
  // ground strip at the wall foot
  c.fillStyle=K.lin(c,0,0,0,600,'#22242e','#1a1c24');c.fillRect(x0,0,x1-x0+400,700)
 },{res:.75})
 // ground continues past the mouth (the street layer shows above it)
 K.paint(L.wall,MOUTH,0,1400,700,(c)=>{c.fillStyle=K.lin(c,0,0,0,600,'#22242e','#1a1c24');c.fillRect(MOUTH,0,1400,700)},{res:.5})
 const dx=-300
 const doorLamp=[K.glow(L.wall,dx+75,-2.8*BPX+18,260,SODIUM,.6),K.glow(L.wall,dx+75,-2.8*BPX+18,50,0xfff0d0,1),K.glow(L.wall,dx,-1.0*BPX,340,SODIUM,.22,260)]
 const cone=new PIXI.Graphics();cone.poly([dx+55,-2.8*BPX+22,dx+95,-2.8*BPX+22,dx+330,0,dx-180,0]).fill({color:SODIUM,alpha:.07});cone.blendMode='add';L.wall.addChild(cone)
 const sign=new PIXI.Text({text:"ROSA'S BAKERY",style:{fontFamily:'sans-serif',fontWeight:'900',fontSize:46,fill:0xffc0d0}});sign.anchor.set(.5);sign.position.set(dx,-3.6*BPX+41);L.wall.addChild(sign)
 const signGlow=K.glow(L.wall,dx,-3.6*BPX+41,320,PINK,.45,110)
 // drip from the pipe elbow (live) — anchors.drip
 const drip=new PIXI.Graphics();L.wall.addChild(drip)
 // ===== MID (0.75): bins, bags, crates, the cat on a bin, steam grate, puddles near the wall
 const MD=.75,MPX=180;L.mid=stage.layer('alley_mid',MD)
 K.paint(L.mid,-2600,-700,5200,1300,(c)=>{
  c.fillStyle=K.lin(c,0,0,0,600,'#24262f','#1c1e26');c.fillRect(-2600,0,5200,700)
  for(let i=0;i<14;i++){const x=-2400+C.rand(i*5)*4800,y=10+C.rand(i*7)*200;K.oval(c,x,y,60+C.rand(i)*140,6+C.rand(i+2)*10,'rgba(120,130,170,.2)')}
  // metal bins (one carries the cat)
  for(const x of [-900,-760]){K.vcyl(c,x-48,-.95*MPX,96,.95*MPX,'#5a606a',{cap:false});for(let k=0;k<3;k++){K.box(c,x-48,-.85*MPX+k*.3*MPX,96,6,'rgba(0,0,0,.3)');K.box(c,x-48,-.85*MPX+k*.3*MPX+6,96,2,'rgba(255,255,255,.18)')}
   c.beginPath();c.ellipse(x,-.95*MPX,56,13,0,0,PI*2);c.fillStyle=K.lin(c,0,-.95*MPX-13,0,-.95*MPX+13,'#8a909a','#4a4e58');c.fill();c.strokeStyle=K.INK;c.lineWidth=2.5;c.stroke();K.vbox(c,x-12,-.95*MPX-22,24,10,'#6a707a',{dz:5,ao:false,ink:1})}
  // bin bags
  for(const [x,s] of [[-620,1],[-540,.8],[-1050,.9],[1100,1.1],[1200,.8]]){K.ao(c,x,0,.9*MPX*s,.6);K.oval(c,x,-.22*MPX*s,.4*MPX*s,.28*MPX*s,'#100b12');c.fillStyle=K.rad(c,x-.12*MPX*s,-.32*MPX*s,.42*MPX*s,'#3a3c48','#1a1b22','#0c0c10');c.beginPath();c.ellipse(x,-.22*MPX*s,.38*MPX*s,.26*MPX*s,0,0,PI*2);c.fill()
   K.line(c,[[x-.2*MPX*s,-.3*MPX*s],[x-.05*MPX*s,-.12*MPX*s]],2,'rgba(0,0,0,.5)');K.line(c,[[x+.12*MPX*s,-.36*MPX*s],[x+.2*MPX*s,-.1*MPX*s]],2,'rgba(0,0,0,.5)');K.oval(c,x-.12*MPX*s,-.34*MPX*s,.1*MPX*s,.05*MPX*s,'rgba(255,190,130,.45)');K.oval(c,x+.3*MPX*s,-.2*MPX*s,.03*MPX*s,.1*MPX*s,'rgba(255,201,147,.4)');K.poly(c,[[x-8,-.45*MPX*s],[x+8,-.45*MPX*s],[x,-.6*MPX*s]],'#1a1b22')}
  // crates + flattened boxes
  for(const [x,y] of [[1300,0],[1300,-.45*MPX],[1420,0]]){K.vbox(c,x,y-.45*MPX,.6*MPX,.45*MPX,'#6a4a30',{dz:20,ao:y===0});for(let k=0;k<3;k++){K.box(c,x,y-.42*MPX+k*.14*MPX,.6*MPX,4,'#3a2618');K.box(c,x,y-.42*MPX+k*.14*MPX+4,.6*MPX,1.5,'rgba(255,220,170,.25)')}}
  K.poly(c,[[-1500,0],[-1300,-30],[-1260,-4],[-1480,10]],'#8a6a48')
  // steam grate
  K.rrect(c,-184,4,308,44,4,'#3a3c44');K.rrect(c,-180,6,300,40,4,'#060709');for(let x=-170;x<110;x+=20){K.box(c,x,10,8,32,'#2a2c34');K.box(c,x,10,8,3,'rgba(255,255,255,.2)')}
 },{res:.75})
 const grateSteam=K.steam(L.mid,-30,20,{n:12,w:200,rise:520,life:3.6,size:180,alpha:.28,seed:3,drift:70,color:0xe0d6e0})
 // the cat (live: head turn, tail swish, blink)
 const cat=new PIXI.Container();cat.position.set(-760,-.95*MPX-10);L.mid.addChild(cat)
 const catG=new PIXI.Graphics();cat.addChild(catG)
 // ===== DUMPSTER (0.96): body + liftable lid (anchors.dumpster)
 const DD=.96,DPX=240*DD;L.dump=stage.layer('alley_dumpster',DD);const dumpster=new PIXI.Container();dumpster.position.set(250,0);L.dump.addChild(dumpster)
 const DW=1.9*DPX,DH=1.2*DPX
 K.paint(dumpster,-DW/2-30,-DH-20,DW+60,DH+40,(c)=>{K.oval(c,0,4,DW*.55,14,'rgba(0,0,0,.6)')
  K.poly(c,[[DW/2,-DH],[DW/2+22,-DH-16],[DW/2+4,-46],[DW/2-20,-30]],'#173026');K.line(c,[[DW/2+22,-DH-16],[DW/2+4,-46]],3,'rgba(255,201,147,.45)')
  K.line(c,[[-DW/2,-DH],[DW/2,-DH],[DW/2-20,-30],[-DW/2+20,-30],[-DW/2,-DH]],6,K.INK)
  c.fillStyle=K.lin(c,0,-DH,0,0,'#3a6a56','#2f5a48','#1a3229');K.poly(c,[[-DW/2,-DH],[DW/2,-DH],[DW/2-20,-30],[-DW/2+20,-30]],c.fillStyle)
  for(let k=0;k<4;k++){const rx=-DW/2+40+k*(DW-80)/3-8;K.box(c,rx+5,-DH+12,16,DH-40,'rgba(0,0,0,.35)');K.box(c,rx,-DH+10,16,DH-42,'#2c5444');K.box(c,rx+12,-DH+10,4,DH-42,'rgba(255,201,147,.3)');K.box(c,rx,-DH+10,4,DH-42,'rgba(0,0,0,.25)')}
  K.vbox(c,-DW/2-6,-DH,DW+12,18,'#3a6a56',{dz:0,top:false,ao:false})
  for(let i=0;i<14;i++)K.oval(c,-DW/2+C.rand(i)*DW,-DH+C.rand(i+4)*DH,10+C.rand(i+1)*30,4+C.rand(i+2)*10,'rgba(120,70,40,.35)')
  c.fillStyle='rgba(239,232,218,.75)';c.font='bold 30px sans-serif';c.fillText('NO PARKING',-DW/2+60,-DH*.55)
  for(const x of [-DW/2+50,DW/2-50]){K.oval(c,x,-18,18,18,'#0d0d12');K.oval(c,x,-18,7,7,'#5a5e68')}
  K.box(c,-DW/2-20,-DH*.62,20,30,'#3a3e48');K.box(c,DW/2,-DH*.62,20,30,'#3a3e48')},{res:1})
 const lid=new PIXI.Container();lid.position.set(-DW/2,-DH);dumpster.addChild(lid)
 const lidG=new PIXI.Graphics();lid.addChild(lidG);lidG.poly([0,0,DW,0,DW+22,-34,-4,-38]).fill(0x2c5444).stroke({width:4,color:0x100b12});lidG.poly([-4,-38,DW+22,-34,DW+16,-24,2,-28]).fill({color:0x4a7a66,alpha:.8})
 for(let k=1;k<4;k++)lidG.moveTo(k*DW/4,-2).lineTo(k*DW/4+8,-34).stroke({width:3,color:0x1c3a2e});lidG.rect(0,-8,DW,8).fill(0x24463a).stroke({width:2,color:0x100b12});lidG.moveTo(DW+22,-34).lineTo(DW,0).stroke({width:3,color:0xffc993,alpha:.5});lidG.rect(DW*.45,-44,DW*.1,10).fill(0x1a2a24)
 // ===== ACTION FLOOR (1): wet asphalt, puddles with reflections, tyre marks (hidden), litter
 L.floor=stage.layer('alley_floor',1)
 K.paint(L.floor,-3600,-20,7200,1500,(c)=>{c.fillStyle=K.lin(c,0,0,0,1400,'#262832','#2c2e38','#20222a');c.fillRect(-3600,-20,7200,1500)
  for(let i=0;i<900;i++){const x=-3600+C.rand(i*1.3)*7200,y=C.rand(i*2.1)*1400;K.box(c,x,y,3,2,`rgba(${C.rand(i)<.5?'200,200,220':'0,0,0'},.12)`)}
  for(let i=0;i<10;i++){const x=-3400+i*700+C.rand(i)*200;K.line(c,[[x,0],[x+80,300],[x+60,700],[x+140,1400]],3,'rgba(10,10,16,.5)')}
  K.box(c,-3600,-20,7200,24,'#1c1e26')
  // litter
  K.poly(c,[[700,420],[760,410],[770,440],[705,452]],'rgba(239,232,218,.45)');K.oval(c,-1500,300,30,10,'#3a5a3a');K.box(c,1600,500,60,8,'rgba(200,120,60,.5)')
 },{res:.6,blur:.6})
 K.paint(L.floor,-1400,-10,5200,1100,(c)=>{
  for(let k=0;k<4;k++){const w=16+k*14;c.fillStyle=K.lin(c,0,0,0,900,`rgba(255,180,90,${.3-k*.05})`,'rgba(255,180,90,0)');c.fillRect(-225-w/2+(k%2?5:-5),0,w,900-k*80)}
  for(let k=0;k<3;k++){const w=50+k*40;c.fillStyle=K.lin(c,0,0,0,700,`rgba(255,122,154,${.14-k*.035})`,'rgba(255,122,154,0)');c.fillRect(-300-w/2,0,w,700)}
  c.fillStyle=K.lin(c,0,0,0,900,'rgba(160,190,255,.2)','rgba(160,190,255,0)');c.fillRect(1500,0,2200,900)
 },{res:.35,blur:16})
 // puddles: live (ripples, reflected lights), anchors.puddles for the lifting-water shots
 const puddles=[[100,140,360,46],[-520,260,260,34],[900,380,300,40],[-1300,520,380,52],[1700,200,260,30],[400,700,420,60]].map(([x,y,a,b],i)=>{
  const c=new PIXI.Container();c.position.set(x,y);L.floor.addChild(c);const g=new PIXI.Graphics();c.addChild(g)
  g.ellipse(0,0,a,b).fill({color:0x121620,alpha:.85});g.ellipse(-a*.15,-b*.1,a*.75,b*.55).fill({color:0x2a3450,alpha:.6})
  const refl=K.glow(c,-a*.2,0,a*.5,i%2?PINK:SODIUM,.35,b*.7);const rip=new PIXI.Graphics();c.addChild(rip);return{c,x,y,a,b,rip,refl,seed:i*3.1}})
 const tyres=new PIXI.Graphics();L.floor.addChild(tyres);tyres.alpha=0;tyres.filters=[new PIXI.BlurFilter({strength:3})]
 for(const dy of [0,90]){tyres.moveTo(-200,120+dy).bezierCurveTo(500,140+dy,1200,60+dy,2600,30+dy).stroke({width:30,color:0x0a0a0e,alpha:.55})}
 const tail=[K.glow(L.wall,2300,-60,120,0xff2020,0,50),K.glow(L.wall,2400,-60,120,0xff2020,0,50)]
 // ===== FOREGROUND EDGE (1.4): drainpipe on the left, cables top, a dripping gutter edge
 L.fg=stage.layer('alley_fg',1.4)
 K.paint(L.fg,-3000,-2600,6000,3200,(c)=>{K.box(c,-2100,-2600,70,2900,'#0b0c10');K.box(c,-2060,-2600,10,2900,'rgba(255,180,90,.25)');for(let y=-2400;y<0;y+=500)K.box(c,-2115,y,100,24,'#14151a')
  K.line(c,[[-3000,-1700],[-800,-1500],[1500,-1750],[3000,-1600]],8,'#0b0c10');K.line(c,[[-3000,-1600],[0,-1380],[3000,-1520]],5,'#0b0c10')},{res:.4,blur:6})
 const fgDrops=new PIXI.Graphics();L.fg.addChild(fgDrops)
 const rain=o.rain&&C.fx.rain?C.fx.rain(stage,{splashY:[-10,900]}):null
 const dofs=[[L.far,0,3],[L.street,0,4],[L.wall,0,3.5],[L.mid,0,2.5]].map(([l,b,p])=>K.dof(l,b,p))
 const anchors={dumpster:{container:dumpster,lid,layer:L.dump,x:250,w:DW,h:DH},puddles,cat:{container:cat,layer:L.mid},
  door:{layer:L.wall,x:dx,y:0},mouth:{layer:L.wall,x:MOUTH},sign,layers:L,rain,
  framings:{wide:{x:200,y:-420,zoom:.6},medium:{x:150,y:-330,zoom:1.1},close:{x:150,y:-420,zoom:2.4}}}
 return{ground:0,anchors,layers:L,state,update(t){
  farRed.alpha=(t*.8)%1<.15?1:.2
  stCars.forEach((k,i)=>{const per=[6.5,9,11][i],ph=((t+i*2.7)/per)%1,dir=i%2?-1:1;k.c.position.set(dir>0?C.mix(-400,3800,ph):C.mix(3800,-400,ph),i===1?30:0);k.car.update(t,{speed:4200/per/72,dist:ph*4200/72,lights:1})})
  stLamps.forEach((g,i)=>g.alpha=.65+.08*C.noise(t*9+i))
  // bakery sign flicker (pink-warm), door lamp hum
  const n=C.noise(t*6.1),off=(n>.45||((t*11)%1<.12&&n>.1))?1:0,f=1-off*state.signFlicker*.85
  sign.alpha=.25+.75*f;signGlow.alpha=.45*f;sign.style.fill=f>.5?0xffc0d0:0x8a5a68
  const hum=1-.07*C.noise(t*13);doorLamp.forEach((g,i)=>g.alpha=[.6,1,.22][i]*hum);cone.alpha=hum
  // pipe drip: a drop swells, falls, splashes in the puddle under it
  drip.clear();{const per=1.4,ph=(t/per)%1,x=-560,y0=-1.4*BPX+6
   if(ph<.55){const s=C.ease.inOut(ph/.55);drip.ellipse(x,y0+s*4,3+s*2,3+s*4).fill({color:0xcfe0ff,alpha:.8})}
   else if(ph<.8){const u=(ph-.55)/.25;drip.ellipse(x,y0+C.ease.in(u)*(-y0-10),3,7).fill({color:0xcfe0ff,alpha:.8})}
   else{const u=(ph-.8)/.2;drip.ellipse(x,-6,10+u*60,3+u*8).stroke({width:2,color:0xcfe0ff,alpha:.6*(1-u)});for(const s of [-1,1])drip.circle(x+s*u*24,-6-sin(PI*u)*22,2.5).fill({color:0xeef4ff,alpha:1-u})}}
  grateSteam.update(t)
  // cat: sits on the bin; head turns every few seconds, tail swishes, blinks
  catG.clear();{const look=C.key((t%6),[[0,0],[2.2,0],[2.6,1,'snap'],[4.4,1],[4.9,0,'inOut']]),tl=sin(t*1.7)*.6
   catG.moveTo(-18,-10).bezierCurveTo(-60,-6+tl*10,-70,-40+tl*20,-52+tl*14,-64).stroke({width:7,color:0x0e0c12})
   catG.ellipse(0,-26,30,24).fill(0x0e0c12);catG.ellipse(14,-44,18,14).fill(0x0e0c12)
   const hx=C.mix(20,8,look),hy=-62;catG.circle(hx,hy,17).fill(0x0e0c12);catG.poly([hx-14,hy-6,hx-10,hy-28,hx-2,hy-14]).fill(0x0e0c12);catG.poly([hx+14,hy-6,hx+10,hy-28,hx+2,hy-14]).fill(0x0e0c12)
   catG.ellipse(hx+1,hy+1,18,18).stroke({width:1.5,color:0xffc993,alpha:.5})
   const blink=(t%4.3)<.12;const ex=C.mix(6,-4,look);for(const s of [-1,1])catG.ellipse(hx+ex+s*7,hy-2,3.5,blink?.6:3.2).fill(0xd8f070)}
  // puddle ripples (rain + drip) and hanging lift
  for(const p of puddles){p.rip.clear();for(let k=0;k<4;k++){const ph=((t*.9+k*.29+p.seed)%1),cx=(C.rand(Math.floor(t*.9+k*.29+p.seed)*7+k+p.seed)-.5)*p.a*1.2
    p.rip.ellipse(cx,0,8+ph*p.a*.3,2+ph*p.b*.3).stroke({width:1.5,color:0xcfe0ff,alpha:.45*(1-ph)*(1-state.hang)})}
   p.refl.alpha=.35*(.8+.2*C.noise(t*3+p.seed))*(p.refl.tint===PINK?f:1)}
  // lid lift + rattle; tyre marks; tail lights vanishing round the corner
  lid.y=-DH-state.lidLift;lid.rotation=state.lidLift>0?-.02*sin(t*9):0
  tyres.alpha=state.tyreMarks;tail.forEach((g,i)=>{g.alpha=state.tailLights;g.x=2300+i*100+(1-state.tailLights)*400})
  // drops from the cable in the foreground
  fgDrops.clear();for(let i=0;i<5;i++){const ph=((t*.6+i*.37)%1),x=-1600+i*700,y=-1560+ph*1900;fgDrops.ellipse(x,y,5,14).fill({color:0xcfe0ff,alpha:.35*(1-ph)})}
  if(rain){rain.setHang(state.hang);rain.update(t)}
  for(const f2 of dofs)f2(state.dof?stage.cam:{zoom:1})}}}
})()
