// Realistic human cast on the studio rig (cast/body.js limbs + IK from cast/hero.js): a sculpted head with live
// expressions (eyelids, brows, mouth drawn as ink on the surface), 3D hair, long coats whose skirt drapes over the
// legs every frame (the legs push the cloth out, it hangs to gravity, opens at the front split and the back vent),
// and hands with per-finger curl. Characters: createVale (Dorian Vale's body), createAlden (Magister Cyrus Alden).
// Same pose API as the hero: H.pose(P,world); extra P fields: coat {swing:Vector3 world hem offset, flutter},
// hair {swing}, handL/handR.curl may be [thumb,index,middle,ring,little].
import * as T from 'three'
import {createHero} from './hero.js'
import {BUILD,surface} from './body.js'
import {cel,finish} from './toon.js'
import {skullGeometry} from './sculpt.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const sat=x=>Math.min(1,Math.max(0,x)),mix=(a,b,p)=>a+(b-a)*p
const sm=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t)}
const g3=(p,c,s)=>Math.exp(-((p.x-c.x)**2/(s.x*s.x)+(p.y-c.y)**2/(s.y*s.y)+(p.z-c.z)**2/(s.z*s.z)))
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}

// ---------------------------------------------------------------- shader patches
// Insert GLSL right before the final colour write of a cel material (vQ = the 'chart' attribute).
function patch(mat,uniforms,code){
 Object.assign(mat.uniforms,uniforms)
 const decl=Object.entries(uniforms).map(([k,u])=>`uniform ${u.value?.isColor?'vec3':u.value?.isVector3?'vec3':'float'} ${k};`).join('')
 mat.fragmentShader=mat.fragmentShader.replace('varying vec3 vN,vW,vP,vQ,vV;','varying vec3 vN,vW,vP,vQ,vV;'+decl+`
  float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`)
  .replace('gl_FragColor=vec4(col,1.);',code+'\n gl_FragColor=vec4(col,1.);')
 return mat
}

// ---------------------------------------------------------------- head
// Front surface of the skull as a height map z(x,y), so ink strokes can be redrawn every frame on the face.
function heightMap(geo){
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));m.updateMatrixWorld(true)
 const N=72,X0=-.1,X1=.1,Y0=-.14,Y1=.13,Z=new Float32Array(N*N),ray=new T.Raycaster()
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=X0+(X1-X0)*i/(N-1),y=Y0+(Y1-Y0)*j/(N-1)
  ray.set(v(x,y,.5),v(0,0,-1));const h=ray.intersectObject(m,false)[0];Z[j*N+i]=h?h.point.z:-1}
 return (x,y)=>{const fx=sat((x-X0)/(X1-X0))*(N-1),fy=sat((y-Y0)/(Y1-Y0))*(N-1),i=Math.min(N-2,Math.floor(fx)),j=Math.min(N-2,Math.floor(fy)),a=fx-i,b=fy-j
  return mix(mix(Z[j*N+i],Z[j*N+i+1],a),mix(Z[(j+1)*N+i],Z[(j+1)*N+i+1],a),b)}
}
// A flat ink ribbon lying on the face; update(points [[x,y],...], widthAt(u)) every frame. Width 0 hides it.
function ribbon(parent,zOf,mat,n,lift=.0009){
 const geo=new T.BufferGeometry(),P=new T.BufferAttribute(new Float32Array(n*2*3),3),idx=[]
 for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 geo.setAttribute('position',P);geo.setIndex(idx)
 const m=new T.Mesh(geo,mat);m.userData.noInk=true;m.frustumCulled=false;parent.add(m)
 const put=(k,x,y)=>P.setXYZ(k,x,y,zOf(x,y)+lift)
 return (pts,w)=>{
  let any=false
  for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1,ww=typeof w==='function'?w(i/(n-1)):w
   if(ww>1e-5)any=true
   const nx=-ty/l*ww/2,ny=tx/l*ww/2;put(i*2,pts[i][0]+nx,pts[i][1]+ny);put(i*2+1,pts[i][0]-nx,pts[i][1]-ny)}
  m.visible=any;P.needsUpdate=true}
}
// A filled shape between two curves on the face (open mouth).
function fill(parent,zOf,mat,n,lift=.0006){
 const geo=new T.BufferGeometry(),P=new T.BufferAttribute(new Float32Array(n*2*3),3),idx=[]
 for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
 geo.setAttribute('position',P);geo.setIndex(idx)
 const m=new T.Mesh(geo,mat);m.userData.noInk=true;m.frustumCulled=false;parent.add(m)
 return (up,lo,show)=>{m.visible=show;if(!show)return;for(let i=0;i<n;i++){P.setXYZ(i*2,up[i][0],up[i][1],zOf(up[i][0],up[i][1])+lift);P.setXYZ(i*2+1,lo[i][0],lo[i][1],zOf(lo[i][0],lo[i][1])+lift)};P.needsUpdate=true}
}
// a hair lock along points: flattened tube tapering to a point
function lock(parent,mat,pts,w,flat=.42){const c=new T.CatmullRomCurve3(pts),seg=Math.max(12,pts.length*3),geo=new T.TubeGeometry(c,seg,1,8,false),P=geo.attributes.position,F=c.computeFrenetFrames(seg,false)
 for(let j=0;j<=seg;j++){const u=j/seg,cp=c.getPointAt(u),r=w*Math.min(1,.25+u*4)*(1-u*u)**.7+.0008,nn=F.normals[j],bb=F.binormals[j]
  for(let k=0;k<=8;k++){const i=j*9+k,q=v(P.getX(i),P.getY(i),P.getZ(i)).sub(cp),a=q.dot(nn),b=q.dot(bb);const o=cp.clone().addScaledVector(nn,a*r*flat).addScaledVector(bb,b*r);P.setXYZ(i,o.x,o.y,o.z)}}
 geo.computeVertexNormals();const m=new T.Mesh(geo,mat);parent.add(m);return m}

