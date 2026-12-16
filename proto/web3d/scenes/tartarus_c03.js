// tartarus chunk 3 (film/tartarus/shots/c03.yml): the frame-up, the verdict, Earth forgets him, the transport, the rule of time, arrival.
// Clock = chunk clock of scenes/data/sync_tartarus_c03.js (88.56 s). One shot per SYNC shot; cuts, word cues and lip-sync come from the sync data.
// Sets: interrogation_room, bar (+ news studio), space_transit, transport_cell (+ nav console), docking_bay, outline memory (black void).
// Roles: kirito (office_torn), scan_drone, witness_hologram x14, judge, bar_patron A/B, reporter.
// STAND-INS (blocking only, replaced when the owners push them): director (c02), tartarus_guard, space_tartarus station, prisoners (lead).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include sets/c03kit.js
//#include sets/interrogation_room.js
//#include sets/transport_cell.js
//#include sets/space_transit.js
//#include sets/bar.js
//#include sets/docking_bay.js
//#include characters/c03kit.js
//#include characters/kirito_office_torn.js
//#include characters/scan_drone.js
//#include characters/witness_hologram.js
//#include characters/judge.js
//#include characters/bar_patron.js
//#include characters/reporter.js
//#include scenes/data/sync_tartarus_c03.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
const SY=SYNC_TARTARUS_C03;cam.far=2500;cam.updateProjectionMatrix();
const RW=globalThis.c03Preview?960:1920, RH=RW*9/16;gl.setSize(RW,RH,false);cv.width=RW;cv.height=RH;
const finish=compose417(RW,RH);
K_BLIND=K_BAND=false;CALM=1;SMEAR_MIN=99;
const ez=(x,a,b)=>ss(clamp((x-a)/(b-a),0,1)), eo=(x,a,b)=>{const u=clamp((x-a)/(b-a),0,1);return 1-(1-u)**3;};
const spring=(x,a,b)=>{const u=clamp((x-a)/(b-a),0,1);return 1-Math.exp(-6*u)*(Math.cos(9*u)+.66*Math.sin(9*u));};   // ease-out with overshoot (MODULE_RULES §3)
const step2=t=>Math.floor(t*15)/15;   // pose sampling on twos
const AS=new AudioSyncDirector(SY,{});
const KF=new FaceActing417(SY,'kirito',{director:AS});
const KL=new AnimeLipSyncController(SY,'kirito',{director:AS,map:LIP_417,emotion:t=>KF.emotionAt?KF.emotionAt(t):null});KF.o.lips=KL;
const JL=new AnimeLipSyncController(SY,'judge',{director:AS,map:LIP_417});
const shotAt=t=>{const S=SY.shots;for(let i=S.length-1;i>=0;i--)if(t>=S[i].t0)return S[i];return S[0];};
const wordAt=(txt,from=0)=>{const w=SY.words.find(w=>w.start>=from-.01&&w.word.toLowerCase().replace(/[^a-z0-9]/g,'')===txt);return w?w.start:from;};

// ------------------------------------------------------------------ sets
const IR=interrogationRoom417(), TC=transportCell417(), ST=spaceTransit417(), BR=bar417(), DB=dockingBay417();
const SETS={interrogation_room:IR,transport_cell:TC,space_transit:ST,bar:BR,docking_bay:DB};
const VOID=KIT3.group('outline_void');
// STAND-IN space_tartarus (lead builds the real set): black sphere with lensing rings, cage ribs, the dying red star
{const V=KIT3.group('space_tartarus_standin');SETS.space_tartarus=V;V.visible=false;
  const st=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:3000},(_,i)=>{const r=rng(i+9);const u=r()*2-1,a=r()*6.28,q=Math.sqrt(1-u*u);return V3(q*Math.cos(a)*900,q*Math.sin(a)*900,u*900);})),new THREE.PointsMaterial({color:0xffe0d8,size:1.3,sizeAttenuation:false,fog:false}));V.add(st);
  const star=new THREE.Sprite(new THREE.SpriteMaterial({map:texCanvas(256,256,(c)=>{const g2=c.createRadialGradient(128,128,0,128,128,128);g2.addColorStop(0,'#fff0d8');g2.addColorStop(.3,'#ff5a2a');g2.addColorStop(.6,'rgba(170,20,10,.5)');g2.addColorStop(1,'rgba(80,0,0,0)');c.fillStyle=g2;c.fillRect(0,0,256,256);}),fog:false,depthWrite:false,blending:THREE.AdditiveBlending}));star.scale.setScalar(260);star.position.set(-160,-260,20);V.add(star);star.layers.enable(2);
  const sph=new THREE.Mesh(new THREE.SphereGeometry(14,48,32),new THREE.MeshBasicMaterial({color:0x000000}));V.add(sph);
  for(let i=0;i<5;i++){const rr=new THREE.Mesh(new THREE.TorusGeometry(15.5+i*1.6,.12,6,96),new THREE.MeshBasicMaterial({color:hex('#ff8a6a'),transparent:true,opacity:.35-.06*i,blending:THREE.AdditiveBlending,depthWrite:false}));rr.lookAt(V3(160,260,-20));V.add(rr);rr.layers.enable(2);}
  const ribM=cel417('#2a2c32','#08090b','#16181c',.9);
  for(let i=0;i<10;i++){const rib=new THREE.Mesh(new THREE.TorusGeometry(22,.6,8,64,Math.PI),ribM);rib.rotation.set(Math.PI/2,0,i/10*Math.PI);V.add(rib);rib.layers.enable(1);}
  for(let i=0;i<60;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.25,6,4),flatM(i%3?'#ffcf80':'#ff3030',2));const a=i*2.4,h=(i%11-5)*3.6;l.position.set(Math.cos(a)*22.3,Math.sin(a)*22.3,h);V.add(l);l.layers.enable(2);}
  const key=new THREE.DirectionalLight(hex('#ff6a4a'),2.5);key.position.set(-160,-260,20);V.add(key);
  SETS.space_tartarus.userData.sph=sph;}
function useSet(name){for(const [k,S] of Object.entries(SETS)){const r=S.root||S;r.visible=k===name;}VOID.visible=name==='outline_void';}

// ------------------------------------------------------------------ cast
const kir=kiritoOfficeTorn417(t=>KF.sample(t));
const kirParts=()=>Object.values(kir.o).filter(m=>m&&m.isObject3D&&m.parent===scene).concat([kir.cuff.L,kir.cuff.R,...kir.links]);
function kirShow(v){for(const m of kirParts())m.visible=v;}
const drone=scanDrone417();
const WIT=Array.from({length:14},(_,i)=>witnessHologram417(i));
const JUDGE=judge417();
HOME.patA=[V3(-.55,-.05,0),Math.PI/2];HOME.patB=[V3(.35,-.05,0),Math.PI/2];HOME.rep=[V3(300,0,0),0];
const patA=barPatron417('A','patA'), patB=barPatron417('B','patB'), rep=reporter417('rep');
// news studio for the bar TV (rendered into BR.newsRT): desk, backdrop with the city skyline, key + rim
const NEWS=KIT3.group('news_studio');
{const back=texCanvas(1024,512,(c,W2,H2)=>{const g2=c.createLinearGradient(0,0,0,H2);g2.addColorStop(0,'#0a1830');g2.addColorStop(1,'#1a3a6a');c.fillStyle=g2;c.fillRect(0,0,W2,H2);const r=rng(5);for(let i=0;i<40;i++){const x=r()*W2,w=20+r()*60,h=80+r()*300;c.fillStyle='#0c1424';c.fillRect(x,H2-h,w,h);for(let k=0;k<20;k++){c.fillStyle=r()<.5?'#ffd890':'#203050';c.fillRect(x+4+r()*(w-10),H2-h+10+r()*(h-20),4,5);}}
  c.fillStyle='rgba(40,200,220,.35)';c.fillRect(0,H2*.82,W2,8);});
  KIT3.sign(NEWS,back,3.2,1.6,V3(299.2,0,1.6),V3(1,0,0),.9,{glow:false});
  const desk=KIT3.blk(NEWS,300.45,0,.42,.5,1.6,.84,cel417('#1a2a3a','#05080c','#0f1820',.8));
  KIT3.blk(NEWS,300.7,0,.84,.02,1.5,.06,flatM('#40d0e0',1.6),{glow:true});
  const k=new THREE.SpotLight(hex('#fff2e0'),30,5,.6,.5,1.4);k.position.set(302,-.8,2.4);k.target.position.set(300,0,1.3);NEWS.add(k,k.target);
  const rim=new THREE.SpotLight(hex('#60c8ff'),20,4,.6,.5,1.4);rim.position.set(299.3,.9,2.2);rim.target.position.set(300,0,1.3);NEWS.add(rim,rim.target);}
const newsCam=new THREE.PerspectiveCamera(30,512/576,.05,50);newsCam.up.set(0,0,1);
// STAND-IN director (c02 builds the real one): charcoal suit silhouette, silver pin; never in close-up
function standInDirector(){const G=new THREE.Group();scene.add(G);const suit=cel417('#2e3036','#0c0d10','#1c1d22',.6),skin=cel417('#2a2224','#0c0909');
  const b=new THREE.Mesh(new RoundedBoxGeometry(.3,.5,.75,4,.1),suit);b.position.z=1.25;G.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.2,24,16),skin);h.position.z=1.82;G.add(h);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.205,24,12,0,6.3,0,1.2),cel417('#c8ccd4','#5a5e66'));hair.position.z=1.84;G.add(hair);
  for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.9,12).rotateX(Math.PI/2),suit);l.position.set(0,s*.1,.45);G.add(l);const a=new THREE.Mesh(new THREE.CylinderGeometry(.055,.05,.6,12).rotateX(Math.PI/2),suit);a.position.set(0,s*.25,1.2);G.add(a);}
  const pin=new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),flatM('#e8eef8',2));pin.position.set(.16,0,1.4);G.add(pin);pin.layers.enable(2);G.traverse(m=>{if(m.isMesh)m.layers.enable(1);});return G;}
const DIR=standInDirector();
// STAND-IN tartarus_guard (lead builds the real one): grey plate armour block, visor with white brackets, baton
function standInGuard(){const G=new THREE.Group();scene.add(G);const plate=cel417('#6a6e76','#1e2024','#40434a',.7);
  const b=new THREE.Mesh(new RoundedBoxGeometry(.4,.6,.8,4,.12),plate);b.position.z=1.25;G.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.21,24,16),plate);h.position.z=1.87;G.add(h);
  const v=new THREE.Mesh(new THREE.BoxGeometry(.06,.3,.07),flatM('#d8f0ff',1.5));v.position.set(.19,0,1.89);G.add(v);v.layers.enable(2);
  for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.09,.08,.9,12).rotateX(Math.PI/2),plate);l.position.set(0,s*.12,.45);G.add(l);}
  const arm=new THREE.Group();arm.position.set(0,-.33,1.55);G.add(arm);const ua=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.6,12).rotateX(Math.PI/2).translate(0,0,-.3),plate);arm.add(ua);
  const bat=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.6,10).rotateZ(Math.PI/2).translate(.3,0,0),cel417('#1a1a1e','#050506'));bat.position.z=-.58;arm.add(bat);
  G.userData.arm=arm;G.userData.bat=bat;G.traverse(m=>{if(m.isMesh)m.layers.enable(1);});return G;}
