// Court film post chain: the finishing pass every shot goes through (like a compositor in an anime studio).
// C.post(stage, opts) -> post; call post.update(t) every frame after the scene has drawn (before render).
//  - bloom: lights, screens, sparks and powers glow and bleed (AdvancedBloomFilter)
//  - grade: contrast / saturation / gamma / per-shot tint (AdjustmentFilter); post.grade(t) can be animated by the scene
//  - vignette: soft dark corners (overlay), keeps the eye at frame centre
//  - grain: fine film grain that changes every frame (NoiseFilter), so flat fills never look like vector clip-art
//  - impact kit for fights: post.kick(t0, k, [x,y] screen) gives a chromatic split (RGBSplit) + zoom blur from the contact
//    point + a shockwave ripple; all decay in ~0.25-0.4 s. post.speed(t0,t1,[dx,dy]) gives motion blur on whip pans/follows.
//  - rays: post.rays = {gain, angle, x, y} god rays from a light (GodrayFilter), off by default
//  - dof: post.dof = {focus, amount} (or a function of t) blurs every stage layer by its distance in depth from
//    the focus depth (1 = action plane): close-ups get the soft bokeh background of the reference, foreground
//    occluders blur too. Lights in a blurred layer bloom into soft discs.
// The filters run on the world (stage.root) with a fixed screen-sized filter area; the overlay (vignette, captions) stays clean.
(function(){
const C=Court,F=PIXI.filters,{exp,max,min,sin}=Math
C.post=(stage,o={})=>{
 o=Object.assign({bloom:true,grain:0,vignette:.3,contrast:1.1,saturation:1.12,gamma:1,brightness:1.07,red:1,green:1,blue:1},o)
 const root=stage.root;root.filterArea=new PIXI.Rectangle(0,0,C.W,C.H)
 const list=[]
 const adj=new F.AdjustmentFilter({contrast:o.contrast,saturation:o.saturation,gamma:o.gamma,brightness:o.brightness,red:o.red,green:o.green,blue:o.blue});list.push(adj)
 // bloom runs per stage layer and skips layers that hold characters: white coats must not glow, lights must
 const bloom=o.bloom?new F.AdvancedBloomFilter({threshold:.52,bloomScale:.85,brightness:1,blur:7,quality:5}):null
 const zb=new F.ZoomBlurFilter({strength:0,center:{x:C.W/2,y:C.H/2},innerRadius:80});zb.enabled=false;list.push(zb)
 const mb=new F.MotionBlurFilter({velocity:{x:0,y:0},kernelSize:15});mb.enabled=false;list.push(mb)
 const rgb=new F.RGBSplitFilter({red:{x:0,y:0},green:{x:0,y:0},blue:{x:0,y:0}});rgb.enabled=false;list.push(rgb)
 const sw=new F.ShockwaveFilter({center:{x:C.W/2,y:C.H/2},amplitude:22,wavelength:140,speed:1400,brightness:1.15,radius:-1});sw.enabled=false;list.push(sw)
 const gr=new F.GodrayFilter({angle:30,gain:.45,lacunarity:2.6,parallel:true,alpha:.6});gr.enabled=false;list.push(gr)
 const noise=new PIXI.NoiseFilter({noise:o.grain,seed:.5});if(o.grain)list.push(noise)
 root.filters=list
 // vignette on the overlay (drawn once)
 if(o.vignette){const g=new PIXI.Graphics(),grad=new PIXI.FillGradient({type:'radial',center:{x:.5,y:.5},innerRadius:.42,outerCenter:{x:.5,y:.5},outerRadius:.85,
   colorStops:[{offset:0,color:'rgba(0,0,0,0)'},{offset:1,color:`rgba(0,0,0,${o.vignette})`}],textureSpace:'local'})
  g.rect(0,0,C.W,C.H).fill(grad);stage.overlay.addChildAt(g,0)}
 const kicks=[],speeds=[]
 const post={adj,bloom,rays:null,dof:null,
  kick(t0,k=1,at=[C.W/2,C.H/2]){kicks.push({t0,k,at});return post},
  speed(t0,t1,v=[1,0]){speeds.push({t0,t1,v});return post},
  update(t){
   noise.seed=(Math.floor(t*24)*.6180339)%1
   // impact: the strongest kick still alive drives split, zoom blur and shockwave
   let best=null,e=0;for(const q of kicks){const a=t-q.t0;if(a<0||a>.45)continue;const v=exp(-a*14)*q.k;if(v>e){e=v;best=q}}
   rgb.enabled=zb.enabled=e>.02;sw.enabled=!!best&&t-best.t0<.4
   if(best){const s=10*e;rgb.red={x:-s,y:s*.3};rgb.green={x:0,y:0};rgb.blue={x:s,y:-s*.3}
    zb.center={x:best.at[0],y:best.at[1]};zb.strength=min(.12,.1*Math.max(0,e-.15))
    sw.center={x:best.at[0],y:best.at[1]};sw.time=t-best.t0;sw.amplitude=26*best.k}
   // whip pans / follows: motion blur eased in and out over the move
   let mv=null;for(const q of speeds)if(t>=q.t0&&t<=q.t1)mv=q
   mb.enabled=!!mv;if(mv){const u=(t-mv.t0)/max(1e-3,mv.t1-mv.t0),w=sin(Math.PI*u)**.7*60;mb.velocity={x:mv.v[0]*w,y:mv.v[1]*w}}
   gr.enabled=!!post.rays;if(post.rays){const r=post.rays;gr.time=t*.4;gr.gain=r.gain??.45;gr.angle=r.angle??30;if(r.x!=null){gr.parallel=false;gr.center={x:r.x,y:r.y}}}
   const dof=typeof post.dof==='function'?post.dof(t):post.dof
   for(const l of stage.layers){const b=dof?min(18,dof.amount*Math.abs(l.depth-(dof.focus??1))*24):0
    if(b>.4&&!l._dof)l._dof=new PIXI.BlurFilter({strength:b,quality:4})
    if(l._dof){l._dof.strength=b;l._dof.enabled=b>.4}
    if(l._own===undefined)l._own=l.filters?[].concat(l.filters):[]
    const want=[...l._own,l._dof&&l._dof.enabled?l._dof:null,bloom&&!l._cast&&l.depth>0?bloom:null].filter(Boolean)
    if(want.length!==(l.filters||[]).length||want.some((f,i)=>l.filters[i]!==f))l.filters=want.length?want:null}
   if(post.grade){const g=post.grade(t);if(g)Object.assign(adj,g)}
   return post}}
 return post}
})()
