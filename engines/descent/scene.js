import {glass} from './glass'
import {accents} from './accent'
import {checkRig} from './clearance'
import * as T from 'three'
import {actor} from './cast'
import {mesh,texture,ring,glow} from './forms'
import {random} from './ink'
import {sample,makeSpace,preflight,v,ease,sat,mix} from './motion.mjs'
import {buildCity} from './city'
function effects(s){
 const r=random(717),ground=v(7.8,0,1.3)
 let shadow=texture(256,256,c=>{let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'#08081df9');g.addColorStop(.53,'#0c0d22af');g.addColorStop(1,'#0e102400');c.fillStyle=g;c.fillRect(0,0,256,256)})
 let shade=mesh(s,new T.PlaneGeometry(2.2,1.35),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));shade.rotation.x=-Math.PI/2
 let cracks=texture(1536,1536,g=>{
 g.translate(768,768)
 for(let i=0;i<39;i++){
 g.rotate(.76);let x=0,y=0;g.beginPath();g.moveTo(x,y)
 for(let j=0;j<10;j++){x+=20+r()*50;y+=90*r()-45;g.lineTo(x,y)
 if(r()<.36){g.lineTo(x+75,y+55);g.moveTo(x,y)}}
 g.lineWidth=2+6*r();g.strokeStyle='#101028';g.stroke()
 g.translate(0,4);g.lineWidth=1.5;g.strokeStyle='#ddb794';g.stroke();g.translate(0,-4)
 }
 })
 let scar=mesh(s,new T.PlaneGeometry(10,10),new T.MeshBasicMaterial({map:cracks,transparent:true,depthWrite:false}),7.8,.008,1.3)
 scar.rotation.x=-Math.PI/2
 let wave=ring(s,7.8,.06,1.3,1,.018,new T.MeshBasicMaterial({color:'#ffdda3',transparent:true,depthWrite:false}));wave.rotation.x=Math.PI/2
 let flash=glow(s,7.8,.42,1.62,11,'#ffe6a5',1)
 let dustMap=texture(256,256,c=>{
 for(let i=0;i<76;i++){let x=65+r()*126,y=65+r()*126,g=c.createRadialGradient(x,y,0,x,y,57)
 g.addColorStop(0,'#ffe7c268');g.addColorStop(1,'#9282be00');c.fillStyle=g;c.fillRect(0,0,256,256)}})
 let dust=Array.from({length:43},(_,i)=>{let sprite=new T.Sprite(new T.SpriteMaterial({map:dustMap,depthWrite:false,transparent:true,color:i%3?'#a697a8':'#f5c184'}));s.add(sprite);return [sprite,i*2.4,r(),r()]})
 let rubble=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({flatShading:true}),270)
 let temp=new T.Object3D();s.add(rubble);rubble.frustumCulled=false
 let props=Array.from({length:270},(_,i)=>{rubble.setColorAt(i,new T.Color(['#434059','#888299','#36384c','#545574'][i%4]));return [r()*6.28,r(),r(),.026+.13*r()**3]})
 let spark=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#ffe29c',transparent:true}))
 let attr=new T.BufferAttribute(new Float32Array(270*6),3);spark.geometry.setAttribute('position',attr);spark.frustumCulled=false;s.add(spark)
 let wings=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#efeaff',transparent:true,depthWrite:false}))
 let ha=new T.BufferAttribute(new Float32Array(112*6),3);wings.geometry.setAttribute('position',ha);s.add(wings);wings.frustumCulled=false
 let wind=Array.from({length:112},()=>[r()*6.28,1+r()*2,r()*15,r()])
 return ({root,t,h,p})=>{
 shade.scale.set(1+.78*ease(h,-.6,0)*(1-ease(h,1,2)),1,1);shade.position.set(root.x,.02,root.z);shade.material.opacity=sat(1-(root.y-1)/8)
 scar.visible=wave.visible=flash.visible=rubble.visible=spark.visible=h>=0
 scar.scale.setScalar(.13+.87*ease(h,0,.28));wave.scale.setScalar(.1+10*ease(h,0,.71));wave.material.opacity=1-ease(h,.05,.63);flash.material.opacity=1-ease(h,.05,.32)
 wings.visible=p>0&&p<1;wings.material.opacity=.09+.26*p
 wind.forEach(([a,d,off,k],i)=>{let x=root.x+Math.cos(a)*d,z=root.z+Math.sin(a)*d,y=root.y+(t*21+off)%13-6
 ha.setXYZ(i*2,x,y,z);ha.setXYZ(i*2+1,x-.24*k,y+k*1.56,z)});ha.needsUpdate=true
 dust.forEach(([m,a,u,w])=>{
 m.visible=h>=0&&h<2.64
 if(!m.visible)return
 let dy=(1-Math.exp(-h*4.5))*(1.4+u*4.1)
 m.position.copy(ground).add(v(Math.cos(a)*dy,.12+h*w*.82,Math.sin(a)*dy))
 m.material.opacity=.49*(1-ease(h,.14+w*.16,1.02+w*.58))*(Math.sin(a)>0?.57:1)
 m.scale.setScalar((.9+u*2.6)*ease(h,-.04,.38)+h*.6)
 })
 if(h<0)return
 props.forEach(([a,u,w,b],i)=>{
 let fly=.43+u*.68,k=sat(h/fly),dist=3.06+2.13*w*(1-(1-k)**2)
 temp.position.copy(ground).add(v(Math.cos(a)*dist,b*1.01+4*(.35+u*1.96)*k*(1-k),Math.sin(a)*dist))
 temp.rotation.set(k*14,a+k*8,a);temp.scale.set(b*1.05,b*.63,b*.82);temp.updateMatrix();rubble.setMatrixAt(i,temp.matrix)
 for(let j=0;j<2;j++){let q=h+j*.019,l=q*(5+w*12);attr.setXYZ(i*2+j,7.8+Math.cos(a)*l,.09+q*(1+u*9)-q*q*12,1.3+Math.sin(a)*l)}
 });rubble.instanceMatrix.needsUpdate=true;attr.needsUpdate=true;spark.material.opacity=1-ease(h,.2,.7)
 }
}
function direct(cam,m,orbit){
 let {t,h,root:b,waist:a,wrist:w,p}=m
 let target,pos,fov,roll=0
 const mid=b.clone().lerp(a,.5)
 if(t<1.43){
 let u=ease(t,0,.96)
 let rack=ease(t,.58,1.04)-ease(t,1.05,1.39)
 target=mid.add(v(.18,.36,0))
 target.x=mix(target.x,1.93+.78*rack,.52*(ease(t,.4,.75)-ease(t,1.1,1.43)))
 pos=target.clone().add(v(-1.52+1.19*u,2.8-3.21*u,5.36-2.28*u))
 fov=45+19*ease(t,.61,.89)-15*ease(t,.93,1.37);roll=.22-.34*u
 }else if(t<2.54){
 let u=ease(t,1.42,2.2)
 target=b.clone().add(v(-.5,.58,0))
 target.x=mix(target.x,1.64,.42*(ease(t,1.75,1.99)-ease(t,2.08,2.27)))
 pos=target.clone().add(v(-1.25+.86*u,-1.26+.87*u,3.63-1.27*u));fov=45+18*ease(t,1.85,2.1);roll=.17*u
 }else if(t<3.63){
 let k=ease(t,2.51,3.65)
 target=mid.add(v(.05,.31+.22*Math.sin((t-2.54)*7),0))
 pos=target.clone().add(v(-.65-1.46*k,2.1-4.64*k,2.52+.94*k-.58*Math.sin(k*3.14159)))
 fov=50+9*k;roll=-.24+.43*k
 }else if(t<4.92){
 let k=ease(t,3.61,4.98);target=mid.add(v(0,.15,0));pos=target.clone().add(v(-1.36+2.54*k,-1.56+.55*k,4.17-1.49*k));fov=58-8*k;roll=.21*k
 }else if(t<5.49){
 target=w.clone().lerp(b.clone().add(v(.045,.70,.049)),.53);pos=target.clone().add(v(-.24,.007,.92+3.19*ease(t,5.07,5.4)));fov=39+19*ease(t,5.21,5.46)
 }else if(t<6.38){
 let u=ease(t,5.47,6.4)
 target=b.clone().add(v(0,-.12,0));pos=target.clone().add(v(-2.36+u*2,3.55+u*1.4,2.17));fov=49+12*u;roll=-.42*u
 }else if(t<7.39){
 let u=ease(t,6.35,7.44)
 target=b.clone().add(v(.05,.30,0));pos=target.clone().add(v(1.46-2.22*u,.65-.88*u,3.42-1.65*u));roll=-.56+.39*u;fov=51
 }else if(t<8.56){
 let k=ease(t,7.39,8.56);target=v(7.95+1.04*k,.43+1.55*(1-ease(t,7.4,7.84)),1.29)
 pos=v(10.3-2.7*k,2.15-1.52*k,6.3-1.68*k);fov=49+21*ease(h,-.04,.06)-18*ease(h,.06,.61);roll=.046
 }else if(t<9.19){
 let k=ease(t,8.55,9.21);target=b.clone().add(v(.44,.04,.07));pos=target.clone().add(v(.6-.42*k,.29+.42*k,2.01-.21*k));fov=41;roll=-.055
 }else if(t<11.24){
 let k=ease(t,9.18,11.28);target=b.clone().add(v(0,.18,0));pos=target.clone().add(v(-1.95+2.6*k,1.14-1.89*k,3.64-.54*k));fov=47
 }else{
 let k=ease(t,11.23,12.4);target=b.clone().add(v(-.07,.883,0));pos=target.clone().add(v(-.43-.37*k,-.06-.23*k,1.91-.62*k));fov=39;roll=-.075*k
 }
 for(let hit of [.9,2.1,7.8]){
 let d=t-hit;if(d<0||d>.66)continue
 let s=.19*Math.exp(-d*6.4)
 pos.add(v(s*Math.cos(84*d),s*Math.sin(127*d),s*.4));roll+=s*.45*Math.sin(67*d)
 }
 if(t>2.35&&t<3.58){
 let drag=.026+.048*m.crush;pos.y+=drag*Math.sin(t*72);pos.x+=drag*.52*Math.cos(t*52)
 }
 pos.sub(target).applyAxisAngle(v(0,1,0),orbit).add(target)
 if(t<4.88)pos.x=Math.min(pos.x,3.87);cam.position.copy(pos);cam.lookAt(target);cam.rotateZ(roll);cam.fov=fov;cam.updateProjectionMatrix()
}
export function build(canvas){
 const solids=makeSpace();preflight(solids)
 let renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(46,16/9,.026,360)
 buildCity(scene,solids);const smash=glass(scene)
 scene.add(new T.HemisphereLight('#ffddcd','#7770a7',2))
 let sun=new T.DirectionalLight('#ffce95',2.4);sun.position.set(-4,9,4);scene.add(sun)
 const rt=new T.WebGLRenderTarget(canvas.width,canvas.height,{samples:2})
 rt.depthTexture=new T.DepthTexture(canvas.width,canvas.height)
 let pass=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 let post=new T.ShaderMaterial({uniforms:{base:{value:rt.texture},depthTex:{value:rt.depthTexture},focus:{value:3},time:{value:0}},vertexShader:`varying vec2 uvOut;void main(){uvOut=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 uvOut;uniform sampler2D base;uniform sampler2D depthTex;uniform float time;uniform float focus;
 void main(){
 vec2 uv=uvOut;vec3 raw=texture2D(base,uv).rgb;float z=texture2D(depthTex,uv).x;
 float depth=.026*360./(360.-z*(360.-.026));
 float fall=smoothstep(5.42,6.55,time)*(1.-smoothstep(7.28,7.5,time));
 float coc=smoothstep(1.,8.,depth-focus);float blur=coc*(1.2+3.4*(1.-smoothstep(1.,4.,focus)));
 vec3 sum=raw;vec3 glow=vec3(0.);
 for(int i=0;i<9;i++){
 float k=float(i);vec2 off=vec2(sin(k*2.4),cos(k*2.4))*sqrt((k+1.)*.1);
 float rush=smoothstep(.55,.84,time)*(1.-smoothstep(.87,.91,time))+smoothstep(1.8,2.05,time)*(1.-smoothstep(2.06,2.11,time));
 float scrape=smoothstep(2.26,2.68,time)*(1.-smoothstep(3.44,3.61,time));
 vec2 shift=coc*(k/8.-.5)*(vec2(52.,-9.)*rush+vec2(-9.,48.)*scrape)+off*blur+vec2(-3.,21.)*(k/8.-.5)*coc*fall;
 vec3 a=texture2D(base,uv+shift/vec2(1280.,720.)).rgb;
 sum+=a; vec3 b=texture2D(base,uv+off*vec2(.008,.014)).rgb;
 glow+=max(vec3(0.),b-.46)*.063;
 }
 vec3 col=sum*.1+glow*mix(.13,1.,smoothstep(focus+.48,focus+2.0,depth));
 // Contrast line on a depth discontinuity, fixed in pixel units.
 float line=0.;
 if(depth<focus+1.95){
 for(int i=0;i<4;i++){
 vec2 dir=i==0?vec2(0.,1.):i==1?vec2(0.,-1.):i==2?vec2(-1.,0.):vec2(1.,0.);
 float d=texture2D(depthTex,uv+dir*1.28/vec2(1280.,720.)).x;
 float other=.026*360./(360.-d*(360.-.026));
 line=max(line,smoothstep(.035,.10,other-depth));
 }
 }
 col=mix(col,vec3(.009,.006,.026),line*.85);
 col*=1.08-.32*dot(uv-.5,uv-.5);
 col+=vec3(.004,.003,.008);
 col*=vec3(1.034,1.,1.03);
 col+=.0016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 mesh(pass,new T.PlaneGeometry(2,2),post)
 const overlay=accents(pass)
 const studio=new T.Scene(),turntable=actor(studio,false)
 studio.background=new T.Color('#ccd1df')
 let actors=new T.Group()
 scene.add(actors)
 let hero=actor(actors,false),gold=actor(actors,true),fx=effects(scene)
 checkRig(actors,hero,gold,solids)
 return {draw(t,orbit,inspect=false,zoom=1){const m=sample(t)
 if(inspect){
 turntable(m)
 const aim=m.root.clone().add(v(0,.12-.15*m.crouch,0))
 cam.position.copy(aim).add(v(Math.sin(orbit)*4.2,.2,Math.cos(orbit)*4.2))
 cam.lookAt(aim);cam.fov=35/zoom;cam.updateProjectionMatrix()
 }else{hero(m);gold(m);smash(m);fx(m);direct(cam,m,orbit)}
 post.uniforms.time.value=t;post.uniforms.focus.value=cam.position.distanceTo(m.root.clone().add(v(0,.6,0)))
 renderer.setRenderTarget(rt);renderer.render(inspect?studio:scene,cam);renderer.setRenderTarget(null);overlay.visible=!inspect;if(!inspect)overlay.draw(m,cam);renderer.render(pass,ortho)},destroy(){post.dispose();rt.dispose();for(const layer of [scene,studio,pass])layer.traverse(o=>{o.geometry?.dispose();o.material?.dispose();o.material?.map?.dispose()});renderer.dispose()}}
}
