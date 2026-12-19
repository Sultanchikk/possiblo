// Court film FX: powers and elements (villain_body BIBLE §3.3, §3.4, §3.6 screen cracks).
// Same cel look as fx/particles.js: flat shapes in 2-3 tones, one shared ink edge, hard edges, additive glow only on
// the hottest points (lightning core, fire core, sparks). Deterministic: every effect is a pure function of (t - t0)
// and a seed; flicker is quantised to 12 steps a second (animation on 2s).
//
// Usage:
//   const pw=Court.fx.powers(layer,{refract:[bgLayer,...],under:layerBehindActors})
//   refract: layers bent by the gravity warps (optional); under: a layer drawn before the actors for ground marks,
//   the far rain and the back half of ground rings (optional; without it they go under the effects in `layer`)
//   pw.iceFist({...}).lightning({...})...;  in draw(t): pw.update(t)
// Positions are in the layer's coordinates (action plane: feet on y = 0). Any position can be given as a function
// `at:(t)=>[x,y]` instead of x,y, so an effect follows a hand or a body (read actor.joints after actor.draw()).
//
// Effects (see each draw function for its options):
//   iceFist        frost spirals into the glove, a faceted ice fist grows in 4 steps, flies, shatters on contact
//   lightning      white-violet branching bolt, re-strikes on 2s, crawling arcs at the hand, sparks + afterglow + scorch
//   fire           cel fire tongues (dark red tips, orange body, yellow core), embers, heat shimmer; follows `at`
//   wind           white streak lines with ink edges, leaves and paper carried along
//   stoneLift      pavement slabs pried out of the ground, rising with wobble, dust and grit falling off, holes left behind
//   shell          the gravity shell's faint lens edge (always-on look), with a tired stutter (`flicker`)
//   shellRipple    gravity shell: bubble edge + concentric refraction rings from the hit point (+ DisplacementFilter)
//   lift           an object (faceted stone, 3D slab, cylinder bin, or your own draw fn) rising with slow spin, cast shadow, dust falling off
// Props have volume (top planes in perspective, thickness, shading, rim light, cast shadows); characters stay flat.
//   hangDrops      raindrops fall, brake and hang still in rings around a point (the raised finger)
//   dustRing       flat ring of cel dust pushed outward along the ground
//   smear          a 2-frame cel smear of a fast strike along the fist's path
//   soulSmoke      grey light leaking from both eyes like thin smoke, fading (strength fn)
//   blackDot       tiny matt black dot with a thin violet rim, specks and light spiralling into it, lens warp
//   rain           streaks at three depths, ground splashes, edge drips; bends around moving bodies (`bend`)
//   screenCracks   cracks spreading from a point across a rectangle, white glints on the crack lines
(function(){
const C=window.Court,{sin,cos,PI,max,min,abs,sqrt,atan2,exp,floor,ceil,hypot}=Math,INK=0x100b12
const R=C.rand,ease=C.ease,TAU=PI*2
const pos=(e,t)=>e.at?e.at(t):[e.x,e.y]
const step=(k,f=12)=>floor(k*f)
const rot=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]

// cel cloud (shared ink silhouette, base, mid, highlight), as in particles.js
function cloud(g,cs,cols,ink=3.5){
 cs=cs.filter(c=>c[2]>2.5);if(!cs.length)return
 for(const [x,y,r] of cs)g.circle(x,y,r+min(ink,r*.22)).fill(INK)  // thin ink on dying puffs, so they never turn into black beads
 for(const [x,y,r] of cs)g.circle(x,y,r).fill(cols[0])
 for(const [x,y,r] of cs)g.circle(x-r*.16,y-r*.2,r*.8).fill(cols[1])
 for(const [x,y,r] of cs)g.circle(x-r*.32,y-r*.38,r*.42).fill(cols[2])
}
// faceted crystal: each edge makes a triangle to an inner point; the triangle's tone follows its normal against a
// light from the upper left, so a polygon reads as a cut gem in 3 tones with one ink outline.
const ICE=[0x5fa9c8,0x9fdcef,0xe4fbff]
function crystal(g,pts,cols=ICE,w=3){
 const n=pts.length/2;let cx=0,cy=0;for(let i=0;i<n;i++){cx+=pts[i*2];cy+=pts[i*2+1]}cx/=n;cy/=n
 let rr=0;for(let i=0;i<n;i++)rr=max(rr,hypot(pts[i*2]-cx,pts[i*2+1]-cy))
 const ix=cx-rr*.18,iy=cy-rr*.2
 g.poly(pts).fill(cols[1])
 for(let i=0;i<n;i++){const ax=pts[i*2],ay=pts[i*2+1],bx=pts[(i+1)%n*2],by=pts[(i+1)%n*2+1]
  let nx=by-ay,ny=-(bx-ax);const l=hypot(nx,ny)||1;nx/=l;ny/=l
  const d=-nx*.62-ny*.78,col=d>.35?cols[2]:d<-.25?cols[0]:cols[1]
  g.poly([ax,ay,bx,by,ix,iy]).fill(col)}
 for(let i=0;i<n;i++)g.moveTo(ix,iy).lineTo(pts[i*2],pts[i*2+1]).stroke({width:1.2,color:INK,alpha:.35})
 g.poly(pts).stroke({width:w,color:INK,join:'miter'})
}
// 4-point glint star
function glint(g,x,y,s,a=1,col=0xffffff){
 g.poly([x,y-s,x+s*.18,y-s*.18,x+s,y,x+s*.18,y+s*.18,x,y+s,x-s*.18,y+s*.18,x-s,y,x-s*.18,y-s*.18]).fill({color:col,alpha:a})
}
// ---- volume for props (user rule: everything but the characters has volume; stickmen stay flat)
// slab3d: a paving slab seen a little from above: lit top face in perspective, front edge with thickness, dark side
// face, a broken underside with soil and pebbles, a rim light on the top's back edge. P(lx,ly) maps local -> world
// (local: x right, y down; the front top edge is y = 0). cols: [top, top shade, front, side]
const PAVE=[0xa29d97,0x8a8580,0x6c6762,0x4d4945]
function slab3d(g,P,w,d,th,seed,cols=PAVE,soil=true){
 const ox=d*.38,dy=d*.42,F=(x,y)=>P(x,y)
 const top=[F(-w/2,0),F(w/2,0),F(w/2+ox,-dy),F(-w/2+ox,-dy)],front=[F(-w/2,0),F(w/2,0),F(w/2,th),F(-w/2,th)],side=[F(w/2,0),F(w/2+ox,-dy),F(w/2+ox,-dy+th),F(w/2,th)]
 if(soil){const sp=[F(-w/2,th)];for(let i=1;i<8;i++){const q=i/8;sp.push(F(-w/2+w*q+(R(seed+i)-.5)*8,th+(6+R(seed+i*3)*12)))}sp.push(F(w/2,th),F(w/2+ox,-dy+th))
  g.poly(sp.flat()).fill(0x3e3024).stroke({width:2.5,color:INK,join:'round'})
  for(let i=0;i<4;i++){const [px,py]=F(-w/2+w*(.15+R(seed+i*7)*.7),th+5+R(seed+i*5)*6);g.circle(px,py,2.5+R(seed+i)*2.5).fill(0x7d7468).stroke({width:1.2,color:INK})}}
 g.poly(side.flat()).fill(cols[3]).stroke({width:3,color:INK,join:'round'})
 g.poly(front.flat()).fill(cols[2]).stroke({width:3,color:INK,join:'round'})
 g.poly(top.flat()).fill(cols[0]).stroke({width:3,color:INK,join:'round'})
 // top shading: a cooler band toward the front edge and one stain; strata on the broken front; rim light on the back edge
 g.poly([...F(-w/2,0),...F(w/2,0),...F(w/2+ox*.3,-dy*.3),...F(-w/2+ox*.3,-dy*.3)]).fill({color:cols[1],alpha:.9})
 const st=F(-w*.15+ox*.5,-dy*.55);g.ellipse(st[0],st[1],w*.12,dy*.18).fill({color:0x000000,alpha:.1})
 for(let i=1;i<3;i++){const a=F(-w/2+4,th*i/3),b=F(w/2-4,th*i/3+(R(seed+i)-.5)*4);g.moveTo(a[0],a[1]).lineTo(b[0],b[1]).stroke({width:1.4,color:INK,alpha:.45})}
 const r0=F(-w/2+ox,-dy),r1=F(w/2+ox,-dy);g.moveTo(r0[0],r0[1]).lineTo(r1[0],r1[1]).stroke({width:3,color:0xdfe6f2,alpha:.75,cap:'round'})
 const c0=F(-w/2,0),c1=F(-w/2+ox,-dy);g.moveTo(c0[0],c0[1]).lineTo(c1[0],c1[1]).stroke({width:2,color:0xdfe6f2,alpha:.5,cap:'round'})
}
const STONE=[0x5a524a,0x8a8074,0xbcb09f]
// cast shadow on the floor under a lifted thing: shrinks and fades with height
function castShadow(g,x,fl,w,h){const k=C.clamp(1-h/700);if(k<=0)return;g.ellipse(x,fl,w*(.55+.45*k),w*.14*(.6+.4*k)).fill({color:0x000000,alpha:.38*k})}
// jagged polyline by midpoint displacement (seeded)
function bolt(x1,y1,x2,y2,seed,amp,depth){
 let pts=[[x1,y1],[x2,y2]]
 for(let d=0;d<depth;d++){const nx=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],L=hypot(bx-ax,by-ay)
   const off=(R(seed+d*97+i*13.7)-.5)*2*amp*L,px=-(by-ay)/(L||1),py=(bx-ax)/(L||1)
   nx.push(pts[i],[(ax+bx)/2+px*off,(ay+by)/2+py*off])}
  nx.push(pts[pts.length-1]);pts=nx}
 return pts
}
const strokePath=(g,pts,st)=>{g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.stroke(st)}