// Shape keys of the skull for each character (displacement along the normal, in head metres).
// Our own head shape (head metres, front +z): an egg skull, a clean V jaw from the jaw angle to a defined chin,
// flat cheeks (no bumps: the cel light stays clean), shallow eye seats, a narrow nose ridge with a soft tip.
// s: {width, jawW, jawY, chinW, chinZ, nose, noseLen, brow, back, cheek}
function headGeometry(s={}){
 const geo=new T.SphereGeometry(1,112,84),P=geo.attributes.position,p=v()
 const W=s.width??.079,jawW=s.jawW??.064,jawY=s.jawY??-.062,chinW=s.chinW??.022,chinY=s.chinY??-.113
 for(let i=0;i<P.count;i++){
  p.fromBufferAttribute(P,i)
  let x=p.x*W,y=p.y*.116,z=p.z*(p.z<0?(s.back??.104):.094)
  // lower face: the half width follows the jaw line (temple -> jaw angle -> chin), blended into the round skull at the back
  const front=sm(-.05,.04,z)
  if(y<0){const u=sat(-y/(-chinY)),wt=y>jawY?mix(W,jawW,sm(0,jawY,y)):mix(jawW,chinW,sm(jawY,chinY+.004,y)**.85)
   const k=wt/W;x*=mix(1-.12*sm(-.03,-.11,y),k,front)
   // under the jaw the surface tucks up toward the neck, the chin keeps a flat bottom
   if(p.y<-.55)y=mix(y,chinY+.012*(1-front),sm(-.55,-1,p.y)*.5)
   z*=1-.1*sm(-.04,-.11,y)*(1-front)}
  // temples slightly in, back of the head full
  x*=1-.05*sm(.02,.07,y)*sm(0,.08,z)
  const q=v(x,y,z),n=q.clone().normalize();let d=0
  for(const sd of [-1,1]){
   d-=.0045*g3(q,v(sd*.031,.009,.09),v(.016,.01,.02))          // eye seat
   d+=(s.brow??.0035)*g3(q,v(sd*.03,.03,.09),v(.024,.007,.02))  // brow ridge
   d+=(s.cheek??.0015)*g3(q,v(sd*.05,-.02,.075),v(.02,.015,.03))
  }
  const nl=s.noseLen??.036,ny=y+.003
  d+=(s.nose??.017)*Math.exp(-(x*x)/(.0062*.0062))*sm(.005,-nl*.6,ny)*(1-sm(-nl,-nl-.008,ny))*(.55+.45*sm(-.01,-nl,ny)) // ridge to tip
  d+=.004*g3(q,v(0,-nl+.002,.1),v(.012,.006,.02))                // nose tip and wings
  d+=.0025*g3(q,v(0,-.052,.094),v(.015,.0045,.02))               // upper lip
  d+=.0028*g3(q,v(0,-.064,.092),v(.013,.005,.02))                // lower lip
  d-=.0025*g3(q,v(0,-.075,.09),v(.016,.004,.02))                 // lip-chin groove
  d+=(s.chinZ??.005)*g3(q,v(0,-.1,.08),v(.016,.014,.02))         // chin forward
  q.addScaledVector(n,d)
  P.setXYZ(i,q.x,q.y,q.z)
 }
 geo.computeVertexNormals();return geo
}
function sculptSkull(geo,shape){
 const P=geo.attributes.position,n=v(),q=v()
 geo.computeVertexNormals();const N=geo.attributes.normal
 for(let i=0;i<P.count;i++){q.fromBufferAttribute(P,i);n.fromBufferAttribute(N,i);let d=0
  for(const s of [-1,1])for(const [c,r,a] of shape.bumps||[])d+=a*g3(q,v(c[0]*(c[0]?s:1),c[1],c[2]),v(...r))/(c[0]?1:2)
  // scale tweaks: face length and jaw width
  q.addScaledVector(n,d)
  if(shape.long)q.y*=1+shape.long*sm(.02,-.12,q.y)
  if(shape.narrow)q.x*=1-shape.narrow*sm(.06,-.04,q.y)
  if(shape.jawW&&q.y<-.02)q.x*=1+shape.jawW*sm(-.02,-.1,q.y)*sm(-.04,.04,q.z)
  P.setXYZ(i,q.x,q.y,q.z)}
 geo.computeVertexNormals()
 const chart=new T.BufferAttribute(new Float32Array(P.array),3);geo.setAttribute('chart',chart)
 return geo
}
// The head: o = {skin, skinShade, iris, brow, ink, hair:fn(g,R), shape, scale, browW, stubble, beard, lines}
export function humanHead(parent,o={}){
 const g=new T.Group();g.scale.setScalar(o.scale||1);parent.add(g)
 const skin=cel({lit:o.skin,shade:o.skinShade})
 if(o.stubble)patch(skin,{stubble:{value:o.stubble}},`
  { vec3 h=vQ; float m=smoothstep(-.028,-.05,h.y)*smoothstep(-.035,.0,h.z)*smoothstep(.088,.06,abs(h.x)+.0*h.y);
    float lip=smoothstep(.03,.02,abs(h.x))*smoothstep(-.044,-.05,h.y)*smoothstep(-.074,-.066,h.y);
    float dot=step(.5,vn(h.xy*1400.+h.z*500.));
    col=mix(col,col*vec3(.66,.66,.72),stubble*m*(1.-lip)*(.65+.35*dot)); }`)
 const geo=sculptSkull(headGeometry(o.head||{}),o.shape||{})
 const zOf=heightMap(geo)
 const skull=new T.Mesh(geo,skin);g.add(skull);g.userData.skullGeo=geo;g.userData.zOf=zOf
 for(const s of [-1,1]){const eg2=new T.SphereGeometry(1,18,14);eg2.scale(.01,.025,.017);const P2=eg2.attributes.position;for(let i=0;i<P2.count;i++){const y=P2.getY(i),x=P2.getX(i);P2.setX(i,x+(x>0?.004:0)*(1-Math.abs(y)/.027))};eg2.computeVertexNormals()
  const e=new T.Mesh(eg2,skin);e.position.set(s*.0745,-.01,-.006);e.rotation.set(0,s*.25,s*-.06);g.add(e)}
 const inkM=new T.MeshBasicMaterial({color:o.ink||'#1a1016',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})
 const browM=new T.MeshBasicMaterial({color:o.brow||'#16121a',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3})
 const softM=new T.MeshBasicMaterial({color:o.lineColor||'#5b3a34',side:T.DoubleSide,transparent:true,opacity:.55,polygonOffset:true,polygonOffsetFactor:-2})
 const mouthM=new T.MeshBasicMaterial({color:'#2a0c12',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})
 const lipM=new T.MeshBasicMaterial({color:o.lip||'#9a5a50',side:T.DoubleSide,transparent:true,opacity:.6,polygonOffset:true,polygonOffsetFactor:-1})
 // eyes: ellipsoid white, flat iris with a dark limbal ring, pupil, highlight; skin lids that rotate over the ball
 const EY=o.eyeY??.008,EX=o.eyeX??.031,EZ=zOf(EX,EY)-.0062
 const eyes=[]
 for(const s of [-1,1]){
  const eg=new T.Group();eg.position.set(s*EX,EY,EZ);eg.rotation.y=s*.12;g.add(eg)
  const ball=new T.Group();ball.scale.set(.0165,.0088,.0105);eg.add(ball)
  const white=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:'#efe9e4'}));white.userData.noInk=true;ball.add(white)
  const iris=new T.Group();iris.position.z=.0099;eg.add(iris)
  const disc=(r,c,z)=>{const m=new T.Mesh(new T.CircleGeometry(r,28),new T.MeshBasicMaterial({color:c}));m.position.z=z;m.userData.noInk=true;iris.add(m);return m}
  disc(.0079,'#1d1a1c',0);disc(.007,o.iris||'#4b5a52',.00005);disc(.0045,o.irisIn||o.iris||'#4b5a52',.0001);disc(.0032,'#0a0809',.00015)
  const hl=disc(.0009,'#ffffff',.0002);hl.position.set(.0022,.0024,.0002)
  // upper lid: a hemisphere shell around the ball; its rim is the lash line
  const up=new T.Group(),lo=new T.Group();ball.add(up,lo)
  const BS=ball.scale.clone(),mkLid=(geo,grp)=>{const base=geo.attributes.position.array.slice(),m=new T.Mesh(geo,skin);eg.add(m);m.frustumCulled=false
   return ()=>{const P=geo.attributes.position,q=v(),r=grp.rotation.x;for(let i=0;i<P.count;i++){q.set(base[i*3],base[i*3+1],base[i*3+2]).applyAxisAngle(v(1,0,0),r).multiply(BS);P.setXYZ(i,q.x,q.y,q.z)};P.needsUpdate=true;geo.computeVertexNormals()}}
  const upU=mkLid(new T.SphereGeometry(1.12,28,10,0,Math.PI*2,0,Math.PI/2),up),loU=mkLid(new T.SphereGeometry(1.08,28,10,0,Math.PI*2,Math.PI/2,Math.PI/2),lo)
  const rim=(r,w,a0,a1,mat,y=0)=>{const c=new T.EllipseCurve(0,0,r,r,a0,a1),pts=c.getPoints(24).map(p=>v(p.x,y,p.y));const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),32,w,6,false),mat);m.userData.noInk=true;return m}
  // lash line thick toward the outer corner
  const lash=rim(1.16,.13,.12*Math.PI,.9*Math.PI,inkM);up.add(lash)
  const lowLine=rim(1.11,.05,.2*Math.PI,.82*Math.PI,softM);lo.add(lowLine)
  eyes.push({eg,iris,hl,up,lo,s,upU,loU})
 }
 const R=(n)=>ribbon(g,zOf,inkM,n),RB=n=>ribbon(g,zOf,browM,n),RS=n=>ribbon(g,zOf,softM,n,.0007)
 const brows=[[RB(9),RB(9)],[RB(9),RB(9)]]
 const crease=[RS(7),RS(7)],nose=R(6),nostril=[R(4),R(4)],mouth=R(13),lowLip=ribbon(g,zOf,lipM,9,.0004),inner=fill(g,zOf,mouthM,13)
 const fold=[RS(7),RS(7)],crow=[[RS(4),RS(4),RS(4)],[RS(4),RS(4),RS(4)]],forehead=[RS(9),RS(9)],chinL=RS(5),split=ribbon(g,zOf,new T.MeshBasicMaterial({color:'#7a1e24',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4}),4,.0012)
 const scar=o.scar?ribbon(g,zOf,new T.MeshBasicMaterial({color:'#e6c3a8',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4}),4,.0012):null
 const hair=o.hair?o.hair(g):null
 const bw=o.browW||.0052
 const F={}
 // expression state -> strokes. fc: blink, shock, smile, sad, angry, squint, talk, look, pain (eye shut, side), strain,
 // confused, calm (half lids), cold (flat), frown, lidL/lidR override, split (split lip)
 function face(fc,t){
  const k=x=>sat(fc[x]||0)
  const shock=k('shock'),smile=k('smile'),sad=k('sad'),angry=k('angry'),squint=k('squint'),talk=k('talk'),pain=k('pain'),strain=k('strain'),conf=k('confused'),calm=k('calm'),cold=k('cold'),frown=k('frown'),blink=k('blink')
  const look=fc.look||[0,0]
  for(const e of eyes){const s=e.s,side=s<0?'R':'L'
   const shut=Math.max(blink,s<0?pain:pain*.35,k('lid'+side))
   let lid=mix(.1+(o.lidRest??0),0,shock)+.45*calm+.25*cold+.22*squint+.18*angry+.1*sad+.25*strain+.15*smile-.08*conf*(s>0?1:0)
   lid=mix(sat(lid),1,shut)
   e.up.rotation.x=mix(-.9,1.32,lid)
   const low=sat((o.lowRest??.05)+.55*smile+.5*squint+.35*strain+.3*pain*(s<0?1:.6)+.2*cold-.2*shock)
   e.lo.rotation.x=mix(1.05,.3,low);e.upU();e.loU()
   e.iris.position.x=look[0]*.0045;e.iris.position.y=look[1]*.003+(-.0008*lid)
   e.iris.scale.setScalar(1-.12*shock)
  }
  // brows: inner/outer heights per side
  for(let i=0;i<2;i++){const s=i?1:-1
   const inY=.03-.008*angry-.006*strain-.004*frown+.01*shock+.009*sad+(s>0?.006:0)*conf-.004*cold+.004*pain*(s<0?-1:1)*0
   const outY=.033-.003*angry+.004*angry*0+.008*shock-.005*sad+(s>0?.01:-.002)*conf-.002*cold-.004*pain*(s<0?1:0)
   const arch=.004+.003*shock+.002*conf*(s>0?1:0)-.003*angry
   const pts=[];for(let j=0;j<9;j++){const u=j/8,x=s*(.011+.043*u),y=mix(inY,outY,u)+arch*Math.sin(Math.PI*Math.min(1,u*1.25))+(o.browTilt||0)*u;pts.push([x,y])}
   // the scar cuts a gap through the left brow (character's left = +x)
   if(o.scar&&s>0){brows[i][0](pts.slice(0,5).concat([pts[4],pts[4],pts[4],pts[4]]),u=>u<.5?bw*(1.1-.4*u):0);brows[i][1](pts.slice(5).concat([pts[8],pts[8],pts[8],pts[8],pts[8]]),u=>u<.45?bw*(.75-.9*u):0)
    scar([[pts[4][0]+.002,pts[4][1]+.008],[pts[4][0]+.003,pts[4][1]+.002],[pts[4][0]+.004,pts[4][1]-.004],[pts[4][0]+.005,pts[4][1]-.009]],.0012)}
   else{brows[i][0](pts,u=>bw*(1.15-.75*u));brows[i][1](pts,0)}
   // lid crease follows the lid
   const cy=EY+.0135+.004*shock-.003*(angry+strain)
   crease[i]([0,1,2,3,4,5,6].map(j=>{const u=j/6;return [s*(EX-.012+.026*u),cy+.003*Math.sin(Math.PI*u)]}),u=>.0009*Math.sin(Math.PI*u)*(1-.6*calm))
   // crow's feet (smile, age), forehead lines (shock, sad)
   const cr=(o.lines?.crow||0)+.6*smile+.4*squint
   crow[i].forEach((r,j)=>{const a=-.5+.5*j,x0=s*(EX+.021),y0=EY+.001;r([[x0,y0+a*.006],[x0+s*.005,y0+a*.009],[x0+s*.009,y0+a*.012],[x0+s*.012,y0+a*.014]],u=>.0008*cr*(1-u))})
   const fh=(o.lines?.forehead||0)+.8*shock+.5*sad+.3*conf
   forehead[i]([0,1,2,3,4,5,6,7,8].map(j=>{const u=j/8;return [-.035+.07*u,.052+i*.009+.002*Math.sin(Math.PI*u)]}),u=>.0008*fh*Math.sin(Math.PI*u))
   // nasolabial fold: deeper with smile, strain and age
   const nf=(o.lines?.fold||0)+.7*smile+.4*strain+.3*angry
   fold[i]([0,1,2,3,4,5,6].map(j=>{const u=j/6;return [s*(.016+.012*u+.004*smile*u),-.027-.032*u]}),u=>.0011*nf*Math.sin(Math.PI*Math.min(1,u*1.2+.05)))
   nostril[i]([[s*.0055,-.039],[s*.009,-.0405],[s*.012,-.039],[s*.0125,-.036]],.0013)
  }
  nose([[.008,-.012],[.0095,-.02],[.0105,-.027],[.0115,-.032],[.011,-.036],[.008,-.038]],u=>.001*Math.sin(Math.PI*Math.min(1,u*1.05+.1)))
  // mouth: width, corner lift, asymmetry, opening, zigzag (anger), press (strain)
  const W=(o.mouthW||.021)*(1+.18*smile-.1*shock-.08*strain+.05*angry),y0=o.mouthY??-.054
  const corner=.006*smile+(o.restSmile||0)-.005*sad-.004*angry-.003*cold-.002*frown-.002*strain
  const asym=.004*conf+.002*pain,open=sat(.6*shock+talk*(.5+.5*Math.sin(t*19))*.6+.25*pain)
  const zig=angry>.3?angry:0
  const up=[],lo=[]
  for(let j=0;j<13;j++){const u=j/12,x=-W+2*W*u,xn=x/W
   let y=y0+corner*Math.abs(xn)**2.2+asym*xn+.0015*Math.sin(Math.PI*u)*(1-smile)*.6
   if(zig)y+=zig*.0028*(j%2?1:-1)*(j===0||j===12?0:1)
   up.push([x,y]);lo.push([x,y-open*.016*(1-xn*xn)**.8-.001*open])}
  mouth(up,u=>(.0016+.0006*strain)*(1-.55*Math.abs(2*u-1)**3))
  inner(up,lo,open>.04)
  lowLip([0,1,2,3,4,5,6,7,8].map(j=>{const u=j/8,x=(-.6+1.2*u)*W;return [x,y0-.007-open*.016*(1-(x/W)**2)-.0005]}),u=>.0042*Math.sin(Math.PI*u)*(1-.5*strain))
  chinL([[-.008,y0-.019],[-.004,y0-.0205],[0,y0-.021],[.004,y0-.0205],[.008,y0-.019]],u=>.0009*Math.sin(Math.PI*u)*(1-open))
  split(fc.split?[[.007,y0-.0025],[.0082,y0-.0055],[.0093,y0-.0085],[.0097,y0-.011]]:[[0,0],[0,0],[0,0],[0,0]],fc.split?u=>.0011*(1-.5*u):0)
  if(hair?.swing)hair.swing(fc.hairSwing||0,t)
 }
 face({},0)
 return {group:g,skull,zOf,face}
}

