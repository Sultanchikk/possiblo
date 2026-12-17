// compose417dof: compose417 (postprocessing/composer417.js, unchanged) plus a depth-of-field pass for long-lens close-ups.
// Include AFTER postprocessing/composer417.js (it reuses its imports). const grade = compose417dof(w, h); grade(t, speed, { focus: metres, aperture: px-scale, max: px at 720p }).
function compose417dof(w,h){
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
  fx.addPass(pass);
  // ---- depth of field (monk_crush c01: long-lens close-ups with a defocused background and rack focus)
  // Plan: CoC(px) = aperture * |1/zFocus - 1/z| * h (thin lens in view-space metres, z linearised from the depth buffer), clamped to maxBlur;
  // a 24-tap golden-angle gather; a tap counts only if its own CoC covers the distance (no sharp-on-blur halos); the in-focus pixel stays crisp.
  const dofPass=new ShaderPass({
    uniforms:{tDiffuse:{value:null},depthMap:{value:normals.depthTexture},px:{value:new THREE.Vector2(1/w,1/h)},
      focus:{value:2},aperture:{value:0},maxBlur:{value:14},backOnly:{value:1},near:{value:.1},far:{value:100},res:{value:h}},
    vertexShader:`varying vec2 vUv; void main(){ vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse,depthMap; uniform vec2 px; uniform float focus,aperture,maxBlur,backOnly,near,far,res;
    float lin(vec2 uv){ float d=texture2D(depthMap,uv).x; float z=d*2.-1.; return 2.*near*far/(far+near-z*(far-near)); }
    float coc(float z){ float d=1./focus-1./z; if(backOnly>.5) d=max(d,0.); return clamp(aperture*abs(d)*res,0.,maxBlur); }   // user 2026-12-17: blur only BEHIND the focus plane (never the face or anything in front)
    void main(){
      vec3 c0=texture2D(tDiffuse,vUv).rgb; float z0=lin(vUv), r0=coc(z0);
      if(aperture<=0.||r0<.6){ gl_FragColor=vec4(c0,1.); return; }
      vec3 acc=c0; float wsum=1.;
      for(int i=1;i<24;i++){ float fi=float(i), rr=sqrt(fi/24.)*r0, a=fi*2.39996;
        vec2 uv=vUv+vec2(cos(a),sin(a))*rr*px; float zi=lin(uv), ri=coc(zi);
        float w=(zi<z0-.05)?smoothstep(rr-1.,rr+1.,ri):1.;
        acc+=texture2D(tDiffuse,uv).rgb*w; wsum+=w; }
      gl_FragColor=vec4(acc/wsum,1.);
    }`
  });
  dofPass.uniforms.depthMap.value=normals.depthTexture;   // after construction: ShaderPass clones uniform textures (a cloned DepthTexture is empty)
  fx.addPass(dofPass);
  fx.addPass(new OutputPass());
  const black=flatM('#000000'), backdrop=hex('#000000');
  return (t,speed,dof)=>{
    dofPass.uniforms.aperture.value=dof?dof.aperture:0; if(dof){dofPass.uniforms.focus.value=dof.focus; dofPass.uniforms.backOnly.value=dof.front?0:1; dofPass.uniforms.maxBlur.value=(dof.max??14)*h/720;} dofPass.uniforms.near.value=cam.near; dofPass.uniforms.far.value=cam.far;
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
