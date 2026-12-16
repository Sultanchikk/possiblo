// bar_patron (c03_s016): two regulars at the bar who watch the TV without interest. Design sheets:
// A "Hal" - role: the one with the remote, a heavy tired man in his 60s. Centre of gravity low in the belly; sits slumped, elbows on the bar.
//   proportions: k 1.04, a barrel torso with a belly, short thick neck, a squashed wide head under a faded red trucker cap (brim turned a little left),
//   a grey stubble band on the jaw. Garment: a green-and-black flannel shirt (checked), sleeves rolled to the elbow, a stained cuff, dark work trousers,
//   brown boots. Expression range: heavy half-closed lids, a down mouth; one slow blink. Signature gesture: thumbs the remote without looking at it.
// B "June" - role: a thin night-shift nurse on the next stool, hood of a wet yellow raincoat pushed back, chin on her hand.
//   proportions: k .97, narrow shoulders, long neck, an oval head with a low ponytail and a fringe, small round glasses.
//   Garment: an unzipped mustard raincoat over pale blue scrubs, white sneakers. Expression: tired, eyes on the TV, one eyebrow up at the channel flip.
//   Signature gesture: the chin-on-the-heel-of-the-hand lean; she stirs her drink with the straw.
function barPatron417(variant,who){
  if(variant==='A'){
    const skin=cel417('#2a2420','#0f0b0a','#1c1714',.5);
    const flT=texCanvas(256,256,(c,W2,H2)=>{c.fillStyle='#2e5a36';c.fillRect(0,0,W2,H2);c.fillStyle='rgba(10,14,10,.75)';for(let x=0;x<W2;x+=64)c.fillRect(x,0,24,H2);for(let y=0;y<H2;y+=64)c.fillRect(0,y,W2,24);
      c.fillStyle='rgba(200,60,40,.5)';for(let x=40;x<W2;x+=64)c.fillRect(x,0,4,H2);for(let y=40;y<H2;y+=64)c.fillRect(0,y,W2,4);});
    flT.wrapS=flT.wrapT=THREE.RepeatWrapping;flT.repeat.set(2,2);
    const flannel=toon('#ffffff','#14261a',{map:flT,mid:'#2e5a36',rimAmt:.4,rim:'#ffcf90',step:.5});
    const pants=cel417('#3a3a40','#121216','#26262b',.4), boot=cel417('#5a3a22','#1a0f08','#3a2414',.6), capM=cel417('#a83a30','#3a0f0c','#6a2a22',.6);
    return humanC(who,{k:1.04,skin,shirt:flannel,sleeveFA:skin,pants,shoe:boot,r:{slv:[.072,.064],cuffSlv:[.042,.034],tg:[.1,.08]},
      build(o,K){
        o.head=K.oval(R_HEAD,R_HEAD,R_HEAD,skin);o.head.scale.set(1.06,1.08,.95);o.face=faceMesh(o.head);
        o.stub=new THREE.Mesh(new THREE.SphereGeometry(R_HEAD*1.075,32,16,-1.4,2.8,1.9,.9),cel417('#4a4448','#1a1618'));o.head.add(o.stub);
        o.cap=K.oval(R_HEAD*1.1,R_HEAD*1.1,R_HEAD*.62,capM,.78,null,[0,0,.07]);o.head.add(o.cap);o.cap.scale.multiplyScalar(1/1);
        o.brim=K.mesh(new THREE.CylinderGeometry(.13,.14,.018,24,1,false,-1.2,2.4).rotateX(Math.PI/2),capM);o.brim.position.set(.2,.03,.1);o.brim.rotation.set(0,-.25,.15);o.head.add(o.brim);
        o.patch=new THREE.Mesh(new THREE.CircleGeometry(.04,16),flatM('#e8d8b0'));o.patch.position.set(.19,0,.16);o.patch.rotation.y=Math.PI/2-.55;o.head.add(o.patch);
        o.chest=K.rbox(.36,.44,.52,.15,flannel);o.belly=K.oval(.2,.21,.2,flannel);o.chest.add(o.belly);o.belly.position.set(.1,0,-.14);
        o.collar=K.mesh(new THREE.TorusGeometry(.085,.022,8,24,4.4),flannel,.7);o.chest.add(o.collar);o.collar.position.z=.27;o.collar.rotation.z=-2.2;
        for(const s of ['L','R']){o['roll'+s]=K.mesh(new THREE.TorusGeometry(.064,.02,8,24),flannel,.6);}
        o.remote=K.rbox(.05,.03,.16,.01,cel417('#1a1a1e','#050506'));
        const rb=new THREE.Mesh(new THREE.CircleGeometry(.008,10),flatM('#ff3030'));rb.position.set(.016,0,.05);rb.rotation.y=Math.PI/2;o.remote.add(rb);
        o._place.push((J,t)=>{
          place(o.head,J.hc,J.Mh);place(o.chest,J.hip.clone().add(ap(J.Mc,0,0,.22)),J.Mc);
          for(const s of ['L','R']){const d=J['wr'+s].clone().sub(J['el'+s]).normalize();o['roll'+s].position.copy(J['el'+s]).addScaledVector(d,.02);o['roll'+s].quaternion.setFromUnitVectors(V3(0,0,1),d);}
          const d=J.wrR.clone().sub(J.elR).normalize();o.remote.position.copy(J.wrR).addScaledVector(d,.07).add(ap(J.Mc,0,0,.02));o.remote.quaternion.setFromUnitVectors(V3(0,0,1),d.clone().add(ap(J.Mc,.6,0,0)).normalize());
          const S=o.state||{};
          faceC(o.face,{ex:.07,ey:.0,er:.024,eh:.85,pupil:.55,lid:S.lid??.48,lt:-.1,lidLine:true,brow:[.062,-.006,.004,.04,.018],mouth:S.mouth||'down',mw:.036,my:-.1},{open:blinkC(t,3),gaze:S.gz||0});
        });
      }});
  }
  const skin=cel417('#1c1a20','#08070a','#121016',.5);
  const coat=cel417('#e0a830','#6a4a0c','#b08020',.6), scrub=cel417('#8ab4d8','#2a4a6a','#5a84a8',.4), shoe=cel417('#eeeeee','#7a7a80');
  return humanC(who,{k:.97,skin,shirt:coat,sleeveFA:coat,pants:scrub,shoe,r:{slv:[.07,.066],cuffSlv:[.064,.06],tg:[.075,.062],shin:[.05,.042]},
    build(o,K){
      o.head=K.oval(R_HEAD,R_HEAD,R_HEAD,skin);o.head.scale.set(.92,.95,1.08);o.face=faceMesh(o.head);
      const hairM=cel417('#2a1a14','#0a0605','#1a0f0a',.5);
      o.hair=new THREE.Mesh(new THREE.SphereGeometry(R_HEAD*1.04,32,16,Math.PI*.35,Math.PI*1.3,0,1.9),hairM);o.hair.scale.set(.92,.95,1.08);o.head.add(o.hair);
      o.fringe=K.oval(.06,.17,.04,hairM,.6);o.fringe.position.set(.14,0,.15);o.fringe.rotation.y=-.6;o.head.add(o.fringe);
      o.tail=K.cap(.2,.045,.02,hairM);o.head.add(o.tail);o.tail.position.set(-.2,0,-.05);o.tail.rotation.y=-2.6;
      o.glasses=new THREE.Group();for(const s of [-1,1]){const g=new THREE.Mesh(new THREE.TorusGeometry(.03,.004,6,20).rotateY(Math.PI/2),flatM('#d8d8d8'));g.position.set(.203,s*.066,.01);o.glasses.add(g);}o.head.add(o.glasses);
      o.chest=K.rbox(.26,.34,.5,.1,scrub);
      o.coatL=K.rbox(.1,.17,.56,.04,coat);o.coatR=K.rbox(.1,.17,.56,.04,coat);o.chest.add(o.coatL,o.coatR);o.coatL.position.set(.1,.11,-.02);o.coatR.position.set(.1,-.11,-.02);
      o.hood=K.oval(.16,.2,.1,coat);o.chest.add(o.hood);o.hood.position.set(-.13,0,.25);
      o.vneck=new THREE.Mesh(new THREE.CircleGeometry(.05,3),cel417('#16141a','#050407'));o.vneck.position.set(.132,0,.2);o.vneck.rotation.set(0,Math.PI/2,Math.PI/2);o.chest.add(o.vneck);
      o.hem=K.rbox(.28,.4,.25,.05,coat);
      o._place.push((J,t)=>{
        place(o.head,J.hc,J.Mh);place(o.chest,J.hip.clone().add(ap(J.Mc,0,0,.21)),J.Mc);place(o.hem,J.hip.clone().add(ap(J.Mp,-.02,0,-.06)),J.Mp);
        const S=o.state||{};
        faceC(o.face,{ex:.068,ey:.0,er:.026,eh:1.0,pupil:.55,lid:.3,lt:.05,brow:S.browUp?[.085,-.02,.012,.034,.013]:[.074,0,.004,.034,.013],mouth:S.mouth||'flat',mw:.026,my:-.1},{open:blinkC(t,7),gaze:S.gz||0});
      });
    }});
}
