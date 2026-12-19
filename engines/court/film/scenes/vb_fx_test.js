// FX test: Vale skids back under a hit (dust, sparks, flash, ring, debris, smoke, speed lines).
Court.scene({duration:3,fps:24,includes:['cast/stick.js','cast/villain_body.js','fx/particles.js'],
 build({stage,C,W,H}){
  const grad=new PIXI.FillGradient({type:'linear',start:{x:0,y:0},end:{x:0,y:1},colorStops:[{offset:0,color:'#1d2433'},{offset:1,color:'#3a4a66'}],textureSpace:'local'})
  stage.layer('bg',0).addChild(new PIXI.Graphics().rect(-W,-H,W*2,H*2).fill(grad))
  const act=stage.layer('act',1);act.addChild(new PIXI.Graphics().rect(-4000,0,8000,900).fill(0x2a3142).moveTo(-4000,0).lineTo(4000,0).stroke({width:3,color:0x4a5a78}))
  this.vale=C.cast.vale(act,'coat_torn')
  const fxl=stage.layer('fx',1);this.fx=C.fx.make(fxl)
  this.fx.flash({t0:.3,x:-60,y:-300,size:1,seed:2}).sparks({t0:.3,x:-60,y:-300,size:1,dir:-1.2,seed:3}).speed({t0:.3,x:200,y:-250,size:1,dir:0,width:600,seed:1})
   .dust({t0:.35,x:0,y:0,size:1.2,dir:1,seed:4}).ring({t0:.32,x:0,y:0,size:1,seed:1}).debris({t0:.35,x:0,y:-10,size:1,dir:1,seed:5,floor:0})
   .dust({t0:1.2,x:420,y:0,size:1.4,dir:.5,seed:8}).smoke({t0:.5,x:-150,y:-20,size:1.1,seed:6,wind:.6})
 },
 draw(t,{stage,C}){
  const x=C.key(t,[[0,0],[.3,0],[1.25,420,'snap']])
  this.vale.set(x,0,C.cast.pose(t<.3?'brace':'skid',{yaw:-.5,flare:t>.3?1:0}));this.vale.draw(t)
  this.fx.update(t)
  stage.cam.shake=C.key(t,[[0,0],[.3,0],[.32,28,'snap'],[.8,0]]);Object.assign(stage.cam,{x:200,y:-330,zoom:.95})
 }})
