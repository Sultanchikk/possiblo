// Vehicles for every set (original designs, no brands): sedan, hatch, suv, taxi, van, news_van, bus.
// Cars are built from a real side profile (bonnet, windscreen rake, roof, boot, wheel arches cut into the sill)
// extruded across the width with rounded bevels, plus dark glass with a sky reflection band, pillars, door seams,
// handles, mirrors, a grille, bumpers, headlights and tail lights that glow, blank number plates, wipers, wheels
// (tyre, five-spoke rim, hub) and black arch liners. The bus is built hollow: through its windows you see the seats,
// the poles and the driver's cab.
//  vehicle(parent, kind, {color, seed, livery, lights}) -> {root, kind, L, W, H, wheels, setLights(k), roll(dist), size}
//  Every mesh is a direct child of root, positioned at its own centre, and no mesh crosses x = 0 (the cars are
//  built as a back half and a front half), so a scene can split a car in two (vb_c01a cuts the plaza cars) by
//  the sign of mesh.position.x. splitHalves(car) does it: -> [backGroup, frontGroup].
// Y up, metres; length along +x (front at +x), width along z, wheels on the ground at y = 0.
import * as T from 'three'
import {toon,paint} from './toon.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
// clip a polygon [[x,y]..] to the half plane side*(p[axis]-at) >= 0 (axis 0 = x, 1 = y)
function clip(poly,axis,at,side){const out=[],inside=p=>side*(p[axis]-at)>=-1e-6
 for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ia=inside(a),ib=inside(b)
  if(ia)out.push(a);if(ia!==ib){const t=(a[axis]-at)/(a[axis]-b[axis]),q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];q[axis]=at;out.push(q)}}
 return out}
const clipX=(poly,side)=>clip(poly,0,0,side)
const DIMS={
 sedan:{L:4.6,W:1.82,wb:2.75,r:.33,sill:.3,belt:.92,roof:1.42,nose:.68,tail:.86,ws:[.42,.12],rs:[-.2,-.36],front:.5,rear:.5},
 hatch:{L:4.05,W:1.76,wb:2.55,r:.31,sill:.29,belt:.9,roof:1.46,nose:.66,tail:.92,ws:[.4,.14],rs:[-.34,-.49],front:.48,rear:.49},
 suv:{L:4.7,W:1.92,wb:2.8,r:.37,sill:.42,belt:1.1,roof:1.72,nose:.86,tail:1.08,ws:[.4,.16],rs:[-.36,-.48],front:.5,rear:.49},
 taxi:{L:4.6,W:1.82,wb:2.75,r:.33,sill:.3,belt:.92,roof:1.42,nose:.68,tail:.86,ws:[.42,.12],rs:[-.2,-.36],front:.5,rear:.5},
 van:{L:5.1,W:1.95,wb:3.2,r:.36,sill:.36,belt:1.05,roof:2.15,nose:.95,tail:2.0,ws:[.43,.3],rs:[-.49,-.5],front:.5,rear:.5},
 news_van:{L:5.4,W:2.0,wb:3.35,r:.37,sill:.38,belt:1.08,roof:2.3,nose:.98,tail:2.15,ws:[.43,.31],rs:[-.49,-.5],front:.5,rear:.5},
}
// side profile of the body, with the wheel arches cut into the sill line
function profile(d){const{L,wb,r,sill,belt,roof,nose,tail,ws,rs}=d,X=k=>k*L,ax=[wb/2,-wb/2],ar=r+.06,pts=[]
 const arch=(cx,dir)=>{for(let i=0;i<=12;i++){const a=dir>0?Math.PI*i/12:Math.PI*(1-i/12);pts.push([cx+Math.cos(a)*ar*(dir>0?-1:1)*-1,sill-.02+Math.sin(a)*ar*.92])}}
 pts.push([-L/2+.08,sill+.02]);for(let i=0;i<=12;i++){const a=Math.PI*(1-i/12);pts.push([ax[1]+Math.cos(a)*ar,sill-.06+Math.sin(a)*ar*.95])}
 for(let i=0;i<=12;i++){const a=Math.PI*(1-i/12);pts.push([ax[0]+Math.cos(a)*ar,sill-.06+Math.sin(a)*ar*.95])}
 pts.push([L/2-.06,sill+.02],[L/2,sill+.18],[L/2,nose-.06],[L/2-.12,nose],[X(ws[0]),belt+.02],[X(ws[1]),roof],[X(rs[0]),roof],[X(rs[1]),Math.max(belt+.06,tail)],[-L/2+.02,tail],[-L/2,tail-.1],[-L/2,sill+.2])
 return pts}
