// Anime run study: the hero runs at a backward-tracking camera down the hall.
// Timing measured from the user's reference (2026-12-16): about 9 frames per left-right cycle at 30 fps,
// poses on ones with uneven spacing (lingers on contact and passing, snaps through the inbetweens),
// upright torso, high knees, bent arms at the waist, camera bump on every footfall, radial background blur.
globalThis.motionPreview=true;
//#include scenes/plastic417.js

// ---------- run parameters ----------
const RUNA={
  period:.42,          // seconds per left-right cycle (reference ~.30; user 2026-12-16: slower, twice)
  speed:2.35,           // metres per second
  snap:.78,            // 0 = even spacing, 1 = strong pose-to-pose (hold on keys, snap between)
  lean:.22, height:.90, bounce:.035,
  arm:.70, twist:.32, roll:.13, lift:.34, lag:.42, stance:.36
};
gait417.run={period:RUNA.period,stance:RUNA.stance,arm:RUNA.arm,twist:RUNA.twist,lift:RUNA.lift,lag:RUNA.lag};
const runRoute={kind:'run',start:0,end:4.2,x:-4.2,speed:RUNA.speed,fadeIn:0,fadeOut:0};
routes417.splice(0,routes417.length,runRoute);
for(const {root} of team)root.visible=false;
KEYS.K=[[0,at(0)],[7,at(0)]];
hero417.o.face.visible=true;
vfx417(0,-1,V3(),0,false);atmosphere417(0,-1,V3());
AnimeMotionConfig.actors.K.contacts=[];
AnimeMotionConfig.actors.K.states.run={stepRate:1};

// Running leg mechanics (user 2026-12-16: "study how it is done"; the landing leg must not lock straight).
// Stance: the foot lands a little ahead of the hips on a slightly bent knee (~20 deg), the knee keeps
// bending to ~40 deg at mid-stance (hips lowest), then the leg extends and the heel peels off (push-off).
// Swing: the heel folds up behind, the thigh drives the knee forward, the shin unfolds forward and
// pulls back a touch before the next contact. The swing path is keyed relative to the hips.
function keyed417(keys,f){            // Catmull-Rom through [f,value] keys
  let i=1;while(i<keys.length-1&&keys[i][0]<f)i++;
  const [f0,v0]=keys[Math.max(0,i-2)],[f1,v1]=keys[i-1],[f2,v2]=keys[i],[f3,v3]=keys[Math.min(keys.length-1,i+1)];
  const u=clamp((f-f1)/(f2-f1),0,1);
  const m1=(v2-v0)/(f2-f0||1)*(f2-f1), m2=(v3-v1)/(f3-f1||1)*(f2-f1);
  const u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*v1+(u3-2*u2+u)*m1+(-2*u3+3*u2)*v2+(u3-u2)*m2;
}
step417=function(t,route,side){
  const {kind,start,speed,x}=route;
  const {period,stance}=gait417[kind], stride=speed*period;
  const cycles=(t-start)/period+(side<0?.5:0);
  const u=cycles-Math.floor(cycles), swing=clamp((u-stance)/(1-stance),0,1);
  const ahead=stride*stance*.48, behind=stride*stance-ahead;
  let forward,height,roll;
  if(u<stance){
    const us=u/stance;                                       // 0 contact .. 1 toe-off
    forward=x+speed*(t-start-u*period)+ahead;                // planted mark
    height=.05*ease(us,.62,1);                               // heel peels up before toe-off
    roll=-.22*(1-ease(us,0,.22))+.62*ease(us,.6,1);          // heel strike -> flat -> push-off
  }else{
    const hipX=x+speed*(t-start);
    const L=route.lift??1;
    forward=hipX+keyed417([[0,-behind],[.28,-behind-.05],[.52,-.02],[.78,ahead+.13],[.92,ahead+.05],[1,ahead]],swing);
    height=L*keyed417([[0,.05],[.28,.24],[.52,.27],[.78,.13],[.92,.04],[1,0]],swing);
    roll=keyed417([[0,.62],[.25,1.0],[.52,.45],[.8,-.12],[1,-.22]],swing);
  }
  const toeClearance=Math.max(0,.155*Math.sin(roll)+.074*(Math.cos(roll)-1));
  const arch=u<stance?0:Math.sin(Math.PI*swing);
  return {u,roll,point:V3(forward,side*(.075+.012*arch),DIM.ank+Math.max(toeClearance,height))};
};
// Hip height over one step (0 = a foot lands): a little dip on landing, lowest at mid-stance,
// rising through push-off to a short flight peak. Values give ~20 deg knee at contact, ~40 at mid-stance.
const hipKeys417=[[0,.888],[.36,.872],[.72,.897],[.86,.906],[1,.888]];

