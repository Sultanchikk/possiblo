// Sky (shared set part): a real sky instead of a painted card.
// - dome: a vertex-coloured half sphere (zenith -> mid -> horizon gradient, a warm city glow or a sun glow by azimuth),
//   it follows the camera so it never clips at the far plane;
// - clouds: real 3D cloud volumes (clusters of ellipsoid puffs merged into one mesh each), cel lit by the key
//   direction (lit tops, shaded bellies), hazed toward the horizon colour with distance, drifting slowly;
// - night extras: stars (points) and a moon with a halo for a clear night;
// - storm extras: 3D branched lightning bolts deep in the cloud deck, with the cloud bellies lit by the flash.
// sky(parent, {preset, seed, rMin, rMax, count, sunDir, drift, bolts}) -> {root, dome, clouds, flash, update(t, cam)}
// presets: 'night_storm', 'night_clear', 'day_overcast', 'day', 'dawn'.  All animation is a pure function of t.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {rng,v} from '../core.js'

export const SKY_PRESETS={
 night_storm:{ground:'#12151f',top:'#04060d',mid:'#11172a',hor:'#33364c',glow:'#ff9d4a',glowK:.28,glowAll:true,lit:'#414a68',shade:'#161b2c',edge:'#5a6488',count:85,base:66,over:true,thick:1,bolts:true,sun:[-.3,.8,-.5],stars:0},
 night_clear:{ground:'#0d1120',top:'#02040b',mid:'#0b1224',hor:'#222b46',glow:'#ff9d4a',glowK:.16,glowAll:true,lit:'#3a4466',shade:'#121828',edge:'#7a86b0',count:14,base:90,thick:.55,bolts:false,sun:[.4,.5,-.75],stars:700,moon:true},
 day_overcast:{ground:'#878c93',top:'#8796ad',mid:'#b4bfcd',hor:'#dfe4ea',glow:'#ffffff',glowK:.12,glowAll:false,lit:'#f2f4f7',shade:'#a3adbd',edge:'#ffffff',count:30,base:85,over:true,thick:.9,bolts:false,sun:[.45,.75,.45],stars:0},
 day:{ground:'#8a8e95',top:'#4f83c8',mid:'#8db4e0',hor:'#d4e4f2',glow:'#fff4dc',glowK:.3,glowAll:false,lit:'#ffffff',shade:'#b2c2d8',edge:'#ffffff',count:18,base:95,thick:.8,bolts:false,sun:[.45,.75,.45],stars:0,sunDisc:'#fffaf0'},
 dawn:{ground:'#5e5262',top:'#4e5f88',mid:'#cf9fa0',hor:'#ffd0a0',glow:'#ffb070',glowK:.55,glowAll:false,lit:'#ffc49c',shade:'#7c6f92',edge:'#ffe0c0',count:20,base:80,thick:.6,bolts:false,sun:[0,.12,1],stars:0,sunDisc:'#fff0d6'},
}
const sstep=(a,b,x)=>{const k=Math.min(1,Math.max(0,(x-a)/(b-a)));return k*k*(3-2*k)}

