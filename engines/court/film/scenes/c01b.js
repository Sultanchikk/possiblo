// c01b: villain_body chunk 1, shots s031-s049 (film/villain_body/shots/c01.yml): the laundromat, the walk home,
// the man in the alley. Scene time 0 = c01 t 66.34 (s031). Three sets in one scene, shown per shot; the camera is the
// operator rig (lib/shotcam.js) with a hard cut per shot; C.post on every shot with depth of field on close-ups.
// Actors: Kirito (own body; 'apron' in the laundromat, 'walk_home' outside, hood up), Vale ('coat', whole, wet).
Court.scene({duration:32.38,fps:24,includes:['lib/shotcam.js','lib/post.js','sets/kit.js','fx/rain.js','props/cars.js',
 'sets/laundromat_pell.js','sets/street_night.js','sets/alley_bakery.js','cast/stick.js','cast/villain_body.js','fx/particles.js','fx/powers.js','fx/anime.js'],
 build({stage,C}){
  const T0=66.34,E=C.ease
  // ---- sets: record which stage layers each set creates, so a shot shows only its own set
  const mk=(fn)=>{const before=new Set(stage.layers);const s=fn();s._layers=stage.layers.filter(l=>!before.has(l));return s}
  const laund=this.laund=mk(()=>C.sets.laundromat_pell(stage,{}))
  const street=this.street=mk(()=>C.sets.street_night(stage,{rain:true,traffic:.35}))
  const alley=this.alley=mk(()=>C.sets.alley_bakery(stage,{rain:true}))
  for(const s of [laund,street,alley])s.state.dof=0 // depth of field comes from C.post
  // ---- actor layers (one per set, so each sits between its set's floor and foreground)
  const actL=mk(()=>({l:stage.layer('c01b_act_l',1)})),actS=mk(()=>({l:stage.layer('c01b_act_s',1)})),actA=mk(()=>({l:stage.layer('c01b_act_a',1)}))
  laund._layers.push(...actL._layers);street._layers.push(...actS._layers);alley._layers.push(...actA._layers)
  const fxA=stage.layer('c01b_fx_a',1);fxA._cast=true;alley._layers.push(fxA)
  const fxL=stage.layer('c01b_fx_l',1);fxL._cast=true;laund._layers.push(fxL)
  this.kL=C.cast.kirito(actL.l,'apron');this.kS=C.cast.kirito(actS.l,'walk_home');this.kA=C.cast.kirito(actA.l,'walk_home')
  this.vale=C.cast.vale(actA.l,'coat')
  // ---- Vale sitting on the asphalt, measured, not guessed:
  //  * legs: the shin angle is solved from the rig's own bone lengths so the soles and the bottom of the hips both rest
  //    exactly on the ground (y = 0), whatever the thigh angle;
  //  * arms: two-bone IK from the rig's exact shoulder points; the palm (not the wrist) lands on the knee top / the ground;
  //  * coat: the rig's coat is built for a standing body (its skirt hangs from standing hip height), so for sitting the
  //    rig coat is switched off and the coat is drawn here from the real joints: fronts on the torso, the skirt lying
  //    over the thighs and falling from the knee, the back of the skirt pooled flat on the ground behind him.
  {const V=this.vale,S0=V.spec,R=Math.PI/180
   this.valeCoat=S0.coat;V.spec=Object.assign({},S0,{coat:null})
   const h=S0.h,legL=h*.47*(S0.legs||1),thigh=legL*.52,shin=legL*.48,lw=h*.034*(S0.limb||1),legHalf=(lw*1.08+4)/2,hs=h*.05
   const L1=h*.17,L2=h*.155
   this.sit={h,legL,thigh,shin,lw,legHalf,hs,L1,L2}
   // shin angle so that foot.y - hip.y = legHalf (the hip limb's bottom edge sits on the ground with the soles)
   this.sitLeg=a=>{const c=C.clamp((legHalf-Math.cos(a*R)*thigh)/shin,-1,1),sh=Math.acos(c)/R;return [a,sh-a]}
   this.ik=(sx,sy,dir,tx,ty)=>{const dx=(tx-sx)*dir,dy=ty-sy,d=Math.min(Math.hypot(dx,dy),(L1+L2)*.995),base=Math.atan2(dx,dy)/R
    const al=Math.acos(C.clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))/R,be=Math.acos(C.clamp((L2*L2+d*d-L1*L1)/(2*L2*d),-1,1))/R
    return [base+al,-(al+be)]}
   // exact rig shoulder points (cast/stick.js: tw0 = sw*1.05 + h*.035, sN = shoulder + dir*tw0*.5, sF = shoulder - dir*tw0*.66)
   this.shoulders=(a)=>{const p=a.pose,u=Math.abs(p.yaw),dir=p.yaw<0?-1:1,sw=h*.085*(S0.shoulders||1)*(1-.55*u),tw0=sw*1.05+h*.035,sh=a.joints.shoulder
    return {dir,tw0,sN:[sh[0]+dir*tw0*.5,sh[1]+h*.012],sF:[sh[0]-dir*tw0*.66,sh[1]+h*.006]}}
   this.coatBack=new PIXI.Graphics();V.root.addChildAt(this.coatBack,0)
   this.coatFront=new PIXI.Graphics();V.root.addChildAt(this.coatFront,V.root.children.indexOf(V.g2))}
  // ---- props with volume: the tower cape on the counter (ivory, silver trim, real folds), the glass bottle in the alley
  this.capeG=new PIXI.Graphics();laund.anchors.counter.container.addChild(this.capeG) // on the counter top (counter layer coordinates)
  this.bottleG=new PIXI.Graphics();fxA.addChild(this.bottleG)
  this.glow=new PIXI.Graphics();this.glow.blendMode='add';fxA.addChild(this.glow)
  this.glowL=new PIXI.Graphics();this.glowL.blendMode='add';fxL.addChild(this.glowL)
  // ---- effects
  const pw=this.pw=C.fx.powers(fxA,{})
  const ov=this.ov=new PIXI.Container();stage.overlay.addChild(ov);this.pwO=C.fx.powers(ov,{}) // screen-space: the match-cut cracks
  this.pwO.screenCracks({t0:-.6,x:0,y:0,w:C.W,h:C.H,px:C.W*.55,py:C.H*.48,size:1.3,dur:.4,seed:7,life:.95})
  const an=this.an=C.fx.anime(stage)
  const V=this.vale
  // exact eye centres: the same construction as face() in cast/stick.js (35-unit head, each eye 0.42 rad off the face
  // centre on a sphere, eye line fy from the turn and the look; the look includes the rig's own noise drift)
  this.eyesOf=(a,t)=>{const j=a.joints,r=j.r,k=r/35,yaw=a.pose.yaw,u=Math.abs(yaw),A0=yaw*Math.PI/2,turn=Math.sin(u*Math.PI*.5)
   const look=(a.pose.look||0)+C.noise(t*.7+a.seed)*.35,fy=-turn*2+look*3,out=[]
   for(const d of [-1,1]){const th=A0+d*.42;if(Math.cos(th)<.22)continue;out.push([a.x+j.hc[0]+27*Math.sin(th)*k,a.y+j.hc[1]+fy*k])}
   return out}
  const eyes=t=>this.eyesOf(V,t)
  // grey soul light: s038-s040 strong, fading; again in s045
  pw.soulSmoke({t0:0,at:eyes,size:1,seed:3,life:40,strength:t=>{const a=t+T0;return a<78.24?0:a<84.5?C.clamp((a-78.3)/.3)*(a<82.8?1:C.clamp(1-(a-82.8)/1.2)):(a>91.41&&a<93.27?.8:0)}})
  // s044-s046: puddle water rises and hangs round the two of them, then falls at once
  pw.hangDrops({t0:90.01-T0-.55,at:()=>[V.x+120,V.y-170],r:170,n:46,stop:.5,seed:5,life:93.3-(90.01-T0-.55)-T0+.02,avoid:()=>this.av})
  this.fx=C.fx.make(fxA)
  this.fx.dust({t0:93.27-T0,x:300,y:0,size:.7,seed:4,cols:[0x6c7c96,0x9fb0cc,0xd6e2f2],life:.9}).ring({t0:93.27-T0,x:300,y:0,size:1.4,seed:2})
  // anime devices synced to camera moves
  an.focus({t0:90.05-T0,dur:.6,mode:'in',inner:380,alpha:.45,n:56,seed:2})
  an.flash({t0:90.05-T0,dur:.35,alpha:.2,color:0x9fc0ff})
  // ---- odometers (s034: 312 capes, s047: 4:00 on the call timer)
  this.odo=new PIXI.Container();stage.overlay.addChild(this.odo)
  const odoBox=new PIXI.Graphics();this.odo.addChild(odoBox);this.odoBox=odoBox
  this.odoTxt=new PIXI.Text({text:'',style:{fontFamily:'Arial Black, Arial',fontWeight:'900',fontSize:96,fill:0xfff3d6,stroke:{color:0x100b12,width:10},letterSpacing:6}})
  this.odoTxt.anchor.set(.5);this.odo.addChild(this.odoTxt)
  // ---- shot list (absolute c01 times), camera framing per shot; u = 0..1 in the shot
  const K=this.kL,KS=this.kS,KA=this.kA,head=a=>[a.x+a.joints.hc[0],a.y+a.joints.hc[1]]
  const S=(id,t0,dur,set,cam)=>({id,t0:t0-T0,t1:t0-T0+dur,set,cam})
  this.shots=[
   S('s031',66.34,1.4,'L',(u)=>({x:K.x+(K.joints.wN[0]+K.joints.wF[0])/2,y:-280,zoom:C.mix(3.0,3.25,E.sine(u)),rot:0})),                       // insert: hands fold the cape
   S('s032',67.74,1.5,'L',(u)=>{const [x,y]=head(K);return {x:x+60,y:y+150,zoom:C.mix(1.25,1.55,E.inOut(u)),rot:0}}),
   S('s033',69.24,1.62,'L',(u)=>({x:C.mix(150,250,E.sine(u)),y:-430,zoom:C.mix(.64,.7,E.sine(u)),rot:0})),   // wide, the window and tower
   S('s034',70.86,1.99,'L',(u)=>({x:C.mix(500,980,E.inOut(u)),y:-420,zoom:1.05,rot:0})),                   // pan along the rack
   S('s035',72.85,2.49,'L',(u)=>{const [x,y]=head(K);return {x:x-40,y:y+40,zoom:C.mix(2.5,2.95,E.inOut(u)),rot:0}}),
   S('s036',75.34,1.4,'S',(u)=>({x:C.mix(-150,150,u),y:-460,zoom:.62,rot:0})),                               // wide street
   S('s037',76.74,1.5,'A',(u)=>({x:KA.x+180,y:-360,zoom:1.05,rot:0})),                                       // track into the alley
   S('s038',78.24,1.4,'A',(u)=>{const [x,y]=head(V);return {x:x+40,y:y+60,zoom:C.mix(1.35,1.8,E.inOut(u)),rot:0}}),
   S('s039',79.64,1.5,'A',(u)=>{const f=C.shot.frame([V,KA],{pad:1.2});return {x:f.x,y:f.y,zoom:Math.min(1.3,f.zoom),rot:0}}),
   S('s040',81.14,1.68,'A',(u)=>{const [x,y]=head(V);return {x:x,y:y+10,zoom:C.mix(3,3.5,E.inOut(u)),rot:0}}),
   S('s041',82.82,1.67,'A',(u)=>{const [x,y]=head(KA);return {x:x-30,y:y+30,zoom:2.8,rot:0}}),
   S('s042',84.49,1.66,'A',(u)=>({x:120,y:-40,zoom:C.mix(3.6,3.8,u),rot:0})),                              // insert: the bottle lifts
   S('s043',86.15,3.86,'A',(u)=>{const f=C.shot.frame([V,KA],{pad:1.12,size:'medium'});return {x:f.x,y:f.y,zoom:C.mix(1.6,1.75,E.sine(u)),rot:0}}),
   S('s044',90.01,1.4,'A',(u)=>{const f=C.shot.frame([V,KA],{pad:1.1,size:'medium'});return {x:f.x,y:f.y-30,zoom:C.mix(1.4,2.0,E.out(u)),rot:-.02}}),
   S('s045',91.41,1.86,'A',(u)=>{const [x,y]=head(V);return {x:x+25,y:y+20,zoom:C.mix(3.3,3.5,u),rot:0}}),
   S('s046',93.27,1.4,'A',(u)=>({x:C.mix(550,700,u),y:-420,zoom:.72,rot:0})),
   S('s047',94.67,1.5,'S',(u)=>{const [x,y]=head(KS);return {x:x+80,y:y+170,zoom:C.mix(1.3,1.4,u),rot:0}}),
   S('s048',96.17,1.05,'A',(u)=>({x:900,y:-420,zoom:.7,rot:0})),
   S('s049',97.22,1.5,'A',(u)=>({x:C.mix(800,850,u),y:C.mix(-430,-400,u),zoom:C.mix(.66,.8,E.inOut(u)),rot:0})),
  ]
  this.T0=T0
  this.shotAt=t=>this.shots.find(s=>t>=s.t0&&t<s.t1)||this.shots[this.shots.length-1]
  this.rig=C.shot.rig(stage,t=>{const s=this.shotAt(t);return s.cam(C.clamp((t-s.t0)/(s.t1-s.t0)))},{drift:.8})
  for(const s of this.shots)this.rig.cut(s.t0)
  this.rig.hit(90.01-T0+.05,.35).hit(93.27-T0,.5)
  const post=this.post=C.post(stage,{grain:.04,vignette:.22,brightness:1.1})
  // the laundromat is a bright tube-lit room: no bloom wash and a lower exposure there; the night sets keep the lift
  post.grade=t=>this.shotAt(t).set==='L'?{brightness:.9,contrast:1.06,saturation:1.05}:{brightness:1.1,contrast:1.1,saturation:1.12}
  post.dof=t=>{const s=this.shotAt(t),z=stage.cam.zoom;return {focus:1,amount:z>2?.9:z>1.2?.45:.12}}
 },
 draw(t,{stage,C}){
  const T=t+this.T0,E=C.ease,P=(name,o)=>name==='sit'?C.cast.pose('stand',Object.assign({lean:-16,crouch:0,legN:this.sitLeg(122),legF:this.sitLeg(132),armN:[14,24],armF:[-8,30],head:-20,face:'pain',sit:1},o)):C.cast.pose(name,o),n=C.noise,sh=this.shotAt(t),u=C.clamp((t-sh.t0)/(sh.t1-sh.t0))
  for(const [s,key] of [[this.laund,'L'],[this.street,'S'],[this.alley,'A']])for(const l of s._layers)l.visible=sh.set===key
  const K=this.kL,KS=this.kS,KA=this.kA,V=this.vale
  // ================= laundromat (s031-s035)
  if(sh.set==='L'){
   let kx=-150,kp
   if(T<69.24){ // fold and stack: the arms fold the cape over in two beats, then stack it
    const f=((T-66.34)/1.45)%1,fold=E.inOut(C.clamp(f/.55)),back=E.inOut(C.clamp((f-.7)/.3))
    kp=P('fold',{yaw:.5,armN:[C.mix(70,40,fold-back),C.mix(30,60,fold-back)],armF:[C.mix(60,34,fold-back),C.mix(40,70,fold-back)],face:'calm',head:20,blink:0})}
   else if(T<70.86){kx=C.mix(520,700,E.inOut(C.clamp((T-69.24)/.8)));const ph=(T-69.24)*1.6,wk=T<70.1?C.cast.walk(ph,.6):{}
    kp=P('stand',Object.assign({yaw:.55,face:'neutral'},wk,T>70.1?{armN:[C.key(T,[[70.1,40],[70.5,150,'out']]),20],armF:[C.key(T,[[70.1,30],[70.5,140,'out']]),25],handN:'fist',handF:'fist'}:{}))}
   else if(T<72.85){const q=E.inOut(C.clamp((T-71.0)/1.8));kx=C.mix(560,780,q)+(this.laund.anchors.rack?0:0)
    kp=P('stand',Object.assign({yaw:.55,face:'neutral',lean:14},C.cast.walk((T-70.86)*1.4,.55),{armN:[78,18],armF:[72,22],handN:'fist',handF:'fist'}))
    this.laund.anchors.rack.container.x=1250+q*220}
   else{kx=1000;kp=P('stand',{yaw:.35,face:'smile',head:-12,look:-.6,talk:0})}
   if(T<72.85&&T>=70.86){}else if(T<70.86)this.laund.anchors.rack.container.x=1250;else this.laund.anchors.rack.container.x=1470
   K.set(kx,0,kp).draw(t)
   // the tower cape on the counter: ivory cloth with a silver trim; it folds over (s031-s032), then lies stacked
   const g=this.capeG;g.clear()
   if(T<70.0){const f=T<69.24?((T-66.34)/1.45)%1:1,fold=E.inOut(C.clamp(f/.55)),ct=this.laund.anchors.counter,cx=K.x+(K.joints.wN[0]+K.joints.wF[0])/2-ct.container.x,cy=ct.topY-ct.container.y-2,w=240,h=44
    const top=cy-h*.5,lift=Math.sin(fold*Math.PI)*70,flap=C.mix(w*.5,-w*.15,fold)
    // stack under it (already folded capes), then the cloth with its thickness and soft fold lines
    for(let i=0;i<3;i++){const y=cy+6-i*10;g.roundRect(cx-w*.55+260,y-10,w*.9,12,4).fill(i%2?0xe9e1d0:0xf1ebde).stroke({width:2.5,color:0x100b12});g.moveTo(cx-w*.5+262,y-4).lineTo(cx+w*.4+262,y-4).stroke({width:2,color:0xb9bec6})}
    g.poly([cx-w*.5,cy,cx+w*.5,cy,cx+w*.46,top,cx-w*.46,top]).fill(0xefe8da).stroke({width:3,color:0x100b12,join:'round'})
    g.moveTo(cx-w*.5,cy).lineTo(cx+w*.5,cy).stroke({width:4,color:0xb9bec6})
    for(let i=1;i<4;i++)g.moveTo(cx-w*.45+i*w*.22,top+3).quadraticCurveTo(cx-w*.43+i*w*.22,cy-8,cx-w*.47+i*w*.22,cy-2).stroke({width:1.6,color:0xc9bfa9})
    // the flap being folded: a cloth panel lifting over from the right edge to the left, its silver hem showing
    const px=cx+flap,py=top-lift*.6
    g.poly([cx+w*.5,top+2,cx+w*.5,cy,px,cy-4-lift*.2,px,py]).fill(fold<.5?0xe6dccb:0xf6f1e6).stroke({width:3,color:0x100b12,join:'round'})
    g.moveTo(px,py).lineTo(px,cy-4-lift*.2).stroke({width:4,color:0xb9bec6})
    // silver glint on the trim
    if(((T*3)%1)<.25)g.poly([px,py+8,px+4,py+12,px,py+16,px-4,py+12]).fill(0xffffff)}
   // TV flicker on his face (s035)
   this.glowL.clear();if(T>=72.85&&T<75.34){const [hx,hy]=[K.x+K.joints.hc[0],K.y+K.joints.hc[1]],f=.6+.4*Math.abs(n(T*7))
    for(let i=0;i<4;i++)this.glowL.circle(hx+18,hy-6,30+i*18).fill({color:0x9fc0ff,alpha:.06*f})}
   this.laund.state.flicker=1;this.laund.update(t)}
  // ================= street (s036, s047)
  if(sh.set==='S'){
   if(T<76.74){const q=(T-75.34)/1.4,x=C.mix(-700,700,q);KS.set(x,0,P('hands_pockets',Object.assign({yaw:.55,face:'neutral'},C.cast.walk(T*1.7,.7),{armN:[-6,20],armF:[-12,22]}))).draw(t)}
   else{const wave=Math.sin((T-94.67)*9)*.5+.5,chk=T>95.6
    KS.set(-40,0,P('stand',chk?{yaw:-.3,armN:[30,115],handN:'phone',face:'worried',head:14}:{yaw:.55,armN:[150+wave*20,10],armF:[30,110],handN:'open',handF:'phone',face:'shout'})).draw(t)}
   this.street.update(t)}
  // ================= alley (s037-s046, s048-s049)
  if(sh.set==='A'){
   const st=this.alley.state
   // Vale: slumped against the dumpster (s038-s045), writing on a scrap (s046); gone in s048-s049
   const vx=250
   let vp=P('sit',{yaw:.45,face:'pain',head:-28,blink:T<89?.0:0})
   if(T>=86.15&&T<90.01)vp=P('sit',{yaw:.45,face:'pain',head:-14,look:.2})
   if(T>=90.01&&T<93.27){ // grabs Kirito's wrist (declared contact): the near arm reaches up and right
    const r=E.snap(C.clamp((T-90.05)/.12));vp=P('sit',{yaw:.45,face:'angry',head:-4,lean:C.mix(-16,10,r),armN:[C.mix(20,100,r),C.mix(10,-10,r)],handN:'fist',talk:T>91.41&&T<93.2?Math.abs(n(T*14)):0})}
   if(T>=93.27)vp=P('sit',{yaw:.45,face:'pain',head:-30,armN:[60,70],armF:[40,80],handN:'point',handF:'open'})
   V.root.visible=T<96.17;V.set(vx,0,vp).draw(t)
   const placeArms=(grab)=>{const sd=this.sit,R=Math.PI/180,{dir,sN,sF}=this.shoulders(V),j=V.joints,hN=j.hN,hF=[hN[0]-dir*sd.h*.05*(1-.5*Math.abs(V.pose.yaw)),hN[1]]
     const a=V.pose.legN[0],kN=[hN[0]+Math.sin(a*R)*sd.thigh*dir,hN[1]+Math.cos(a*R)*sd.thigh]
     // the palm centre sits .45 hs along the forearm from the wrist; solve twice so the palm (radius .52 hs) rests on the surface
     const solve=(s0,px,py)=>{let tx=px,ty=py,ang;for(let k=0;k<3;k++){ang=this.ik(s0[0],s0[1],dir,tx,ty);const f=(ang[0]+ang[1])*R;tx=px-Math.sin(f)*dir*sd.hs*.45;ty=py-Math.cos(f)*sd.hs*.45}return ang}
     const out={}
     if(!grab)out.armN=solve(sN,kN[0]-dir*sd.hs*.3,kN[1]-sd.legHalf-sd.hs*.52)
     out.armF=solve(sF,hF[0]-dir*sd.h*.11,-sd.hs*.52)
     return out}
   const grab=T>=90.12&&T<93.27
   if(T<96.17){V.set(vx,0,Object.assign({},vp,placeArms(grab),grab?{}:{handN:'open'},{handF:'open'})).draw(t);vp=V.pose}
   // Kirito
   let kx=600,kp
   if(T<78.24){const q=C.clamp((T-76.74)/1.5);kx=C.mix(1350,900,q);kp=P('hands_pockets',Object.assign({yaw:-.55,face:'neutral'},C.cast.walk(T*1.7,.7),{armN:[-6,20],armF:[-12,22]}))
    if(q>.45&&q<.75)kp.legN=[45,-70]} // a long step over the puddle
   else if(T<82.82){kx=640;kp=P('stand',{yaw:-.55,face:T<81.14?'shock':'neutral',armN:T>=79.8?[C.key(T,[[79.8,20],[80.2,150,'out']]),80]:[8,10],handN:'open'})}
   else if(T<84.49){kx=640;kp=P('stand',{yaw:C.key(T,[[82.82,-.55],[83.5,.3,'inOut'],[84.2,-.3,'inOut']]),face:'shock',lean:-4})}
   else if(T<90.01){kx=C.key(T,[[86.15,700],[86.6,620,'out']]);kp=P('kneel',{yaw:-.55,armN:[40,110],handN:'phone',armF:[10,30],face:'worried',
     talk:(T>86.25&&T<86.93)||(T>87.03&&T<87.44)||(T>87.74&&T<89.51)?Math.abs(n(T*16)):0})}
   else if(T<93.27){kx=C.key(T,[[90.01,620],[90.25,540,'snap']]);kp=P('kneel',{yaw:-.55,lean:C.key(T,[[90.01,6],[90.25,26,'snap']]),armN:[C.key(T,[[90.01,60],[90.2,84,'snap']]),C.key(T,[[90.01,60],[90.2,14,'snap']])],handN:'phone',armF:[10,30],face:'shock',lean:-10})}
   else if(T<94.67){const q=C.clamp((T-93.3)/1.3);kx=C.mix(680,1250,E.in(q));kp=P('stand',Object.assign({yaw:.55,face:'shock'},C.cast.walk(T*2.6,1,1),{armN:[160,10],handN:'phone'}))}
   else if(T<97.22){const q=C.clamp((T-96.17)/1.05);kx=C.mix(1300,1080,E.out(q));kp=P('stand',Object.assign({yaw:-.55,face:'shock'},q<.8?C.cast.walk(T*1.6,.6):{}))}
   else{kx=1080;kp=P('stand',{yaw:C.key(T,[[97.22,-.55],[98,.5],[98.6,-.4]]),face:'sad'})}
   KA.set(kx,0,kp).draw(t)
   // the grab (s044-s045, declared contact): both near arms are solved with two-bone IK (rig lengths: upper .17 h,
   // forearm .155 h) to one meeting point between the two shoulders, so Vale's hand closes exactly on Kirito's wrist
   if(T>=90.12&&T<93.27){const R=Math.PI/180
    const shoulderOf=(a,pose)=>{const h=a.spec.h*a.scale,dir=pose.yaw<0?-1:1;a.set(a.x,a.y,Object.assign({},pose,{armN:[90,0]})).draw(t)
     return {s:[a.x+a.joints.eN[0]-h*.17*dir,a.y+a.joints.eN[1]],L1:h*.17,L2:h*.155,dir}}
    const ik=(q,tx,ty)=>{const dx=(tx-q.s[0])*q.dir,dy=ty-q.s[1],d=Math.min(Math.hypot(dx,dy),(q.L1+q.L2)*.995),base=Math.atan2(dx,dy)/R
     const al=Math.acos(C.clamp((q.L1*q.L1+d*d-q.L2*q.L2)/(2*q.L1*d),-1,1))/R,be=Math.acos(C.clamp((q.L2*q.L2+d*d-q.L1*q.L1)/(2*q.L2*d),-1,1))/R
     return q.dir>0?[base+al,-(al+be)]:[base-al,al+be]}
    const qv=shoulderOf(V,vp),qk=shoulderOf(KA,kp)
    // meeting point: on the line between the shoulders, a little below it, where both arms reach (Vale's 85 %)
    const vx2=qk.s[0]-qv.s[0],vy2=qk.s[1]-qv.s[1],D=Math.hypot(vx2,vy2),reachV=(qv.L1+qv.L2)*.85
    const reach=E.snap(C.clamp((T-90.12)/.1)),m=[qv.s[0]+vx2/D*reachV,qv.s[1]+vy2/D*reachV+30]
    const mv=[C.mix(qv.s[0]+qv.dir*50,m[0],reach),C.mix(qv.s[1]+110,m[1],reach)]
    KA.set(KA.x,KA.y,Object.assign({},kp,{armN:ik(qk,m[0]+qk.dir*-4,m[1]),handN:'phone'})).draw(t)
    V.set(vx,0,Object.assign({},vp,{armN:ik(qv,mv[0],mv[1]),handN:'fist'})).draw(t)}
   // the grab: Vale's hand on Kirito's wrist (snap the hand to the wrist while it holds)
   this.av=[{x:V.x+V.joints.hc[0],y:V.y+V.joints.hc[1],r:V.joints.r+28},{x:KA.x+KA.joints.hc[0],y:KA.y+KA.joints.hc[1],r:KA.joints.r+28}]
   // Vale's coat for the sitting body, from the real joints (local actor coordinates)
   {const cb=this.coatBack,cf=this.coatFront,sd=this.sit,R=Math.PI/180,INK=0x100b12,CO=this.valeCoat.col,LI=this.valeCoat.lining;cb.clear();cf.clear()
    if(V.root.visible){const {dir,tw0}=this.shoulders(V),j=V.joints,sh=j.shoulder,hN=j.hN,u=Math.abs(V.pose.yaw),hF=[hN[0]-dir*sd.h*.05*(1-.5*u),hN[1]]
     const a=V.pose.legN[0],kN=[hN[0]+Math.sin(a*R)*sd.thigh*dir,hN[1]+Math.cos(a*R)*sd.thigh],H=sd.h,half=sd.legHalf
     const F=(x)=>x*dir
     // back of the skirt, pooled flat on the asphalt behind the hips (behind the legs and body)
     const bk=[[hF[0]+F(-H*.03),hF[1]-H*.06],[hF[0]+F(-H*.15),-H*.025],[hF[0]+F(-H*.2),-1],[hN[0]+F(H*.08),-1],[hN[0]+F(H*.02),hN[1]-H*.04]]
     cb.poly(bk.flat()).fill(CO).stroke({width:3,color:INK,join:'round'})
     cb.moveTo(hF[0]+F(-H*.2),-1).lineTo(hN[0]+F(H*.08),-1).stroke({width:5,color:LI})
     // torso fronts: shoulders to the hips, open over the shirt, lapels, wine lining on the open edge
     const tw=tw0,shB=[sh[0]+F(-tw*.8),sh[1]+H*.012],shF=[sh[0]+F(tw*.64),sh[1]+H*.008],wB=[hF[0]+F(-H*.035),hF[1]-H*.035],wF=[hN[0]+F(H*.055),hN[1]-H*.035]
     const neck=[sh[0]+F(tw*.05),sh[1]-H*.01]
     cf.poly([shB,shF,wF,wB].flat()).fill(CO).stroke({width:3,color:INK,join:'round'})
     const vb=[C.mix(wB[0],wF[0],.6),C.mix(wB[1],wF[1],.6)-H*.05]
     cf.poly([[neck[0]+F(-H*.02),neck[1]+H*.02],[neck[0]+F(H*.035),neck[1]+H*.02],vb].flat()).fill(0x111116)
     cf.moveTo(neck[0]+F(-H*.02),neck[1]+H*.02).lineTo(vb[0],vb[1]).stroke({width:2.5,color:INK})
     cf.moveTo(neck[0]+F(H*.035),neck[1]+H*.02).lineTo(vb[0],vb[1]).lineTo(wF[0],wF[1]).stroke({width:4,color:LI})
     cf.poly([[neck[0]+F(-H*.03),neck[1]+H*.012],[neck[0]+F(H*.03),neck[1]+H*.008],[sh[0]+F(tw*.25),sh[1]+H*.035],[sh[0]+F(-tw*.45),sh[1]+H*.02]].flat()).fill(CO).stroke({width:2.5,color:INK})
     // front skirt: lies over the near thigh to the knee and falls from the knee to the ground
     const nrm=[Math.cos(a*R)*dir,-Math.sin(a*R)],up=(p,d)=>[p[0]-nrm[0]*d*dir,p[1]+nrm[1]*d]
     const sk=[wB,wF,up(kN,half+3),[kN[0]+F(H*.01),kN[1]-half],[kN[0]+F(-H*.02),-1],[hN[0]+F(H*.02),-1],[hF[0]+F(-H*.03),hF[1]-H*.02]]
     cf.poly(sk.flat()).fill(CO).stroke({width:3,color:INK,join:'round'})
     cf.moveTo(kN[0]+F(-H*.02),-1).lineTo(hN[0]+F(H*.02),-1).stroke({width:4,color:LI})
     for(let i=1;i<3;i++){const q=i/3;cf.moveTo(C.mix(wF[0],kN[0],q),C.mix(wF[1],kN[1],q)).quadraticCurveTo(C.mix(wF[0],kN[0],q)+F(-H*.01),C.mix(wF[1],0,.6),C.mix(hN[0],kN[0],q)+F(-H*.02),-3).stroke({width:2,color:0x000000,alpha:.35})}}}
   // light: phone screen on Kirito's face (s043), cold water light on both faces (s044-s045)
   this.glow.clear()
   const hk=[KA.x+KA.joints.hc[0],KA.y+KA.joints.hc[1]],hv=[V.x+V.joints.hc[0],V.y+V.joints.hc[1]]
   if(T>=86.4&&T<90.01)for(let i=0;i<4;i++)this.glow.circle(hk[0]-14,hk[1]+10,26+i*16).fill({color:0xbfe0ff,alpha:.07})
   if(T>=90.01&&T<93.27)for(const h of [hk,hv])for(let i=0;i<4;i++)this.glow.circle(h[0],h[1],30+i*20).fill({color:0x9fd4ff,alpha:.06})
   // the glass bottle beside him (lifts a centimetre and wobbles in s042; hangs in s044)
   const bg=this.bottleG;bg.clear()
   if(T<96.17){const lift=T>=84.6&&T<93.27?E.out(C.clamp((T-84.6)/.4))*14+(T>90.01?10:0):0,wob=lift?Math.sin(T*17)*.05:0,bx=110,by=-lift
    const P2=(x,y)=>{const c=Math.cos(wob),s=Math.sin(wob);return [bx+x*c-y*s,by+x*s+y*c]}
    const body=[[-13,0],[13,0],[14,-52],[6,-66],[5,-88],[-5,-88],[-6,-66],[-14,-52]].map(([x,y])=>P2(x,y)).flat()
    if(lift)bg.ellipse(bx,0,16-lift*.3,4).fill({color:0,alpha:.35})
    bg.poly(body).fill({color:0x2f6b4a,alpha:.85}).stroke({width:3,color:0x100b12,join:'round'})
    bg.poly([P2(-10,-6),P2(-4,-6),P2(-5,-50),P2(-11,-48)].flat()).fill({color:0xbfe8cf,alpha:.55})   // lit side, glass highlight
    bg.poly([P2(6,-4),P2(11,-4),P2(12,-50),P2(7,-52)].flat()).fill({color:0x123322,alpha:.6})        // shadow side
    bg.poly([P2(-5,-88),P2(5,-88),P2(5,-94),P2(-5,-94)].flat()).fill(0x7d7468).stroke({width:2,color:0x100b12})
    // beads of water rising off the puddle (s042)
    if(T>=84.6&&T<86.15)for(let i=0;i<9;i++){const q=((T-84.6)*.5+C.rand(i))%1,x=10+C.rand(i+3)*90,y=-q*36-2;bg.circle(x,y,3+C.rand(i+5)*2).fill(0xbcd2ea).stroke({width:1.2,color:0x100b12})}}
   // set state: sign flicker, the lid floats in s044, drops hang, tyre marks and tail lights in s048
   st.lidLift=T>=90.1&&T<93.27?E.out(C.clamp((T-90.1)/.4))*26:0
   const hang=T>=90.05&&T<93.27?E.out(C.clamp((T-90.05)/.5)):0;st.hang=hang;if(this.alley.anchors.rain)this.alley.anchors.rain.setHang(hang)
   st.tyreMarks=T>=96.17?1:0;st.tailLights=T>=96.17&&T<97.4?1-C.clamp((T-96.17)/1.2):0
   this.alley.update(t)}
  // ================= odometers
  const od=this.odo;od.visible=false
  if(T>=71.2&&T<72.85){const q=E.out(C.clamp((T-71.25)/1.1));od.visible=true;this.odoTxt.text=String(Math.round(312*q)).padStart(3,'0');od.position.set(1300,250);od.scale.set(1+.1*Math.max(0,1-(T-72.35)*6)*(q>=1?1:0))
   this.odoBox.clear().roundRect(-150,-70,300,140,18).fill({color:0x1d2433,alpha:.85}).stroke({width:6,color:0xfff3d6})}
  if(T>=95.3&&T<96.17){const q=E.out(C.clamp((T-95.3)/.6)),s=Math.round(240*q);od.visible=true;this.odoTxt.text=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');od.position.set(1350,300);od.scale.set(1)
   this.odoBox.clear().roundRect(-150,-70,300,140,18).fill({color:0x123a2a,alpha:.85}).stroke({width:6,color:0x8fe3b0})}
  // ================= camera, effects, post
  this.ov.alpha=C.clamp(1-t/.4) // the match cut: screen cracks dissolve into the cape folds
  this.rig.update(t)
  if(this.post.bloom)this.post.bloom.threshold=sh.set==='L'?.9:.52
  this.pw.update(t);this.fx.update(t);this.pwO.update(t);this.an.update(t);this.post.update(t)
 }})
