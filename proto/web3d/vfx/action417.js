// Analytic motion: frames can be rendered out of order.
function action417(options={}){
  const rand=rng(884), dummy=new THREE.Object3D();
  function batch(geo,mat,count){
    const obj=new THREE.InstancedMesh(geo,mat,count); obj.frustumCulled=false;
    obj.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(obj);return obj;
  }
  const cloud=batch(new THREE.IcosahedronGeometry(1,2),cel417('#D8DEE6','#8E9BAE'),112);
  if(options.stylizedSmoke){
    cloud.userData.skipAux=false;
    cloud.material.dispose();
    cloud.material=new THREE.ShaderMaterial({
      vertexShader:'varying float l;void main(){l=dot(normal,normalize(vec3(.3,-.37,.92))); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:'varying float l;void main(){gl_FragColor=vec4(mix(vec3(.27,.33,.43),vec3(.69,.74,.79),smoothstep(.21,.25,l)),1.);}'
    });
  }
  // Fill the complete cluster before drawing backfaces, so intersecting lobes hide internal contours.
  const hull=batch(cloud.geometry,inkMat(.023),cloud.count);
  hull.instanceMatrix=cloud.instanceMatrix;hull.renderOrder=2;
  const debris=batch(new THREE.TetrahedronGeometry(1),cel417('#9BA8B8','#232B38'),24);
  const sparks=batch(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({
    color:hex('#ffad49').multiplyScalar(3),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),42);
  sparks.layers.enable(2);
  const seeds=Array.from({length:cloud.count},()=>[rand(),rand(),rand(),rand()]);
  const flashMap=texCanvas(512,512,(c,w,h)=>{
    c.translate(256,256);
    for(const [color,k] of [['#101218',1],['#fff',.78]]){
      c.fillStyle=color;c.beginPath();
      for(let i=0;i<36;i++){
        const a=i*Math.PI/18,r=k*(i%2?42:110+rand()*145);
        c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
      }c.fill();
    }
  });
  const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:flashMap,depthWrite:false,depthTest:false}));
  flash.renderOrder=8;scene.add(flash);
  const trail=new THREE.BufferGeometry(), coords=new THREE.BufferAttribute(new Float32Array(26*3),3);
  trail.setAttribute('position',coords);
  const indices=[];
  for(let i=0;i<24;i+=2) indices.push(i,i+1,i+2,i+2,i+1,i+3);
  trail.setIndex(indices);
  const ribbon=new THREE.Mesh(trail,new THREE.MeshBasicMaterial({color:0xddeaff,side:THREE.DoubleSide,
    transparent:true,depthWrite:false,opacity:.66})); ribbon.frustumCulled=false;scene.add(ribbon);
  return (t,age,center,speed,dash)=>{
    const part=dash?'neck':'wrR';
    ribbon.visible=speed>.08;
    if(ribbon.visible){
      for(let i=0;i<=12;i++){
        const u=i/12,p=(options.pose??(time=>rig('K',time)))(Math.max(0,t-.145*u))[part],r=(1-u)*(dash?.117:.062)*speed;
        coords.setXYZ(i*2,p.x,p.y,p.z-r);coords.setXYZ(i*2+1,p.x,p.y,p.z+r);
      }
      coords.needsUpdate=true;
    }
    flash.visible=!options.noFlash&&age>=0 && age<.068;
    flash.position.copy(center);flash.scale.setScalar(.96-age*3);
    cloud.visible=hull.visible=options.smoke!==false&&age>=.04 && age<1.36;
    sparks.visible=options.debris!==false&&age>=0 && age<.36;debris.visible=options.debris!==false&&age>=0 && age<1;
    for(const obj of [cloud,sparks,debris]){
      if(!obj.visible)continue;
      for(let i=0;i<obj.count;i++){
        const [a,b,c,d]=seeds[i],angle=a*6.283,dx=Math.cos(angle),dz=Math.sin(angle);
        dummy.rotation.set(0,0,0);dummy.position.copy(center);
        if(obj===cloud){
          const f=Math.max(0,age-.04-b*.16),burst=(1-Math.exp(-10*f))*(options.stylizedSmoke?Math.sqrt(c):1);
          const r=(.085+.27*c)*(1-Math.exp(-12*f)*Math.cos(19*f))*(1-ss(clamp((age-.46)/.9,0,1)));
          dummy.scale.setScalar(Math.max(.0001,r));
          dummy.position.add(V3(.52+burst*(.8*dx+b),.77+(d-.5)*1.16,burst*(dz*.91-.36)+f*.32));
          dummy.position.z=Math.max(r*.69,dummy.position.z);
        }else{
          const spark=obj===sparks, dist=age*(spark?8:3.4)*(.36+c);
          dummy.position.add(V3(dx*dist,(b-.5)*dist,dz*dist-age*age*4.9));
          if(spark){ dummy.rotation.y=-angle;dummy.scale.set(.23*(1-age/.36),.005,.007); }
          else {dummy.rotation.set(age*8,b*18,age*13); dummy.scale.set(.092*d,.037,.052*d);}
          if(dummy.position.z<.02)dummy.scale.setScalar(0);
        }
        dummy.updateMatrix();obj.setMatrixAt(i,dummy.matrix);
      }
      obj.instanceMatrix.needsUpdate=true;
    }
  };
}
