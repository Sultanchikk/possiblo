import * as Lens from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const screenVertex417='varying vec2 uv0; void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
export function SobelDoFComposer(gl:Lens.WebGLRenderer,scene:Lens.Scene,cam:Lens.PerspectiveCamera,w:number,h:number){
  const normal=new Lens.MeshNormalMaterial(),black=new Lens.MeshBasicMaterial({color:0});
  const surface=new Lens.WebGLRenderTarget(w,h,{depthTexture:new Lens.DepthTexture(w,h)});
  const mask=new EffectComposer(gl,new Lens.WebGLRenderTarget(w/2,h/2,{type:Lens.HalfFloatType}));
  mask.renderToScreen=false;
  const glow=new UnrealBloomPass(new Lens.Vector2(w/2,h/2),.54,.4,.32);
  mask.addPass(new RenderPass(scene,cam));mask.addPass(glow);
  const fx=new EffectComposer(gl,new Lens.WebGLRenderTarget(w,h,{type:Lens.HalfFloatType,samples:4}));
  fx.addPass(new RenderPass(scene,cam));
  const edge=new ShaderPass({
    uniforms:{tDiffuse:{value:null},normals:{value:null},depthMap:{value:null},glowMap:{value:null},pixel:{value:new Lens.Vector2(1/w,1/h)},strength:{value:.55}},
    vertexShader:screenVertex417,
    fragmentShader:`
      varying vec2 uv0;uniform sampler2D tDiffuse,normals,depthMap,glowMap;
      uniform vec2 pixel;uniform float strength;
      vec4 sampleAt(float x,float y){
        vec2 p=uv0+pixel*vec2(x,y);
        float d=texture2D(depthMap,p).x;
        return vec4(texture2D(normals,p).rgb,-log(max(1.-d,.0004))*2.3);
      }
      void main(){
        vec4 a=sampleAt(-1.,1.),b=sampleAt(0.,1.),c=sampleAt(1.,1.);
        vec4 d=sampleAt(-1.,0.),f=sampleAt(1.,0.);
        vec4 i=sampleAt(-1.,-1.),j=sampleAt(0.,-1.),k=sampleAt(1.,-1.);
        vec4 dx=c+2.*f+k-a-2.*d-i,dy=a+2.*b+c-i-2.*j-k;
        float e=smoothstep(.42,1.9,sqrt(dot(dx,dx)+dot(dy,dy)));
        vec3 base=texture2D(tDiffuse,uv0).rgb;
        vec3 ink=mix(base,min(base,vec3(.0052,.006,.009)),strength*e);
        gl_FragColor=vec4(ink+texture2D(glowMap,uv0).rgb,1.);
      }`
  });
  edge.uniforms.normals.value=surface.texture;edge.uniforms.depthMap.value=surface.depthTexture;
  // r187 stores the isolated blurred mip composite here, before adding the bright source.
  edge.uniforms.glowMap.value=glow.renderTargetsHorizontal[0].texture;
  fx.addPass(edge);
  // Share the Sobel depth buffer with the stock BokehPass shader. No second depth draw.
  const bokeh=new BokehPass(scene,cam,{focus:2,aperture:.006,maxblur:.019});
  const lens=bokeh.materialBokeh;
  lens.defines.DEPTH_PACKING=0;
  lens.uniforms.tDepth.value=surface.depthTexture;
  lens.uniforms.aspect.value=w/h;
  const blur=new ShaderPass(lens,'tColor');fx.addPass(blur);
  const grade=new ShaderPass({
    uniforms:{pan:{value:new Lens.Vector2()},tDiffuse:{value:null},clock:{value:0},grain:{value:.018},vignette:{value:.24}},
    vertexShader:screenVertex417,
    fragmentShader:`
      varying vec2 uv0;uniform sampler2D tDiffuse;uniform float clock,grain,vignette;uniform vec2 pan;
      void main(){
        vec3 col=texture2D(tDiffuse,uv0).rgb;
        if(dot(pan,pan)>0.0000001){
          for(int i=1;i<=10;i++){
            vec2 offset=pan*float(i)*.1;
            col+=texture2D(tDiffuse,uv0-offset).rgb+texture2D(tDiffuse,uv0+offset).rgb;
          }
          col/=21.;
        }
        float r=length(uv0-.5);
        float noise=fract(52.982*fract(dot(gl_FragCoord.xy+clock*71.,vec2(.06711,.005837))))-.5;
        col*=1.-vignette*smoothstep(.18,.7,r);
        gl_FragColor=vec4(col+noise*grain*sqrt(max(col,vec3(.012))),1.);
      }`
  });
  fx.addPass(grade);fx.addPass(new OutputPass());
  function auxiliary(){
    const bg=scene.background,fog=scene.fog,prev=gl.getRenderTarget(),auto=gl.shadowMap.autoUpdate;
    const hidden:Lens.Object3D[]=[], saved:[Lens.Mesh,Lens.Material|Lens.Material[]][]=[];
    try{
      gl.shadowMap.autoUpdate=false;scene.background=new Lens.Color(0);scene.fog=null;
      scene.traverseVisible(obj=>{
        if(obj.userData.skipAux||obj instanceof Lens.Points||obj instanceof Lens.Sprite){hidden.push(obj);obj.visible=false;return;}
        if(!(obj instanceof Lens.Mesh))return;
        if((obj as Lens.Mesh & {isReflector?:boolean}).isReflector){hidden.push(obj);obj.visible=false;return;}
        const m=obj.material;
        if(!Array.isArray(m)&&(m.side===Lens.BackSide||m.transparent)){
          hidden.push(obj);obj.visible=false;return;
        }
        saved.push([obj,m]);obj.material=normal;
      });
      gl.setRenderTarget(surface);gl.clear();gl.render(scene,cam);
      for(const [obj,m] of saved)obj.material=obj.layers.isEnabled(2)?m:black;
      for(const obj of hidden)if(obj.layers.isEnabled(2))obj.visible=true;
      mask.render(0);
    }finally{
      for(const [obj,m] of saved)obj.material=m;
      for(const obj of hidden)obj.visible=true;
      scene.background=bg;scene.fog=fog;gl.shadowMap.autoUpdate=auto;gl.setRenderTarget(prev);
    }
  }
  return {
    pan:grade.uniforms.pan.value as Lens.Vector2,
    render(t:number,focus:number,aperture:number,config:{bloom:number,grain:number,vignette:number,ink:number,maxBlur:number}){
      glow.strength=config.bloom;edge.uniforms.strength.value=config.ink;
      grade.uniforms.clock.value=t;grade.uniforms.grain.value=config.grain;grade.uniforms.vignette.value=config.vignette;
      lens.uniforms.focus.value=focus;lens.uniforms.aperture.value=aperture;lens.uniforms.maxblur.value=config.maxBlur;
      lens.uniforms.nearClip.value=cam.near;lens.uniforms.farClip.value=cam.far;
      blur.enabled=aperture>0&&config.maxBlur>0;
      auxiliary();fx.render(0);
    },
    dispose(){
      normal.dispose();black.dispose();surface.dispose();bokeh.dispose();glow.dispose();
      edge.dispose();grade.dispose();fx.passes.at(-1)?.dispose();fx.dispose();mask.dispose();
    }
  };
}