// ---- the ring displacement map shared by the gravity warps (neutral grey at the edges, so outside it nothing moves)
let RING_TEX=null
function ringTexture(){
 if(RING_TEX)return RING_TEX
 const N=256,cv=document.createElement('canvas');cv.width=cv.height=N
 const x=cv.getContext('2d'),im=x.createImageData(N,N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const dx=(i-N/2)/(N/2),dy=(j-N/2)/(N/2),r=hypot(dx,dy)
  const env=r>=1?0:sin(PI*r)**1.5,w=sin(r*PI*5)*env,ux=r?dx/r:0,uy=r?dy/r:0,o=(j*N+i)*4
  im.data[o]=128+127*ux*w;im.data[o+1]=128+127*uy*w;im.data[o+2]=128;im.data[o+3]=255}
 x.putImageData(im,0,0)
 RING_TEX=PIXI.Texture.from(cv);return RING_TEX
}

C.fx.powers=(layer,opts={})=>{
 const back=new PIXI.Graphics();(opts.under||layer).addChild(back)   // things behind the actors (holes, scorch, far rain, back half of rings) when opts.under is given
 const g=new PIXI.Graphics();layer.addChild(g)
 const add=new PIXI.Graphics();add.blendMode='add';layer.addChild(add)
 const list=[],refract=opts.refract||[]
 const api={g,add,back,list,
  add(kind,o){const e=Object.assign({kind,seed:1,size:1},o)
   if((kind==='shellRipple'||kind==='blackDot')&&refract.length){ // a DisplacementFilter on the background layers
    const sp=new PIXI.Sprite(ringTexture());sp.anchor.set(.5);layer.addChild(sp)
    const f=new PIXI.DisplacementFilter({sprite:sp,scale:0});f.enabled=false
    for(const l of refract)l.filters=[...(l.filters||[]),f];e.warp={sp,f}}
   list.push(e);return api},
  update(t){back.clear();g.clear();add.clear()
   for(const e of list){const k=t-e.t0,L=e.life??life[e.kind];if(e.warp){e.warp.f.enabled=false;e.warp.f.scale.x=e.warp.f.scale.y=0}
    if(k<0||k>L)continue;draw[e.kind](e,k,t)}},
 }
 for(const n of ['smear','soulSmoke','shell','iceFist','lightning','fire','wind','stoneLift','shellRipple','lift','hangDrops','dustRing','blackDot','rain','screenCracks'])api[n]=o=>api.add(n,o)
 const life={smear:.12,soulSmoke:1e9,shell:1e9,iceFist:4,lightning:1.2,fire:3,wind:3,stoneLift:4,shellRipple:.8,lift:6,hangDrops:6,dustRing:1.6,blackDot:6,rain:1e9,screenCracks:5}

 // little shared bits
 const sparks=(cx,cy,k,seed,s,cols,dir=-PI/2,spread=PI*1.7,n=18,fl=1e9)=>{
  for(let i=0;i<n;i++){const sd=seed*13+i,ang=dir+(R(sd)-.5)*spread,v=(420+R(sd+1)*800)*s,L=.45*(.5+R(sd+3)*.5)
   if(k>L)continue;const a=1-k/L,tl=.03+R(sd+2)*.03,k0=max(0,k-tl*1.8)
   const x=cx+cos(ang)*v*k,x0=cx+cos(ang)*v*k0,yy=q=>{const y=cy+sin(ang)*v*q+700*q*q;return y>fl?fl-(y-fl)*.35:y},y=yy(k),y0=yy(k0) // bounce off the floor
   add.moveTo(x0,y0).lineTo(x,y).stroke({width:(5+R(sd+4)*3)*s,color:cols[0],alpha:a,cap:'round'})
   add.moveTo(x0,y0).lineTo(x,y).stroke({width:(1.4+R(sd+4))*s,color:cols[1],alpha:a,cap:'round'})}}
 const mist=(cx,cy,k,seed,s,n,spread,rise,L,wind=0)=>{const cs=[]
  for(let i=0;i<n;i++){const sd=seed*17+i,q=ease.out(min(1,k/.6)),die=1-ease.in(min(1,k/(L*(.6+R(sd+4)*.4))))
   const a=R(sd)*TAU,x=cx+cos(a)*spread*s*(.2+.5*q)*(.4+R(sd+1)*.6)+C.noise(k*.9+sd)*18*s+wind*k*80*s
   const y=cy+sin(a)*spread*.22*s*q-rise*k*s*(.4+R(sd+2)*.6)
   cs.push([x,y,(16+R(sd+3)*18)*s*(.6+q*.5+k*.12)*die])}
  // frost mist is a cold haze, not a solid cloud: soft translucent ellipses, flattened and stretched, no ink edge
  for(const [x,y,r] of cs){if(r<2)continue;g.ellipse(x,y,r*1.6,r*.8).fill({color:0xcfe4ef,alpha:.22});g.ellipse(x-r*.2,y-r*.15,r*1.1,r*.5).fill({color:0xeef7fb,alpha:.25})}}

 const draw={
 // ---- 1. Ice fist. o: {t0, at|x,y (the glove), tx,ty (contact point on the target surface), size (1 = 380 px tall,
 //   about 1.6 m x 2.4 m), grow:[a,b] (growth window, s after t0), launch (s after t0), hit (s after t0), floor}
 iceFist(e,k,t){
  const S=380*e.size,[gx,gy]=pos(e,min(t,e.t0+(e.launch??1.4))),G=e.grow||[.35,1.25],LA=e.launch??1.4,HIT=e.hit??1.75,fl=e.floor??0
  const tx=e.tx??gx+800,ty=e.ty??gy,ang=atan2(ty-gy,tx-gx),flip=cos(ang)<0?-1:1
  // frost spiral into the glove (until the fist is complete)
  if(k<G[1]+.1){for(let i=0;i<22;i++){const sd=e.seed*7+i,ph=R(sd)*.9,q=C.clamp((k-ph*.6)/(G[1]-ph*.6+.05)),a0=R(sd+1)*TAU
    if(q<=0||q>=1)continue;const rr=(260+R(sd+2)*160)*e.size*(1-ease.inOut(q)),a=a0+q*5.5
    const x=gx+cos(a)*rr,y=gy+sin(a)*rr*.7,x2=gx+cos(a-.35)*rr*1.04,y2=gy+sin(a-.35)*rr*.73,f=(5+R(sd+3)*6)*e.size
    g.moveTo(x2,y2).quadraticCurveTo(gx+cos(a-.17)*rr*1.03,gy+sin(a-.17)*rr*.72,x,y).stroke({width:2.5*e.size,color:0xd9f4ff,alpha:.8*(1-q*.4),cap:'round'})
    crystal(g,[x,y-f,x+f*.6,y,x,y+f,x-f*.6,y],ICE,1.5)}
   const pul=.5+.5*sin(k*30);add.circle(gx,gy,(22+30*C.clamp(k/G[1]))*e.size).fill({color:0x9fe6ff,alpha:.25+.15*pul})}
  // the fist pose: attached to the glove, then flying to the contact point
  const P=(lx,ly)=>{const [rx,ry]=rot(lx*S,ly*S*flip,ang);return [ox+rx,oy+ry]}
  let ox=gx,oy=gy
  const front=1.5*S,u=C.clamp((k-LA)/(HIT-LA))
  if(k>LA){const q=ease.in(u);ox=gx+(tx-gx-cos(ang)*front)*q;oy=gy+(ty-gy-sin(ang)*front)*q}
  if(k<HIT&&k>G[0])mist(gx,gy,k-G[0],e.seed,e.size*.9,7,140,30,3.5,0)
  if(k<HIT){
   const gp=C.clamp((k-G[0])/(G[1]-G[0])),stage=k<G[0]?0:min(4,1+floor(gp*4))
   const pop=i=>{const ts=G[0]+(G[1]-G[0])*(i/4),a=C.clamp((k-ts)/.12);return a<=0?0:a>=1?1:.7+.36*sin(a*PI*.5)+(a>.5?-.06*(a-.5)*2:0)}
   const blk=(pts,i)=>{const sc=pop(i);if(sc<=0)return;let mx=0,my=0;for(let j=0;j<pts.length;j++){mx+=pts[j][0];my+=pts[j][1]}mx/=pts.length;my/=pts.length
    crystal(g,pts.flatMap(([x,y])=>P(mx+(x-mx)*sc,my+(y-my)*sc)),ICE,3)}
   const SP=[[[-.05,-.16],[.04,-.02],[-.36,-.27]],[[-.05,.15],[.05,.02],[-.3,.31]],[[.55,-.38],[.74,-.47],[.47,-.7]],[[.84,-.48],[1.0,-.46],[.9,-.7]],[[.62,.4],[.82,.43],[.64,.62]],[[.2,-.22],[.36,-.28],[.18,-.44]]]
   if(stage>=1){for(let i=0;i<2;i++)blk(SP[i],0)}
   if(stage>=2)blk([[-.05,-.16],[.2,-.25],[.52,-.33],[.6,0],[.52,.3],[.2,.22],[-.05,.15]],1)
   if(stage>=3){blk([[.45,-.42],[.8,-.5],[1.12,-.44],[1.22,-.1],[1.15,.36],[.85,.45],[.5,.38],[.42,0]],2);blk(SP[5],2)}
   if(stage>=4){for(let i=0;i<4;i++){const y0=-.47+i*.215;blk([[1.06,y0],[1.36,y0-.03],[1.5,y0+.05],[1.5,y0+.16],[1.37,y0+.21],[1.06,y0+.2]],3)}
    blk([[.7,.18],[1.05,.1],[1.3,.19],[1.28,.34],[1.0,.41],[.72,.35]],3);for(let i=2;i<5;i++)blk(SP[i],3)}
   // glints on the facets, a frost trail while flying
   if(stage>=3)for(let i=0;i<5;i++){const sd=e.seed*3+i+step(k,8)*7,[x,y]=P(.3+R(sd)*1.1,-.4+R(sd+1)*.75);glint(add,x,y,(10+R(sd+2)*12)*e.size,.9)}
   if(k>LA){const [bx,by]=P(-.1,0);for(let i=0;i<7;i++){const off=(i-3)*.07*S,len=(120+R(e.seed+i)*200)*e.size*u
     const nx=-sin(ang),ny=cos(ang);g.moveTo(bx+nx*off,by+ny*off).lineTo(bx+nx*off-cos(ang)*len,by+ny*off-sin(ang)*len).stroke({width:(3+R(i)*3)*e.size,color:0xe8f8ff,alpha:.85,cap:'round'})}}
  }else{
   // shatter: shards burst back off the surface, spin, fall and settle on the floor; a mist burst
   const k2=k-HIT,[cx,cy]=[tx-cos(ang)*S*.6,ty-sin(ang)*S*.6]
   mist(tx-cos(ang)*S*.25,ty,k2,e.seed+5,e.size*1.3,11,240,60,2.0)
   for(let i=0;i<34;i++){const sd=e.seed*11+i,lx=R(sd)*1.5,ly=-.45+R(sd+1)*.85,[sx,sy]=P(lx,ly)
    const a=ang+PI+(R(sd+2)-.5)*2.4,v=(250+R(sd+3)*700)*e.size,r=(14+R(sd+4)*34)*e.size
    let x=sx+cos(a)*v*k2,y=sy+sin(a)*v*k2-260*k2+1500*k2*k2,sp=(R(sd+5)-.5)*14*min(k2,.8)
    if(y>fl-r*.3){y=fl-r*.3;sp=(R(sd+5)-.5)*14*.8} // settled on the floor
    const n=3+floor(R(sd+6)*2),pts=[];for(let j=0;j<n;j++){const aa=sp+j*TAU/n+R(sd+j)*.6,rr=r*(j===0?1:.45+R(sd+j+9)*.4);pts.push(x+cos(aa)*rr,y+sin(aa)*rr)}
    crystal(g,pts,ICE,2.5)
    if(R(sd+7)>.6&&(step(k2,12)+i)%3===0)glint(add,x,y,r*.7,.9)}}
 },
 // ---- 2. Lightning. o: {t0, at|x,y (source, the hand), tx,ty or to:(t)=>[x,y] (where it lands), dur (s of strikes),
 //   branches, size, ground:true (afterglow + scorch on the floor at the landing point)}
 lightning(e,k,t){
  const [ax,ay]=pos(e,t),[bx,by]=e.to?e.to(t):[e.tx,e.ty],s=e.size,D=e.dur??.6,st=step(k,12)
  // crawling arcs around the hand (charge and strike)
  for(let i=0;i<3;i++){const sd=e.seed*5+st*31+i;if(R(sd)<.35)continue;const a0=R(sd+1)*TAU,a1=a0+.8+R(sd+2)*1.5,r=(30+R(sd+3)*40)*s
   const pts=bolt(ax+cos(a0)*r,ay+sin(a0)*r,ax+cos(a1)*r*.8,ay+sin(a1)*r*.8,sd,.35,3)
   strokePath(add,pts,{width:6*s,color:0x8d6bff,alpha:.35,cap:'round',join:'round'});strokePath(g,pts,{width:2*s,color:0xf4efff,cap:'round',join:'round'})}
  const kk=k-(e.lead??.15);if(kk<0||kk>D+.5)return
  // strike frames: on in 2-3 frame bursts, off in between; the last strike is the longest
  const on=kk<D&&(R(e.seed*3+st)>.3||st%4===0)
  if(on){const amp=.16,main=bolt(ax,ay,bx,by,e.seed*100+st,amp,6)
   const paths=[[main,1]]
   const nb=e.branches??4;for(let i=0;i<nb;i++){const sd=e.seed*50+st*7+i,j=floor((.15+R(sd)*.55)*(main.length-1)),[px,py]=main[j]
    const L=hypot(bx-ax,by-ay)*(.15+R(sd+1)*.25),a=atan2(by-ay,bx-ax)+(R(sd+2)>.5?1:-1)*(.4+R(sd+3)*.6)
    const br=bolt(px,py,px+cos(a)*L,py+sin(a)*L,sd,.22,4);paths.push([br,.5])
    if(R(sd+4)>.5){const q=floor(br.length*.5),[qx,qy]=br[q],a2=a+(R(sd+5)-.5)*1.4;paths.push([bolt(qx,qy,qx+cos(a2)*L*.5,qy+sin(a2)*L*.5,sd+9,.25,3),.3])}}
   for(const [p,w] of paths)strokePath(add,p,{width:34*s*w,color:0x7a55ff,alpha:.22,cap:'round',join:'round'})
   for(const [p,w] of paths)strokePath(g,p,{width:(12*w+3)*s,color:INK,cap:'round',join:'round'})
   for(const [p,w] of paths)strokePath(g,p,{width:9*s*w,color:0xb9a2ff,cap:'round',join:'round'})
   for(const [p,w] of paths)strokePath(g,p,{width:3.6*s*w,color:0xffffff,cap:'round',join:'round'})
   add.circle(bx,by,60*s).fill({color:0xd9ccff,alpha:.5});add.circle(ax,ay,40*s).fill({color:0xd9ccff,alpha:.4})}
  // sparks at the landing point on every new strike, afterglow + scorch on the floor
  for(let j=0;j<=min(st,floor(D*12));j+=2){const kj=k-j/12-(e.lead??.15);if(kj>=0&&kj<.5)sparks(bx,by,kj,e.seed*9+j,s,[0x9b7bff,0xffffff],-PI/2,PI*1.5,14,e.floor??by)}
  if(e.ground!==false){const a=C.clamp(1-(kk-D)/.5),f=on?1:.55
   back.ellipse(bx,by+4,70*s,14*s).fill({color:0x050307,alpha:.55*C.clamp(kk/.1)})
   add.ellipse(bx,by,140*s,30*s).fill({color:0xa58bff,alpha:.35*a*f});add.ellipse(bx,by,60*s,12*s).fill({color:0xffffff,alpha:.4*a*f})}
 },
 // ---- 3. Fire (a punch or a flame). o: {t0, at|x,y, size, life, up:0..1 (how much the tongues rise rather than trail),
 //   dir (angle the fire points when still; default up), shimmer:true, embers:true}
 fire(e,k,t){
  const s=e.size,[x,y]=pos(e,t),[x0,y0]=pos(e,t-1/24),vx=(x-x0)*24,vy=(y-y0)*24,sp=hypot(vx,vy)
  const L=e.life??life.fire,grow=ease.out(C.clamp(k/.18))*(1-ease.in(C.clamp((k-L+.35)/.35))),fs=step(k,12)
  // trail direction: opposite to the motion, bent upward; when still, straight up (or e.dir)
  const still=e.dir??-PI/2,mv=sp>60?atan2(-vy,-vx):still,wm=C.clamp(sp/900),up=e.up??.35
  const base=atan2(sin(mv)*wm+sin(still)*(1-wm)+(-1)*up*wm*.6,cos(mv)*wm+cos(still)*(1-wm))
  const tongues=[],backT=[]
  const bb=atan2(sin(base)+sin(still)*1.5,cos(base)+cos(still)*1.5) // the back layer rises more than it trails, so it never sweeps over the caster's head
  for(let i=0;i<7;i++){const sd=e.seed*71+i,a=bb+(R(sd)-.5)*.9+C.noise(fs*.6+sd)*.25
   backT.push({a,len:(115+R(sd+1)*110)*s*(1+wm*.8)*(.8+.3*R(sd+fs*5))*grow,w:(38+R(sd+2)*24)*s*grow,bx:x+(R(sd+3)-.5)*60*s,by:y+(R(sd+4)-.5)*50*s,sd})}
  for(let i=0;i<9;i++){const sd=e.seed*19+i,a=base+(R(sd)-.5)*1.1+C.noise(fs*.7+sd)*.25
   const len=(90+R(sd+1)*110)*s*(1+wm*.8)*(.75+.35*R(sd+fs*3))*grow,w=(26+R(sd+2)*20)*s*grow
   const bx=x+(R(sd+3)-.5)*40*s,by=y+(R(sd+4)-.5)*40*s
   tongues.push({a,len,w,bx,by,sd})}
  const shape=(tg,lf,wf)=>{const {a,len,w,bx,by,sd}=tg,ux=cos(a),uy=sin(a),nx=-uy,ny=ux,L2=[],R2=[],n=6
   for(let j=0;j<=n;j++){const q=j/n,wig=sin(q*3.2+fs*1.7+sd)*w*.45*q,cx=bx+ux*len*lf*q+nx*wig,cy=by+uy*len*lf*q+ny*wig,hw=w*wf*(1-q)**.75*(q<.2?.75+q*1.25:1)
    L2.push(cx+nx*hw,cy+ny*hw);R2.unshift(cx-nx*hw,cy-ny*hw)}
   return L2.concat(R2)}
  // heat glow on the ground under the flame (e.floor), brighter the closer the fire is
  if(e.floor!=null){const hgt=e.floor-y,a=C.clamp(1-hgt/700)*grow;if(a>0){for(let i=0;i<4;i++)add.ellipse(x,e.floor,(90+i*55)*s,(14+i*9)*s).fill({color:0xff8a2a,alpha:.1*a});back.ellipse(x,e.floor,70*s,10*s).fill({color:0xffb45a,alpha:.25*a})}}
  // back layer: big dark tongues, then the front layer with the hot core; one shared ink silhouette
  for(const tg of backT.concat(tongues))g.poly(shape(tg,1,1)).fill(INK).stroke({width:7,color:INK,join:'round'})
  for(const tg of backT)g.poly(shape(tg,1,1)).fill(0x6e160e)
  for(const tg of backT)g.poly(shape(tg,.72,.75)).fill(0xc8401a)
  for(const tg of tongues)g.poly(shape(tg,1,1)).fill(0x8a1e12)
  for(const tg of tongues)g.poly(shape(tg,.8,.8)).fill(0xff7a1e)
  for(const tg of tongues)g.poly(shape(tg,.48,.5)).fill(0xffd24a)
  g.circle(x,y,36*s*grow).fill(0xff9a2e);g.circle(x,y,28*s*grow).fill(0xffd24a);g.circle(x,y,15*s*grow).fill(0xfff4c8)
  for(let i=0;i<6;i++)add.circle(x,y,(30+i*22)*s*grow).fill({color:0xff8a2a,alpha:.08});add.circle(x,y,22*s*grow).fill({color:0xffe9b0,alpha:.35})
  // embers: born at the flame, drifting up and back, some blink out
  if(e.embers!==false)for(let i=0;i<16;i++){const sd=e.seed*23+i,per=.7+R(sd)*.6,ag=(k+R(sd+1)*per)%per,born=k-ag
   if(born<0||born>L-.3)continue;const [px,py]=pos(e,e.t0+born),q=ag/per
   if(R(sd+floor(k*12))>.88&&q>.4)continue
   const ex=px+(R(sd+2)-.5)*60*s-vx*.05*q+C.noise(k*2+sd)*30*s*q,ey=py-(60+R(sd+3)*160)*s*q
   g.circle(ex,ey,(3.5+R(sd+4)*2.5)*s*(1-q*.5)).fill(0xffa040).stroke({width:1.5,color:INK})
   add.circle(ex,ey,7*s*(1-q)).fill({color:0xff9a3a,alpha:.35})}
  // heat shimmer: thin wavy lines rising above the flame
  if(e.shimmer!==false)for(let i=0;i<5;i++){const sd=e.seed*29+i,per=.9,ag=(k+R(sd)*per)%per,q=ag/per,hx=x+(i-2)*22*s,hy=y-(110+q*170)*s
   const a=.32*sin(q*PI)*grow;if(a<.02)continue
   g.moveTo(hx,hy);for(let j=1;j<=6;j++){const yy=hy-j*12*s;g.lineTo(hx+sin(j*1.3+k*9+sd)*8*s,yy)}
   g.stroke({width:2,color:0xffffff,alpha:a,cap:'round',join:'round'})}
 },
 // ---- 4a. Wind. o: {t0, x,y (centre of the gust), w,h (area), dir (angle), life, leaves:n, paper:n, size}
 wind(e,k,t){
  const s=e.size,d=e.dir??0,ux=cos(d),uy=sin(d),nx=-uy,ny=ux,W=e.w??1400,H=e.h??500,L=e.life??life.wind
  const fade=C.clamp(k/.25)*(1-C.clamp((k-L+.4)/.4))
  for(let i=0;i<18;i++){const sd=e.seed*31+i,per=.55+R(sd)*.35,ag=(k+R(sd+1)*per)%per,q=ag/per,off=(R(sd+2)-.5)*H
   const len=(160+R(sd+3)*260)*s,along=-W/2+q*(W+len)+0,curl=(R(sd+4)-.5)*36*s
   const hx=e.x+ux*along+nx*off,hy=e.y+uy*along+ny*off,tx=hx-ux*len,ty=hy-uy*len,mx=(hx+tx)/2+nx*curl,my=(hy+ty)/2+ny*curl
   const a=fade*sin(q*PI);if(a<.05)continue
   const wd=(3+R(sd+5)*3)*s
   const c1x=tx+(hx-tx)*.33+nx*curl,c1y=ty+(hy-ty)*.33+ny*curl,c2x=tx+(hx-tx)*.66-nx*curl*.6,c2y=ty+(hy-ty)*.66-ny*curl*.6
   g.moveTo(tx,ty).bezierCurveTo(c1x,c1y,c2x,c2y,hx,hy).stroke({width:wd+3,color:INK,alpha:a*.8,cap:'round'})
   g.moveTo(tx,ty).bezierCurveTo(c1x,c1y,c2x,c2y,hx,hy).stroke({width:wd,color:0xffffff,alpha:a,cap:'round'})
   // a thin second line riding beside the thick one
   if(R(sd+6)>.55)g.moveTo(tx+ux*len*.35+nx*10*s,ty+uy*len*.35+ny*10*s).bezierCurveTo(c1x+nx*10*s+ux*len*.2,c1y+ny*10*s+uy*len*.2,c2x+nx*10*s,c2y+ny*10*s,hx+nx*10*s-ux*20*s,hy+ny*10*s-uy*20*s).stroke({width:wd*.45,color:0xffffff,alpha:a*.8,cap:'round'})
   }
  // leaves and paper scraps tumbling along
  const nl=e.leaves??10,np=e.paper??2,LC=[[0x6f7d2e,0x95a447],[0x9a5f22,0xc8873a],[0x5b3a20,0x80562e]]
  for(let i=0;i<nl+np;i++){const sd=e.seed*41+i,per=1.1+R(sd)*.6,ag=(k+R(sd+1)*per)%per,q=ag/per,off=(R(sd+2)-.5)*H*.9
   if(k-ag<0)continue;const along=-W/2+q*W,bob=sin(q*TAU*1.5+sd)*40*s
   const px=e.x+ux*along+nx*(off+bob),py=e.y+uy*along+ny*(off+bob),a=fade*C.clamp(sin(q*PI)*3)
   if(a<.1)continue;const sp=k*(6+R(sd+3)*6)*(i%2?1:-1),fl=cos(k*(7+R(sd+4)*5)+sd)
   const P=(lx,ly)=>{const [rx,ry]=rot(lx,ly*fl,sp);return [px+rx,py+ry]}
   if(i<nl){const z=(16+R(sd+5)*8)*s,cl=LC[i%3],pts=[]
    for(let j=0;j<=8;j++){const q2=j/8,yy=sin(q2*PI)*z*.45;pts.push(...P(-z+q2*2*z,-yy))}
    for(let j=7;j>0;j--){const q2=j/8,yy=sin(q2*PI)*z*.45;pts.push(...P(-z+q2*2*z,yy))}
    g.poly(pts).fill(fl>0?cl[1]:cl[0]).stroke({width:2,color:INK,join:'round'})
    const a1=P(-z*1.25,0),a2=P(z*.8,0);g.moveTo(a1[0],a1[1]).lineTo(a2[0],a2[1]).stroke({width:1.5,color:INK})}
   else{const z=(26+R(sd+5)*10)*s,c=[P(-z,-z*.7),P(z,-z*.75),P(z*.9,z*.7),P(-z*1.05,z*.65)]
    g.poly(c.flat()).fill(fl>0?0xeeeae0:0xc9c4b8).stroke({width:2,color:INK,join:'round'})
    for(let j=0;j<3;j++){const l0=P(-z*.7,-z*.35+j*z*.3),l1=P(z*.6,-z*.35+j*z*.3);g.moveTo(l0[0],l0[1]).lineTo(l1[0],l1[1]).stroke({width:1.5,color:0x8a867c})}}}
 },
 // ---- 4b. Stone slabs lifting from the pavement. o: {t0, x,y (ground line), n, spread, size, rise, dur, seed,
 //   col (top), side (front face)}; holes and cracks stay in the ground
 stoneLift(e,k,t){
  const s=e.size,n=e.n??5,sp=(e.spread??520)*s,top=e.col??PAVE[0],side=e.side??PAVE[2],D=e.dur??1.6
  for(let i=0;i<n;i++){const sd=e.seed*37+i,cx=e.x+(i-(n-1)/2)*sp/n*1.6+(R(sd)-.5)*40*s,w=(90+R(sd+1)*70)*s,th=(22+R(sd+2)*14)*s,dp=12*s
   const t0=i*.09+R(sd+3)*.12,q=C.clamp((k-t0)/D),u=ease.inOut(q)
   // the hole the slab came from, with crack lines
   if(k>t0){
   const hd=w*.55*.42,ho=w*.55*.38 // the hole: the slab's footprint in perspective, with a soil far wall and a dark floor
   back.poly([cx-w/2,e.y,cx+w/2,e.y,cx+w/2+ho,e.y-hd,cx-w/2+ho,e.y-hd]).fill(0x0c0b0e).stroke({width:2.5,color:INK})
   back.poly([cx-w/2+ho,e.y-hd,cx+w/2+ho,e.y-hd,cx+w/2+ho*.8,e.y-hd+th*.8,cx-w/2+ho*.8,e.y-hd+th*.8]).fill(0x4a3a2c)
    for(let j=0;j<3;j++){const a=R(sd+j)*PI,x1=cx+(j-1)*w*.45;back.moveTo(x1,e.y+2).lineTo(x1+cos(a)*30*s,e.y+6+abs(sin(a))*10*s).stroke({width:2,color:INK})}}
   const rise=(e.rise??(260+R(sd+4)*200))*s*u,wob=sin(k*2.4+sd)*.05*u+(R(sd+5)-.5)*.35*u,bob=sin(k*3+sd)*6*s*u
   const ox=cx,oy=e.y-rise+bob-th/2
   const P=(lx,ly)=>{const [rx,ry]=rot(lx,ly,wob);return [ox+rx,oy+ry]}
   if(k<t0)continue
   castShadow(back,cx,e.y,w*.6,rise)
   slab3d(g,(lx,ly)=>P(lx,ly-th/2),w,w*.55,th,sd,[top,PAVE[1],side,PAVE[3]])
   // dust: a burst when it tears free, then grit trickling off the underside and falling to the ground
   if(k-t0<1.4){const kk=k-t0,cs=[];for(let j=0;j<7;j++){const sj=sd*3+j,q2=ease.out(min(1,kk/.5)),die=1-ease.in(min(1,kk/1.4))
     cs.push([cx+(R(sj)-.5)*w*1.4*q2,e.y-10*s-R(sj+1)*40*s*q2,(16+R(sj+2)*16)*s*(.5+q2*.6)*die])}
    cloud(g,cs,[0x6f6458,0x9a8c78,0xc9b89a],3)}
   for(let j=0;j<8;j++){const sj=sd*5+j,per=.5+R(sj)*.4,ag=((k-t0)+R(sj+1)*per)%per,born=k-t0-ag;if(born<0||born>D*1.3)continue
    const [px,py]=P((R(sj+2)-.5)*w*.8,th/2+6*s),fy=py+0.5*1600*ag*ag;if(fy>e.y)continue
    g.rect(px-2*s,fy-2*s,4*s,4*s).fill(0x8a7a66);if(j<3){const cs=[[px,fy,(6+R(sj+3)*5)*s*(1-ag/per)]];cloud(g,cs,[0x6f6458,0x9a8c78,0xc9b89a],2)}}}
 },
 // ---- 5. Gravity shell (always-on look, optional). o: {at|x,y, rx,ry, from,to (s), flicker:0..1 (tired stutter)}
 //   a faint lens edge: light outer line, dark inner line, two highlight arcs on the upper left; with flicker it stutters
 shell(e,k,t){
  if(t<(e.from??-1e9)||t>(e.to??1e9))return
  const [cx,cy]=pos(e,t),rx=e.rx??210,ry=e.ry??290,fk=e.flicker||0,st=step(t,12)
  let a=.3;if(fk&&R(e.seed*71+st)<fk*.6)a=R(e.seed*73+st)<.5?0:.08
  if(a<=0)return
  g.ellipse(cx,cy,rx,ry).stroke({width:3,color:0xe6eeff,alpha:a});g.ellipse(cx,cy,rx-4,ry-4).stroke({width:1.5,color:INK,alpha:a*.6})
  g.moveTo(cx-rx*.82,cy-ry*.3).bezierCurveTo(cx-rx*.8,cy-ry*.62,cx-rx*.55,cy-ry*.86,cx-rx*.25,cy-ry*.95).stroke({width:5,color:0xffffff,alpha:a*1.6,cap:'round'})
  g.moveTo(cx-rx*.9,cy-ry*.05).lineTo(cx-rx*.88,cy-ry*.18).stroke({width:5,color:0xffffff,alpha:a*1.6,cap:'round'})
 },
 // ---- 5a. Shell ripple. o: {t0, at|x,y (body centre), rx,ry (shell radii), hx,hy (hit point; or hit:(t)=>[x,y]), size, life}
 shellRipple(e,k,t){
  const [cx,cy]=pos(e,t),rx=e.rx??210,ry=e.ry??290,[hx,hy]=e.hit?e.hit(t):[e.hx??cx-rx,e.hy??cy],L=e.life??life.shellRipple,s=e.size
  const env=ease.out(C.clamp(k/.06))*(1-ease.in(C.clamp(k/L)))
  const inside=(x,y,m=1)=>((x-cx)/(rx*m))**2+((y-cy)/(ry*m))**2<=1
  // bubble edge: a light line with a dark inner line (a lens edge), strongest near the hit side
  const N=72;for(let i=0;i<N;i++){const a0=i/N*TAU,a1=(i+1)/N*TAU,x0=cx+cos(a0)*rx,y0=cy+sin(a0)*ry,x1=cx+cos(a1)*rx,y1=cy+sin(a1)*ry
   const d=hypot((x0+x1)/2-hx,(y0+y1)/2-hy),near=exp(-((d/(rx*1.2))**2)),a=env*(.18+.7*near)
   g.moveTo(x0,y0).lineTo(x1,y1).stroke({width:4,color:0xe6eeff,alpha:a});g.moveTo(x0+(cx-x0)*.03,y0+(cy-y0)*.03).lineTo(x1+(cx-x1)*.03,y1+(cy-y1)*.03).stroke({width:2,color:INK,alpha:a*.55})}
  // concentric rings from the hit point, clipped to the shell
  for(let r=0;r<4;r++){const q=C.clamp((k-r*.07)/(L*.85));if(q<=0||q>=1)continue
   const rad=(20+ease.out(q)*rx*1.5)*s,a=(1-q)*env
   let prev=null;for(let i=0;i<=64;i++){const an=i/64*TAU,x=hx+cos(an)*rad,y=hy+sin(an)*rad*1.1,inn=inside(x,y,1.0)
    if(prev&&inn&&prev[2]){g.moveTo(prev[0],prev[1]).lineTo(x,y).stroke({width:4.5*(1-q*.5),color:0xf2f6ff,alpha:a*.85,cap:'round'})
     g.moveTo(prev[0]+(cx-prev[0])*.04,prev[1]+(cy-prev[1])*.04).lineTo(x+(cx-x)*.04,y+(cy-y)*.04).stroke({width:2,color:INK,alpha:a*.45})}
    prev=[x,y,inn]}}
  // the hit point itself: a small white star on the surface
  if(k<.2)glint(add,hx,hy,(60-k*200)*s,1-k*5,0xf4f0ff)
  if(e.warp){const {sp,f}=e.warp;sp.position.set(hx,hy);sp.width=sp.height=rx*3*s*(.4+ease.out(C.clamp(k/L))*.8);f.enabled=true;f.scale.x=f.scale.y=30*env}
 },
 // ---- 5b. Lift. o: {t0, x,y (rest point on the ground), kind:'stone'|'slab'|'bin' or draw:(g,x,y,rot,k)=>{},
 //   size, rise, dur, spin (rad/s), floor}
 lift(e,k,t){
  const s=e.size,D=e.dur??2.2,u=ease.inOut(C.clamp(k/D)),rise=(e.rise??220)*s*u,fl=e.floor??e.y
  const wob=sin(k*1.7+e.seed)*.06*u,an=(e.spin??.25)*k*u+wob,x=e.x+sin(k*1.1+e.seed)*8*s*u,y=e.y-rise+sin(k*2.2+e.seed)*5*s*u
  // shadow on the floor shrinks as it rises
  castShadow(back,x,fl,(e.obj==='slab'?120:80)*s,rise)
  const kind=e.obj||'stone'
  if(e.draw)e.draw(g,x,y,an,k)
  else if(kind==='bin'){ // a street bin as a cylinder: shaded side bands, elliptical lid top, ribs that curve round, wheels
   const P=(lx,ly)=>{const [a,b]=rot(lx*s,ly*s,an);return [x+a,y+b]},E=7
   const body=[...P(-38,-120),...P(38,-120),...P(32,0),...P(-32,0)]
   g.poly(body).fill(0x3d5a4a).stroke({width:3,color:INK,join:'round'})
   g.poly([...P(-38,-120),...P(-22,-120),...P(-19,0),...P(-32,0)]).fill(0x5d8a70)
   g.poly([...P(20,-120),...P(38,-120),...P(32,0),...P(17,0)]).fill(0x2a3f34)
   g.poly(body).stroke({width:3,color:INK,join:'round'})
   for(let i=0;i<4;i++){const yy=-96+i*26,a=P(-36+i*.9,yy),m=P(0,yy+E),b=P(36-i*.9,yy);g.moveTo(a[0],a[1]).quadraticCurveTo(m[0],m[1],b[0],b[1]).stroke({width:2.2,color:0x1f2f27})}
   const bb=P(-32,0),bm=P(0,E*1.4),be=P(32,0);g.moveTo(bb[0],bb[1]).quadraticCurveTo(bm[0],bm[1],be[0],be[1]).stroke({width:3,color:INK})
   for(const wx of [-22,22]){const [wx2,wy2]=P(wx,4);g.circle(wx2,wy2,8*s).fill(0x1a1a1f).stroke({width:2,color:INK});g.circle(wx2,wy2,3*s).fill(0x6a6a72)}
   const lc=P(0,-126);g.ellipse(lc[0],lc[1],46*s,11*s).fill(0x2f4a3c).stroke({width:3,color:INK})
   g.ellipse(lc[0]-6*s,lc[1]-2*s,32*s,6*s).fill(0x4f7a62)
   const l0=P(-46,-126),l1=P(46,-126),lm=P(0,-114);g.moveTo(l0[0],l0[1]).quadraticCurveTo(lm[0],lm[1],l1[0],l1[1]).stroke({width:5,color:0x24392e})
   const h1=P(-10,-134),h2=P(10,-134);g.moveTo(h1[0],h1[1]).lineTo(h2[0],h2[1]).stroke({width:6,color:INK,cap:'round'})
   const rl0=P(-37,-116),rl1=P(-31,-6);g.moveTo(rl0[0],rl0[1]).lineTo(rl1[0],rl1[1]).stroke({width:3,color:0xdfe6f2,alpha:.6,cap:'round'})}
  else if(kind==='slab'){const w=150*s,P=(lx,ly)=>{const [a,b]=rot(lx,ly,an);return [x+a,y-40*s+b]};slab3d(g,P,w,w*.55,26*s,e.seed)}
  else{ // a broken chunk of stone: cut facets lit from the upper left, a rim light, a dark soil side
   const pts=[];for(let j=0;j<8;j++){const aa=an+j*TAU/8+R(e.seed+j)*.35,rr=(36+R(e.seed+j+3)*16)*s;pts.push(x+cos(aa)*rr,y-36*s+sin(aa)*rr*.85)}
   crystal(g,pts,STONE,3)
   g.moveTo(pts[8],pts[9]).lineTo(pts[10],pts[11]).lineTo(pts[12],pts[13]).stroke({width:3,color:0xdfe6f2,alpha:.55,cap:'round',join:'round'})
   g.moveTo(pts[0],pts[1]).lineTo(pts[2],pts[3]).stroke({width:5,color:0x3e3024,cap:'round'})}
  // dust falling off the underside: grit lines and small cel puffs that drop to the floor
  for(let j=0;j<10;j++){const sj=e.seed*13+j,per=.6+R(sj)*.5,ag=(k+R(sj+1)*per)%per,born=k-ag;if(born<.1||born>D+.8)continue
   const px=x+(R(sj+2)-.5)*60*s,py=y+2*s+.5*1400*ag*ag;if(py>fl)continue
   if(j%4){g.moveTo(px,py-(6+ag*30)*s).lineTo(px,py).stroke({width:2.2*s,color:0x9a8c78,cap:'round'})}else{const r=(5+R(sj+3)*4)*s*(1-ag/per*.5);g.circle(px,py,r+2).fill(INK);g.circle(px,py,r).fill(0x9a8c78);g.circle(px-r*.25,py-r*.25,r*.5).fill(0xc9b89a)}}
  if(k<.6){const cs=[];for(let j=0;j<8;j++){const sj=e.seed*3+j,q=ease.out(k/.6);cs.push([e.x+(R(sj)-.5)*150*s*q,fl-8*s-R(sj+1)*20*s*q,(14+R(sj+2)*12)*s*(1-k/.6)])}cloud(g,cs,[0x6f6458,0x9a8c78,0xc9b89a],3)}
 },
 // ---- 5c. Hanging drops. o: {t0, at|x,y (the point: fingertip), r (outer ring radius), n, stop (s after t0 the rain
 //   stops), avoid:{x,y,r} | [..] | (t)=>.. (no drop inside these circles: head, hand), size}
 hangDrops(e,k,t){
  const s=e.size,[cx,cy]=pos(e,t),r=(e.r??150)*s,n=e.n??40,TS=e.stop??.6,DD=.35,v=1900
  for(let i=0;i<n;i++){const sd=e.seed*43+i,ring=i%2?1.45:1,a=floor(i/2)/ceil(n/2)*TAU+(i%2?.5:0)*TAU/n*2+R(sd)*.06+k*.04*(ring>1?-1:1)
   let tx=cx+cos(a)*r*ring,ty=cy+sin(a)*r*ring*.92
   let av=typeof e.avoid==='function'?e.avoid(t):e.avoid;if(av&&!Array.isArray(av))av=[av];if(av&&av.some(c=>hypot(tx-c.x,ty-c.y)<c.r))continue
   const lag=R(sd+1)*.25,ts=TS+lag
   let y,spd
   if(k<ts){y=ty-v*DD/2-v*(ts-k);spd=1}else{const u=C.clamp((k-ts)/DD);y=ty-v*DD/2*(1-u)**2;spd=1-u}
   const tr=spd<.02?C.noise(k*6+sd)*1.2*s:0,x=tx+tr
   if(y<cy-r*2.4)continue
   const len=(8+52*spd)*s,rr=(6.5+R(sd+2)*3)*s*(ring<1?.8:1)
   if(spd>.15){g.moveTo(x,y-len).lineTo(x,y).stroke({width:rr*.9+2,color:INK,alpha:.5,cap:'round'});g.moveTo(x,y-len).lineTo(x,y).stroke({width:rr*.9,color:0xbcd2ea,cap:'round'})}
   else{g.moveTo(x,y-rr*1.8).quadraticCurveTo(x+rr*1.1,y-rr*.2,x,y+rr).quadraticCurveTo(x-rr*1.1,y-rr*.2,x,y-rr*1.8).fill(0xbcd2ea).stroke({width:2,color:INK})
    g.circle(x-rr*.3,y-rr*.2,rr*.32).fill(0xffffff)
    if((step(k,12)+i)%11===0)glint(add,x,y,rr*2.2,.8)}}
 },
 // ---- 5d. Dust ring pushed outward along the ground. o: {t0, x,y, size, flat, life}
 dustRing(e,k,t){
  const s=e.size,L=e.life??life.dustRing,q=ease.out(C.clamp(k/(L*.75))),die=1-ease.in(C.clamp(k/L)),fl=e.flat??.22,cs=[]
  // a rolling cloud wall: overlapping puffs (spacing < radius) in two rows; thick and tall at the front, thin at the back.
  // Each half is one cloud() call, so the puffs merge under one ink silhouette instead of reading as beads.
  if(die<.12)return
  const fr=[],bk=[],N=200,R0=(50+q*470)*s
  for(let i=0;i<N;i++){const sd=e.seed*47+i,a=i/N*TAU+R(sd)*.03,front=sin(a),th=.62+.38*C.clamp(front*.5+.5)
   const roll=C.noise(k*1.5+i*.37)*6*s,rad=R0*(.97+R(sd+5)*.06),bx=e.x+cos(a)*rad,by=e.y+sin(a)*rad*fl
   const r1=(26+R(sd+3)*12)*s*th*(.55+q*.5)*die,r2=r1*(.62+R(sd+6)*.2)
   const dst=front<0?bk:fr;dst.push([bx,by-r1*.55+roll,r1]);if(th>.8)dst.push([bx+(R(sd+7)-.5)*14*s,by-r1*1.25+roll,r2])}
  cloud(back,bk,[0x6f6458,0x9a8c78,0xc9b89a],3);cloud(g,fr,[0x6f6458,0x9a8c78,0xc9b89a],3)
  back.ellipse(e.x,e.y,R0*.92,R0*.92*fl).fill({color:0x000000,alpha:.12*die}) // dust shadow under the wall
 },
 // ---- Smear (DIRECTING: smears on the fastest frames). o: {t0, at|x,y (the fist now), dir (motion angle), len, arc} or
 //   path:(t)=>[x,y] (the fist's choreographed path) with lag (s back), w (px), col (sleeve colour), life (default 2 frames)}: a tapered cel shape along the
 //   fist's recent path in the limb colour with the ink edge, plus three white speed ticks
 smear(e,k,t){
  const n=8,w=e.w??26,pts=[];if(e.path)for(let i=0;i<=n;i++)pts.push(e.path(t-(e.lag??.09)*i/n))
  else{const [hx,hy]=pos(e,t),d=e.dir??PI,len=e.len??160;for(let i=0;i<=n;i++){const q=i/n;pts.push([hx-cos(d)*len*q,hy-sin(d)*len*q+Math.sin(q*PI)*(e.arc??18)])}}
  const L=[],Rr=[];for(let i=0;i<=n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy)||1,hw=w*(1-i/n)**.8*.5
   L.push(pts[i][0]-dy/l*hw,pts[i][1]+dx/l*hw);Rr.unshift(pts[i][0]+dy/l*hw,pts[i][1]-dx/l*hw)}
  g.poly(L.concat(Rr)).fill(e.col??0xefe8da).stroke({width:3,color:INK,join:'round'})
  for(let j=0;j<3;j++){const a=pts[2+j],b=pts[n-1-j];g.moveTo(a[0],a[1]-w*.6+j*w*.6).lineTo(b[0],b[1]-w*.6+j*w*.6).stroke({width:3,color:0xffffff,alpha:.8,cap:'round'})}
 },
 // ---- 5f. Grey soul smoke (c01 s038/s040/s045): grey light leaking from the eyes like smoke and fading.
 //   o: {t0, at:(t)=>[[x,y],[x,y]] (both eyes), size, life, strength:(t)=>0..1}
 soulSmoke(e,k,t){
  const str=e.strength?e.strength(t):1;if(str<=.01)return;const eyes=e.at(t),s=e.size
  for(const [ex,ey] of eyes){
   add.circle(ex,ey,10*s).fill({color:0xd9dde6,alpha:.35*str});g.circle(ex,ey,3.2*s).fill({color:0xeef0f5,alpha:.9*str})
   // thin wisps: soft grey ribbons that curl up off the eye and thin out (no puffs, so they never read as bubbles)
   for(let i=0;i<3;i++){const sd=e.seed*29+i+ex*.01,per=1.1+R(sd)*.5,ag=(k+R(sd+1)*per)%per,q=ag/per,len=(30+R(sd+2)*30)*s*(.4+q*.8)
    const pts=[];for(let j=0;j<=8;j++){const v=j/8,yy=ey+3*s-v*len-q*18*s,xx=ex+(i-1)*4*s+Math.sin(v*4+k*3+sd)*7*s*v+v*10*s*(i-1)
     pts.push([xx,yy])}
    for(let j=0;j<8;j++){const a=(1-j/8)*(1-q)*.55*str;g.moveTo(pts[j][0],pts[j][1]).lineTo(pts[j+1][0],pts[j+1][1]).stroke({width:(5-j*.45)*s,color:0xc3c7cf,alpha:a,cap:'round'})}}}
 },
 // ---- 5e. The black dot. o: {t0, at|x,y, size (1 = 11 px radius), life}
 blackDot(e,k,t){
  const s=e.size,[x,y]=pos(e,t),L=e.life??life.blackDot,g0=ease.back(C.clamp(k/.4))*(1-ease.in(C.clamp((k-L+.3)/.3))),rr=11*s*g0
  // lens warp rings, slowly drawn inward
  for(let i=0;i<4;i++){const q=((k*.35+i/4)%1),rad=(180-150*q)*s,a=sin(q*PI)*.18*g0
   g.circle(x,y,rad).stroke({width:2.5,color:0xdfe4f2,alpha:a});g.circle(x,y,rad-3).stroke({width:1.5,color:INK,alpha:a*.8})}
  // specks and light streaks spiralling in like water into a drain
  for(let i=0;i<26;i++){const sd=e.seed*53+i,per=1.1+R(sd)*.9,ag=(k+R(sd+1)*per)%per,q=ag/per;if(k-ag<0)continue
   const r0=(110+R(sd+2)*150)*s,rad=r0*(1-ease.in(q))+rr,a=R(sd+3)*TAU+q*4.2*(1+R(sd+4)),pr=r0*(1-ease.in(max(0,q-.06)))+rr,pa=a-.35
   const x1=x+cos(a)*rad,y1=y+sin(a)*rad,x0=x+cos(pa)*pr,y0=y+sin(pa)*pr,col=i%4===0?0x9d8ac9:i%3===0?0xffffff:0xb9bec6
   g.moveTo(x0,y0).quadraticCurveTo(x+cos(a-.17)*(rad+pr)*.52,y+sin(a-.17)*(rad+pr)*.52,x1,y1).stroke({width:(1.5+q*2)*s,color:col,alpha:.85*sin(q*PI)*g0,cap:'round'})}
  // the dot: matt black, a thin violet-black rim (no glow)
  g.circle(x,y,rr+2).fill(INK);g.circle(x,y,rr).fill(0x120a1f);g.circle(x,y,rr).stroke({width:max(1.2,1.8*s),color:0x6d5a9e,alpha:.95})
  if(e.warp){const {sp,f}=e.warp;sp.position.set(x,y);sp.width=sp.height=360*s;f.enabled=true;f.scale.x=f.scale.y=-26*g0*(.8+.2*sin(k*3))}
 },
 // ---- 6. Rain. o: {x,y,w,h (area in layer coordinates; y+h = ground), seed, density (1), angle (rad from vertical),
 //   bend:[{at:(t)=>[x,y], r, from,to}] bodies the rain flows around, drips:[[x,y],...], splash:true, t0 (default -1e9)}
 rain(e,k,t){
  const A=e.angle??.12,dn=e.density??1,gy=e.y+e.h
  const bends=(e.bend||[]).filter(b=>t>=(b.from??-1e9)&&t<=(b.to??1e9)).map(b=>{const [bx,by]=b.at(t),[px,py]=b.at(t-1/24);return {bx,by,r:b.r,vx:(bx-px)*24,vy:(by-py)*24}})
  const bendP=(x,y)=>{for(const b of bends){const dx=x-b.bx,dy=y-b.by,d=hypot(dx,dy),R1=b.r
    if(d>R1*3.5)continue;const nd=sqrt(d*d+R1*R1),f=exp(-((d/(R1*1.6))**2));x=b.bx+dx/(d||1)*nd;y=b.by+dy/(d||1)*nd;x-=b.vx*.05*f;y-=b.vy*.05*f}
   return [x,y]}
  const D=[[150,26,1.3,0x7d8daa,.45,1500],[95,46,2.2,0x9fb0cc,.6,2100],[34,110,4,0xc6d2e6,.5,2900]]
  for(let li=0;li<3;li++){const [n0,len,w,col,al,v]=D[li],n=floor(n0*dn)
   for(let i=0;i<n;i++){const sd=e.seed*59+li*1000+i,x0=e.x+R(sd)*e.w,ph=R(sd+1)
    const yy=((t*v/e.h+ph)%1)*(e.h+len)-len,x=x0+yy*A,y=e.y+yy
    let pts=[[x,y],[x+len*A*.5,y+len*.5],[x+len*A,y+len]]
    if(li<2&&y+len>gy)continue
    if(bends.length)pts=pts.map(([px,py])=>bendP(px,py))
    ;(li===0?back:g).moveTo(pts[0][0],pts[0][1]).quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]).stroke({width:w,color:col,alpha:al,cap:'round'})}}
  // splashes: small crowns and droplets on the ground, puddle rings
  if(e.splash!==false)for(let i=0;i<floor(46*dn);i++){const sd=e.seed*61+i,per=.35+R(sd)*.3,ag=(t+R(sd+1)*per)%per,q=ag/per;if(q>.55)continue
   const cyc=floor((t+R(sd+1)*per)/per),x=e.x+R(sd+cyc*3.1)*e.w,u=q/.55,sc=.7+R(sd+2)*.6
   g.moveTo(x-10*sc,gy).quadraticCurveTo(x-12*sc,gy-14*sc*sin(u*PI),x-16*sc*(1+u),gy-16*sc*sin(u*PI)).stroke({width:2,color:0xc6d2e6,alpha:1-u,cap:'round'})
   g.moveTo(x+10*sc,gy).quadraticCurveTo(x+12*sc,gy-14*sc*sin(u*PI),x+16*sc*(1+u),gy-16*sc*sin(u*PI)).stroke({width:2,color:0xc6d2e6,alpha:1-u,cap:'round'})
   g.circle(x+(u*14-4)*sc,gy-30*sc*sin(u*PI)-4,2.2*sc).fill({color:0xdbe4f2,alpha:1-u})
   back.ellipse(x,gy+3,(10+u*36)*sc,(3+u*7)*sc).stroke({width:1.5,color:0x9fb0cc,alpha:.6*(1-u)})}
  // drips from edges: a bead swells, drops, splashes
  for(const [dx,dy] of e.drips||[]){const sd=dx*.37+dy,per=.9+R(sd)*.5,q=((t+R(sd+1))%per)/per
   if(q<.6){const r=2+q*5;g.circle(dx,dy+r,r).fill(0xbcd2ea).stroke({width:1.5,color:INK})}
   else{const u=(q-.6)/.4,yy=dy+8+u*u*(gy-dy);if(yy<gy){g.moveTo(dx,yy-14).lineTo(dx,yy).stroke({width:3,color:0xbcd2ea,cap:'round'})}}}
 },
 // ---- 7. Screen cracks. o: {t0, x,y,w,h (the rectangle), px,py (origin), size, dur (spread time), seed}
 screenCracks(e,k,t){
  const s=e.size,inR=(x,y)=>x>=e.x&&x<=e.x+e.w&&y>=e.y&&y<=e.y+e.h,clampR=(x,y)=>[C.clamp(x,e.x,e.x+e.w),C.clamp(y,e.y,e.y+e.h)]
  if(!e.net){const segs=[],rays=[],n=e.rays??12
   for(let i=0;i<n;i++){let a=i/n*TAU+(R(e.seed+i)-.5)*.35,x=e.px,y=e.py,d=0;const ray=[[x,y,0]]
    for(let j=0;j<80;j++){const L=(26+R(e.seed*3+i*91+j)*44)*s;a+=(R(e.seed*5+i*37+j)-.5)*.42;let nx=x+cos(a)*L,ny=y+sin(a)*L
     const out=!inR(nx,ny);if(out)[nx,ny]=clampR(nx,ny);d+=hypot(nx-x,ny-y);segs.push([x,y,nx,ny,d-hypot(nx-x,ny-y),d,1]);x=nx;y=ny;ray.push([x,y,d])
     if(j>1&&R(e.seed*7+i*53+j)<.28){let ba=a+(R(e.seed+j*i)>.5?1:-1)*(.5+R(e.seed*9+j+i)*.5),bx=x,by=y,bd=d
      for(let m=0;m<2+floor(R(e.seed*11+i+j)*4);m++){const BL=(20+R(e.seed*13+m+j+i)*30)*s;ba+=(R(e.seed*17+m*i+j)-.5)*.6;let cx=bx+cos(ba)*BL,cy=by+sin(ba)*BL;if(!inR(cx,cy))break
       segs.push([bx,by,cx,cy,bd,bd+BL,.55]);bx=cx;by=cy;bd+=BL}}
     if(out)break}
    rays.push(ray)}
   // web rings joining neighbouring rays
   for(const rad of [55*s,135*s,250*s,400*s])for(let i=0;i<n;i++){const A1=rays[i],B1=rays[(i+1)%n],pick=r2=>r2.reduce((b,p)=>abs(hypot(p[0]-e.px,p[1]-e.py)-rad)<abs(hypot(b[0]-e.px,b[1]-e.py)-rad)?p:b)
    const p=pick(A1),q=pick(B1);if(abs(hypot(p[0]-e.px,p[1]-e.py)-rad)>rad*.3||abs(hypot(q[0]-e.px,q[1]-e.py)-rad)>rad*.3)continue
    if(R(e.seed+i*rad)<.2&&rad>60*s)continue
    const edge=p2=>Math.min(p2[0]-e.x,e.x+e.w-p2[0],p2[1]-e.y,e.y+e.h-p2[1])<14*s;if(edge(p)||edge(q))continue
    const mx=(p[0]+q[0])/2+(R(i+rad)-.5)*20*s,my=(p[1]+q[1])/2+(R(i+rad+1)-.5)*20*s,d0=max(p[2],q[2])
    segs.push([p[0],p[1],mx,my,d0,d0+40*s,.7],[mx,my,q[0],q[1],d0+40*s,d0+80*s,.7])}
   e.net={segs,rays}}
  const sp=(e.reach??1600)*s,grown=sp*ease.out(C.clamp(k/(e.dur??.9)))
  // shattered centre: a pale chipped area and the dark impact hole
  const cA=C.clamp(k/.05)
  {const pts=[];for(let i=0;i<10;i++){const a=i/10*TAU,r=(16+R(e.seed+i)*14)*s;pts.push(e.px+cos(a)*r,e.py+sin(a)*r)}
   const pts2=[];for(let i=0;i<14;i++){const a=i/14*TAU,r=(60+R(e.seed*2+i)*30)*s*cA;pts2.push(e.px+cos(a)*r,e.py+sin(a)*r)}
   g.poly(pts2).fill({color:0xffffff,alpha:.16});g.poly(pts).fill(0x07060a).stroke({width:3,color:0xe8eef8,alpha:.9})}
  for(const pass of [0,1])for(const [x0,y0,x1,y1,d0,d1,w] of e.net.segs){if(grown<=d0)continue;const f=C.clamp((grown-d0)/(d1-d0)),xe=x0+(x1-x0)*f,ye=y0+(y1-y0)*f
   if(!pass)g.moveTo(x0,y0).lineTo(xe,ye).stroke({width:4.2*w*s,color:INK,cap:'round'})
   else g.moveTo(x0-1.2,y0-1.2).lineTo(xe-1.2,ye-1.2).stroke({width:1.5*w*s,color:0xffffff,alpha:.95,cap:'round'})}
  // glints that twinkle along the cracks
  const segs=e.net.segs;for(let i=0;i<16;i++){const sd=e.seed*67+i,sg=segs[floor(R(sd)*segs.length)];if(!sg||grown<sg[5])continue
   const tw=sin((k*6+R(sd+1)*TAU))*.5+.5;if(tw<.35)continue;glint(add,(sg[0]+sg[2])/2,(sg[1]+sg[3])/2,(10+R(sd+2)*16)*s*tw,tw)}
 },
 }
 return api
}
})()
