// The plaza as a simple 3D layout drawn flat every frame through C.persp (lib/persp.js), for camera tilts and
// cranes that feel 3D (user 2026-12-19). Same night palette as plaza_night.js: blue-violet towers with warm and
// cold lit windows (recessed: dark sill band), wet granite slabs, lamps with warm pools, a green Tower banner.
//  const set=C.sets.plaza_tilt(stage,{seed}); each frame: set.draw(cam,t) BEFORE placing actors.
// Layers it makes: 'tilt_sky' (screen-fixed gradient), 'tilt_world' (redrawn), actors go in a depth-0 layer
// added after it (e.g. stage.layer('tilt_act',0.001)).
(function(){
const C=Court,K=C.lib.kit,{sin,cos,abs,min,max,floor,PI}=Math
C.sets.plaza_tilt=(stage,o={})=>{o=Object.assign({seed:3,fountain:[3.6,12]},o);const [FX,FZ]=o.fountain
 const sky=stage.layer('tilt_sky',0)
 K.paint(sky,-960,-540,1920,1080,(c)=>{c.fillStyle=K.lin(c,0,-540,0,540,[0,'#070a14'],[.5,'#141b2d'],[.85,'#2c2a3e'],[1,'#4a3644']);c.fillRect(-960,-540,1920,1080)
  const r=K.rng(5);for(let i=0;i<30;i++)K.oval(c,-960+r()*1920,-540+r()*800,180+r()*420,14+r()*36,`rgba(80,78,104,${.1+r()*.18})`)},{res:.5,blur:5})
 const world=stage.layer('tilt_world',.0005),g=new PIXI.Graphics(),gl=new PIXI.Container();world.addChild(g,gl)
 // layout (metres): a street canyon opening onto the plaza; the actor stands near z=8
 const r=K.rng(o.seed),B=[]
 const box=(x0,x1,z0,z1,h,col)=>B.push({x0,x1,z0,z1,h,col,seed:floor(r()*1e6)})
 for(let z=-24;z<70;z+=11+r()*5){box(-30,-12,z,z+9+r()*3,26+r()*40,['#20273a','#283048','#1d2334'][floor(r()*3)]);box(12,30,z,z+9+r()*3,26+r()*44,['#222a3e','#2a3147','#1f2536'][floor(r()*3)])}
 box(-12,12,70,80,60,'#30384e') // the screen block at the end of the canyon
 const lamps=[[-4.5,6],[5,3],[-7,-2],[7,-2],[-7,16],[7,20],[-7,30],[7,34],[-7,44],[7,48]]
 const glows=lamps.map(()=>K.glow(gl,0,0,100,0xffd9a0,.5))
 const hex=c=>C.hex(c),shade=(c,k)=>K.mixc(c,0x000000,k)
 const poly=(pts,col,alpha=1)=>{if(!pts)return;g.poly(pts.flat()).fill({color:col,alpha})}
 const api={
  draw(cam,t){g.clear()
   // ground: wet granite in 3 m slabs, darker far, slab joints
   poly(cam.clip([[-60,0,-30],[60,0,-30],[60,0,90],[-60,0,90]]),0x262b38)
   for(let x=-12;x<=12;x+=1.5){const l=cam.clip([[x-.04,0,-28],[x+.04,0,-28],[x+.04,0,80],[x-.04,0,80]]);poly(l,0x14171f,.8)}
   for(let z=-28;z<=80;z+=1.5){const l=cam.clip([[-12,0,z-.04],[12,0,z-.04],[12,0,z+.04],[-12,0,z+.04]]);poly(l,0x14171f,.8)}
   // wet puddles: soft ovals reflecting lamps (warm) and the screen (cold)
   for(const [x,z,rx,rz,col] of [[-2,6,1.6,.9,0x9fb4ff],[3,11,1.2,.7,0xffcf9a],[-4,22,2,1,0xffcf9a],[1,34,2.4,1.1,0x8fb0ff],[5,2,1,.6,0xffcf9a]]){
    const N=18,pts=Array.from({length:N},(_,i)=>[x+Math.cos(i/N*PI*2)*rx,.005,z+Math.sin(i/N*PI*2)*rz]);poly(cam.clip(pts),0x141826,.55);poly(cam.clip(pts.map(p=>[x+(p[0]-x)*.6,.006,z+(p[2]-z)*.6])),col,.1)}
   // fountain at o.fountain: raised rim (lit top, dark outer wall), teal water with rings, centre pillar
   {const N=28,ring=(r,y)=>Array.from({length:N},(_,i)=>[FX+Math.cos(i/N*PI*2)*r,y,FZ+Math.sin(i/N*PI*2)*r])
    const sh=cam.clip(ring(2.9,.01).map(p=>[p[0]+.3,p[1],p[2]+.3]));poly(sh,0x000000,.35)
    const o0=ring(2.6,0),o1=ring(2.6,.55);for(let i=0;i<N;i++){const j=(i+1)%N;poly(cam.clip([o0[i],o0[j],o1[j],o1[i]]),0x4a4c56)}
    poly(cam.clip(ring(2.6,.55)),0x8a8c96);poly(cam.clip(ring(2.25,.56)),0x2a8a8e)
    for(let k=0;k<3;k++){const u=(t*.45+k/3)%1,rp=cam.clip(ring(.5+u*1.6,.57));if(rp)g.poly(rp.flat()).stroke({width:2,color:0xbff5ef,alpha:.5*(1-u)})}
    const pc=Array.from({length:12},(_,i)=>[FX+Math.cos(i/12*PI*2)*.35,0,FZ+Math.sin(i/12*PI*2)*.35]),pt=pc.map(p=>[p[0],1.6,p[2]])
    for(let i=0;i<12;i++){const j=(i+1)%12;poly(cam.clip([pc[i],pc[j],pt[j],pt[i]]),i<6?0x6a6c76:0x3a3c46)}poly(cam.clip(pt),0xb0b2bc)}
   // benches (wood slats on dark legs) and bollards round the slab ring
   for(const [x,z,rot] of [[-3.2,10.5,0],[1.5,3.2,1.2]]){const c=Math.cos(rot),sn=Math.sin(rot),P=(a,y,b)=>[x+a*c-b*sn,y,z+a*sn+b*c]
    for(const [a,b] of [[-.8,-.2],[.8,-.2],[-.8,.2],[.8,.2]])poly(cam.clip([P(a-.05,0,b),P(a+.05,0,b),P(a+.05,.42,b),P(a-.05,.42,b)]),0x111318)
    for(let k=0;k<4;k++){const b0=-.25+k*.13;poly(cam.clip([P(-.95,.45,b0),P(.95,.45,b0),P(.95,.45,b0+.1),P(-.95,.45,b0+.1)]),k%2?0x7a5638:0x8a6442)}
    poly(cam.clip([P(-.95,.45,.27),P(.95,.45,.27),P(.95,.9,.3),P(-.95,.9,.3)]),0x6a4a30)}
   for(let k=0;k<6;k++){const x=-2.5+k*1.6,z=-1,N=10,b=Array.from({length:N},(_,i)=>[x+Math.cos(i/N*PI*2)*.13,0,z+Math.sin(i/N*PI*2)*.13])
    for(let i=0;i<N;i++){const j=(i+1)%N;poly(cam.clip([b[i],b[j],[b[j][0],.9,b[j][2]],[b[i][0],.9,b[i][2]]]),i<N/2?0x3a3e4a:0x22252e)}poly(cam.clip(b.map(p=>[p[0],.9,p[2]])),0x8a8e9a)}
   // building faces: front (toward -z) and the inner side (toward the canyon), painter's order far to near
   const faces=[]
   for(const b of B){const inner=b.x0<0?b.x1:b.x0,outer=b.x0<0?b.x0:b.x1
    faces.push({b,q:[[b.x0,0,b.z0],[b.x1,0,b.z0],[b.x1,b.h,b.z0],[b.x0,b.h,b.z0]],k:0,kind:'front'})
    faces.push({b,q:[[inner,0,b.z0],[inner,0,b.z1],[inner,b.h,b.z1],[inner,b.h,b.z0]],k:.38,kind:'side'})
    faces.push({b,q:[[b.x0,b.h,b.z0],[b.x1,b.h,b.z0],[b.x1,b.h,b.z1],[b.x0,b.h,b.z1]],k:-.12,kind:'roof'})}
   for(const f of faces){const m=f.q.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4,a[2]+p[2]/4],[0,0,0]),cq=cam.toCam(m);f.d=Math.hypot(cq[0],cq[1],cq[2])}
   faces.sort((a,b)=>b.d-a.d)
   for(const f of faces){const pts=cam.clip(f.q);if(!pts)continue
    if(f.kind==='roof'){if(cam.y<f.b.h)continue
     poly(pts,K.mixc(hex(f.b.col),0x8a90a8,.25));g.poly(pts.flat()).stroke({width:2,color:0x0a0c14,alpha:.8})
     // roof clutter with volume: a plant room and two vents, lit tops, dark sides
     const rr=K.rng(f.b.seed+3),bx=(f.b.x0+f.b.x1)/2,bz=(f.b.z0+f.b.z1)/2
     for(const [dx,dz,w,d,hh] of [[-2,-1,4,3,2.2],[3,2,1.2,1.2,1],[-4,3,1,1,.8]]){const x0=bx+dx-w/2,z0=bz+dz-d/2,y=f.b.h
      poly(cam.clip([[x0,y,z0],[x0+w,y,z0],[x0+w,y+hh,z0],[x0,y+hh,z0]]),0x161a24)
      poly(cam.clip([[x0,y,z0],[x0,y,z0+d],[x0,y+hh,z0+d],[x0,y+hh,z0]]),0x10131b)
      poly(cam.clip([[x0,y+hh,z0],[x0+w,y+hh,z0],[x0+w,y+hh,z0+d],[x0,y+hh,z0+d]]),0x5a6078)}
     const av=cam.project([bx,f.b.h+.5,bz]);if(av)g.circle(av[0],av[1],max(2,cam.f*.15/av[2])).fill(((t*.9+f.b.seed%7*.13)%1)<.2?0xff3030:0x501010)
     continue}
    const base=shade(hex(f.b.col),f.k)
    poly(pts,base)
    // windows: floors every 3.2 m, bays every 2.4 m; lit warm/cold or dark; recessed sill band
    const rr=K.rng(f.b.seed+(f.kind==='side'?7:0)),q=f.q,W=f.kind==='front'?f.b.x1-f.b.x0:f.b.z1-f.b.z0
    const at=(a,h)=>f.kind==='front'?[q[0][0]+a,h,q[0][2]]:[q[0][0],h,q[0][2]+a]
    for(let h=2.4;h<f.b.h-2;h+=3.2)for(let a=.8;a<W-1.4;a+=2.4){const lit=rr()<.36,warm=rr()<.66
     const w=cam.clip([at(a,h),at(a+1.4,h),at(a+1.4,h+1.9),at(a,h+1.9)]);if(!w)continue
     poly(w,lit?(warm?0xf3b878:0xa9c2ee):0x151a28);const s=cam.clip([at(a,h),at(a+1.4,h),at(a+1.4,h+.35),at(a,h+.35)]);poly(s,0x000000,.4)}
    // ledge/edge lines: roof parapet
    const top=cam.clip([q[3],q[2],[q[2][0],q[2][1]+.6,q[2][2]],[q[3][0],q[3][1]+.6,q[3][2]]]);poly(top,0x0b0e16)
    g.poly(pts.flat()).stroke({width:2,color:0x0a0c14,alpha:.8})}
   // lamp posts with warm heads, and one green banner on the nearest pair
   lamps.forEach(([x,z],i)=>{const p=cam.clip([[x-.14,0,z],[x+.14,0,z],[x+.09,5.5,z],[x-.09,5.5,z]]);poly(p,0x2a2f3c);if(p)g.poly(p.flat()).stroke({width:2,color:0x0a0c14})
    const arm=cam.clip([[x,5.3,z],[x+(x<0?.7:-.7),5.4,z],[x+(x<0?.7:-.7),5.5,z],[x,5.45,z]]);poly(arm,0x2a2f3c)
    const hd=cam.project([x+(x<0?.6:-.6),5.4,z]);if(hd){const s=cam.f/hd[2];g.roundRect(hd[0]-.35*s,hd[1]-.12*s,.7*s,.24*s,.08*s).fill(0x16181f);g.rect(hd[0]-.28*s,hd[1]+.06*s,.56*s,.06*s).fill(0xffe2b0)
     glows[i].position.set(hd[0],hd[1]);glows[i].width=glows[i].height=3.2*s;glows[i].visible=true}else glows[i].visible=false
    if(i<2){const bn=cam.clip([[x,3.2,z],[x+(x<0?.9:-.9),3.2,z],[x+(x<0?.9:-.9),5,z],[x,5,z]]);poly(bn,0x2f5a42)}})
   return api}}
 return api}
})()
