import {T,PI,group,V,mesh,light,sin,cos,exp,min,max,rng,ease} from './mesh.mjs'
import {sec,motion} from './beats.mjs'
// Draw short streamlines along the actual delayed trajectory. Every strip
// samples its own age so a seek across an edit cannot inherit stale FX.
export function wake(scene){
 const g=group(scene),R=rng(134),traces=[]
 for(let j=0;j<29;j++){
 const a=j*PI*2/29,r=.4+R()*.62,n=16,v=new Float32Array((n+1)*6),idx=[]
 for(let k=0;k<n;k++){
 const i=k*2;idx.push(i,i+1,i+2,i+1,i+2,i+3)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(v,3));geo.setIndex(idx)
 const obj=mesh(g,geo,new T.MeshBasicMaterial({color:j%4===0?'#fff3ba':'#ffbc60',blending:T.AdditiveBlending,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false,forceSinglePass:true}))
 obj.frustumCulled=false
 traces.push({a,r,n,v,obj,life:.11+.28*R(),width:.002+.013*R()})
 }
 const arcs=[]
 for(let j=0;j<8;j++){
 const m=new T.MeshBasicMaterial({color:j%3?'#ffc655':'#f0f9ff',blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 const l=mesh(g,new T.TorusGeometry(1,.004+R()*.011,5,24,.65+R()*2.41),m)
 arcs.push(l)
 }
 const hot=light(g,'#ff9222',0,0,0,1,.5)
 return t=>{
 g.visible=t>=sec.hit&&t<sec.glass+.265
 if(!g.visible)return
 const d=t-sec.hit,progress=ease(t,sec.drive,sec.glass),fade=1-ease(t,sec.glass-.027,sec.glass+.25)
 const head=motion(t)
 hot.position.copy(head.at);hot.position.x+=.23
 hot.scale.set(.28,.16+.11*sin(16*d),.75+.91*d)
 hot.material.uniforms.power.value=(1.4*exp(-11*d)+.25)*fade
 arcs.forEach((o,j)=>{
 const u=(d-j*.013)/.39
 o.visible=u>0&&u<1
 if(!o.visible)return
 o.position.set(-32.7-1.22*u,4.63,0)
 o.rotation.set(0,PI*.5+.12*sin(j*9),j*2.4+1.33*u,'YZX')
 o.scale.setScalar(.081+2.1*u+.12*sin(j*4));o.material.opacity=.93*(1-u)
 })
 for(const {a,r,n,v,obj,life,width} of traces){
 obj.material.opacity=.83*fade*ease(d,.055,.18)
 for(let k=0;k<=n;k++){
 const u=k/n,p=motion(max(sec.drive,t-u*life)),ang=a+.28*u+.08*progress
 for(let j=0;j<2;j++){
 const radius=r*(.82+u*u*.61)+width*(j*2-1)*sin(u*PI)
 const index=(k*2+j)*3
 v[index]=p.x+.28*u;v[index+1]=p.y+sin(ang)*radius;v[index+2]=p.z+cos(ang)*radius
 }
 }
 obj.geometry.attributes.position.needsUpdate=true
 }
 }
}
