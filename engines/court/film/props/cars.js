// Court.lib.cars: original road vehicles with 3D volume in the Court 2D look (helper c1). Requires sets/kit.js.
// Every vehicle is a small low-poly model in metres (lofted side profile + greenhouse + boxes), projected with an
// orthographic camera (yaw by view, slight pitch so the roof/bonnet top plane shows), painted with cel bands,
// ink outline 0x100b12 and a warm rim crescent. Details (glass with interior, doors, lamps, grille, plates) are
// decals drawn straight onto the model's planes through their affine projection, so side, 3/4 front and 3/4 rear
// views all come from one model. Wheels are live sprites (rims rotate, spin blur), lights are additive sprites.
// Court.lib.cars.make(parent,{type,col,view,scale,seed,night,plate,dir,driver,wet,rim,res,lights,brake,indicator,dome})
//   type: sedan|hatch|suv|taxi|pickup|van|bus|newsvan; view: side|front34|rear34; dir: 1 nose right, -1 nose left
//   scale: px per metre (default 240*parent.depth); rim: 1 (warm rim on the right edge) | -1 (left)
// -> {container, update(t,{speed,dist,brake,indicator,lights,dome}), wheels, size:{L,H,W,Lpx,Hpx}, lamps, model}
//   speed m/s (rims turn by speed*t unless dist (m travelled) is given; spokes blur above ~3 m/s), brake 0..1,
//   indicator 0|1 (right)|-1 (left)|2 (hazards), lights 0..1 (head + tail), dome 0..1 (cabin light).
// Deterministic: same args and t give the same picture. Textures are cached per look.
(function(){
const C=Court,K=C.lib.kit,{PI,sin,cos,abs,min,max,sqrt,atan2,asin,acos}=Math
const INK=0x100b12,RIM=0xffc993,SKY=0x9fb4e0,DARK=0x07080e
const CARS=C.lib.cars={}
const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const LK=nrm([.22,1,.5])
const css=(c,a=1)=>K.css(c,a),mix=K.mixc
// ---------- 2D polygon helpers (convex)
const area=P=>{let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2}
const ccw=P=>area(P)<0?P.slice().reverse():P
function clipHalf(P,a,b,c){const out=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],fp=a*p[0]+b*p[1]+c,fq=a*q[0]+b*q[1]+c
 if(fp>=0)out.push(p);if((fp>=0)!==(fq>=0)){const u=fp/(fp-fq);out.push([p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u])}}return out}
function inset(P,d){P=ccw(P);const n=P.length,L=[]
 for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;L.push([p[0]+nx*d,p[1]+ny*d,dx,dy])}
 const out=[];for(let i=0;i<n;i++){const A=L[(i+n-1)%n],B=L[i],den=A[2]*B[3]-A[3]*B[2];if(abs(den)<1e-9){out.push([B[0],B[1]]);continue}
  const t=((B[0]-A[0])*B[3]-(B[1]-A[1])*B[2])/den;out.push([A[0]+A[2]*t,A[1]+A[3]*t])}return out}
// ---------- vehicle specs (metres). x: -L/2 rear .. +L/2 front, y up from the road.
// bot: bottom edge rear->front with 'R'/'F' = wheel arches; top: nose->tail; gh: greenhouse [x,y,edgeKind to next]
// win: side windows as [x0,x1] ranges cut from the greenhouse (inset by the pillar width)
const T={}
T.sedan={L:4.6,W:1.82,r:.33,axF:1.36,axR:-1.39,rA:.4,belt:1,sill:.21,rimStyle:'alloy5',chrome:true,
 bot:[[-2.3,.42],[-2.24,.27],'R',[0,.2],'F',[2.22,.26],[2.31,.38]],
 top:[[2.33,.52],[2.31,.66],[2.24,.75],[1.95,.83],[1.2,.93],[.78,.99],[-1.58,1.02],[-2.05,1.04],[-2.25,.99],[-2.31,.87],[-2.32,.62]],
 gh:[[.78,.99,'glass'],[-.02,1.42,'paint'],[-.5,1.445,'paint'],[-.98,1.42,'glass'],[-1.6,1.02,'hid']],
 win:[[-.27,9,-.06],[-1.3,-.39,-.06]],seats:[-.32,-1.2],
 seams:[[[.9,.99],[.9,.2]],[[-.3,.99],[-.3,.2]],'rearDoor'],rearDoorX:-1.3,handles:[[-.14,.87],[-1.12,.87]],
 head:{u:.6,y:.68,w:.44,h:.13},tail:{u:.6,y:.86,w:.46,h:.13},plateF:.42,plateR:.66,grille:{y0:.5,y1:.63,w:.9},intake:{y0:.28,y1:.42,w:1.1},
 wrapF:[[2.04,.64],[2.29,.66],[2.27,.75],[2.1,.77]],wrapR:[[-2.3,.8],[-2.12,.82],[-2.12,.91],[-2.27,.93]],mirrorX:.7,fuel:[-1.72,.86]}
T.hatch={L:4.05,W:1.77,r:.31,axF:1.19,axR:-1.36,rA:.38,belt:.98,sill:.2,rimStyle:'cover',chrome:false,
 bot:[[-2.0,.4],[-1.96,.26],'R',[0,.19],'F',[1.95,.26],[2.02,.38]],
 top:[[2.04,.5],[2.02,.64],[1.95,.74],[1.7,.83],[1.05,.95],[.72,.98],[-1.8,1.0],[-1.98,.98],[-2.03,.86],[-2.04,.6]],
 gh:[[.72,.98,'glass'],[.0,1.45,'paint'],[-.7,1.48,'paint'],[-1.52,1.45,'glass'],[-1.84,1.0,'hid']],
 win:[[-.3,9,-.06],[-1.22,-.42,-.04]],seats:[-.36,-1.18],
 seams:[[[.82,.98],[.82,.19]],[[-.35,.98],[-.35,.19]],'rearDoor'],rearDoorX:-1.24,handles:[[-.2,.85],[-1.08,.85]],
 head:{u:.58,y:.67,w:.4,h:.14},tail:{u:.62,y:.84,w:.24,h:.22},plateF:.4,plateR:.58,grille:{y0:.5,y1:.6,w:.75},intake:{y0:.27,y1:.4,w:1.0},
 wrapF:[[1.8,.63],[2.02,.65],[1.98,.75],[1.86,.77]],wrapR:[[-2.03,.74],[-1.92,.75],[-1.92,.96],[-2.0,.96]],mirrorX:.64,hatchSeam:true,wiper:true}
T.suv={L:4.75,W:1.92,r:.38,axF:1.455,axR:-1.38,rA:.47,belt:1.15,sill:.3,rimStyle:'six',chrome:false,clad:true,rails:true,
 bot:[[-2.33,.48],[-2.28,.36],'R',[0,.3],'F',[2.25,.36],[2.35,.5]],
 top:[[2.37,.66],[2.35,.86],[2.26,.95],[1.9,1.03],[1.25,1.1],[.95,1.14],[-2.2,1.17],[-2.36,1.12],[-2.38,.95],[-2.38,.7]],
 gh:[[.95,1.14,'glass'],[.3,1.72,'paint'],[-1.0,1.74,'paint'],[-2.1,1.71,'glass'],[-2.24,1.17,'hid']],
 win:[[-.26,9,-.05],[-1.26,-.36,-.03],[-2.05,-1.4,0]],seats:[-.32,-1.22],
 seams:[[[.92,1.15],[.92,.3]],[[-.3,1.15],[-.3,.3]],'rearDoor'],rearDoorX:-1.3,handles:[[-.12,1.02],[-1.1,1.02]],
 head:{u:.64,y:.84,w:.46,h:.13},tail:{u:.66,y:1.0,w:.22,h:.28},plateF:.55,plateR:.72,grille:{y0:.62,y1:.82,w:1.0},intake:{y0:.38,y1:.52,w:1.2},
 wrapF:[[2.1,.8],[2.34,.82],[2.3,.92],[2.16,.94]],wrapR:[[-2.38,.88],[-2.28,.88],[-2.28,1.12],[-2.36,1.12]],mirrorX:.86,hatchSeam:true,wiper:true}
T.taxi=Object.assign({},T.sedan,{rimStyle:'cover',chrome:false,sign:true,stripe:true,
 gh:[[.78,.99,'glass'],[-.02,1.45,'paint'],[-.5,1.475,'paint'],[-.98,1.45,'glass'],[-1.6,1.02,'hid']]})
