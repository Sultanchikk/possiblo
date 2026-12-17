//#include characters/kiritoInk.js
// Possiblo world-space actor. The engine supplies IK, timing and hand articulation.
function kiritoSlim417(who, expression=()=>1){
 const model=makeKiritoInk(THREE),{root,body,head,pelvis,legs,arms}=model
 const o={head,chest:body,pelvis},hands={},skin=toon('#282332','#100e17',{rim:'#85559f',rimAmt:.14})
 const cap=(l,a,b,m)=>M(geo(...capsuleGeo(l,a,b)),m,.002)
 const oval=(a,b,c,m,w,sq,off)=>M(geo(...ellipGeo(a,b,c,28,16,sq,off)),m,.002)
 const axes=new THREE.Matrix4().makeBasis(V3(0,1,0),V3(0,0,1),V3(1,0,0))
 const align=(node,pos,R)=>place(node,pos,mul(R,axes))
 root.add(head)
 for(const [i,s] of ['R','L'].entries()){
  const {a,e,h}=arms[i],{l,k,shoe}=legs[i]
  h.removeFromParent()
  root.add(a,e,l,k,shoe)
  Object.assign(o,{['slv'+s]:a,['ua'+s]:a,['fa'+s]:e,['leg'+s]:l,['tg'+s]:l,['sh'+s]:k,['ft'+s]:shoe})
  const group=hands[s]=new THREE.Group()
  root.add(group)
  buildHand(o,s,skin,skin,cap,oval)
  for(const [key,m] of Object.entries(o))if(key.endsWith(s)&&m.parent===scene)group.add(m)
 }
 for(const m of Object.values(o))if(m.parent===scene)root.add(m)
 scene.add(root)
 function segment(m,A,B,len,width,R){
  const up=A.clone().sub(B),height=up.length();up.normalize()
  let right=ap(R,0,1,0)
  right.addScaledVector(up,-right.dot(up))
  if(right.lengthSq()<.001)right=ap(R,1,0,0).cross(up)
  right.normalize()
  place(m,A,new THREE.Matrix4().makeBasis(right,up,right.clone().cross(up)))
  m.scale.set(width,height/len,width)
 }
 const states={idle:1,serious:4,angry:11,sad:31,smug:6,surprised:17,worried:27,determined:14,happy:37,calm:2}
 const actor={id:who,who,root,o,model,s:1,isEarthK:true,outfit:'hoodie',expressionId:null,
 poseVisual(J,t){
  align(body,J.hip.clone().add(ap(J.Mc,0,0,.024)),J.Mc)
  body.scale.set(.281,J.neck.distanceTo(J.hip)/1.40,.274)
  align(pelvis,J.hip.clone().add(ap(J.Mp,0,0,-.04)),J.Mp)
  pelvis.scale.set(.153,.088,.091)
  align(head,J.hc,J.Mh);head.scale.setScalar(.417)
  for(const [s,sign] of [['L',1],['R',-1]]){
   const sh=J['sh'+s],el=J['el'+s],wr=J['wr'+s],kn=J['kn'+s],an=J['an'+s]
   segment(o['ua'+s],sh,el,.77,.303,J.Mc)
   segment(o['fa'+s],el,wr,.68,.287,J.Mc)
   poseHand(o,s,sign,J,wr.clone().sub(el).normalize())
   const scale=.76+.24*(J.p['ix'+s]||0)
   hands[s].scale.setScalar(scale);hands[s].position.copy(wr).multiplyScalar(1-scale)
   segment(o['tg'+s],J['hj'+s],kn,1.55,.32,J.Mp)
   segment(o['sh'+s],kn,an,1.53,.32,J.Mp)
   align(o['ft'+s],an,J.Y);o['ft'+s].scale.set(.329,.181,.365)
  }
  const f=expression(t,J.p)??1,key=f.state??f
  const id=actor.expressionId??(typeof key==='number'?key:states[key]??1)
  model.face(id,Math.max(-9,Math.min(9,(f.gx??0)*300)),1-(f.open??1))
  return J
 }}
 return actor
}
