//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/hall417.js
//#include src/vehicles/Fleet.js
const garageAir=hall417(W,H),garageGrade=compose417(W,H);
const cars=Object.keys(fleet417).map(id=>vehicles.spawn(id));
for(const car of cars)scene.add(car.root);
window.DUR=6;
window.renderFrame=t=>{
  const idx=+(t>=3),angle=.68+.51*(t%3)/3;
  cars.forEach((c,i)=>{c.root.visible=i===idx;});
  look(V3(5.86*Math.cos(angle),-3.37,1.74),V3(.15,0,.75),23,-.015);
  garageAir(t);garageGrade(t,0);
};
window.READY=true;
