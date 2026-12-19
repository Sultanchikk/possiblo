// Real props for every set (user 2026-12-19: nothing simplified). Each builder returns {root, update(t,...)} or a mesh group.
//  drone(parent,{seed,body})        quad drone: body shell, four arms, motors, spinning props (blades + blur disc), gimbal camera, red REC LED, nav lights
//  helicopter(parent,{seed,color})  fuselage (lathe), cockpit glass, tail boom, fin, tail rotor, main rotor (4 blades), skids, nav lights
//  tree(parent,{seed,height})       trunk and branches (tubes), leaf clusters (cel clumps), sways in update(t)
//  pigeons(parent,{count,spots,seed}) instanced pigeons: body, head, tail, two wings that flap when flying; update(t,{scatter})
//  cat(parent,{seed})               body, four legs, tail chain, head with ears and glowing eyes; update(t,{look})
//  binBag(parent,{seed,size})       knotted plastic bag (deformed lathe + knot), glossy rim
//  bottle(parent,{color})           lathe glass bottle with a neck, label and a cap
//  phone(parent,{screen})           rounded phone: body, screen with a call UI (canvas), camera bump; setScreen(fn)
//  note(parent,{text})              folded paper scrap with creases, rain stains and handwriting; unfold(k)
// Y up, metres.
import * as T from 'three'
import {toon,paint} from './toon.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const lathe=(pts,seg=24)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),seg)
const mesh=(g,geo,m,p,r)=>{const x=new T.Mesh(geo,m);if(p)x.position.copy(p);if(r)x.rotation.set(...r);x.castShadow=true;x.receiveShadow=true;g.add(x);return x}

