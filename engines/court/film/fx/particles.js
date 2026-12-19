// Court film FX (BIBLE §3 look): flat cel smoke and dust in 2-3 tones with an ink edge, hard sparks, debris chunks,
// shock rings, speed lines, impact flash. Deterministic: every effect is a pure function of (t - t0) and a seed.
// Usage: const fx=Court.fx.make(layer); fx.dust({t0,x,y,size,seed}); ... in draw(t): fx.update(t)
(function(){
const C=window.Court,{sin,cos,PI,max,min,abs,sqrt}=Math,INK=0x100b12
const R=C.rand
const ease=C.ease
C.fx.make=(layer)=>{
 const g=new PIXI.Graphics();layer.addChild(g)
 const add=new PIXI.Graphics();add.blendMode='add';layer.addChild(add)
 const list=[]
 const api={g,list,
  add(kind,o){list.push(Object.assign({kind,seed:1,size:1,dir:0},o));return api},
  dust(o){return api.add('dust',o)},       // ground dust ring/puff on landing, skid, hit
  smoke(o){return api.add('smoke',o)},     // cel smoke clouds rising
  sparks(o){return api.add('sparks',o)},   // hot spark burst
  debris(o){return api.add('debris',o)},   // stone chunks with gravity and bounce
  ring(o){return api.add('ring',o)},       // shock ring
  speed(o){return api.add('speed',o)},     // speed lines along a direction
  flash(o){return api.add('flash',o)},     // impact star
  update(t){g.clear();add.clear();for(const e of list){const k=t-e.t0;if(k<0||k>(e.life||life[e.kind]))continue;draw[e.kind](g,add,e,k)}}}
 return api
}
const life={dust:1.6,smoke:3.2,sparks:.7,debris:1.8,ring:.45,speed:.5,flash:.18}
// a cel cloud: all circles share one ink silhouette, then base, mid and highlight passes, so the cloud reads as one shape
function cloud(g,cs,cols){
 cs=cs.filter(c=>c[2]>1.5);if(!cs.length)return
 for(const [x,y,r] of cs)g.circle(x,y,r+3.5).fill(INK)
 for(const [x,y,r] of cs)g.circle(x,y,r).fill(cols[0])
 for(const [x,y,r] of cs)g.circle(x-r*.16,y-r*.2,r*.8).fill(cols[1])
 for(const [x,y,r] of cs)g.circle(x-r*.32,y-r*.38,r*.42).fill(cols[2])
}
const DUST=[0x6f6458,0x9a8c78,0xc9b89a],SMOKE=[0x3a3d48,0x5d616e,0x8a8e9a]
const draw={
 dust(g,add,e,k){const n=16,L=e.life||life.dust,s=e.size,cs=[]
  for(let i=0;i<n;i++){const sd=e.seed*31+i,side=(i%2?1:-1),q=ease.out(min(1,k/(.35+R(sd)*.35)))
   const spread=(50+R(sd+1)*170)*s*q*side+(e.dir||0)*90*s*q,rise=-(8+R(sd+2)*50)*s*q-k*18*s
   const die=1-ease.in(min(1,k/(L*(.7+R(sd+4)*.3))))
   cs.push([e.x+spread,e.y+rise-12*s,(26+R(sd+3)*34)*s*(.45+q*.75)*die])}
  cloud(g,cs,e.cols||DUST)},
 smoke(g,add,e,k){const n=11,L=e.life||life.smoke,s=e.size,cs=[]
  for(let i=0;i<n;i++){const sd=e.seed*17+i,q=ease.out(min(1,k/1.0))
   const x=e.x+(R(sd)-.5)*110*s+C.noise(k*.8+sd)*30*s+(e.wind||0)*k*60,y=e.y-(20+R(sd+1)*90)*s*q-k*(50+R(sd+2)*40)*s
   const die=1-ease.in(min(1,k/(L*(.6+R(sd+4)*.4))))
   cs.push([x,y,(34+R(sd+3)*36)*s*(.6+q*.6+k*.12)*die])}
  cloud(g,cs,e.cols||SMOKE)},
 sparks(g,add,e,k){const n=22,L=life.sparks,s=e.size
  for(let i=0;i<n;i++){const sd=e.seed*13+i,ang=(e.dir||0)+(R(sd)-.5)*(e.spread||PI*1.6)-PI/2,v=(500+R(sd+1)*900)*s
   const x=e.x+cos(ang)*v*k,y=e.y+sin(ang)*v*k+600*k*k,tl=.035+R(sd+2)*.03
   const x0=e.x+cos(ang)*v*max(0,k-tl*1.8),y0=e.y+sin(ang)*v*max(0,k-tl*1.8)+600*max(0,k-tl*1.8)**2,a=max(0,1-k/(L*(.5+R(sd+3)*.5)))
   if(a<=0)continue
   // sparks never go below the floor (e.floor, default ground y=0): they skid along it
   const fy=e.floor??0
   add.moveTo(x0,Math.min(y0,fy)).lineTo(x,Math.min(y,fy)).stroke({width:(6+R(sd+4)*4)*s,color:0xffb45a,alpha:a,cap:'round'})
   add.moveTo(x0,y0).lineTo(x,y).stroke({width:(1.5+R(sd+4))*s,color:0xfff3c8,alpha:a,cap:'round'})}},
 debris(g,add,e,k){const n=12,s=e.size,gy=e.floor??e.y
  for(let i=0;i<n;i++){const sd=e.seed*7+i,ang=-PI/2+(R(sd)-.5)*2.2+(e.dir||0)*.5,v=(300+R(sd+1)*500)*s
   let x=e.x+cos(ang)*v*k,y=e.y+sin(ang)*v*k+1400*k*k
   if(y>gy){y=gy-abs(sin(k*9+sd))*20*max(0,1.2-k)} // bounce then settle on the floor
   const r=(6+R(sd+2)*12)*s,rot=k*(4+R(sd+3)*8)*(i%2?1:-1)
   const pts=[];for(let j=0;j<5;j++){const a2=rot+j*PI*2/5,rr=r*(.7+R(sd+j)*.5);pts.push(x+cos(a2)*rr,y+sin(a2)*rr)}
   g.poly(pts).fill(e.col||0x7d7468).stroke({width:2.5,color:INK})
   g.poly(pts.map((v2,j)=>j%2?v2-r*.15:v2-r*.1)).fill({color:0xffffff,alpha:.12})}},
 ring(g,add,e,k){const q=ease.out(k/life.ring),s=e.size
  g.ellipse(e.x,e.y,(40+q*320)*s,(12+q*80)*s*(e.flat??.35)).stroke({width:(14*(1-q)+2)*s,color:0xe8f0ff,alpha:1-q})
  g.ellipse(e.x,e.y,(30+q*260)*s,(10+q*64)*s*(e.flat??.35)).stroke({width:3*s,color:INK,alpha:(1-q)*.6})},
 speed(g,add,e,k){const n=16,s=e.size,a=1-k/life.speed,ang=e.dir||0
  for(let i=0;i<n;i++){const sd=e.seed*5+i,off=(R(sd)-.5)*(e.width||500)*s,len=(120+R(sd+1)*260)*s,shift=(R(sd+2)*300+k*1800)*s
   const nx=-sin(ang),ny=cos(ang),cx=e.x+nx*off-cos(ang)*shift,cy=e.y+ny*off-sin(ang)*shift
   g.moveTo(cx,cy).lineTo(cx-cos(ang)*len,cy-sin(ang)*len).stroke({width:(2+R(sd+3)*4)*s,color:0xffffff,alpha:a*.85,cap:'round'})}},
 flash(g,add,e,k){const s=e.size*(1+k*4),a=1-k/life.flash,n=10
  const pts=[];for(let i=0;i<n*2;i++){const ang=i*PI/n+e.seed,rr=(i%2?40:150+R(e.seed+i)*90)*s;pts.push(e.x+cos(ang)*rr,e.y+sin(ang)*rr)}
  g.poly(pts).fill({color:0xffffff,alpha:a}).stroke({width:4,color:INK,alpha:a})
  add.circle(e.x,e.y,90*s).fill({color:0xfff0c0,alpha:a*.8})},
}
})()
