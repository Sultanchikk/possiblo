// The golden superhero, built as a 3D model with 2D ink drawn over it (user 2026-12-18: "3D model and 2D on top,
// not a sticker"): sculpted head with real eyes and inked features, 3D hair locks, white suit with gold trim,
// star crest, belt, boots, cape (deterministic cloth waves) and a halo. Same pose API as the hero.
import * as T from 'three'
import {createHero} from './hero.js'
import {cel} from './toon.js'
import {sculptedHead} from './sculpt.js'
import {clump} from './headwear.js'
// a hair lock along given points: flattened tube, tapering to a point
function lock(parent,mat,pts,w,flat){const c=new T.CatmullRomCurve3(pts),seg=24,geo=new T.TubeGeometry(c,seg,1,8,false),P=geo.attributes.position,F=c.computeFrenetFrames(seg,false)
 for(let j=0;j<=seg;j++){const u=j/seg,cp=c.getPointAt(u),r=w*(1-u*u)**.7+.001,nn=F.normals[j],bb=F.binormals[j]
  for(let k=0;k<=8;k++){const i=j*9+k,q=new T.Vector3(P.getX(i),P.getY(i),P.getZ(i)).sub(cp),a=q.dot(nn),b=q.dot(bb);const o=cp.clone().addScaledVector(nn,a*r*flat).addScaledVector(bb,b*r);P.setXYZ(i,o.x,o.y,o.z)}}
 geo.computeVertexNormals();const m=new T.Mesh(geo,mat);parent.add(m);return m}
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export function createGoldHero(parent,o={}){
 const suit=cel({lit:'#fbf8f1',shade:'#a9a2c8'}),gold=cel({lit:'#ffc552',shade:'#b2652a'}),skin=cel({lit:'#ffd6b3',shade:'#c48a86'})
 const hairM=cel({lit:'#ffe08a',shade:'#c98a2e'})
 let head,cape,halo,capeGeo
 const H=createHero(parent,{build:{limb:1.12,torso:1.16,thigh:1.1,neck:1.25},headY:.86,
  mats:{skin:suit,shirt:suit,pants:suit,limb:suit,hand:gold,shoe:gold,neck:skin},
  head:headG=>{
   const g=new T.Group();g.scale.setScalar(2.05);g.position.y=.02;headG.add(g)
   head=sculptedHead(g,{iris:'#2b78d6',brow:'#a8742a'})
   // hair: a cap that follows the skull plus locks that flow from the hairline over the top to the back
   const cap=new T.Mesh(new T.SphereGeometry(1,48,28,0,Math.PI*2,0,1.2),hairM);cap.scale.set(.09,.118,.103);cap.position.set(0,.006,-.008);cap.rotation.x=-.75;g.add(cap)
   const R=v(.092,.122,.104)
   const lockPts=(a,l0,beta,lift,n=9)=>{const s0=v(Math.sin(a)*Math.cos(l0),Math.sin(l0),Math.cos(a)*Math.cos(l0)),pts=[]
    for(let k=0;k<=n;k++){const u=k/n,q=s0.clone().applyAxisAngle(v(1,0,0),-beta*u);q.x*=1-.25*u;pts.push(q.multiply(R).multiplyScalar(1.02+lift*Math.sin(Math.PI*Math.min(1,u*1.3))).add(v(0,.006,-.006)))}
    return pts}
   for(let i=0;i<13;i++){const a=-1.15+i*.19;lock(g,hairM,lockPts(a,.62+.05*Math.cos(i*1.3),2.0-.3*Math.abs(a),.09+.04*(i%2)),.024,.4)}
   // front quiff: three locks lift off the forehead and fall back
   for(let i=0;i<3;i++){const p=lockPts(-.2+i*.17,.66,1.3,.38);lock(g,hairM,p,.02,.45)}
   return {face(fc,t){head.look(...(fc.look||[0,0]));head.blink(fc.blink||0)}}
  },
  extras:({body,spine})=>{
   // gold trim: collar ring, belt, star crest
   const ring=new T.Mesh(new T.TorusGeometry(.115,.016,8,40),gold);ring.rotation.x=Math.PI/2;ring.position.y=.6;spine.add(ring)
   const belt=new T.Mesh(new T.CylinderGeometry(.21,.215,.07,40,1,true),gold);belt.material.side=T.DoubleSide;belt.position.y=.0;belt.scale.z=.78;spine.add(belt)
   const shape=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.03:.075,a=i*Math.PI/5+Math.PI/2;shape[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}
   const star=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelThickness:.004,bevelSize:.003,bevelSegments:1}),gold);star.position.set(0,.42,.155);spine.add(star)
   // halo above and behind the head
   halo=new T.Group();halo.position.set(0,1.14,-.2);spine.add(halo)
   const hm=new T.Mesh(new T.TorusGeometry(.2,.012,8,64),new T.MeshBasicMaterial({color:'#ffe58a'}));hm.userData.noInk=true;halo.add(hm)
   const glow=new T.Mesh(new T.TorusGeometry(.2,.03,8,64),new T.MeshBasicMaterial({color:'#ffb43a',transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false}));glow.userData.noInk=true;halo.add(glow)
   halo.rotation.x=-.25
   // cape from the shoulders: a grid whose rows hang and wave as a pure function of time and motion
   capeGeo=new T.PlaneGeometry(1,1,12,20);cape=new T.Mesh(capeGeo,cel({lit:'#e8a23a',shade:'#8c3f2a'}));cape.material.side=T.DoubleSide;cape.frustumCulled=false;spine.add(cape)
  }})
 const pose0=H.pose
 H.pose=(P,world)=>{const r=pose0(P,world),t=P.t||0,wind=P.wind||0,pos=capeGeo.attributes.position
  for(let i=0;i<pos.count;i++){const u=(i%13)/12-.5,w=Math.floor(i/13)/20
   pos.setXYZ(i,u*(.36+.3*w),.56-1.25*w+.05*w*w*Math.sin(5*t+u*7),-.15-.12*w-(.25+.6*wind)*w*w-.035*Math.cos(9*u+3*w+t*3.2)*w)}
  pos.needsUpdate=true;capeGeo.computeVertexNormals()
  halo.rotation.z=.06*Math.sin(t*1.3);return r}
 H.headParts=()=>head
 return H
}