export function sky(parent,opts={}){
 const P={...SKY_PRESETS[opts.preset||'night_storm'],...(opts.colors||{})}
 const o={seed:1,rMin:150,rMax:310,count:P.count,drift:.0016,bolts:P.bolts,ground:true,groundY:-.04,...opts}
 const R=rng(o.seed*31+7),root=new T.Group();root.name='sky';parent.add(root)
 const sun=new T.Vector3(...(o.sunDir||P.sun)).normalize()
 const gnd=new T.Color(P.ground),top=new T.Color(P.top),mid=new T.Color(P.mid),hor=new T.Color(P.hor),glow=new T.Color(P.glow),tmp=new T.Color()
 // ---- dome ----
 const domeG=new T.SphereGeometry(360,64,24,0,Math.PI*2,0,Math.PI*.64)
 {const p=domeG.attributes.position,c=new Float32Array(p.count*3),d=new T.Vector3()
  for(let i=0;i<p.count;i++){d.fromBufferAttribute(p,i).normalize();const e=Math.max(-.2,d.y)
   if(e<0)tmp.copy(gnd).lerp(hor,sstep(-.1,0,e));else if(e<.18)tmp.copy(hor).lerp(mid,sstep(0,.18,e));else tmp.copy(mid).lerp(top,sstep(.18,.8,e))
   const az=P.glowAll?1:Math.pow(Math.max(0,(d.x*sun.x+d.z*sun.z)/(Math.hypot(sun.x,sun.z)||1)),3)
   tmp.lerp(glow,P.glowK*az*(1-sstep(0,.35,e))*sstep(-.05,0,e))
   c[i*3]=tmp.r;c[i*3+1]=tmp.g;c[i*3+2]=tmp.b}
  domeG.setAttribute('color',new T.BufferAttribute(c,3))}
 const domeM=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false})
 const dome=new T.Mesh(domeG,domeM);dome.renderOrder=-10;dome.frustumCulled=false;root.add(dome)
 // ---- the city ground beyond the set: a wide ring that hazes into the horizon (so far buildings stand on something) ----
 if(o.ground){const gg=new T.RingGeometry(30,345,96,8);gg.rotateX(-Math.PI/2);const p=gg.attributes.position,c=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){const r=Math.hypot(p.getX(i),p.getZ(i));tmp.copy(gnd).lerp(hor,sstep(90,340,r)*.85);c[i*3]=tmp.r;c[i*3+1]=tmp.g;c[i*3+2]=tmp.b}
  gg.setAttribute('color',new T.BufferAttribute(c,3));const gm=new T.Mesh(gg,new T.MeshBasicMaterial({vertexColors:true,fog:false}));gm.position.y=o.groundY;gm.renderOrder=-9;root.add(gm)}
 // ---- stars + moon (clear night) ----
 const domeKids=new T.Group();dome.add(domeKids)
 if(P.stars){const n=P.stars,sp=new Float32Array(n*3),sc=new Float32Array(n*3)
  for(let i=0;i<n;i++){const a=R()*Math.PI*2,y=.12+Math.pow(R(),.7)*.88,r=Math.sqrt(1-y*y),k=.35+R()*.65
   sp.set([Math.cos(a)*r*340,y*340,Math.sin(a)*r*340],i*3);sc.set([k*.9,k*.93,k],i*3)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));sg.setAttribute('color',new T.BufferAttribute(sc,3))
  domeKids.add(new T.Points(sg,new T.PointsMaterial({size:1.6,sizeAttenuation:false,vertexColors:true,fog:false,depthWrite:false})))}
 if(P.moon){const mp=sun.clone().multiplyScalar(330)
  const moon=new T.Mesh(new T.SphereGeometry(6,32,16),new T.MeshBasicMaterial({color:'#f3eee0',fog:false}));moon.position.copy(mp);domeKids.add(moon)
  // maria: darker patches sunk into the disc
  for(let i=0;i<5;i++){const m=new T.Mesh(new T.CircleGeometry(.8+R()*1.4,20),new T.MeshBasicMaterial({color:'#c9c3b4',fog:false}));m.position.copy(mp).add(v((R()-.5)*7,(R()-.5)*7,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,0,1),sun.clone().negate()))).addScaledVector(sun,-6.05);m.lookAt(0,0,0);domeKids.add(m)}
  for(const [s,a] of [[14,.14],[26,.06]]){const h=new T.Mesh(new T.CircleGeometry(s,40),new T.MeshBasicMaterial({color:'#a8b8e0',transparent:true,opacity:a,fog:false,depthWrite:false,blending:T.AdditiveBlending}));h.position.copy(mp).addScaledVector(sun,2);h.lookAt(0,0,0);domeKids.add(h)}}
 if(P.sunDisc){const sp=sun.clone().multiplyScalar(330),sd=new T.Mesh(new T.CircleGeometry(7,40),new T.MeshBasicMaterial({color:new T.Color(P.sunDisc).multiplyScalar(1.4),fog:false,toneMapped:false}));sd.position.copy(sp);sd.lookAt(0,0,0);domeKids.add(sd)
  for(const [s,a] of [[16,.25],[40,.1]]){const h=new T.Mesh(new T.CircleGeometry(s,48),new T.MeshBasicMaterial({color:P.glow,transparent:true,opacity:a,fog:false,depthWrite:false,blending:T.AdditiveBlending}));h.position.copy(sp).addScaledVector(sun,1+s*.01);h.lookAt(0,0,0);domeKids.add(h)}}
 // ---- clouds: 3D puff clusters ----
 const lit=new T.Color(P.lit),shade=new T.Color(P.shade),edge=new T.Color(P.edge)
 const clouds=new T.Group();root.add(clouds)
 const puffBase=new T.IcosahedronGeometry(1,3)
 const cloudM=new T.MeshBasicMaterial({vertexColors:true,fog:false})
 const cloudList=[]
 for(let ci=0;ci<o.count;ci++){
  const a=R()*Math.PI*2,r0=P.over?o.rMin*.2:o.rMin,dist=r0+Math.sqrt(R())*(o.rMax-r0),cx=Math.cos(a)*dist,cz=Math.sin(a)*dist
  const cy=P.base+R()*45*P.thick+dist*.08,len=(30+R()*55)*(.7+P.thick*.5),dep=len*(.35+R()*.3),hgt=(7+R()*12)*P.thick+4
  const yaw=R()*Math.PI,parts=[],np=7+Math.floor(R()*9*P.thick+2)
  for(let k=0;k<np;k++){const g=puffBase.clone(),u=(R()-.5),w=(R()-.5),rr=(.18+R()*.22)*len*(1-Math.abs(u)*.9)
   const sy=rr*(.45+R()*.3)*(hgt/18)
   g.scale(rr,Math.max(3,sy),rr*(.6+R()*.4));g.translate(u*len,Math.max(0,sy*(.4+R()*.4))*(1-Math.abs(u)),w*dep);parts.push(g)}
  const cg=mergeGeometries(parts);parts.forEach(g=>g.dispose())
  cg.rotateY(yaw);cg.translate(cx,cy,cz);cg.computeVertexNormals()
  // colour: two-tone cel from the key + flat dark belly + silver lining at the grazing edge + haze by distance
  const p=cg.attributes.position,n=cg.attributes.normal,col=new Float32Array(p.count*3),d=new T.Vector3(),nn=new T.Vector3()
  const haze=sstep(o.rMin*.8,o.rMax*1.1,dist)*.55
  for(let i=0;i<p.count;i++){nn.fromBufferAttribute(n,i);d.fromBufferAttribute(p,i)
   const ndl=nn.dot(sun),belly=sstep(cy+hgt*.15,cy-hgt*.1,d.y)
   tmp.copy(shade).lerp(lit,sstep(-.05,.12,ndl))
   const view=Math.abs(nn.dot(d.normalize())),rim=sstep(.25,.05,view)*sstep(-.2,.3,ndl)
   tmp.lerp(edge,rim*.5).lerp(shade,belly*.5).lerp(hor,haze)
   col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b}
  cg.setAttribute('color',new T.BufferAttribute(col,3))
  const m=new T.Mesh(cg,cloudM);m.castShadow=false;m.receiveShadow=false;m.frustumCulled=false;clouds.add(m);cloudList.push({m,a,dist,cy})}
 // ---- lightning: branched 3D bolts inside the deck, a flash that lights the bellies ----
 const bolts=[],boltM=new T.MeshBasicMaterial({color:'#efe8ff',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false})
 if(o.bolts){for(let b=0;b<3;b++){const a=-2.2+b*1.5+R()*.6,dist=o.rMax*.92,x0=Math.cos(a)*dist,z0=Math.sin(a)*dist
   const segs=[],walk=(p,dir,len,w,depth)=>{let q=p.clone();for(let s=0;s<len;s++){const nq=q.clone().add(v((R()-.5)*7,-6-R()*7,(R()-.5)*7));segs.push(new T.TubeGeometry(new T.LineCurve3(q,nq),1,w,4,false))
     if(depth<2&&R()<.22)walk(nq,dir,Math.floor(len*.4),w*.55,depth+1);q=nq;if(q.y<6)break}}
   walk(v(x0,P.base+20,z0),0,14,.55,0)
   const g=mergeGeometries(segs);segs.forEach(s=>s.dispose());const bm=new T.Mesh(g,boltM.clone());bm.frustumCulled=false;root.add(bm);bolts.push({m:bm,ph:b*3.1+R()})}}
 const base=cloudM.color.clone(),api={root,dome,clouds,cloudList,flash:0}
 api.update=(t,cam)=>{
  if(cam)dome.position.set(cam.position.x,cam.position.y-6,cam.position.z)
  clouds.rotation.y=t*o.drift
  let f=0
  for(const b of bolts){const lt=(t+b.ph)%9.5,on=lt<.08||(lt>.16&&lt<.22)?1:0;b.m.material.opacity=on*.95;f=Math.max(f,on*(lt<.08?1:.7))}
  api.flash=f;cloudM.color.copy(base).multiplyScalar(1+f*.9);domeM.color.setScalar(1+f*.45)}
 api.update(0)
 return api
}
