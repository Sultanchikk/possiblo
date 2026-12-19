// Court film engine core (PixiJS v8). x right, y down, 1 unit = 1 px of a 1920x1080 frame.
// A scene file registers Court.scene({...}); the core loads its includes, builds it, and draws by time.
(function(){
const C=window.Court={sets:{},cast:{},fx:{},lib:{}}
const W=1920,H=1080
C.W=W;C.H=H
// ---- easing (no linear motion between keys)
const E=C.ease={
 inOut:x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2, out:x=>1-(1-x)**3, in:x=>x*x*x,
 sine:x=>-(Math.cos(Math.PI*x)-1)/2, back:x=>{const c=1.70158,d=c+1;return 1+d*(x-1)**3+c*(x-1)**2},
 snap:x=>1-(1-x)**5, hold:x=>0, step:x=>x<1?0:1,
}
C.clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
C.mix=(a,b,t)=>a+(b-a)*t
C.smooth=x=>{x=C.clamp(x);return x*x*(3-2*x)}
// keys: [[t, value, ease?], ...]; value = number | array | object of numbers. ease applies on the way INTO that key.
C.key=(t,keys)=>{
 if(t<=keys[0][0])return keys[0][1]
 for(let i=1;i<keys.length;i++){const [t1,v1,e]=keys[i];if(t<=t1){const [t0,v0]=keys[i-1];const u=(E[e||'inOut'])((t-t0)/Math.max(1e-6,t1-t0));return lerpAny(v0,v1,u)}}
 return keys[keys.length-1][1]
}
function lerpAny(a,b,u){if(typeof a==='number')return a+(b-a)*u
 if(Array.isArray(a))return a.map((x,i)=>lerpAny(x,b[i],u))
 const o={};for(const k in a)o[k]=k in b?lerpAny(a[k],b[k],u):a[k];for(const k in b)if(!(k in a))o[k]=b[k];return o}
C.lerpAny=lerpAny
// deterministic noise / random
C.rand=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}
C.noise=t=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return C.mix(C.rand(i),C.rand(i+1),u)*2-1}
C.hex=s=>typeof s==='number'?s:parseInt(s.replace('#',''),16)
// ---- stage with parallax layers and a camera
C.Stage=class{
 constructor(app){this.app=app;this.root=new PIXI.Container();app.stage.addChild(this.root);this.layers=[];this.cam={x:0,y:0,zoom:1,rot:0,shake:0};this.overlay=new PIXI.Container();app.stage.addChild(this.overlay)}
 // depth 1 = action plane, <1 farther (moves less), >1 nearer foreground.
 layer(name,depth=1){const c=new PIXI.Container();c.label=name;c.depth=depth;this.layers.push(c);this.layers.sort((a,b)=>a.depth-b.depth);this.root.removeChildren();for(const l of this.layers)this.root.addChild(l);return c}
 apply(t=0){const {x,y,zoom,rot,shake}=this.cam
  const sx=shake*C.noise(t*31),sy=shake*C.noise(t*29+7)
  for(const l of this.layers){const d=l.depth,z=1+(zoom-1)*d
   l.scale.set(z);l.pivot.set(x*d,y*d);l.position.set(W/2+sx*d,H/2+sy*d);l.rotation=rot*d}}
}
// ---- loading
const loaded={}
C.load=src=>loaded[src]||(loaded[src]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(Error('load '+src));document.head.appendChild(s)}))
C.scene=def=>{C._def=def}
C.boot=async q=>{
 const name=q.get('scene')
 const app=new PIXI.Application()
 await app.init({width:W,height:H,background:'#000000',antialias:true,preserveDrawingBuffer:true,autoStart:false,resolution:1})
 document.body.appendChild(app.canvas)
 C.app=app
 await C.load('scenes/'+name+'.js')
 const def=C._def
 for(const s of def.includes||[])await C.load(s)
 const stage=new C.Stage(app)
 const ctx={app,stage,C,W,H}
 await def.build(ctx)
 C.film={def,ctx,duration:def.duration||1,fps:def.fps||24,
  draw(t){def.draw(t,ctx);stage.apply(t);app.renderer.render(app.stage)},
  frame(t,q=.92){this.draw(t);return app.canvas.toDataURL('image/jpeg',q)}}
 C.film.draw(+(q.get('t')||0))
 window.ready=true
}
})()
