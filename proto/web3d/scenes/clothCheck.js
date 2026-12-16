//#include scenes/motionCheck.js
const garments417=['chest','sleeveL','sleeveR','tgL','tgR'];
function readCloth417(f){
  cache.clear();
  motion417.pose(hero417,f/FPS);
  return garments417.map(key=>{
    const m=hero417.o[key];
    verify417(m.children.some(h=>h.geometry===m.geometry&&h.material.side===THREE.BackSide),'ink '+key);
    const p=m.geometry.attributes.position.array;
    verify417(p.every(Number.isFinite)&&m.geometry.attributes.normal.array.every(Number.isFinite),'finite '+key);
    return p.slice();
  });
}
const initial417=readCloth417(10);
const delta417=garments417.map(()=>0);
for(let f=0;f<450;f++){
  const current=readCloth417(f);
  current.forEach((a,i)=>{
    for(let k=0;k<a.length;k++)delta417[i]=Math.max(delta417[i],Math.abs(a[k]-initial417[i][k]));
  });
}
verify417(delta417.every(d=>d>.001),'garment movement');
verify417(readCloth417(10).every((a,i)=>a.every((v,k)=>v===initial417[i][k])),'repeatable garment positions');
console.log('PASS 450 cloth samples, 5 surfaces, shared hulls, repeatable seek');