// ---------------------------------------------------------------- hair
// Hairline points on an ellipsoid R around the skull: a = angle around y (0 = front), l = latitude.
const ell=(R,a,l,c=v(0,.006,-.008))=>v(Math.sin(a)*Math.cos(l)*R.x,Math.sin(l)*R.y,Math.cos(a)*Math.cos(l)*R.z).add(c)
// a lock that leaves the hairline and sweeps back over the head (rotating about x), lifted off the scalp
function sweptLock(g,mat,R,a,l0,beta,lift,w,taper=1,n=10){
 const pts=[];for(let k=0;k<=n;k++){const u=k/n,q=v(Math.sin(a)*Math.cos(l0),Math.sin(l0),Math.cos(a)*Math.cos(l0)).applyAxisAngle(v(1,0,0),-beta*u);q.x*=1-.18*u*taper;pts.push(q.multiply(R).multiplyScalar(1+lift*Math.sin(Math.PI*Math.min(1,u*1.15+.08))).add(v(0,.004,-.008)))}
 return lock(g,mat,pts,w)}
// Hair shell: the skull surface above a hairline, lifted by lift(x,y,z) (head space). front: hairline height at the
// forehead; side: above the ear; nape: at the back.
export function hairShell(g,skullGeo,mat,o){
 const P=skullGeo.attributes.position,N=skullGeo.attributes.normal,I=skullGeo.index.array
 const line=(x,z)=>{const a=Math.atan2(x,z),f=Math.cos(a);return (f>0?mix(o.side,o.front,f**1.5):mix(o.side,o.nape,(-f)**1.2))+(o.temple||0)*Math.exp(-(((Math.abs(a)-.55)/.2)**2))}
 const inH=i=>P.getY(i)>line(P.getX(i),P.getZ(i))-(Math.abs(P.getX(i))>.075&&P.getZ(i)>-.02&&P.getZ(i)<.035&&P.getY(i)<o.side?0:0)
 const dY=i=>P.getY(i)-line(P.getX(i),P.getZ(i)),keep=[];for(let t=0;t<I.length;t+=3)if(dY(I[t])>-.02||dY(I[t+1])>-.02||dY(I[t+2])>-.02)keep.push(I[t],I[t+1],I[t+2])
 const pos=new Float32Array(P.count*3)
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),dy=y-line(x,z),edge=sm(0,.018,dy),l=dy<0?o.lift(x,y,z)*.3+dy*1.2:o.lift(x,y,z)*(.3+.7*edge),n=v(x,y-.01,z).normalize()
  pos[i*3]=x+n.x*l;pos[i*3+1]=y+n.y*l;pos[i*3+2]=z+n.z*l}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('chart',new T.BufferAttribute(new Float32Array(P.array),3));geo.setIndex(keep);geo.computeVertexNormals()
 const m=new T.Mesh(geo,mat);g.add(m);return m}
