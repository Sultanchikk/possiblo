// Kirito, costume office_torn (tartarus c03_s001-s032; BIBLE §5): the approved head, face and lightning mark unchanged; the white office shirt
// torn at the left shoulder, the lanyard ripped off (only a torn cord stub at the collar), no tie, grey trousers, black office shoes;
// steel handcuffs on both wrists with a chain (to the table ring, the bench ring, or between the wrists).
// Built on actor417('K') (characters/protagonist417.js): same joints, same face417; this file only adds and swaps parts.
function kiritoOfficeTorn417(expression){
  const base=actor417('K',false,expression), o=base.o, K=meshKit(1);
  // no prison badge in Part 3 (the "417" patch belongs to jumpsuit_417)
  o.chest.traverse(m=>{if(m.isMesh&&m.geometry.type==='PlaneGeometry')m.visible=false;});
  // the lightning bolt, high on the head (white), drawn on its own face layer
  const boltMesh=new THREE.Mesh(new THREE.BufferGeometry(),facePalette417);o.head.add(boltMesh);
  {const F=new Face(),x=-.112,y=.152,s=.8;F.fan([[x,y+.05*s],[x+.03*s,y+.05*s],[x+.012*s,y+.012*s],[x+.035*s,y+.012*s],[x-.012*s,y-.05*s],[x+.004*s,y-.006*s],[x-.018*s,y-.006*s]].reverse(),2,.004);setGeo(boltMesh,F.vs,F.fs,F.mi);}
  // black office shoes instead of bare feet
  const shoeM=cel417('#1c1d22','#050506','#101114',.9);
  for(const s of ['L','R']){o['ft'+s].material=shoeM;o['ft'+s].children.forEach(c=>{if(c.isMesh&&!c.material.isShaderMaterial)c.visible=false;});
    const heel=K.rbox(.07,.08,.03,.01,shoeM);o['ft'+s].add(heel);heel.position.set(-.03,0,-.07);}
  // torn left shoulder: ragged flap + the dark skin showing through
  const tear=new THREE.Mesh(new THREE.CircleGeometry(.05,9),cel417('#15171C','#0b0d15'));o.sleeveL.add(tear);tear.position.set(.0,.09,.06);tear.rotation.x=-Math.PI/2;tear.scale.set(1,.6,1);
  {const g=tear.geometry,p=g.attributes.position;for(let i=1;i<p.count;i++){p.setX(i,p.getX(i)*(.7+.6*((i*37)%7)/7));}p.needsUpdate=true;}
  const flap=K.mesh(new THREE.PlaneGeometry(.07,.05),cel417('#E6E7F2','#9FA6BC'),.6);flap.material.side=THREE.DoubleSide;o.sleeveL.add(flap);flap.position.set(.02,.1,.1);flap.rotation.set(-1.2,.3,.4);
  // lanyard stub: a torn cord at the collar
  const cord=K.cap(.06,.006,.006,cel417('#2a64c8','#0a2050'));o.chest.add(cord);cord.position.set(.11,.05,.27);cord.rotation.y=2.6;
  // collar open: two small collar points
  for(const sd of [-1,1]){const pt=K.mesh(new THREE.ConeGeometry(.025,.06,3),cel417('#E6E7F2','#9FA6BC'),.6);o.chest.add(pt);pt.position.set(.12,sd*.05,.3);pt.rotation.set(sd*.4,1.9,0);}
  // handcuffs
  const steel=cel417('#d0d6e0','#4a5262','#8a92a2',.9);
  const cuff={};for(const s of ['L','R']){cuff[s]=K.mesh(new THREE.TorusGeometry(.05,.012,10,28),steel,.5);scene.add(cuff[s]);cuff[s].castShadow=true;cuff[s].layers.enable(1);}
  const NL=14, links=[];
  for(let i=0;i<NL;i++){const l=K.mesh(new THREE.TorusGeometry(.017,.0055,6,14),steel,.35);l.scale.y=1.5;scene.add(l);l.layers.enable(1);links.push(l);}
  let chainMode={mode:'wrists'};   // {mode:'wrists'} | {mode:'anchor', point:V3, slack} | {mode:'snapped', t0, dir} | {mode:'none'}
  const linkAt=(i,p,dir,twist)=>{const l=links[i];l.position.copy(p);l.quaternion.setFromUnitVectors(V3(0,1,0),dir);l.rotateY(twist);l.visible=true;};
  function catenary(a,b,n,sag,i0,count){
    for(let i=0;i<count;i++){const u=(i+.5)/count,p=a.clone().lerp(b,u);p.z-=sag*4*u*(1-u);const p2=a.clone().lerp(b,u+.01);p2.z-=sag*4*(u+.01)*(1-u-.01);linkAt(i0+i,p,p2.sub(p).normalize(),i%2?Math.PI/2:0);}
  }
  return {who:'K',o,cuff,links,setChain(c){chainMode=c;},poseVisual(J,t){
    base.poseVisual(J,t);
    for(const [s] of [['L'],['R']]){const d=J['wr'+s].clone().sub(J['el'+s]).normalize();cuff[s].position.copy(J['wr'+s]).addScaledVector(d,-.03);cuff[s].quaternion.setFromUnitVectors(V3(0,0,1),d);}
    for(const l of links)l.visible=false;
    const cm=chainMode;
    if(cm.mode==='wrists')catenary(cuff.L.position,cuff.R.position,NL,cm.sag??.05,0,6);
    else if(cm.mode==='anchor'){const mid=cuff.L.position.clone().lerp(cuff.R.position,.5);catenary(cuff.L.position,cuff.R.position,NL,.03,0,4);
      const tense=cm.tense??0;catenary(mid,cm.point,NL,(cm.slack??.08)*(1-tense),4,10);}
    else if(cm.mode==='snapped'){   // three links stay on the left cuff ring (anchor 1 origin), the rest fall away
      const a=cuff.L.position;for(let i=0;i<3;i++){const p=a.clone().add(V3(0,0,-.03-i*.03));linkAt(i,p,V3(0,0,-1),i%2?Math.PI/2:0);}
      const k=Math.max(0,t-cm.t0);for(let i=3;i<9;i++){const p=cm.at.clone().add(cm.dir.clone().multiplyScalar(k*(1.2+i*.12))).add(V3(0,0,-4.9*k*k+.02*i));linkAt(i,p,V3(Math.sin(i+t*9),0,Math.cos(i+t*9)).normalize(),i);}
    }
    return J;
  }};
}
