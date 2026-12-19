// c01m: villain_body chunk 1, shots s019-s030 (film/villain_body/shots/c01.yml): Vale holds the thrown screen on one
// finger, the crowd's hero is introduced, every screen calls Vale a monster, "Goodnight, Dorian", then the VHS rewind.
// Scene time 0 = c01 t 43.10 (s019). Set: plaza_night; operator rig (lib/shotcam.js) with a hard cut per shot;
// C.post on every shot, depth of field on close-ups, a brighter night grade. Never a warped character.
Court.scene({duration:23.24,fps:24,includes:['lib/shotcam.js','lib/post.js','sets/kit.js','fx/rain.js','props/cars.js','sets/plaza_night.js',
 'sets/plaza_angles.js','cast/stick.js','cast/villain_body.js','fx/particles.js','fx/powers.js','fx/anime.js'],
 build({stage,C}){
  const T0=this.T0=43.1,E=C.ease
  const set=this.set=C.sets.plaza_night(stage,{rain:true,fgCrowd:true});set.state.dof=0
  const L=set.layers
  // the torn screen: the set's giant LED screen, moved from the wall into the action space above Vale (thrown, caught)
  const scr=this.scr=set.anchors.screen;set.anchors.screen.setTorn(true)
  const held=stage.layer('c01m_screen',.985);held.addChild(scr.container);scr.container.scale.set(1.45)
  this.scrW=scr.w*1.45;this.scrH=scr.h*1.45
  const fxb=stage.layer('c01m_fxb',1),act=stage.layer('c01m_act',1),fxl=stage.layer('c01m_fx',1);fxl._cast=true
  this.vale=C.cast.vale(act,'coat_torn');this.alden=C.cast.alden(act)
  const pw=this.pw=C.fx.powers(fxl,{under:fxb,refract:[L.tower,L.stands].filter(Boolean)})
  const V=this.vale,A=this.alden
  pw.shell({at:t=>[V.x,V.y-235],rx:215,ry:290,seed:1,from:0,to:22,flicker:.25})
  // s020: the bubble round the raised hand stutters
  pw.shell({at:t=>this.tip?[this.tip[0],this.tip[1]+40]:[0,0],rx:70,ry:90,seed:4,from:45.08-T0,to:46.78-T0,flicker:.7})
  // s022 / s029: Alden's elements curl in his hands (fire near hand, a small ice gauntlet far hand), embers, frost haze
  const hN=()=>[A.x+A.joints.wN[0],A.y+A.joints.wN[1]],hF=()=>[A.x+A.joints.wF[0],A.y+A.joints.wF[1]]
  pw.fire({t0:51.76-T0,at:hN,size:.55,seed:3,life:1.4,shimmer:false})
  pw.iceFist({t0:51.76-T0-.6,at:hF,size:.16,grow:[.1,.7],launch:99,hit:100,seed:6,life:2})
  pw.fire({t0:63.2-T0,at:hN,size:C.mix(.5,.9,.5),seed:8,life:1.8})
  pw.iceFist({t0:63.08-T0-.5,at:hF,size:.2,grow:[.1,.8],launch:99,hit:100,seed:9,life:2.4})
  const an=this.an=C.fx.anime(stage)
  an.speed({t0:51.76-T0,dur:.45,dir:-Math.PI/2,alpha:.7})                       // whip pan up to Alden
  an.focus({t0:53.2-T0,dur:.5,mode:'in',inner:300,alpha:.5})                  // drone locks on
  an.focus({t0:59.74-T0,dur:1.5,mode:'hold',inner:520,alpha:.22,n:50})        // the eyes
  an.focus({t0:64.0-T0,dur:.5,mode:'in',inner:330,alpha:.55})                  // "Dorian."
  // ---- screen-space pieces: chalk stopwatch (s019), drone scope + lower third (s023), the street-screen insert (s024),
  //      camera flashes in the stands (s021), sweat drop (s026), the rewind and card (s030)
  const ov=this.ov=new PIXI.Container();stage.overlay.addChild(ov)
  this.chalk=new PIXI.Graphics();ov.addChild(this.chalk)
  const tst={fontFamily:'Comic Sans MS, Chalkboard, DejaVu Sans, sans-serif',fontWeight:'bold',fontSize:84,fill:0xf4f4ee,stroke:{color:0x1d2433,width:3}}
  this.chalkTxt=new PIXI.Text({text:'',style:tst});this.chalkTxt.anchor.set(.5);ov.addChild(this.chalkTxt)
  this.live=C.frame.live(stage,{label:'LIVE',bug:'CITYWATCH 24'})
  this.scope=new PIXI.Graphics();ov.addChild(this.scope)
  this.lower=new PIXI.Container();ov.addChild(this.lower)
  {const g=new PIXI.Graphics().rect(0,0,820,96).fill(0xc81f2c).rect(0,96,820,40).fill(0x0a0f1e);this.lower.addChild(g)
   const t1=new PIXI.Text({text:'DORIAN VALE',style:{fontFamily:'Arial Black, Arial',fontWeight:'900',fontSize:64,fill:0xffffff}});t1.position.set(24,12);this.lower.addChild(t1)
   const t2=new PIXI.Text({text:'MOST WANTED · LIVE FROM TOWER PLAZA',style:{fontFamily:'Arial',fontWeight:'bold',fontSize:24,fill:0x9fb4d8}});t2.position.set(24,104);this.lower.addChild(t2)
   this.lower.position.set(150,820)}
  // s024 insert: a giant street screen filling the frame (steel frame, LED face with Vale's real picture, banner, glitch)
  const ins=this.insert=new PIXI.Container();ov.addChild(ins)
  {const W=C.W,H=C.H,g=new PIXI.Graphics();ins.addChild(g)
   g.rect(0,0,W,H).fill(0x101420)
   g.rect(60,40,W-120,H-80).fill(0x22252d).stroke({width:6,color:0x0c0d12})
   for(let i=0;i<=10;i++){const x=60+i*(W-120)/10;g.circle(x,62,7).fill(0x8a909c);g.circle(x,H-62,7).fill(0x8a909c)}
   const ph=C.cast.photo(l=>C.cast.vale(l,'coat'),{w:900,h:780,pose:'stand',extra:{face:'cold',yaw:.2},scale:2.6,head:[.5,.36]})
   const sp=new PIXI.Sprite(ph.texture);sp.position.set(110,90);sp.width=780;sp.height=880;ins.addChild(sp)
   const bg2=new PIXI.Graphics().rect(890,90,W-1000,880).fill(0x0c1630);ins.addChildAt(bg2,1)
   const ban=new PIXI.Graphics().rect(900,260,W-1030,180).fill(0xc81f2c).rect(900,430,W-1030,14).fill(0x8e121c);ins.addChild(ban)
   const b1=new PIXI.Text({text:'DORIAN VALE',style:{fontFamily:'Arial Black, Arial',fontWeight:'900',fontSize:96,fill:0xfff3ef}});b1.position.set(930,280);ins.addChild(b1)
   const b2=new PIXI.Text({text:'MOST DANGEROUS MAN ALIVE',style:{fontFamily:'Arial Black, Arial',fontWeight:'900',fontSize:50,fill:0xffd6d6}});b2.position.set(930,480);ins.addChild(b2)
   const b3=new PIXI.Text({text:'DO NOT APPROACH · CALL THE TOWER',style:{fontFamily:'Arial',fontWeight:'bold',fontSize:34,fill:0x9fb4d8}});b3.position.set(930,560);ins.addChild(b3)
   const gt=C.lib.kit.tex(8,8,(c)=>{c.fillStyle='rgba(0,0,0,.5)';c.fillRect(0,6,8,2);c.fillRect(6,0,2,8)})
   const grid=new PIXI.TilingSprite({texture:gt,width:W-220,height:880});grid.position.set(110,90);ins.addChild(grid)
   this.glitch=new PIXI.Graphics();ins.addChild(this.glitch);this.insRain=new PIXI.Graphics();ins.addChild(this.insRain)}
  this.flashes=new PIXI.Graphics();this.flashes.blendMode='add';ov.addChild(this.flashes)
  this.sweat=new PIXI.Graphics();fxl.addChild(this.sweat)
  this.eyeRef=new PIXI.Graphics();fxl.addChild(this.eyeRef)
  this.vhs=new PIXI.Graphics();ov.addChild(this.vhs)
  this.card=new PIXI.Container();ov.addChild(this.card)
  {const g=new PIXI.Graphics().rect(0,0,C.W,C.H).fill(0x050608);this.card.addChild(g)
   const t=new PIXI.Text({text:'NINE DAYS EARLIER',style:{fontFamily:'Arial Black, Arial',fontWeight:'900',fontSize:92,fill:0xffffff,letterSpacing:4}});t.anchor.set(.5);t.position.set(C.W/2,C.H/2);this.card.addChild(t)}
  // ---- shots (absolute c01 times); u = 0..1 inside the shot; h(a) head of actor a
  const head=a=>[a.x+a.joints.hc[0],a.y+a.joints.hc[1]]
  const S=(id,t0,dur,cam)=>({id,t0:t0-T0,t1:t0-T0+dur,cam})
  this.shots=[
   S('s019',43.1,1.98,u=>({x:-60,y:-560,zoom:C.mix(.8,.86,E.sine(u)),rot:0})),
   S('s020',45.08,1.7,u=>({x:this.tip[0]-40,y:this.tip[1]+70,zoom:2.9,rot:.03})),
   S('s021',46.78,4.98,u=>({x:C.mix(-2600,2600,E.inOut(u)),y:-1150,zoom:.62,rot:0})),
   S('s022',51.76,1.4,u=>{const [x,y]=head(A);const q=E.inOut(C.clamp(u/.5));return {x:C.mix(60,x+60,q),y:C.mix(-1000,y+90,q),zoom:C.mix(1.1,1.9,q),rot:0}}),
   S('s023',53.16,2.18,u=>({x:0,y:-330,zoom:C.mix(1.05,1.7,E.inOut(u)),rot:.02})),
   S('s024',55.34,1.4,u=>({x:0,y:-330,zoom:1,rot:0})),
   S('s025',56.74,1.5,u=>({x:C.mix(-3300,1900,E.inOut(u)),y:-420,zoom:.75,rot:0})),
   S('s026',58.24,1.5,u=>{const [x,y]=head(V);return {x:x+20,y:y-20,zoom:C.mix(2.4,2.9,E.inOut(u)),rot:0}}),
   S('s027',59.74,1.5,u=>{const [x,y]=head(V);return {x:x+4,y:y-2,zoom:7,rot:0}}),
   S('s028',61.24,1.84,u=>{const [x,y]=head(V);return {x:C.mix(x+20,(x+this.tip[0])/2,E.inOut(C.clamp((u-.25)/.6))),y:C.mix(y,(y+this.tip[1])/2,E.inOut(C.clamp((u-.25)/.6))),zoom:2.4,rot:0}}),
   S('s029',63.08,1.86,u=>{const [x,y]=head(A);return {x:x+40,y:y+80,zoom:C.mix(2.3,2.9,E.inOut(u)),rot:0}}),
   S('s030',64.94,1.4,u=>({x:-60,y:-560,zoom:.8,rot:0})),
  ]
  this.shotAt=t=>this.shots.find(s=>t>=s.t0&&t<s.t1)||this.shots[this.shots.length-1]
  this.tip=[60,-640];this.scrTop=-1900
  this.rig=C.shot.rig(stage,t=>{const s=this.shotAt(t);return s.cam(C.clamp((t-s.t0)/(s.t1-s.t0)))},{drift:.8})
  for(const s of this.shots)this.rig.cut(s.t0)
  this.rig.hit(45.6-T0,.35).hit(51.76-T0,.3)
  const post=this.post=C.post(stage,{grain:.04,vignette:.18,brightness:1.18,contrast:1.08})
  post.dof=t=>({focus:1,amount:stage.cam.zoom>2?.85:stage.cam.zoom>1.3?.35:.08})
  post.speed(51.76-T0,52.25-T0,[0,1]).speed(56.74-T0,58.2-T0,[1,0])
 },
 draw(t0,{stage,C}){
  const E=C.ease,P=C.cast.pose,n=C.noise,T0=this.T0
  // s030 rewind: the last 1.4 s replay the chunk backwards fast (rain falls up, the picture runs back), then the card
  let T=t0+T0,rew=0
  if(T>=64.94){const q=C.clamp((T-64.94)/.95);rew=1;T=C.mix(64.9,43.2,E.in(q))}
  const t=T-T0,sh=this.shotAt(t),u=C.clamp((t-sh.t0)/(sh.t1-sh.t0)),V=this.vale,A=this.alden
  // ---------- Vale: one finger up under the screen, trembling; eyes go to his own hand in s028
  const tr=n(T*23)*2.2+n(T*31+4)*1.4
  const look=T>=61.24&&T<63.08?E.inOut(C.clamp((T-61.6)/.8)):0
  const vp=P('finger_up',{armN:[172,2],yaw:.25,face:T>=61.24&&T<63.08?'shock':'strain',crouch:.08+Math.abs(n(T*9))*.025,head:-14-look*18,look:-look*.8,
   talk:0,legN:[22+tr*.5,-16],legF:[-18,-6]})
  V.set(tr*.6,0,vp).draw(T)
  const j=V.joints;this.tip=[V.x+j.wN[0]+2,V.y+j.wN[1]-30];this.scrTop=this.tip[1]-this.scrH-60 // Alden floats above the screen's top edge
  // the screen rests on the fingertip by its bottom edge, tilted, trembling with the arm
  const rot=-.09+n(T*2)*.01+tr*.002,sc=this.scr.container,hw=this.scrH/2
  sc.rotation=rot;sc.position.set(this.tip[0]+Math.sin(rot)*hw-40,this.tip[1]-Math.cos(rot)*hw)
  this.scr.setCrack(T<45.6?.62:C.mix(.62,.86,E.snap(C.clamp((T-45.6)/.12))),-120,140);this.scr.update(T)
  // ---------- Alden: floats high in s022; close in s029 (smile on "Goodnight,", flat on "Dorian.")
  const flat=T>=64.0
  A.set(C.mix(260,300,n(T*.4)),C.mix(this.scrTop-420,this.scrTop-440,n(T*.5+3)),P('float',{yaw:.55,face:T>=63.08?(flat?'cold':'smile'):'smile',armN:[62,30],armF:[-48,50],handN:'open',handF:'open',cape:.3,
   talk:T>=63.18&&T<64.85?Math.abs(n(T*15)):0,lean:flat?4:0})).draw(T)
  A.root.visible=(sh.id==='s022'||sh.id==='s029')
  // ---------- set state
  this.set.state.crowdMode='live';this.set.layers.fgCrowd.visible=sh.id==='s025'
  // ---------- overlays
  const ov=this.ov,W=C.W,H=C.H
  // chalk stopwatch beside him (s019): the circle draws itself, "3:00" ticks to "2:59"
  this.chalk.clear();this.chalkTxt.visible=false
  if(sh.id==='s019'){const q=E.out(C.clamp((T-43.2)/.6)),cx=1420,cy=420,r=150
   this.chalk.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*q).stroke({width:9,color:0xf4f4ee,alpha:.9,cap:'round'})
   this.chalk.rect(cx-22,cy-r-44,44,28).stroke({width:7,color:0xf4f4ee});this.chalk.moveTo(cx+r*.75,cy-r*.75).lineTo(cx+r*.95,cy-r*.95).stroke({width:7,color:0xf4f4ee})
   const hand=-Math.PI/2+(T>44.3?.09:0);this.chalk.moveTo(cx,cy).lineTo(cx+Math.cos(hand)*r*.8,cy+Math.sin(hand)*r*.8).stroke({width:6,color:0xf4f4ee,cap:'round'})
   this.chalkTxt.visible=q>.6;this.chalkTxt.text=T>44.3?'2:59':'3:00';this.chalkTxt.position.set(cx,cy+r+70);this.chalkTxt.scale.set(T>44.3&&T<44.45?1.12:1)}
  // drone POV (end of s022, all of s023): live frame + round scope + lower third
  const pov=(sh.id==='s022'&&u>.72)||sh.id==='s023'
  this.live.container.visible=pov;if(pov)this.live.update(T-T0)
  this.scope.clear();this.lower.visible=sh.id==='s023'&&T>53.6
  if(pov){const R=470;this.scope.rect(0,0,W,H).fill({color:0x000000,alpha:.55}).circle(W/2,H/2,R).cut()
   this.scope.circle(W/2,H/2,R).stroke({width:4,color:0xffffff,alpha:.8});for(let i=0;i<4;i++){const a=i*Math.PI/2;this.scope.moveTo(W/2+Math.cos(a)*(R-40),H/2+Math.sin(a)*(R-40)).lineTo(W/2+Math.cos(a)*(R+30),H/2+Math.sin(a)*(R+30)).stroke({width:4,color:0xffffff,alpha:.8})}
   if(sh.id==='s023'){const lk=E.snap(C.clamp((T-53.3)/.25));this.scope.rect(W/2-170+lk*40,H/2-260+lk*60,340-lk*80,480-lk*120).stroke({width:4,color:0xff3a3a,alpha:.9})}
   this.lower.x=C.mix(-900,150,E.out(C.clamp((T-53.6)/.35)))}
  // street-screen insert (s024): glitch band rolling down, rain streaks in front
  this.insert.visible=sh.id==='s024'
  if(sh.id==='s024'){const gy=((T-55.34)*620)%H;this.glitch.clear().rect(110,gy,W-220,46).fill({color:0x9fd4ff,alpha:.25}).rect(110,gy+10,W-220,6).fill({color:0xffffff,alpha:.35})
   if(((T*12)|0)%7===0)this.glitch.rect(110,gy-30,W-220,20).fill({color:0xff3030,alpha:.2})
   this.insRain.clear();for(let i=0;i<70;i++){const x=C.rand(i)*W,y=((T*2400*(0.8+C.rand(i+3)*.4)+C.rand(i+7)*H)%(H+200))-100;this.insRain.moveTo(x,y).lineTo(x-16,y+90).stroke({width:2.5,color:0xcfe0ff,alpha:.45})}}
  // camera flashes in the stands (s021, s025)
  this.flashes.clear();if(sh.id==='s021'||sh.id==='s025'){for(let i=0;i<14;i++){const ph=(T*1.7+C.rand(i)*7)%1;if(ph>.08)continue;const k=Math.floor(T*1.7+C.rand(i)*7);const x=C.rand(i*7+k)*W,y=(sh.id==='s021'?200:600)+C.rand(i*3+k)*300
   for(let r=0;r<3;r++)this.flashes.circle(x,y,10+r*18).fill({color:0xffffff,alpha:.35*(1-ph/.08)})}}
  // sweat drop at his temple (s026)
  this.sweat.clear();if(sh.id==='s026'){const [hx,hy]=[V.x+j.hc[0],V.y+j.hc[1]],q=((T-58.3)*.8)%1,y=hy-j.r*.4+q*j.r*1.1
   this.sweat.moveTo(hx+j.r*.82,y-12).quadraticCurveTo(hx+j.r*.82+7,y,hx+j.r*.82,y+7).quadraticCurveTo(hx+j.r*.82-7,y,hx+j.r*.82,y-12).fill(0xcfe6ff).stroke({width:2,color:0x100b12})
   this.sweat.circle(hx+j.r*.82-2,y-1,2).fill(0xffffff)}
  // eye reflections: the cracked screen as a tiny bright quad in each eye (s027)
  this.eyeRef.clear();if(sh.id==='s027'){const r=j.r,[hx,hy]=[V.x+j.hc[0],V.y+j.hc[1]]
   for(const d of [-1,1]){const ex=hx+d*r*.33+r*.12,ey=hy+r*.02;this.eyeRef.poly([ex-5,ey-5,ex+5,ey-6,ex+6,ey+2,ex-4,ey+3]).fill({color:0xbfd4ff,alpha:.9});this.eyeRef.moveTo(ex-3,ey-4).lineTo(ex+3,ey+1).stroke({width:.8,color:0x100b12})}}
  // VHS rewind (s030): scan lines, tracking band, a tape-stop judder; then the card
  this.vhs.clear();this.card.visible=false
  if(rew){const tt=t0+T0,q=C.clamp((tt-64.94)/.95)
   for(let y=0;y<H;y+=4)this.vhs.rect(0,y,W,1.5).fill({color:0x000000,alpha:.25})
   const by=(tt*1700)%H;this.vhs.rect(0,by,W,70).fill({color:0xffffff,alpha:.12});for(let i=0;i<30;i++){const x=C.rand(i+Math.floor(tt*24))*W;this.vhs.rect(x,by+C.rand(i*3)*70,40+C.rand(i)*120,3).fill({color:0xffffff,alpha:.5})}
   this.vhs.rect(0,0,W,H).fill({color:0x3050a0,alpha:.12})
   const rt=new PIXI.Text({text:'◀◀',style:{fontFamily:'DejaVu Sans, Arial',fontSize:64,fill:0xffffff}});
   if(!this.rwTxt){this.rwTxt=rt;rt.position.set(90,70);ov.addChild(rt)}this.rwTxt.visible=q<1
   if(tt>=65.89){this.card.visible=true;this.rwTxt.visible=false}}else if(this.rwTxt)this.rwTxt.visible=false
  // ---------- camera, world, post
  this.rig.update(t)
  if(rew)stage.cam.x+=n(t0*40)*20
  this.set.update(T);this.pw.update(t);this.an.update(t);this.post.update(t)
 }})