const GUARD=standInGuard(),GUARD2=standInGuard();
// the station clock (s025-s027) and the old Earth clock
function clockMesh(face){const G=new THREE.Group();const rim=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.04,40).rotateX(Math.PI/2),cel417(face?'#2a2c32':'#d8d0c0',face?'#08090b':'#6a6458',null,.8));G.add(rim);
  const dial=new THREE.Mesh(new THREE.CircleGeometry(.14,40),new THREE.MeshBasicMaterial({map:texCanvas(256,256,(c)=>{c.fillStyle=face?'#0c1014':'#f4efe2';c.fillRect(0,0,256,256);c.strokeStyle=face?'#9fe0ff':'#2a2520';c.fillStyle=c.strokeStyle;
    for(let i=0;i<60;i++){const a=i/60*6.283,r1=i%5?110:96;c.lineWidth=i%5?2:6;c.beginPath();c.moveTo(128+Math.cos(a)*r1,128+Math.sin(a)*r1);c.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);c.stroke();}
    c.font='700 26px "DejaVu Sans", sans-serif';c.textAlign='center';c.fillText(face?'TARTARUS':'',128,90);if(face){c.font='700 18px "DejaVu Sans Mono", monospace';c.fillText('STATION TIME',128,180);}})}));
  dial.position.z=.021;G.add(dial);dial.layers.enable(face?2:1);
  const hands=[];for(const [L,w,col] of [[.09,.012,face?'#e8f8ff':'#1a1612'],[.12,.007,face?'#e8f8ff':'#1a1612'],[.13,.003,'#ff3a2a']]){const h=new THREE.Mesh(new THREE.PlaneGeometry(w,L).translate(0,L/2-.015,0),flatM(col,face?1.5:1));h.position.z=.025+hands.length*.002;G.add(h);hands.push(h);h.layers.enable(2);}
  const trail=new THREE.Mesh(new THREE.RingGeometry(.06,.125,40,1,0,1),new THREE.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:0,depthWrite:false}));trail.position.z=.026;G.add(trail);
  G.userData={hands,trail};G.traverse(m=>{if(m.isMesh)m.layers.enable(1);});scene.add(G);return G;}
const CLK_ST=clockMesh(true), CLK_EA=clockMesh(false);
function setClock(G,sec,spin=0){const [h,m,s]=G.userData.hands;h.rotation.z=-sec/43200*6.283;m.rotation.z=-sec/3600*6.283;s.rotation.z=-Math.floor(sec)/60*6.283;
  const tr=G.userData.trail;tr.material.opacity=Math.min(.55,spin*.05);tr.rotation.z=m.rotation.z+Math.PI/2;tr.geometry.dispose();tr.geometry=new THREE.RingGeometry(.06,.125,40,1,0,Math.min(2.6,spin*.12));}

// ------------------------------------------------------------------ hologram panels (file, crimes, phone, star map, the two outcomes)
function holoPanel(root,w,h,res=512){const c=document.createElement('canvas');c.width=res;c.height=Math.round(res*h/w);const x=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false}));
  (root||scene).add(m);m.layers.enable(2);let key=null;
  return {m,c,x,tex,draw(k,fn){if(k===key)return;key=k;x.clearRect(0,0,c.width,c.height);fn(x,c.width,c.height);tex.needsUpdate=true;},
    at(pos,look,up=V3(0,0,1)){m.position.copy(pos);m.up.copy(up);m.lookAt(look);}};}
const HCY='rgba(140,232,255,', HC=a=>HCY+a+')';
function holoFrame(x,W2,H2,title){x.strokeStyle=HC(.9);x.lineWidth=3;x.strokeRect(6,6,W2-12,H2-12);x.fillStyle=HC(.08);x.fillRect(6,6,W2-12,H2-12);
  x.fillStyle=HC(.9);x.font='700 22px "DejaVu Sans Mono", monospace';x.fillText(title,18,34);x.fillStyle=HC(.25);for(let y=0;y<H2;y+=4)x.fillRect(0,y,W2,1);}
// Kirito's ID portrait in the engine look (photo on the file, the badge and the TV)
function kiritoPortrait(x,cx,cy,s,o={}){x.save();x.translate(cx,cy);
  x.fillStyle=o.bg||'#6a7a8a';x.fillRect(-s*.5,-s*.62,s,s*1.24);
  x.fillStyle=o.shirt||'#e8e8f0';x.beginPath();x.ellipse(0,s*.62,s*.46,s*.34,0,Math.PI,0);x.fill();
  x.fillStyle='#16171c';x.fillRect(-s*.07,s*.12,s*.14,s*.2);
  x.beginPath();x.arc(0,-s*.06,s*.3,0,7);x.fill();x.strokeStyle='rgba(220,225,235,.8)';x.lineWidth=s*.015;x.stroke();
  x.fillStyle='#f4efe6';for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*s*.1,-s*.05,s*.045,s*.05,0,0,7);x.fill();x.fillStyle='#0d0a12';x.beginPath();x.arc(sd*s*.1-sd*s*.008,-s*.045,s*.024,0,7);x.fill();x.fillStyle='#f4efe6';
    x.lineWidth=s*.02;x.strokeStyle='#f4efe6';x.beginPath();x.moveTo(sd*s*.06,-s*.13);x.quadraticCurveTo(sd*s*.1,-s*.15,sd*s*.15,-s*.135);x.stroke();}
  x.lineWidth=s*.018;x.beginPath();x.moveTo(-s*.05,s*.07);x.lineTo(s*.05,s*.07);x.stroke();
  x.beginPath();const bx=-s*.12,by=-s*.24,k=s*.9;x.moveTo(bx,by-.05*k);x.lineTo(bx+.03*k,by-.05*k);x.lineTo(bx+.012*k,by-.012*k);x.lineTo(bx+.035*k,by-.012*k);x.lineTo(bx-.012*k,by+.05*k);x.lineTo(bx+.004*k,by+.006*k);x.lineTo(bx-.018*k,by+.006*k);x.closePath();x.fill();
  x.restore();}
const HP={file:holoPanel(null,.62,.42,768),crimes:holoPanel(null,.7,.5,768),phone:holoPanel(null,.32,.56,512),mail:holoPanel(null,.42,.3,512),
  map:holoPanel(null,1.6,1.0,1024),left:holoPanel(null,.42,.42,512),right:holoPanel(null,.42,.42,512),stamp:holoPanel(null,1.4,.3,1024),wit:holoPanel(null,1.2,.16,1024)};
const SLIPS=Array.from({length:42},(_,i)=>{const p=holoPanel(null,.26,.15,256);p.draw(i,(x,W2,H2)=>{const r=rng(i+3);holoFrame(x,W2,H2,'TX#'+(48210+i*37));x.font='16px "DejaVu Sans Mono", monospace';x.fillStyle=HC(.7);
  x.fillText('HELIX CARGO '+['BIO','MIN','ORG'][i%3]+'-'+(100+i),14,64);x.fillText('₵ '+(r()*9e5|0).toLocaleString('en'),14,88);});return p;});
function hideHolo(){for(const p of Object.values(HP))p.m.visible=false;for(const s of SLIPS)s.m.visible=false;}

// ------------------------------------------------------------------ 2D overlays (drawn on the output canvas after the 3D frame)
function impactFrame(k=1){g.save();g.globalCompositeOperation='difference';g.fillStyle=`rgba(255,255,255,${k})`;g.fillRect(0,0,RW,RH);g.restore();radial(RW/2,RH/2,.9);}
function radial(cx,cy,a=.6,n=70){g.save();g.strokeStyle=`rgba(10,10,14,${a})`;const r=rng(Math.floor(cx+cy));for(let i=0;i<n;i++){const an=r()*6.283,r0=RW*(.22+r()*.12);g.lineWidth=1+r()*5;g.beginPath();g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);g.lineTo(cx+Math.cos(an)*RW,cy+Math.sin(an)*RW);g.stroke();}g.restore();}
function wipeBar(k,col='#000',dir=1){g.fillStyle=col;if(dir>0)g.fillRect(0,0,RW*k,RH);else g.fillRect(RW*(1-k),0,RW*k,RH);}
function redBeamWipe(k){const x=RW*(1.2-k*1.4);const gr=g.createLinearGradient(x-120,0,x+120,0);gr.addColorStop(0,'rgba(255,40,30,0)');gr.addColorStop(.5,'rgba(255,90,70,.95)');gr.addColorStop(1,'rgba(255,40,30,0)');g.fillStyle=gr;g.fillRect(x-120,0,240,RH);g.fillStyle='rgba(0,0,0,.9)';g.fillRect(x+60,0,RW,RH);}
function particleWipe(k,col='rgba(150,235,255,',seed=1){const r=rng(seed);for(let i=0;i<900;i++){const y=r()*RH,x0=r()*RW*.3-RW*.3,sp=.8+r()*.6,x=x0+k*RW*1.6*sp;const s=2+r()*6;g.fillStyle=col+(.4+r()*.6)+')';g.fillRect(x,y,s,s);}g.fillStyle='rgba(0,0,0,'+clamp(k*2-1,0,1)+')';g.fillRect(0,0,RW,RH);}
function shake(u,amt){return V3(Math.sin(u*97)*amt,Math.cos(u*83)*amt,Math.sin(u*71)*amt*.6);}
function textC(txt,x,y,size,col='#ffffff',font='900',align='center',shadow=null){g.save();g.font=`${font} ${size}px "DejaVu Sans", sans-serif`;g.textAlign=align;g.textBaseline='middle';if(shadow){g.shadowColor=shadow;g.shadowBlur=size*.4;}g.fillStyle=col;g.fillText(txt,x,y);g.restore();}
function chalkText(txt,x,y,size,k,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.font=`700 ${size}px "DejaVu Sans", sans-serif`;g.textAlign='left';g.textBaseline='middle';const w=g.measureText(txt).width;g.beginPath();g.rect(-w/2-4,-size,(w+8)*clamp(k,0,1),size*2);g.clip();
  const r=rng(txt.length);g.fillStyle='rgba(245,245,240,.92)';g.fillText(txt,-w/2,0);g.globalCompositeOperation='destination-out';for(let i=0;i<w*size/40;i++){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(-w/2+r()*w,-size/2+r()*size,1+r()*2,1+r()*2);}g.restore();}
