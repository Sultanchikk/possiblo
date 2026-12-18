// docking_bay (tartarus c03_s031-s032): Tartarus' intake bay. The transport slides in, the jaw doors close (steel teeth lock with sparks),
// the side ramp slams down into blinding red light, two guards shove Kirito onto the floor stencil "INTAKE · LEVEL 1".
// Plan (metres, Z up): the transport parked along X at (0,0,1.6) (hull bottom z .7); its side hatch at y -1.45, x -1.3; the ramp hinges
// there and drops to the floor toward -y (foot at y -3.4); the stencil on the floor at (-1.3,-4.6); the jaw doors across the bay mouth at x = -16
// (upper jaw comes down, lower jaw rises, interlocking teeth); the far wall at x = +12; catwalks on both side walls (y +-9) at z 5.
// Clutter: deck plates with bolts and scorch marks, hazard stripes, docking clamps on hydraulic arms, cables in trays, steam vents,
// rotating red beacons, cage lamps, a guard booth window, wall stencils and Helix logos stamped in steel, sparks at the jaw seam.
// Layers: steam / sparks (fg) -> Kirito and guards on the ramp -> the ship -> catwalks and clamps -> the jaw doors / far wall in red haze.
function dockingBay417(){
  const K=KIT3, root=K.group('docking_bay'), live={};
  const deckT=K.steelTex(1024,1024,{base:'#5a5e66',plate:128,seed:101,rust:true,grime:.3,scratch:300,paint:(c,W2,H2,r)=>{
    for(let i=0;i<14;i++){const g=c.createRadialGradient(r()*W2,r()*H2,2,0,0,0);c.fillStyle=`rgba(10,8,6,${.1+r()*.2})`;c.beginPath();c.ellipse(r()*W2,r()*H2,20+r()*90,10+r()*40,r()*3,0,7);c.fill();}}});
  deckT.wrapS=deckT.wrapT=THREE.RepeatWrapping;deckT.repeat.set(8,5);
  const wallT=K.steelTex(1024,512,{base:'#4a4e56',plate:128,plateH:170,seed:102,rust:true,grime:.6,paint:(c,W2,H2)=>{K.stencil(c,'BAY 03',W2*.3,H2*.3,90);K.helix(c,W2*.75,H2*.35,140,'rgba(200,205,215,.7)',false);}});
  wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;wallT.repeat.set(4,1);
  const wallM=toon('#ffffff','#1a1c20',{map:wallT,mid:'#45484f',rimAmt:.3,rim:'#ff6a50',step:.45});
  const darkM=cel417('#2c2f35','#0b0c0e','#1a1c20',.6);
  const steelM=cel417('#9aa1ac','#2a2e35','#5e646e',.7);
  const hazT=texCanvas(512,64,(c,W2,H2)=>{for(let x=-64;x<W2;x+=64){c.fillStyle='#e0b020';c.beginPath();c.moveTo(x,0);c.lineTo(x+32,0);c.lineTo(x+64,H2);c.lineTo(x+32,H2);c.fill();c.fillStyle='#141518';c.beginPath();c.moveTo(x+32,0);c.lineTo(x+64,0);c.lineTo(x+96,H2);c.lineTo(x+64,H2);c.fill();}});
  hazT.wrapS=THREE.RepeatWrapping;
  // deck: wet-ish reflective plates
  K.floorMirror(root,30,20,-2,0,0x6a5252,deckT,'#ffffff','#1c1d20',.86,13);
  // floor stencil INTAKE · LEVEL 1 at the ramp foot
  const stT=texCanvas(1024,256,(c,W2,H2)=>{c.clearRect(0,0,W2,H2);K.stencil(c,'INTAKE · LEVEL 1',W2/2,H2/2,120);});
  K.sign(root,stT,3.2,.8,V3(-1.3,-4.7,.012),V3(0,0,1),.85,{transparent:true,glow:false,up:V3(0,1,0)});
  const footT=texCanvas(256,256,(c,W2,H2)=>{c.clearRect(0,0,W2,H2);c.fillStyle='rgba(235,235,225,.8)';for(const sx of [-1,1]){c.save();c.translate(128+sx*34,128);c.beginPath();c.ellipse(0,10,22,48,0,0,7);c.fill();c.beginPath();c.ellipse(0,-52,18,20,0,0,7);c.fill();c.restore();}});
  K.sign(root,footT,.55,.55,V3(-1.3,-4.05,.013),V3(0,0,1),.85,{transparent:true,glow:false,up:V3(0,-1,0)});
  for(const y of [-3.45,-5.25])K.sign(root,hazT,4.2,.14,V3(-1.3,y,.011),V3(0,0,1),.85,{glow:false,up:V3(0,1,0)});
  // walls, catwalks, far wall, ceiling
  for(const s of [-1,1]){K.blk(root,-2,s*10,6,30,.2,12,wallM);
    K.blk(root,-2,s*9.2,5,30,1.4,.12,darkM);for(let i=0;i<30;i++)K.cylZ(root,.025,1,steelM,-16.5+i,s*8.55,5.5);K.cylX(root,.03,30,steelM,-2,s*8.55,6.05);
    for(let i=0;i<5;i++){const b=K.blk(root,-12+i*5,s*9.6,8.2,.6,.6,.6,darkM);const l=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),flatM('#ff3020',3));l.position.set(-12+i*5,s*9.25,8.2);root.add(l);l.layers.enable(2);(live.beacons||(live.beacons=[])).push(l);}}
  K.blk(root,12.1,0,6,.2,20,12,wallM);K.blk(root,-2,0,12.1,30,20,.2,darkM);
  // guard booth with a lit window on the far wall
  K.blk(root,11.6,4,1.6,.8,2.4,3.2,darkM);K.sign(root,texCanvas(256,128,(c)=>{c.fillStyle='#2a3a4a';c.fillRect(0,0,256,128);c.fillStyle='#ffb070';c.fillRect(0,80,256,48);}),1.8,.8,V3(11.18,4,2.2),V3(-1,0,0),1.1);
  // docking clamps on hydraulic arms (hold the ship)
  for(const x of [-4,3.5])for(const s of [-1,1]){const arm=K.blk(root,x,s*3.2,2.2,.4,3.2,.4,steelM);arm.rotation.x=s*-.25;K.blk(root,x,s*1.7,1.6,.6,.5,.8,darkM);K.cylZ(root,.18,2.4,steelM,x,s*4.7,1.2);}
  // cable trays, steam vents
  for(const s of [-1,1])for(let k=0;k<3;k++)K.cylX(root,.04+k*.01,30,darkM,-2,s*(9.85-k*.08),2+k*.25);
  live.steam=[];const stmT=texCanvas(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,230,220,.55)');g.addColorStop(1,'rgba(255,230,220,0)');c.fillStyle=g;c.fillRect(0,0,128,128);});
  for(let i=0;i<26;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:stmT,transparent:true,depthWrite:false,opacity:.35}));root.add(sp);live.steam.push({sp,x:[-6,2.5,-9][i%3],y:[-6.5,-7,4][i%3],ph:i*.37});}
  // the jaw doors across the bay mouth (x = -16): upper and lower jaws with interlocking teeth, space behind them
  const jawT=K.steelTex(512,512,{base:'#3a3d44',plate:128,seed:103,rust:true,grime:.5});
  const jawM=toon('#ffffff','#121316',{map:jawT,mid:'#3a3d44',rim:'#ff5a40',rimAmt:.6,step:.45});
  live.jawU=new THREE.Group();live.jawL=new THREE.Group();root.add(live.jawU,live.jawL);
  for(const [g,sgn] of [[live.jawU,1],[live.jawL,-1]]){const slab=new THREE.Mesh(new THREE.BoxGeometry(1.2,20,6.5),jawM);slab.position.set(-16,0,sgn*3.4);g.add(slab);slab.layers.enable(1);slab.castShadow=true;
    for(let i=0;i<10;i++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(.7,1.3,4).rotateX(sgn>0?Math.PI/2:-Math.PI/2),steelM);tooth.position.set(-16,-9+i*2+(sgn>0?0:1),sgn*(-.05)+(sgn>0?-.6:.6));tooth.rotation.z=Math.PI/4;g.add(tooth);tooth.layers.enable(1);}}
  live.space=K.sign(root,texCanvas(512,256,(c,W2,H2)=>{c.fillStyle='#050205';c.fillRect(0,0,W2,H2);const r=rng(4);for(let i=0;i<300;i++){c.fillStyle=`rgba(255,255,255,${r()})`;c.fillRect(r()*W2,r()*H2,1.5,1.5);}const g=c.createRadialGradient(W2*.7,H2*.6,0,W2*.7,H2*.6,200);g.addColorStop(0,'rgba(255,80,40,.7)');g.addColorStop(1,'rgba(255,40,20,0)');c.fillStyle=g;c.fillRect(0,0,W2,H2);}),40,20,V3(-17.5,0,6),V3(1,0,0),.9,{glow:false});
  // sparks at the jaw seam (when the teeth lock)
  const spN=160,spP=new Float32Array(spN*3);const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(spP,3));
  live.sparks=new THREE.Points(spG,new THREE.PointsMaterial({color:0xffc070,size:.09,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));root.add(live.sparks);live.sparks.layers.enable(2);
  const spR=rng(77),spS=Array.from({length:spN},()=>[spR()*20-10,spR()*2-1,spR()*3,spR()*2-.5,spR()]);
  // the ship and its ramp
  live.ship=helixTransport417(root);live.ship.position.set(0,0,1.6);
  live.ramp=new THREE.Group();live.ramp.position.set(-1.3,-1.45,.72);root.add(live.ramp);   // hinge at the hatch sill
  const rampT=K.steelTex(256,512,{base:'#6a6e76',plate:0,seed:104,grime:.4,paint:(c,W2,H2)=>{c.fillStyle='rgba(0,0,0,.4)';for(let y=10;y<H2;y+=28)c.fillRect(10,y,W2-20,6);}});
  const rp=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.1,.08),toon('#ffffff','#202226',{map:rampT,rimAmt:.4,rim:'#ff6a50',step:.45}));rp.position.set(0,-1.05,0);live.ramp.add(rp);rp.layers.enable(1);rp.castShadow=rp.receiveShadow=true;
  for(const s of [-1,1]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.05,2.1,.12),steelM);rl.position.set(s*.66,-1.05,.06);live.ramp.add(rl);rl.layers.enable(1);}
  const hatch=K.blk(root,-1.3,-1.42,1.35,1.3,.04,1.25,flatM('#ff5a3a',1.4),{glow:true});   // the open hatch glows red inside
  live.rampAt=(u)=>{live.ramp.rotation.x=-(1-u)*1.57+u*.35;};   // u 0 = up (closed), 1 = down on the floor
  live.rampPoint=(k)=>live.ramp.localToWorld(V3(0,-2.1*k,.05));
  // light: blinding red from the bay, cold white top over the ramp, rotating red beacons
  const red=new THREE.SpotLight(hex('#ff3a2a'),160,40,.75,.5,1.2);red.position.set(-14,-3,6);red.target.position.set(-1,-3.5,0);root.add(red,red.target);red.castShadow=true;red.shadow.mapSize.set(1024,1024);live.red=red;
  const red2=new THREE.PointLight(hex('#ff2a1a'),40,25,1.4);red2.position.set(-6,-7,3);root.add(red2);
  const top=new THREE.SpotLight(hex('#e8eeff'),60,12,.45,.5,1.4);top.position.set(-1.3,-4,9);top.target.position.set(-1.3,-4,0);root.add(top,top.target);live.top=top;
  K.beam(root,V3(-1.3,-4,9),V3(-1.3,-4,.05),.3,1.6,'#ffd8d0',.04);
  K.dust(root,700,[-8,4,-8,2,.2,6],'#ffb0a0',.02,.5,12);
  live.update=(t,o={})=>{
    const j=o.jaw??0;live.jawU.position.z=(1-j)*7;live.jawL.position.z=-(1-j)*4.5;
    live.ship.userData.update(t);if(o.shipX!==undefined)live.ship.position.x=o.shipX;
    live.rampAt(o.ramp??1);
    for(const b of live.beacons)b.visible=Math.sin(t*6+b.position.x)>0;
    for(const s of live.steam){const k=((t*.35+s.ph)%1);s.sp.position.set(s.x+k*.6,s.y,.2+k*3);s.sp.scale.setScalar(.6+k*2.2);s.sp.material.opacity=.35*(1-k);}
    const sk=o.sparks??-1;live.sparks.visible=sk>=0&&sk<1.2;
    if(live.sparks.visible){for(let i=0;i<spN;i++){const [x,y,v,vz,ph]=spS[i];const a=Math.max(0,sk-ph*.2);spP.set([-15.3+v*a*1.5,x+y*a,.0+vz*a*3-4.9*a*a],i*3);}spG.attributes.position.needsUpdate=true;live.sparks.material.opacity=1-sk/1.2;}
    red.intensity=160*(o.redK??1);
  };
  live.root=root;return live;
}
