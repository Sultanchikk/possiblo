// Rain at three depths (helper c1). Court.fx.rain(stage, opts) -> {update(t), layers, setHang(k), setWind(w)}
// Creates its own layers: 'rain_far' (depth .45, fine, dim, blurred), 'rain_mid' (depth 1, the action plane),
// 'rain_near' (depth 1.6, big soft streaks in front of the camera) + ground splashes on the action plane.
// Streaks always cover the visible frame of each layer for the current camera (set stage.cam BEFORE update).
// opts: {density=1, wind=-.18 (slant, x per y), speed=1, splashY:[-200,300] (y band of splashes on the action
//  plane, i.e. where the wet floor is visible; null = no splashes), color=0xbcd0ff, warm=0xffd29a (lamp-lit share),
//  near=true, far=true, alpha=1, hang=0 (0..1: drops slow to a stop and hang, for the freeze/gravity shots)}
(function(){
const C=Court
C.fx.rain=(stage,opts={})=>{
 const o=Object.assign({density:1,wind:-.18,speed:1,splashY:[-200,300],color:0xbcd0ff,warm:0xffd29a,near:true,far:true,alpha:1,hang:0,depths:[.45,1,1.6]},opts)
 const K=C.lib.kit||{}
 // streak texture: thin vertical gradient line
 const mk=(w,h,a)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,`rgba(255,255,255,${a*.6})`);g.addColorStop(1,`rgba(255,255,255,${a})`);c.fillStyle=g;c.beginPath();c.roundRect(0,0,w,h,w/2);c.fill();return PIXI.Texture.from(cv)}
 const tex=mk(4,64,1),dropT=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=16;const c=cv.getContext('2d');const g=c.createRadialGradient(8,8,0,8,8,8);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,16,16);return PIXI.Texture.from(cv)})()
 const specs=[]
 const [df,dm,dn]=o.depths
 if(o.far)specs.push({name:'rain_far',d:df,n:420,len:[26,44],w:1.1,a:.28,v:1900,blur:1.2})
 specs.push({name:'rain_mid',d:dm,n:300,len:[60,110],w:1.8,a:.42,v:2600,blur:0})
 if(o.near)specs.push({name:'rain_near',d:dn,n:46,len:[180,320],w:5,a:.2,v:3400,blur:4})
 const sets=specs.map((s,si)=>{const layer=stage.layer(s.name,s.d);if(s.blur)layer.filters=[new PIXI.BlurFilter({strength:s.blur,quality:2})]
  const n=Math.round(s.n*o.density),ps=[]
  for(let i=0;i<n;i++){const sp=new PIXI.Sprite(tex);sp.anchor.set(.5,1);sp.blendMode='add';sp.tint=C.rand(i*7+si)<.22?o.warm:o.color;layer.addChild(sp)
   ps.push({sp,u:C.rand(i*13.1+si*101),v:C.rand(i*31.7+si*57),len:C.mix(s.len[0],s.len[1],C.rand(i*5.3+si)),sv:.8+.4*C.rand(i*2.9+si)})}
  return{...s,layer,ps}})
 // splashes: little crowns + rings on the action floor
 const spl=stage.layer('rain_splash',dm+.001),splash=[]
 if(o.splashY){const n=Math.round(90*o.density);for(let i=0;i<n;i++){const g=new PIXI.Graphics();spl.addChild(g);splash.push({g,u:C.rand(i*3.3+900),v:C.rand(i*8.1+77),ph:C.rand(i*1.7+5),per:.45+.5*C.rand(i*4.4+3)})}}
 let hang=o.hang,wind=o.wind,hangT=null
 const api={layers:sets.map(s=>s.layer).concat([spl]),
  setHang(k){hang=C.clamp(k)},setWind(w){wind=w},
  update(t){
   // frozen time: when hang>0 the rain decelerates toward a stop (time warps, motion eases)
   if(hang>0&&hangT===null)hangT=t;if(hang===0)hangT=null
   const te=hangT===null?t:hangT+(t-hangT)*(1-C.ease.out(hang))
   const cam=stage.cam
   for(const s of sets){const d=s.d,z=1+(cam.zoom-1)*d
    const x0=cam.x*d-C.W/2/z-200,w=C.W/z+400,y0=cam.y*d-C.H/2/z-300,h=C.H/z+600
    const sl=wind*(1-.6*hang)
    for(const p of s.ps){const fall=(te*s.v*o.speed*p.sv/h+p.v)%1
     const x=x0+((p.u*w-fall*h*sl)%w+w)%w,y=y0+fall*h
     p.sp.position.set(x,y);p.sp.rotation=Math.atan(-sl)
     p.sp.height=p.len*(1-.85*hang);p.sp.width=s.w*(1+.6*hang);p.sp.alpha=s.a*o.alpha*(hang>.5?1.4:1)}}
   if(o.splashY){const [a,b]=o.splashY,d=dm,z=1+(cam.zoom-1)*d,x0=cam.x*d-C.W/2/z,w=C.W/z
    for(const p of splash){const g=p.g;g.clear();if(hang>.6)continue
     const ph=((t/p.per+p.ph)%1),cyc=Math.floor(t/p.per+p.ph),r=C.rand(cyc*17.3+p.u*999)
     const y=C.mix(a,b,(p.v+r*.37)%1),x=x0+((p.u+r*.61)%1)*w,sc=.5+(y-a)/(b-a)*.9
     const e=C.ease.out(Math.min(1,ph*2.2)),fade=1-Math.min(1,ph*1.6)
     if(fade<=0)continue
     g.ellipse(x,y,(5+e*20)*sc,(1.5+e*4.5)*sc).stroke({width:1.4*sc,color:o.color,alpha:.45*fade})
     if(ph<.35){const k=ph/.35;for(let j=-2;j<=2;j++){const ang=j*.45,hh=Math.sin(Math.PI*k)*16*sc
      g.circle(x+Math.sin(ang)*k*16*sc,y-hh*(1-Math.abs(j)*.18),1.6*sc).fill({color:0xe8f0ff,alpha:.7*(1-k)})}}}}
  }}
 return api}
})()
