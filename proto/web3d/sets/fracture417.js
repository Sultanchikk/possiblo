// A single partition. Adjacent cells reuse the same jagged radial boundaries.
function makeFracture417(x){
  const rand=rng(507),pieces=[], wall=new THREE.Group(), seams=new THREE.Group();
  scene.add(wall,seams);
  const count=24,originZ=1.35;
  const dirs=Array.from({length:count},(_,i)=>2*Math.PI*(i+.4*rand())/count);
  const radii=[0,.36,.79,1.31,1.96,2.66,4.6,8];
  const grid=radii.map((r,k)=>dirs.map(a=>{
    const angle=a+(k===0?0:.119*(rand()-.5)),d=r*(.87+rand()*.22);
    return new THREE.Vector2(Math.cos(angle)*d,Math.sin(angle)*d);
  }));
  const coats=['#687b98','#8190a6','#627592','#9baabd'].map(c=>cel417(c,'#43536b','#61718b'));
  for(let k=0;k<grid.length-1;k++)for(let i=0;i<count;i++){
    const next=(i+1)%count;
    const pts=[grid[k][i],grid[k+1][i],grid[k+1][next]];
    if(k)pts.push(grid[k][next]);
    const mid=pts.reduce((p,q)=>p.add(q),new THREE.Vector2()).multiplyScalar(1/pts.length);
    const pos=V3(x,mid.x,originZ+mid.y);
    const shape=new THREE.Shape(pts.map(p=>p.clone().sub(mid)));
    const geo=new THREE.ExtrudeGeometry(shape,{depth:.165,bevelEnabled:false});
    geo.applyMatrix4(new THREE.Matrix4().makeBasis(V3(0,1,0),V3(0,0,1),V3(1,0,0)));
    const piece=new THREE.Mesh(geo,coats[Math.floor(rand()*4)]);
    piece.position.copy(pos);wall.add(piece);
    const crack=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.concat(pts[0]).map(v=>V3(-.004,v.x-mid.x,v.y-mid.y))),new THREE.LineBasicMaterial({color:0x192133}));
    piece.add(crack);
    const freed=k<=3||k===4&&i%3!==0;
    if(freed)pieces.push({piece,pos,k,vel:V3(2+rand()*4,mid.x*1.62+rand()-.5,mid.y+rand()*4),spin:V3(rand()*9-4,rand()*10-5,rand()*10-5)});
    else piece.layers.enable(1);
  }
  function rail(y,z,dy,dz,color){
    const m=new THREE.Mesh(new THREE.BoxGeometry(.083,dy,dz),flatM(color));m.position.set(x-.047,y,z);seams.add(m);
  }
  for(const s of [-1,1]){
    rail(2.51*s,2.82,.17,5.64,'#253143');rail(2.51*s,1.61,.055,2.72,'#cd4941');
  }
  rail(0,3.94,5.22,.21,'#253143');
  const intact=new THREE.Mesh(new THREE.BoxGeometry(.18,8,6),cel417('#8091ab','#41506a','#697890'));
  intact.position.set(x+.06,0,3);scene.add(intact);
  for(let i=-3;i<=3;i++)rail(i,3,.012,6,'#364458');
  for(let i=0;i<7;i++)rail(0,.81*i,8,.01,'#364458');
  return t=>{
    const elapsed=t-2.6;
    intact.visible=elapsed<0;seams.visible=elapsed<0;wall.visible=elapsed>=0;
    if(!wall.visible)return;
    for(const {piece,pos,vel,k,spin} of pieces){
      const u=Math.max(0,elapsed-k*.023);
      piece.visible=u<1.32;
      piece.position.copy(pos).addScaledVector(vel,u);piece.position.z-=5.6*u*u;
      piece.rotation.set(spin.x*u,spin.y*u,spin.z*u);
      piece.scale.setScalar(1-ease(u,.48,1.32));
    }
  };
}
