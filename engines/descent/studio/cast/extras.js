// Extras (bible §2.11): crowd and minor people as real 3D humans on the studio rig (cast/hero.js limbs + IK,
// cast/human.js sculpted heads with live faces and hair shells), plus a cheap instanced LOD for far rows.
//  createExtra(parent, {seed, preset, age, build, skin, hair, outfit, props, height}) -> extra
//    outfit: 'coat' | 'jacket' | 'hoodie' | 'apron' | 'raincoat';  props: ['phone','umbrella','sign']
//    extra.act(name, t, {x, z, yaw, floor, target, k}, world) poses one idle action as a pure function of t:
//      idle | cheer | point | film_phone | duck | cover_head | scream | shield_child   (k = 0..1 blend from idle)
//    Heights are real: the rig is scaled uniformly (root.scale) and every pose is built in scaled space, so feet
//    stay planted and reach matches the body. extra.H is the hero rig (pose, last, root) for QA.
//  EXTRA_PRESETS: 14 distinct people (ages, builds, skin tones, hair, outfits).
//  crowdLOD(parent, seats, {seed}) -> {root, update(t, energy)}: instanced far-row people (legs, torso, shoulders,
//    head, hair cap, raised arm with phone, umbrella), each with its own colours and idle motion.
import * as T from 'three'
import {createHero,HERO} from './hero.js'
import {humanHead,hairShell,hand,skirt} from './human.js'
import {cel,finish} from './toon.js'
import {stand,aimHead,frame} from './poses.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const sat=x=>Math.min(1,Math.max(0,x)),sm=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t)}
const rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
const shade=(c,k=.42)=>'#'+new T.Color(c).multiplyScalar(k).getHexString()
const BASE=1.93   // the rig with a human head (headY .765, head scale 1.2) is Vale's 1.93 m

export const SKINS=[['#f0cdb0','#a8806a'],['#d9a882','#946650'],['#c08a62','#7c5338'],['#a06a48','#64402a'],['#7a4c32','#46281a'],['#5a3624','#311a10']]
export const EXTRA_PRESETS=[
 {name:'office woman',age:'adult',sex:'f',height:1.66,build:'slim',skin:1,hair:{style:'bob',color:'#2a1c16'},outfit:'coat',coat:'#5a3a2a',pants:'#2a2c38',props:['phone']},
 {name:'old man',age:'old',sex:'m',height:1.72,build:'heavy',skin:0,hair:{style:'bald_ring',color:'#c9c6c0'},outfit:'jacket',coat:'#4a4036',pants:'#3b3f52',props:['umbrella'],beard:.5},
 {name:'student',age:'young',sex:'m',height:1.8,build:'slim',skin:4,hair:{style:'crop',color:'#120d0c'},outfit:'hoodie',coat:'#3a5a6e',pants:'#2b2d36',props:['phone']},
 {name:'mother',age:'adult',sex:'f',height:1.63,build:'average',skin:2,hair:{style:'ponytail',color:'#3a2418'},outfit:'raincoat',coat:'#7a2a2a',pants:'#2a2c38',props:[]},
 {name:'child',age:'child',sex:'m',height:1.25,build:'slim',skin:2,hair:{style:'crop',color:'#2a1a12'},outfit:'raincoat',coat:'#c9a23a',pants:'#2a3446',props:[]},
 {name:'builder',age:'adult',sex:'m',height:1.85,build:'heavy',skin:3,hair:{style:'crop',color:'#0f0b0a'},outfit:'jacket',coat:'#a85a2a',pants:'#3a3a40',props:['sign'],beard:.7},
 {name:'old woman',age:'old',sex:'f',height:1.58,build:'average',skin:1,hair:{style:'bun',color:'#d8d4cc'},outfit:'coat',coat:'#51445a',pants:'#2e2a36',props:['umbrella']},
 {name:'cook',age:'adult',sex:'m',height:1.76,build:'average',skin:5,hair:{style:'crop',color:'#0c0908'},outfit:'apron',coat:'#e6e2d8',pants:'#2a2c32',props:[]},
 {name:'teen girl',age:'young',sex:'f',height:1.6,build:'slim',skin:0,hair:{style:'long',color:'#c48a4a'},outfit:'hoodie',coat:'#6b5a7a',pants:'#33465a',props:['phone']},
 {name:'businessman',age:'adult',sex:'m',height:1.83,build:'average',skin:1,hair:{style:'side',color:'#4a3628'},outfit:'coat',coat:'#273a44',pants:'#1e2028',props:['phone']},
 {name:'runner',age:'young',sex:'f',height:1.7,build:'athletic',skin:4,hair:{style:'puff',color:'#141010'},outfit:'jacket',coat:'#2f6a8a',pants:'#22242c',props:[]},
 {name:'grandpa',age:'old',sex:'m',height:1.68,build:'slim',skin:3,hair:{style:'side',color:'#e2e0da'},outfit:'coat',coat:'#6b5a40',pants:'#3a3630',props:['sign'],beard:.8},
 {name:'nurse',age:'adult',sex:'f',height:1.68,build:'average',skin:3,hair:{style:'bun',color:'#1a1210'},outfit:'jacket',coat:'#3d6b78',pants:'#3d6b78',props:['phone']},
 {name:'tourist',age:'adult',sex:'m',height:1.78,build:'heavy',skin:0,hair:{style:'cap',color:'#8a5a2a'},outfit:'raincoat',coat:'#2a4a7a',pants:'#5a5a62',props:['umbrella']},
]
const BUILDS={slim:{limb:.82,torso:.86,thigh:.84,neck:.7,cloth:.88},average:{limb:.95,torso:1,thigh:.96,neck:.8,cloth:.95},heavy:{limb:1.08,torso:1.22,thigh:1.12,neck:.92,cloth:1.08},athletic:{limb:1,torso:1.04,thigh:1.02,neck:.82,cloth:.96}}

