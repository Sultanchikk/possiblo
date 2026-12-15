// Parallel-transport a tapered cross section over a rounded elbow.
// Reuse one buffer for the skin and its inverted hull.
function flexibleArm417(actor,s){
  const o=actor.o,rows=24,cols=14;
  const geoArm=new THREE.BufferGeometry(),p=new THREE.BufferAttribute(new Float32Array((rows+1)*cols*3),3);
  geoArm.setAttribute('position',p.setUsage(THREE.DynamicDrawUsage));
  const index=[];
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
    const a=i*cols+j,b=i*cols+(j+1)%cols;
    index.push(a,b,a+cols,b,b+cols,a+cols);
  }
  geoArm.setIndex(index);
  const arm=M(geoArm,o['ua'+s].material,anime.outline*.79);
  o.head.parent.add(arm);
  o['ua'+s].visible=o['fa'+s].visible=false;
  return J=>{
    const a=J['sh'+s],b=J['el'+s],c=J['wr'+s];
    const start=a.clone().lerp(b,.47),end=c.clone().lerp(b,-.034);
    const before=b.clone().lerp(a,.185),after=b.clone().lerp(c,.195);
    const pts=[];
    for(let i=0;i<=rows;i++){
      if(i<6)pts.push(start.clone().lerp(before,i/6));
      else if(i<14){
        const v=(i-6)/8;
        pts.push(before.clone().lerp(b,v).lerp(b.clone().lerp(after,v),v));
      }else pts.push(after.clone().lerp(end,(i-14)/10));
    }
    let normal=V3(0,1,0);
    for(let i=0;i<=rows;i++){
      const tangent=pts[Math.min(rows,i+1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
      if(Math.abs(normal.dot(tangent))>.999)normal=V3(1,0,0);
      const binormal=tangent.clone().cross(normal).normalize();
      normal=binormal.clone().cross(tangent).normalize();
      const radius=.039-.006*ease(i,0,9)+.004*ease(i,10,15)-.012*ease(i,15,24);
      for(let j=0;j<cols;j++){
        const u=j*Math.PI*2/cols;
        const pos=pts[i].clone().addScaledVector(normal,radius*Math.cos(u)).addScaledVector(binormal,radius*Math.sin(u));
        p.setXYZ(i*cols+j,pos.x,pos.y,pos.z);
      }
    }
    p.needsUpdate=true;geoArm.computeVertexNormals();geoArm.computeBoundingSphere();
  };
}
