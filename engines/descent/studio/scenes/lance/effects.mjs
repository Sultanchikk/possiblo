import {T,mesh,V,group,light,rng,PI,sin,cos,ease,max,min,exp} from './mesh.mjs'
export function effects(scene){
 let positions=[],R=rng(414),o=new T.Object3D(),metal=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial(),245),shards=new T.InstancedMesh(new T.TetrahedronGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.72}),160)
 scene.add(metal,shards);metal.frustumCulled=shards.frustumCulled=false
 for(let i=0;i<245;i++){
 const a=R()*PI*2
 positions.push([cos(a),sin(a),R()-.5,R(),R()])
 metal.setColorAt(i,new T.Color(i%4?'#ffc66b':'#fff7cc'))
 if(i<160)shards.setColorAt(i,new T.Color(i%3?'#97c9f5':'#fcfeed'))
 }
 const flash=light(scene,'#ffb76a',0,0,0,1,1)
 function burst(t,pos,k){
 metal.visible=flash.visible=t>=0&&t<.52
 if(!metal.visible)return
 flash.position.copy(pos);flash.scale.setScalar(k*(.18+2*t));flash.material.uniforms.power.value=1.8*exp(-t*15)
 positions.forEach(([a,b,c,d,e],i)=>{
 const l=(.04+t*4.7)*(.19+d)*k
 o.position.copy(pos).add(V(a*l,b*l-k*t*t*2,c*l))
 o.rotation.set(0,-c,Math.atan2(b,a))
 let r=k*e*max(0,1-t*2)
 o.scale.set(r*(.03+.46*exp(-t*16)),r*.004,r*.004)
 o.updateMatrix();metal.setMatrixAt(i,o.matrix)
 });metal.instanceMatrix.needsUpdate=true
 }
 const waves=Array.from({length:6},()=>mesh(scene,new T.TorusGeometry(1,.006,5,96),new T.MeshBasicMaterial({color:'#ffda92',transparent:true,depthWrite:false,blending:T.AdditiveBlending})))
 const trails=Array.from({length:26},(_,j)=>mesh(scene,new T.CylinderGeometry(.003,.009,1,4),new T.MeshBasicMaterial({color:j%3?'#ffe3ab':'#b8daff',transparent:true,depthWrite:false})))
 const spray=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.74,depthWrite:false}),245)
 scene.add(spray);spray.frustumCulled=false
 for(let j=0;j<245;j++)spray.setColorAt(j,new T.Color(j%3?'#a4cdf2':'#fce3ab'))
 const mist=Array.from({length:19},()=>light(scene,'#afd1ed',0,0,0,.3,.08))
 const rain=new T.InstancedMesh(new T.CylinderGeometry(.002,.003,1,3),new T.MeshBasicMaterial({color:'#bccdf7',opacity:.39,transparent:true,depthWrite:false}),1100)
 scene.add(rain);rain.frustumCulled=false
 const drops=Array.from({length:1100},()=>[R()*44-39,R()*11,R()*10-5,R()])
 return (t,pt,hit,origin,k,axis)=>{
 burst(t-hit,origin,k)
 const r=t-10.667;shards.visible=r>=0
 if(shards.visible){
 for(let i=0;i<160;i++){
 const [a,b,c,d,e]=positions[i],u=(.21+d)*(.13+5.8*r)
 o.position.set(-37.45-r*(.35+e)*5,max(2.55,4.8+b*u-4*r*r),a*u);o.rotation.set(c+t*d*9,d+r*7,b+i*t*.19)
 o.scale.set(.035+e*.09,.1+d*.24,.022);o.updateMatrix();shards.setMatrixAt(i,o.matrix)
 }shards.instanceMatrix.needsUpdate=true
 }
 waves.forEach((w,j)=>{
 let u=t-[6.79,7.21,7.91,8.16,10.15,10.667][j]
 w.visible=u>=0&&u<.58
 if(!w.visible)return
 w.position.set(...[[-1.33,1.3,0],[-10,1.8,0],[-17,2.8,0],[-23,3.64,0],[-32.52,4.63,0],[-37.3,4.7,0]][j])
 w.rotation.y=PI/2;w.scale.setScalar(.18+u*(j===0?5:9));w.material.opacity=1-ease(u,0,.58)
 })
 trails.forEach((s,j)=>{
 s.visible=t>6.69&&t<10.2&&!(t>8.57&&t<9.37)
 if(!s.visible)return
 const [a,b,c,d,e]=positions[j]
 s.position.copy(pt).addScaledVector(axis,-d*4.7).add(V(0,a*(.18+e*.43),b*(.18+e*.43)))
 s.quaternion.setFromUnitVectors(V(0,1,0),axis)
 s.scale.y=.7+2.7*e;s.material.opacity=.14+.5*d
 })
 const drive=t>=7.02&&t<8.53
 const pull=t>=5.23&&t<5.94
 const splash=t>=6.73&&t<7.02
 spray.visible=drive||pull||splash
 if(spray.visible){
 const u=t-(drive?7.02:pull?5.23:6.73)
 positions.forEach(([a,b,c,d,e],j)=>{
 const q=drive?u-.66*d:u-.12*d
 const k=drive?1:.45,age=q/(.43+e*.36),x0=drive?-8-12*d:pull?-1.016:.32
 const y=.015+q*(2.4+2*e)-q*q*6
 const size=q>0&&age<1&&y>0?k*(1-age):0
 o.position.set(x0+k*a*q*3.17,k*y+.023,drive?(j%2?1:-1)*(.48+4.2*q):b*q*1.76)
 o.scale.set(.009*size,(.014+e*.083)*size,.01*size)
 o.rotation.set(b*.7,a,.72*a);o.updateMatrix();spray.setMatrixAt(j,o.matrix)
 })
 spray.instanceMatrix.needsUpdate=true
 }
 mist.forEach((m,j)=>{
 const [a,b,c,d,e]=positions[j],q=t-7.11-.78*d
 m.visible=q>0&&q<.73
 if(m.visible){
 m.position.set(-9-12*d,.11+q*.67,a*3.3*q)
 m.scale.set(1.5*q+.39,.48*q+.18,q+.26);m.material.uniforms.power.value=.095*sin(PI*q/.73)
 }
 })
 rain.visible=t<2.2||t>5.2&&t<10.79
 if(rain.visible){drops.forEach(([x,y,z,d],i)=>{
 o.position.set(x+sin(t+y)*.36,11-((y+t*(5+3*d))%11),z);o.rotation.set(0,0,.1);o.scale.set(1,.07+.13*d,1);o.updateMatrix();rain.setMatrixAt(i,o.matrix)
 });rain.instanceMatrix.needsUpdate=true}
 }
}
