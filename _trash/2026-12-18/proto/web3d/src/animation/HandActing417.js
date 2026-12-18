// Pose overlay in actor space. IK remains authoritative for both wrists.
const handShapes417={
  relaxed:[.09,.15,.21,.29],grip:[.89,.95,.98,1],point:[.01,.79,.88,.94],
  shiver:[.28,.35,.42,.48],rub:[.06,.08,.1,.14],hold:[.53,.61,.66,.71],trace:[0,.41,.54,.62]
};
function handIntent417(sample,i,t){
  const {beat,previous,poseFrame}=sample;
  const age=poseFrame-beat.at;
  const weight=name=>lerp(+(previous.gesture===name),+(beat.gesture===name),ease(age,0,11));
  const rub=weight('rub'),trace=i?weight('trace'):0;
  const target=V3(.356,(i?-1:1)*.029,1.214+(i?-1:1)*.048*Math.sin(16*t));
  return {rub,trace,target,hold:i?weight('hold'):0};
}
function handRig417(o){
  const ink=flatM('#101218'),skin=cel417('#303841','#202632');
  const root=o.glR.parent;
  const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(.032,1),new THREE.MeshBasicMaterial({color:0x55efff}));
  root.add(ball);ball.layers.enable(2);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.032,.002,6,36),flatM('#eaffff'));
  ball.add(ring);
  const pad=new THREE.Mesh(new THREE.BoxGeometry(.012,.44,.31),new THREE.MeshBasicMaterial({color:0x68eaff,transparent:true,opacity:.16,depthWrite:false}));
  root.add(pad);
  const border=new THREE.LineSegments(new THREE.EdgesGeometry(pad.geometry),new THREE.LineBasicMaterial({color:0x99efff}));
  pad.add(border);
  const touch=new THREE.Mesh(new THREE.RingGeometry(.019,.022,36),new THREE.MeshBasicMaterial({color:0xacfaff,side:THREE.DoubleSide}));
  touch.rotation.y=Math.PI/2;root.add(touch);
  function bone(l,r){
    const g=geo(...capsuleGeo(l,r,r*.89)),m=new THREE.Mesh(g,skin);
    m.add(new THREE.Mesh(g,inkMat(.0015)));
    const crease=new THREE.Mesh(new THREE.TorusGeometry(r,.0011,6,22),ink);
    crease.position.z=.003;m.add(crease);root.add(m);return m;
  }
  const sides=['L','R'].map((s,i)=>{
    const fingers=FING.map(([,a,b,r],j)=>{
      for(const part of ['a','b'])o['f'+j+part+s].visible=false;
      return [a*.83,b*.74,b*.57].map((l,k)=>({l,m:bone(l,r*(.89-k*.074))}));
    });
    return {s,i,fingers};
  });
  return (J,sample)=>{
    const t=sample.poseFrame/FPS,age=sample.poseFrame-sample.beat.at;
    for(const {s,i,fingers} of sides){
      const sd=i?-1:1,{rub,hold,trace}=handIntent417(sample,i,t);
      const palm=o['gl'+s],wr=J['wr'+s];
      const X=palm.position.clone().sub(wr).normalize().lerp(V3(0,0,1),rub).lerp(V3(1,0,0),trace).normalize();
      const Z=ap(J.Mc,0,sd,0).lerp(V3(0,0,-1),hold).lerp(V3(0,sd,0),rub+trace);
      Z.addScaledVector(X,-Z.dot(X)).normalize();
      const Y=Z.clone().cross(X).multiplyScalar(-sd);
      palm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Z.clone().cross(X),Z));
      const pc=palm.position.copy(wr).addScaledVector(X,.045);
      const at=(x,y,z)=>pc.clone().addScaledVector(X,x).addScaledVector(Y,y).addScaledVector(Z,z);
      const curl=j=>{
        const c=name=>handShapes417[name][j]*(i||name==='rub'?1:.72);
        return lerp(c(sample.previous.gesture),c(sample.beat.gesture),ease(age,j,8+j));
      };
      fingers.forEach((chain,j)=>{
        const across=FING[j][0],c=curl(j);
        let pos=at(.044,across*1.14,.003),angle=0;
        chain.forEach(({l,m},k)=>{
          angle+=c*[1.07,1.49,.93][k];
          const dir=X.clone().multiplyScalar(Math.cos(angle)).addScaledVector(Z,-Math.sin(angle)).addScaledVector(Y,across*2*(1-c)*(1-rub)*(1-trace)).normalize();
          const end=pos.clone().addScaledVector(dir,l);
          segPlace(m,pos,end);pos=end;
        });
        if(i&&j===0){
          pad.visible=sample.beat.gesture==='trace'||(sample.beat.gesture==='point'&&sample.scene.beats.some(b=>b.gesture==='trace'));touch.visible=trace>.98;
          pad.position.set(.607,-.16,1.29);
          if(window.verifyHandContact&&trace===1&&Math.abs(pos.x+.011-.601)>.002)throw Error("panel contact "+pos.x);
          touch.position.copy(pos);touch.position.x=.6;
        }
      });
      const close=curl(2);
      const tb=at(-.01,.042,-.012);
      const joint=tb.clone().addScaledVector(X.clone().multiplyScalar(.64).addScaledVector(Y,.65-close*.75).addScaledVector(Z,-.25-.75*close).normalize(),.036);
      const end=joint.clone().addScaledVector(X.clone().multiplyScalar(.8).addScaledVector(Y,.28-1.3*close).addScaledVector(Z,-.26-.53*close).normalize(),.032);
      segPlace(o['th'+s],tb,joint);segPlace(o['th2'+s],joint,end);
      if(i){
        ball.visible=hold>.01;ball.scale.setScalar(hold);
        ball.position.copy(at(.031,.006,-.059));ball.rotation.set(.5,t*2,t);
      }
    }
  };
}
