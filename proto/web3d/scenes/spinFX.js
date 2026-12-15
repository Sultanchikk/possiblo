// Luminous training prop, anchored to the animated hand on either side of the catch.
const bar417=new THREE.Group();
scene.add(bar417);
for(const [x,len,width,color] of [[.21,.75,.072,0x171a27],[.32,.45,.076,0x80e6ff],[.34,.37,.079,0x34445e],[-.12,.053,.09,0xe0faff]]){
  const part=new THREE.Mesh(new THREE.BoxGeometry(len,width,width),new THREE.MeshBasicMaterial({color}));
  part.position.x=x;bar417.add(part);
}
function baton417(t,J){
  bar417.visible=t>=9.91&&t<12.02;
  if(!bar417.visible)return;
  const {ch,root}=team[3];
  bar417.position.copy(ch.o.glL.position).add(root.position).lerp(hero417.o.glR.position,ease(t,10.95,11.01));
  bar417.rotation.y=-2.17-.93*ease(t,10.68,10.86)-3.18*ease(t,11,11.17)-1.78*ease(t,11.19,11.48)-6*ease(t,11.48,12.02);
  bar417.position.add(V3(.81,-.21,-1.16).multiplyScalar(phase417(t,11.48,12.02)));
}
const exposure417=document.createElement('canvas');
exposure417.width=wFilm;exposure417.height=hFilm;
const accum417=exposure417.getContext('2d');
window.renderFrame=time=>{
  const fast=time>8.11&&time<9.44||time>10.23&&time<10.47||time>11.01&&time<11.17;
  if(!fast||globalThis.noFlash417)return rushFrame417(time);
  const count=globalThis.testFilm?3:5;
  const width=time<8.52?.024:time<9.44?.018:.013;
  for(let i=0;i<count;i++){
    const sample=time-width*(1-i/(count-1));
    rushFrame417(cameraShot417(time)!==cameraShot417(sample)?time:sample);
    accum417.globalAlpha=i===count-1?.39:1/(i+1);
    accum417.drawImage(cv,0,0);
  }
  cv.getContext('2d').drawImage(exposure417,0,0);
};
// Dust leaves the moving pivot, then traces the two sweeping ends of the spinning silhouette.
const wake417=swarm417(new THREE.IcosahedronGeometry(1,0),cel417('#eef7ff','#a4afbf'),150);
function wakeFrame417(t){
  wake417(t>7.99&&t<10.12,(o,i)=>{
    const [a,b,c,d]=seeds417[i],launch=i<58;
    const birth=launch?8+a*.72:8.73+a*.7;
    const life=phase417(t,birth,birth+.45+.23*c);
    const angle=launch?1.4-5.93*a:-4.71-13.6*a+1.61*ease(birth,8.73,8.96)-.32*ease(birth,8.98,9.12);
    const radius=(launch?1.18:1.02)+b*.18+life*.28;
    const size=(.037+.088*d)*Math.sin(life*Math.PI)**.55;
    o.position.set((launch?2.48:2.64+a*8.83)+Math.cos(angle)*radius,(launch?-1.22*a:.43-.91*a)+Math.sin(angle)*radius,.033+life*b*.16);
    o.scale.set(1.55*size,size,size*.76);
  });
}