// sticker fact (SIGNATURES §3): freeze 0.6 s, the pink star-print plaster slaps on at an angle, one big number + caption, peels off on exit
function sticker(u,dur,num,cap,src){const a=clamp(u/.12,0,1),out=clamp((u-(dur-.25))/.25,0,1);if(u<0||out>=1)return;
  g.save();g.translate(RW*.5,RH*.2);g.rotate(-.14+.02*Math.sin(u*3));const s=(1.25-.25*spring(u,0,.2))*RW/1920;g.scale(s,s*(1-out*.9));g.translate(0,-out*120);
  g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=24;g.shadowOffsetY=10;const w=620,h=300;g.fillStyle='#f7b3c8';g.beginPath();g.roundRect(-w/2,-h/2,w,h,40);g.fill();g.shadowColor='transparent';
  g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<26;i++){const x=-w/2+40+(i*97)%(w-80),y=-h/2+30+((i*53)%(h-60));star5(x,y,10);}
  g.fillStyle='#e88aa8';g.fillRect(-w/2,-h/2+18,w,10);g.fillRect(-w/2,h/2-28,w,10);
  g.fillStyle='#3a1028';g.font='900 112px "DejaVu Sans", sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(num,0,-30);g.font='800 40px "DejaVu Sans", sans-serif';g.fillText(cap,0,76);g.restore();
  if(src){g.font='500 22px "DejaVu Sans", sans-serif';g.fillStyle='rgba(255,255,255,.7)';g.textAlign='left';g.fillText(src,36,RH-36);}
  function star5(x,y,r){g.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.45:r,a=i/10*6.283-1.57;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}}
function brackets(cx,cy,size,k,col='rgba(255,255,255,.95)'){const s=size*(2.2-1.2*spring(k,0,1));g.save();g.strokeStyle=col;g.lineWidth=6;const L=s*.32;
  for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(cx+sx*s,cy+sy*(s-L));g.lineTo(cx+sx*s,cy+sy*s);g.lineTo(cx+sx*(s-L),cy+sy*s);g.stroke();}g.restore();}
function project(p){const v=p.clone().project(cam);return [(v.x+1)/2*RW,(1-v.y)/2*RH,v.z];}

// ------------------------------------------------------------------ Kirito keys (chunk clock). Interrogation: HOME at the chair, facing +X.
// hand height: world z = LH[2] + hz - .8 ; seated hz .47 -> hands on the table (z .8) at LH[2] 1.13
const SIT=P({hz:.47,lean:.1,hp:-.05,LF:[.42,.13],RF:[.42,-.13],LH:[.32,.07,1.13],RH:[.32,-.07,1.13],cL:.55,cR:.55,prL:.9,prR:.9,stepH:0,idle:.5,poleL:[-.25,.6,-1],poleR:[-.25,-.6,-1]});
const yank=(k=1)=>add(SIT,{lean:-.12*k,hp:-.14*k,shrug:.5*k,LH:[.26,.08,1.14],RH:[.26,-.08,1.14],cL:1,cR:1});
const lunge=(k=1)=>add(SIT,{lean:.42*k,hp:.18*k,hz:.5,LH:[.3,.08,1.12],RH:[.3,-.08,1.12],cL:1,cR:1,shrug:.3});
const KK=[];const KP=(t,p,e)=>KK.push([t,p,e]);
// s001: sits; yank at .35 (snap), settles; drone scans
KP(0,SIT);KP(.3,add(SIT,{lean:.16}));KP(.42,yank(),'snap');KP(.75,add(yank(.4),{hp:-.02}),'out');KP(2.4,add(SIT,{hp:.05,hyw:-.06}));
// s002: leans in to read; three lunges on the red charges
const CH=[wordAt('crimes',2.98)+.25,wordAt('cant',2.98)+.1,wordAt('pronounce',2.98)+.15];
KP(2.98,add(SIT,{lean:.3,hp:.1}));KP(CH[0]-.12,add(SIT,{lean:.22,hp:.05}));for(const [i,c] of CH.entries()){KP(c,lunge(.6+.2*i),'snap');KP(c+.18,add(lunge(.5),{lean:.25}),'out');}
KP(6.24,add(SIT,{lean:.18,hp:.06}));KP(8.6,add(SIT,{lean:.15,hp:.02}));
// s005: throws his weight sideways, chair skids (HOME follows the chair)
KP(9.5,add(SIT,{lean:.05,roll:-.1}));KP(9.78,add(SIT,{lean:.2,roll:.45,twist:.3,hyw:.4,cL:1,cR:1}),'snap');KP(10.2,add(SIT,{roll:.2,twist:.15,hyw:.25}),'out');
// s006: stares at the crumbling video; brows drop (face track)
KP(11.12,add(SIT,{lean:.22,hp:.1}));KP(14.8,add(SIT,{lean:.26,hp:.14}));
// s007: twists round in the chair to see the Director behind the glass
KP(15.4,add(SIT,{lean:.05}));KP(15.75,add(SIT,{twist:1.05,hyw:1.1,lean:.0,hp:.0,roll:-.12,LH:[.3,.1,1.13],RH:[.33,-.04,1.13]}),'snap');KP(17.58,add(SIT,{twist:1.1,hyw:1.15,roll:-.12}));
// s009: throws himself at the glass, chair and all (faces -X: yaw pi), cuffs stop him a hand short
const GLS=P({yaw:Math.PI,hz:.62,lean:.55,hp:.3,LF:[.15,.16],RF:[-.25,-.12],LH:[-.36,.12,1.08],RH:[-.36,-.12,1.08],cL:1,cR:1,stepH:0,idle:.3,shrug:.4});
KP(21.59,add(SIT,{twist:1.1,hyw:1.15}));KP(21.85,add(GLS,{lean:.2,hz:.55}),'snap');KP(22.15,GLS,'out');KP(23.19,add(GLS,{lean:.5}));
// s011/s012: the headbutt (after the nod and lights off)
const HB=[25.64+1.75,25.64+2.05];
KP(25.64,add(GLS,{lean:.45}));KP(HB[0],add(GLS,{lean:.25,hp:-.25}),'io');KP(HB[1],add(GLS,{lean:.72,hp:.55}),'snap');KP(HB[1]+.25,add(GLS,{lean:.6,hp:.4}),'out');
// s013: back in the chair, tiny, staring up at the judge
KP(28.61,add(SIT,{hp:-.42,lean:-.05}));KP(35.6,add(SIT,{hp:-.38,lean:-.02}));
// s014: half out of the chair, shouting
KP(35.9,add(SIT,{hz:.6,lean:.35,hp:-.1,LH:[.3,.08,1.0],RH:[.3,-.08,1.0],cL:1,cR:1,LF:[.36,.14],RF:[.3,-.14]}));KP(37.15,add(SIT,{hz:.66,lean:.42,hp:-.05,LH:[.28,.08,.95],RH:[.28,-.08,.95],cL:1,cR:1,LF:[.36,.14],RF:[.3,-.14]}),'snap');KP(39.1,add(SIT,{hz:.62,lean:.38,hp:-.15,cL:1,cR:1,LF:[.36,.14],RF:[.3,-.14]}));
// transport cell (HOME switches at 47.63): s019 palms on the porthole (stands facing -y), slides sideways, sinks onto the bench
const WIN=P({hz:.82,lean:.42,hp:-.12,LF:[.0,.12],RF:[-.08,-.14],LH:[.5,.12,1.46],RH:[.5,-.12,1.46],cL:.1,cR:.1,prL:-.2,prR:-.2,wfL:.9,wfR:.9,idle:.5});
KP(40,SIT);KP(47.63,WIN);KP(48.25,add(WIN,{hx:.06,hy:-.16,LH:[.5,.0,1.3],RH:[.5,-.24,1.3],roll:-.08}));KP(49.0,add(WIN,{hz:.7,lean:.3,LH:[.45,-.05,1.15],RH:[.45,-.25,1.15]}),'in');
// s020: springs up, grabs the bars at the door (faces +x), catches the baton, a second of tug
const BARS=P({hz:.88,lean:.22,hp:.0,LF:[.1,.12],RF:[-.12,-.14],LH:[.36,.12,1.62],RH:[.36,-.12,1.62],cL:1,cR:1,idle:.4});
KP(49.03,add(BARS,{hz:.58,lean:.45,hp:-.1,LH:[.2,.15,1.0],RH:[.2,-.15,1.0]}));KP(49.45,BARS,'snap');KP(50.6,BARS);KP(51.05,add(BARS,{lean:.3,LH:[.4,.03,1.55],RH:[.4,-.07,1.55]}),'snap');KP(51.6,add(BARS,{lean:-.05,hp:-.1,LH:[.28,.03,1.5],RH:[.28,-.07,1.5]}));KP(52.1,add(BARS,{lean:.3}),'snap');KP(53.75,add(BARS,{lean:.15}));
// s025-s028: on the bench, chained to the bench ring (faces +y), watches the clock; s028 leans to the porthole
const BENCH=P({hz:.52,lean:.05,hp:-.02,LF:[.42,.13],RF:[.42,-.13],LH:[.22,.1,1.12],RH:[.22,-.1,1.12],cL:.7,cR:.7,prL:1.2,prR:1.2,stepH:0,idle:.5});
KP(63.63,BENCH);KP(65.9,add(BENCH,{hp:.12,hyw:.2}));KP(73.2,add(BENCH,{twist:-.5,hyw:-1.0,hp:.1,lean:.1}));KP(78.2,add(BENCH,{twist:-.55,hyw:-1.05,hp:.12}));
// s029: at the door, punches it once on "forever"
const PUN=wordAt('forever',78.42)+.25;
const DOOR=P({hz:.86,lean:.1,LF:[.1,.12],RF:[-.12,-.14],LH:[.12,.16,1.0],RH:[.12,-.16,1.0],cL:1,cR:1,idle:.4});
KP(78.42,DOOR);KP(PUN-.25,add(DOOR,{twist:.45,lean:-.05,RH:[-.05,-.2,1.25]}),'in');KP(PUN,add(DOOR,{twist:-.3,lean:.25,RH:[.5,-.08,1.18]}),'snap');KP(PUN+.22,add(DOOR,{twist:-.2,lean:.22,RH:[.46,-.08,1.15]}),'out');KP(83.1,add(DOOR,{lean:.2,hp:.2,RH:[.42,-.08,1.12]}));
// s031 memory: at his desk pressing Send (outline void; seated)
KP(83.12,add(SIT,{LH:[.38,.12,1.13],RH:[.4,-.1,1.13],cR:.3,ixR:1}));KP(85.2,add(SIT,{LH:[.38,.12,1.13],RH:[.42,-.1,1.15],cR:.3,ixR:1}));KP(85.4,add(SIT,{LH:[.38,.12,1.13],RH:[.42,-.1,1.1],cR:.3,ixR:1}),'snap');
// s032: shoved down the ramp, jerks free (chain snaps), stumbles, stands straight on the stencil
const RAMP0=P({hz:.86,lean:.3,LF:[.1,.12],RF:[-.12,-.14],LH:[-.15,.12,1.0],RH:[-.15,-.12,1.0],cL:1,cR:1,idle:.3});
KP(86.01,RAMP0);KP(86.55,add(RAMP0,{hx:.5,lean:.55,hp:.15,LF:[.6,.14],RF:[.2,-.14]}),'in');KP(86.85,add(RAMP0,{hx:.9,lean:.4,LH:[.2,.35,1.1],RH:[-.1,-.3,.95],LF:[.95,.16],RF:[.6,-.14]}),'snap');
KP(87.2,add(RAMP0,{hx:1.35,hz:.78,lean:.5,LH:[.3,.35,1.0],RH:[.2,-.35,1.0],cL:.5,cR:.6,LF:[1.6,.15],RF:[1.2,-.16]}),'out');
KP(87.7,P({hx:1.5,hz:.9,lean:.02,hp:.02,LF:[1.58,.12],RF:[1.42,-.12],LH:[.06,.23,.72],RH:[.06,-.23,.72],cL:.6,cR:.6,idle:.4}),'io');KP(88.56,P({hx:1.5,hz:.91,lean:0,hp:-.02,LF:[1.58,.12],RF:[1.42,-.12],LH:[.06,.23,.72],RH:[.06,-.23,.72],cL:.7,cR:.7,idle:.4}));
KK.sort((a,b)=>a[0]-b[0]);KEYS.K=KK;
const chairOff=t=>{const sk=ez(t,9.78,10.1);let y=-.55*sk;if(t>=21.59&&t<28.61){y=-.55;}if(t>=28.61)y=-.2;let x=0;if(t>=21.85&&t<28.61)x=-.45*ez(t,21.85,22.1)-.25*ez(t,HB[1]-.05,HB[1]);return V3(x,y,0);};
function kHome(t){
  if(t<44.4){const c=chairOff(t);if(t>=21.59&&t<28.61)return [V3(-.02,0,0).add(c).add(V3(-.15,0,0)),0];return [V3(-.02,0,0).add(c),0];}
  if(t<49.03)return [V3(-.25+.02,-.4,0),-Math.PI/2];
  if(t<63.63)return [V3(.55,.15,0),0];
  if(t<78.42)return [V3(-.25,-.48,0),Math.PI/2];
  if(t<83.12)return [V3(.6,.5,0),-.35];
  if(t<86.01)return [V3(0,0,0),0];
  return [V3(-1.3,-2.1,.36),-Math.PI/2];
}
// patrons and reporter
KEYS.patA=[[0,P({hz:.74,lean:.28,hp:-.3,LF:[.3,.15],RF:[.25,-.15],LH:[.46,.12,1.36],RH:[.4,-.12,1.32],cL:.6,cR:.85,stepH:0,idle:.5,slump:.6,shrug:-.2})],[41.3,P({hz:.74,lean:.28,hp:-.3,LF:[.3,.15],RF:[.25,-.15],LH:[.46,.12,1.36],RH:[.48,-.12,1.4],cL:.6,cR:.85,stepH:0,idle:.5,slump:.6,shrug:-.2})],[41.45,P({hz:.74,lean:.28,hp:-.32,LF:[.3,.15],RF:[.25,-.15],LH:[.46,.12,1.36],RH:[.5,-.1,1.43],cL:.6,cR:.9,stepH:0,idle:.5,slump:.6,shrug:-.2}),'snap']];
KEYS.patB=[[0,P({hz:.74,lean:.35,hp:-.28,hyw:-.25,LF:[.32,.13],RF:[.28,-.13],LH:[.3,.04,1.46],RH:[.45,-.12,1.32],cL:.5,cR:.6,wfL:-.8,stepH:0,idle:.5})]];
KEYS.rep=[[0,P({hz:.56,lean:.05,hp:.0,LF:[.35,.13],RF:[.35,-.13],LH:[.3,.12,1.15],RH:[.3,-.12,1.15],cL:.4,cR:.4,stepH:0,idle:.5})],[43.0,P({hz:.56,lean:.07,hp:.1,LF:[.35,.13],RF:[.35,-.13],LH:[.3,.12,1.15],RH:[.3,-.12,1.15],cL:.4,cR:.4,stepH:0,idle:.5})]];
const repLips=t=>{const ph=Math.sin(t*17)*Math.sin(t*6.3+1);return {open:clamp(.25+.55*ph,0,1)};};

