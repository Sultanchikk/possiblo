// Original stylized vehicles. Metres, Z up, front +X, driver on +Y.
const fleet417={
  Atlas_S90:{length:4.92,width:1.91,roof:1.435,axle:1.46,tire:.351,paint:0x305886},
  Sakura_C11:{length:4.46,width:1.76,roof:1.49,axle:1.305,tire:.314,paint:0xd1d6dc}
};
const vehicles={
  spawn(id,{color,headlights=true,interactive=false}={}){
    const def=fleet417[id];
    if(!def)throw Error('Unknown vehicle '+id);
    const sport=id==='Atlas_S90',L=def.length/2,W=def.width/2,H=def.roof,R=def.tire;
    const car=new THREE.Group(),wheels=[],anchors={};
    const body=new THREE.MeshStandardMaterial({color:color??def.paint,roughness:.34,metalness:.28});
    const dark=new THREE.MeshStandardMaterial({color:0x121620,roughness:.7});
    const alloy=new THREE.MeshStandardMaterial({color:0x98abbe,metalness:.4});
    const glass=new THREE.MeshStandardMaterial({color:0x233a52,roughness:.17});
    const led=new THREE.MeshBasicMaterial({color:headlights?0xe4fbff:0x8295ab});
    const red=new THREE.MeshBasicMaterial({color:0xff3943});
    function part(geo,m,x=0,y=0,z=0,parent=car){
      const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;
    }
    const box=(x,y,z,a,b,c,m,parent)=>part(new RoundedBoxGeometry(a,b,c,2,Math.min(.028,a/3,b/3,c/3)),m,x,y,z,parent);
    function strip(points,m,r=.009){
      const line=new THREE.CurvePath();
      for(let i=1;i<points.length;i++)line.add(new THREE.LineCurve3(V3(...points[i-1]),V3(...points[i])));
      return part(new THREE.TubeGeometry(line,points.length*5,r,5,false),m);
    }
    // Cross sections run around the body from the lower left sill.
    function loft(rows,m){
      const geo=new THREE.BufferGeometry(),indices=[],n=rows[0].length;
      const quad=(a,b,c,d)=>indices.push(a,b,c,a,c,d);
      for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){
        if(interactive){
          const x=rows[i][0][0];
          if(m===body&&x>=-.41&&x<.78&&j>=3&&j<=7)continue;
          if(m===glass&&x>=-.41&&x<.78&&(j===3||j===4))continue;
        }
        const a=i*n+j,b=i*n+(j+1)%n;quad(a,a+n,b+n,b);
      }
      const last=(rows.length-1)*n;
      for(let j=1;j<n-1;j++)indices.push(0,j,j+1,last,last+j+1,last+j);
      geo.setAttribute('position',new THREE.Float32BufferAttribute(rows.flat(2),3));
      geo.setIndex(indices);geo.computeVertexNormals();m.side=THREE.DoubleSide;part(geo,m);
    }
    loft([[-L,.88,.84],[-L+.15,.97,.96],[-1.42,1,1.01],...(interactive?[[-.41,.99,.977],[.78,.99,.954]]:[[0,.985,.97]]),[1.42,1,.94],[L-.29,.986,sport?.86:.883],[L-.11,.949,.831],[L,.855,.775]].map(([x,b,z])=>{
      const w=W*b;return [[x,-w*.9,.19],[x,-w,.39],[x,-w,z-.13],[x,-w*.89,z],[x,0,z+.026],[x,w*.89,z],[x,w,z-.13],[x,w,.39],[x,w*.9,.19]];
    }),body);
    const rear=sport?-1.81:-1.47,front=sport?.97:1.14;
    const cabin=[[rear,.84,.97],[-.82,.705,H-.05],[-.59,.69,H],...(interactive?[[-.41,.694,H]]:[]),[.22,.699,H-.014],...(interactive?[[.78,.817,1.096]]:[]),[front,.855,.937]];
    loft(cabin.map(([x,w,z])=>[[x,-.87*W,.89],[x,-w*W,z],[x,0,z+.025],[x,w*W,z],[x,.87*W,.89]]),glass);
    box(-.235,0,H+.012,.95,W*1.4,.055,body);
    for(const s of [-1,1]){
      strip(cabin.map(([x,w,z])=>[x,s*w*W,z+.01]),body,.032);
      if(!interactive||s<0)strip([[rear,s*.87*W,.988],[0,s*.876*W,.969],[front,s*.87*W,.946]],alloy,.013);
      strip([[-.41,s*.88*W,.96],[-.42,s*.699*W,H]],dark,.048);
      if(!interactive||s<0)box(.72,s*(W+.036),1.015,.23,.18,.11,body);
      box(0,s*W,.208,2*def.axle-.48,.055,.095,dark);
      for(const x of [-1.09,-.25])if(!interactive||s<0||x<-.5)box(x,s*W,.839,.168,.055,.038,alloy);
      anchors[s>0?'driver':'passenger']=V3(-.25,s*(W+.034),.839);
      strip([[-.41,s*.864*W,.968],[-.41,s*.99*W,.81],[-.41,s*.99*W,.4],[-.41,s*.934*W,.242]],dark,.007);
      for(const a of [-1,1]){
        const pivot=new THREE.Group(),wheel=new THREE.Group();
        pivot.position.set(a*def.axle,s*(W-.055),R);car.add(pivot);pivot.add(wheel);
        wheels.push({pivot,wheel,front:a>0});
        const disc=(r,h,y,m)=>part(new THREE.CylinderGeometry(r,r,h,36),m,0,s*y,0,wheel);
        disc(R,.215,0,dark);disc(R*.756,.024,.109,alloy);disc(R*.696,.025,.113,dark);
        for(let i=0;i<(sport?10:6);i++){
          const q=i*2*Math.PI/(sport?10:6);
          box(R*.39*Math.sin(q),s*.134,R*.39*Math.cos(q),sport?.032:.061,.025,R*.61,alloy,wheel).rotation.y=q+.14;
        }
        disc(.063,.029,.147,alloy);
        strip(Array.from({length:21},(_,i)=>[a*def.axle+Math.cos(i*Math.PI/20)*(R+.029),s*(W+.002),R+Math.sin(i*Math.PI/20)*(R+.029)]),dark,.021);
      }
      box(L+.004,s*.596,.676,.04,.422,sport?.128:.17,dark);
      strip([[L-.002,s*.774,.677],[L-.119,s*W*.947,.703],[L-.33,s*.973*W,.747]],dark,sport?.052:.069);
      strip([[L,s*.786,.691],[L-.119,s*W*.963,.716],[L-.31,s*.983*W,.771]],led,.014);
      strip([[L-.29,s*.62,.855],[1.48,s*.55,.941],[1.06,s*.57,.956]],body,.014);
      if(sport){
        for(const i of [-1,1]){
          const y=s*(.595+i*.092);
          strip([[L+.032,y-.075,.707],[L+.032,y-.044,.658],[L+.032,y+.054,.658],[L+.032,y+.073,.709]],led,.013);
        }
      }else{
        box(L+.03,s*.59,.677,.028,.36,.103,led).rotation.x=s*.11;
        strip([[L+.049,s*.78,.624],[L+.049,s*.38,.591],[L+.049,0,.542]],alloy,.019);
      }
      box(-L-.01,s*.56,.714,.038,.465,.115,red);
      box(L+.01,s*.667,.368,.028,.24,.115,dark);
    }
    box(L,0,.36,.08,sport?1.07:1.17,sport?.21:.17,dark);box(L,0,.641,.062,.76,sport?.21:.126,dark);
    box(L+.054,0,.422,.035,.444,.119,alloy);
    if(sport)box(L+.043,0,.645,.014,.049,.225,body);
    if(!sport)for(const z of [.61,.665])box(L+.042,0,z,.012,.75,.012,alloy);
    if(sport)
    for(let i=-5;i<=5;i++)box(L+.036,i*.063,.64,.012,.009,.17,alloy);
    box(L-.035,0,.225,.136,W*1.82,.047,dark);
    box(-L,0,.29,.072,W*1.76,.13,dark);
    const door=new THREE.Group();
    if(interactive){
      door.position.set(.78,W,.22);car.add(door);
      box(-.592,-.041,.366,1.182,.104,.73,body,door);
      box(-.592,-.097,.368,1.13,.035,.61,dark,door);
      box(-1.03,.028,.619,.168,.055,.038,alloy,door);
      box(-.59,-.051,.733,1.18,.048,.031,alloy,door);
      box(-.11,.026,.79,.23,.18,.11,body,door);
      box(.175,0,.212,1.21,1.71,.068,dark);
      box(.77,0,.748,.18,1.57,.286,dark);
      box(-.415,0,.61,.094,1.73,.74,dark);
      for(const sign of [-1,1]){
        box(-.038,sign*.421,.272,.546,.476,.136,dark);
        box(-.302,sign*.421,.646,.11,.47,.657,dark);
        box(-.318,sign*.421,1.067,.134,.28,.236,dark);
      }
      const wheel=part(new THREE.TorusGeometry(.151,.019,8,32),dark,.406,.426,.802);
      wheel.rotation.y=1.21;
      anchors.seat=V3(-.042,.421,.34);
    }
    return {root:car,openDoor(fraction){
      if(!interactive)throw Error('Spawn with interactive enabled for movable doors');
      door.rotation.z=-1.16*clamp(fraction,0,1);
    },anchor:name=>interactive&&name==='driver'?door.localToWorld(V3(-1.03,.034,.619)):car.localToWorld(anchors[name].clone()),drive(distance,steer=0){
      for(const {wheel,pivot,front} of wheels){wheel.rotation.y=distance/R;if(front)pivot.rotation.z=steer;}
    }};
  }
};
