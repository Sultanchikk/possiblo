// The studio hero: white cel stickman with drawn anatomy, our own face (FACE_A: brows fused to round eyes,
// wide line mouth, lightning-bolt mark), slimmer build and longer legs than the Descent hero.
// Pose-driven: hero.pose(P) places the body from world-space targets, solving IK and collisions.
import * as T from 'three'
import {BUILD,dress,sleeves,stride,shoe,smallHand,form} from './body.js'
import {cel,finish} from './toon.js'
import {joint} from '../../motion.mjs'
import {hair,headband,plaster,collar,hood,scarf,beanie} from './headwear.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const HERO={thigh:.49,shin:.488,upper:.41,fore:.405,sole:.088,headR:.25,headY:.93,shoulder:.214,hip:.1}
// standing pelvis height above the floor for a straight-ish leg
const SOLE=[[0,0,-.085],[0,0,.215],[-.06,0,.1],[.06,0,.1],[0,0,.05]].map(a=>new T.Vector3(...a))
export const STAND=HERO.sole+.97*(HERO.thigh+HERO.shin)
export function createHero(parent,o={}){
 const slim=o.body==='slim'
 Object.assign(BUILD,slim?{limb:.66,torso:.8,thigh:.68,neck:.55,cloth:.82}:{limb:.9,torso:.94,thigh:.92,neck:.72,cloth:1},o.build||{})
 const SH=slim?.19:HERO.shoulder,HIP=slim?.088:HERO.hip
 // skyline: the 2D hero's outfit (studio2d/kirito.mjs): black long-sleeve top, grey jeans with a belt, black boots, curl on the head
 if(o.skyline){o={tone:'black',shirt:'#2c2a3c',shirtShade:'#0f0e1a',longSleeves:true,longPants:true,pants:'#8b889e',pantsShade:'#44415a',curl:true,belt:true,boots:true,...o}}
 if(o.hoodie){o={shirt:'#7b54c9',shirtShade:'#2e1f5c',longSleeves:true,hood:'#6f49bd',longPants:true,pants:'#34497e',pantsShade:'#151d3a',...o}}
 const face=o.face||'K'
 const M=o.mats||{}
 const black=o.tone==='black'
 const skin=M.skin||(black?cel({lit:'#3a3850',shade:'#121120'}):cel({lit:'#f4f3fc',shade:'#8f88c9'})),shirt=M.shirt||cel({lit:o.shirt||'#c9cfdc',shade:o.shirtShade||'#5b5d86'}),pants=M.pants||cel({lit:o.pants||'#7c7a95',shade:o.pantsShade||'#3a3858'})
 const limbSkin=M.limb||skin,shoeW=o.boots?cel({lit:'#3a3850',shade:'#0d0c17'}):black?cel({lit:'#f4f3fc',shade:'#8f88c9'}):null,armMat=M.arm||(o.longSleeves?shirt:limbSkin),legMat=M.leg||(o.longPants?pants:limbSkin),handSkin=M.hand||skin,shoeMat=M.shoe||shoeW||skin
 const rib=cel({lit:'#5f3fa8',shade:'#241848'}),pocket=cel({lit:'#6a46b6',shade:'#271a50'})
 const body=new T.Group();parent.add(body);body.name='hero'
 const spine=new T.Group();body.add(spine)
 dress(spine,shirt,pants,M.neck||skin,{number:o.number??!o.skyline})
 // hips/shorts top under the shirt hem
 const hips=new T.Mesh(new T.SphereGeometry(1,24,16),pants);hips.scale.set(.19*BUILD.torso,.12,.15*(slim?.85:1));hips.position.y=-.06;body.add(hips)
 const headG=new T.Group();headG.position.y=HERO.headY;spine.add(headG)
 const portrait=cel({...(black?{lit:'#3c3a53',shade:'#131222',faceInk:'#f6f4ff'}:{lit:'#f6f5fd',shade:'#938cce'}),defines:{PORTRAIT:1,['FACE_'+face]:1,...(o.bolt===false?{}:{BOLT:1}),...(o.scar?{SCAR:1}:{})}})
 const head=new T.Mesh(new T.SphereGeometry(1,64,48),portrait);head.scale.setScalar(HERO.headR);headG.add(head)
 // custom head (realistic cast): o.head(headG) builds it and returns {face(fc,t)}
 let custom=null;if(o.head){head.visible=false;head.userData.noInk=true;custom=o.head(headG)}
 // identity pieces (3D): o.hair 'fringe'|'tuft'|'messy', o.band, o.plaster, o.collar, o.egg, o.headY
 if(o.egg){head.scale.set(HERO.headR*.93,HERO.headR*1.1,HERO.headR*.97)}
 const deco=new T.Group();deco.scale.copy(head.scale);headG.add(deco)
 if(o.hair)hair(deco,o.hair,o.hairColor)
 const band=o.band?headband(deco,o.band===true?undefined:o.band):null
 if(o.plaster)plaster(deco)
 if(o.collar)collar(spine,o.shirt)
 if(o.hood)hood(spine,o.hood===true?undefined:o.hood,o.hoodUp)
 const scarfP=o.scarf?scarf(spine,o.scarf===true?undefined:o.scarf):null
 if(o.beanie)beanie(deco,o.beanie===true?undefined:o.beanie)
 if(o.headY)headG.position.y=o.headY
 const limbs=[]
 for(const d of [-1,1]){
  const foot=new T.Group();body.add(foot)
  limbs.push({d,leg:stride(body,pants,legMat,d,{long:!!o.longPants}),arm:sleeves(body,shirt,pants,armMat,d,{long:!!o.longSleeves,rib:o.hoodie?rib:null}),foot,shoeBuilt:shoe(foot,shoeMat,d),hand:smallHand(body,handSkin,d)})
 }
 if(o.hoodie){ // ribbed waistband over the hem and a kangaroo pocket on the belly
  form(spine,rib,[[0,-.075,0,.226,.172],[0,-.06,0,.231,.176],[0,-.02,0,.229,.174],[0,-.006,0,.222,.168]],undefined,36,BUILD.torso)
  const pg=new T.CylinderGeometry(1,1.04,.15,28,1,true,-.78,1.56),pk=new T.Mesh(pg,pocket);pk.material.side=T.DoubleSide
  pk.scale.set(.212*BUILD.torso,1,.165*BUILD.torso);pk.position.set(0,.085,.0);spine.add(pk)}
 if(o.curl){ // the curl on top of the head: a smooth spiral lock (head units, scaled with the head)
  const c=new T.CatmullRomCurve3([[-.2,.9],[-.21,1.13],[-.12,1.29],[.06,1.34],[.18,1.24],[.15,1.11],[.04,1.08],[.01,1.17],[.07,1.2]].map(([x,y])=>new T.Vector3(x,y,-.05)),false,'centripetal')
  const g=new T.TubeGeometry(c,48,.05,10,false),P=g.attributes.position,n=48,R=10+1
  for(let i=0;i<=n;i++){const k=1-.55*(i/n)**1.5,ctr=c.getPointAt(i/n);for(let j=0;j<R;j++){const id=i*R+j,v3=new T.Vector3().fromBufferAttribute(P,id).sub(ctr).multiplyScalar(k).add(ctr);P.setXYZ(id,v3.x,v3.y,v3.z)}}
  g.computeVertexNormals();deco.add(new T.Mesh(g,skin))}
 if(o.belt){ // belt with a buckle at the trouser top
  const bm=cel({lit:'#6c687e',shade:'#2a2738'}),bk=cel({lit:'#b9b6c8',shade:'#56536a'})
  const bt=new T.Mesh(new T.CylinderGeometry(1,1,.045,40,1,true),bm);bt.material.side=T.DoubleSide;bt.scale.set(.198*BUILD.torso,1,.158*(slim?.85:1));bt.position.y=-.035;body.add(bt)
  const bu=new T.Mesh(new T.BoxGeometry(.05,.04,.012),bk);bu.position.set(0,-.035,.158*(slim?.85:1)+.004);body.add(bu)}
 if(o.extras)o.extras({body,spine,headG});{
 }
 finish(body,{inkScale:1})
 // clothes over limbs carry no muscle pen lines
 body.traverse(m=>{const df=m.material?.defines;if(df&&((df.LEG&&o.longPants)||(df.ARM&&o.longSleeves)))m.material.uniforms.muscle.value=0})
 if(slim)body.traverse(m=>{const df=m.material?.defines;if(m.material?.uniforms?.muscle&&!((df?.LEG&&o.longPants)||(df?.ARM&&o.longSleeves)))m.material.uniforms.muscle.value=.15})
 const F=portrait.uniforms
 // body-local helpers
 const inv=new T.Matrix4(),toLocal=p=>p.clone().applyMatrix4(inv),toWorld=p=>p.clone().applyMatrix4(body.matrixWorld)
 let last={proxies:[],notes:[]}
 const api={band,scarf:scarfP,root:body,spine,head:headG,face:F,
  // P = {root:Vector3 pelvis (world), yaw, lean (fwd), side, twist, bend (spine fwd), headYaw, headPitch, headRoll,
  //      footL/footR:{p:world ankle, yaw, pitch}, handL/handR:{p:world wrist, curl, angle, turn},
  //      face:{blink,angry,shock,sad,smile,squint,talk,look:[x,y]}}
  pose(P,world){
   const notes=[]
   body.position.copy(P.root);body.rotation.set(P.lean||0,P.yaw||0,P.side||0,'YXZ')
   spine.rotation.set(P.bend||0,P.twist||0,P.spineSide||0,'YXZ')
   headG.rotation.set(P.headPitch||0,P.headYaw||0,P.headRoll||0,'YXZ')
   body.updateMatrixWorld(true)
   // 1. body root: torso/head/pelvis proxies are pushed out of solids sideways
   if(world){
    const pr=[['head',v(0,headG.position.y,0),HERO.headR*.95,spine],['chest',v(0,.36,0),.2,spine],['pelvis',v(0,-.02,0),.17,body]]
     .map(([name,p,r,g])=>({name,p:p.applyMatrix4(g.matrixWorld),r}))
    const s=world.pushRoot(body.position,pr)
    if(s.lengthSq()>1e-8){body.position.add(s);body.updateMatrixWorld(true);notes.push('ROOT_PUSH '+(s.length()*100).toFixed(1)+' cm')}
   }
   inv.copy(body.matrixWorld).invert()
   const out={proxies:[]}
   for(const L of limbs){
    const d=L.d,side=d<0?'L':'R'
    // ---- leg ----
    const FT=P['foot'+side],hip=v(d*HIP,-.02,0)
    let ankleW=FT.p.clone()
    if(world){const r=world.pushOut(ankleW,.055,'foot'+side);if(r.moved>.002)notes.push('FOOT'+side+'_OUT '+(r.moved*100).toFixed(1));ankleW=r.p}
    let ankle=toLocal(ankleW)
    const reachL=HERO.thigh+HERO.shin-1e-4,dl=ankle.clone().sub(hip)
    if(dl.length()>reachL){ankle=hip.clone().add(dl.setLength(reachL))}
    const legPole=v(.12*d,0,1).applyAxisAngle(v(0,1,0),FT.yaw-(P.yaw||0)||0)
    let knee=joint(hip,ankle,HERO.thigh,HERO.shin,legPole)
    if(world){const axis=ankle.clone().sub(hip).normalize(),freeK=e=>{const h=world.probe(toWorld(e),.065,s=>s.kind!=='floor'&&!world.isAllowed('knee'+side,s));return !h||h.d>0}
     if(!freeK(knee)){for(const a of [.25,-.25,.5,-.5,.8,-.8]){const k2=joint(hip,ankle,HERO.thigh,HERO.shin,legPole.clone().applyAxisAngle(axis,a));if(freeK(k2)){knee=k2;notes.push('KNEE'+side+'_SWING');break}}}}
    L.foot.position.copy(ankle);L.foot.position.y-=HERO.sole;L.foot.rotation.set(FT.pitch||0,(FT.yaw??(P.yaw||0))-(P.yaw||0),0,'YXZ')
    // sole contact: heel and toe never sink into the floor or furniture (pitch pivots on the contact)
    if(world){L.foot.updateMatrixWorld(true);let lift=0
     for(const c of SOLE){const w=c.clone().applyMatrix4(L.foot.matrixWorld),h=world.probe(w,0,s=>s.kind==='floor'||s.kind==='furniture'||s.kind==='prop');if(h&&h.d<lift)lift=h.d}
     if(lift<-1e-4){ankle.y-=lift;const dl2=ankle.clone().sub(hip);if(dl2.length()>reachL)ankle.copy(hip).add(dl2.setLength(reachL));knee=joint(hip,ankle,HERO.thigh,HERO.shin,legPole);L.foot.position.copy(ankle);L.foot.position.y-=HERO.sole;notes.push('SOLE_LIFT')}}
    L.leg(hip,knee,ankle)
    // ---- arm ----
    const H=P['hand'+side],shoulder=v(d*SH,.509,0).applyQuaternion(spine.quaternion)
    let handW=H.p.clone()
    if(world){const r=world.pushOut(handW,.045,'hand'+side);if(r.moved>.002)notes.push('HAND'+side+'_OUT '+(r.moved*100).toFixed(1));handW=r.p}
    let palm=toLocal(handW)
    const reachA=HERO.upper+HERO.fore-1e-4,da=palm.clone().sub(shoulder)
    if(da.length()>reachA)palm=shoulder.clone().add(da.setLength(reachA))
    let pole=(H.pole?H.pole.clone():v(.36*d,-.35,-1)),elbow=joint(shoulder,palm,HERO.upper,HERO.fore,pole)
    // elbow clearance: rotate the pole around the shoulder-wrist axis until the elbow is free
    if(world){const axis=palm.clone().sub(shoulder).normalize()
     const free=e=>{const h=world.probe(toWorld(e),.05,s=>!world.isAllowed('elbow'+side,s));return !h||h.d>0}
     if(!free(elbow)){let found=false
      for(const a of [.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4,1.9,-1.9]){const e=joint(shoulder,palm,HERO.upper,HERO.fore,pole.clone().applyAxisAngle(axis,a));if(free(e)){elbow=e;found=true;notes.push('ELBOW'+side+'_SWING '+a);break}}
      if(!found)notes.push('ELBOW'+side+'_BLOCKED')}}
    L.arm(shoulder,elbow,palm)
    L.hand(palm,H.curl??.3,H.angle??d*.08,H.turn||0)
    out.proxies.push({name:'hand'+side,p:toWorld(palm),r:.04,miss:toWorld(palm).distanceTo(H.p)},{name:'foot'+side,p:toWorld(ankle),r:.05},{name:'knee'+side,p:toWorld(knee),r:.06},{name:'elbow'+side,p:toWorld(elbow),r:.045})
   }
   const fc=P.face||{}
   for(const k of ['blink','angry','shock','sad','smile','squint','talk'])F[k].value=fc[k]||0
   F.look.value.set(...(fc.look||[0,0]))
   if(custom)custom.face(fc,P.t||0)
   body.updateMatrixWorld(true)
   out.proxies.push({name:'head',p:v(0,headG.position.y,0).applyMatrix4(spine.matrixWorld),r:HERO.headR*.95},{name:'chest',p:v(0,.36,0).applyMatrix4(spine.matrixWorld),r:.19},{name:'pelvis',p:v(0,-.02,0).applyMatrix4(body.matrixWorld),r:.16})
   out.notes=notes;last=out;return out
  },
  last:()=>last,
  // lowest vertex of the body (for floor checks), world y
  lowest(){let m=Infinity;const p=new T.Vector3();body.traverse(o=>{if(!o.isMesh||o.userData.noInk)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i+=3){p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(p.y<m)m=p.y}});return m}
 }
 return api
}
