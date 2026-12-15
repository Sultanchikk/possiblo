//#include scenes/rushContact.js
for(const [t,index,side] of [[1.53,0],[2.6,0],[8.58,0],[11.17,3,'R'],[11.73,3,'L'],[12.63,4],[13.35,4]]){
  cache.clear();
  const J=motion417.pose(hero417,t);
  helmetGrip417(J,t);
  cast417(J,t);
  const {root,ch}=team[index];
  const center=motion417.pose(ch,t)[index===4?"wrR":"hc"].clone().applyQuaternion(root.quaternion).add(root.position);
  const contact=side?contact417(J,side):hero417.o.glR.position;
  const distance=center.distanceTo(contact);
  if(!(Math.abs(distance-(index===4 ? 0 : side ? .197 : .233))<.002))throw Error('Contact drift at '+t+'s: '+distance);
}
console.log('PASS grips, carry, rotation, punches and lift');
