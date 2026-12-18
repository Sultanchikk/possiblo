// space_transit (tartarus c03_s018) and the Helix transport ship (also docks in c03_s031).
// Plan (stylised scale, metres, Z up): the transport flies along +X at the origin (hull 12 m); the Moon (r 40) at (70,160,-30) beside its path,
// Earth (r 150) far behind at (-520,260,-60), Mars (r 7) small high in a corner at (420,-300,140). Hard white sun from (-1,.4,.5); black sky.
// The white ghost outlines of planetary orbits (ghost_outline:path): large thin ellipses the ship crosses one after another.
// Clutter: hull plates with panel lines and stencils, the Helix logo on the hull, a row of tiny cell portholes, red/green nav blinkers,
// engine bells with blue glow and heat shimmer streaks, antenna fins, docking clamps; space dust streaks (speed lines) past the lens.
// Layers: dust streaks (fg) -> the ship -> the orbit outlines -> the Moon -> Earth -> stars.
function helixTransport417(root){
  const K=KIT3, ship=new THREE.Group();root.add(ship);
  const hullT=K.steelTex(1024,512,{base:'#7a808a',plate:96,plateH:128,seed:81,rivets:false,grime:.2,scratch:200,paint:(c,W2,H2,r)=>{
    c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<30;i++)c.fillRect(r()*W2,r()*H2,40+r()*120,20+r()*40);
    K.stencil(c,'HT-9',W2*.18,H2*.3,70,'rgba(230,230,230,.6)');
    for(let i=0;i<10;i++){c.fillStyle='#0a0b0d';c.beginPath();c.arc(W2*.34+i*44,H2*.62,12,0,7);c.fill();c.strokeStyle='rgba(200,210,220,.6)';c.lineWidth=3;c.stroke();}
    K.helix(c,W2*.82,H2*.4,150,'rgba(225,230,240,.85)');}});
  const hullM=toon('#ffffff','#1c1e23',{map:hullT,mid:'#4a4f58',rim:'#e8eef8',rimAmt:.9,step:.5});
  const darkM=cel417('#4a4e56','#121418','#2a2d33',.8);
  const steelM=cel417('#8a919c','#2a2e35','#565c66',.8);
  // main hull: a long chamfered wedge (extruded side profile)
  const prof=new THREE.Shape([[-6,-.9],[4.2,-.9],[6.4,-.35],[6.6,.1],[5.2,.8],[-5.4,1.05],[-6,.7]].map(([x,y])=>new THREE.Vector2(x,y)));
  const hg=new THREE.ExtrudeGeometry(prof,{depth:2.4,bevelEnabled:true,bevelThickness:.25,bevelSize:.2,bevelSegments:2});hg.translate(0,0,-1.2);hg.rotateX(Math.PI/2);
  // UVs for the box-projected hull texture: project on X/Z
  const pos=hg.attributes.position,uv=hg.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,(pos.getX(i)+6.5)/13.2,(pos.getZ(i)+1.2)/2.4);
  const hull=new THREE.Mesh(hg,hullM);ship.add(hull);hull.layers.enable(1);hull.castShadow=true;
  // dorsal spine, fins, antennas
  const spine=new THREE.Mesh(new THREE.BoxGeometry(8,.7,.4),darkM);spine.position.set(-.5,0,1.2);ship.add(spine);spine.layers.enable(1);
  for(const s of [-1,1]){const fin=new THREE.Mesh(new THREE.BoxGeometry(2.2,.12,1.4),darkM);fin.position.set(-4.6,s*1.35,.9);fin.rotation.x=s*.5;ship.add(fin);fin.layers.enable(1);
    const pod=new THREE.Mesh(new THREE.CylinderGeometry(.45,.55,3,20).rotateZ(Math.PI/2),steelM);pod.position.set(-4.2,s*1.75,-.2);ship.add(pod);pod.layers.enable(1);}
  for(let i=0;i<3;i++){const a=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.2-i*.3,6),steelM);a.geometry.rotateX(Math.PI/2);a.position.set(1.5+i*.6,0,1.9-i*.15);ship.add(a);}
  // engines: three bells with glowing cores
  const glows=[];
  for(const [y,z] of [[0,.1],[-.85,-.35],[.85,-.35]]){const bell=new THREE.Mesh(new THREE.CylinderGeometry(.42,.32,.9,24,1,true).rotateZ(Math.PI/2),steelM);bell.material.side=THREE.DoubleSide;bell.position.set(-6.4,y,z);ship.add(bell);bell.layers.enable(1);
    const core=new THREE.Mesh(new THREE.CircleGeometry(.36,24),flatM('#9fdcff',3));core.position.set(-6.5,y,z);core.lookAt(-10,y,z);ship.add(core);core.layers.enable(2);glows.push(core);
    const plume=new THREE.Mesh(new THREE.ConeGeometry(.33,3.2,20,1,true).rotateZ(Math.PI/2),new THREE.MeshBasicMaterial({color:0x6ab8ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    plume.position.set(-8.3,y,z);ship.add(plume);plume.layers.enable(2);glows.push(plume);}
  // nav lights
  const navR=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),flatM('#ff3a30',3)),navG=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),flatM('#40ff70',3));
  navR.position.set(-4.6,2.0,1.5);navG.position.set(-4.6,-2.0,1.5);ship.add(navR,navG);navR.layers.enable(2);navG.layers.enable(2);
  // cell porthole row on the starboard side (y -1.45): tiny lit circles; Kirito's is the third
  const portM=flatM('#cfe4ff',1.4);
  for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(.11,20),portM);p.position.set(-2.8+i*.75,-1.47,.05);p.lookAt(p.position.clone().add(V3(0,-1,0)));ship.add(p);p.layers.enable(2);}
  ship.userData.port=V3(-1.3,-1.47,.05);
  ship.userData.update=t=>{navR.visible=Math.sin(t*5)>.3;navG.visible=Math.sin(t*5+3)>.3;for(const g of glows)if(g.material.opacity!==undefined&&g.geometry.type==='ConeGeometry')g.material.opacity=.3+.08*Math.sin(t*40+g.position.y*3);};
  return ship;
}
function spaceTransit417(){
  const K=KIT3, root=K.group('space_transit'), live={};
  const sun=new THREE.DirectionalLight(hex('#ffffff'),3.2);sun.position.set(-60,30,40);root.add(sun);
  const bounce=new THREE.DirectionalLight(hex('#3a5a9a'),.5);bounce.position.set(40,-40,-20);root.add(bounce);
  // stars on a big shell + a milky band
  const r=rng(91),sp=[],sp2=[];
  for(let i=0;i<5000;i++){const u=r()*2-1,a=r()*6.283,q=Math.sqrt(1-u*u),d=1500;(r()<.85?sp:sp2).push(V3(q*Math.cos(a)*d,q*Math.sin(a)*d,u*d));}
  for(let i=0;i<4000;i++){const a=r()*6.283,b=(r()+r()+r()-1.5)*.18,d=1500;sp.push(V3(Math.cos(a)*d,Math.sin(a)*Math.cos(b+.4)*d,Math.sin(b+.4)*d*.6));}
  const st=new THREE.Points(new THREE.BufferGeometry().setFromPoints(sp),new THREE.PointsMaterial({color:0xdfe8ff,size:1.3,sizeAttenuation:false,fog:false,transparent:true,opacity:.85}));root.add(st);
  const st2=new THREE.Points(new THREE.BufferGeometry().setFromPoints(sp2),new THREE.PointsMaterial({color:0xffffff,size:2.6,sizeAttenuation:false,fog:false}));root.add(st2);st2.layers.enable(2);
  // painted planets (cel with texture)
  function planet(rad,pos,paint,base,shade,seed){
    const tx=texCanvas(1024,512,(c,W2,H2)=>paint(c,W2,H2,rng(seed)));
    const m=new THREE.Mesh(new THREE.SphereGeometry(rad,96,64),toon('#ffffff',shade,{map:tx,mid:base,rim:'#ffffff',rimAmt:.25,step:.35}));
    m.position.copy(pos);m.rotation.x=Math.PI/2;root.add(m);m.layers.enable(1);return m;
  }
  live.moon=planet(40,V3(70,170,-34),(c,W2,H2,r2)=>{c.fillStyle='#b9b9b4';c.fillRect(0,0,W2,H2);
    for(let i=0;i<14;i++){c.fillStyle=`rgba(70,70,75,${.25+r2()*.25})`;c.beginPath();c.ellipse(r2()*W2,H2*(.2+r2()*.6),30+r2()*110,20+r2()*60,r2()*3,0,7);c.fill();}
    for(let i=0;i<420;i++){const x=r2()*W2,y=r2()*H2,rr=2+r2()*r2()*26;c.strokeStyle=`rgba(40,40,40,${.3+r2()*.3})`;c.lineWidth=1.5;c.beginPath();c.arc(x,y,rr,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(x-rr*.2,y-rr*.2,rr*.7,0,7);c.fill();}},'#8a8a86','#2a2a2c',3);
  live.earth=planet(150,V3(-520,300,-70),(c,W2,H2,r2)=>{c.fillStyle='#1f5fb8';c.fillRect(0,0,W2,H2);
    for(let i=0;i<9;i++){c.fillStyle=['#3f8a4a','#7a8a3a','#a08a5a'][i%3];c.beginPath();let x=r2()*W2,y=H2*(.25+r2()*.5);c.moveTo(x,y);for(let k=0;k<14;k++){x+=(r2()-.5)*90;y+=(r2()-.5)*60;c.lineTo(x,y);}c.closePath();c.fill();}
    for(let i=0;i<70;i++){c.fillStyle=`rgba(255,255,255,${.4+r2()*.5})`;c.beginPath();c.ellipse(r2()*W2,r2()*H2,30+r2()*120,5+r2()*14,r2()*.6,0,7);c.fill();}
    c.fillStyle='#f4f8ff';c.fillRect(0,0,W2,H2*.06);c.fillRect(0,H2*.94,W2,H2*.06);},'#16407a','#05101e',5);
  const atm=new THREE.Mesh(new THREE.SphereGeometry(156,64,48),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.BackSide,
    vertexShader:`varying vec3 vN,vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec3 vN,vV;void main(){float f=pow(1.-abs(dot(vN,vV)),3.);gl_FragColor=vec4(vec3(.35,.65,1.)*f*1.4,1.);}`}));atm.position.copy(live.earth.position);root.add(atm);atm.layers.enable(2);
  live.mars=planet(7,V3(420,-300,150),(c,W2,H2,r2)=>{c.fillStyle='#b5532e';c.fillRect(0,0,W2,H2);for(let i=0;i<40;i++){c.fillStyle=`rgba(90,30,15,${r2()*.4})`;c.beginPath();c.ellipse(r2()*W2,r2()*H2,20+r2()*80,8+r2()*30,r2()*3,0,7);c.fill();}c.fillStyle='#f0e8e0';c.fillRect(0,0,W2,H2*.05);},'#8a3a20','#2a0c06',7);
  // orbit outlines (ghost_outline:path): thin white ellipses centred far behind (the Sun side), drawn on with `draw` 0..1
  live.orbits=[];
  for(const [rx,ry,tilt] of [[40,170,.02],[120,320,.04],[230,520,.06],[380,760,.05]]){
    const pts=[];for(let i=0;i<=360;i++){const a=i/360*6.283;pts.push(V3(-260+Math.cos(a)*rx*2.2,60+Math.sin(a)*ry,Math.sin(a)*ry*tilt-6));}
    const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
    root.add(ln);ln.layers.enable(2);live.orbits.push(ln);
  }
  live.ship=helixTransport417(root);
  // speed streaks: space dust lines that whip past a tracking camera
  const n=600,sv=new Float32Array(n*6),r3=rng(5);for(let i=0;i<n;i++){const x=(r3()-.5)*200,y=(r3()-.5)*80,z=(r3()-.5)*50;if(Math.abs(y)<4&&Math.abs(z)<3)continue;sv.set([x,y,z,x+2.2,y,z],i*6);}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sv,3));
  live.streaks=new THREE.LineSegments(sg,new THREE.LineBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));root.add(live.streaks);
  live.update=(t,o={})=>{
    live.ship.position.copy(o.shipPos||V3());live.ship.rotation.set(o.shipRoll||0,0,o.shipYaw||0);live.ship.userData.update(t);
    live.moon.rotation.z=t*.01;live.earth.rotation.z=t*.004;
    const d=o.orbitDraw??1;for(const [i,l] of live.orbits.entries()){const k=clamp(d*4-i*.6,0,1);l.geometry.setDrawRange(0,Math.floor(361*k));l.material.opacity=.6*(o.orbitOp??1);}
    live.streaks.position.x=-(t*90)%100;live.streaks.material.opacity=.2*(o.streaks??1);
  };
  live.root=root;return live;
}
