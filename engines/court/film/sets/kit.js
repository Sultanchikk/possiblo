// Shared drawing kit for the Court film sets (helper c1). Court.lib.kit
// Static art is painted once with Canvas 2D (gradients, soft blur, the Court look) into tiled textures;
// moving things are Pixi sprites/graphics updated by time. Deterministic: no Math.random.
// Depth convention (matches lib/core.js parallax): every layer's ground is local y = 0; a point h metres
// high at depth d sits at local y = -240*h*d, and 1 m wide is 240*d px. So far layers are drawn smaller.
(function(){
const C=Court,K=C.lib.kit={}
const {PI,sin,cos,abs,min,max,floor}=Math
K.PX=240
// sequential deterministic random
K.rng=seed=>{let s=(seed*2654435761)>>>0||1;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
K.css=(c,a=1)=>{c=C.hex(c);return`rgba(${c>>16&255},${c>>8&255},${c&255},${a})`}
K.mixc=(a,b,u)=>{a=C.hex(a);b=C.hex(b);const m=(s)=>Math.round(C.mix(a>>s&255,b>>s&255,u));return m(16)<<16|m(8)<<8|m(0)}
const F=v=>typeof v==='number'?K.css(v):v;K.F=F
K.canvas=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,Math.ceil(w));c.height=max(1,Math.ceil(h));return c}
// Paint a world rectangle [x0,y0,w,h] into tiled sprites. draw(ctx) draws in world coords. res<1 = softer, cheaper.
// blur: CSS blur in world px (depth of field baked in).
K.paint=(parent,x0,y0,w,h,draw,{res=1,blur=0,tile=2048,alpha=1}={})=>{
 const box=new PIXI.Container();parent.addChild(box);const pad=blur*3
 const tw=tile/res
 for(let tx=x0;tx<x0+w;tx+=tw)for(let ty=y0;ty<y0+h;ty+=tw){
  const ww=min(tw,x0+w-tx),hh=min(tw,y0+h-ty)
  const cv=K.canvas(ww*res,hh*res),c=cv.getContext('2d')
  c.scale(res,res);c.translate(-tx,-ty);c.lineCap='round';c.lineJoin='round'
  if(blur){const big=K.canvas((ww+2*pad)*res,(hh+2*pad)*res),b=big.getContext('2d');b.scale(res,res);b.translate(-tx+pad,-ty+pad);b.lineCap='round';b.lineJoin='round';draw(b,tx-pad,ty-pad,ww+2*pad,hh+2*pad)
   c.save();c.setTransform(1,0,0,1,0,0);c.filter=`blur(${blur*res}px)`;c.drawImage(big,-pad*res,-pad*res);c.restore()}
  else draw(c,tx,ty,ww,hh)
  const s=new PIXI.Sprite(PIXI.Texture.from(cv));s.position.set(tx,ty);s.scale.set(1/res);s.alpha=alpha;box.addChild(s)}
 return box}
// Texture from a canvas drawing of size w x h (local origin at ax,ay of the texture), res = pixel density.
K.tex=(w,h,draw,res=1)=>{const cv=K.canvas(w*res,h*res),c=cv.getContext('2d');c.scale(res,res);c.lineCap='round';c.lineJoin='round';draw(c,w,h);const t=PIXI.Texture.from(cv);t._cv=cv;return t}
K.sprite=(parent,tex,x,y,ax=.5,ay=.5,sc=1)=>{const s=new PIXI.Sprite(tex);s.anchor.set(ax,ay);s.position.set(x,y);s.scale.set(sc);parent.addChild(s);return s}
// soft radial glow texture (white), used tinted + additive for every light
let glowT=null,blobT=null,streakT=null
K.glowTex=()=>glowT||(glowT=K.tex(256,256,(c)=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}))
K.blobTex=()=>blobT||(blobT=K.tex(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.55,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}))
K.glow=(parent,x,y,rx,color,alpha=1,ry=rx,add=true)=>{const s=new PIXI.Sprite(K.glowTex());s.anchor.set(.5);s.position.set(x,y);s.width=rx*2;s.height=ry*2;s.tint=C.hex(color);s.alpha=alpha;if(add)s.blendMode='add';parent.addChild(s);return s}
// canvas helpers (Court style)
K.oval=(c,x,y,a,b,col)=>{c.beginPath();c.ellipse(x,y,max(.01,a),max(.01,b),0,0,PI*2);c.fillStyle=F(col);c.fill()}
K.box=(c,x,y,w,h,col)=>{c.fillStyle=F(col);c.fillRect(x,y,w,h)}
K.rrect=(c,x,y,w,h,r,col,edge,lw=1)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(col){c.fillStyle=F(col);c.fill()}if(edge){c.strokeStyle=F(edge);c.lineWidth=lw;c.stroke()}}
K.line=(c,pts,w,col)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))p.length===2?c.lineTo(...p):p.length===4?c.quadraticCurveTo(...p):c.bezierCurveTo(...p);c.strokeStyle=F(col);c.lineWidth=w;c.stroke()}
K.poly=(c,pts,col)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))p.length===2?c.lineTo(...p):p.length===4?c.quadraticCurveTo(...p):c.bezierCurveTo(...p);c.closePath();c.fillStyle=F(col);c.fill()}
K.lin=(c,x0,y0,x1,y1,...stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],F(s[1])):g.addColorStop(i/(stops.length-1),F(s)));return g}
K.rad=(c,x,y,r,...stops)=>{const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(s[0],F(s[1])):g.addColorStop(i/(stops.length-1),F(s)));return g}
K.haze=(c,x,y,r,col,a=1,sy=1)=>{c.save();c.translate(x,y);c.scale(1,sy);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,K.css(col,a));g.addColorStop(.4,K.css(col,a*.35));g.addColorStop(1,K.css(col,0));c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
// lit windows grid on a facade
K.windows=(c,x,y,w,h,cols,rows,{gx=.35,gy=.4,lit=.45,seed=1,warm='#ffc98d',cold='#9fb4d8',dark='#1b2232',frame=null,reveal=true}={})=>{
 const r=K.rng(seed),cw=w/cols,ch=h/rows
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const v=r(),X=x+i*cw+cw*gx/2,Y=y+j*ch+ch*gy/2,W=cw*(1-gx),H=ch*(1-gy)
  if(frame)K.box(c,X-1.5,Y-1.5,W+3,H+3,frame)
  if(v<lit){const k=r(),col=k<.75?warm:cold;c.fillStyle=K.lin(c,0,Y,0,Y+H,col,K.css(K.mixc(col,'#4a3a40',.45)));c.fillRect(X,Y,W,H)
   if(r()<.5)K.box(c,X+W*.15,Y,W*.12,H,'rgba(40,30,40,.35)')}
  else{K.box(c,X,Y,W,H,dark);K.box(c,X,Y,W,H*.18,'rgba(140,160,200,.12)')}
  if(reveal&&W>5)K.reveal(c,X,Y,W,H,{lit:v<lit})}}
