// Contact-sheet scene for the alley_bakery set (helper c1). One framing per second.
Court.scene({duration:6,fps:24,includes:['sets/kit.js','fx/rain.js','props/cars.js','sets/alley_bakery.js'],
 build(ctx){this.set=Court.sets.alley_bakery(ctx.stage,{})},
 draw(t,{stage,C}){const F=[
  {x:200,y:-420,zoom:.6},    // 0 wide
  {x:150,y:-330,zoom:1.1},   // 1 medium on the dumpster
  {x:300,y:-430,zoom:2.4},   // 2 close (bokeh)
  {x:-700,y:-420,zoom:1.3},  // 3 door, sign, cat
  {x:1500,y:-400,zoom:.8},   // 4 street mouth, tyre marks + tail lights
  {x:150,y:-330,zoom:1.1}]   // 5 hanging drops, lid lifted
  const i=Math.min(F.length-1,Math.floor(t)),f=F[i],u=t-i,s=this.set
  Object.assign(stage.cam,f,{x:f.x+u*40})
  s.state.tyreMarks=i===4?1:0;s.state.tailLights=i===4?1-u:0;s.state.lidLift=i===5?24:0;s.state.hang=i===5?1:0
  s.update(t)}})
