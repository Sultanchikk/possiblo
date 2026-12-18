// interrogation_room (tartarus c03_s001-s015): a black interview room on Earth, one hard top lamp.
// Plan (metres, Z up): Kirito's chair at the origin facing +X; the steel table in front (x .17..1.07, top z .76) with a welded ring;
// the dark observation glass BEHIND him (wall x = -1.35, glass y -1.5..1.5, z .85..2.35); the observation room behind it (x -4.2..-1.4)
// with a doorway (corridor light) and a light switch; the hologram projector rings in the floor and ceiling at x = 2.05 (judge, file).
// Clutter list: quilted black wall panels with rivets, a steel door with a slot window, conduit pipes along the ceiling, the lamp on a chain
// (buzz flicker, slow sway), a corner camera with a red LED, a wall speaker grille, a floor drain, chair bolts and scuffs, a stencil "INTERVIEW 07",
// a Helix logo plate by the door, dust in the lamp beam, a polished floor that reflects the lamp, the hologram emitter strip in the table edge.
// Layers: lamp chain / table edge (fg) -> Kirito and chair -> the glass and its reflection -> the observation room -> the lit corridor beyond its door.
function interrogationRoom417(){
  const K=KIT3, root=K.group('interrogation_room'), live={};
  const wallT=K.steelTex(1024,512,{base:'#2a2d33',plate:128,plateH:256,seed:31,scratch:80,grime:.5,rust:false,paint:(c,W,H,r)=>{
    // quilted sound pads between the plates
    for(let x=0;x<W;x+=128)for(let y=0;y<H;y+=64){const g=c.createRadialGradient(x+64,y+32,4,x+64,y+32,60);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(1,'rgba(0,0,0,.25)');c.fillStyle=g;c.fillRect(x+6,y+4,116,56);}
  }});
  wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;
  const wallM=toon('#ffffff','#2a2a33',{map:wallT,mid:'#5a5c66',rimAmt:0,step:.42});
  const darkM=cel417('#2b2f37','#0d0f13','#1b1e24');
  const steelM=cel417('#a9b0bb','#3c424d','#6d7480',.6);
  const tableT=K.steelTex(512,512,{base:'#9aa1ab',scratch:420,grime:.15,seed:9,paint:(c,W,H,r)=>{
    for(let i=0;i<5;i++){c.strokeStyle='rgba(60,50,40,.18)';c.lineWidth=6;c.beginPath();c.arc(r()*W,r()*H,20+r()*20,0,7);c.stroke();}   // old cup rings
    c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.strokeRect(6,6,W-12,H-12);
    for(let i=0;i<40;i++){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(W*.5+(r()-.5)*60,H*.12+(r()-.5)*40,2+r()*3,1+r()*2,0,0,7);c.fill();}   // scrape marks round the ring
  }});
  const tableM=toon('#ffffff','#454a55',{map:tableT,mid:'#7d8591',rim:'#ffffff',rimAmt:.35,step:.5});
  // room shell
  const ZC=3.2;
  K.blk(root,3.25,0,ZC/2,.1,4.6,ZC,wallM);                          // far wall (+x)
  for(const s of [-1,1])K.blk(root,.95,s*2.25,ZC/2,4.7,.1,ZC,wallM);  // side walls
  K.blk(root,.95,0,ZC+.05,4.7,4.6,.1,darkM);                           // ceiling
  // the glass wall behind Kirito: steel around a glass opening
  K.blk(root,-1.38,0,.42,.12,4.6,.84,wallM);
  K.blk(root,-1.38,0,2.78,.12,4.6,.84,wallM);
  for(const s of [-1,1])K.blk(root,-1.38,s*1.9,1.6,.12,.8,1.6,wallM);
  for(const z of [.86,2.34])K.blk(root,-1.31,0,z,.05,3.08,.06,steelM);
  for(const s of [-1,1])K.blk(root,-1.31,s*1.52,1.6,.05,.06,1.54,steelM);
  // glass: a dark see-through reflector (alpha shader) + a tinted pane
  const gw=3.0,gh=1.46;
  const glass=new Reflector(new THREE.PlaneGeometry(gw,gh),{textureWidth:W/2,textureHeight:H/2,color:0x8a9098,clipBias:.003});
  glass.material.uniforms.alpha={value:.55};
  glass.material.fragmentShader=glass.material.fragmentShader.replace('void main() {','uniform float alpha;\nvoid main() {').replace(/gl_FragColor = vec4\( blendOverlay\( base\.rgb, color \), 1\.0 \);/,'gl_FragColor = vec4( blendOverlay( base.rgb, color ), alpha );');
  glass.material.transparent=true;glass.material.depthWrite=false;
  glass.position.set(-1.33,0,1.6);glass.rotation.set(Math.PI/2,Math.PI/2,0);glass.userData.mirror=true;root.add(glass);glass.renderOrder=5;
  live.glass=glass;
  const tint=new THREE.Mesh(new THREE.PlaneGeometry(gw,gh),new THREE.MeshBasicMaterial({color:hex('#0b1016'),transparent:true,opacity:.35,depthWrite:false}));
  tint.position.set(-1.336,0,1.6);tint.rotation.set(Math.PI/2,Math.PI/2,0);root.add(tint);live.tint=tint;
  // glass crack (c03_s011): a star of white lines, shown from a time on
  const crackT=texCanvas(512,512,(c,W2,H2)=>{const r=rng(77);c.translate(W2/2,H2/2);c.strokeStyle='rgba(240,248,255,.95)';c.lineCap='round';
    for(let i=0;i<13;i++){let a=i/13*6.28+r()*.3,x=0,y=0;c.lineWidth=2.4;c.beginPath();c.moveTo(0,0);for(let k=0;k<6;k++){a+=(r()-.5)*.5;const L=18+r()*34;x+=Math.cos(a)*L;y+=Math.sin(a)*L;c.lineTo(x,y);}c.stroke();}
    for(const rr of [26,58,96]){c.lineWidth=1.4;c.beginPath();for(let i=0;i<=26;i++){const a=i/26*6.28,q=rr*(.8+r()*.4);i?c.lineTo(Math.cos(a)*q,Math.sin(a)*q):c.moveTo(Math.cos(a)*q,Math.sin(a)*q);}c.stroke();}
    c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(0,0,7,0,7);c.fill();});
  const crack=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:crackT,transparent:true,depthWrite:false,toneMapped:false}));
  crack.position.set(-1.325,.18,1.43);crack.rotation.set(Math.PI/2,Math.PI/2,0);crack.visible=false;root.add(crack);crack.layers.enable(2);live.crack=crack;
  // observation room behind the glass
  const obsWallT=K.steelTex(512,256,{base:'#3a3f48',plate:128,seed:12,grime:.4});
  const obsM=toon('#ffffff','#20232a',{map:obsWallT,mid:'#454a55',rimAmt:0,step:.4});
  K.blk(root,-4.25,0,1.6,.1,4.6,3.2,obsM);for(const s of [-1,1])K.blk(root,-2.8,s*2.25,1.6,2.9,.1,3.2,obsM);K.blk(root,-2.8,0,3.25,2.9,4.6,.1,darkM);
  K.blk(root,-2.8,0,-.01,2.9,4.6,.02,darkM);
  // its doorway (y = 1.0) with a lit corridor beyond, a switch plate beside it, a console bench under the glass
  const doorFrame=steelM;K.blk(root,-4.2,1.0,1.05,.14,1.05,2.1,flatM('#6a5a44'));   // lit corridor seen through the door
  for(const s of [-1,1])K.blk(root,-4.17,1.0+s*.56,1.06,.1,.08,2.14,doorFrame);K.blk(root,-4.17,1.0,2.16,.1,1.2,.08,doorFrame);
  const sw=K.blk(root,-4.18,.32,1.25,.04,.09,.13,steelM);
  live.switchKnob=K.blk(root,-4.15,.32,1.27,.03,.025,.05,cel417('#e8e8e8','#777777'));
  K.blk(root,-1.75,0,.75,.6,3.2,.08,darkM);for(let i=0;i<6;i++)K.blk(root,-1.62,-1.2+i*.48,.8,.12,.14,.02,K.sign?flatM(['#2a6a3a','#6a2a2a','#2a3a6a'][i%3],1.3):darkM,{glow:true});
  const obsLight=new THREE.PointLight(hex('#f2d2a8'),9,6,1.6);obsLight.position.set(-3.2,.4,2.8);root.add(obsLight);live.obsLight=obsLight;
  const corrLight=new THREE.PointLight(hex('#ffd9a0'),5,3,1.5);corrLight.position.set(-4.0,1.0,1.6);root.add(corrLight);
  // steel door in the +y wall with a slot window, Helix plate, stencil
  const doorT=K.steelTex(256,512,{base:'#4a4f58',plate:256,plateH:512,seed:41,grime:.6,paint:(c,W2,H2)=>{c.fillStyle='#101216';c.fillRect(W2*.3,H2*.18,W2*.4,H2*.06);c.strokeStyle='rgba(255,255,255,.25)';c.strokeRect(W2*.3,H2*.18,W2*.4,H2*.06);}});
  K.blk(root,2.3,2.19,1.05,1.0,.06,2.1,toon('#ffffff','#22252b',{map:doorT,rimAmt:0,step:.45}));
  K.cylY(root,.035,.08,steelM,1.95,2.14,1.0);
  const helixT=texCanvas(256,256,(c,W2,H2)=>{c.fillStyle='#16181d';c.fillRect(0,0,W2,H2);K.helix(c,W2/2,H2*.42,150,'#c8ced8');});
  K.sign(root,helixT,.34,.34,V3(1.55,2.19,1.55),V3(0,-1,0),.65,{glow:false});
  const stT=texCanvas(1024,192,(c,W2,H2)=>{c.clearRect(0,0,W2,H2);K.stencil(c,'INTERVIEW 07',W2/2,H2/2,120);});
  K.sign(root,stT,1.6,.3,V3(1.9,-2.19,2.55),V3(0,1,0),.7,{transparent:true,glow:false});
  // conduit pipes and the lamp on its chain
  for(const [y,r] of [[-1.7,.04],[-1.58,.025],[1.75,.05]])K.cylX(root,r,4.6,steelM,.95,y,ZC-.12);
  const lampG=new THREE.Group();lampG.position.set(.55,0,ZC);root.add(lampG);live.lamp=lampG;
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.3,.26,40,1,true).rotateX(-Math.PI/2),cel417('#3b414b','#14171c','#262a31',.4));shade.material.side=THREE.DoubleSide;shade.position.z=-.8;lampG.add(shade);shade.layers.enable(1);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.07,20,14),flatM('#fff7e8',2.2));bulb.position.z=-.88;lampG.add(bulb);bulb.layers.enable(2);live.bulb=bulb;
  for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(.018,.005,6,12),steelM);l.position.z=-.08*i-.04;l.rotation.x=i%2?Math.PI/2:0;l.rotation.z=i%2?Math.PI/2:0;lampG.add(l);}
  const key=new THREE.SpotLight(hex('#fff3e2'),70,7,.62,.35,1.4);key.position.set(.55,0,ZC-.9);key.target.position.set(.4,0,0);root.add(key,key.target);
  key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0004;live.key=key;
  live.beam=K.beam(root,V3(.55,0,ZC-.95),V3(.42,0,.02),.2,1.35,'#ffeedd',.05);
  K.dust(root,500,[-.5,1.5,-1,1,.2,2.2],'#fff4e0',.01,.55,3);
  // a cold fill from the corridor glass side and a weak red from the camera LED (keeps the black room from going flat)
  const fill=new THREE.PointLight(hex('#5a78a8'),3,7,1.4);fill.position.set(2.8,-1.6,2.2);root.add(fill);
  const back=new THREE.SpotLight(hex('#8fb0d8'),14,6,.6,.6,1.5);back.position.set(-1.1,1.6,2.9);back.target.position.set(0,0,1);root.add(back,back.target);
  // corner camera with a red LED, speaker grille
  const camG=new THREE.Group();camG.position.set(3.1,-2.1,2.95);root.add(camG);
  const camB=new THREE.Mesh(new THREE.BoxGeometry(.22,.11,.11),darkM);camB.rotation.z=2.4;camB.rotation.y=.4;camG.add(camB);camB.layers.enable(1);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.014,10,8),flatM('#ff2a2a',3));led.position.set(-.1,.07,-.04);camG.add(led);led.layers.enable(2);live.led=led;
  const grillT=texCanvas(256,256,(c,W2,H2)=>{c.fillStyle='#22252b';c.fillRect(0,0,W2,H2);c.fillStyle='#07080a';for(let y=20;y<H2;y+=18)for(let x=20;x<W2;x+=18){c.beginPath();c.arc(x,y,5,0,7);c.fill();}});
  K.sign(root,grillT,.3,.3,V3(3.19,1.2,2.5),V3(-1,0,0),.8,{glow:false});
  // floor: polished dark concrete with the drain and scuffs around the chair
  const floorT=texCanvas(1024,1024,(c,W2,H2)=>{const r=rng(5);c.fillStyle='#ffffff';c.fillRect(0,0,W2,H2);
    for(let i=0;i<9000;i++){c.fillStyle=`rgba(0,0,0,${r()*.12})`;c.fillRect(r()*W2,r()*H2,2,2);}
    c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=3;for(let x=0;x<W2;x+=256){c.beginPath();c.moveTo(x,0);c.lineTo(x,H2);c.stroke();c.beginPath();c.moveTo(0,x);c.lineTo(W2,x);c.stroke();}
    for(let i=0;i<70;i++){c.strokeStyle=`rgba(0,0,0,${.1+r()*.2})`;c.lineWidth=1+r()*3;const a=r()*6.3,x=W2*.36+(r()-.5)*180,y=H2*.5+(r()-.5)*180;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*40,y+Math.sin(a)*40);c.stroke();}});
  const fl=K.floorMirror(root,4.7,4.6,.95,0,0x5e6268,floorT,'#33363c','#101215',.8);
  const drain=K.cylZ(root,.13,.01,darkM,2.1,-1.2,.005);
  const drainT=texCanvas(128,128,(c,W2,H2)=>{c.fillStyle='#202328';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#050506';for(let i=0;i<7;i++)c.fillRect(22+i*13,24,6,80);});
  K.sign(root,drainT,.25,.25,V3(2.1,-1.2,.012),V3(0,0,1),.9,{transparent:true,glow:false,up:V3(0,1,0)});
  // hologram projector rings (judge, file): floor and ceiling at x = 2.05
  live.rings=[];for(const z of [.01,ZC-.02]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.42,.03,8,48),flatM('#79e6ff',1.6));ring.position.set(2.05,0,z);root.add(ring);ring.layers.enable(2);live.rings.push(ring);}
  K.cylZ(root,.45,.04,darkM,2.05,0,.02);
  // table: top, thick edge, legs bolted down, the welded ring, a cyan emitter strip on the far edge
  const table=new THREE.Group();table.position.set(.62,0,0);root.add(table);live.table=table;
  const top=new THREE.Mesh(new THREE.BoxGeometry(.9,1.4,.05),tableM);top.position.z=.74;table.add(top);top.layers.enable(1);top.castShadow=top.receiveShadow=true;
  const apron=new THREE.Mesh(new THREE.BoxGeometry(.8,1.3,.09),darkM);apron.position.z=.67;table.add(apron);apron.layers.enable(1);
  for(const sx of [-1,1])for(const sy of [-1,1]){const lg=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.66),steelM);lg.position.set(sx*.38,sy*.62,.33);table.add(lg);lg.layers.enable(1);lg.castShadow=true;
    const ft=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.012),steelM);ft.position.set(sx*.38,sy*.62,.006);table.add(ft);ft.layers.enable(1);}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.05,.012,10,28),steelM);ring.rotation.y=Math.PI/2;ring.position.set(-.33,0,.79);table.add(ring);ring.layers.enable(1);
  const ringBase=new THREE.Mesh(new THREE.BoxGeometry(.05,.09,.022),steelM);ringBase.position.set(-.33,0,.772);table.add(ringBase);ringBase.layers.enable(1);
  live.ringWorld=()=>table.localToWorld(V3(-.33,0,.8));
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.02,1.2,.012),flatM('#7fe8ff',1.4));strip.position.set(.45,0,.76);table.add(strip);strip.layers.enable(2);live.strip=strip;
  // chair bolted to the floor (base plates stay, the chair skids on its bolts in s005)
  const chair=new THREE.Group();root.add(chair);live.chair=chair;
  const seat=new THREE.Mesh(new THREE.BoxGeometry(.46,.46,.05),steelM);seat.position.z=.45;chair.add(seat);
  const backR=new THREE.Mesh(new THREE.BoxGeometry(.04,.44,.42),steelM);backR.position.set(-.24,0,.72);backR.rotation.y=-.08;chair.add(backR);
  for(const sx of [-1,1])for(const sy of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.44,10).rotateX(Math.PI/2),steelM);l.position.set(sx*.2,sy*.2,.22);chair.add(l);}
  for(const m of chair.children){m.layers.enable(1);m.castShadow=true;}
  for(const sx of [-1,1])for(const sy of [-1,1])K.blk(root,sx*.2-.02,sy*.2,.004,.09,.09,.008,darkM);
  live.update=(t,o={})=>{
    // lamp buzz flicker (rare dips) and a slow sway on the chain
    const fl1=1-.18*Math.max(0,Math.sin(t*37.0)*Math.sin(t*5.3)-.6)*2.5;
    key.intensity=70*fl1*(o.lamp??1);bulb.material.color.setScalar(2.2*fl1);live.beam.material.uniforms.op.value=.05*fl1*(o.lamp??1);
    lampG.rotation.x=.025*Math.sin(t*.9);lampG.rotation.y=.02*Math.sin(t*.7+1);
    led.visible=Math.sin(t*3.1)>-.2;
    obsLight.intensity=o.obs??0;   // observation room lit only when the Director stands there
    glass.material.uniforms.alpha.value=o.glassAlpha??.55;tint.material.opacity=(o.obs??0)>1?.2:.45;
    crack.visible=!!o.crack;if(o.crack){const k=Math.min(1,o.crack);crack.scale.setScalar(.3+.7*k);}
    chair.position.set(o.chairX??0,o.chairY??0,0);
    strip.material.color.setScalar(1.2+.3*Math.sin(t*6));
  };
  live.root=root;return live;
}
