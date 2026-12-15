//#include scenes/rushCheck.js
// Exercise the real sequencer without submitting hundreds of WebGL frames.
function cameraPose417(time){
  cache.clear();
  const [t]=moment417(time);
  direct417(time,t,motion417.pose(hero417,t));
  return [...cam.position,...cam.quaternion,cam.fov];
}
function assertCamera417(ok,label){if(!ok)throw Error('Camera regression: '+label);}
for(const hit of cinema417.hits){
  const first=Math.ceil(hit.time*FPS-1e-6);
  const n=Math.round(hit.hold*FPS);
  const freeze=cameraPose417(first/FPS);
  for(let i=0;i<n;i++){
    const now=cameraPose417((first+i)/FPS);
    assertCamera417(now.slice(0,7).every((x,j)=>Math.abs(x-freeze[j])<1e-6),'hold '+hit.time);
    assertCamera417(now[7]<50,'punch '+hit.time);
  }
  assertCamera417(cameraPose417((first+n)/FPS)[7]>50,'release '+hit.time);
}
for(const [start,end] of [[9.95,9.95+closeDuration417],[11.46+(8/FPS-closeDuration417),11.73]]){
  const frames=Math.ceil(end*FPS)-Math.ceil(start*FPS);
  assertCamera417(frames>=6&&frames<=10&&cameraShot417(start)[1]==='EXTREME_CLOSEUP','closeup');
}
const dashPose=cameraPose417(10.38);
cameraPose417(13.14);
assertCamera417(cameraPose417(10.38).every((x,i)=>x===dashPose[i]),'seek');
const walk=AnimeMotionConfig.states.walk;
const rate=walk.stepRate;
walk.stepRate=2;
assertCamera417(motion417.mixer.sample('K',308/FPS).time===307/FPS,'pose on twos');
assertCamera417(cameraPose417(308/FPS).every(Number.isFinite),'stepped tracking');
walk.stepRate=rate;
console.log('PASS six real-time hit stops, anticipation cuts, seek and stepped tracking');
