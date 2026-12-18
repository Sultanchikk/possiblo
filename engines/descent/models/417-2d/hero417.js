// Canvas 2D character. Coordinates are in drawing units around the waist.
// Facing right is +90 degrees. Positive elevation looks down on the head.
(function(scope){
function draw(c,{yaw=0,elevation=0,phase=0,pose='idle',blink=0,breath=0}={}){
 const pi=Math.PI,rad=pi/180,sin=Math.sin,cos=Math.cos,abs=Math.abs
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const a=yaw*rad,s=sin(a),f=cos(a),b=Math.max(-65,Math.min(65,elevation))*rad
 const up=sin(b),short=1-.51*up*up,side=abs(s),front=f>0
 const step=pose==='stride'?sin(phase*2*pi):0,fall=pose==='fall'?1:0
 const sway=2.6*breath,hip=-5*abs(step),neck=-102*short-sway+hip
 const ink='#241e3c',white='#fffbff',shade='#aaa2d4',violet='#746599',cloth='#d0d3e6',deep='#534d70',light='#f4f6ff'
 function path(d,fill,stroke=ink,width=1.72){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  return p
 }
 function line(d,w=1,color=ink){path(d,null,color,w)}
 function oval(x,y,rx,ry,fill,stroke=null,w=1.6){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fillStyle=fill;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 function at(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
 function cut(d,fn){c.save();c.clip(new Path2D(d));fn();c.restore()}
 function joint(A,B,w,m,z,color,shadow,kind){
  let dx=B[0]-A[0],dy=B[1]-A[1],l=Math.max(3,Math.hypot(dx,dy))
  at(...A,-Math.atan2(dx,dy),()=>{
   let d='M'+(-w)+' 0 Q0 '+(-1.65*w)+' '+w+' 0 C'+w+' '+l*.23+' '+m*1.13+' '+l*.36+' '+m+' '+l*.52+' L'+z+' '+l+' Q0 '+(l+1.47*z)+' '+(-z)+' '+l+' C'+(-z-1)+' '+l*.68+' '+(-m-3)+' '+l*.4+' '+(-w)+' 0Z'
   path(d,color)
   cut(d,()=>{
    path('M-40 -22H0 Q'+(-m*.96)+' '+l*.22+' '+(-m*.58)+' '+l*.55+' L'+(-z*.91)+' '+(l+12)+'H-40Z',shadow,null)
    if(kind){line('M'+(-m*.61)+' '+l*.29+'l2 5m-3 -1l2 4m-3 0l2 4',.88,violet)}
   })
  })
 }
 // A broad overlap with the same fill removes the circular joint seam.
 function bend(A,B,C,w,k,t,leg){
  joint(A,B,w,w*.92,k,white,shade,0)
  joint(B,C,k,leg?12.7:10.3,t,white,shade,1)
  oval(...B,k-.25,k-.35,white)
  at(...B,0,()=>line(leg?'M-6 -2q4 4 8 2m-5 3l3 1':'M-4 -1l5 2',.95,'#9588b3'))
 }
 function shoe(x,y,d){
  let dir=s+.22*d*f,span=dir*24
  at(x,y,fall*.4*d,()=>{
   c.scale(dir<0?-1:1,1)
   let q=abs(span)*(.48+.52*smooth((f+.87)/.87)),tip=12+q
   const shape='M-9 -8 Q-10 0 -11 5 Q-15 13 -8 15 L'+(tip-6)+' 15 Q'+(tip+6)+' 14 '+tip+' 6 Q'+(tip-2)+' 2 10 -2 L8 -9'
   path(shape,white)
   path('M-11 9Q0 14 '+tip+' 9L'+tip+' 13 Q'+(tip-3)+' 18 -9 16Z',deep,ink,1.25)
   line('M-4 -2l8 1m-7 3l9 1',1,violet)
   if(up<-.25)oval(q*.48,12,10+q*.46,-up*6,deep,ink)
  })
 }
 function leg(d){
  const stride=d*step,dx=51*stride-20*fall,ank=[d*31*f+dx*s,hip+190*short+up*(dx*f-d*31*s)-34*Math.max(0,-stride)-fall*(22+d*16)]
  const h=[d*19*f,hip+16*short-up*d*8*s],k=[d*27*f+s*(6+stride*30+fall*(d*25+21)),hip+105*short+up*(f*(8+stride*22)-d*20*s)-fall*14]
  bend(h,k,ank,17,11.7,8.4,true);shoe(...ank,d)
  let end=[h[0]*.46+k[0]*.54,h[1]+Math.max(31,(k[1]-h[1])*.54)]
  at(...h,-Math.atan2(end[0]-h[0],end[1]-h[1]),()=>{
   let l=Math.hypot(end[0]-h[0],end[1]-h[1])
   c.scale(1,l/46)
   path('M-20 -17Q-26 10 -22 46Q-3 52 21 46L20 -15Z',deep)
   path('M-19 -12L-21 43L-9 45L-13 29L-6 2Z','#393554',null)
   path('M-22 40Q0 45 21 40L21 46Q0 51 -22 46Z','#adb2d1',ink,1.4)
   line('M8 4L14 17M-17 30l2 7',1.2,'#8882a5')
  })
 }
 const width=1-.32*side*side
 function shirt(){
  at(0,hip,0,()=>{
   c.scale(width,short+sway/140)
   let d='M-17 -103 Q-38 -101 -47 -89 L-44 -49 Q-36 -29 -42 2 L-47 22 Q-27 28 0 27 Q32 28 47 22 L42 -2 Q37 -28 44 -53 L47 -89 Q40 -100 17 -103 Z'
   path(d,cloth)
   cut(d,()=>{
    path('M-55 -106L-15 -106Q-40 -78 -30 -37L-22 -4L-30 -9L-40 15L-9 26H-55Z','#a1a1c3',null)
    path('M-29 -98Q0 -84 34 -98L49 -94L48 -111H-32Z',light,null)
    line('M-46 17Q-17 23 2 22T48 17M-34 -15l6 10m61 7l-9 13M-38 -21l6 7',1.1,'#797a99')
    if(front&&f>.11)at(39*s,-53+up*19,.045*s,()=>{
     c.scale(f,1);c.fillStyle=ink;c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('417',0,0)
    })
    if(!front)line('M-35 -87Q0 -76 35 -87',.9,'#9190ad')
   })
   path('M-21 -103Q0 '+(front?-86:-96)+' 21 -103L20 -98Q0 '+(front?-78:-90)+' -20 -98Z','#a3a4c2',ink,1.3)
  })
 }
 function hand(P,d){
  at(...P,-.11*d-.28*step,()=>{
   c.scale(d,1)
   path('M-7 -4L-10 4Q-13 10 -10 14L-6 16Q-4 22 2 19L7 18Q12 16 10 11L8 1L7 -4',white)
   path('M-8 0L-10 11L-5 16L-2 13Z',shade,null)
   line('M-9 12L-4 8L0 11Q1 14 -4 14L-6 16M2 14L3 18M6 13L7 17',1.22)
  })
 }
 function arm(d){
  let drive=-step*d,dist=50*drive,spread=fall*(58+10*d)
  let sh=[d*45*f,neck+16*short-up*d*31*s]
  let el=[d*(62+spread)*f+s*(-9+dist*.42),sh[1]+76*short+up*f*(-9+dist*.42)-fall*(50+22*d)]
  let wr=[d*(64+spread*1.82)*f+s*(6+dist),el[1]+66*short+up*f*(15+dist*.58)-28*Math.max(0,drive)-fall*(43+20*d)]
  bend(sh,el,wr,13,9.2,7.3,false);hand(wr,d)
  at(...sh,-Math.atan2(el[0]-sh[0],el[1]-sh[1]),()=>{
   c.scale(1,.36+.64*short)
   path('M-17 1 Q-17 -16 0 -15 Q17 -14 18 2L20 39Q0 44 -19 39Z',cloth)
   path('M-17 37L-15 1L-8 -10L-6 33L5 39Z','#a2a4c3',null)
   line('M-18 34Q0 39 19 34M10 10l3 12',1.1,'#8586a9')
  })
 }
 function head(){
  const cx=s*4,cy=neck-75*short+12*up
  path('M-16 '+(cy+12)+'V'+neck+'Q0 '+(neck+9)+' 16 '+neck+'V'+(cy+12),white)
  path('M-15 '+(cy+25)+'V'+neck+'L16 '+(neck-10)+'V'+(cy+20),shade,null)
  at(cx,cy,0,()=>{
   let curl=()=>at(-s*11,-58+32*Math.max(0,up)**3,-s*.4,()=>{
    c.scale(f<0?-1:1,1)
    path('M-2 3C-13 -14 8 -23 11 -11Q13 -4 5 -5Q2 -6 5 -10C7 -16 -6 -12 2 1Z',ink,ink,1)
   })
   if(up<.23)curl()
   oval(0,0,60,60,white,ink,2)
   c.save();c.clip()
   path('M-67 -42 Q-45 20 28 56L34 74H-70Z',shade,null)
   path('M-61 -5 Q-46 36 4 60L-48 70Z','#8e81b2',null)
   for(let d of [-1,1]){
    let u=a+d*.355,n=cos(u)
    if(n<=.045)continue
    const x=(54-8*up*up)*sin(u),y=43*up*n-5
    at(x,y,.2*up*sin(u),()=>{
     c.scale(Math.max(.12,n**.67),1)
     c.globalAlpha=smooth((n-.045)/.16)
     line('M-9 '+(-16+2*d)+'Q0 -18 9 '+(-16-2*d),3.3)
     c.scale(1,1-.94*blink)
     path('M-8 -5 Q-9 10 0 10Q8 10 8 -5Z','#504b70',ink,1.65)
     oval(s*1.3,0,5,6,ink);oval(-2,-2,2.25,2.25,'white');oval(3,5,1.28,1.28,'#d8eeff')
     line('M-10 -6Q0 -4 10 -6',3.1)
     line('M-6 14Q0 16 6 13',.9,violet)
    })
   }
   if(f>.05)at((54-8*up*up)*s,15+up*42*f,0,()=>line('M'+(-5*f)+' 0q'+(4*f)+' -1 '+(10*f)+' 0',2.2))
   c.restore()
   if(up>=.23)curl()
  })
 }
 c.save();c.lineCap='round';c.lineJoin='round'
 const near=s>=0?-1:1
 leg(-near);leg(near)
 arm(-near);arm(near)
 shirt()
 if(side>0){
  c.save()
  c.beginPath()
  const x=near*(74-155*smooth(side/.83))
  c.rect(x,-200,near*300,400);c.clip();arm(near);c.restore()
 }
 head()
 c.restore()
}
scope.Hero417={draw}
})(globalThis)
