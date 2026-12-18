//#include src/interiors/Rooms.js
//#include src/vehicles/Fleet.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/AnimeMotion.js
//#include src/animation/InteractionTrack.js
const ease=(x,a,b)=>ss((x-a)/(b-a));
const sets=['apartment','apartment','office','hospital'].map((type,i)=>interiors.createRoom({type,time:i===0?'sunset':'day'}).root);
sets.push(new THREE.Group());sets.forEach(r=>scene.add(r));
function prop417(group,p,size,color){
  const obj=new THREE.Mesh(new RoundedBoxGeometry(...size,3,Math.min(.035,Math.min(...size)*.25)),new THREE.MeshLambertMaterial({color}));
  obj.position.set(...p);obj.castShadow=true;obj.receiveShadow=true;group.add(obj);return obj;
}
const wood417=0xb56636;
for(const a of [-1,1])for(const b of [-1,1])prop417(sets[0],[.19*a,.199*b,.235],[.047,.047,.47],wood417);
prop417(sets[0],[0,0,.44],[.5,.55,.091],0x24777b);
prop417(sets[0],[-.23,0,.694],[.071,.54,.584],wood417);
prop417(sets[1],[.8,0,.664],[.78,1.21,.073],wood417);
for(const s of [-1,1])for(const x of [.49,1.1])prop417(sets[1],[x,.51*s,.324],[.067,.067,.649],wood417);
const cup417=new THREE.Group(),cupStart=V3(.591,-.18,.796);
sets[1].add(cup417);
const mugBody=new THREE.Mesh(new THREE.CylinderGeometry(.081,.067,.185,40),new THREE.MeshLambertMaterial({color:0xff772a}));
mugBody.rotation.x=Math.PI/2;cup417.add(mugBody);
const coffee=new THREE.Mesh(new THREE.CylinderGeometry(.073,.073,.006,32),new THREE.MeshBasicMaterial({color:0x492819}));
coffee.rotation.x=Math.PI/2;coffee.position.z=.091;cup417.add(coffee);
const loop417=new THREE.Mesh(new THREE.TorusGeometry(.054,.012,8,30),mugBody.material);
loop417.rotation.x=Math.PI/2;loop417.position.x=-.085;cup417.add(loop417);
const hinge417=new THREE.Group();sets[2].add(hinge417);hinge417.position.set(.68,.574,0);
prop417(hinge417,[0,-.55,1.115],[.074,1.1,2.23],0x38727a);
prop417(hinge417,[-.04,-.55,1.634],[.019,.78,.706],0x98c7d4);
prop417(hinge417,[-.091,-.884,1.074],[.115,.198,.043],0xeac582);
for(const d of [-1,1]){
  prop417(sets[2],[.68,.024+d*1.55,1.36],[.14,1.97,2.72],0xdad9c5);
  prop417(sets[2],[.68,.024+d*.588,1.145],[.175,.079,2.29],0x284252);
}
prop417(sets[2],[.68,0,2.515],[.18,1.19,.51],0xdad9c5);
// Parking bay, viewed from the driver side.
const bay=sets[4];
prop417(bay,[0,0,-.08],[17,13,.16],0x737d8b);
prop417(bay,[0,-4.34,1.85],[17,.2,3.7],0x77909d);
prop417(bay,[0,-4.21,1.17],[17,.08,.43],0xe3a348);
for(const x of [-5.7,-2.98,2.98,5.7]){
  prop417(bay,[x,-4,1.8],[.42,.6,3.6],0x394d60);
  prop417(bay,[x,-4,1.18],[.44,.64,.42],0xe3a348);
  prop417(bay,[x,-1.1,.005],[.102,5.99,.01],0xe7e1c4);
}
const fill417=new THREE.HemisphereLight(0xf1faff,0xb7bdd5,1.85);fill417.position.z=4;
const key417=new THREE.DirectionalLight(0xffe6c3,2.31);key417.position.set(-3,4,7);key417.castShadow=true;key417.shadow.normalBias=.022;
bay.add(fill417,key417,key417.target);
const auto417=vehicles.spawn('Atlas_S90',{interactive:true});
sets[4].add(auto417.root);auto417.root.position.y=-1.32;
const performer=actor417('K'),stage417=new THREE.Group();scene.add(stage417);
for(const m of Object.values(performer.o))if(m.parent===scene)stage417.add(m);
HOME.K=[V3(),0];KEYS.K=[[0,P({})],[5,P({})]];
const perform417=breakoutMotion(performer,[],[]);
AnimeMotionConfig.actors.K.contacts=[];routes417.length=0;
const openAngle=u=>1.15*ease(u,.34,.84);
const actions417=[u=>interactions417.sit(u),u=>interactions417.pickUp(u,cupStart.clone().add(V3(-.102,0,0))),
  u=>interactions417.openDoor(u,V3(-.126,-.884,1.074).applyAxisAngle(V3(0,0,1),openAngle(u)).add(hinge417.position)),
  u=>interactions417.lieDown(u),u=>interactions417.enterCar(u)];
function sample417(t){
  cache.clear();
  const i=Math.min(4,Math.floor(t/3)),f=t-i*3,u=f/3;
  sets.forEach((r,j)=>r.visible=i===j);
  stage417.position.set(...[[0,0,0],[0,0,0],[0,0,0],[-2.25,2.12,.885],[0,-1.32,0]][i]);
  stage417.rotation.z=i===3?-Math.PI/2:0;
  interactions417.bind(performer,actions417[i]);
  const J=perform417.pose(performer,f);
  hinge417.rotation.z=openAngle(u);
  cup417.position.copy(cupStart);
  if(i===1&&u>=.4)cup417.position.copy(performer.o.glR.position).add(V3(.102,0,0));
  auto417.openDoor(1);
  const views=[
    [[1.81,-3.02,1.29],[.11,0,.93],29],
    [[1.1,-2.12,1.39],[.28,0,1.11],29],
    [[-2.97,-1.2,1.55],[.53,-.04,1.03],29],
    [[.44,1.39,2.24],[-2.25,2.12,1.29],28],
    [[-1.16,2.72,1.24],[0,-.52,.95],25]
  ];
  const [eye,goal,lens]=views[i];look(V3(...eye),V3(...goal),lens,0);
  return J;
}
cv.width=1024;cv.height=576;gl.setSize(1024,576,false);
window.renderFrame=t=>{sample417(t);gl.render(scene,cam);g.drawImage(gl.domElement,0,0);};
window.DUR=15;window.READY=true;
