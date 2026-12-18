// Identity pieces for the white hero's head (3D, cel + ink): hair clumps, headband, plaster, collar.
// All built in unit-head space (head radius 1, front +z, up +y) and parented to the scaled head group.
import * as T from 'three'
import {cel} from './toon.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
// A hair clump: a flattened tapered tube that leaves the scalp along n and bends toward `sweep`.
export function clump(parent,mat,base,n,sweep,len,w,flat=.45,seg=10){
 const pts=[];for(let i=0;i<=seg;i++){const u=i/seg;pts.push(base.clone().addScaledVector(n,len*u*(1-.35*u)).addScaledVector(sweep,len*u*u))}
 const curve=new T.CatmullRomCurve3(pts),geo=new T.TubeGeometry(curve,seg*2,1,8,false),pos=geo.attributes.position
 // taper + flatten each ring around the curve
 const frames=curve.computeFrenetFrames(seg*2,false)
 for(let j=0;j<=seg*2;j++){const u=j/(seg*2),c=curve.getPointAt(u),r=w*(1-u)**.85+.004,nrm=frames.normals[j],bin=frames.binormals[j]
  for(let k=0;k<=8;k++){const idx=j*9+k,p=v(pos.getX(idx),pos.getY(idx),pos.getZ(idx)).sub(c)
   const a=p.dot(nrm),b=p.dot(bin);const q=c.clone().addScaledVector(nrm,a*r).addScaledVector(bin,b*r*flat);pos.setXYZ(idx,q.x,q.y,q.z)}}
 geo.computeVertexNormals();const m=new T.Mesh(geo,mat);parent.add(m);return m
}
const onSphere=(lat,lon,r=.97)=>v(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)).multiplyScalar(r)
export function hair(head,style,col='#262338'){
 const mat=cel({lit:col,shade:'#0f0d1c'}),g=new T.Group();head.add(g)
 if(style==='fringe'){ // spiky fringe swept to the right, crown spikes
  for(let i=0;i<7;i++){const lon=-.75+i*.25,lat=.62+.08*Math.cos(i*1.7),b=onSphere(lat,lon),n=b.clone().normalize()
   clump(g,mat,b,n.clone().lerp(v(0,0,1),.35).normalize(),v(.35,-.55,.25),.42+.08*(i%2),.16,.5)}
  for(let i=0;i<6;i++){const lon=-2.6+i*.95,b=onSphere(.78,lon),n=b.clone().normalize()
   clump(g,mat,b,n,v(Math.sin(lon)*.3,-.1,Math.cos(lon)*.3-.2),.38,.17,.55)}
  const cap=new T.Mesh(new T.SphereGeometry(1.015,40,24,0,Math.PI*2,0,1.05),mat);g.add(cap)
 }
 if(style==='tuft'){ // three tall strands sprouting from the crown
  const b=onSphere(1.1,-.1,.95)
  ;[[-.25,.55,.18],[.05,.75,.2],[.32,.6,.16]].forEach(([x,l,w],i)=>clump(g,mat,b.clone().add(v(x*.4,0,0)),v(x,1,.12).normalize(),v(x*.9+.25,-.25,-.1),l,w,.5))
 }
 if(style==='messy'){ // short messy hair over the top and back
  for(let i=0;i<16;i++){const lat=.55+.55*((i*7)%5)/5,lon=i*.83,b=onSphere(lat,lon),n=b.clone().normalize()
   clump(g,mat,b,n,n.clone().cross(v(0,1,0)).multiplyScalar(.25).add(v(0,-.15,0)),.3+.06*(i%3),.18,.55)}
  const cap=new T.Mesh(new T.SphereGeometry(1.012,40,24,0,Math.PI*2,0,1.25),mat);cap.rotation.x=-.25;g.add(cap)
 }
 return g
}
export function headband(head,col='#c4322c'){
 const mat=cel({lit:col,shade:'#6e1828'}),g=new T.Group();head.add(g)
 // a cloth strip that hugs the skull: open cylinder slightly tilted, radius matched to the sphere at that height
 const band=new T.Mesh(new T.CylinderGeometry(.955,.985,.2,64,1,true),mat);band.material.side=T.DoubleSide;band.rotation.x=-.18;band.position.set(0,.3,.02);g.add(band)
 // knot and two tails at the back (tails animate with swing())
 const knot=new T.Mesh(new T.SphereGeometry(.09,12,10),mat);knot.position.set(-.18,.45,-.9);g.add(knot)
 const tails=[0,1].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(.16,.9,1,8),mat);m.position.set(-.2-.1*i,.12,-1.0);m.rotation.set(.2,0,.25+.3*i);g.add(m);return m})
 return {g,swing(t,amt=1){tails.forEach((m,i)=>{m.rotation.z=.25+.3*i+.15*amt*Math.sin(t*5+i);m.rotation.x=.2+.25*amt*Math.sin(t*4.1+i*1.7)})}}
}
export function plaster(head){
 const mat=cel({lit:'#f2dcc0',shade:'#b89b8a'}),g=new T.Group();head.add(g)
 const geo=new T.SphereGeometry(1.008,16,8,-.2,.42,1.05,.2),m=new T.Mesh(geo,mat);m.rotation.z=.5;m.rotation.y=.55;g.add(m)
 const geo2=geo.clone(),m2=new T.Mesh(geo2,mat);m2.rotation.z=-.5;m2.rotation.y=.55;g.add(m2)
 return g
}
// stand-up collar around the neck (attached to the spine group, not the head)
export function collar(spine,col='#c9cfdc',y=.6){
 const mat=cel({lit:col,shade:'#5b5d86'})
 const geo=new T.CylinderGeometry(.085,.11,.11,32,1,true),m=new T.Mesh(geo,mat);m.position.y=y+.04;spine.add(m)
 m.material.side=T.DoubleSide;return m
}
// Hood lying on the shoulders/back of the head (hoodie), attached to the spine group.
export function hood(spine,col='#6c4bb5',up=false){
 const mat=cel({lit:col,shade:'#2d1f5e'}),g=new T.Group();spine.add(g)
 // a thick shell: back half of an ellipsoid around the neck/head base, opening to the front
 const geo=new T.SphereGeometry(1,40,24,Math.PI,Math.PI,0,Math.PI*.62),m=new T.Mesh(geo,mat);m.material.side=T.DoubleSide
 if(up){m.scale.set(.31,.36,.32);m.position.set(0,.93,-.02);m.rotation.x=-.25}else{m.scale.set(.25,.2,.2);m.position.set(0,.6,-.09);m.rotation.x=-1.1}
 g.add(m)
 // drawstrings: out of a metal eyelet at the neckline, they drape over the chest and hang with a slight
 // outward splay, ending in a capped tip (smooth spline, not straight sticks)
 const cord=cel({lit:'#f0ecf6',shade:'#8e86b8'}),tip=cel({lit:'#d9d4e6',shade:'#6d6690'}),eye=cel({lit:'#b8b2cc',shade:'#3a3352'})
 for(const d of [-1,1]){
  const pts=[[.052,.618,.112],[.056,.6,.138],[.062,.565,.152],[.068,.5,.16],[.075,.43,.162],[.082,.36,.16],[.088,.31,.157]].map(([x,y,z])=>new T.Vector3(d*x+(d<0?.004:0),y,z))
  const c=new T.CatmullRomCurve3(pts,false,'centripetal'),s=new T.Mesh(new T.TubeGeometry(c,24,.0085,8,false),cord);g.add(s)
  const e=new T.Mesh(new T.TorusGeometry(.014,.005,6,16),eye);e.position.copy(pts[0]).add(new T.Vector3(0,-.004,.006));e.rotation.x=-.5;g.add(e)
  const end=pts[pts.length-1],dir=c.getTangent(1),a=new T.Mesh(new T.CylinderGeometry(.011,.01,.032,8),tip)
  a.position.copy(end).addScaledVector(dir,.012);a.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().negate());g.add(a)
 }
 return g
}
// Long scarf: wraps the neck, two tails flow behind (swing(t,wind)).
export function scarf(spine,col='#d8342c'){
 const mat=cel({lit:col,shade:'#6e1426'}),g=new T.Group();spine.add(g)
 const wrap=new T.Mesh(new T.TorusGeometry(.12,.05,10,32),mat);wrap.rotation.x=Math.PI/2+.12;wrap.position.y=.66;wrap.scale.set(1,1.15,1);g.add(wrap)
 const geo=new T.PlaneGeometry(.13,1.1,1,16),tail=new T.Mesh(geo,mat);tail.material.side=T.DoubleSide;tail.frustumCulled=false;g.add(tail)
 const P=geo.attributes.position,base=[];for(let i=0;i<P.count;i++)base.push([P.getX(i),P.getY(i)])
 return {g,swing(t,wind=.4){for(let i=0;i<P.count;i++){const [x,y]=base[i],w=(.55-y)/1.1
  P.setXYZ(i,x+.09+.05*Math.sin(t*3+w*4)*w,.66-w*(.95-.5*wind)+.04*w*w*Math.sin(t*4.3),-.13-w*(.25+.6*wind)*w-.06*w*Math.sin(t*5+w*6))}
  P.needsUpdate=true;geo.computeVertexNormals()}}
}
// Knit beanie with a folded brim (on the unit head group).
export function beanie(head,col='#2f7a6b'){
 const mat=cel({lit:col,shade:'#123a35'}),g=new T.Group();head.add(g)
 const cap=new T.Mesh(new T.SphereGeometry(1.04,40,24,0,Math.PI*2,0,1.15),mat);cap.rotation.x=-.12;g.add(cap)
 const brim=new T.Mesh(new T.CylinderGeometry(.97,1.0,.22,48,1,true),mat);brim.material.side=T.DoubleSide;brim.position.y=.38;brim.rotation.x=-.12;g.add(brim)
 return g
}
