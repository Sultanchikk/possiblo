// Contact-sheet scene for the laundromat_pell set (helper c1). One framing per second.
Court.scene({duration:6,fps:24,includes:['sets/kit.js','props/cars.js','sets/laundromat_pell.js'],
 build(ctx){this.set=Court.sets.laundromat_pell(ctx.stage,{})},
 draw(t,{stage}){const F=[
  {x:0,y:-420,zoom:.62},      // 0 wide
  {x:-100,y:-330,zoom:1.05},  // 1 medium at the counter
  {x:-500,y:-430,zoom:2.4},   // 2 close (bokeh)
  {x:1200,y:-450,zoom:1},     // 3 rack + press + TV
  {x:-1300,y:-480,zoom:1.4},  // 4 rainy window + hero tower
  {x:1400,y:-700,zoom:2.6}]   // 5 TV close
  const i=Math.min(F.length-1,Math.floor(t)),f=F[i],u=t-i
  Object.assign(stage.cam,f,{x:f.x+u*40});this.set.state.dof=i===5?0:1;this.set.update(t)}})