// Hair material: cel + combed strand lines and a sheen band (anime hair highlight), in head space (vQ).
function hairMat(lit,shade,line,sheen){
 return patch(cel({lit,shade}),{strand:{value:new T.Color(line)},sheenC:{value:new T.Color(sheen)}},`{
  vec3 h=vQ; float c=atan(h.x,h.y+.07)*10.+.6*sin(h.z*55.+h.x*30.);
  float s=abs(fract(c)-.5); float wob=vn(vec2(c*.5,h.z*40.));
  col=mix(col,strand,.75*(1.-smoothstep(.04,.09,s))*smoothstep(.3,.6,wob));
  vec3 n=normalize(vN); float sh=dot(n,normalize(keyDir+vec3(0.,.4,0.)));
  float band=smoothstep(.72,.8,sh)*(1.-smoothstep(.9,.97,sh));
  col=mix(col,sheenC,band*(.55+.45*smoothstep(.2,.5,s)));
 }`)}
export function valeHair(g){
 const mat=hairMat('#3b3646','#0d0b12','#08070b','#8f93b8'),R=v(.092,.121,.108)
 hairShell(g,g.userData.skullGeo,mat,{front:.064,side:.028,nape:-.058,temple:.012,lift:(x,y,z)=>.006+.034*sm(.02,.1,y)*sm(-.05,.085,z)*(1-.5*sm(.025,.07,Math.abs(x)))+.008*sm(.0,.08,y)*sm(.02,-.08,z)})
 // swept-back volume: a few broad swoops from the front over the top
 // the loose lock over the right brow (character's right = -x): roots under the hair rim, lies on the forehead
 const pivot=new T.Group();pivot.position.set(-.012,.07,0);g.add(pivot)
 const zOf=g.userData.zOf
 for(const [dx,w,len] of [[0,.0075,1],[-.006,.0055,.8]]){
  const pts=[[.004,.012],[-.002,0],[-.01,-.014],[-.016,-.026],[-.019,-.036*len]].map(([x,y],k)=>{const X=-.012+x+dx,Y=.07+y;return v(x+dx,y,zOf(X,Y)+.004+.003*(k===0?1:0)+.0015*k)})
  lock(pivot,mat,pts,w,.32)}
 return {swing(k,t){pivot.rotation.z=.12*k+.03*Math.sin(t*2.3);pivot.rotation.x=-.05*Math.abs(k)}}
}
export function aldenHair(g){
 const mat=hairMat('#e2e5ea','#7b8393','#9aa1ae','#ffffff'),R=v(.09,.119,.105)
 hairShell(g,g.userData.skullGeo,mat,{front:.07,side:.024,nape:-.062,temple:.01,lift:(x,y,z)=>.005+.016*sm(.03,.1,y)*sm(-.04,.08,z)*(1-.4*sm(.03,.07,Math.abs(x)))})
 return null
}
// Alden's short trimmed beard and moustache: a shell lifted off the skull over the beard area.
function beard(g,skullGeo,mat,lift=.0035){
 const P=skullGeo.attributes.position,N=skullGeo.attributes.normal,I=skullGeo.index.array
 // mask: below the cheek line (high at the sideburns, low at the mouth corners), front half, with a hole for the lips
 const mask=i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i),ax=Math.abs(x),cheek=mix(-.047,-.008,sm(.03,.072,ax))
  const lips=sm(1,.6,(x/.023)**2+((y+.0585)/.0115)**2),stache=sm(.03,.024,ax)*sm(-.05,-.047,y)*sm(-.036,-.04,y)
  return Math.max(sm(-.004,.006,cheek-y)*sm(-.045,-.025,z)*(1-lips),stache)}
 const keep=[];for(let t=0;t<I.length;t+=3)if(mask(I[t])>.02||mask(I[t+1])>.02||mask(I[t+2])>.02)keep.push(I[t],I[t+1],I[t+2])
 const pos=new Float32Array(P.count*3)
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),m=mask(i),l=mix(-.006,lift,m),n=v(x,y,z).normalize();pos[i*3]=x+n.x*l;pos[i*3+1]=y+n.y*l;pos[i*3+2]=z+n.z*l}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(keep);geo.computeVertexNormals()
 const m=new T.Mesh(geo,mat);g.add(m)
 // moustache: two tapered locks from the philtrum outward
 return m
}

