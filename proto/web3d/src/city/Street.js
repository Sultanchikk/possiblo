//#include src/vehicles/Fleet.js
// Build in local coordinates with a clear pedestrian corridor on both sides.
const city={
  createStreet({length=96,seed=417,time='sunset',traffic=true,detail='high',style='japanese_suburb',extras=[]}={}){
    if(style!=='japanese_suburb'||!['sunset','day','night'].includes(time)||!['high','low'].includes(detail))throw Error('Unknown street preset');
    if(!Number.isFinite(length)||length<32||length>240)throw Error('Street length must be 32–240 metres');
    const rand=rng(seed),pick=a=>a[Math.floor(rand()*a.length)],night=time==='night',sunset=time==='sunset';
    const root=new THREE.Group(),half=length/2,high=detail==='high',cars=[],lots=[],batches=new Map();
    const ink=0x222c40,metal=0x43536a,white=0xfff1d8,amber=0xffb451;
    const cube=new THREE.BoxGeometry(),leaf=new THREE.DodecahedronGeometry(.5,0);
    const opaque=new THREE.MeshLambertMaterial(),lit=new THREE.MeshBasicMaterial();
    const model=new THREE.Object3D();
    function add(x,y,z,w,d,h,col,angle=0,glow=false,geometry=cube){
      const key=geometry===leaf?'leaf':glow?'lit':'solid';
      if(!batches.has(key))batches.set(key,{geometry,mat:glow?lit:opaque,items:[]});
      model.position.set(x,y,z);model.scale.set(w,d,h);model.rotation.set(0,0,angle);model.updateMatrix();
      batches.get(key).items.push([model.matrix.clone(),new THREE.Color(col)]);
    }
    function sign(x,y,z,w,h,s,text,bg,fg=white){
      const m=texCanvas(768,192,(ctx,W,H)=>{
        ctx.fillStyle='#'+bg.toString(16).padStart(6,'0');ctx.fillRect(0,0,W,H);
        ctx.fillStyle='#'+fg.toString(16).padStart(6,'0');ctx.font='bold 114px "Noto Sans CJK JP",sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,384,89,700);
      });
      const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:m}));
      panel.position.set(x,y,z);panel.rotation.set(Math.PI/2,0,s===1?0:Math.PI,'ZXY');root.add(panel);
    }
    function tree(x,y){
      add(x,y,.29,1.18,.99,.32,metal);add(x,y,1.35,.17,.18,2.4,0x5d443f);
      for(let i=0;i<22;i++){
        const a=i*2.4,r=rand()*1.14,z=3.2+rand()*1.32-r*.55;
        add(x+r*Math.sin(a),y+r*.79*Math.cos(a),z,1.54,1.26,1.46,z>3.52?0x92ba51:pick([0x548749,0x296858,0x537e44]),a,false,leaf);
      }
    }
    function bench(x,y,s){
      for(let i=-1;i<=1;i++)add(x,y+i*.144,.62,1.65,.125,.065,0xbc7442);
      for(const k of [-1,1])add(x+.64*k,y,.4,.065,.42,.46,ink);
      for(let i=0;i<2;i++)add(x,y-s*.2,.86+i*.17,1.65,.065,.14,0xbc7442);
    }
    function vending(x,y,s){
      add(x,y,1.12,1.16,.77,1.92,0xc93433);
      add(x,y-s*.398,1.5,1.02,.04,.88,0xf1fbff,0,true);
      for(let j=0;j<3;j++)for(let i=0;i<8;i++)add(x-.42+i*.12,y-s*.425,1.23+.27*j,.082,.03,.174,[0xca5344,0x528eb6,amber,0x218879][(i+j)%4]);
      add(x,y-s*.4,.51,.83,.052,.21,ink);add(x+.28,y-s*.4,.86,.31,.05,.13,metal);
      sign(x-.21,y-s*.431,.85,.6,.156,s,"SODA",0xc93433);
    }
    function lamp(x,y,s){
      add(x,y,2.7,.104,.104,5.18,metal);add(x,y-s*.52,5.29,.1,1.12,.11,metal);
      add(x,y-s*1.1,5.2,.33,.86,.13,ink);add(x,y-s*1.1,5.12,.27,.8,.04,white,0,true);
    }
    const props={tree,bench,vending,lamp};
    const names=[['喫茶  ツキ',0x256866],['らーめん',0xc93635],['SORA MART',0x186389],['花 屋',0xb95168],['青山書店',0x333e5c],['パン工房',0xd47726]];
    function shop(x,s,w,index){
      const [name,color]=names[index%names.length],floors=1+Math.floor(rand()*4),h=3.6+floors*2.85;
      const wall=pick([0xe4b59a,0xf4dfbf,0x92b7be,0xb8b5b4,0xd1a590,0xe3e3ce]);
      lots.push({x,side:s,width:w,height:h,name});
      const b=(a,y,z,l,d,f,c,glow=false)=>add(x+a,s*y,z,l,d,f,c,0,glow);
      b(0,11.5,h/2,w-.06,8,h,wall);b(0,11.5,h,w+.06,8.14,.21,metal);
      b(-w*.19,10,h+.51,2,2,.93,0xadb6be);
      b(0,7.44,1.44,w-.45,.14,2.52,ink);
      for(let k=-2;k<=2;k++){
        const a=k*(w-.53)/5;
        b(a,7.35,1.46,(w-.53)/5-.09,.07,2.23,k===0?0x273244:night?amber:0x426175,night&&k!==0);
        b(a,7.29,2.07,(w-.53)/5-.05,.05,.049,metal);
        if(k!==0)b(a,7.27,1.05,.58,.04,.31,k>0?0xf3b24f:white);
      }
      b(0,7.29,3.06,w-.21,.49,.84,color);
      sign(x,s*7.031,3.07,Math.min(w-.4,4.2),.78,s,name,color);
      for(let j=0;j<19;j++)b((j-9)*(w-.28)/19,6.99,2.56,(w-.28)/19,.95,.17,j%2?white:color);
      for(let j=0;j<floors;j++){
        const z=4.85+j*2.85;
        for(let k=-1;k<=1;k++){
          const a=k*w*.304;
          b(a,7.43,z,w*.235,.166,1.72,ink);
          b(a,7.33,z,w*.215,.06,1.55,night&&rand()>.44?amber:pick([0x395674,0x527892,0x334660]),night);
          b(a,7.277,z,.054,.04,1.56,metal);
          b(a,7.29,z-.87,w*.25,.38,.106,white);
        }
        if(high&&index%2===0){
          b(0,7.02,z-.98,w-.27,.94,.12,wall);b(0,6.55,z-.18,w-.27,.06,.074,metal);
          for(let l=-10;l<=10;l++)b(l*(w-.34)/20,6.55,z-.57,.038,.04,.78,metal);
        }
      }
      if(high){
        b(-w*.477,7.38,h/2,.085,.09,h,metal);
        b(w*.39,6.91,4.32,.15,1.13,1.61,color);
        if(index%3===1)vending(x-w*.35,6.82*s,s);
      }
    }
    add(0,0,-.1,length,8,.2,0x495366);
    for(let x=-half+1;x<half-1;x+=4)if(Math.abs(x)>3)add(x,0,.006,2.04,.107,.009,0xffc16a);
    for(let j=-5;j<=5;j++)add(0,j*.68,.008,3.48,.38,.012,white);
    for(const s of [-1,1]){
      add(0,3.62*s,.008,length,.09,.012,white);
      add(0,s*5.75,.08,length,3.5,.16,0xa5a2a0);
      for(let x=-half+1.5;x<half;x+=1.5)add(x,s*5.75,.161,.014,3.48,.002,0x747780);
      add(0,s*5.42,.162,length,.216,.003,0xe4b658);
      add(-2.87*s,s*1.9,.012,.36,3.42,.014,white);
      for(let x=-half+.5;x<half;x++)add(x,s*4.07,.139,.971,.19,.095,0xddd7c4);
      const n=Math.ceil(length/8),w=length/n;
      for(let i=0;i<n;i++){
        const x=-half+(i+.5)*w;
        shop(x,s,w,i+(s>0?1:3));
        const p=x+(s===1?1:-1);
        if(Math.abs(p)>3.5){
          if(i%2)tree(p,s*4.93);else lamp(p,s*4.55,s);
          if(i%4===2)bench(p+2,s*4.81,s);
        }
      }
      for(let i=-1;i<=1;i++){
        const points=[];
        for(let k=0;k<=80;k++){
          const x=-half+length*k/80;
          points.push(V3(x,s*4.82+i*.24,7.7-.64*Math.abs(Math.sin(Math.PI*(x+half)/16))+.13*i));
        }
        root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),120,.015,4,false),new THREE.MeshBasicMaterial({color:ink})));
      }
      for(let x=-half;x<=half;x+=16){
        add(x,s*4.82,4,.17,.17,8,metal);add(x,s*4.82,7.65,.11,1.21,.12,ink);
      }
      const px=-2.27*s;
      add(px,s*4.26,1.8,.092,.092,3.38,ink);
      add(px,s*4.26,3.32,.25,.51,.83,ink);
      for(const k of [-1,1])add(px,s*4.26,3.32+k*.181,.28,.3,.283,k>0?0x452834:0x57efa0,0,true);
    }
    // Distant blocks terminate the street sightline beyond the driveable strip.
    for(const s of [-1,1])for(let i=-5;i<=5;i++){
      const h=10+rand()*24;
      add(s*(half+11+rand()*8),i*7,h/2,9,7,h,metal);
    }
    for(const {type,x,y,side=Math.sign(y)||1} of extras){
      if(!Object.hasOwn(props,type))throw Error('Unknown prop '+type);
      props[type](x,y,side);
    }
    for(const {geometry,mat,items} of batches.values()){
      const mesh=new THREE.InstancedMesh(geometry,mat,items.length);
      items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
      mesh.receiveShadow=true;mesh.castShadow=mat!==lit;root.add(mesh);
    }
    if(traffic)for(const [index,id] of Object.keys(fleet417).entries()){
      const car=vehicles.spawn(id),dir=index?-1:1;
      const contact=new THREE.Mesh(new THREE.PlaneGeometry(fleet417[id].length*.97,1.74),new THREE.MeshBasicMaterial({transparent:true,opacity:.38,color:0x101928,depthWrite:false}));
      contact.position.z=.017;car.root.add(contact);
      car.root.rotation.z=index?Math.PI:0;
      root.add(car.root);cars.push({...car,dir,id});
    }
    const update=t=>cars.forEach(({root:car,dir,drive},i)=>{
      const distance=t*(i?4.6:5.6),span=length+6;
      const x=((distance-12+span*1.5)%span+span)%span-span/2;
      car.position.set(dir*x,dir*1.88,0);drive(distance);
    });
    update(0);
    const lights=new THREE.Group();
    const sky=night?0x28376d:time==='day'?0x99d5ff:0xffdfbd;
    const haze=night?0x464878:time==='day'?0xb5d3e5:0xefccc7;
    const fill=new THREE.HemisphereLight(0xd4e6ff,0xd9b5c0,night?.64:1.62);
    fill.position.set(0,0,8);
    const key=new THREE.DirectionalLight(night?0x77aaff:time==='day'?0xfffbee:0xffd28d,night?.78:2.54);
    key.position.set(-18,-6,time==='day'?32:18);key.castShadow=true;
    Object.assign(key.shadow.camera,{left:-22,right:22,bottom:-22,top:22,near:.3,far:65});
    key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.027;key.shadow.bias=-.00017;
    lights.add(fill,key,key.target);
    function lightScene(world){
      world.background=new THREE.Color(sky);world.fog=new THREE.FogExp2(haze,.026);
      root.add(lights);
    }
    return {root,update,cars,lots,lightScene,sidewalkHeight:.16};
  }
};
