function makeKiritoInk(T){
 const v=(...a)=>new T.Vector3(...a), pi=Math.PI, ink=new T.MeshBasicMaterial({color:0x140f20,side:T.BackSide})
 function joint(p,x=0,y=0,z=0){let j=new T.Group;j.position.set(x,y,z);p?.add(j);return j}
 const root=joint(),body=joint(root,0,3.665),head=joint(body,0,2.006,.06),arms=[],legs=[]
 const purple=0x844596,trim=0x633277,black=0x25202e,pants=0x383140,gold=0xffcf72
 function mesh(p,geo,c,w=.011){
 let m=typeof c=='object'?c:new T.ShaderMaterial({uniforms:{base:{value:new T.Color(c)},gloss:{value:c===black?1:0}},vertexShader:`varying vec3 n,e,P;void main(){vec4 q=modelViewMatrix*vec4(position,1.);P=position;n=normalMatrix*normal;e=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying vec3 n,e,P;uniform vec3 base;uniform float gloss;
 float stroke(vec2 p,vec2 a,vec2 b,float width){
 vec2 t=b-a;float f=clamp(dot(p-a,t)/dot(t,t),0.,1.);
 float w=width*pow(max(0.,4.*f*(1.-f)),.68)*(1.25-f*.65);
 return 1.-smoothstep(w-.0025,w+.0025,length(p-a-t*f));}
 void main(){
 vec3 N=normalize(n),V=normalize(e);float d=dot(N,normalize(vec3(-.55,.75,.45)));float r=1.-max(0.,dot(N,V));
 float light=.30+.37*smoothstep(-.15,-.125,d)+.31*smoothstep(.30,.33,d)+.12*d;
 vec3 col=base*light;
 if(gloss>.5)col=base*(.49+.46*smoothstep(-.28,.18,d)+.29*d);
 float edge=smoothstep(-.43,.59,N.y+.31*abs(N.x));
 col+=vec3(.56,.17,.64)*edge*(.27*pow(r,3.)+.62*smoothstep(.755,.795,r));
 float spec=max(0.,dot(N,normalize(vec3(-.56,.69,.46))));
 col+=vec3(.85,.36,.87)*(pow(spec,100.)*.29+.48*smoothstep(.994,.998,spec))*gloss;
 #ifdef FABRIC
 vec2 p=P.xy;
 #ifdef LEG
 p.x*=SIDE;
 p.y+=.042*SIDE+.08*p.x;
 #endif\nfloat x=abs(p.x);float f=0.,j=0.;
 #ifdef CHEST
 f=stroke(p,vec2(-.49,.24),vec2(-.28,.76),.04)+stroke(p,vec2(.49,.20),vec2(.27,.65),.035)
 +stroke(p,vec2(-.41,.84),vec2(-.33,1.25),.019)+stroke(p,vec2(.28,1.28),vec2(.49,1.),.018)
 +stroke(p,vec2(-.36,.14),vec2(.26,.25),.033);
 j=stroke(p,vec2(-.49,.21),vec2(-.28,.76),.008)+stroke(p,vec2(.39,.86),vec2(.46,1.15),.007);
 #else
 #ifdef LEG
 f=stroke(p,vec2(-.19,-1.135),vec2(.08,-1.054),.022)+stroke(p,vec2(.17,-1.24),vec2(-.02,-1.125),.023)
 +stroke(p,vec2(-.17,-1.48),vec2(.13,-1.32),.026)+stroke(p,vec2(.18,-.09),vec2(-.087,-.231),.018)
 +stroke(p,vec2(-.15,-.325),vec2(.018,-1.17),.021);
 j=stroke(p,vec2(-.17,-1.48),vec2(.08,-1.35),.006);
 #else
 f=stroke(p,vec2(-.19,-.61),vec2(.08,-.69),.024)+stroke(p,vec2(-.13,-.75),vec2(.15,-.64),.028)
 +stroke(p,vec2(.135,-.39),vec2(.06,-.12),.015)+stroke(p,vec2(-.18,-.47),vec2(-.07,-.32),.017)
 +stroke(p,vec2(-.19,-1.15),vec2(.14,-1.06),.022)+stroke(p,vec2(-.16,-1.53),vec2(.21,-1.35),.03);
 j=stroke(p,vec2(-.18,-.64),vec2(.09,-.69),.007)+stroke(p,vec2(-.14,-1.52),vec2(.17,-1.37),.007);
 #endif
 #endif
 col*=1.-.49*min(1.,f)-.36*min(1.,j);
 #endif
  gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 let o=new T.Mesh(geo,m);p.add(o)
 if(w){let h=geo.clone(),a=h.attributes.position,b=h.attributes.normal;for(let i=0;i<a.count;i++)a.setXYZ(i,a.getX(i)+w*b.getX(i),a.getY(i)+w*b.getY(i),a.getZ(i)+w*b.getZ(i));o.add(new T.Mesh(h,ink))}
 return o}
 function ball(p,x,y,z,a,b,d,c,w=.006){let o=mesh(p,new T.SphereGeometry(1,64,40),c,w/a);o.position.set(x,y,z);o.scale.set(a,b,d);return o}
 function line(p,pts,r,c){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>v(...a))),20,r,9,false),c,0)}
 function cloth(p,rows,c,fold=.0){
 let pos=[],idx=[],N=64
 rows.forEach(([y,a,b,z=0,x=0,k=0],i)=>{for(let j=0;j<N;j++){
 let t=j*2*pi/N,f=1+fold*(Math.sin(5*t+y*4)+.45*Math.sin(9*t-y*3)),u=i*N+j,l=i*N+(j+1)%N
 pos.push(x+a*f*Math.sin(t),y+k*Math.sin(2*t+i*.85),z+b*f*Math.cos(t));if(i)idx.push(u-N,l-N,u,l-N,l,u)
 }})
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();let obj=mesh(p,geo,c);if(fold>.02)obj.material.defines=p===body?{FABRIC:1,CHEST:1}:c===pants?{FABRIC:1,LEG:1,SIDE:(p.position.x||p.parent.position.x)>0?"1.0":"-1.0"}:{FABRIC:1};return obj}
 function star(x,y,z,r,back=false){
 const sign=back?-1:1,ray=new T.Raycaster(),points=[],indices=[]
 const point=(x,y)=>{
 ray.set(v(x,y,sign),v(0,0,-sign))
 const hit=ray.intersectObject(torso,false)[0]
 points.push(x,y,hit.point.z+sign*.0025)
 }
 torso.updateMatrixWorld()
 // Cast locally, with the unposed torso as the projection target.
 torso.matrixWorld.identity()
 point(x,y)
 for(let ring=1;ring<=14;ring++)for(let j=0;j<80;j++){
 const end=i=>{let a=i*pi/5+.12,b=(i%2?.49:1)*r;return v(Math.sin(a)*b,Math.cos(a)*b,0)}
 let i=Math.floor(j/8),q=end(i).lerp(end(i+1),j%8/8).multiplyScalar(ring/14)
 point(x+q.x,y+q.y)
 let m=1+(ring-1)*80+j,n=1+(ring-1)*80+(j+1)%80
 if(ring===1)indices.push(0,m,n);else indices.push(m,n,m-80,n,n-80,m-80)
 }
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(indices)
 mesh(body,geo,new T.MeshBasicMaterial({color:back?0xe6b865:0xffda7e,side:T.DoubleSide}),0)
 }
 const torso= cloth(body,[[-.12,.41,.25],[.02,.45,.29],[.06,.52,.33,0,0,.04],[.13,.54,.34,0,0,.04],[.19,.49,.32,0,0,.055],[.3,.51,.32],[.62,.46,.30],[1,.52,.31],[1.25,.57,.30],[1.4,.44,.24],[1.49,.17,.14]],purple,.024)
 cloth(body,[[-.14,.46,.295],[.015,.49,.322],[.07,.455,.28]],trim)
 ball(body,0,1.55,.045,.149,.36,.151,0x30283b)
 ball(body,0,1.205,-.26,.436,.29,.26,trim)
 ball(body,0,1.417,-.20,.46,.155,.30,purple)
 ball(body,0,1.48,-.17,.36,.101,.232,0x170f20)
 star(.245,1.045,.315,.116);star(0,.59,-.34,.255,true)
 cloth(body,[[.09,.38,.065,.27],[.17,.415,.09,.275],[.43,.275,.074,.27],[.49,.26,.05,.27]],0x79408f,.018)
 for(let s of [-1,1]){
 line(body,[[s*.38,1.46,-.16],[s*.29,1.438,.13],[s*.16,1.39,.225],[0,1.33,.29]],.084,purple)
 line(body,[[s*.115,1.39,.31],[s*.108,1.22,.341],[s*.123, .925+s*.036,.338]],.012,trim)
 line(body,[[s*.123,.934+s*.036,.338],[s*.123,.88+s*.036,.338]],.011,0xd9ae94)
 let a=joint(body,s*.486,1.165),e=joint(a,0,-.77),h=joint(e,0,-.67);arms.push({a,e,h})
 cloth(a,[[-.865,.105,.11],[-.79,.191,.192],[-.72,.165,.17,0,0,.038],[-.68,.196,.2,0,0,.04],[-.58,.16,.166],[-.18,.198,.199],[.008,.19,.18],[.105,.158,.153],[.168,.101,.101],[.19,.01,.01]],purple,.048)
 cloth(e,[[-.58,.11,.11],[-.53,.165,.161],[-.46,.19,.18,0,0,.034],[-.42,.167,.15,0,0,.022],[-.34,.204,.197,0,0,.037],[-.21,.179,.175],[-.07,.19,.19],[.03,.16,.15],[.115,.06,.07]],purple,.052)
 cloth(e,[[-.69,.112,.111],[-.56,.129,.13],[-.52,.12,.13]],trim)
 ball(h,0,-.106,0,.081,.166,.125,black)
 for(let i=0;i<4;i++){let z=(i-1.5)*.055;line(h,[[0,-.16,z],[-s*.012,-.264,z*1.12],[-s*.052,-.352+.023*Math.abs(i-1.8),z*1.24]],.029,black)}
 line(h,[[0,-.064,.075],[-s*.041,-.145,.142],[-s*.069,-.211,.149]],.044,black)
 a.rotation.z=s*.33;a.rotation.x=.09;e.scale.y=.78;h.scale.y=1.25;e.rotation.x=-.82;e.rotation.z=-s*.72;h.rotation.z=-s*.43;h.rotation.x=.93
 let l=joint(root,s*.222,3.535),k=joint(l,0,-1.55),shoe=joint(k,0,-1.53);legs.push({l,k,shoe})
 l.scale.y=1.043;l.rotation.z=s*.078+.046;l.rotation.x=s<0?-.21:-.055;k.rotation.x=s<0?.315:.114;shoe.rotation.x=s<0?-.105:-.059;shoe.rotation.order="ZXY";shoe.rotation.z=-l.rotation.z;shoe.rotation.y=s*.29
 cloth(l,[[-1.67,.13,.135],[-1.57,.185,.185],[-1.47,.18,.183,0,0,.054],[-1.33,.202,.195],[-.5,.233,.235],[-.14,.256,.27],[.09,.245,.24],[.16,.19,.205]],pants,.036)
 cloth(k,[[-1.31,.133,.141],[-1.22,.177,.166],[-1.135,.204,.19,0,0,.045],[-1.07,.162,.168,0,0,.036],[-.95,.186,.176],[-.46,.188,.2,-.029],[-.19,.17,.177],[-.11,.20,.20,0,0,.047],[.01,.179,.19],[.122,.133,.137]],pants,.043)
 cloth(k,[[-1.46,.14,.14],[-1.29,.155,.16],[-1.26,.14,.15]],black)
 let pocket=joint(l,s*.198,-.74,.061);pocket.rotation.y=s*1.21
 for(let [y,b,z] of [[0,.36,0],[.145,.10,.026]]){let o=mesh(pocket,new T.BoxGeometry(.278,b,.064),0x3e354b,.004);o.position.set(0,y,z)}
 cloth(shoe,[[-.415,.192,.354,.1],[-.395,.211,.38,.11],[-.313,.212,.378,.11],[-.289,.2,.363,.11]],0xe8dfed)
 cloth(shoe,[[-.31,.205,.37,.11],[-.225,.20,.365,.11],[-.17,.191,.324,.083],[-.085,.17,.207,0],[.10,.16,.18],[.115,.122,.14]],black)
 for(let i=0;i<4;i++)for(let d of [-1,1]){let y=-.14+i*.05,z=.309-i*.044;line(shoe,[[d*.087,y,z], [0,y+.019,z+.009],[-d*.087,y+.035,z-.034]],.009,0xd3c8e1)}
 }
 const pelvis=ball(root,0,3.407,0,.445,.293,.251,pants)
 ball(head,0,0,0,.399,.412,.399,black,.009)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
 const ctx=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 let plane=new T.SphereGeometry(1,96,64,0,pi),uv=plane.attributes.uv,xyz=plane.attributes.position
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+xyz.getX(i)*.5,.5+xyz.getY(i)*.5)
 mesh(head,plane,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),0).scale.set(.402,.415,.402)
 const names='Neutral|Calm|Focused|Serious|Confident|Smirk|Grin|Cocky|Annoyed|Irritated|Angry|Rage|Shout|Determined|Battle ready|Shocked|Surprised|Confused|Curious|Thinking|Suspicious|Disgusted|Sick|Embarrassed|Flustered|Blushing|Awkward|Nervous|Scared|Panic|Sad|Hurt|Tired|Sleepy|Bored|Relieved|Happy|Laughing|Crying|Menacing'.split('|')
 // Upper inner and outer corners, upper arch, lower arc, iris centre and radius.
 // Coordinates in hundredths of the head radius, viewer's left eye first.
 // Landmarks in face-local coordinates. Roll is applied ONCE to the complete drawing.
 const roll=[0,-2,-6,0,-8,-10,-10,-13,-4,0,-4,0,-12,-5,0,-4,-6,-4,-8,-6,-3,-5,-7,-6,-9,-6,-5,0,-5,-7,-4,-12,-4,-14,-7,-5,-9,-4,-3,0]
 const lids=[
 [22,11,0,20,18,10],
 [32,31,0,0,0,0],
 [27,4,0,20,18,10],
 [29,14,0,17,23,10],
 [27,6,0,16,18,9,25,3,1,19,18,9],
 [30,12,0,13,21,9,25,3,2,21,21,9],
 [19,12,11,9,14,8],
 [17,7,13,13,11,9],
 [24,19,0,17,21,10],
 [31,18,0,14,25,9],
 [35,3,0,19,23,9],
 [32,2,0,21,0,0],
 [16,1,8,13,8,5],
 [31,0,0,18,20,9],
 [35,3,0,17,0,0],
 [25,-8,19,24,10,6],
 [25,-13,21,26,8,7],
 [12,17,0,23,19,8,10,10,-2,24,19,8],
 [24,-4,17,19,12,7,25,-10,20,22,12,7],
 [24,10,0,18,18,9],
 [21,11,0,19,19,9],
 [25,16,0,15,21,8],
 [30,23,0,11,29,5],
 [22,17,0,18,22,9],
 [19,10,11,11,10,6],
 [24,18,0,17,23,9],
 [13,23,0,20,23,6],
 [19,12,0,22,22,8],
 [26,0,23,21,14,6],
 [11,-9,17,15,2,5],
 [20,26,-2,14,23,8],
 [27,11,0,0,0,0,25,10,-4,7,0,0],
 [24,19,0,16,21,10],
 [7,10,0,0,0,0],
 [14,15,0,16,16,10],
 [25,24,0,0,0,0],
 [23,21,0,0,0,0],
 [17,18,0,0,0,0],
 [8,15,0,0,0,0],
 [34,6,-3,10,0,0]
 ]
 function face(id=1,gaze=0,blink=0){
 const c=ctx,row=lids[id-1],is=(...list)=>list.includes(id)
 c.setTransform(5.12,0,0,5.12,512,512);c.clearRect(-100,-100,200,200);c.rotate(roll[id-1]*pi/180)
 const path=(d,color,stroke=0)=>{let p=new Path2D(d);c.fillStyle=c.strokeStyle=color;c.lineWidth=stroke||1;stroke?c.stroke(p):c.fill(p);return p}
 function dot(x,y,a,b,col){c.beginPath();c.ellipse(x,y,a,b,0,0,2*pi);c.fillStyle=col;c.fill()}
 c.save();c.translate(64,57);c.rotate(.68);c.fillStyle='#fa78af';c.fillRect(-5,-15,10,30);c.fillRect(-13,-6,26,12);c.restore()
 if(is(24,25,26)){for(let s of [-1,1]){
 const grad=c.createRadialGradient(35*s,44,0,35*s,44,32);grad.addColorStop(0,'#f74c805e');grad.addColorStop(1,'#df356100');dot(35*s,44,33,18,grad)
 for(let j=0;j<7;j++)path('M'+s*(13+j*5)+' 49l8 -13','#e75e90',.85)}}
 const brow={}
 for(let s of [-1,1]){
 c.save();c.scale(s,1)
 let [a,b,u,l,y,r]=row.slice(s===1&&row.length>6?6:0)
 brow[s]={a,b,u}
 let wide=is(16,17,18,19,29,30), glow=is(12,15,40), i=wide?12:16,o=wide?78:81,m=(i+o)/2,mid=(a+b)/2
 const white='#fffaff', dark='#0c0712'
 if(!l||blink>.94){
 let k=is(37,38)?-29:is(39)?18:10
 path('M'+i+' '+a+' Q48 '+(mid+k)+' '+o+' '+b+' Q48 '+(mid+k+(is(37,38,39)?19:8))+' '+i+' '+a,white)
 }else{
 u*=1-blink;l*=1-blink
 const round=is(16,17,29,30);if(round){a-=3;b+=4;u+=4*(1-blink);l+=4*(1-blink)}
 const top='M'+i+' '+a+' C'+(i+(round?4:13))+' '+(a+(b-a)*.24-u*1.34)+' '+(o-(round?6:17))+' '+(b+(a-b)*.23-u*1.34)+' '+o+' '+b
 const d=top+' C'+(o-(round?1:9))+' '+(b+(a-b)*.16+l*1.39)+' '+(i+(round?4:13))+' '+(a+(b-a)*.2+l*1.32)+' '+i+' '+a+'Z'
 if(glow){c.shadowBlur=56;c.shadowColor='#ce42ff'}
 path(d,glow?'#d276ff':dark,2.3)
 let mask=path(d,white);c.shadowBlur=0
 c.save();c.clip(mask)
 if(r){
 let x=43+s*(gaze+(is(20,21,28)?10:is(24,26)?-10:0))
 if(is(16,17,29))x=41+s*gaze
 if(id===19)x=44+s*(gaze+9)
 if(id===23)x=44+s*(gaze-6)
 x=Math.max(27,Math.min(x,63))
 let f=(x-i)/(o-i),base=a+(b-a)*f,curve=4*f*(1-f)
 y=Math.min(base+l*curve-2,Math.max(y,base-u*curve-r*.47))
 const ir=c.createLinearGradient(0,y-r,0,y+r);ir.addColorStop(0,'#442364');ir.addColorStop(.66,'#b18bd7');ir.addColorStop(1,'#e4c8ff')
 dot(x,y,r,r*1.21,'#361743');dot(x,y,r*.88,r*1.1,ir);dot(x,y-r*.08,r*.46,r*.76,'#23152f');dot(x-s*r*.39,y+r*.39,r*.185,r*.18,'white')
 }
 if(!glow)path(top,'#64427752',wide?14:11)
 c.restore()
 if(!glow){
 path(top+' L'+(o+4)+' '+(b-4)+' Q'+m+' '+(mid-u*2-4)+' '+(i-4)+' '+(a-1)+'Z',dark)
 if(wide||is(27,31,33))path('M14 '+(a-u-8)+' Q40 '+(mid-u*2-17)+' 72 '+(b-u-7),dark,1.15)
 }
 if(is(31,39)){dot(54,mid+l*.85,10,3,'#b3e4ff')}
 }
 if(id===39){let t=mid+9;path('M51 '+t+'q-2 16 1 30t-2 20l7 -6q-1 -13 0 -24t4 -20Z','#9dd8f9');dot(54,t,10,4,'#e4f6ff')}
 c.restore()
 }
 // Brows joined to the eyes (user 2026-12-17: "соединённые брови ... с глазом"): each brow grows out of its eye's outer corner and
 // arcs up and inward over the eye, a tapered light stroke. Its slope follows the lid row (inner a, outer b), so angry rows slope down
 // to the nose and sad rows slope up; blinks leave it in place.
 for(let s of [-1,1]){const {a,b,u}=brow[s],i=16,o=81,m=(i+o)/2,mid=(a+b)/2,lift=12+u*1.15
  const P0=[o+3,b-1],P1=[o-1,Math.max(-84,b-lift*1.25)],P2=[m+4,Math.max(-84,mid-lift*1.1)],P3=[i+4,Math.max(-84,a-lift*.85)]
  const bz=(t,k)=>(1-t)**3*P0[k]+3*(1-t)**2*t*P1[k]+3*(1-t)*t*t*P2[k]+t**3*P3[k],N=28,up=[],dn=[]
  for(let j=0;j<=N;j++){const t=j/N,x=bz(t,0),y=bz(t,1),th=.6+4.4*Math.sin(pi*Math.min(1,t*1.15))**.8*(1-.35*t);up.push([s*x,y-th]);dn.push([s*x,y+th*.25])}
  c.beginPath();up.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));dn.reverse().forEach(([x,y])=>c.lineTo(x,y));c.closePath()
  c.fillStyle=c.strokeStyle='#efe4f8';c.lineJoin='round';c.lineWidth=.8;c.fill();c.stroke()}
 // Mouth position follows the eye midpoint and local vertical axis.
 const mouthY={5:55,6:55,7:52,8:53,12:60,13:55,18:56,19:53,22:58,27:56,29:56,30:54,34:45,36:55,38:50}
 c.save();c.translate(0,mouthY[id]??56)
 // Half-width, curvature, corner lift, tension.
 const strokes=[
 [11,0],[10,1],[12,-1],[14,-1],[16,5,2],[18,6,3],[21,9,1],[22,11,2],[12,-2,1],[14,-3],
 [14,-4],[19,-4,0,2],[19,-7],[14,-1],[12,0],[6,-2],[7,-1],[8,-2,1],[7,1],[10,0,1],
 [11,-1],[14,-3,2,1],[12,-2,0,1.4],[9,1],[11,3,0,1],[11,3],[13,-1,1,2],[10,-1,0,1],[10,-4,0,1.8],[15,-6,0,2],
 [12,-4],[12,-3,1],[11,-1],[7,2],[10,0],[14,4],[18,8],[21,11],[13,-5,0,2],[11,0]]
 const [half,bend,lift=0,tension=0]=strokes[id-1]
 c.beginPath();c.lineCap='round';c.lineJoin='round'
 for(let j=0;j<=48;j++){
  const t=j/24-1
  const y=bend*(.5-t*t)-lift*t+tension*Math.sin(2*pi*t)
  if(j)c.lineTo(half*1.2*t,y);else c.moveTo(half*1.2*t,y)
 }
 c.strokeStyle='#efe4f8';c.lineWidth=2.8;c.stroke()   // was #b6a5c6, 1.45, half x1: too faint on the black head (user 2026-12-17)
 c.restore()
 if(is(23,25,27,28,30))path('M-68 -44q-13 24 0 20q6 -2 0 -20','#ddedff',1.5)
 if(is(10,12))for(let j=0;j<4;j++){c.save();c.translate(49,-35);c.rotate(j*pi/2-.3);path('M3 17Q2 2 17 3','#ff617b',3);c.restore()}
 if(is(16,18,37)){c.font='bold 34px sans-serif';c.fillStyle='#ffeaff';c.fillText(id===18?'?':'!',46,-32)}
 if(id===15){path("M-89 23l19 20 -13 3 21 9 -3 12 18 6M86 -45l-10 22 10 5 -6 12","#dd81ff",3)}
 if(id===23)for(let j=0;j<7;j++)path('M'+(24+6*j)+' -45l3 '+(31-j%3*5),'#9665bd',1)
 if(id===33)for(let s of [-1,1])path('M'+s*20+' 36q'+s*20+' 24 '+s*48+' 3','#110f17',1)
 tex.needsUpdate=true
 }
 body.rotation.z=-.036;body.rotation.y=.075;head.rotation.z=-.042;head.rotation.y=.065;face();return {root,body,head,pelvis,arms,legs,face,names}
}