// Loose clothing (user 2026-12-16: the shirt should hang on him, not read as part of the body).
// Wider hem, hem and sleeves trail the body and settle a beat after each footfall.
Object.assign(cloth417,{flare:.085,wind:.115,flutter:.034,sleeveLag:.55,cuffLag:.30});
Object.assign(AnimeMotionConfig.actors.K.states.run,{springStiffness:85,springDamping:7.5,springGain:.95,springLimit:.2});

// Pose-to-pose spacing: inside every step the pose clock slows at contact and passing and rushes between.
function animeClock(t){
  const H=RUNA.period/2, local=(t-runRoute.start)/H, n=Math.floor(local), f=local-n;
  const g=f-RUNA.snap*Math.sin(4*Math.PI*f)/(4*Math.PI);
  return runRoute.start+(n+g)*H;
}

// Same solver as src/animation/Locomotion.js with the run reshaped to the reference:
// upright chest, higher hips, low bent arms that pump across the body, stronger shoulder roll.
locomotion417=function(base,t,route){
  const w=route?gaitWeight417(t,route):0;
  const run=route?.kind==='run', cfg=gait417[route?.kind||'walk'];
  const phase=route?2*Math.PI*(t-route.start)/cfg.period:0;
  const body=AnimeMotionConfig.body,active=body.enabled,anchors={};
  const J={...base,p:{...base.p},gaitWeight:w};
  const swing=Math.cos(phase+.19), bounce=Math.cos(2*phase-(run?1.99:.84));
  const yaw=cfg.twist*(active?Math.cos(phase+.19-body.shoulderLag):swing);
  const lean=run?RUNA.lean+.05*bounce:.053+.012*bounce;
  const roll=(run?RUNA.roll:.042)*Math.sin(phase-.22);
  if(w>0){
    const stepF=((t-route.start)/(cfg.period/2))%1;
    const height=run?keyed417(hipKeys417,stepF):.885-.017*bounce;
    const load=Math.cos(phase-Math.PI*cfg.stance);
    const lateral=active?(run?body.runShift*2.2:body.walkShift)*load:(run?.018:.031)*Math.sin(phase+.13);
    const push=active?body.drive*(run?1:.45)*Math.sin(2*phase-2*Math.PI*cfg.stance):0;
    J.hip=base.hip.clone().lerp(V3(route.x+route.speed*(t-route.start)+push,lateral,height),w);
    J.Mp=mixRotation417(base.Mp,mul(Rz(-cfg.twist*swing*.8),Rx(-roll*.7)),w);
    J.Mc=mixRotation417(base.Mc,mul(Rz(yaw),Ry(lean),Rx(roll+(active?.056*load:0))),w);
    J.Mh=mixRotation417(base.Mh,mul(Rz(-.35*yaw),Ry(-.07+.03*Math.sin(2*phase-body.headLag)),Rx(-.55*roll)),w);
    J.neck=J.hip.clone().add(ap(J.Mc,0,0,DIM.torso));
    J.hc=J.neck.clone().add(ap(J.Mc,.015,0,DIM.neck)).add(ap(J.Mh,0,0,R_HEAD*.93));
  }
  for(const [s,side] of [['L',1],['R',-1]]){
    if(w>0){
      const foot=step417(t,route,side);
      const hip=J.hip.clone().add(ap(J.Mp,0,side*DIM.hipW,-.05));
      const ankle=base['an'+s].clone().lerp(foot.point,w);
      anchors['foot'+s]=ankle;
      const [knee,solved]=ik(hip,ankle,DIM.th,DIM.sh,V3(1,side*.1,.08));
      J['hj'+s]=hip;J['kn'+s]=knee;J['an'+s]=solved;J['footRoll'+s]=w*foot.roll;
    }
    const rest=(1-ease(base.p[s+'H'][2],.72,.93))*(1-ease(Math.abs(base.p.lean),.13,.43));
    const free=Math.max(rest,w);
    if(free<1e-6)continue;
    const a=phase-(active?body.shoulderLag:0)+(side<0?Math.PI:0);
    const back=Math.cos(a), driven=w*cfg.arm;
    const shoulder=J.neck.clone().add(ap(J.Mc,-.03*w*Math.cos(a+.28),side*.174,
        -.065+.024*w*Math.cos(a+.47)));
    const sh=base['sh'+s].clone().lerp(shoulder,free);
    // Sprinter arms: a fist on an elbow bent near 90 degrees; the whole arm swings from the shoulder,
    // opposite to the legs. Extremes are snappy (shaped swing), the bend closes in front and opens behind.
    const sw=-back, shaped=Math.sign(sw)*Math.pow(Math.abs(sw),.7);
    const upper=-.08+cfg.arm*w*shaped;
    const fore=upper+w*(1.5+.16*shaped)+(1-w)*.169;
    const spread=.20+.03*w*shaped;   // elbows clear of the shirt: air between arm and body
    const upperAxis=V3(Math.sin(upper),side*spread,-Math.cos(upper));
    const foreAxis=V3(Math.sin(fore),-side*w*(.02+.09*Math.max(0,shaped)),-Math.cos(fore));
    const el=sh.clone().addScaledVector(swingDirection417(base['el'+s].clone().sub(base['sh'+s]),upperAxis,free),DIM.ua);
    const wr=el.clone().addScaledVector(swingDirection417(base['wr'+s].clone().sub(base['el'+s]),foreAxis,free),DIM.fa);
    J['sh'+s]=sh;J['el'+s]=el;J['wr'+s]=wr;
    J.p['wf'+s]=lerp(base.p['wf'+s],-.04*w,free);
    J.p['pr'+s]=lerp(base.p['pr'+s],.12+.17*w*Math.cos(a-.48),free);
    J.p['c'+s]=lerp(base.p['c'+s],.72,free);   // loose fists
  }
  if(active&&w>0)return bodyContacts417(J,anchors,body);
  return J;
};