// hair shell / extra pieces on the human head group g (head units: the skull is ~.09 wide)
function hairFor(g,h,R){
 const mat=cel({lit:h.color,shade:shade(h.color,.35)})
 const shell=(front,side,nape,lift)=>hairShell(g,g.userData.skullGeo,mat,{front,side,nape,temple:.01,lift})
 const add=(geo,p,s)=>{const m=new T.Mesh(geo,mat);m.position.copy(p);if(s)m.scale.copy(s);g.add(m);return m}
 switch(h.style){
  case 'crop':shell(.072,.03,-.04,(x,y,z)=>.004+.006*sm(.03,.1,y));break
  case 'side':shell(.066,.026,-.05,(x,y,z)=>.005+.016*sm(.02,.1,y)*sm(-.04,.08,z)+.006*sm(0,.06,-x));break
  case 'bald_ring':shell(.2,.01,-.05,(x,y,z)=>.004*sm(.05,-.02,y));break
  case 'bob':{shell(.082,.0,-.09,(x,y,z)=>.008+.016*sm(-.02,.1,y));add(new T.SphereGeometry(1,24,8,0,6.283,0,1.15),v(0,-.005,-.008),v(.104,.11,.112))   // crown down to the fringe line
   {const m=add(new T.SphereGeometry(1,24,8,Math.PI/2+.95,2*Math.PI-1.9,1.15,.75),v(0,-.005,-.008),v(.104,.11,.112));m.material.side=T.DoubleSide};break}   // sides and back to the jaw, open over the face
  case 'long':{shell(.078,-.01,-.1,(x,y,z)=>.008+.014*sm(-.02,.1,y));const m=add(new T.CylinderGeometry(.085,.06,.24,18,1,true,Math.PI*.55,Math.PI*.9),v(0,-.1,-.01));m.material.side=T.DoubleSide;break}
  case 'ponytail':{shell(.064,.02,-.05,(x,y,z)=>.005+.01*sm(.02,.1,y));const tail=new T.Mesh(new T.CapsuleGeometry(.026,.13,4,8),mat);tail.position.set(0,-.02,-.115);tail.rotation.x=.5;g.add(tail);g.userData.tail=tail;break}
  case 'bun':{shell(.064,.02,-.05,(x,y,z)=>.005+.008*sm(.02,.1,y));add(new T.SphereGeometry(.04,14,10),v(0,.07,-.085));break}
  case 'puff':{add(new T.SphereGeometry(1,20,14),v(0,.04,-.012),v(.11,.1,.112));break}
  case 'cap':{shell(.07,.03,-.05,(x,y,z)=>.004);const cm=cel({lit:'#2a2e3a',shade:'#0c0d12'});const c=new T.Mesh(new T.SphereGeometry(1,20,12,0,6.283,0,1.45),cm);c.position.set(0,.018,0);c.scale.set(.098,.1,.104);g.add(c)
   const b=new T.Mesh(new T.CylinderGeometry(.07,.07,.006,18,1,false,-1.2,2.4),cm);b.position.set(0,.03,.085);b.rotation.x=.15;g.add(b);break}
 }
}
function propsFor(H,list,col,R){
 const P={},g=H.root
 if(list.includes('phone')){const m=new T.Group(),b=new T.Mesh(new T.BoxGeometry(.075,.15,.012),cel({lit:'#2a2a33',shade:'#0b0b10'}));m.add(b)
  const s=new T.Mesh(new T.PlaneGeometry(.066,.135),new T.MeshBasicMaterial({color:new T.Color('#cfe4ff').multiplyScalar(1.5),toneMapped:false}));s.position.z=-.007;s.rotation.y=Math.PI;m.add(s)
  const rec=new T.Mesh(new T.SphereGeometry(.006,6,4),new T.MeshBasicMaterial({color:'#ff2a1a'}));rec.position.set(.025,.06,.008);m.add(rec);P.phone=m;P.rec=rec}
 if(list.includes('umbrella')){const m=new T.Group(),c=cel({lit:col,shade:shade(col,.3)})
  const can=new T.Mesh(new T.ConeGeometry(.55,.22,10,1,true),c);can.material.side=T.DoubleSide;can.position.y=.82;m.add(can)
  const st=new T.Mesh(new T.CylinderGeometry(.008,.008,.85,6),cel({lit:'#2a2a33',shade:'#0b0b10'}));st.position.y=.42;m.add(st);P.umbrella=m}
 if(list.includes('sign')){const m=new T.Group()
  const cv=document.createElement('canvas');cv.width=256;cv.height=160;const x=cv.getContext('2d');x.fillStyle='#f4efe2';x.fillRect(0,0,256,160);x.fillStyle='#1d2a52';x.font='bold 46px sans-serif';x.textAlign='center'
  const txt=[['WE','SEE YOU'],['STAY','SAFE'],['THANK','YOU']][(R()*3)|0];x.fillText(txt[0],128,64);x.fillText(txt[1],128,124)
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace
  const bd=new T.Mesh(new T.BoxGeometry(.5,.32,.01),new T.MeshToonMaterial({map:tx}));bd.position.y=.6;m.add(bd)
  const st=new T.Mesh(new T.CylinderGeometry(.01,.01,.7,6),cel({lit:'#8a6a4a',shade:'#3a2a1a'}));st.position.y=.3;m.add(st);P.sign=m}
 return P
}

