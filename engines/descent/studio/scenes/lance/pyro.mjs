import {T,V,mesh,group,light,PI,cos,sin,abs,min,max,ease,exp,rng} from './mesh.mjs'
import {sec,FLOOR} from './beats.mjs'
// Layered, seeded smoke volumes, contact sparks and a second, slower debris field.
export function cloud(scene,seed){
 const parent=group(scene),r=rng(seed),count=112
 const smokeMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{age:{value:0},heat:{value:0}},
 vertexShader:`varying vec3 P,N;varying float a;void main(){
 vec4 local=instanceMatrix*vec4(position,1.);P=local.xyz;N=normalMatrix*normal;a=instanceColor.x;
 gl_Position=projectionMatrix*modelViewMatrix*local;}`,
 fragmentShader:`varying vec3 P,N;varying float a;uniform float age,heat;
 float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){vec3 p=P*2.9-vec3(0.,age*.9,0.);
 float n=noise(p)*.62+noise(p*2.4)*.28+noise(p*6.3)*.1;
 vec3 col=mix(vec3(.035,.041,.079),vec3(.45,.49,.59),smoothstep(.26,.83,n+N.y*.16));
 col+=vec3(1.,.47,.11)*heat*exp(-length(P)*.75)*n;
 float fade=pow(max(0.,N.z),1.62)*smoothstep(.11,.71,n);
 gl_FragColor=vec4(col,a*fade);}`})
 const smoke=new T.InstancedMesh(new T.SphereGeometry(1,10,8),smokeMat,count)
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}),174)
 const chips=new T.InstancedMesh(new T.DodecahedronGeometry(),new T.MeshBasicMaterial(),101)
 parent.add(smoke,sparks,chips)
 for(const obj of [smoke,sparks,chips])obj.frustumCulled=false
 const data=Array.from({length:174},(_,j)=>{
 const a=PI*2*r()
 sparks.setColorAt(j,new T.Color(j%4?'#ffaf41':'#fff5ce'))
 if(j<101)chips.setColorAt(j,new T.Color(['#393d50','#939099','#4d5065','#e1b385'][j%4]))
 return [cos(a),sin(a),r(),r(),r(),r()-.5]
 })
 const o=new T.Object3D(),glint=light(parent,'#ffab38',0,0,0,.85)
 const up=V(0,1,0),vel=V(),col=new T.Color()
 return (u,pt,scale,dir=-1,thickness=1)=>{
 parent.visible=u>=0&&u<3.8
 if(!parent.visible)return
 parent.position.copy(pt);parent.scale.setScalar(scale)
 const ground=(FLOOR-pt.y)/scale
 const base=pt.x>-32?-pt.y/scale:ground
 glint.material.uniforms.power.value=2.15*exp(-u*13)
 glint.scale.set(.35+.8*u,.187+.75*u,1.41+u)
 smokeMat.uniforms.age.value=u;smokeMat.uniforms.heat.value=2.85*exp(-u*5)
 smoke.visible=u<3.75;sparks.visible=u<.8
 for(let j=0;j<data.length;j++){
 const [a,b,d,e,f,k]=data[j]
 if(j<count){
 const t=max(0,u-.24*e*e),s=.055+(1-exp(-t*3))*(.3+.51*d)+.16*t
 const travel=(1-exp(-t*2.8))*(.52+f*2.54)
 o.position.set(dir*travel*(.56+.46*a)+.33*k*t,max(base+.08,.51*travel*b)+t*(.08+.44*e),travel*a*.84+t*.19*k)
 o.rotation.set(0,0,0);o.scale.set(s,s*(.66+.29*f),s);o.updateMatrix();smoke.setMatrixAt(j,o.matrix)
 smoke.setColorAt(j,col.setRGB(thickness*(.18+.29*d)*ease(t,0,.145)*(1-ease(t,.57,3.6)),0,0))
 }
 if(sparks.visible){
 const t=max(0,u-.085*e),s=max(0,1-t/(.29+.5*f)),speed=3+d*10
 vel.set(dir*speed*(.33+k*1.94),b*speed,a*speed*.84)
 o.position.copy(vel).multiplyScalar(.29*(1-exp(-3.4*t)));o.position.y-=4*t*t
 if(o.position.y<base)o.position.y=base+.13*abs(sin(t*20))
 vel.y-=8*t;o.quaternion.setFromUnitVectors(up,vel.normalize())
 o.scale.set(.004*s,(.05+.56*d*d)*s*s,.004*s);o.updateMatrix();sparks.setMatrixAt(j,o.matrix)
 }
 if(j<101){
 const vy=b*2.91+1.8,stop=(vy+Math.sqrt(max(0,vy*vy-19.62*base)))/9.81
 const t=min(u,stop),after=max(0,u-stop),v=t+.32*(1-exp(-4*after)),size=(.015+.065*f*f)
 o.position.set(v*dir*(.5+4.1*d),max(base+size*.51,vy*t-4.905*t*t)+.26*abs(sin(14*after))*exp(-4*after),v*a*(1+3*e))
 if(pt.x<-40){o.position.z+=(a>0?1:-1)*.76*(1-exp(-4*t));o.position.x*=.61}
 o.scale.set(size*1.31,size*.61,size);o.rotation.set(t*11*k,v*9,t*19*f);o.updateMatrix();chips.setMatrixAt(j,o.matrix)
 }
 }
 smoke.instanceColor.needsUpdate=true
 for(const obj of [smoke,sparks,chips])obj.instanceMatrix.needsUpdate=true
 }
}

