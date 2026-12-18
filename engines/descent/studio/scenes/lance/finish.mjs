import {T,V,PI,group,light,mesh,box,ball,cos,sin,ease,rng} from './mesh.mjs'
// Night street kit. Reusable local fixtures, lens glints, projected pools and rain.
export function practicals(scene){
 const root=group(scene),R=rng(710),lights=[],list=[]
 function add(c,x,y,z,w,h,d){list.push([c,x,y,z,w,h,d])}
 for(const [x,s] of [[-4.93,-1],[-15.5,1],[-25,-1],[-33,1],[4.7,1]]){
 const z=s*4.84
 add('#191b31',x,2.6,z,.128,5.2,.13)
 add('#687894',x+.061,2.7,z-.057,.012,4.6,.023)
 add('#181925',x,5.08,s*3.54,.137,.11,2.68)
 add('#30364a',x,4.53,s*2.58,.31,1.16,.438)
 for(let j=0;j<3;j++){
 const c=j===0?'#ff472e':'#231927'
 ball(root,'!'+c,x-.15,4.87-j*.327,s*2.58,.058,.124,.124)
 ball(root,'!'+c,x+.15,4.87-j*.327,s*2.58,.058,.124,.124)
 }
 light(root,'#ff3716',x,4.87,s*2.58,.74,.52)
 add('#f6a854',x,1.41,z,.18,.37,.183)
 }
 for(let i=-3;i<=0;i++)for(let s of [-1,1]){
 let x=i*10,z=s*6.36
 for(let k of [-1,1]){
 add('#14192e',x+k*3.65,6.13,z,.83,4.43,.25)
 for(let h=0;h<14;h++){
 add(h%3?'#363e54':'#697389',x+k*3.65,4.16+h*.294,z-s*.14,.76,.08,.064)
 }
 add('#172137',x+4.2*k,2.13,s*5.68,.38,3.82,.33)
 add('#737695',x+4.2*k,2.13,s*5.49,.22,3.74,.09)
 add('#ffc995',x+4.2*k,2.11,s*5.433,.084,2.62,.034)
 light(root,'#ffc980',x+4.2*k,1.94,s*5.41,.54,.21).scale.set(.51,2,.51)
 }
 const wash=light(root,i%2?'#68c8ff':'#ff996d',x,.032,s*2.63,1,.22)
 wash.scale.set(2.21,.028,2.5)
 for(let j=0;j<4;j++){
 const ox=x-3.36+2.2*j
 add('#0e152a',ox,.76,z-s*.55,1.05,1,.59)
 for(let c=-2;c<=2;c++)add('#373746',ox+.2*c,.77,z-s*.868,.136,.82,.065)
 add('#906444',ox,1.3,z-s*.55,1.07,.053,.6)
 }
 }
 // Scaffolding and safety lamps on the office tower
 for(let s of [-1,1]){
 const z=3.18*s
 add('#121d36',-37.12,5.68,z,.43,11.36,.45)
 add('#384970',-36.9,5.62,z,.03,11.24,.26)
 for(let j=0;j<5;j++){
 add('#76def9',-36.88,1.17+j*2.5,z,.042,1.78,.06)
 add('#202d49',-36.76,1.98+j*2.5,z,.38,.13,.54)
 }
 light(root,'#76ceff',-36.9,4.1,z,.88,.27)
 for(let i=-3;i<=3;i++){
 add('#252d48',-37.15,7.74,i*.863,.75,.39,.85)
 add('#b2c9fa',-36.748,7.638,i*.863,.073,.045,.784)
 }
 }
 const inst=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),list.length)
 const o=new T.Object3D()
 list.forEach(([color,x,y,z,w,h,d],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color(color))});root.add(inst)
 // Light cones use volume geometry so beams obey occlusion.
 for(let i=-3;i<1;i++){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;void main(){float k=clamp(p.y/4.3+.5,0.,1.);gl_FragColor=vec4(1.,.59,.26,.074*k*k);}`})
 mesh(root,new T.ConeGeometry(1.42,4.3,32,1,true),m,3.6+i*10,2.43,-4)
 }
 const sparkle=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({color:'#ffeac2',transparent:true,opacity:.61}),210),pts=[]
 sparkle.frustumCulled=false;root.add(sparkle)
 for(let i=0;i<210;i++)pts.push([R()*13,R()*4,R()*6-3,R()])
 return t=>{
 sparkle.visible=t>10.66
 if(!sparkle.visible)return
 pts.forEach(([x,y,z,d],i)=>{
 const dt=t-10.66,r=.003+.009*d
 o.position.set(-37.42-x-.43*dt*d,2.68+y+.24*sin(dt+x),z)
 o.scale.set(r,.37*r,r);o.rotation.set(dt,x+dt*d,y);o.updateMatrix();sparkle.setMatrixAt(i,o.matrix)
 });sparkle.instanceMatrix.needsUpdate=true
 }
}
