// Hero tower exterior (original design; villain_body set 6 / c02, c03): the city's ivory spire with a silver crest,
// laurel-green banners (Alden's colours belong here, bible §1), a wide flight of stairs up to a glass entrance,
// a forecourt with a fountain, a hero statue with a real cape snapping in the wind, tourists (instanced LOD),
// a guide's flag, news drones, pigeons on the steps; neighbouring buildings and the city behind.
// herotower(scene, world, {seed, camera}) -> {root, anchors, walkable, floorAt(x,z), lights, update(t, cam)}
// Y up, metres. The stairs climb toward -z from z = 0 (ground) to z = -6.3 (terrace, 2.16 m up); the tower foot at z = -16.
import * as T from 'three'
import {v,rng,noise1,smooth} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,blotch,edge} from './toon.js'
import {facade} from './plaza.js'
import {crowdLOD,createExtra} from '../cast/extras.js'
import {cel} from '../cast/toon.js'
import {building} from './buildings.js'
import {drone,pigeons} from './props.js'
import {sky} from './sky.js'
const emit=(c,i=1)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),toneMapped:false})
const IVORY='#efe8da',SILVER='#b9bec6',LAUREL='#3f6b4a'
export const HT={STEPS:12,RISE:.18,RUN:.52,W:24}
export function herotower(scene,world,opts={}){
 const o={seed:88,...opts},R=rng(o.seed*19+3),{STEPS,RISE,RUN,W}=HT,TOP=STEPS*RISE,ZT=-STEPS*RUN
 const root=new T.Group();root.name='herotower';scene.add(root)
 const K=kit(root,world),lights=[]
 const stone=toon({map:TEX.tiles(o.seed+1,'#d9d2c2',{n:4,groutColor:'#9a948a'})}),ivory=toon({color:IVORY,rim:.2,rimColor:'#ffffff'}),silver=toon({color:SILVER,rim:.5,rimColor:'#ffffff'})
 K.arch('forecourt','floor',v(-60,-.3,0),v(60,0,40),stone,3,3,{cast:false})
 for(let i=0;i<STEPS;i++)K.arch('step'+i,'floor',v(-W/2,-.3,-(i+1)*RUN),v(W/2,(i+1)*RISE,-i*RUN),stone,2,2)
 K.arch('terrace','floor',v(-W/2-6,-.3,-24),v(W/2+6,TOP,ZT),stone,3,3)
 for(const s of[-1,1])K.arch('cheek'+s,'wall',v(s*W/2-(s>0?0:1),0,ZT),v(s*W/2+(s>0?1:0),TOP+.9,0),ivory,2,2)
 // the tower: podium, glass entrance, octagonal shaft tapering up, silver crest ring and orb
 K.arch('podium','wall',v(-18,TOP,-30),v(18,TOP+12,-16),ivory,4,4)
 const ent=K.mesh(new T.PlaneGeometry(10,6),new T.MeshBasicMaterial({color:'#bcd2e8',transparent:true,opacity:.55}),v(0,TOP+3,-15.95),{cast:false})
 for(let x=-5;x<=5;x+=2.5)K.box([.12,6,.12],silver,v(x,TOP+3,-15.9),{cast:false});K.box([10.4,.25,.25],silver,v(0,TOP+6.1,-15.9),{cast:false})
 world.addBox('entrance',v(0,TOP+3,-15.9),v(10,6,.2),{kind:'glass',blocksCamera:false})
 // colonnade along the podium front: fluted columns with bases and capitals, an entablature with the name cut in
 for(let x=-16;x<=16;x+=4){if(Math.abs(x)<5.5)continue;K.cyl(.45,.5,9,ivory,v(x,TOP+4.7,-15.2),{id:'col'+x,kind:'prop',seg:16})
  K.box([1.3,.35,1.3],ivory,v(x,TOP+.17,-15.2),{cast:false});K.box([1.3,.4,1.3],ivory,v(x,TOP+9.3,-15.2),{cast:false})
  for(let f=0;f<12;f++){const a=f/12*6.283;K.box([.05,8.6,.05],toon({color:'#d9d2c2'}),v(x+Math.cos(a)*.47,TOP+4.7,-15.2+Math.sin(a)*.47),{cast:false})}}
 K.box([36,1.2,1.6],ivory,v(0,TOP+10.1,-15.5),{cast:false})
 K.mesh(new T.PlaneGeometry(14,.8),toon({map:paint(1024,64,o.seed+7,(g,w,h)=>{g.fillStyle='#e9e2d4';g.fillRect(0,0,w,h);g.fillStyle='#8a8478';g.font='bold 46px serif';g.textAlign='center';g.fillText('T H E    T O W E R',w/2,48)},{repeat:false})}),v(0,TOP+10.1,-14.69),{cast:false})
 const shaft=new T.Mesh(new T.CylinderGeometry(5,12,150,8),ivory);shaft.position.set(0,TOP+12+75,-23);shaft.castShadow=true;root.add(shaft)
 for(let k=0;k<30;k++){const m=new T.Mesh(new T.CylinderGeometry(12-7*(k/30)+.05,12-7*(k/30)+.05,.4,8,1,true),toon({color:'#d9d2c4'}));m.position.set(0,TOP+14+k*5,-23);root.add(m)}
 for(let k=0;k<8;k++){const a=k/8*6.283+Math.PI/8,b0=v(Math.cos(a)*11.4,TOP+12,-23+Math.sin(a)*11.4),b1=v(Math.cos(a)*4.8,TOP+160,-23+Math.sin(a)*4.8)   // ribs
  const rb=new T.Mesh(new T.BoxGeometry(.9,b0.distanceTo(b1),.9),ivory);rb.position.copy(b0).lerp(b1,.5);rb.lookAt(b1);rb.rotateX(Math.PI/2);rb.castShadow=true;root.add(rb)}
 const slitM=new T.MeshBasicMaterial({color:new T.Color('#fff0d0').multiplyScalar(1.1),toneMapped:false})
 for(let k=0;k<8;k++)for(let j=0;j<26;j++){const a=k/8*6.283,h=TOP+16+j*5.4,r=12-7*((h-TOP-12)/150)+.08,m=new T.Mesh(new T.PlaneGeometry(1.6,1.2),slitM);m.position.set(Math.cos(a)*r,h,-23+Math.sin(a)*r);m.lookAt(Math.cos(a)*r*2,h,-23+Math.sin(a)*r*2);if((k*7+j*3)%5<2)root.add(m)}
 const crest=new T.Mesh(new T.TorusGeometry(7,.6,10,32),silver);crest.position.set(0,TOP+150,-23);crest.rotation.x=Math.PI/2;root.add(crest)
 const spire=new T.Mesh(new T.ConeGeometry(5,30,8),ivory);spire.position.set(0,TOP+177,-23);root.add(spire)
 const orb=new T.Mesh(new T.SphereGeometry(1.6,20,14),silver);orb.position.set(0,TOP+194,-23);root.add(orb)
 // laurel banners on tall poles both sides of the stairs + vertical banners on the podium
 const bannerT=paint(128,512,o.seed+2,(g,w,h)=>{g.fillStyle=LAUREL;g.fillRect(0,0,w,h);g.strokeStyle=SILVER;g.lineWidth=6;g.strokeRect(6,6,w-12,h-12)
  g.fillStyle=IVORY;for(let i=0;i<7;i++){g.save();g.translate(w/2,h*.25+i*14);g.rotate(i%2?.5:-.5);g.beginPath();g.ellipse(0,0,8,16,0,0,7);g.fill();g.restore()}g.beginPath();g.arc(w/2,h*.65,18,0,7);g.fill()},{repeat:false})
 const banM=toon({map:bannerT,side:T.DoubleSide}),banners=[]
 const banner=(p,w,h,yaw)=>{const geo=new T.PlaneGeometry(w,h,4,14);geo.translate(0,-h/2,0);const m=K.mesh(geo,banM,p,{rot:[0,yaw,0]});banners.push({m,base:geo.attributes.position.array.slice(),h,ph:R()*6})}
 for(const s of[-1,1])for(const z of[2,8]){const x=s*(W/2+2);K.cyl(.12,.15,12,silver,v(x,6,z),{id:`bpole${s}${z}`,kind:'prop',seg:8});K.box([1.6,.08,.08],silver,v(x,11.6,z),{cast:false});banner(v(x,11.5,z+.05),1.4,5,0)}
 for(const x of[-14,-8,8,14])banner(v(x,TOP+11.8,-15.85),2.2,9,0)
 // forecourt: fountain, hero statue with a cloth cape, benches, a guide's flag
 const F=v(-11,0,12)
 K.cyl(4,4.2,.55,stone,F.clone().setY(.27),{id:'fountain',kind:'prop',seg:32});const water=K.mesh(new T.CircleGeometry(3.7,32),toon({color:'#7aa6d0',rim:.5,rimColor:'#ffffff'}),F.clone().setY(.5),{rot:[-Math.PI/2,0,0],cast:false})
 K.cyl(.4,.6,2.4,stone,F.clone().setY(1.2),{seg:12});const jet=K.mesh(new T.CylinderGeometry(.06,.2,1.6,10,1,true),toon({color:'#bcd8ff',transparent:true,opacity:.75}),F.clone().setY(3.2),{cast:false})
 const SP=v(10,0,10);K.box([2,2,2],ivory,SP.clone().setY(1.05),{id:'plinth',kind:'prop'})
 // the statue: a real sculpted figure (an extras body in stone, 3 m tall), heroic pose (fist raised), a cloth cape on its
 // shoulders; plinth with a base moulding, a cornice and a bronze plaque
 K.box([2.3,.25,2.3],ivory,SP.clone().setY(.12),{cast:false});K.box([2.2,.18,2.2],ivory,SP.clone().setY(2.06),{cast:false})
 K.mesh(new T.PlaneGeometry(1,.5),toon({map:paint(256,128,o.seed+6,(g,w,h)=>{g.fillStyle='#7a5a2a';g.fillRect(0,0,w,h);g.strokeStyle='#c9a25a';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#e9d29a';g.font='bold 26px serif';g.textAlign='center';g.fillText('TO THOSE',w/2,56);g.fillText('WHO PROTECT US',w/2,92)},{repeat:false}),rim:.5}),SP.clone().add(v(0,1.1,1.005)),{cast:false})
 const statue=createExtra(root,{preset:9,seed:77,height:3.0});const stoneCel=cel({lit:'#c2c6cc',shade:'#5e626e'})
 statue.H.root.traverse(m=>{if(m.isMesh&&m.material&&m.material.uniforms&&m.material.uniforms.lit)m.material=stoneCel;else if(m.isMesh&&m.material&&m.material.isMeshBasicMaterial)m.material=new T.MeshBasicMaterial({color:'#4a4e58'})})
 for(const k in statue.props)if(statue.props[k]&&statue.props[k].visible!==undefined)statue.props[k].visible=false
 const stPose=t=>statue.act('cheer',2.15,{x:SP.x,z:SP.z,yaw:0,floor:2.15,k:.6},null)
 stPose(0)
 const headP=statue.H.last().proxies.find(p=>p.name==='head').p
 const st=new T.Group();st.position.copy(headP).add(v(0,-.55,-.28));root.add(st)
 const capeG=new T.PlaneGeometry(1.4,2.4,10,14);capeG.translate(0,-1.2,0);const cape=new T.Mesh(capeG,toon({color:'#7a2a2a',side:T.DoubleSide}));cape.position.set(0,0,0);st.add(cape);const capeBase=capeG.attributes.position.array.slice()
 for(const x of[-20,20])K.box([3,.45,.7],toon({map:TEX.wood(o.seed+3,'#6a4a30')}),v(x,.3,18),{id:'bench'+x,kind:'furniture'})
 const guide=new T.Group();guide.position.set(4,0,16);root.add(guide);K.cyl(.02,.02,2.6,silver,v(4,1.3,16),{seg:6})
 const gf=new T.Mesh(new T.PlaneGeometry(.6,.4,6,2),toon({color:'#e2462a',side:T.DoubleSide}));gf.geometry.translate(.3,0,0);gf.position.set(4,2.45,16);root.add(gf);const gfBase=gf.geometry.attributes.position.array.slice()
 // neighbours and the city behind; sky
 const blds=[];for(let i=0;i<6;i++){const s=i<3?-1:1,x=s*(34+(i%3)*22),h=30+R()*40;blds.push(building(root,world,{id:'nb'+i,min:v(x-10,0,-40+(i%3)*10),max:v(x+10,h,-12+(i%3)*10),faces:[s<0?'+x':'-x','+z'],seed:o.seed+10+i,style:['stone','glass','concrete'][i%3],shops:true,night:false}))}
 // the city behind: a far ring of real buildings (far mode, day), then a 3D sky
 for(let i=0;i<30;i++){const a=-1.25+i*.086+(R()-.5)*.04,dist=110+R()*120,w=12+R()*18,d=12+R()*14,h=25+R()*70,x=Math.sin(a)*dist,z=-Math.cos(a)*dist-20
  blds.push(building(root,null,{min:v(x-w/2,0,z-d/2),max:v(x+w/2,h,z+d/2),faces:['+z',x>0?'-x':'+x'],seed:o.seed+200+i,style:['stone','glass','concrete','brick'][i%4],mode:'far',night:false,crown:R()<.3}))}
 const SKY=sky(root,{preset:'day',seed:o.seed+4,rMin:150,rMax:320,sunDir:[.45,.75,.45]})
 // tourists on the forecourt and the steps (instanced), drones, pigeons
 const seats=[];for(let i=0;i<60;i++){const onSteps=i<22,z=onSteps?-(R()*STEPS*RUN):2+R()*22,x=(R()-.5)*(onSteps?W-2:50),y=onSteps?Math.ceil(-z/RUN)*RISE:0,yaw=R()*6.28
  if(Math.abs(x-F.x)<5&&Math.abs(z-F.z)<5)continue;if(Math.abs(x-SP.x)<2&&Math.abs(z-SP.z)<2)continue;seats.push({p:v(x,Math.min(TOP,y),z),dir:v(Math.sin(yaw),0,Math.cos(yaw)),side:v(Math.cos(yaw),0,-Math.sin(yaw))})}
 const lod=crowdLOD(root,seats,{seed:o.seed+5})
 const drones=[0,1].map(i=>({...drone(root,{seed:i+5,body:'#e9e6e0'}),i}))
 const pg=pigeons(root,{count:30,seed:o.seed+9,spots:[v(-6,RISE*4,-2.3),v(5,RISE*7,-3.9),v(0,0,4),v(-14,0,8)]})
 const sun=new T.DirectionalLight('#f2f4f8',1.15);sun.position.set(25,50,30);sun.target.position.set(0,0,-6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:150});sun.shadow.bias=-.0004;root.add(sun,sun.target);lights.push(sun)
 const hemi=new T.HemisphereLight('#c8d2e0','#cbb89a',.8);root.add(hemi);lights.push(hemi)
 let scatter=0;const M=new T.Matrix4(),Q=new T.Quaternion()
 function update(t,cam){
  for(const b of banners){const p=b.m.geometry.attributes.position,s=b.base;for(let i=0;i<p.count;i++){const y=s[i*3+1],k=-y/b.h;p.setZ(i,(Math.sin(t*2.4+y*.9+b.ph)*.25+.08*Math.sin(t*5+y*3))*k)}p.needsUpdate=true}
  {const p=cape.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=capeBase[i*3+1],x=capeBase[i*3],k=-y/2.4;p.setZ(i,-(.35+.2*Math.sin(t*3+y*2+x))*k*k);p.setX(i,x+.1*Math.sin(t*2.5+y*1.5)*k)}p.needsUpdate=true}
  {const p=gf.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=gfBase[i*3];p.setZ(i,Math.sin(t*6-x*8)*.06*x/.6)}p.needsUpdate=true}
  for(const b of blds)b.update(t)
  SKY.update(t,cam)
  jet.scale.y=1+.08*noise1(t*3,2)
  lod.update(t,.3)
  for(const d of drones){const a=t*.3+d.i*3;d.root.position.set(Math.cos(a)*14,TOP+14+d.i*4+Math.sin(t*.8)*.5,-8+Math.sin(a)*8);d.root.rotation.y=-a;d.update(t+d.i)}
  pg.update(t,{scatter})
 }
 const floorAt=(x,z)=>z>=0?0:z<=ZT?TOP:Math.min(TOP,Math.ceil(-z/RUN)*RISE)
 return {root,lights,floorAt,
  anchors:{stairsBottom:v(0,0,1.5),stairsTop:v(0,TOP,ZT-1),entrance:v(0,TOP,-15),fountain:F.clone(),statue:SP.clone(),guide:v(4,0,16)},
  walkable:{min:v(-W/2+1,0,ZT-6),max:v(W/2-1,0,25)},
  set(p){if(p.scatter!=null)scatter=p.scatter},update}
}
