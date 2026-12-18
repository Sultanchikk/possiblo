// Shared set toon look: 3-tone cel material (flat bands from the key, cool ambient, coloured rim),
// painted CanvasTexture library (paint wear, planks, tiles + grout, concrete, fabric, cardboard, metal...),
// and planar (world-space) UVs so architecture pieces split around openings keep one continuous texture.
// Deterministic: every painter takes a seed and draws with rng(seed) only.
import * as T from 'three'
import {rng} from '../core.js'

// 3 flat tones: shade .26 | mid .62 | lit 1.0 (dotNL thresholds ~ -0.2 and 0.2)
let GRAD=null
export function gradient(){
 if(GRAD)return GRAD
 const d=new Uint8Array([66,66,66,255, 66,66,66,255, 158,158,158,255, 255,255,255,255, 255,255,255,255])
 GRAD=new T.DataTexture(d,5,1,T.RGBAFormat);GRAD.minFilter=GRAD.magFilter=T.NearestFilter;GRAD.generateMipmaps=false;GRAD.needsUpdate=true
 return GRAD
}

// toon({color,map,rim,rimColor,emissive,emissiveMap,emissiveIntensity,transparent,opacity,side})
// rim = 0 for architecture (a rim on a floor seen at grazing angle lights the whole far floor).
export function toon(o={}){
 const m=new T.MeshToonMaterial({color:o.color??'#ffffff',map:o.map||null,gradientMap:gradient(),
  emissive:o.emissive??'#000000',emissiveMap:o.emissiveMap||null,emissiveIntensity:o.emissiveIntensity??1,
  transparent:!!o.transparent,opacity:o.opacity??1,side:o.side??T.FrontSide,alphaTest:o.alphaTest??0})
 const rim=o.rim??0
 if(rim>0){
  const rc=new T.Color(o.rimColor??'#9fb4ff')
  m.userData.rim={value:rim};m.userData.rimColor={value:rc}
  m.onBeforeCompile=s=>{
   s.uniforms.rimK=m.userData.rim;s.uniforms.rimColor=m.userData.rimColor
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float rimK;uniform vec3 rimColor;')
    .replace('#include <opaque_fragment>',`{float fr=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
     outgoingLight+=rimColor*rimK*smoothstep(.62,.7,fr*fr);}
     #include <opaque_fragment>`)
  }
  m.customProgramCacheKey=()=>'toon-rim'
 }
 return m
}

// Canvas texture from a painter fn(ctx,w,h,r) with r = rng(seed). repeat = wrap mode.
export function paint(w,h,seed,fn,o={}){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const g=c.getContext('2d'),r=rng(seed*7919+13);fn(g,w,h,r)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 if(o.repeat!==false){t.wrapS=t.wrapT=T.RepeatWrapping}
 return t
}

// ---------- painting primitives ----------
const rgba=(c,a)=>{const k=new T.Color(c);return `rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`}
export function speckle(g,w,h,r,n,col,a0,a1,s0,s1){for(let i=0;i<n;i++){g.fillStyle=rgba(col,a0+(a1-a0)*r());const s=s0+(s1-s0)*r();g.beginPath();g.ellipse(r()*w,r()*h,s,s*(.4+.6*r()),r()*3,0,7);g.fill()}}
export function blotch(g,w,h,r,n,col,a,s0,s1){for(let i=0;i<n;i++){const x=r()*w,y=r()*h,s=s0+(s1-s0)*r(),gr=g.createRadialGradient(x,y,0,x,y,s);gr.addColorStop(0,rgba(col,a*(.5+.5*r())));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(x-s,y-s,2*s,2*s)}}
export function scratches(g,w,h,r,n,col,a,len,lw=1){g.lineCap='round';for(let i=0;i<n;i++){g.strokeStyle=rgba(col,a*(.4+.6*r()));g.lineWidth=lw*(.5+r());const x=r()*w,y=r()*h,ang=r()*6.28,l=len*(.3+r());g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(ang+.3)*l*.5,y+Math.sin(ang+.3)*l*.5,x+Math.cos(ang)*l,y+Math.sin(ang)*l);g.stroke()}}
// darkened border: baked "ink" on box edges (box faces map 0..1)
export function edge(g,w,h,px=6,a=.55,col='#0b0a1c'){g.strokeStyle=rgba(col,a);g.lineWidth=px;g.strokeRect(px/2,px/2,w-px,h-px);g.strokeStyle=rgba(col,a*.35);g.lineWidth=px*2.6;g.strokeRect(px*1.3,px*1.3,w-px*2.6,h-px*2.6)}
function crack(g,x,y,ang,len,r,lw){g.beginPath();g.moveTo(x,y);let a=ang;for(let s=0;s<len;s+=6){a+=(r()-.5)*.7;x+=Math.cos(a)*6;y+=Math.sin(a)*6;g.lineTo(x,y)}g.lineWidth=lw;g.stroke();return [x,y,a]}

