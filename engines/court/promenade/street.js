// 16 seconds, 24 fps. World units match the rig. Camera follows the walkers.
function Promenade(canvas,make,backgroundOnly=false){
 const c=canvas.getContext('2d'),actor=CourtRig(c),{PI,sin,cos,abs}=Math
 const wrap=(x,w)=>(x%w+w)%w
 function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function dot(x,y,r,h,k){c.fillStyle=k;c.beginPath();c.ellipse(x,y,r,h,0,0,PI*2);c.fill()}
 function line(x,y,a,b,w,k){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function haze(x,y,r,k){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,'#ffd98f00');dot(x,y,r,r,g)}
 function grad(y,b,a,z){let g=c.createLinearGradient(0,y,0,b);g.addColorStop(0,a);g.addColorStop(1,z);return g}
 const ink='#393346',cream='#ffdfac'
 function skyline(t,cam){
 rect(0,0,1280,720,grad(0,400,'#665883','#ffb782'))
 for(let i=0;i<12;i++)dot(wrap(103*i+t*4-cam*.04,1510)-120,75+i%4*31,104,4+i%3*3,'#ffe3d728')
 let sun=893-.042*cam
 haze(sun,223,360,'#ffdf9b');dot(sun,223,40,40,'#fff2c5')
 for(let j=0;j<2;j++)for(let i=0;i<25;i++){
 let x=wrap(i*78-cam*(.08+j*.14),1950)-100,y=176+((i*139+41*j)%147)+j*74
 let col=j?'#826177':'#ad7882'
 rect(x,y,81,440-y,col);rect(x+11,y-9,38,10,col)
 if(i%4===1)rect(x+27,y-42,2,44,col)
 for(let a=0;a<5;a++)for(let b=0;b<8;b++)if((a*3+i*19+b*7)%11<4)rect(x+8+a*14,y+9+b*15,7,6,j?'#ffc98d94':'#ffe2ae70')
 }
 haze(sun,242,270,'#ffbc7ba6')
 for(let i=0;i<6;i++){let x=wrap(80*t+i*29,1530)-120,y=115+14*sin(t+i)+i*6;for(let d of [-1,1])line(x,y,x+8*d,y-5*cos(9*t+i),1.7,'#544158')}
 rect(0,410,1280,106,'#635569')
 for(let i=0;i<8;i++){
 let d=i%2?-1:1,x=wrap(423*i+d*t*(90+i*12)-cam*.48,1820)-210,y=427+i%2*25
 c.save();c.translate(x,y);c.scale(d,1)
 let k=['#47465e','#bf7261','#dbc1a0','#566a76'][i%4]
 rect(-39,-19,78,17,k);rect(-25,-31,46,14,k);rect(-21,-29,17,10,ink);rect(0,-29,17,10,ink)
 for(let a of [-25,25])dot(a,0,7,7,ink)
 dot(36,-12,4,3,cream);haze(42,-12,25,'#ffda8fad');rect(-39,-15,4,5,'#ff8363');c.restore()}
 rect(0,465,1280,110,'#927b77')
 for(let i=0;i<25;i++){let x=wrap(i*91-cam*.55,2275)-100;dot(x,460,59,25,'#514e55');dot(x+5,453,42,20,'#747056')}
 for(let i=0;i<7;i++){
 let d=i%3===1?1:-1,sc=.33+i%3*.03,period=1.06+i*.06
 let x=wrap(i*302+d*t*156*sc/period-cam*.62,2114)-120
 c.save();c.globalAlpha=.65;actor({id:i%2,pose:1,yaw:d,phase:2*PI*t/period,x,y:506+i%3*7-136.5*sc,scale:sc,light:false,tint:['#586b72','#422f46','#c28b55','#aba37b'][i%4]});c.restore()}
 rect(0,524,1280,200,grad(524,720,'#d99e75','#8a6266'))
 for(let y of [535,569,616,683])rect(0,y,1280,2,'#69465747')
 for(let i=0;i<10;i++){let x=wrap(i*224-cam,2240)-250;line(x,525,x-66,720,1.3,'#6946573d')}
 for(let i=0;i<8;i++){
 let x=wrap(i*526-cam*.82,4208)-220
 if(x>1520)continue
 let y=524
 if(i%2===0){
 rect(x-10,0,20,y,'#533942');rect(x+5,0,5,y,'#966154')
 line(x,210,x-122,88,15,'#533942');line(x,195,x+132,46,15,'#533942')
 for(let j=-4;j<=4;j++){let a=x+j*41+sin(t+j)*4,h=86+cos(j*2)*40;dot(a,h,99,83,'#3f4445');dot(a,h-22,96,89,'#606448');dot(a+35,h-32,51,43,'#857645')}
 }else{
 rect(x-4,194,8,330,ink);rect(x-21,175,42,53,ink);rect(x-15,179,30,43,cream);haze(x,200,95,'#ffc870ba')
 for(let k of [-1,1])rect(x+96+k*77,445,7,80,ink)
 for(let k=0;k<4;k++)rect(x-1,448+k*14,195,8,'#844e40')
 }
 }
 }
 if(backgroundOnly)return skyline
 const buffer=make(1280,720),b=buffer.getContext('2d')
 return frame=>{
 const t=frame/24,cam=t*123,close=t>=5&&t<8||t>=11&&t<14
 c.save();c.lineCap="round"
 const people=[{id:0,y:638,s:1.30,dir:1,start:292,travel:1.38},{id:1,y:575,s:1.07,dir:1,start:932,travel:1.42}]
 for(let p of people)p.x=p.start+156*p.s*t/p.travel-cam
 if(close){let p=people[t<8?0:1];c.translate(640,383);c.scale(2.28,2.28);c.translate(-p.x,-(p.y-247*p.s))}
 skyline(t,cam)
 b.clearRect(0,0,1280,720);b.filter=close?"blur(4px)":"blur(1.1px)";b.drawImage(canvas,0,0);c.save();c.resetTransform();c.drawImage(buffer,0,0);c.restore()
 for(let p of people.slice().reverse()){
 if(close&&p.id!==(t<8?0:1))continue
 let {id,x,y,s,dir}=p,phase=2*PI*t/p.travel,base=y-136.5*s
 c.save();c.translate(x,y);c.transform(s,0,.53*s,.065*s,0,0);c.globalAlpha=.22;actor({id,x:0,y:-136.5,pose:1,phase,yaw:dir,light:false,tint:'#311531'});c.restore();dot(x-43,y,109*s,6*s,'#371e383b')
 for(let d of [-1,1]){let f=stepFoot(phase,d,dir);dot(x+s*(f.x+dir*10),y,(21-f.lift*6)*s,3.6*s,'rgba(37,19,40,'+(.52-.38*f.lift)+')')}
 let meet=t>7&&t<10
 actor({id,x,y:base,scale:s,pose:1,phase,yaw:dir,mood:id?2:meet?2:0,blink:(frame+id*37)%91<3,pitch:.04*sin(3*t)+.12*(meet?sin(t*5):0),talk:meet?Math.max(0,sin(t*14))*.6:0})
 }
 c.restore()
 for(let i=0;i<36;i++){let x=wrap(113*i-t*(18+i%5*3),1300),y=wrap(i*71+t*11,680);dot(x,y+8*sin(t+i),1.7,1.3,'#ffe5a86b')}
 let v=c.createRadialGradient(640,340,245,640,340,748);v.addColorStop(0,'#5a304000');v.addColorStop(1,'#23132a59');rect(0,0,1280,720,v)
 rect(0,0,1280,35,'#0c0910');rect(0,685,1280,35,'#0c0910')
 }
}
