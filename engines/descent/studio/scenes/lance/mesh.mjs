import * as T from 'three'
export {T}
export const {sin,cos,PI,max,min,abs,exp}=Math,V=(...args)=>new T.Vector3(...args)
export const sat=x=>min(1,max(0,x)),ease=(t,a,b)=>{let u=sat((t-a)/(b-a));return u*u*(3-2*u)},rng=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
export function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const mats=new Map(),cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,24,16)
export function mat(color){
 if(typeof color==='object')return color
 if(mats.has(color))return mats.get(color)
 let m=color[0]==='!'?new T.MeshBasicMaterial({color:color.slice(1)}):new T.ShaderMaterial({uniforms:{base:{value:new T.Color(color)}},side:T.DoubleSide,
 vertexShader:`varying vec3 n;varying vec3 v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec3 n; varying vec3 v; uniform vec3 base;
 void main(){vec3 N=normalize(n);if(!gl_FrontFacing) N=-N;
 vec3 eye=normalize(v); float f=abs(dot(N,eye));float d=dot(N,normalize(vec3(-.65,.82,.49)));
 vec3 sh=mix(vec3(.23,.22,.42),vec3(.61,.62,.79),smoothstep(-.28,-.23,d));
 sh=mix(sh,vec3(1.13,1.01,.89),smoothstep(.22,.26,d));
 vec3 col=base*sh+vec3(.009,.008,.021);
 col+=vec3(.46,.31,.15)*smoothstep(.35,.93,N.y-N.x*.6)*(1.-smoothstep(.07,.45,f));
 col+=vec3(.13,.19,.38)*smoothstep(.7,.99,N.x)*(1.-smoothstep(.16,.52,f));
 gl_FragColor=vec4(mix(vec3(.009,.007,.022),col,smoothstep(.045,.14,f)),1.);
 #include <colorspace_fragment>
 }`})
 mats.set(color,m);return m
}
export function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,mat(m));p.add(o);o.position.set(x,y,z);return o}
export function box(p,m,x,y,z,a,b,d){let o=mesh(p,cube,m,x,y,z);o.scale.set(a,b,d);return o}
export function ball(p,m,x,y,z,a,b=a,d=a){let o=mesh(p,orb,m,x,y,z);o.scale.set(a,b,d);return o}
export function tube(p,m,pts,r,n=12){let curve=new T.CatmullRomCurve3(pts.map(a=>V(...a)));return mesh(p,new T.TubeGeometry(curve,n,r,7,false),m)}
export function grid(p,m,n,s,fn){
 const g=new T.BufferGeometry(),v=[],idx=[]
 for(let j=0;j<=n;j++)for(let i=0;i<=s;i++){
 let k=v.length/3;v.push(...fn(j/n,i/s*PI*2))
 if(i*j)idx.push(k-s-2,k-s-1,k,k,k-1,k-s-2)
 }
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return mesh(p,g,m)
}
export function loft(p,m,rows,s=32){
 return grid(p,m,rows.length-1,s,(u,a)=>{let [y,w,d=w,x=0,z=0]=rows[Math.round(u*(rows.length-1))];return [x+w*sin(a),y,z+d*cos(a)]})
}
export function light(p,c,x,y,z,r,opacity=.26){
 let m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tint:{value:new T.Color(c)},power:{value:opacity}},vertexShader:`varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;uniform vec3 tint;uniform float power;void main(){gl_FragColor=vec4(tint,pow(max(n.z,0.),5.)*power);}`})
 return ball(p,m,x,y,z,r)
}
