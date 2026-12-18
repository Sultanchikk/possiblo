//#include scenes/cameraCheck.js
//#include src/vehicles/Fleet.js
const study417={kind:'walk',start:0,end:2,x:0,speed:1.55};
function testBody417(){
  const cfg=AnimeMotionConfig.body;
  const base=rig('K',0),before=JSON.stringify(base);
  let worst=0,legacy=0;
  for(let f=0;f<180;f++){
    const t=f/90;
    cfg.enabled=false;
    const old=locomotion417(base,t,study417);
    cfg.enabled=true;
    const pose=locomotion417(base,t,study417);
    for(const [side,d] of bodySides417){
      const foot=step417(t,study417,d);
      if(foot.u<gait417.walk.stance){
        worst=Math.max(worst,pose['an'+side].distanceTo(foot.point));
        legacy=Math.max(legacy,old['an'+side].distanceTo(foot.point));
      }
      for(const [a,b,l] of [['hj','kn',DIM.th],['kn','an',DIM.sh],['sh','el',DIM.ua],['el','wr',DIM.fa]]){
        if(Math.abs(pose[a+side].distanceTo(pose[b+side])-l)>1e-6)throw Error('Bone length '+a);
      }
    }
  }
  if(worst>.0001||before!==JSON.stringify(base))throw Error('Drift or cache mutation '+worst);
  console.log('PASS 180 samples: peak stance error (m)',legacy,worst);
  const stance=locomotion417(base,.2,study417);
  for(const id of Object.keys(fleet417)){
    const car=vehicles.spawn(id);
    car.root.rotation.z=.7;car.root.position.set(3,1,0);car.drive(3,.3);
    const local=car.root.worldToLocal(car.anchor('driver'));
    if(Math.abs(local.y-fleet417[id].width/2-.034)>1e-6)throw Error('Bad handle '+id);
    const target=stance.shR.clone().add(V3(.605,0,-.08));
    car.root.position.add(target.clone().sub(car.anchor('driver')));
    const J=bodyContacts417(stance,{wristR:{point:car.anchor('driver')}},cfg);
    if(J.wrR.distanceTo(target)>.0001||J.anL.distanceTo(stance.anL)>.0001)throw Error('Reach '+id);
  }
  console.log('PASS both car anchor transforms and constrained wrist reach');
}
testBody417();
