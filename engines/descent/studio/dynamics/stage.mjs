import * as T from 'three'
import {cloth} from './body.mjs'
const V=(...a)=>new T.Vector3(...a)
const profiles={
 glass:[22,92,0x8ddffb,.02],wood:[54,48,0xb57443,.18],plaster:[30,80,0xc2b6a5,.37],metal:[190,22,0xeb953b,.04]}
export function breakable(scene,surface,{material,mass,velocity,origin,time,floor=0,seed=17}){
 const [limit,count,color,dust]=profiles[material]
 const energy=.5*mass*velocity.lengthSq()
 const speed=Math.min(12,Math.sqrt(energy/limit)*2.2)
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pieces=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshStandardMaterial({color,roughness:.38,metalness:material==='metal'?.75:.18}),count)
 pieces.frustumCulled=false
 const flash=new T.PointLight(0xffb96b,0,5),o=new T.Object3D()
 flash.position.copy(origin).add(V(0,0,.32));scene.add(pieces,flash)
 const fragments=Array.from({length:count},()=>{
 const v=velocity.clone().normalize().multiplyScalar(speed*(.12+.58*random())).addScaledVector(V(random()-.5,random()-.15,random()-.5),speed)
 const r=.022+random()*.064
 return {v,r,land:(v.y+Math.sqrt(v.y*v.y+19.62*Math.max(0,origin.y-floor-r)))/9.81}
 })
 const clouds=Array.from({length:14},()=>{
 const cloud=new T.Mesh(new T.SphereGeometry(1,12,8),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{alpha:{value:0}},
 vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 n;uniform float alpha;void main(){gl_FragColor=vec4(.73,.69,.62,alpha*pow(max(normalize(n).z,0.),3.));}'}))
 scene.add(cloud);return {cloud,d:V(random()-.5,random()*.8,random()-.5)}
 })
 return t=>{
 const age=t-time,broken=age>=0&&energy>=limit
 surface.visible=!broken;pieces.visible=broken
 flash.intensity=age<0?0:Math.min(65,energy*.4)*Math.exp(-age*16)
 for(const {cloud,d} of clouds){
 cloud.visible=broken&&age<2
 if(cloud.visible){
 cloud.position.copy(origin).addScaledVector(d,1.7*age)
 cloud.scale.setScalar(.14+.78*age)
 cloud.material.uniforms.alpha.value=dust*Math.exp(-age*1.4)
 }}
 if(!broken)return
 fragments.forEach(({v,r,land},i)=>{
 const a=Math.min(age,land),b=age-a
 o.position.copy(origin).addScaledVector(v,a+.09*(1-Math.exp(-5*b)))
 o.position.y=Math.max(floor+r,origin.y+v.y*a-4.905*a*a)+r*Math.abs(Math.sin(16*b))*Math.exp(-5*b)
 o.rotation.set(a*12,a*7,i+a*19)
 o.scale.set(r,r*(material==='wood'?.2:.62),r*(material==='glass'?.065:.24))
 o.updateMatrix();pieces.setMatrixAt(i,o.matrix)
 })
 pieces.instanceMatrix.needsUpdate=true
 }
}
// A camera-facing afterimage strip sampled along the true curved path.
export function smear(scene,path,start,end,width){
 const g=new T.PlaneGeometry(1,1,1,14),a=g.attributes.position
 const trail=new T.Mesh(g,new T.MeshBasicMaterial({color:0x71eaff,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 trail.frustumCulled=false;scene.add(trail)
 return (t,cam)=>{
 trail.visible=t>start&&t<end+.09
 if(!trail.visible)return
 trail.material.opacity=.62*(1-T.MathUtils.smoothstep(t,end,end+.09))
 for(let i=0;i<15;i++){
 const u=i/14,s=T.MathUtils.clamp(t-.09*u,start,end),p=path(s)
 const delta=path(Math.min(end,s+.001)).sub(path(Math.max(start,s-.001)))
 const w=delta.cross(cam.position.clone().sub(p)).normalize().multiplyScalar(width*(1-u))
 a.setXYZ(i*2,p.x-w.x,p.y-w.y,p.z-w.z);a.setXYZ(i*2+1,p.x+w.x,p.y+w.y,p.z+w.z)
 }
 a.needsUpdate=true
 }
}
export function lab(scene,{bays=5,frames=120}={}){
 const root=new T.Group();scene.add(root)
 const boxes=[],cube=new T.BoxGeometry(),materials=new Map()
 const part=(color,x,y,z,w,h,d,lit=false)=>{
 const key=color+':'+lit
 if(!materials.has(key))materials.set(key,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:.37,roughness:.42}))
 const m=new T.Mesh(cube,materials.get(key));root.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.receiveShadow=true;m.castShadow=!lit;return m
 }
 const dark=0x152438,steel=0x476078,cyan=0x66edff
 scene.background=new T.Color(0x0a1221)
 scene.fog=new T.FogExp2(0x243650,.063)
 root.add(new T.HemisphereLight(0xbce6ff,0x573045,1.3))
 const key=new T.SpotLight(0x8cdfff,170,16,.77,.63)
 key.position.set(-2,4.1,2.5);key.castShadow=true;key.shadow.bias=-.0003;root.add(key,key.target)
 const bounce=new T.PointLight(0xff8240,32,7);bounce.position.set(2,.9,1);root.add(bounce)
 for(let i=0;i<bays;i++){
 const x=(i-(bays-1)/2)*2.4
 const wall=part(dark,x,2,-3,2.38,4,.2)
 boxes.push(new T.Box3().setFromObject(wall))
 part(steel,x-1.12,2,-2.78,.12,4,.21)
 part(0x9bffff,x,3.58,-2.76,1.75,.045,.08,true)
 part(0x132033,x,1.96,-2.7,1.94,1.25,.12)
 part(0x194669,x,1.96,-2.62,1.84,1.14,.06)
 for(let j=0;j<18;j++){
 const h=.08+.55*Math.abs(Math.sin(i*22+j*3.67))
 part(j%5?cyan:0xff9851,x-.76+j*.09,1.57+h/2,-2.58,.044,h,.02,true)
 }
 const cabinet=part(steel,x,.59,-2.45,1.96,1.18,.86)
 boxes.push(new T.Box3().setFromObject(cabinet))
 for(let j=0;j<8;j++)part(dark,x,.32+j*.07,-2,.85,.028,.06)
 for(let j=0;j<5;j++)part(j%2?0xffb965:cyan,x+.46+j*.1,1,-2,.04,.032,.03,true)
 for(let j=0;j<4;j++)part(0x293749,x,-.052,j*2.4-1.6,2.385,.1,2.386)
 for(let j=0;j<3;j++){
 const pipe=new T.Mesh(new T.CylinderGeometry(.068,.068,2.4,14),cabinet.material)
 pipe.rotation.z=Math.PI/2;pipe.position.set(x,3.08+j*.14,-2.6);root.add(pipe)
 part(dark,x+.75,3.08+j*.14,-2.6,.07,.17,.17)
 }
 }
 const sheet=cloth(6,10,.094,(t,i)=>V(-1.88+i*.094,2.88,-1.8),{frames,iterations:5,wind:t=>V(1,0,2+3*Math.sin(t*6))})
 const geom=new T.PlaneGeometry(1,1,5,9),pos=geom.attributes.position
 const flag=new T.Mesh(geom,new T.MeshStandardMaterial({color:0xf15a23,side:T.DoubleSide}))
 part(steel,-1.65,2.9,-2.25,.66,.05,1)
 flag.frustumCulled=false;root.add(flag)
 return {boxes,update(f){
 const pose=sheet.at(f)
 for(let i=0;i<pos.count;i++){const p=pose[(i%6)+':'+Math.floor(i/6)];pos.setXYZ(i,p.x,p.y,p.z)}
 pos.needsUpdate=true;geom.computeVertexNormals()
 }}
}