// ------------------------------------------------------------------ shots
const S={};for(const s of SY.shots)S[s.id]=s;
const T=id=>S[id].t0;
function hideAll(){JUDGE.root.scale.setScalar(1);kirShow(false);drone.update(0,{visible:false,pos:V3(),aim:V3(1,0,0)});for(const w of WIT)w.update(0,{on:0});JUDGE.root.visible=false;for(const m of [DIR,GUARD,GUARD2,CLK_ST,CLK_EA])m.visible=false;
  for(const c of [patA,patB,rep])for(const m of Object.values(c.o))if(m&&m.isObject3D&&m.parent===scene)m.visible=false;hideHolo();NEWS.visible=false;}
function showRig(c,v=true){for(const m of Object.values(c.o))if(m&&m.isObject3D&&m.parent===scene)m.visible=v;}
let POST=null;   // per-shot 2D overlay
function renderFrame(t){
  cache.clear();hideAll();POST=null;
  const sh=shotAt(t), u=t-sh.t0, d=sh.t1-sh.t0, idle=AS.idleAt(t,1);
  HOME.K=kHome(t);
  let cam0=null;
  const R=SHOT[sh.id]||SHOT._default;
  cam0=R(t,u,d,sh)||{eye:V3(3,0,1.5),tgt:V3(0,0,1),lens:30};
  const dr=idle.camDrift, k=cam0.drift??.012;
  const eye=cam0.eye.clone().add(V3(dr[0]*k,dr[1]*k,dr[2]*k)), tgt=cam0.tgt.clone().add(V3(dr[1]*k*.5,dr[0]*k*.5,0));
  if(cam0.shake)eye.add(cam0.shake);
  look(eye,tgt,cam0.lens,cam0.roll||0);
  if(cam0.before)cam0.before();
  finish(t,cam0.speed||0);
  if(INKC._saved){INKC.copy(INKC._saved);INKC._saved=null;}
  if(POST)POST(t,u,d);
}
function kirPose(t){kirShow(true);return poseChar(kir,t);}
const SHOT={};
SHOT._default=(t,u)=>{useSet('interrogation_room');return {eye:V3(2,0,1.4),tgt:V3(0,0,1),lens:30};};
// ---- s001: top-down on the table, slow pull up; the file builds item by item; drone scans the face (red line)
SHOT.c03_s001=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.04,tense:u>.42&&u<.8?1:0});
  if(u>.42&&u<.6)IR.table.position.z=.012*Math.sin((u-.42)*60)*(1-(u-.42)/.18);else IR.table.position.z=0;
  const J=kirPose(t);
  const hc=J.hc;const a=t*1.6;drone.update(t,{pos:hc.clone().add(V3(.38+.08*Math.cos(a),.42*Math.sin(a)-.05,.12)),aim:hc,focus:.9,scan:{a:hc.clone().add(V3(.2,-.17,.18-.36*((u*.8)%1))),b:hc.clone().add(V3(.2,.17,.18-.36*((u*.8)%1))),width:.004}});
  const items=[0,.85,1.59].filter(x=>u>=x).length;
  HP.file.m.visible=true;HP.file.at(V3(.62,0,.98),V3(.62,0,3),V3(-1,0,0));
  HP.file.draw('f'+items+(u>2?'b':''),(x,W2,H2)=>{holoFrame(x,W2,H2,'HELIX SECURITY · CASE 0417-K');x.font='700 46px "DejaVu Sans", sans-serif';x.fillStyle=HC(.95);
    if(items>=1){x.fillText('NAME: KIRITO',40,110);}
    if(items>=2){kiritoPortrait(x,W2-170,H2*.52,190,{bg:'rgba(80,150,180,.5)'});}
    if(items>=3){x.strokeStyle=HC(.9);x.lineWidth=3;x.strokeRect(40,170,330,180);x.font='700 26px "DejaVu Sans", sans-serif';x.fillText('EMPLOYEE BADGE',60,210);x.fillText('ID 7731-04',60,250);
      x.save();x.translate(320,300);x.scale(.5,.5);x.strokeStyle=HC(.95);x.lineWidth=7;x.beginPath();x.arc(0,0,40,0,7);x.stroke();x.beginPath();x.ellipse(0,0,70,18,-.35,0,7);x.stroke();x.restore();
      x.font='700 22px "DejaVu Sans", sans-serif';x.fillText('HELIX DYNAMICS',60,330);}
  });
  const p=u/d;
  POST=(t,u,d)=>{if(u>d-.33)redBeamWipe((u-(d-.33))/.33);};
  return {eye:V3(.66+.05*p,-.62-.1*p,2.05+.32*ez(u,0,d)),tgt:V3(.42,0,.86),lens:30};};
// ---- s002 (+s003): close-up through the crimes hologram; three charges burn red, one per lunge; chalk "11"; impact frame on the third
SHOT.c03_s002=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.03,tense:CH.some(c=>t>=c&&t<c+.3)?1:0});
  const J=kirPose(t);const hc=J.hc;
  const lines=['Illegal interplanetary trafficking.','Unauthorized export of biological material.','Crimes against eleven civilizations.'];
  const burn=CH.filter(c=>t>=c).length;const unroll=eo(u,0,.9);
  HP.crimes.m.visible=true;HP.crimes.at(V3(.52,.12,1.02),V3(2,.12,1.02));HP.crimes.m.scale.setScalar(.7);
  HP.crimes.draw('c'+Math.floor(unroll*20)+'_'+burn,(x,W2,H2)=>{holoFrame(x,W2,H2,'CHARGES');x.font='18px "DejaVu Sans Mono", monospace';
    const r=rng(4);for(let i=0;i<Math.floor(unroll*26);i++){x.fillStyle=HC(.35+r()*.3);let s='';for(let k=0;k<44;k++)s+=String.fromCharCode(0x2200+Math.floor(r()*200));x.fillText(s,24,70+i*19);}
    for(let i=0;i<burn;i++){x.fillStyle='rgba(20,0,0,.85)';x.fillRect(16,120+i*110,W2-32,80);x.fillStyle='#ff4a3a';x.font='800 36px "DejaVu Sans", sans-serif';x.fillText(lines[i],30,172+i*110);}});
  const sz=t>=CH[0]-.2?ez(t,CH[0]-.2,CH[0]):0;
  const hitAge=t-CH[2];
  POST=(t,u,d)=>{if(hitAge>=0&&hitAge<2/30)impactFrame();if(t>=CH[2]+.05){const [x,y]=project(V3(.72,.15,.79));chalkText('11',x,y,70,ez(t,CH[2]+.05,CH[2]+.4),-.1);}};
  return {eye:V3(1.75-.45*sz,-.18,1.18),tgt:V3(.05,0,1.1),lens:32+14*sz,shake:hitAge>=0&&hitAge<.3?shake(t,.02*(1-hitAge/.3)):null};};
