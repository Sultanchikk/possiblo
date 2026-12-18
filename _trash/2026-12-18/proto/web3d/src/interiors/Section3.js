// Z up, metres. Batch the fixed architecture by surface type.
function location417(spec){
  const root=new THREE.Group(),clock={value:0},random=rng(10417),updates=[];
  const hall=spec.set==='industrial',warm=spec.lighting==='sunset';
  const batches=new Map(),dummy=new THREE.Object3D();
  function box(x,y,z,w,d,h,color,lit=false,angle=0){
    const key=lit?'led':'steel';
    if(!batches.has(key))batches.set(key,[]);
    dummy.position.set(x,y,z);dummy.rotation.set(angle,0,0);dummy.scale.set(w,d,h);dummy.updateMatrix();
    batches.get(key).push([dummy.matrix.clone(),hex(color)]);
  }
  function add(geometry,material,x,y,z){
    const m=new THREE.Mesh(geometry,material);root.add(m);m.position.set(x,y,z);return m;
  }
  const noise=`
    float hash(vec2 p){return fract(sin(dot(p,vec2(27.13,71.97)))*4375.47);}
    float wash(vec2 p){vec2 i=floor(p),u=smoothstep(0.,1.,fract(p));
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
  `;
  if(hall){
    const floor=new Reflector(new THREE.PlaneGeometry(24,13),{textureWidth:512,textureHeight:256,clipBias:.002,multisample:0});
    root.add(floor);
    const mat=floor.material;
    mat.vertexShader='varying vec2 slab;\n'+mat.vertexShader.replace('vUv =','slab=position.xy; vUv =');
    mat.fragmentShader=noise+'varying vec2 slab;\n'+mat.fragmentShader.replace(/vec4 base = texture2DProj[^;]+;\s*gl_FragColor = [^;]+;/,`
      float grit=wash(slab*4.)*.6+wash(slab*vec2(14.,70.))*.4;
      vec2 p=vUv.xy/vUv.w+vec2(0.,.009*(grit-.5));
      vec3 mirror=vec3(0.);
      for(int i=-2;i<=2;i++)mirror+=texture2D(tDiffuse,p+vec2(0.,float(i)*.004)).rgb*.2;
      vec2 q=abs(fract(slab/1.6+.5)-.5);
      float seam=1.-smoothstep(.002,.002+fwidth(q.x)+fwidth(q.y),min(q.x,q.y));
      vec3 stone=vec3(.22,.29,.39)*(.75+grit*.34+.16*wash(slab*.8));
      gl_FragColor=vec4(mix(stone,mirror,.19+.28*grit)*(1.-.38*seam),1.);
    `);
    const dark='#263447',rim='#76889e',led='#9defff';
    box(-10,0,3.8,.3,13,7.6,dark);box(0,0,7.5,24,13,.3,dark);
    for(let j=-6;j<=6;j++)box(-9.8,j,3.5,.17,.94,7,j%2?'#526479':'#485970');
    for(const side of [-1,1]){
      const y=side*5.8;
      box(0,y,3.75,23,.2,7.5,dark);
      for(let x=-9;x<=10;x+=2){
        box(x,y*.975,5.41,1.83,.13,2.5,'#b6dcff',true);
        for(let n=0;n<4;n++)box(x,y*.95,4.25+n*.72,1.97,.08,.055,dark);
        box(x,y*.95,5.42,.05,.08,2.5,dark);
        box(x-1,y*.94,3.65,.21,.48,7.3,rim);
        box(x,0,7.1,.25,11.2,.32,rim);
        box(x,side*2.2,6.9,.16,3,.09,led,true);
        // Recessed capsules, stepped cowl, slanted shoulders, inset mattress and status rail.
        for(const [dy,z,w,d,h,c] of [[0,.27,1.66,2.65,.5,dark],[0,.55,1.79,2.87,.18,rim],[0,.67,1.45,2.47,.12,'#dfe4fa'],[.92,.8,1.08,.55,.19,'#b7cddd'],[1.26,1.16,1.76,.24,1.23,dark],[1.11,1.41,1.51,.12,.4,'#101928'],[-1.44,.43,1.14,.08,.08,led]]){
          box(x,side*(3.7+dy),z,w,d,h,c,c===led);
        }
        for(const a of [-1,1]){
          box(x+a*.79,side*3.7,.8,.13,2.68,.28,'#455871');
          box(x+a*.79,side*4.7,1.22,.15,.22,1.1,rim,-side*.34);
          box(x+a*.69,side*2.5,.24,.16,.35,.47,dark);
        }
        for(let i=0;i<6;i++)box(x-.5+i*.18,side*4.72,1.43,.11,.04,.085,i===0?'#ff634a':led,true);
        box(x,side*1.91,.008,1.92,.038,.012,led,true);
        for(let k=0;k<3;k++)box(x,side*5.28,2.7+k*.24,2,.18,.15,rim);
      }
      box(-9.55,side*1.23,1.65,.32,2.43,3.3,'#29364c');
      box(-9.34,side*2.33,1.7,.1,.075,3.29,led,true);
    }
    box(-9.49,0,4.22,.4,7.9,1.4,'#101623');
    const tx=texCanvas(1024,160,()=>{}),ctx=tx.image.getContext('2d');
    const timer=add(new THREE.PlaneGeometry(7.6,1.18),new THREE.MeshBasicMaterial({map:tx}),-9.27,0,4.22);
    timer.rotation.set(Math.PI/2,0,Math.PI/2,'ZXY');timer.layers.enable(2);
    updates.push(t=>{
      const sec=Math.max(0,86400-Math.floor(t));
      const digits=[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,'0')).join(':');
      ctx.fillStyle='#0b1522';ctx.fillRect(0,0,1024,160);ctx.fillStyle='#ff725b';ctx.font='bold 130px monospace';ctx.textAlign='center';ctx.fillText('RUN '+digits,512,126);
      ctx.fillStyle='#111a2844';for(let y=0;y<160;y+=5)ctx.fillRect(0,y,1024,1);tx.needsUpdate=true;
    });
    // Layered window volumes with soft edges and altitude falloff.
    for(let j=-8;j<=8;j+=3){
      const shaft=add(new THREE.PlaneGeometry(1.64,12),new THREE.ShaderMaterial({
        transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
        vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:'varying vec2 u;void main(){float a=smoothstep(0.,.15,min(u.x,1.-u.x));gl_FragColor=vec4(.54,.8,1.,a*(.045+.13*u.y)*smoothstep(0.,.19,u.y));}'
      }),j,0,2.74);shaft.rotation.x=.53;
    }
  }else{
    const sky=add(new THREE.SphereGeometry(88,40,24),new THREE.ShaderMaterial({
      side:THREE.BackSide,uniforms:{clock,warm:{value:+warm}},
      vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:noise+`varying vec3 p;uniform float clock,warm;
        void main(){vec3 d=normalize(p);vec2 uv=d.xy/(.23+max(.0,d.z))*1.4;
        float cloud=wash(uv+clock*.022)+.4*wash(uv*3.)+.2*wash(uv*8.);
        vec3 c=mix(mix(vec3(.64,.83,1.),vec3(1.,.51,.24),warm),vec3(.085,.23,.41),smoothstep(-.08,.53,d.z));
        c=mix(c,vec3(1.,.86,.69),smoothstep(.84,.9,cloud)*.68);
        float l=distance(d,normalize(vec3(-1.,.33,.23)));
        gl_FragColor=vec4(c+vec3(1.,.68,.31)*(.095/(l+.06)+1.-smoothstep(.057,.061,l)),1.);}`
    }),0,0,0);
    add(new THREE.PlaneGeometry(100,100),flatM(warm?'#818342':'#64844b'),0,0,-.014);
    for(let i=0;i<92;i++){
      const a=random()*6.28,r=11+random()*26,h=(1+random()*5)*(.9+.55*Math.sin(3*a))*(Math.cos(a)<-.78?.36:1);
      const cliff=add(new THREE.DodecahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:['#535d75','#74879b','#727384'][i%3],flatShading:true}),Math.cos(a)*r,Math.sin(a)*r,-.4);
      cliff.material.color.lerp(hex("#c6b2a1"),.42);cliff.scale.set(2+random()*3,2+random()*3,h);cliff.rotation.z=a;
    }
    const blade=new THREE.BufferGeometry();
    blade.setAttribute('position',new THREE.Float32BufferAttribute([-.023,0,0,.023,0,0,-.015,0,.46,.015,0,.46,.035,0,1],3));
    blade.setIndex([0,1,2,2,1,3,2,3,4]);
    const grass=new THREE.InstancedMesh(blade,new THREE.ShaderMaterial({
      uniforms:{clock,warm:{value:+warm}},side:THREE.DoubleSide,
      vertexShader:`uniform float clock;varying float h,w,shade;
        void main(){vec4 p=instanceMatrix*vec4(position,1.);
        shade=smoothstep(.12,1.,length((p.xy+vec2(-.28,.09))*vec2(1.,2.6)));h=position.z;w=sin(p.x*1.5+p.y*.7-clock*3.)+.45*sin(p.y*4.-clock*4.);
        p.xy+=vec2(.16,.067)*h*h*(.67+w)*min(1.,p.z*5.);
        gl_Position=projectionMatrix*modelViewMatrix*p;}`,
      fragmentShader:`varying float h,w,shade;uniform float warm;
        void main(){vec3 c=mix(vec3(.043,.117,.074),mix(vec3(.38,.65,.18),vec3(.92,.56,.13),warm),.24+.3*step(.43,h)+.29*step(.8,h)+.12*w);
          gl_FragColor=vec4(c*(.49+.51*shade),1.);}`
    }),26000);
    for(let i=0;i<grass.count;i++){
      const a=random()*6.28,r=.23+random()**1.4*15;
      dummy.position.set(Math.cos(a)*r,Math.sin(a)*r,-.018);
      dummy.scale.set(.64+random()+r*.27,1,(.14+random()*.35)*Math.min(1,r*.85));dummy.rotation.set(0,0,random()*6.28);
      dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);
    }
    grass.userData.skipAux=true;root.add(grass);
    for(let i=0;i<5;i++){
      const fog=add(new THREE.PlaneGeometry(48,2.5+i*.35),new THREE.ShaderMaterial({
        uniforms:{clock},transparent:true,side:THREE.DoubleSide,depthWrite:false,
        vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:noise+`uniform float clock;varying vec2 u;void main(){float n=wash(u*vec2(18.,3.)+clock*.06);
        gl_FragColor=vec4(1.,.81,.63,.27*smoothstep(0.,.2,u.y)*(1.-smoothstep(.26,.62+n*.4,u.y)));}`
      }),-4-3*i,0,.69);fog.rotation.set(Math.PI/2,0,Math.PI/2,'ZXY');
    }
  }
  for(const [key,list] of batches){
    const lit=key==='led',batch=new THREE.InstancedMesh(new THREE.BoxGeometry(),lit?flatM('#ffffff'):new THREE.MeshLambertMaterial(),list.length);
    list.forEach(([m,c],i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,c);});
    if(lit)batch.layers.enable(2);root.add(batch);
  }
  root.userData.tick=t=>{clock.value=t;updates.forEach(fn=>fn(t));};
  return {root};
}
