// Set: plaza_night (villain_body c01, 41 shots). Night plaza in the rain, Court 2D look. Helper c1.
// Court.sets.plaza_night(stage, opts) -> {update(t), ground:0, anchors, layers, state}
// Layout (action plane x): tower block with the giant LED screen centred at x≈250 far back (depth .32),
// crowd stands left (x<-700) and right (x>1100) at depth .5, stage in front of the tower base (.62),
// cafés far left and the news van right (.8), three parked cars x -2700..-1600 (.92), action floor (1) with
// lampposts at x ±1500/±3300 and the fountain at x 2350. Clear action zone: x -1200..1200, y -600..0.
// Suggested framings: wide {x:0,y:-1350,zoom:.36}; medium {x:0,y:-330,zoom:1}; close {zoom 2.4..3.5}.
// opts: {rain:true (adds Court.fx.rain if loaded), fgCrowd:false (heads+phones over the bottom edge, s008),
//        dof:true (far layers blur more when zoomed in), crowd:1 (density)}
// state (scenes may set): state.lightning 0..1 (far sky flash), state.crowdMode 'live'|'frozen'|'duck',
//        state.screenOn 0..1 (all news screens brightness), state.time warp is the scene's job.
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max}=Math
const SODIUM=0xffb45a,COLD=0xe8f0ff,SLATE=0x1d2433
// ---------- the news picture (Vale WANTED), shared by every screen in the set
function newsFace(w=1536,h=845,res=1.25,variant=0){return K.tex(w,h,(c)=>{
 c.fillStyle=K.lin(c,0,0,0,h,'#0c1630','#14305a','#0b1a36');c.fillRect(0,0,w,h)
 // studio backdrop: city graphic + light beams
 for(let i=0;i<26;i++){const x=i*w/24-20,hh=h*(.25+.35*C.rand(i*3.1));K.box(c,x,h*.78-hh,w/30,hh,'rgba(70,110,170,.18)')}
 for(let i=0;i<5;i++){c.save();c.translate(w*.5,-40);c.rotate(-.6+i*.3);c.fillStyle=K.lin(c,0,0,0,h,'rgba(140,180,255,.12)','rgba(140,180,255,0)');c.fillRect(-30,0,60,h*1.2);c.restore()}
 // portrait card
 const px=w*.07,py=h*.2,pw=w*.42,ph=h*.58
 K.rrect(c,px-8,py-8,pw+16,ph+16,10,'#dfe6f2')
 c.save();c.beginPath();c.rect(px,py,pw,ph);c.clip()
 c.fillStyle=K.lin(c,0,py,0,py+ph,'#3d4a63','#1c2233');c.fillRect(px,py,pw,ph)
 K.haze(c,px+pw*.7,py+ph*.25,pw*.6,'#ffb45a',.35)
 const hx=px+pw*.5,hy=py+ph*.44,R=ph*.25
 // coat shoulders + high collar with wine lining
 K.poly(c,[[hx-pw*.48,py+ph],[hx-pw*.36,hy+R*1.25],[hx-R*.55,hy+R*.95],[hx,hy+R*1.6],[hx+R*.55,hy+R*.95],[hx+pw*.36,hy+R*1.25],[hx+pw*.48,py+ph]],'#1a1a1f')
 K.poly(c,[[hx-R*.62,hy+R*.82],[hx-R*.2,hy+R*1.7],[hx-R*.05,py+ph],[hx-R*.42,py+ph]],'#5a1a2a')
 K.poly(c,[[hx+R*.62,hy+R*.82],[hx+R*.2,hy+R*1.7],[hx+R*.05,py+ph],[hx+R*.42,py+ph]],'#5a1a2a')
 K.poly(c,[[hx-R*.72,hy+R*.7],[hx-R*.3,hy+R*1.95],[hx-R*.18,py+ph],[hx-R*.66,py+ph],[hx-pw*.3,hy+R*1.3]],'#2b2b33')
 K.poly(c,[[hx+R*.72,hy+R*.7],[hx+R*.3,hy+R*1.95],[hx+R*.18,py+ph],[hx+R*.66,py+ph],[hx+pw*.3,hy+R*1.3]],'#2b2b33')
 K.line(c,[[hx+pw*.36,hy+R*1.25],[hx+pw*.48,py+ph]],5,'rgba(255,201,147,.6)')
 // head: black, warm rim, swept hair, sharp light eyes
 K.oval(c,hx+5,hy-3,R+3,R+3,'#ffc993');K.oval(c,hx,hy,R,R,'#100b12')
 K.poly(c,[[hx-R*.95,hy-R*.2],[hx-R*.7,hy-R*1.05],[hx+R*.2,hy-R*1.25],[hx+R*1.05,hy-R*.55],[hx+R*.55,hy-R*.62],[hx+R*.15,hy-R*.35],[hx-R*.3,hy-R*.62]],'#1d1a22')
 K.line(c,[[hx-R*.55,hy-R*.92],[hx+R*.25,hy-R*1.12],[hx+R*.9,hy-R*.6]],4,'rgba(255,201,147,.45)')
 K.line(c,[[hx+R*.55,hy-R*.6],[hx+R*.75,hy-R*.1]],6,'#1d1a22')
 for(const s of [-1,1]){const ex=hx+s*R*.36,ey=hy-R*.02
  K.poly(c,[[ex-R*.24,ey+R*.04],[ex,ey-R*.1],[ex+R*.24,ey-R*.02],[ex,ey+R*.08]],'#f2efe6')
  K.oval(c,ex+R*.03,ey,R*.07,R*.07,'#6f8f7c');K.oval(c,ex+R*.03,ey,R*.03,R*.03,'#100b12')
  K.line(c,[[ex-R*.28,ey-R*.2],[ex+R*.24,ey-R*.14+s*R*.03]],5,'#f2efe6')}
 K.line(c,[[hx-R*.22,hy+R*.48],[hx+R*.05,hy+R*.52],[hx+R*.26,hy+R*.42]],4,'#f2efe6')
 c.restore()
 K.box(c,px,py+ph-34,pw,34,'rgba(10,14,24,.8)');c.fillStyle='#9fb4d8';c.font='bold 22px sans-serif';c.fillText('FILE  No. 0417-V',px+14,py+ph-10)
 // WANTED banner
 c.save();c.translate(w*.54,h*.2);c.rotate(-.035)
 K.box(c,0,0,w*.43,h*.2,'#c81f2c');K.box(c,0,h*.2-10,w*.43,10,'#8e121c');K.box(c,0,0,w*.43,6,'#ff5a5a')
 c.fillStyle='#fff3ef';c.font=`900 ${h*.15}px Impact, Arial Black, sans-serif`;c.textBaseline='middle';c.fillText('WANTED',w*.025,h*.105);c.restore()
 c.fillStyle='#e8f0ff';c.font=`900 ${h*.085}px Arial Black, sans-serif`;c.fillText('DORIAN VALE',w*.54,h*.53)
 c.fillStyle='#ffb0b0';c.font=`bold ${h*.042}px sans-serif`;c.fillText(variant?'MOST DANGEROUS MAN ALIVE':'GRAVITY-CLASS VILLAIN · DO NOT APPROACH',w*.54,h*.6)
 K.box(c,w*.54,h*.64,w*.4,3,'#c81f2c')
 c.fillStyle='#9fb4d8';c.font=`bold ${h*.035}px sans-serif`;c.fillText('REWARD  ✦  CALL THE TOWER',w*.54,h*.7)
 // live bug + channel
 K.rrect(c,w*.03,h*.045,w*.085,h*.075,6,'#c81f2c');c.fillStyle='#fff';c.font=`900 ${h*.05}px sans-serif`;c.fillText('LIVE',w*.043,h*.1)
 K.rrect(c,w*.125,h*.045,w*.09,h*.075,6,'#e8f0ff');c.fillStyle='#14305a';c.fillText('CN7',w*.138,h*.1)
 // lower third bar (ticker lives on top, animated)
 K.box(c,0,h*.86,w,h*.14,'#0a0f1e');K.box(c,0,h*.86,w*.16,h*.14,'#c81f2c');c.fillStyle='#fff';c.font=`900 ${h*.05}px sans-serif`;c.fillText('BREAKING',w*.015,h*.945)
},res)}
function tickerTex(h){return K.tex(3600,h,(c,w)=>{c.fillStyle='#e8f0ff';c.font=`bold ${h*.5}px sans-serif`;c.textBaseline='middle'
 c.fillText('PLAZA STANDOFF LIVE  ●  TOWER HERO ALDEN ENGAGES DORIAN VALE  ●  50,000 WATCH IN THE RAIN  ●  STAY BEHIND THE BARRIERS  ●  ',10,h*.55)})}