// ---- s004: insert, a wall of transaction slips stamping signatures, flying at the lens in rows; the last stamp hits the lens
SHOT.c03_s004=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{lamp:.6});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.04});kirPose(t);
  const cam=V3(1.7,0,1.15);
  SLIPS.forEach((s,i)=>{const row=Math.floor(i/7),col=i%7,start=row*.32+col*.04;const k=u-start;s.m.visible=k>0;if(k<=0)return;
    const z=1.15+(row%3-1)*.2+(Math.floor(row/3))*.08,y=(col-3)*.29,x=.5+Math.min(1.05,k*.7)+(row*.0);s.at(V3(x,y,z),V3(x+3,y,z));
    s.draw(i+'_'+(k>.18?1:0),(xx,W2,H2)=>{const r=rng(i+3);holoFrame(xx,W2,H2,'TX#'+(48210+i*37));xx.font='16px "DejaVu Sans Mono", monospace';xx.fillStyle=HC(.7);xx.fillText('HELIX CARGO '+['BIO','MIN','ORG'][i%3]+'-'+(100+i),14,64);xx.fillText('₵ '+(r()*9e5|0).toLocaleString('en'),14,88);
      if(k>.18){xx.strokeStyle='#ffffff';xx.lineWidth=3;xx.beginPath();xx.moveTo(130,120);for(let q=0;q<9;q++)xx.lineTo(130+q*12,112+((q*37)%3)*8-(q%2)*10);xx.stroke();xx.fillStyle='rgba(255,255,255,.9)';xx.font='700 14px sans-serif';xx.fillText('K.',112,124);}});});
  const last=d-.3;
  POST=(t,u,d)=>{if(u>last){const k=(u-last)/.3;g.fillStyle=`rgba(220,250,255,${k*.9})`;g.fillRect(0,0,RW,RH);g.strokeStyle='#ffffff';g.lineWidth=12;g.beginPath();g.ellipse(RW/2,RH/2,RW*(.2+k*.5),RH*(.3+k*.6),0,0,7);g.stroke();}};
  return {eye:cam,tgt:V3(0,0,1.15),lens:34,drift:.006};};
// ---- s005: fourteen hologram witnesses snap on, all point at him; he throws his weight sideways, the chair skids
SHOT.c03_s005=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{chairY:chairOff(t).y});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.05,tense:t>9.78&&t<10.4?1:0});const J=kirPose(t);
  const tg=J.hc.clone().add(V3(0,0,-.3));
  WIT.forEach((w,i)=>{const on=u>i*.09;const a=-1.3+i/13*2.6,R=1.9;const pos=V3(.3+Math.cos(a)*R*.55+.9,Math.sin(a)*R,.55+(i%2)*.18);
    w.update(t,{pos,face:J.hc,target:tg,on:on?1:0,u:spring(u,i*.09+.04,i*.09+.2),tear:u-i*.09<.12?1:0});});
  POST=(t,u,d)=>{const n=Math.min(14,Math.floor(u/.09)+1);textC('WITNESS '+n,RW*.5,RH*.1,56,'rgba(160,240,255,.95)','800','center','#60d0ff');
    if(u>d-.2){const k=(u-(d-.2))/.2;g.fillStyle=`rgba(0,0,0,${k})`;g.fillRect(0,0,RW,RH);}};
  const whip=ez(u,d-.22,d);
  return {eye:V3(-.35,-2.05,1.35),tgt:V3(.9+1.0*whip,.25+1.5*whip,1.05),lens:22,speed:whip};};
// ---- s006: close-up on the hologram phone and inbox: the video crumbles into pixels, then the email; his first angry face behind
SHOT.c03_s006=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{chairY:chairOff(t).y});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.04});const J=kirPose(t);
  const v1=wordAt('exist',11.12),v2=wordAt('email',11.12);
  HP.phone.m.visible=true;HP.phone.at(V3(.55,.13,1.12),V3(3,.13,1.12));HP.mail.m.visible=true;HP.mail.at(V3(.55,-.22,1.1),V3(3,-.22,1.1));
  const c1=clamp((t-v1)/.9,0,1),c2=clamp((t-v2)/.9,0,1);
  HP.phone.draw('p'+Math.floor(c1*24),(x,W2,H2)=>{holoFrame(x,W2,H2,'SENT · 23:41');const r=rng(2);
    if(c1<1){x.fillStyle=HC(.25);x.fillRect(30,70,W2-60,300);x.fillStyle=HC(.9);x.beginPath();x.moveTo(W2/2-30,180);x.lineTo(W2/2+40,220);x.lineTo(W2/2-30,260);x.fill();x.font='22px "DejaVu Sans Mono", monospace';x.fillText('VID_0413.mp4',40,410);}
    if(c1>0){x.globalCompositeOperation='destination-out';for(let i=0;i<4000*c1;i++)x.fillRect(r()*W2,r()*H2,8,8);x.globalCompositeOperation='source-over';for(let i=0;i<200*c1;i++){x.fillStyle=HC(.8);x.fillRect(W2*r()+c1*200*r(),H2*r()-c1*80,6,6);}}
    if(c1>.6){x.fillStyle='#ff6a5a';x.font='800 40px "DejaVu Sans", sans-serif';x.fillText('FILE NOT FOUND',40,480);}});
  HP.mail.draw('m'+Math.floor(c2*24),(x,W2,H2)=>{holoFrame(x,W2,H2,'OUTBOX');const r=rng(5);
    if(c2<1){x.fillStyle=HC(.9);x.font='22px "DejaVu Sans Mono", monospace';x.fillText('To: police.tips@...',24,90);x.fillText('Re: Helix evidence',24,124);x.fillText('[attachment] 1',24,158);}
    if(c2>0){x.globalCompositeOperation='destination-out';for(let i=0;i<3000*c2;i++)x.fillRect(r()*W2,r()*H2,7,7);x.globalCompositeOperation='source-over';}
    if(c2>.6){x.fillStyle='#ff6a5a';x.font='800 40px "DejaVu Sans", sans-serif';x.fillText('0 MESSAGES',24,220);}});
  POST=(t,u,d)=>{if(u>d-.45)particleWipe((u-(d-.45))/.45,'rgba(150,235,255,',6);};
  return {eye:V3(1.75,-.12,1.2),tgt:V3(.1,-.02,1.14),lens:36};};
// ---- s007: wide from behind the hero onto the observation glass: the Director in the doorway behind it (STAND-IN), reflections overlap
SHOT.c03_s007=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{obs:9,chairY:chairOff(t).y,glassAlpha:.5});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.05});kirPose(t);
  DIR.visible=true;DIR.position.set(-3.9,.95,0);DIR.rotation.z=-.2;
  POST=(t,u,d)=>{if(u>d-.3){g.fillStyle=`rgba(0,0,0,${(u-(d-.3))/.3*.8})`;g.fillRect(0,0,RW,RH);}};
  return {eye:V3(1.25,.55,1.5),tgt:V3(-1.3,.2,1.45),lens:26};};
// ---- s008: over the Director's shoulder (STAND-IN), a star map: red question marks pop over planets, outline lines converge on Earth
SHOT.c03_s008=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{obs:7,glassAlpha:.4});DIR.visible=true;DIR.position.set(-2.4,.35,0);DIR.rotation.z=.35;
  HP.map.m.visible=true;HP.map.at(V3(-3.3,-.6,1.65),V3(0,-.6,1.65));
  const n=Math.floor(eo(u,.2,d-.6)*9);
  HP.map.draw('mp'+n+'_'+Math.floor(u*6),(x,W2,H2)=>{holoFrame(x,W2,H2,'TRADE ROUTES · EARTH EXPORTS');const r=rng(9);const E=[W2*.5,H2*.55];
    x.fillStyle='#7fd0ff';x.beginPath();x.arc(...E,22,0,7);x.fill();x.font='700 22px sans-serif';x.fillText('EARTH',E[0]-34,E[1]+50);
    for(let i=0;i<9;i++){const a=i/9*6.283+.3,rr=280+r()*120,p=[E[0]+Math.cos(a)*rr*1.3,E[1]+Math.sin(a)*rr*.7];x.fillStyle=HC(.8);x.beginPath();x.arc(...p,10+r()*10,0,7);x.fill();
      if(i<n){x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.moveTo(...p);const k=clamp(u*1.4-i*.12,0,1);x.lineTo(p[0]+(E[0]-p[0])*k,p[1]+(E[1]-p[1])*k);x.stroke();
        x.fillStyle='#ff4a3a';x.font='900 46px sans-serif';x.fillText('?',p[0]-12,p[1]-18);}}});
  const wh=ez(u,d-.25,d);
  return {eye:V3(-.9+.3*ez(u,0,d),1.4,2.0),tgt:V3(-3.3,-.6+1.2*wh,1.6),lens:30,speed:wh};};
// ---- s009: close-up, the target bracket snaps shut over his chest; he throws himself at the glass, the cuffs stop him a hand short
SHOT.c03_s009=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{chairX:chairOff(t).x,chairY:chairOff(t).y,glassAlpha:.45});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.02,tense:u>.3?1:0});const J=kirPose(t);
  const ch=J.neck.clone().add(V3(0,0,-.12));
  POST=(t,u,d)=>{const [x,y]=project(ch);brackets(x,y,RH*.2,ez(u,.1,.75));if(u>d-.2){g.fillStyle=`rgba(0,0,0,${(u-(d-.2))/.2})`;g.fillRect(0,RH*(1-(u-(d-.2))/.2),RW,RH);}};
  return {eye:V3(-1.3,-1.75,1.25),tgt:V3(-.8,-.55,1.12),lens:24};};