T.pickup={L:5.35,W:1.98,r:.4,axF:1.72,axR:-1.63,rA:.5,belt:1.22,sill:.33,rimStyle:'steel6',chrome:true,clad:false,
 bot:[[-2.62,.56],[-2.6,.4],'R',[0,.33],'F',[2.58,.4],[2.67,.56]],
 top:[[2.68,.72],[2.66,.95],[2.56,1.06],[2.1,1.13],[1.45,1.19],[1.18,1.22],[-.56,1.23],[-.64,1.25],[-2.6,1.25],[-2.67,1.2],[-2.67,.62]],
 gh:[[1.18,1.22,'glass'],[.52,1.83,'paint'],[-.38,1.85,'paint'],[-.5,1.23,'glass']],
 win:[[-.32,9,-.04]],seats:[-.36],bed:[-2.6,-.66],
 seams:[[[1.1,1.22],[1.1,.33]],[[-.44,1.22],[-.44,.33]],[[-.64,1.24],[-.64,.4]]],handles:[[-.3,1.1]],
 head:{u:.66,y:.88,w:.42,h:.18},tail:{u:.82,y:1.0,w:.14,h:.36},plateF:.56,plateR:.62,grille:{y0:.7,y1:1.0,w:1.2},intake:{y0:.42,y1:.6,w:1.5},
 wrapF:[[2.48,.84],[2.66,.86],[2.64,.98],[2.52,1.0]],wrapR:[[-2.67,.84],[-2.6,.84],[-2.6,1.18],[-2.67,1.18]],mirrorX:1.05,tailgate:true}
T.van={L:5.1,W:1.98,r:.36,axF:1.74,axR:-1.36,rA:.45,belt:1.1,sill:.28,rimStyle:'steel6',chrome:false,
 bot:[[-2.53,.45],[-2.5,.32],'R',[0,.28],'F',[2.48,.34],[2.55,.48]],
 top:[[2.57,.65],[2.55,.85],[2.46,.98],[2.16,1.06],[1.85,1.1],[-2.5,1.12],[-2.55,1.05],[-2.56,.7]],
 gh:[[1.85,1.1,'glass'],[1.15,1.98,'paint'],[-2.42,2.04,'paint'],[-2.5,1.12,'paint']],
 win:[[1.02,9,-.03]],seats:[.82],
 seams:[[[1.24,1.1],[1.24,.28]],[[.92,1.98],[.92,.28]],[[.78,1.96],[.78,.28]],[[-.66,1.98],[-.66,.28]]],rail:[[.78,1.0],[-.8,1.0]],handles:[[1.02,.98],[.66,.98]],
 head:{u:.68,y:.78,w:.36,h:.16},tail:{u:.86,y:1.25,w:.12,h:.5},plateF:.48,plateR:.52,grille:{y0:.6,y1:.84,w:1.0},intake:{y0:.34,y1:.5,w:1.3},
 wrapF:[[2.4,.72],[2.55,.73],[2.53,.86],[2.44,.88]],wrapR:[[-2.56,1.0],[-2.5,1.0],[-2.5,1.5],[-2.56,1.5]],mirrorX:1.78,mirrorBig:true,rearDoors:true}
T.newsvan=Object.assign({},T.van,{L:6.0,axF:2.05,axR:-1.85,rA:.47,r:.38,
 bot:[[-2.98,.48],[-2.95,.34],'R',[0,.3],'F',[2.92,.36],[3.0,.5]],
 top:[[3.02,.66],[3.0,.86],[2.9,.99],[2.6,1.07],[2.28,1.12],[-2.95,1.14],[-3.0,1.06],[-3.01,.72]],
 gh:[[2.28,1.12,'glass'],[1.6,2.0,'paint'],[1.3,2.32,'paint'],[-2.9,2.36,'paint'],[-2.96,1.14,'paint']],
 win:[[1.5,9,-.03]],seats:[1.28],
 seams:[[[1.68,1.12],[1.68,.3]],[[1.36,2.0],[1.36,.3]],[[1.18,2.25],[1.18,.3]],[[-.5,2.25],[-.5,.3]]],rail:[[1.18,1.0],[-.6,1.0]],handles:[[1.46,1.0],[1.04,1.0]],
 wrapF:[[2.86,.72],[3.0,.73],[2.98,.86],[2.9,.88]],wrapR:[[-3.01,1.0],[-2.95,1.0],[-2.95,1.6],[-3.01,1.6]],mirrorX:2.22,roofRack:true})
T.bus={L:11.4,W:2.5,r:.5,axF:3.1,axR:-2.9,rA:.6,belt:1.22,sill:.34,rimStyle:'bus',chrome:false,
 bot:[[-5.68,.5],[-5.6,.36],'R',[0,.32],'F',[5.6,.36],[5.7,.5]],
 top:[[5.72,.7],[5.72,1.17],[5.68,1.22],[-5.68,1.22],[-5.72,1.07],[-5.72,.6]],
 gh:[[5.68,1.22,'glass'],[5.56,2.92,'paint'],[5.3,3.08,'paint'],[-5.4,3.08,'paint'],[-5.66,2.9,'paint'],[-5.68,1.22,'hid']],
 win:[],seats:[],busWin:true,dest:'42  HARBOR',
 seams:[],handles:[],
 head:{u:.95,y:.6,w:.4,h:.16},tail:{u:1.05,y:.9,w:.16,h:.4},plateF:.5,plateR:.55,grille:{y0:.72,y1:.98,w:1.6},intake:{y0:.38,y1:.5,w:1.8},
 wrapF:[[5.6,.52],[5.72,.53],[5.72,.68],[5.62,.68]],wrapR:[[-5.72,.75],[-5.66,.75],[-5.66,1.1],[-5.72,1.1]],mirrorX:5.55,mirrorBig:true}
CARS.types=Object.keys(T)
const PAINT={sedan:0x7a2a33,hatch:0x2f5d7a,suv:0x3a4048,taxi:0xe3b23c,pickup:0x5a6a4a,van:0xd8d6d0,newsvan:0xe8e6e0,bus:0x2f6f8f}
const VIEWS={side:{th:PI/2,p:.075},front34:{th:.72,p:.15},rear34:{th:PI-.72,p:.15}}
// ---------- model
function build(type){const s=T[type],m={s,type,solids:[]},H2=s.W/2
 const arch=(ax,yb)=>{const pts=[],a0=asin(C.clamp((yb-s.r)/s.rA,-1,1));for(let k=0;k<=14;k++){const a=PI-a0-(PI-2*a0)*k/14;pts.push([ax+s.rA*cos(a),s.r+s.rA*sin(a),'well'])}return pts}
 const P=[];for(const p of s.bot){if(p==='R')P.push(...arch(s.axR,s.sill));else if(p==='F')P.push(...arch(s.axF,s.sill));else P.push([p[0],p[1],p[1]<s.sill+.02&&abs(p[0])<s.L/2-.3?'under':'paint'])}
 for(const p of s.top)P.push([p[0],p[1],'paint'])
 // ensure CCW (y up)
 let prof=P;if(area(prof)<0)prof=prof.slice().reverse()
 const b=.07,xin=max(abs(s.axF),abs(s.axR))+s.rA
 const shrink=([x,y,k])=>{const w=C.smooth((abs(x)-xin)/(s.L/2-xin));return[x-Math.sign(x)*b*.9*w,y-b*.55*C.smooth((y-(s.belt-.22))/.22)*(1-.0*w),k]}
 const ring=(z,f)=>prof.map(p=>{const q=f?f(p):p;return[q[0],q[1],z]})
 m.prof=prof
 m.solids.push({name:'body',rings:[ring(-H2,shrink),ring(-H2+b),ring(H2-b),ring(H2,shrink)],kinds:prof.map(p=>p[2]),zc:H2})
 // greenhouse with tumblehome
 const gh=ccwK(s.gh),ztop=max(...gh.map(p=>p[1])),zb=H2-.07,tw=s.type==='bus'?.05:.17
 const gz=y=>zb-(y-s.belt)/(ztop-s.belt)*tw
 m.gz=gz;m.gh=gh;m.ghTop=ztop
 m.solids.push({name:'gh',rings:[gh.map(p=>[p[0],p[1],-gz(p[1])]),gh.map(p=>[p[0],p[1],gz(p[1])])],kinds:gh.map(p=>p[2]||'paint'),zc:'gh'})
 // small boxes: mirrors, roof sign, rails, roof rack
 const box=(name,x0,x1,y0,y1,z0,z1,kind='paint',extra={})=>m.solids.push(Object.assign({name,box:true,rings:[[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]],kinds:['under',kind,kind,kind],kind},extra))
 m.box=box
 const mx=s.mirrorX,my=s.belt+.04,mh=s.mirrorBig?.26:.13
 for(const sd of [-1,1]){box('mirror'+sd,mx-.13,mx,my,my+mh,sd*(H2-.06),sd*(H2+.17),'paint',{side:sd,late:sd>0,mirror:true})}
 if(s.sign)box('sign',-.78,-.22,1.475,1.7,-.26,.26,'sign',{late:true})
 if(s.rails)for(const sd of [-1,1])box('rail'+sd,-1.95,.1,1.71,1.78,sd*(gz(1.72)-.12),sd*(gz(1.72)-.05),'dark',{late:true})
 if(s.roofRack){box('rack',-2.7,.9,2.36,2.42,-.85,.85,'dark',{late:true,rack:true});box('mast',-1.0,-.86,2.42,2.95,-.07,.07,'dark',{late:true})}
 return m}
