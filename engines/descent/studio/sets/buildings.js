// Buildings with real facade depth for every city set (user 2026-12-19: nothing simplified).
//  building(parent, world, {min:Vector3, max:Vector3, faces:['+z','-x',...], seed, style, floorH, bayW, shops, lit,
//           night, mode:'near'|'far', crown, id}) -> {root, solid, windows, update(t)}
//  near mode: per facade, recessed windows (a dark reveal, a frame, a sill, a lintel), lit interiors behind the glass
//   (warm or cool, blinds at varied heights, some with a person silhouette; a few switch on/off over time), floor
//   ledges, pilasters between bays, a cornice and a parapet; ground floor = shop fronts (glass, mullions, a door,
//   an awning, a sign board, a lit interior with shelves and people) when shops is set; the rooftop gets HVAC units,
//   a water tank on legs, an antenna with a blinking light.
//  far mode: the massing with setbacks and a crown, window rows as instanced lit/dark panes, roof lights.
//  Styles: 'brick' | 'stone' | 'concrete' | 'glass'. All windows are instanced (one draw call per part type).
// Y up, metres. The solid (the whole block) is registered in the World as a wall.
import * as T from 'three'
import {toon,paint,TEX,blotch,speckle,edge} from './toon.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
const STYLE={
 brick:{wall:'#6a4a40',trim:'#cfc6b4',frame:'#2a2c32',tex:'brick'},stone:{wall:'#b9ad98',trim:'#e2d9c6',frame:'#3a3a40',tex:'stone'},
 concrete:{wall:'#7a8090',trim:'#a8aeb8',frame:'#2a2e38',tex:'concrete'},glass:{wall:'#3a4a5e',trim:'#8a98aa',frame:'#1e242e',tex:'glass'},
}
const texCache={}
function wallTex(kind,seed){const k=kind+seed;if(texCache[k])return texCache[k]
 const t=kind==='brick'?paint(512,512,seed,(g,w,h,r)=>{g.fillStyle='#3a2a28';g.fillRect(0,0,w,h);for(let y=0,row=0;y<h;y+=16,row++)for(let x=-(row%2)*20;x<w;x+=40){const c=new T.Color('#8a5a4a').offsetHSL((r()-.5)*.03,(r()-.5)*.1,(r()-.5)*.1);g.fillStyle='#'+c.getHexString();g.fillRect(x+1,y+1,38,14)}blotch(g,w,h,r,20,'#140c0c',.2,30,120)})
  :kind==='stone'?paint(512,512,seed,(g,w,h,r)=>{g.fillStyle='#9a8e7a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=-(y/64%2)*64;x<w;x+=128){const c=new T.Color('#c9bda8').offsetHSL(0,0,(r()-.5)*.06);g.fillStyle='#'+c.getHexString();g.fillRect(x+2,y+2,124,60)}blotch(g,w,h,r,18,'#3a342a',.15,30,140)})
  :kind==='glass'?paint(256,256,seed,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#5a6e88');gr.addColorStop(.5,'#2e3a4e');gr.addColorStop(1,'#4a5a72');g.fillStyle=gr;g.fillRect(0,0,w,h)})
  :TEX.concrete(seed,'#7a8090',1)
 t.wrapS=t.wrapT=T.RepeatWrapping;texCache[k]=t;return t}
function interiorTex(seed){const k='int'+seed;if(texCache[k])return texCache[k]
 const t=paint(512,256,seed,(g,w,h,r)=>{for(let i=0;i<4;i++){const x=i*128,warm=r()<.7;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,warm?'#ffe0a8':'#cfe4ff');gr.addColorStop(1,warm?'#a8683a':'#5a7aa8');g.fillStyle=gr;g.fillRect(x,0,128,h)
  g.fillStyle='rgba(30,20,20,.55)';g.fillRect(x+10,h*.62,60,h*.38);g.fillRect(x+78,h*.5,40,h*.5)   // furniture
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x+64,14,8,0,7);g.fill()                   // ceiling lamp
  if(r()<.4){g.fillStyle='#1a1418';g.beginPath();g.ellipse(x+40+r()*50,h*.42,10,13,0,0,7);g.fill();g.fillRect(x+28+r()*50,h*.5,26,h*.4)}}},{repeat:false})
 texCache[k]=t;return t}
function shopTex(seed,name){const k='shop'+seed+name;if(texCache[k])return texCache[k]
 const t=paint(512,256,seed,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fff0d0');gr.addColorStop(1,'#b08a60');g.fillStyle=gr;g.fillRect(0,0,w,h)
  for(let s=0;s<3;s++){g.fillStyle='#5a4030';g.fillRect(20,50+s*60,w-40,6);for(let i=0;i<14;i++){g.fillStyle=['#c45a3a','#2f6ea0','#d9a23a','#3d6b6b','#7a2a2a','#efe8da'][(r()*6)|0];g.fillRect(26+i*33,20+s*60,22,30)}}
  g.fillStyle='#4a3020';g.fillRect(w*.6,h*.62,w*.35,h*.38)
  for(let i=0;i<3;i++){const x=60+r()*(w-120);g.fillStyle='#22181a';g.beginPath();g.ellipse(x,h*.55,14,18,0,0,7);g.fill();g.fillRect(x-16,h*.63,32,h*.37)}},{repeat:false})
 texCache[k]=t;return t}