export function createExtra(parent,o={}){
 const R=rng((o.seed??1)*7919+17),pre={...(EXTRA_PRESETS[o.preset??0]||EXTRA_PRESETS[0]),...o}
 const height=pre.height,s=height/BASE*(pre.age==='child'?1.12:1)   // a child's head is big for the body
 const [skinL,skinS]=typeof pre.skin==='number'?SKINS[pre.skin]:pre.skin
 const coat=cel({lit:pre.coat,shade:shade(pre.coat)}),pants=cel({lit:pre.pants,shade:shade(pre.pants,.38)}),skin=cel({lit:skinL,shade:skinS}),boots=cel({lit:'#34323a',shade:'#0b0a0e'})
 const isHood=pre.outfit==='hoodie'||pre.outfit==='raincoat'
 let head=null,skirtU=null
 const H=createHero(parent,{build:BUILDS[pre.build]||BUILDS.average,headY:.765,longSleeves:true,longPants:true,boots:true,number:false,
  hood:isHood?pre.coat:undefined,hoodUp:pre.outfit==='raincoat'&&o.hoodUp,
  mats:{skin:coat,shirt:coat,pants,neck:skin,limb:skin,hand:skin,shoe:boots,arm:coat,leg:pants},
  head:hg=>{head=humanHead(hg,{scale:pre.age==='child'?1.32:1.2,skin:skinL,skinShade:skinS,iris:['#4a3426','#2a1c14','#4b5a52','#3a4a6a'][(R()*4)|0],irisIn:'#6a5a4a',
    brow:pre.hair.color,browW:pre.sex==='f'?.0045:.006,lip:pre.sex==='f'?'#b05a5a':shade(skinL,.7),stubble:pre.beard||0,
    lines:pre.age==='old'?{crow:.8,fold:.7,forehead:.5}:undefined,mouthW:.02+.004*R(),lidRest:.1+.06*R(),restSmile:.001*R(),
    head:{width:.074+.008*R()+(pre.build==='heavy'?.006:0),jawW:.06+.01*R()+(pre.sex==='m'?.005:-.004),jawY:-.07,chinW:.028+.008*R(),nose:.015+.006*R(),noseLen:.032+.01*R(),cheek:.001+.002*R()},
    hair:g=>{hairFor(g,pre.hair,R);return null}});return {face:(fc,t)=>head.face(fc,t)}},
  extras:({spine,body})=>{
   if(pre.outfit==='coat'||pre.outfit==='raincoat'){ // a real coat skirt: two cloth panels draped from the waist over the moving legs (human.js skirt)
    const b=BUILDS[pre.build]||BUILDS.average,lining=cel({lit:shade(pre.coat,.55),shade:shade(pre.coat,.2)})
    skirtU=skirt(body,spine,coat,lining,{length:pre.outfit==='coat'?.62:.5,flare:pre.outfit==='coat'?.08:.1,overlap:.3,open:.04,vent:.03,ventAt:.5,scale:s,torso:b.torso,thigh:b.thigh})}
   if(pre.outfit==='apron'){const a=cel({lit:'#e9e6de',shade:'#8a8794'}),m=new T.Mesh(new T.CylinderGeometry(.19,.23,.8,18,1,true,-1.05,2.1),a);m.material.side=T.DoubleSide;m.position.y=.08;spine.add(m)}
   if(pre.outfit==='jacket'){const z=new T.Mesh(new T.BoxGeometry(.012,.5,.01),cel({lit:'#c9ccd6',shade:'#55586a'}));z.position.set(0,.28,.19*(BUILDS[pre.build]||BUILDS.average).torso);spine.add(z)}
  }})
 H.root.scale.setScalar(s)
 // real hands with per-finger curl (human.js) in place of the stock mitts; curl may be [thumb,index,middle,ring,little]
 H.root.traverse(m=>{if(m.name==='brace'||m.name==='other-hand')m.visible=false})
 const hands=[];{const n0=H.root.children.length;for(const d of [-1,1])hands.push(hand(H.root,skin,d,1));H.root.children.slice(n0).forEach(c=>finish(c))}
 const inv=new T.Matrix4()
 const props=propsFor(H,pre.props||[],pre.coat==='#c9a23a'?'#2a3a5a':['#1b1d26','#7a2a2a','#2a3a5a','#c9a23a'][(R()*4)|0],R)
 for(const k in props)if(k!=='rec'){parent.add(props[k]);finish(props[k])}
 const ph=R()*10,sp=.8+.5*R()
 // ---- actions (built in scaled space, then mapped by s) ----
 function act(name,t,o2={},world=null){
  const x=(o2.x||0)/s,z=(o2.z||0)/s,yaw=o2.yaw||0,floor=(o2.floor||0)/s,k=o2.k??1,tt=t*sp+ph
  const P=stand(x,z,yaw,tt,{floor}),W=frame(v(x,floor,z),yaw),Rf=frame(P.root,yaw)
  P.footL.p=W(-.14,HERO.sole,.02);P.footR.p=W(.15,HERO.sole,-.03)
  P.handL={p:Rf(-.25,-.3,.06),curl:.5,angle:-.1};P.handR={p:Rf(.25,-.3,.06),curl:.5,angle:.1}
  P.face={blink:(tt%4.3)<.1?1:0,look:[.3*Math.sin(tt*.4),0]}
  P.headYaw=.25*Math.sin(tt*.31);P.bend=.03
  const bob=Math.max(0,Math.sin(tt*5))
  const L=(a,b)=>a+(b-a)*k   // blend amount from idle (k is eased by the caller)
  switch(name){
   case 'cheer':{P.root.y+=L(0,.06*bob);P.handL.p=Rf(-.3,L(-.3,.98+.06*bob),.08);P.handR.p=Rf(.3,L(-.3,.96+.06*Math.max(0,Math.sin(tt*5+1))),.08)   // fists up over the head
    P.handL.curl=P.handR.curl=.95;P.face={...P.face,smile:.9*k,talk:.5*k*bob};P.headPitch=-.15*k;break}
   case 'point':{P.handR.p=Rf(L(.25,.2),L(-.3,.64),L(.06,.56));P.handR.curl=[.95,0,.92,.95,.97];P.handR.angle=L(.1,.15);P.handR.turn=L(0,-1.75);   // arm out at shoulder height, index finger forward and a little up
   P.face={...P.face,shock:.5*k,talk:.4*k*Math.abs(Math.sin(tt*9))};P.headYaw=0;break}
   case 'film_phone':{P.handR.p=Rf(L(.25,.12),L(-.3,.38),L(.06,.32));P.handL.p=Rf(L(-.25,-.04),L(-.3,.36),L(.06,.32));P.handR.curl=P.handL.curl=.85;P.headYaw=0;P.headPitch=-.05;P.face={...P.face,squint:.3*k};break}
   case 'duck':{P.root.y-=L(0,.42);P.bend=L(.03,.55);P.footL.p=W(-.18,HERO.sole,.15);P.footR.p=W(.19,HERO.sole,-.12)
    P.handL.p=Rf(L(-.25,-.1),L(-.3,.5),L(.06,.2));P.handR.p=Rf(L(.25,.1),L(-.3,.5),L(.06,.2));P.headPitch=.5*k;P.face={...P.face,shock:.8*k,squint:.6*k};break}
   case 'cover_head':{P.handL.p=Rf(L(-.25,-.08),L(-.3,.66),L(.06,.0));P.handR.p=Rf(L(.25,.08),L(-.3,.66),L(.06,0));P.headPitch=.3*k;P.bend=L(.03,.2);P.face={...P.face,shock:.7*k,squint:.5*k};break}
   case 'scream':{P.headPitch=-.12*k;P.handL.p=Rf(L(-.25,-.12),L(-.3,.45),L(.06,.2));P.handR.p=Rf(L(.25,.12),L(-.3,.45),L(.06,.2));P.face={...P.face,shock:1*k,talk:.9*k};P.root.z+=0;break}
   case 'shield_child':{P.bend=L(.03,.5);P.root.y-=L(0,.18);P.handL.p=Rf(L(-.25,-.2),L(-.3,-.45),L(.06,.35));P.handR.p=Rf(L(.25,.2),L(-.3,-.4),L(.06,.35));P.headYaw=.6*k;P.face={...P.face,shock:.6*k};break}
  }
  const umbOn=!!props.umbrella&&!['cheer','duck','cover_head','shield_child','film_phone'].includes(name)
  if(umbOn){P.handL={p:Rf(-.12,.2,.24),curl:.95,angle:-.2}}   // the umbrella is held up, canopy over the head
  if(o2.target&&k>0)aimHead(P,o2.target.clone().divideScalar(s),.8*k)
  // map back to world
  P.root=P.root.clone().multiplyScalar(s);for(const q of['footL','footR','handL','handR'])P[q]={...P[q],p:P[q].p.clone().multiplyScalar(s)}
  P.t=t;const r=H.pose(P,world)
  inv.copy(H.root.matrixWorld).invert()
  for(const [i,sd] of [[0,'L'],[1,'R']]){const pr=r.proxies.find(p=>p.name==='hand'+sd),h=P['hand'+sd];hands[i](pr.p.clone().applyMatrix4(inv),h.curl??.4,h.angle??(i?.08:-.08),h.turn||0,h.spin||0)}
  if(skirtU)skirtU(r.proxies,t,{...P,floor:o2.floor||0})
  // props follow the hands
  const hp=n=>r.proxies.find(p=>p.name===n).p
  if(props.phone){const show=name==='film_phone'||(name==='idle'&&!!o2.phoneIdle);props.phone.visible=show;if(show){props.phone.position.copy(hp('handR')).add(v(0,.05*s,0));props.phone.rotation.set(0,yaw,0);props.rec.visible=Math.sin(t*6)>0}}
  if(props.umbrella){const show=umbOn;props.umbrella.visible=show;if(show){props.umbrella.position.copy(hp('handL')).add(v(0,-.1,0));props.umbrella.scale.setScalar(Math.max(1,1.35*s));props.umbrella.rotation.set(.08*Math.sin(t*.7+ph),0,.08*Math.sin(t*.6+ph))}}
  if(props.sign){const show=name==='cheer'||name==='idle';props.sign.visible=!!show;if(show){props.sign.position.copy(hp('handR')).add(v(0,-.3,0));props.sign.rotation.set(0,yaw,.1*Math.sin(t*4+ph)*(name==='cheer'?1:.2))}}
  return r}
 act('idle',0)   // first pose at rest: the IK and cloth state start from a valid pose
 return {H,act,preset:pre,height,scale:s,props,
  setVisible(b){H.root.visible=b;for(const k in props)if(k!=='rec')props[k].visible=b&&props[k].visible}}
}