// ---------------------------------------------------------------- hands with per-finger curl
export function hand(g,skin,d,scale=1){
 const h=new T.Group();h.scale.setScalar(scale);g.add(h)
 surface(h,skin,7,20)([[0,.028,0,.034,.031],[0,.004,0,.035,.028],[0,-.018,.001,.042,.028],[-d*.003,-.038,0,.052,.029],[0,-.066,0,.052,.024],[0,-.083,0,.048,.021],[0,-.09,0,.04,.017]].map(([x,y,z,w,hh])=>[v(x,y,z),w,hh]))
 const fingers=Array.from({length:4},()=>surface(h,skin,8,12)),thumb=surface(h,skin,7,12)
 return (p,curl,a,turn,spin=0)=>{
  h.position.copy(p);h.rotation.set(turn,.84*d*(1-Math.abs(turn)/1.5),a,'ZXY');if(spin)h.rotateY(spin)
  const C=Array.isArray(curl)?curl:[curl,curl,curl,curl,curl]
  for(let i=0;i<4;i++){const x=(i-1.5)*.024*d,len=[.095,.104,.096,.076][i],base=-.071+.004*Math.abs(i-1)
   let y=base,z=0,xx=x,rows=[],last=0
   const c=C[i+1]
   for(const [at,r,bend] of [[0,.0125,0],[.16,.013,.46],[.41,.0112,.57],[.475,.0118,.84],[.69,.0102,1.45],[.764,.0104,1.58],[.94,.009,1.98],[1,.0045,2.04]]){
    const dl=(at-last)*len;last=at;const tilt=c*bend*(1+i*.08)
    y-=dl*Math.cos(tilt);z-=dl*Math.sin(tilt);xx+=dl*(i-1.5)*d*.13*(1-c)
    rows.push([v(xx,y,z),r,r*.9])}
   fingers[i](rows)}
  const sp=1-C[0],tc=C[0]
  // a curled thumb folds across the front of the curled fingers (a closed fist), never sticking out
  const T0=[[-.021,-.012,-.004,.018],[-.044,-.035,-.004,.019],[-.054-.01*sp,-.054,-.015,.016],[-.058-.018*sp,-.072,-.026,.0145],[-.05-.029*sp,-.09,-.03,.0125],[-.046-.034*sp,-.1,-.03,.009],[-.045-.035*sp,-.104,-.03,.004]]
  const T1=[[-.021,-.012,-.004,.018],[-.04,-.032,-.012,.019],[-.042,-.052,-.03,.016],[-.03,-.066,-.042,.0145],[-.014,-.074,-.046,.0125],[-.004,-.078,-.045,.009],[.0,-.079,-.044,.004]]
  thumb(T0.map((p,k)=>{const q=T1[k],w=tc*tc;return [v(d*mix(p[0],q[0],w),mix(p[1],q[1],w),mix(p[2],q[2],w)),p[3],p[3]]}))
 }
}

// ---------------------------------------------------------------- long coat skirt
// The skirt below the waist, rebuilt from the posed legs every frame. Two panels (left and right of the body),
// each a grid of rings x columns; the outside uses `shell`, the inside `lining`.
// Every ring hangs to gravity from the waist; at each angle the cloth is pushed out by anything of the legs above
// that ring (the support of the leg discs), so it drapes over a raised knee and stays out below it (A-line).
export function skirt(body,spine,shell,lining,o){
 const RINGS=18,COLS=26,panels=[]
 for(const side of [-1,1]){
  const n=RINGS*(COLS+1),geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(n*3),3),ch=new T.BufferAttribute(new Float32Array(n*3),3),idx=[]
  for(let j=0;j<RINGS-1;j++)for(let i=0;i<COLS;i++){const a=j*(COLS+1)+i,b=a+1,c=a+COLS+1,d=c+1;side>0?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}
  geo.setAttribute('position',pos);geo.setAttribute('chart',ch);geo.setIndex(idx)
  for(let j=0;j<RINGS;j++)for(let i=0;i<=COLS;i++)ch.setXYZ(j*(COLS+1)+i,i/COLS,side,j/(RINGS-1))
  const out=new T.Mesh(geo,shell),inn=new T.Mesh(geo,lining);out.frustumCulled=inn.frustumCulled=false;inn.userData.noInk=true
  body.add(out,inn);panels.push({side,geo,pos,out,inn})
 }
 // o.scale: the character's root scale (extras are scaled people); o.torso/o.thigh: its own build (BUILD is global)
 const sc=o.scale??1,tor=o.torso??BUILD.torso,thi=o.thigh??BUILD.thigh,W0=.226*tor*sc,D0=.172*tor*sc
 const inv=new T.Matrix4(),tmp=v(),up=v(0,1,0)
 return (proxies,t,P)=>{
  body.updateMatrixWorld(true);inv.copy(body.matrixWorld).invert()
  const W=n=>proxies.find(p=>p.name===n).p
  // leg samples (world): hip -> knee -> ankle, both legs, with radii
  const legs=[]
  for(const s of ['L','R']){const hip=v(s==='L'?-.1:.1,-.02,0).applyMatrix4(body.matrixWorld),knee=W('knee'+s),ank=W('foot'+s)
   for(let k=0;k<=12;k++){const u=k/12,p=u<.5?hip.clone().lerp(knee,u*2):knee.clone().lerp(ank,u*2-1);legs.push({p,r:mix(.118,.075,Math.min(1,u*1.6))*thi*1.02*sc,s})}}
  const top=v(0,.035,0).applyMatrix4(spine.matrixWorld)
  const fwd=v(0,0,1).applyQuaternion(spine.getWorldQuaternion(new T.Quaternion()));fwd.y=0;fwd.normalize()
  const rgt=v().crossVectors(up,fwd).normalize() // +x of the body in world (horizontal)
  const kneeL=W('kneeL'),kneeR=W('kneeR'),stride=Math.min(.6,Math.abs(kneeL.clone().sub(kneeR).dot(fwd)))
  let kf=0;for(const n of ['kneeL','kneeR'])kf=Math.max(kf,W(n).clone().sub(top).dot(fwd))
  const L=o.length*sc,floorY=P.floor??0,swing=P.coat?.swing||v(),flutter=P.coat?.flutter||0
  // per-angle radius accumulated down the rings
  for(const pn of panels){
   const s=pn.side,acc=new Float32Array(COLS+1)
   for(let j=0;j<RINGS;j++){const u=j/(RINGS-1)
    const ov=o.overlap*(1-sm(.15,.75,u)),open=(o.open+stride*.4+1.4*Math.max(0,kf-.12))*sm(.25,.9,u),vent=(o.vent+stride*.35)*sm(o.ventAt,1,u)
    const th0=-ov+open,th1=Math.PI-vent // panel spans th0..th1 measured from the front toward the side s
    const c=top.clone();c.y-=u*L
    // the ring outline: convex hull (in the body's horizontal frame) of the flared waist ellipse and every leg disc
    // above this ring that is on this panel's side of the front split
    const pts=[]
    for(let k=0;k<32;k++){const a=k/32*Math.PI*2,fl=(u*o.flare+(Math.cos(a)>0?0:u*o.flare*.4))*sc;pts.push([Math.cos(a)*(D0+fl),Math.sin(a)*(W0+fl)])}
    for(const q of legs){if(q.p.y<c.y-q.r*.6)continue;const d=tmp.copy(q.p).sub(c);const f=d.dot(fwd),g=d.dot(rgt);if(Math.atan2(g*s,f)<th0-.08&&Math.hypot(f,g)>.12*sc)continue
     const rr=q.r+.022*sc;for(let k=0;k<10;k++){const a=k/10*Math.PI*2;pts.push([f+Math.cos(a)*rr,g+Math.sin(a)*rr])}}
    const hull=convexHull(pts)
    for(let i=0;i<=COLS;i++){const a=th0+(th1-th0)*i/COLS,dir=fwd.clone().multiplyScalar(Math.cos(a)).addScaledVector(rgt,s*Math.sin(a))
     let r=rayHull(hull,Math.cos(a),s*Math.sin(a))
     if(j>0)r=Math.max(r,acc[i]*(1+.012))
     acc[i]=r
     // folds: soft vertical waves deepening to the hem; the front panel sits over the other where they overlap
     const fold=1+(.028+.02*flutter)*u*Math.sin(a*7+s*1.3+.6*Math.sin(t*1.7+a*3)*flutter)+(a<ov?.012*(s>0?1:-.3):0)
     let p=c.clone().addScaledVector(dir,r*fold)
     // hem swing (wind, motion) grows with depth; a jagged hem when torn
     p.addScaledVector(swing,u*u)
     if(o.torn&&j===RINGS-1){p.y+=o.torn*(.025+.06*hash(i*3.1+s*17))*(i%2?1:.35)}
     if(o.torn&&j===RINGS-2&&i%5===2)p.y+=o.torn*.02
     if(p.y<floorY+.012){const pool=floorY+.012-p.y;p.y=floorY+.012;p.addScaledVector(dir,pool*.35)}
     pn.pos.setXYZ(j*(COLS+1)+i,...p.applyMatrix4(inv).toArray())}}
   pn.pos.needsUpdate=true;pn.geo.computeVertexNormals();pn.geo.computeBoundingSphere()}
 }
}

