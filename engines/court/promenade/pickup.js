// 24 fps. Coordinates in half-resolution pixels. The ball owns both grip anchors.
function pickupPose(f){
 const ease=(a,b)=>{let u=Math.min(1,Math.max(0,(f-a)/(b-a)));return u*u*(3-2*u)}
 const bend=ease(31,86)-ease(129,177),reach=ease(43,84),lift=ease(115,177),close=ease(90,108)
 const hip=[247-30*bend,198+56*bend],angle=.035+1.04*bend
 const S=[hip[0]+98*Math.sin(angle),hip[1]-98*Math.cos(angle)]
 const ball=[353-25*lift-7*ease(115,138),289-157*lift-8*(ease(126,166)-ease(166,186))+1.2*lift*Math.sin(f*.13)]
 // Rotate the grip and seams together, with a small settling motion.
 const roll=-.32*ease(116,161)+.12*ease(161,183)-.04*ease(183,196)
 const C=Math.cos(roll),D=Math.sin(roll)
 const hands=[1,-1].map(d=>{
 const touch=ease(d===1?75:78,d===1?91:94)
 const a=[S[0]+d*9,S[1]-d*4]
 const gap=(1-touch)*19
 const target=[ball[0]+d*(29+gap)*C+2*D,ball[1]+d*29*D-2*C-(1-touch)*32]
 const h=[(a[0]+15+22*reach)*(1-reach)+target[0]*reach,(a[1]+106-21*reach)*(1-reach)+target[1]*reach]
 h[1]-=(d===1?20:5)*(ease(46,62)-ease(69,82))
 const dx=h[0]-a[0],dy=h[1]-a[1],r=Math.hypot(dx,dy),k=Math.sqrt(Math.max(0,57*57-r*r/4))
 const e=[a[0]+dx*.5-dy*k/r,a[1]+dy*.5+dx*k/r]
 // Lead with the index finger. The thumb settles last.
 const digits=[0,1,2,3,4].map(j=>{
 const start=(d===1?90:93)+j*1.5
 const curl=ease(start,start+9)+.8*(1-reach)
 const row=j*4.05-5.3
 const tip=j===4?[9+curl*3,-16+curl*5]:[10+[3,5,4,1][j]+3*curl,row*(1.7-.47*curl)+4*curl]
 return {curl,tip,row}
 })
 return {d,a,h,e,r,touch,digits}
 })
 return {roll,hip,angle,S,ball,hands,bend,close,lift,reach,ease}
}
function Pickup(canvas,make){
 const c=canvas.getContext('2d'),rig=CourtRig(c),bg=make(1280,720),sky=Promenade(bg,make,true)
 const {PI,cos,sin}=Math,ink='#140f1b',rim='#ffcb88'
 const save=(x,y,a=0,s=1,b=s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,b)},pop=()=>c.restore()
 function paint(k,w){if(w){c.lineWidth=w;c.strokeStyle=k;c.stroke()}else{c.fillStyle=k;c.fill()}}
 function dot(x,y,r,h,k,w){c.beginPath();c.ellipse(x,y,r,h,0,0,PI*2);paint(k,w)}
 function path(k,w,x,y,...p){c.beginPath();c.moveTo(x,y);for(let v of p)v.length===2?c.lineTo(...v):v.length===4?c.quadraticCurveTo(...v):c.bezierCurveTo(...v);paint(k,w)}
 function gradient(x,y,a,b,...cols){let g=c.createLinearGradient(x,y,a,b);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
 function limb(a,e,h,k,w,far){
 if(!far)path(rim,w+3,a[0]+1,a[1]-1,[e[0]+1,e[1]-1],[h[0]+1,h[1]-1])
 path(ink,w+2,...a,e,h);path(k,w,...a,e,h)
 path('#411a342f',w*.24,a[0]-w*.3,a[1],[e[0]-w*.3,e[1]],[h[0]-w*.3,h[1]])
 }
 function ball(x,y,roll){
 save(x,y,-.22+roll)
 const g=c.createRadialGradient(13,-17,2,0,0,32)
 ;['#ffbb5e','#f98137','#db4a24','#932533'].forEach((v,i)=>g.addColorStop(i/3,v))
 dot(0,0,30,30,g);dot(0,0,30,30,'#582432',1)
 c.beginPath();c.arc(0,0,30,0,PI*2);c.clip()
 for(let i=-14;i<15;i++)for(let j=-14;j<15;j++)dot(2*j+i%2,i*2,.29,.29,'#52142742')
 for(let d of [-1,1])path('#572033',1.26,26*d,-23,[9*d,-8,11*d,12,25*d,22])
 path('#572033',1.45,-32,-5,[0,6,32,-3]);path('#572033',1.45,-5,-31,[9,0,0,31])
 path('#ffda86',1.4,2,-29,[23,-27,28,-7]);pop()
 }
 function fingers(hand,q){
 const {d,h,touch,digits}=hand
 save(...h,q.roll+(1-q.reach)*(-d*1.28),-d,1)
 const tone=d===1?'#261624':'#130f1b'
 // Cast short shadows only on the visible surface of the ball.
 if(touch>0){
 c.save()
 const dx=h[0]-q.ball[0],dy=h[1]-q.ball[1],C=Math.cos(q.roll),D=Math.sin(q.roll)
 c.beginPath();c.arc(d*(dx*C+dy*D),dx*D-dy*C,30,0,2*PI);c.clip()
 c.globalAlpha=.34*touch
 for(const {tip,row} of digits.slice(0,4))path('#491125',4.7,2,row+1,[tip[0]*.65,row+2],[tip[0]-.5,tip[1]+1.5])
 dot(1,1,9,10,'#491125');c.restore()
 }
 dot(1,0,7.4,9,tone)
 for(let j=0;j<4;j++){
 const {row,curl:fold,tip:[tip,yy]}=digits[j]
 path('#110d17',3.7,3,row*.85,[tip*.64,row*1.16+fold*1.3],[tip,yy])
 path(d===1?'#30202a':'#211622',2.55,3,row*.85,[tip*.64,row*1.16+fold*1.3],[tip,yy])
 path('#f7a87e77',.46,6,row-.8,[tip*.67,row*1.16+fold*1.3-1],[tip,yy-1])
 }
 const fold=digits[4].curl
 path(tone,4.5,-1,-4,[3,-12],digits[4].tip)
 path('#ebaa8277',.68,-2,-6,[3,-14],[9+fold*3,-18+fold*5])
 pop()
 }
 return f=>{
 const q=pickupPose(f),{hip,angle,S,ball:B,hands,bend,close,lift,ease}=q
 const t=f/24,look=ease(12,36),wide=ease(48,81)-ease(127,167),portrait=ease(176,211)
 const z=1.01+2.27*wide+.59*portrait,cx=315+38*wide-22*portrait,cy=180+(B[1]-179)*Math.sqrt(wide)-66*portrait
 c.lineCap=c.lineJoin='round';sky(t,270)
 c.save();c.translate(640,360);c.scale(2*z,2*z);c.translate(-cx,-cy)
 c.filter='blur('+(2+5*wide+2*portrait)+'px)';c.drawImage(bg,-4,-4,648,366);c.filter='none'
 c.fillStyle=gradient(0,262,0,360,'#78637a','#565478','#353956');c.fillRect(-10,262,660,110)
 path('#ffcd9b',1,0,263,[650,263])
 for(let i=0;i<15;i++)path('#f4b78016',.45,50*i,262,[60*i-104,370])
 for(let i=0;i<500;i++)dot((i*67.9)%640,265+(i*41.6)%95,1+(i%3),.18,'#ffe9c71c')
 dot(334,310,186,42,'#de836525','#ffd8a599',2)
 path('#ffdda580',2,410,263,[556,367])
 dot(204,318,88,5,'#28183466')
 for(let d of [-1,1]){
 let foot=[244+18*d,310+(d<0?2:-2)]
 let dx=foot[0]-hip[0]-5*d,dy=foot[1]-4-hip[1],dist=Math.hypot(dx,dy),bendK=Math.sqrt(Math.max(0,55*55-dist*dist*.25))
 let knee=[hip[0]+5*d+dx*.5+dy*bendK/dist,hip[1]+dy*.5-dx*bendK/dist]
 dot(foot[0]+7,foot[1]+7,23,3,'#170f24a6')
 path(ink,14,...foot,[foot[0]+16,foot[1]])
 path('#b29aaa',1.3,foot[0]-4,foot[1]+6,[foot[0]+19,foot[1]+6])
 limb([hip[0]+5*d,hip[1]],knee,[foot[0],foot[1]-4],d===1?'#292239':'#413958',12.5,d===1)
 }
 function arm(v){
 let {a,e,h,d}=v,ang=Math.atan2(h[1]-e[1],h[0]-e[0])
 let cuff=[h[0]-9*cos(ang),h[1]-9*sin(ang)]
 path(ink,11,...cuff,h)
 limb(a,e,cuff,d===1?'#a02b38':'#e64537',13.8,d===1)
 save(...cuff,ang);path('#8d2031',4,2,-6,[2,6]);path('#ff9566',1,4,-6,[4,6]);pop()
 }
 arm(hands[0])
 save(...hip,angle,.84,1)
 dot(-10,-108,21,21,'#ac2933')
 path(gradient(-21,0,22,0,'#a62439','#e64039','#f45938'),0,-22,6,[-20,-91],[-19,-119,17,-117,20,-97],[23,6],[-22,6])
 path(rim,1.7,19,-96,[23,5]);path('#a92534',2,-20,1,[20,1])
 path('#ab2435',1.6,-10,-12,[-10,-31],[11,-42],[17,-13],[-10,-12])
 for(let i of [8,13])path('#ffdfc8',1.9,i,-97,[i-15*bend,-74+4*bend])
 pop()
 const head=[S[0]+4+27*bend,S[1]-45+17*bend]
 path(ink,13,...S,head)
 save(...head,0,.79)
 rig.head(false,.46+.54*look-.54*ease(177,204),f<33?0:f<159?1:2,[19,77,152,199].some(v=>Math.abs(f-v)<=1),0,.12+.67*look-.47*lift-.3*portrait)
 pop()
 dot(B[0]-7-lift*24,318,32+lift*15,3.9,'rgba(24,12,33,'+(.64-.48*lift)+')')
 ball(...B,q.roll);fingers(hands[0],q);arm(hands[1]);fingers(hands[1],q)
 c.restore()
 let vign=c.createRadialGradient(650,337,252,650,337,748);vign.addColorStop(0,'#32112b00');vign.addColorStop(1,'#240d3559');c.fillStyle=vign;c.fillRect(0,0,1280,720)
 c.fillStyle='#120e18';for(let y of [0,693])c.fillRect(0,y,1280,27)
 return q
 }
}
