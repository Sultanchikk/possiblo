// Z-up sets. The central strip y=-1.2..0 stays clear for blocking.
const interiors={
  types:['apartment','classroom','hospital','office','laboratory'],
  createRoom({type='apartment',seed=417,time='day',detail='high',cinematic=false}={}){
    if(!this.types.includes(type)||!['day','sunset','night'].includes(time)||!['high','low'].includes(detail))throw Error('Unknown interior preset');
    const root=new THREE.Group(),random=rng(seed),anchors={},pick=a=>a[Math.floor(random()*a.length)];
    const home=type==='apartment',school=type==='classroom',lab=type==='laboratory',ward=type==='hospital',office=type==='office';
    const night=time==='night',warm=time==='sunset',high=detail==='high';
    const white=0xfff7e5,ink=0x202d41,steel=0x566b81,wood=0xbe8151,honey=0xedb77b,leaf=0x427d69,mint=0x65dfcf,ice=0xb2edff;
    const wall=lab?0x40536b:ward?0xdaf2ed:school?0xffedc8:office?0x9cafc2:0xffe2bb;
    const batches=new Map(),temp=new THREE.Object3D();
    const shapes=[new THREE.BoxGeometry(),new THREE.CylinderGeometry(.5,.5,20,24).rotateX(Math.PI/2).scale(1,1,.05),new THREE.DodecahedronGeometry(.5,1),new RoundedBoxGeometry(1,1,1,2,.13)];
    function part(x,y,z,w,d,h,color,kind=0,light=false,rotation=0){
      const emitter=cinematic&&light&&[0x64edff,ice,mint,0x518bca].includes(color);
      const key=kind+4*Number(light)+4*Number(emitter);
      if(!batches.has(key))batches.set(key,[]);
      temp.position.set(x,y,z);temp.scale.set(w,d,h);temp.rotation.set(0,rotation,0);temp.updateMatrix();
      batches.get(key).push([temp.matrix.clone(),new THREE.Color(color)]);
    }
    const emit=(x,y,z,w,d,h,c)=>part(x,y,z,w,d,h,c,0,true);
    const round=(x,y,z,w,d,h,c)=>part(x,y,z,w,d,h,c,3);
    const pole=(x,y,z,r,h,c)=>part(x,y,z,r,r,h,c,1);
    function picture(x,y,z,w,h,paint){
      const map=texCanvas(768,Math.round(768*h/w),paint);
      const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map}));
      panel.position.set(x,y,z);panel.rotation.x=Math.PI/2;root.add(panel);
    }
    function text(x,y,z,w,h,caption,bg,fg){
      picture(x,y,z,w,h,(c,a,b)=>{
        c.fillStyle=bg;c.fillRect(0,0,a,b);c.fillStyle=fg;c.font='bold '+b*.72+'px sans-serif';
        c.textAlign='center';c.textBaseline='middle';c.fillText(caption,a/2,b*.53,a*.93);
      });
    }
    function plant(x,y,z,k=1){
      pole(x,y,z+.22*k,.46*k,.44*k,0xcc8664);
      for(let i=0;i<14;i++){
        const a=i*2.4;
        part(x+.21*k*Math.sin(a),y+.18*k*Math.cos(a),z+k*(.63+.42*random()),.25*k,.22*k,.68*k,pick([leaf,0x649759,0x326450]),2,false,Math.sin(a)*.83);
      }
    }
    function table(x,y,w,d,h,c){
      part(x,y,h-.045,w,d,.09,c);
      for(const s of [-1,1])for(const q of [-1,1])part(x+s*(w/2-.085),y+q*(d/2-.075),h/2,.054,.054,h-.06,ink);
    }
    function chair(x,y,c){
      round(x,y,.46,.49,.48,.078,c);round(x,y-.208,.804,.49,.073,.33,c);
      for(const s of [-1,1]){
        pole(x+s*.185,y-.188,.406,.035,.812,steel);pole(x+s*.185,y+.16,.22,.035,.44,steel);
      }
    }
    function computer(x,y,z){
      part(x,y,z+.18,.069,.09,.35,ink);part(x,y,z+.419,.86,.08,.51,ink);
      emit(x,y-.044,z+.42,.81,.01,.454,0x16304b);
      for(let i=0;i<7;i++)emit(x-.21+random()*.07,y-.052,z+.57-i*.05,.12+.18*random(),.01,.013,i%3?ice:mint);
      for(let i=0;i<9;i++){const h=.04+.23*random();emit(x+.038+i*.039,y-.053,z+.237+h/2,.024,.01,h,0x518bca);}
      part(x,y-.31,z+.023,.56,.18,.04,steel);
    }
    function shelves(x,y,w){
      part(x,y,1.34,w,.42,2.68,ink);
      for(let j=0;j<5;j++){
        part(x,y-.19,.19+.51*j,w,.26,.06,wood);
        if(high)for(let i=0;i<12;i++){
          const h=.26+.17*random();
          part(x+(i-5.5)*w/13,y-.222,.22+j*.51+h/2,w/14,.17,h,pick([0xae5943,0x517981,0xdca05f,white,steel]));
        }
      }
    }
    // Window wall and outside skyline. The daylight key enters through the openings.
    part(0,0,-.088,10,8,.16,lab?ink:steel);
    for(let i=0;i<10;i++)for(let j=0;j<(home||school?32:8);j++){
      const step=home||school?.25:1;
      part(i-4.5,-4+step*(j+.5),-.024,.992,step-.008,.048,home||school?pick([0xc58f65,0xd59f76,0xd09968]):lab?0x54647a:0xb9c8cd);
    }
    part(0,4.06,1.8,10,.12,3.6,wall);part(5.06,0,1.8,.12,8,3.6,wall);
    part(0,3.955,.12,10,.09,.24,steel);
    part(-5,0,.39,.18,8,.78,wall);part(-5,0,3.38,.18,8,.44,wall);
    for(let j=-4;j<=4;j++)part(-5,j,2,.14,.064,2.45,white);
    part(-5,0,2.6,.13,8,.05,white);part(-4.94,0,.8,.34,8,.09,white);
    emit(-9,0,3,.08,32,12,night?0x172a54:warm?0xffd29e:0xb7e4ff);
    for(let i=-12;i<=12;i++){
      const h=.9+random()*3.2;
      emit(-8,i,h/2,.3,.98,h,night?0x253768:0x8eabc6);
      for(let k=0;k<4;k++)emit(-7.82,i,h-.25-.38*k,.02,.55,.16,night?0xffdc95:0xe2f8ff);
    }
    const ceiling=new THREE.Mesh(new THREE.BoxGeometry(10.2,8.1,.12),new THREE.MeshLambertMaterial({color:lab?0x233349:white}));
    ceiling.position.z=3.65;root.add(ceiling);
    for(const x of [-2.8,0,2.8]){
      part(x,1,3.53,1.84,.42,.12,ink);emit(x,1,3.455,1.75,.35,.04,lab?ice:white);
    }
    if(home){
      part(0,1.65,.016,5.1,3.2,.028,0x577575);
      for(const i of [-1,1])part(0,1.65+i*1.42,.035,4.84,.04,.006,white);
      round(-.49,2.86,.39,3.53,1.15,.51,0x317676);
      round(-.49,3.34,.87,3.51,.32,.92,0x398482);
      for(let i=-1;i<=1;i++)round(-.49+i,2.73,.635,.985,.86,.18,0x60a19b);
      for(const i of [-1,1]){
        round(-.49+1.65*i,2.85,.64,.28,1.16,.64,0x367d7b);
        part(-.49+i*1.13,2.97,1,.54,.24,.54,i>0?0xf19156:0xffcc71,3,false,i*.26);
      }
      table(-.54,1.21,1.85,.8,.436,honey);anchors.table=V3(-.54,1.21,.436);
      pole(-.28,1.13,.54,.16,.21,white);part(-1,1.2,.47,.52,.35,.065,0xcd6252);
      shelves(3.35,3.59,1.86);plant(-3.56,2.43,0,1.67);plant(2.48,.8,0);
      pole(1.73,3,.89,.045,1.78,ink);pole(1.73,3,1.73,.63,.42,0xffc071);
      part(-.55,3.91,2.25,2.31,.09,1.44,ink);
      picture(-.55,3.84,2.25,2.19,1.33,(c,w,h)=>{
        c.fillStyle='#fff0ce';c.fillRect(0,0,w,h);c.fillStyle='#e87050';c.beginPath();c.arc(475,170,104,0,Math.PI*2);c.fill();
        for(let j=0;j<3;j++){c.fillStyle=['#80b7aa','#3e7880','#224460'][j];c.beginPath();c.moveTo(0,h);for(let i=0;i<=w;i++)c.lineTo(i,255+j*67+54*Math.sin(i*.009+j*2));c.lineTo(w,h);c.fill();}
      });
    }else if(school){
      part(0,3.88,1.97,6.25,.19,1.93,wood);
      picture(0,3.766,1.97,6.09,1.8,(c,w,h)=>{
        c.fillStyle='#20534d';c.fillRect(0,0,w,h);c.fillStyle=c.strokeStyle='#f4efd7';c.font='italic 30px serif';
        c.fillText('A² + B² = C²',58,85);c.fillText('sin θ = a / c',67,142);
        c.lineWidth=3;c.beginPath();c.moveTo(350,166);c.lineTo(545,166);c.lineTo(545,47);c.closePath();c.stroke();
        c.fillText('c',414,93);c.fillText('a',558,112);c.fillText('b',439,197);c.font='18px sans-serif';c.fillText('07 / 12',663,41);
      });
      for(const x of [-3.45,-1.64,1.64,3.45])for(const y of [.85,2.36]){
        table(x,y,1.2,.63,.76,honey);chair(x,y-.51,wood);
        if(high)part(x+.12,y,.785,.334,.25,.04,pick([white,0xb2e8ed,0xc46c5a]));
      }
      table(0,3.21,1.75,.62,.96,wood);part(0,3,.56,1.69,.07,.73,wood);
      plant(-4.21,3.28,0);anchors.board=V3(0,3.75,1.9);
    }else if(ward){
      part(0,3.93,1.61,10,.08,.34,0x5caca4);
      for(const s of [-1,1]){
        const x=s*2.25;
        round(x,2.04,.6,1.57,2.81,.31,white);round(x,2.96,.856,1.18,.62,.22,white);
        round(x,1.63,.784,1.61,1.76,.22,0x70b4c8);
        for(const d of [-1,1]){
          part(x,2.04+1.37*d,.75,1.67,.106,.68,0x81adae);
          for(const a of [-1,1])pole(x+a*.68,2.04+1.22*d,.31,.081,.62,steel);
        }
        pole(x+.995,2.68,1.09,.034,2.18,steel);round(x+1.08,2.68,1.85,.21,.13,.4,ice);
        text(x,3.83,2.43,1,.436,s<0?'01':'02','#18747c','#ffffff');
      }
      table(0,2.99,1.07,.85,.97,white);computer(0,3.14,.97);
      for(const s of [-1,1])emit(0,3.87,2.51,s>0?.69:.2,.061,s>0?.2:.69,mint);
      anchors.bed=V3(-2.25,1.63,.9);
    }else if(office){
      part(0,3.91,1.88,6.93,.12,2.89,ink);
      for(let i=-3;i<=3;i++)emit(i,3.82,1.88,.945,.03,2.73,night?0x27324c:0x85b0cc);
      for(let i=0;i<26;i++){
        const h=.36+1.47*random();emit((i-12.5)*.254,3.79,.53+h/2,.236,.023,h,0x496482);
      }
      for(let j=-12;j<=12;j++)for(let k=0;k<4;k++){
        if(random()>.36)emit(j*.25,3.77,.61+.082*k,.126,.008,.023,0xffd381);
      }
      for(const x of [-2.26,2.26])for(const y of [.894,2.86]){
        table(x,y,2.42,.89,.79,white);chair(x,y-.52,ink);computer(x,y+.11,.79);
        if(high)plant(x+.84,y,.79,.36);
      }
      plant(-4.25,2.13,0,1.61);plant(4.25,2.13,0,1.61);
      anchors.desktop=V3(2.26,.9,.79);
    }else{
      for(let i=-4;i<=4;i++){part(i,3.94,1.77,.96,.13,3.48,steel);emit(i,3.84,3.12,.79,.04,.052,ice);}
      for(const s of [-1,1]){
        const x=2.86*s;
        part(x,2.76,.49,2.23,1.1,.98,ink);part(x,2.76,1,2.37,1.2,.08,white);
        computer(x,2.99,1.04);
        for(let i=0;i<5;i++)pole(x-.93+.131*i,2.43,1.2,.097,.32,i%2?mint:ice);
        for(let i=0;i<3;i++)part(x+(i-1)*.71,2.19,.52,.665,.035,.72,steel);
      }
      for(const z of [.24,2.77]){
        pole(0,2.53,z,1.94,.41,ink);pole(0,2.53,z+.03,1.98,.076,mint);
      }
      for(const x of [-.82,.82]){
        part(x,2.55,1.51,.164,.31,2.36,ink);emit(x,2.37,1.51,.068,.034,2.27,mint);
      }
      part(0,2.53,1.45,.85,.85,.85,0x64edff,2,true,.55);
      text(0,1.52,.24,.86,.286,'LAB  417','#132239','#88efff');
      for(let i=0;i<3;i++){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(.66+i*.035,.012,6,60),new THREE.MeshBasicMaterial({color:0x8dfcf5}));
        ring.position.set(0,2.53,1.45);ring.rotation.set(.31+i*.87,.6*i,0);root.add(ring);
      }
      for(let i=0;i<36;i++)part(random()*1.28-.64,2.03+.9*random(),.49+1.95*random(),.026,.026,.026,ice,2,true);
      anchors.core=V3(0,2.53,1.45);
    }
    for(const [key,list] of batches){
      const material=key>=4?new THREE.MeshBasicMaterial():new THREE.MeshLambertMaterial();
      const mesh=new THREE.InstancedMesh(shapes[key%4],material,list.length);
      list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
      if(key>=8)mesh.layers.enable(2);
      mesh.castShadow=key<4;mesh.receiveShadow=true;root.add(mesh);
    }
    const ambient=new THREE.HemisphereLight(0xe4f3ff,0xc7bcd0,night||lab?1:1.88);ambient.position.z=5;root.add(ambient);
    const sun=new THREE.DirectionalLight(warm?0xffbd7b:night?0x7aaaff:0xfff1db,night?.87:2.22);
    sun.position.set(-10,-3,warm?4:6);sun.castShadow=true;sun.shadow.normalBias=.018;sun.shadow.bias=-.00016;
    Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:25});sun.shadow.mapSize.set(1536,1536);
    root.add(sun,sun.target);
    if(office||lab){
      const rim=new THREE.DirectionalLight(0xc2e2ff,.9);rim.position.set(1,-3,3);root.add(rim,rim.target);
    }
    const light=new THREE.PointLight(lab?mint:warm?0xffae54:0xe1f3ff,lab?17:8,8);
    light.position.set(lab?0:1,lab?2.04:1,lab?1.55:2.52);root.add(light);
    return {root,anchors,anchor:name=>root.localToWorld(anchors[name].clone())};
  }
};
