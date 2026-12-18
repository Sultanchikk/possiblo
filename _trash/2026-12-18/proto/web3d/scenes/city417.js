const ease=(x,a,b)=>ss((x-a)/(b-a));
//#include src/city/Street.js
const settings417={length:96,time:globalThis.streetTime??'sunset',seed:417,traffic:true};
const block417=city.createStreet(settings417);
scene.add(block417.root);
block417.lightScene(scene);
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/AnimeMotion.js
const pedestrian417=actor417('K');
HOME.K=[V3(),0];KEYS.K=[[0,P({})],[9,P({})]];
const pavement417=new THREE.Group();scene.add(pavement417);
for(const m of Object.values(pedestrian417.o))if(m.parent===scene)pavement417.add(m);
pavement417.position.set(0,5.96,block417.sidewalkHeight);
const walking417=breakoutMotion(pedestrian417,[],[]);
routes417.splice(0,routes417.length,{kind:'walk',start:0,end:8,x:-4.54,speed:1.09});
AnimeMotionConfig.actors.K.contacts=[];
gl.shadowMap.type=THREE.PCFShadowMap;
const ww=globalThis.smallStreet?768:1152,hh=ww*9/16;
gl.setSize(ww,hh,false);cv.width=ww;cv.height=hh;
window.renderFrame=t=>{
  cache.clear();
  const J=walking417.pose(pedestrian417,t);
  block417.update(t*.78);
  const carX=block417.cars[0].root.position.x;
  if(t<3.3)look(V3(-11+t*1.7,-4.19,1.52),V3(3+t,1.8,1.81),21,-.012);
  else if(t<5.7)look(V3(J.hip.x+1.29,4.99,1.08),V3(J.hip.x+.25,5.96,1.14),12,-.014);
  else look(V3(carX+6,-4,10+(t-5.7)*2.25),V3(carX-2,1,0),23,0);
  gl.render(scene,cam);g.drawImage(gl.domElement,0,0);
};
window.DUR=8;window.READY=true;
