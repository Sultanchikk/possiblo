// Canvas 2D character. Coordinates are in drawing units around the waist.
// Facing right is +90 degrees. Positive elevation looks down on the head.
(function(scope){
function draw(c,{act=null,yaw=0,elevation=0,phase=0,pose='idle',blink=0,breath=0,build='slim',tone='black',angry=0,shock=0,sad=0,smile=0,squint=0,talk=0,look=[0,0]}={}){
 const pi=Math.PI,rad=pi/180,sin=Math.sin,cos=Math.cos,abs=Math.abs
 const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const a=yaw*rad,s=sin(a),f=cos(a),b=Math.max(-65,Math.min(65,elevation))*rad
 const up=sin(b),short=1-.51*up*up,side=abs(s),front=f>0
 const step=pose==='stride'?sin(phase*2*pi):0,fall=pose==='fall'?1:0
 // Studio slim rig, 200 drawing units per world unit. Shoulder, hip and
 // head are defined independently so line widths and face remain undistorted.
 const slim=build==='slim'
 const sway=2.6*breath,hip=-5*abs(step),neck=-(slim?121:102)*short-sway+hip
 const black=tone!=='white',ink=black?'#100d22':'#241e3c',skin=black?'#3a3850':'#fffbff',shade=black?'#121120':'#aaa2d4',violet='#746599',cloth='#d0d3e6',deep='#534d70',light='#f4f6ff'
 function path(d,fill,stroke=ink,width=1.72){
  if(/NaN|Infinity|--/.test(d))throw Error(d);const p=new Path2D(d)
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
   if(black&&act)line("M"+w+" 0 Q"+(m*1.25)+" "+l*.23+" "+m+" "+l*.52+" L"+z+" "+l,1.55,"#c5bce4")
   cut(d,()=>{
    path('M-40 -22H0 Q'+(-m*.96)+' '+l*.22+' '+(-m*.58)+' '+l*.55+' L'+(-z*.91)+' '+(l+12)+'H-40Z',shadow,null)
    if(kind){line('M'+(-m*.61)+' '+l*.29+'l2 5m-3 -1l2 4m-3 0l2 4',.88,violet)}
   })
  })
 }
 // A broad overlap with the same fill removes the circular joint seam.
 function bend(A,B,C,w,k,t,leg){
  joint(A,B,w,w*.92,k,skin,shade,0)
  joint(B,C,k,slim?(leg?8.5:7.55):(leg?12.7:10.3),t,skin,shade,1)
  oval(...B,k-.25,k-.35,skin)
  at(...B,0,()=>line(leg?'M-6 -2q4 4 8 2m-5 3l3 1':'M-4 -1l5 2',.95,'#9588b3'))
 }
 function shoe(x,y,d){
  let dir=s+.22*d*f,span=dir*24
  at(x,y,fall*.4*d,()=>{
   c.scale((dir<0?-1:1)*(slim?.87:1),slim?1.05:1)
   let q=abs(span)*(.48+.52*smooth((f+.87)/.87)),tip=12+q
   const shape='M-9 -8 Q-10 0 -11 5 Q-15 13 -8 15 L'+(tip-6)+' 15 Q'+(tip+6)+' 14 '+tip+' 6 Q'+(tip-2)+' 2 10 -2 L8 -9'
   path(shape,black?'#f4f3fc':skin)
   path('M-11 9Q0 14 '+tip+' 9L'+tip+' 13 Q'+(tip-3)+' 18 -9 16Z',deep,ink,1.25)
   line('M-4 -2l8 1m-7 3l9 1',1,violet)
   if(up<-.25)oval(q*.48,12,10+q*.46,-up*6,deep,ink)
  })
 }
 function leg(d){
  const stride=d*step,dx=51*stride-20*fall,ank=[d*(slim?26:31)*f+dx*s,hip+190*short+up*(dx*f-d*31*s)-34*Math.max(0,-stride)-fall*(22+d*16)]
  const h=[d*(slim?17.6:19)*f,hip+(slim?4:16)*short-up*d*8*s],k=[d*(slim?22:27)*f+s*(6+stride*30+fall*(d*25+21)),hip+(slim?97:105)*short+up*(f*(8+stride*22)-d*20*s)-fall*14]
  if(act?.legs){
    const bone=act.legs[d===1?1:0]
    ank.splice(0,2,...bone.tip);k.splice(0,2,...bone.joint)
  }else if(act?.feet){
   const [ax,ay]=act.feet[d===1?1:0]
   ank[0]=ax;ank[1]=ay
   const l=Math.hypot(ax-h[0],ay-h[1]),flex=Math.sqrt(Math.max(0,95**2-l*l*.25))
   k[0]=(ax+h[0])/2+flex*(d===1?-.36:-.86)
   k[1]=(ay+h[1])/2+flex*(ax-h[0])/l*.72
  }
  bend(h,k,ank,slim?12.8:17,slim?8.2:11.7,slim?5.3:8.4,true);shoe(...ank,d)
  let end=[h[0]*.46+k[0]*.54,h[1]+Math.max(31,(k[1]-h[1])*.54)]
  at(...h,-Math.atan2(end[0]-h[0],end[1]-h[1]),()=>{
   let l=Math.hypot(end[0]-h[0],end[1]-h[1])
   c.scale(slim?.79:1,l/46)
   path('M-20 -17Q-26 10 -22 46Q-3 52 21 46L20 -15Z',deep)
   path('M-19 -12L-21 43L-9 45L-13 29L-6 2Z','#393554',null)
   path('M-22 40Q0 45 21 40L21 46Q0 51 -22 46Z','#adb2d1',ink,1.4)
   line('M8 4L14 17M-17 30l2 7',1.2,'#8882a5')
  })
 }
 const width=(slim?.83:1)*(1-.32*side*side)
 function shirt(){
  at(0,hip,0,()=>{
   c.scale(width,(slim?1.175:1)*short+sway/140)
   let d='M-17 -103 Q-38 -101 -47 -89 L-44 -49 Q-36 -29 -42 2 L-47 22 Q-27 28 0 27 Q32 28 47 22 L42 -2 Q37 -28 44 -53 L47 -89 Q40 -100 17 -103 Z'
   if(slim)d='M-17 -103 Q-38 -101 -47 -89 L-43 -60 Q-37 -32 -39 -9 L-44 11 Q-18 16 0 15 Q30 16 44 11 L39 -8 Q37 -29 43 -60 L47 -89 Q40 -100 17 -103 Z'
   path(d,cloth)
   cut(d,()=>{
    path('M-55 -106L-15 -106Q-40 -78 -30 -37L-22 -4L-30 -9L-40 15L-9 26H-55Z','#a1a1c3',null)
    path('M-29 -98Q0 -84 34 -98L49 -94L48 -111H-32Z',light,null)
    if(slim)line('M-43 6 Q0 13 43 6 M-37 -16l7 8 M36 -8l-8 14',1.05,'#797a99')
    else line('M-46 17Q-17 23 2 22T48 17M-34 -15l6 10m61 7l-9 13M-38 -21l6 7',1.1,'#797a99')
    if(front&&f>.11)at(39*s,-53+up*19,.045*s,()=>{
     c.scale(f,1);c.fillStyle=ink;c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('417',0,0)
    })
    if(!front)line('M-35 -87Q0 -76 35 -87',.9,'#9190ad')
   })
   if(slim)oval(0,-102,19,7,black?shade:'#9795c0')
   path('M-21 -103Q0 '+(front?-86:-96)+' 21 -103L20 -98Q0 '+(front?-78:-90)+' -20 -98Z','#a3a4c2',ink,1.3)
  })
 }
 function hand(P,d){
  at(...P,-.11*d-.28*step,()=>{
   c.scale(slim?.78*d:d,slim?.91:1)
   path('M-7 -4L-10 4Q-13 10 -10 14L-6 16Q-4 22 2 19L7 18Q12 16 10 11L8 1L7 -4',skin)
   path('M-8 0L-10 11L-5 16L-2 13Z',shade,null)
   line('M-9 12L-4 8L0 11Q1 14 -4 14L-6 16M2 14L3 18M6 13L7 17',1.22)
  })
 }
 function arm(d){
  let drive=-step*d,dist=50*drive,spread=fall*(58+10*d)
  let sh=[d*(slim?38:45)*f,neck+(slim?19.2:16)*short-up*d*31*s]
  let el=[d*((slim?50:62)+spread)*f+s*(-9+dist*.42),sh[1]+(slim?81.1:76)*short+up*f*(-9+dist*.42)-fall*(50+22*d)]
  let wr=[d*((slim?53:64)+spread*1.82)*f+s*(6+dist),el[1]+(slim?80.94:66)*short+up*f*(15+dist*.58)-28*Math.max(0,drive)-fall*(43+20*d)]
  if(act){
   const bone=d<0?act.R:act.L
   sh=bone.root;wr=bone.tip;el=bone.joint
  }
  bend(sh,el,wr,slim?9:13,slim?6.45:9.2,slim?4.45:7.3,false);if(d===-1&&act?.open){
    at(...wr,act.angle||0,()=>{
     path('M3 -6Q-6 -10 -16 -7L-28 -5Q-31 -3 -27 -2L-18 -2L-30 1Q-31 3 -28 4L-17 3L-26 7Q-28 10 -24 10L-12 7L-18 13Q-18 16 -14 15L-2 9L6 5Z',skin)
     line('M-17 -2L-10 -2M-18 3L-9 2',.8,violet)
    })
  }else if(act?.grip && (d<0||act.support)){
    at(...wr,act.axis,()=>act.grip(d))
  }else if(act){at(...wr,Math.atan2(wr[1]-el[1],wr[0]-el[0])-Math.PI/2,()=>hand([0,0],d))}else hand(wr,d)
  at(...sh,-Math.atan2(el[0]-sh[0],el[1]-sh[1]),()=>{
   c.scale(slim?.76:1,(.36+.64*short)*(act?Math.min(.86,Math.hypot(el[0]-sh[0],el[1]-sh[1])/64):1))
   path('M-17 1 Q-17 -16 0 -15 Q17 -14 18 2L20 39Q0 44 -19 39Z',cloth)
   path('M-17 37L-15 1L-8 -10L-6 33L5 39Z','#a2a4c3',null)
   line('M-18 34Q0 39 19 34M10 10l3 12',1.1,'#8586a9')
  })
 }
  // FACE_K. Each detail gets its own position and foreshortening on the circle.
 function bolt(scale,colour){
  c.save();c.scale(scale,scale)
  line('M5 -16 L-3.5 -1',5.6,colour)
  line('M-3.5 -1 L4 -2',4.8,colour)
  line('M4 -2 L-5 17',4,colour)
  c.restore()
 }
 function faceK(){
  const pen='#f6f4ff',close=clamp(blink),sq=clamp(squint),rage=clamp(angry)
  function patch(x,y,fn){
   const tilt=b*.74,v=sin(tilt)
   const z=Math.sqrt(Math.max(0,1-x*x-y*y))
   const horiz=x*f+z*s,depth=z*f-x*s,vertical=y*cos(tilt)-depth*v
   const visible=depth*cos(tilt)+y*v
   if(visible<=0)return
   const longitude=a+Math.atan2(x,z),latitude=Math.asin(y)
   c.save()
   c.translate(60*horiz,-60*vertical)
   c.globalAlpha*=smooth(visible/.22)
   c.transform(cos(longitude),-sin(longitude)*v,
    sin(latitude)*sin(longitude),cos(latitude)*cos(tilt)+sin(latitude)*cos(longitude)*v,0,0)
   fn();c.restore()
  }
  patch(-.55,.62,()=>bolt(60/62,pen))
  for(const d of [-1,1]){
   patch(d*.29*1.22,1.22*(.31+.05*shock-.06*sq-.045*rage+.03*sad),()=>{
    c.scale(d*1.15,1.14);c.rotate(-.77*rage+.74*sad)
    path('M-5.6 .5 Q0 -4.45 5.6 .5 Q7 1.7 5.4 2.55 Q0 1.85 -5.4 2.55 Q-7 1.7 -5.6 .5Z',pen,null)
   })
   patch(d*.29*1.22,.04*1.22,()=>{
    c.scale(1.08*d,1.03)
    const rx=8.05*(1+.14*shock),ry=9.52*(1+.14*shock)
    const lid=-ry+5.1*sq+3.3*rage-1.1*sad,base=ry*.95-3.3*sq
    const rise=-6*rage+4.8*sad
    const top='M'+(-rx)+' '+(lid-rise)+'L'+rx+' '+(lid+rise)
    if(close<.76){
     c.save();c.globalAlpha*=1-smooth((close-.4)/.36)
     c.beginPath();c.ellipse(0,0,rx,ry,0,0,2*pi);c.clip()
     const grad=c.createLinearGradient(0,-4,0,8)
     grad.addColorStop(0,'#376fc0');grad.addColorStop(.62,'#75d3ff');grad.addColorStop(1,'#cbf5ff')
     oval(0,0,rx-.65,ry-.65,grad,pen,2.2)
     const px=2.9*d*look[0],py=-2.2*look[1]
     oval(px,py,3.38*(1-.45*shock-.2*rage)+.88*sad,3.55*(1-.45*shock-.2*rage)+.88*sad,'#121025')
     at(px+2.78,py-2.62,0,()=>bolt(.15,'white'))
     oval(px-2.65,py+3.9,1.03,1.03,'#f0fcff')
     path(top+'V-20H-14V-20Z','#3c3a53',null)
     path('M-10 '+base+'Q0 '+(base-31*smile)+' 10 '+base+'V18H-10Z','#3c3a53',null)
     c.restore()
     line(top,2.55,pen);line('M'+(rx-1)+' '+(lid+rise)+'l2.4 -2.45',1.5,pen)
     if(smile<.2)line('M0 '+base+'h6.7',.94,pen)
    }
    if(close>.4){c.save();c.globalAlpha*=smooth((close-.4)/.36);line('M-8 -3.8Q0 6 8 -3.8',2.65,pen);c.restore()}
   })
  }
  patch(0,-.313,()=>{
   const ex=clamp(rage*.8+talk*.7),w=3.12+2.82*ex
   line('M'+(-w)+' 0Q0 '+(.48+4*smile-3*sad)+' '+w+' 0',2.16+5.76*ex,pen)
   if(ex>.15)line('M-3.6 1Q0 1.65 3.6 1',2.9*ex,'#1e1a31')
  })
 }
 function head(){
  const cx=s*4,cy=neck-(slim?65:75)*short+12*up
  c.save();if(slim)c.scale(.55,1)
  path('M-16 '+(cy+12)+'V'+neck+'Q0 '+(neck+9)+' 16 '+neck+'V'+(cy+12),skin)
  path('M-15 '+(cy+25)+'V'+neck+'L16 '+(neck-10)+'V'+(cy+20),shade,null)
  c.restore()
  at(cx,cy,act?.head||0,()=>{
   if(slim)c.scale(5/6,5/6)
   if(black){
    oval(0,0,60,60,'#3c3a53',ink,2)
    c.save();c.clip()
    path('M-65 -39 Q-41 27 34 54L34 75H-72Z','#131222',null)
    line('M-54 -21 Q-34 -67 15 -56',1.55,'#686783')
    faceK();c.restore()
    return
   }
   let curl=()=>at(-s*11,-58+32*Math.max(0,up)**3,-s*.4,()=>{
    c.scale(f<0?-1:1,1)
    path('M-2 3C-13 -14 8 -23 11 -11Q13 -4 5 -5Q2 -6 5 -10C7 -16 -6 -12 2 1Z',ink,ink,1)
   })
   if(up<.23)curl()
   oval(0,0,60,60,skin,ink,2)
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
 if(slim)oval(0,hip+15*short,26-12*side,19*short,deep,ink,1.35)
 leg(-near);leg(near)
 if(slim&&side<.9)at(0,hip,0,()=>{
   c.globalAlpha=smooth((.9-side)/.3);c.scale(1-.45*side,short)
   path('M-13 1H13L9 23L0 32L-9 23Z',deep,null)
   line('M-6 32L0 28L6 32',1.25)
 })
 if(act)arm(-1);else{arm(-near);arm(near)}
 shirt()
 if(act)arm(1);else if(side>0){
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
