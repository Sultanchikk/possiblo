import {motor} from './motor.mjs'
import {min,max,T,V,mesh,box,ball,group,light,rng,PI,sin,cos,tube} from './mesh.mjs'
export function city(root){
 const glyphs={A:"010101111101101",I:"111010010010111",R:"110101110101101",U:"101101101101111",L:"100100100100111",M:"101111111101101",N:"110101101101101",E:"111100110100111",V:"101101101101010",O:"111101101101111",T:"111010010010010",X:"101101010101101"}
 const R=rng(101),city=group(root),cars=[],lots=[]
 // One instanced draw for the towers, frames, illuminated rooms and pavement.
 function B(c,x,y,z,w,h,d){lots.push([c,x,y,z,w,h,d])}
 root.background=new T.Color('#283457')
 root.fog=new T.FogExp2('#374669',.019)
 const sky=mesh(root,new T.SphereGeometry(149,32,18),new T.ShaderMaterial({side:T.BackSide,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;void main(){vec3 d=normalize(p);float m=length(d-normalize(vec3(-.44,.38,-1.)));gl_FragColor=vec4(mix(vec3(.36,.36,.52),vec3(.035,.053,.145),smoothstep(-.08,.55,d.y))+vec3(1.,.83,.58)*(.24*exp(-7.*m)+smoothstep(.051,.048,m)),1.);}`}))
 for(let side of [-1,1])for(let row=0;row<3;row++)for(let j=-7;j<=4;j++){
 const x=j*10+row*4,z=side*(11+row*10),h=8+R()*17+row*14,w=9.84
 B(['#1b2139','#141c35','#202039'][j%2?0:1],x,h/2,z,w,h,8)
 B('#10172d',x,h+.2,z,w+.3,.5,8.25);B('#273452',x+1,h+1,z,4,2,4)
 B('#f45258',x+3,h+.63,z-side*3,.14,.2,.16)
 for(let y=5;y<h-1;y+=2.15)for(let i=-3;i<=3;i++){
 if(row&&R()<.57)continue
 let lit=R()>.56?['#f2c08a','#9bbcef','#c7876f','#ffe1a5'][R()*4|0]:'#303957'
 B(lit,x+i*1.32,y,z-side*4.02,1.01,.96,.045)
 if(!row)B('#141a2c',x+i*1.32,y,z-side*4.06,.044,.98,.07)
 }
 if(row)continue
 let face=z-side*4.1,neon=j%2?'#ff9967':'#5cdfea'
 for(let i=-4;i<=4;i++){
 B('#161b2c',x+i*1.07,1.8,face,.99,3.1,.1)
 B(i%3?'#835260':'#ca8463',x+i*1.07,2.35,face-side*.08,.93,1.13,.06)
 B('#795058',x+i*1.07,1.2,face-side*.08,.93,1,.06)
 B('#ffc788',x+i*1.07,2.84,face-side*.15,.95,.07,.06)
 }
 const detail=rng(75+j*422+side*87)
 for(let n=-4;n<=4;n++){
 let tx=x+n*1.07
 for(let l=0;l<4;l++){
 let q=detail()*.76+.12
 B('#3d3546',tx-.38+l*.24,.63+q/2,face-side*.168,.193,q,.03)
 B(n%2?'#ffbc74':'#729caf',tx-.38+l*.24,.6+q,face-side*.19,.161,.043,.03)
 }
 if((n+j)%3===0){
 B('#1c2033',tx,2.63,face-side*.177,.016,.44,.03)
 B('#ffc789',tx,2.39,face-side*.226,.28,.098,.16)
 }
 }
 for(let i of [-1,1])B('#333754' ,x+4.8*i,2,face,.32,4,.54)
 B('#13162b',x,3.56,face,w,.91,.48);B(neon,x,3.18,face-side*.34,w-.45,.07,.13)
 const name=['NOVA','LUMEN','AURA','METRO','ION'][Math.abs(j+2)%5]
 for(let k=0;k<name.length;k++)[...glyphs[name[k]]].forEach((bit,h)=>{
 if(bit==='1')B(neon,x+(k-(name.length-1)/2)*.55+(h%3-1)*.103,3.63-(Math.floor(h/3)-2)*.103,face-side*.305,.104,.103,.083)
 })
 for(let u=-4;u<=4;u++){
 const tx=x+u*1.07
 B('#543c49',tx,1.76,face-side*.12,.93,.06,.06)
 B('#fbb274',tx,2.39,face-side*.13,.76,.032,.047)
 B('#693e4c',tx,.84,face-side*.12,.66,.23,.064)
 B('#3c3548',tx-.31,1.5,face-side*.135,.06,1.52,.034)
 B('#997366',tx+.27,2.11,face-side*.12,.23,.13,.04)
 }
 for(let u=-4;u<=4;u++)B('#484563',x+u,4.3,face,.12,.46,.44)
 B('#252842',x,.11,side*6,9.97,.22,2.45);B('#73728a',x,.2,side*4.79,9.93,.11,.17)
 for(let u=0;u<5;u++)B('#12192e',x-4+2*u,.227,side*6,.03,.008,2.25)
 B('#16172c',x+3.6,2.39,side*5.12,.085,4.72,.085)
 B('#333755',x+3.6,4.67,side*4.48,.14,.15,1.4)
 B('#fff4ce',x+3.6,4.57,side*4,.15,.08,.62)
 if(j>=-4&&j<=1){
 for(let k of [-1,1]){
 B('#10172c',x+4.34*k,2.96,face-side*.55,.084,1.06,.08)
 B('#141931',x+4.34*k,2.34,face-side*.56,.13,1.36,.84)
 for(let b=0;b<3;b++)B(neon,x+4.34*k,2.68-b*.263,face-side*.992,.117,.11,.047)
 }
 // Recessed canopy, downlights and curb hardware
 B('#191c2d',x,3.072,face-side*.55,9.68,.102,1.19)
 for(let n=-3;n<=3;n++){
 B('#ffe3b0',x+1.3*n,3.004,face-side*.85,.299,.038,.17)
 B('#23233b',x+1.3*n,.483,side*4.94,.083,.53,.083)
 B('#c49155',x+1.3*n,.686,side*4.94,.089,.061,.089)
 }
 B('#323149',x-3.53,.82,side*5.47,.74,1.16,.41)
 B('#151932',x-3.53,1.08,side*5.21,.69,.47,.18)
 B('#73cfed',x-3.53,1.12,side*5.111,.46,.15,.02)
 B('#121831',x+3.6,.53,side*5.12,.28,.72,.28)
 for(let b=0;b<9;b++)B('#111426',x+b*.07,.015,side*4.57,.036,.009,.24)
 for(let k=0;k<3;k++){
 const base=5.1+4.3*k
 B('#171a30',x+1.75,base,face-side*.28,3.21,.173,.86)
 for(let m=0;m<=9;m++)B('#16192e',x+.19+m*.346,base+.47,face-side*.64,.045,.91,.049)
 B('#4c4c6a',x+1.75,base+.88,face-side*.64,3.21,.053,.056)
 }
 light(city,neon,x,3.37,face-side*.55,2.16,.14)
 
 light(city,'#ffbc77',x+3.6,4.57,side*4,.92,.48)
 tube(city,'!#12162e',[[x-6.4,4.61,side*5.12],[x-1.4,4.03,side*5.12],[x+3.6,4.61,side*5.12]],.017)
 }
 }
 for(let j=-23;j<17;j++){
 for(let s of [-1,1])B('#b5a06d',j*2,.009,s*.089,2,.01,.035)
 for(let s of [-1,1])B('#838697',j*2,.009,s*2.75,1.17,.012,.055)
 }
 for(let i=-3;i<=3;i++){
 B('#b1a8a0',-8+i*.57,.013,0,.32,.01,8.65)
 }
 // Office curtain wall at the end of the street
 for(let i=-9;i<=9;i++)for(let j=0;j<12;j++){
 if(Math.abs(i)<=1&&(j===1||j===2))continue
 let z=i*1.78,y=1.25+j*2.5
 B('#11182d',-38.15,y,z,1,2.51,1.79)
 B(R()>.74?'#967266':'#293856',-37.61,y,z,.05,2.35,1.69)
 for(let q=0;q<5;q++)B(q%2?'#354463':'#405371',-37.55,y+.45+.1*q,z,.034,.029,1.66)
 B('#242c47',-37.54,y-.89,z,.04,.44,1.65)
 B('#5f7296',-37.54,y+1.14,z,.06,.036,1.65)
 for(let m=0;m<5;m++){
 const hh=R()*.66+.28
 B('#16233c',-37.54,y-.692+.5*hh,z-.67+m*.327,.04,hh,.3)
 if(R()>.63)B('#677799',-37.51,y-.78+hh,z-.67+m*.327,.02,.031,.18)
 }
 B('#0c172b',-37.47,y-1.21,z,.23,.102,1.77)
 B('#566687',-37.35,y-1.18,z,.022,.028,1.77)
 if(i%3===1){
 B('#151b32',-37.36,y,z+.79,.43,2.49,.27)
 B('#47507b',-37.125,y,z+.896,.046,2.49,.043)
 B('#e7bd8f',-37.119,y+.32,z+.784,.012,1.66,.018)
 }
 B('#161c31',-37.49,y,z+.87,.19,2.49,.065)
 }
 let inst=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),lots.length),o=new T.Object3D()
 lots.forEach(([c,x,y,z,w,h,d],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color(c))})
 city.add(inst)
 const road=mesh(city,new T.PlaneGeometry(135,22),new T.ShaderMaterial({
 vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 w;float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){vec2 p=w.xz;float grain=hash(floor(p*240.));float ripple=hash(floor(p*vec2(6.,95.)));vec3 view=normalize(w-cameraPosition);float n=p.x+(.5-ripple)*.52+view.x*1.4;
 float col=abs(mod(n+1.4,10.)-5.);float s=abs(p.y);
 vec3 light=mix(vec3(.18,.56,.84),vec3(1.,.54,.24),step(10.,mod(n+5.,20.)));
 vec3 a=vec3(.068,.082,.15)+grain*.04+(.12+.55*ripple)*light*(.16+.8*exp(-col*2.))*(.24+s*.15);
 a+=vec3(.48,.24,.12)*(.3+ripple)*exp(-2.*abs(mod(p.x,1.07)-.52))*smoothstep(1.,4.8,s)*.45;
 float lamp=abs(mod(n+1.4,10.)-5.);
 a+=vec3(.46,.31,.16)*exp(-lamp*5.)*(.22+ripple)*smoothstep(.15,4.2,s);
 float panel=step(.985,fract(p.x*.5+ripple*.002));
 a*=1.-.28*panel;
 float skyPatch=smoothstep(1.25,1.8,sin(p.y*3.+p.x*2.)+cos(p.x*2.6-p.y*3.7)+.3*ripple);
 a+=skyPatch*vec3(.095,.134,.186)*(.23+ripple);
 gl_FragColor=sRGBTransferEOTF(vec4(mix(a,vec3(.2,.26,.41),smoothstep(10.,65.,distance(w,cameraPosition))),1.));}`}))
 road.rotation.x=-PI/2
 for(let i=0;i<7;i++){
 const side=i%2?1:-1,x=-7-i*4.25,g=motor(i)
 city.add(g);g.position.set(x,.01,side*3.42);g.rotation.y=side<0?0:PI
 const shade=ball(city,new T.MeshBasicMaterial({color:'#060815',transparent:true,opacity:.84}),x,.027,side*3.42,2.45,.016,1.12)
 for(let d of [-1,1]){
 const l=light(city,d===1?'#6baeff':'#ff3328',x-side*d*2.26,.031,side*3.33,1,d===1?.41:.49)
 l.scale.set(.97,.027,1.61)
 }
 cars.push({g,x,side,shade})
 }
 return t=>{for(let {g,x,side,shade} of cars){
 g.visible=shade.visible=t>=7.02&&t<8.57||t>=5.2&&t<7.02&&x>-8||t>=9.37&&x<-25
 const u=min(1,max(0,(t-7.04+x*.017)/.93)),h=4*u*(1-u)
 const a=max(0,t-7.97+x*.017),shock=sin(a*27)*Math.exp(-a*7)
 g.position.y=.012+h*.79+.095*Math.abs(shock);g.position.z=side*(3.42+.24*u)
 g.rotation.z=side*h*.187;g.rotation.x=side*(h*.335+shock*.088)
 shade.material.opacity=.82-.49*h
 }}
}
