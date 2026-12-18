const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('node:fs')
global.Path2D=Path2D
require('./hero417.js')
const ink='#18182e',paper='#e6e8fa',purple='#b9b7ff'
function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function text(c,msg,x,y,size,color=ink,align='left'){
 c.fillStyle=color;c.font='bold '+size+'px DejaVu Sans';c.textAlign=align;c.fillText(msg,x,y)
}
function render(c,x,y,k,state){
 c.save();c.translate(x,y);c.scale(k,k);Hero417.draw(c,state);c.restore()
}
function sheet(){
 const can=createCanvas(2100,2010),c=can.getContext('2d')
 box(c,0,0,2100,2010,ink)
 text(c,'POSSIBLO   /   417',42,76,42,'white')
 text(c,'DESCENT      •      2D     /     15 VIEWS',2058,75,28,purple,'right')
 const angles=[0,45,90,135,180]
 angles.forEach((a,i)=>{
  const x=174+i*380
  text(c,a+'°',x+187,157,30,purple,'center')
  ;[0,48,-43].forEach((e,j)=>{
   const y=184+j*598
   box(c,x,y,372,590,i%2?'#dadef5':paper)
   if(i===0){text(c,(e>0?'+':'')+e+'°',76,y+293,31,'white','center');text(c,['УРОВЕНЬ','СВЕРХУ','СНИЗУ'][j],76,y+328,18,purple,'center')}
   render(c,x+186,y+321,1.16,{yaw:a,elevation:e})
  })
 })
 fs.writeFileSync('417-Angles.png',can.toBuffer('image/png'))
}
sheet()
if(process.argv.includes('--video')){
 const can=createCanvas(1280,720),c=can.getContext('2d')
 const ease=u=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,u)))
 for(let i=0;i<720;i++){
  const t=i/60,a=t<6?360*ease(t/6):t<10?-48+96*ease((t-6)/4):45+90*ease((t-10)/2)
  const e=t<6?0:t<10?54*Math.sin(Math.PI*(t-6)/2):0
  const pose=t<10?'idle':'stride'
  box(c,0,0,1280,720,ink);box(c,16,16,820,688,paper)
  const state={yaw:a,elevation:e,pose,phase:t,blink:Math.max(0,1-Math.abs(t%4-1.6)*15),breath:Math.sin(t*2.6)}
  render(c,426,397,1.36,state)
  text(c,'POSSIBLO    /    417',879,80,28,'white')
  text(c,'DESCENT     •     2D',879,115,17,purple)
  c.save();c.beginPath();c.arc(1050,309,152,0,2*Math.PI);c.clip();box(c,880,139,340,340,'#c6cbea')
  render(c,1050-2.3*Math.sin(a*Math.PI/180)*4,309+2.3*(177*(1-.51*Math.sin(e*Math.PI/180)**2)-12*Math.sin(e*Math.PI/180)),2.3,state)
  c.restore()
  text(c,'ПОВОРОТ',880,530,17,purple);text(c,Math.round(a)+'°',1220,530,27,'white','right')
  text(c,'ВЫСОТА КАМЕРЫ',880,579,17,purple);text(c,Math.round(e)+'°',1220,579,27,'white','right')
  text(c,t<6?'01    /    ОБЗОР':t<10?'02    /    НАКЛОН':'03    /    ШАГ',880,659,21,'white')
  box(c,16,711,1248*i/719,5,purple)
  fs.writeFileSync(1,can.toBuffer('image/jpeg',95))
 }
}
