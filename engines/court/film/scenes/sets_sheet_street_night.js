// Contact-sheet scene for the street_night set (helper c1). One framing per second.
Court.scene({duration:6,fps:24,includes:['sets/kit.js','fx/rain.js','props/cars.js','sets/street_night.js'],
 build(ctx){this.set=Court.sets.street_night(ctx.stage,{})},
 draw(t,{stage}){const F=[
  {x:0,y:-500,zoom:.55},     // 0 wide
  {x:0,y:-330,zoom:1},       // 1 medium at the kerb
  {x:200,y:-420,zoom:2.4},   // 2 close (bokeh)
  {x:800,y:-700,zoom:.9},    // 3 traffic light + alley mouth
  {x:-1200,y:-450,zoom:.8},  // 4 lamp + hydrant
  {x:0,y:-330,zoom:1}]       // 5 medium, red light
  const i=Math.min(F.length-1,Math.floor(t)),f=F[i],u=t-i
  Object.assign(stage.cam,f,{x:f.x+u*40});this.set.update(t)}})