// stickman figure (crowd extra) in the Court look: black head with warm rim, coloured clothes, black limbs.
// pose: idle | cheer | point | phone | clap | sign | duck | arms. Height ~ 200 units, feet at (0,0).
K.stick=(c,pose,{shirt='#5a6680',pants='#2a2c38',rim='#ffc993',cold='#9fc0ff',sign=null,lean=0}={})=>{
 const ink='#100b12',L=(p,w,col)=>K.line(c,p,w,col)
 c.save();c.rotate(lean)
 const hy=-176,sy=-150,hip=-86
 const arm=(side,pts)=>{L([[side*13,sy+4],...pts],12,ink)}
 // legs
 L([[-6,hip],[-12,-44],[-14,-2]],15,pants);L([[6,hip],[11,-44],[14,-2]],15,pants)
 K.oval(c,-16,-2,13,6,ink);K.oval(c,17,-2,13,6,ink)
 // torso (jacket)
 K.poly(c,[[-19,sy],[19,sy],[22,hip+6],[-22,hip+6]],shirt)
 K.poly(c,[[-19,sy],[-9,sy],[-12,hip+6],[-22,hip+6]],'rgba(0,0,0,.25)')
 K.line(c,[[19,sy+3],[22,hip+4]],3,K.css(rim,.55))
 const A={idle:[[[-24,-118],[-26,-90]],[[24,-118],[26,-90]]],
  cheer:[[[-34,-180],[-40,-222]],[[34,-180],[40,-222]]],
  point:[[[-24,-118],[-26,-90]],[[46,-158],[80,-170]]],
  phone:[[[-22,-120],[-14,-136]],[[30,-168],[22,-206]]],
  clap:[[[-20,-120],[-4,-136]],[[20,-120],[4,-136]]],
  sign:[[[-28,-186],[-26,-224]],[[28,-186],[26,-224]]],
  duck:[[[-20,-170],[-6,-196]],[[20,-170],[6,-196]]],
  arms:[[[-30,-128],[-46,-100]],[[34,-160],[44,-200]]]}[pose]||[[[-24,-118],[-26,-90]],[[24,-118],[26,-90]]]
 arm(-1,A[0]);arm(1,A[1])
 for(const a of A)K.oval(c,a[1][0],a[1][1],7,7,ink)
 // head
 const dy=pose==='duck'?14:0
 K.oval(c,3,hy+dy-2,27,27,rim);K.oval(c,0,hy+dy,26,26,ink)
 if(pose==='phone'){K.rrect(c,14,-226,16,26,3,'#1a1d26');K.box(c,16,-224,12,22,cold)}
 if(pose==='sign'&&sign)sign(c,0,-262)
 c.restore()}
