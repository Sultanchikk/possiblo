// c03 paired cast study harness (STUDIO417 "Every cast member gets a hero-quality build"): Kirito (office_torn) and the candidate on the
// same ground plane, same light, equal camera distance. 0/1/2/3 front, three-quarter, profile, back; 4/5/6 close-ups neutral, intent, recoil;
// 7-9 walk, stop, turn. Usage (in scenes/cast_<id>.js after the includes):
//   castStudy({ make: () => candidate, place: (t, phase) => {...}, height: metres of the candidate's head, isRig: true if it uses the core rig, id })
//# (included by the cast_<id>.js files)
const wC=1280,hC=720;gl.setSize(wC,hC,false);cv.width=wC;cv.height=hC;
const finishC=compose417(wC,hC);const airC=hall417(wC,hC);
K_BLIND=K_BAND=false;CALM=1;
const ezC=(x,a,b)=>ss(clamp((x-a)/(b-a),0,1));
const standC=(x,y=0,ex={})=>P({hz:.915,lean:0,twist:0,hp:0,LH:[.06,.23,.704],RH:[.06,-.23,.704],LF:[x+.085,y+.114],RF:[x-.085,y-.114],hx:x,hy:y,idle:.4,...ex});
function walkKeysC(keys,t0,x0,n,step,dt,yy=0){
  for(let i=0;i<n;i++){const s=i%2?-1:1,b=x0+i*step;
    keys.push([t0+(i+.5)*dt,standC(b+step*.5,yy,{LF:[b+(s>0?step:0),yy+.096],RF:[b+(s<0?step:0),yy-.096],hz:.894,roll:s*.026,lean:.067,twist:-s*.16,
      RH:[.052+s*.19,-.219,.748],LH:[.052-s*.19,.219,.748],hp:.03,stepH:.072}),'lin']);}
}
function castStudy(cfg){
  HOME.K=[V3(0,-.55,0),-Math.PI/2+Math.PI/2];
  KEYS.K=[[0,standC(0)],[6.9,standC(0)],[7,standC(-1.4)]];walkKeysC(KEYS.K,7,-1.4,4,.35,.25);KEYS.K.push([8.2,standC(0)],[8.9,standC(0,0,{hyw:.5})],[9.6,standC(0,0,{yaw:Math.PI*.5})],[10,standC(0,0,{yaw:Math.PI*.5})]);
  const kir=kiritoOfficeTorn417(()=>'serious');kir.setChain({mode:'wrists',sag:.12});
  const cand=cfg.make();
  window.renderFrame=t=>{
    cache.clear();airC(t);
    poseChar(kir,t);
    const ph=Math.floor(t);
    cfg.place(t,ph);
    const H=cfg.height||1.65,cy=.0,mid=V3(0,cy,H*.5);
    let eye,tgt,lens=30;
    if(t<4){const a=[0,.75,1.5707,3.1416][ph];const d=3.4*Math.max(1,H/1.9);tgt=mid;lens=20;
      eye=mid.clone().add(V3(Math.cos(a),-Math.sin(a)*.95,0).multiplyScalar(d));eye.y=clamp(eye.y,-3.6,3.6);eye.z=Math.max(1.2,H*.55);}
    else if(t<7){const f=cfg.face||V3(0,.55,1.5);eye=f.clone().add(cfg.faceDir||V3(1.2,0,.02));tgt=f;lens=45;}
    else {eye=V3(1.2,-3.5,1.3);tgt=V3(-.4,0,.9);lens=20;}
    look(eye,tgt,lens);finishC(t,0);
  };
  Object.assign(window,{READY:true,DUR:10});
}
