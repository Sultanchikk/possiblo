// Set: laundromat_pell (villain_body c01 s031-s035, c12). Pell Street laundromat at night, Court 2D look. Helper c1.
// Court.sets.laundromat_pell(stage, opts) -> {update(t), ground:0, anchors, layers, state}
// Interior shell: ceiling 3.2 m (local y = -768*d on every layer). Depths: outside street + far hero tower (.12/.3,
// seen through the storefront window), back wall with stacked dryers, posters, cat clock, vending machine (.5),
// washer island + ceiling fan + steam press + corner TV (.78), cape rack on wheels (.93, anchors.rack),
// action floor (1), folding counter in front of the actor (1.04, anchors.counter), foreground edge clutter (1.4).
// Clear action zone: x -900..900 behind the counter / x -1200..1200 elsewhere.
// Suggested framings: wide {x:0,y:-420,zoom:.62}; medium at the counter {x:-100,y:-330,zoom:1.05}; close {zoom 2.2..3}.
// opts: {counter:true, rack:true, tvTex:null (Pixi texture to show on the TV instead of the built-in gala)}
// state: flicker 0..1 (how bad the bad tube is), tvOn 0..1
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max}=Math
const TUBE=0xfff1d0,COLDW=0x9fc0ff
C.sets.laundromat_pell=(stage,opts={})=>{
 const o=Object.assign({counter:true,rack:true,tvTex:null},opts)
 const state={flicker:1,tvOn:1,dof:1},L={},movers=[]
 const CEIL=d=>-768*d
 // acoustic tile ceiling band for depth d (painted from y0 up to the ceiling line), lit warm near the tubes
 const ceiling=(c,d,x0,x1,y0)=>{const y1=CEIL(d),px=240*d
  c.fillStyle=K.lin(c,0,y0,0,y1,'#5e574a','#8c826e');c.fillRect(x0,y0,x1-x0,y1-y0)
  for(let x=Math.floor(x0/(.6*px))*.6*px;x<x1;x+=.6*px)K.box(c,x,y0,2,y1-y0,'rgba(60,52,42,.45)')
  for(let y=y1-6;y>y0;y-=(.6*px)*.35)K.box(c,x0,y,x1-x0,2,'rgba(60,52,42,.4)')
  for(let i=0;i<12;i++)if(C.rand(i*d*9)<.4)K.box(c,x0+C.rand(i+d)*(x1-x0),y1-40-C.rand(i*3)*80,.6*px,14,'rgba(120,90,50,.18)')
  K.box(c,x0,y1-10,x1-x0,10,'#4a4238')}
 // ===== OUTSIDE (depth .12): wet night street beyond the window, rooftops, the ivory hero tower far away
 L.out=stage.layer('laund_out',.12)
 K.paint(L.out,-1800,-1400,3600,2200,(c)=>{
  c.fillStyle=K.lin(c,0,-1400,0,0,'#0b1020','#1a2236','#3a3446');c.fillRect(-1800,-1400,3600,2200)
  K.haze(c,-300,-60,900,'#ffb45a',.25,.4)
  // hero tower spire: ivory + silver, laurel bands, cold glow
  const x=-240;K.haze(c,x,-700,420,'#e8f0ff',.35)
  c.fillStyle=K.lin(c,x-60,0,x+60,0,'#9aa0aa','#efe8da','#b9bec6');K.poly(c,[[x-70,0],[x-46,-520],[x-14,-900],[x,-1080],[x+14,-900],[x+46,-520],[x+70,0]],c.fillStyle)
  for(const y of [-520,-360,-200])K.line(c,[[x-50,y],[x+50,y]],7,'#3f6b4a')
  K.oval(c,x,-920,16,16,'#ffffff')
  // rooftops between
  const r=K.rng(4);let bx=-1800;while(bx<1800){const w=120+r()*260,h=120+r()*360,col=['#1c2232','#222839','#1a1e2c'][Math.floor(r()*3)]
   K.box(c,bx,-h,w,h+800,col);K.windows(c,bx+10,-h+14,w-20,h-20,Math.round(w/34),Math.round(h/40),{seed:bx|0,lit:.35,gx:.5,gy:.55,dark:'#151a26'})
   if(r()<.4){K.box(c,bx+w*.3,-h-50,40,50,col);K.line(c,[[bx+w*.7,-h],[bx+w*.7,-h-90]],3,col)}bx+=w+r()*20}
  // street level: wet road and kerb across the window bottom
  c.fillStyle=K.lin(c,0,-40,0,400,'#2a2c3a','#14161e');c.fillRect(-1800,-40,3600,800)
  for(let x=-1700;x<1800;x+=420){c.fillStyle=K.lin(c,0,-30,0,300,'rgba(255,180,90,.4)','rgba(255,180,90,0)');c.fillRect(x-10,-30,20,300)}
 },{res:.5,blur:3})
 const outRain=new PIXI.Graphics();L.out.addChild(outRain)
 const outGlow=[];for(let x=-1700;x<1800;x+=420){outGlow.push(K.glow(L.out,x,-240,90,0xffb45a,.6))}
 // passing cars outside (depth .3) with headlight beams; anchors for the headlight sweep inside
 L.street=stage.layer('laund_street',.3);const cars=[]
 for(let i=0;i<2;i++){const c=new PIXI.Container();L.street.addChild(c);const g=new PIXI.Graphics();c.addChild(g)
  const col=[0x3a4a5a,0x5a3a40][i];g.roundRect(-150,-70,300,52,16).fill(col);g.roundRect(-90,-110,170,48,16).fill(col);g.rect(-80,-104,70,36).fill(0x1a2232);g.rect(-4,-104,70,36).fill(0x1a2232)
  g.circle(-95,-18,24).fill(0x0d0d12);g.circle(95,-18,24).fill(0x0d0d12);g.rect(140,-58,12,14).fill(0xfff0d0);g.rect(-152,-58,10,12).fill(0xff3030)
  const hl=K.glow(c,240,-50,260,0xeef4ff,.6,70),tl=K.glow(c,-160,-52,50,0xff3030,.6);cars.push({c,hl,tl,i})}
 // ===== BACK WALL (depth .5): storefront window (cut out), door, stacked dryers, posters, cat clock, vending machine
 const BD=.5,BPX=240*BD;L.wall=stage.layer('laund_wall',BD)
 const WIN={x0:-1050,x1:-150,y0:-345,y1:-40}
 K.paint(L.wall,-2600,-1700,5200,2400,(c)=>{
  // ceiling (acoustic tiles) above, floor below
  ceiling(c,BD,-2600,2600,-1700)
  // wall: tiled lower, painted upper
  c.fillStyle=K.lin(c,0,CEIL(BD),0,0,'#c9b896','#b4a585');c.fillRect(-2600,CEIL(BD),5200,-CEIL(BD))
  K.box(c,-2600,-1.2*BPX,5200,1.2*BPX,'#8fa59a');for(let x=-2600;x<2600;x+=22)K.box(c,x,-1.2*BPX,1.5,1.2*BPX,'rgba(40,60,50,.25)');for(let y=-1.2*BPX;y<0;y+=22)K.box(c,-2600,y,5200,1.5,'rgba(40,60,50,.25)')
  K.box(c,-2600,-1.2*BPX-6,5200,6,'#6f8a7e');K.box(c,-2600,CEIL(BD),5200,10,'rgba(0,0,0,.18)')
  // window frame (hole cut after), door
  K.box(c,WIN.x0-24,WIN.y0-24,WIN.x1-WIN.x0+48,WIN.y1-WIN.y0+48,'#2a2c34')
  K.box(c,-110,-2.3*BPX,180,2.3*BPX,'#2a2c34');K.box(c,-96,-2.2*BPX,152,2.2*BPX-6,'#1c2638');K.box(c,30,-1.15*BPX,14,30,'#b0b6c0')
  K.box(c,-96,-2.2*BPX,152,2.2*BPX-6,'rgba(120,150,200,.18)')
  // stacked dryers (left of window and right of door): drums are live sprites
  for(const [x0,x1] of [[-2550,-1150],[160,2550]]){for(let x=x0;x<x1-90;x+=104){for(let r=0;r<2;r++){const y=-r*112-12
    K.rrect(c,x,y-108,100,108,6,'#d8d6d0');K.box(c,x,y-108,100,22,'#b8b6b0');K.box(c,x+8,y-102,34,10,'#3a3c44');K.oval(c,x+80,y-97,5,5,r?'#ff6a4a':'#7ad07a')
    K.oval(c,x+50,y-48,37,37,'#9a9a98');K.oval(c,x+50,y-48,33,33,'#2a2c34');K.box(c,x+98,y-108,2,108,'rgba(0,0,0,.25)')}}
   K.box(c,x0,-12,x1-x0,12,'#4a4c54');K.rrect(c,(x0+x1)/2-170,-262,340,40,6,'#2a2c34');c.fillStyle='#ffdca0';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText(x0<0?'DRYERS · 25¢ / 8 MIN':'DRYERS · NO DYE PLEASE',(x0+x1)/2,-234);c.textAlign='left'}
  // posters + notice board + cat clock body
  const posters=[[-2450,-372,90,110,'#c8483a','LOST\nCAT'],[-1250,-372,80,100,'#3a6aa0','FOLD\n$1/lb'],[300,-372,100,80,'#e0c060','OPEN\n24H'],[2250,-372,90,110,'#5a7a5a','TOWER\nORDERS\nIN BACK']]
  for(const [x,y,w,h,col,txt] of posters){K.box(c,x+3,y+3,w,h,'rgba(0,0,0,.25)');K.box(c,x,y,w,h,col);c.fillStyle='#fff8ea';c.font='bold 18px sans-serif';txt.split('\n').forEach((l,i)=>c.fillText(l,x+8,y+26+i*22));K.oval(c,x+w/2,y+5,4,4,'#c03030')}
  K.oval(c,1000,-330,34,34,'#2a2c34');K.oval(c,1000,-330,28,28,'#f2ead8');K.poly(c,[[976,-352],[972,-378],[990,-360]],'#2a2c34');K.poly(c,[[1024,-352],[1028,-378],[1010,-360]],'#2a2c34')
  // vending machine
  K.rrect(c,2340,-2.0*BPX,150,2.0*BPX,6,'#7a2a30');K.box(c,2352,-1.9*BPX,100,1.3*BPX,'#ffe8c0');for(let r=0;r<5;r++)for(let k=0;k<4;k++)K.box(c,2358+k*24,-1.85*BPX+r*30,18,22,['#c84a3a','#3a7ac8','#e0b040','#4ab070'][(r+k)%4]);K.box(c,2460,-1.5*BPX,22,50,'#2a2c34')
  // plastic chairs along the wall
  for(const x of [-1110,250,2000,2100,2200]){K.line(c,[[x,-60],[x,0]],4,'#3a3c44');K.line(c,[[x+50,-60],[x+50,0]],4,'#3a3c44');K.rrect(c,x-6,-66,64,10,4,'#e07a3a');K.rrect(c,x-4,-120,10,58,4,'#e07a3a')}
  // floor
  c.fillStyle=K.lin(c,0,0,0,700,'#6a6458','#4a463e');c.fillRect(-2600,0,5200,700)
  for(let x=-2600;x<2600;x+=60)for(let y=0;y<700;y+=30)if(((x/60|0)+(y/30|0))%2)K.box(c,x,y,60,30,'rgba(255,255,255,.06)')
  // cut the window hole (outside layers show through)
  c.clearRect(WIN.x0,WIN.y0,WIN.x1-WIN.x0,WIN.y1-WIN.y0)
 },{res:.8})
 // window glass: cold tint, mullions, reversed lettering, condensation, rain runs (live)
 const glass=new PIXI.Graphics();L.wall.addChildAt(glass,0);glass.rect(WIN.x0,WIN.y0,WIN.x1-WIN.x0,WIN.y1-WIN.y0).fill({color:0x3a5a8a,alpha:.18})
 const win=new PIXI.Graphics();L.wall.addChild(win)
 for(let x=WIN.x0;x<=WIN.x1;x+=(WIN.x1-WIN.x0)/3)win.rect(x-5,WIN.y0,10,WIN.y1-WIN.y0).fill(0x2a2c34)
 win.rect(WIN.x0,WIN.y0+70,WIN.x1-WIN.x0,7).fill(0x2a2c34)
 const letters=new PIXI.Text({text:'PELL ST. LAUNDRY',style:{fontFamily:'sans-serif',fontWeight:'900',fontSize:44,fill:0xffe2b0}});letters.alpha=.55;letters.anchor.set(.5);letters.scale.x=-1;letters.position.set((WIN.x0+WIN.x1)/2,WIN.y0+38);L.wall.addChild(letters)
 const fog=K.paint(L.wall,WIN.x0,WIN.y0,WIN.x1-WIN.x0,WIN.y1-WIN.y0,(c)=>{c.fillStyle=K.lin(c,0,WIN.y1-120,0,WIN.y1,'rgba(200,215,235,0)','rgba(200,215,235,.35)');c.fillRect(WIN.x0,WIN.y1-120,WIN.x1-WIN.x0,120)},{res:.5,blur:4})
 const runs=new PIXI.Graphics();L.wall.addChild(runs)
 const coldIn=K.glow(L.wall,(WIN.x0+WIN.x1)/2,-60,800,COLDW,.18,220)
 const sweep=K.glow(L.wall,0,-200,500,0xeef4ff,0,260)
 // cat clock: eyes + tail swing + hands (live)
 const cat=new PIXI.Graphics();L.wall.addChild(cat)
 // dryer drums (live): rotating clothes
 const drums=[];const drumTex=[0,1,2,3].map(k=>K.tex(70,70,(c)=>{const r=K.rng(k+3);K.oval(c,35,35,33,33,'#20232c')
  for(let i=0;i<7;i++){const a=r()*PI*2,d=r()*18;K.oval(c,35+cos(a)*d,46+abs(sin(a))*12-r()*8,10+r()*10,7+r()*6,['#e05a4a','#4a7ad0','#f0e8d8','#e0c050','#5aa070','#9a6ad0'][Math.floor(r()*6)])}},1.5))
 for(const [x0,x1] of [[-2550,-1150],[160,2550]])for(let x=x0;x<x1-90;x+=104)for(let r=0;r<2;r++){const y=-r*112-12,on=C.rand(x*.1+r)<.7
  const s=K.sprite(L.wall,drumTex[(x/104+r|0)&3],x+50,y-48,.5,.5);s.width=s.height=64;s.visible=on;drums.push({s,sp:on?2+C.rand(x+r)*2.5:0,seed:x+r})
  const gl=new PIXI.Graphics();gl.ellipse(x+40,y-60,14,8).fill({color:0xffffff,alpha:.25});L.wall.addChild(gl)}
 // ===== MID ROOM (depth .78): washer island, ceiling fan, tube lights, steam press, corner TV, baskets
 const MD=.78,MPX=240*MD;L.mid=stage.layer('laund_mid',MD)
 K.paint(L.mid,-2800,-2200,5600,2900,(c)=>{
  ceiling(c,MD,-2800,2800,-2200)
  // washer island: front-loaders on a plinth, soap shelf on top
  for(const [x0,x1] of [[-2500,-1000],[700,2300]]){K.box(c,x0-10,-16,x1-x0+20,16,'#3a3c44')
   for(let x=x0;x<x1-120;x+=MPX*.7){K.rrect(c,x,-.95*MPX,MPX*.68,.95*MPX-16,8,'#ecebe6');K.box(c,x,-.95*MPX,MPX*.68,30,'#cfcdc6');K.box(c,x+12,-.95*MPX+8,50,12,'#3a3c44');K.oval(c,x+MPX*.68-22,-.95*MPX+14,7,7,'#7ad07a')
    K.oval(c,x+MPX*.34,-.48*MPX,58,58,'#a8a8a6');K.oval(c,x+MPX*.34,-.48*MPX,52,52,'#2a2c34');K.box(c,x+MPX*.68-3,-.95*MPX,3,.95*MPX-16,'rgba(0,0,0,.25)')}
   K.box(c,x0,-.95*MPX-60,x1-x0,10,'#5a4a3a')
   for(let x=x0+30;x<x1-40;x+=90){K.rrect(c,x,-.95*MPX-50-(x%3)*8,36,50+(x%3)*8,6,['#3a8ad0','#e0a040','#d04a6a','#5ab07a'][(x/90|0)&3])}}
  // steam press (right, near the counter end)
  const px=1650;K.rrect(c,px-140,-1.0*MPX,300,20,8,'#9aa0aa');K.box(c,px-120,-1.0*MPX+20,260,1.0*MPX-20,'#5a606c');K.poly(c,[[px-140,-1.25*MPX],[px+160,-1.25*MPX],[px+170,-1.12*MPX],[px-150,-1.12*MPX]],'#c8ccd4');K.line(c,[[px+150,-1.25*MPX],[px+230,-1.45*MPX]],10,'#3a3c44')
  // corner TV bracket
  K.box(c,1100-6,CEIL(MD),12,140,'#2a2c34')
  // floor
  c.fillStyle=K.lin(c,0,0,0,700,'#6e675a','#4e483e');c.fillRect(-2800,0,5600,700)
  for(let x=-2800;x<2800;x+=MPX*.33)for(let y=0;y<700;y+=MPX*.16)if(((x/(MPX*.33)|0)+(y/(MPX*.16)|0))%2)K.box(c,x,y,MPX*.33,MPX*.16,'rgba(255,255,255,.07)')
  // laundry baskets + mop bucket
  for(const [x,col] of [[-800,'#3a8ad0'],[-650,'#e07a3a'],[2450,'#5ab07a']]){K.poly(c,[[x-60,-90],[x+60,-90],[x+50,0],[x-50,0]],col);for(let k=0;k<5;k++)K.box(c,x-44+k*20,-78,8,64,'rgba(0,0,0,.25)');K.oval(c,x,-96,58,14,'#f0e8d8')}
  K.poly(c,[[-1600+40,-60],[-1600+120,-60],[-1600+110,0],[-1600+50,0]],'#e0c040');K.line(c,[[-1600+80,-60],[-1600+60,-320]],6,'#8a6a40')
 },{res:.75})
 for(const [x0,x1] of [[-2500,-1000],[700,2300]])for(let x=x0;x<x1-120;x+=MPX*.7){const s=K.sprite(L.mid,drumTex[(x|0)&3],x+MPX*.34,-.48*MPX,.5,.5);s.width=s.height=100;drums.push({s,sp:C.rand(x)<.6?1.2+C.rand(x+1)*1.5:0,seed:x})
  const gl=new PIXI.Graphics();gl.ellipse(x+MPX*.34-16,-.48*MPX-20,22,12).fill({color:0xffffff,alpha:.22});L.mid.addChild(gl)}
 const pressSteam=K.steam(L.mid,1650,-1.25*MPX,{n:10,w:200,rise:420,life:3,size:140,alpha:.3,seed:5,drift:50})
 // corner TV (anchors.tv): gala of heroes in capes on a stage
 const tv=new PIXI.Container();tv.position.set(1100,CEIL(MD)+220);L.mid.addChild(tv)
 const TW=230,TH=132;const tvb=new PIXI.Graphics();tvb.roundRect(-TW/2-12,-TH/2-12,TW+24,TH+24,8).fill(0x16171c);tv.addChild(tvb)
 const scrn=new PIXI.Container();tv.addChild(scrn);const mask=new PIXI.Graphics().rect(-TW/2,-TH/2,TW,TH).fill(0xffffff);tv.addChild(mask);scrn.mask=mask
 const gala=new PIXI.Graphics();scrn.addChild(gala);const tvImg=new PIXI.Sprite(o.tvTex||PIXI.Texture.EMPTY);tvImg.anchor.set(.5);tvImg.width=TW;tvImg.height=TH;tvImg.visible=!!o.tvTex;scrn.addChild(tvImg)
 const tvGlow=K.glow(L.mid,1100,CEIL(MD)+260,420,0x9fc0ff,.25,260)
 // ceiling fan (live)
 const fan=new PIXI.Container();fan.position.set(-300,CEIL(MD)+70);L.mid.addChild(fan)
 const fanRod=new PIXI.Graphics().rect(-4,-70,8,62).fill(0x2a2622).ellipse(0,0,30,14).fill(0x3a342e);fan.addChild(fanRod);const blades=new PIXI.Graphics();fan.addChild(blades)
 // tube lights on the ceiling at three depths (one flickers)
 L.ceil=stage.layer('laund_ceiling',.9);const tubes=[];let ti=0
 for(const [d,lay] of [[.5,L.wall],[.78,L.mid],[.9,L.ceil]]){const y=CEIL(d)+12*d,px=240*d
  for(let x=-2000*d*1.6;x<=2000*d*1.6;x+=2.6*px){const g=new PIXI.Graphics();g.rect(x-0.65*px,y-6*d,1.3*px,14*d).fill(0x3a3630);g.rect(x-0.6*px,y,1.2*px,8*d).fill(TUBE);lay.addChild(g)
   const gl=K.glow(lay,x,y+6,0.95*px,0xfff0c8,.5,0.3*px);K.glow(lay,x,y+0.9*px,1.6*px,0xffd9a0,.13,1.0*px);tubes.push({g,gl,bad:d===.78&&(ti++)===3})}}
 const ceilBand=K.paint(new PIXI.Container(),-3000,-2600,6000,2600+CEIL(.9),(c)=>ceiling(c,.9,-3000,3000,-2600),{res:.6});L.ceil.addChildAt(ceilBand,0)
 // ===== CAPE RACK (depth .93, anchors.rack): rolling rack with tower capes (ivory, silver trim), TOWER ORDER tags
 L.rack=stage.layer('laund_rack',.93);const RPX=240*.93,rack=new PIXI.Container();rack.position.set(1250,0);L.rack.addChild(rack);rack.visible=o.rack
 const rg=new PIXI.Graphics();rack.addChild(rg)
 rg.rect(-700,-1.75*RPX,1400,12).fill(0x9aa0aa);for(const s of [-1,1]){rg.rect(s*690-6,-1.75*RPX,12,1.75*RPX-30).fill(0x8a909c);rg.rect(s*690-60,-36,120,10).fill(0x6a707c);for(const k of [-1,1])rg.circle(s*690+k*50,-16,16).fill(0x1a1a1e)}
 const capes=[];for(let i=0;i<14;i++){const x=-640+i*98,c=new PIXI.Container();c.position.set(x,-1.75*RPX+6);c.scale.y=.9+.1*C.rand(i*5);rack.addChild(c);const g=new PIXI.Graphics();c.addChild(g)
  g.moveTo(-6,-8).quadraticCurveTo(0,-22,6,-8).stroke({width:3,color:0xb9bec6})
  g.poly([-44,4,44,4,54,1.0*RPX,0,1.05*RPX,-54,1.0*RPX]).fill(0xefe8da);g.poly([-44,4,-36,4,-46,1.0*RPX,-54,1.0*RPX]).fill(0xd8d0c0)
  g.moveTo(-54,1.0*RPX).lineTo(0,1.05*RPX).lineTo(54,1.0*RPX).stroke({width:5,color:0xb9bec6});g.moveTo(-44,6).lineTo(44,6).stroke({width:6,color:0xb9bec6})
  g.poly([-50,4,50,4,40,-6,-40,-6]).fill({color:0x000000,alpha:.08})
  // plastic sleeve sheen + tag
  for(const fx of [-24,-4,18])g.moveTo(fx,14).quadraticCurveTo(fx+6,.5*RPX,fx-2+(i%3)*3,.98*RPX).stroke({width:2,color:0xc8c0b0,alpha:.8})
  g.poly([-44,4,44,4,30,26,-30,26]).fill(0xb9bec6);g.poly([10,10,22,10,14,.9*RPX,4,.9*RPX]).fill({color:0xffffff,alpha:.18})
  const tag=new PIXI.Graphics();tag.rect(-14,0,28,40).fill(0xf6f2e4).stroke({width:1,color:0x8a8070});tag.rect(-10,6,20,4).fill(0x3f6b4a);tag.rect(-10,14,20,2).fill(0x6a6050);tag.rect(-10,20,14,2).fill(0x6a6050);tag.position.set(30,30);c.addChild(tag)
  capes.push({c,tag,seed:i*1.7})}
 const tagText=new PIXI.Text({text:'TOWER ORDER',style:{fontFamily:'sans-serif',fontWeight:'900',fontSize:26,fill:0x3f6b4a}});tagText.anchor.set(.5);tagText.position.set(0,-1.75*RPX-40);rack.addChild(tagText)
 const rackSign=new PIXI.Graphics();rackSign.roundRect(-130,-1.75*RPX-62,260,44,6).fill(0xf6f2e4).stroke({width:3,color:0x3f6b4a});rack.addChildAt(rackSign,rack.children.indexOf(tagText))
 // ===== ACTION FLOOR (1)
 L.floor=stage.layer('laund_floor',1)
 K.paint(L.floor,-3000,-30,6000,1500,(c)=>{c.fillStyle=K.lin(c,0,0,0,1400,'#726a5c','#544d42');c.fillRect(-3000,-30,6000,1500)
  for(let x=-3000;x<3000;x+=80)for(let y=0;y<1400;y+=40+y*.05)if(((x/80|0)+(y/40|0))%2)K.box(c,x,y,80,40+y*.05,'rgba(255,255,255,.07)')
  K.haze(c,-600,200,900,'#9fc0ff',.12,.25);for(let i=0;i<6;i++)K.haze(c,-2000+i*800,120,500,'#fff0c8',.12,.2)
  // lint, a sock, a dropped coin
  K.oval(c,420,300,40,12,'#e05a4a');K.oval(c,-1300,420,10,6,'#c8b070');K.oval(c,900,520,30,8,'rgba(255,255,255,.25)')
 },{res:.6})
 // ===== COUNTER (depth 1.04, anchors.counter): folding counter in front of the actor
 L.counter=stage.layer('laund_counter',1.04);const counter=new PIXI.Container();L.counter.addChild(counter);counter.visible=o.counter
 K.paint(counter,-620,-360,1240,460,(c)=>{const top=-.95*240*1.04
  K.box(c,-560,top+24,1120,-top-24,'#5a4636');for(let x=-560;x<560;x+=186.6){K.box(c,x+8,top+40,174,-top-60,'#6a5442');K.box(c,x+80,top+60,30,8,'#b0a080')}
  K.rrect(c,-600,top,1200,30,6,'#d8d0c0');K.box(c,-600,top+26,1200,6,'rgba(0,0,0,.3)');K.box(c,-600,top,1200,4,'rgba(255,255,255,.5)')
  // stacks of folded capes and a bell
  for(const [x,n] of [[-470,5],[-340,3],[430,4]]){for(let k=0;k<n;k++){K.rrect(c,x-60,top-14-k*16,120,15,4,'#efe8da');K.box(c,x-60,top-3-k*16,120,3,'#b9bec6')}}
  K.oval(c,260,top-4,26,10,'#b0a070');K.oval(c,260,top-20,18,18,'#d0c080')
 },{res:1})
 // ===== FOREGROUND EDGE (depth 1.4): hanging sign top-left, basket bottom-right
 L.fg=stage.layer('laund_fg',1.4)
 K.paint(L.fg,-2400,-1300,4800,1700,(c)=>{K.line(c,[[-1500,-1300],[-1500,-1000]],5,'#1a1816');K.rrect(c,-1700,-1000,400,120,10,'#1c1a18');c.fillStyle='rgba(255,220,160,.5)';c.font='bold 54px sans-serif';c.fillText('WASH · DRY',-1670,-925)
  K.poly(c,[[1500,60],[1900,60],[1860,400],[1540,400]],'#24222a');for(let k=0;k<6;k++)K.box(c,1540+k*60,90,18,280,'rgba(0,0,0,.4)')},{res:.4,blur:6})
 const dofs=[[L.out,0,3],[L.wall,0,3.5],[L.mid,0,3],[L.rack,0,1.5]].map(([l,b,p])=>K.dof(l,b,p))
 const anchors={rack:{container:rack,layer:L.rack,capes},counter:{container:counter,layer:L.counter,topY:-.95*240*1.04},
  tv:{container:tv,layer:L.mid,w:TW,h:TH,setTex(t){tvImg.texture=t;tvImg.visible=!!t}},window:{layer:L.wall,...WIN},fan,layers:L,
  framings:{wide:{x:0,y:-420,zoom:.62},medium:{x:-100,y:-330,zoom:1.05},close:{x:-100,y:-460,zoom:2.4}}}
 return{ground:0,anchors,layers:L,state,update(t){
  // cars outside: one every ~7 s each, alternating direction, headlight sweep inside on the wall
  let sw=0;cars.forEach((k,i)=>{const per=7.5,ph=((t+i*3.6)/per)%1,dir=i?-1:1,x=dir*C.mix(-1500,1500,ph);k.c.position.set(x,-10+i*30);k.c.scale.x=dir
   k.hl.alpha=.6;const near=1-abs(ph-.5)*2;sw=max(sw,near*near)})
  sweep.alpha=.22*sw;sweep.x=C.mix(-1600,1600,((t+0)/7.5)%1)
  // rain runs on the glass
  runs.clear();for(let i=0;i<40;i++){const per=1.5+C.rand(i)*2.5,ph=((t/per)+C.rand(i*3))%1,x=WIN.x0+10+C.rand(i*7)*(WIN.x1-WIN.x0-20),y0=WIN.y0+C.rand(i*5)*80,len=(WIN.y1-WIN.y0)*.8
   const y=y0+C.ease.in(ph)*len;runs.moveTo(x,y0).lineTo(x+sin(i)*3,y).stroke({width:1.2,color:0xcfe0ff,alpha:.22});runs.circle(x+sin(i)*3,y,2.6).fill({color:0xeef4ff,alpha:.55})}
  for(let i=0;i<60;i++){const x=WIN.x0+C.rand(i*11)*(WIN.x1-WIN.x0),y=WIN.y0+C.rand(i*13)*(WIN.y1-WIN.y0),fl=(t*1.3+C.rand(i))%1<.08;runs.circle(x,y,1.5).fill({color:0xeef4ff,alpha:fl?.8:.35})}
  outRain.clear();for(let i=0;i<120;i++){const x=-1800+C.rand(i*3)*3600,ph=(t*1.6+C.rand(i))%1,y=-1000+ph*1100;outRain.moveTo(x,y).lineTo(x-6,y+40).stroke({width:1.5,color:0xbcd0ff,alpha:.35})}
  outGlow.forEach((g,i)=>g.alpha=.5+.1*C.noise(t*2+i))
  // cat clock: eyes and tail tick side to side
  cat.clear();const sw2=sin(t*PI*2*.5);cat.moveTo(1000,-300).quadraticCurveTo(1000+sw2*20,-270,1000+sw2*28,-240).stroke({width:6,color:0x2a2c34})
  for(const s of [-1,1])cat.circle(1000+s*11+sw2*4,-342,5).fill(0x2a2c34)
  const hr=(t/60+.3)*PI*2,mn=t/10*PI*2;cat.moveTo(1000,-328).lineTo(1000+sin(hr)*12,-328-cos(hr)*12).stroke({width:3,color:0x2a2c34});cat.moveTo(1000,-328).lineTo(1000+sin(mn)*18,-328-cos(mn)*18).stroke({width:2,color:0x2a2c34})
  // drums
  for(const d of drums){d.s.rotation=t*d.sp+d.seed;d.s.y+=0}
  pressSteam.update(t)
  // fan
  blades.clear();const a0=t*5.2;for(let k=0;k<4;k++){const a=a0+k*PI/2,x=cos(a)*150,y=sin(a)*16;blades.moveTo(0,0).lineTo(x,y).stroke({width:16+10*abs(sin(a)),color:0x4a3e32})}
  // tubes: hum flicker + the bad one
  tubes.forEach((tb,i)=>{let f=.94+.06*C.noise(t*20+i);if(tb.bad){const n=C.noise(t*7.3),blink=(n>.35||((t*13)%1<.18&&n>0))?.15:1;f=C.mix(1,blink,state.flicker)}tb.g.alpha=f;tb.gl.alpha=.5*f})
  // capes sway (rack velocity could feed this; idle sway by default)
  capes.forEach(cp=>{cp.c.rotation=.03*sin(t*1.3+cp.seed)+.02*C.noise(t*.7+cp.seed);cp.tag.rotation=.15*sin(t*2.1+cp.seed)})
  // TV gala: stage, spotlights, three caped stickmen waving, camera flashes
  gala.clear();if(!o.tvTex&&state.tvOn>0){gala.rect(-TW/2,-TH/2,TW,TH).fill(0x1a2040);for(let k=0;k<3;k++){const a=sin(t*.8+k*2)*.4;gala.poly([-60+k*60,-TH/2,-50+k*60,-TH/2,-50+k*60+sin(a)*200,TH/2,-90+k*60+sin(a)*200,TH/2]).fill({color:0xbfd0ff,alpha:.15})}
   gala.rect(-TW/2,TH*.22,TW,TH*.3).fill(0x3a2a4a)
   for(let k=0;k<3;k++){const x=-60+k*60,y=TH*.22,wv=sin(t*6+k)*.5;gala.poly([x-12,y-50,x+12,y-50,x+18,y-4,x-18,y-4]).fill([0xefe8da,0xc84a3a,0x4a7ad0][k]);gala.circle(x,y-58,9).fill(0x100b12)
    gala.moveTo(x-6,y-46).lineTo(x-14,y-26).stroke({width:3,color:0x100b12});gala.moveTo(x+6,y-46).lineTo(x+14+sin(wv)*6,y-70).stroke({width:3,color:0x100b12})
    gala.moveTo(x-4,y-4).lineTo(x-5,y+12).stroke({width:3,color:0x100b12});gala.moveTo(x+4,y-4).lineTo(x+5,y+12).stroke({width:3,color:0x100b12})}
   for(let k=0;k<4;k++)if((t*3+k*.27)%1<.08)gala.circle(-TW/2+20+k*60,TH*.42,10).fill({color:0xffffff,alpha:.9})
   gala.rect(-TW/2,TH/2-18,TW,18).fill(0xc81f2c)}
  scrn.alpha=state.tvOn;tvGlow.alpha=(.2+.06*C.noise(t*6))*state.tvOn
  for(const f of dofs)f(state.dof?stage.cam:{zoom:1})}}}
})()
