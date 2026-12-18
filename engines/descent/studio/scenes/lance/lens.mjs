import {T,ease} from './mesh.mjs'
export function lens(gl,scene,cam,update){
 const W=gl.domElement.width,H=gl.domElement.height
 const rt=new T.WebGLRenderTarget(W,H,{depthTexture:new T.DepthTexture(W,H),samples:0})
 const pass=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const blur=new T.WebGLRenderTarget(320,180,{depthBuffer:false}),bloom=new T.Scene()
 bloom.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{src:{value:rt.texture}},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D src;varying vec2 v;void main(){
 vec3 b=vec3(0.);vec2 r=vec2(1.,0.);
 for(int i=0;i<22;i++){
 float k=(float(i)+.5)/22.;r=mat2(-.73737,.67549,-.67549,-.73737)*r;
 vec3 p=texture2D(src,v+r*vec2(.027,.048)*k*k).rgb;
 b+=p*smoothstep(.43,.99,max(max(p.r,p.g),p.b))*(1.-k*.45);
 }
 gl_FragColor=vec4(b/17.,1.);
 }` })))
 const uniforms={bloomTex:{value:blur.texture},pulse:{value:0},warp:{value:0},image:{value:rt.texture},depthMap:{value:rt.depthTexture},focus:{value:1},amount:{value:1},flash:{value:0},stamp:{value:0}}
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D image,depthMap,bloomTex;uniform float pulse,warp;uniform float focus,amount,flash,stamp;varying vec2 v;
 vec3 readPx(vec2 p){return sRGBTransferOETF(texture2D(image,p)).rgb;}
 void main(){
 vec2 pixel=vec2(.00078125,.001388889);
 float d=texture2D(depthMap,v).x;float z=.015/(1.-d*(1.-.015/220.));
 float radius=amount*smoothstep(.12,.94,abs(1.-focus/z));
 vec3 center=readPx(v);
 vec3 sum=center,bright=max(center-.66,vec3(0.));
 if(flash>.5){
 float e=length(center-readPx(v+pixel*1.65))+length(center-readPx(v-pixel*1.65));
 vec3 a=vec3(.067,.061,.14),b=vec3(1.,.87,.61);
 float edge=smoothstep(.16,.29,e);
 gl_FragColor=vec4(mix(a,b,flash>1.5?1.-edge:edge),1.);return;
 }
 vec2 ray=vec2(1.,0.);
 for(int i=0;i<12;i++){
 ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
 vec3 col=readPx(v+(v-.5)*warp*float(i)*smoothstep(.18,.66,length(v-.5))+pixel*ray*(.51+radius*sqrt((float(i)+.6)/12.)));
 sum+=col;
 bright+=max(col-.62,vec3(0.));
 }
 vec3 result=mix(center,sum/13.,mix(.52,1.,smoothstep(.3,1.,radius)));
 vec3 halo=texture2D(bloomTex,v).rgb;
 result+=bright*.009+halo*.142*(1.-result*.68);
 result+=(texture2D(bloomTex,v+vec2(.048,0.)).rgb+texture2D(bloomTex,v-vec2(.048,0.)).rgb)*vec3(.031,.026,.025);
 float l=dot(result,vec3(.2126,.7152,.0722));
 result=mix(vec3(l),result,1.095);
 result=mix(result,result*result*(3.-2.*result),.135);
 result+=vec3(.005,.012,.026)*(1.-l);
 result+=pulse*vec3(1.,.71,.37)*(.27+.7*halo.r);
 
 result*=1.-.69*dot(v-.5,v-.5);
 result=pow(max(result,vec3(0.)),vec3(1.03,1.01,.975));
 result+=.017*(fract(sin(dot(gl_FragCoord.xy,vec2(11.35,42.22))+stamp)*5789.01)-.5);
 gl_FragColor=vec4(result,1.);}` })))
 return i=>{
 const optics=update(i)
 const clock=i; if(optics?.source!=null)i=optics.source
 const t=i/60
 uniforms.focus.value=t<1.2?2.92-.86*ease(t,0,1.2):t<2.2?3.1:t<4.25?.52:t<5.2?.71:t<7.02?1.5+2.1*ease(t,5.2,5.68):t<8.57?6:t<9.37?1.62-.68*ease(t,8.57,9.37):t<10.28?3.35-1.44*ease(t,9.37,10.16):t<11.37?4.2:t<12.39?3.1:3.35-.69*ease(t,12.39,14.4)
 uniforms.amount.value=t<1.2?5:t<2.2?2.6:t<5.2?11:t<7.02?2.2:t<8.57?.9:t<9.37?8:t<10.28?4.5:t<12.39?2.1:5.1
 uniforms.flash.value=[153,213,286,407,609,640,694].includes(i)?1:[154,214,287,408,610,641].includes(i)?2:0
 let kick=0
 for(const f of [153,213,286,407,437,609,640,694,718])if(i>=f)kick=Math.max(kick,Math.exp(-(i-f)/4.3))
 uniforms.pulse.value=kick*.63
 uniforms.warp.value=.007*kick+.0028*ease(t,6.61,6.82)*(1-ease(t,7.93,8.53))+.004*ease(t,10.18,10.47)*(1-ease(t,11.2,11.8))
 if(optics?.focus!=null){uniforms.focus.value=optics.focus;uniforms.amount.value=optics.amount}
 uniforms.stamp.value=clock*.31
 gl.setRenderTarget(rt);gl.render(scene,cam);gl.setRenderTarget(blur);gl.render(bloom,ortho);gl.setRenderTarget(null);gl.render(pass,ortho)
 }
}