// ---- s010: insert, two holograms side by side on the table: left the chalk outline of a body with flashes and rising "?"; right a cell door closes, the flashes stop
SHOT.c03_s010=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{lamp:.8});
  HP.left.m.visible=HP.right.m.visible=true;HP.left.at(V3(.6,-.25,1.0),V3(2.5,-.25,1.15));HP.right.at(V3(.6,.25,1.0),V3(2.5,.25,1.15));
  const dc=eo(u,1.1,1.6);
  HP.left.draw('L'+Math.floor(u*8),(x,W2,H2)=>{holoFrame(x,W2,H2,'WHISTLEBLOWER DEAD');x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=4;x.beginPath();x.arc(W2*.5,H2*.4,34,0,7);x.moveTo(W2*.5,H2*.47);x.lineTo(W2*.5,H2*.72);x.moveTo(W2*.3,H2*.5);x.lineTo(W2*.7,H2*.55);x.moveTo(W2*.5,H2*.72);x.lineTo(W2*.36,H2*.9);x.moveTo(W2*.5,H2*.72);x.lineTo(W2*.66,H2*.88);x.stroke();
    const r=rng(Math.floor(u*8));for(let i=0;i<3;i++){x.fillStyle='rgba(255,255,255,.9)';const fx=60+r()*(W2-120),fy=80+r()*80;x.beginPath();x.arc(fx,fy,14,0,7);x.fill();}
    x.fillStyle='#ff6a5a';x.font='900 40px sans-serif';for(let i=0;i<5;i++)x.fillText('?',60+i*90,H2*.95-((u*120+i*60)%260));});
  HP.right.draw('R'+Math.floor(dc*12),(x,W2,H2)=>{holoFrame(x,W2,H2,'TRAFFICKER JAILED');x.strokeStyle=HC(.95);x.lineWidth=5;const w=(W2-80)*dc;x.strokeRect(40,70,W2-80,H2-110);x.fillStyle=HC(.35);x.fillRect(40,70,w,H2-110);
    for(let i=0;i<6;i++){x.fillStyle=HC(.9);x.fillRect(40+i*(w/6),70,4,H2-110);}if(dc<.9){const r=rng(3);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(80+r()*300,100,12,0,7);x.fill();}});
  POST=(t,u,d)=>{if(u>d-.25){const k=eo(u,d-.25,d);wipeBar(k,'#0b1418',-1);}};
  return {eye:V3(1.6,0,1.42),tgt:V3(.58,0,1.0),lens:30};};
// ---- s011 (+s012): the right hologram: the door clangs, every "?" pops, chalk check; then on the glass: the Director nods (STAND-IN), the light goes off, the headbutt
SHOT.c03_s011=(t,u,d)=>{useSet('interrogation_room');
  const nod=1.0,off=1.35;const obs=u<off?7:u<off+.1?7*(1-(u-off)/.1):0;
  IR.update(t,{obs,glassAlpha:.45,chairX:chairOff(t).x,chairY:chairOff(t).y,crack:t>=HB[1]?eo(t,HB[1],HB[1]+.15):0});
  if(u<.95){HP.right.m.visible=true;HP.right.at(V3(.6,.25,1.0),V3(2.5,.25,1.15));
    HP.right.draw('R2'+Math.floor(u*10),(x,W2,H2)=>{holoFrame(x,W2,H2,'TRAFFICKER JAILED');x.strokeStyle=HC(.95);x.lineWidth=5;x.strokeRect(40,70,W2-80,H2-110);x.fillStyle=HC(.35);x.fillRect(40,70,W2-80,H2-110);for(let i=0;i<6;i++){x.fillStyle=HC(.9);x.fillRect(40+i*((W2-80)/6),70,4,H2-110);}
      const r=rng(8);for(let i=0;i<6;i++){const k=clamp(u*3-i*.25,0,1);if(k<.5){x.fillStyle='#ff6a5a';x.font='900 40px sans-serif';x.fillText('?',60+r()*(W2-120),120+r()*(H2-200));}else if(k<.8){x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;x.beginPath();x.arc(80+i*60,150+i*30,22*(k-.4)*3,0,7);x.stroke();}}});
    POST=(t,u,d)=>{if(u>.45&&u<.95){const [x,y]=[RW*.62,RH*.5];g.save();g.strokeStyle='rgba(245,245,240,.95)';g.lineWidth=16;g.lineCap='round';const k=ez(u,.45,.75);g.beginPath();g.moveTo(x-90,y);g.lineTo(x-90+60*Math.min(1,k*2),y+60*Math.min(1,k*2));if(k>.5)g.lineTo(x-30+150*(k-.5)*2,y+60-170*(k-.5)*2);g.stroke();g.restore();}};
    return {eye:V3(1.2,.25,1.3),tgt:V3(.6,.25,1.0),lens:36};}
  kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.0,tense:1});const J=kirPose(t);
  DIR.visible=true;DIR.position.set(-3.0,.25,0);DIR.rotation.z=0;DIR.children[1].rotation.y=u>nod&&u<nod+.35?.25*Math.sin((u-nod)/.35*Math.PI):0;DIR.visible=u<off+.15;
  const ha=t-HB[1];
  POST=(t,u,d)=>{if(ha>=0&&ha<2/30)impactFrame();};
  return {eye:V3(-1.05,-2.15,1.42),tgt:V3(-1.22,-.5,1.35),lens:30,shake:ha>=0&&ha<.35?shake(t,.03*(1-ha/.35)):null};};
// ---- s013: low angle up at the hologram judge above the table, Kirito tiny at the bottom; "TRANSFER: IMMEDIATE" stamps
const JUDGE_POS=V3(2.05,0,0);
function judgeState(t,extra={}){const lp=JL.paramsAt(t-.12);const open=lp&&lp.mouth==='o'?clamp((lp.mh||.01)/.02,0,1):0;
  return Object.assign({pos:JUDGE_POS,yaw:Math.PI,lid:.38,talk:{open},glitch:(Math.sin(t*3.1)>.92||Math.sin(t*5.7+1)>.95)?1:0,tilt:.12,gavel:ez(t,33.83,34.0)-ez(t,34.4,34.8)},extra);}
SHOT.c03_s013=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{lamp:.5,chairY:chairOff(t).y});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.05});kirPose(t);
  JUDGE.root.visible=true;JUDGE.root.scale.setScalar(1.25);JUDGE.update(t,judgeState(t));
  const st=33.9;POST=(t,u,d)=>{if(t>=st){const k=spring(t,st,st+.25);g.save();g.translate(RW*.5,RH*.82);g.rotate(-.06);g.scale(1.6-.6*k,1.6-.6*k);g.globalAlpha=Math.min(1,(t-st)*8);g.strokeStyle='#ff4a3a';g.lineWidth=8;g.strokeRect(-330,-52,660,104);textC('TRANSFER: IMMEDIATE',0,4,62,'#ff4a3a','900');g.restore();}
    if(u>d-.22){const k=(u-(d-.22))/.22;g.fillStyle=`rgba(0,0,0,${k*.7})`;g.fillRect(0,0,RW,RH);}};
  const push=ez(u,0,d);
  return {eye:V3(-1.15+.2*push,1.35,.45),tgt:V3(2.0,-.15,1.7+.15*push),lens:17+4*push,speed:ez(u,d-.22,d)};};
// ---- s014: close-up, the hero half out of his chair: "Tartarus? I don't even know what that is!"; judge glitch light on his face
SHOT.c03_s014=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{lamp:.7,chairY:chairOff(t).y});kir.setChain({mode:'anchor',point:IR.ringWorld(),slack:.0,tense:1});const J=kirPose(t);
  JUDGE.root.visible=true;JUDGE.update(t,judgeState(t,{talk:{open:0}}));
  const zm=ez(u,d-.2,d);
  return {eye:V3(.95,-.42,1.3),tgt:J.hc.clone().add(V3(0,0,-.05)),lens:36+10*zm,speed:zm,
    shake:t>37.15&&t<37.45?shake(t,.012):null};};
// ---- s015: extreme close-up, the judge's glitching mouth: "You will." -> collapses into a horizontal line of light, then a dot
SHOT.c03_s015=(t,u,d)=>{useSet('interrogation_room');IR.update(t,{lamp:.4});JUDGE.root.visible=true;
  const c=ez(u,.95,1.2)*.5+ez(u,1.22,1.42)*.5;JUDGE.update(t,judgeState(t,{collapse:c,glitch:u<.95?(Math.sin(t*23)>.3?1:0):0,lid:.5}));
  const H=V3(2.05,0,2.45);
  POST=(t,u,d)=>{if(u>d-.08){g.fillStyle='#000';g.fillRect(0,0,RW,RH);const r=8;g.fillStyle='#e8ffff';g.beginPath();g.arc(RW/2,RH/2,r,0,7);g.fill();}};
  return {eye:c>0?V3(.6,0,1.3):V3(1.2,-.04,2.33),tgt:c>0?V3(2.05,0,1.25):H.clone().add(V3(0,0,-.08)),lens:c>0?30:44};};
// ---- s016: medium, the bar: two regulars watch the TV ("TARTARUS? — NO RESULTS"); the remote click flips to his photo
function drawTV(x,W2,H2,mode,t){if(mode==='search'){x.fillStyle='#b8c2d2';x.fillRect(0,0,W2,H2);x.fillStyle='#2a3a5a';x.font='700 40px "DejaVu Sans", sans-serif';x.fillText('SEARCH',60,80);
    x.strokeStyle='#8a9ab8';x.lineWidth=4;x.strokeRect(60,110,W2-120,80);x.fillStyle='#1a1a1a';x.font='500 44px "DejaVu Sans", sans-serif';x.fillText('TARTARUS?',84,166);
    x.fillStyle='#c0392b';x.font='800 64px "DejaVu Sans", sans-serif';x.fillText('NO RESULTS',60,330);x.fillStyle='#7a8494';x.font='28px "DejaVu Sans", sans-serif';x.fillText('Try different keywords.',60,390);return;}
  x.fillStyle='#0a1a30';x.fillRect(0,0,W2,H2);
  kiritoPortrait(x,W2*.72,H2*.47,300,{bg:'#6a7a8a'});x.fillStyle='#000';x.beginPath();x.moveTo(W2*.72+150-90,H2*.47-186);x.lineTo(W2*.72+150,H2*.47-186);x.lineTo(W2*.72+150,H2*.47-96);x.closePath();x.fill();
  x.fillStyle='#b01c1c';x.fillRect(0,H2*.84,W2,H2*.16);x.fillStyle='#fff';x.font='800 34px "DejaVu Sans", sans-serif';x.fillText('HELIX EMPLOYEE KILLED RESISTING ARREST',24,H2*.93);
  x.fillStyle='#ffd040';x.fillRect(0,H2*.78,170,H2*.06);x.fillStyle='#111';x.font='800 24px sans-serif';x.fillText('BREAKING',16,H2*.825);
  x.fillStyle='rgba(255,255,255,.85)';x.font='700 24px sans-serif';x.fillText('NEWS 9  LIVE',W2-200,44);}
