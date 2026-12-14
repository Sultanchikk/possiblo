let outfit
function wardrobe(J,index,t,jog){
 if(outfit){outfit.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});scene.remove(outfit)}
 outfit=new THREE.Group();scene.add(outfit)
 const mode=index%3,wide=[.176,.212,.233][mode],bold=[.003,.0014,.004][mode],hood=['#ae8aff','#857abf','#754ed3'][mode],low=['#7954ce','#4a466c','#322854'][mode]
 function paint(a,b){
 return new THREE.ShaderMaterial({uniforms:{lit:{value:hex(a)},shade:{value:hex(b)},kind:{value:mode},detail:{value:0}},vertexShader:`
 varying vec3 worldPt;varying vec3 N;varying vec3 V;varying vec3 p;
 void main(){worldPt=(modelMatrix*vec4(position,1.)).xyz;N=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);V=-mv.xyz;p=position;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`
 uniform vec3 lit,shade;uniform float kind,detail;varying vec3 N,V,p,worldPt;
 void main(){vec3 n=normalize(N);vec3 nw=n*mat3(viewMatrix);
 // Shop bays are centred at -4 + 8*i along the left pavement.
 float bay=(worldPt.y+4.)/8.;
 float i=floor(bay+.5);
 float dy=sin(6.283185*(i-bay))*1.45;
 float falloff=1.-smoothstep(1.2,4.,8.*abs(i-bay));
 float warm=smoothstep(.16,.84,abs(mod(bay+1.,4.)-2.));
 vec3 lightDir=normalize(vec3(-5.9-worldPt.x,dy,3.0-worldPt.z));
 float key=dot(nw,normalize(vec3(-.32,.76,.81)));
 float cel=smoothstep(-.18,.02,key);
 vec3 rgb=mix(shade,lit,cel)*vec3(.76,.84,.97);
 float facing=max(0.,dot(nw,lightDir));
 vec3 hue=mix(vec3(.37,.67,1.),vec3(1.,.58,.28),warm);
 float exposure=.23+.77*falloff;
 rgb+=exposure*facing*facing*hue*(.078+.39*lit);
 float edge=1.-clamp(abs(dot(n,normalize(V))),0.,1.);
 rgb+=.065*hue*smoothstep(.28,.92,edge)*pow(facing,3.)*exposure;
 // Cool indirect light on downward-facing surfaces, with softer shop bounce.
 float ground=pow(max(0.,-nw.z),1.6)/(1.+.64*worldPt.z);
 rgb+=ground*(vec3(.028,.055,.134)+hue*.038*exposure);
 if(detail>0.5){
   float collar=.65+.53*abs(p.y);
   float occlusion=smoothstep(collar-.118,collar+.021,p.z);
   rgb*=1.-.34*occlusion-.12*smoothstep(.111,.171,abs(p.y));

   float x=abs(p.y),z=p.z;
   float aa=max(.001,fwidth(z)*.62);
   float top=.251+.012*smoothstep(.0,.102,x);
   float base=.009+.012*smoothstep(.085,.14,x);
   float opening=.083+.061*pow(1.-smoothstep(.095,.264,z),1.3);
   float side=x-opening;
   float dist=max(side,max(z-top,base-z));
   float stroke=1.-smoothstep(.001,.0028+aa,abs(dist));
   float seam=1.-smoothstep(.001,.0036+aa,abs(side));
   float ink=max(.52*stroke,.77*seam*smoothstep(.087,.121,z)*(1.-smoothstep(.25,.267,z)));
   rgb*=1.-.17*exp(-abs(dist-.006)*95.)-.075*(1.-smoothstep(-.002,.002,dist));
   float fold=0.;
   for(int j=0;j<4;j++){
     float v=(x-(j<2?.064:.029))/(j<2?.096:.12);
     float h=j==0?.432+.087*v*v:j==1?.406+.054*v:j==2?-.038+.039*v*v:.293+.038*v*v;
     h+=.032*p.y+.008*sin(19.*p.y+float(j));
     float w=sin(3.14159*clamp(v,0.,1.));
     fold=max(fold,w*(1.-smoothstep(.0006,.0034*w+aa,abs(z-h))));
   }
   ink=max(ink,fold*.68);
   rgb=mix(rgb,vec3(.004,.002,.009),ink*smoothstep(.012,.049,p.x));
 }
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`})}
 function put(parent,geom,a=hood,b=low,ink=bold){
 let m=new THREE.Mesh(geom,paint(a,b));parent.add(m)
 if(ink){let rim=new THREE.Mesh(geom,inkMat(ink));m.add(rim)}
 return m}
 function cord(parent,arr,r,a,b,ink=.0008){
 return put(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arr),32,r,10,false),a,b,ink)}
 function egg(parent,pos,scale,a,b){
 let geo=new THREE.SphereGeometry(1,48,32);geo.scale(...scale);let m=put(parent,geo,a,b,bold*.6);m.position.copy(pos);return m}
 const o=heroZ.o
 for(let e of heroZ.extra)e.mesh.visible=false
 for(let n of ['chest','uaL','uaR','faL','faR'])o[n].visible=false
 if(!o.head.userData.changed){o.head.userData.changed=true;o.head.material=paint(['#302b40','#373447','#252139'][mode],['#1c1928','#191827','#100e20'][mode])
  for(const hand of Object.values(heroZ.hands)){
   hand.wrist=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),o.head.material)
   hand.wrist.scale.set(.033,.033,.052)
   scene.add(hand.wrist)
   for(const piece of [hand.palm,...hand.f.flat(),...hand.th]){
    piece.material=o.head.material
    for(const child of piece.children)if(child.material?.uniforms?.w)child.material.uniforms.w.value=.00135
   }
  }
 }
 for(let child of o.head.children)if(child.material?.uniforms?.w)child.material.uniforms.w.value=bold
 const coat=new THREE.Group();outfit.add(coat);coat.position.copy(o.chest.position);coat.quaternion.copy(o.chest.quaternion)
 coat.scale.set(1,1.1,.90)
 function cloth(fn,parent,a,b,w=bold){
 const vs=[],ix=[],N=32,M=44
 for(let i=0;i<=M;i++)for(let j=0;j<N;j++){
 const v=fn(i/M,j*2*Math.PI/N);vs.push(v.x,v.y,v.z)
 let l=i*N+j,r=i*N+(j+1)%N;if(i<M)ix.push(l,r,l+N,r,r+N,l+N)}
 let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setIndex(ix);geo.computeVertexNormals();return put(parent,geo,a,b,w)}
 const wind=.55+.24*sinT(4*t)+.17*sinT(9*t)
 const kick=Math.max(0,t-4.22),snap=sinT(14*kick)*Math.exp(-3*kick)
 const flap=.015*wind+.033*jog+.05*snap
 coat.scale.x+=.034*sinT(3*t)
 for(const side of ['L','R']){
 o['tg'+side].visible=o['sh'+side].visible=false
 const a=J['an'+side],k=J['kn'+side],h=J['hj'+side]
 const leg=new THREE.CatmullRomCurve3([a,a.clone().lerp(k,.55),k.clone().lerp(a,.18),k,k.clone().lerp(h,.18),h.clone().lerp(k,.55),h])
 cloth((u,b)=>{
 let d=leg.getTangent(u),x=V3(1,0,0).cross(d).normalize(),y=d.clone().cross(x)
 // Taper from upper thigh through the knee, calf and ankle
 let r=.046+.008*smooth(u,.02,.38)+.019*smooth(u,.53,.94)+.008*Math.exp(-(((u-.29)/.145)**2))-.002*Math.exp(-(((u-.5)/.07)**2))
 return leg.getPoint(u).addScaledVector(x,r*Math.cos(b)).addScaledVector(y,r*Math.sin(b))
 },outfit,'#373548','#171626',.003)
 }
 const depth=wide*.76
 cloth((u,a)=>{
 let z=-.105+.916*u,fl=1+.07*Math.cos(u*4.6)-.88*smoothstep2(u,.868,1)
 let ripple=(mode===0?.007:.024)*Math.sin(5*a+u*2)+.034*Math.sin(46*u+2*Math.sin(a*2))*Math.exp(-((u-.17)**2)/.018)
 return V3(depth*Math.cos(a)*(fl+ripple),wide*Math.sin(a)*(fl+ripple),z+.01*Math.cos(a*3)*(1-u)+flap*(1-u)**4*(.6-.6*Math.cos(a)+.48*sinT(3*a+10*t)))
 },coat,hood,low).material.uniforms.detail.value=1
 function smoothstep2(t,a,b){return ss((t-a)/(b-a))}
 egg(coat,V3(-.093-flap*.6,.018*wind,.74+flap),[.15,wide*1.08,.147],hood,low)
 for(let s of [-1,1]){
 let sn=s>0?'L':'R',sh=J['sh'+sn].clone(),el=J['el'+sn].clone(),wr=J['wr'+sn].clone()
 sh.add(ap(J.Mc,.01,s*(wide-.15),.014));el.add(ap(J.Mc,0,s*(wide-.15)*.84,0))
 let axis=new THREE.CatmullRomCurve3([wr.clone().lerp(el,.137+(s>0?pull(t):0)),wr.clone().lerp(el,.48),el.clone().lerp(wr,.19),el,el.clone().lerp(sh,.19),el.clone().lerp(sh,.58),sh,sh.clone().add(V3(0,0,.063))],false,'catmullrom',.42)
 cloth((u,a)=>{
 let p=axis.getPoint(u),d=axis.getTangent(u),x=V3(0,1,0).cross(d).normalize(),y=d.clone().cross(x)
 let r=[.058,.074,.086][mode]*(.94+.11*Math.sin(4*u))*(1-.99*smoothstep2(u,.835,1))
 r*=1+(.058+.04*mode)*Math.cos(72*u+9*(s>0?pull(t):0)+2*Math.cos(a+u*3))*Math.exp(-((u-.425)**2)/.006)
 return p.addScaledVector(x,r*Math.cos(a)).addScaledVector(y,r*Math.sin(a))
 },outfit,hood,low)
 const joint=heroZ.hands[sn].wrist
 joint.position.copy(wr)
 joint.quaternion.setFromUnitVectors(ZUP,el.clone().sub(wr).normalize())
 let wrist=axis.getPoint(0),dir=axis.getTangent(0);let cuff=egg(outfit,wrist,[.053,.053,.047],low,low);cuff.quaternion.setFromUnitVectors(ZUP,dir);J['palm'+sn]=heroZ.hands[sn].palm.position.clone()
 let collar=[V3(-.13,0,.823),V3(-.074,s*wide*.85,.813),V3(.047,s*wide*.74,.771),V3(depth*.91,s*.076,.712),V3(depth*.96,0,.68)]
 cord(coat,collar,mode===0?.032:.046,hood,low,bold*.64)
 let rope=[V3(depth+.025,s*.049,.711),V3(depth+.027,s*.049,.654),V3(depth+.017,s*.043,.56),V3(depth+.02,s*.054,.476+.028*s)]
 rope.forEach((v,i)=>{let q=i/3,lag=t-.043*i;v.x+=q*q*(.028+.052*jog+.024*sinT(lag*13+s)*jog+.126*snap);v.y+=q*q*(.034*wind+.029*sinT(lag*9+s*.64)*(jog+.46)+.041*snap*s);v.z+=q*q*(.022*jog+.047*Math.abs(snap))});cord(coat,rope,.004,'#ede7fc','#a39bc9');egg(coat,rope.at(-1),[.006,.006,.014],'#fff5e8','#9a98ba')
 if(mode===2)cord(coat,[V3(depth+.01,s*.07,.648),V3(depth*.82,s*.12,.61),V3(depth*.47,s*.163,.585)],.006,'#d8caff','#978ad4')
 }
 if(mode===2)cord(coat,[V3(depth,0,.68),V3(depth,0,.4),V3(depth+.018,0,.02)],.005,'#353047','#16152b')
 outfit.traverse(m=>m.userData.__kir=true)
}
