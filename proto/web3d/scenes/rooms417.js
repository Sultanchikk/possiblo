//#include src/interiors/Rooms.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/AnimeMotion.js
const ease=(x,a,b)=>ss((x-a)/(b-a));
const roomList=interiors.types.map((type,i)=>interiors.createRoom({type,time:['sunset','day','day','night','night'][i]}));
for(const room of roomList)scene.add(room.root);
const visitor=actor417('K'),aisle=new THREE.Group();scene.add(aisle);
for(const m of Object.values(visitor.o))if(m.parent===scene)aisle.add(m);
aisle.position.y=-.53;HOME.K=[V3(),0];KEYS.K=[[0,P({})],[4,P({})]];
const walkRoom=breakoutMotion(visitor,[],[]);
routes417.splice(0,routes417.length,{kind:'walk',start:0,end:3,x:-1.69,speed:1.12});
AnimeMotionConfig.actors.K.contacts=[];
cv.width=1024;cv.height=576;gl.setSize(1024,576,false);
window.renderFrame=t=>{
  cache.clear();
  const index=clamp(Math.floor(t/3),0,4),local=t-index*3;
  roomList.forEach((r,i)=>r.root.visible=i===index);
  walkRoom.pose(visitor,local);
  const x=[1.45-local*.77,-1.65+local*.64,1.15-local*.53,-1.65+local*.92,.45-.2*local][index];
  look(V3(x,-3.94,[1.53,1.7,1.38,1.6,1.16][index]+.11*Math.sin(local)),V3(0,1.4,1.29),index===4?19+local:21,0);
  gl.render(scene,cam);g.drawImage(gl.domElement,0,0);
};
window.DUR=15;window.READY=true;