function ccwK(P){return area(P)<0?P.slice().reverse().map((p,i,a)=>[p[0],p[1],a[(i+1)%a.length][2]]):P}
// faces of a solid for a view
function faces(m,sol,V){const out=[],R=sol.rings,n=R[0].length
 for(let k=0;k<R.length-1;k++)for(let i=0;i<n;i++){const j=(i+1)%n,q=[R[k][i],R[k][j],R[k+1][j],R[k+1][i]]
  let nv=nrm(cross(sub(q[1],q[0]),sub(q[3],q[0])));if(dot(nv,sub(cent(q),solidC(sol)))<0)nv=nv.map(x=>-x)
  const e=[R[1][j][0]-R[1][i][0],R[1][j][1]-R[1][i][1]],ref=[e[1],-e[0],0];if(!sol.box&&k!==1&&(R.length>2)){/*bevel strips*/}
  out.push({P:q,n:nv,kind:sol.kinds[i],strip:true,ei:i,sol})}
 for(const [ri,sd] of [[0,-1],[R.length-1,1]]){const q=R[ri];let nv=nrm(newell(q));if(nv[2]*sd<0)nv=nv.map(x=>-x);out.push({P:q,n:nv,kind:sol.kind||'paint',cap:sd,sol})}
 return out.filter(f=>dot(f.n,V.v)>.004)}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const cent=q=>{const c=[0,0,0];for(const p of q){c[0]+=p[0];c[1]+=p[1];c[2]+=p[2]}return c.map(x=>x/q.length)}
const newell=q=>{const r=[0,0,0];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];r[0]+=(a[1]-b[1])*(a[2]+b[2]);r[1]+=(a[2]-b[2])*(a[0]+b[0]);r[2]+=(a[0]-b[0])*(a[1]+b[1])}return r}
function solidC(sol){if(sol._c)return sol._c;const all=sol.rings.flat();const c=cent(all);if(sol.name==='body')c[1]=max(c[1],.55);return sol._c=c}
// ---------- projection
function view(name,dir,S,flip){const V0=VIEWS[name]||VIEWS.side,th=V0.th,p=flip?-V0.p:V0.p,st=sin(th),ct=cos(th),sp=sin(p),cp=cos(p)
 const V={name,th,p,dir,S,flip,v:[ct*cp,sp,st*cp]}
 V.P=(X,Y,Z)=>{const n=X*ct+Z*st;let sy=(-Y*cp+n*sp)*S;if(flip)sy=-sy;return[(X*st-Z*ct)*dir*S,sy]}
 V.depth=q=>dot(cent(q),V.v)
 V.aff=f=>{const o=V.P(...f(0,0)),a=V.P(...f(1,0)),b=V.P(...f(0,1));return[a[0]-o[0],a[1]-o[1],b[0]-o[0],b[1]-o[1],o[0],o[1]]}
 return V}
// ---------- drawing context on a canvas covering screen rect [ox,oy,w,h] at res
function Dctx(c,V,ox,oy,res){const D={c,V,ox,oy,res}
 D.scr=()=>c.setTransform(res,0,0,res,-ox*res,-oy*res)
 D.plane=f=>{const m=V.aff(f);c.setTransform(res*m[0],res*m[1],res*m[2],res*m[3],res*(m[4]-ox),res*(m[5]-oy))}
 D.path=(pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}
 D.spoly=q=>q.map(p=>V.P(...p))
 return D}
// ---------- colours
function shade(col,n,kind){const s=dot(n,LK)
 if(kind==='well'||kind==='under')return mix(0x0a0a10,col,.08)
 if(kind==='dark')return s>.75?0x3a3c48:s>.35?0x24252e:0x16171e
 if(kind==='glass')return 0x1a2438
 if(kind==='sign')col=0xf2e6b8
 return s>.8?mix(mix(col,SKY,.3),0xffffff,.12):s>.55?mix(col,SKY,.16):s>.25?mix(col,DARK,.12):s>0?mix(col,DARK,.32):mix(col,DARK,.5)}
// ---------- the painter
function paintCar(D,m,o,pass){const {c,V}=D,s=m.s,col=o.col,S=V.S,u=x=>x,H2=s.W/2,bodyFaces=[],all=[]
 const sols=m.solids.map(sol=>({sol,f:faces(m,sol,V)}))
 for(const x of sols)all.push(...x.f)
 // 1. far-side wheels (dark) and wheel wells
 const zw=H2-.03
 for(const ax of [s.axF,s.axR]){D.plane((a,b)=>[ax+a,s.r+b,0]);c.beginPath();c.ellipse(0,0,s.rA*.98,s.rA*.98,0,0,PI*2);c.fillStyle=css(0x07070b);c.fill()
  D.plane((a,b)=>[ax+a,s.r+b,-zw]);c.beginPath();c.arc(0,0,s.r,0,PI*2);c.fillStyle=css(0x111116);c.fill();c.beginPath();c.arc(0,0,s.r*.6,0,PI*2);c.fillStyle=css(0x2a2c34);c.fill()}
 // tread band of the near wheels (seen in 3/4 views)
 if(V.name!=='side'||pass==='refl')for(const ax of [s.axF,s.axR])for(let k=6;k>=1;k--){D.plane((a,b)=>[ax+a,s.r+b,zw-.22*k/6]);c.beginPath();c.arc(0,0,s.r,0,PI*2);c.fillStyle=css(mix(0x121217,0x2a2a30,k/6*.5));c.fill()}
 // 2. ink silhouette (under everything): stroke every visible face fat
 D.scr();c.lineJoin='round';c.lineWidth=max(1.2,.02*S);c.strokeStyle=css(INK);c.fillStyle=css(INK)
 for(const f of all){D.path(D.spoly(f.P));c.fill();c.stroke()}
 // 3. solids in order (far mirror first, body, gh, late boxes); reflection pass looks from below: gh before body
 const order=sols.filter(x=>x.sol.mirror&&!x.sol.late).concat(pass==='refl'?sols.filter(x=>x.sol.name==='gh').concat(sols.filter(x=>x.sol.name==='body')):sols.filter(x=>x.sol.name==='body').concat(sols.filter(x=>x.sol.name==='gh'))).concat(sols.filter(x=>x.sol.late))
 for(const {sol,f} of order){const strips=f.filter(x=>!x.cap).sort((a,b)=>V.depth(a.P)-V.depth(b.P)),caps=f.filter(x=>x.cap)
  for(const fc of strips.concat(caps))face(D,m,o,fc,pass)
  if(sol.name==='body')bodyDecals(D,m,o,f,pass)
  if(sol.name==='gh')ghDecals(D,m,o,f,pass)
  if(sol.name==='sign')signDecal(D,m,o,f)}
 return all}
