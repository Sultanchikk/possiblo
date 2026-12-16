// scan_drone (c03_s001): the interrogation drone. Design sheet:
// role: a cold little machine that circles the suspect's head and scans the face; centre of gravity in the lower lens pod.
// proportions: a 0.26 m disc body, a heavy round lens pod hung under the front (the "face"), two side ducted rotors, a whip antenna.
// silhouette at thumbnail size: a flat disc with a big round eye under it (reads as an eye-on-a-saucer, never a ball).
// expression range: the iris narrows (focus), widens (alarm), the pod tilts (curious), the red scan line fans out of the lens.
// materials: matte graphite shell with a scuffed white stripe, a polished steel rim, a deep red glass lens with a hot pupil.
// signature gesture: a quick double head-tilt before each scan; flight rhythm: a hovering bob at 1.3 Hz with a slight lag tilt into turns.
function scanDrone417(){
  const K=meshKit(.8), o={};
  const shell=cel417('#3a3f48','#0f1115','#22262d',.7), steel=cel417('#c8ced8','#4a5060','#8a92a0',.8), stripe=cel417('#e8eaee','#8a8e96');
  const root=new THREE.Group();scene.add(root);o.root=root;
  const body=new THREE.Group();root.add(body);o.body=body;
  const disc=K.mesh(new THREE.CylinderGeometry(.13,.15,.06,40).rotateX(Math.PI/2),shell);body.add(disc);
  const dome=K.mesh(new THREE.SphereGeometry(.11,32,16,0,6.3,0,Math.PI/2).rotateX(Math.PI/2),shell);dome.scale.z=.45;dome.position.z=.03;body.add(dome);
  const rim=K.mesh(new THREE.TorusGeometry(.148,.012,10,48),steel,.5);body.add(rim);
  const str=new THREE.Mesh(new THREE.TorusGeometry(.105,.006,6,48,2.2),stripe);str.position.z=.06;str.rotation.z=-1.1;body.add(str);
  // lens pod under the front: the face
  const pod=new THREE.Group();pod.position.set(.08,0,-.045);body.add(pod);o.pod=pod;
  const podS=K.mesh(new THREE.SphereGeometry(.07,32,20),shell);pod.add(podS);
  const bezel=K.mesh(new THREE.TorusGeometry(.05,.011,10,36).rotateY(Math.PI/2),steel,.5);bezel.position.x=.055;pod.add(bezel);
  const lensM=new THREE.MeshBasicMaterial({color:hex('#5a0a0e')}),irisM=new THREE.MeshBasicMaterial({color:hex('#ff2a2a'),toneMapped:false}),hotM=new THREE.MeshBasicMaterial({color:hex('#fff0e0'),toneMapped:false});
  const lens=new THREE.Mesh(new THREE.CircleGeometry(.046,36).rotateY(Math.PI/2),lensM);lens.position.x=.064;pod.add(lens);
  o.iris=new THREE.Mesh(new THREE.RingGeometry(.012,.03,36).rotateY(Math.PI/2),irisM);o.iris.position.x=.066;pod.add(o.iris);o.iris.layers.enable(2);
  o.hot=new THREE.Mesh(new THREE.CircleGeometry(.008,16).rotateY(Math.PI/2),hotM);o.hot.position.x=.067;pod.add(o.hot);o.hot.layers.enable(2);
  const glint=new THREE.Mesh(new THREE.CircleGeometry(.008,12).rotateY(Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff}));glint.position.set(.068,.02,.02);pod.add(glint);
  // rotors in side ducts
  o.rot=[];
  for(const s of [-1,1]){const duct=K.mesh(new THREE.TorusGeometry(.055,.014,10,32),shell);duct.position.set(-.02,s*.2,0);body.add(duct);
    const arm=K.mesh(new THREE.BoxGeometry(.05,.07,.018),shell);arm.position.set(-.02,s*.135,0);body.add(arm);
    const blade=new THREE.Mesh(new THREE.CircleGeometry(.05,24),new THREE.MeshBasicMaterial({color:0x9aa4b4,transparent:true,opacity:.35,depthWrite:false}));blade.position.set(-.02,s*.2,.002);body.add(blade);o.rot.push(blade);
    const hub=K.mesh(new THREE.CylinderGeometry(.01,.01,.02,10).rotateX(Math.PI/2),steel);hub.position.set(-.02,s*.2,0);body.add(hub);}
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(.002,.003,.16,6).rotateX(Math.PI/2).translate(0,0,.08),steel);ant.position.set(-.09,.04,.04);ant.rotation.y=-.5;body.add(ant);
  const tip=new THREE.Mesh(new THREE.SphereGeometry(.007,8,6),new THREE.MeshBasicMaterial({color:0xff3030}));tip.position.set(-.155,.04,.14);body.add(tip);tip.layers.enable(2);o.tip=tip;
  for(const m of [disc,dome,rim,podS,bezel])m.castShadow=true;
  root.traverse(m=>{if(m.isMesh)m.layers.enable(1);});
  // red scan fan: a thin additive triangle from the lens to a line on the target
  const fanM=new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  o.fan=new THREE.Mesh(new THREE.BufferGeometry(),fanM);scene.add(o.fan);o.fan.layers.enable(2);
  const lineM=new THREE.MeshBasicMaterial({color:0xff5a4a,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
  o.line=new THREE.Mesh(new THREE.BufferGeometry(),lineM);scene.add(o.line);o.line.layers.enable(2);
  const light=new THREE.PointLight(hex('#ff3030'),1.5,1.6,1.6);pod.add(light);light.position.x=.15;o.light=light;
  // pos: world point, aim: world point the pod looks at, scan: null or {a,b,width} (a line segment on the target), focus 0..1, t
  function update(t,{pos,aim,scan=null,focus=.5,visible=true}){
    root.visible=visible;o.fan.visible=o.line.visible=visible&&!!scan;if(!visible)return;
    const bob=.012*Math.sin(t*2*Math.PI*1.3);root.position.copy(pos).add(V3(0,0,bob));
    const d=aim.clone().sub(root.position);const yaw=Math.atan2(d.y,d.x);
    root.rotation.set(0,0,0);root.rotateZ(yaw);
    const lagRoll=.12*Math.sin(t*1.7),pitch=Math.atan2(-d.z,Math.hypot(d.x,d.y));
    body.rotation.set(lagRoll,.08,0);pod.rotation.set(0,pitch*.9-.08,.25*Math.sin(t*9)*Math.max(0,Math.sin(t*1.1)-.85)*6);   // double head-tilt tic
    const ir=.012+.012*(1-focus);o.iris.scale.setScalar(ir/.012*.6+.4);o.hot.scale.setScalar(.8+.6*focus);
    for(const b of o.rot)b.rotation.z=t*60;o.tip.visible=Math.sin(t*7)>0;
    if(scan){const L=pod.localToWorld(V3(.07,0,0));const a=scan.a,b=scan.b;
      setGeo(o.fan,[L,a,b],[[0,1,2]]);
      const n=b.clone().sub(a).normalize(),up=L.clone().sub(a).cross(n).normalize().multiplyScalar(scan.width||.006);
      setGeo(o.line,[a.clone().add(up),b.clone().add(up),b.clone().sub(up),a.clone().sub(up)],[[0,1,2,3]]);}
  }
  return {who:'scan_drone',o,update,root};
}
