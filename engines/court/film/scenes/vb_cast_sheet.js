// villain_body c01 cast sheet for the user's approval. t=0 main cast, t=1 extras, t=2 Vale faces, t=3 Alden + Kirito faces.
Court.scene({duration:4,fps:24,includes:['cast/stick.js','cast/villain_body.js','../../descent/studio/scenes/lance/hero417.js'],
 build({stage,C,W,H}){
  const bg=stage.layer('bg',0)
  const grad=new PIXI.FillGradient({type:'linear',start:{x:0,y:0},end:{x:0,y:1},colorStops:[{offset:0,color:'#2a3247'},{offset:.7,color:'#3a4a66'},{offset:1,color:'#1d2433'}],textureSpace:'local'})
  bg.addChild(new PIXI.Graphics().rect(-W,-H,W*2,H*2).fill(grad))
  const act=this.act=stage.layer('act',1)
  this.floor=new PIXI.Graphics().rect(-3000,0,6000,900).fill(0x1d2433).moveTo(-3000,0).lineTo(3000,0).stroke({width:3,color:0x4a5a78});act.addChild(this.floor)
  this.groups=[0,1,2,3].map(()=>{const c=new PIXI.Container();act.addChild(c);return c})
  const lab=(grp,txt,x,y=40,size=26)=>{const t=new PIXI.Text({text:txt,style:{fontFamily:'DejaVu Sans, Arial',fontSize:size,fill:0xe8f0ff,align:'center'}});t.anchor.set(.5,0);t.position.set(x,y);grp.addChild(t)}
  const P=C.cast.pose
  // group 0: main cast
  const g0=this.groups[0];this.a0=[]
  const add=(grp,list,who,x,pose,label)=>{const a=who(grp).set(x,0,pose);list.push(a);lab(grp,label,x);return a}
  add(g0,this.a0,l=>C.cast.kirito(l,'apron'),-1500,P('stand',{face:'smile',yaw:.5}),'Kirito · apron')
  add(g0,this.a0,l=>C.cast.kirito(l,'apron'),-1130,P('fold',{yaw:.6}),'Kirito · folds a cape')
  add(g0,this.a0,l=>C.cast.kirito(l,'walk_home'),-760,P('stand',Object.assign(C.cast.walk(.15,.8),{yaw:.65,handN:'hidden',handF:'hidden',armN:[-4,40],armF:[-10,40]})),'Kirito · walk_home (hood)')
  // the user's original Kirito drawing (hero417), for comparison
  this.k2=document.createElement('canvas');this.k2.width=700;this.k2.height=900
  this.k2tex=PIXI.Texture.from(this.k2);const sp=new PIXI.Sprite(this.k2tex);sp.anchor.set(.5,1);sp.position.set(-400,0);sp.scale.set(.62);g0.addChild(sp)
  lab(g0,'original 2D Kirito\n(hero417, for comparison)',-400)
  add(g0,this.a0,l=>C.cast.vale(l,'coat_torn'),-20,P('brace'),'Vale · coat_torn · brace')
  add(g0,this.a0,l=>C.cast.vale(l,'coat_torn'),380,P('finger_up',{yaw:-.5}),'Vale · one finger')
  add(g0,this.a0,l=>C.cast.vale(l,'coat'),760,P('surrender',{yaw:.3}),'Vale · coat · hands up')
  add(g0,this.a0,l=>C.cast.alden(l),1130,P('float',{yaw:-.45}),'Alden · floats, public smile').set(1130,-90)
  add(g0,this.a0,l=>C.cast.alden(l),1500,P('cast',{yaw:-.6,cape:1}),'Alden · casts, cold').set(1500,-90)
  // group 1: extras
  const g1=this.groups[1];this.a1=[]
  const poses=['cheer','point','phone','cover_head','stand','phone','cheer','point','stand','phone','cover_head','stand']
  for(let i=0;i<12;i++){const x=-1560+i*284;const p=P(poses[i],{yaw:i%2?-.55:.55,face:poses[i]==='cover_head'?'shock':poses[i]==='cheer'?'smile':poses[i]==='point'?'shout':'neutral'})
   add(g1,this.a1,l=>C.cast.extra(l,i),x,p,C.cast.extras[i].replace('_',' '))}
  // group 2: Vale expressions (bible 2.1)
  const g2=this.groups[2];this.a2=[]
  const vf=['shock','neutral','pain','strain','smile','calm','angry']
  vf.forEach((f,i)=>{const a=add(g2,this.a2,l=>C.cast.vale(l,'coat_torn'),-1080+i*360,P('stand',{face:f,yaw:i%2?.35:-.35}),'Vale · '+f)})
  // group 3: Alden + Kirito expressions
  const g3=this.groups[3];this.a3=[]
  ;['smile','cold','angry','shock'].forEach((f,i)=>add(g3,this.a3,l=>C.cast.alden(l),-1200+i*330,P('stand',{face:f,yaw:-.35}),'Alden · '+f))
  ;['smile','shock','neutral','pain'].forEach((f,i)=>add(g3,this.a3,l=>C.cast.kirito(l,'apron'),200+i*330,P('stand',{face:f,yaw:.35}),'Kirito · '+f))
 },
 draw(t,{stage,C}){
  const k=Math.min(3,Math.floor(t+1e-6))
  this.groups.forEach((g,i)=>g.visible=i===k)
  const cams=[{x:0,y:-290,zoom:.56},{x:0,y:-280,zoom:.56},{x:0,y:-330,zoom:.7},{x:80,y:-330,zoom:.66}]
  Object.assign(stage.cam,cams[k])
  for(const a of [this.a0,this.a1,this.a2,this.a3][k])a.draw(t)
  if(k===0){const c=this.k2.getContext('2d');c.clearRect(0,0,700,900);c.save();c.translate(350,560);c.scale(1.3,1.3)
   Hero417.draw(c,{yaw:35,pose:'idle',smile:.6});c.restore();this.k2tex.source.update()}
 }
})