// ---------- LED screen object: Container + steel frame + face + ticker + pixel grid + cracks
function ledScreen(w,h,face,{seed=3,frame=true}={}){
 const box=new PIXI.Container(),C2=new PIXI.Container();box.addChild(C2)
 const spill=K.glow(C2,0,0,w*.95,COLD,.32,h*1.05);const spill2=K.glow(C2,0,h*.4,w*.7,0x7fa6ff,.18,h*.6)
 const g=new PIXI.Graphics();C2.addChild(g)
 if(frame){const f=w*.035
  g.rect(-w/2-f,-h/2-f,w+2*f,h+2*f).fill(0x22252d).stroke({width:4,color:0x0c0d12})
  g.rect(-w/2-f,-h/2-f,w+2*f,f*.35).fill(0x4a505c)
  for(let i=0;i<=8;i++){const x=-w/2-f+i*(w+2*f)/8;g.rect(x-f*.22,-h/2-f,f*.44,h+2*f).fill({color:0x2e323b});g.circle(x,-h/2-f*.5,f*.16).fill(0x8a909c);g.circle(x,h/2+f*.5,f*.16).fill(0x8a909c)}
  // diagonal braces on the back show at the edges
  g.rect(-w/2-f,h/2+f*.2,w+2*f,f*.8).fill(0x1a1c22)}
 const fs=new PIXI.Sprite(face);fs.anchor.set(.5);fs.width=w;fs.height=h;C2.addChild(fs)
 const tk=new PIXI.TilingSprite({texture:tickerTex(h*.14),width:w*.84,height:h*.14});tk.position.set(-w/2+w*.16,h/2-h*.14);C2.addChild(tk)
 // LED pixel grid + scan band
 const gt=K.tex(8,8,(c)=>{c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,6,8,2);c.fillRect(6,0,2,8);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(0,0,3,3)})
 const grid=new PIXI.TilingSprite({texture:gt,width:w,height:h});grid.position.set(-w/2,-h/2);grid.tileScale.set(max(.6,w/1536*1.2));C2.addChild(grid)
 const scan=K.glow(C2,0,0,w*.6,0xbfd4ff,.12,h*.05);const live=K.glow(C2,-w/2+w*.045,-h/2+h*.08,h*.05,0xff3030,.9)
 const glare=new PIXI.Graphics();glare.poly([-w/2,-h/2,-w/2+w*.35,-h/2,-w/2+w*.12,h/2,-w/2,h/2]).fill({color:0xffffff,alpha:.05});C2.addChild(glare)
 const dead=new PIXI.Graphics(),cr=new PIXI.Graphics();C2.addChild(dead);C2.addChild(cr)
 let net=null,netKey=''
 function makeNet(x,y){const r=K.rng(seed*97+Math.round(x*7+y*13)),segs=[],R=Math.hypot(w,h)*.62
  const arms=11
  for(let a=0;a<arms;a++){let ang=a/arms*PI*2+r()*.5,px=x,py=y,d=0
   while(d<R){const step=40+r()*70;ang+=(r()-.5)*.55;const nx=px+cos(ang)*step,ny=py+sin(ang)*step;segs.push([px,py,nx,ny,d,d+step,2.6]);d+=step;px=nx;py=ny
    if(r()<.3){let bx=px,by=py,ba=ang+(r()<.5?-1:1)*(.5+r()*.7),bd=d;for(let k=0;k<3;k++){const s2=30+r()*50,ex=bx+cos(ba)*s2,ey=by+sin(ba)*s2;segs.push([bx,by,ex,ey,bd,bd+s2,1.4]);bd+=s2;bx=ex;by=ey;ba+=(r()-.5)*.6}}
    if(abs(px)>w/2||abs(py)>h/2)break}}
  for(const rr of [70,150,260,400]){const n=Math.round(rr/12);for(let i=0;i<n;i++){if(r()<.35)continue;const a0=i/n*PI*2,a1=(i+1)/n*PI*2,j=1+(r()-.5)*.25
   segs.push([x+cos(a0)*rr*j,y+sin(a0)*rr*j,x+cos(a1)*rr,y+sin(a1)*rr,rr,rr+20,1.2])}}
  return{segs,R,x,y}}
 const api={container:box,inner:C2,w,h,spill,
  setFace(tex){fs.texture=tex},
  // k 0..1 grows the crack web from local point (x,y) (screen-local px, origin = centre). k=0 clears.
  setCrack(k,x=0,y=0){cr.clear();dead.clear();if(k<=0)return
   const key=x.toFixed(0)+','+y.toFixed(0);if(key!==netKey){net=makeNet(x,y);netKey=key}
   const lim=C.ease.out(C.clamp(k))*net.R
   dead.circle(x,y,18+lim*.08).fill({color:0x000000,alpha:.85})
   for(let i=0;i<5;i++){const a=i*1.3+.4,rr=lim*(.12+.05*i);dead.poly([x,y,x+cos(a)*rr,y+sin(a)*rr,x+cos(a+.35)*rr*.8,y+sin(a+.35)*rr*.8]).fill({color:0x05070c,alpha:.55})}
   for(const [x0,y0,x1,y1,d0,d1,wd] of net.segs){if(d0>lim)continue;const u=C.clamp((lim-d0)/(d1-d0)),ex=x0+(x1-x0)*u,ey=y0+(y1-y0)*u
    const cx=C.clamp(ex,-w/2,w/2),cy=C.clamp(ey,-h/2,h/2)
    cr.moveTo(x0,y0).lineTo(cx,cy).stroke({width:wd*2.4,color:0x05070c,alpha:.8})
    cr.moveTo(x0,y0).lineTo(cx,cy).stroke({width:wd*.8,color:0xf4f8ff,alpha:.95})}
   cr.circle(x,y,6).fill(0xffffff)},
  _on:1,setOn(k){this._on=k;fs.alpha=k;tk.alpha=k;spill.alpha=.32*k;spill2.alpha=.18*k;scan.visible=k>.5},
  update(t){tk.tilePosition.x=-((t*150)%3600);const ph=(t*.35)%1;scan.y=-h/2+ph*h;scan.alpha=.12*sin(PI*ph)*api._on
   live.alpha=(sin(t*5)>0?.95:.25)*api._on;fs.tint=K.mixc(0xffffff,0xd8e2ff,.5+.5*C.noise(t*7));grid.tilePosition.y=(t*2)%8}}
 return api}
// ---------- drones
function drone(parent,sc=1){const c=new PIXI.Container(),g=new PIXI.Graphics();c.addChild(g)
 g.roundRect(-34,-10,68,20,8).fill(0x2a2d36).stroke({width:2.5,color:0x0d0e12});g.rect(-24,-12,48,4).fill(0x4d5260)
 for(const s of [-1,1]){g.moveTo(s*20,-4).lineTo(s*58,-14).stroke({width:5,color:0x16171c});g.rect(s*58-3,-22,6,10).fill(0x16171c)}
 g.roundRect(-10,8,20,14,5).fill(0x0e0f14);g.circle(0,16,5).fill(0x34506e)
 const rot=[-1,1].map(s=>{const r=new PIXI.Graphics();r.ellipse(0,0,30,3.5).fill({color:0xc0c8d8,alpha:.35});r.position.set(s*58,-23);c.addChild(r);return r})
 const red=K.glow(c,0,-14,26,0xff2a2a,.9),redDot=new PIXI.Graphics().circle(0,-14,4).fill(0xff5050);c.addChild(redDot)
 const spot=K.glow(c,0,40,70,0xdfe8ff,.25,110)
 c.scale.set(sc);parent.addChild(c)
 return{c,update(t,x,y,seed){c.position.set(x,y);c.rotation=.06*C.noise(t*.8+seed);rot.forEach((r,i)=>r.scale.x=.6+.4*abs(sin(t*60+i)));const b=(t*1.3+seed)%1<.18;red.alpha=b?1:.25;redDot.alpha=b?1:.4}}}