const SHOPS=['BAKERY','FLOWERS','BOOKS','PHARMACY','DINER','TAILOR','KEYS','MARKET','PHONES','CAFE','SHOES','DELI','BARBER','PRINT']
export function building(parent,world,o={}){
 const R=rng((o.seed??1)*7919+11),st=STYLE[o.style||'brick'],mn=o.min,mx=o.max,size=v().subVectors(mx,mn),root=new T.Group();parent.add(root)
 const fH=o.floorH??3.2,bayW=o.bayW??3,faces=o.faces||['+z'],far=o.mode==='far',night=o.night??true,shops=!!o.shops,lit=o.lit??(night?.32:.1)
 const wallM=toon({map:wallTex(st.tex,(o.seed??1)%5),rim:far?0:.08}),trimM=toon({color:st.trim,rim:.15}),frameM=toon({color:st.frame,rim:.3,rimColor:'#cfe4ff'})
 const revealM=toon({color:'#14161e'})
 // massing: the block (and a setback storey and a crown for tall ones)
 const block=new T.Mesh(new T.BoxGeometry(size.x,size.y,size.z),wallM);block.position.copy(mn).add(size.clone().multiplyScalar(.5));block.castShadow=block.receiveShadow=true;root.add(block)
 const bt=wallM.map;bt.repeat.set(Math.max(1,size.x/6),Math.max(1,size.y/6))
 const solid=world?world.addBox(o.id||'bldg'+(o.seed??1),block.position.clone(),size.clone(),{kind:'wall'}):null
 const top=mx.y,cx=(mn.x+mx.x)/2,cz=(mn.z+mx.z)/2
 if(o.crown||size.y>40){const sb=new T.Mesh(new T.BoxGeometry(size.x*.7,fH*2,size.z*.7),wallM);sb.position.set(cx,top+fH,cz);sb.castShadow=true;root.add(sb)
  if(size.y>60){const cr=new T.Mesh(new T.CylinderGeometry(.2,Math.min(size.x,size.z)*.18,8,6),trimM);cr.position.set(cx,top+2*fH+4,cz);root.add(cr)}}
 // facade frames: per face, u along the facade, the outward normal n
 const FACE={'+z':{n:v(0,0,1),u:v(1,0,0),len:size.x,at:mx.z,c:cx},'-z':{n:v(0,0,-1),u:v(-1,0,0),len:size.x,at:mn.z,c:cx},'+x':{n:v(1,0,0),u:v(0,0,-1),len:size.z,at:mx.x,c:cz},'-x':{n:v(-1,0,0),u:v(0,0,1),len:size.z,at:mn.x,c:cz}}
 const parts={reveal:[],pane:[],frameV:[],frameH:[],sill:[],ledge:[],pil:[]},paneCol=[],winRec=[]
 const placeAt=(F,uOff,y,out)=>{const p=v();if(F.n.z){p.set(F.c+F.u.x*uOff,y,F.at)}else{p.set(F.at,y,F.c+F.u.z*uOff)};return p}
 const yawOf=F=>Math.atan2(F.n.x,F.n.z)
 const y0=mn.y+(o.base??(shops?4.5:0)),floors=Math.max(1,Math.floor((mx.y-y0)/fH))   // y0 is absolute: the facade starts at the block's own foot
 for(const fk of faces){const F=FACE[fk],nb=Math.max(1,Math.floor(F.len/bayW)),bw=F.len/nb,yaw=yawOf(F)
  for(let f=0;f<floors;f++)for(let b=0;b<nb;b++){const u=-F.len/2+(b+.5)*bw,y=y0+f*fH+fH*.5+.1,p=placeAt(F,u,y),ww=bw*(far?.46:.58),wh=fH*(far?.48:.56)
   const on=R()<lit,warm=R()<.72,blind=R()
   winRec.push({p,yaw,ww,wh,on,warm,blind,ph:R()*60,flick:R()<.08,n:F.n.clone()})
   if(!far){parts.sill.push({p:p.clone().addScaledVector(F.n,.12).setY(y-wh/2-.14),s:v(ww+.34,.08,.26),yaw});parts.ledge.length<0}}
  // floor ledges and pilasters (near only)
  if(!far){for(let f=1;f<=floors;f++){const y=y0+f*fH-.05,p=placeAt(F,0,y);parts.ledge.push({p:p.clone().addScaledVector(F.n,.07),s:v(F.len+.1,.14,.16),yaw})}
   for(let b=0;b<=nb;b++){const u=-F.len/2+b*bw,p=placeAt(F,u,(y0+top)/2);parts.pil.push({p:p.clone().addScaledVector(F.n,.04),s:v(.32,top-y0,.1),yaw})}
   // cornice and parapet
   const pc=placeAt(F,0,top-.3);parts.ledge.push({p:pc.clone().addScaledVector(F.n,.18),s:v(F.len+.5,.5,.4),yaw});parts.ledge.push({p:pc.clone().addScaledVector(F.n,.06).setY(top+.45),s:v(F.len+.2,.9,.2),yaw})
   if(shops){const ns=Math.max(1,Math.floor(F.len/7)),sw=F.len/ns
    for(let k=0;k<ns;k++){const u=-F.len/2+(k+.5)*sw,p=placeAt(F,u,2.1),name=SHOPS[((o.seed??1)*3+k)%SHOPS.length]
     const g=new T.Group();g.position.copy(p);g.rotation.y=yaw;root.add(g)
     const add=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y-2.1,z);q.castShadow=true;g.add(q);return q}
     add(new T.BoxGeometry(sw-.6,3.4,.02),new T.MeshBasicMaterial({map:shopTex((o.seed??1)+k,name),toneMapped:false}),0,1.9,.02)   // lit interior, set back
     for(const sx of[-1,1])add(new T.BoxGeometry(.32,3.7,.5),trimM,sx*(sw/2-.15),1.9,.25)
     add(new T.BoxGeometry(sw,.3,.5),trimM,0,3.75,.25);add(new T.BoxGeometry(sw-.6,.35,.2),frameM,0,.18,.12)
     for(let m=1;m<4;m++)add(new T.BoxGeometry(.06,3.2,.08),frameM,-sw/2+.3+m*(sw-.6)/4,1.9,.32)
     add(new T.BoxGeometry(sw-.6,.06,.08),frameM,0,2.8,.32)
     add(new T.BoxGeometry(sw-.6,3.2,.02),new T.MeshBasicMaterial({color:'#a8c8e8',transparent:true,opacity:.14,depthWrite:false}),0,1.9,.34)
     const sc=document.createElement('canvas');sc.width=512;sc.height=96;const sx=sc.getContext('2d');sx.fillStyle=['#7a2a2a','#2f4a6e','#a85a2a','#33465a','#2f6a4a','#5a3a6a'][k%6];sx.fillRect(0,0,512,96);sx.fillStyle='#f4ecd8';sx.font='bold 56px sans-serif';sx.textAlign='center';sx.fillText(name,256,68)
     const stx=new T.CanvasTexture(sc);stx.colorSpace=T.SRGBColorSpace;add(new T.BoxGeometry(sw-.4,.7,.12),new T.MeshBasicMaterial({map:stx,toneMapped:false}),0,4.2,.52)
     const aw=add(new T.BoxGeometry(sw-.5,.05,1.2),toon({color:['#c45a3a','#2f4a6e','#efe2c4','#3d6b6b'][k%4],rim:.2}),0,3.62,.95);aw.rotation.x=-.35}}}}
 // instanced windows: reveal (dark recess), pane (interior colour), frames (two verticals + two horizontals), sill
 const N=winRec.length,M=new T.Matrix4(),Q=new T.Quaternion(),S=v(),P=v(),col=new T.Color()
 const paneM=new T.MeshBasicMaterial({map:far?null:interiorTex((o.seed??1)%7),toneMapped:false})
 const mk=(geo,m,n)=>{const im=new T.InstancedMesh(geo,m,Math.max(1,n));im.castShadow=!far;im.receiveShadow=true;root.add(im);return im}
 const pane=mk(new T.PlaneGeometry(1,1),paneM,N),blindI=far?null:mk(new T.PlaneGeometry(1,1),new T.MeshToonMaterial({color:'#d9d0bc'}),N)
 const reveal=far?null:mk(new T.BoxGeometry(1,1,1),toon({color:new T.Color(st.wall).multiplyScalar(.7),rim:.1}),N*4),fv=far?null:mk(new T.BoxGeometry(1,1,1),frameM,N*3),fh=far?null:mk(new T.BoxGeometry(1,1,1),frameM,N*2)
 winRec.forEach((w,i)=>{Q.setFromAxisAngle(v(0,1,0),w.yaw)
  // the pane lies on the wall face; the reveal (four jambs standing .16 proud) makes it read as a recessed window
  P.copy(w.p).addScaledVector(w.n,.006);M.compose(P,Q,S.set(w.ww,w.wh,1));pane.setMatrixAt(i,M)
  if(!far){const ux=v(1,0,0).applyQuaternion(Q)
   for(const[k,dx,dy,sx,sy]of[[0,-(w.ww/2+.06),0,.12,w.wh+.24],[1,w.ww/2+.06,0,.12,w.wh+.24],[2,0,w.wh/2+.06,w.ww+.24,.12],[3,0,-(w.wh/2+.06),w.ww+.24,.12]]){P.copy(w.p).addScaledVector(w.n,.08).addScaledVector(ux,dx);P.y+=dy;M.compose(P,Q,S.set(sx,sy,.16));reveal.setMatrixAt(i*4+k,M)}
   P.copy(w.p).addScaledVector(w.n,.01);const bh=w.wh*(.15+.6*w.blind);P.y+=w.wh/2-bh/2;M.compose(P,Q,S.set(w.ww*.98,bh,1));blindI.setMatrixAt(i,M)
   for(const[k,dx]of[[0,-w.ww/2],[1,0],[2,w.ww/2]]){P.copy(w.p).addScaledVector(w.n,.03);P.addScaledVector(v(1,0,0).applyQuaternion(Q),dx);M.compose(P,Q,S.set(.07,w.wh,.06));fv.setMatrixAt(i*3+k,M)}
   for(const[k,dy]of[[0,-w.wh/2],[1,w.wh/2]]){P.copy(w.p).addScaledVector(w.n,.03);P.y+=dy;M.compose(P,Q,S.set(w.ww,.07,.06));fh.setMatrixAt(i*2+k,M)}}})
 function colours(t){winRec.forEach((w,i)=>{let on=w.on;if(w.flick)on=Math.sin(t*.4+w.ph)>0?!on:on
  col.set(on?(w.warm?'#ffd9a0':'#bcd8ff'):(night?'#1a2030':far?'#6f7a8c':'#5a6a80'));if(on&&far&&!night)col.multiplyScalar(.75);if(on)col.multiplyScalar(night?1.05:.8);pane.setColorAt(i,col)})
  pane.instanceColor.needsUpdate=true}
 colours(0)
 const boxes=(list,m)=>{if(!list.length)return;const im=mk(new T.BoxGeometry(1,1,1),m,list.length);list.forEach((b,i)=>{Q.setFromAxisAngle(v(0,1,0),b.yaw);M.compose(b.p,Q,b.s);im.setMatrixAt(i,M)})}
 if(!far){boxes(parts.sill,trimM);boxes(parts.ledge,trimM);boxes(parts.pil,toon({map:wallTex(st.tex,(o.seed??1)%5)}))}
 // rooftop: HVAC units, a water tank on legs, an antenna with a blinking light
 const roofY=top+(o.crown||size.y>40?2*fH:0),beacons=[]
 if(!far||size.y>30){const hm=toon({color:'#8a8e96',rim:.2})
  for(let k=0;k<3;k++){const u=new T.Mesh(new T.BoxGeometry(1.6,1,1.2),hm);u.position.set(mn.x+2+R()*(size.x-4),top+.5,mn.z+2+R()*(size.z-4));u.castShadow=true;root.add(u)
   const fan=new T.Mesh(new T.CylinderGeometry(.4,.4,.06,12),toon({color:'#2a2c32'}));fan.position.copy(u.position).add(v(0,.53,0));root.add(fan)}
  if(R()<.6&&!o.crown){const tk=new T.Group();tk.position.set(mn.x+size.x*.7,top,mn.z+size.z*.3);root.add(tk);const wm=toon({map:TEX.wood((o.seed??1)+3,'#6a4a30')})
   const tank=new T.Mesh(new T.CylinderGeometry(1.3,1.3,2.4,16),wm);tank.position.y=3.6;tank.castShadow=true;tk.add(tank);const cap=new T.Mesh(new T.ConeGeometry(1.4,.9,16),toon({color:'#3a3a40'}));cap.position.y=5.2;tk.add(cap)
   for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=new T.Mesh(new T.CylinderGeometry(.06,.06,2.4,6),toon({color:'#2a2a30'}));l.position.set(a*.9,1.2,b*.9);tk.add(l)}}
  const an=new T.Mesh(new T.CylinderGeometry(.05,.08,6,6),toon({color:'#3a3a40'}));an.position.set(cx+size.x*.2,roofY+3,cz);root.add(an)
  const bl=new T.Mesh(new T.SphereGeometry(.18,8,6),new T.MeshBasicMaterial({color:new T.Color('#ff3020').multiplyScalar(2),toneMapped:false}));bl.position.set(cx+size.x*.2,roofY+6.1,cz);root.add(bl);beacons.push(bl)}
 return {root,solid,windows:winRec,update(t){colours(t);for(const b of beacons)b.visible=Math.sin(t*3+(o.seed??1))>-.2}}
}
