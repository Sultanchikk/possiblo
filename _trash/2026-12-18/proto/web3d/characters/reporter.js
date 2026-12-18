// reporter (c03_s017): the late-night news anchor on the bar TV, reading Kirito's "death" beside his photo. Design sheet:
// role: smooth corporate news; she sells the lie with a sympathetic tilt. Centre of gravity: upright at the desk, shoulders squared to camera.
// proportions: k 1.0, narrow sloped shoulders, a long neck, an egg-shaped head with a sleek chin-length bob (side part, one curl tucked behind
//   the right ear), a small earpiece with a coiled wire.
// garment: a sharp teal blazer with peaked lapels and a white shell top, a thin gold necklace; a lavalier mic on the lapel.
// expression range: professional neutral -> sympathetic brows (inner ends up) -> a tiny practised nod on the key word.
// signature gesture: squares a stack of papers on the desk; nods once on "killed".
function reporter417(who){
  const skin=cel417('#221c22','#0a080b','#161216',.5);
  const blazer=cel417('#1f8a8a','#0a3434','#146464',.7), shell=cel417('#f2f2f0','#9a9ca4'), dark=cel417('#24262c','#0a0b0d');
  return humanC(who,{k:1.0,skin,shirt:blazer,pants:dark,shoe:dark,r:{slv:[.058,.05],cuffSlv:[.05,.042]},
    build(o,K){
      o.head=K.oval(R_HEAD,R_HEAD,R_HEAD,skin);o.head.scale.set(.9,.92,1.08);o.face=faceMesh(o.head);
      const hairM=cel417('#3a2418','#120a06','#24160e',.7);
      o.bob=new THREE.Mesh(new THREE.SphereGeometry(R_HEAD*1.06,40,20,Math.PI*.42,Math.PI*1.16,0,2.25),hairM);o.bob.scale.set(.92,.98,1.1);o.head.add(o.bob);
      o.part=K.oval(.09,.12,.045,hairM,.6);o.part.position.set(.11,.08,.17);o.part.rotation.set(.3,-.7,0);o.head.add(o.part);
      o.ear=new THREE.Mesh(new THREE.SphereGeometry(.012,8,6),dark);o.ear.position.set(0,-.205,-.01);o.head.add(o.ear);
      o.chest=K.rbox(.25,.36,.5,.1,shell);
      for(const s of [-1,1]){const lap=K.rbox(.06,.13,.42,.02,blazer,.7);lap.position.set(.1,s*.12,.0);lap.rotation.x=-s*.18;o.chest.add(lap);
        const pk=K.mesh(new THREE.ConeGeometry(.04,.08,3),blazer,.6);pk.position.set(.13,s*.1,.16);pk.rotation.set(0,Math.PI/2,s*.6);o.chest.add(pk);}
      const neck=new THREE.Mesh(new THREE.TorusGeometry(.06,.003,6,30,Math.PI),flatM('#e8c060'));neck.position.set(.07,0,.2);neck.rotation.set(0,Math.PI/2+.3,Math.PI/2);o.chest.add(neck);
      const mic=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.025,8),dark);mic.position.set(.14,.1,.12);o.chest.add(mic);
      o.papers=K.rbox(.22,.3,.015,.004,cel417('#f4f2ea','#a8a49a'));
      o._place.push((J,t)=>{
        place(o.head,J.hc,J.Mh);place(o.chest,J.hip.clone().add(ap(J.Mc,0,0,.22)),J.Mc);
        const mid=J.wrL.clone().lerp(J.wrR,.5);o.papers.position.copy(mid).add(ap(J.Y,.06,0,-.03));o.papers.quaternion.setFromRotationMatrix(J.Y);
        faceC(o.face,{ex:.066,ey:.01,er:.025,eh:1.05,pupil:.6,lid:.28,lt:.08,lidLine:true,brow:[.082,-.012*((o.state||{}).symp||0),.01,.032,.012],mouth:'flat',mw:.026,my:-.098,
          extra:(F)=>{for(const s of [-1,1])F.stroke([[s*.066-s*.026,.04],[s*.066-s*.036,.046]],.006,.004,0,.005);}},{open:blinkC(t,11),mouth:(o.state||{}).lips});
      });
    }});
}
