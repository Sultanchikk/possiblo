import {T,V,mesh,grid,group,box,mat,sin,cos,PI,abs,min,max,ease,exp} from './mesh.mjs'
const tau=2*PI
const steel=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying vec3 n;varying vec3 p;void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;varying vec3 p;void main(){vec3 a=normalize(n);float d=dot(a,normalize(vec3(-.79,.5,.3)));float s=sin(p.y*.4+p.x*.15)*.01;
vec3 col=mix(vec3(.12,.16,.25),vec3(.47,.54,.63),smoothstep(-.38,-.36,d));col=mix(col,vec3(.83,.77,.67),smoothstep(.34,.38,d));col+=vec3(.69,.59,.33)*pow(max(dot(a,normalize(vec3(-.48,.21,.87))),0.),38.);col+=vec3(.29,.42,.54)*pow(max(a.x,0.),10.);float h=abs(p.y);float mark=smoothstep(116.,125.,h)*(1.-smoothstep(147.,149.,h));col=mix(col,col*vec3(.24,.29,.38),mark);col*=.78+.22*smoothstep(50.,101.,h);gl_FragColor=sRGBTransferEOTF(vec4(col+s,1.));}`})
let holder,squeeze,split,parts=[],cursor=0
function surface(n,m,fn,material){
 let obj=parts[cursor++]
 if(!obj){
 obj=grid(holder,[steel,'#3b3a57','#546382','#c49572'][material],n,m,(u,a)=>fn(u,a).toArray())
 parts.push(obj);obj.frustumCulled=false
 }else{
 let attr=obj.geometry.attributes.position,q=0
 for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const v=fn(j/n,i*tau/m);attr.setXYZ(q++,v.x,v.y,v.z)}
 attr.needsUpdate=true;obj.geometry.computeVertexNormals()
 }
 obj.visible=true
}
export const gauge=.00052, offset=21*.00486
const baseRadius=82
export const tipLength=1.114,tailLength=1.79
export function radius(y,a,pressure,fold){
 const h=abs(y),core=1-ease(h,72,108)
 const lip=exp(-((h-111)**2)/91)
 return baseRadius+pressure*(lip*(15+4*sin(7*a)) -core*(38+3*cos(5*a+y*.042)))+fold*core*(6*sin(7*a+y*.094)+3.5*cos(y*.18+3*a))
}
export function state(t){return [.5*(ease(t,2.45,2.66)+ease(t,3.48,3.65)),ease(t,4.68,4.8)]}
function finger(points,radii,group){
 const curve=new T.CatmullRomCurve3(points.map(q=>V(...q)))
 const n=40,F=curve.computeFrenetFrames(n,false)
 surface(n,16,(u,a)=>{
 let w=Math.min(u,.9)*(radii.length-1),i=min(radii.length-2,Math.floor(w)),r=radii[i]+(radii[i+1]-radii[i])*(w-i),j=Math.round(u*n);if(u>.9)r*=Math.sqrt(Math.max(0,1-((u-.9)*10)**2))
 return curve.getPointAt(u).addScaledVector(F.normals[j],r*cos(a)).addScaledVector(F.binormals[j],r*sin(a))
 },1,group)
}
function hand(dir,base,grip,approach,group){
 let r=baseRadius-(base===0?squeeze*38:0)
 let shift=approach*570,reach=shift+r*.88,top=base
 let rows=[[0,3,2],[.04,43,35],[.12,93,48],[.21,115,54],[.29,105,53],[.39,68,47],[.46,62,51],[.65,86,69],[.78,88,72],[1,68,59]]
 // Cross sections follow palm through wrist to the forearm.
 surface(77,42,(t,a)=>{
 let j=1;while(rows[j][0]<t)j++
 let A=rows[j-1],B=rows[j],u=(t-A[0])/(B[0]-A[0]),w=A[1]+(B[1]-A[1])*u,h=A[2]+(B[2]-A[2])*u
 let x=t*875+Math.max(0,t-.76)*2200
 return V(reach-42+x,top+dir*(w*sin(a)-12+ease(t,.3,.93)*121),r+38-52*ease(t,.12,.37)+h*cos(a)+exp(-(((t-.095)/.085)**2))*cos(4.45*PI*sin(a)+.7)*4.7)
 },1,group)
 for(let i=0;i<4;i++){
 let yy=(i-1.5)*46-8,len=[.98,1,.96,.90][i],pts=[]
 for(let j=0;j<=12;j++){
 let u=j/12,alpha=.68-u*len*(1.02+grip*2.53)
 let y=yy+u*(i-1.5)*(1-grip)*13+3*sin(u*4+i)
 const rr=radius(base+dir*y,alpha,squeeze,split)+24-i*1.15
 const flat=(1-grip)*ease(u,.04,.86)
 let x=rr*sin(alpha)*(1-flat)+(r*.58-207*len*u)*flat
 let z=rr*cos(alpha)*(1-flat)+(r+31+10*sin(u*3))*flat
 pts.push([x+shift,base+dir*y,z+2])
 }
 pts.unshift([reach+54,base+dir*yy,r+34])
 let sc=1.005-i*.038
 finger(pts,[26,31,29,28,27,26,26,24,23,21,19,15,1].map(q=>q*sc),group+i+1)
 }
 let p=grip
 finger([[reach+123,base+dir*26,r+13],[reach+66,base+dir*70,r+10],[shift+r+29,base+dir*85,r*.55],[shift+r+31,base+dir*74,6],[shift+r*(.99-.25*p)+19,base+dir*(78-32*p),-r*.78],[shift+r*(.95-.92*p),base+dir*(110-98*p),-r-23]],[39,44,42,36,29,26,23,19,.1],group+5)
}
export function handShot(scene){
 const root=group(scene),list=[]
 root.scale.setScalar(gauge);root.scale.y*=-1
 return {root,update(t){
 holder=root;parts=list;cursor=0
 let dual=t>=4.25
 const close=.7*ease(t,2.19,2.45)+.17*ease(t,2.45,2.66)+.13*ease(t,3.48,3.65)
 ;[squeeze,split]=state(t)
 const slide=ease(t,3.97,4.29)
 hand(1,-offset/gauge*slide,close-.26*sin(PI*slide),.052*sin(PI*slide),3)
 if(dual)hand(-1,offset/gauge,close*ease(t,4.25,4.54),.70*(1-ease(t,4.25,4.5)),10)
 for(let i=cursor;i<parts.length;i++)parts[i].visible=false
 root.rotation.z=dual?-.46-.09*ease(t,4.24,5.16):.04+.026*ease(t,2.21,4.26)
 }}
}
// All camera cuts use these same vertices, including the impact and rebound.
export function lance(scene){
 const root=group(scene),detail=group(root)
 detail.scale.setScalar(gauge);detail.scale.y*=-1
 const rows=[-tailLength/gauge,-168,...Array.from({length:161},(_,j)=>2*j-160),168,tipLength/gauge]
 const shaft=grid(detail,steel,rows.length-1,48,(u,a)=>{
 const y=rows[Math.round(u*(rows.length-1))]
 return [baseRadius*sin(a),y,baseRadius*cos(a)]
 })
 const pos=shaft.geometry.attributes.position
 let last=-1
 root.update=t=>{
 const [pressure,fold]=state(t),key=pressure+2*fold
 if(last===key)return
 last=key
 for(let j=0;j<rows.length;j++)for(let i=0;i<=48;i++){
 const a=i*tau/48,r=radius(rows[j],a,pressure,fold)
 pos.setXYZ(j*49+i,r*sin(a),rows[j],r*cos(a))
 }
 pos.needsUpdate=true;shaft.geometry.computeVertexNormals()
 }
 for(let d of [-1,1]){
 const end=d<0?tipLength:tailLength
 for(let [h,r,l,c] of [[.069,.046,.005,'#d99838'],[.076,.045,.003,'#e7bd69'],[.159,.046,.013,'#46486a'],[.17,.045,.004,'#c68641'],[end-.18,.044,.016,'#526177'],[end-.004,.045,.008,'#756b71']]){
 mesh(root,new T.CylinderGeometry(r,r,l,32,1,true),c,0,h*d,0)
 }
 mesh(root,new T.CylinderGeometry(.039,.039,.006,32),'!#090c17',0,(end-.005)*d,0)
 mesh(root,new T.TorusGeometry(.041,.0021,6,32),'#dadbe0',0,end*d,0).rotation.x=PI/2
 }
 return root
}
