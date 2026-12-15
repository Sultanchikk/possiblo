import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
function compose417(w,h){
  const normals=new THREE.WebGLRenderTarget(w,h);
  normals.depthTexture=new THREE.DepthTexture(w,h);
  const normalMat=new THREE.MeshNormalMaterial();
  const bloom=new EffectComposer(gl,new THREE.WebGLRenderTarget(w/2,h/2,{type:THREE.HalfFloatType}));
  bloom.renderToScreen=false;
  bloom.addPass(new RenderPass(scene,cam));
  bloom.addPass(new UnrealBloomPass(new THREE.Vector2(w/2,h/2),anime.bloom,.36,.08));
  const fx=new EffectComposer(gl,new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4}));
  fx.addPass(new RenderPass(scene,cam));
  const pass=new ShaderPass({
    uniforms:{tDiffuse:{value:null},normals:{value:null},depthMap:{value:null},
      glow:{value:null},px:{value:new THREE.Vector2(1/w,1/h)},speed:{value:0},tick:{value:0},
      ink:{value:anime.edge},grain:{value:anime.grain}},
    vertexShader:`varying vec2 vUv;
      void main(){ vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 vUv;
    uniform sampler2D tDiffuse,normals,depthMap,glow;
    uniform vec2 px;
    uniform float tick,speed,ink,grain;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
    vec4 surface(vec2 d){
      vec2 uv=vUv+d*px;
      float z=texture2D(depthMap,uv).x;
      return vec4(texture2D(normals,uv).rgb,-log(max(.0004,1.-z))*2.);
    }
    void main(){
      vec4 a=surface(vec2(-1,1)), b=surface(vec2(0,1)), c=surface(vec2(1,1));
      vec4 d=surface(vec2(-1,0)), f=surface(vec2(1,0));
      vec4 i=surface(vec2(-1,-1)), j=surface(vec2(0,-1)), k=surface(vec2(1,-1));
      vec4 gx=c+2.*f+k-a-2.*d-i, gy=a+2.*b+c-i-2.*j-k;
      float edge=smoothstep(.65,2.8,sqrt(dot(gx,gx)+dot(gy,gy)));
      vec3 col=texture2D(tDiffuse,vUv).rgb;
      col=mix(col,vec3(.005,.006,.01),edge*ink*texture2D(normals,vUv).a);
      col+=texture2D(glow,vUv).rgb*.61;
      vec2 q=vUv-.5;
      float r=length(q), stripe=hash(vec2(floor(atan(q.y,q.x)*221.),floor(tick*15.)));
      col+=speed*smoothstep(.90,1.,stripe)*smoothstep(.53-.28*stripe,.71,r)*.5;
      col*=1.-.32*smoothstep(.14,.69,r);
      col+=(hash(gl_FragCoord.xy+tick*73.)-.5)*grain*sqrt(max(col,vec3(.01)));
      gl_FragColor=vec4(col,1.);
    }`
  });
  pass.uniforms.normals.value=normals.texture;pass.uniforms.depthMap.value=normals.depthTexture;
  fx.addPass(pass);fx.addPass(new OutputPass());
  const black=flatM('#000000'), backdrop=hex('#000000');
  return (t,speed)=>{
    const bg=scene.background, fog=scene.fog, hidden=[], darkened=[];
    scene.background=null;scene.fog=null;gl.setClearColor(0,0);
    // Include actor depth as a transparent-black occluder for architecture edges.
    scene.traverseVisible(m=>{
      if(!m.isMesh && !m.isPoints && !m.isSprite)return;
      if(m.userData.mirror || m.material.transparent || m.material.side===THREE.BackSide){
        m.visible=false;hidden.push(m);return;
      }
      darkened.push([m,m.material]); m.material=m.layers.isEnabled(1)?normalMat:black;
    });
    gl.setRenderTarget(normals);gl.render(scene,cam);gl.setRenderTarget(null);
    for(const [m,mat] of darkened)m.material=m.layers.isEnabled(2)?mat:black;
    for(const m of hidden)if(m.layers.isEnabled(2))m.visible=true;
    scene.background=backdrop;bloom.render(0);
    for(const [m,mat] of darkened)m.material=mat;
    for(const m of hidden)m.visible=true;
    scene.background=bg;scene.fog=fog;
    pass.uniforms.glow.value=bloom.readBuffer.texture;
    pass.uniforms.tick.value=t;pass.uniforms.speed.value=speed;
    fx.render(0);g.drawImage(gl.domElement,0,0);
  };
}
