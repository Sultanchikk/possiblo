import * as T from 'three'
import {v} from './motion.mjs'
export const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
export function texture(w,h,fn){let b=document.createElement('canvas');b.width=w;b.height=h;fn(b.getContext('2d'),w,h);let map=new T.CanvasTexture(b);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map}
export function glow(parent,x,y,z,size,color,alpha=.6){
 if(!glow.map)glow.map=texture(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);for(let [i,c] of [[0,'#fff'],[.15,'#ffffff95'],[.45,'#ffffff30'],[1,'#ffffff00']])a.addColorStop(i,c);g.fillStyle=a;g.fillRect(0,0,128,128)})
 let m=new T.Sprite(new T.SpriteMaterial({map:glow.map,color,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false}))
 parent.add(m);m.position.set(x,y,z);m.scale.setScalar(size);return m
}
export function mesh(parent,geo,mat,x=0,y=0,z=0){
 let m=new T.Mesh(geo,mat.isMaterial?mat:new T.MeshBasicMaterial(mat.isTexture?{map:mat}:{color:mat}))
 parent.add(m);m.position.set(x,y,z);return m
}
const sphere=new T.SphereGeometry(1,28,18)
export function ball(p,x,y,z,a,b,d,mat){let m=mesh(p,sphere,mat,x,y,z);m.scale.set(a,b,d);return m}
export function tube(p,pts,r,mat){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>v(...a))),Math.max(6,pts.length*3),r,7,false),mat)}
export function band(p,y,r,h,mat,s=1){let m=mesh(p,new T.CylinderGeometry(r,r,h,40),mat,0,y,0);m.scale.z=s;return m}
export function ring(p,x,y,z,r,w,mat){return mesh(p,new T.TorusGeometry(r,w,7,56),mat,x,y,z)}
export function taper(parent,points,mat,depth=1){
 let g=new T.LatheGeometry(points.map(([y,x])=>new T.Vector2(x,y)),28)
 let m=mesh(parent,g,mat);m.scale.z=depth;return m
}
const axis=v(0,1,0)
export function link(m,a,b){
 let ab=b.clone().sub(a);m.position.copy(a);m.scale.y=ab.length();m.quaternion.setFromUnitVectors(axis,ab.normalize())
}
export function toon(base,edge='#e6c7ac',amount=.5){
 return new T.ShaderMaterial({uniforms:{albedo:{value:new T.Color(base)},rim:{value:new T.Color(edge)},weight:{value:amount}},
 vertexShader:`varying vec3 N; varying vec3 V;void main(){
 vec4 pos=modelViewMatrix*vec4(position,1.);V=-pos.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*pos;}`,
 fragmentShader:`uniform vec3 albedo; uniform vec3 rim;uniform float weight;varying vec3 N;varying vec3 V;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.55,.82,.56)));
 float facing=abs(dot(n,normalize(V)));vec3 color=albedo*mix(vec3(.32,.34,.52),vec3(.83,.8,.86),smoothstep(-.18,-.15,l));
 color+=albedo*vec3(.24,.22,.15)*smoothstep(.55,.58,l);
 color+=weight*mix(vec3(.24,.34,.8),rim,1.-smoothstep(-.22,.16,n.x))*(1.-smoothstep(.13,.27,facing));
 color=mix(vec3(.004,.003,.013),color,smoothstep(.065,.14,facing));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`})
}