// Footfall times (world clock) for camera bumps and splashes.
const contacts417run=[];
for(let k=0;k<40;k++){
  const tc=runRoute.start+k*RUNA.period/2;
  if(tc>runRoute.end)break;
  contacts417run.push({t:tc,side:k%2?-1:1});
}
function footMark(c){
  const s=step417(c.t+1e-4,runRoute,c.side);
  return V3(s.point.x,s.point.y,.01);
}

// ---------- splashes: slush droplets kicked up at each contact ----------
const splash=(()=>{
  const N=14, group=new THREE.Group(); scene.add(group);
  const mat=new THREE.MeshBasicMaterial({color:'#e9eef8',transparent:true,depthWrite:false});
  const inkMat=new THREE.MeshBasicMaterial({color:'#1b2232',transparent:true,depthWrite:false});
  const geo=new THREE.CircleGeometry(1,7);
  const drops=[];
  for(let c=0;c<4;c++)for(let i=0;i<N;i++){
    const ink=new THREE.Mesh(geo,inkMat.clone()), m=new THREE.Mesh(geo,mat.clone());
    ink.renderOrder=5;m.renderOrder=6;group.add(ink,m);drops.push({m,ink});
  }
  const update=t=>{
    const live=contacts417run.filter(c=>t>=c.t&&t<c.t+.32).slice(-4);
    let d=0;
    for(const c of live){
      const age=t-c.t, rand=rng(Math.round(c.t*1000)+7), base=footMark(c);
      for(let i=0;i<N;i++){
        const {m,ink}=drops[d++];
        const ang=(rand()-.5)*2.4+(c.side>0?.35:-.35), up=1.1+1.6*rand(), out=.45+.9*rand();
        const p=base.clone().add(V3(-.25*out*age*3-.05,Math.sin(ang)*out*age*1.6,up*age-4.9*age*age));
        if(p.z<0){m.visible=ink.visible=false;continue;}
        const r=(.011+.018*rand())*(1-age/.32*.6);
        m.visible=ink.visible=true;
        m.position.copy(p);ink.position.copy(p);
        m.quaternion.copy(cam.quaternion);ink.quaternion.copy(cam.quaternion);
        m.scale.setScalar(r);ink.scale.setScalar(r*1.45);
        ink.position.addScaledVector(V3(0,0,-1).applyQuaternion(cam.quaternion),.002);
        m.material.opacity=ink.material.opacity=1-ease(age,.2,.32);
      }
    }
    for(;d<drops.length;d++)drops[d].m.visible=drops[d].ink.visible=false;
  };
  update.group=group;
  return update;
})();