// ---------------- far rows: instanced people with their own colours and idle motion ----------------
// seats: [{p:Vector3 floor point, dir:Vector3 facing, side:Vector3}]
export function crowdLOD(parent,seats,o={}){
 const R=rng((o.seed??3)*131+7),N=seats.length,root=new T.Group();parent.add(root)
 const coats=['#2a3346','#3d2b2b','#4a4036','#273a44','#5a3a2a','#3b3f52','#6b5a40','#24262e','#51445a','#704030','#33465a','#5e5a52','#7a2a2a','#2f6a8a','#c9a23a']
 const mats={body:cel({lit:'#ffffff',shade:'#5a5a70'}),skin:cel({lit:'#ffffff',shade:'#6a5a5a'}),hair:cel({lit:'#ffffff',shade:'#404040'})}
 for(const m of Object.values(mats))m.uniforms&&0
 const mk=(geo,mat)=>{const m=new T.InstancedMesh(geo,new T.MeshToonMaterial({color:'#ffffff'}),N);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;root.add(m);return m}
 const legs=mk(new T.CapsuleGeometry(.09,.62,3,8)),torso=mk(new T.CapsuleGeometry(.17,.38,3,10)),shoulder=mk(new T.CapsuleGeometry(.075,.3,3,8).rotateZ(Math.PI/2))
 const head=mk(new T.SphereGeometry(.105,12,10)),hair=mk(new T.SphereGeometry(.112,12,8,0,6.283,0,1.6)),arm=mk(new T.CapsuleGeometry(.05,.46,2,6))
 const umb=mk(new T.ConeGeometry(.5,.2,10,1,true));umb.material.side=T.DoubleSide
 const phone=new T.InstancedMesh(new T.BoxGeometry(.07,.12,.02),new T.MeshBasicMaterial({color:new T.Color('#dfe9ff').multiplyScalar(2),toneMapped:false}),N);phone.frustumCulled=false;root.add(phone)
 const P=seats.map((q,i)=>({...q,h:.86+R()*.22,w:.85+R()*.35,ph:R()*100,arm:R(),phone:R()<.3,umb:R()<.15,sway:.5+R(),cheer:R(),coat:coats[(R()*coats.length)|0],skin:SKINS[(R()*SKINS.length)|0][0],hair:['#120d0c','#2a1c16','#4a3628','#c9c6c0','#8a5a2a','#3a2418'][(R()*6)|0],pants:['#2a2c38','#22242c','#3b3f52','#4a4036'][(R()*4)|0]}))
 const c=new T.Color()
 P.forEach((q,i)=>{legs.setColorAt(i,c.set(q.pants));torso.setColorAt(i,c.set(q.coat));shoulder.setColorAt(i,c.set(q.coat));arm.setColorAt(i,c.set(q.coat));head.setColorAt(i,c.set(q.skin));hair.setColorAt(i,c.set(q.hair));umb.setColorAt(i,c.set(['#1b1d26','#7a2a2a','#2a3a5a','#c9a23a','#3a3a40'][i%5]))})
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),S=v(1,1,1),Z=v(0,0,0),p=v()
 function update(t,energy=1){
  for(let i=0;i<N;i++){const q=P[i],yaw=Math.atan2(q.dir.x,q.dir.z),bob=Math.max(0,Math.sin(t*(2.2+q.sway)+q.ph))*.05*energy*q.cheer,lean=Math.sin(t*.4+q.ph)*.08
   E.set(0,yaw,0);Q.setFromEuler(E)
   p.copy(q.p);p.y+=.42*q.h+bob*.5;M.compose(p,Q,S.set(q.w,q.h,q.w));legs.setMatrixAt(i,M)
   E.set(lean*.4,yaw+Math.sin(t*.3+q.ph)*.25,lean*.4);Q.setFromEuler(E)
   p.copy(q.p);p.y+=1.06*q.h+bob;M.compose(p,Q,S.set(q.w,q.h,q.w*.8));torso.setMatrixAt(i,M)
   p.copy(q.p);p.y+=1.32*q.h+bob;M.compose(p,Q,S.set(q.w,1,q.w));shoulder.setMatrixAt(i,M)
   E.set(Math.sin(t*.5+q.ph)*.15,yaw+Math.sin(t*.6+q.ph)*.5,0);Q.setFromEuler(E)
   p.copy(q.p);p.y+=1.56*q.h+bob;M.compose(p,Q,S.set(1,1.1,1));head.setMatrixAt(i,M);p.y+=.025;M.compose(p,Q,S.set(1,1,1));hair.setMatrixAt(i,M)
   const up=q.phone?1:sm(.2,.8,Math.sin(t*(.7+q.arm*.6)+q.ph*3)*energy)
   if(up>.02){const sd=q.arm<.5?-1:1;p.copy(q.p).addScaledVector(q.side,sd*.22*q.w);p.y+=(1.25+.42*up)*q.h+bob;p.addScaledVector(q.dir,.06)
    E.set(0,yaw,sd*(.2-.15*up));Q.setFromEuler(E);M.compose(p,Q,S.set(1,up,1));arm.setMatrixAt(i,M)
    if(q.phone){p.y+=.3*q.h;M.compose(p,Q,S.set(1,1,1));phone.setMatrixAt(i,M)}else phone.setMatrixAt(i,M.compose(p,Q,Z))}
   else{arm.setMatrixAt(i,M.compose(p,Q,Z));phone.setMatrixAt(i,M.compose(p,Q,Z))}
   if(q.umb){p.copy(q.p);p.y+=2.05*q.h+bob;E.set(Math.sin(t*.5+q.ph)*.1,0,Math.sin(t*.45+q.ph)*.1);Q.setFromEuler(E);M.compose(p,Q,S.set(1,1,1));umb.setMatrixAt(i,M)}else umb.setMatrixAt(i,M.compose(p,Q,Z))}
  for(const m of[legs,torso,shoulder,head,hair,arm,umb,phone])m.instanceMatrix.needsUpdate=true}
 return {root,update}
}