function tvFrame(t,mode,useRT){const k=mode+(useRT?1:0)+Math.floor(t*15);const x=BR.tvCanvas.getContext('2d');drawTV(x,1024,576,mode,t);BR.tvTex.needsUpdate=true;
  if(useRT){NEWS.visible=true;showRig(rep);rep.o.state={symp:1,lips:repLips(t)};poseChar(rep,t);newsCam.position.set(301.9,-.1,1.45);newsCam.lookAt(300,0,1.25);
    const vis=[];for(const S2 of Object.values(SETS)){const r=S2.root||S2;vis.push([r,r.visible]);r.visible=false;}const bg=scene.background;scene.background=hex('#0a1830');
    gl.setRenderTarget(BR.newsRT);gl.render(scene,newsCam);gl.setRenderTarget(null);scene.background=bg;for(const [r,v] of vis)r.visible=v;NEWS.visible=false;showRig(rep,false);}}
SHOT.c03_s016=(t,u,d)=>{useSet('bar');const flip=wordAt('earth',40.6)+.1;const mode=t<flip?'search':'news';
  tvFrame(t,mode,false);BR.update(t,{tvFlick:t>=flip&&t<flip+.06?.8:0,tvColor:mode==='search'?'#e8eeff':'#9cc4ff'});
  showRig(patA);showRig(patB);patA.o.state={mouth:'down',lid:.5,gz:-.01};patB.o.state={browUp:t>flip+.1,mouth:'flat'};poseChar(patA,t);poseChar(patB,t);
  return {eye:V3(.1,-1.2,1.45),tgt:V3(2.1,1.1,1.95),lens:24};};
// ---- s017: close-up, the TV news: his employee photo with a black ribbon, the reporter mouthing, the ticker; the screen goes black and reflects stars
SHOT.c03_s017=(t,u,d)=>{useSet('bar');tvFrame(t,'news',true);const off=u>d-.35;BR.update(t,{useRT:!off,tvFlick:off?1:0});
  BR.root.updateMatrixWorld(true);const P2=BR.tvWorld();const n=V3(0,0,1).applyQuaternion(BR.tvScreen.getWorldQuaternion(new THREE.Quaternion()));
  POST=(t,u,d)=>{if(off){const k=ez(u,d-.35,d-.15);const r=rng(4);g.fillStyle=`rgba(255,255,255,${k*.9})`;for(let i=0;i<220;i++){g.fillRect(RW*.1+r()*RW*.8,RH*.1+r()*RH*.8,2,2);}}};
  return {eye:P2.clone().addScaledVector(n,1.05+-.25*ez(u,0,d)).add(V3(0,0,-.05)),tgt:P2,lens:34};};
// ---- s018: wide, the black Helix transport tears past the Moon; orbit outlines; push toward a small round hull window
SHOT.c03_s018=(t,u,d)=>{useSet('space_transit');const x=-30+u*16;ST.update(t,{shipPos:V3(x,0,0),orbitDraw:ez(u,.2,d-.6),streaks:1-ez(u,d-.8,d)});
  const port=ST.ship.localToWorld(ST.ship.userData.port.clone());const p=ez(u,d-.9,d);
  return {eye:V3(x+9,-16,3.5).lerp(port.clone().add(V3(0,-.6,.0)),p),tgt:V3(x+1,0,0).lerp(port,p),lens:22+18*p,speed:.3+.4*p,drift:.04};};
// ---- s019: close-up through the round window: his palms on the glass, breath fogs it; slides sideways to keep the dot; sinks onto the bench (wordless)
SHOT.c03_s019=(t,u,d)=>{useSet('transport_cell');TC.update(t,{earth:V3(-.25+(-1.5*u),-40,1.4-.8*u),breath:.5+.3*Math.sin(u*5),portOpen:1});
  kir.setChain({mode:'wrists',sag:.07});const J=kirPose(t);
  const po=TC.porthole;
  return {eye:po.clone().add(V3(.04,-.55,.02)),tgt:J.hc.clone().add(V3(0,0,-.1)),lens:30};};
// ---- s020: medium, the guard (STAND-IN) bangs the bars, jabs the baton through; he springs up, grabs the bars, catches the baton; the guard laughs
SHOT.c03_s020=(t,u,d)=>{useSet('transport_cell');TC.update(t,{earth:V3(-1.9,-40,.6),doorShake:u<.3?.01*Math.sin(u*90)*(1-u/.3):0});
  kir.setChain({mode:'wrists',sag:.05});const J=kirPose(t);
  GUARD.visible=true;GUARD.position.set(1.75,-.1,0);GUARD.rotation.z=Math.PI;const arm=GUARD.userData.arm;
  const jab=ez(u,1.65,1.9)-ez(u,2.6,3.2);arm.rotation.set(0,1.1-1.25*Math.min(1,jab+(u<.4?Math.sin(u*25)*.3:0)),0);
  POST=(t,u,d)=>{if(u>d-.25){const k=eo(u,d-.25,d);g.fillStyle=`rgba(255,40,20,${k*.85})`;g.fillRect(0,0,RW*k,RH);}};
  return {eye:V3(2.45,1.15,1.75),tgt:V3(.95,-.1,1.4),lens:24,shake:u<.25?shake(t,.015*(1-u/.25)):null};};
// ---- s021/s022/s024: space_tartarus (STAND-IN until the lead's set arrives)
SHOT.c03_s021=(t,u,d)=>{useSet('space_tartarus');return {eye:V3(150-25*u,95-12*u,-6),tgt:V3(0,0,0),lens:24+6*ez(u,0,d),drift:.3};};
SHOT.c03_s022=(t,u,d)=>{useSet('space_tartarus');
  POST=(t,u,d)=>{const k=ez(u,.3,1.6);g.save();g.strokeStyle=`rgba(255,255,255,${.75*k})`;g.lineWidth=2;const cx=RW*.5,cy=RH*.52;for(let i=0;i<9;i++){const r=RW*.4*(1-i/9);g.beginPath();g.ellipse(cx,cy+i*i*3.2,r,r*.22,0,0,7);g.stroke();}
    for(let i=0;i<16;i++){const a=i/16*6.283;g.beginPath();g.moveTo(cx+Math.cos(a)*RW*.4,cy+Math.sin(a)*RW*.4*.22);g.quadraticCurveTo(cx+Math.cos(a)*RW*.1,cy+Math.sin(a)*RW*.02+120,cx,cy+260);g.stroke();}
    g.fillStyle='rgba(255,255,255,'+.9*k+')';g.font='700 26px "DejaVu Sans Mono", monospace';g.fillText('GRAVITY WELL',cx+RW*.22,cy-40);g.restore();};
  return {eye:V3(120-30*u,90,25),tgt:V3(0,0,0),lens:26,speed:ez(u,d-.2,d)};};
SHOT.c03_s024=(t,u,d)=>{useSet('space_tartarus');const k=Math.floor(u/(d/3));
  POST=(t,u,d)=>{textC(['BURNED 3 CITIES','OWNED 2 PLANETS','WANTED: 9 SYSTEMS'][k],RW*.5,RH*.86,48,'#ffffff','900');textC('STAND-IN: hull windows + prisoners (lead)',RW*.5,RH*.1,26,'rgba(255,255,255,.6)','600');};
  return {eye:V3(30+k*6,-10+k*8,4),tgt:V3(22,0,k*3-3),lens:40};};
// ---- s023: the pilot's star chart: coordinates black out one digit at a time; the redaction bar fills the frame
SHOT.c03_s023=(t,u,d)=>{useSet('transport_cell');TC.update(t,{});TC.drawNav(eo(u,.15,d-.5));
  POST=(t,u,d)=>{textC('LOCATION: ████████',RW*.5,RH*.12,44,'#ffffff','800');if(u>d-.35){const k=eo(u,d-.35,d);g.fillStyle='#000';g.fillRect(RW*.5-RW*.5*k,RH*.5-RH*.5*k*1.1,RW*k,RH*k*1.1);}};
  return {eye:V3(5.25,-.1,1.25),tgt:V3(5.98,0,1.2),lens:34,drift:.004};};
// ---- s025: medium inside the transport: the guard (STAND-IN) takes the ordinary clock down and hangs the station clock; ghost bars fade
SHOT.c03_s025=(t,u,d)=>{useSet('transport_cell');TC.update(t,{earth:null,red:.6});kir.setChain({mode:'anchor',point:TC.benchRing,slack:.1});kirPose(t);
  GUARD.visible=true;const sw=wordAt('time',63.63);const swap=ez(t,sw-1.0,sw-.2);
  GUARD.position.set(.5,.42,0);GUARD.rotation.z=Math.PI/2;
  CLK_EA.visible=true;CLK_ST.visible=swap>.5;const hook=TC.clockHook.clone();
  CLK_EA.position.copy(hook.clone().add(V3(swap*.3,-swap*.4,-swap*.5)));CLK_EA.rotation.set(Math.PI/2,0,0);setClock(CLK_EA,8*3600+20*60+t);
  CLK_ST.position.copy(hook);CLK_ST.rotation.set(Math.PI/2,0,0);setClock(CLK_ST,3*3600+t);
  POST=(t,u,d)=>{const k=1-ez(u,.2,1.6);if(k>0){g.save();g.strokeStyle=`rgba(255,255,255,${.6*k})`;g.lineWidth=3;for(let i=0;i<9;i++){const x=RW*(.1+i*.1);g.beginPath();g.moveTo(x,0);g.lineTo(x,RH);g.stroke();}g.restore();}};
  return {eye:V3(-.9,-.25,1.5),tgt:V3(.3,.75,1.72),lens:24+8*ez(u,d-.6,d)};};
// ---- s026: close-up, the old clock in the guard's hand (STAND-IN glove) ticks once; the station clock's hand spins to a blur with a white trail
SHOT.c03_s026=(t,u,d)=>{useSet('transport_cell');TC.update(t,{earth:null,red:.6});
  CLK_ST.visible=CLK_EA.visible=true;CLK_ST.position.copy(TC.clockHook);CLK_ST.rotation.set(Math.PI/2,0,0);
  const spin=ez(u,.6,1.6)*40;setClock(CLK_ST,3*3600+(u>.6?(u-.6)**2*9000:0),spin);
  CLK_EA.position.set(.3,.38,1.72);CLK_EA.rotation.set(Math.PI/2,0,-.35);setClock(CLK_EA,8*3600+20*60+(u>.4?1:0));
  GUARD2.visible=true;GUARD2.position.set(.9,.15,-.2);GUARD2.rotation.z=Math.PI*.8;
  POST=(t,u,d)=>{if(u>d-.3){const k=(u-(d-.3))/.3;g.fillStyle=`rgba(255,255,255,${k*.6})`;g.fillRect(0,0,RW,RH);}};
  return {eye:V3(.2,.18,1.78),tgt:V3(.08,.84,1.92),lens:30};};
