// Head turnaround check: yaw 0 → 1 for Kirito, Vale, Alden; t picks the expression.
Court.scene({duration:6,fps:24,includes:['cast/stick.js','cast/villain_body.js'],
 build({stage,C,W,H}){
  stage.layer('bg',0).addChild(new PIXI.Graphics().rect(-W,-H,W*2,H*2).fill(0x34405a))
  const act=stage.layer('act',1);this.a=[]
  const who=[l=>C.cast.kirito(l,'apron'),l=>C.cast.vale(l,'coat'),l=>C.cast.alden(l)]
  const yaws=[0,.3,.55,.8,1,-.55]
  who.forEach((w,row)=>yaws.forEach((y,i)=>{const a=w(act).set(-800+i*320,row*4000,null);a.scale=2.5;a.yaw=y;this.a.push(a)}))
 },
 draw(t,{stage,C}){
  const faces=['neutral','smile','shock','angry','pain','strain','calm','shout'],f=faces[Math.floor(t)%10],row=Math.floor(t/10)
  for(const a of this.a){a.pose=C.cast.pose('stand',{yaw:a.yaw,face:f,talk:0});a.draw(t)}
  Object.assign(stage.cam,{x:0,y:row*4000-[1010,1120,1090][row],zoom:1.0})
 }})
