// transport_cell (tartarus c03_s019-s029): the narrow cell on the Helix transport.
// Plan (metres, Z up): cell x -1.3..1.15, y -.85...85, z 0..2.3. The round porthole in the -y wall at (-.25,-.85,1.5), r .27,
// with the bench under it (Kirito sits at (-.25,-.5), facing +y when on the bench); the barred door at x = 1.15 (lower half a steel plate
// with the "417 / SENTENCE: ∞" door plate, upper half bars) with the corridor beyond (the guard stands at x 1.6); the wall-clock hook on the
// +y wall at (.05,.85,1.75); the medical scanner window in the +y wall at (.75,.85,1.45) (AGE 22); a cage lamp in the ceiling.
// Outside the porthole: a starfield shell, the receding Earth dot, later the red star (light through the porthole turns red).
// The cockpit nav console for c03_s023 is a separate corner at x = 6.
// Clutter list: riveted wall plates with grime, a fold-down bench with a worn pad and chain mounts, a floor grate, a drain gutter,
// pipes and a vent along the ceiling, a hazard stripe on the door sill, scratched initials on the wall, a dim cage lamp, frost on the porthole rim,
// a speaker grille, a red status LED by the door, dust in the porthole beam.
// Layers: bars (fg, from the corridor) -> Kirito -> porthole and its frame -> the space outside -> the star field.
function transportCell417(){
  const K=KIT3, root=K.group('transport_cell'), live={};
  const wallT=K.steelTex(1024,512,{base:'#6c727c',plate:170,plateH:256,seed:51,rust:true,grime:.55,paint:(c,W,H,r)=>{
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.4;c.font='22px sans-serif';c.fillStyle='rgba(255,255,255,.22)';
    for(let i=0;i<5;i++)for(let k=0;k<4;k++){const x=640+i*14,y=300;if(k<3)c.fillRect(x,y,2,26);}   // old scratched marks by a previous inmate
    c.fillText('R.K. WAS HERE',560,360);}});
  wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;
  const wallM=toon('#ffffff','#2c3038',{map:wallT,mid:'#585e69',rimAmt:0,step:.45});
  const darkM=cel417('#30353e','#0e1014','#1c2026');
  const steelM=cel417('#a3abb8','#3a404b','#6a7280',.5);
  const X0=-1.3,X1=1.15,Y=.85,Z=2.3;
  K.blk(root,X0-.05,0,Z/2,.1,2*Y,Z,wallM);                 // back wall
  K.blk(root,(X0+X1)/2,Y+.05,Z/2,X1-X0,.1,Z,wallM);        // +y wall
  K.blk(root,(X0+X1)/2,0,Z+.05,X1-X0+.2,2*Y+.2,.1,darkM);  // ceiling
  // -y wall with the round porthole: a plane with a circular alpha hole + a thick frame ring + glass
  const holeT=texCanvas(512,512,(c,W2,H2)=>{c.fillStyle='#fff';c.fillRect(0,0,W2,H2);c.fillStyle='#000';const px=(X1+.25)/(X1-X0)*W2,py=(1-1.5/Z)*H2;c.beginPath();c.ellipse(px,py,.27/(X1-X0)*W2,.27/Z*H2,0,0,7);c.fill();});
  const pwM=toon('#ffffff','#2c3038',{map:wallT,mid:'#585e69',rimAmt:0,step:.45});pwM.alphaMap=holeT;pwM.alphaTest=.5;
  const pw=K.part(root,new THREE.PlaneGeometry(X1-X0,Z),pwM,(X0+X1)/2,-Y,Z/2);pw.up.set(0,0,1);pw.lookAt(V3((X0+X1)/2,0,Z/2));pw.castShadow=true;
  const pwBack=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0+.4,Z+.4),new THREE.MeshBasicMaterial({color:0x08090b,alphaMap:holeT,alphaTest:.5,side:THREE.BackSide}));pwBack.position.set((X0+X1)/2,-Y-.06,Z/2);pwBack.up.set(0,0,1);pwBack.lookAt(V3((X0+X1)/2,0,Z/2));pwBack.scale.set((X1-X0)/(X1-X0+.4),Z/(Z+.4),1);root.add(pwBack);
  const PO=V3(-.25,-Y,1.5);live.porthole=PO;
  const frame=new THREE.Mesh(new THREE.TorusGeometry(.29,.045,14,48),steelM);frame.position.copy(PO).add(V3(0,.02,0));frame.rotation.x=Math.PI/2;root.add(frame);frame.layers.enable(1);
  for(let i=0;i<12;i++){const a=i/12*6.283,b=new THREE.Mesh(new THREE.SphereGeometry(.013,8,6),steelM);b.position.copy(PO).add(V3(Math.cos(a)*.335,.04,Math.sin(a)*.335));root.add(b);}
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.12,40,1,true),darkM);tube.material=cel417('#3a3f48','#121418');tube.material.side=THREE.BackSide;tube.position.copy(PO).add(V3(0,-.06,0));root.add(tube);
  const frostT=texCanvas(256,256,(c,W2,H2)=>{const r=rng(8);const g=c.createRadialGradient(128,128,70,128,128,128);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(220,235,255,.55)');c.fillStyle=g;c.fillRect(0,0,W2,H2);
    for(let i=0;i<120;i++){const a=r()*6.28,rr=96+r()*30;c.strokeStyle='rgba(235,245,255,.4)';c.beginPath();c.moveTo(128+Math.cos(a)*rr,128+Math.sin(a)*rr);c.lineTo(128+Math.cos(a+.05)*(rr-12-r()*12),128+Math.sin(a+.05)*(rr-12-r()*12));c.stroke();}});
  const fogT=texCanvas(256,256,(c,W2,H2)=>{const g=c.createRadialGradient(128,128,0,128,128,120);g.addColorStop(0,'rgba(230,240,255,.65)');g.addColorStop(1,'rgba(230,240,255,0)');c.fillStyle=g;c.fillRect(0,0,W2,H2);});
  const glassM=new THREE.MeshBasicMaterial({map:frostT,transparent:true,depthWrite:false,opacity:.7});
  const gl1=new THREE.Mesh(new THREE.CircleGeometry(.27,48),glassM);gl1.position.copy(PO).add(V3(0,-.01,0));gl1.rotation.x=Math.PI/2;root.add(gl1);
  const breath=new THREE.Mesh(new THREE.CircleGeometry(.16,32),new THREE.MeshBasicMaterial({map:fogT,transparent:true,depthWrite:false,opacity:0}));breath.position.copy(PO).add(V3(0,.005,0));breath.rotation.x=Math.PI/2;root.add(breath);live.breath=breath;
  // the outer shutter (slides over the porthole from outside) and its track
  const shutter=new THREE.Mesh(new THREE.BoxGeometry(.7,.03,.7),darkM);shutter.position.copy(PO).add(V3(0,-.16,0));root.add(shutter);live.shutter=shutter;
  // outside: star shell, Earth dot, the red star (all far, fog off)
  const out=new THREE.Group();root.add(out);live.outside=out;
  const r=rng(61),sp=[];for(let i=0;i<2200;i++){const a=r()*6.28,b=(r()-.5)*2.6,d=60;sp.push(V3(Math.cos(a)*Math.cos(b)*d,-Math.abs(Math.sin(a))*Math.cos(b)*d-5,Math.sin(b)*d));}
  const stars=new THREE.Points(new THREE.BufferGeometry().setFromPoints(sp),new THREE.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.9}));out.add(stars);stars.layers.enable(2);
  const dotT=texCanvas(128,128,(c,W2,H2)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(200,230,255,1)');g.addColorStop(.15,'rgba(90,150,255,1)');g.addColorStop(.3,'rgba(60,110,230,.5)');g.addColorStop(1,'rgba(40,80,200,0)');c.fillStyle=g;c.fillRect(0,0,W2,H2);});
  const earth=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,fog:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));earth.scale.setScalar(.9);out.add(earth);earth.layers.enable(2);live.earth=earth;
  const redT=texCanvas(256,256,(c,W2,H2)=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,220,180,1)');g.addColorStop(.25,'rgba(255,90,40,1)');g.addColorStop(.5,'rgba(200,30,20,.45)');g.addColorStop(1,'rgba(120,10,10,0)');c.fillStyle=g;c.fillRect(0,0,W2,H2);});
  const redStar=new THREE.Sprite(new THREE.SpriteMaterial({map:redT,fog:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));redStar.scale.setScalar(9);out.add(redStar);redStar.layers.enable(2);live.redStar=redStar;
  // bench under the porthole: steel frame, worn pad, chain mount
  K.blk(root,-.25,-.62,.44,1.3,.42,.06,steelM);
  const padT=texCanvas(256,128,(c,W2,H2)=>{const r2=rng(4);c.fillStyle='#4a4f5a';c.fillRect(0,0,W2,H2);for(let i=0;i<500;i++){c.fillStyle=`rgba(0,0,0,${r2()*.15})`;c.fillRect(r2()*W2,r2()*H2,3,3);}const g=c.createRadialGradient(W2/2,H2/2,4,W2/2,H2/2,80);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W2,H2);c.strokeStyle='rgba(0,0,0,.6)';c.setLineDash([6,5]);c.strokeRect(5,5,W2-10,H2-10);});
  K.blk(root,-.25,-.6,.49,1.2,.38,.05,toon('#ffffff','#22252b',{map:padT,rimAmt:0,step:.45}));
  for(const x of [-.82,.32])K.blk(root,x,-.62,.22,.05,.38,.44,darkM);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(.04,.01,8,20),steelM);ringB.position.set(-.25,-.82,.62);root.add(ringB);ringB.layers.enable(1);live.benchRing=ringB.position.clone();
  // the barred door at x = X1: lower steel plate with the door plate, upper bars; hinge side y = -Y
  const door=new THREE.Group();door.position.set(X1,0,0);root.add(door);live.door=door;
  const plateT=K.steelTex(512,256,{base:'#5a606a',plate:0,seed:71,grime:.5,scratch:60});
  const dp=new THREE.Mesh(new THREE.BoxGeometry(.06,1.5,.95),toon('#ffffff','#262a31',{map:plateT,rimAmt:0,step:.45}));dp.position.set(0,0,.5);door.add(dp);dp.layers.enable(1);
  for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.3,10),steelM);b.position.set(0,-.66+i*.165,1.62);b.rotation.x=0;b.rotation.set(Math.PI/2,0,0);b.rotation.set(0,0,0);b.geometry.rotateX(Math.PI/2);door.add(b);b.layers.enable(1);b.castShadow=true;}
  for(const z of [.98,2.27,1.62]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.05,1.5,.05),steelM);rl.position.set(0,0,z);door.add(rl);rl.layers.enable(1);}
  K.blk(root,X1,0,2.32,.12,1.9,.08,steelM);for(const s of [-1,1])K.blk(root,X1,s*.8,1.15,.12,.1,2.3,steelM);
  // door plate: "417" burned in by the machine arm (s029), "SENTENCE: ∞" under it
  const plC=document.createElement('canvas');plC.width=512;plC.height=320;const plX=plC.getContext('2d');
  const plTex=new THREE.CanvasTexture(plC);plTex.colorSpace=THREE.SRGBColorSpace;plTex.anisotropy=8;
  live.drawPlate=(burn=1,glow=0)=>{const c=plX,W2=512,H2=320;c.fillStyle='#b9bec6';c.fillRect(0,0,W2,H2);const r2=rng(3);for(let i=0;i<900;i++){c.fillStyle=`rgba(0,0,0,${r2()*.08})`;c.fillRect(r2()*W2,r2()*H2,30*r2(),1);}
    c.strokeStyle='#5a5f66';c.lineWidth=6;c.strokeRect(10,10,W2-20,H2-20);for(const [x,y] of [[30,30],[W2-30,30],[30,H2-30],[W2-30,H2-30]]){c.fillStyle='#6a6f76';c.beginPath();c.arc(x,y,9,0,7);c.fill();}
    c.font='700 30px "DejaVu Sans Mono", monospace';c.fillStyle='#2a2d33';c.textAlign='center';c.fillText('INMATE',W2/2,62);
    if(burn>0){c.save();c.beginPath();c.rect(0,0,W2*Math.min(1,burn),H2);c.clip();c.font='900 150px "DejaVu Sans Mono", monospace';c.fillStyle='#16181c';c.fillText('417',W2/2,205);
      if(glow>0){c.shadowColor='#ff8a30';c.shadowBlur=30;c.fillStyle=`rgba(255,140,40,${glow})`;c.fillText('417',W2/2,205);}c.restore();}
    c.font='700 34px "DejaVu Sans Mono", monospace';c.fillStyle='#2a2d33';c.fillText('SENTENCE: ∞',W2/2,282);plTex.needsUpdate=true;};
  live.drawPlate(1,0);
  const plate=new THREE.Mesh(new THREE.PlaneGeometry(.42,.26),new THREE.MeshBasicMaterial({map:plTex}));plate.position.set(-.035,.2,.62);plate.rotation.set(Math.PI/2,-Math.PI/2,0);door.add(plate);live.plate=plate;
  live.plateWorld=()=>door.localToWorld(V3(-.035,.2,.62));
  const sill=texCanvas(256,32,(c,W2,H2)=>{for(let x=-40;x<W2;x+=32){c.fillStyle='#d8b020';c.beginPath();c.moveTo(x,0);c.lineTo(x+16,0);c.lineTo(x+32,H2);c.lineTo(x+16,H2);c.fill();c.fillStyle='#16171a';c.beginPath();c.moveTo(x+16,0);c.lineTo(x+32,0);c.lineTo(x+48,H2);c.lineTo(x+32,H2);c.fill();}});
  K.sign(root,sill,1.6,.08,V3(X1-.06,0,.005),V3(0,0,1),.8,{glow:false,up:V3(1,0,0)});
  const ledD=new THREE.Mesh(new THREE.SphereGeometry(.015,8,6),flatM('#ff3030',2.5));ledD.position.set(X1-.08,-.78,1.9);root.add(ledD);ledD.layers.enable(2);
  // corridor beyond the door (guard space), cold top light
  K.blk(root,X1+1.3,0,-.01,2.6,3,.02,darkM);K.blk(root,X1+2.6,0,1.2,.1,3,2.4,wallM);for(const s of [-1,1])K.blk(root,X1+1.3,s*1.5,1.2,2.6,.1,2.4,wallM);K.blk(root,X1+1.3,0,2.45,2.6,3,.1,darkM);
  const cor=new THREE.SpotLight(hex('#bcd4ff'),22,5,.7,.5,1.5);cor.position.set(X1+.9,0,2.35);cor.target.position.set(X1+.9,0,0);root.add(cor,cor.target);live.corLight=cor;
  // wall clock hook and the medical scanner window on the +y wall
  K.cylY(root,.012,.06,steelM,.05,Y-.03,1.98);live.clockHook=V3(.05,Y-.06,1.98);
  const scanC=document.createElement('canvas');scanC.width=512;scanC.height=256;const scX=scanC.getContext('2d');const scTex=new THREE.CanvasTexture(scanC);scTex.colorSpace=THREE.SRGBColorSpace;
  live.drawScan=(rows,sweep=-1)=>{const c=scX;c.fillStyle='#04121a';c.fillRect(0,0,512,256);c.strokeStyle='rgba(80,200,255,.25)';for(let y=0;y<256;y+=4){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke();}
    c.font='700 30px "DejaVu Sans Mono", monospace';c.fillStyle='#7fe0ff';c.fillText('MED-SCAN  417',24,44);c.font='700 56px "DejaVu Sans Mono", monospace';c.fillStyle='#bff2ff';c.fillText(rows||'AGE: 22',24,140);
    c.font='24px "DejaVu Sans Mono", monospace';c.fillStyle='#5fc0e0';c.fillText('CELL AGING: SUPPRESSED',24,210);
    if(sweep>=0){const g=c.createLinearGradient(sweep*512-40,0,sweep*512+40,0);g.addColorStop(0,'rgba(80,200,255,0)');g.addColorStop(.5,'rgba(160,240,255,.8)');g.addColorStop(1,'rgba(80,200,255,0)');c.fillStyle=g;c.fillRect(sweep*512-40,0,80,256);}
    scTex.needsUpdate=true;};
  live.drawScan('AGE: 22');
  K.blk(root,.75,Y+.01,1.45,.62,.06,.38,darkM);
  const scr=K.sign(root,scTex,.54,.27,V3(.75,Y-.025,1.45),V3(0,-1,0),1.1);live.scanScreen=scr;
  const scanLight=new THREE.PointLight(hex('#5ad0ff'),1.2,2.2,1.5);scanLight.position.set(.75,.55,1.45);root.add(scanLight);
  // pipes, vent, speaker, cage lamp
  for(const [y,z,rr] of [[.7,2.18,.035],[.6,2.2,.022]])K.cylX(root,rr,X1-X0,steelM,(X0+X1)/2,y,z);
  const cage=new THREE.Group();cage.position.set(.1,0,Z-.02);root.add(cage);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.05,14,10),flatM('#e8f0ff',1.6));bulb.position.z=-.1;cage.add(bulb);bulb.layers.enable(2);
  for(let i=0;i<6;i++){const w=new THREE.Mesh(new THREE.TorusGeometry(.075,.006,6,24,Math.PI),steelM);w.rotation.set(Math.PI/2,0,i/6*Math.PI);w.position.z=-.04;cage.add(w);}
  const top=new THREE.SpotLight(hex('#d8e4ff'),9,4,.9,.6,1.6);top.position.set(.1,0,Z-.15);top.target.position.set(.1,0,0);root.add(top,top.target);top.castShadow=true;top.shadow.mapSize.set(1024,1024);
  // porthole key: cold blue (Earth side), later red (the star); a beam with dust
  const pk=new THREE.SpotLight(hex('#9ec4ff'),30,5,.5,.6,1.3);pk.position.copy(PO).add(V3(0,-.5,.25));pk.target.position.set(-.25,.6,.6);root.add(pk,pk.target);live.portKey=pk;
  live.pbeam=K.beam(root,PO.clone().add(V3(0,.05,0)),V3(-.25,.75,.35),.25,.6,'#a8c8ff',.03);
  K.dust(root,260,[-1.1,.9,-.8,.7,.2,2.1],'#dfe8ff',.008,.5,7);
  // floor: grate in the middle, drain gutter by the wall
  const grT=texCanvas(512,512,(c,W2,H2)=>{c.fillStyle='#9aa0a8';c.fillRect(0,0,W2,H2);c.fillStyle='#14161a';for(let y=0;y<H2;y+=16)for(let x=0;x<W2;x+=16)c.fillRect(x+3,y+3,10,10);c.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<40;i++)c.fillRect(Math.random()*0+i*13%W2,(i*97)%H2,30,4);});
  grT.wrapS=grT.wrapT=THREE.RepeatWrapping;grT.repeat.set(3,2);
  K.part(root,new THREE.PlaneGeometry(X1-X0,2*Y),toon('#ffffff','#2a2d33',{map:grT,rimAmt:0,step:.45}),(X0+X1)/2,0,0);
  // cockpit nav console (c03_s023): a separate corner at x = 6
  const nav=new THREE.Group();nav.position.set(6,0,0);root.add(nav);live.nav=nav;
  const navC=document.createElement('canvas');navC.width=1024;navC.height=576;const nvX=navC.getContext('2d');const navTex=new THREE.CanvasTexture(navC);navTex.colorSpace=THREE.SRGBColorSpace;
  live.drawNav=(k)=>{const c=nvX,W2=1024,H2=576,r2=rng(12);c.fillStyle='#020a10';c.fillRect(0,0,W2,H2);
    c.strokeStyle='rgba(90,210,255,.18)';c.lineWidth=1;for(let x=0;x<W2;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,H2);c.stroke();}for(let y=0;y<H2;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(W2,y);c.stroke();}
    for(let i=0;i<160;i++){c.fillStyle=`rgba(200,240,255,${.3+r2()*.6})`;c.beginPath();c.arc(r2()*W2,r2()*H2*.8,r2()*2+.5,0,7);c.fill();}
    c.strokeStyle='rgba(120,230,255,.8)';c.setLineDash([8,8]);c.lineWidth=2;c.beginPath();c.moveTo(120,420);c.bezierCurveTo(380,300,520,320,700,200);c.stroke();c.setLineDash([]);
    c.strokeStyle='#ff5a40';c.lineWidth=3;c.beginPath();c.arc(700,200,22,0,7);c.stroke();c.beginPath();c.moveTo(670,200);c.lineTo(730,200);c.moveTo(700,170);c.lineTo(700,230);c.stroke();
    c.font='700 44px "DejaVu Sans Mono", monospace';c.fillStyle='#8fe8ff';c.fillText('DEST:',60,510);
    const digits='47°12′33″ / 08:19:52';let x=220;c.font='700 44px "DejaVu Sans Mono", monospace';
    for(let i=0;i<digits.length;i++){const ch=digits[i],w=c.measureText(ch).width;const gone=k*digits.length>i;if(gone&&ch!==' '){c.fillStyle='#000';c.fillRect(x-1,470,w+2,54);}else{c.fillStyle='#8fe8ff';c.fillText(ch,x,510);}x+=w;}
    c.font='26px "DejaVu Sans Mono", monospace';c.fillStyle='#5fb8d0';c.fillText('HELIX TRANSIT 9  ·  ROUTE: SEALED',60,56);navTex.needsUpdate=true;};
  live.drawNav(0);
  const navBody=new THREE.Mesh(new THREE.BoxGeometry(.5,1.4,.9),darkM);navBody.position.set(.25,0,.45);nav.add(navBody);navBody.layers.enable(1);
  const navScr=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.5625),new THREE.MeshBasicMaterial({map:navTex,toneMapped:false}));navScr.position.set(-.02,0,1.2);navScr.rotation.set(Math.PI/2,-Math.PI/2,0);navScr.rotation.order='XYZ';
  navScr.up.set(0,0,1);navScr.position.set(-.02,0,1.2);navScr.lookAt(V3(-1,0,1.25));nav.add(navScr);navScr.layers.enable(2);
  const bez=new THREE.Mesh(new THREE.BoxGeometry(.06,1.12,.66),steelM);bez.position.set(.02,0,1.2);nav.add(bez);bez.layers.enable(1);
  for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.02),flatM(['#3fd06a','#ffb030','#ff4040','#40a0ff'][i%4],1.5));b.position.set(-.25+0*i,-.5+i*.075,.92);b.rotation.y=-.5;nav.add(b);b.layers.enable(2);}
  const navL=new THREE.PointLight(hex('#5ad0ff'),3,2.5,1.5);navL.position.set(5.4,0,1.3);root.add(navL);
  live.update=(t,o={})=>{
    const red=o.red??0;
    pk.color.set(hex('#9ec4ff').lerp(hex('#ff4a30'),red));pk.intensity=(30+40*red)*(o.portOpen??1);
    live.pbeam.material.uniforms.col.value.set(hex('#a8c8ff').lerp(hex('#ff6040'),red));live.pbeam.material.uniforms.op.value=(.03+.03*red)*(o.portOpen??1);
    shutter.position.x=PO.x+(o.portOpen??1)*.75;
    earth.position.copy(o.earth||V3(-.25,-40,1.4));earth.visible=o.earth!==null;
    redStar.position.copy(o.star||V3(-12,-50,-4));redStar.visible=red>0.01;redStar.material.opacity=red;
    breath.material.opacity=o.breath??0;
    door.position.x=X1+(o.doorShake||0);
    ledD.visible=Math.sin(t*2.2)>-.3;
  };
  live.root=root;return live;
}
