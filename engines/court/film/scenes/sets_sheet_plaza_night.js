// Contact-sheet scene for the plaza_night set (helper c1). One framing per second of time.
Court.scene({duration:8,fps:24,includes:['cast/stick.js','cast/villain_body.js','sets/kit.js','fx/rain.js','props/cars.js','sets/plaza_night.js'],
 build(ctx){this.set=Court.sets.plaza_night(ctx.stage,{})},
 draw(t,{stage,C}){const F=[
  {x:0,y:-1350,zoom:.36},          // 0 wide: whole plaza
  {x:0,y:-330,zoom:1},              // 1 medium: action plane
  {x:-300,y:-450,zoom:2.6},         // 2 close (bokeh)
  {x:500,y:-1900,zoom:.75},         // 3 low wide up the tower/screen
  {x:2200,y:-500,zoom:.7},          // 4 fountain + van
  {x:-2300,y:-500,zoom:.6},         // 5 cafés + cars
  {x:-1800,y:-1400,zoom:.75},       // 6 left stand crowd
  {x:450,y:-2600,zoom:1.1}]         // 7 the screen face, cracked + lightning
  const i=Math.min(F.length-1,Math.floor(t)),f=F[i],u=t-i
  Object.assign(stage.cam,f,{x:f.x+u*60})
  const s=this.set
  s.state.lightning=i===7?C.key(u,[[0,0],[.2,1,'snap'],[.6,0]]):0
  s.anchors.screen.setCrack(i===7?u+.2:0,120,60)
  s.update(t)}})
