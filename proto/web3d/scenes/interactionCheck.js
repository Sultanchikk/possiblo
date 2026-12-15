//#include scenes/interact417.js
const errors417=[0,0,0];
for(let k=0;k<450;k++){
  const t=k/30,u=(k%90)/90,i=Math.floor(k/90),J=sample417(t);
  for(const s of ['L','R']){
    for(const [a,b,l] of [['hj','kn',DIM.th],['kn','an',DIM.sh],['sh','el',DIM.ua],['el','wr',DIM.fa]]){
      const d=J[a+s].distanceTo(J[b+s]);
      if(!(Math.abs(d-l)<.00001))throw Error('Segment '+a+' frame '+k);
    }
  }
  if(i===2&&u>=.28&&u<=.83){
    const handle=hinge417.localToWorld(V3(-.126,-.884,1.074));
    errors417[0]=Math.max(errors417[0],handle.distanceTo(performer.o.glR.position));
  }
  if(i===1&&u>=.4)errors417[1]=Math.max(errors417[1],actions417[i](u).hands.R.distanceTo(performer.o.glR.position));
  if(i===0)errors417[2]=Math.max(errors417[2],Math.abs(J.anL.z-.075));
}
if(errors417.some(e=>!(e<.0001)))throw Error('Contact drift '+errors417);
console.log('450 frames, peak door / cup / foot error in metres',...errors417);
const poseAt417=t=>JSON.stringify(sample417(t).wrR);
for(const t of [1.45,4.24,7.42,10.58,14.23]){
  const original=poseAt417(t);poseAt417(0);
  if(original!==poseAt417(t))throw Error('Seek '+t);
}
console.log('PASS lengths, random seeks');
for(const id of Object.keys(fleet417)){
  const car=vehicles.spawn(id,{interactive:true});
  car.root.position.set(1,3,.21);car.root.rotation.z=.61;
  const closed=car.anchor('driver'),seat=car.anchor('seat');
  car.openDoor(1);
  if(car.anchor('driver').distanceTo(closed)<.9||seat.distanceTo(car.anchor('seat'))>1e-6)throw Error(id+' hinge');
  car.openDoor(0);
  if(car.anchor('driver').distanceTo(closed)>1e-6)throw Error(id+' close');
}
console.log('PASS two driver hinges, static seats and door reset');
