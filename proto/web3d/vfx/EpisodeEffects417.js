// Replayable effects. The first nonzero acting beat cues the burst.
function episodeEffects417(){
  const options={noFlash:true,stylizedSmoke:true,pose:t=>{
    const pose=actingSample417(rig('K',t),t);
    return {wrR:stageNode417.localToWorld(pose.wrR.clone())};
  }};
  const burst=action417(options),rand=rng(711);
  const seeds=Array.from({length:96},()=>[rand(),rand(),rand(),rand()]);
  const fire=new THREE.Group();scene.add(fire);fire.position.set(.56,1.28,.015);
  function part(geo,color,x,y,z){
    const m=new THREE.Mesh(geo,flatM(color));fire.add(m);m.position.set(x,y,z);return m;
  }
  const flames=[];
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const stone=part(new THREE.DodecahedronGeometry(.096),i%2?'#514452':'#78645e',.315*Math.cos(a),.315*Math.sin(a),.037);
    stone.scale.z=.78;stone.rotation.z=a;
    if(i%3===0){
      const log=part(new THREE.CylinderGeometry(.047,.063,.48,7),'#36262a',0,0,.088);
      log.rotation.set(1.39,a,0,'ZYX');log.rotateY(a);
    }
    const flame=part(new THREE.ConeGeometry(.105,1,6).translate(0,.5,0).rotateX(Math.PI/2),i%3?'#ff6722':'#ffdb5e',.12*Math.cos(a),.12*Math.sin(a),.085);
    flame.material.color.multiplyScalar(2.2);flame.layers.enable(2);flames.push(flame);
  }
  const sparks=new THREE.InstancedMesh(new THREE.OctahedronGeometry(),flatM('#ffb842',3),seeds.length);
  sparks.layers.enable(2);sparks.frustumCulled=false;fire.add(sparks);
  const dummy=new THREE.Object3D();
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.38,.81),new THREE.MeshBasicMaterial({
    transparent:true,depthWrite:false,map:texCanvas(128,128,c=>{
      const r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#11142bc0');r.addColorStop(1,'#11142b00');c.fillStyle=r;c.fillRect(0,0,128,128);
    })}));
  scene.add(shadow);shadow.position.z=.012;
  const streaks=seeds.map(([a,b,c])=>[a*6.283,.47+b*.39,1+c*3]);
  function cue(s){return s.scene.fxCue?.at??s.scene.beats[1]?.at??Math.floor(s.scene.frames*.4)}
  function update(s){
    const t=s.local/FPS,v=s.scene.vfx,age=(s.local-cue(s))/FPS;
    shadow.visible=['industrial','meadow'].includes(s.scene.set);
    options.smoke=v.includes('smoke');options.debris=v.includes('debris');
    const u=clamp(age/.52,0,1);
    const trail=v.includes('trail')?Math.sin(Math.PI*u):0;
    burst(t,age,V3(...(s.scene.fxCue?.origin??[-1.36,1.22,.39])),trail,false);
    fire.visible=v.includes('embers');
    if(!fire.visible)return;
    flames.forEach((m,i)=>{
      m.scale.z=.26+.115*Math.sin(14*t+2*i)+.08*Math.sin(9*t+i);
      m.rotation.y=.23*Math.sin(t*7+2*i);
    });
    seeds.forEach(([a,b,c,d],i)=>{
      const f=(a+t*(.36+b*.44))%1;
      dummy.position.set((b-.5)*.4+.08*Math.sin(6*f+12*d),.5*f+(d-.5)*.36,.17+f*(.7+1.4*c));
      dummy.rotation.set(0,.4*Math.sin(t*4+c),0);
      dummy.scale.set(.006,.006,.026).multiplyScalar(Math.sin(f*3.14));
      dummy.updateMatrix();sparks.setMatrixAt(i,dummy.matrix);
    });sparks.instanceMatrix.needsUpdate=true;
  }
  function overlay(s){
    const age=s.local-cue(s),v=s.scene.vfx,w=cv.width,h=cv.height;
    g.save();g.lineCap='round';g.strokeStyle='#fafaff';g.fillStyle='#fafaff';
    if(v.includes('speed')&&age>=0&&age<14){
      g.save();g.translate(w/2,h/2);g.globalAlpha=.69*Math.sin(age*Math.PI/14);
      for(const [a,r,b] of streaks){
        g.save();g.rotate(a);g.scale(w/2,h/2);g.beginPath();
        g.moveTo(r+.08*Math.sin(age*2+a),0);g.lineTo(1.6,.003*b);g.lineTo(1.6,-.003*b);g.fill();g.restore();
      }g.restore();
    }
    if(v.includes('diagram')&&age<0){
      const p=V3(...(s.scene.fxCue?.anchor??[-4.99,2.34,.77])).project(cam);
      const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
      if(p.z<1&&x>0&&x<w&&y>0&&y<h){
        const dir=x>w*.8?-1:1;
        g.globalAlpha=ease(s.local,0,7)*ease(-age,0,6);
        g.shadowColor='#132139';g.shadowBlur=3;g.lineWidth=2;
        g.beginPath();g.ellipse(x,y,22,12,-.17,0,6.5);g.stroke();
        g.beginPath();g.moveTo(x,y-9);g.lineTo(x+dir*58,y-85);g.lineTo(x+dir*167,y-86);g.stroke();
        g.font='bold 16px monospace';g.textAlign=dir>0?'left':'right';
        g.fillText(s.scene.fxCue?.label??'POD / 03',x+dir*63,y-96,145);
      }
    }
    g.restore();
  }
  return {update,overlay};
}
