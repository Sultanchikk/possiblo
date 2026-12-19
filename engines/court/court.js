// Pure Canvas 2D · 302 frames · no image assets
function Court(canvas,make){
let c=canvas.getContext('2d'),f=0,stamp=0,report=[]
const {sin,cos,PI,hypot,min,max,atan2,sqrt,acos}=Math, ink='#100c15',warm='#ffd297',cream='#fff7e8'
let seed=41
const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const sat=x=>min(1,max(0,x)),smooth=x=>(x=sat(x),x*x*(3-2*x)),ease=(a,b)=>smooth((f-a)/(b-a))
function place(x,y,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
const pop=()=>c.restore()
function paint(col,edge,w=1){if(col){c.fillStyle=col;c.fill()}if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke()}}
function oval(x,y,a,b,col,edge,w=1){c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);paint(col,edge,w)}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function curve(p,col,edge,w=1){c.beginPath();c.moveTo(...p[0]);for(const a of p.slice(1))a.length===2?c.lineTo(...a):a.length===4?c.quadraticCurveTo(...a):c.bezierCurveTo(...a);paint(col,edge,w)}
const line=(p,w,col)=>curve(p,null,col,w)
function grad(g,...cols){cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
const sky=(a,b,...colors)=>grad(c.createLinearGradient(0,a,0,b),...colors)
function glow(x,y,r,color){oval(x,y,r,r,grad(c.createRadialGradient(x,y,0,x,y,r),color,'#ffe9aa00'))}
function tree(x,y,s,h){place(x,y,s)
curve([[-8,-2],[7,0],[-202,16],[-276,14]],'#47354b38');oval(0,0,82,4,'#4e3b492e')
curve([[-5,0],[-3,-h],[3,-h],[7,0]],'#634442');line([[4,-2],[3,-h]],1.8,'#976752')
line([[-77,-h-20],[0,-h+38],[85,-h-29]],3,'#563843')
place(0,-h-53)
let blobs=[[-72,-19,82,63],[-33,16,78,65],[49,5,95,65],[5,-37,98,75],[93,-16,52,51]]
for(let [dy,col] of [[13,'#374739'],[0,'#657d43']])for(let [a,b,r,k] of blobs)oval(a,b+dy,r,k,col)
for(let t of [[-56,-57,38,31],[41,-54,68,49],[85,-38,52,40],[-2,-17,41,33]])oval(...t,'#caba59')
pop();pop()}
function bench(x,y,s){place(x,y,s)
oval(0,1,92,3,'#37203940')
for(let i of [-61,61]){box(i-3,-59,6,61,'#423844');box(i+1,-58,2,57,'#68555b')}
for(let yy of [-55,-40,-21]){box(-76,yy,152,8,'#985d47');box(-76,yy,152,2,'#cb8759');for(let i of [-61,61])oval(i,yy+4,1.5,1.5,'#514235')}
box(140,-56,39,57,'#41434b');box(142,-54,4,54,'#585257');box(137,-59,45,4,'#332e3b');pop()}
function hoop(x,y,s,h){place(x,y,s)
box(-153, -38,17,h+38,'#2e293d');box(-151,-38,5,h+38,'#39364b')
line([[-146,21],[-90,-29]],4,'#2b2837');box(-150,-31,142,9,'#312c40')
curve([[-34,-74],[6,-47],[6,19],[-34,6]],'#ece3da','#e4d6c7',2)
curve([[-34,-74],[-29,-72],[-29,7],[-34,6]],'#c6b3b0')
line([[-17,2],[-17,-31],[-4,-24],[-4,5],[-17,2]],1.6,'#a65039')
line([[-11,1],[2,1]],4,'#3c3443')
for(let i=0;i<8;i++){
let a=i/7*35+2,b=i/7*20+10
line([[a,2],[b+4*sin(i*2),19],[b,34]],1.05,'#f9ecd7')
}
for(let j=0;j<6;j++)line([[3+j*5,2],[13+j*3,17],[10+j*3,34]],.84,'#fffeed')
line([[0,1],[38,1]],3,'#bc5034');pop()}
function park(k){
seed=12
const close=k===1||k===4,wide=k===0,Y=wide?397:k===4?512:close?493:407,F=wide?439:k===4?544:close?546:491,top=wide?294:close?165:278
box(-20,-20,1320,770,sky(20,352,'#8c4077','#db898c','#ffc18c','#efac81'))
for(let i=0;i<15;i++)oval(rng()*1290,50+rng()*170,70+rng()*190,5+rng()*23,'#fff4df09')
glow(855,224,290,'#ffefc8ef');oval(856,226,20,20,'#fff5d3')
for(let j=0;j<22;j++){let a=rng()*1260,b=184+rng()*114;if(a>745&&a<887)continue;box(a,b,29+rng()*45,150,'#85567477');box(a+6,b+8,5,6,'#ffc89988')}
for(let j=-2;j<23;j++){let x=j*64,y=(close?235:286)+rng()*38,r=45+rng()*30;oval(x,y,r,r,'#896677');oval(x+20,y-23,r*.57,r*.52,'#b27c70');oval(x-9,y+7,r,r,'#866676')}
box(0,close?265:316,1280,Y,'#866676');glow(859,253,142,'#fff0ce8c')
box(-4,Y,1290,F-Y+4,sky(Y,F,'#9b9855','#82844c'))
for(let i=0;i<35;i++)oval(rng()*1280,Y+rng()*(F-Y),18+rng()*76,1+rng()*2,'#55364613')
for(let x of wide?[242,1155]:[140]){
 oval(x,F-12,wide?44:80,wide?19:34,'#424837')
 oval(x+3,F-17,wide?42:78,wide?17:33,'#697745')
 oval(x+9,F-23,wide?28:48,wide?10:22,'#afa557')
}
if(wide){tree(233,431,.97,146);tree(573,423,.96,228);tree(1172,432,1,168)}
else if(k===4)tree(92,512,2.15,300)
else{tree(98,F-32,1.64,196);tree(close?538:596,F-32,close?1.85:1.32,close?201:127)}
box(-4,F,1300,300,'#675e74')
const bottom=wide?553:805, left=wide?303:close?-542:263,right=wide?1064:1450
const court=sky(F,bottom,'#568681','#437175')
curve([[left,F+4],[right,F+4],[1780,bottom],[-125,bottom]],court,'#d3d4b9',1.6)
box(0,F+12,1280,500,court)
if(wide){curve([[0,F],[303,F],[0,537]],'#645972');curve([[1064,F],[1280,F],[1280,495]],'#645972');box(0,553,1280,180,'#65596c');box(0,587,1280,38,'#858448');box(0,624,1280,100,'#bd9179')}
if(k!==4){
const X=wide?624:close?605:818, y=wide?462:close?603:560,b=wide?491:close?824:667
oval(X,(b+y)/2,wide?123:269,(b-y)*.32,null,'#e8dfc9',wide?1.6:3)
curve([[wide?60:350,F+23],[X+422,F-4,X+436,b+68,wide?-55:-400,b+40]],null,'#d4dbc8',wide?1.6:2.7)
curve([[wide?289:close?-215:225,y],[X,y],[X+(wide?4:94),b],[wide?187:-18,b]],'#ac5142','#f8e1cc',wide?2:4)
}
if(wide)line([[0,537],[303,F+4],[1064,F+4],[1280,495]],1.2,'#e3e3cc')
if(k===4)box(0,577,1280,143,court)
curve([[0,F],[wide?300:452,F],[0,F+(wide?70:160)]],'#211d412a')
curve([[1280,F],[1180,F],[wide?858:301,720],[1280,720]],'#211d411b')
curve([[860,F],[905,F],[770,720],[510,720]],'#ffd2930c')
for(let x of wide?[157,1116]:[1115]){
 let y=wide?260:102
 line([[x,F-7],[x,y]],wide?4:7,'#41313e')
 box(x-7,y-16,14,20,'#453444');box(x-5,y-14,10,15,'#ffe6ad');glow(x,y-6,36,'#ffca775f')
}
glow(855,227,282,'#ffe4a14c')
const step=wide?110:close?253:162
place(0,0);c.beginPath();c.rect(0,top,1280,F-top);c.clip()
for(let x=-460;x<1800;x+=close?53:wide?15:26)for(let dir of [-1,1])line([[x,top],[x+(F-top)*dir*.82,F]],.7,'#fde3da20')
pop()
for(let x=wide?299:close?0:260;x<1320;x+=step){line([[x,top-2],[x,F]],wide?3:5,'#433945ba');line([[x+2,top],[x+2,F]],1,'#c4a39665')}
for(let y of [top,F])line([[0,y],[1280,y]],3,'#403744aa')
if(!close){for(let x of wide?[82,159,264]:[10,115,202])line([[x,top-(300-x)*.23],[x,F+(300-x)*.18]],wide?4:6,'#403747cf')
line([[0,top-69],[wide?300:260,top]],2,'#312b3b')}
for(let x=wide?299:close?0:260;x<1320;x+=step)line([[x,F],[x+(x-855)*.49,F+(wide?27:68)]],wide?2:4,'#25204325')
if(wide){bench(797,438,.5);hoop(331,273,.9,224)}
else if(k===1)bench(1012,545,1.13)
else if(k===4)bench(719,544,2.06)
else{bench(986,495,.87);hoop(315,231,1.64,228)}
}
const cache={}
function layer(k){if(!cache[k]){
 const save=c,s=make(1280,720);c=s.getContext('2d');c.lineJoin=c.lineCap='round';park(k);c=save;cache[k]=s
 if(k===3||k===1||k===4){const b=make(1280,720),g=b.getContext('2d');g.filter=k===3?'blur(10px)':'blur(1.8px)';g.drawImage(s,0,0);cache[k]=b}
}c.drawImage(cache[k],0,0)}
function head(x,y,r,profile,style,emotion,d,tilt=0){
 const band=style==='band',sam=style==='cap',red=style==='red',close=band&&f>=205
 place(x,y,r/20,tilt)
 oval(2.25*d,-.55,20.55,20.55,'#ffc681')
 oval(0,0,20,20,'#0c090f')
 if(band){
 if(!close){curve([[-17,-11],[-25,-8],[-30,-1],[-24,-3],[-18,-9]],cream);line([[-17,-10],[-22,-3]],2.1,'#d9d4df')}
 curve([[-19.5,-5.4],[-17,-11],[-4,-14.2,14,-13.4],[17.8,-8.8],[2,-10.5,-19.5,-5.4]],'#c1bdc4')
 curve([[-19.1,-6.5],[-16.9,-10.9],[-2,-14,13.8,-13.3],[17,-9.7],[2,-11.6,-19.1,-6.5]],'#fdfbf6')
 }
 if(sam){
 curve([[-21,-1],[-21,-27,17,-29,21,-1],[0,-2,-21,-1]],'#dabe86','#9b7953',.45)
 line([[-11,-2],[-10,-14,-4,-20]],.5,'#ae905e')
 line([[-19,-3],[-7,-2], [0,-2]],1.4,'#856742')
 line([[-18,-3.3],[-1,-2.5]],.52,'#f6daa0')
 }
 if(style==='hair'){
 curve([[-19,0],[-24,-4],[-18,-6],[-20,-13],[-15,-12],[-14,-21],[-10,-17],[-4,-23],[-4,-19],[2,-21],[6,-25],[8,-19],[16,-20],[15,-15],[21,-11],[19,-9],[26,-3],[17,-2]],ink)
 line([[-8,-16],[-1,-19,3,-18]],1.1,'#42363d')
 }
 const pulse=(a,b,c,d)=>ease(a,b)-ease(c,d)
 const joy=close?1:sam?(.94+.06*sin(f*.32)):red?pulse(56,61,91,96):band?pulse(171,184,202,207):style==='mint'?pulse(30,37,50,58):pulse(158,165,176,183)
 const surprise=red?pulse(145,150,164,170):band?pulse(146,152,159,164):0
 const aim=red?pulse(115,124,142,149):0
 const blink=pulse(...({red:[107,109,110,112],band:[133,135,136,138],hair:[53,55,56,58],mint:[173,175,176,178],cap:[27,29,30,32]}[style]))
 const cx=close?12.1:profile?13.7:0,cy=close?-3.1:sam?.1:-.7+surprise*.8-aim
 const face='#fff9eb'
 for(const side of close?[-1,1]:profile?[0]:[-1,1]){
 let ex=cx+side*(close?4.5:6.05),ey=cy+(close?side*.14:0)
 const w=close&&side===1?1.22:profile?2.14:1.99
 let shut=max(joy,blink)
 if(shut<.85)oval(ex,ey,w*(1+surprise*.2),max(.35,(2.42+surprise*.72-aim*.73)*(1-shut)),face)
 if(shut>.1)line([[ex-w*shut,ey+.75],[ex-w*.8,ey-2.2*joy,ex+.8*w,ey-2.2*joy,ex+w*shut,ey+.73]],close?1.8:1.47,face)
 if(aim>.1)line([[ex-2,ey-3.2],[ex+2,ey-3.2+aim*1.6]],1.03*aim,face)
 }
 const mx=cx+(close?.3:0),my=cy+(close?8.9:9.45)
 if(surprise>.5)oval(mx,my,1.68,2.3,face,face,.4)
 else{
 let w=close?3.43:profile?2.62:4.42
 let open=close?pulse(210,216,222,226)*3.6+pulse(224,228,232,237)*2.75:sam?pulse(248,255,260,266)*2+pulse(268,275,283,291)*2.2:0
 let h=(profile?2.25:1.86)*(1-aim)+joy*1.05-surprise
 place(mx,my,1,close?.07:profile?.15:0)
 line([[-w,0],[0,h*1.78,w,0]],close?1.62:1.37,face)
 if(open>.03)curve([[-w,0],[0,h*1.78,w,0],[w*.35,h+open,-w*.43,h+open,-w,0]],face,face,1.1)
 pop()
 }
 pop()
}
function limb(arr,w,col,dir){
 line(arr.map(([x,y])=>[x+dir*2.03,y-.35]),w+1.6,warm)
 line(arr,w+1.7,ink);line(arr,w,col)
 if(col!==ink)line(arr.map(([x,y])=>[x-dir*w*.26,y+.46]),w*.37,'#200f2038')
}
function hand(x,y,a,closed,point=false){
 place(x,y,point?.92:1,a)
 if(point){
 curve([[-5,-3],[-2,-7,5,-7,8,-3],[10,5,5,7,-3,5],[-6,2,-5,-3]],'#19131e')
 line([[2,-4],[14,-5]],3.4,'#19131e')
 line([[3,-1],[17,-.8]],3.45,'#19131e')
 line([[4,2],[9,3]],3.45,'#19131e')
 line([[3,4],[7,5]],3.1,'#19131e')
 pop();return
 }
 curve([[-5,-3],[-1,-6,5,-6,7,-4],[9,2,6,5,3,6],[-5,5,-5,-3]],'#1b1621',ink,.94)
 for(let j=0;j<4;j++){
 const Y=j*2.65-4
 const L=point?(j<2?14:4):10.3-1.65*Math.abs(j-1)
 const bend=closed*(4-j*.48)
 let kn=point?(j<2?0:.62):closed,tip=L+3-5*kn
 const p=[[3,Y*.79],[L-2*kn,Y*(point?1.06:1.52-.46*closed)],[tip,Y*(point?1.06:1.84-.91*closed)+kn*2.2]]
 line(p,3.72,ink);line(p,2.82,j===0?'#211a25':'#17141d')
 }
 line([[-1,-4],[3,-9],[9,-11+closed]],3.55,ink);pop()
}
function ball(x,y,r,angle=0,sq=1){
 place(x,y,r/16,angle)
 c.scale(1/sq,sq)
 oval(0,0,16,16,grad(c.createRadialGradient(6,-9,2,0,0,21),'#f39644','#d9742c','#a44727'),'#77392a',.7)
 c.clip()
 for(let i of [-1,1])line([[i*13,-16],[i*3,0,i*12,16]],1.45,'#542522')
 line([[0,-16],[2,1,0,16]],1.5,'#542522');line([[-16,0],[0,2,16,0]],1.5,'#542522')
 pop()
}
function actor(x,foot,s,d,style,o={}){
 const red=style==='red',band=style==='band',cloth=red?'#db3540':band?'#73369b':style==='hair'?'#898494':'#3fafa3'
 const short=band?'#462460':style==='hair'?'#242030':'#393852'
 const lean=o.lean||0,bend=o.bend||0,jump=o.jump||0
 curve([[x-14*s,foot],[x+14*s,foot],[x-75*s,foot+11*s],[x-112*s,foot+10*s]],'#24132e37')
 oval(x,foot+2,s*(26-jump*.17),s*4.5,'#271a3354')
 place(x,foot-jump*s,s*d,0,s)
 const close=band&&f>=205,catching=red&&f>=60&&f<119
 const hip=(catching?-94:-90)+bend,shoulder=hip-(catching?81:close?77:69),shX=lean+2
 const nod=close?2.25*sin((f-205)*.38):catching?2.6*(ease(76,81)-ease(81,92)):0
 const headY=shoulder-(close?35:catching?35:35)+.65*sin(f*.12+x)+nod
 const hx=lean+(close?-5:catching?6:2)
 let carried=o.ball
 for(const j of [-1,1]){
 const dx=(o.profile?(red?5:3):8)*j+(j===1?bend*.24:0)
 let knee=[dx+bend*.69+j*1.4,hip/2]
 limb([[dx*.63,hip],knee,[dx,-6]],10,red?j===1?'#394059':'#282635':ink,d)
 curve([[dx-6,-1],[dx-6,-10],[dx+3,-10],[dx+13,-9,dx+12,-1],[dx-6,-1]],red||style==='mint'?ink:'#eeeae5',ink,1.25)
 line([[dx-6,0],[dx+10,0]],1.4,ink)
 }
 if(!red)curve([[-11,hip-5],[11,hip-5],[14,hip+33],[-14,hip+33],[-11,hip-5]],short,ink,1.4)
 if(red)curve([[lean-6,shoulder+22],[lean-25,shoulder+6],[lean-24,shoulder-29,lean-6,shoulder-28],[lean+4,shoulder+8]],'#ba2637',warm,1.25)
 function arm(front){
 let ax=shX+(front?-4:3),ay=shoulder+1
 let tx=shX+1,ty=hip+3
 let a=1.56,grip=0
 if(carried){
 const [bx,by,r]=carried,ang=front?(o.gripAngle??2.94):(o.farAngle??1.72)
 const gap=o.open||0
 const rad=r+gap
 tx=bx+cos(ang)*rad;ty=by+sin(ang)*rad
 a=ang-PI;grip=o.curl??.95
 report.push([f,style,front?'near':'far',+(hypot(tx-bx,ty-by)-r).toFixed(4),gap,+hypot(tx-ax,ty-ay).toFixed(2)])
 }else if(o.pose){
 const p=o.pose[front?0:1];tx=p[0];ty=p[1];a=p[2]??0;grip=p[3]??0
 }else if(!o.profile){ax=lean+(front?12:-12);tx=front?15:-15;ty=hip+17}
 const dx=tx-ax,dy=ty-ay,l=hypot(dx,dy)||1
 const h=sqrt(max(0,(catching?43:close?40:43)**2-l*l*.25))
 const e=[(ax+tx)*.5-dy/l*h,(ay+ty)*.5+dx/l*h]
 if(close){e[0]=front?1:10;e[1]=front?-119+nod*.4:-111}
 if(!o.pose&&!carried){e[0]=(ax+tx)*.5;e[1]=(ay+ty)*.5}
 if(close){if(!front)line([[ax+2,ay],e,[tx+2,ty]],13.5,warm);line([[ax,ay],e,[tx,ty]],12.5,ink)}else limb([[ax,ay],e,[tx,ty]],red?10:close?11.4:9,red?(front?'#df4044':'#b32436'):ink,d)
 if(!red&&!band&&style!=='hair')line([[ax,ay],[ax+(e[0]-ax)*.48,ay+(e[1]-ay)*.48]],10,cloth)
 if(red){let q=atan2(ty-e[1],tx-e[0]);place(tx,ty,1,q);box(-8,-5,6,10,'#9d2232');line([[-3,-4],[-3,4]],.8,'#f5685b');pop()}
 if(!close||front)hand(tx,ty,a,grip,o.point)
 }
 arm(false)
 curve([[lean-11,shoulder-1],[lean-10,shoulder-9,lean+9,shoulder-8,lean+13,shoulder],[12,hip+2],[-13,hip+2],[lean-11,shoulder-1]],cloth,'#291729',1)
 if(!close)line([[lean+d*12,shoulder],[d*13,hip+1]],2.45,warm)
 curve([[lean-11,shoulder],[lean-5,shoulder+31],[-6,hip+1],[-13,hip+1]],'#25153333')
 if(red){
 curve([[lean-12,shoulder-1],[lean-20,shoulder-16,lean-7,shoulder-19],[lean+4,shoulder-12],[lean+10,shoulder+2],[lean-12,shoulder-1]],'#b32335',ink,1)
 curve([[-12,hip-3],[12,hip-3],[12,hip+2],[-13,hip+2]],'#b02535')
 curve([[-9,hip-9],[-5,hip-22],[8,hip-21],[11,hip-9]],'#c32b37')
 line([[-9,hip-10],[-5,hip-21]],1,'#962336')
 }else line([[lean-7,shoulder-4],[lean,shoulder+6,lean+8,shoulder-4]],1.7,short)
 if(red)for(let j of [5,10])line([[lean+j,shoulder-3],[lean+j+1,shoulder+11]],1.5,cream)
 line([[lean+1+d*2.5,shoulder-6],[hx+d*2.5,headY+12]],11,warm)
 line([[lean+1,shoulder-1],[hx,headY+12]],11,ink)
 head(hx,headY,close?23:band?20.4:22,!!o.profile,style,o.mood,d,(o.tilt||0)+nod*.028)
 if(carried)ball(...carried,o.spin||0)
 arm(true);pop()
}
function friend(x,y,s){
 place(x,y,s,0,Math.abs(s))
 const a=ease(246,265)-.3*ease(279,293),b=13*sin(f*.41)*ease(252,262)
 limb([[0,-22],[28,-22],[30,-5]],8,'#292638',-1)
 oval(35,-4,10,4,ink)
 limb([[0,-22],[32,-24],[28,-6]],8,'#353444',1)
 oval(33,-3,10,4,ink)
 place(0,-22,1,.39-.23*a+.022*sin(f*.33))
 curve([[-11,4],[-8,-64],[8,-66],[13,4]],'#69713d','#312436',1.2)
 line([[-9,2],[-7,-62]],2,warm)
 line([[1,-62],[2,-69]],7,ink)
 head(1,-84+sin(f*.33),18.5,true,'cap',a>.3?'joy':'',-1,-.11+.16*sin(f*.31))
 for(let i of [-1,1]){let p=[32+i*2,-28-a*9+i*b*.38];limb([[2,-54],[5,-26],p],6,'#8c9051',1);place(...p,.8,-.35+i*b*.018);hand(0,0,0,.48);pop()}
 pop();pop()
}
function path(keys){
 let a=keys[0]
 for(const b of keys.slice(1)){
 if(f<=b[0]){let u=sat((f-a[0])/(b[0]-a[0]));return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u-4*(b[3]||0)*u*(1-u)]}
 a=b}
 return a.slice(1,3)
}
function puff(x,y,start,size){
 let a=(f-start)/11;if(a<0||a>1)return
 place(x,y,size)
 for(let s of [-1,1])for(let j=0;j<5;j++){
 c.globalAlpha=.28*(1-a)**2
 oval(s*(8+(18+j*8)*a),-a*(2+9*Math.abs(sin(j*8))),3+a*(3+j*3),1.3+a*4,'#ffe0ac')
 }pop()
}
function title(k){
 if(f<10)return
 place(55,62)
 c.globalAlpha=ease(10,13)*(k===1?1-ease(96,108):1)
 const label=(x,y,w,h)=>{c.beginPath();c.roundRect(x,y,w,h,7);paint('#110f20ec','#846072',1);box(x+1,y+6,3,h-12,'#84e3e2')}
 if(k<2){label(0,0,319,66);c.font='900 19px sans-serif';c.fillStyle=cream;c.fillText('WHAT IF YOUR MUSCLE',19,26);c.fillText('MEMORY WAS',19,51);c.fillStyle='#80e6e4';c.fillText('10X',177,51);c.fillStyle=cream;c.fillText('BETTER?',222,51)}
 else{label(0,0,208,42);c.font='bold 18px sans-serif';c.fillStyle=cream;c.fillText('TRY  1',68,28);c.fillStyle='#85e7e4';c.fillText('×10',14,28);c.fillText('→  10',139,28)}
 pop()
 if(k===4){place(777,362);c.globalAlpha=ease(244,250);c.beginPath();c.roundRect(0,0,211,42,6);paint('#150f22ed');c.font='bold 19px sans-serif';c.fillStyle=cream;c.fillText('SAM',14,27);c.fillStyle=warm;c.font='bold 14px sans-serif';c.fillText('• BEST FRIEND',70,26);pop()}
}
function draw(frame){
 f=min(301,max(0,Math.floor(frame)));report=[]
 c.lineCap=c.lineJoin='round'
 const k=f<60?0:f<119?1:f<205?2:f<239?3:4
 const z=1+.019*([ease(0,59),ease(60,118),ease(119,204),ease(205,238),ease(239,301)][k])
 place(640*(1-z),360*(1-z),z)
 layer(k)
 if(k===0){
 friend(769,438,-.49)
 actor(252,484,.64,1,'hair')
 actor(430,465,.55,1,'band')
 const b=ease(4,10)-ease(10,16),u=ease(10,17),drop=ease(25,35)
 let carry=f<=17? [36-11*u,-128-98*u,15]:null
 actor(511,460,.55,-1,'mint',{profile:true,lean:5*b,bend:14*b,jump:19*(ease(10,18)-ease(19,27)),ball:carry,gripAngle:2.9-.96*u,pose:[[28-23*drop,-235+152*drop,-1.17+2.6*drop],[20-18*drop,-197+112*drop,-1.24+2.6*drop]]})
 actor(642,474,.55,-1,'red',{profile:true,pose:[[25,-114,0,.59],[17,-120,0,.66]]})
 if(f>17){
 const [x,y]=path([[17,497,325],[36,348,264,74],[46,353,452,17],[59,460,447,47]])
 ball(x,y,8,f*.28);puff(353,460,46,.56)}
 }else if(k===1){
 friend(950,545,-1.04)
 const u=ease(78,88),a=ease(62,73),x=800-6*a,y=686,s=1.92
 const bx=604+49*u+7*sin(PI*ease(76,83)),by=360+56*u+5*sin(PI*ease(76,84))
 const close=ease(74,80)
 actor(x,y,s,-1,'red',{profile:true,lean:14+4*a-7*u,tilt:.14-.1*u,ball:f>=76?[(x-bx)/s,(by-y)/s,15.6]:null,curl:.15+.77*close,gripAngle:2.85,pose:[[37+39*a+8*ease(72,76),-117-48*a,-.4],[34+45*a+18*ease(72,76),-115-39*a,-.64-1.16*ease(72,76)]]})
 puff(342,647,67,1.3);if(f<76){const [px,py]=path([[60,108,438],[67,342,617,54],[76,604,360,83]]);ball(px,py,30,.33*(f-76))}
 }else if(k===2){
 friend(938,495,-.84)
 actor(164,639,1.25,1,'hair')
 actor(618,556,.87,1,'mint')
 const receive=ease(143,157),settle=ease(162,178)
 actor(484,574,.96,1,'band',{profile:true,tilt:-.17*(1-settle),ball:f>=159?[44+8*(1-ease(159,161))-25*settle,-135+6*(1-ease(159,161))+32*settle,14.7]:null,curl:.28+.6*ease(159,163),pose:[[22+10*receive,-98-29*receive,-.38],[16+24*receive,-109-4*receive,-1.32]]})
 const u=ease(125,132),b=ease(119,125)-ease(125,131),fall=ease(143,158),j=36*(ease(125,133)-ease(134,142))
 actor(883,603,1.09,-1,'red',{profile:true,lean:7*b-7*u+10*fall,bend:15*b,jump:j,tilt:-.24*u+.31*fall,
 ball:f<=132?[44-7*u,-134-102*u,14]:null,gripAngle:2.87-.87*u,farAngle:1.5,curl:1-.5*u,mood:f>147&&f<169?'shock':'focus',
 pose:[[35-31*fall,-226+144*fall,-1.19+2.7*fall],[35-28*fall,-221+137*fall,-1+2.4*fall]]})
 puff(570,556,154,.68);if(f>132&&f<159){
 let [px,py]=path([[132,843,310],[154,570,542,139],[160,526,444,19]])
 oval(px,560,18,3,'#30263635');ball(px,py,14.2,-.3*(f-132))}
 puff(883,603,141,.56)
 }else if(k===3){
 let a=ease(207,216),g=ease(222,234)
 actor(658,1285,5.31,1,'band',{profile:true,mood:'joy',lean:-20+3*g,tilt:-.075+.04*g,
 pose:[[23+8*a,-133-6*a+1.6*sin(f*.4),-.48,.17],[28-4*g,-91-6*g,.2]],point:true})
 ball(806,708-32*g,77,.12)
 }else{friend(611,545,-2.05)}
 pop()
 title(k)
 for(let j=0;j<22;j++){
 const xx=(j*191+f*.49)%1300,yy=70+((j*133)%355)-f*.16+sin(j*3+f*.025)*9
 oval(xx,yy,1.05,.85,'#ffe4b348')
 }
 const v=grad(c.createRadialGradient(640,348,210,640,348,780),'#28153800','#2617380d','#150d2e55')
 box(0,0,1280,720,v)
 if(!cache.noise){const n=make(320,180),ctx=n.getContext('2d');seed=345;for(let i=0;i<57600;i++){ctx.fillStyle=rng()>.5?'#fff':'#000';ctx.fillRect(i%320,Math.floor(i/320),1,1)}cache.noise=n}
 c.globalAlpha=.012;c.drawImage(cache.noise,0,0,1280,720);c.globalAlpha=1
 box(0,0,1280,41,'black');box(0,679,1280,41,'black')
 return report
}
return draw
}