// steam puff pool: rising soft blobs from (x,y). Returns {update(t)}
K.steam=(parent,x,y,{n=10,w=60,rise=260,life=3.2,size=70,color=0xd8dde8,alpha=.35,seed=1,drift=30,add=false}={})=>{
 const ps=[];for(let i=0;i<n;i++){const s=new PIXI.Sprite(K.blobTex());s.anchor.set(.5);s.tint=color;if(add)s.blendMode='add';parent.addChild(s);ps.push(s)}
 return{sprites:ps,update(t){ps.forEach((s,i)=>{const ph=((t/life+i/n+C.rand(seed+i)*.3)%1),e=C.ease.out(ph)
  s.position.set(x+(C.rand(seed+i*3)-.5)*w+C.noise(t*.7+i*3.1+seed)*drift*ph,y-e*rise)
  const sz=size*(.45+ph*1.3);s.width=sz*1.25;s.height=sz;s.alpha=alpha*sin(PI*min(1,ph*1.15))*(.6+.4*C.rand(seed+i*7))})}}}
// depth-of-field helper: blur a layer more when the camera zooms in (close-ups get bokeh backgrounds)
K.dof=(layer,base,perZoom)=>{const f=new PIXI.BlurFilter({strength:base,quality:3});layer.filters=[f];return cam=>{const s=base+max(0,cam.zoom-1)*perZoom;f.strength=s;f.enabled=s>.3}}
// visible rectangle of a layer in its local coords, for the current camera
K.view=(stage,layer)=>{const {x,y,zoom}=stage.cam,d=layer.depth,z=1+(zoom-1)*d;return{x0:x*d-C.W/2/z,x1:x*d+C.W/2/z,y0:y*d-C.H/2/z,y1:y*d+C.H/2/z,z}}
// flag waving on a pole: Graphics redrawn each frame
K.flag=(parent,x,y,w,h,{color=0x3f6b4a,stripe=0xefe8da,pole=0x2a2730,seed=1,poleH=0,emblem=null}={})=>{
 const g=new PIXI.Graphics();parent.addChild(g)
 return{g,update(t){g.clear();if(poleH)g.rect(x-2,y-4,4,poleH+4).fill(pole);g.circle(x,y-6,4).fill(0xcfd3da)
  const N=10,top=[],bot=[]
  for(let i=0;i<=N;i++){const u=i/N,wv=sin(t*4.2+seed-u*5)*h*.16*u+C.noise(t*1.3+seed+u)*h*.08*u;top.push([x+u*w*(1-.04*sin(t*3+u*4)),y+wv]);bot.push([x+u*w*(1-.04*sin(t*3+u*4)),y+h+wv+u*h*.05])}
  const pts=[...top,...bot.reverse()].flat();g.poly(pts).fill(color)
  // stripe + shading
  const s1=[],s2=[];for(let i=0;i<=N;i++){s1.push([top[i][0],C.mix(top[i][1],bot[N-i][1],.38)]);s2.push([top[i][0],C.mix(top[i][1],bot[N-i][1],.62)])}
  g.poly([...s1,...s2.reverse()].flat()).fill({color:stripe,alpha:.9})
  for(let i=0;i<N;i++){const u=i/N,sh=sin(t*4.2+seed-u*5-1.2);if(sh>0)g.poly([top[i][0],top[i][1],top[i+1][0],top[i+1][1],bot[N-i-1][0],bot[N-i-1][1],bot[N-i][0],bot[N-i][1]]).fill({color:0x000000,alpha:.25*sh})}}}}
})()
// crowd figure textures, cached by pose+colour. Feet at anchor (.5, 350/360). Figure ~ 235 px tall in the texture.
;(function(){const C=Court,K=C.lib.kit,cache={}
K.POSES=['idle','cheer','point','phone','clap','arms','duck','sign']
K.SHIRTS=['#4d5b78','#7a4b5a','#3f6170','#6b5f4a','#5a4a72','#2f3a4a','#86604a','#4a6a5a']
K.crowdTex=(pose,ci,signFn)=>{const key=pose+ci+(signFn?'s':'');if(cache[key])return cache[key]
 return cache[key]=K.tex(150,360,(c)=>{c.translate(75,350);c.scale(1.12,1.12);K.stick(c,pose,{shirt:K.SHIRTS[ci%K.SHIRTS.length],pants:['#262833','#2c2530','#1f2a30'][ci%3],sign:signFn})},1)}
K.FEET=350/360})()

