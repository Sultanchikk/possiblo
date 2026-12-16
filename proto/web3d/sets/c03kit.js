// c03 set kit (tartarus chunk 3): shared helpers for the c03 sets. Every set builds into its own root group
// (switch sets per shot with root.visible; lights live inside the root so a hidden set casts no light).
// Painted textures: steel plates with rivets, grime and scratches; stencils; Helix logo (BIBLE §2 anchor 3).
function c03kit(){
  const R=rng(303);
  function group(name){const g=new THREE.Group();g.name=name;scene.add(g);return g;}
  // a mesh in a set root: layer 1 = gets ink edges in compose417, layer 2 = blooms
  function part(root,geo,mat,x,y,z,o={}){
    const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);root.add(m);
    m.layers.enable(o.glow?2:1);m.receiveShadow=o.recv??true;m.castShadow=o.cast??false;
    if(o.rot)m.rotation.set(...o.rot);
    return m;
  }
  const blk=(root,x,y,z,a,b,c,mat,o)=>part(root,new THREE.BoxGeometry(a,b,c),mat,x,y,z,o);
  const cylZ=(root,r,h,mat,x,y,z,o={})=>part(root,new THREE.CylinderGeometry(o.r1??r,r,h,o.seg||24).rotateX(Math.PI/2),mat,x,y,z,o);
  const cylX=(root,r,h,mat,x,y,z,o={})=>part(root,new THREE.CylinderGeometry(r,r,h,o.seg||16).rotateZ(Math.PI/2),mat,x,y,z,o);
  const cylY=(root,r,h,mat,x,y,z,o={})=>part(root,new THREE.CylinderGeometry(r,r,h,o.seg||16),mat,x,y,z,o);
  // painted steel: base tone, plate seams every `plate` px, rivet rows, scratches, grime at the bottom, rust at seams
  function steelTex(w,h,o={}){
    const r=rng(o.seed||7);
    return texCanvas(w,h,(c,W,H)=>{
      c.fillStyle=o.base||'#8a8f98';c.fillRect(0,0,W,H);
      for(let i=0;i<(o.brush??1400);i++){c.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},${.02+r()*.03})`;c.fillRect(r()*W,r()*H,20+r()*140,1);}
      const P=o.plate||0;
      if(P){c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=3;
        for(let x=0;x<=W;x+=P){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
        for(let y=0;y<=H;y+=(o.plateH||P)){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
        c.fillStyle='rgba(255,255,255,.12)';for(let x=0;x<=W;x+=P)c.fillRect(x+2,0,1,H);
        if(o.rivets!==false)for(let x=0;x<=W;x+=P)for(let y=8;y<H;y+=22){for(const dx of [-9,9]){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(x+dx,y+1,3.2,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(x+dx-.8,y-.6,1.6,0,7);c.fill();}}
        if(o.rust)for(let x=0;x<=W;x+=P)for(let k=0;k<6;k++){c.fillStyle=`rgba(120,60,30,${.08+r()*.14})`;c.fillRect(x-3+r()*4,r()*H,4+r()*5,10+r()*60);}
      }
      for(let i=0;i<(o.scratch??120);i++){c.strokeStyle=`rgba(255,255,255,${.05+r()*.16})`;c.lineWidth=.6+r();c.beginPath();const x=r()*W,y=r()*H,a=r()*6.3,L=6+r()*60;c.moveTo(x,y);c.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke();}
      if(o.grime!==false){const g=c.createLinearGradient(0,H*.55,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(20,16,12,${o.grime??.45})`);c.fillStyle=g;c.fillRect(0,0,W,H);
        for(let i=0;i<60;i++){c.fillStyle=`rgba(10,8,6,${r()*.12})`;c.beginPath();c.ellipse(r()*W,H*(.6+r()*.4),10+r()*60,4+r()*20,0,0,7);c.fill();}}
      if(o.paint)o.paint(c,W,H,r);
    });
  }
  // stencil text (white spray paint with overspray)
  function stencil(c,txt,x,y,size,col='rgba(235,235,225,.85)',font='900 '){
    c.save();c.font=font+size+'px "DejaVu Sans Condensed", "Arial Narrow", sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=col.replace(/[\d.]+\)$/,'.12)');for(let i=0;i<4;i++)c.fillText(txt,x+(i-1.5)*1.6,y+(i%2-.5)*1.6);
    c.fillStyle=col;c.fillText(txt,x,y);
    c.globalCompositeOperation='destination-out';for(let i=0;i<txt.length*14;i++){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(x-size*txt.length*.3+R()*size*txt.length*.6,y-size*.5+R()*size,2+R()*3,1+R()*2);}
    c.restore();
  }
  // Helix logo: a double helix wrapped around a small ringed planet (always the same proportions)
  function helix(c,x,y,s,col='#d8dde6',word=true){
    c.save();c.translate(x,y);c.strokeStyle=col;c.fillStyle=col;c.lineCap='round';
    c.lineWidth=s*.07;c.beginPath();c.arc(0,0,s*.3,0,7);c.stroke();
    c.lineWidth=s*.04;c.beginPath();c.ellipse(0,0,s*.52,s*.13,-.35,0,7);c.stroke();
    for(const ph of [0,Math.PI]){c.lineWidth=s*.055;c.beginPath();for(let i=0;i<=40;i++){const u=i/40,yy=-s*.62+u*s*1.24,xx=Math.sin(u*Math.PI*3+ph)*s*.16;i?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();}
    for(let i=1;i<12;i++){const u=i/12,yy=-s*.62+u*s*1.24,a=Math.sin(u*Math.PI*3)*s*.16;c.lineWidth=s*.022;c.beginPath();c.moveTo(a,yy);c.lineTo(-a,yy);c.stroke();}
    if(word){c.font=`800 ${s*.2}px "DejaVu Sans", sans-serif`;c.textAlign='center';c.fillText('HELIX DYNAMICS',0,s*.95);}
    c.restore();
  }
  // soft additive light cone (fresnel edge, as scenes/metro.js): a lamp beam in dust
  function beam(root,top,bottom,r0,r1,color,op){
    const L=top.distanceTo(bottom);
    const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
      uniforms:{col:{value:hex(color)},op:{value:op}},
      vertexShader:`varying vec3 vN,vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=uv.y;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform vec3 col;uniform float op;varying vec3 vN,vV;varying float vY;void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),2.2);gl_FragColor=vec4(col*op*f*(.35+.65*vY),1.);}`});
    const m=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,L,40,1,true),mat);
    m.position.copy(top.clone().add(bottom).multiplyScalar(.5));m.quaternion.setFromUnitVectors(V3(0,1,0),top.clone().sub(bottom).normalize());
    root.add(m);m.layers.enable(2);return m;
  }
  function dust(root,n,box,col='#ffffff',size=.012,op=.45,seed=5){
    const r=rng(seed);const pts=[];for(let i=0;i<n;i++)pts.push(V3(box[0]+r()*(box[1]-box[0]),box[2]+r()*(box[3]-box[2]),box[4]+r()*(box[5]-box[4])));
    const p=new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts),new THREE.PointsMaterial({color:hex(col),size,transparent:true,opacity:op,depthWrite:false}));
    root.add(p);return p;
  }
  // wet/polished floor: a Reflector under a see-through cel floor with a breakup mask (README: wet floors)
  function floorMirror(root,w,h,x,y,tint=0x777a80,mapTex=null,base='#3a3d44',shade='#15171c',op=.72,seed=11){
    const mirror=new Reflector(new THREE.PlaneGeometry(w,h),{textureWidth:W/2,textureHeight:H/2,color:tint,clipBias:.003});
    mirror.position.set(x,y,-.002);mirror.userData.mirror=true;root.add(mirror);
    const r=rng(seed);
    const mask=texCanvas(512,512,(c,W2,H2)=>{c.fillStyle='#d0d0d0';c.fillRect(0,0,W2,H2);for(let i=0;i<260;i++){c.fillStyle=r()<.55?'rgba(255,255,255,.25)':'rgba(0,0,0,.22)';c.beginPath();c.ellipse(r()*W2,r()*H2,8+r()*60,3+r()*14,r()*3,0,7);c.fill();}});
    mask.wrapS=mask.wrapT=THREE.RepeatWrapping;mask.repeat.set(w/3,h/3);
    const m=toon(base,shade,{map:mapTex,rimAmt:0,step:.5});m.transparent=true;m.alphaMap=mask;m.opacity=Math.max(op,.93);m.depthWrite=false;
    const f=part(root,new THREE.PlaneGeometry(w,h),m,x,y,0);f.renderOrder=-2;f.layers.disable(1);
    return {mirror,floor:f};
  }
  // flat self-lit sign / screen plane (layer 2 = bloom)
  function sign(root,tex,w,h,pos,normal,k=1,o={}){
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:!!o.transparent,depthWrite:!o.transparent,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,toneMapped:false,side:o.side||THREE.FrontSide});
    mat.color.setScalar(k);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.copy(pos);m.up.copy(o.up||V3(0,0,1));m.lookAt(pos.clone().add(normal));root.add(m);
    if(o.glow!==false)m.layers.enable(2);return m;
  }
  return {R,group,part,blk,cylZ,cylX,cylY,steelTex,stencil,helix,beam,dust,floorMirror,sign};
}
const KIT3=c03kit();