function fillFace(D,fc,colr){const {c}=D;D.scr();D.path(D.spoly(fc.P));c.fillStyle=css(colr);c.fill()}
function face(D,m,o,fc,pass){const {c,V}=D,s=m.s,S=V.S
 const kind=fc.kind==='hid'?'paint':fc.kind
 if(fc.cap&&fc.sol.name==='body'){sidePanel(D,m,o,fc);return}
 if(fc.cap&&fc.sol.name==='gh'){ghPanel(D,m,o,fc);return}
 if(kind==='glass'){glass(D,m,o,D.spoly(fc.P),fc);return}
 const colr=shade(fc.sol.name==='body'||fc.sol.name==='gh'||fc.sol.mirror?o.col:0x2a2c34,fc.n,kind)
 fillFace(D,fc,colr)
 // soft sheen on top planes (sky reflection gradient across the face)
 if(fc.n[1]>.6&&kind==='paint'){const sp=D.spoly(fc.P),ys=sp.map(p=>p[1]),y0=min(...ys),y1=max(...ys);D.path(sp);c.fillStyle=K.lin(c,0,y0,0,y1,css(0xffffff,.0),css(SKY,.18));c.fill()}
 // crease ink between strips with a strong tone change
 if(fc.strip&&kind==='paint'&&fc.n[1]>.6){const sp=D.spoly([fc.P[0],fc.P[1]]);c.beginPath();c.moveTo(...sp[0]);c.lineTo(...sp[1]);c.strokeStyle=css(0xffffff,.16);c.lineWidth=max(.6,.006*S);c.stroke()}
 // pickup bed: open box seen from above
 if(fc.strip&&m.s.bed&&fc.n[1]>.9&&fc.sol.name==='body'){const cx=cent(fc.P)[0];if(cx>m.s.bed[0]&&cx<m.s.bed[1])bed(D,m,o)}
 if(fc.sol.rack)rack(D,m,o,fc)}
// side panel of the body: horizon band paint (sky above, dark road below), shoulder light, sill shadow
function sidePanel(D,m,o,fc){const {c,V}=D,s=m.s,col=o.col,z=fc.P[0][2],prof=fc.P.map(p=>[p[0],p[1]])
 D.plane((a,b)=>[a,b,z]);c.save();D.path(prof);c.clip()
 const yH=s.sill+(s.belt-s.sill)*.5,top=s.belt+.05
 c.fillStyle=K.lin(c,0,top,0,s.sill,[0,css(mix(mix(col,SKY,.22),0xffffff,.06))],[.22,css(mix(col,SKY,.1))],[.46,css(col)],[.5,css(mix(col,DARK,.18))],[.62,css(mix(col,DARK,.3))],[1,css(mix(col,DARK,.55))]);c.fillRect(-s.L,0,2*s.L,top+.5)
 // horizon crease line (light above, dark below)
 c.fillStyle=css(mix(col,0xffffff,.35),.55);c.fillRect(-s.L/2,yH+.005,s.L,.012)
 // shoulder highlight just under the belt + street light glints
 c.fillStyle=css(0xffffff,.22);c.fillRect(-s.L/2,s.belt-.07,s.L,.012)
 const r=K.rng((o.seed||0)*7+3);for(let i=0;i<3;i++){const x=(r()-.5)*s.L*.8,w=.15+r()*.35;c.fillStyle=K.lin(c,x-w,0,x+w,0,css(0xffd29a,0),css(0xffd29a,.35),css(0xffd29a,0));c.fillRect(x-w,s.belt-.13,2*w,.05)}
 // cladding / rocker
 if(s.clad){c.fillStyle=css(0x1c1d24);c.fillRect(-s.L,0,2*s.L,s.sill+.14);c.fillStyle=css(0x34363f);c.fillRect(-s.L,s.sill+.12,2*s.L,.02)}
 else{c.fillStyle=css(mix(col,DARK,.62));c.fillRect(-s.L,0,2*s.L,s.sill+.05)}
 // arch lips + flares
 for(const ax of [s.axF,s.axR]){c.beginPath();c.arc(ax,s.r,s.rA+.03,0,PI);c.lineWidth=s.clad?.09:.03;c.strokeStyle=css(s.clad?0x1c1d24:mix(col,0xffffff,.12),s.clad?1:.7);c.stroke()
  c.beginPath();c.arc(ax,s.r,s.rA+.005,0,PI);c.lineWidth=.012;c.strokeStyle=css(INK,.8);c.stroke()}
 // stripe (taxi) / livery band
 if(s.stripe){c.fillStyle=css(0x1a1a20);c.fillRect(-s.L/2,s.belt-.24,s.L,.07);for(let x=-s.L/2;x<s.L/2;x+=.14){c.fillStyle=css(0xf2e6c8);c.fillRect(x,s.belt-.24+((x*7|0)%2?0:.035),.07,.035)}}
 if(o.livery)o.livery(c,m)
 // door seams, rear door cut around the arch
 const seam=(pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineWidth=.014;c.strokeStyle=css(INK,.85);c.stroke();c.save();c.translate(.008,.0);c.lineWidth=.006;c.strokeStyle=css(0xffffff,.18);c.stroke();c.restore()}
 for(const sm of s.seams){if(sm==='rearDoor'){const x=s.rearDoorX,R=s.rA+.05,a1=acos(C.clamp((x-s.axR)/R,-1,1)),pts=[[x,s.belt],[x,s.r+R*sin(a1)]];for(let k=1;k<=8;k++){const a=a1*(1-k/8);pts.push([s.axR+R*cos(a),s.r+R*sin(a)])}pts.push([s.axR+R,s.sill]);seam(pts)}else seam(sm)}
 if(s.rail){c.fillStyle=css(INK,.7);c.fillRect(s.rail[1][0],s.rail[0][1]-.01,s.rail[0][0]-s.rail[1][0],.02)}
 if(s.busWin)busSide(D,m,o,c)
 // handles
 for(const [x,y] of s.handles){c.beginPath();c.roundRect(x-.13,y-.022,.15,.044,.02);c.fillStyle=css(s.chrome?0xc8ccd6:mix(col,DARK,.25));c.fill();c.lineWidth=.008;c.strokeStyle=css(INK,.8);c.stroke();c.fillStyle=css(0x000000,.35);c.fillRect(x-.12,y-.04,.13,.014)}
 if(s.fuel){c.beginPath();c.roundRect(s.fuel[0]-.08,s.fuel[1]-.07,.16,.14,.03);c.lineWidth=.008;c.strokeStyle=css(INK,.7);c.stroke()}
 // lamp wraps (lit lens + housing)
 lens(c,s.wrapF,0xdfe7f2,0x8a96a8);lens(c,s.wrapR,0xc8242c,0x5a0e14)
 // side markers
 c.fillStyle=css(0xffa630);c.beginPath();c.roundRect(s.L/2-.42,s.wrapF[0][1]-.11,.08,.035,.01);c.fill()
 c.fillStyle=css(0xb8202a);c.beginPath();c.roundRect(-s.L/2+.25,s.wrapR[0][1]-.1,.08,.035,.01);c.fill()
 // ambient occlusion under the belt where the greenhouse sits + under the shoulder
 c.fillStyle=K.lin(c,0,s.belt+.02,0,s.belt-.06,css(0x000000,.3),css(0x000000,0));c.fillRect(-s.L,s.belt-.06,2*s.L,.08)
 c.restore()}
function lens(c,P,colr,dk){c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=css(dk);c.fill();c.lineWidth=.012;c.strokeStyle=css(INK,.9);c.stroke()
 const ys=P.map(p=>p[1]),y0=min(...ys),y1=max(...ys);c.save();c.clip();c.fillStyle=K.lin(c,0,y1,0,y0,css(colr,.95),css(mix(colr,dk,.5),.9));c.fill();c.fillStyle=css(0xffffff,.45);const xs=P.map(p=>p[0]);c.fillRect(min(...xs),y1-.025,max(...xs)-min(...xs),.012);c.restore()}
// greenhouse side: pillars in paint, windows as glass with interior
function ghPanel(D,m,o,fc){const {c,V}=D,s=m.s,col=o.col,gz=m.gz
 const pl=(a,b)=>[a,b,gz(b)*Math.sign(fc.P[0][2])]
 D.plane(pl);const P2=m.gh.map(p=>[p[0],p[1]])
 c.save();D.path(P2);c.clip();c.fillStyle=css(shade(col,fc.n,'paint'));c.fillRect(-s.L,0,2*s.L,4)
 c.fillStyle=K.lin(c,0,m.ghTop,0,s.belt,css(mix(col,SKY,.25)),css(mix(col,DARK,.15)));c.fillRect(-s.L,0,2*s.L,4)
 if(o.livery2)o.livery2(c,m)
 c.restore()
 for(const w of windows(m)){const sp=w.map(p=>V.P(...pl(p[0],p[1])));glass(D,m,o,sp,null,pl);D.plane(pl);D.path(w);c.lineWidth=.03;c.strokeStyle=css(s.chrome?0xb8bec8:0x121218);c.stroke();c.lineWidth=.008;c.strokeStyle=css(INK);c.stroke()}
 // B-pillar trim black + belt chrome
 D.plane(pl);const gx=m.gh.map(p=>p[0]);c.fillStyle=css(s.chrome?0xc0c6d0:0x121218);c.fillRect(min(...gx)+.04,s.belt+.0,max(...gx)-min(...gx)-.08,.018)}