// Settling dust from splintering wood and floor abrasion. No sparks or fire.
export function powder(scene,seed,origin,spread,colour){
 const r=rng(seed),n=46,shape=new T.SphereGeometry(1,14,9)
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,
 uniforms:{tone:{value:new T.Color(colour)},age:{value:0}},
 vertexShader:`varying vec3 N,P;varying float opacity;
 void main(){vec4 p=instanceMatrix*vec4(position,1.);P=p.xyz;N=normalMatrix*normal;opacity=instanceColor.x;gl_Position=projectionMatrix*modelViewMatrix*p;}`,
 fragmentShader:`uniform vec3 tone;uniform float age;varying vec3 N,P;varying float opacity;
 void main(){vec3 q=P*7.;float v=sin(q.z+age+sin(q.y))*sin(q.x-2.*age)+.6*cos(q.y*2.1+sin(q.z*2.));
 float a=pow(max(0.,normalize(N).z),2.7)*(.67+.22*v);
 gl_FragColor=vec4(tone*(.86+.24*N.y+.14*v),a*opacity);}`})
 const plume=new T.InstancedMesh(shape,material,n)
 scene.add(plume);plume.position.copy(origin);plume.frustumCulled=false
 const seeds=Array.from({length:n},()=>[r(),r(),r(),r(),r()])
 const obj=new T.Object3D(),c=new T.Color()
 return u=>{
 plume.visible=u>=0&&u<2.6
 if(!plume.visible)return
 material.uniforms.age.value=u
 seeds.forEach(([a,b,d,e,k],j)=>{
 const t=max(0,u-.14*a),travel=1-exp(-3.6*t),size=.08+(.25+.53*k)*travel+.19*t
 const height=size*(.16+.27*a)
 obj.position.set(-spread*travel*(.13+d)+.16*t,height+.045+.17*b*t,(b-.5)*3.7*travel)
 obj.scale.set(size*1.5,height,size);obj.updateMatrix();plume.setMatrixAt(j,obj.matrix)
 plume.setColorAt(j,c.setRGB((.12+.2*e)*ease(t,0,.11)*(1-ease(t,.21,1.15+1.28*k)),0,0))
 })
 plume.instanceMatrix.needsUpdate=plume.instanceColor.needsUpdate=true
 }
}