// ---- s027: split frame: one Earth calendar page turns once; a stack of station calendars flips like a deck, counter rolls to 20; chalk; sticker
SHOT.c03_s027=(t,u,d)=>{useSet('transport_cell');TC.update(t,{earth:null,red:.6});
  POST=(t,u,d)=>{g.fillStyle='#14161b';g.fillRect(0,0,RW,RH);
    const cal=(cx,label,n,flip,col)=>{g.save();g.translate(cx,RH*.5);g.fillStyle='#2a2d33';g.fillRect(-260,-300,520,560);g.fillStyle=col;g.fillRect(-240,-280,480,110);g.fillStyle='#fff';g.font='800 46px "DejaVu Sans", sans-serif';g.textAlign='center';g.fillText(label,0,-210);
      g.fillStyle='#f4efe2';g.fillRect(-240,-170,480,400);g.fillStyle='#1a1612';g.font='900 200px "DejaVu Sans", sans-serif';g.fillText(String(n),0,110);
      if(flip>0&&flip<1){g.save();g.transform(1,0,0,1-flip*2>0?1-flip*2:0,0,0);g.restore();g.fillStyle='rgba(244,239,226,'+(1-flip)+')';g.fillRect(-240,-170+400*flip,480,30);}g.restore();};
    const e=ez(u,.3,.8);cal(RW*.27,'EARTH',e>.5?2027:2026,e,'#3a6ab0');
    const n=Math.min(20,Math.floor(ez(u,.35,2.0)**.7*20));cal(RW*.73,'TARTARUS',n,(u*12)%1,'#b0302a');
    g.fillStyle='#000';g.fillRect(RW*.5-4,0,8,RH);
    chalkText('1 YEAR = 20 YEARS',RW*.5,RH*.93,54,ez(u,1.2,2.2));
    sticker(u-1.4,d-1.4,'×20','Tartarus rule');};
  return {eye:V3(0,0,1.4),tgt:V3(0,1,1.4),lens:30};};
// ---- s028: close-up, his face reflected in the porthole; an outline ghost of him ages beside it and dissolves; the scanner keeps reading 22
SHOT.c03_s028=(t,u,d)=>{useSet('transport_cell');const sw=(u*.9)%1;TC.drawScan(['AGE: 22','AGE: 22 · 22','AGE: 22 · 22 · 22'][Math.min(2,Math.floor(u/1.5))],sw);TC.update(t,{earth:null,red:.6});
  kir.setChain({mode:'anchor',point:TC.benchRing,slack:.1});const J=kirPose(t);
  const age=ez(u,.8,3.2),fade=ez(u,3.6,4.6);
  POST=(t,u,d)=>{const [x,y]=project(J.hc);const s=RH*.22;g.save();g.translate(x+s*2.3,y+s*.25*age);g.globalAlpha=(1-fade)*ez(u,.4,1);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;
    g.beginPath();g.arc(0,0,s,0,7);g.stroke();for(const sd of [-1,1]){g.beginPath();g.ellipse(sd*s*.33,-s*.05,s*.12,s*.13*(1-age*.4),0,0,7);g.stroke();for(let w=0;w<3*age;w++){g.beginPath();g.moveTo(sd*s*(.48+w*.04),-s*.02+w*s*.06);g.lineTo(sd*s*(.6+w*.04),s*.02+w*s*.06);g.stroke();}}
    g.beginPath();g.moveTo(-s*.2,s*.38+age*s*.05);g.quadraticCurveTo(0,s*.33,s*.2,s*.38+age*s*.05);g.stroke();for(let w=0;w<4*age;w++){g.beginPath();g.moveTo(-s*.4,-s*.55+w*s*.08);g.quadraticCurveTo(0,-s*.6+w*s*.08,s*.4,-s*.55+w*s*.08);g.stroke();}
    g.beginPath();g.moveTo(-s*.4,s*.9);g.quadraticCurveTo(-s*.2*(1+age),s*1.2+age*s*.3,0,s*1.25);g.stroke();
    if(fade>0){const r=rng(3);for(let i=0;i<120*fade;i++){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(r()*s*3-s*1.5+fade*s*r(),r()*s*3-s*1.5-fade*s,3,3);}}g.restore();
    if(u>d-.3){const k=(u-(d-.3))/.3,xx=RW*k;const gr=g.createLinearGradient(xx-100,0,xx+100,0);gr.addColorStop(0,'rgba(80,200,255,0)');gr.addColorStop(.5,'rgba(170,240,255,.95)');gr.addColorStop(1,'rgba(80,200,255,0)');g.fillStyle=gr;g.fillRect(xx-100,0,200,RH);}};
  return {eye:V3(.55,.05,1.3),tgt:J.hc.clone().add(V3(.1,0,-.06)),lens:28};};
// ---- s029: close-up, the machine arm burns 417 into the door plate; "It means forever." lands on the ∞; he punches the door once, it doesn't shake
SHOT.c03_s029=(t,u,d)=>{useSet('transport_cell');const b=ez(u,.2,2.6);TC.drawPlate(b,b<1?1:Math.max(0,1-(u-2.6)));TC.update(t,{earth:null,red:.6});
  const inf=wordAt('forever',78.42);const close=t<inf-.05;
  kir.setChain({mode:'wrists',sag:.05});const J=kirPose(t);
  const pw=TC.plateWorld();
  const ha=t-PUN;
  POST=(t,u,d)=>{if(u<2.6){const [x,y]=project(pw.clone().add(V3(-.01,.2-.4*b,0)));g.save();g.fillStyle='rgba(255,180,90,.95)';const r=rng(Math.floor(t*30));for(let i=0;i<24;i++){g.fillRect(x+(r()-.5)*40,y+(r()-.3)*40,3,3);}g.beginPath();g.arc(x,y,10,0,7);g.fill();g.restore();}
    if(!close){const [x,y]=project(pw.clone().add(V3(-.01,0,-.11)));g.save();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=4;g.beginPath();g.ellipse(x,y,110*ez(t,inf,inf+.2)+30,40,0,0,7);g.stroke();g.restore();}
    if(u>d-.2){const k=(u-(d-.2))/.2;g.fillStyle=`rgba(0,0,0,${k})`;g.fillRect(0,0,RW,RH);}};
  if(close)return {eye:pw.clone().add(V3(-.5,-.42,.08)),tgt:pw.clone().add(V3(0,0,-.02)),lens:34};
  return {eye:V3(-.15,-.6,1.2),tgt:V3(1.0,.3,1.0),lens:26,shake:ha>=0&&ha<.12?shake(t,.004):null};};
// ---- s031: the transport slides in, the jaw doors close (teeth lock with sparks) to black; then the white outline memory: at his desk pressing Send; it shatters
const MEMORY=(()=>{const G=KIT3.group('memory');const blackM=flatM('#000000');const parts=[];
  const desk=new THREE.Mesh(new THREE.BoxGeometry(.8,1.4,.05),blackM);desk.position.set(.6,0,.75);G.add(desk);const mon=new THREE.Mesh(new THREE.BoxGeometry(.04,.55,.35),blackM);mon.position.set(.85,.1,1.05);G.add(mon);
  const lamp=new THREE.Mesh(new THREE.ConeGeometry(.12,.15,20,1,true),blackM);lamp.position.set(.8,-.45,1.25);lamp.rotation.x=Math.PI;G.add(lamp);
  const chair=new THREE.Mesh(new THREE.BoxGeometry(.45,.45,.05),blackM);chair.position.set(0,0,.45);G.add(chair);
  for(const m of [desk,mon,lamp,chair]){const ol=new THREE.Mesh(m.geometry,inkMat(.012));m.add(ol);m.layers.enable(1);parts.push(m);}G.visible=false;return G;})();
SHOT.c03_s031=(t,u,d)=>{
  if(u<1.0){useSet('docking_bay');DB.update(t,{jaw:eo(u,.15,.62),sparks:u>.55?(u-.55)*1.8:-1,shipX:-12+12*eo(u,0,.6),ramp:0});
    POST=(t,u,d)=>{if(u>.62&&u<.68)impactFrame(.5);if(u>.8){g.fillStyle=`rgba(0,0,0,${(u-.8)/.2})`;g.fillRect(0,0,RW,RH);}};
    return {eye:V3(-5,-5.5,2.4),tgt:V3(-16,0,3),lens:26,shake:u>.6&&u<.85?shake(t,.08*(1-(u-.6)/.25)):null};}
  useSet('outline_void');MEMORY.visible=true;scene.background=hex('#000000');
  // memory mode: everything black, the ink hulls white
  INKC._saved=INKC.clone();INKC.set('#f4f8ff');
  kir.setChain({mode:'none'});const J=kirPose(t);
  const blackM=flatM('#000000');const swap=[];for(const m of kirParts())if(m.material&&!Array.isArray(m.material)&&!m.material.isShaderMaterial){swap.push([m,m.material]);m.material=blackM;}
  const sh=ez(u,2.3,2.85);
  POST=(t,u,d)=>{if(u<1.25){g.fillStyle=`rgba(0,0,0,${1-(u-1)/.25})`;g.fillRect(0,0,RW,RH);}if(sh>0)particleWipe(sh,'rgba(255,255,255,',11);};
  return {eye:V3(1.9,-1.4,1.55),tgt:V3(.3,0,.95),lens:30,before:()=>{finishMemo=swap;}};};
let finishMemo=null;
// ---- s032: medium: the ramp slams down into red light; guards (STAND-IN) shove him out; he jerks free, the chain snaps (impact frame 1 f), stands on the stencil
const SNAP=86.85;
SHOT.c03_s032=(t,u,d)=>{useSet('docking_bay');DB.update(t,{jaw:1,ramp:eo(u,0,.3),redK:1});MEMORY.visible=false;
  if(t<SNAP)kir.setChain({mode:'wrists',sag:.04});else kir.setChain({mode:'snapped',t0:SNAP,at:V3(-1.3,-3.0,1.0),dir:V3(-.4,-.8,.2)});
  const J=kirPose(t);
  GUARD.visible=GUARD2.visible=true;for(const [G,s] of [[GUARD,1],[GUARD2,-1]]){G.position.set(-1.3+s*.45,-1.2-.4*ez(u,.2,.6),.62);G.rotation.z=-Math.PI/2;}
  const ha=t-SNAP;
  POST=(t,u,d)=>{if(ha>=0&&ha<1/30)impactFrame();if(u<.3){}};
  return {eye:V3(-1.3+1.8,-7.6,1.5),tgt:V3(-1.3,-3.4,1.1),lens:30,shake:u>.28&&u<.5?shake(t,.05*(1-(u-.28)/.22)):(ha>=0&&ha<.15?shake(t,.02):null)};};
// restore memory-mode materials after the frame is drawn
const _finish=finish;
window.renderFrame=t=>{renderFrame(t);if(finishMemo){for(const [m,mat] of finishMemo)m.material=mat;finishMemo=null;MEMORY.visible=false;scene.background=null;}};
window.DUR=SY.duration;window.READY=true;
