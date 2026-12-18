// witness_hologram (c03_s005): fourteen hologram witnesses snap on in a row, each points at Kirito. Design sheet:
// role: fake testimony made of light; they all accuse at once. Centre of gravity: none (busts float on a projector line).
// proportions: head-and-shoulders busts, 0.55-0.7 m tall, five distinct builds seeded per witness (round office man, tall long-headed alien,
//   woman with a high bun, old man with glasses and a moustache, frilled alien with a crest); one arm out, index finger pointing.
// silhouette at thumbnail size: five different head contours read in a row, all fingers converge on one point.
// expression range: frown + set mouth while pointing; a glitch tear rolls through them when they snap on.
// garment: suit lapels / collar lines engraved as brighter scan bands; material: additive cyan light, fresnel edge, scan lines.
// signature gesture: the point snaps in on twos (arm whips from the chest to full extension in 2 frames, overshoots and settles).
function witnessHologram417(i){
  const kind=i%5, r=rng(400+i*7), K=meshKit(0);
  const mat=holoMat(['#8fe8ff','#9ff0ff','#7fd8ff'][i%3],.85), bright=new THREE.MeshBasicMaterial({color:hex('#e8ffff'),toneMapped:false});
  const G=new THREE.Group();scene.add(G);const o={};
  const sh=[.3,.36,.28,.3,.34][kind], hd=[[.13,.12,.14],[.1,.09,.2],[.11,.1,.13],[.12,.115,.12],[.12,.13,.13]][kind];
  const torso=new THREE.Mesh(new RoundedBoxGeometry(.2,sh*1.5,.34,4,.07),mat);torso.position.z=.17;G.add(torso);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.1,16).rotateX(Math.PI/2),mat);neck.position.z=.38;G.add(neck);
  const head=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat);head.scale.set(...hd);head.position.z=.43+hd[2];G.add(head);o.head=head;
  if(kind===0){const hair=new THREE.Mesh(new THREE.SphereGeometry(1.03,24,12,0,6.3,0,1.1),mat);hair.scale.set(...hd);hair.position.copy(head.position);G.add(hair);}
  if(kind===1){for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.006,.01,.16,6).rotateX(Math.PI/2),mat);a.position.set(-.02,s*.05,head.position.z+.22);a.rotation.x=s*.4;G.add(a);const b=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),bright);b.position.set(-.02,s*.085,head.position.z+.29);G.add(b);}}
  if(kind===2){const bun=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),mat);bun.position.set(-.06,0,head.position.z+.14);G.add(bun);}
  if(kind===3){const gl=new THREE.Mesh(new THREE.TorusGeometry(.03,.005,6,20).rotateY(Math.PI/2),bright);for(const s of [-1,1]){const g2=gl.clone();g2.position.set(.115,s*.045,head.position.z+.01);G.add(g2);}}
  if(kind===4){for(let k=0;k<5;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.025,.12,6),mat);f.position.set(-.04-k*.02,0,head.position.z+.12-k*.04);f.rotation.y=-.6-k*.25;G.add(f);}
    for(const s of [-1,1]){const fr=new THREE.Mesh(new THREE.ConeGeometry(.04,.1,8).rotateX(s*Math.PI/2),mat);fr.position.set(-.01,s*.14,head.position.z);G.add(fr);}}
  // lapels / collar as bright lines
  for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.01,.008,.2),bright);l.position.set(.101,s*.05,.25);l.rotation.x=s*.35;G.add(l);}
  // face on the head (bright strokes on the light, no fill)
  const fm=new THREE.Mesh(new THREE.BufferGeometry(),[bright,new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0})]);
  fm.scale.set(1/hd[0]*R_HEAD/R_HEAD,1,1);const fh=new THREE.Group();fh.position.copy(head.position);fh.scale.set(hd[0]/R_HEAD,hd[1]/R_HEAD,hd[2]/R_HEAD);G.add(fh);fh.add(fm);fm.scale.set(1,1,1);
  faceC(fm,{ex:[.075,.06,.07,.075,.08][kind],er:[.024,.03,.022,.022,.028][kind],pupil:.6,lid:.25,lt:.35,brow:[.07,.03,-.004,.034,.017],mouth:kind===3?'flat':'down',mw:.035,extra:kind===3?(F)=>{F.stroke(quad([-.05,-.06],[0,-.048],[.05,-.06]),.02,.02,0,.005);}:null});
  // the pointing arm (right): upper arm, forearm, hand with an index finger
  const ua=new THREE.Mesh(new THREE.CylinderGeometry(.035,.032,1,12).rotateX(Math.PI/2).translate(0,0,.5),mat),fa=ua.clone(),hand=new THREE.Mesh(new THREE.SphereGeometry(.04,12,8),mat),fin=new THREE.Mesh(new THREE.CylinderGeometry(.009,.01,1,8).rotateX(Math.PI/2).translate(0,0,.5),bright);
  scene.add(ua,fa,hand,fin);o.ua=ua;o.fa=fa;o.hand=hand;o.fin=fin;
  const shL=V3(.0,-sh*.7,.33);
  const mats=[mat];
  // u: 0 tucked .. 1 pointing; target: world point
  function update(t,{pos,face,target,on=1,u=1,tear=0}){
    G.visible=on>0;for(const m of [ua,fa,hand,fin])m.visible=on>0;if(!on)return;G.position.copy(pos);G.rotation.set(0,0,Math.atan2(face.y-pos.y,face.x-pos.x));
    mat.uniforms.time.value=t+i*.37;mat.uniforms.op.value=.85*on;mat.uniforms.tear.value=tear;bright.color.setScalar(on);
    G.updateMatrixWorld(true);
    const S=G.localToWorld(shL.clone()),tgt=target.clone(),dir=tgt.clone().sub(S).normalize();
    const tuck=G.localToWorld(V3(.14,-.05,.25)),reach=S.clone().addScaledVector(dir,.5);
    const hp=tuck.clone().lerp(reach,u),mid=S.clone().lerp(hp,.5).add(V3(0,0,-.08*(1-u)));
    const seg=(m,a,b)=>{m.position.copy(a);m.quaternion.setFromUnitVectors(ZUP,b.clone().sub(a).normalize());m.scale.set(1,1,a.distanceTo(b));};
    seg(ua,S,mid);seg(fa,mid,hp);hand.position.copy(hp);seg(fin,hp,hp.clone().addScaledVector(hp.clone().sub(mid).normalize(),.11*u+.02));
    head.rotation.z=.15*(1-u);
  }
  return {who:'witness_hologram',o,update,root:G};
}
