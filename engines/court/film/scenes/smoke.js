// Engine smoke test: parallax layers, camera, eased keys.
Court.scene({duration:2,fps:24,includes:[],
 build({stage,C}){
  const sky=stage.layer('sky',0);const g=new PIXI.Graphics().rect(-2000,-2000,4000,4000).fill(0x1d2433);sky.addChild(g)
  const far=stage.layer('far',.3);for(let i=0;i<20;i++)far.addChild(new PIXI.Graphics().rect(-1500+i*160,-100-C.rand(i)*400,120,1200).fill(0x3a4a66))
  const near=stage.layer('act',1);this.ball=new PIXI.Graphics().circle(0,0,60).fill(0xffb45a).stroke({width:6,color:0x100b12});near.addChild(this.ball)
 },
 draw(t,{stage,C}){this.ball.position.set(C.key(t,[[0,-600],[1.5,600,'back']]),0);stage.cam.x=C.key(t,[[0,0],[2,300]])}
})
