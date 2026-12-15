// Kinematic fabric shells. Coarse folds follow joint tension; secondary motion is
// reconstructed from the sampled parent trajectory so seek order doesn't matter.
const cloth417={flare:.042,folds:1,wind:.065,flutter:.019,sleeveLag:.26,cuffLag:.19,kneeGather:.011};
function fabricGrid417(mesh,rows,sides){
  const geometry=new THREE.BufferGeometry(),indices=[];
  const p=new THREE.BufferAttribute(new Float32Array((rows+1)*sides*3),3).setUsage(THREE.DynamicDrawUsage);
  for(let i=0;i<rows;i++)for(let k=0;k<sides;k++){
    const a=i*sides+k,b=i*sides+(k+1)%sides;
    indices.push(a,b,a+sides,b,b+sides,a+sides);
  }
  geometry.setAttribute('position',p);geometry.setIndex(indices);
  const old=mesh.geometry;
  for(const c of mesh.children)if(c.geometry===old)c.geometry=geometry;
  mesh.geometry=geometry;old.dispose();
  return sample=>{
    for(let i=0;i<=rows;i++){
      const ring=sample(i);
      for(let k=0;k<sides;k++){
        const v=ring(2*Math.PI*k/sides);
        p.setXYZ(i*sides+k,v.x,v.y,v.z);
      }
    }
    p.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
  };
}
// Fade the two edges of each fold to a point. Match the same local deformation as the fabric.
function foldLine417(parent){
  const g=new THREE.PlaneGeometry(1,1,22,1);
  const ink=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:parent.userData.creaseInk??0x5a627f,side:THREE.DoubleSide,
    transparent:true,opacity:.72,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
  parent.add(ink);
  const attr=g.attributes.position;
  return (sample,uniforms)=>{
    for(let i=0;i<23;i++){
      const u=i/22,[a,q,width]=sample(u);
      for(let j=0;j<2;j++){
        const p=sample.point(q+(j-.5)*width*Math.sin(u*Math.PI)**.72,a);
        const n=V3(Math.cos(a),Math.sin(a),0);
        const w=Math.max(0,1-p.distanceTo(uniforms.animeCenter.value)/uniforms.animeRadius.value)**uniforms.animeFalloff.value;
        p.addScaledVector(n,.0018+w*n.dot(uniforms.animeForce.value));
        p.addScaledVector(uniforms.animeHem.value,1-ease(p.z,-.3,-.035));
        attr.setXYZ(i+23*j,p.x,p.y,p.z);
      }
    }
    attr.needsUpdate=true;g.computeBoundingSphere();
  };
}
function wardrobe417(ch,springs){
  const o=ch.o,shirt=o.chest,body=fabricGrid417(shirt,42,64);
  const lines=Array.from({length:6},()=>foldLine417(shirt));
  const badge=shirt.children.find(c=>c.geometry.type==='PlaneGeometry'&&c.material.map);
  badge.geometry.dispose();badge.geometry=new THREE.PlaneGeometry(.19,.085,16,6);
  badge.position.setScalar(0);badge.rotation.set(0,0,0);
  const collar=shirt.children.find(c=>c.geometry.type==='TorusGeometry');
  collar.scale.set(1,1.13,.8);
  const limbs=['L','R'].map((s,i)=>{
    const sleeve=o['sleeve'+s];
    for(const child of sleeve.children)if(child.geometry!==sleeve.geometry)child.visible=false;
    const trouser=o['tg'+s];
    o['crop'+s].visible=false;
    return {s,side:i?-1:1,sleeve,trouser,arm:fabricGrid417(sleeve,25,36),leg:fabricGrid417(trouser,39,36)};
  });
  const bell=x=>Math.exp(-x*x);
  const {cos,sin}=Math;
  return (J,t,history,cfg,uniforms)=>{
    const inverse=shirt.quaternion.clone().invert();
    const local=v=>v.clone().sub(shirt.position).applyQuaternion(inverse);
    const velocity=J.hip.clone().sub(history(t-.083).hip).applyQuaternion(inverse).multiplyScalar(12);
    const wind=clamp(velocity.x/3,-1,1),flutter=.22+.78*Math.abs(wind);
    const lift={},thigh={},pull={},hips={};
    for(const {s} of limbs){
      const h=local(J['hj'+s]),k=local(J['kn'+s]),el=local(J['el'+s]),sh=local(J['sh'+s]);
      hips[s]=h;
      thigh[s]=clamp((k.x-h.x)*.42,-.092,.111);
      lift[s]=clamp((k.z-h.z+.4)*.53,0,.125);
      pull[s]=clamp((el.z-sh.z+.29)*2.2,0,1);
    }
    function tunic(q,a){
      const x=cos(a),y=sin(a),side=y>0?'L':'R';
      const low=(1-q)**2, edge=1-ease(q,0,.36), shoulder=ease(q,.86,1);
      const tension=pull[side], thighSide=Math.abs(y)*1.35;
      const wave=sin(4*a+7.5*t+q*1.7)+.51*sin(7*a-10*t+q*2);
      const arch=sin(a*3+.45+q*2.7);
      const crease=bell((q-.67-.13*x+.055*arch)/.034)*(.08+.92*y*y);
      const diagonal=bell((q-.38-.205*y-.03*arch)/.025)*bell((y-.25)/.54)*Math.max(0,x);
      const tuck=bell((q-.18-.096*y-.044*arch)/.045);
      const pleat=.007*sin(5*a+1.2*q+J.p.twist)+.004*sin(9*a-1.9*q+.42*wave);
      const drape=cloth417.folds*((1-q*.8)*pleat-.009*crease*(.6+tension)-.007*diagonal-.009*tuck+.006*low*wave*flutter);
      const rx=lerp(.126+cloth417.flare*low+drape,.073,shoulder);
      const ry=lerp(.177+.039*low+.014*ease(q,.65,.87)+drape,.087,shoulder);
      const liftLeg=lift[side]*edge*Math.max(0,x)*Math.min(1,thighSide+.25);
      const tail=-cloth417.wind*wind*low*(.57-.43*x);
      const ride=edge*(thigh[side]*(.26+.53*Math.abs(y))+.038*Math.max(0,x)*lift[side]/.125);
      const z=-.332+.635*q+low*(.009*arch+cloth417.flutter*flutter*wave+.028*tension)
        +liftLeg+.019*tension*bell((q-.58)/.25)*y*y;
      // Reserve clearance at both hip sockets. Blend smoothly into the open skirt.
      const p=V3(x*rx+tail+ride,y*ry+.022*low*J.p.roll,z);
      if(q<.45){
        const socket=hips[side],dy=p.y-socket.y;
        const gap=Math.sqrt(Math.max(0,.117**2-dy*dy));
        if(gap>0){
          const push=gap-Math.sign(x)*(p.x-socket.x);
          p.x+=Math.sign(x)*Math.max(0,push)*bell((p.z-socket.z)/.126)*ease(Math.abs(x),.16,.55);
        }
      }
      return p;
    }
    // Roll the open hem under. The two closely spaced rows above it form a sewn ridge.
    body(i=>a=>{
      const q=i<4?[0,0,.015,.023][i]:(i-3)/39;
      const p=tunic(q,a),offset=i===0?-.011:i===1?.002:i===2?.0025:i===3?-.0018:0;
      return p.add(V3(offset*cos(a),offset*sin(a),i===0?.01:0));
    });
    for(let i=0;i<lines.length;i++){
      const side=i%2?1:-1,back=i>=4,low=i===2||i===3;
      const tension=pull[side>0?'L':'R'];
      const line=u=>{
        const a=side*(low?1.38-.765*u:1.17-.68*u);
        const q=low?.15+.095*u+.047*sin(u*2.6+t*4)*flutter:
          .76-.14*u+.042*tension+.01*sin(2.9*t+side)*u+.005*sin(6*u);
        return [back?Math.PI-a:a,q,low?.007:.009];
      };
      line.point=tunic;
      lines[i](line,uniforms);
    }
    const bp=badge.geometry.attributes.position;
    for(let i=0;i<bp.count;i++){
      const u=i%17/16,v=Math.floor(i/17)/6;
      const pos=tunic(.815-v*.137,Math.PI+(u-.5)*1.06);
      bp.setXYZ(i,pos.x-.003,pos.y,pos.z);
    }
    bp.needsUpdate=true;badge.geometry.computeBoundingSphere();
    for(const {s,side,sleeve,trouser,arm,leg} of limbs){
      const sleeveInv=sleeve.quaternion.clone().invert();
      const sag=V3(0,0,-.021).applyQuaternion(sleeveInv);
      const armLag=springs.lag(t,f=>history(f)['el'+s],cfg).applyQuaternion(sleeveInv).multiplyScalar(cloth417.sleeveLag);
      const strain=pull[s];
      arm(i=>{
        const q=Math.min(i,23)/23;
        const z=-.074+q*(.292-.025*strain);
        const cap=Math.sqrt(Math.max(.001,1-Math.min(0,z/.074)**2));
        const rim=i===25?-.012:i===24?-.003:i===23?.002:i===22?-.003:0;
        return a=>{
          const gather=.008*bell((q-.58-.132*cos(a+.35*side))/.072);
          const r=cap*(.096+.009*q+rim+cloth417.folds*(.005*sin(4*a+q*2+t*.86)*q-gather));
          const p=V3(r*cos(a),r*sin(a),z+q*q*(.009*sin(3*a+side+t*4)*flutter-.009*strain*cos(a))-(i===25?.013:0));
          return p.addScaledVector(armLag,q*q).addScaledVector(sag,q*q);
        };
      });
      // One continuous pant leg crosses the bend. Anchor the top at the hip
      // and blend a rounded knee into a freely moving, gathered calf opening.
      trouser.position.setScalar(0);trouser.quaternion.identity();
      const hip=J['hj'+s],knee=J['kn'+s],ankle=J['an'+s];
      const up=knee.clone().sub(hip).normalize(),down=ankle.clone().sub(knee).normalize();
      const bend=clamp(1-up.dot(down),0,1.4);
      const lag=springs.lag(t,f=>history(f)['an'+s],cfg).multiplyScalar(cloth417.cuffLag);
      const begin=hip.clone().addScaledVector(up,-.052);
      const before=knee.clone().addScaledVector(up,-.098),after=knee.clone().addScaledVector(down,.098);
      const end=knee.clone().addScaledVector(down,.205-.025*bend);
      leg(i=>{
        const q=Math.min(i,37)/37;
        let center,axis;
        if(i<18){center=begin.clone().lerp(before,i/18);axis=up;}
        else if(i<30){
          const f=(i-18)/12;
          center=before.clone().lerp(knee,f).lerp(knee.clone().lerp(after,f),f);
          axis=up.clone().lerp(down,f).normalize();
        }else{center=after.clone().lerp(end,(Math.min(i,37)-30)/7);axis=down;}
        center.addScaledVector(lag,ease(q,.64,1));
        const right=axis.clone().cross(ap(J.Y,0,1,0)).normalize(),cross=axis.clone().cross(right);
        const rim=i===39?-.015:i===38?-.003:i===37?.002:i===36?-.004:0;
        return a=>{
          const ridge=sin(3*a+.67*side+q*4.2);
          const crease=bell((q-.66-.052*sin(a+.4))/.044)+.63*bell((q-.81+.038*cos(a))/.037);
          const fold=cloth417.folds*(.004*ridge-cloth417.kneeGather*crease*(.46+bend)*(.55-.45*cos(a)));
          const r=.080+.018*ease(q,.08,.32)-.012*q+.009*bell((q-.64)/.15)-.019*ease(q,.87,1)+fold+rim;
          return center.clone().addScaledVector(right,r*cos(a)).addScaledVector(cross,r*sin(a)*.94)
            .addScaledVector(axis,(i===39?-.012:0)+ease(q,.83,1)*.007*sin(3*a+t*6+side)*flutter);
        };
      });
    }
  };
}