// ---------- car (parked; liftable anchor)
function car(parent,x,col,seed,d){const c=new PIXI.Container();c.position.set(x,0);parent.addChild(c)
 const s=d,L=4.4*240*s,H=1.45*240*s
 const art=K.paint(c,-L/2-30,-H-40,L+60,H+60,(g)=>{
  K.oval(g,0,-2,L*.55,10*s,'rgba(5,6,10,.7)')
  K.poly(g,[[-L/2,-H*.32],[-L/2+L*.02,-H*.55],[-L*.27,-H*.6],[-L*.15,-H],[L*.2,-H],[L*.33,-H*.6],[L/2-L*.02,-H*.52],[L/2,-H*.3],[L/2,-H*.12],[-L/2,-H*.12]],col)
  K.poly(g,[[-L*.13,-H*.93],[L*.18,-H*.93],[L*.29,-H*.62],[-L*.24,-H*.62]],'#1a2232')
  K.line(g,[[L*.03,-H*.93],[L*.03,-H*.62]],6*s,col)
  K.poly(g,[[-L*.1,-H*.9],[-L*.02,-H*.9],[-L*.12,-H*.65],[-L*.2,-H*.65]],'rgba(232,240,255,.25)')
  K.line(g,[[-L/2+10,-H*.56],[L*.33,-H*.6],[L/2-4,-H*.5]],3*s,'rgba(255,190,120,.55)')
  K.line(g,[[-L*.15,-H],[L*.2,-H]],4*s,'rgba(232,240,255,.35)')
  K.box(g,-L/2,-H*.3,L,H*.06,'rgba(0,0,0,.3)')
  for(const w of [-L*.3,L*.3]){K.oval(g,w,-H*.12,H*.22,H*.22,'#0d0d12');K.oval(g,w,-H*.12,H*.11,H*.11,'#5a5f6c');K.oval(g,w,-H*.12,H*.04,H*.04,'#202228')}
  K.box(g,L/2-14*s,-H*.45,12*s,10*s,'#ffe9c2');K.box(g,-L/2+2,-H*.45,10*s,10*s,'#b8242c')
 },{res:.8})
 // wet reflection under the car
 const refl=new PIXI.Graphics();refl.rect(-L/2,0,L,H*.35).fill({color:K.mixc(C.hex(col),0x0a0d14,.6),alpha:.35});c.addChildAt(refl,0)
 return c}
