// Powers test (fx/powers.js): one vignette per effect, with the stickmen. Night plaza in the rain.
//  0.0-3.2  Alden's ice fist: frost spiral, 4-step growth, flight, shatter on Vale's shell (shell ripple)
//  3.2-5.6  lightning from Alden's raised hand onto the pavement beside Vale (sparks, afterglow, scorch)
//  5.6-8.2  fire punch: Alden flies in, the burning fist stops on the shell (ripple, hit spark)
//  8.2-11.2 wind streaks with leaves and paper; pavement slabs lifting
// 11.2-15.6 Vale, one finger up: dust ring, rain hanging in rings, stones and a bin lifting, the black dot
// 15.6-17.6 Vale thrown in plank flight: rain bends around the shell
// 17.6-20  cracks spreading over a street screen showing Vale's face
Court.scene({duration:20,fps:24,includes:['cast/stick.js','cast/villain_body.js','fx/particles.js','fx/powers.js'],
 build({stage,C,W,H}){
  const sky=stage.layer('sky',0),far=stage.layer('far',.3),mid=stage.layer('mid',.6),fxb=stage.layer('fxb',1),act=stage.layer('act',1),fxl=stage.layer('fx',1)
  const grad=new PIXI.FillGradient({type:'linear',start:{x:0,y:0},end:{x:0,y:1},colorStops:[{offset:0,color:'#141a27'},{offset:1,color:'#3a4a66'}],textureSpace:'local'})
  sky.addChild(new PIXI.Graphics().rect(-W,-H,W*2,H*2).fill(grad))
  // far towers with lit windows, mid street lamps: enough texture for the refraction to read
  const fg=new PIXI.Graphics();far.addChild(fg)
  for(let i=0;i<22;i++){const x=-2600+i*250+C.rand(i)*80,w=150+C.rand(i+3)*90,h=380+C.rand(i+5)*520
   fg.rect(x,-h-120,w,h+400).fill(0x1d2433).stroke({width:2,color:0x10141d})
   for(let r=0;r<h/46;r++)for(let c=0;c<w/34-1;c++)if(C.rand(i*97+r*13+c)>.55)fg.rect(x+14+c*34,-h-100+r*46,16,22).fill(C.rand(i+r+c)>.8?0xffd08a:0x7a8aa8)}
  const mg=new PIXI.Graphics();mid.addChild(mg)
  for(let i=0;i<12;i++){const x=-2400+i*420;mg.rect(x-6,-560,12,560).fill(0x262c3a).stroke({width:2,color:0x10141d});mg.roundRect(x-34,-580,68,22,8).fill(0x262c3a)
   mg.ellipse(x,-556,26,8).fill(0xffb45a)}
  this.lamps=new PIXI.Graphics();this.lamps.blendMode='add';mid.addChild(this.lamps)
  // wet pavement with a tile pattern and a puddle sheen
  const gg=new PIXI.Graphics();act.addChild(gg)
  gg.rect(-4000,0,8000,900).fill(0x262c3a);for(let i=-40;i<40;i++)gg.moveTo(i*110,0).lineTo(i*170,600).stroke({width:2,color:0x1c212c})
  for(let j=0;j<6;j++){const y=14+j*j*14;gg.moveTo(-4000,y).lineTo(4000,y).stroke({width:2,color:0x1c212c})}
  gg.moveTo(-4000,0).lineTo(4000,0).stroke({width:3,color:0x4a5a78})
  for(let i=0;i<9;i++){const x=-2000+i*520+C.rand(i)*200;gg.ellipse(x,40+C.rand(i+1)*60,160,18).fill({color:0x55678a,alpha:.35})}
  // a street screen for the cracks vignette (steel frame, LED face showing Vale's face)
  const scr=new PIXI.Container();act.addChild(scr);this.scr=scr
  const SX=3400,SY=-900,SW=1100,SH=620;this.S={x:SX,y:SY,w:SW,h:SH}
  scr.addChild(new PIXI.Graphics().rect(SX-40,SY-40,SW+80,SH+80).fill(0x3c4250).stroke({width:4,color:0x10141d}).rect(SX-14,SY-14,SW+28,SH+28).fill(0x1a1d24)
   .rect(SX+SW/2-30,SY+SH+40,60,900).fill(0x3c4250).stroke({width:4,color:0x10141d}))
  for(let i=0;i<12;i++)scr.children[0].circle(SX-26+(i%6)*((SW+52)/5),i<6?SY-26:SY+SH+26,6).fill(0x8a909c).stroke({width:2,color:0x10141d})
  const face=new PIXI.Container();scr.addChild(face);const fm=new PIXI.Graphics().rect(SX,SY,SW,SH).fill(0xffffff);scr.addChild(fm);face.mask=fm
  const fgr=new PIXI.FillGradient({type:'linear',start:{x:0,y:0},end:{x:0,y:1},colorStops:[{offset:0,color:'#3b4c70'},{offset:1,color:'#1a2238'}],textureSpace:'local'})
  face.addChild(new PIXI.Graphics().rect(SX,SY,SW,SH).fill(fgr))
  this.tvVale=C.cast.vale(face,'coat');this.tvVale.scale=4.2
  face.addChild(new PIXI.Graphics().rect(SX,SY+SH-70,SW,70).fill(0x9b3a3a).roundRect(SX+20,SY+20,110,40,6).fill(0xc0392b))
  this.scanG=new PIXI.Graphics();face.addChild(this.scanG)
  // cast
  this.alden=C.cast.alden(act);this.vale=C.cast.vale(act,'coat_torn')
  // fx
  this.fx=C.fx.make(fxl)
  const pw=this.pw=C.fx.powers(fxl,{refract:[sky,far,mid],under:fxb})
  const V=this.vale,Al=this.alden,shellC=t=>[V.x,V.y-235]
  const hand=a=>()=>[a.x+a.joints.wN[0],a.y+a.joints.wN[1]]
  this.shellC=shellC
  pw.rain({x:-2600,y:-1500,w:7200,h:1500,seed:3,density:1.4,angle:.1,
   bend:[{at:t=>this.flyC(t),r:255,from:15.6,to:17.6}],drips:[[-2400+420*5-34,-570],[-2400+420*6+34,-570]]})
  // A: ice fist (t0 0) from Alden's glove at x≈-640 to the left side of Vale's shell (Vale at 420, shell rx 215)
  pw.iceFist({t0:0,at:hand(Al),tx:420-212,ty:-300,size:.62,grow:[.35,1.25],launch:1.4,hit:1.75,seed:4,life:3.2})
  pw.shellRipple({t0:1.75,at:shellC,rx:215,ry:290,hx:420-212,hy:-300,seed:1})
  this.fx.flash({t0:1.75,x:420-215,y:-300,size:.8,seed:2}).dust({t0:1.8,x:420,y:0,size:1.1,dir:1,seed:5}).ring({t0:1.76,x:420,y:0,size:1,seed:2})
  // B: lightning (t0 3.2) from the raised hand to the pavement in front of Vale
  pw.lightning({t0:3.2,at:hand(Al),tx:150,ty:0,dur:.75,lead:.35,seed:7,size:1,life:2.2})
  this.fx.debris({t0:3.6,x:150,y:-6,size:.7,dir:1,seed:9,floor:0}).smoke({t0:3.7,x:150,y:-10,size:.9,seed:3,wind:.3,life:1.9})
  // C: fire punch (t0 5.6): the fist burns from the wind-up, Alden flies in, stops on the shell at 7.0
  pw.fire({t0:5.6,at:hand(Al),size:1.25,floor:0,seed:2,life:2.6})
  pw.shellRipple({t0:7.0,at:shellC,rx:215,ry:290,hit:()=>hand(Al)(),seed:3})
  this.fx.flash({t0:7.0,x:420-200,y:-330,size:.9,seed:5}).sparks({t0:7.0,x:420-210,y:-330,size:1,dir:-1.4,spread:1.6,seed:6}).ring({t0:7.0,x:420,y:0,size:.8,seed:3})
  // D: wind (t0 8.2) and pavement slabs lifting in front of Alden
  pw.wind({t0:8.2,x:300,y:-420,w:2400,h:700,dir:-.04,seed:2,life:3,leaves:12,paper:3})
  pw.stoneLift({t0:8.5,x:-50,y:0,n:5,spread:620,size:1,dur:1.6,seed:5,life:2.8})
  // E: gravity, one finger up (t0 11.2)
  pw.dustRing({t0:11.35,x:0,y:0,size:1.1,seed:3})
  pw.hangDrops({t0:11.2,at:()=>this.tip,r:165,n:60,stop:.7,seed:2,life:4.4,avoid:()=>this.headAv})
  pw.lift({t0:11.6,x:-420,y:0,obj:'stone',size:1.1,rise:300,spin:.35,seed:1,life:4})
  pw.lift({t0:11.75,x:-250,y:0,obj:'slab',size:.8,rise:420,spin:-.25,seed:4,life:3.9})
  pw.lift({t0:11.9,x:380,y:0,obj:'bin',size:1,rise:240,spin:.2,seed:6,life:3.7})
  pw.lift({t0:12.0,x:560,y:0,obj:'stone',size:.7,rise:360,spin:-.4,seed:8,life:3.6})
  pw.blackDot({t0:13.6,at:()=>[this.tip[0]+0,this.tip[1]-40],size:1.4,seed:1,life:2})
  pw.shell({at:shellC,rx:215,ry:290,from:0,to:8.2,seed:1})
  pw.shell({at:t=>this.flyC(t),rx:250,ry:250,from:15.6,to:17.6,flicker:.5,seed:2})
  // F: plank flight (rain bending around the body)
  this.flyC=t=>{const u=C.ease.inOut(C.clamp((t-15.6)/2));return [C.mix(-1300,1300,u),-520+Math.sin(u*Math.PI)*-60]}
  // G: cracks over the screen (t0 18.0) from a point on Vale's cheek
  pw.screenCracks({t0:18.0,x:SX,y:SY,w:SW,h:SH,px:SX+SW*.57,py:SY+SH*.36,size:1,dur:1.1,seed:3,life:2.1})
  this.tip=[0,-600]
 },
 draw(t,{stage,C}){
  const A=this.alden,V=this.vale,cam=stage.cam,P=C.cast.pose
  A.root.visible=V.root.visible=true;V.root.rotation=0;this.scr.visible=false
  Object.assign(cam,{x:0,y:-360,zoom:.82,rot:0,shake:0})
  if(t<3.2){ // A: ice fist
   const p=t<.3?P('float',{yaw:.5}):P('cast',{yaw:.55,armN:[C.key(t,[[0,40],[.35,88,'out'],[1.4,88],[1.55,98,'snap']]),4],handN:'fist',face:'cold',lean:t>1.4?-12:-6})
   A.set(-640,-70,p).draw(t)
   V.set(C.key(t,[[0,420],[1.75,420],[2.4,470,'snap']]),0,P(t<1.6?'stand':'brace',{yaw:-.55,face:t<1.6?'shock':'strain'})).draw(t)
   cam.shake=C.key(t,[[0,0],[1.75,0],[1.77,24,'snap'],[2.2,0]]);cam.x=C.key(t,[[0,-160],[1.4,-160],[1.8,0]])
  }else if(t<5.6){ // B: lightning
   const k=t-3.2
   A.set(-640,-70,P('cast',{yaw:.55,armN:[C.key(k,[[0,90],[.3,150,'out']]),C.key(k,[[0,4],[.3,-20]])],handN:'open',face:'cold'})).draw(t)
   V.set(470,0,P(k<.5?'brace':'cover_head',{yaw:-.55,face:'shock'})).draw(t)
   cam.shake=C.key(k,[[0,0],[.35,0],[.37,16,'snap'],[1.2,0]])
  }else if(t<8.2){ // C: fire punch
   const k=t-5.6,hitX=this.hitX||(this.hitX=(()=>{A.set(0,0,P('cast',{yaw:.55,armN:[92,0],handN:'fist'})).draw(0);return 420-208-A.joints.wN[0]})())
   const x=C.key(k,[[0,-900],[.5,-900],[1.4,hitX,'in'],[1.6,hitX-30,'out'],[2.6,hitX-120]])
   A.set(x,-60,P('cast',{yaw:.55,armN:[C.key(k,[[0,40],[.5,30],[1.3,92,'snap']]),C.key(k,[[0,90],[.5,110],[1.3,0,'snap']])],handN:'fist',face:'angry',lean:k>.5&&k<1.5?-18:-4,flare:1})).draw(t)
   V.set(C.key(k,[[0,470],[1.4,470],[1.9,510,'snap']]),0,P('brace',{yaw:-.55})).draw(t)
   cam.shake=C.key(k,[[0,0],[1.4,0],[1.42,26,'snap'],[1.9,0]]);cam.x=-120
  }else if(t<11.2){ // D: wind + stones
   const k=t-8.2
   A.set(-700,-70,P('cast',{yaw:.55,armN:[C.key(k,[[0,40],[.3,120,'out']]),-10],armF:[110,0],handN:'open',handF:'open',face:'cold',cape:1})).draw(t)
   V.set(620,0,P('brace',{yaw:-.55,flare:1})).draw(t);cam.x=-40
  }else if(t<15.6){ // E: one finger up
   const k=t-11.2;A.root.visible=false
   V.set(0,0,P('finger_up',{armN:[170,4],yaw:.25,face:'strain',crouch:.06+Math.abs(C.noise(t*9))*.02})).draw(t)
   const j=V.joints;this.tip=[V.x+j.wN[0],V.y+j.wN[1]-28];this.headAv=[{x:V.x+j.hc[0],y:V.y+j.hc[1],r:j.r+30},{x:V.x+j.wN[0],y:V.y+j.wN[1],r:40},{x:V.x+j.eN[0],y:V.y+j.eN[1],r:40}]
   Object.assign(cam,{x:0,y:-420,zoom:1.05})
  }else if(t<17.6){ // F: plank flight through the rain
   A.root.visible=false
   const [cx,cy]=this.flyC(t);V.root.rotation=Math.PI/2;V.set(cx-235,cy,P('skid',{yaw:-.5,face:'strain',float:1})).draw(t)
   Object.assign(cam,{x:cx*.6,y:-460,zoom:.95})
  }else{ // G: screen cracks
   A.root.visible=V.root.visible=false;this.scr.visible=true
   const S=this.S;this.tvVale.set(S.x+S.w*.52,S.y+S.h+1420,P('stand',{yaw:-.15,face:'strain'})).draw(t)
   this.scanG.clear();for(let y=S.y;y<S.y+S.h;y+=6)this.scanG.rect(S.x,y,S.w,2).fill({color:0x000000,alpha:.12})
   Object.assign(cam,{x:S.x+S.w/2,y:S.y+S.h/2+40,zoom:1.35,shake:C.key(t,[[0,0],[18,0],[18.02,14,'snap'],[18.5,0]])})
  }
  // lamp glows
  this.lamps.clear();for(let i=0;i<12;i++)for(let r=0;r<4;r++)this.lamps.circle(-2400+i*420,-552,22+r*16).fill({color:0xffb45a,alpha:.06})
  this.fx.update(t);this.pw.update(t)
 }})