export function drone(parent,o={}){
 const g=new T.Group();parent.add(g);const shell=toon({color:o.body||'#2a2d36',rim:.5,rimColor:'#cfe4ff'}),dark=toon({color:'#121318'}),grey=toon({color:'#8a909c',rim:.4})
 mesh(g,new T.SphereGeometry(.2,20,12).scale(1.2,.45,1.6),shell)
 mesh(g,new T.BoxGeometry(.18,.05,.3),grey,v(0,.07,0))
 const props=[]
 for(const[a,s]of[[.785,1],[2.356,-1],[3.927,1],[5.498,-1]]){const dx=Math.cos(a),dz=Math.sin(a)
  mesh(g,new T.CylinderGeometry(.018,.022,.42,8).rotateZ(Math.PI/2),shell,v(dx*.2,0,dz*.2),[0,-a,0])
  const mp=v(dx*.4,.0,dz*.4);mesh(g,new T.CylinderGeometry(.04,.045,.07,12),dark,mp.clone().add(v(0,.03,0)))
  const p=new T.Group();p.position.copy(mp).add(v(0,.075,0));g.add(p)
  for(let b=0;b<2;b++){const bl=new T.Mesh(new T.BoxGeometry(.3,.004,.03),dark);bl.rotation.y=b*Math.PI;bl.position.x=0;p.add(bl)}
  const blur=new T.Mesh(new T.CircleGeometry(.16,20).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#9aa4b8',transparent:true,opacity:.22,depthWrite:false}));p.add(blur)
  props.push({p,s});mesh(g,new T.BoxGeometry(.02,.1,.02),grey,mp.clone().add(v(0,-.06,0)))}
 const gim=new T.Group();gim.position.set(0,-.1,.18);g.add(gim);mesh(gim,new T.BoxGeometry(.06,.06,.06),dark);const cam=mesh(gim,new T.SphereGeometry(.05,14,10),dark,v(0,-.04,.02))
 mesh(gim,new T.CircleGeometry(.025,14),toon({color:'#3a5a8a',rim:.8,rimColor:'#ffffff'}),v(0,-.04,.071))
 const rec=mesh(g,new T.SphereGeometry(.014,8,6),emit('#ff2010',2.4),v(.05,-.02,.31)),navG=mesh(g,new T.SphereGeometry(.012,6,4),emit('#30ff80',2),v(.38,.02,.38)),navR=mesh(g,new T.SphereGeometry(.012,6,4),emit('#ff3020',2),v(-.38,.02,.38))
 return {root:g,red:rec,update(t){for(const q of props)q.p.rotation.y=q.s*t*60;rec.visible=(t*1.2)%1<.6;navG.visible=navR.visible=(t*2)%1<.15;gim.rotation.x=.25+.08*Math.sin(t*.7)}}
}
export function helicopter(parent,o={}){
 const g=new T.Group();parent.add(g);const body=toon({color:o.color||'#2a3a5a',rim:.5,rimColor:'#ffd9b0'}),dark=toon({color:'#16171c'}),glass=toon({color:'#3a5a7a',rim:.7,rimColor:'#ffffff'})
 const f=mesh(g,lathe([[0,-1.6],[.55,-1.3],[.95,-.6],[1.05,.2],[.9,.9],[.5,1.5],[0,1.7]]),body);f.rotation.z=Math.PI/2;f.scale.set(1,1,.85)
 mesh(g,new T.SphereGeometry(.85,16,10,0,Math.PI*2,0,Math.PI/2.2).scale(1.1,.9,.8),glass,v(1.1,.25,0),[0,0,-.6])
 mesh(g,new T.CylinderGeometry(.12,.28,3.6,10).rotateZ(Math.PI/2),body,v(-3.2,.35,0))
 mesh(g,new T.BoxGeometry(.6,1.1,.08),body,v(-4.9,.9,0),[0,0,-.3]);mesh(g,new T.BoxGeometry(.9,.06,.7),body,v(-4.6,.4,0))
 const tr=new T.Group();tr.position.set(-4.95,.95,.12);g.add(tr);for(let b=0;b<2;b++){const bl=new T.Mesh(new T.BoxGeometry(.05,.9,.02),dark);bl.rotation.z=b*Math.PI/2;tr.add(bl)}
 mesh(g,new T.CylinderGeometry(.15,.2,.4,10),dark,v(0,1.05,0))
 const mr=new T.Group();mr.position.set(0,1.28,0);g.add(mr);for(let b=0;b<4;b++){const bl=new T.Mesh(new T.BoxGeometry(5.2,.04,.22),dark);bl.position.x=2.6;const a=new T.Group();a.rotation.y=b*Math.PI/2;a.add(bl);mr.add(a)}
 const blur=new T.Mesh(new T.CircleGeometry(5.3,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#8a93a6',transparent:true,opacity:.12,depthWrite:false}));blur.position.y=1.29;g.add(blur)
 for(const z of[-.7,.7]){mesh(g,new T.CylinderGeometry(.05,.05,2.6,8).rotateZ(Math.PI/2),dark,v(.1,-1.05,z));for(const x of[-.6,.7])mesh(g,new T.CylinderGeometry(.04,.04,.55,6),dark,v(x,-.8,z*.85),[z>0?-.3:.3,0,0])}
 const beacon=mesh(g,new T.SphereGeometry(.09,8,6),emit('#ff3020',2.2),v(-.4,-.85,0)),strobe=mesh(g,new T.SphereGeometry(.07,8,6),emit('#ffffff',2.5),v(-4.9,1.5,0))
 return {root:g,update(t){mr.rotation.y=t*28;tr.rotation.z=t*60;beacon.visible=(t*1.3)%1<.3;strobe.visible=(t*.9)%1<.06}}
}
export function tree(parent,o={}){
 const R=rng((o.seed??1)*311+7),H=o.height??6,g=new T.Group();parent.add(g)
 const bark=toon({color:'#4a3a2e',rim:.2}),leafCols=['#5a7a40','#6a8a48','#4a6a38'],clumps=[]
 const trunk=new T.CatmullRomCurve3([v(0,0,0),v(.05,H*.3,.02),v(-.04,H*.55,.05),v(.02,H*.62,0)]);mesh(g,new T.TubeGeometry(trunk,12,.16,8,false),bark)
 const ends=[]
 for(let i=0;i<7;i++){const a=i/7*6.283+R(),y=H*(.42+.2*R()),len=H*(.22+.15*R()),p0=v(0,y,0),p1=v(Math.cos(a)*len*.6,y+len*.5,Math.sin(a)*len*.6),p2=v(Math.cos(a)*len,y+len*.8,Math.sin(a)*len)
  mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3([p0,p1,p2]),8,.05+.03*R(),6,false),bark);ends.push(p2)}
 ends.push(v(0,H*.8,0))
 for(const e of ends)for(let k=0;k<3;k++){const c=mesh(g,new T.IcosahedronGeometry(.55+.45*R(),1),toon({color:leafCols[(R()*3)|0],rim:.35,rimColor:'#e8f0c0'}),e.clone().add(v((R()-.5)*.9,(R()-.3)*.6,(R()-.5)*.9)));c.scale.set(1,.8,1);clumps.push({c,ph:R()*6,base:c.position.clone()})}
 return {root:g,update(t){for(const q of clumps){q.c.position.copy(q.base).add(v(.05*Math.sin(t*1.3+q.ph),0,.04*Math.cos(t*1.1+q.ph)))}g.rotation.z=.01*Math.sin(t*.8+(o.seed??0))}}
}
export function pigeons(parent,o={}){
 const R=rng((o.seed??1)*97+5),N=o.count??20,spots=o.spots||[v()],root=new T.Group();parent.add(root)
 const grey=toon({color:'#7a7c88',rim:.5,rimColor:'#ffffff'}),dark=toon({color:'#4a4c58'}),neck=toon({color:'#5a7a7a',rim:.6,rimColor:'#c0ffe8'})
 const mk=(geo,m)=>{const im=new T.InstancedMesh(geo,m,N);im.castShadow=true;im.frustumCulled=false;root.add(im);return im}
 const body=mk(new T.SphereGeometry(.09,10,8).scale(1,.85,1.5),grey),head=mk(new T.SphereGeometry(.045,8,6),neck),tail=mk(new T.BoxGeometry(.08,.015,.12),dark)
 const wl=mk(new T.BoxGeometry(.16,.01,.09).translate(.08,0,0),dark),wr=mk(new T.BoxGeometry(.16,.01,.09).translate(-.08,0,0),dark)
 const B=Array.from({length:N},()=>{const s=spots[(R()*spots.length)|0];return {p:s.clone().add(v((R()-.5)*3,0,(R()-.5)*2)),ph:R()*20,yaw:R()*6.28,dir:R()*6.28}})
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),S=v(1,1,1),P=v(),off=v()
 return {root,update(t,st={}){const sc=st.scatter??((t*.083)%1>.82?1:0)
  B.forEach((b,i)=>{const fly=Math.min(1,Math.max(0,(sc-(b.ph%1)*.3)/.4)),hop=Math.abs(Math.sin(t*5+b.ph))*.03*(1-fly),peck=Math.max(0,Math.sin(t*3+b.ph))*(1-fly)
   const fx=fly*(3*Math.sin(b.dir)+1.2*Math.sin(t*2+b.ph)),fy=fly*(2.5+1.5*Math.sin(b.ph))+.08+hop,fz=fly*(3*Math.cos(b.dir))
   P.copy(b.p).add(v(fx,fy,fz));const yaw=b.yaw+t*.2*(1-fly)+fly*b.dir;E.set(-.2*fly,yaw,0);Q.setFromEuler(E)
   M.compose(P,Q,S);body.setMatrixAt(i,M)
   off.set(0,.06-.05*peck,.11+.03*peck).applyQuaternion(Q);M.compose(P.clone().add(off),Q,S);head.setMatrixAt(i,M)
   off.set(0,.02,-.14).applyQuaternion(Q);M.compose(P.clone().add(off),Q,S);tail.setMatrixAt(i,M)
   const flap=fly>0?Math.sin(t*24+b.ph)*.9:.0,fold=fly>0?0:-1.35
   for(const[im,s]of[[wl,1],[wr,-1]]){off.set(s*.05,.04,0).applyQuaternion(Q);E.set(0,yaw,s*(flap+fold*.0)+(fly>0?0:s*.1));Q.setFromEuler(E);const sx=fly>0?1:.45;M.compose(P.clone().add(off),Q,S.set(sx,1,1));im.setMatrixAt(i,M);S.set(1,1,1);E.set(-.2*fly,yaw,0);Q.setFromEuler(E)}})
  for(const im of[body,head,tail,wl,wr])im.instanceMatrix.needsUpdate=true}}
}
export function cat(parent,o={}){
 const g=new T.Group();parent.add(g);const fur=toon({color:o.color||'#16161c',rim:.7,rimColor:'#ffcf96'})
 const body=mesh(g,new T.CapsuleGeometry(.09,.22,6,12).rotateX(Math.PI/2),fur,v(0,.2,0))
 for(const[x,z]of[[-.05,.12],[.05,.12],[-.05,-.12],[.05,-.12]])mesh(g,new T.CapsuleGeometry(.022,.14,3,6),fur,v(x,.08,z))
 const head=new T.Group();head.position.set(0,.3,.2);g.add(head);mesh(head,new T.SphereGeometry(.075,14,10).scale(1.1,1,1),fur)
 for(const s of[-1,1]){mesh(head,new T.ConeGeometry(.03,.06,4),fur,v(s*.045,.07,-.005),[0,0,s*-.2]);const e=mesh(head,new T.SphereGeometry(.013,8,6).scale(1,.6,.5),emit('#e8d060',1.8),v(s*.03,.01,.068))
  mesh(head,new T.BoxGeometry(.002,.012,.002),new T.MeshBasicMaterial({color:'#000'}),v(s*.03,.01,.075))}
 const tail=[];let par=g,base=v(0,.22,-.2)
 for(let k=0;k<6;k++){const s=new T.Group();s.position.copy(k?v(0,.05,0):base);par.add(s);mesh(s,new T.CylinderGeometry(.016-.0015*k,.018-.0015*k,.055,6),fur,v(0,.027,0));tail.push(s);par=s}
 return {root:g,update(t,st={}){body.scale.y=1+.03*Math.sin(t*2.6);head.rotation.y=(st.look??0)*.9+.2*Math.sin(t*.6);head.rotation.x=.08*Math.sin(t*.4)
  tail.forEach((s,k)=>{s.rotation.x=(k?-.18:-.9)+.12*Math.sin(t*1.6-k*.5);s.rotation.z=.2*Math.sin(t*1.1-k*.6)})}}
}
export function binBag(parent,o={}){
 const R=rng((o.seed??1)*53+9),sz=o.size??.4,g=new T.Group();parent.add(g)
 const m=toon({color:o.color||'#101218',rim:.6,rimColor:'#9fb4d8'})
 const geo=lathe([[0,0],[sz*.8,sz*.1],[sz*.95,sz*.5],[sz*.75,sz*.95],[sz*.25,sz*1.2],[sz*.12,sz*1.28],[0,sz*1.3]],18),P=geo.attributes.position
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(z,x),k=1+.12*Math.sin(a*3+R()*0+y*9)+.05*Math.sin(a*7+y*13);P.setXYZ(i,x*k,y*(1+.04*Math.sin(a*5)),z*k)}
 geo.computeVertexNormals();mesh(g,geo,m)
 for(const s of[-1,1])mesh(g,new T.TorusGeometry(sz*.12,sz*.04,6,10),m,v(s*sz*.06,sz*1.36,0),[Math.PI/2,s*.6,0])
 g.rotation.y=R()*6;g.rotation.z=(R()-.5)*.2;return g
}
export function bottle(parent,o={}){
 const g=new T.Group();parent.add(g);const gl=new T.MeshToonMaterial({color:o.color||'#3f7a5a',transparent:true,opacity:.72})
 mesh(g,lathe([[0,0],[.036,.002],[.04,.02],[.04,.15],[.034,.18],[.015,.215],[.013,.26],[.015,.265],[0,.268]],20),gl)
 const lt=paint(128,64,o.seed??3,(c,w,h)=>{c.fillStyle='#e9e2cf';c.fillRect(0,0,w,h);c.fillStyle='#7a2a2a';c.fillRect(0,h*.35,w,h*.3)},{repeat:false})
 mesh(g,new T.CylinderGeometry(.0405,.0405,.06,20,1,true),toon({map:lt,side:T.DoubleSide}),v(0,.09,0))
 mesh(g,new T.CylinderGeometry(.016,.016,.012,12),toon({color:'#b9a27a',rim:.4}),v(0,.268,0))
 return g
}
export function phone(parent,o={}){
 const g=new T.Group();parent.add(g)
 const shape=new T.Shape(),w=.072,h=.15,r=.01;shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2)
 const bg=new T.ExtrudeGeometry(shape,{depth:.006,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:2});bg.translate(0,0,-.003);mesh(g,bg,toon({color:'#22242c',rim:.6,rimColor:'#cfe4ff'}))
 const c=document.createElement('canvas');c.width=144;c.height=300;const x=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace
 const draw=o.screen||((x,w,h,t)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1d2a42');gr.addColorStop(1,'#0e1424');x.fillStyle=gr;x.fillRect(0,0,w,h)
  x.fillStyle='#e8eefa';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('Emergency',w/2,70);x.font='16px sans-serif';x.fillText('calling…',w/2,96)
  const m=Math.floor((t||0)/60),s=Math.floor((t||0)%60);x.font='bold 20px monospace';x.fillText(`${m}:${String(s).padStart(2,'0')}`,w/2,130)
  x.fillStyle='#e8453a';x.beginPath();x.arc(w/2,h-50,22,0,7);x.fill();x.fillStyle='#fff';x.fillRect(w/2-10,h-53,20,6)})
 const scr=mesh(g,new T.PlaneGeometry(w-.006,h-.008),new T.MeshBasicMaterial({map:tx,toneMapped:false}),v(0,0,.0052));let last=null
 mesh(g,new T.BoxGeometry(.022,.022,.004),toon({color:'#1a1a20'}),v(-.018,.05,-.006))
 return {root:g,screen:scr,setScreen(t){const k=Math.floor((t||0)*2)/2;if(k===last)return;last=k;draw(x,c.width,c.height,t);tx.needsUpdate=true}}
}
export function note(parent,o={}){
 const g=new T.Group();parent.add(g);const W=.12,H=.09
 const c=document.createElement('canvas');c.width=480;c.height=360;const x=c.getContext('2d')
 x.fillStyle='#ece4cf';x.fillRect(0,0,480,360);for(let i=0;i<12;i++){x.fillStyle=`rgba(120,100,70,${.05+.08*Math.random()*0+.06})`;x.beginPath();x.ellipse(40+i*37%440,30+(i*71)%300,30+i%3*14,18,0,0,7);x.fill()}
 x.strokeStyle='rgba(90,80,70,.35)';x.lineWidth=2;x.beginPath();x.moveTo(240,0);x.lineTo(240,360);x.moveTo(0,180);x.lineTo(480,180);x.stroke()
 x.fillStyle='#1a1a3a';x.font='italic 30px serif';const lines=(o.text||'CYRUS ALDEN KILLED ME.|EVERYTHING ON HIM IS IN|MY BASE UNDER THE DAM.|ONLY THIS HAND OPENS IT NOW.|— D.V.').split('|')
 lines.forEach((l,i)=>{x.save();x.translate(28,58+i*62);x.rotate(-.02+.012*i);x.fillText(l,0,0);x.restore()})
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const m=toon({map:tx,side:T.DoubleSide})
 const halves=[-1,1].map(s=>{const p=new T.Group();g.add(p);const geo=new T.PlaneGeometry(W/2,H,4,4);geo.translate(s*W/4,0,0);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,s<0?uv.getX(i)*.5:.5+uv.getX(i)*.5)
  const q=new T.Mesh(geo,m);q.castShadow=true;p.add(q);return p})
 const api={root:g,unfold(k){halves[0].rotation.y=(1-k)*Math.PI*.95;halves[1].rotation.y=0}};api.unfold(o.open??0);return api
}