function windows(m){const s=m.s;if(m._w)return m._w;let G=inset(m.gh.map(p=>[p[0],p[1]]),.075),out=[]
 if(s.busWin){for(let x=-5.1;x<4.2;x+=1.22)out.push(clipHalf(clipHalf(clipHalf(G,1,0,-x),-1,0,x+1.1),0,-1,2.5))}
 for(const [x0,x1,k] of s.win){let w=clipHalf(G,1,-k,-(x0-k*s.belt));w=clipHalf(w,-1,k,x1-k*s.belt);if(w.length>2)out.push(w)}
 return m._w=out}
// glass: dark sky-tinted base, interior seen through, reflections on top
function glass(D,m,o,sp,fc,pl){const {c,V}=D,s=m.s,S=V.S
 c.save();D.scr();D.path(sp);c.clip()
 const xs=sp.map(p=>p[0]),ys=sp.map(p=>p[1]),x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys)
 c.fillStyle=K.lin(c,0,y0,0,y1,css(0x34466a),css(0x18213a),css(0x0c1120));c.fillRect(x0,y0,x1-x0,y1-y0)
 if(!o.lite){for(const z of [-.4,.4])interior(D,m,o,z);D.scr()}
 // dome light inside
 if(o.domeBaked){c.fillStyle=css(0xffd9a0,.25);c.fillRect(x0,y0,x1-x0,y1-y0)}
 // reflections: sky band at the top, two slanted streaks, a warm lamp glint
 c.fillStyle=K.lin(c,0,y0,0,y0+(y1-y0)*.45,css(0x9fb4e0,.35),css(0x9fb4e0,0));c.fillRect(x0,y0,x1-x0,y1-y0)
 const r=K.rng(((o.seed||0)+7)*13+(x0|0)),w=x1-x0,h=y1-y0
 for(let k=0;k<2;k++){const sx=x0+w*(.15+r()*.6),bw=(.05+.08*r())*max(w,h);c.beginPath();c.moveTo(sx,y0-2);c.lineTo(sx+bw,y0-2);c.lineTo(sx+bw-h*.7,y1+2);c.lineTo(sx-h*.7,y1+2);c.closePath();c.fillStyle=css(0xdfe8ff,k?.07:.13);c.fill()}
 K.haze(c,x0+w*(.2+r()*.6),y0+h*.3,max(4,.12*S),'#ffd29a',.45)
 c.lineWidth=max(1,.012*S);c.strokeStyle=css(0x0a0b10,.9);D.path(sp);c.stroke()
 c.restore()}
function interior(D,m,o,z){const {c}=D,s=m.s,b=s.belt,dk=0x0b0e17,mid=0x161b28
 D.plane((u,v)=>[u,v,z])
 const xA=s.gh[0][0]
 c.fillStyle=css(dk);c.beginPath();c.moveTo(xA+.1,b);c.lineTo(xA-.55,b+.16);c.lineTo(xA-.7,b+.12);c.lineTo(xA-.7,b-.2);c.lineTo(xA+.1,b-.2);c.fill()
 for(const sx of s.seats){c.fillStyle=css(mid);c.beginPath();c.moveTo(sx+.12,b-.1);c.lineTo(sx-.02,b+.3);c.lineTo(sx-.16,b+.3);c.lineTo(sx-.06,b-.1);c.fill()
  c.beginPath();c.roundRect(sx-.2,b+.33,.2,.16,.06);c.fillStyle=css(mid);c.fill();c.fillStyle=css(0xffc993,.18);c.fillRect(sx-.04,b+.35,.03,.12)}
 if(z>0){c.save();c.translate(xA-.42,b+.12);c.rotate(.5);c.beginPath();c.ellipse(0,0,.04,.19,0,0,PI*2);c.lineWidth=.035;c.strokeStyle=css(0x05060a);c.stroke();c.restore()
  if(o.driver){const hx=s.seats[0]-.03,hy=b+.42;c.fillStyle=css(0x100b12);c.beginPath();c.moveTo(hx-.22,b-.05);c.quadraticCurveTo(hx-.2,b+.24,hx,b+.26);c.quadraticCurveTo(hx+.2,b+.24,hx+.22,b-.05);c.fill()
   c.beginPath();c.arc(hx+.012,hy+.008,.115,0,PI*2);c.fillStyle=css(RIM,.85);c.fill();c.beginPath();c.arc(hx,hy,.11,0,PI*2);c.fillStyle=css(0x100b12);c.fill()}}
 if(s.busWin&&z<0)for(let x=-4.6;x<4;x+=.9){c.beginPath();c.roundRect(x,b+.2,.18,.32,.05);c.fillStyle=css(mid);c.fill()}}
// front / rear faces: decals on planes X=const, clipped to the front/rear-facing strips
function endDecals(D,m,o,f,front){const {c,V}=D,s=m.s,col=o.col,sg=front?1:-1,xf=sg*s.L/2
 const fs=f.filter(x=>x.strip&&x.n[0]*sg>.45&&x.kind==='paint');if(!fs.length)return
 c.save();D.scr();c.beginPath();for(const x of fs){const sp=D.spoly(x.P);sp.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}c.clip()
 D.plane(front?(u,v)=>[xf,v,-u]:(u,v)=>[xf,v,u])
 const sym=fn=>{fn(1);fn(-1)}
 if(front){const g=s.grille,it=s.intake
  c.beginPath();c.roundRect(-g.w/2,g.y0,g.w,g.y1-g.y0,.04);c.fillStyle=css(0x101117);c.fill();c.lineWidth=.02;c.strokeStyle=css(s.chrome?0xc8ccd6:mix(col,DARK,.4));c.stroke()
  for(let y=g.y0+.03;y<g.y1-.01;y+=.035){c.fillStyle=css(0x3a3d48,.9);c.fillRect(-g.w/2+.03,y,g.w-.06,.01)}
  c.beginPath();c.roundRect(-it.w/2,it.y0,it.w,it.y1-it.y0,.05);c.fillStyle=css(0x0c0d12);c.fill()
  for(let x=-it.w/2+.06;x<it.w/2;x+=.06){c.fillStyle=css(0x24262e);c.fillRect(x,it.y0+.02,.012,it.y1-it.y0-.04)}
  const h=s.head;sym(sd=>{c.beginPath();c.roundRect(sd*h.u-h.w/2,h.y-h.h/2,h.w,h.h,.04);c.fillStyle=css(0x22262e);c.fill();c.lineWidth=.014;c.strokeStyle=css(INK);c.stroke()
   c.fillStyle=K.lin(c,0,h.y+h.h/2,0,h.y-h.h/2,css(0xe8eef8),css(0x8a96a8));c.beginPath();c.roundRect(sd*h.u-h.w/2+.02,h.y-h.h/2+.02,h.w-.04,h.h-.04,.03);c.fill()
   for(const k of [-.25,.18]){c.beginPath();c.arc(sd*h.u+k*h.w,h.y,h.h*.3,0,PI*2);c.fillStyle=css(0xffffff);c.fill()}
   c.fillStyle=css(0xffa630);c.fillRect(sd*h.u+(sd>0?h.w/2-.06:-h.w/2+.02),h.y-h.h/2+.02,.04,h.h-.04)
   c.beginPath();c.arc(sd*(it.w/2+.1),it.y0+.07,.045,0,PI*2);c.fillStyle=css(0xdfe6f0);c.fill()})
  plate(c,0,s.plateF,o.plate,o)
  c.fillStyle=css(0xffffff,.18);c.fillRect(-s.W/2,s.grille.y1+.05,s.W,.012)}
 else{const t=s.tail
  if(s.rearDoors){c.lineWidth=.014;c.strokeStyle=css(INK,.85);c.beginPath();c.moveTo(0,.4);c.lineTo(0,m.ghTop-.06);c.stroke();sym(sd=>{c.beginPath();c.roundRect(sd*.45-.28,s.belt+.25,.56,.4,.04);c.fillStyle=css(0x1a2438);c.fill();c.fillStyle=css(0x9fb4e0,.25);c.fillRect(sd*.45-.26,s.belt+.27,.2,.36)})}
  if(s.hatchSeam){c.lineWidth=.014;c.strokeStyle=css(INK,.8);c.strokeRect(-s.W/2+.2,s.plateR-.12,s.W-.4,.5)}
  if(s.tailgate){c.lineWidth=.014;c.strokeStyle=css(INK,.8);c.strokeRect(-s.W/2+.12,.5,s.W-.24,s.belt-.52);c.fillStyle=css(mix(col,DARK,.3));c.fillRect(-.12,s.belt-.18,.24,.06)}
  sym(sd=>{c.beginPath();c.roundRect(sd*t.u-t.w/2,t.y-t.h/2,t.w,t.h,.03);c.fillStyle=css(0x5a0e14);c.fill();c.lineWidth=.014;c.strokeStyle=css(INK);c.stroke()
   c.fillStyle=K.lin(c,0,t.y+t.h/2,0,t.y-t.h/2,css(0xe03038),css(0x7a1018));c.beginPath();c.roundRect(sd*t.u-t.w/2+.02,t.y-t.h/2+.02,t.w-.04,t.h-.04,.02);c.fill()
   c.fillStyle=css(0xf2f2f2,.8);c.fillRect(sd*t.u-.04,t.y-t.h/2+.03,.06,t.h*.25)
   c.fillStyle=css(0xb01820);c.beginPath();c.roundRect(sd*(s.W/2-.18)-.05,s.plateR-.18,.1,.03,.01);c.fill()})
  if(s.busWin){for(let y=.75;y<1.1;y+=.06){c.fillStyle=css(0x14151b);c.fillRect(-.8,y,1.6,.03)}}
  plate(c,0,s.plateR,o.plate,o)
  c.fillStyle=css(0x08080c);c.beginPath();c.ellipse(-.5,.28,.05,.03,0,0,PI*2);c.fill()}
 c.restore()}
