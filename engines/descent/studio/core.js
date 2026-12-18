// Studio core: renderer, depth pass and the cel post chain shared by every studio scene.
// Y up, metres, seconds. Generalised from ../scene.js (depth ink, defocus, glow, grade).
import * as T from 'three'
const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const FRAG=`
varying vec2 vUv;
uniform sampler2D base,depthTex;uniform vec2 res;uniform float near,far,focus,aperture,maxBlur,ink,inkFar,glow,glowCut,vignette,grain,time,flash,zoomBlur;
uniform vec3 lift,gain,inkColor;uniform vec2 zoomCenter;
float lin(float z){return near*far/(far-z*(far-near));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 px=1./res;float d=lin(texture2D(depthTex,vUv).x);
 // circle of confusion in pixels: thin-lens style, grows with |1/focus-1/d|
 float coc=clamp(aperture*abs(1./focus-1./d)*res.y,0.,maxBlur*res.y);
 vec3 sum=vec3(0.);float wsum=0.;vec3 bloom=vec3(0.);
 for(int i=0;i<16;i++){
  float k=float(i);vec2 o=vec2(sin(k*2.39996),cos(k*2.39996))*sqrt((k+.5)/16.);
  vec2 uv=vUv+o*coc*px;
  if(zoomBlur>0.){uv=mix(uv,zoomCenter,zoomBlur*k/15.*.06);}
  float dn=lin(texture2D(depthTex,uv).x);
  // keep sharp foreground from bleeding into a blurred background
  float w=dn<d-.3?smoothstep(0.,1.,aperture*abs(1./focus-1./dn)*res.y/max(coc,.001)):1.;
  w=max(w,.05);sum+=texture2D(base,uv).rgb*w;wsum+=w;
  vec3 b=texture2D(base,vUv+o*vec2(14.,14.)*px*1.8).rgb;bloom+=max(vec3(0.),b-glowCut);
 }
 vec3 col=sum/wsum+bloom/16.*glow;
 // ink: depth discontinuity, relative to depth so far set edges get thin lines
 float line=0.;
 for(int i=0;i<8;i++){
  float a=float(i)*.785398;vec2 o=vec2(cos(a),sin(a))*1.15*px;
  float dn=lin(texture2D(depthTex,vUv+o).x);
  line=max(line,smoothstep(.012,.05,(dn-d)/d));
 }
 float fade=1.-smoothstep(inkFar*.5,inkFar,d);
 line*=ink*mix(.45,1.,fade)*(1.-smoothstep(1.,4.,coc));
 col=mix(col,inkColor,line);
 // flash frames: 1 = line negative (navy, light lines), 2 = paper (cream, black lines)
 if(flash>.5&&flash<1.5){float l=max(line*1.4,smoothstep(.35,.9,length(col)*.0));col=mix(vec3(.03,.035,.09),vec3(.75,.82,1.),clamp(line*1.6,0.,1.));}
 if(flash>1.5){col=mix(vec3(.97,.92,.76),vec3(.04,.03,.05),clamp(line*1.8,0.,1.));}
 col=lift+col*gain;
 vec2 q=vUv-.5;col*=1.-vignette*dot(q,q)*2.;
 col+=grain*(hash(gl_FragCoord.xy+time*61.)-.5);
 gl_FragColor=vec4(max(col,0.),1.);
 #include <colorspace_fragment>
}`
export function studio(canvas,o={}){
 const W=canvas.width,H=canvas.height
 const renderer=new T.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true})
 renderer.setPixelRatio(1);renderer.shadowMap.enabled=!!o.shadows;renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(o.fov||40,W/H,o.near||.03,o.far||400)
 const rt=new T.WebGLRenderTarget(W,H,{samples:o.samples??4,type:T.HalfFloatType})
 rt.depthTexture=new T.DepthTexture(W,H);rt.depthTexture.type=T.FloatType
 const U={base:{value:rt.texture},depthTex:{value:rt.depthTexture},res:{value:new T.Vector2(W,H)},near:{value:cam.near},far:{value:cam.far},
  focus:{value:3},aperture:{value:0},maxBlur:{value:.012},ink:{value:.9},inkFar:{value:60},inkColor:{value:new T.Color('#0b0a1c')},
  glow:{value:.35},glowCut:{value:.72},vignette:{value:.32},grain:{value:.018},time:{value:0},flash:{value:0},zoomBlur:{value:0},
  zoomCenter:{value:new T.Vector2(.5,.5)},lift:{value:new T.Color(0,0,0)},gain:{value:new T.Color(1,1,1)}}
 const post=new T.ShaderMaterial({uniforms:U,vertexShader:VERT,fragmentShader:FRAG,depthTest:false,depthWrite:false})
 const pass=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),post))
 // screen-space overlay (accents, text) drawn after the post chain, in pixels: x 0..W, y 0..H (top down)
 const overlay=new T.Scene(),ocam=new T.OrthographicCamera(0,W,0,-H,-10,10)
 const api={renderer,scene,cam,overlay,W,H,uniforms:U,
  set(p){for(const k in p){const u=U[k];if(!u)throw Error('post: unknown '+k);if(u.value?.isColor)u.value.set(p[k]);else if(u.value?.isVector2)u.value.set(...p[k]);else u.value=p[k]}},
  frame(t){U.time.value=t;U.near.value=cam.near;U.far.value=cam.far;cam.updateMatrixWorld()
   renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null)
   renderer.autoClear=true;renderer.render(pass,ortho);renderer.autoClear=false;renderer.render(overlay,ocam);renderer.autoClear=true},
 }
 return api
}
// Deterministic helpers used by every studio module.
export const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const sat=x=>Math.min(1,Math.max(0,x)),mix=(a,b,p)=>a+(b-a)*p
export const smooth=(t,a,b)=>{const q=sat((t-a)/(b-a));return q*q*(3-2*q)}
export const smoother=(t,a,b)=>{const q=sat((t-a)/(b-a));return q*q*q*(q*(q*6-15)+10)}
export function rng(seed){return()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
// value noise, smooth, deterministic
export function noise1(x,seed=0){const i=Math.floor(x),f=x-i,h=n=>{const s=Math.sin((n+seed*57.1)*127.1)*43758.5453;return s-Math.floor(s)};const u=f*f*(3-2*f);return mix(h(i),h(i+1),u)*2-1}