function glassSide(d,front){const{L,belt,roof,ws,rs}=d,X=k=>k*L,t=.06   // the side window band, split by the B-pillar at x = 0 for halves
 const top=roof-t,bot=belt+.06,poly=[[X(ws[0])-.08,bot],[X(ws[1])-.04,top],[X(rs[0])+.04,top],[X(rs[1])+.1,bot]]
 return clipX(poly,front?1:-1).map(([x,y])=>[x+(front?.05:-.05)*(x===0?1:0),y])}
const shapeOf=pts=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s}
export function vehicle(parent,kind='sedan',o={}){
 if(kind==='bus')return bus(parent,o)
 const d=DIMS[kind]||DIMS.sedan,R=rng((o.seed??7)*131+3),root=new T.Group();root.name='vehicle.'+kind;parent.add(root)
 const col=o.color||(kind==='taxi'?'#e6b422':['#7a2c2c','#2b3f6b','#c9b99a','#1c1e24','#a85a2a','#3d4a5a','#efe9dc','#5c2f4a'][(R()*8)|0])
 const paintM=toon({color:col,rim:.32,rimColor:'#dfe8f6'}),dark=toon({color:'#16171c',rim:.2}),trim=toon({color:'#2a2c33',rim:.3})
 const chrome=toon({color:'#c9ced6',rim:.6,rimColor:'#ffffff'}),tyre=toon({color:'#141418',rim:.15}),rimM=toon({color:'#9aa0aa',rim:.5,rimColor:'#ffffff'})
 const glassT=paint(256,128,(o.seed??7)+50,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#2c3a52');gr.addColorStop(.45,'#1a2232');gr.addColorStop(.5,'#6a7c9a');gr.addColorStop(.56,'#1a2232');gr.addColorStop(1,'#10141e');g.fillStyle=gr;g.fillRect(0,0,w,h)},{repeat:false})
 const glass=toon({map:glassT,rim:.6,rimColor:'#cfe4ff'})
 const head=emit('#fff2d0',1.5),tail=emit('#ff2a1a',1.3),amber=emit('#ffa020',1.2),meshes=[]
 const add=(geo,m,p,rot)=>{geo.computeBoundingBox();const c=geo.boundingBox.getCenter(v());geo.translate(-c.x,-c.y,-c.z);const x=new T.Mesh(geo,m);x.position.copy(p).add(c);if(rot)x.rotation.set(...rot);x.castShadow=true;x.receiveShadow=true;root.add(x);meshes.push(x);return x}
 const put=(geo,m,p,rot)=>{const x=new T.Mesh(geo,m);x.position.copy(p);if(rot)x.rotation.set(...rot);x.castShadow=true;x.receiveShadow=true;root.add(x);meshes.push(x);return x}
 const{L,W,wb,r,belt,roof,nose,tail:tailH,ws,rs,sill}=d,X=k=>k*L,P=profile(d),bev=.06
 // body: lower body (full width) and the greenhouse above the belt line (narrower: tumblehome), each in two halves, rounded
 const WU=W*.84,body=(poly,w,b)=>{const g=new T.ExtrudeGeometry(shapeOf(poly),{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:8});g.translate(0,0,-(w-2*b)/2);return g}
 for(const s of[-1,1]){add(body(clip(clipX(P,s),1,belt+.02,-1),W,.1),paintM,v());add(body(clip(clipX(P,s),1,belt-.04,1),WU,.07),paintM,v())}
 // glass: windscreen, rear screen, side bands (each side, each half), with pillars in the paint colour
 const wsA=v(X(ws[0])-.02,belt+.04,0),wsB=v(X(ws[1])+.02,roof-.03,0),wsLen=wsA.distanceTo(wsB),wsAng=Math.atan2(wsB.y-wsA.y,wsB.x-wsA.x)
 put(new T.BoxGeometry(wsLen,.02,WU-.12),glass,wsA.clone().lerp(wsB,.5).add(v(.012,.012,0)),[0,0,wsAng])
 const rsA=v(X(rs[1])-.02,Math.max(belt+.06,tailH)+.02,0),rsB=v(X(rs[0])-.02,roof-.03,0),rsLen=rsA.distanceTo(rsB),rsAng=Math.atan2(rsB.y-rsA.y,rsB.x-rsA.x)
 put(new T.BoxGeometry(rsLen,.02,WU-.14),glass,rsA.clone().lerp(rsB,.5).add(v(-.012,.012,0)),[0,0,rsAng])
 for(const front of[false,true])for(const z of[-1,1]){const g=new T.ExtrudeGeometry(shapeOf(glassSide(d,front)),{depth:.01,bevelEnabled:false});g.translate(0,0,z*(WU/2+.004)-(z<0?.01:0));add(g,glass,v())}
 for(const s of[-1,1])put(new T.BoxGeometry(.07,roof-belt-.1,WU+.016),paintM,v(s*.035,(roof+belt)/2,0))   // B-pillars (split at x = 0)
 // door seams, handles, mirrors, roof edge trim
 for(const z of[-1,1]){for(const x of[X(ws[0])-.05,X(rs[1])+.12])put(new T.BoxGeometry(.012,belt-sill-.02,.006),trim,v(x,(belt+sill)/2+.02,z*(W/2+.1+.012)))
  for(const s of[-1,1])put(new T.BoxGeometry(.012,belt-sill-.02,.006),trim,v(s*.04,(belt+sill)/2+.02,z*(W/2+.1+.012)))
  for(const x of[.42,-.55])put(new T.BoxGeometry(.14,.025,.02),chrome,v(x,belt-.1,z*(W/2+.1+.018)))
  put(new T.BoxGeometry(.18,.1,.08),paintM,v(X(ws[0])-.08,belt+.08,z*(W/2+.1+.07)));put(new T.BoxGeometry(.14,.08,.012),glass,v(X(ws[0])-.08,belt+.08,z*(W/2+.1+.11)))
  }
 // sill trims, one per half and side (nothing crosses x = 0)
 for(const z of[-1,1])for(const s of[-1,1])put(new T.BoxGeometry(L/2-.2,.03,.02),trim,v(s*(L/4-.05),sill+.08,z*(W/2+.1+.012)))
 // front: grille, bumper, headlights, indicators, plate; rear: tail lights, bumper, plate (on the bevelled skin: +E)
 const E=.1
 put(new T.BoxGeometry(.06,.14,W*.5),dark,v(L/2+E+.01,nose-.22,0));for(let i=0;i<4;i++)put(new T.BoxGeometry(.065,.012,W*.48),chrome,v(L/2+E+.012,nose-.28+i*.04,0))
 put(new T.BoxGeometry(.14,.16,W-.04),trim,v(L/2+E-.02,sill+.12,0))
 const heads=[],tails=[]
 for(const z of[-1,1]){heads.push(put(new T.BoxGeometry(.06,.1,.3),head,v(L/2+E+.005,nose-.13,z*(W/2-.26))));put(new T.BoxGeometry(.062,.04,.1),amber,v(L/2+E+.006,nose-.21,z*(W/2-.14)))
  tails.push(put(new T.BoxGeometry(.06,.11,.34),tail,v(-L/2-E-.005,tailH-.12,z*(W/2-.24))))}
 put(new T.BoxGeometry(.14,.16,W-.04),trim,v(-L/2-E+.02,sill+.12,0))
 const plate=toon({color:'#e9e6dc'});put(new T.BoxGeometry(.02,.11,.46),plate,v(L/2+E+.08,sill+.13,0));put(new T.BoxGeometry(.02,.11,.46),plate,v(-L/2-E-.03,sill+.26,0))
 // wipers
 for(const z of[-.35,.25])put(new T.BoxGeometry(.5,.012,.012),dark,wsA.clone().add(v(-.05,.04,z)),[0,.5,wsAng*.2])
 // wheels: tyre, rim with five spokes, hub; black arch liners behind
 const wheels=[]
 for(const x of[wb/2,-wb/2])for(const z of[-1,1]){const cz=z*(W/2-.13)
  put(new T.CylinderGeometry(r+.05,r+.05,.3,20,1,true,0,Math.PI),dark,v(x,sill-.06,cz),[Math.PI/2,0,0]).material=dark
  // each wheel part is a direct child of root centred on the axle (rolls about its own centre; halves split cleanly)
  const at=v(x,r,cz),ty=put(new T.TorusGeometry(r-.06,.085,10,24),tyre,at.clone())
  const disc=put(new T.CylinderGeometry(r-.11,r-.11,.05,20).rotateX(Math.PI/2),rimM,at.clone().add(v(0,0,z*.04)))
  const sp=mergeGeometries(Array.from({length:5},(_,k)=>new T.BoxGeometry(.04,r-.12,.02).translate(0,(r-.12)/2,0).rotateZ(k*Math.PI*2/5)))
  const spokes=put(sp,dark,at.clone().add(v(0,0,z*.07))),hub=put(new T.CylinderGeometry(.045,.045,.06,10).rotateX(Math.PI/2),chrome,at.clone().add(v(0,0,z*.08)))
  wheels.push({parts:[ty,disc,spokes,hub],r})}
 // kind extras
 if(kind==='taxi'){const sg=paint(128,48,(o.seed??7)+60,(g,w,h)=>{g.fillStyle='#f4ecd0';g.fillRect(0,0,w,h);g.fillStyle='#1a1a20';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('TAXI',w/2,36)},{repeat:false})
  for(const s of[-1,1])put(new T.BoxGeometry(.22,.16,.36),new T.MeshBasicMaterial({map:sg,toneMapped:false}),v(s*.12,roof+.08,0))
  for(const z of[-1,1])for(const s of[-1,1])put(new T.BoxGeometry(L/2-.4,.05,.012),toon({color:'#1a1a20'}),v(s*(L/4-.1),belt-.25,z*(W/2+.1+.014)))}
 if(kind==='suv'){for(const z of[-1,1])for(const s of[-1,1])put(new T.BoxGeometry(L*.28,.03,.04),chrome,v(s*L*.15,roof+.03,z*(W/2-.15)))}
 if(kind==='van'||kind==='news_van'){for(const z of[-1,1])put(new T.BoxGeometry(.02,belt-sill-.05,.01),trim,v(-L*.12,(belt+sill)/2,z*(W/2+.1+.014)))
  if(o.livery){const lt=paint(512,128,(o.seed??7)+70,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#1d2a52';g.fillRect(0,h*.55,w,h*.22);g.fillStyle='#c8141e';g.fillRect(0,h*.79,w,h*.07);g.fillStyle='#1d2a52';g.font='900 52px sans-serif';g.fillText(o.livery,24,h*.42)},{repeat:false})
   for(const z of[-1,1])for(const s of[-1,1]){const m=put(new T.PlaneGeometry(L/2-.35,.62),new T.MeshBasicMaterial({map:lt,transparent:true}),v(s*(L/4-.08)-.25,belt+.55,z*(W/2+.012)),[0,z>0?0:Math.PI,0]);lt.repeat.set(.5,1);m.material.map=lt.clone();m.material.map.offset.x=s<0?0:.5;m.material.map.repeat.set(.5,1);m.material.map.needsUpdate=true}}}
 let lit=o.lights??.6
 const api={root,kind,L,W,H:roof,wheels,size:v(L,roof,W),
  setLights(k){lit=k;for(const h of heads)h.material.color.set('#fff2d0').multiplyScalar(.3+1.4*k);for(const t of tails)t.material.color.set('#ff2a1a').multiplyScalar(.35+1.1*k)},
  roll(dist){for(const w of wheels)for(const m of w.parts)m.rotation.z=-dist/w.r}}
 heads.forEach(h=>h.material=h.material.clone());tails.forEach(t=>t.material=t.material.clone());api.setLights(lit)
 return api
}
// city bus: hollow, seats, poles and the driver's cab visible through the windows; a destination board
function bus(parent,o={}){
 const root=new T.Group();root.name='vehicle.bus';parent.add(root);const L=11.8,W=2.5,Hh=3.1,r=.5
 const col=o.color||'#c9a23a',paintM=toon({color:col,rim:.45,rimColor:'#f2f6ff'}),dark=toon({color:'#16171c'}),trim=toon({color:'#2a2c33',rim:.3})
 const glass=new T.MeshToonMaterial({color:'#9fb8d8',transparent:true,opacity:.28,depthWrite:false}),seat=toon({color:'#2a4a7a',rim:.2}),pole=toon({color:'#d9a23a',rim:.4})
 const put=(geo,m,p,rot)=>{const x=new T.Mesh(geo,m);x.position.copy(p);if(rot)x.rotation.set(...rot);x.castShadow=m!==glass;x.receiveShadow=true;root.add(x);return x}
 for(const s of[-1,1]){const hx=s*L/4
  put(new T.BoxGeometry(L/2,.12,W),dark,v(hx,.6,0));put(new T.BoxGeometry(L/2,.22,W),paintM,v(hx,Hh-.11,0))                     // floor, roof
  for(const z of[-1,1]){put(new T.BoxGeometry(L/2,.95,.06),paintM,v(hx,1.0,z*W/2));put(new T.BoxGeometry(L/2,.18,.06),paintM,v(hx,2.75,z*W/2))   // lower skirt, upper band
   put(new T.BoxGeometry(L/2-.04,1.2,.02),glass,v(hx,2.08,z*(W/2-.01)))
   for(let i=0;i<4;i++)put(new T.BoxGeometry(.1,1.25,.08),paintM,v(s*(.3+i*1.45),2.08,z*W/2))}
  put(new T.BoxGeometry(.08,2.6,W),s>0?glass:paintM,v(s*(L/2-.04),1.85,0))
  for(let i=0;i<4;i++)for(const z of[-1,1]){const x=s*(.9+i*1.3);put(new T.BoxGeometry(.45,.45,.45),seat,v(x,.95,z*.72));put(new T.BoxGeometry(.08,.6,.45),seat,v(x-.2,1.35,z*.72))}
  for(let i=0;i<3;i++)put(new T.CylinderGeometry(.025,.025,2.3,8),pole,v(s*(1.6+i*1.4),1.8,.28))
  for(const z of[-1,1])put(new T.TorusGeometry(.56,.08,8,20,Math.PI),dark,v(s*(L/2-2.2),.6,z*(W/2+.01)))}
 put(new T.BoxGeometry(.6,.5,.5),dark,v(L/2-.8,1.1,-.6));put(new T.TorusGeometry(.2,.025,6,16),dark,v(L/2-.55,1.55,-.6),[0,0,1.2])   // cab, wheel
 const dt=paint(256,48,(o.seed??7)+80,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#ffb020';g.font='bold 32px monospace';g.fillText('12  CENTRAL',14,34)},{repeat:false})
 put(new T.BoxGeometry(.05,.28,1.6),new T.MeshBasicMaterial({map:dt,toneMapped:false}),v(L/2+.02,2.78,0))
 const heads=[],tails=[]
 for(const z of[-1,1]){heads.push(put(new T.BoxGeometry(.05,.16,.32),emit('#fff2d0',1.5),v(L/2+.03,.9,z*.9)));tails.push(put(new T.BoxGeometry(.05,.3,.18),emit('#ff2a1a',1.3),v(-L/2-.03,1.2,z*1.05)))}
 const wheels=[]
 for(const x of[L/2-2.2,-L/2+2.6])for(const z of[-1,1]){const w=new T.Group();w.position.set(x,r,z*(W/2-.2));root.add(w)
  const ty=new T.Mesh(new T.TorusGeometry(r-.1,.12,10,24),toon({color:'#141418'}));w.add(ty);const disc=new T.Mesh(new T.CylinderGeometry(r-.18,r-.18,.05,18),toon({color:'#9aa0aa',rim:.4}));disc.rotation.x=Math.PI/2;disc.position.z=z*.05;w.add(disc);wheels.push(w)}
 const api={root,kind:'bus',L,W,H:Hh,wheels,size:v(L,Hh,W),
  setLights(k){for(const h of heads)h.material.color.set('#fff2d0').multiplyScalar(.3+1.4*k);for(const t of tails)t.material.color.set('#ff2a1a').multiplyScalar(.35+1.1*k)},
  roll(dist){for(const w of wheels)w.rotation.z=-dist/r}}
 return api
}
// split a car into its back and front halves (fresh groups with clones of the meshes, same local placement)
export function splitHalves(car,parent){return [-1,1].map(s=>{const g=new T.Group();(parent||car.root.parent).add(g)
 for(const m of car.root.children){if(Math.sign(m.position.x||1e-3)===s){const c=m.clone();g.add(c)}}return g})}
