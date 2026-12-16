function hall417(w,h){
  scene.background=hex('#4A586E'); scene.fog=new THREE.FogExp2('#7487a3',.032);
  const rand=rng(417);
  const steel=cel417('#4A586E','#232B38','#364459');
  const pale=cel417('#9BA8B8','#4A586E','#6E7F96');
  const dark=cel417('#303c51','#171f30');
  const panel=texCanvas(256,512,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,'#a8b1cd'); grad.addColorStop(.62,'#eef3ff'); grad.addColorStop(1,'#bbc4dc');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    for(let i=0;i<70;i++){c.fillStyle='rgba(40,53,79,.04)';c.fillRect(rand()*w,rand()*h,rand()*10,rand()*160);}
  });
  const wall=cel417('#8294ae','#37465f','#62728e',0,panel);
  function part(geo,m,x,y,z,light=false){
    const obj=new THREE.Mesh(geo,m); obj.position.set(x,y,z); scene.add(obj);
    obj.layers.enable(light?2:1); obj.receiveShadow=true; return obj;
  }
  const block=(x,y,z,a,b,c,m,lit)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z,lit);
  const beam=flatM('#dceaff',1.55), alarm=flatM('#C83232',3);
  for(const s of [-1,1]){
    for(let i=-4;i<=4;i++){
      const x=i*3,y=s*4;
      block(x,y,3,2.98,.24,6,wall);
      block(x-1.5,y-s*.18,3,.19,.32,6,dark);
      block(x-1.5,y-s*.36,1,.28,.12,2,steel);
      block(x,y-s*.15,4.19,2.55,.17,1.33,dark);
      for(let j=-2;j<=2;j++) block(x+j*.48,y-s*.25,4.2,.43,.05,1.08,beam);
      block(x,y-s*.27,3.56,2.66,.25,.08,pale);
      block(x,y-s*.17,.39,2.97,.18,.77,steel);
      block(x-1.5,0,5.78,.22,8,.32,dark);
      if(i%2===0){
        block(x+.68,y-s*.21,1.93,.76,.22,1.22,dark);
        block(x+.68,y-s*.34,1.94,.69,.06,1.13,steel);
        for(let j=0;j<6;j++)block(x+.68,y-s*.38,2.03+j*.06,.46,.035,.027,dark);
        block(x+.45,y-s*.38,1.65,.052,.048,.14,pale);
        for(const offset of [.49,.6,.71])block(x+offset,y-s*.21,2.96,.052,.07,.85,steel);
      }
      for(let j=0;j<4;j++)block(x-1.5,y-s*.39,1.33+j*.91,.24,.07,.046,pale);
      if(i%3===0) block(x-1.5,y-s*.37,2.5,.13,.08,.49,alarm,true);
    }
    for(const z of [.94,1.11,3.19,5.14]){
      part(new THREE.CylinderGeometry(.055,.055,27,12).rotateZ(Math.PI/2),steel,0,s*3.63,z);
    }
    block(s*13,0,3,.3,8,6,steel);
    for(let i=0;i<12;i++)block(s*12.78,0,.2+i*.34,.12,4.5,.31,wall);
    block(s*12.6,0,4.42,.1,3.6,.09,alarm,true);
  }
  block(0,0,6.1,27,8,.24,dark);
  const mirror=new Reflector(new THREE.PlaneGeometry(27,8),{textureWidth:w/2,textureHeight:h/2,color:0x8895a6});
  // One anisotropic five-tap filter in projected UV space, wider on dry concrete.
  const reflected=mirror.material;
  reflected.fragmentShader=reflected.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
    vec2 uvFloor = vUv.xy / vUv.w;
    vec2 spread = vec2(.0009,.0024)*(1.5+.7*sin(uvFloor.y*240.));
    vec4 base = texture2D(tDiffuse,uvFloor)*.32;
    base += .17*(texture2D(tDiffuse,uvFloor+spread)+texture2D(tDiffuse,uvFloor-spread)
      +texture2D(tDiffuse,uvFloor+spread*vec2(-1.,1.))+texture2D(tDiffuse,uvFloor+spread*vec2(1.,-1.)));
  `);
  scene.add(mirror); mirror.userData.mirror=true;
  const mask=texCanvas(1024,512,(c,w,h)=>{
    c.fillStyle='#bbb'; c.fillRect(0,0,w,h);
    for(let i=0;i<750;i++){
      c.fillStyle=rand()>.5?'rgba(246,250,255,.23)':'rgba(38,52,79,.17)';
      c.beginPath();c.ellipse(rand()*w,rand()*h,rand()*75,rand()*7,.08,0,7);c.fill();
    }
  });
  mask.wrapS=mask.wrapT=THREE.RepeatWrapping;mask.repeat.set(4,3);
  const floor=cel417('#96a6be','#47556d','#6e7f96');
  floor.transparent=true;floor.opacity=1-anime.reflection;floor.depthWrite=false;
  const floorCompile=floor.onBeforeCompile;
  floor.onBeforeCompile=sh=>{
    floorCompile(sh);sh.uniforms.breakup={value:mask};
    sh.fragmentShader='uniform sampler2D breakup;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',
      'diffuseColor.a=clamp(diffuseColor.a+(texture2D(breakup,vMask).g-.48)*1.5,.23,.98);\n#include <opaque_fragment>');
    sh.vertexShader='varying vec2 vMask;\n'+sh.vertexShader.replace('#include <begin_vertex>','vMask=uv*vec2(4.,3.);\n#include <begin_vertex>');
    sh.fragmentShader='varying vec2 vMask;\n'+sh.fragmentShader;
  };
  floor.customProgramCacheKey=()=>'417-floor';
  part(new THREE.PlaneGeometry(27,8),floor,0,0,.002).renderOrder=-2;
  for(let i=-9;i<=9;i++)block(i*1.4,0,.004,.012,8,.004,steel);
  for(let i=-3;i<=3;i++)block(0,i*1.2,.004,27,.012,.004,steel);
  for(const side of [-1,1])block(0,side*2.52,.005,27,.046,.004,pale);
  scene.add(new THREE.HemisphereLight(0xc9daff,0x696887,.69));
  const sun=new THREE.DirectionalLight(0xeaf3ff,1.64);
  sun.position.set(4,-3,7);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:20});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0003;
  scene.add(sun);
  const red=new THREE.PointLight(0xc83232,12,6);red.position.set(3,3,2);scene.add(red);
  const shafts=new THREE.MeshBasicMaterial({color:0xc9e5ff,transparent:true,opacity:.022,blending:THREE.AdditiveBlending,depthWrite:false});
  for(let i=-3;i<=3;i++){
    const ray=new THREE.Mesh(new THREE.CylinderGeometry(.68,1.32,6.4,24,1,true),shafts);
    ray.position.set(i*3-.53,1.36,2.11);ray.quaternion.setFromUnitVectors(V3(0,1,0),V3(1,4.8,4.2).normalize());scene.add(ray);
  }
  const dust=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:650},()=>V3(rand()*16-8,rand()*7-3.5,rand()*5))),
    new THREE.PointsMaterial({color:0xe6f1ff,size:.012,transparent:true,opacity:.49,depthWrite:false}));
  scene.add(dust);
  return t=>dust.position.set(.11*t,0,.07*Math.sin(t));
}
