import * as T from 'three'
import {v,ease,sat} from './motion.mjs'
import {random} from './ink'
// Final screen-space ink pass. Anchor sparks and the shock front to projected world points.
export function accents(pass){
 const surface=document.createElement('canvas')
 surface.width=1280;surface.height=720
 const c=surface.getContext('2d'),map=new T.CanvasTexture(surface)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const plate=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false}))
 plate.renderOrder=20;pass.add(plate)
 function streak(x,y,dx,dy,w,color){
 const len=Math.hypot(dx,dy)||1,nx=-dy/len*w,ny=dx/len*w
 c.fillStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*.26+nx,y+dy*.26+ny)
 c.lineTo(x+dx,y+dy);c.lineTo(x+dx*.31-nx,y+dy*.31-ny);c.fill()
 }
 function project(p,cam){
 let a=p.clone().project(cam)
 return [(a.x+1)*640,(1-a.y)*360]
 }
 function arc(x,y,r,a,b,w,col,ys=1){
 c.save();c.translate(x,y);c.scale(1,ys);c.beginPath();c.arc(0,0,r,a,b);c.arc(0,0,Math.max(0,r-w),b,a,true);c.fillStyle=col;c.fill();c.restore()
 }
 return {set visible(value){plate.visible=value},draw(m,cam){
 const {h,p,t,root,wrist}=m
 const r=random(117)
 c.clearRect(0,0,1280,720)
 c.save()
 const [x,y]=project(root,cam)
 for(let t0 of [.9,2.1]){
 let u=t-t0
 if(u<-.24||u>.36)continue
 let [a,b]=project(root.clone().add(v(.274-.335*Math.sin(m.tilt),.695+.335*Math.cos(m.tilt),0)),cam)
 if(u>=0){
 if(u<.015){c.fillStyle='#d9faff75';c.fillRect(0,0,1280,720)}
 for(let i=0;i<41;i++){
 let q=i*2.4,l=23+r()*391,s=22+u*(430+r()*1360)
 streak(a+s*Math.cos(q),b+s*Math.sin(q),l*Math.cos(q),l*Math.sin(q),(.8+r()*8)*(1-u/.36),i%4?'#efffffde':'#ffc154')
 }
 arc(a,b,35+u*1420,0,6.28,9*(1-u/.36),'#b6eaffbb',.83)
 }else{
 c.globalAlpha=ease(u,-.24,-.05)
 for(let i=0;i<49;i++){let z=r()*720;streak(r()*1060-200,z,120+r()*450,-28,1+r()*3,'#edf9ff68')}
 }
 c.globalAlpha=1
 }
 if(t>2.29&&t<3.62){
 for(let i=0;i<39;i++)streak(1280*r(),(r()*1300-t*1460+6500)%1300-360,-72,80+420*r(),1.6,'#d6faff59')
 }
 if(t>2.26&&t<3.56){
 let [gx,gy]=project(v(3.99,root.y+.695+.335*Math.cos(m.tilt),root.z),cam)
 const rand=random(47)
 for(let i=0;i<32;i++){
 let u=(rand()+t*(2+rand()*3))%1
 let spread=rand()-.5
 c.globalAlpha=(1-u)**1.5
 streak(gx+spread*170*u,gy-u*330,spread*45,-12-rand()*73,1.3+rand()*2.1,i%4?'#9feaff':'#fffce6')
 }
 c.globalAlpha=1
 }
 if(t>4.02&&t<5.5){
 let [a,b]=project(wrist,cam)
 let u=ease(t,4.02,4.78)-ease(t,4.87,4.91)
 c.globalAlpha=.75*u
 for(let j=0;j<8;j++)arc(a-158,b+116,191+j*8,-1.13+r()*.4,.28+r()*.4,1+r()*2,'#ffe7aa')
 c.globalAlpha=1
 if(t>=5.25){
 let k=sat((t-5.25)/.22)
 c.globalAlpha=Math.sin(k*3.14159)*.76
 for(let i=0;i<18;i++){let a0=r()*6.28,d=98+220*k+r()*30
 streak(a+d*Math.cos(a0),b+d*.52*Math.sin(a0),92*Math.cos(a0),47*Math.sin(a0),1.8,'#fff1be')}
 arc(a,b,98+265*k,1.3,3.8,4,'#ffecc0',.61)
 arc(a,b,103+268*k,3.9,6.2,2,'#fffbeb',.61)
 }
 }
 if(p>0&&p<1&&t<7.39){
 let [cx,cy]=project(root.clone().add(v(0,.36,0)),cam)
 c.globalAlpha=(.3+.52*p)*ease(t,5.3,5.57)
 for(let i=0;i<105;i++){
 let theta=6.283*r(),l=310+r()*650,dist=234+(r()*671+1620*t)%690
 let dx=Math.cos(theta),dy=Math.sin(theta)
 streak(cx+dist*dx,cy+dist*dy,dx*l,dy*l,.45+r()**4*3.4,i%9===0?'#bffbffcc':'#f9f8ff66')
 }
 if(t>=6.38){
 for(let i=0;i<27;i++){
 const d=(r()>.5?1:-1)*(101+r()*316),y0=(r()*1090+t*1940)%1090-194
 streak(cx+d,y0,96,-291,1.2+r()*1.3,'#d5f6ff69')
 }}
 }
 if(h>=0&&h<1.12){
 let [ix,iy]=project(v(7.8,.015,1.3),cam)
 let k=1-Math.exp(-h*6.5)
 if(h<.015){
 c.globalAlpha=.81;c.fillStyle='#120e25';c.fillRect(0,0,1280,720)
 c.globalAlpha=1
 for(let i=0;i<125;i++){
 let a=r()*6.283,len=80+r()**2*1020
 streak(ix,iy,Math.cos(a)*len,Math.sin(a)*len*.67,1+r()**4*18,i%6?'#fffbe4':'#ffa850')
 }
 }else{
 c.globalAlpha=(1-ease(h,.02,.55))*.92
 for(let i=0;i<66;i++){
 let angle=r()*Math.PI*2,l=(34+r()**2*310)*(1-k*.45),d=k*(90+r()*625)
 let dx=Math.cos(angle),dy=Math.sin(angle)*.44
 streak(ix+d*dx,iy+d*dy,dx*l,dy*l,r()*6+.57,i%5?'#fff2bd':'#fd893c')
 }
 for(let i=0;i<17;i++){let start=r()*6.28
 arc(ix,iy,25+k*(326+180*r()),start,start+.2+r()*.94,r()*8+2,'#ffe9bf',.208)}
 }
 c.globalAlpha=1-ease(h,.25,1.12)
 for(let i=0;i<105;i++){
 const speed=75+r()*580,dx=speed*(r()>.5?1:-1),dy=-50-r()*488
 let xx=ix+dx*h,yy=iy+dy*h+510*h*h
 if(yy>iy+26)continue
 streak(xx,yy,-dx*.049,-(dy+1020*h)*.05,r()*2.5+.5,i%3?'#fff2b2':'#ff9341')
 }
 }
 c.restore()
 const g=c.createRadialGradient(640,337,251,640,337,792)
 g.addColorStop(0,'#130f2500');g.addColorStop(1,'#130e285c');c.fillStyle=g;c.fillRect(0,0,1280,720)
 map.needsUpdate=true
 }
}}
