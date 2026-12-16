function actingSample417(base,seconds){
  const sample=timeline417.sample(timeline417.starts[playing417.index]+Math.max(0,Math.round(seconds*FPS)));
  const {beat,previous,poseFrame}=sample;
  const t=poseFrame/FPS,age=poseFrame-beat.at,q=actingSpring417(age-1,13);
  const a=gestures417[previous.action],b=gestures417[beat.action];
  const breath=Math.sin(3.36*t+.2*Math.sin(2*t)),sway=Math.sin(1.7*t+.55);
  const hip=V3(.008*sway,.046*sway,.879+.011*breath);
  const hands={};
  for(const [s,i] of [['L',0],['R',1]]){
    const w=actingSpring417(age-(i?0:2),i?11:14);
    const hand=V3(...a[i]).lerp(V3(...b[i]),w);
    hand.x+=.105*Math.sin(Math.PI*w)+.01*sway;
    hand.z+=.014*breath+.065*Math.sin(w*Math.PI)+(beat.gesture==='shiver'?.009*Math.sin(41*t+i):0);
    if(!i&&sample.scene.beats.some(b=>b.gesture==='trace'))hand.lerp(V3(.145,.25,.93),ease(age,0,12)*(beat.gesture==='point'?1:0)+(beat.gesture==='trace'?1:0));
    const h=handIntent417(sample,i,t);
    hands[s]=hand.lerp(h.target,h.rub).lerp(V3(.455,-.16+.113*Math.sin(4*t),1.29+.052*Math.cos(4*t)),h.trace);
  }
  const curl=k=>({grip:.98,point:.87,relaxed:.17,shiver:.48,rub:.1,trace:.48,hold:.6})[k];
  const grip=lerp(curl(previous.gesture),curl(beat.gesture),ease(poseFrame-beat.at,0,7));
  const J=interactions417.solve(base,{hip,feet:{L:V3(.083,.124,.075),R:V3(-.109,-.153,.075)},
    lean:.045+.031*breath+.055*Math.sin(q*Math.PI),head:lerp(a[2],b[2],q)+.027*Math.cos(2.92*t),twist:.105*sway+.11*Math.sin(q*Math.PI),grip,hands});
  // Flexed wrists need their own IK goal since the palm no longer extends the forearm.
  for(const [s,i] of [['L',0],['R',1]]){
    const h=handIntent417(sample,i,t),sd=i?-1:1;
    const wrist=J['wr'+s].clone().lerp(h.target.clone().add(V3(0,0,-.045)),h.rub)
      .lerp(V3(.4125,hands[s].y,hands[s].z),h.trace);
    if(h.rub+h.trace>0)[J['el'+s],J['wr'+s]]=ik(J['sh'+s],wrist,DIM.ua,DIM.fa,ap(J.Y,-.48,sd*.64,-.88));
  }
  J.p.cL=grip*.66;J.p.ixR=beat.gesture==='point'?1:0;
  J.Mh=mul(Rz(.103*sway+.029*Math.sin(5*t)),mul(Rx(.047*Math.cos(2.36*t)),J.Mh));
  return J;
}
// Finite, seekable response of an underdamped spring after anticipation.
function actingSpring417(age,duration){
  const u=clamp(age/duration,0,1);
  const x=8*u*u;
  return (1-Math.exp(-.75*x)*(Math.cos(x)+.75*Math.sin(x)))*(1-ease(u,.81,1))+ease(u,.81,1);
}
function actingFace417(s){
  const t=s.local/FPS;
  const blink=Math.min(...(s.index%2 ? [29,85] : [18,49,107]).map(f=>Math.abs(f-(s.local%143))));
  return {state:({neutral:'idle',determined:'punch'})[s.beat.emotion]||s.beat.emotion,
    open:ease(blink,0,2.2), brow:.004*Math.sin(t*4+.9),
    gaze:.0035*Math.tanh(6*Math.sin(t*3.5)),tear:s.beat.emotion==='sad'?clamp((s.local-s.beat.at)/65,0,1):0};
}
function actingDetails417(o){
  const ink=flatM('#101218');
  for(const part of Object.values(o))if(part.geometry?.attributes.position)part.geometry.computeVertexNormals();
  function seam(parent,r,z,width){
    const m=new THREE.Mesh(new THREE.TorusGeometry(r,width,6,36),ink);
    m.position.z=z;parent.add(m);return m;
  }
  seam(o.chest,.098,.303,.003).scale.y=1.13;
  const bands=[];
  for(const s of ['L','R']){
    FING.forEach(([,a,b,r],i)=>seam(o['f'+i+'b'+s],r*.963,.005,.0017));
    seam(o['th2'+s],.0182,.006,.0018);
    for(const [parent,row] of [[o['sleeve'+s],22],[o['tg'+s],35],[o['tg'+s],26]]){
      const geo=new THREE.BufferGeometry(), pos=new THREE.BufferAttribute(new Float32Array(36*6),3);
      geo.setAttribute('position',pos);
      const idx=[];
      for(let i=0;i<72;i+=2)idx.push(i,i+1,(i+2)%72,i+1,(i+3)%72,(i+2)%72);
      geo.setIndex(idx);
      const band=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x101218,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
      band.frustumCulled=false;parent.add(band);
      bands.push(()=>{
        const {position:p,normal:n}=parent.geometry.attributes;
        for(let i=0;i<36;i++)for(let j=0;j<2;j++){
          const k=row*36+i;
          const pt=V3().fromBufferAttribute(p,k).lerp(V3().fromBufferAttribute(p,k+36),j*(row===26?.22*Math.max(0,Math.cos(i*.175)):.28)).addScaledVector(V3().fromBufferAttribute(n,k),.001);
          pos.setXYZ(2*i+j,pt.x,pt.y,pt.z);
        }
        pos.needsUpdate=true;
      });
    }
  }
  const lock=new THREE.Group();lock.position.z=.21;o.head.add(lock);
  const path=new THREE.CatmullRomCurve3([V3(),V3(.012,-.034,.038),V3(.004,-.006,.062),V3(0,.044,.044),V3(0,.054,.024)]);
  for(const r of [.008,.0045])lock.add(new THREE.Mesh(new THREE.TubeGeometry(path,24,r,8),r>.006?new THREE.MeshBasicMaterial({color:0x101218,side:THREE.BackSide}):flatM('#36384b')));
  return s=>{
    bands.forEach(update=>update());
    lock.rotation.x=.16*Math.sin(s.local*.22)+.23*Math.sin(actingSpring417(s.local-s.beat.at,17)*Math.PI);
    o.chest.scale.y=1+.019*Math.sin(3.36*s.local/FPS);
  };
}
