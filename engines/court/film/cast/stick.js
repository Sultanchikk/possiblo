// Court stickman rig for PixiJS v8 (the film's cast).
// Look: Court (engines/court/promenade/rig.js): black round head with white face lines, dark limbs with
// round caps and a warm rim, flat-coloured clothes with an ink edge.
// Units: pixels of the action plane; feet on y = 0; height h in px (1 m = 240 px).
// Pose angles in degrees from straight down; positive swings toward the facing direction.
// Limbs are named near/far (to the camera), not left/right: N = near, F = far.
(function(){
const C=window.Court,{sin,cos,abs,max,min,PI,hypot,atan2}=Math
const R=PI/180
const INK=0x100b12,FACE=0xfff9ec
const hex=C.hex

// ---- poses (all optional keys; missing keys take STAND)
const STAND={yaw:.55,lean:0,bob:0,crouch:0,head:0,
 armN:[8,10],armF:[-6,8],legN:[4,-2],legF:[-4,2],
 handN:'relax',handF:'relax',face:'neutral',blink:0,talk:0,look:0,flare:0,cape:0,wind:0,float:0}
const P=C.cast.poses={
 stand:{},
 brace:{lean:12,crouch:.18,armN:[62,88],armF:[50,96],legN:[38,-46],legF:[-30,-8],handN:'open',handF:'open',face:'strain'},
 skid:{lean:-14,crouch:.25,armN:[60,50],armF:[-40,30],legN:[44,-30],legF:[-38,-20],handN:'open',handF:'fist',face:'strain',flare:1},
 float:{lean:0,armN:[6,4],armF:[-4,6],legN:[2,0],legF:[-2,2],handN:'relax',handF:'relax',face:'smile',float:1},
 cast:{lean:-6,armN:[92,4],armF:[-14,20],legN:[2,0],legF:[-2,2],handN:'open',handF:'relax',face:'cold',float:1},
 surrender:{armN:[70,105],armF:[60,110],handN:'open',handF:'open',face:'shock'},
 finger_up:{lean:-4,crouch:.06,armN:[150,26],armF:[14,30],legN:[16,-10],legF:[-14,-4],handN:'point_up',handF:'fist',face:'strain'},
 point:{armN:[92,2],handN:'point',face:'shout'},
 phone:{armN:[30,120],handN:'phone',face:'shock'},
 cheer:{armN:[160,15],armF:[150,20],handN:'fist',handF:'fist',face:'smile'},
 cover_head:{lean:14,crouch:.2,armN:[130,95],armF:[120,100],handN:'open',handF:'open',face:'shock'},
 fold:{lean:14,armN:[40,50],armF:[34,56],handN:'open',handF:'open',head:16,face:'calm'},
 hands_pockets:{armN:[-6,20],armF:[-12,22],handN:'hidden',handF:'hidden'},
 slump:{lean:-30,crouch:.62,armN:[20,10],armF:[-10,10],legN:[80,-90],legF:[70,-100],head:-24,face:'pain'},
 thrown:{lean:-70,legN:[-25,-20],legF:[20,-35],armN:[150,-20],armF:[120,-30],head:-20,face:'pain',float:1}, // flying backwards through the air (body near horizontal, limbs trailing)
 kneel:{lean:6,crouch:.45,legN:[90,-90],legF:[-12,-118],armN:[30,30],armF:[0,10],face:'pain'},
}
C.cast.pose=(name,extra)=>Object.assign({},STAND,P[name]||{},extra||{})
// walk cycle: phase in turns; returns limb angles to merge into a pose
C.cast.walk=(phase,amp=1,run=0)=>{
 const s=sin(phase*2*PI),c=cos(phase*2*PI),k=amp*(1+run*.8)
 const leg=u=>[28*k*u,-(8+34*k*max(0,-sin((phase*2*PI)+(u>0?0:PI))*1))-run*30]
 return {legN:[30*k*s,-6-38*k*max(0,-c)-run*25],legF:[-30*k*s,-6-38*k*max(0,c)-run*25],
  armN:[-26*k*s,12+run*60],armF:[26*k*s,12+run*60],bob:-abs(c)*6*k,lean:run*16}
}

// ---- drawing helpers
function seg(g,a,b,w,col,rim,rimCol=0xffc993){
 if(rim){g.moveTo(a[0]+rim,a[1]-rim*.3).lineTo(b[0]+rim,b[1]-rim*.3).stroke({width:w+3,color:rimCol,cap:'round',alpha:.85})}
 g.moveTo(a[0],a[1]).lineTo(b[0],b[1]).stroke({width:w+4,color:INK,cap:'round'})
 g.moveTo(a[0],a[1]).lineTo(b[0],b[1]).stroke({width:w,color:col,cap:'round'})
}
function limb(g,a,b,c,w,col,rim,rimCol=0xffc993){
 const go=(dx,dy)=>g.moveTo(a[0]+dx,a[1]+dy).lineTo(b[0]+dx,b[1]+dy).lineTo(c[0]+dx,c[1]+dy)
 if(rim){go(rim,-rim*.3).stroke({width:w+3,color:rimCol,cap:'round',join:'round',alpha:.85})}
 go(0,0).stroke({width:w+4,color:INK,cap:'round',join:'round'})
 go(0,0).stroke({width:w,color:col,cap:'round',join:'round'})
}
const pt=(o,len,ang,dir)=>[o[0]+sin(ang*R)*len*dir,o[1]+cos(ang*R)*len]
function poly(g,pts,fill,edge=INK,w=3,alpha=1){g.poly(pts.flat()).fill({color:fill,alpha});if(edge!==null)g.poly(pts.flat()).stroke({width:w,color:edge,join:'round'})}

// hand at point p, direction ang (deg from down), dir facing, size s
function hand(g,p,ang,dir,s,kind,col){
 if(kind==='hidden')return
 const a=ang*R,ux=sin(a)*dir,uy=cos(a),nx=-uy*dir,ny=ux*dir
 const at=(f,l)=>[p[0]+ux*f+nx*l,p[1]+uy*f+ny*l]
 const palm=at(s*.45,0)
 g.circle(palm[0],palm[1],s*.52).fill(INK)
 g.circle(palm[0],palm[1],s*.42).fill(col)
 const finger=(off,len,bend)=>{const b=at(s*.75,off),m=at(s*.75+len*.6,off+bend*.4),e=at(s*.75+len,off+bend)
  g.moveTo(b[0],b[1]).lineTo(m[0],m[1]).lineTo(e[0],e[1]).stroke({width:s*.24,color:INK,cap:'round',join:'round'})
  g.moveTo(b[0],b[1]).lineTo(m[0],m[1]).lineTo(e[0],e[1]).stroke({width:s*.13,color:col,cap:'round',join:'round'})}
 if(kind==='fist'){g.circle(palm[0]+ux*s*.3,palm[1]+uy*s*.3,s*.5).fill(INK);g.circle(palm[0]+ux*s*.3,palm[1]+uy*s*.3,s*.4).fill(col)
  for(let i=-1;i<=1;i++){const k=at(s*.78,i*s*.2);g.moveTo(k[0],k[1]).lineTo(k[0]+nx*s*.04,k[1]+ny*s*.04).stroke({width:2,color:INK})};return}
 if(kind==='point'||kind==='point_up'){finger(s*.12,s*1.1,0);const t=at(s*.5,-s*.42);g.moveTo(palm[0],palm[1]).lineTo(t[0],t[1]).stroke({width:s*.24,color:INK,cap:'round'});
  g.circle(at(s*.62,-s*.05)[0],at(s*.62,-s*.05)[1],s*.36).fill(INK);return}
 if(kind==='phone'){const c=at(s*.85,0);g.roundRect(c[0]-s*.32,c[1]-s*.6,s*.64,s*1.15,s*.1).fill(INK);g.roundRect(c[0]-s*.25,c[1]-s*.52,s*.5,s*.98,s*.06).fill(0x9fd4ff);finger(-s*.2,s*.5,s*.2);return}
 const spread=kind==='open'?1:kind==='relax'?.35:.6
 for(let j=0;j<4;j++){const u=j-1.5;finger(u*s*.2,s*(.7+(j===1||j===2?.12:0)),u*s*.16*spread+(kind==='relax'?s*.18:0))}
 const t0=at(s*.35,-s*.35),t1=at(s*.55,-s*(.7+.25*spread))
 g.moveTo(t0[0],t0[1]).lineTo(t1[0],t1[1]).stroke({width:s*.26,color:INK,cap:'round'})
 g.moveTo(t0[0],t0[1]).lineTo(t1[0],t1[1]).stroke({width:s*.14,color:col,cap:'round'})
}

function shadeOf2(c){const r=(c>>16&255)*.78,gg=(c>>8&255)*.78,b=(c&255)*.84;return (r<<16)|(gg<<8)|b}
function shoe(g,p,dir,s,col,sole){
 const toe=p[0]+dir*s*1.25,heel=p[0]-dir*s*.45
 g.moveTo(heel,p[1]).lineTo(heel,p[1]-s*.5).quadraticCurveTo(p[0],p[1]-s*.75,toe-dir*s*.2,p[1]-s*.42).quadraticCurveTo(toe+dir*s*.08,p[1]-s*.2,toe,p[1]).closePath().fill(col).stroke({width:3,color:INK,join:'round'})
 g.rect(min(heel,toe),p[1]-s*.13,abs(toe-heel),s*.13).fill(sole)
}

// ---- face on a black head (Court style), yaw shifts the features
function face(g,c,r,yaw,f,blink,talk,lookY){
 // Port of the Court head (engines/court/promenade/rig.js head()): features are laid out on a 35-unit head,
 // the far eye slides across and squashes, the near eye squashes away past 3/4, the mouth slides and narrows.
 const s=1,u=abs(yaw),k=r/35,clamp=C.clamp,mix=C.mix,A0=yaw*PI/2,sgn=yaw<0?-1:1
 const side=clamp((u-.4)/.28),turn=sin(u*PI*.5)
 const mood={neutral:0,calm:0,cold:0,smile:2,happy:1,shock:3,shout:3,strain:5,angry:5,pain:6,sad:7}[f]??0
 const fy=(mood===1?2:0)-turn*2+(lookY||0)*3
 const X=x=>c[0]+s*x*k,Y=y=>c[1]+y*k
 const W=FACE
 const line=(pts,w)=>{g.moveTo(X(pts[0]),Y(pts[1]));for(let i=2;i<pts.length;i+=2)g.lineTo(X(pts[i]),Y(pts[i+1]));g.stroke({width:w*k,color:W,cap:'round',join:'round'})}
 const quad=(x0,y0,cx,cy,x1,y1,w)=>{g.moveTo(X(x0),Y(y0)).quadraticCurveTo(X(cx),Y(cy),X(x1),Y(y1)).stroke({width:w*k,color:W,cap:'round'})}
 const oval=(x,y,a,b,col)=>g.ellipse(X(x),Y(y),a*k,b*k).fill(col)
 for(const d of [-1,1]){
  // eyes sit on a sphere: each eye is 24 degrees off the face centre; the far one foreshortens and hides past the edge
  const th=A0+d*.42,vis=cos(th)
  if(vis<.22)continue
  const ex=27*sin(th),sq=Math.max(.25,vis)**.8
  const e=(x,y)=>[ex+x*sq,fy+y]
  const L=(pts,w)=>line(pts.flatMap((v,i)=>i%2?[]:e(v,pts[i+1])),w)
  const Q=(x0,y0,cx,cy,x1,y1,w)=>{const A=e(x0,y0),B=e(cx,cy),D=e(x1,y1);quad(A[0],A[1],B[0],B[1],D[0],D[1],w)}
  // brows: angry/strain slope inward-down, sad/pain inward-up, shock raised high
  if(mood===5)L([-5,-11+d*2.3,5,-11-d*2.3],2.8)
  else if(mood===6||mood===7)L([-5,-11-d*1.8,5,-11+d*1.4],2.6)
  else if(mood===3)Q(-5,-13,0,-16,5,-13,2.6)
  else if(f==='cold')L([-5,-9,5,-9],2.6)
  else Q(-5,-11,0,-12.5,5,-11,2.4)
  if(blink>.5){L([-4,0,4,0],2.65);continue}
  if(mood===2){Q(-4.8,1,0,-6,4.6,1,3.2);continue}
  if(mood===1){oval(...e(0,0),3.4*sq,3.7,W);continue}
  if(mood===6){Q(-4.5,-2,0,2.5,4.5,-2,3);continue}
  if(mood===3){const A=e(0,0);oval(A[0],A[1],5*sq,5.8,W);oval(A[0]+.3*sq*sgn,A[1],2.45*sq,3.25,INK);continue}
  if(f==='calm'||f==='cold'){const P0=e(-5,0),P1=e(5,0),Pc=e(0,f==='cold'?4:5);g.moveTo(X(P0[0]),Y(P0[1])).lineTo(X(P1[0]),Y(P1[1])).quadraticCurveTo(X(Pc[0]),Y(Pc[1]),X(P0[0]),Y(P0[1])).fill(W);continue}
  // neutral eye: a half-moon with a flat upper lid (no separate lid stroke, so it never reads as a T when foreshortened)
  {const P0=e(-5,-1.6),P1=e(5,-1.6),Pc=e(0,7.2);g.moveTo(X(P0[0]),Y(P0[1])).lineTo(X(P1[0]),Y(P1[1])).quadraticCurveTo(X(Pc[0]),Y(Pc[1]),X(P0[0]),Y(P0[1])).fill(W)}
 }
 // mouth: slides toward the turn, narrows, tilts a little
 const cx=27*sin(A0),my=fy+16,sx=Math.max(.45,cos(A0))**.6,sy=1-.1*turn,rot=-.12*sin(A0)
 const m=(x,y)=>[cx+(x*sx)*Math.cos(rot)-(y*sy)*Math.sin(rot),my+(x*sx)*Math.sin(rot)+(y*sy)*Math.cos(rot)]
 const MQ=(x0,y0,qx,qy,x1,y1,w)=>{const A=m(x0,y0),B=m(qx,qy),D=m(x1,y1);quad(A[0],A[1],B[0],B[1],D[0],D[1],w)}
 if(f==='angry'){const pts=[-7,1,-3.5,-2.5,0,1,3.5,-2.5,7,1].flatMap((v,i,a)=>i%2?[]:m(v,a[i+1]));line(pts,2.6);return}
 if(f==='shock'){const A=m(0,1);oval(A[0],A[1],5*sx,5.4,W);oval(A[0],A[1]+.4,2.6*sx,2.9,INK);return}
 if(f==='shout'||talk>.05){const o=f==='shout'?1:C.clamp(talk);const A=m(0,0),B=m(-7,0),D=m(7,-.8)
  g.moveTo(X(B[0]),Y(B[1])).quadraticCurveTo(X(A[0]),Y(A[1]+4),X(D[0]),Y(D[1])).quadraticCurveTo(X(A[0]),Y(A[1]+4+o*10),X(B[0]),Y(B[1])).fill(W)
  if(o>.4)g.ellipse(X(A[0]),Y(A[1]+3+o*5),3.4*sx*k,o*3*k).fill(0x3a1020);return}
 if(mood===5){MQ(-6,1.5,0,-2,6,1.5,2.6);return}
 if(mood===6||mood===7){MQ(-5.5,2,0,-2,5.5,2,2.6);return}
 const w=[9,6,6,7][mood]??9,h=[6,1.6,5,8][mood]??6
 if(f==='neutral'||f==='calm'||f==='cold'){MQ(-6,0,0,1.6,6,-.5,2.7);return}
 MQ(-w,0,0,h,w,-.8,2.85)
}

// ---- the actor
// spec: {h, skin: limb colour, shirt, sleeve, pants, shoe, sole, hair:fn(g,c,r,dir,u), coat:{len,col,lining,torn}, sash, halfCape, apron, hood, extra:fn}
// C.cast.photo: a picture of a real cast member for screens, newspapers, posters, phones and photos in a scene.
// It renders the actual rig (same costume, hair, face, mood) into a texture, so in-world pictures always match the character.
// make: layer=>Actor (e.g. l=>C.cast.vale(l,'coat')); head: where the head centre sits in the picture (0..1); scale: rig scale.
C.cast.photo=(make,{w=600,h=500,pose='stand',extra={},scale=2,head=[.5,.38],t=0,res=1.25}={})=>{
 const box=new PIXI.Container(),holder=new PIXI.Container();box.addChild(holder)
 const a=make(holder).set(0,0,C.cast.pose(pose,Object.assign({autoBlink:false},extra)));a.draw(t)
 const hc=a.joints.hc;holder.scale.set(scale);holder.position.set(w*head[0]-hc[0]*scale,h*head[1]-hc[1]*scale)
 const m=new PIXI.Graphics().rect(0,0,w,h).fill(0xffffff);box.addChild(m);holder.mask=m
 const rt=PIXI.RenderTexture.create({width:w,height:h,resolution:res})
 C.app.renderer.render({container:box,target:rt,clear:true})
 return {texture:rt,actor:a}}
C.cast.Actor=class{
 constructor(layer,spec){this.spec=spec;this.root=new PIXI.Container();layer.addChild(this.root)
  {let p=layer;while(p&&p.depth==null)p=p.parent;if(p)p._cast=true} // post: no bloom on character layers (flat cel look)
  this.g=new PIXI.Graphics();this.gf=new PIXI.Graphics();this.gm=new PIXI.Graphics();this.g2=new PIXI.Graphics()
  this.root.addChild(this.g,this.gf,this.gm,this.g2);this.gf.mask=this.gm
  this.x=0;this.y=0;this.pose=C.cast.pose('stand');this.scale=1}
 set(x,y,pose){this.x=x;this.y=y;if(pose)this.pose=pose;return this}
 draw(t=0){
  let g=this.g;const S=this.spec,h=S.h*this.scale,gf=this.gf,gm=this.gm,sd=this.seed??(this.seed=C.rand(this.x*.013+S.h)*10)
  const p=Object.assign({},this.pose)
  if(S.holdN&&!p.freeArm){p.armN=S.holdN;p.handN='fist'}
  // alive: a blink every 2.6-4.4 s (a double blink now and then), small eye-line drift, breathing in the shoulders
  if(!p.blink&&p.autoBlink!==false){const per=2.6+C.rand(Math.floor((t+sd)/3.5))*1.8,ph=((t+sd)%per)
   p.blink=(ph<.11||(C.rand(Math.floor((t+sd)/per)+3)>.7&&ph>.22&&ph<.31))?1:0}
  p.look=(p.look||0)+C.noise(t*.7+sd)*.35
  p.lean=(p.lean||0)+C.noise(t*.45+sd*3)*1.2
  for(const q of [g,gf,gm,this.g2])q.clear();this.root.position.set(this.x,this.y)
  // camera pitch is DRAWN, never warped (user rule 2026-12-19): p.pitch>0 the camera looks up at the actor
  // (legs nearer and longer, smaller head, features ride up so the chin shows), p.pitch<0 it looks down
  // (bigger head, more crown, shorter legs, the shadow opens up); p.pitch<=-.92 switches to the top-view drawing.
  // Animate pitch over a shot for a camera that rises or sinks: each frame is redrawn at its own angle.
  const pc=C.clamp(p.pitch||0,-1,1),lo=max(0,pc),hi=max(0,-pc)
  if(pc<=-.92&&!p.lying)return this.drawTop(t,p)
  const dir=p.yaw<0?-1:1,u=abs(p.yaw),cr=p.crouch
  const breath=sin(t*2*PI/3.6)*h*.004,fl=p.float?sin(t*2*PI/2.4)*h*.012-h*.0:0
  // vertical layout
  const legL=h*.47*(S.legs||1)*(1+.28*lo-.3*hi),thigh=legL*.52,shin=legL*.48
  const hipY=-legL*(1-cr*.55)+p.bob+fl
  const lean=p.lean*R
  const torso=h*.33*(S.torso||1)*(1-.1*lo-.04*hi)
  const shoulder=[hipY*0+sin(lean)*torso*dir,hipY-cos(lean)*torso+breath]
  const neckTop=[shoulder[0]+sin(lean)*h*.035*dir,shoulder[1]-h*.035]
  const r=h*.1*(S.headScale||1)*(1-.2*lo+.25*hi)
  const headTilt=(p.head||0)*R
  const hc=[neckTop[0]+sin(lean+headTilt*.6)*r*dir,neckTop[1]-r*cos(headTilt*.3)*.95]
  const sw=h*.085*(S.shoulders||1)*(1-.55*u),hw=h*.05*(S.hips||1)*(1-.5*u)
  // shoulders sit on the outer edges of the torso, so both arms always read in full (the far arm hangs beside the body, not hidden behind it)
  const tw0=sw*1.05+h*.035,sN=[shoulder[0]+dir*tw0*.5,shoulder[1]+h*.012],sF=[shoulder[0]-dir*tw0*.66,shoulder[1]+h*.006]
  const hN=[dir*hw*.4,hipY],hF=[-dir*hw*.6,hipY]
  const lw=h*.034*(S.limb||1)
  // legs: knee from thigh angle, foot from knee angle (shin angle = thigh + knee bend)
  const legPts=(hip,a)=>{const knee=pt(hip,thigh,a[0],dir),foot=pt(knee,shin,a[0]+a[1],dir);return [knee,foot]}
  let [kN,fN]=legPts(hN,p.legN),[kF,fF]=legPts(hF,p.legF)
  // ground the lowest foot (no floating unless float)
  if(!p.float){const low=max(fN[1],fF[1]);const d=-low;for(const q of [kN,fN,kF,fF])q[1]+=d;hN[1]+=d;hF[1]+=d;shoulder[1]+=d;sN[1]+=d;sF[1]+=d;neckTop[1]+=d;hc[1]+=d}
  const armPts=(sh,a)=>{const el=pt(sh,h*.17,a[0],dir),wr=pt(el,h*.155,a[0]+a[1],dir);return [el,wr,a[0]+a[1]]}
  const [eN,wN,aN]=armPts(sN,p.armN),[eF,wF,aF]=armPts(sF,p.armF)
  const shadeOf=c=>{const r=(c>>16&255)*.78,gg=(c>>8&255)*.78,b=(c&255)*.84;return (r<<16)|(gg<<8)|b}
  const sleeve=hex(S.sleeve??S.shirt),pants=hex(S.pants),skin=hex(S.skin||0x16131c),shoeC=hex(S.shoe||0x1a1820),sole=hex(S.sole||0x3a3640)
  const hs=h*.05,fs=h*.045*(1+.3*lo-.25*hi)
  // ground shadow
  if(!p.float||p.float<1)g.ellipse((fN[0]+fF[0])/2,0,h*.16,h*.018*(1+2.5*hi)).fill({color:0x000000,alpha:.35})
  else g.ellipse(hN[0],-fl+h*.05,h*.12,h*.012).fill({color:0x000000,alpha:.18})
  // cape behind everything
  if(S.cape)S.cape(g,{sN,sF,hN,hF,dir,h,t,p,shoulder})
  // far limbs (shaded)
  const legCol=S.coat&&S.coat.len>.6?shadeOf(pants):shadeOf(pants)
  limb(g,hF,kF,fF,lw*1.08,legCol);shoe(g,fF,dir,fs,shadeOf(shoeC),sole)
  limb(g,sF,eF,wF,lw*.9*(S.coat?1.45:1),shadeOf(sleeve));hand(g,wF,aF,dir,hs,p.handF,shadeOf(skin))
  // the half cape hangs from the far shoulder, over the far arm
  if(S.halfCape)S.halfCape(g,{sN,sF,shoulder,hN,hF,dir,h,t,p,tw:h*.085*(S.shoulders||1)*(1-.55*u)*1.05+h*.035})
  // coat back panel (behind near leg)
  const coat=S.coat
  if(coat){const hem=min(-legL*(1-coat.len)+(p.float?fl:0),-2)+h*.004,fw=h*.05+abs(p.legN[0]-p.legF[0])*.4+(p.flare||0)*h*.05
   const back=[[sF[0]-dir*h*.01,sF[1]+h*.04],[hF[0]-dir*h*.035,hipY],[hF[0]-dir*(fw+h*.01)-dir*(p.flare||0)*h*.06,hem+sin(t*7)*(p.flare||0)*4],[hN[0]+dir*fw*.6,hem]]
   poly(g,back,shadeOf(hex(coat.lining||coat.col)))}
  // near leg
  limb(g,hN,kN,fN,lw*1.08,pants,lw*.18);shoe(g,fN,dir,fs,shoeC,sole)
  // torso
  const tw=sw*1.05+h*.035,waist=hw+h*.03
  const tors=[[shoulder[0]-dir*tw*.75,shoulder[1]-h*.005],[shoulder[0]+dir*tw*.55,shoulder[1]-h*.01],[hipY===0?0:hN[0]+dir*waist*.55,hN[1]+h*.01],[hF[0]-dir*waist*.6,hF[1]+h*.01]]
  // shaped torso: rounded shoulders, chest, a little waist, hem over the hips (no box)
  {const sy=shoulder[1],cx=shoulder[0],L=-dir,Rr=dir
   const sL=[cx+L*tw*.74,sy+h*.014],sR=[cx+Rr*tw*.6,sy+h*.01],nL=[neckTop[0]+L*h*.022,sy-h*.008],nR=[neckTop[0]+Rr*h*.02,sy-h*.01]
   const wy=C.mix(sy,hipY,.62),wL=[C.mix(sL[0],hF[0]+L*waist*.6,.62)+Rr*h*.008,wy],wR=[C.mix(sR[0],hN[0]+Rr*waist*.6,.62)+L*h*.006,wy]
   const eL=[hF[0]+L*waist*.68,hipY+h*.018],eR=[hN[0]+Rr*waist*.66,hipY+h*.02]
   const path=q=>q.moveTo(nL[0],nL[1]).quadraticCurveTo(cx+L*tw*.66,sy-h*.012,sL[0],sL[1]).quadraticCurveTo(sL[0]+L*h*.01,C.mix(sL[1],wy,.45),wL[0],wL[1])
    .quadraticCurveTo(wL[0]+L*h*.004,C.mix(wy,eL[1],.6),eL[0],eL[1]).quadraticCurveTo(C.mix(eL[0],eR[0],.5),eL[1]+h*.01,eR[0],eR[1])
    .quadraticCurveTo(wR[0]+Rr*h*.004,C.mix(wy,eR[1],.6),wR[0],wR[1]).quadraticCurveTo(sR[0]+Rr*h*.01,C.mix(sR[1],wy,.45),sR[0],sR[1])
    .quadraticCurveTo(cx+Rr*tw*.5,sy-h*.012,nR[0],nR[1]).closePath()
   path(g);g.fill(hex(S.shirt));path(g);g.stroke({width:3,color:INK,join:'round'})
   // shirt folds: a pull at the waist, a crease under the near arm, a hem crease
   g.moveTo(wL[0]+Rr*h*.01,wy+h*.01).quadraticCurveTo(C.mix(wL[0],wR[0],.5),wy+h*.03,wR[0]+L*h*.012,wy-h*.005).stroke({width:2,color:0x000000,alpha:.35})
   g.moveTo(sR[0]+L*h*.02,sy+h*.05).quadraticCurveTo(sR[0]+L*h*.035,sy+h*.09,sR[0]+L*h*.015,sy+h*.12).stroke({width:2,color:0x000000,alpha:.3})
   tors[3]=[eL[0],eL[1]-h*.01];tors[2]=[eR[0],eR[1]-h*.01]}
  if(S.belt)g.moveTo(tors[3][0],tors[3][1]-h*.012).lineTo(tors[2][0],tors[2][1]-h*.012).stroke({width:h*.016,color:hex(S.belt)})
  if(S.apron){const a=S.apron;const top=[C.mix(tors[0][0],tors[1][0],.35),shoulder[1]+h*.08],tr=[C.mix(tors[0][0],tors[1][0],.95),shoulder[1]+h*.08]
   {const ap=[top,tr,[hN[0]+dir*waist*.7,hipY+legL*.34],[hF[0]+dir*waist*.0,hipY+legL*.36]];poly(g,ap,hex(a.col))}
   g.rect(C.mix(top[0],tr[0],.3)-h*.022,shoulder[1]+h*.11,h*.045,h*.03).fill(hex(a.pocket||0x1d3a3c)).stroke({width:1.5,color:0xdfe8e2})
   g.moveTo(top[0],top[1]).lineTo(neckTop[0]-dir*h*.01,neckTop[1]+h*.01).stroke({width:2.5,color:hex(a.col)})}
  const sway=C.noise(t*1.3+sd)*h*.012+sin(t*2.1+sd)*h*.004+(p.flare||0)*h*.03
  if(coat){
   // open long coat: fitted bodice, two front skirts parting below the waist button (legs show in the vent),
   // notched lapels, lining only on the inner facings, two clean drape folds, a hem that swings
   const hem=min(-legL*(1-coat.len)+(p.float?fl:0),-2),fw=h*.045+(p.flare||0)*h*.04
   const sy=shoulder[1],wy=hipY-h*.06,L=-dir,Rr=dir,cx=shoulder[0],col=hex(coat.col),lin=hex(coat.lining||coat.col),k=1-u*.55
   const sL=[cx+L*tw*.78,sy+h*.012],sR=[cx+Rr*tw*.62,sy+h*.008],nL=[neckTop[0]+L*h*.026,sy-h*.012],nR=[neckTop[0]+Rr*h*.02,sy-h*.014]
   const wL=[hF[0]+L*waist*.5,wy],wR=[hN[0]+Rr*waist*.5,wy]
   const btn=[C.mix(C.mix(wL[0],wR[0],.56),wR[0]-Rr*h*.01,u*.6),wy+h*.004]
   const hL=[hF[0]+L*(fw+h*.03)+sway*.7,hem],hR=[hN[0]+Rr*(fw+h*.02)+sway,hem+h*.004]
   const open=h*.045+abs(p.legN[0]-p.legF[0])*.45+(p.flare||0)*h*.05
   const iL=[btn[0]+L*open*.55+sway*.9,hem+h*.008],iR=[btn[0]+Rr*open*.45+sway*1.1,hem+h*.01]
   const hemTo=(q,a,b2,n,ph)=>{for(let i=1;i<=n;i++){const f=i/n,x=C.mix(a[0],b2[0],f),y=C.mix(a[1],b2[1],f)
     const notch=coat.torn&&(i===2||i===n-1)?h*.018:0
     if(notch){const m=C.mix(a[0],b2[0],f-.5/n);q.lineTo(m-h*.006,y);q.lineTo(m,y-notch);q.lineTo(m+h*.006,y);q.lineTo(x,y)}
     else q.quadraticCurveTo(C.mix(a[0],b2[0],f-.5/n),y+h*(.006+.004*sin(t*3+i+ph+sd)),x,y)}}
   const farPath=q=>{q.moveTo(nL[0],nL[1]).quadraticCurveTo(cx+L*tw*.7,sy-h*.012,sL[0],sL[1])
     .quadraticCurveTo(sL[0]+L*h*.004,C.mix(sL[1],wL[1],.5),wL[0],wL[1])
     .quadraticCurveTo(wL[0]+L*h*.006,C.mix(wL[1],hL[1],.4),hL[0],hL[1]);hemTo(q,hL,iL,3,0)
     q.quadraticCurveTo(C.mix(iL[0],btn[0],.5)+L*h*.004,C.mix(iL[1],btn[1],.5),btn[0],btn[1])
     .lineTo(wR[0],wR[1]).quadraticCurveTo(sR[0]+Rr*h*.006,C.mix(sR[1],wR[1],.5),sR[0],sR[1])
     .quadraticCurveTo(cx+Rr*tw*.55,sy-h*.012,nR[0],nR[1]).closePath()}
   const nearPath=q=>{q.moveTo(btn[0],btn[1]).quadraticCurveTo(C.mix(iR[0],btn[0],.5)+Rr*h*.002,C.mix(iR[1],btn[1],.5),iR[0],iR[1]);hemTo(q,iR,hR,3,2)
     q.quadraticCurveTo(wR[0]+Rr*h*.008,C.mix(wR[1],hR[1],.4),wR[0],wR[1]).closePath()}
   farPath(g);g.fill(col);farPath(g);g.stroke({width:3,color:INK,join:'round'})
   // lining on the far front's inner facing (seen through the vent)
   g.moveTo(btn[0]+L*h*.004,btn[1]+h*.02).quadraticCurveTo(C.mix(iL[0],btn[0],.5)+L*h*.002,C.mix(iL[1],btn[1],.5),iL[0]-L*h*.005,iL[1]-h*.012).stroke({width:h*.01,color:lin,cap:'round'})
   nearPath(g);g.fill(col);nearPath(g);g.stroke({width:3,color:INK,join:'round'})
   // drape: one fold per front from the waist, bending with the sway; one pull at the waist
   g.moveTo(C.mix(wL[0],btn[0],.45),wy+h*.03).quadraticCurveTo(C.mix(hL[0],iL[0],.5)+sway*.3,C.mix(wy,hem,.5),C.mix(hL[0],iL[0],.42)+sway*.6,hem-h*.012).stroke({width:2,color:0x000000,alpha:.28,cap:'round'})
   g.moveTo(C.mix(btn[0],wR[0],.55),wy+h*.03).quadraticCurveTo(C.mix(iR[0],hR[0],.5)+sway*.4,C.mix(wy,hem,.5),C.mix(iR[0],hR[0],.55)+sway*.8,hem-h*.012).stroke({width:2,color:0x000000,alpha:.28,cap:'round'})
   g.moveTo(wL[0]+Rr*h*.012,wy-h*.004).quadraticCurveTo(C.mix(wL[0],btn[0],.5),wy+h*.012,btn[0]+L*h*.01,wy).stroke({width:2,color:0x000000,alpha:.22,cap:'round'})
   // shirt V and notched lapels
   const vt=[btn[0],btn[1]-h*.045],nl=[nL[0]+Rr*h*.006,nL[1]+h*.006],nr=[nR[0]+L*h*.004,nR[1]+h*.006]
   g.poly([nl[0],nl[1],nr[0],nr[1],vt[0],vt[1]]).fill(hex(S.shirt))
   const lapL=[[nl[0],nl[1]],[cx+L*tw*.36*k,sy+h*.045],[cx+L*tw*.24*k,sy+h*.06],[vt[0],vt[1]],[vt[0]+L*h*.01,vt[1]-h*.03]]
   const lapR=[[nr[0],nr[1]],[cx+Rr*tw*.34*k,sy+h*.04],[cx+Rr*tw*.24*k,sy+h*.055],[vt[0],vt[1]],[vt[0]+Rr*h*.008,vt[1]-h*.03]]
   for(const lp of (u>.75?[lapR]:[lapL,lapR])){g.poly(lp.flat()).fill(col).stroke({width:2.5,color:INK,join:'round'})
    g.moveTo(lp[0][0],lp[0][1]+h*.004).lineTo(lp[4][0],lp[4][1]).stroke({width:1.5,color:0x000000,alpha:.25})}
   g.circle(btn[0],btn[1]+h*.002,h*.0065).fill(coat.button?hex(coat.button):0x0a0a0d).stroke({width:1.5,color:INK})}
  if(S.sash){const a=[shoulder[0]+dir*tw*.45,shoulder[1]+h*.005],b=[hF[0]-dir*waist*.4,hipY-h*.01]
   g.moveTo(a[0],a[1]).lineTo(b[0],b[1]).stroke({width:h*.022+4,color:INK,cap:'butt'});g.moveTo(a[0],a[1]).lineTo(b[0],b[1]).stroke({width:h*.022,color:hex(S.sash),cap:'butt'})
   const m=[C.mix(a[0],b[0],.28),C.mix(a[1],b[1],.28)];g.circle(m[0],m[1],h*.011).fill(0xb9bec6).stroke({width:2,color:INK})}
  if(S.torsoExtra)S.torsoExtra(g,{shoulder,hN,hF,neckTop,dir,h,tw,waist,t,p})
  // neck + head
  seg(g,neckTop,[shoulder[0],shoulder[1]+h*.01],lw*.9,skin)
  if(S.coat&&S.coat.collar){const c0=hex(S.coat.col),b0=shoulder[1]+h*.01
   const fl2=(x0,x1,top,side)=>g.poly([x0,b0+h*.012,x0+side*h*.004,top,x1,top-h*.004,x1+side*h*.012,b0+h*.03]).fill(c0).stroke({width:2.5,color:INK,join:'round'})
   fl2(neckTop[0]-dir*h*.012,neckTop[0]-dir*h*.05*(1-u*.4),neckTop[1]-h*.012,-dir)
   if(u<.8)fl2(neckTop[0]+dir*h*.012,neckTop[0]+dir*h*.045*(1-u*.5),neckTop[1]-h*.006,dir)}
  if(S.collar)S.collar(g,{neckTop,shoulder,dir,h})
  const turn=sin(u*PI*.5),hs2=S.hairSpec
  if(S.hood&&S.hood.up){g.circle(hc[0]-dir*r*(.1+.12*turn),hc[1]-r*.04,r*1.2).fill(hex(S.hood.col)).stroke({width:3,color:INK})}
  // hair volume behind the head: sits on the crown and slides to the back of the skull as the head turns
  g.circle(hc[0]+dir*r*.08,hc[1]-r*.05,r*1.015).fill({color:0xffc993,alpha:.9})
  if(hs2){const v=hs2.vol??.08,cx0=hc[0]-dir*turn*r*(hs2.back??.14),cy0=hc[1]-r*v*1.2,pts=[]
   // lumpy hair mass over the crown, combed back: bumps lean away from the face
   for(let i=0;i<=28;i++){const q=i/28,th=PI*(1.02+q*.96),bump=.55+.45*abs(sin(q*PI*(hs2.lumps??5)+(dir>0?0:.6)))
    const rr=r*(1+v*bump);pts.push(cx0+cos(th)*rr,cy0+sin(th)*rr)}
   pts.push(cx0+r*.98,cy0+r*.2,cx0-r*.98,cy0+r*.2)
   g.poly(pts).fill(hex(hs2.col)).stroke({width:2,color:hex(hs2.edge??INK),join:'round'})
   if(hs2.sheenOut)g.moveTo(cx0-dir*r*.55,cy0-r*(.88+v)).quadraticCurveTo(cx0,cy0-r*(1.02+v),cx0+dir*r*.5,cy0-r*(.9+v)).stroke({width:r*.05,color:hex(hs2.sheen),cap:'round'})}
  g.circle(hc[0],hc[1],r).fill(INK)
  // everything on the face is clipped to the head circle
  gm.circle(hc[0],hc[1],r).fill(0xffffff)
  if(hs2){const hl=(hs2.line??-.42)-.22*lo+.3*hi,fx=sin(p.yaw*PI/2)*r*.77
   // hair cap above a hairline that follows the face; the far side drops toward the ear in profile
   {const yB=hl+turn*.34,xs=[],n=6
    for(let i=0;i<=n;i++){const q=i/n,x=-1.15+2.3*q;const back=(dir>0?1-q:q);xs.push([x,hl+back*(yB-hl)-.08*Math.exp(-(((x*r-fx)/(r*.5))**2))])}
    gf.moveTo(hc[0]-r*1.3,hc[1]-r*1.3).lineTo(hc[0]+r*1.3,hc[1]-r*1.3).lineTo(hc[0]+xs[n][0]*r+r*.15,hc[1]+xs[n][1]*r)
    for(let i=n;i>0;i--){const [x1,y1]=xs[i],[x0,y0]=xs[i-1];gf.quadraticCurveTo(hc[0]+(x0+x1)/2*r,hc[1]+((y0+y1)/2+(hs2.scallop??.11))*r,hc[0]+x0*r,hc[1]+y0*r)}
    gf.lineTo(hc[0]-r*1.3,hc[1]+xs[0][1]*r).closePath().fill(hex(hs2.col))}
   if(hs2.strands)for(let i=0;i<3;i++)gf.moveTo(hc[0]-dir*r*(.7-i*.3)+fx*.3,hc[1]-r*(.95-i*.03)).quadraticCurveTo(hc[0]-dir*r*(.6-i*.3),hc[1]-r*.75,hc[0]-dir*r*(.75-i*.25)+fx*.2,hc[1]+r*(hl-.05)).stroke({width:r*.035,color:hex(hs2.sheen)})
   if(hs2.beard){const bx=hc[0]+sin(p.yaw*PI/2)*r*.77,bc=hex(hs2.beard)
    // short trimmed beard: a band along the chin edge that follows the face, and a small moustache
    gf.moveTo(bx-r*.62,hc[1]+r*.62).quadraticCurveTo(bx,hc[1]+r*1.22,bx+r*.62,hc[1]+r*.62).quadraticCurveTo(bx,hc[1]+r*.98,bx-r*.62,hc[1]+r*.62).fill(bc)
    gf.moveTo(bx-dir*r*.2*(1-turn*.4),hc[1]+r*.38).quadraticCurveTo(bx,hc[1]+r*.33,bx+dir*r*.18*(1-turn*.4),hc[1]+r*.38).stroke({width:r*.07,color:bc,cap:'round'})}
   if(hs2.scar){const ex=hc[0]+dir*(27*sin(p.yaw*PI/2-.42*dir))*r/35/dir;gf.moveTo(ex-dir*r*.02,hc[1]-r*.42).lineTo(ex+dir*r*.04,hc[1]-r*.22).stroke({width:r*.06,color:INK})}}
  if(S.hairIn)S.hairIn(gf,hc,r,dir,u,t,p,turn)
  face(gf,hc,r,p.yaw,p.face,p.blink,p.talk,(p.look||0)-2.2*lo+2.2*hi)
  if(hs2&&hs2.scar){const ex=hc[0]+dir*(27*sin(p.yaw*PI/2-.42*dir))*r/35/dir;gf.moveTo(ex-dir*r*.01,hc[1]-r*.44).lineTo(ex+dir*r*.05,hc[1]-r*.24).stroke({width:r*.07,color:INK})}
  // things over the head outline: hats, curl, the hood's front edge, the loose lock
  g=this.g2
  if(S.hair)S.hair(g,hc,r,dir,u,t,p,turn)
  if(S.hood&&S.hood.up){const fx=dir*turn*r*.5;g.moveTo(hc[0]-r*1.05+fx*.4,hc[1]-r*.55).quadraticCurveTo(hc[0]+fx,hc[1]-r*1.32,hc[0]+r*1.05+fx*.4,hc[1]-r*.55).stroke({width:r*.26,color:hex(S.hood.col),cap:'round'})
   g.moveTo(hc[0]-r*1.05+fx*.4,hc[1]-r*.55).quadraticCurveTo(hc[0]+fx,hc[1]-r*1.32,hc[0]+r*1.05+fx*.4,hc[1]-r*.55).stroke({width:2.5,color:0x3a3846,cap:'round'})}
  if(S.headExtra)S.headExtra(g,hc,r,dir,u,t,p)
  if(S.capeFront)S.capeFront(g,{sN,sF,shoulder,dir,h,t,p})
  // near arm on top
  const sw2=S.coat?1.55:1
  limb(g,sN,eN,wN,lw*.9*sw2,sleeve,lw*.18)
  if(S.coat){const a=(p.armN[0]+p.armN[1])*R,cx2=wN[0]-sin(a)*dir*lw*.9,cy2=wN[1]-cos(a)*lw*.9;g.moveTo(cx2-cos(a)*dir*lw*.7,cy2+sin(a)*lw*.7).lineTo(cx2+cos(a)*dir*lw*.7,cy2-sin(a)*lw*.7).stroke({width:2,color:INK})}
  hand(g,wN,aN,dir,hs,p.handN,skin)
  if(S.handProp)S.handProp(g,{wN,aN,dir,h,t,p})
  this.joints={hc,r,wN,wF,eN,fN,fF,hN,shoulder}
  return this
 }
 // straight top view: what a camera overhead sees of the same STANDING person. Facing is the yaw side (dir);
 // nearest to the lens is the head (big disc, hair crown), then the shoulders (wide across, shallow in depth),
 // the arms by their pose, the coat/cape fanning out below, and the shoe toes peeking out in front.
 // A LYING actor seen from above is just the side drawing laid on the ground: draw it with pitch 0 and rotate.
 // Cel light as on the side rig: warm rim on the key side (upper left), ink outline.
 drawTop(t,p){const S=this.spec,h=S.h*this.scale,g=this.g,g2=this.g2,dir=p.yaw<0?-1:1,RIM=0xffc993
  const sw=h*.1*(S.shoulders||1),dp=h*.055,hd=h*.085*(S.headScale||1),lw=h*.04*(S.limb||1)*(S.coat?1.3:1)
  const sleeve=hex(S.sleeve??S.shirt),body=hex(S.coat?S.coat.col:S.shirt),skin=hex(S.skin||0x16131c)
  const P=(x,y)=>[x*dir,y] // x = facing, y = across the shoulders (near side +)
  const rim=(x,y,rx,ry,w)=>g2.ellipse(x-rx*.12,y-ry*.12,rx,ry).stroke({width:w,color:RIM,alpha:.9})
  const breath=sin(t*2*PI/3.6)*h*.002
  g.ellipse(...P(h*.03,h*.03),h*.17,h*.15).fill({color:0x000000,alpha:.32})
  // shoes: toes in front of the shoulders, apart by the stance
  const st=h*.02*(1+abs(((p.legN||[0])[0])-((p.legF||[0])[0]))/40)
  for(const [k,sg] of [[p.legN,1],[p.legF,-1]]){const f=P(h*.05+sin(((k||[0])[0])*R)*h*.12,sg*(h*.035+st))
   g.ellipse(f[0],f[1],h*.055,h*.024).fill(INK).ellipse(f[0]+dir*h*.01,f[1],h*.042,h*.016).fill(hex(S.shoe||0x2a2830))}
  // cape (Alden's half cape over the far shoulder) / long coat skirt seen from above
  if(S.cape||S.halfCape){const col=hex(S.capeCol||0xefe8da),sg=S.halfCape?-1:0,sway=sin(t*1.7)*h*.008
   const pts=[P(h*.01,sg*sw*.2-sw*.95),P(-h*.07,-sw*1.2+sway),P(-h*.13,-sw*.4+sway),P(-h*.12,sw*(S.halfCape?.2:.9)),P(-h*.02,sw*(S.halfCape?.25:.95))]
   g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const m=[(pts[i-1][0]+pts[i][0])/2,(pts[i-1][1]+pts[i][1])/2];g.quadraticCurveTo(m[0]-dir*h*.01,m[1],pts[i][0],pts[i][1])}
   g.closePath().fill(col).stroke({width:3,color:INK,join:'round'})
   for(const f of [.35,.7])g.moveTo(...P(-h*.03,-sw*(1-f*1.2))).lineTo(...P(-h*.11,-sw*(1.1-f*1.3)+sway)).stroke({width:2,color:0x000000,alpha:.22})}
  if(S.coat){const col=hex(S.coat.col);g.ellipse(...P(-h*.01,0),dp*1.35,sw*1.08).fill(shadeOf2(col)).stroke({width:3,color:INK})}
  // arms: from the shoulder points, extension by the arm's swing angle (forward reach reads long, a hanging arm short)
  for(const [a,sg,near] of [[p.armF,-1,0],[p.armN,1,1]]){const a0=((a||[0,0])[0])*R,a1=a0+((a||[0,0])[1]||0)*R
   const sh=P(0,sg*sw*.82),el=P(sin(a0)*h*.17,sg*(sw*.9+abs(cos(a0))*h*.02)),wr=P(sin(a0)*h*.17+sin(a1)*h*.15,sg*(sw*.92+abs(cos(a1))*h*.025))
   const c=near?sleeve:shadeOf2(sleeve)
   g.moveTo(...sh).lineTo(...el).lineTo(...wr).stroke({width:lw+5,color:INK,cap:'round',join:'round'})
   g.moveTo(...sh).lineTo(...el).lineTo(...wr).stroke({width:lw,color:c,cap:'round',join:'round'})
   if(sg<0)g.moveTo(sh[0],sh[1]-lw*.3).lineTo(el[0],el[1]-lw*.3).stroke({width:2,color:RIM,alpha:.7})
   g.circle(wr[0],wr[1],h*.024).fill(INK).circle(wr[0],wr[1],h*.018).fill(skin)}
  // shoulders + chest: wide across, shallow, a little lift with the breath
  g.ellipse(...P(0,0),dp+breath,sw).fill(body).stroke({width:3,color:INK})
  if(S.apron)g.moveTo(...P(dp*.7,-sw*.45)).quadraticCurveTo(...P(dp*1.05,0),...P(dp*.7,sw*.45)).stroke({width:h*.014,color:hex(S.apron.col)})
  if(S.sash)g.moveTo(...P(dp*.4,sw*.75)).lineTo(...P(-dp*.4,-sw*.75)).stroke({width:h*.02,color:hex(S.sash)})
  rim(...P(0,0),dp,sw,3)
  // head: the closest thing to the lens; crown of hair or a lit crown on a bare black head, nose/brow toward the facing
  const hc=P(h*.008,0)
  g2.circle(hc[0],hc[1],hd+3).fill(INK)
  if(S.hood&&S.hood.up)g2.circle(...P(-hd*.15,0),hd*1.18).fill(hex(S.hood.col)).stroke({width:3,color:INK})
  if(S.hairSpec){const hs=S.hairSpec;g2.circle(...P(-hd*.08,0),hd*(.96+(hs.vol??.08)*.6)).fill(hex(hs.col)).stroke({width:2.5,color:hex(hs.edge??INK)})
   g2.ellipse(...P(hd*.62,0),hd*.3,hd*.62).fill(INK) // forehead/face edge beyond the hairline
   for(let i=-1;i<=1;i++)g2.moveTo(...P(-hd*.6,i*hd*.25)).quadraticCurveTo(...P(0,i*hd*.4),...P(hd*.4,i*hd*.32)).stroke({width:2,color:0x000000,alpha:.25})}
  else g2.circle(hc[0],hc[1],hd).fill(INK)
  g2.circle(hc[0]-hd*.18,hc[1]-hd*.18,hd*.97).stroke({width:3,color:RIM,alpha:.85})
  g2.ellipse(...P(hd*1.02,0),hd*.12,hd*.2).fill(INK) // nose tip tells the facing
  this.joints={hc,r:hd,wN:hc,wF:hc,eN:hc,fN:hc,fF:hc,hN:hc,shoulder:hc}
  return this}
}
})()
