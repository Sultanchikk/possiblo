const {hypot,cos,sin,PI,min,max,sqrt}=Math
const rad=PI/180
export const armLengths=[70,62],legLengths=[99,96],release=6.79
const add=([x,y],[u,v])=>[x+u,y+v]
const mul=([x,y],s)=>[s*x,s*y]
const rot=([x,y],a)=>[x*cos(a)-y*sin(a),y*cos(a)+x*sin(a)]
const smooth=t=>(t=max(0,min(1,t)),t*t*(3-2*t))
const ease=(t,a,b)=>smooth((t-a)/(b-a))
// The pole rotates about the root-to-goal line. Its out-of-plane component
// lets the elbow turn over without changing either bone's actual length.
export function chain(root,goal,[a,b],pole){
 const dx=goal[0]-root[0],dy=goal[1]-root[1],len=hypot(dx,dy)
 const d=max(absDiff(a,b)+.1,min(len,a+b-.6)),u=len?[dx/len,dy/len]:[0,1]
 const p=(a*a-b*b+d*d)/(2*d),r=sqrt(max(0,a*a-p*p))
 const joint=add(add(root,mul(u,p)),mul([-u[1],u[0]],r*cos(pole)))
 return {root,joint,tip:add(root,mul(u,d)),z:r*sin(pole),miss:Math.abs(len-d)}
}
const absDiff=(x,y)=>Math.abs(x-y)
export function reachRig(t){
 const q=ease(t,1.28,1.88),x=679-28*q,y=479,lean=-.04-.085*q,yaw=-29+10*q
 const root=[-38*cos(yaw*rad),-101.8],anchor=[489,378]
 const g=mul(rot([anchor[0]-x,anchor[1]-y],-lean),1/1.08)
 const R=chain(root,add(mul([-54,24],1-q),mul(g,q)),armLengths,PI-.25)
 const L=chain([-root[0],root[1]],[55+13*q,22-7*q],armLengths,PI-.42)
 return {x,y,lean,yaw,R,L,q,anchor}
}
// Time, direction of throwing wrist, reach, pole roll, shaft pitch,
// free wrist x/y relative to shoulder, free elbow roll.
const keys=[
 [5.19,155,40,165,30,-60,30,165],
 [5.38,203,46,158,47,-64,-1,165],
 [5.62,265,95,147,81,-92,-29,174],
 [5.89,318,109,86,102,-110,-43,178],
 [6.22,333,117,25,108,-118,-25,179],
 [6.46,337,123,12,109,-126,-18,176],
 [6.58,320,105,8,110,-105,10,160],
 [6.68,273,106,3,107,-28,64,154],
 [6.75,216,123,2,103,38,84,124],
 [6.79,192,131,3,101,61,79,90],
 [6.9,166,126,9,101,88,56,48],
 [7.1,151,114,18,101,91,56,32],
 [8.55,159,123,21,101,82,66,32],
 [8.91,148,113,36,101,65,80,32],
 [9.39,121,105,49,101,38,100,35]]
function sample(t){
 let i=0
 while(i<keys.length-2&&t>keys[i+1][0])i++
 const a=keys[i],b=keys[i+1],p=keys[max(0,i-1)],n=keys[min(keys.length-1,i+2)]
 const h=b[0]-a[0],u=min(1,max(0,(t-a[0])/h))
 return a.map((v,j)=>{
 const slope=(d,e)=>d*e<=0?0:2*d*e/(d+e)
 const d=(b[j]-v)/h,m=slope((v-p[j])/(a[0]-p[0]||1),d),k=slope(d,(n[j]-b[j])/(n[0]-b[0]||1))
 return v+(b[j]-v)*smooth(u)+h*u*(1-u)*(m*(1-u)-k*u)
 })
}
export function throwRig(t){
 const lift=ease(t,5.19,5.78),load=ease(t,5.78,6.46),whip=ease(t,6.45,6.9),relax=ease(t,8.57,9.39)
 const x=662+18*lift+30*load-62*whip+18*relax,y=472-18*lift+12*load-7*whip-9*relax
 const lean=-.13+.21*lift+.24*load-.78*whip+.26*relax,yaw=-35-34*load+39*whip
 const world=point=>add([x,y],rot(point,lean))
 const local=([a,b])=>rot([a-x,b-y],-lean)
 const shoulder=38*cos(yaw*rad),turn=lift*load*18-16*whip+14*(1-lift)
 const right=[-shoulder+turn,-101.8-8*whip],left=[shoulder-turn,-101.8+6*whip]
 const [,dir,dist,roll,pitch,lx,ly,lp]=sample(t),angle=pitch*rad
 const R=chain(right,add(right,rot([dist,0],dir*rad-lean)),armLengths,roll*rad)
 const target=world(R.tip),axis=[-sin(angle),cos(angle)]
 const support=add(target,mul(axis,42)),off=ease(t,5.32,5.65)
 const L=chain(left,add(mul(local(support),1-off),mul(add(left,rot([lx,ly],-lean)),off)),armLengths,lp*rad)
 const fixed=[[577,615],[781,615]]
 const legs=fixed.map(([a,b],j)=>chain([(2*j-1)*17.6*cos(yaw*rad),4],local([a,b-16]),legLengths,j?.79:.55))
 return {x,y,lean,yaw,angle,target,axis,R,L,legs,fixed,lift,load,whip,off,world,support}
}
export function projectile(t,pose){
 if(t<=release)return pose.target
 const start=throwRig(release)
 return add(start.target,mul(start.axis,3530*(t-release)))
}