// 2D convex hull (monotone chain) and the distance from the origin to its boundary along a direction
function convexHull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[]
 for(const p of P){while(lo.length>1&&cr(lo.at(-2),lo.at(-1),p)<=0)lo.pop();lo.push(p)}
 for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>1&&cr(up.at(-2),up.at(-1),p)<=0)up.pop();up.push(p)}
 return lo.slice(0,-1).concat(up.slice(0,-1))}
function rayHull(H,dx,dy){let best=0
 for(let i=0;i<H.length;i++){const [ax,ay]=H[i],[bx,by]=H[(i+1)%H.length],ex=bx-ax,ey=by-ay,den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue
  const t=(ax*ey-ay*ex)/den,w=(ax*dy-ay*dx)/den;if(t>0&&w>=-1e-6&&w<=1+1e-6)best=Math.max(best,t)}
 return best||.2}
// ---------------------------------------------------------------- torso surface helper (mirrors body.js dress rows)
const TORSO=[[-.039,.218,.163],[-.032,.222,.169],[-.018,.219,.169],[.028,.209,.158],[.14,.176,.13],[.26,.185,.132],[.39,.208,.145],[.493,.23,.151],[.524,.247,.138],[.551,.237,.123],[.574,.203,.11],[.594,.143,.094],[.604,.095,.082]]
function torsoAt(y){const k=BUILD.torso;for(let i=0;i<TORSO.length-1;i++){const [y0,w0,d0]=TORSO[i],[y1,w1,d1]=TORSO[i+1];if(y<=y1||i===TORSO.length-2){const u=sat((y-y0)/(y1-y0));return [mix(w0,w1,u)*k,mix(d0,d1,u)*k]}}}
// point on the torso surface at height y and angle a (0 = front, +x side positive), lifted by off
const onTorso=(a,y,off=0)=>{const [w,d]=torsoAt(y);return v(Math.sin(a)*(w+off),y,Math.cos(a)*(d+off))}
// a flat strip on the torso along a path of [a,y], width w, lifted off the cloth
function torsoStrip(parent,mat,path,w,off=.006){
 const n=path.length,geo=new T.BufferGeometry(),P=new Float32Array(n*2*3),idx=[]
 for(let i=0;i<n;i++){const [a,y]=path[i],p=onTorso(a,y,off),[a2,y2]=path[Math.min(n-1,i+1)],[a0,y0]=path[Math.max(0,i-1)]
  const tg=onTorso(a2,y2,off).sub(onTorso(a0,y0,off)).normalize(),nn=v(Math.sin(a),0,Math.cos(a)),side=v().crossVectors(nn,tg).normalize().multiplyScalar(w/2)
  P.set(p.clone().add(side).toArray(),i*6);P.set(p.clone().sub(side).toArray(),i*6+3)}
 for(let i=0;i<n-1;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
 geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setIndex(idx);geo.computeVertexNormals()
 const mm=mat.clone();mm.side=T.DoubleSide;const m=new T.Mesh(geo,mm);parent.add(m);return m}

// A patch on the torso between a left and a right edge per row: rows [[xL,xR,y],...] (x in metres across the front).
const torsoXY=(x,y,off)=>{const [w,d]=torsoAt(y),a=Math.asin(Math.max(-1,Math.min(1,x/(w+off))));return onTorso(a,y,off)}
function torsoPatch(parent,mat,rows,off=.008,cols=6){
 const n=rows.length,geo=new T.BufferGeometry(),P=new Float32Array(n*(cols+1)*3),idx=[]
 rows.forEach(([xl,xr,y],j)=>{for(let i=0;i<=cols;i++)P.set(torsoXY(mix(xl,xr,i/cols),y,off).toArray(),(j*(cols+1)+i)*3)})
 for(let j=0;j<n-1;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;idx.push(a,c,b,b,c,d)}
 geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setIndex(idx);geo.computeVertexNormals()
 const mm=mat.clone();mm.side=T.DoubleSide;const m=new T.Mesh(geo,mm);parent.add(m);return m}
// Shared coat torso trim: collar, lapels or plain front, buttons, pocket flaps.
function coatTorso(spine,o){
 const g=new T.Group();spine.add(g)
 // stand-up collar: an open ring around the neck, flared to the top
 const gap=o.collarGap??1.1,col=new T.Mesh(new T.CylinderGeometry(o.collarR*1.12,o.collarR,o.collarH,40,1,true,gap/2,2*Math.PI-gap),o.collarMat||o.mat)
 col.material.side=T.DoubleSide;col.position.set(0,o.collarY,-.008);col.rotation.y=Math.PI;col.scale.z=.92;g.add(col)
 if(o.lapels){
  // open V at the neck (the shirt shows), lapels folded back along both edges with a notch
  const V=u=>.074*(1-u)**1.05,yy=u=>mix(.6,.35,u)
  torsoPatch(g,o.shirtMat,Array.from({length:11},(_,k)=>{const u=k/10;return [-V(u),V(u),yy(u)]}),.0115,4)
  for(const s of [-1,1]){const rows=[]
   for(let k=0;k<=12;k++){const u=k/12,inner=V(u)+.002,w=u<.22?mix(.04,.07,u/.22):.07*(1-(u-.22)/.78)**1.2+.002,notch=u>.15&&u<.22?.022:0
    rows.push(s>0?[inner,inner+w-notch,yy(u)]:[-inner-w+notch,-inner,yy(u)])}
   torsoPatch(g,o.lapelMat||o.mat,rows,.0125,5)}}
 for(const [x,y] of o.buttons||[]){const b=new T.Mesh(new T.CylinderGeometry(.011,.011,.006,16),o.buttonMat);const a=Math.atan2(x,torsoAt(y)[1]);b.position.copy(onTorso(a,y,.008));b.rotation.x=Math.PI/2;b.rotation.z=0;b.lookAt(b.position.clone().add(v(Math.sin(a),0,Math.cos(a))));b.rotateX(Math.PI/2);g.add(b)}
 for(const s of o.pockets?[-1,1]:[]){torsoStrip(g,o.mat,[[s*.55,.06],[s*.7,.05],[s*.85,.04]],.035,.012)}
 return g
}

// ---------------------------------------------------------------- characters
// Dorian Vale's body. o.torn (0..1): the finale wear (sleeve ripped at the left shoulder, shredded hem, scorch, dust).
export function createVale(parent,o={}){
 const torn=o.torn||0
 const coat=cel({lit:'#4a4a58',shade:'#17161d'}),lining=cel({lit:'#7a2236',shade:'#2e0a14'}),shirt=cel({lit:'#2a2a31',shade:'#0b0b0e'})
 const pants=cel({lit:'#2c2c34',shade:'#0c0c10'}),skin=cel({lit:'#d7a684',shade:'#8a6250'}),boots=cel({lit:'#34323a',shade:'#0b0a0e'})
 lining.side=T.BackSide
 // wear on the coat: scorch blotches and dust toward the hem; a ripped seam at the left shoulder
 const wear=`{ float u=vQ.z; vec2 q=vec2(vQ.x*7.+vQ.y*3.,u*5.);
   float sc=smoothstep(.66,.74,vn(q*1.3+11.))*smoothstep(.45,.95,u);
   float du=smoothstep(.55,.95,vn(q*3.+4.))*smoothstep(.5,1.,u);
   col=mix(col,vec3(.05,.04,.04),torn*sc*.85);col=mix(col,col+vec3(.06,.055,.05),torn*du*.35); }`
 if(torn){patch(coat,{torn:{value:torn}},wear)}
 const sleeveCoat=coat.clone();sleeveCoat.uniforms=coat.uniforms
 let head,skirtU,hands=[]
 const H=createHero(parent,{build:{limb:1.03,torso:1.04,thigh:.98,neck:.82,cloth:.94},headY:.765,longSleeves:true,longPants:true,boots:true,number:false,
  mats:{skin:coat,shirt:coat,pants,neck:skin,limb:skin,hand:skin,shoe:boots,arm:coat,leg:pants},
  head:hg=>{head=humanHead(hg,{scale:1.2,skin:'#d7a684',skinShade:'#8a6250',iris:'#4b5a52',irisIn:'#6f8068',brow:'#151116',browW:.0062,lip:'#a8625a',
    stubble:.32,scar:true,restSmile:.0016,lidRest:.08,lowRest:.22,mouthW:.0225,browTilt:.003,
    head:{width:.078,jawW:.066,jawY:-.07,chinW:.031,nose:.017,noseLen:.037,chinZ:.006,cheek:.002},shape:{bumps:[[[0,-.108,.085],[.0035,.01,.02],-.0022]]},
    hair:valeHair});return {face:(fc,t)=>head.face(fc,t)}},
  extras:({body,spine})=>{
   // shirt at the open neck: a dark V between the lapels
      coatTorso(spine,{mat:coat,shirtMat:shirt,lapelMat:cel({lit:'#3f3f4c',shade:'#111117'}),collarGap:2.2,collarR:.086,collarH:.085,collarY:.605,lapels:true,buttonMat:cel({lit:'#2b2a30',shade:'#060607'}),
    buttons:[[-.075,.31],[.075,.31],[-.07,.21],[.07,.21],[-.065,.11],[.065,.11]],pockets:true})
   skirtU=skirt(body,spine,coat,lining,{length:.7,flare:.09,overlap:.32,open:.05,vent:.03,ventAt:.45,torn})
   if(torn){ // the ripped seam: a jagged dark gap with frayed threads at the left shoulder (character's left = +x)
    const gap=cel({lit:'#151418',shade:'#050506'}),thread=cel({lit:'#6a6a78',shade:'#2a2a33'})
    const rip=new T.Group();spine.add(rip)
    for(let k=0;k<7;k++){const a=1.25+k*.13,y=.5-.012*Math.sin(k*2.1)
     const m=new T.Mesh(new T.BoxGeometry(.012,.03+.015*hash(k),.03),k%2?gap:thread);m.position.copy(onTorso(a,y,.004));m.rotation.y=a;m.rotation.z=.4*(hash(k+3)-.5);rip.add(m)}}
  }})
 // Vale's big hands: hide the stock hands, drive our own from the same wrists
 H.root.traverse(m=>{if(m.name==='brace'||m.name==='other-hand')m.visible=false})
 {const n0=H.root.children.length;for(const d of [-1,1])hands.push(hand(H.root,skin,d,1.12));H.root.children.slice(n0).forEach(c=>finish(c))}
 const pose0=H.pose
 H.pose=(P,world)=>{
  const r=pose0(P,world),t=P.t||0
  const inv=new T.Matrix4().copy(H.root.matrixWorld).invert()
  for(const [i,s] of [[0,'L'],[1,'R']]){const pr=r.proxies.find(p=>p.name==='hand'+s),h=P['hand'+s];hands[i](pr.p.clone().applyMatrix4(inv),h.curl??.3,h.angle??(i?.08:-.08),h.turn||0,h.spin||0)}
  skirtU(r.proxies,t,P)
  return r}
 H.headParts=()=>head
 H.height=1.93
 return H
}

// Alden's half cape (user 2026-12-19): ivory, short, over the left shoulder (+x) to the waist, silver edge, fixed under
// the collar ring. A grid around the shoulder and back that hangs to gravity, sways with P.coat, and is pushed out of
// the left arm (shoulder-elbow-wrist capsules) so the arm never passes through it.
function makeHalfCape(spine,o){
 const U=14,V=12,geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(U*V*3),3),ch=new T.BufferAttribute(new Float32Array(U*V*3),3),idx=[]
 for(let j=0;j<V;j++)for(let i=0;i<U;i++)ch.setXYZ(j*U+i,i/(U-1),1,j/(V-1))
 for(let j=0;j<V-1;j++)for(let i=0;i<U-1;i++){const a=j*U+i,b=a+1,c=a+U,d=c+1;idx.push(a,b,c,b,d,c)}
 geo.setAttribute('position',pos);geo.setAttribute('chart',ch);geo.setIndex(idx)
 const mat=patch(cel({lit:'#f3ecdd',shade:'#9c96a6'}),{edge:{value:1}},`{ float e=max(max(smoothstep(.04,.015,vQ.x),smoothstep(.96,.985,vQ.x)),smoothstep(.95,.975,vQ.z)); col=mix(col,mix(vec3(.43,.46,.52),vec3(.87,.89,.92),smoothstep(-.04,.04,dot(normalize(vN),keyDir))),e*edge);}`)
 mat.side=T.DoubleSide
 const m=new T.Mesh(geo,mat);m.frustumCulled=false;spine.add(m)
 const inv=new T.Matrix4(),q=v(),segP=(p,a,b)=>{const ab=b.clone().sub(a),t=sat(p.clone().sub(a).dot(ab)/ab.lengthSq());return a.clone().addScaledVector(ab,t)}
 return (proxies,t,P,root)=>{
  spine.updateMatrixWorld(true);inv.copy(spine.matrixWorld).invert()
  const W=n=>proxies.find(p=>p.name===n).p.clone().applyMatrix4(inv)
  const sh=v(.214*BUILD.torso*.95,.51,0),el=W('elbowR'),wr=W('handR')
  const sw=(P.coat?.swing||v()).clone().transformDirection(inv).multiplyScalar((P.coat?.swing||v()).length()),fl=P.coat?.flutter||0
  for(let j=0;j<V;j++){const vv=j/(V-1)
   for(let i=0;i<U;i++){const uu=i/(U-1)
    // from the left of the collar ring over the left shoulder to the middle of the back; short at the front, to the waist at the back
    const a=mix(.95,3.08,uu),hem=mix(.34,.03,sm(0,.75,uu)),y=mix(.6,hem,vv)
    const k=sm(0,.2,vv),sw0=.25*BUILD.torso+.035,[w,d]=torsoAt(Math.max(.05,Math.min(.52,y)))
    const rx=mix(.1,Math.max(w+.03,sw0),k)+.03*sm(.2,1,vv),rz=mix(.09,d+.035,k)+.025*sm(.2,1,vv)
    const fold=1+.05*sm(.15,1,vv)*Math.sin(uu*13+.4)
    q.set(Math.sin(a)*rx*fold,y+.012*Math.sin(uu*13+.4)*vv,Math.cos(a)*rz*fold)
    // sway and flutter, more toward the hem
    q.addScaledVector(sw,vv*vv);q.x+=(.012+.03*fl)*vv*Math.sin(t*2.1+uu*5);q.z+=(.01+.03*fl)*vv*Math.sin(t*1.7+uu*4+1)
    // keep out of the left arm
    for(const [A,B] of [[sh,el],[el,wr]]){const c=segP(q,A,B),dd=q.clone().sub(c),l=dd.length(),R=.085;if(l<R)q.copy(c).addScaledVector(l>1e-5?dd.normalize():v(1,0,0),R)}
    pos.setXYZ(j*U+i,q.x,q.y,q.z)}}
  pos.needsUpdate=true;geo.computeVertexNormals()
 }
}
// Magister Cyrus Alden: ivory ceremonial coat, silver buttons, collar ring and piping, laurel-green sash with a
// silver laurel brooch, pale-grey trousers, ivory gloves and boots with silver heel plates. No cape, halo or gold.
export function createAlden(parent,o={}){
 const ivory=cel({lit:'#f3ecdd',shade:'#9c96a6'}),lining=cel({lit:'#e2dccd',shade:'#8a8494'}),silver=cel({lit:'#dfe3e8',shade:'#6d7480'})
 const green=cel({lit:'#4f8a5e',shade:'#1f3a29'}),trousers=cel({lit:'#c9cbd0',shade:'#6c6f7d'}),skin=cel({lit:'#ecc6a8',shade:'#a37766'}),glove=cel({lit:'#f6f1e6',shade:'#a39eab'})
 lining.side=T.BackSide
 // silver piping along the hem and the front edges of the skirt
 const ivorySkirt=cel({lit:'#f3ecdd',shade:'#9c96a6'})
 patch(ivorySkirt,{pipe:{value:1}},`{ if(abs(vQ.y)>.5){ float e=max(smoothstep(.975,.99,vQ.z),smoothstep(.02,.008,vQ.x)); col=mix(col,mix(vec3(.43,.46,.52),vec3(.87,.89,.92),smoothstep(-.04,.04,dot(normalize(vN),keyDir))),e*pipe);} }`)
 let head,skirtU,halfCape,hands=[]
 const H=createHero(parent,{build:{limb:1.07,torso:1.12,thigh:1.04,neck:.86,cloth:.98},headY:.75,longSleeves:true,longPants:true,number:false,
  mats:{skin:ivory,shirt:ivory,pants:trousers,neck:skin,limb:skin,hand:glove,shoe:ivory,arm:ivory,leg:trousers},rib:silver,
  head:hg=>{head=humanHead(hg,{scale:1.17,skin:'#ecc6a8',skinShade:'#a37766',iris:'#a9c4dd',irisIn:'#d2e2ee',brow:'#8e939c',browW:.0056,lip:'#b0726a',
    lines:{crow:.7,fold:.55,forehead:.25},mouthW:.02,lidRest:.12,restSmile:0,eyeY:.006,
    head:{width:.081,jawW:.07,jawY:-.07,chinW:.034,chinY:-.108,nose:.019,noseLen:.04,chinZ:.004,brow:.005,cheek:.001},shape:{bumps:[[[.055,-.035,.07],[.012,.02,.02],-.0015]]},
    hair:g=>{aldenHair(g);return null}});
   beard(head.group,head.skull.geometry,cel({lit:'#dcdfe4',shade:'#7d8592'}),.003)
   return {face:(fc,t)=>head.face(fc,t)}},
  extras:({body,spine})=>{
   coatTorso(spine,{mat:ivory,collarR:.088,collarH:.075,collarY:.6,collarMat:ivory,buttonMat:silver,
    buttons:[.53,.47,.41,.35,.29,.23,.17,.11,.05].map(y=>[0,y])})
   // silver collar ring at the throat (where the note is pinned in the finale)
   const ring=new T.Mesh(new T.TorusGeometry(.083,.0065,10,48),silver);ring.rotation.x=Math.PI/2;ring.position.set(0,.6,.0);ring.scale.set(1,.88,1);spine.add(ring)
   // laurel-green sash, right shoulder (-x) to left hip (+x), around the back
   const path=[];for(let k=0;k<=64;k++){const a=-Math.PI+2*Math.PI*k/64,y=.27-.255*Math.sin(a)*1.02+.04*Math.cos(a)*0;path.push([a,Math.max(-.02,Math.min(.54,y))])}
   torsoStrip(spine,green,path,.085,.013)
   // brooch: a silver disc with a raised laurel leaf, on the sash over the chest
   const a0=-.45,y0=.27-.255*Math.sin(a0),b=new T.Group();b.position.copy(onTorso(a0,y0,.022));b.lookAt(b.position.clone().add(v(Math.sin(a0),0,Math.cos(a0))));spine.add(b)
   const disc=new T.Mesh(new T.CylinderGeometry(.026,.026,.008,32),silver);disc.rotation.x=Math.PI/2;b.add(disc)
   const leaf=new T.Shape();leaf.moveTo(0,-.018);leaf.quadraticCurveTo(.012,0,0,.018);leaf.quadraticCurveTo(-.012,0,0,-.018)
   for(const [r,x] of [[.5,-.006],[-.5,.006],[0,0]]){const m=new T.Mesh(new T.ExtrudeGeometry(leaf,{depth:.003,bevelEnabled:false}),silver);m.position.set(x,0,.004);m.rotation.z=r;m.scale.setScalar(.8);b.add(m)}
   halfCape=makeHalfCape(spine,o)
   skirtU=skirt(body,spine,ivorySkirt,lining,{length:.74,flare:.06,overlap:.04,open:.035,vent:.02,ventAt:.55,torn:0})
  }})
 // silver heel plates on the boots
 H.root.children.filter(c=>c.isGroup&&c.name===''&&c!==H.spine&&c.children.length>=2&&c.children[0].isMesh).forEach(f=>{const p=new T.Mesh(new T.BoxGeometry(.07,.026,.035),silver);p.position.set(0,.016,-.07);f.add(p);finish(p)})
 H.root.traverse(m=>{if(m.name==='brace'||m.name==='other-hand')m.visible=false})
 {const n0=H.root.children.length;for(const d of [-1,1])hands.push(hand(H.root,glove,d,1.04));H.root.children.slice(n0).forEach(c=>finish(c))}
 const pose0=H.pose
 H.pose=(P,world)=>{
  const r=pose0(P,world),t=P.t||0
  const inv=new T.Matrix4().copy(H.root.matrixWorld).invert()
  for(const [i,s] of [[0,'L'],[1,'R']]){const pr=r.proxies.find(p=>p.name==='hand'+s),h=P['hand'+s];hands[i](pr.p.clone().applyMatrix4(inv),h.curl??.3,h.angle??(i?.08:-.08),h.turn||0,h.spin||0)}
  skirtU(r.proxies,t,P);halfCape(r.proxies,t,P,H.root)
  return r}
 H.headParts=()=>head
 H.height=1.88
 return H
}
