//#include scenes/rooms417.js
function roomAssert(ok,msg){if(!ok)throw Error(msg);}
for(const room of roomList){
  const target=Object.keys(room.anchors)[0];
  const transform=new THREE.Matrix4();
  const size=new THREE.Vector3(),pos=new THREE.Vector3();
  for(const m of room.root.children.filter(m=>m.isInstancedMesh)){
    for(let i=0;i<m.count;i++){
      m.getMatrixAt(i,transform);
      transform.decompose(pos,new THREE.Quaternion(),size);
      roomAssert(transform.elements.every(Number.isFinite),'nonfinite instance');
      if(pos.z-size.z/2>2.2||pos.z+size.z/2<.002)continue;
      roomAssert(Math.abs(pos.x)>1.98+size.x/2||Math.abs(pos.y+.53)>.29+size.y/2,'aisle obstruction '+target);
    }
  }
  room.root.position.set(5,3,1);room.root.rotation.z=.78;
  roomAssert(room.root.worldToLocal(room.anchor(target)).distanceTo(room.anchors[target])<1e-6,'world anchor');
  room.root.position.setScalar(0);room.root.rotation.z=0;
}
const signature417=r=>r.root.children.filter(m=>m.isInstancedMesh).map(m=>m.instanceMatrix.array.join(',')+m.instanceColor.array.join(',')).join('|');
roomAssert(signature417(roomList[0])===signature417(interiors.createRoom({type:'apartment',time:'sunset'})),'seed mismatch');
roomAssert(signature417(interiors.createRoom({type:'apartment',detail:'low'}))!==signature417(roomList[0]),'detail mismatch');
console.log('PASS five walking lanes, transforms, deterministic seed and detail override');
