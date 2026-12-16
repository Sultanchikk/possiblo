// c03 cast kit: shared joint math and drawing helpers for the c03 roles (judge, reporter, bar_patron, scan_drone, witness_hologram).
// Reuses the core rig (rig(who,t) -> J) and the 417 contract {who,o,poseVisual(J,t)}; every role builds its own geometry in characters/<id>.js.
// - meshKit(): ink-hulled primitives (cap, oval, tube, rbox) like actor417
// - scaleJ(J,k): a different body height on the same joint math (scales every joint about the ground point under the hip)
// - faceC(mesh,look,anim): a parametric cel face on the curved head (own eyes, brows, mouth per role; lip-sync via anim.mouth)
// - holoMat(col): the hologram material (additive, fresnel edge, scan lines, glitch tear) shared by the judge, the witnesses and the file
function meshKit(olw=1){
  const mesh=(g,m,w=1)=>M(g,m,anime.outline*w*olw);
  const cap=(l,a,b,m,w=.78)=>mesh(geo(...capsuleGeo(l,a,b)),m,w);
  const oval=(a,b,c,m,w=.78,sq=null,off)=>mesh(geo(...ellipGeo(a,b,c,28,16,sq,off)),m,w);
  const tube=(r0,r1,L,m,w=1)=>mesh(new THREE.CylinderGeometry(r0,r1,L,32).rotateX(Math.PI/2).translate(0,0,L/2),m,w);
  const rbox=(a,b,c,r,m,w=1)=>mesh(new RoundedBoxGeometry(a,b,c,4,r),m,w);
  return {mesh,cap,oval,tube,rbox};
}
function scaleJ(J,k,dz=0){
  if(k===1&&!dz)return J;
  const g=V3(J.hip.x,J.hip.y,0);
  for(const key in J){const v=J[key];if(v&&v.isVector3){v.sub(g).multiplyScalar(k).add(g);v.z+=dz;}}
  return J;
}
const facePalC=['#f4efe6','#0d0a12','#ffffff','#c23a3a','#7fd8ff','#3a2a20'].map(c=>flatM(c));
// look: {ex: eye x offset, ey, er: eye radius, eh: eye height ratio, pupil: 0..1, lid: 0..1 (upper lid), lt: lid tilt, brow:[y,tilt,arch,width,thick] | null,
//        mouth: 'line'|'down'|'o'|'smirk'|'zigzag'|'flat', mw, my, mc (curve), extra: (F)=>{} } ; anim: {open (blink 0..1), gaze, mouth:{open,wide} from lip-sync}
function faceC(mesh,look,anim={}){
  const p=Object.assign({ex:.07,ey:.01,er:.028,eh:1.1,pupil:.5,lid:0,lt:0,brow:[.075,0,.006,.034,.016],mouth:'line',mw:.03,my:-.095,mc:0},look);
  const F=new Face(),C=0,BK=1;
  const lid=Math.max(p.lid,1-(anim.open??1));
  for(const sd of [-1,1]){
    const cx=sd*p.ex,cy=p.ey,R=p.er,ry=R*p.eh,lidAt=u=>cy+ry-2*ry*lid+(u-cx)*sd*-(p.lt)*.6;
    if(lid>.9)F.stroke(quad([cx-R,cy-.004],[cx,cy-.012],[cx+R,cy-.004]),.008,.008,C,.004);
    else{
      F.fan(ell(cx,cy,R,ry,28).map(([u,v])=>[u,Math.min(v,lidAt(u))]),C,.004);
      if(p.pupil>0){const pr=R*.55*p.pupil,uc=cx+(anim.gaze||0)-sd*.003,vc=cy-ry*.08;
        F.fan(ell(uc,vc,pr,pr*1.1,18).map(([u,v])=>[u,Math.min(v,lidAt(u)-.001)]),BK,.0052);
        if(vc+pr*.6<lidAt(uc))F.fan(ell(uc+pr*.35,vc+pr*.35,pr*.28,pr*.28,10),2,.0058);}
      if(p.lidLine)F.stroke([[cx-R*1.3,lidAt(cx-R*1.3)+.003],[cx+R*1.3,lidAt(cx+R*1.3)+.003]],.012,.012,C,.0045);
    }
    if(p.brow){const [by,tilt,arch,bw,bt]=p.brow,ui=cx-sd*bw,uo=cx+sd*bw*1.1;F.stroke(quad([ui,by-tilt],[cx,by+arch-tilt*.1],[uo,by+tilt*.4]),bt,bt*.8,C,.0045);}
  }
  const w=p.mw,my=p.my,m=p.mouth,o=anim.mouth?.open||0;
  if(o>.08){const h=.006+o*.028,wd=w*(.7+(anim.mouth.wide||0)*.4);F.fan(ell(0,my-h*.3,wd,h,22),C,.004);F.fan(ell(0,my-h*.3,wd-.006,h-.006,22),BK,.0046);}
  else if(m==='zigzag')F.stroke(Array.from({length:7},(_,i)=>[-w+i/6*2*w,my+(i%2?-.008:.008)]),.011,.011,C,.0045);
  else if(m==='o'){F.fan(ell(0,my,w*.6,w*.75,22),C,.004);F.fan(ell(0,my,w*.6-.006,w*.75-.006,22),BK,.0046);}
  else if(m==='smirk')F.stroke(quad([-w*.8,my-.002],[w*.1,my-.014],[w,my+.012],15),.012,.014,C,.0045);
  else if(m==='down')F.stroke(quad([-w,my-.008],[0,my+.006],[w,my-.008],13),.013,.013,C,.0045);
  else if(m==='flat')F.stroke([[-w,my],[w,my]],.013,.013,C,.0045);
  else F.stroke(quad([-w,my+p.mc*.5],[0,my-p.mc*.7],[w,my+p.mc*.5],13),.013,.013,C,.0045);
  if(p.extra)p.extra(F,anim);
  setGeo(mesh,F.vs,F.fs,F.mi);
}
function faceMesh(head){const f=new THREE.Mesh(new THREE.BufferGeometry(),facePalC);head.add(f);return f;}
// blinks every 2.5-4.5 s (seeded), 0.12 s long
function blinkC(t,seed){const per=2.5+2*((seed*.618)%1),ph=(t+seed*1.7)%per;return ph<.12?Math.abs(ph-.06)/.06:1;}
function holoMat(col='#8fe8ff',op=.9){
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{col:{value:hex(col)},op:{value:op},time:{value:0},tear:{value:0},collapse:{value:0}},
    vertexShader:`uniform float time,tear,collapse;varying vec3 vN,vV;varying float vH;
      void main(){vec4 wp=modelMatrix*vec4(position,1.);float band=step(.92,fract(sin(floor(wp.z*14.+time*9.)*43.1)*91.3));wp.x+=band*tear*.08*sin(time*80.);
        wp.z=mix(wp.z,cameraPosition.z*0.+wp.z*(1.-collapse)+collapse*1.8,collapse);vH=wp.z;
        vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*normal);vec4 mv=viewMatrix*wp;vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform vec3 col;uniform float op,time;varying vec3 vN,vV;varying float vH;
      void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),1.6);float scan=.55+.45*step(.45,fract(vH*55.-time*2.));
        float fl=.85+.15*sin(time*31.)*sin(time*7.);gl_FragColor=vec4(col*(.07+.75*f)*scan*op*fl,1.);}`});
  return m;
}
// Humanoid assembler on the core rig (the joint math of actor417), with every visible part supplied by the role.
// spec: {k: height scale, skin, shirt (sleeve/torso material), pants, shoe, build(o,K) -> adds the role's own meshes (head contour, hair, torso volume,
//   garments, accessories) into o (each with a place(J,t) in o._place), look(t,J) -> faceC look, anim(t) -> {open,gaze,mouth}, ua/fa/tg/sh radii}
function humanC(who,spec){
  const K=meshKit(spec.ol??1),o={_place:[]},k=spec.k||1,skin=spec.skin;
  const r=Object.assign({ua:[.045,.038],fa:[.04,.03],tg:[.085,.07],shin:[.055,.04],slv:[.06,.052],cuffSlv:[.05,.045]},spec.r||{});
  o.neck=K.cap(.13,.045,.042,skin);
  for(const s of ['L','R']){
    o['ua'+s]=K.cap(.29,r.slv[0],r.slv[1],spec.shirt);o['fa'+s]=K.cap(.27,r.cuffSlv[0],r.cuffSlv[1],spec.sleeveFA||spec.shirt);
    buildHand(o,s,skin,skin,K.cap,K.oval);o['gcf'+s].visible=false;
    o['tg'+s]=K.cap(.4,r.tg[0],r.tg[1],spec.pants);o['sh'+s]=K.cap(.4,r.shin[0],r.shin[1],spec.pants);
    o['ft'+s]=K.oval(.115,.052,.045,spec.shoe,.78,null,[.05,0,-.03]);
  }
  spec.build(o,K);
  const parts=Object.values(o).filter(m=>m&&m.isObject3D);
  for(const m of parts){if(k!==1&&m.parent===scene)m.scale.multiplyScalar(k);m.castShadow=true;m.layers.enable(1);m.traverse(c=>c.layers.enable(1));}
  return {who,o,k,poseVisual(J,t){
    scaleJ(J,k);
    segPlace(o.neck,J.neck,J.hc);
    for(const [s,sd] of [['L',1],['R',-1]]){
      segPlace(o['ua'+s],J['sh'+s],J['el'+s]);segPlace(o['fa'+s],J['el'+s],J['wr'+s]);
      segPlace(o['tg'+s],J['hj'+s],J['kn'+s]);segPlace(o['sh'+s],J['kn'+s],J['an'+s]);
      poseHand(o,s,sd,J,J['wr'+s].clone().sub(J['el'+s]).normalize());
      place(o['ft'+s],J['an'+s],J.Y);
    }
    for(const f of o._place)f(J,t);
    return J;
  }};
}