// ---------- texture library ----------
export const TEX={
 // painted plaster wall. Texture v=0 is the floor; dirt band at the bottom, wear, nail holes, faint roller marks.
 wall:(seed,base='#8f9bb8',o={})=>paint(1024,1024,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=34){g.fillStyle=rgba(r()<.5?'#ffffff':'#000000',.018+.02*r());g.fillRect(x+r()*8,0,26+r()*14,h)}
  blotch(g,w,h,r,40,'#2a2540',.07,40,160);blotch(g,w,h,r,18,'#ffffff',.06,40,120)
  speckle(g,w,h,r,900,'#1d1a2e',.05,.14,.6,1.8)
  const gr=g.createLinearGradient(0,h,0,h*.78);gr.addColorStop(0,rgba('#1a1526',.42));gr.addColorStop(1,rgba('#1a1526',0));g.fillStyle=gr;g.fillRect(0,0,w,h)
  scratches(g,w,h*.16,r,26,'#241d30',.35,60,1.4);g.save();g.translate(0,h*.86);scratches(g,w,h*.14,r,40,'#241d30',.4,40,1.2);g.restore()
  for(let i=0;i<9;i++){const x=r()*w,y=h*(.25+.4*r());g.fillStyle=rgba('#0d0b16',.55);g.beginPath();g.arc(x,y,1.8,0,7);g.fill();blotch(g,0,0,()=>0,0)}
  if(o.patches)for(let i=0;i<5;i++){g.fillStyle=rgba('#ffffff',.06);g.fillRect(r()*w,r()*h*.7,60+r()*90,30+r()*60)}
 }),
 // lower concrete block + upper ribbed metal cladding (warehouse). v=0 floor; texture spans the wall height.
 shedWall:(seed,base='#6f7f97')=>paint(1024,1024,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=32){const gr=g.createLinearGradient(x,0,x+32,0);gr.addColorStop(0,rgba('#000',.22));gr.addColorStop(.35,rgba('#fff',.10));gr.addColorStop(.6,rgba('#000',.0));gr.addColorStop(1,rgba('#000',.25));g.fillStyle=gr;g.fillRect(x,0,32,h*.82)}
  for(let y=0;y<h*.82;y+=128){g.fillStyle=rgba('#0d0b16',.35);g.fillRect(0,y,w,3);for(let x=8;x<w;x+=64){g.fillStyle=rgba('#d8dcf0',.5);g.fillRect(x,y+5,3,3)}}
  blotch(g,w,h*.8,r,30,'#3b2a1a',.16,20,90)
  for(let i=0;i<40;i++){const x=r()*w;const gr=g.createLinearGradient(0,h*.2,0,h*.8);gr.addColorStop(0,rgba('#4a2e18',0));gr.addColorStop(1,rgba('#4a2e18',.25));g.fillStyle=gr;g.fillRect(x,h*(.2+.4*r()),2+r()*3,h*.4)}
  const y0=h*.82;g.fillStyle='#7d7a7a';g.fillRect(0,y0,w,h-y0)
  for(let y=y0,row=0;y<h;y+=46,row++)for(let x=(row%2)*64-64;x<w;x+=128){g.fillStyle=rgba(r()<.5?'#000':'#fff',.05+.06*r());g.fillRect(x+3,y+3,122,40);g.strokeStyle=rgba('#2a2626',.7);g.lineWidth=3;g.strokeRect(x,y,128,46)}
  g.fillStyle=rgba('#e0b83a',.9);g.fillRect(0,y0-10,w,10)
  speckle(g,w,h,r,1400,'#14121c',.06,.2,.6,2)
  const gr=g.createLinearGradient(0,h,0,h*.9);gr.addColorStop(0,rgba('#100d14',.55));gr.addColorStop(1,rgba('#100d14',0));g.fillStyle=gr;g.fillRect(0,0,w,h)
 }),
 planks:(seed,base='#9a6a45',o={})=>paint(1024,1024,seed,(g,w,h,r)=>{
  const n=o.n||10,pw=w/n,bc=new T.Color(base)
  for(let i=0;i<n;i++){let y=-r()*h;while(y<h){const L=h*(.35+.4*r()),c=bc.clone().offsetHSL((r()-.5)*.02,(r()-.5)*.08,(r()-.5)*.08)
   g.fillStyle='#'+c.getHexString();g.fillRect(i*pw,y,pw,L)
   for(let k=0;k<16;k++){g.strokeStyle=rgba(r()<.6?'#3a2110':'#f0c79a',.08+.12*r());g.lineWidth=.8+r()*1.6;const x0=i*pw+r()*pw;g.beginPath();g.moveTo(x0,y);for(let s=0;s<=L;s+=L/8)g.lineTo(x0+Math.sin(s*.02+k)*3*r(),y+s);g.stroke()}
   if(r()<.35){g.fillStyle=rgba('#3a2110',.45);g.beginPath();g.ellipse(i*pw+pw*(.2+.6*r()),y+L*r(),3+r()*4,8+r()*8,0,0,7);g.fill()}
   g.fillStyle=rgba('#140b06',.75);g.fillRect(i*pw,y,pw,2.5);y+=L}
   g.fillStyle=rgba('#140b06',.8);g.fillRect(i*pw,0,2.5,h)}
  blotch(g,w,h,r,14,'#ffffff',.06,60,200);scratches(g,w,h,r,60,'#2a160a',.22,40,1)
  // worn path: lighter, dull band
  if(o.worn){const gr=g.createLinearGradient(w*.3,0,w*.7,0);gr.addColorStop(0,rgba('#e9d2b0',0));gr.addColorStop(.5,rgba('#e9d2b0',.12));gr.addColorStop(1,rgba('#e9d2b0',0));g.fillStyle=gr;g.fillRect(0,0,w,h)}
 }),
 tiles:(seed,base='#d9d2c0',o={})=>paint(1024,1024,seed,(g,w,h,r)=>{
  const n=o.n||8,s=w/n,gw=o.grout||5;g.fillStyle=o.groutColor||'#3d3a40';g.fillRect(0,0,w,h)
  const bc=new T.Color(base)
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const c=bc.clone().offsetHSL(0,0,(r()-.5)*.06);if(o.checker&&(i+j)%2)c.multiplyScalar(.72)
   g.fillStyle='#'+c.getHexString();g.fillRect(i*s+gw/2,j*s+gw/2,s-gw,s-gw)
   const gr=g.createLinearGradient(i*s,j*s,i*s+s,j*s+s);gr.addColorStop(0,rgba('#fff',.16));gr.addColorStop(.5,rgba('#fff',0));gr.addColorStop(1,rgba('#000',.08));g.fillStyle=gr;g.fillRect(i*s+gw/2,j*s+gw/2,s-gw,s-gw)
   if(r()<.08){g.strokeStyle=rgba('#2a2630',.5);g.lineWidth=1.2;crack(g,i*s+r()*s,j*s+r()*s,r()*6,30+r()*40,r,1.2)}}
  blotch(g,w,h,r,10,'#5a4630',.08,30,90)
 }),
 concrete:(seed,base='#7b8290',slabs=1)=>paint(1024*slabs>2048?2048:1024*slabs,1024*slabs>2048?2048:1024*slabs,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  const n2=slabs*slabs
  blotch(g,w,h,r,70*n2,'#20222c',.09,30,180);blotch(g,w,h,r,50*n2,'#c8ccd8',.07,30,140)
  speckle(g,w,h,r,5000*n2,'#1a1c24',.05,.2,.5,1.6);speckle(g,w,h,r,1500*n2,'#e2e4ee',.05,.16,.5,1.4)
  // oil / water stains with darker rims
  for(let i=0;i<4*slabs*slabs;i++){const x=r()*w,y=r()*h,s=20+r()*50
   for(let k=0;k<7;k++){const ox=x+(r()-.5)*s*1.6,oy=y+(r()-.5)*s,ss=s*(.3+.6*r());g.fillStyle=rgba('#1a1410',.06+.06*r());g.beginPath();g.ellipse(ox,oy,ss,ss*(.3+.5*r()),r()*3,0,7);g.fill()}
   for(let k=0;k<5;k++){g.fillStyle=rgba('#1a1410',.12);g.beginPath();g.arc(x+(r()-.5)*s*2.4,y+(r()-.5)*s*1.6,1.5+r()*4,0,7);g.fill()}}
  // tyre marks
  for(let i=0;i<3*slabs;i++){g.strokeStyle=rgba('#15131a',.12);g.lineWidth=18;g.beginPath();const y=r()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+(r()-.5)*300,w*.6,y+(r()-.5)*300,w,y+(r()-.5)*200);g.stroke()}
  // cracks
  g.strokeStyle=rgba('#0e0d14',.8);for(let i=0;i<6*n2;i++){let [x,y,a]=crack(g,r()*w,r()*h,r()*6.28,80+r()*220,r,1.6);if(r()<.6){g.strokeStyle=rgba('#0e0d14',.6);crack(g,x,y,a+1,40+r()*60,r,1)}g.strokeStyle=rgba('#0e0d14',.8)}
  // saw-cut joints on the tile border (tile = one slab)
  for(let k=0;k<slabs;k++){const a=k*w/slabs|0;g.fillStyle=rgba('#0e0d14',.85);g.fillRect(0,a,w,4);g.fillRect(a,0,4,h);g.fillStyle=rgba('#d8dcea',.25);g.fillRect(0,a+5,w,2);g.fillRect(a+5,0,2,h)}
 }),
 fabric:(seed,base='#5d7a86',o={})=>paint(512,512,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=3){g.fillStyle=rgba('#000',.05+.04*r());g.fillRect(0,y,w,1)}for(let x=0;x<w;x+=3){g.fillStyle=rgba('#fff',.03+.03*r());g.fillRect(x,0,1,h)}
  blotch(g,w,h,r,12,'#000',.1,30,90);blotch(g,w,h,r,8,'#fff',.07,30,80)
  scratches(g,w,h,r,18,'#1a1424',.18,60,1.5)
  if(o.edge!==false)edge(g,w,h,7,.6)
 }),
 wood:(seed,base='#7a4f30',o={})=>paint(512,512,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let k=0;k<60;k++){g.strokeStyle=rgba(r()<.6?'#2b170b':'#e8bd8a',.07+.12*r());g.lineWidth=.6+r()*2;const y0=r()*h;g.beginPath();g.moveTo(0,y0);for(let x=0;x<=w;x+=16)g.lineTo(x,y0+Math.sin(x*.012+k)*6*r());g.stroke()}
  scratches(g,w,h,r,16,'#1c0f06',.3,40,1);blotch(g,w,h,r,6,'#fff',.05,40,120)
  if(o.edge!==false)edge(g,w,h,7,.6)
 }),
 // painted / powder coated metal with chips, rust at edges, bolts
 metal:(seed,base='#5a6478',o={})=>paint(512,512,seed,(g,w,h,r)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=2){g.fillStyle=rgba(r()<.5?'#fff':'#000',.02+.03*r());g.fillRect(0,y,w,1)}
  blotch(g,w,h,r,10,'#5a2a10',.18,10,50);speckle(g,w,h,r,140,'#d6d9e6',.15,.4,.8,2.4);scratches(g,w,h,r,24,'#e8e8f0',.25,40,1)
  if(o.rust){const gr=g.createLinearGradient(0,h,0,h*.75);gr.addColorStop(0,rgba('#6b3112',.55));gr.addColorStop(1,rgba('#6b3112',0));g.fillStyle=gr;g.fillRect(0,0,w,h)}
  if(o.bolts)for(const[x,y]of[[18,18],[w-18,18],[18,h-18],[w-18,h-18]]){g.fillStyle='#22232c';g.beginPath();g.arc(x,y,7,0,7);g.fill();g.fillStyle=rgba('#e0e4f0',.6);g.beginPath();g.arc(x-2,y-2,2.5,0,7);g.fill()}
  if(o.edge!==false)edge(g,w,h,6,.65)
 }),
 cardboard:(seed,base='#b08757',o={})=>paint(256,256,seed,(g,w,h,r)=>{
  const c=new T.Color(base).offsetHSL(0,(r()-.5)*.1,(r()-.5)*.1);g.fillStyle='#'+c.getHexString();g.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=5){g.fillStyle=rgba('#000',.03+.02*r());g.fillRect(x,0,2,h)}
  blotch(g,w,h,r,5,'#3a2410',.14,10,50);scratches(g,w,h,r,6,'#3a2410',.3,30,1)
  g.fillStyle=rgba('#c9b48a',.85);g.fillRect(w*.42,0,w*.16,h);g.fillStyle=rgba('#fff',.25);g.fillRect(w*.44,0,w*.03,h)
  if(r()<.8){const lx=w*(.08+.1*r()),ly=h*(.55+.2*r());g.fillStyle='#ece6da';g.fillRect(lx,ly,w*.28,h*.22);g.fillStyle='#1c1a22';for(let i=0;i<4;i++)g.fillRect(lx+5,ly+6+i*9,w*(.08+.16*r()),3)
   for(let i=0;i<14;i++)g.fillRect(lx+w*.18+i*2.2,ly+h*.03,r()<.5?1:2,h*.13)}
  if(r()<.5){g.strokeStyle='#22202a';g.lineWidth=3;g.beginPath();const x=w*.72,y=h*.2;g.moveTo(x,y+18);g.lineTo(x,y);g.lineTo(x-7,y+8);g.moveTo(x,y);g.lineTo(x+7,y+8);g.moveTo(x+18,y+18);g.lineTo(x+18,y);g.lineTo(x+11,y+8);g.moveTo(x+18,y);g.lineTo(x+25,y+8);g.stroke()}
  edge(g,w,h,4,.6)
 }),
 rug:(seed,a='#7b4a5e',b='#d9a35a',c='#2e3550')=>paint(1024,1024,seed,(g,w,h,r)=>{
  g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=b;g.lineWidth=22;g.strokeRect(50,50,w-100,h-100);g.strokeStyle=c;g.lineWidth=10;g.strokeRect(95,95,w-190,h-190)
  g.fillStyle=c;for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=170+i*(w-340)/4,y=170+j*(h-340)/4;g.save();g.translate(x,y);g.rotate(.785);g.fillRect(-40,-40,80,80);g.fillStyle=b;g.fillRect(-16,-16,32,32);g.fillStyle=c;g.restore()}
  for(let y=0;y<h;y+=4){g.fillStyle=rgba('#000',.04*r());g.fillRect(0,y,w,2)}
  blotch(g,w,h,r,20,'#000',.12,40,140);blotch(g,w,h,r,8,'#fff',.08,60,160)
  for(let x=0;x<w;x+=7){g.fillStyle=rgba('#e8dcc0',.9);g.fillRect(x,0,3,14+r()*6);g.fillRect(x,h-14-r()*6,3,20)}
 },{repeat:false}),
 // original posters: abstract graphic, no brands
 poster:(seed,kind=0)=>paint(512,720,seed,(g,w,h,r)=>{
  const pal=[['#1f2a52','#f2a03d','#e9e2cf'],['#3a1f45','#58c4c0','#f4e9d8'],['#e8dcc4','#c8453b','#1c2238']][kind%3]
  g.fillStyle=pal[0];g.fillRect(0,0,w,h);g.fillStyle=pal[1];g.beginPath();g.arc(w*.5,h*.4,w*.3,0,7);g.fill()
  g.fillStyle=pal[0];for(let i=0;i<6;i++)g.fillRect(0,h*.33+i*18,w,7)
  g.fillStyle=pal[2];g.beginPath();g.moveTo(0,h*.72);for(let x=0;x<=w;x+=w/8)g.lineTo(x,h*.6+r()*h*.1);g.lineTo(w,h*.72);g.fill()
  g.fillStyle=pal[2];g.font='bold 54px sans-serif';g.textAlign='center';g.fillText(['NIGHT RUN','ORBIT','STATIC'][kind%3],w/2,h*.86)
  g.font='20px sans-serif';g.fillText('— live at the old hall —',w/2,h*.92)
  blotch(g,w,h,r,6,'#fff',.1,30,100);g.fillStyle=rgba('#fff',.5);g.fillRect(w*.45,0,w*.1,12);edge(g,w,h,5,.5)
 },{repeat:false}),
 // books on a shelf (spines) - used on a card in front of a shelf row
 spines:(seed)=>paint(512,128,seed,(g,w,h,r)=>{
  const pal=['#8a3b3b','#2f4f7a','#c79a3a','#3f6b52','#5b3f73','#d6cdb8','#273042','#a45a2a']
  let x=0;while(x<w){const bw=10+r()*22,bh=h*(.62+.38*r()),c=pal[r()*pal.length|0];g.fillStyle=c;g.fillRect(x,h-bh,bw,bh)
   g.fillStyle=rgba('#fff',.18);g.fillRect(x+2,h-bh,2,bh);g.fillStyle=rgba('#000',.35);g.fillRect(x+bw-2,h-bh,2,bh)
   g.fillStyle=rgba('#f0e4c8',.7);g.fillRect(x+3,h-bh+bh*.15,bw-6,3);g.fillRect(x+3,h-bh+bh*.75,bw-6,2);x+=bw+1}
 },{repeat:false}),
}

// Planar UVs in world space, chosen per face normal (box mapping). scale=[metres per tile u, v].
// Optional v0 = world y at which v=0 (walls: the floor, so the painted dirt band sits at the skirting).
export function planarUV(geo,su,sv=su,o={}){
 const p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv,v0=o.v0??0
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i))
  if(ay>=ax&&ay>=az)uv.setXY(i,x/su,z/sv);else if(ax>=az)uv.setXY(i,z/su,(y-v0)/sv);else uv.setXY(i,x/su,(y-v0)/sv)}
 uv.needsUpdate=true;return geo
}