// ---------- radial background blur with the hero kept sharp ----------
const zoomBlur=(()=>{
  const size=new THREE.Vector2();gl.getDrawingBufferSize(size);
  const mask=new THREE.WebGLRenderTarget(size.x,size.y);
  const frame=new THREE.FramebufferTexture(size.x,size.y);
  const white=new THREE.MeshBasicMaterial({color:'#ffffff'});
  const heroRoot=hero417.o.head.parent;   // the squash group that holds every body part
  heroRoot.traverse(o=>o.layers.enable(7));
  splash.group.traverse(o=>o.layers.enable(7));
  const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    uniforms:{img:{value:frame},mask:{value:mask.texture},center:{value:new THREE.Vector2(.5,.5)},
      amount:{value:0},px:{value:new THREE.Vector2(1/size.x,1/size.y)}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 vUv;uniform sampler2D img,mask;uniform vec2 center,px;uniform float amount;
    float heroAt(vec2 uv){float m=0.;
      for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)m=max(m,texture2D(mask,uv+vec2(i,j)*px*2.).r);return m;}
    void main(){
      vec3 base=texture2D(img,vUv).rgb;
      vec2 d=vUv-center;float r=length(d*vec2(1.78,1.));
      float k=amount*smoothstep(.08,.6,r);
      vec3 acc=vec3(0.);float wsum=0.;
      for(int i=0;i<24;i++){
        float s=float(i)/23.;
        vec2 uv=vUv-d*k*s;
        float w=1.-texture2D(mask,uv).r;
        acc+=texture2D(img,uv).rgb*w;wsum+=w;
      }
      vec3 blur=wsum>.5?acc/wsum:base;
      float hero=heroAt(vUv);
      gl_FragColor=vec4(mix(blur,base,hero),1.);
    }`,depthTest:false,depthWrite:false}));
  quad.frustumCulled=false;
  const qScene=new THREE.Scene();qScene.add(quad);
  const qCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  return (amount,center)=>{
    // Hero silhouette mask.
    const bg=scene.background,fog=scene.fog;scene.background=null;scene.fog=null;
    const saved=cam.layers.mask;cam.layers.set(7);
    scene.overrideMaterial=white;gl.setRenderTarget(mask);gl.setClearColor(0,1);gl.clear();
    gl.render(scene,cam);
    scene.overrideMaterial=null;cam.layers.mask=saved;gl.setRenderTarget(null);
    scene.background=bg;scene.fog=fog;
    // Blur the finished frame.
    gl.copyFramebufferToTexture(frame);
    quad.material.uniforms.amount.value=amount;quad.material.uniforms.center.value.copy(center);
    const ac=gl.autoClear;gl.autoClear=false;gl.render(qScene,qCam);gl.autoClear=ac;
    g.drawImage(gl.domElement,0,0);   // the film canvas is 2D; the composer copies into it the same way
  };
})();

// ---------- camera ----------
const smoothHipX=t=>runRoute.x+runRoute.speed*(t-runRoute.start);
function bump(t){
  let b=0;
  for(const c of contacts417run){const a=t-c.t;if(a>=0&&a<.2)b+=Math.exp(-a*26)*Math.sin(Math.min(a*60,Math.PI));}
  return b;
}
window.renderFrame=time=>{
  cache.clear();
  const pt=animeClock(time);
  const J=motion417.pose(hero417,pt);
  face417(hero417.o.face,'run');
  const x=smoothHipX(time);
  const b=bump(time);
  const drift=.10*Math.sin(time*2.1), dist=5.6-.5*ease(time,0,2.4);
  const eye=V3(x+dist,-.12+drift,1.08-.04*b);
  const tar=V3(x,-.02+.4*drift,.86-.025*b);
  // Handheld sway plus a small roll kick on each footfall.
  eye.add(V3(0,.012*Math.sin(time*13.7),.01*Math.sin(time*17.3)));
  if(globalThis.sideView){eye.set(x+1.6,-3.6,1.0);tar.set(x,0,.85);}   // QA: three-quarter side view of the arms and legs
  look(eye,tar,33,.012*Math.sin(time*3.3)+.008*b);
  splash(time);
  air417(time);grade417(time,0);
  // Vanishing point of the hall in screen space drives the blur centre.
  const vp=V3(x-30,0,1.0).project(cam);
  zoomBlur(globalThis.BLUR??.3,new THREE.Vector2(.5+.5*vp.x,.5+.5*vp.y));
};
window.DUR=3.5;