// ---------- the set
C.sets.plaza_night=(stage,opts={})=>{
 const o=Object.assign({rain:true,fgCrowd:false,dof:true,crowd:1},opts)
 const state={lightning:0,crowdMode:'live',screenOn:1,dof:1}
 const L={},movers=[],dofs=[]
 const face=newsFace(1536,845,1.25,0),face2=newsFace(1536,845,.6,1)
 // ===== SKY (depth 0): fixed to the frame
 L.sky=stage.layer('plaza_sky',0)
 K.paint(L.sky,-960,-540,1920,1080,(c)=>{
  c.fillStyle=K.lin(c,0,-540,0,540,[0,'#0a0e1a'],[.35,'#151c2c'],[.62,'#2a2c3e'],[.8,'#4c3a44'],[1,'#6a4a44']);c.fillRect(-960,-540,1920,1080)
  K.haze(c,-300,420,900,'#ffb45a',.22,.45);K.haze(c,420,360,700,'#9fb4ff',.14,.5)
  const r=K.rng(5);for(let i=0;i<40;i++){const x=-960+r()*1920,y=-540+r()*600,w=200+r()*500;K.oval(c,x,y,w,16+r()*40,`rgba(${60+r()*40|0},${60+r()*30|0},${80+r()*30|0},${.15+r()*.2})`)}
 },{res:.5,blur:6})
 const clouds=[];for(let i=0;i<9;i++){const tx=K.tex(700,180,(c)=>{const r=K.rng(i+40);for(let k=0;k<14;k++){const x=80+r()*540,y=70+r()*60,a=60+r()*120;K.oval(c,x,y,a,a*.4,`rgba(70,66,86,.32)`);K.oval(c,x,y+a*.28,a*.8,a*.18,'rgba(160,110,90,.14)')}},.5)
  const s=K.sprite(L.sky,tx,0,0);s.filters=[new PIXI.BlurFilter({strength:6})];clouds.push(s)}
 const flash=new PIXI.Graphics().rect(-960,-540,1920,1080).fill({color:0xcfd8ff});flash.alpha=0;flash.blendMode='add';L.sky.addChild(flash)
 // ===== FAR SKYLINE (depth .05 and .1): blurred city, lit windows, red aviation lights, searchlights
 const skyline=(name,d,seed,cols,blur,fog)=>{const l=stage.layer(name,d),px=240*d
  K.paint(l,-2600,-1600,5200,2200,(c)=>{const r=K.rng(seed);let x=-2600
   while(x<2600){const bw=(14+r()*30)*px,bh=(18+r()*70)*px*(r()<.12?1.8:1),col=cols[Math.floor(r()*cols.length)]
    c.fillStyle=K.lin(c,0,-bh,0,0,col,K.css(K.mixc(col,fog,.5)));c.fillRect(x,-bh,bw,bh+600)
    if(r()<.3){K.box(c,x+bw*.3,-bh-6*px,bw*.4,6*px,col)}
    if(r()<.25)K.line(c,[[x+bw*.5,-bh],[x+bw*.5,-bh-12*px]],2,col)
    K.windows(c,x+bw*.08,-bh+3*px,bw*.84,bh-4*px,Math.max(2,Math.round(bw/(3.2*px))),Math.max(3,Math.round(bh/(3.4*px))),{seed:seed*31+x|0,lit:.32,gx:.5,gy:.55,dark:K.css(K.mixc(col,0x000000,.25)),warm:'#f7b877',cold:'#a9c2ee'})
    x+=bw+r()*4*px}
   c.fillStyle=K.lin(c,0,-500,0,200,K.css(fog,0),K.css(fog,.55));c.fillRect(-2600,-500,5200,1100)},{res:.5,blur})
  return l}
 L.far=skyline('plaza_far',.05,11,[0x2a3044,0x303650,0x262a3c],2.5,0x4a3c4a)
 // hero tower spire far away (ivory, silver, laurel) — continuity with the laundromat window
 K.paint(L.far,-1700,-1500,400,1500,(c)=>{const x=-1500
  c.fillStyle=K.lin(c,x-40,0,x+40,0,'#b9bec6','#efe8da','#9aa0aa');K.poly(c,[[x-60,0],[x-34,-900],[x,-1380],[x+34,-900],[x+60,0]],c.fillStyle)
  K.line(c,[[x-34,-900],[x+34,-900]],6,'#3f6b4a');K.line(c,[[x-46,-600],[x+46,-600]],6,'#3f6b4a')
  K.haze(c,x,-1100,260,'#e8f0ff',.35)},{res:.5,blur:2})
 const aviation=[];for(let i=0;i<9;i++){aviation.push(K.glow(L.far,-2400+i*560+C.rand(i)*200,-(20+C.rand(i+3)*60)*12,14,0xff3030,.9))}
 const beams=[];for(let i=0;i<3;i++){const b=new PIXI.Graphics();b.poly([-18,0,18,0,140,-2200,-140,-2200]).fill({color:0xbfd0ff,alpha:.06});b.blendMode='add';b.position.set(-1400+i*1400,0);L.far.addChild(b);beams.push(b)}
 L.far2=skyline('plaza_far2',.1,23,[0x222838,0x2a2f44,0x1f2433,0x30293a],1.6,0x3e3444)
 // ===== BUILDINGS round the plaza (depth .2): facades, second giant screen (s024), rooftop signs
 L.bld=stage.layer('plaza_buildings',.2);{const l=L.bld,px=48
  K.paint(l,-3200,-2600,6400,3200,(c)=>{const r=K.rng(77)
   const blds=[[-3200,-1250,34,'#262c3d'],[-1250,-850,52,'#2c3346'],[-850,-500,28,'#232838'],[1350,2000,46,'#293044'],[2000,3200,38,'#232a3a']]
   for(const [x0,x1,hm,col] of blds){const h=hm*px
    c.fillStyle=K.lin(c,0,-h,0,0,col,K.css(K.mixc(col,0x4a3c4a,.55)));c.fillRect(x0,-h,x1-x0,h+700)
    K.box(c,x0,-h,x1-x0,8,'rgba(255,200,150,.18)');K.box(c,x1-10,-h,10,h,'rgba(0,0,0,.25)')
    K.windows(c,x0+20,-h+40,x1-x0-40,h-80,Math.round((x1-x0)/70),Math.round(h/86),{seed:x0,lit:.4,gx:.42,gy:.5,frame:'rgba(10,12,20,.6)'})
    // rooftop clutter
    for(let k=0;k<3;k++){const rx=x0+40+r()*(x1-x0-140);K.box(c,rx,-h-40-r()*50,60+r()*60,100,'#1c2130')}}
   // left building: second giant screen frame (12x7 m) — face sprite added on top
   K.box(c,-1140-14,-36*px-14,12*px+28,7*px+28,'#14161c');K.box(c,-1140,-36*px+7*px+14,12*px,30,'#0e1016')
   // neon rooftop sign right
   K.rrect(c,2150,-38*px-120,520,90,10,'#16121c','#ff7a9a',4);c.fillStyle='#ffb3c4';c.font='bold 58px sans-serif';c.fillText('HOTEL ORLA',2190,-38*px-55)
   c.fillStyle=K.lin(c,0,-400,0,300,'rgba(60,50,66,0)','rgba(60,50,66,.6)');c.fillRect(-3200,-400,6400,1000)
  },{res:.55,blur:1.2})
  const s2=ledScreen(12*px,7*px,face2,{seed:9,frame:false});s2.container.position.set(-1140+6*px,-36*px+3.5*px);l.addChild(s2.container);movers.push(t=>s2.update(t));L.screen2=s2
  const neon=K.glow(l,2410,-38*px-75,420,0xff7a9a,.25,120);movers.push(t=>{neon.alpha=.22+.06*sin(t*9)*(C.noise(t*3)>.7?0:1)})}
 // ===== TOWER BLOCK with the giant LED screen (depth .32)
 L.tower=stage.layer('plaza_tower',.32);const TPX=240*.32,TX=250,TW=30*TPX,TH=38*TPX
 const SW=20*TPX,SH=11*TPX,SY=-(5+5.5)*TPX // screen centre: bottom 5 m, top 16 m
 K.paint(L.tower,TX-TW/2-200,-TH-500,TW+400,TH+1100,(c)=>{const x0=TX-TW/2,x1=TX+TW/2
  c.fillStyle=K.lin(c,0,-TH,0,0,'#2b3245','#343c52','#2c2f40');c.fillRect(x0,-TH,TW,TH+600)
  // vertical fins + floor slabs
  for(let i=0;i<=15;i++){const x=x0+i*TW/15;K.box(c,x-5,-TH,10,TH+600,'#232838');K.box(c,x-5,-TH,3,TH+600,'rgba(255,200,150,.10)')}
  K.windows(c,x0+12,-TH+60,TW-24,TH-140,30,34,{seed:3,lit:.38,gx:.3,gy:.42,dark:'#1a2030',frame:'rgba(8,10,16,.5)'})
  // cold light spill on the facade around the screen
  K.haze(c,TX,SY,SW*.9,'#cfe0ff',.35,.75)
  // mount rails and bolt plates (stay on the wall when the screen is torn off)
  K.box(c,TX-SW/2-40,SY-SH/2-50,SW+80,SH+100,'#1c2030')
  for(let i=0;i<=6;i++){const x=TX-SW/2+i*SW/6;K.box(c,x-9,SY-SH/2-50,18,SH+100,'#3a3f4c');for(const y of [SY-SH/2-30,SY,SY+SH/2+30])K.oval(c,x,y,7,7,'#8a909c')}
  // roof: parapet, antennae, water tank, a laurel banner
  K.box(c,x0-10,-TH-30,TW+20,30,'#1a1e2a');K.box(c,x0+120,-TH-180,260,150,'#1e2230');K.oval(c,x0+250,-TH-180,130,26,'#262b3a')
  K.line(c,[[x1-300,-TH-30],[x1-300,-TH-420]],6,'#1a1e2a');K.line(c,[[x1-220,-TH-30],[x1-220,-TH-300]],4,'#1a1e2a')
  K.line(c,[[x1-340,-TH-300],[x1-260,-TH-300]],4,'#1a1e2a')
  // ground floor: lobby glow
  K.box(c,x0+60,-4*TPX,TW-120,4*TPX,'#3a3644');K.windows(c,x0+60,-4*TPX+10,TW-120,4*TPX-10,16,1,{seed:8,lit:.9,gx:.12,gy:.1,warm:'#ffcf96'})
  c.fillStyle=K.lin(c,0,-500,0,200,'rgba(70,58,72,0)','rgba(70,58,72,.65)');c.fillRect(x0,-500,TW,700)
 },{res:.6,blur:.6})
 const scr=ledScreen(SW,SH,face,{seed:4});scr.container.position.set(TX,SY);L.tower.addChild(scr.container)
 // torn-off state: broken bolts + dangling cables + dark wall patch (hidden until setTorn)
 const torn=new PIXI.Graphics();L.tower.addChildAt(torn,L.tower.children.indexOf(scr.container))
 torn.rect(TX-SW/2,SY-SH/2,SW,SH).fill({color:0x0c0e14,alpha:.9})
 for(let i=0;i<14;i++){const x=TX-SW/2+C.rand(i)*SW,y0=SY-SH/2+C.rand(i+9)*SH*.3,len=60+C.rand(i+4)*200;torn.moveTo(x,y0).bezierCurveTo(x+10,y0+len*.4,x-14,y0+len*.7,x+6,y0+len).stroke({width:3,color:[0x111111,0x6a2020,0x2a3a6a][i%3]})}
 for(let i=0;i<=6;i++)for(const y of [SY-SH/2-30,SY,SY+SH/2+30]){const x=TX-SW/2+i*SW/6;torn.poly([x-8,y-8,x+9,y-4,x+3,y+10]).fill(0xb8bec8)}
 torn.visible=false
 const winFlick=[];for(let i=0;i<10;i++){const x=TX-TW/2+40+C.rand(i*3)*(TW-80),y=-TH+120+C.rand(i*5)*(TH-600);if(abs(x-TX)<SW/2+60&&abs(y-SY)<SH/2+60)continue;const g=new PIXI.Graphics().rect(-14,-16,28,32).fill(0xffcf96);g.position.set(x,y);L.tower.addChild(g);winFlick.push(g)}
 const towerRed=[K.glow(L.tower,TX+TW/2-300,-TH-420,30,0xff3030,1),K.glow(L.tower,TX-TW/2+40,-TH-40,22,0xff3030,1)]
 const towerFlag=K.flag(L.tower,TX-TW/2+500,-TH-330,180,110,{poleH:300,seed:2});movers.push(t=>towerFlag.update(t))
 // ===== CROWD STANDS (depth .5)
 L.stands=stage.layer('plaza_stands',.5);const SPX=120,crowd=[]
 const signFn=(c,x,y)=>{K.rrect(c,x-34,y-26,68,46,4,'#efe8da','#b9bec6',3);K.line(c,[[x-18,y+6],[x,y-12],[x+18,y+6]],4,'#3f6b4a');K.oval(c,x-10,y-2,6,3,'#3f6b4a');K.oval(c,x+10,y-2,6,3,'#3f6b4a')}
 const stand=(x0,x1,side)=>{const rows=6,rise=.95*SPX,deep=.25
  K.paint(L.stands,x0-60,-rows*rise-760,x1-x0+120,rows*rise+1500,(c)=>{
   // roof canopy + supports
   const top=-rows*rise-480
   c.fillStyle=K.lin(c,0,top,0,top+70,'#2c3142','#161a24');K.poly(c,[[x0-60,top+40],[x1+60,top+40],[x1+60,top+90],[x0-60,top+110]],c.fillStyle)
   for(let x=x0;x<=x1;x+=520){K.box(c,x-10,top+90,20,rows*rise+480,'#1a1e2a');K.box(c,x-10,top+90,5,rows*rise+480,'rgba(255,180,90,.18)')}
   // tiers
   for(let i=rows;i>=0;i--){const y=-i*rise,sh=K.mixc(0x2c3042,0x3c3a48,i/rows)
    K.box(c,x0,y-rise,x1-x0,rise,K.css(sh));K.box(c,x0,y-rise,x1-x0,6,'rgba(255,190,120,.22)');K.box(c,x0,y-12,x1-x0,12,'rgba(0,0,0,.35)')}
   // front wall with banners (laurel green with ivory laurel: Alden's own)
   K.box(c,x0-20,-110,x1-x0+40,110,'#1b1f2b');K.box(c,x0-20,-110,x1-x0+40,5,'rgba(255,190,120,.35)')
   for(let x=x0+140;x<x1-200;x+=520){K.box(c,x,-104,260,96,'#3f6b4a');K.box(c,x,-104,260,8,'#b9bec6');K.line(c,[[x+80,-44],[x+130,-80],[x+180,-44]],5,'#efe8da');K.oval(c,x+105,-60,14,6,'#efe8da');K.oval(c,x+155,-60,14,6,'#efe8da')}
   // railing
   for(let x=x0;x<=x1;x+=60)K.line(c,[[x,-110],[x,-170]],3,'#5a6070');K.line(c,[[x0,-170],[x1,-170]],5,'#6a7080')
   c.fillStyle=K.lin(c,0,0,0,600,'#1d2230','#171a24');c.fillRect(x0-60,0,x1-x0+120,700)
  },{res:.55,blur:1})
  // floodlight banks on the roof
  for(let x=x0+200;x<x1-100;x+=640){K.glow(L.stands,x,-rows*rise-430,120,COLD,.55,60);K.glow(L.stands,x,-rows*rise-430,30,0xffffff,.9)}
  // crowd sprites, back rows first
  const r=K.rng(side*13+5),n0=Math.round((x1-x0)/34*o.crowd)
  for(let i=rows-1;i>=0;i--){const y=-i*rise-rise*.25,dark=K.mixc(0x8890a8,0xd8d0d0,1-i/rows)
   for(let k=0;k<n0;k++){if(r()<.08)continue;const x=x0+30+(k+r()*.7)*(x1-x0-60)/n0,ci=Math.floor(r()*8),sgn=i>=3&&r()<.12
    const sp=new PIXI.Sprite(K.crowdTex('idle',ci));sp.anchor.set(.5,K.FEET);sp.scale.set(420*.5/228*(.95+r()*.12));sp.position.set(x,y);sp.tint=dark;L.stands.addChild(sp)
    const ph=new PIXI.Sprite(K.glowTex());ph.anchor.set(.5);ph.width=ph.height=26;ph.tint=0xcfe0ff;ph.blendMode='add';ph.visible=false;L.stands.addChild(ph)
    crowd.push({sp,ph,x,y,ci,seed:r()*100,sgn,mood:r(),sc:sp.scale.x})}}}
 stand(-3500,-760,1);stand(1150,3900,2)
 const crowdPose=(p,t)=>{if(state.crowdMode==='frozen')t=state.frozenAt??t
  const slot=Math.floor(t/(1.6+p.mood*2.4)+p.seed),r=C.rand(slot*3.7+p.seed)
  let pose=p.sgn?(r<.6?'sign':'cheer'):r<.3?'idle':r<.5?'cheer':r<.68?'phone':r<.82?'point':r<.92?'clap':'arms'
  if(state.crowdMode==='duck')pose=C.rand(p.seed)<.7?'duck':'arms'
  return pose}
 movers.push(t=>{for(const p of crowd){const pose=crowdPose(p,t),tf=state.crowdMode==='frozen'?(state.frozenAt??t):t
  p.sp.texture=K.crowdTex(pose,p.ci,pose==='sign'?signFn:null)
  const bob=pose==='cheer'||pose==='sign'?abs(sin(tf*6+p.seed))*7:pose==='clap'?abs(sin(tf*9+p.seed))*2:sin(tf*1.5+p.seed)*1.5
  p.sp.position.set(p.x+C.noise(tf*.4+p.seed)*3,p.y-bob);p.sp.scale.x=p.sc*(C.rand(p.seed*3)<.5?-1:1)
  p.ph.visible=pose==='phone';if(p.ph.visible){p.ph.position.set(p.x+p.sp.scale.x*24,p.y-p.sc*215);p.ph.alpha=.7+.3*C.noise(tf*3+p.seed)}}})
 // side screens on the stands' roofs (side_screens_playing)
 for(const [x,y] of [[-2100,-6*.95*SPX-620],[2500,-6*.95*SPX-620]]){const s=ledScreen(560,308,face2,{seed:x});s.container.position.set(x,y);L.stands.addChild(s.container);movers.push(t=>s.update(t+x))}
 // ===== DRONES (depth .58) with red recording lights
 L.drones=stage.layer('plaza_drones',.58);const drones=[0,1,2,3].map(i=>drone(L.drones,.8+.25*(i%2)))
 const dronePath=i=>t=>[[-350,-640],[700,-900],[1650,-620],[-1500,-760]][i].map((v,k)=>v+C.noise(t*.25+i*7+k*3)*(k?90:260))
 // ===== STAGE in front of the tower base (depth .62)
 L.stage=stage.layer('plaza_stage',.62);{const l=L.stage,px=240*.62,y0=-1.4*px
  K.paint(l,-900,-8*px,2300,8*px+800,(c)=>{
   K.box(c,-700,y0,1800,-y0,'#202433');K.box(c,-700,y0,1800,8,'#b9bec6');K.box(c,-700,y0+8,1800,10,'#0e1018')
   for(let x=-660;x<1100;x+=90)K.box(c,x,y0+30,50,-y0-40,'rgba(255,255,255,.04)')
   // steps
   for(let i=0;i<4;i++)K.box(c,100+i*20,y0+i*(-y0/4),600-i*40,-y0/4,K.css(K.mixc(0x2a2e3c,0x3a3844,i/4)))
   // truss towers
   for(const x of [-700,1100]){for(let y=y0;y>-7.5*px;y-=40){K.line(c,[[x-22,y],[x+22,y-40]],3,'#5a6070');K.line(c,[[x+22,y],[x-22,y-40]],3,'#5a6070')}K.line(c,[[x-22,y0],[x-22,-7.5*px]],5,'#6a7080');K.line(c,[[x+22,y0],[x+22,-7.5*px]],5,'#6a7080')}
   // crossbar with a light bar, two narrow hanging banners (laurel green, ivory laurel: his)
   K.box(c,-722,-7.5*px-30,1844,30,'#4a505c');for(let x=-680;x<1100;x+=46)K.line(c,[[x,-7.5*px-30],[x+23,-7.5*px]],2,'#6a7080')
   for(const bx of [-560,820]){K.box(c,bx,-7.5*px,130,3.2*px,'#2f5a3c');K.box(c,bx,-7.5*px,130,10,'#b9bec6');K.poly(c,[[bx,-4.3*px],[bx+65,-4.0*px],[bx+130,-4.3*px],[bx+130,-4.3*px+2],[bx,-4.3*px+2]],'#2f5a3c')
    c.strokeStyle='#efe8da';c.lineWidth=6;c.beginPath();c.arc(bx+65,-6.0*px,42,PI*.75,PI*2.25);c.stroke()}
   // stage skirt lettering
   c.fillStyle='rgba(239,232,218,.75)';c.font='900 46px sans-serif';c.textAlign='center';c.fillText('TOWER  ·  PLAZA  ·  LIVE',200,y0+60);c.textAlign='left'
   c.fillStyle=K.lin(c,0,0,0,600,'#232634','#1c1f2a');c.fillRect(-900,0,2300,800)
  },{res:.6,blur:.8})
  const spots=[];for(const x of [-700,1100])for(let i=0;i<3;i++){const b=new PIXI.Graphics();b.poly([-10,0,10,0,160,1100,-160,1100]).fill({color:i===1?0xffe2b0:COLD,alpha:.07});b.blendMode='add';b.position.set(x,-7.3*px);l.addChild(b);spots.push(b);K.glow(l,x+(i-1)*30,-7.3*px,40,0xffffff,.8)}
  movers.push(t=>spots.forEach((b,i)=>{b.rotation=sin(t*.5+i*1.7)*.5+(i<3?.35:-.35)}))}
 // ===== BACK PLAZA (depth .8): cafés, news van, lamp row, barriers with a front crowd row, vents
 L.back=stage.layer('plaza_back',.8);const BPX=192;{const l=L.back
  K.paint(l,-4200,-2600,8400,3400,(c)=>{
   // ground: wet stone, distance fog
   c.fillStyle=K.lin(c,0,0,0,500,'#2a2d3c','#262938');c.fillRect(-4200,0,8400,800)
   for(let y=8;y<800;y+=18+y*.12)K.box(c,-4200,y,8400,2,'rgba(10,12,20,.4)')
   // café building row (left)
   const bx0=-4200,bx1=-1650,bh=12*BPX
   c.fillStyle=K.lin(c,0,-bh,0,0,'#2c2a36','#3a3440');c.fillRect(bx0,-bh,bx1-bx0,bh)
   K.windows(c,bx0+30,-bh+40,bx1-bx0-60,bh-4.4*BPX,14,7,{seed:15,lit:.5,gx:.38,gy:.45,frame:'#1a1820'})
   for(const [cx0,cx1,awn,name] of [[-4100,-3000,'#7a2433','LUNA CAFÉ'],[-2950,-1750,'#2f4f6a','NOODLE 9']]){
    const top=-3.4*BPX
    K.box(c,cx0,top,cx1-cx0,-top,'#1c1a22')
    c.fillStyle=K.lin(c,0,top,0,0,'#ffcf96','#f29a5a');c.fillRect(cx0+30,top+70,cx1-cx0-60,-top-110)
    // interior: counter, shelves, patrons (silhouettes)
    K.box(c,cx0+30,-1.1*BPX,cx1-cx0-60,1.1*BPX-40,'rgba(70,40,40,.55)')
    for(let k=0;k<5;k++)K.box(c,cx0+60+k*((cx1-cx0-120)/5),top+110,(cx1-cx0-120)/5-30,10,'rgba(80,50,40,.45)')
    for(let k=0;k<4;k++){c.save();c.translate(cx0+150+k*(cx1-cx0-300)/3,-.2*BPX);c.scale(.62,.62);c.globalAlpha=.75;K.stick(c,k%2?'idle':'clap',{shirt:'#4a3030',rim:'#ffe2b0'});c.restore()}
    // window mullions + reflections
    for(let x=cx0+30;x<=cx1-30;x+=(cx1-cx0-60)/4)K.box(c,x-6,top+70,12,-top-110,'#141218')
    c.fillStyle='rgba(200,220,255,.08)';K.poly(c,[[cx0+80,top+70],[cx0+260,top+70],[cx0+120,-40],[cx0+30,-40]],c.fillStyle)
    // striped awning
    for(let k=0;k<(cx1-cx0)/60;k++){K.poly(c,[[cx0+k*60,top-10],[cx0+k*60+60,top-10],[cx0+k*60+70,top+110],[cx0+k*60+10,top+110]],k%2?awn:'#e8dccb')}
    K.box(c,cx0,top+100,cx1-cx0+10,14,'rgba(0,0,0,.35)')
    K.rrect(c,(cx0+cx1)/2-200,top-150,400,90,10,'#121018');c.fillStyle='#ffd7a8';c.font='bold 60px sans-serif';c.textAlign='center';c.fillText(name,(cx0+cx1)/2,top-85);c.textAlign='left'
    // outdoor tables and chairs, wet highlights
    for(let k=0;k<3;k++){const tx=cx0+180+k*(cx1-cx0-300)/2
     K.oval(c,tx,-.75*BPX,70,12,'#3a3640');K.box(c,tx-4,-.75*BPX,8,.75*BPX,'#2a2830');K.oval(c,tx,-.75*BPX-4,66,6,'rgba(255,200,140,.4)')
     for(const s of [-1,1]){K.line(c,[[tx+s*95,-.9*BPX],[tx+s*100,0]],6,'#2a2830');K.line(c,[[tx+s*80,-.45*BPX],[tx+s*120,-.45*BPX],[tx+s*118,0]],6,'#2a2830')}}
    // menu board
    K.poly(c,[[cx1-120,-1.1*BPX],[cx1-40,-1.1*BPX],[cx1-20,0],[cx1-140,0]],'#1a1a1c');c.fillStyle='#e8e0d0';c.font='22px sans-serif';c.fillText('HOT',cx1-110,-.85*BPX);c.fillText('SOUP',cx1-112,-.65*BPX)}
   // news van (right)
   const vx=1900,vw=4.6*BPX,vh=2.3*BPX
   K.oval(c,vx+vw/2,0,vw*.55,14,'rgba(0,0,0,.6)')
   K.rrect(c,vx,-vh,vw,vh-.35*BPX,30,'#d9dde4');K.box(c,vx,-vh*.45,vw,vh*.12,'#c81f2c');K.rrect(c,vx+vw-.9*BPX,-vh+20,.85*BPX,.8*BPX,14,'#1a2232')
   c.fillStyle='#14305a';c.font='900 96px sans-serif';c.fillText('CN7',vx+60,-vh*.55);c.fillStyle='#fff';c.font='bold 36px sans-serif';c.fillText('NEWS · LIVE',vx+70,-vh*.355)
   for(const w of [vx+.8*BPX,vx+vw-.9*BPX]){K.oval(c,w,-.3*BPX,.33*BPX,.33*BPX,'#0d0d12');K.oval(c,w,-.3*BPX,.15*BPX,.15*BPX,'#6a707c')}
   K.box(c,vx+vw*.42,-vh-1.8*BPX,14,1.8*BPX,'#8a909c');K.box(c,vx+vw*.42-30,-vh-10,74,14,'#5a606c')
   K.box(c,vx+60,-vh-20,vw*.3,20,'#9aa0aa')
   // monitors rack on the van's open side door
   K.box(c,vx+vw*.06,-vh*.95,vw*.33,vh*.36,'#14161c')
   // lamp row (heads get live glows)
   for(let x=-3900;x<=3900;x+=1150){K.box(c,x-7,-5.5*BPX,14,5.5*BPX,'#17161c');K.box(c,x-3,-5.5*BPX,4,5.5*BPX,'rgba(255,180,90,.35)');K.rrect(c,x-30,-5.6*BPX-30,60,34,8,'#17161c');K.box(c,x-22,-5.6*BPX,44,8,'#ffd9a0')}
   // barriers + front crowd row are sprites; barrier rail here
   // vent grates
   for(const x of [-900,1250])K.oval(c,x,30,120,16,'#141620')
   // puddle reflections of the cafés + lamps (static part)
   for(let x=-3900;x<=3900;x+=1150){c.fillStyle=K.lin(c,0,0,0,300,'rgba(255,180,90,.35)','rgba(255,180,90,0)');c.fillRect(x-18,8,36,300)}
   c.fillStyle=K.lin(c,0,0,0,260,'rgba(255,190,120,.28)','rgba(255,190,120,0)');c.fillRect(-4100,8,2350,260)
  },{res:.7,blur:.5})
  // van monitors (face) + rotating dish
  const vx=1900,vw=4.6*BPX,vh=2.3*BPX
  for(let i=0;i<3;i++){const m=K.sprite(l,face2,vx+vw*.06+20+i*(vw*.33-40)/3+(vw*.33-40)/6,-vh*.95+vh*.18,.5,.5);m.width=(vw*.33-60)/3;m.height=m.width*.55;movers.push(t=>{m.tint=K.mixc(0xffffff,0xb0c0ff,.5+.5*C.noise(t*5+i))})}
  const dish=new PIXI.Container();dish.position.set(vx+vw*.42+7,-vh-1.8*BPX);l.addChild(dish)
  const dg=new PIXI.Graphics();dg.ellipse(0,0,62,62).fill(0xaab0ba).stroke({width:5,color:0x4a505c});dg.ellipse(-8,4,44,44).fill(0x8a909c);dg.moveTo(0,0).lineTo(30,-50).stroke({width:4,color:0x3a3f4c});dg.circle(30,-50,7).fill(0x2a2d36);dg.rotation=-.5;dish.addChild(dg)
  const dishLight=K.glow(dish,0,-100,22,0xff3030,.9)
  movers.push(t=>{dg.scale.x=.25+.75*abs(cos(t*.9))*(cos(t*.9)<0?-1:1);dishLight.alpha=(t*1.1)%1<.2?1:.3})
  // café TV (s025) inside LUNA
  const tv=K.sprite(l,face2,-3550,-2.6*BPX,.5,.5);tv.width=230;tv.height=127;movers.push(t=>{tv.alpha=.85+.15*C.noise(t*6)})
  // café window glows + neon flicker
  const neon=K.glow(l,-3550,-3.4*BPX-105,330,0xffb07a,.3,90);movers.push(t=>{neon.alpha=C.noise(t*4)>.85?.05:.28})
  for(const x of [-3550,-2350])K.glow(l,x,-1.4*BPX,700,0xffb45a,.22,320)
  // lamp glows (back row)
  for(let x=-3900;x<=3900;x+=1150){K.glow(l,x,-5.6*BPX-6,170,SODIUM,.55);K.glow(l,x,-5.6*BPX-6,40,0xffe6c0,.9);K.glow(l,x,30,260,SODIUM,.18,40)}
  // front crowd row behind the barriers (bigger figures, moving)
  const r=K.rng(321)
  for(const [x0,x1] of [[-1500,-650],[700,1600]])for(let x=x0+30;x<x1;x+=62+r()*30){const ci=Math.floor(r()*8),y=-8-r()*20
   const sp=new PIXI.Sprite(K.crowdTex('idle',ci));sp.anchor.set(.5,K.FEET);sp.scale.set(420*.78/228*(.92+r()*.14));sp.position.set(x,y);sp.tint=0xb8b4c0;l.addChildAt(sp,1)
   const ph=new PIXI.Sprite(K.glowTex());ph.anchor.set(.5);ph.width=ph.height=40;ph.tint=0xcfe0ff;ph.blendMode='add';ph.visible=false;l.addChild(ph)
   crowd.push({sp,ph,x,y,ci,seed:r()*100,sgn:false,mood:r(),sc:sp.scale.x})}
  // crowd barriers (in front of the front row)
  const bar=new PIXI.Graphics();l.addChild(bar)
  for(const [x0,x1] of [[-1500,-650],[700,1600]]){for(let x=x0;x<=x1;x+=110){bar.moveTo(x,0).lineTo(x+16,-1.05*BPX).stroke({width:7,color:0x8a909c});bar.moveTo(x-30,0).lineTo(x+30,0).stroke({width:6,color:0x5a606c})}
   bar.moveTo(x0,-1.05*BPX).lineTo(x1+16,-1.05*BPX).stroke({width:9,color:0xb0b6c0});bar.moveTo(x0,-1.05*BPX-3).lineTo(x1+16,-1.05*BPX-3).stroke({width:2,color:0xffc993,alpha:.6});bar.moveTo(x0,-.55*BPX).lineTo(x1+16,-.55*BPX).stroke({width:6,color:0x8a909c})}
  // steam vents
  for(const x of [-900,1250]){const s=K.steam(l,x,20,{n:12,w:150,rise:620,life:3.8,size:190,alpha:.22,seed:x,drift:60});movers.push(t=>s.update(t))}}
 // ===== PARKED CARS (depth .92) — anchors.cars, liftable
 L.cars=stage.layer('plaza_cars',.92);const cars=[[-2750,'#5a3a40'],[-2180,'#3a4a5a'],[-1620,'#6a6250']].map(([x,col],i)=>car(L.cars,x,col,i,.92))
 // ===== ACTION FLOOR (depth 1): wet paving, lampposts, fountain, puddles, vent
 L.floor=stage.layer('plaza_floor',1)
 K.paint(L.floor,-5200,-60,10400,1500,(c)=>{
  c.fillStyle=K.lin(c,0,0,0,1400,'#2e3142','#363849','#2a2c3a');c.fillRect(-5200,-60,10400,1500)
  // stone courses: horizontal joints widen toward camera, staggered vertical joints
  let y=6,row=0;while(y<1440){const hgt=26+y*.16
   K.box(c,-5200,y,10400,2+y*.004,'rgba(12,14,22,.55)');K.box(c,-5200,y+2+y*.004,10400,1.5,'rgba(255,200,150,.05)')
   const sw=110+y*.5;for(let x=-5200+(row%2)*sw/2;x<5200;x+=sw){K.box(c,x,y,1.6+y*.003,hgt,'rgba(12,14,22,.35)')
    if(C.rand(x*.13+row)<.18)K.box(c,x+4,y+3,sw-8,hgt-5,`rgba(${C.rand(x+row)<.5?'60,64,82':'20,22,30'},.25)`)}
   y+=hgt;row++}
  // back edge: low granite curb
  K.box(c,-5200,-60,10400,60,'#3a3c4a');K.box(c,-5200,-60,10400,6,'rgba(255,190,120,.35)');K.box(c,-5200,-6,10400,8,'rgba(0,0,0,.4)')
  // puddles (cool sky + warm lamp reflections)
  const r=K.rng(99);for(let i=0;i<34;i++){const x=-5000+r()*10000,yy=60+r()*700,a=80+r()*260,b=(10+r()*22)*(1+yy/500)
   K.oval(c,x,yy,a,b,'rgba(20,24,36,.6)');K.oval(c,x-a*.2,yy-b*.2,a*.6,b*.35,'rgba(120,140,190,.12)')}
  // sodium reflections under lampposts (streaks)
  // vent grate
  K.rrect(c,-2400,120,300,60,6,'#141620');for(let x=-2390;x<-2110;x+=22)K.box(c,x,126,10,48,'#2a2d3a')
  // scattered clutter: leaflets, a dropped fan sign, a cone
  K.poly(c,[[900,300],[960,290],[970,320],[905,330]],'rgba(239,232,218,.6)');K.poly(c,[[-700,520],[-640,505],[-630,540],[-690,552]],'rgba(239,232,218,.45)')
  K.poly(c,[[-4100,40],[-4060,-120],[-4040,-120],[-4000,40]],'#e06a2a');K.box(c,-4080,-60,70,14,'#f0f0f0')
 },{res:.6})
 // wet reflections, soft (baked blur): sodium streaks under lamps, the LED screen's cold glow, café warmth
 K.paint(L.floor,-4200,-20,8400,1300,(c)=>{
  for(const x of [-3300,-1500,1500,3300]){const X=x+125;for(let k=0;k<5;k++){const w=14+k*9;c.fillStyle=K.lin(c,0,0,0,900,`rgba(255,180,90,${.22-k*.035})`,'rgba(255,180,90,0)');c.fillRect(X-w/2+(k%2?6:-6),0,w,900-k*60)}K.haze(c,X,60,380,'#ffb45a',.3,.22)}
  for(let i=0;i<12;i++){const x=-700+i*120+C.rand(i)*60,w=30+C.rand(i+3)*50;c.fillStyle=K.lin(c,0,0,0,700,'rgba(200,220,255,.20)','rgba(200,220,255,0)');c.fillRect(x,0,w,500+C.rand(i+7)*300)}
  K.haze(c,250,40,1100,'#cfe0ff',.18,.12)
 },{res:.35,blur:18})
 // lampposts (action plane): tall sodium lamps with glows, light pools, flicker
 const lamps=[]
 for(const x of [-3300,-1500,1500,3300]){const g=new PIXI.Graphics();L.floor.addChild(g)
  g.roundRect(x-26,-40,52,40,6).fill(0x15151b);g.rect(x-11,-1450,22,1420).fill(0x18171d);g.rect(x-3,-1450,6,1420).fill({color:0xffb45a,alpha:.3})
  g.moveTo(x,-1440).quadraticCurveTo(x,-1520,x+110,-1520).stroke({width:14,color:0x18171d});g.roundRect(x+80,-1530,90,38,12).fill(0x18171d);g.rect(x+90,-1496,70,8).fill(0xffe2b0)
  g.rect(x-20,-1000,40,12).fill(0x26252c);g.rect(x-18,-990,36,200).fill({color:0x3f6b4a})// laurel banner on the post
  g.moveTo(x-12,-890).lineTo(x,-910).lineTo(x+12,-890).stroke({width:4,color:0xefe8da})
  const hg=K.glow(L.floor,x+125,-1488,260,SODIUM,.55),hc=K.glow(L.floor,x+125,-1488,60,0xfff0d0,1),pool=K.glow(L.floor,x+125,30,620,SODIUM,.2,90)
  const cone=new PIXI.Graphics();cone.poly([x+90,-1490,x+160,-1490,x+430,0,x-180,0]).fill({color:SODIUM,alpha:.05});cone.blendMode='add';L.floor.addChild(cone)
  lamps.push({hg,hc,pool,cone,seed:x})}
 // fountain at x 2350: basin, tiers, falling water (anchors.fountain)
 const FX=2350,fountain=new PIXI.Container();fountain.position.set(FX,0);L.floor.addChild(fountain)
 K.paint(fountain,-760,-900,1520,1000,(c)=>{
  K.oval(c,0,-30,700,90,'#1a1c26');K.oval(c,0,-60,680,80,'#2d3a52');K.oval(c,0,-62,640,66,'#3c5272')
  for(let i=0;i<16;i++)K.oval(c,-560+C.rand(i)*1120,-62+(C.rand(i+3)-.5)*60,50,5,'rgba(200,220,255,.25)')
  c.fillStyle=K.lin(c,0,-60,0,40,'#4a4c5a','#2a2c38');K.poly(c,[[-700,-60],[700,-60],[700,10],[0,40],[-700,10]],c.fillStyle)
  K.line(c,[[-700,-60],[0,-40],[700,-60]],6,'rgba(255,200,150,.5)')
  K.box(c,-50,-560,100,520,'#4a4c5a');K.box(c,-50,-560,18,520,'rgba(255,200,150,.25)')
  K.oval(c,0,-560,260,40,'#3a3c4a');K.oval(c,0,-575,250,30,'#4a5c7a');K.line(c,[[-260,-560],[260,-560]],6,'rgba(255,200,150,.4)')
  K.box(c,-26,-800,52,240,'#4a4c5a');K.oval(c,0,-800,120,22,'#3a3c4a');K.oval(c,0,-808,110,14,'#4a5c7a')
 },{res:.8})
 const water=new PIXI.Graphics();fountain.addChild(water)
 const ripples=new PIXI.Graphics();fountain.addChild(ripples)
 // vent on the action floor
 const ventSteam=K.steam(L.floor,-2250,140,{n:12,w:200,rise:700,life:3.4,size:220,alpha:.2,seed:7,drift:80})
 // ===== FOREGROUND (depth 1.5): edge-only silhouettes (bollards + a lamppost), optional crowd heads
 L.fg=stage.layer('plaza_fg',1.5)
 K.paint(L.fg,-4000,-2600,8000,3400,(c)=>{
  for(const x of [-3200,-1750,1900,3400]){K.rrect(c,x-40,-260,80,300,30,'#0c0d12');K.box(c,x+22,-240,8,240,'rgba(255,180,90,.3)');K.box(c,x-40,-200,80,14,'#5a2020')}
 },{res:.5,blur:5})
 L.fgCrowd=stage.layer('plaza_fg_crowd',1.3);L.fgCrowd.visible=o.fgCrowd;const fgc=[]
 {const r=K.rng(808);for(let i=0;i<16;i++){const x=-1500+i*200+r()*60,ci=Math.floor(r()*8),pose=r()<.6?'phone':'cheer'
  const sp=new PIXI.Sprite(K.crowdTex(pose,ci));sp.anchor.set(.5,K.FEET);sp.scale.set(2.4*(.9+r()*.2));sp.position.set(x,560+r()*80);sp.tint=0x2a2c36;L.fgCrowd.addChild(sp)
  const ph=pose==='phone'?K.glow(L.fgCrowd,0,0,46,0xcfe0ff,.8):null;fgc.push({sp,ph,x,seed:r()*50})}
  L.fgCrowd.filters=[new PIXI.BlurFilter({strength:4})]}
 // ===== rain
 const rain=o.rain&&C.fx.rain?C.fx.rain(stage,{splashY:[-40,900]}):null
 // depth of field on far layers for close-ups
 if(o.dof)for(const [l,b,p] of [[L.far2,0,5],[L.bld,0,6],[L.tower,0,5],[L.stands,0,5],[L.drones,0,4],[L.stage,0,4.5],[L.back,0,4],[L.cars,0,3]])dofs.push(K.dof(l,b,p))
 const anchors={
  screen:Object.assign(scr,{layer:L.tower,home:{x:TX,y:SY},
   // torn: true shows the empty mount with broken bolts and dangling cables (move scr.container yourself)
   setTorn(on){torn.visible=!!on}}),
  screen2:L.screen2,tv:null,
  cars:cars.map(c=>({container:c,layer:L.cars,home:{x:c.x,y:0}})),
  fountain:{container:fountain,layer:L.floor,x:FX,y:0,water},
  drones:drones,lamps:lamps.map(l=>({x:l.seed+125,y:-1488})),
  tower:{layer:L.tower,x:TX,w:TW,h:TH,wallY:SY},
  layers:L,rain,
  framings:{wide:{x:0,y:-1350,zoom:.36},medium:{x:0,y:-330,zoom:1},close:{x:0,y:-420,zoom:2.6}}}
 let freezeT=null
 return{ground:0,anchors,layers:L,state,
  update(t){
   const cam=stage.cam,tw=state.crowdMode==='frozen'?(state.frozenAt??(state.frozenAt=t)):t
   if(state.crowdMode!=='frozen')state.frozenAt=undefined
   const fr=state.crowdMode==='frozen'
   const T=fr?tw:t
   clouds.forEach((s,i)=>{s.position.set(((i*480+T*(8+i*2))%2600)-1300-350,-520+i*45+C.rand(i)*40);s.alpha=.8})
   flash.alpha=state.lightning*.5;if(state.lightning>0)clouds.forEach(s=>s.tint=K.mixc(0xffffff,0xbfcfff,state.lightning))
   aviation.forEach((g,i)=>g.alpha=((T*.8+i*.37)%1)<.15?1:.15)
   beams.forEach((b,i)=>b.rotation=sin(T*.21+i*2.1)*.45)
   scr.update(T);scr.setOn(state.screenOn);L.screen2.setOn(state.screenOn)
   winFlick.forEach((g,i)=>g.alpha=C.noise(T*(.6+i*.13)+i*9)>.2?.85:.08)
   towerRed.forEach((g,i)=>g.alpha=((T*.9+i*.5)%1)<.2?1:.2)
   drones.forEach((d,i)=>{const [x,y]=dronePath(i)(T);d.update(T,x,y,i)})
   for(const m of movers)m(T)
   lamps.forEach((l,i)=>{const f=1-(.06*C.noise(T*11+i*3))-(i===2&&C.noise(T*1.7)>.75?.35:0);l.hg.alpha=.55*f;l.hc.alpha=f;l.pool.alpha=.2*f;l.cone.alpha=f})
   // fountain water: three tiers of falling arcs, drops, basin ripples
   water.clear();ripples.clear()
   for(let k=0;k<26;k++){const a=k/26*PI*2,ph=(T*1.6+k*.37)%1,r0=k%2?110:250,y0=k%2?-808:-575,R=k%2?250:560,hgt=k%2?230:500
    const pts=[];for(let s=0;s<=8;s++){const u=s/8;pts.push(cos(a)*(r0+(R-r0)*u)*.98,y0+u*u*hgt*.9-sin(u*PI)*30+sin(a)*u*20)}
    water.poly(pts,false).stroke({width:5,color:0xbfd4ff,alpha:.35})
    const u=ph;water.circle(cos(a)*(r0+(R-r0)*u),y0+u*u*hgt*.9-sin(u*PI)*30+sin(a)*u*20,4).fill({color:0xeef4ff,alpha:.8})}
   water.moveTo(0,-830).quadraticCurveTo(0,-930-20*sin(T*7),0,-820).stroke({width:10,color:0xdfe8ff,alpha:.6})
   for(let k=0;k<6;k++){const ph=(T*.7+k/6)%1;ripples.ellipse(-400+k*160,-58,40+ph*120,6+ph*14).stroke({width:2,color:0xcfe0ff,alpha:.4*(1-ph)})}
   ventSteam.update(T)
   for(const p of fgc){p.sp.position.y=560+sin(T*2+p.seed)*6;if(p.ph)p.ph.position.set(p.x+p.sp.scale.x*20,p.sp.position.y-p.sp.scale.y*215)}
   if(rain)rain.update(t)
   for(const f of dofs)f(state.dof?cam:{zoom:1})}}}
})()
