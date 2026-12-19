// Contact-sheet scene for Court.lib.cars (helper c1). One framing per second.
// 0-2: every type in side view on a wet night road; 3: 3/4 front views; 4: 3/4 rear views; 5: close-up;
// 6-7: moving test (wheels spinning, headlights, brake, indicators, dome light).
Court.scene({duration:8,fps:24,includes:['sets/kit.js','fx/rain.js','props/cars.js'],
 build({stage,C}){const K=C.lib.kit,cars=C.lib.cars
  const sky=stage.layer('sky',0);K.paint(sky,-960,-540,1920,1080,c=>{c.fillStyle=K.lin(c,0,-540,0,540,'#0a0e1a','#1a2034','#3a3446');c.fillRect(-960,-540,1920,1080)},{res:.5})
  const back=stage.layer('back',.5);K.paint(back,-6000,-2000,16000,2200,c=>{let x=-6000;const r=K.rng(3);while(x<10000){const w=300+r()*500,h=600+r()*1200;K.box(c,x,-h,w,h,['#1e2436','#242a3e','#1a1f2e'][r()*3|0]);K.windows(c,x+20,-h+30,w-40,h-200,Math.round(w/60),Math.round(h/80),{seed:x|0,lit:.35});x+=w+20}},{res:.4,blur:2})
  const road=stage.layer('road',1),rg=new PIXI.Graphics().rect(-9000,-20,24000,4000).fill(0x20222c);for(let x=-9000;x<15000;x+=700)rg.rect(x,500,360,10).fill({color:0xe6dcbe,alpha:.4});road.addChild(rg)
  const L=stage.layer('cars',1)
  this.items=[]
  const put=(type,view,x,y,o={})=>{const k=cars.make(L,Object.assign({type,view,seed:this.items.length+1,driver:true},o));k.container.position.set(x,y);this.items.push({k,x,y,o});return k}
  // row A (t 0..2): side views, spaced by length
  let x=-7600;for(const tp of ['sedan','hatch','suv','taxi','pickup','van','newsvan']){const s=cars.make?null:null;const k=put(tp,'side',0,0);const Lp=k.size.Lpx;k.container.x=x+Lp/2;x+=Lp+160}
  this.bus=put('bus','side',x+11.4*120+200,0)
  // row B: 3/4 views placed far right
  let xb=8000;for(const tp of ['sedan','suv','taxi','van']){put(tp,'front34',xb,0);xb+=1250}
  let xc=8000;for(const tp of ['hatch','pickup','sedan','bus']){const k=put(tp,'rear34',xc,1400);xc+=tp==='bus'?2400:1300}
  this.mov=put('sedan','side',0,2900,{col:0x2f4f7a});this.mov2=put('taxi','side',0,2900,{dir:-1})
  this.rain=C.fx.rain(stage,{splashY:[-20,900]})},
 draw(t,{stage,C}){const F=[{x:-5600,y:-330,zoom:.42},{x:-2000,y:-330,zoom:.42},{x:2200,y:-500,zoom:.36},{x:9900,y:-330,zoom:.42},{x:10100,y:1070,zoom:.4},{x:-6350,y:-320,zoom:1.3},{x:0,y:2600,zoom:.5},{x:0,y:2600,zoom:.5}]
  const i=Math.min(F.length-1,Math.floor(t)),f=F[i],u=t-i
  Object.assign(stage.cam,f,{x:f.x+u*30})
  for(const it of this.items)it.k.update(t,{lights:1})
  // moving pair: sedan drives right, brakes at the end of second 7; taxi drives left with hazards + dome
  const ts=Math.max(0,t-6),x1=C.key(ts,[[0,-1800],[1.2,300,'sine'],[2,600,'out']]),x2=1900-ts*1700
  this.mov.container.x=x1;this.mov.update(t,{speed:ts<1.2?9:3,dist:x1/240,lights:1,brake:C.key(ts,[[0,0],[1.1,0],[1.4,1,'out']]),indicator:1})
  this.mov2.container.x=x2;this.mov2.update(t,{speed:7,dist:-x2/240,lights:1,indicator:2,dome:1})
  this.rain.update(t)}})
