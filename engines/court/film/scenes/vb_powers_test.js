// Powers test, directed (fx/powers.js + fx/anime.js on the plaza_night set): a 23 s fight beat sheet in the anime
// grammar: wide stand-off with a slow push, eye close-ups, the charge close-up with power light on the face, a whip
// follow of the projectile, the impact close-up with hit-stop + camera bump + B/W impact frame, the skid at feet
// level, a fast close two-shot exchange, lightning, and the low-angle gravity reveal. Fighters breathe and drift.
//
//  S1  0.0- 2.6  wide stand-off, slow push in               S8   8.8-11.6 close two-shot: 4 fire blows on the shell
//  S2  2.6- 3.6  Vale eye close-up                          S9  11.6-13.4 lightning, low dutch medium
//  S3  3.6- 5.2  Alden charge close-up: ice fist grows      S10 13.4-14.2 Vale eye close-up: he sets his jaw
//  S4  5.2- 5.75 whip follow with the fist (speed lines)    S11 14.2-18.6 low angle: one finger up, gravity reveal
//  S5  5.75-6.6  impact close-up: hit-stop, B/W frame       S12 18.6-20.0 Alden reaction close-up
//  S6  6.6- 7.6  feet-level camera on the skid              S13 20.0-23.0 wide: things hang in the air, pull out
//  S7  7.6- 8.8  consequence medium
// Times in the shot list and overlays are stage time t; actors and effects run on scene time ts = hitStop(t), so the
// world freezes for a few frames at each contact while the camera bump, shake and impact frames keep running.
Court.scene({duration:23,fps:24,includes:['lib/shotcam.js','lib/post.js','sets/kit.js','fx/rain.js','props/cars.js','sets/plaza_night.js','cast/stick.js','cast/villain_body.js','fx/particles.js','fx/powers.js','fx/anime.js'],
 build({stage,C}){
  const set=this.set=C.sets.plaza_night(stage,{rain:true});set.state.dof=true
  const L=set.layers,fxb=stage.layer('vb_fxb',1),act=stage.layer('vb_act',1),fxl=stage.layer('vb_fx',1);fxl._cast=true // no post bloom on the effects: ice and coats must not white out (the effects carry their own glow)
  act._cast=true;this.alden=C.cast.alden(act);this.vale=C.cast.vale(act,'coat_torn')
  this.fx=C.fx.make(fxl)
  const pw=this.pw=C.fx.powers(fxl,{refract:[L.tower,L.stands,L.stage,L.back].filter(Boolean),under:fxb})
  const an=this.an=C.fx.anime(stage)
  this.glow=new PIXI.Graphics();this.glow.blendMode='add';fxl.addChild(this.glow)
  const V=this.vale,A=this.alden,hand=a=>()=>[a.x+a.joints.wN[0],a.y+a.joints.wN[1]]
  const shellC=t=>[V.x,V.y-235]
  this.stops=[[5.75,.17],[9.3,.08],[9.72,.08],[10.12,.08],[10.9,.14]]
  const st=x=>an.hitStop(x,this.stops) // event times written in stage time -> scene time
  // where Alden's fist lands on the shell in the exchange (Vale at 760 after the skid)
  A.set(0,0,C.cast.pose('cast',{yaw:.55,armN:[92,0],handN:'fist'})).draw(0)
  this.hitX=760-205-A.joints.wN[0];const fistY=-80+A.joints.wN[1]
  // ---- S3-S5: ice fist (stage time 3.6 -> hit 5.75)
  const t0=st(3.6),hit=st(5.75)
  pw.iceFist({t0,at:hand(A),tx:470-205,ty:-330,size:.85,grow:[.3,1.25],launch:st(5.2)-t0,hit:hit-t0,seed:4,life:3.6})
  pw.shell({at:shellC,rx:215,ry:290,seed:1,from:0,to:23})
  pw.shellRipple({t0:hit,at:shellC,rx:215,ry:290,hx:470-205,hy:-330,seed:1,life:.9})
  this.fx.flash({t0:hit,x:470-210,y:-330,size:1,seed:2}).ring({t0:hit,x:470,y:0,size:1.2,seed:2})
  // ---- S6: skid (Vale 470 -> 760)
  this.fx.dust({t0:hit+.05,x:470,y:0,size:.75,dir:1,seed:5}).sparks({t0:hit+.1,x:520,y:-4,size:.8,dir:.3,spread:1.2,seed:7}).dust({t0:hit+.6,x:700,y:0,size:.8,dir:1,seed:8}).debris({t0:hit+.15,x:560,y:-6,size:.7,dir:1,seed:3,floor:0})
  // ---- S8: four fire blows (stage times); fire on Alden's fist through the exchange
  this.blows=[9.3,9.72,10.12,10.9]
  pw.fire({t0:st(8.75),at:hand(A),size:1.05,floor:0,seed:2,life:st(11.5)-st(8.75)})
  for(const [i,b] of this.blows.entries()){const tb=st(b)
   pw.smear({t0:tb-.085,at:hand(A),dir:0,len:170,arc:-14,w:34,col:0xefe8da,life:.085})
   pw.shellRipple({t0:tb,at:shellC,rx:215,ry:290,hit:()=>hand(A)(),seed:3+i,life:.6})
   this.fx.flash({t0:tb,x:760-205+10,y:fistY,size:i===3?1.1:.6,seed:5+i}).sparks({t0:tb,x:760-205+10,y:fistY,size:.8,dir:-1.3,spread:1.4,seed:6+i})}
  // ---- S9: lightning on the shell top
  pw.lightning({t0:st(11.9),at:hand(A),to:()=>[V.x-60,V.y-515],dur:.7,lead:.25,seed:7,size:1.1,ground:false,life:1.6})
  pw.shellRipple({t0:st(12.2),at:shellC,rx:215,ry:290,hit:()=>[V.x-60,V.y-515],seed:9,life:.8})
  // ---- S11: gravity reveal (Vale at 760)
  const g0=st(15.0)
  pw.dustRing({t0:g0,x:760,y:0,size:1.05,seed:3,life:1.8})
  pw.hangDrops({t0:g0-.3,at:()=>this.tip,r:150,n:56,stop:.6,seed:2,life:9,avoid:()=>this.av})
  pw.lift({t0:g0+.25,x:470,y:0,obj:'stone',size:1.1,rise:330,spin:.3,seed:1,life:9})
  pw.lift({t0:g0+.4,x:600,y:0,obj:'slab',size:.85,rise:470,spin:-.2,seed:4,life:9})
  pw.lift({t0:g0+.55,x:1010,y:0,obj:'bin',size:1,rise:260,spin:.18,seed:6,life:9})
  pw.lift({t0:g0+.7,x:1180,y:0,obj:'stone',size:.75,rise:400,spin:-.35,seed:8,life:9})
  pw.blackDot({t0:st(20.3),at:()=>[this.tip[0],this.tip[1]-34],size:1.2,seed:1,life:3})
  this.tip=[760,-560];this.av=null
  // ---- anime overlays (stage time)
  an.focus({t0:2.7,dur:.85,mode:'hold',inner:420,alpha:.35,n:60})
  an.focus({t0:4.75,dur:.45,mode:'in',x:1100,y:500,inner:300})
  an.speed({t0:5.2,dur:.55,dir:0,alpha:.75})
  an.impact({t0:5.75,frames:2,mode:'bw',x:960,y:540});an.flash({t0:5.83,dur:.25,alpha:.5})
  an.focus({t0:5.83,dur:.5,mode:'out'})
  an.speed({t0:8.8,dur:.45,dir:0,alpha:.6})
  for(const b of this.blows)an.focus({t0:b,dur:.25,mode:'in',inner:340,alpha:.55,n:50,seed:b})
  an.impact({t0:10.9,frames:1,mode:'white'})
  an.flash({t0:12.15,dur:.3,alpha:.55,color:0xd9ccff})
  an.focus({t0:13.5,dur:.65,mode:'hold',inner:380,alpha:.3,n:56})
  an.focus({t0:15.0,dur:1.2,mode:'out',y:430,seed:3});an.flash({t0:15.0,dur:.4,alpha:.25,color:0xc9b8ff})
  an.focus({t0:18.7,dur:.5,mode:'in',inner:360})
  // ---- shots: [from, to, (t,u,head)=>camera], u = 0..1 inside the shot
  const E=C.ease
  this.shots=[
   [0,2.6,(t,u,h)=>({x:0,y:-470,zoom:C.mix(.66,.78,E.sine(u)),rot:0})],
   [2.6,3.6,(t,u,h)=>{const [x,y]=h(V);return {x:x-20,y:y+20,zoom:C.mix(3.1,3.35,E.sine(u)),rot:0}}],
   [3.6,5.2,(t,u,h)=>{const [x,y]=h(A);return {x:x+130,y:y+90,zoom:C.mix(1.9,2.4,E.inOut(u)),rot:C.mix(-.02,-.06,u)}}],
   [5.2,5.75,(t,u,h)=>({x:C.mix(-280,330,E.in(u)),y:-340,zoom:1.45,rot:0})],
   [5.75,6.6,(t,u,h)=>({x:330,y:-330,zoom:2.1,rot:.03})],
   [6.6,7.6,(t,u,h)=>({x:V.x-60,y:-170,zoom:1.9,rot:.04})],
   [7.6,8.8,(t,u,h)=>({x:300,y:-360,zoom:C.mix(1.0,1.08,E.sine(u)),rot:0})],
   [8.8,11.6,(t,u,h)=>{const f=C.shot.frame([A,V],{size:'medium',pad:1.15});return {x:f.x+40,y:f.y,zoom:Math.min(1.7,f.zoom),rot:-.025}}],
   [11.6,13.4,(t,u,h)=>({x:250,y:-250,zoom:C.mix(.95,1.05,u),rot:-.07})],
   [13.4,14.2,(t,u,h)=>{const [x,y]=h(V);return {x:x+10,y:y+30,zoom:C.mix(3.3,3.6,E.sine(u)),rot:0}}],
   [14.2,18.6,(t,u,h)=>({x:780,y:C.mix(-290,-330,E.inOut(u)),zoom:C.mix(1.3,1.5,E.inOut(u)),rot:.06})],
   [18.6,20.0,(t,u,h)=>{const [x,y]=h(A);return {x:x+40,y:y+80,zoom:C.mix(2.4,2.7,E.sine(u)),rot:0}}],
   [20.0,23.0,(t,u,h)=>({x:C.mix(700,380,E.inOut(u)),y:C.mix(-480,-560,E.inOut(u)),zoom:C.mix(1.25,.7,E.inOut(u)),rot:0})],
  ]
  // operator camera (lib/shotcam.js): a damped spring toward each shot's framing, hard cuts between shots, impact kicks
  const head=a=>[a.x+a.joints.hc[0],a.y+a.joints.hc[1]]
  this.rig=C.shot.rig(stage,t=>{const sh=this.shots.find(s=>t>=s[0]&&t<s[1])||this.shots[this.shots.length-1];return sh[2](t,C.clamp((t-sh[0])/(sh[1]-sh[0])),head)})
  for(const sh of this.shots)this.rig.cut(sh[0])
  for(const [tb,k] of [[5.75,1.5],[9.3,.45],[9.72,.45],[10.12,.45],[10.9,1.1],[12.15,.6],[15.0,.4]])this.rig.hit(tb,k)
  // finishing pass (lib/post.js): bloom, grade, grain; chromatic kick + shockwave on hits; motion blur on the whip follow
  const post=this.post=C.post(stage,{grain:.05,vignette:.35})
  post.kick(5.75,1.4,[960,540]).kick(9.3,.5,[960,500]).kick(9.72,.5,[960,500]).kick(10.12,.5,[960,500]).kick(10.9,1,[960,500]).kick(12.15,.6,[1300,300])
  post.speed(5.2,5.75,[1,0]).speed(8.8,9.2,[1,0])
  post.dof=t=>({focus:1,amount:this.stage_zoom>1.7?.45:.15})
 },
 draw(t,{stage,C}){
  const A=this.alden,V=this.vale,P=C.cast.pose,an=this.an,E=C.ease,ts=an.hitStop(t,this.stops),n=C.noise,hs=x=>an.hitStop(x,this.stops)
  const breathe=(sd,a=1)=>n(ts*.6+sd)*10*a
  // ---------- Vale
  const sk=C.key(ts,[[0,470],[hs(5.75)+.02,470],[hs(7.4),760,'out']])
  let vp
  if(t<5.6)vp=P(t<3.6?'stand':'brace',{yaw:-.55,face:t<2.6?'cold':'strain',lean:t<3.6?4:12})
  else if(t<7.6)vp=P('skid',{yaw:-.55,face:'pain',flare:1})
  else if(t<14.2){const hitK=this.blows.reduce((m,b)=>Math.max(m,1-Math.min(1,Math.abs(t-b-.05)/.15)),0)
   vp=P('brace',{yaw:-.55,face:t>13.4?'angry':'strain',lean:12-hitK*16,crouch:.18+hitK*.06})}
  else{const k=C.clamp((t-14.6)/.6);vp=P('finger_up',{armN:[C.mix(40,172,E.out(k)),C.mix(60,4,E.out(k))],yaw:-.3,face:'strain',crouch:.06+Math.abs(n(t*9))*.02})}
  V.set(sk+breathe(3,t>14?.3:1),0,vp).draw(ts)
  // ---------- Alden
  const hitX=this.hitX
  let ax,ay=-80+n(ts*.8+5)*10,ap
  if(t<5.2){ax=-560+breathe(1);ap=P(t<3.6?'float':'cast',{yaw:.55,armN:t<3.6?[8,6]:[C.key(t,[[3.6,30],[4.1,92,'out']]),4],handN:t<3.6?'relax':'fist',face:t<3.6?'smile':'cold',lean:t<3.6?0:-8,cape:.4})}
  else if(t<8.8){ax=C.key(t,[[5.2,-560],[8.8,-380]])+breathe(1);ap=P('cast',{yaw:.55,armN:[C.key(t,[[5.2,96],[6.2,30]]),C.key(t,[[5.2,4],[6.2,40]])],handN:'fist',face:'cold',cape:.6})}
  else if(t<11.6){
   // dash in, four blows: the arm snaps out on the blow and recoils between (never past the shell)
   const base=C.key(t,[[8.8,-380],[9.2,hitX,'snap'],[10.6,hitX],[11.3,hitX-150,'out']])
   let ext=0;for(const b of this.blows){const k=t-b;if(k>-.1&&k<.3)ext=Math.max(ext,k<0?1+k*10:1-E.in(Math.max(0,k-.08)/.22))}
   ax=base-(1-ext)*55;ap=P('cast',{yaw:.55,armN:[C.mix(30,92,ext),C.mix(110,0,ext)],armF:[-30,60],handN:'fist',face:'angry',lean:-14*ext,flare:1,cape:1})}
  else if(t<14.2){ax=C.key(t,[[11.6,hitX-150],[12.2,-220,'out']])+breathe(1);ap=P('cast',{yaw:.55,armN:[C.key(t,[[11.6,60],[11.9,150,'snap']]),-20],handN:'open',face:'cold',cape:.8})}
  else{ax=-220+breathe(1,.5);ap=P('float',{yaw:.55,face:t>18.6?'shock':'cold',armN:[30,40],lean:t>18.6?6:0})}
  A.set(ax,ay,ap).draw(ts)
  // anchors the effects read
  const j=V.joints;this.tip=[V.x+j.wN[0],V.y+j.wN[1]-28];this.av=[{x:V.x+j.hc[0],y:V.y+j.hc[1],r:j.r+30},{x:this.tip[0],y:this.tip[1]+40,r:40},{x:V.x+j.eN[0],y:V.y+j.eN[1],r:40}]
  // power light on Alden's face while the ice charges (S3) and the fire burns (S8)
  this.glow.clear()
  const ic=C.clamp((t-3.8)/1.2)*(t<5.3?1:0),fi=(t>8.8&&t<11.5)?1:0
  if(ic||fi){const hx=A.x+A.joints.hc[0],hy=A.y+A.joints.hc[1],col=ic?0x9fe6ff:0xff9a3a
   for(let i=0;i<4;i++)this.glow.circle(hx+30,hy+10,60+i*30).fill({color:col,alpha:.07*(ic||fi)})}
  // ---------- camera: the rig follows the shot plan (cuts, spring moves, handheld drift, impact kicks)
  this.rig.update(t);this.stage_zoom=stage.cam.zoom
  // ---------- world
  this.set.state.lightning=C.clamp(1-Math.abs(t-12.15)/.25)
  this.set.update(ts);this.fx.update(ts);this.pw.update(ts);an.update(t);this.post.update(t)
 }})
