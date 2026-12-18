//#include scenes/city417.js
function checkCity417(ok,msg){if(!ok)throw Error(msg);}
const same417=city.createStreet(settings417);
checkCity417(JSON.stringify(same417.lots)===JSON.stringify(block417.lots),'seed repeatability');
const short417=city.createStreet({length:40,seed:8,traffic:false,time:'day',detail:'low',extras:[{type:'bench',x:-2,y:5}]});
checkCity417(short417.cars.length===0&&short417.lots.length===10,'short daytime street');
function poses417(t){
  block417.update(t);
  return JSON.stringify(block417.cars.map(c=>c.root.position));
}
const start417=poses417(1.9);
for(let i=0;i<240;i++){
  block417.update(i/30);
  for(const car of block417.cars){
    const y=Math.abs(car.root.position.y),w=fleet417[car.id].width/2;
    checkCity417(y-w>0&&y+w<3.6,'lane clearance');
  }
}
checkCity417(poses417(1.9)===start417,'nonlinear seek');
checkCity417(block417.root.children.filter(c=>c.isInstancedMesh).length===3,'static batching');
console.log('PASS deterministic lots, 240 traffic samples, playback seek, three instance batches, compact preset');