function plate(c,x,y,txt,o){c.save();c.beginPath();c.roundRect(x-.26,y-.055,.52,.11,.012);c.fillStyle=css(0xeeeae0);c.fill();c.lineWidth=.008;c.strokeStyle=css(0x222630);c.stroke()
 const m=c.getTransform(),det=m.a*m.d-m.b*m.c;c.translate(x,y);c.scale(det<0?1:-1,-1);c.font='bold 0.075px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=css(0x1a2030);c.fillText(txt,0,.004);c.restore()}
function bodyDecals(D,m,o,f,pass){endDecals(D,m,o,f,true);endDecals(D,m,o,f,false)}
function ghDecals(D,m,o,f,pass){const {c,V}=D,s=m.s
 // windscreen wipers + 3rd brake light + rear wiper
 for(const x of f.filter(x=>x.kind==='glass'&&x.strip)){const front=x.n[0]>0,q=x.P,yA=min(...q.map(p=>p[1])),xs=q.find(p=>abs(p[1]-yA)<1e-6)[0]
  D.plane((u,v)=>[xs+(front?-1:1)*u*.02,yA+.03+u*.0,v])
  if(front&&s.dest){c.save();D.scr();D.path(D.spoly(q));c.clip();D.plane((u,v)=>[s.L/2-.1,v,-u]);c.fillStyle=css(0x0a0b10);c.fillRect(-1.05,2.6,2.1,.26);c.save();c.translate(0,2.73);const mm=c.getTransform();c.scale((mm.a*mm.d-mm.b*mm.c)<0?1:-1,-1);c.font='bold 0.17px monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=css(0xffb040);c.fillText(s.dest,0,0);c.restore();c.restore()}
  if(front){for(const z of [-.35,.25]){c.beginPath();c.moveTo(0,z);c.lineTo(0,z+.5);c.lineWidth=.02;c.strokeStyle=css(0x08090d);c.stroke()}}
  else if(s.wiper){c.beginPath();c.moveTo(0,0);c.lineTo(0,.4);c.lineWidth=.018;c.strokeStyle=css(0x08090d);c.stroke()}}}
function signDecal(D,m,o,f){const {c,V}=D
 for(const x of f.filter(x=>abs(x.n[1])<.5)){const q=x.P,ys=q.map(p=>p[1]),y0=min(...ys),y1=max(...ys)
  const along=abs(x.n[2])>.5;D.plane(along?(u,v)=>[u,v,q[0][2]]:(u,v)=>[q[0][0],v,-u])
  const cx=along?-.5:0,w=along?.5:.48;c.save();c.translate(cx,(y0+y1)/2);const mm=c.getTransform();c.scale((mm.a*mm.d-mm.b*mm.c)<0?1:-1,-1);c.font='bold 0.13px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=css(0x1a1a20);c.fillText('TAXI',0,.01);c.restore()}}
function bed(D,m,o){const {c}=D,s=m.s,[x0,x1]=s.bed,y=1.25,w=s.W/2-.07
 D.plane((u,v)=>[u,y,v]);c.fillStyle=css(0x121318);c.fillRect(x0+.04,-w,x1-x0-.08,2*w)
 c.fillStyle=K.lin(c,0,-w,0,w,css(0x2a2c34),css(0x0e0f14));c.fillRect(x0+.1,-w+.05,x1-x0-.2,2*w-.1)
 for(let z=-w+.15;z<w-.1;z+=.18){c.fillStyle=css(0x3a3c46,.6);c.fillRect(x0+.1,z,x1-x0-.2,.03)}}
function rack(D,m,o,fc){}
function busSide(D,m,o,c){const s=m.s
 for(const [x0,x1] of [[4.35,5.25],[-.25,.9]]){c.fillStyle=css(0x121218);c.fillRect(x0-.04,s.sill+.02,x1-x0+.08,s.belt-s.sill+.02)
  for(const [a,b] of [[x0,(x0+x1)/2-.02],[(x0+x1)/2+.02,x1]]){c.fillStyle=K.lin(c,0,s.belt,0,s.sill,css(0x34466a),css(0x0c1120));c.fillRect(a+.04,s.sill+.08,b-a-.08,s.belt-s.sill-.1);c.fillStyle=css(0x9fb4e0,.2);c.fillRect(a+.06,s.sill+.1,.06,s.belt-s.sill-.15)}}
 c.fillStyle=css(0xf2e6c8);c.fillRect(-s.L/2,s.belt-.2,s.L,.08);c.fillStyle=css(0x1a1a20);c.fillRect(-s.L/2,s.belt-.12,s.L,.03)
 c.save();c.translate(-1.5,.62);c.scale(1,-1);c.font='bold 0.3px sans-serif';c.fillStyle=css(0xf2e6c8);c.fillText('CITY LINE',0,0);c.restore()}
// ---------- wheel textures (unit: tyre radius = 1, texture 384 px)
const wcache={}
function wheelTex(style,rimR){const key=style+rimR;if(wcache[key])return wcache[key]
 const N=384,R=N/2,mk=f=>K.tex(N,N,c=>{c.translate(R,R);c.scale(R*.985,R*.985);f(c)})
 const tyre=mk(c=>{c.beginPath();c.arc(0,0,1,0,PI*2);c.fillStyle=css(INK);c.fill()
  c.beginPath();c.arc(0,0,.975,0,PI*2);c.fillStyle=K.rad(c,0,0,1,[rimR,'#2a2a31'],[rimR+.08,'#1d1d23'],[.9,'#16161b'],[1,'#0d0d11']);c.fill()
  c.beginPath();c.arc(0,0,(rimR+1)/2+.04,0,PI*2);c.lineWidth=.015;c.strokeStyle='rgba(255,255,255,.07)';c.stroke()
  c.beginPath();c.arc(0,0,rimR,0,PI*2);c.fillStyle='#0b0b0f';c.fill()
  c.beginPath();c.arc(0,0,rimR*.62,0,PI*2);c.fillStyle='#4a4c54';c.fill();c.beginPath();c.arc(0,0,rimR*.5,0,PI*2);c.fillStyle='#2e3038';c.fill()
  c.save();c.rotate(-2.3);c.beginPath();c.roundRect(rimR*.42,-.14,rimR*.32,.28,.05);c.fillStyle='#7a2a2a';c.fill();c.restore()})
 const rim=mk(c=>rimDraw(c,style,rimR))
 const blur=mk(c=>{const cv=rim._cv||rim.source?.resource;for(let k=0;k<24;k++){c.save();c.rotate(k/24*PI*2/ (style==='alloy5'?5:6));c.globalAlpha=1/(k+1);c.drawImage(rim._cv,-1/.985,-1/.985,2/.985,2/.985);c.restore()}})
 const shadeT=mk(c=>{c.beginPath();c.arc(0,0,1,0,PI*2);c.clip()
  // canvas y down = model up is flipped by the sprite (scale.y -1), so "top" here is drawn at +y
  c.fillStyle=K.lin(c,0,1,0,-.1,'rgba(0,0,0,.6)','rgba(0,0,0,0)');c.fillRect(-1,-1,2,2)
  c.beginPath();c.arc(.06,-.05,rimR*.98,-.9,.5);c.lineWidth=.05;c.strokeStyle='rgba(255,201,147,.35)';c.stroke()
  c.beginPath();c.arc(0,0,rimR*.96,2.2,3.6);c.lineWidth=.04;c.strokeStyle='rgba(180,200,240,.25)';c.stroke()})
 return wcache[key]={tyre,rim,blur,shade:shadeT}}
function rimDraw(c,style,rr){const metal=style==='steel6'||style==='bus'?['#3a3d46','#23252c']:style==='six'?['#5a5e68','#2e3038']:['#c9ced8','#7a808c']
 c.beginPath();c.arc(0,0,rr,0,PI*2);c.fillStyle=K.rad(c,-.1,-.1,rr,metal[0],metal[1]);c.fill()
 c.beginPath();c.arc(0,0,rr*.93,0,PI*2);c.lineWidth=.03;c.strokeStyle='rgba(0,0,0,.5)';c.stroke()
 const cut=(fn)=>{c.save();c.globalCompositeOperation='destination-out';fn();c.restore()}
 if(style==='alloy5'||style==='six'){const n=style==='six'?6:5
  cut(()=>{for(let i=0;i<n;i++){c.save();c.rotate(i/n*PI*2);c.beginPath();c.moveTo(rr*.3,-.02);c.lineTo(rr*.86,-rr*.42);c.quadraticCurveTo(rr*.95,0,rr*.86,rr*.42);c.closePath();c.translate(0,0);c.fill();c.restore()}})
  for(let i=0;i<n;i++){c.save();c.rotate((i+.5)/n*PI*2);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(rr*.25,-.012,rr*.65,.024);c.restore()}}
 else if(style==='cover'){for(let i=0;i<8;i++){c.save();c.rotate(i/8*PI*2);c.beginPath();c.roundRect(rr*.45,-.05,rr*.38,.1,.04);c.fillStyle='#4a4e58';c.fill();c.restore()}}
 else{const n=style==='bus'?8:6;cut(()=>{for(let i=0;i<n;i++){c.save();c.rotate(i/n*PI*2);c.beginPath();c.ellipse(rr*.66,0,rr*.13,rr*.09,0,0,PI*2);c.fill();c.restore()}})
  c.beginPath();c.arc(0,0,rr*.85,0,PI*2);c.lineWidth=.02;c.strokeStyle='rgba(255,255,255,.12)';c.stroke()}
 c.beginPath();c.arc(0,0,rr*.24,0,PI*2);c.fillStyle=style==='bus'||style==='steel6'?'#6a6e78':'#9aa0ac';c.fill()
 for(let i=0;i<5;i++){c.save();c.rotate(i/5*PI*2);c.beginPath();c.arc(rr*.17,0,.022,0,PI*2);c.fillStyle='#2a2c34';c.fill();c.restore()}
 c.beginPath();c.arc(0,0,rr*.08,0,PI*2);c.fillStyle='#2a2c34';c.fill()}
// ---------- textures for one car look
const tcache={}
const RES_MAX=3800
function bbox(m,V){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=p=>{x0=min(x0,p[0]);y0=min(y0,p[1]);x1=max(x1,p[0]);y1=max(y1,p[1])}
 for(const s of m.solids)for(const r of s.rings)for(const p of r)add(V.P(...p))
 for(const ax of [m.s.axF,m.s.axR])for(const z of [-m.s.W/2,m.s.W/2])for(let a=0;a<8;a++)add(V.P(ax+m.s.r*cos(a*PI/4),m.s.r+m.s.r*sin(a*PI/4),z))
 const pad=.12*V.S;return[x0-pad,y0-pad,x1-x0+2*pad,y1-y0+2*pad]}
function rimPass(D,polys,side,S){const {c,res,ox,oy}=D,w=c.canvas.width,h=c.canvas.height,t=K.canvas(w,h),g=t.getContext('2d'),rw=max(1.6,.02*S)
 const fillAll=()=>{for(const sp of polys){g.beginPath();sp.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()}}
 g.setTransform(res,0,0,res,-ox*res,-oy*res);g.fillStyle=css(RIM);fillAll()
 g.globalCompositeOperation='destination-out';g.translate(-side*rw,rw*.6);fillAll()
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=.85;c.drawImage(t,0,0);c.restore()}
function looks(type,o,S,dir,viewName){const key=[type,o.col,viewName,dir,S.toFixed(2),o.seed,o.plate,o.driver,o.rim,o.res,!!o.livery,o.key||''].join('|');if(tcache[key])return tcache[key]
 const m=build(type),V=view(viewName,dir,S,false),[ox,oy,w,h]=bbox(m,V),res=min(o.res||1.5,RES_MAX/max(w,h))
 const body=K.tex(w,h,(c)=>{const D=Dctx(c,V,ox,oy,res);c.setTransform(1,0,0,1,0,0);const all=paintCar(D,m,o,'main');D.scr();rimPass(D,all.filter(f=>f.sol.name!=='mirror-1').map(f=>D.spoly(f.P)),o.rim,S)},res)
 // ground: contact shadow + blurred, faded wet reflection (model seen from below, flipped)
 const VR=view(viewName,dir,S,true),[rx,ry,rw2,rh]=bbox(m,VR),gx=min(ox,rx)-.3*S,gy=-.25*S,gw=max(ox+w,rx+rw2)-gx+.3*S,gh=max(ry+rh,.4*S)-gy,gres=min(res*.6,RES_MAX/max(gw,gh))
 const ground=K.tex(gw,gh,(c)=>{const D=Dctx(c,V,gx,gy,gres)
  if(o.wet){const t=K.canvas(gw*gres,gh*gres),g=t.getContext('2d'),DR=Dctx(g,VR,gx,gy,gres);paintCar(DR,m,Object.assign({},o,{lite:true}),'refl')
   g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(8,10,18,.45)';g.fillRect(0,0,t.width,t.height)
   g.globalCompositeOperation='destination-in';const L=g.createLinearGradient(0,(-gy)*gres,0,(-gy+m.s.r*3*S)*gres);L.addColorStop(0,'rgba(0,0,0,.6)');L.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=L;g.fillRect(0,0,t.width,t.height)
   c.save();c.setTransform(1,0,0,1,0,0);c.filter=`blur(${max(1,.025*S*gres)}px)`;c.drawImage(t,0,0);c.restore()}
  c.save();c.filter=`blur(${max(1,.06*S*gres)}px)`;D.plane((u,v)=>[u,0,v]);c.beginPath();c.roundRect(-m.s.L/2+.05,-m.s.W/2,m.s.L-.1,m.s.W,.3);c.fillStyle='rgba(2,3,8,.75)';c.fill()
  for(const ax of [m.s.axF,m.s.axR])for(const z of [-m.s.W/2+.12,m.s.W/2-.12]){c.beginPath();c.ellipse(ax,z,m.s.r*.8,.16,0,0,PI*2);c.fillStyle='rgba(0,0,0,.85)';c.fill()}
  c.restore()},gres)
 return tcache[key]={m,V,body,bodyAt:[ox,oy],res,ground,groundAt:[gx,gy],gres}}
// beam texture (cone, apex at left middle)
let beamT=null
const beamTex=()=>beamT||(beamT=K.tex(512,256,(c)=>{c.filter='blur(10px)';c.beginPath();c.moveTo(6,118);c.lineTo(500,10);c.lineTo(500,246);c.lineTo(6,138);c.closePath();const g=c.createLinearGradient(0,0,512,0);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.25,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fill()}))
// ---------- public
CARS.make=(parent,opts={})=>{
 const type=T[opts.type]?opts.type:'sedan',s=T[type]
 const dir=opts.dir===-1?-1:1,viewName=VIEWS[opts.view]?opts.view:'side',S=opts.scale||240*(parent.depth??1),seed=opts.seed||0
 const night=opts.night!==false
 const r=K.rng(seed*31+7),LET='ABCDEFGHJKLMNPRSTUVXYZ'
 const plate=opts.plate||(LET[r()*22|0]+LET[r()*22|0]+LET[r()*22|0]+' '+(100+(r()*900|0)))
 const o={col:C.hex(opts.col??PAINT[type]),seed,plate,driver:!!opts.driver,rim:opts.rim===-1?-1:1,res:opts.res,wet:opts.wet??night,livery:opts.livery,livery2:opts.livery2,key:opts.key}
 const L=looks(type,o,S,dir,viewName),m=L.m,V=L.V
 const root=new PIXI.Container();parent.addChild(root);root.label='car_'+type
 const groundC=new PIXI.Container(),bodyC=new PIXI.Container(),wheelC=new PIXI.Container(),fxC=new PIXI.Container()
 root.addChild(groundC,bodyC,wheelC,fxC)
 const g=new PIXI.Sprite(L.ground);g.position.set(...L.groundAt);g.scale.set(1/L.gres);groundC.addChild(g)
 const b=new PIXI.Sprite(L.body);b.position.set(...L.bodyAt);b.scale.set(1/L.res);bodyC.addChild(b)
 // wheels: plane-mapped containers
 const zw=s.W/2-.03,rimR=s.type==='bus'?.62:s.r>.37?.6:.66,wt=wheelTex(s.rimStyle,rimR)
 const wheels=[s.axF,s.axR].map(ax=>{const wc=new PIXI.Container(),mm=V.aff((u,v)=>[ax+u,s.r+v,zw]);wc.setFromMatrix(new PIXI.Matrix(...mm));wheelC.addChild(wc)
  const sp=t=>{const x=new PIXI.Sprite(t);x.anchor.set(.5);x.width=2*s.r;x.height=-2*s.r;wc.addChild(x);return x}
  const tyre=sp(wt.tyre),rim=sp(wt.rim),blur=sp(wt.blur),sh=sp(wt.shade);blur.alpha=0
  return{container:wc,tyre,rim,blur,shade:sh,x:ax,r:s.r}})
 // lamps
 const P=(X,Y,Z)=>V.P(X,Y,Z),vis=(nx,z)=>C.clamp(nx*V.v[0]*2.2+(z*V.v[2]>0?.45:-.4)),lamp=[]
 const add=(kind,X,Y,Z,nx,colr,rad)=>{const p=P(X,Y,Z),k=vis(nx,Z);if(k<=0)return
  const halo=K.glow(fxC,p[0],p[1],rad*S*1.7,colr,0,rad*S*1.2),core=K.glow(fxC,p[0],p[1],rad*S*.45,0xffffff,0)
  const q=P(X,0,Z),st=K.glow(groundC,q[0],q[1]+Y*S*.9,rad*S*.9,colr,0,Y*S*1.4)
  lamp.push({kind,halo,core,streak:st,k,Z})}
 const h=s.head,t=s.tail,xf=s.L/2+.01,xr=-s.L/2-.01
 for(const sd of [1,-1]){add('head',xf,h.y,sd*h.u,1,0xf4f8ff,.22);add('tail',xr,t.y,sd*t.u,-1,0xff2a2a,.16)
  add('indF'+sd,xf-.05,h.y,sd*(h.u+h.w/2-.04),1,0xffa630,.12);add('indR'+sd,xr+.05,t.y+t.h*.3,sd*t.u,-1,0xffa630,.12)}
 // headlight beams + road pool (on the near and, in 3/4, both lamps)
 const beams=[]
 for(const sd of viewName==='side'?[1]:[1,-1]){const z=sd*h.u;const bc=new PIXI.Container(),mm=V.aff((u,v)=>[xf+u,h.y+v,z]);bc.setFromMatrix(new PIXI.Matrix(...mm));fxC.addChildAt(bc,0)
  const sp=new PIXI.Sprite(beamTex());sp.anchor.set(0,.5);sp.width=9;sp.height=2.6;sp.rotation=-.1;sp.blendMode='add';sp.tint=0xf4f8ff;sp.alpha=0;bc.addChild(sp)
  const pc=new PIXI.Container(),pm=V.aff((u,v)=>[xf+u,0,v]);pc.setFromMatrix(new PIXI.Matrix(...pm));groundC.addChild(pc)
  const pool=new PIXI.Sprite(K.glowTex());pool.anchor.set(.5);pool.position.set(4,z*.6);pool.width=8;pool.height=3.2;pool.blendMode='add';pool.tint=0xe8eeff;pool.alpha=0;pc.addChild(pool)
  beams.push({sp,pool})}
 // brake light high (centre, top of the rear glass)
 const rg=s.gh.findIndex((p,i)=>p[2]==='glass'&&s.gh[(i+1)%s.gh.length][0]<p[0]),hp=rg>=0?s.gh[rg]:[-s.L/2+.02,m.ghTop-.1],hb=P(hp[0]-.03,hp[1]-.05,0)
 const brakeHi=viewName!=='front34'?K.glow(fxC,hb[0],hb[1],.25*S,0xff2a2a,0,.06*S):null
 // dome light (cabin)
 const dp=P(s.seats.length?s.seats[0]+.2:0,s.belt+.4,0),dome=K.glow(fxC,dp[0],dp[1],.6*S,0xffd9a0,0,.35*S)
 const lights0=opts.lights??(night&&opts.moving?1:0)
 let st={speed:0,brake:opts.brake||0,indicator:opts.indicator||0,lights:lights0,dome:opts.dome||0}
 const api={container:root,wheels,lamps:lamp,model:m,size:{L:s.L,H:m.ghTop,W:s.W,Lpx:s.L*S,Hpx:m.ghTop*S},view:viewName,dir,scale:S,
  update(tt,q={}){Object.assign(st,q);const sp=st.speed||0,dist=q.dist??sp*tt
   for(const w of wheels){w.rim.rotation=-dist/w.r;w.blur.rotation=w.rim.rotation*.3;const bl=C.smooth((abs(sp)-2)/5);w.blur.alpha=bl;w.rim.alpha=1-bl*.85}
   const mv=min(1,abs(sp)/8),bob=(.004+.008*mv)*S*C.noise(tt*4.3+seed*1.7)*(sp?1:0)
   bodyC.position.y=fxC.position.y=bob+st.brake*.012*S;bodyC.rotation=fxC.rotation=st.brake*.012*dir*(viewName==='side'?1:.4)
   const blink=st.indicator?(()=>{const ph=(tt*1.5+seed*.13)%1;return ph<.5?C.ease.out(min(1,ph*10)):1-C.ease.out(min(1,(ph-.5)*10))})():0
   for(const l of lamp){let a=0,sc=1
    if(l.kind==='head')a=st.lights
    else if(l.kind==='tail'){a=.55*st.lights+st.brake;sc=1+st.brake*.6}
    else{const sd=+l.kind.slice(4),on=st.indicator===2||st.indicator===sd;a=on?blink:0}
    a*=l.k;l.halo.alpha=min(1,a*.8);l.core.alpha=min(1,a);l.halo.scale.set(l.halo.scale.x/(l._s||1)*sc,l.halo.scale.y/(l._s||1)*sc);l._s=sc;l.streak.alpha=.35*min(1,a)*(o.wet?1:0)}
   for(const bm of beams){bm.sp.alpha=.28*st.lights;bm.pool.alpha=.22*st.lights}
   if(brakeHi)brakeHi.alpha=st.brake;dome.alpha=.5*st.dome}}
 // helpers for set dressing on the vehicle: project a model point, or get the Pixi matrix of a model plane f(u,v)->[X,Y,Z]
 // (children of a plane container use metres with v up: give sprites a negative scale.y to keep pictures upright)
 api.P=(X,Y,Z)=>V.P(X,Y,Z);api.planeMatrix=f=>new PIXI.Matrix(...V.aff(f));api.layers={ground:groundC,body:bodyC,wheels:wheelC,fx:fxC}
 api.update(0,{})
 return api}
})()
