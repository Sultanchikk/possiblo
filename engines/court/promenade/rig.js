// Court • shared 2D skeleton. x right, y down. Origin between the hips.
// yaw in [-1,1], 0 front. The leg and opposite arm advance together.
function stepFoot(phase,d,yaw){
 const t=((phase/(2*Math.PI)+(d<0?.5:0))%1+1)%1
 const f=Math.max(0,(t-.5)*2), lift=Math.sin(Math.PI*f)
 // Linear travel cancels root motion exactly throughout stance.
 const z=1-4*t+4*f*f*(3-2*f), u=Math.abs(yaw)
 return {x:d*(13-10*u)+yaw*39*z,y:122+z*14*(1-u)-lift*17,lift,z}
}
function CourtRig(c){
const {sin,cos,PI,abs,max,min}=Math,K='#100b12',W='#fff9ec',rim='#ffc993'
const clamp=x=>max(0,min(1,x)),mix=(a,b,t)=>a+(b-a)*t
function at(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function oval(x,y,a,b,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fill()}
function path(col,w,x,y,...pts){c.beginPath();c.moveTo(x,y);for(let a of pts){if(a.length===2)c.lineTo(...a);else if(a.length===4)c.quadraticCurveTo(...a);else c.bezierCurveTo(...a)}if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}}
function segment(a,b,d,width,color,outline,light){
 const draw=(w,col,x)=>path(col,w,a[0]+x,a[1],[b[0]+x,b[1]],[d[0]+x,d[1]])
 if(light)draw(width+outline+1,rim,2.1)
 if(outline)draw(width+outline,K,0)
 draw(width,color,0)
}
function head(tom,yaw,mood,blink,talk,pitch){
 const u=abs(yaw),s=yaw<0?-1:1
 at(0,0,pitch*s,s,1)
 oval(2,-1.7,35.5,35.5,rim);oval(0,0,35,35,K)
 if(tom){
 for(const d of [-1,1]){
 at(0,0,0,d,1)
 if(d>0)c.globalAlpha*=clamp(1-u*3.4);let edge=31+d*u*10
 path('#aa9e97',0,edge,-19,[edge-3,-8],[edge-7,-9,edge-10,-2],[min(34,edge+2),1],[35,-10,29,-22])
 end()}
 let k=u*9
 path(rim,0,-32,-20,[-28,-46,26,-48,34,-22],[37+k,-12],[20,-17])
 path('#6b5541',0,-34,-18,[-31,-45,20,-47,33,-22],[34+k,-11],[14,-12,-27,-12,-34,-18])
 path('#897461',2.5,-22,-32,[-19,-25,18,-24,21,-30+u*6])
 path('#513e31',3,-33,-18,[-19,-12,19,-12,32+k,-12])
 }
 c.beginPath();c.arc(0,0,34.8,0,PI*2);c.clip()
 const side=clamp((u-.52)/.36),turn=sin(u*PI*.5),cx=26.1*turn,fy=(tom?5:0)+(mood===1?2:0)-turn*(tom?5:3)
 for(let d of [-1,1]){
 let ex=d<0?mix(-10.5,20.7,turn):10.5+23*turn
 let sq=d<0?1-.09*u:(1-.52*turn)*(1-side)
 if(sq<.04)continue
 at(ex,fy+d*u,0,sq,1)
 if(tom||mood===5||mood===1){let slope=mood===5?2.3:mood===1?-.8:1.1;path(W,2.8,-5,-11-d*slope,[5,-11+d*slope])}
 if(blink)path(W,2.65,-4,0,[4,0])
 else if(mood===2){path(W,3.2,-4.8,1,[0,-6,4.6,1])}
 else if(mood===1)oval(0,0,3.4,3.7,W)
 else if(mood>=3){oval(0,0,5,5.8,W);oval(.3,0,2.45,3.25,K)}
 else{oval(0,.7,4.5,3.4,W);path(W,3,-6,-1.9,[6,-1.9])}
 end()}
 at(cx,fy+(tom?14:16),-.18*turn,1-.39*turn,1-.14*turn)
 if(mood===4) {oval(0,0,5,5.4,W);oval(0,0,2.6,2.9,K)}
 else if(mood===5)path(W,2.6,-7,1,[-2,-4,1,5,7,1])
 else {let w=[9,6,6,7][mood],h=[6,1.6,5,8][mood]
 path(W,2.85,-w,0,[0,h,w,-.8])
 if(talk>0)path(W,0,-w,0,[0,h,w,-.8],[0,h+talk*12,-w,0])}
 end();end()
}
function palm(x,y,angle,spread,size){
 at(x,y,angle,size)
 oval(0,3,7.9,8,K)
 for(let j=0;j<4;j++){let u=j-1.5
 path(K,3.8,u*3.5,4,[u*(3.6+spread),8],[u*(3.6+spread*1.5),10+spread*(8-abs(u)*2)])}
 path(K,4.3,-5,1,[-9-spread*2,6],[-8-spread*5,9]);end()
}
function actor({id=0,x,y,scale=1,yaw=0,phase=0,pose=0,mood=-1,blink=false,talk=0,light=true,tint=null,pitch=0}){
 const tom=id===1,shirt=tint||(tom?'#795538':'#d94539'),pants=tom?'#62606b':'#34364b'
 const u=abs(yaw),dir=yaw<0?-1:1,walk=pose===1,sit=pose===2,kick=pose===3,up=pose===4,pass=pose===5
 const cycle=(phase/(2*PI)%1+1)%1, stride=walk?(cycle<.5?1-4*cycle:-1+4*(cycle-.5)):0, sway=walk?sin(phase)*3.4:0,bob=walk?4*cos(phase*2):0
 const lean=(sit?14:kick?-10:pass?8:tom?6:0)*yaw+sway
 const sy=-115+bob,shoulder=23-18*u*u
 at(x,y,0,scale);c.lineCap=c.lineJoin='round'
 function leg(d){
 const step=stepFoot(phase,d,yaw),z=walk?step.z:0,fly=walk?step.lift:0
 let hip=[d*(10-6*u),bob],foot=walk?[step.x,step.y]:[d*(13-6*u),122]
 let knee=[(hip[0]+foot[0])/2+yaw*(3+19*fly+3*(1-abs(z))),58+bob*.5-6*z*(1-u)-fly*15]
 if(sit){knee=[dir*61+d*4,5+d*5];foot=[dir*59+d*10,58+d*3]}
 if(kick&&d===1){knee=[dir*53,-32];foot=[dir*72,25]}
 if(kick&&d===-1)foot=[-dir*17,122]
 if(!walk&&!sit&&!kick){foot[0]+=yaw*d*(tom?20:6);knee[0]+=yaw*d*(tom?9:4)}
 let w=(tom?16:14.5)+z*(1-u)*2
 at(...foot,walk?fly*.21*dir:sit?.18*dir:0,dir,1)
 let toe=d*dir*4*(1-u)+u*21
 path(K,15,0,7,[toe,7])
 path('#372734',1.8,-4,12,[toe+4,12]);end()
 segment(hip,knee,foot,w,d===-1?(tom?'#524e58':'#2a293e'):pants,2.5,light&&d>0)
 }
 function arm(d){
 // At the forward extreme the upper arm occludes the chest seam.
 let z=-d*cos(phase),near=u*(-d*dir)+z*(1-u)
 let a=[lean+d*shoulder-z*4*(1-u)*d,sy+2+near*2]
 let el=[a[0]+d*4+yaw*(z*26-2),a[1]+62-abs(z)*10],hand=[el[0]+yaw*(z*22+9),el[1]+51]
 let angle=0,spread=0;hand[1]+=12*(1-u);hand[0]+=d*5*(1-u)
 if(walk){el[0]+=d*5*(1-u);hand[0]-=d*(1-u)*(3+z*10);hand[1]-=max(0,z)*(1-u)*32+u*(6+7*z);angle=-yaw*z*.64}
 else if(up){el=[d*57,-149];hand=[d*74,-190];angle=PI;spread=1}
 else if(sit||kick||pass||tom){el=[a[0]+yaw*(sit?0:9),a[1]+61];hand=[el[0]+yaw*(sit?44:36)+d*(1-u)*6+d*u*9,el[1]+(sit?31:pass?10:36)+d*9+24*(1-u)];angle=-yaw*.85;spread=sit||pass||kick?1:0}
 else{el[0]-=yaw*8;hand=[el[0]-yaw*20,el[1]+60];angle=yaw*.35; hand[0]+=d*4*(1-u)}
 if(pose===0)near-=d*.18*(1-u);let w=(tom?16:15)+near*1.8
 return {near,draw(){
 segment(a,el,hand,w,shirt,near>.11?2.6:1.2,light&&near<0)
 at(...hand,angle);path(tom?'#ae875d':'#ed8066',2,-w*.47,-2,[w*.47,-2]);end()
 palm(...hand,angle,spread,1+.13*near)
 }}
 }
 let arms=[arm(-1),arm(1)].sort((a,b)=>a.near-b.near)
 let first=walk&&u<.45?(stride>0?-1:1):dir
 leg(first);leg(-first)
 for(let a of arms)if(a.near<=.11)a.draw()
 let w=24-u*5
 if(!tom)oval(lean-yaw*10,sy-9,26-u*6,24,tint||'#cd3a32')
 function body(col,dx){
 path(col,0,-w+dx,7,[lean-w+dx,sy+8],[lean-w+dx,sy-17,lean+w+dx,sy-17,lean+w+dx,sy+8],[w+dx,7],[-w+dx,7])}
 if(light)body(rim,2.4);body(shirt,0)
 if(tom){
 path(K,0,lean-8,sy-9,[lean+9,sy-9],[lean+9*yaw,sy+18])
 path('#563720',1.6,lean+9*yaw,sy+18,[10*yaw,6])
 for(let i=1;i<=5;i++)oval(lean*(1-i/6)+9*yaw,sy+16+i*16,1.7,1.7,'#e9c9a4')
 }else{
 for(let d of [-1,1])path('#f8e6db',2.4,lean+10*yaw+d*5,sy-6,[lean+10*yaw+d*5,sy+22])
 path('#a62f28',1.6,-w+6,-4,[w-6,-4])
 }
 for(let a of arms)if(a.near>.11)a.draw()
 let hx=lean+5*yaw+sway*.3,hy=sy-52+sin(phase*2)*Number(walk)
 path(K,tom?16:14,lean,sy-2,[hx,hy+22])
 at(hx,hy,0,tom?1:.91);head(tom,yaw,mood<0?(tom?2:0):mood,blink,talk,pitch+(walk?.03*sin(phase):0));end()
 end()
}
actor.head=head;return actor
}
