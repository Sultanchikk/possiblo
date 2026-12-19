// Full-height close look at every c01 character: one character per frame, three angles (front, 3/4, profile).
// t = character index.
Court.scene({duration:12,fps:24,includes:['cast/stick.js','cast/villain_body.js'],
 build({stage,C,W,H}){
  const bg=stage.layer('bg',0)
  const grad=new PIXI.FillGradient({type:'linear',start:{x:0,y:0},end:{x:0,y:1},colorStops:[{offset:0,color:'#3a4762'},{offset:1,color:'#222a3c'}],textureSpace:'local'})
  bg.addChild(new PIXI.Graphics().rect(-W,-H,W*2,H*2).fill(grad))
  const act=stage.layer('act',1)
  act.addChild(new PIXI.Graphics().rect(-3000,0,6000,900).fill(0x1d2433).moveTo(-3000,0).lineTo(3000,0).stroke({width:3,color:0x4a5a78}))
  const P=C.cast.pose
  const list=[
   ['Kirito · apron',l=>C.cast.kirito(l,'apron'),'stand',{face:'smile'}],
   ['Kirito · walk_home, hood up',l=>C.cast.kirito(l,'walk_home'),'hands_pockets',{face:'neutral'}],
   ['Vale · coat_torn (cold open)',l=>C.cast.vale(l,'coat_torn'),'stand',{face:'strain'}],
   ['Vale · coat (alley)',l=>C.cast.vale(l,'coat'),'stand',{face:'pain'}],
   ['Magister Cyrus Alden',l=>C.cast.alden(l),'stand',{face:'smile'}],
  ]
  for(let i=0;i<12;i++)list.push(['Extra · '+C.cast.extras[i].replace(/_/g,' '),l=>C.cast.extra(l,i),'stand',{face:'neutral'}])
  this.frames=list.map(([name,mk,pose,extra])=>{
   const grp=new PIXI.Container();act.addChild(grp)
   const actors=[.22,.6,.95].map((yaw,j)=>{const a=mk(grp).set(-300+j*300,0,P(pose,Object.assign({yaw},extra)));return a})
   const t=new PIXI.Text({text:name,style:{fontFamily:'DejaVu Sans, Arial',fontSize:22,fill:0xe8f0ff}});t.position.set(-420,20);grp.addChild(t)
   return {grp,actors,h:actors[0].spec.h}})
 },
 draw(t,{stage,C}){
  const k=Math.min(this.frames.length-1,Math.floor(t+1e-6))
  this.frames.forEach((f,i)=>f.grp.visible=i===k)
  const f=this.frames[k];for(const a of f.actors)a.draw(t)
  const z=930/(f.h*1.1)
  Object.assign(stage.cam,{x:0,y:-f.h*.5,zoom:z})
 }})
