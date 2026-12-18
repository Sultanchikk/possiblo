import {district,pave} from "./district"
import * as T from 'three'
import {mesh,ball,texture,band,ring,glow,group} from './forms'
import {random} from './ink'
import {obstacles,v} from './motion.mjs'
export function buildCity(scene,solids){
 const r=random(823)
 scene.fog=new T.FogExp2('#595884',.015)
 scene.background=new T.Color('#252d5d')
 let sky=texture(2048,1024,(g,w,h)=>{
 let a=g.createLinearGradient(0,110,0,636)
 ;['#0d122a','#162349','#373f74','#ae7685','#eeb59b'].forEach((k,i)=>a.addColorStop(i/4,k))
 g.fillStyle=a;g.fillRect(0,0,w,h)
 for(let j=0;j<2100;j++){g.fillStyle='rgba(225,241,255,'+r()+')';g.fillRect(r()*w,r()*500,r()*2,1)}
 for(let j=0;j<60;j++){let x=r()*w,y=365+175*r();g.beginPath();g.moveTo(x,y)
 for(let i=0;i<8;i++)g.lineTo(x+i*28,y-8-r()*18)
 g.lineTo(x+370,y+3);g.fillStyle='#252f574c';g.fill()}
 })
 mesh(scene,new T.SphereGeometry(220,44,28),new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:false}))
 let cube=new T.BoxGeometry(),inst=new Map()
 function block(x,y,z,w,h,d,col){
 if(y>0)solids.add("building detail "+[x,y,z].join(","),x,y,z,w,h,d)
 if(!inst.has(col))inst.set(col,[])
 inst.get(col).push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
 }
 const windows=Array.from({length:7},(_,k)=>texture(512,1536,g=>{
 let base=g.createLinearGradient(0,0,256,1536)
 base.addColorStop(0,['#454c72','#352f51','#354663','#293258','#474366','#383a61','#303650'][k]);base.addColorStop(1,'#14172f')
 g.fillStyle=base;g.fillRect(0,0,512,1536)
 let step=k%2?32:64
 for(let j=0;j<1536;j+=48){
 let floor=r()
 for(let i=0;i<512;i+=step){
 let lit=r()<.22+floor*.32;g.fillStyle='#0e1931';g.fillRect(i+2,j+3,step-5,37)
 let c=lit?(r()<.65?'#ffce8f':k%2?'#a2e2ff':'#f8f1df'):'#344069'
 g.globalAlpha=.34+r()*.66;g.fillStyle=c;g.fillRect(i+4,j+5,step-9,31)
 g.globalAlpha=1;g.fillStyle='#15162d88';g.fillRect(i+5,j+17+r()*12,step-10,8)
 g.fillStyle='#28243e';g.fillRect(i+step/2,j+3,2,34)
 if(lit){g.fillStyle='#fff5ccaa';g.fillRect(i+6,j+6,step-15,2)}
 }
 g.fillStyle='#b1d8ff40';g.fillRect(0,j+40,512,2)
 }
 }))
 function tower(x,z,w,h,d,i){
 block(x,h*.5,z,w,h,d,windows[i%7])
 block(x,h+.12,z,w+.26,.32,d+.26,'#282443')
 block(x,h+.58,z,w*.69,.96,d*.65,'#393853')
 block(x,h+1.6,z,.1,3,.1,'#151730')
 block(x,h+3.1,z,.23,.24,.23,'#ff7b66')
 let col=i%2?'#61e6ff':'#ffb87e'
 for(let j=0;j<3;j++)block(x,h-j*.43-.2,z,w+.04,.09,d+.04,col)
 for(let a of [-1,1])block(x+a*w/2,h/2,z+d/2,.13,h,.15,'#303159')
 }
 for(let j=0;j<3;j++)for(let i=-7;i<=7;i++){
 let x=i*9+(j%2)*5,h=10+r()*32+7*j
 tower(x,-32-j*14,6+r()*3,h,8,Math.floor(r()*7))
 }
 for(let j=-2;j<=3;j++)for(let x of [-29,32])tower(x,j*10,9,13+r()*36,9,j+2)
 const floor=texture(2048,2048,(g,w,h)=>{
 g.fillStyle='#171931';g.fillRect(0,0,w,h)
 for(let i=0;i<w;i+=64)for(let j=0;j<h;j+=64){
 g.fillStyle=['#434461','#434867','#383e5b','#3b405d'][Math.floor(r()*4)]
 g.fillRect(i+1,j+1,62,62);g.strokeStyle='#8795b044';g.strokeRect(i+2,j+2,59,59)
 if(i%256===0||j%256===0){g.fillStyle='#1619324d';g.fillRect(i+4,j+4,55,55);g.strokeRect(i+11,j+11,41,41)}
 }
 for(let i=0;i<9000;i++){g.fillStyle=r()>.45?'#ffffff0c':'#090b291b';g.fillRect(r()*w,r()*h,2+r()*24,1.4)}
 for(let t of [480,510,1450,1472]){g.fillStyle='#ebac6e88';g.fillRect(0,t,w,3)}
 for(let x=0;x<w;x+=256)for(let y of [620,1540]){
 pave(g)
 let a=g.createRadialGradient(x,y,0,x,y,155);a.addColorStop(0,'#ffbd7199');a.addColorStop(1,'#ffaa5500');g.fillStyle=a;g.fillRect(x-160,y-160,320,320)}
 })
 
 block(0,-.1,0,60,.2,60,floor)
 
 function sign(text,color,width,x,y,z){
 let logo=texture(1024,192,g=>{g.fillStyle='#161931';g.fillRect(0,0,1024,192);g.strokeStyle=color;g.lineWidth=6;g.strokeRect(8,8,1008,176);g.fillStyle=color;g.font='bold 106px sans-serif';g.textAlign='center';g.fillText(text,512,133,920)})
 mesh(scene,new T.PlaneGeometry(width,width*.1875),logo,x,y,z)
 }
 for(let [id,x,y,z,w,h,d] of obstacles){
 if(id==='lamp'){
 block(x,2,z,.091,4,.091,'#1b1933');block(x,.35,z,.3,.7,.3,'#24263d')
 block(x,3.7,z,.27,.54,.27,'#ffdb98');block(x,4,z,.41,.096,.41,'#1f1f37');glow(scene,x,3.7,z+.14,2.75,'#ff9f4e',.86)
 }else if(id==='tree'){
 block(x,.3,z,2.5,.6,2.5,'#2e2e4d');block(x,1.5,z,.27,2.4,.27,'#221833')

 }else if(id==='monument'||id==='pool'){
 let pl=group(scene,x,0,z)
 band(pl,.19,w*.45,.38,'#252743')
 band(pl,.4,w*.43,.085,'#43b6cc')
 for(let i=1;i<=3;i++)ring(pl,0,.46,0,w*.126*i,.028,'#8dffff').rotation.x=Math.PI/2
 if(id==='monument'){
 band(pl,1.4,.45,2.1,'#141b36')
 let star=mesh(pl,new T.OctahedronGeometry(1), '#ffdd86',0,3.35,0);star.scale.y=1.49
 ring(pl,0,3.4,0,1.32,.056,'#ffdc82');glow(pl,0,3.4,1,6,'#ffc440')}
 }else{
 tower(x,z,w,h,d,id==='glass tower'?4:2)
 if(id==='glass tower'){
 for(let i=0;i<17;i++)block(-3.96,h/2,-8+i,.12,h,.075,'#232642')
 for(let i=0;i<32;i++)block(-3.97,i*1.5,0,.15,.095,16,'#16172c')
 for(let i of [-6,6])block(-3.85,24,i,.11,48,.056,'#72c6ff')
 }
 if(id==='station'){
 sign('AURORA    /    07','#7dfaff',9,x,4.43,z+2.08)
 for(let j=-5;j<=5;j++)block(x+j,1.6,z+2,.13,3.2,.21,'#202039')
 block(x,3.26,z+2,12,.14,.54,'#83d4fa')
 }else if(id==='hotel')sign('SOLARIS','#ffb165',10,x,13,z+d/2+.07)
 }
 }
 district(scene,block)
 for(let [col,mats] of inst){
 let m=new T.InstancedMesh(cube,new T.MeshBasicMaterial(col.isTexture?{map:col}:{color:col}),mats.length)
 mats.forEach((a,i)=>m.setMatrixAt(i,a));scene.add(m)
 }
}
