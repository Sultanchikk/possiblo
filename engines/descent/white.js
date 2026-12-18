import * as T from 'three'
// The portrait is drawn in local head coordinates. The light is in view space.
export function cel(portrait=false,shirt=false){
 const mat=new T.ShaderMaterial({
 uniforms:{exert:{value:0},blink:{value:0},focus:{value:0}},
 vertexShader:`attribute vec3 chart; varying vec3 N,V,P,Q;
 void main(){
 vec4 view=modelViewMatrix*vec4(position,1.);
 Q=chart;V=-view.xyz;N=normalMatrix*normal;P=position;
 gl_Position=projectionMatrix*view;}`,
 fragmentShader:`varying vec3 N,V,P,Q;
 uniform float blink,focus,exert;
 float ink(float dist){float aa=max(fwidth(dist)*.65,.001);return 1.-smoothstep(-aa,aa,dist);}
 float disc(vec2 p,float r){return ink(length(p)-r);}
 float stroke(vec2 p,float w,float r){p.x-=clamp(p.x,-w,w);return disc(p,r);}
 float penLine(vec2 p,vec2 a,vec2 b,float thickness){
 vec2 ab=b-a;float k=clamp(dot(p-a,ab)/dot(ab,ab),0.,1.);
 float aa=clamp(fwidth(p.y),.001,.049);
 float width=thickness*(.16+.84*sin(k*3.14159));
 return 1.-smoothstep(width-aa*.55,width+aa*.55,length(p-a-k*ab));
 }
 void main(){
 vec3 n=normalize(N);float edge=abs(dot(normalize(V),n));
 vec3 dark=vec3(.010,.006,.025);
 vec3 lit=${shirt?'vec3(.51,.57,.67)':'vec3(.775,.783,.895)'};
 vec3 shade=${shirt?'vec3(.166,.164,.275)':'vec3(.221,.162,.395)'};
 float lum=dot(n,normalize(vec3(.71,.64,.48)));
 vec3 col=mix(shade,lit,smoothstep(-.18,-.16,lum));
 col+=vec3(.071,.043,.019)*max(lum,0.);
 col=mix(col,vec3(.95,.55,.32),smoothstep(.88,.99,n.x)*.51);
 col=mix(dark,col,smoothstep(.169,.225,edge));
 // Anatomical strokes in transported cross-section coordinates.
 vec2 q2=vec2(Q.x,Q.z*3.);
 float mark=0.;
 #ifdef LEG
 mark=penLine(q2,vec2(-.52,.91),vec2(-.26,1.17),.027)
 +penLine(q2,vec2(-.26,1.17),vec2(.28,1.21),.021)
 +penLine(q2,vec2(.54,1.27),vec2(.42,1.73),.023)
 +penLine(q2,vec2(.36,1.84),vec2(.21,2.34),.017)
 +penLine(q2,vec2(-.6,2.67),vec2(-.31,2.78),.022);
 col*=mix(.7,1.,smoothstep(.18,.28,Q.z));
 #endif
 #ifdef ARM
 mark=penLine(q2,vec2(-.5,1.18),vec2(.18,1.30),.024)
 +penLine(q2,vec2(.16,1.32),vec2(.45,1.07),.021)
 +penLine(q2,vec2(-.6,1.51),vec2(-.41,1.77),.025)
 +penLine(q2,vec2(-.41,1.77),vec2(-.27,2.34),.019)
 +penLine(q2,vec2(-.31,2.73),vec2(.4,2.82),.022);
 col*=mix(.55,1.,smoothstep(.16,.29,Q.z));
 #endif
 #ifdef SLEEVE
 mark=penLine(q2,vec2(-.73,.94),vec2(-.43,2.25),.03)
 +penLine(q2,vec2(.38,1.32),vec2(.68,1.95),.025);
 #endif
 #ifdef PALM
 mark=penLine(q2,vec2(-.42,1.),vec2(.04,1.66),.035)
 +penLine(q2,vec2(-.52,1.94),vec2(.51,1.77),.032);
 #endif
 #ifdef BORDER
 col=vec3(.53,.59,.72);
 #endif
 col=mix(col,dark,.63*clamp(mark,0.,1.));
 #ifdef PORTRAIT
 if(P.z>.32){
 vec2 p=vec2(abs(P.x)-.332,P.y);
 float brow=stroke(vec2(p.x,p.y-.325+.073*exert+.42*p.x*p.x-p.x*mix(-.16,.34,focus)),.113,.028);
 col=mix(col,dark,brow);
 vec2 q=p-vec2(0.,-.006);
 float height=max(.025,1.-blink);
 q.y/=height;
 float outer=length(q/vec2(.127,.166))-1.;
 float iris=ink(max(outer,q.y-.084));
 vec3 eye=mix(vec3(.21,.30,.44),dark,smoothstep(-.144,-.022,q.y));
 eye=mix(eye,dark,disc(q-vec2(0.,.019),.095));
 eye=mix(eye,vec3(1.),disc(q-vec2(.044,.041),.036));
 eye=mix(eye,vec3(.92,.97,1.),disc(q-vec2(-.044,-.054),.014));
 eye=mix(eye,dark,smoothstep(-.1,-.02,outer));
 col=mix(col,eye,iris);
 float lid=stroke(vec2(p.x,p.y-.083*height+.021*blink-p.x*p.x*blink*2.4),.131,.021);
 col=mix(col,dark,lid);
 float line=stroke(vec2(p.x,p.y+.2-p.x*p.x*1.95),.084,.0065);
 col=mix(col,vec3(.16,.12,.25),line*(1.-blink)*.61);
 vec2 mouth=vec2(P.x,P.y+.313-.65*P.x*P.x);
 col=mix(col,dark,stroke(mouth,.052+.047*exert,.018+.048*exert));
 col=mix(col,vec3(.98,.94,1.),exert*stroke(mouth-vec2(0.,.021),.074,.013));
 for(int i=0;i<3;i++){
 vec2 h=p-vec2(.014+float(i)*.046,-.203);
 col=mix(col,vec3(.32,.24,.42),.54*exert*stroke(vec2(h.y,h.x+.56*h.y),.035,.005));
 }
 }
 #endif
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`})
 if(portrait)mat.defines={PORTRAIT:1}
 return mat
}
