// villain_body cast (BIBLE.md §2, all stickmen in the Court look; colours and silhouettes from the bible).
(function(){
const C=window.Court,{sin,cos,abs,PI}=Math,INK=0x100b12,M=240
const A=(layer,spec)=>new C.cast.Actor(layer,spec)

// Kirito: the user's design (curl on the head, black long-sleeve top, grey jeans with belt, black boots).
const curl=(g,c,r,dir,u,t,p,turn=0,hood=false)=>{if(hood)return;const x=c[0]-dir*r*(.1+.2*turn),y=c[1]-r*.97
 g.moveTo(x,y).bezierCurveTo(x-dir*r*.35,y-r*.5,x+dir*r*.45,y-r*.75,x+dir*r*.45,y-r*.32).quadraticCurveTo(x+dir*r*.42,y-r*.08,x+dir*r*.16,y-r*.16).stroke({width:r*.17,color:INK,cap:'round'})}
const kiritoBase={h:1.75*M,skin:0x16131c,shirt:0x1b1a22,sleeve:0x1b1a22,pants:0x7d8089,belt:0x2a2420,shoe:0x121016,sole:0x3b3842,limb:.9,shoulders:.9}
C.cast.kirito=(layer,costume='apron')=>A(layer,Object.assign({},kiritoBase,
 costume==='apron'?{apron:{col:0x25484a,pocket:0x1d3a3c}}:{},
 costume==='walk_home'?{hair:null,hood:{col:0x1b1a22,up:true},shirt:0x17161d,sleeve:0x17161d,
  torsoExtra:(g,{shoulder,dir,h})=>{ // earbud cable
   g.moveTo(shoulder[0]+dir*h*.03,shoulder[1]-h*.06).quadraticCurveTo(shoulder[0]+dir*h*.05,shoulder[1]+h*.05,shoulder[0]+dir*h*.02,shoulder[1]+h*.12).stroke({width:2,color:0xeeeeee})}}:{}))

// Dorian Vale's body (Kirito inside): tall, long charcoal coat with wine lining, swept-back hair with one loose lock.
const valeHairSpec={col:0x1d2030,line:-.5,vol:.13,lumps:4,back:.18,sheen:0x3b4260,sheenOut:true,edge:0x2a2d40,scar:true}
const valeLock=(g,c,r,dir,u,t,p,turn=0)=>{const fx=Math.sin(p.yaw*PI/2)*r*.77,sw=sin(t*3.1)*r*.05+(p.flare||0)*r*.1
  g.moveTo(c[0]+fx+dir*r*.08,c[1]-r*.58).quadraticCurveTo(c[0]+fx+dir*(r*.26+sw),c[1]-r*.48,c[0]+fx+dir*(r*.2+sw),c[1]-r*.3).stroke({width:r*.1,color:0x1d2030,cap:'round'})}
const valeCollar=(g,{neckTop,dir,h})=>{g.moveTo(neckTop[0]-dir*h*.02,neckTop[1]+h*.03).lineTo(neckTop[0]+dir*h*.015,neckTop[1]+h*.035).stroke({width:4,color:0x050507})}
C.cast.vale=(layer,costume='coat')=>A(layer,{h:1.93*M,skin:0x16131c,shirt:0x111116,sleeve:0x2b2b33,pants:0x141419,shoe:0x0d0c10,sole:costume==='coat_torn'?0x9aa0a8:0x2a2830,
 hairSpec:valeHairSpec,hairIn:valeLock,collar:valeCollar,shoulders:1.12,limb:.95,legs:1.04,
 coat:{len:.82,col:0x2b2b33,lining:0x5a1a2a,torn:costume==='coat_torn',collar:true},
 torsoExtra:costume==='coat_torn'?(g,{shoulder,dir,h,waist,hN})=>{ // dust and scorch marks
   for(let i=0;i<5;i++){const x=shoulder[0]+dir*(C.rand(i)*.1-.04)*h,y=shoulder[1]+C.rand(i+9)*h*.3;g.ellipse(x,y,h*.012,h*.006).fill({color:0x8a7a6a,alpha:.45})}}:null})

// Magister Cyrus Alden: broad, upright, ivory ceremonial coat to mid-shin, laurel-green sash, silver collar ring,
// ivory half cape on the far shoulder, silver hair combed back, short silver beard. No gold, no halo, no emblem.
const aldenHairSpec={col:0xd8dde4,line:-.62,vol:.08,lumps:6,back:.14,sheen:0xf2f4f7,edge:0x9aa2ad,beard:0xaeb5bf}
const aldenCollar=(g,{neckTop,dir,h})=>{
 g.moveTo(neckTop[0]-dir*h*.03,neckTop[1]+h*.035).lineTo(neckTop[0]-dir*h*.025,neckTop[1]-h*.005).lineTo(neckTop[0]+dir*h*.02,neckTop[1]+h*.002).lineTo(neckTop[0]+dir*h*.022,neckTop[1]+h*.04).closePath().fill(0xefe8da).stroke({width:2.5,color:INK})
 g.ellipse(neckTop[0],neckTop[1]+h*.028,h*.026,h*.007).stroke({width:3,color:0xb9bec6})}
const halfCape=(g,{sF,sN,shoulder,hF,hN,dir,h,t,p,tw})=>{
 // ivory half cape: hangs from the far shoulder and the collar ring, drapes down the back to the waist in a curved fall,
 // narrow at the top and wider at the hem, the hem lifting in wind and motion
 const wind=(p.cape||0)+(p.flare||0)*.6,fl=sin(t*2.3+1)*h*.006*(1+wind*3)
 const nk=[shoulder[0]-dir*h*.005,shoulder[1]-h*.022],top=[sF[0]-dir*h*.02,sF[1]-h*.004]
 const waistY=C.mix(shoulder[1],hF[1],.78)
 const hemOut=[hF[0]-dir*(h*.11+wind*h*.12),waistY+fl-wind*h*.04],hemIn=[hF[0]+dir*h*.0,waistY+h*.02-fl*.4]
 const path=q=>q.moveTo(nk[0],nk[1]).quadraticCurveTo(C.mix(nk[0],top[0],.5),nk[1]-h*.01,top[0],top[1])
   .bezierCurveTo(top[0]-dir*h*.05,top[1]+h*.08,hemOut[0]+dir*h*.01,hemOut[1]-h*.1,hemOut[0],hemOut[1])
   .quadraticCurveTo(C.mix(hemOut[0],hemIn[0],.5),hemOut[1]+h*.03,hemIn[0],hemIn[1])
   .quadraticCurveTo(nk[0]-dir*h*.035,C.mix(nk[1],hemIn[1],.45),nk[0],nk[1]).closePath()
 path(g);g.fill(0xefe8da);path(g);g.stroke({width:3,color:INK,join:'round'})
 // shade on the inner fall and the silver edge on the hem
 g.moveTo(nk[0]-dir*h*.01,nk[1]+h*.02).quadraticCurveTo(nk[0]-dir*h*.04,C.mix(nk[1],hemIn[1],.5),hemIn[0]-dir*h*.02,hemIn[1]-h*.01).stroke({width:h*.02,color:0xd6cdb9,alpha:.8,cap:'round'})
 g.moveTo(hemOut[0],hemOut[1]).quadraticCurveTo(C.mix(hemOut[0],hemIn[0],.5),hemOut[1]+h*.03,hemIn[0],hemIn[1]).stroke({width:3.5,color:0xb9bec6})
 for(let i=1;i<3;i++){const q=i/3;g.moveTo(C.mix(top[0],nk[0],q),C.mix(top[1],nk[1],q)+h*.03).quadraticCurveTo(C.mix(hemOut[0],hemIn[0],q)+dir*h*.01,C.mix(top[1],hemOut[1],.6),C.mix(hemOut[0],hemIn[0],q),C.mix(hemOut[1],hemIn[1],q)-h*.012).stroke({width:1.6,color:0xb8af9c})}}
const capeFront=(g,{sF,shoulder,dir,h})=>{const a=[shoulder[0]-dir*h*.1,shoulder[1]-h*.012],b=[shoulder[0]-dir*h*.005,shoulder[1]-h*.018]
 g.moveTo(a[0],a[1]).quadraticCurveTo(C.mix(a[0],b[0],.5),a[1]-h*.012,b[0],b[1]).lineTo(b[0]-dir*h*.02,b[1]+h*.06).quadraticCurveTo(a[0]+dir*h*.02,a[1]+h*.09,a[0]-dir*h*.01,a[1]+h*.07).closePath().fill(0xefe8da).stroke({width:2.5,color:INK})
 g.moveTo(a[0]-dir*h*.01,a[1]+h*.07).quadraticCurveTo(a[0]+dir*h*.02,a[1]+h*.09,b[0]-dir*h*.02,b[1]+h*.06).stroke({width:2.5,color:0xb9bec6})}
C.cast.alden=(layer)=>A(layer,{capeFront,h:1.88*M,skin:0xefe8da,shirt:0xefe8da,sleeve:0xefe8da,pants:0xc9ccd2,shoe:0xefe8da,sole:0xb9bec6,
 hairSpec:aldenHairSpec,collar:aldenCollar,halfCape,sash:0x3f6b4a,shoulders:1.25,torso:1.04,limb:1.05,cuff:0xb9bec6,
 coat:{len:.8,col:0xefe8da,lining:0xdcd4c3,collar:false},
 torsoExtra:(g,{shoulder,hN,dir,h})=>{for(let i=0;i<5;i++){const y=shoulder[1]+h*.03+i*h*.045;g.circle(C.mix(shoulder[0],hN[0],i/6)+dir*h*.005,y,h*.006).fill(0xb9bec6).stroke({width:1,color:INK})}}})

// Extras: 12 distinct plaza people (bible §2.11), stickmen with different builds, clothes and props.
const hat=(col,brim=1)=>(g,c,r,dir)=>{g.moveTo(c[0]-r*1.05,c[1]-r*.35).quadraticCurveTo(c[0],c[1]-r*1.55,c[0]+r*1.05,c[1]-r*.35).closePath().fill(col).stroke({width:2.5,color:INK});if(brim)g.moveTo(c[0]-r*.2*dir,c[1]-r*.38).lineTo(c[0]+dir*r*1.45,c[1]-r*.3).stroke({width:r*.16,color:col,cap:'round'})}
const bun=(col)=>(g,c,r,dir)=>{g.circle(c[0]-dir*r*.8,c[1]-r*.6,r*.42).fill(col).stroke({width:2,color:INK});g.moveTo(c[0]-dir*r,c[1]).bezierCurveTo(c[0]-dir*r*1.05,c[1]-r*1.2,c[0]+dir*r*.9,c[1]-r*1.2,c[0]+dir*r*.98,c[1]-r*.4).quadraticCurveTo(c[0],c[1]-r*.75,c[0]-dir*r,c[1]).fill(col)}
const bob=(col)=>(g,c,r,dir)=>{g.moveTo(c[0]-dir*r*1.12,c[1]+r*.5).bezierCurveTo(c[0]-dir*r*1.2,c[1]-r*1.3,c[0]+dir*r*1.0,c[1]-r*1.35,c[0]+dir*r*1.05,c[1]-r*.45).quadraticCurveTo(c[0]+dir*r*.2,c[1]-r*.8,c[0]-dir*r*.55,c[1]-r*.3).lineTo(c[0]-dir*r*.6,c[1]+r*.5).closePath().fill(col).stroke({width:2,color:INK})}
const umbrella=(col)=>(g,{wN,dir,h,t})=>{const x=wN[0]+dir*h*.004,top=wN[1]-h*.46,sw=sin(t*1.7)*h*.004
 g.moveTo(x,wN[1]+h*.035).quadraticCurveTo(x-dir*h*.02,wN[1]+h*.06,x-dir*h*.03,wN[1]+h*.04).stroke({width:4,color:INK,cap:'round'}) // hook handle
 g.moveTo(x,wN[1]+h*.035).lineTo(x+sw,top+h*.03).stroke({width:3.5,color:INK})
 const L=[x+sw-h*.24,top+h*.1],Rt=[x+sw+h*.24,top+h*.1]
 g.moveTo(L[0],L[1]).quadraticCurveTo(x+sw,top-h*.1,Rt[0],Rt[1]);for(let i=0;i<4;i++){const a2=C.mix(Rt[0],L[0],(i+1)/4),b2=C.mix(Rt[0],L[0],(i+.5)/4);g.quadraticCurveTo(b2,top+h*.075,a2,top+h*.1)}
 g.closePath().fill(col).stroke({width:3,color:INK,join:'round'})
 for(let i=-2;i<=2;i++)g.moveTo(x+sw,top-h*.01).quadraticCurveTo(x+sw+i*h*.06,top+h*.01,x+sw+i*h*.12,top+h*.095).stroke({width:1.5,color:INK,alpha:.6})
 g.moveTo(x+sw,top-h*.005).lineTo(x+sw,top-h*.035).stroke({width:3,color:INK,cap:'round'})}
const scarf=(col)=>(g,{shoulder,dir,h,t})=>{g.moveTo(shoulder[0]-dir*h*.04,shoulder[1]-h*.01).lineTo(shoulder[0]+dir*h*.04,shoulder[1]).stroke({width:h*.03,color:col,cap:'round'});g.moveTo(shoulder[0]-dir*h*.02,shoulder[1]).quadraticCurveTo(shoulder[0]-dir*h*.06,shoulder[1]+h*.06,shoulder[0]-dir*(h*.08+sin(t*4)*h*.01),shoulder[1]+h*.12).stroke({width:h*.022,color:col,cap:'round'})}
const X=[
 {name:'commuter_coat',h:1.80*M,shirt:0x4a5468,pants:0x23262e,coat:{len:.55,col:0x4a5468,lining:0x2e3442},hair:hat(0x2a2d36,0),shoulders:1.05},
 {name:'woman_raincoat',h:1.66*M,shirt:0xc9a64a,pants:0x2b2b33,coat:{len:.6,col:0xc9a64a,lining:0x8a6f2a},hair:bob(0x2a1a14),handProp:umbrella(0x2f3c5c),holdN:[18,112]},
 {name:'student_hoodie',h:1.72*M,shirt:0x7a3b52,pants:0x3d4a63,hood:{col:0x7a3b52,up:false},hair:null,limb:.85},
 {name:'old_man_cap',h:1.70*M,shirt:0x6b5a44,pants:0x4b4a50,hair:hat(0x5b4a36),shoulders:.95,lean:8},
 {name:'fan_jersey',h:1.78*M,shirt:0x3f6b4a,pants:0x2a2c33,hair:null,shoulders:1.15,limb:1.1},
 {name:'office_woman',h:1.68*M,shirt:0x8c8fa0,pants:0x2c2c36,hair:bun(0x3a2a20),torsoExtra:scarf(0xb04a3a)},
 {name:'big_worker',h:1.85*M,shirt:0xd07a2a,pants:0x34363e,hair:hat(0xd8c24a,0),shoulders:1.3,limb:1.25,torso:1.05},
 {name:'teen_cap',h:1.62*M,shirt:0x3a6ea5,pants:0x5a5f6a,hair:hat(0xb83a3a),limb:.85},
 {name:'grandma_shawl',h:1.58*M,shirt:0x6e4a6a,pants:0x3a3340,hair:bun(0xb9b9c2),torsoExtra:scarf(0x9a7a9a),shoulders:.9},
 {name:'courier',h:1.76*M,shirt:0x2f7d6e,pants:0x1f2228,hair:null,torsoExtra:(g,{shoulder,dir,h})=>{g.roundRect(shoulder[0]-dir*h*.13-h*.06,shoulder[1]+h*.01,h*.11,h*.14,h*.015).fill(0x2f7d6e).stroke({width:2.5,color:INK})}},
 {name:'tourist_shorts',h:1.74*M,shirt:0xd9d2b8,pants:0xa08f6a,hair:hat(0xe8e0c8),torsoExtra:(g,{shoulder,dir,h})=>{g.roundRect(shoulder[0]+dir*h*.01-h*.025,shoulder[1]+h*.07,h*.05,h*.035,4).fill(0x222222).stroke({width:2,color:INK})}},
 {name:'reporter',h:1.70*M,shirt:0x9b3a3a,pants:0x2a2a30,coat:{len:.45,col:0x9b3a3a,lining:0x5a2020},hair:bob(0x5a3a22)},
]
C.cast.extras=X.map(x=>x.name)
C.cast.extra=(layer,i)=>A(layer,Object.assign({skin:0x16131c,shoe:0x18161c,sole:0x45414c},X[i%X.length]))
})()
