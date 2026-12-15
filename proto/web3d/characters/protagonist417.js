// 417 close-up sheet. Local coordinates on the forward hemisphere.
const facePalette417=['#f5f1e6','#100d1b','#dee0f3','#ffffff'].map(c=>flatM(c));
function face417(mesh,state){
  const face=new Face(), idle=state==='idle', hit=state==='hit';
  for(const s of [-1,1]){
    const x=.071*s, y=idle?-.031:.031;
    const lid=u=>y+(idle?-.045:-s*.39)*(u-x);
    if(!idle){
      face.stroke(quad([x-s*.04,.055],[x,.077],[x+s*.051,.088]),.017,.009,0,.002);
    }
    if(hit){
      face.stroke(quad([x-.029,y],[x,y-.014],[x+.029,y]),.01,.009,0,.003);
      continue;
    }
    const white=ell(x,y-.003,.035,idle?.039:.046,48).map(([u,v])=>[u,Math.min(v,lid(u))]);
    face.fan(white,0,.0016);
    if(idle){
      face.stroke(quad([x-.05,y+.002],[x-.028,y+.001],[x-.011,y]),.013,.009,0,.002);
      face.stroke(quad([x+.009,y+.003],[x+.024,y+.002],[x+.046,y+.001]),.005,.0006,0,.002);
    }
    const px=x-s*.003, py=y-(idle?.023:.025);
    face.fan(ell(px,py,.0215,.022,36),2,.0027);
    face.fan(ell(px,py,.0178,.018,36),1,.0035);
    face.fan(ell(px+s*.0055,py+.004,.0044,.0044,18),3,.0042);
  }
  if(idle){
    face.stroke(quad([-.05,-.139],[0,-.145],[.05,-.142]),.014,.014,0,.002);
    for(const x of [-.05,.05])face.fan(ell(x,x<0?-.139:-.142,.006,.006),0,.0021);
  }else{
    face.stroke(quad([-.04,-.094],[0,-.095],[.041,-.096]),.014,.0006,0,.002);
  }
  setGeo(mesh,face.vs,face.fs,face.mi);
}
function actor417(who, enemy=false, expression=()=>"idle"){
  const o={}, skin=cel417(enemy?'#0D0F12':'#15171C','#0b0d15',null,1);
  const shirt=enemy?cel417('#252c39','#0D0F12',null,.88):cel417('#E6E7F2','#9FA6BC');
  const pants=enemy?skin:cel417('#8891A2','#586072');
  const mesh=(geometry,material,width=1)=>M(geometry,material,anime.outline*width);
  const cap=(l,a,b,m)=>mesh(geo(...capsuleGeo(l,a,b)),m,.78);
  const oval=(a,b,c,m,ol,sq,off)=>mesh(geo(...ellipGeo(a,b,c,28,16,sq,off)),m,.78);
  const tube=(top,bottom,length,m)=>mesh(new THREE.CylinderGeometry(top,bottom,length,32)
    .rotateX(Math.PI/2).translate(0,0,length/2),m);
  o.head=mesh(new THREE.SphereGeometry(R_HEAD,56,40),skin);
  o.neck=cap(.14,.046,.043,skin);
  o.chest=mesh(new RoundedBoxGeometry(.264,enemy?.45:.367,.61,5,.081),shirt);
  const coords=o.chest.geometry.attributes.position;
  for(let i=0;i<coords.count;i++){
    const z=coords.getZ(i);
    coords.setY(i,coords.getY(i)*(1-.25*z));
  }
  o.chest.geometry.computeVertexNormals();
  const collar=mesh(new THREE.TorusGeometry(.082,.019,10,40),shirt,.72);
  o.chest.add(collar); collar.position.z=.306;
  if(!enemy){
    o.face=new THREE.Mesh(new THREE.BufferGeometry(),facePalette417);
    o.head.add(o.face);
    const patch=texCanvas(384,168,(c,w,h)=>{
      c.fillStyle='#101218'; c.fillRect(0,0,w,h); c.fillStyle='#fff';
      c.font='bold 150px sans-serif'; c.textAlign='center'; c.fillText('417',w/2,138);
    });
    const badge=new THREE.Mesh(new THREE.PlaneGeometry(.191,.084),new THREE.MeshBasicMaterial({map:patch}));
    badge.rotation.set(Math.PI/2,0,-Math.PI/2,'ZXY'); badge.position.set(-.134,0,.147); o.chest.add(badge);
  }else{
    const visor=mesh(new RoundedBoxGeometry(.074,.301,.067,3,.028),flatM('#C83232'));
    visor.position.set(.177,0,.013); o.head.add(visor); visor.layers.enable(2);
  }
  for(const s of ['L','R']){
    o['ua'+s]=cap(.29,.039,.032,skin); o['fa'+s]=cap(.28,.037,.026,skin);
    o['sleeve'+s]=tube(.093,.088,.211,shirt);
    const shoulder=oval(.092,.092,.061,shirt);
    o['sleeve'+s].add(shoulder);
    const cuff=mesh(new THREE.TorusGeometry(.087,.005,7,28),shirt,.45);
    cuff.position.z=.208; o['sleeve'+s].add(cuff);
    buildHand(o,s,skin,skin,cap,oval); o['gcf'+s].visible=false;
    o['tg'+s]=cap(.4,.093,.076,pants); o['sh'+s]=cap(.4,.044,.031,skin);
    o['crop'+s]=cap(enemy?.34:.148,.078,.066,pants);
    o['ft'+s]=oval(.103,.048,.041,skin,0,null,[.046,0,-.034]);
    for(let i=0;i<4;i++){
      const toe=oval(.031,.013,.017,skin); o['ft'+s].add(toe);
      toe.position.set(.13-.004*i,.016*(i-1.5),-.057);
    }
  }
  return {who,o,poseVisual(J,t){
    place(o.head,J.hc,J.Mh); place(o.chest,J.hip.clone().add(ap(J.Mc,0,0,.197)),J.Mc);
    segPlace(o.neck,J.neck,J.hc);
    if(o.face) face417(o.face,expression(t,J.p),t);
    for(const [s,sd] of [['L',1],['R',-1]]){
      for(const [key,start,end] of [['ua','sh','el'],['sleeve','sh','el'],['fa','el','wr'],
          ['tg','hj','kn'],['sh','kn','an'],['crop','kn','an']]){
        segPlace(o[key+s],J[start+s],J[end+s]);
      }
      poseHand(o,s,sd,J,J['wr'+s].clone().sub(J['el'+s]).normalize());
      place(o['ft'+s],J['an'+s],J.Y);
    }
    return J;
  }};
}
