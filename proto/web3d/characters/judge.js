// judge (c03_s013-s015): the hologram judge, three times Kirito's size. Design sheet:
// role: the system's voice; huge, blocky, indifferent. Centre of gravity: the massive robed shoulders; it never leans, only tilts the head.
// proportions: a 2.9 m bust rising from the floor projector: broad trapezoid robe (wide high shoulders, a stiff standing collar, a sash with
//   a seal medallion), a square-jawed blocky head with a flat-topped judicial cap and two lappets, heavy brow ridge.
// silhouette at thumbnail size: a black-robed block with a flat cap - a mountain with a face.
// expression range: level stare -> lids lower (verdict) -> mouth opens a beat late (lip-sync delayed 0.12 s) -> face glitches between
//   frames (tear bands, a second offset face) -> the whole figure collapses into a horizontal line, then a dot.
// garment: robe pleats as engraved bright bands, collar edge, sash; material: cold cyan-white light, scan lines, glitch tear.
// signature gesture: the slow head-tilt down before speaking; the gavel hand rises once on "Transfer is immediate".
function judge417(){
  const mat=holoMat('#7fd2ff',.5), edge=new THREE.MeshBasicMaterial({color:hex('#dff8ff'),toneMapped:false});
  const G=new THREE.Group();scene.add(G);const o={};
  const B=new THREE.Group();G.add(B);o.body=B;
  // robe: lofted trapezoid with pleats
  const robe=new THREE.Mesh(new THREE.CylinderGeometry(.62,.95,1.7,6,8).rotateX(Math.PI/2),mat);robe.scale.set(.7,1,1);robe.position.z=.85;B.add(robe);
  for(let k=-3;k<=3;k++){const pl=new THREE.Mesh(new THREE.BoxGeometry(.012,.012,1.5),edge);pl.position.set(.5-.02*Math.abs(k),k*.17,.8);pl.rotation.y=-.12;B.add(pl);}
  const shoulders=new THREE.Mesh(new RoundedBoxGeometry(.75,1.5,.35,4,.12),mat);shoulders.position.z=1.75;B.add(shoulders);
  const collar=new THREE.Mesh(new THREE.CylinderGeometry(.3,.36,.3,20,1,true).rotateX(Math.PI/2),mat);collar.position.z=2.02;B.add(collar);
  const collarEdge=new THREE.Mesh(new THREE.TorusGeometry(.3,.012,6,40),edge);collarEdge.position.z=2.17;B.add(collarEdge);
  const sash=new THREE.Mesh(new THREE.BoxGeometry(.04,.16,1.2),edge);sash.position.set(.34,.1,1.3);sash.rotation.x=.55;B.add(sash);
  const seal=new THREE.Mesh(new THREE.TorusGeometry(.08,.014,8,24).rotateY(Math.PI/2),edge);seal.position.set(.37,-.12,1.55);B.add(seal);
  // head: blocky with a heavy brow, square jaw, flat cap with lappets
  const H=new THREE.Group();H.position.z=2.45;B.add(H);o.head=H;
  const skull=new THREE.Mesh(new RoundedBoxGeometry(.5,.46,.56,5,.16),mat);H.add(skull);
  const jaw=new THREE.Mesh(new RoundedBoxGeometry(.4,.4,.2,4,.08),mat);jaw.position.set(.04,0,-.24);H.add(jaw);
  const brow=new THREE.Mesh(new THREE.BoxGeometry(.08,.44,.06),mat);brow.position.set(.24,0,.1);H.add(brow);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(.6,.6,.12),mat);cap.position.z=.34;H.add(cap);
  const capEdge=new THREE.Mesh(new THREE.BoxGeometry(.62,.62,.012),edge);capEdge.position.z=.28;H.add(capEdge);
  for(const s of [-1,1]){const lp=new THREE.Mesh(new THREE.BoxGeometry(.05,.1,.45),mat);lp.position.set(-.05,s*.27,.0);H.add(lp);}
  // face: bright strokes on a projected sphere surface sized to the skull front
  const fm=new THREE.Mesh(new THREE.BufferGeometry(),[edge,new THREE.MeshBasicMaterial({visible:false})]);
  const fg=new THREE.Group();fg.scale.set(1.15,1.15,1.25);fg.position.set(.03,0,-.03);H.add(fg);fg.add(fm);o.face=fm;
  const ghost=fm.clone();ghost.material=[new THREE.MeshBasicMaterial({color:hex('#ff6a8a'),transparent:true,opacity:.6,toneMapped:false}),fm.material[1]];fg.add(ghost);o.ghost=ghost;
  // gavel hand (right): a block fist rising on "Transfer is immediate"
  const arm=new THREE.Mesh(new RoundedBoxGeometry(.24,.24,.9,3,.08),mat);arm.position.set(.3,-.62,1.2);arm.rotation.y=-.9;B.add(arm);o.arm=arm;
  const fist=new THREE.Mesh(new RoundedBoxGeometry(.24,.22,.2,3,.07),mat);fist.position.set(.65,-.62,1.5);B.add(fist);o.fist=fist;
  G.traverse(m=>{if(m.isMesh&&m.material!==mat)m.layers.enable(2);});
  // the dot / line it collapses into
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.04,16,12),new THREE.MeshBasicMaterial({color:hex('#e8ffff'),toneMapped:false}));G.add(dot);dot.layers.enable(2);o.dot=dot;
  // state: {pos, yaw, talk: {open,wide} (already delayed by the caller), lid, glitch 0..1, collapse 0..1 (0 normal, .5 a line, 1 a dot), gavel 0..1}
  function update(t,s){
    G.position.copy(s.pos);G.rotation.set(0,0,s.yaw||0);
    mat.uniforms.time.value=t;mat.uniforms.tear.value=s.glitch||0;
    const c=s.collapse||0;
    const sz=c<.5?1-c*1.9:.05, sx=c<.5?1:Math.max(.0,1-(c-.5)*2);
    B.scale.set(1,c<.5?1+c*.6:(1.3)*sx+.02,sz);B.position.z=c<.5?c*2.4:1.2;B.visible=c<.98;
    dot.visible=c>.85;dot.position.set(0,0,1.2);dot.scale.setScalar(c>.95?1+3*(c-.95)*20*(1-c):1);
    const g=s.glitch||0, jit=g*((Math.sin(t*97)>.6)?1:0);
    H.rotation.set(jit*.15,(s.tilt||0),jit*.1);
    faceC(fm,{ex:.075,er:.026,eh:.9,pupil:.45,lid:s.lid??.35,lt:.2,lidLine:true,brow:[.07,.02,-.002,.045,.022],mouth:'flat',mw:.05,my:-.1},{open:1,mouth:s.talk});
    ghost.visible=jit>0;if(ghost.visible){faceC(ghost,{ex:.075,er:.026,eh:.9,pupil:.45,lid:.6,brow:null,mouth:'flat',mw:.05,my:-.1},{mouth:{open:.3}});ghost.position.set(0,.03*Math.sin(t*41),.02);}
    const gv=s.gavel||0;fist.position.set(.65,-.62,1.5+.5*gv);arm.rotation.y=-.9+.5*gv;
  }
  return {who:'judge',o,update,root:G};
}
