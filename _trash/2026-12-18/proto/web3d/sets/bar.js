// bar (tartarus c03_s016-s017): a dull Earth bar at night, warm dim light, the TV in the corner flickering.
// Plan (metres, Z up): the counter runs along X at y = .55 (top z 1.08), patrons sit on stools at y = -.05 facing +y;
// the back bar (shelves of backlit bottles, mirror) on the wall at y = 1.6; the TV on a bracket high in the corner at (2.3,1.35,2.2)
// angled toward the patrons; the street window in the -x wall (rain, passing headlights); pendant lamps over the counter.
// Clutter: scratched dark-wood counter with a brass foot rail and a worn path, beer taps, glasses (some half full), bowls of nuts,
// napkins, a tip jar, a cash register, a dartboard, framed photos, an invented neon sign "LOW TIDE", a slow ceiling fan, rain on the window,
// a wet umbrella hooked on the counter, dust in the lamp light. Layers: bottles/glasses (fg) -> patrons -> counter -> back bar/TV -> the window and the street.
// The TV screen is a shader: a painted canvas (search page / news graphics / his photo) + a render-target region (the reporter in the news studio).
function bar417(){
  const K=KIT3, root=K.group('bar'), live={};
  const woodT=texCanvas(1024,256,(c,W2,H2)=>{const r=rng(21);c.fillStyle='#5a3a24';c.fillRect(0,0,W2,H2);
    for(let i=0;i<220;i++){c.strokeStyle=`rgba(${r()<.5?30:110},${r()<.5?18:70},10,${.15+r()*.25})`;c.lineWidth=1+r()*2;c.beginPath();let y=r()*H2;c.moveTo(0,y);for(let x=0;x<W2;x+=40){y+=(r()-.5)*4;c.lineTo(x,y);}c.stroke();}
    for(let i=0;i<14;i++){c.strokeStyle='rgba(30,15,8,.35)';c.lineWidth=5;c.beginPath();c.arc(r()*W2,r()*H2,14+r()*10,0,7);c.stroke();}
    const g=c.createLinearGradient(0,0,0,H2);g.addColorStop(0,'rgba(255,220,170,.08)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.3)');c.fillStyle=g;c.fillRect(0,0,W2,H2);});
  woodT.wrapS=THREE.RepeatWrapping;
  const woodM=toon('#ffffff','#2a170c',{map:woodT,mid:'#5a3a24',rim:'#ffcf90',rimAmt:.5,step:.45});
  const brassM=cel417('#e0b060','#6a4a18','#a07a30',.8);
  const darkM=cel417('#2a2420','#0c0a08','#1a1512');
  const wallT=texCanvas(1024,512,(c,W2,H2)=>{const r=rng(22);c.fillStyle='#4a2e26';c.fillRect(0,0,W2,H2);
    for(let x=0;x<W2;x+=64){c.fillStyle=`rgba(0,0,0,${.08+r()*.08})`;c.fillRect(x,0,3,H2);}   // old panelling
    c.fillStyle='rgba(30,18,12,.6)';c.fillRect(0,H2*.62,W2,H2*.38);c.fillStyle='rgba(200,150,90,.25)';c.fillRect(0,H2*.62,W2,6);
    for(let i=0;i<80;i++){c.fillStyle=`rgba(0,0,0,${r()*.15})`;c.beginPath();c.ellipse(r()*W2,r()*H2,10+r()*50,5+r()*30,0,0,7);c.fill();}});
  const wallM=toon('#ffffff','#1e120c',{map:wallT,mid:'#4a2e26',rimAmt:0,step:.4});
  // shell: back wall y = 1.7, -x wall with the window at x = -3, floor, ceiling 3.0
  K.blk(root,0,1.75,1.5,8,.1,3,wallM);
  K.blk(root,-3.05,-1,.45,.1,5.5,.9,wallM);K.blk(root,-3.05,-1,2.75,.1,5.5,.5,wallM);K.blk(root,-3.05,1.2,1.6,.1,1.1,1.4,wallM);K.blk(root,-3.05,-3.2,1.6,.1,1.1,1.4,wallM);
  K.blk(root,0,-1,3.05,8,5.5,.1,darkM);
  const floorT=texCanvas(512,512,(c,W2,H2)=>{const r=rng(23);for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#3a2a22':'#6a5a48';c.fillRect(x*64,y*64,64,64);}for(let i=0;i<4000;i++){c.fillStyle=`rgba(0,0,0,${r()*.15})`;c.fillRect(r()*W2,r()*H2,2,2);}});
  floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(6,4);
  K.floorMirror(root,8,5.5,0,-1,0x55473c,floorT,'#ffffff','#2a1e16',.85);
  // the street window (-x wall, y -2.7..-.3? z .9..2.3): rain streaks, a lit street behind with headlights passing
  const winC=document.createElement('canvas');winC.width=512;winC.height=512;const wX=winC.getContext('2d');const winTex=new THREE.CanvasTexture(winC);winTex.colorSpace=THREE.SRGBColorSpace;
  live.drawWindow=t=>{const c=wX,r=rng(9);c.fillStyle='#0c1424';c.fillRect(0,0,512,512);
    c.fillStyle='#16233a';for(let i=0;i<6;i++)c.fillRect(i*90+10,120+(i%2)*40,70,400);
    for(let i=0;i<40;i++){c.fillStyle=r()<.6?'rgba(255,200,120,.8)':'rgba(120,180,255,.6)';c.fillRect(r()*512,140+r()*260,8,10);}
    const hx=((t*180)%900)-200;const g=c.createRadialGradient(hx,430,0,hx,430,120);g.addColorStop(0,'rgba(255,240,200,.9)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,300,512,212);
    c.strokeStyle='rgba(200,220,255,.35)';c.lineWidth=1.4;for(let i=0;i<90;i++){const x=r()*512,y=(r()*512+t*260*(1+r()))%560-40;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+30);c.stroke();}
    for(let i=0;i<50;i++){c.fillStyle='rgba(220,235,255,.35)';c.beginPath();c.arc(r()*512,(r()*512+t*20*r())%512,1.5+r()*3,0,7);c.fill();}
    winTex.needsUpdate=true;};
  live.drawWindow(0);
  const win=K.sign(root,winTex,2.0,1.4,V3(-3.0,-1.25,1.6),V3(1,0,0),.9,{glow:false});
  for(const z of [.9,2.3])K.blk(root,-2.98,-1.25,z,.08,2.1,.07,darkM);K.blk(root,-2.98,-1.25,1.6,.06,.06,1.4,darkM);
  // neon sign "LOW TIDE" in the window, backwards from inside (it faces the street) -> we draw it reading from inside
  const neonT=texCanvas(512,128,(c,W2,H2)=>{c.clearRect(0,0,W2,H2);c.font='italic 900 84px "DejaVu Sans", sans-serif';c.textAlign='center';c.shadowColor='#ff4a8a';c.shadowBlur=24;c.fillStyle='#ffb0d0';c.fillText('LOW TIDE',W2/2,95);});
  live.neon=K.sign(root,neonT,1.1,.28,V3(-2.95,-1.25,2.05),V3(1,0,0),1.6,{transparent:true,add:true});
  const neonL=new THREE.PointLight(hex('#ff4a8a'),2.5,3,1.6);neonL.position.set(-2.6,-1.25,2.0);root.add(neonL);
  // counter: body, top, brass rail, worn path
  K.blk(root,.2,.75,.52,5.2,.5,1.04,woodM).castShadow=true;
  const top=K.blk(root,.2,.62,1.08,5.4,.75,.06,woodM);top.castShadow=true;
  K.cylX(root,.025,5.2,brassM,.2,.42,.22);for(let i=0;i<6;i++)K.cylZ(root,.015,.2,brassM,-2.2+i*.9,.46,.12);
  // stools
  live.stools=[];for(let i=0;i<5;i++){const x=-1.7+i*.85;K.cylZ(root,.2,.06,cel417('#7a2a24','#2a0c0a','#4a1a16',.6),x,-.05,.72);K.cylZ(root,.035,.7,steelLike(),x,-.05,.36);K.cylZ(root,.22,.03,steelLike(),x,-.05,.015);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.17,.012,8,24),steelLike());ring.position.set(x,-.05,.3);root.add(ring);}
  function steelLike(){return cel417('#b8bcc4','#3a3d44','#70757e',.5);}
  // back bar: shelves, backlit bottles, mirror strip, taps, register
  const shelfM=woodM;for(const z of [1.35,1.75,2.15])K.blk(root,.2,1.6,z,4.6,.22,.04,shelfM);
  const glowBack=texCanvas(512,256,(c,W2,H2)=>{const g=c.createLinearGradient(0,0,0,H2);g.addColorStop(0,'#ffcf8a');g.addColorStop(1,'#7a3a1a');c.fillStyle=g;c.fillRect(0,0,W2,H2);});
  K.sign(root,glowBack,4.6,1.1,V3(.2,1.69,1.75),V3(0,-1,0),.75);
  const bottleCols=['#2a6a2a','#7a3a10','#c8a040','#3a5a8a','#8a2a2a','#d8d8c8','#4a2a10'];const r=rng(31);
  for(const z of [1.37,1.77,2.17])for(let i=0;i<16;i++){const x=-1.95+i*.27+r()*.06,h=.18+r()*.14,col=bottleCols[Math.floor(r()*7)];
    const b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,h,12).rotateX(Math.PI/2),cel417(col,'#0a0806',null,.9));b.position.set(x,1.58,z+h/2);root.add(b);b.layers.enable(1);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(.012,.02,.08,8).rotateX(Math.PI/2),b.material);neck.position.set(x,1.58,z+h+.04);root.add(neck);}
  for(let i=0;i<4;i++){K.cylZ(root,.02,.28,brassM,-.6+i*.18,.42,1.25);K.blk(root,-.6+i*.18,.42,1.42,.04,.06,.1,darkM);}
  const reg=K.blk(root,1.9,.55,1.22,.4,.35,.24,cel417('#6a6e74','#1a1c20','#3a3d44',.5));
  // glasses on the counter (a few half full), nuts bowls, napkins, tip jar, a wet umbrella
  const glassM=new THREE.MeshBasicMaterial({color:0xcfe6ff,transparent:true,opacity:.25,depthWrite:false});const beerM=cel417('#e8a030','#6a3a08',null,.8);
  for(const [x,y,f] of [[-1.62,.4,.55],[-.8,.38,.2],[.05,.45,.8],[.9,.36,0],[1.4,.5,.4]]){const g=new THREE.Mesh(new THREE.CylinderGeometry(.042,.035,.15,16).rotateX(Math.PI/2),glassM);g.position.set(x,y,1.19);root.add(g);
    if(f>0){const b=new THREE.Mesh(new THREE.CylinderGeometry(.038,.034,.14*f,16).rotateX(Math.PI/2),beerM);b.position.set(x,y,1.115+.07*f);root.add(b);b.layers.enable(1);}}
  for(const x of [-1.2,.5]){const bw=new THREE.Mesh(new THREE.SphereGeometry(.07,16,8,0,6.3,Math.PI/2,Math.PI/2),cel417('#e8e4dc','#6a665e'));bw.rotation.x=-Math.PI/2;bw.position.set(x,.5,1.18);root.add(bw);}
  const umb=new THREE.Mesh(new THREE.CylinderGeometry(.012,.04,.85,8).rotateX(Math.PI/2),cel417('#1a2a4a','#05080f',null,.8));umb.position.set(-2.4,.43,.7);umb.rotation.y=.15;root.add(umb);umb.layers.enable(1);
  // dartboard and framed photos on the back wall
  const dartT=texCanvas(256,256,(c,W2,H2)=>{for(let k=10;k>0;k--){c.fillStyle=k%2?'#1a1a1a':'#e8dcc0';c.beginPath();c.arc(128,128,k*12,0,7);c.fill();}for(let i=0;i<20;i++){c.fillStyle=i%2?'#b02020':'#208030';c.beginPath();c.moveTo(128,128);c.arc(128,128,120,i/20*6.28,(i+1)/20*6.28);c.closePath();c.globalAlpha=.4;c.fill();c.globalAlpha=1;}});
  K.sign(root,dartT,.45,.45,V3(3.3,1.69,1.75),V3(0,-1,0),.8,{glow:false});
  for(let i=0;i<3;i++){const ph=texCanvas(128,160,(c,W2,H2)=>{const r2=rng(40+i);c.fillStyle='#3a2a1a';c.fillRect(0,0,W2,H2);c.fillStyle='#c8b090';c.fillRect(10,10,W2-20,H2-20);c.fillStyle='#6a5a40';c.fillRect(20,60+r2()*20,W2-40,60);c.fillStyle='#2a2018';c.beginPath();c.arc(40+r2()*40,70,14,0,7);c.fill();});
    K.sign(root,ph,.3,.38,V3(2.6+i*.4,1.69,2.35-i%2*.1),V3(0,-1,0),.7,{glow:false});}
  // TV on its bracket, high in the corner, angled to the patrons
  const tv=new THREE.Group();tv.position.set(2.35,1.25,2.25);tv.rotation.z=-2.35+Math.PI;root.add(tv);live.tv=tv;
  const tvBody=new THREE.Mesh(new THREE.BoxGeometry(.12,1.05,.62),darkM);tv.add(tvBody);tvBody.layers.enable(1);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(.5,.06,.06),darkM);arm.position.set(.3,0,0);tv.add(arm);
  live.tvCanvas=document.createElement('canvas');live.tvCanvas.width=1024;live.tvCanvas.height=576;
  live.tvTex=new THREE.CanvasTexture(live.tvCanvas);live.tvTex.colorSpace=THREE.SRGBColorSpace;
  live.newsRT=new THREE.WebGLRenderTarget(512,576);
  const scrMat=new THREE.ShaderMaterial({uniforms:{gfx:{value:live.tvTex},rt:{value:live.newsRT.texture},useRT:{value:0},rtBox:{value:new THREE.Vector4(.03,.16,.42,.92)},bright:{value:1},flick:{value:0}},toneMapped:false,
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D gfx,rt;uniform float useRT,bright,flick;uniform vec4 rtBox;varying vec2 vUv;
      void main(){vec4 c=texture2D(gfx,vUv);
        if(useRT>.5&&vUv.x>rtBox.x&&vUv.x<rtBox.z&&vUv.y>rtBox.y&&vUv.y<rtBox.w){vec2 q=(vUv-rtBox.xy)/(rtBox.zw-rtBox.xy);c=texture2D(rt,q);c.rgb=pow(c.rgb,vec3(1./2.2));}
        float scan=.92+.08*sin(vUv.y*900.);c.rgb*=scan*bright*(1.-flick);
        gl_FragColor=vec4(c.rgb,1.);}`});
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.98,.551),scrMat);scr.position.set(-.065,0,0);scr.up.set(0,0,1);scr.lookAt(V3(-1,0,0));tv.add(scr);scr.layers.enable(2);live.tvScreen=scr;
  live.tvWorld=()=>scr.getWorldPosition(V3());
  const tvLight=new THREE.PointLight(hex('#9cc4ff'),3,4,1.5);root.add(tvLight);live.tvLight=tvLight;
  // pendant lamps over the counter (warm key) and a cold street fill from the window
  live.pend=[];for(const x of [-1.6,0,1.6]){const sh=new THREE.Mesh(new THREE.ConeGeometry(.18,.2,24,1,true).rotateX(-Math.PI/2),cel417('#2a3a2a','#0a120a','#18221a',.6));sh.material.side=THREE.DoubleSide;sh.position.set(x,.4,2.4);root.add(sh);sh.layers.enable(1);
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.55,6).rotateX(Math.PI/2),darkM);cord.position.set(x,.4,2.75);root.add(cord);
    const bl=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),flatM('#ffd8a0',2));bl.position.set(x,.4,2.32);root.add(bl);bl.layers.enable(2);
    const sp=new THREE.SpotLight(hex('#ffc890'),16,4,.75,.55,1.5);sp.position.set(x,.4,2.3);sp.target.position.set(x,.2,0);root.add(sp,sp.target);sp.castShadow=x===0;live.pend.push(sp);
    K.beam(root,V3(x,.4,2.3),V3(x,.25,.9),.12,.55,'#ffd0a0',.03);}
  const street=new THREE.SpotLight(hex('#6a8ac8'),10,7,.7,.7,1.4);street.position.set(-3.6,-1.25,1.9);street.target.position.set(-.5,.1,1.1);root.add(street,street.target);
  // ceiling fan
  const fan=new THREE.Group();fan.position.set(.4,-1.2,2.85);root.add(fan);live.fan=fan;
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.12,.015),woodM);b.position.x=.38;const g=new THREE.Group();g.rotation.z=i*Math.PI/2;g.add(b);fan.add(g);b.layers.enable(1);}
  K.cylZ(root,.06,.12,darkM,.4,-1.2,2.92);
  K.dust(root,300,[-2.5,2.5,-1,1.2,.8,2.6],'#ffe0b0',.008,.45,9);
  live.update=(t,o={})=>{
    live.drawWindow(t);fan.rotation.z=t*1.6;
    const fl=.85+.15*Math.sin(t*13)*Math.sin(t*7.3)+(o.tvFlash||0);
    scrMat.uniforms.bright.value=fl*.8;scrMat.uniforms.flick.value=o.tvFlick||0;scrMat.uniforms.useRT.value=o.useRT?1:0;
    tvLight.position.copy(live.tvWorld()).add(V3(-.4,-.5,-.2));tvLight.intensity=3*fl*(o.tvLight??1);tvLight.color.set(o.tvColor||'#9cc4ff');
    live.neon.material.color.setScalar(1.6*(Math.sin(t*41)>-.92?1:.3));
  };
  live.root=root;return live;
}