// ---------- VOLUME helpers (user rule 2026-12-19: every object has volume; never for characters/crowd figures)
// Convention: the camera looks slightly down, key light from above, warm rim on the right edge (like the cast).
// A box shows its front face (cel bands: light top, base, darker foot), its top plane skewed back-right, a darker
// side face on the left, ink outline, a warm rim line on the right edge and ambient occlusion where it meets the floor.
;(function(){const C=Court,K=C.lib.kit,{PI,min,max,abs}=Math
const INK='#100b12',RIMC='#ffc993'
const mixs=(a,b,u)=>K.css(K.mixc(a,b,u))
K.INK=INK
// recessed window: reveal shadow (top + left inner bands), lit sill ledge with a drop shadow, glass sheen
K.reveal=(c,X,Y,W,H,{lit=false,depth=null,sill=true}={})=>{const d=depth??max(2,min(W,H)*.12)
 c.fillStyle=K.lin(c,0,Y,0,Y+d*1.6,'rgba(6,6,12,.62)','rgba(6,6,12,0)');c.fillRect(X,Y,W,d*1.6)
 c.fillStyle=K.lin(c,X,0,X+d*1.2,0,'rgba(6,6,12,.5)','rgba(6,6,12,0)');c.fillRect(X,Y,d*1.2,H)
 c.fillStyle=lit?'rgba(255,236,200,.18)':'rgba(170,190,230,.10)';c.fillRect(X+W-d*.5,Y,d*.5,H)
 if(sill){const sh=max(1.5,d*.55);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(X-d*.3,Y+H+sh,W+d*.6,sh*.9)
  c.fillStyle='rgba(150,150,165,.55)';c.fillRect(X-d*.5,Y+H,W+d,sh);c.fillStyle='rgba(255,220,180,.35)';c.fillRect(X-d*.5,Y+H,W+d,max(1,sh*.3))}}
// contact shadow / ambient occlusion under an object standing on y
K.ao=(c,x,y,w,a=.55,h=null)=>{c.save();c.translate(x,y);c.scale(1,(h??w*.12)/w);const g=c.createRadialGradient(0,0,0,0,0,w*.6);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.6,`rgba(0,0,0,${a*.45})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-w*.6,-w*.6,w*1.2,w*1.2);c.restore()}
// box with volume. x,y = top-left of the FRONT face, w,h its size; dz = depth of the top/side planes in px.
// opts: col, top (true), side ('left'|'right'|null), ink (px, 0 = none), rim (true), ao (true), r (corner bevel px), shade (0..1 band strength)
K.vbox=(c,x,y,w,h,col,{dz=null,top=true,side='left',ink=null,rim=true,ao=true,shade=1,bevel=null}={})=>{
 col=K.css(C.hex(col));const D=dz??min(w,h)*.18,sx=D*.55,sy=-D*.5,lw=ink??max(1,min(w,h)*.02),b=bevel??max(1,min(w,h)*.04)
 if(ao)K.ao(c,x+w/2+sx*.3,y+h,w*1.25,.5)
 const path=()=>{c.beginPath();c.moveTo(x,y);if(top){c.lineTo(x+sx,y+sy);c.lineTo(x+w+sx,y+sy)}c.lineTo(x+w+(top||side==='right'?sx:0),y+h+(side==='right'?sy:0));c.lineTo(x+w,y+h);c.lineTo(x,y+h);if(side==='left'){c.lineTo(x+sx*0,y+h)}c.closePath()}
 if(lw){c.save();c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=lw*2;c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y);if(top){c.lineTo(x+sx,y+sy);c.lineTo(x+w+sx,y+sy);c.lineTo(x+w+sx,y+h+sy)}c.lineTo(x+w,y+h);c.closePath();c.stroke();c.restore()}
 // right side plane (seen because the top recedes to the right)
 if(top){c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+sx,y+sy);c.lineTo(x+w+sx,y+h+sy);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=K.lin(c,0,y,0,y+h,mixs(col,'#07080e',.25*shade),mixs(col,'#07080e',.5*shade));c.fill()
  c.beginPath();c.moveTo(x,y);c.lineTo(x+sx,y+sy);c.lineTo(x+w+sx,y+sy);c.lineTo(x+w,y);c.closePath();c.fillStyle=K.lin(c,0,y+sy,0,y,mixs(col,'#9fb4e0',.3*shade),mixs(col,'#ffffff',.12*shade));c.fill()}
 c.fillStyle=K.lin(c,0,y,0,y+h,[0,mixs(col,'#ffffff',.1*shade)],[.12,col],[.7,mixs(col,'#07080e',.12*shade)],[1,mixs(col,'#07080e',.32*shade)]);c.fillRect(x,y,w,h)
 // bevel highlight along the top edge, darker foot, rim on the right
 c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x,y,w,b)
 if(rim){c.fillStyle=K.css(RIMC,.55);c.fillRect(x+w+(top?sx:0)-b,y+(top?sy:0),b,h)}
 if(side==='left'){c.fillStyle=K.lin(c,x,0,x+min(w*.25,D),0,'rgba(0,0,0,.28)','rgba(0,0,0,0)');c.fillRect(x,y,min(w*.25,D),h)}}
// vertical cylinder (posts, bins, poles, pipes): shading across, elliptic top cap, rim on the right
K.vcyl=(c,x,y,w,h,col,{cap=true,ink=null,ao=true,capCol=null,rim=true}={})=>{col=K.css(C.hex(col));const lw=ink??max(.8,w*.05),e=w*.16
 if(ao)K.ao(c,x+w/2,y+h,w*1.5,.55)
 if(lw){c.strokeStyle=INK;c.lineWidth=lw*2;c.beginPath();c.roundRect(x,y-(cap?e:0),w,h+(cap?e:0),min(w/2,e));c.stroke()}
 c.fillStyle=K.lin(c,x,0,x+w,0,[0,mixs(col,'#07080e',.55)],[.22,mixs(col,'#07080e',.15)],[.55,col],[.78,mixs(col,'#ffffff',.25)],[.88,mixs(col,'#07080e',.1)],[1,mixs(col,'#07080e',.45)]);c.fillRect(x,y,w,h)
 c.fillStyle=K.lin(c,0,y+h-min(h*.25,w),0,y+h,'rgba(0,0,0,0)','rgba(0,0,0,.35)');c.fillRect(x,y+h-min(h*.25,w),w,min(h*.25,w))
 if(rim){c.fillStyle=K.css(RIMC,.5);c.fillRect(x+w*.9,y,max(.8,w*.07),h)}
 if(cap){c.beginPath();c.ellipse(x+w/2,y,w/2,e,0,0,PI*2);c.fillStyle=capCol||mixs(col,'#9fb4e0',.25);c.fill();c.lineWidth=max(.6,lw*.6);c.strokeStyle=INK;c.stroke()}}
// round tube along a polyline (rails, handrails, pipes, fire escape bars): ink, body, highlight on top
K.vtube=(c,pts,w,col,{ink=true,hi=.45}={})=>{const L=(lw,s,dy=0)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]+dy):c.moveTo(p[0],p[1]+dy));c.lineWidth=lw;c.strokeStyle=s;c.stroke()}
 c.save();c.lineCap='round';c.lineJoin='round';if(ink)L(w+max(1.2,w*.35),INK);L(w,K.css(C.hex(col)));L(w*.45,mixs(C.hex(col),'#07080e',.35),w*.22);L(max(.6,w*.25),`rgba(255,255,255,${hi})`,-w*.22);c.restore()}
// horizontal ledge / cornice / kerb: lit top strip, face, shadow cast below
K.ledge=(c,x0,x1,y,h,col,{top=null,cast=null}={})=>{col=K.css(C.hex(col));const t=top??max(2,h*.45),cs=cast??h*1.4
 c.fillStyle=K.lin(c,0,y+h,0,y+h+cs,'rgba(0,0,0,.45)','rgba(0,0,0,0)');c.fillRect(x0,y+h,x1-x0,cs)
 c.fillStyle=K.lin(c,0,y,0,y+h,col,mixs(col,'#07080e',.35));c.fillRect(x0,y,x1-x0,h)
 c.fillStyle=mixs(col,'#cfd8f0',.3);c.fillRect(x0,y-t,x1-x0,t);c.fillStyle='rgba(255,220,180,.35)';c.fillRect(x0,y-t,x1-x0,max(1,t*.25))
 c.fillStyle=K.INK;c.fillRect(x0,y+h-max(1,h*.08),x1-x0,max(1,h*.08))}
// pilaster: a flat vertical column standing out of a wall (lit right edge, shadow to the left)
K.pilaster=(c,x,y,w,h,col)=>{col=K.css(C.hex(col));c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x-w*.35,y,w*.35,h)
 c.fillStyle=K.lin(c,x,0,x+w,0,mixs(col,'#07080e',.2),col,mixs(col,'#ffffff',.15));c.fillRect(x,y,w,h);c.fillStyle=K.css(RIMC,.3);c.fillRect(x+w-max(1,w*.1),y,max(1,w*.1),h)}
// door / opening recess: frame, inner jamb shadow, threshold step
K.recess=(c,x,y,w,h,{d=null,frame='#2a2c34'}={})=>{const D=d??w*.08;c.fillStyle=frame;c.fillRect(x-D*.6,y-D*.6,w+D*1.2,h+D*.6)
 c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x,y,w,D);c.fillRect(x,y,D*.8,h);c.fillStyle='rgba(255,220,180,.2)';c.fillRect(x+w-D*.4,y,D*.4,h)
 c.fillStyle='#4a4a52';c.fillRect(x-D,y+h,w+D*2,D*.7);c.fillStyle='rgba(255,220,180,.3)';c.fillRect(x-D,y+h,w+D*2,max(1,D*.15))}
// soft volume overlay for something already drawn flat in a rect: 'cyl' (across) or 'box' (top light, foot dark)
K.volumize=(c,x,y,w,h,kind='box',a=1)=>{if(kind==='cyl'){c.fillStyle=K.lin(c,x,0,x+w,0,`rgba(0,0,0,${.5*a})`,`rgba(0,0,0,${.05*a})`,`rgba(255,255,255,${.16*a})`,`rgba(0,0,0,${.4*a})`)}
 else c.fillStyle=K.lin(c,0,y,0,y+h,`rgba(255,255,255,${.14*a})`,'rgba(0,0,0,0)',`rgba(0,0,0,${.35*a})`);c.fillRect(x,y,w,h)}
})()
