import {T,group,mesh,light,PI,cos,sin,max,min,ease,exp,rng,box} from './mesh.mjs'
import {FLOOR as y,sec} from './beats.mjs'
export function atrium(scene){
 const root=group(scene),R=rng(154),lots=[]
 function b(c,...args){lots.push([c,...args])}
 const ink='#101528',alloy='#363d58',cyan='#72dbf5',peach='#ffad64'
 b('#182037',-46,y-.13,0,18,.25,16);b('#131526',-46,7.63,0,18,.24,16)
 for(let j=0;j<11;j++){
 let x=-38-j*1.5
 for(let i=-5;i<=5;i++){
 let z=i*1.34
 b(['#2e3850','#232d45','#29334a'][R()*3|0],x,y,z,1.487,.012,1.328)
 b('#46506a',x+.724,y+.008,z,.011,.005,1.31)
 }
 for(let s of [-1,1]){
 b('#152035',x,5,s*6.23,1.48,5,.26)
 b('#334361',x,6.9,6.04*s,1.39,.83,.075)
 b('#425679',x,4.44,s*6.07,1.31,3.65,.09)
 for(let k=-2;k<=2;k++)b('#2a3855',x,4.58+k*.56,s*6.01,1.25,.53,.03)
 b(ink,x,7.37,s*2.67,1.49,.21,2.8)
 b(j%2?cyan:'#d7e5fa',x,7.23,s*1.55,1.36,.03,.14)
 b('#4a5676',x,7.38,s*.64,1.448,.16,.29)
 b(peach,x,y+.05,s*4.41,1.34,.027,.024)
 b('#53657c',x,y+.05,s*4.56,1.43,.028,.043)
 if(j%3===1){
 b('#15182c',x,5,s*4.98,.55,5.14,.53)
 b('#344260',x,5,s*4.68,.46,4.27,.08)
 b(cyan,x+.18,5,s*4.62,.037,3.66,.036)
 b('#202b45',x,7.04,s*4.08,.42,.3,2.05)
 }
 }
 }
 b('#101729',-54.1,5,0,.28,5,14)
 for(let m=-4;m<=4;m++){
 b('#364461',-53.92,5,m*1.32,.18,4.26,1.27)
 b('#121827',-53.76,5,m*1.32,.16,3.67,1.11)
 for(let j=0;j<14;j++){
 b('#293349',-53.66,3.42+.24*j,m*1.32,.028,.216,1.04)
 for(let z of [-.37,-.28,.18])b(R()>.33?cyan:peach,-53.636,3.42+.24*j,z+m*1.32,.035,.04,.042)
 }}
 // Backlit control desks with individual key banks, screens and cable trays.
 for(let j=0;j<7;j++){
 let x=-39.4-j*2.04
 for(let s of [-1,1]){
 const z=s*3.82
 b(ink,x,2.94,z,1.72,.77,.78);b('#535877',x,3.35,z,1.99,.102,1.15)
 b('#9b7791',x,3.312,z-s*.579,1.85,.029,.01)
 b(ink,x,3.62,z,.12,.52,.12);b(ink,x,3.96,z,1.64,.94,.11)
 b('#1f4563',x,3.96,z-s*.062,1.55,.83,.02)
 for(let u=0;u<13;u++){
 b(R()<.72?'#59aec6':peach,x-.71+R()*.35,4.31-u*.052,z-s*.081,.075+R()*.31,.019,.01)
 const h=.065+R()*.4
 b(j%2?peach:cyan,x+.11+.046*u,3.65+h*.5,z-s*.082,.03,h,.01)
 }
 b('#202034',x,3.42,z-s*.39,.61,.04,.24)
 for(let k=0;k<4;k++)b('#596984',x,3.442,z-s*(.32+.056*k),.58,.01,.022)
 b('#101a2d',x,5.62,s*5.9,1.95,.94,.14)
 for(let k=0;k<8;k++)b(k===2?peach:'#556381',x,5.26+k*.096,s*5.82,1.74,.034,.026)
 }}
 for(let i=0;i<5;i++){
 let x=-39-i*3.2
 b('#161d39',x,7.04,0,.74,.27,2.64)
 b('#fff4d6',x,6.88,0,.55,.062,2.16)
 light(root,'#91cfff',x,6.84,0,1.48,.26)
 for(let s of [-1,1]){
 const m=light(root,'#56cbff',x,2.544,s*2.02,1,.13);m.scale.set(1.47,.02,1.66)
 }
 }
 const fixed=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),lots.length),o=new T.Object3D()
 lots.forEach(([c,x,b,z,w,h,d],i)=>{o.position.set(x,b,z);o.scale.set(w,h,d);o.updateMatrix();fixed.setMatrixAt(i,o.matrix);fixed.setColorAt(i,new T.Color(c))});root.add(fixed)
 const debris=[]
 function piece(c,x,h,z,w,b,d){
 const part=box(root,c,x,h,z,w,b,d)
 debris.push({part,x,h,z,vx:-1-R()*5,vz:(z+R()-.5)*2.3,vy:R()*3+.7,spin:13*(R()-.5),size:Math.min(w,b,d)*.5})
 }
 for(let i=-8;i<=8;i++){
 piece('#af7c5e',-42.88,3.32,i*.115,1.09,.107,.114)
 if(i%2===0)piece('#f8e8ce',-42.87+R()*.34,3.388,i*.091,.28,.012,.16)
 }
 for(let s of [-1,1]){
 for(let l of [-1,1])piece('#424860',-42.88+.402*l,2.93,s*.8,.106,.781,.107)
 piece(ink,-43.15,3.704,s*.41,.081,.51,.79)
 piece('#559cbb',-43.1,3.704,s*.41,.015,.45,.736)
 }
 const shadow=light(root,'#ffa64b',-42.9,3.3,0,.6,.2)
 return t=>{
 root.visible=t>=sec.glass
 if(!root.visible)return
 let u=max(0,t-sec.desk+.025)
 shadow.material.uniforms.power.value=u?.95*exp(-u*13):0
 for(let {part,x,h,z,vx,vz,vy,spin,size} of debris){
 const end=(vy+Math.sqrt(vy*vy+19.62*(h-y-size)))/9.81
 const a=min(u,end),s=max(0,u-end),k=a+.23*(1-exp(-4*s))
 part.position.set(x+vx*k,max(y+size+.015,h+a*vy-4.905*a*a)+.14*Math.abs(sin(s*13))*exp(-4*s),z+vz*k)
 // Deflect falling timbers away from the landing lane.
 const lane=ease(-part.position.x,44.3,45.8)*ease(u,.15,.61)
 part.position.z+=lane*(part.position.z>.62?1:-1)*max(0,1.21-Math.abs(part.position.z-.62))
 part.rotation.set(spin*u*(1-ease(s,0,.36)),.42*spin*k,spin*a*(1-ease(s,0,.32)))
 }}
}
