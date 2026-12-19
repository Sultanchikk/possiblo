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
import {crowdLOD} from '../cast/extras.js'
import {building} from './buildings.js'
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
 const shaft=new T.Mesh(new T.CylinderGeometry(5,12,150,8),ivory);shaft.position.set(0,TOP+12+75,-23);shaft.castShadow=true;root.add(shaft)
 for(let k=0;k<30;k++){const m=new T.Mesh(new T.CylinderGeometry(12-7*(k/30)+.05,12-7*(k/30)+.05,.4,8,1,true),toon({color:'#d9d2c4'}));m.position.set(0,TOP+14+k*5,-23);root.add(m)}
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
 const SP=v(10,0,10);K.box([2,2,2],ivory,SP.clone().setY(1),{id:'plinth',kind:'prop'})
 const stM=toon({color:'#9aa0a8',rim:.4});const st=new T.Group();st.position.copy(SP).setY(2);root.add(st)
 for(const[g,p,s]of[[new T.CapsuleGeometry(.3,1.1,4,10),[0,1.1,0]],[new T.SphereGeometry(.28,14,10),[0,2.15,0]],[new T.CapsuleGeometry(.12,.8,3,8),[.45,1.9,0],[0,0,-2.4]],[new T.CapsuleGeometry(.12,.8,3,8),[-.4,1.2,0],[0,0,.2]],[new T.CapsuleGeometry(.14,.9,3,8),[.15,.45,0]],[new T.CapsuleGeometry(.14,.9,3,8),[-.15,.45,0]]]){const m=new T.Mesh(g,stM);m.position.set(...p);if(s)m.rotation.set(...s);m.castShadow=true;st.add(m)}
 const capeG=new T.PlaneGeometry(1,1.8,8,12);capeG.translate(0,-.9,0);const cape=new T.Mesh(capeG,toon({color:'#7a2a2a',side:T.DoubleSide}));cape.position.set(0,1.75,-.3);st.add(cape);const capeBase=capeG.attributes.position.array.slice()
 for(const x of[-20,20])K.box([3,.45,.7],toon({map:TEX.wood(o.seed+3,'#6a4a30')}),v(x,.3,18),{id:'bench'+x,kind:'furniture'})
 const guide=new T.Group();guide.position.set(4,0,16);root.add(guide);K.cyl(.02,.02,2.6,silver,v(4,1.3,16),{seg:6})
 const gf=new T.Mesh(new T.PlaneGeometry(.6,.4,6,2),toon({color:'#e2462a',side:T.DoubleSide}));gf.geometry.translate(.3,0,0);gf.position.set(4,2.45,16);root.add(gf);const gfBase=gf.geometry.attributes.position.array.slice()
 // neighbours and the city behind; sky
 const blds=[];for(let i=0;i<6;i++){const s=i<3?-1:1,x=s*(34+(i%3)*22),h=30+R()*40;blds.push(building(root,world,{id:'nb'+i,min:v(x-10,0,-40+(i%3)*10),max:v(x+10,h,-12+(i%3)*10),faces:[s<0?'+x':'-x','+z'],seed:o.seed+10+i,style:['stone','glass','concrete'][i%3],shops:true,night:false}))}
 K.mesh(new T.PlaneGeometry(900,400),new T.MeshBasicMaterial({map:paint(512,256,o.seed+4,(g,w,h,r)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9aa6b6');gr.addColorStop(1,'#e2e6ec');g.fillStyle=gr;g.fillRect(0,0,w,h);blotch(g,w,h,r,30,'#ffffff',.3,30,140)
  for(let i=0;i<40;i++){g.fillStyle='rgba(120,130,150,.6)';const x=r()*w,bh=h*(.08+.15*r());g.fillRect(x,h-bh,14+r()*30,bh)}}),fog:false}),v(0,150,-300),{cast:false})
 // tourists on the forecourt and the steps (instanced), drones, pigeons
 const seats=[];for(let i=0;i<60;i++){const onSteps=i<22,z=onSteps?-(R()*STEPS*RUN):2+R()*22,x=(R()-.5)*(onSteps?W-2:50),y=onSteps?Math.ceil(-z/RUN)*RISE:0,yaw=R()*6.28
  if(Math.abs(x-F.x)<5&&Math.abs(z-F.z)<5)continue;if(Math.abs(x-SP.x)<2&&Math.abs(z-SP.z)<2)continue;seats.push({p:v(x,Math.min(TOP,y),z),dir:v(Math.sin(yaw),0,Math.cos(yaw)),side:v(Math.cos(yaw),0,-Math.sin(yaw))})}
 const lod=crowdLOD(root,seats,{seed:o.seed+5})
 const drones=[0,1].map(i=>{const g=new T.Group();root.add(g);const b=new T.Mesh(new T.BoxGeometry(.5,.16,.5),toon({color:'#e9e6e0',rim:.4}));g.add(b);const r=new T.Mesh(new T.SphereGeometry(.05,6,4),emit('#ff2010',2));r.position.set(0,-.06,.27);g.add(r);return {g,r,i}})
 const NB=30,birds=new T.InstancedMesh(new T.SphereGeometry(.09,8,6).scale(1,.8,1.4),toon({color:'#8a8a96',rim:.5,rimColor:'#ffffff'}),NB);birds.frustumCulled=false;root.add(birds)
 const B=Array.from({length:NB},(_,i)=>{const k=(R()*STEPS)|0;return {x:(R()-.5)*W*.8,z:-(k+.5)*RUN,y:(k+1)*RISE,ph:R()*20}})
 const sun=new T.DirectionalLight('#f2f4f8',1.15);sun.position.set(25,50,30);sun.target.position.set(0,0,-6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:1,far:150});sun.shadow.bias=-.0004;root.add(sun,sun.target);lights.push(sun)
 const hemi=new T.HemisphereLight('#c8d2e0','#cbb89a',.8);root.add(hemi);lights.push(hemi)
 let scatter=0;const M=new T.Matrix4(),Q=new T.Quaternion()
 function update(t,cam){
  for(const b of banners){const p=b.m.geometry.attributes.position,s=b.base;for(let i=0;i<p.count;i++){const y=s[i*3+1],k=-y/b.h;p.setZ(i,(Math.sin(t*2.4+y*.9+b.ph)*.25+.08*Math.sin(t*5+y*3))*k)}p.needsUpdate=true}
  {const p=cape.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=capeBase[i*3+1],x=capeBase[i*3],k=-y/1.8;p.setZ(i,-(.35+.2*Math.sin(t*3+y*2+x))*k*k);p.setX(i,x+.1*Math.sin(t*2.5+y*1.5)*k)}p.needsUpdate=true}
  {const p=gf.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=gfBase[i*3];p.setZ(i,Math.sin(t*6-x*8)*.06*x/.6)}p.needsUpdate=true}
  for(const b of blds)b.update(t)
  jet.scale.y=1+.08*noise1(t*3,2)
  lod.update(t,.3)
  for(const d of drones){const a=t*.3+d.i*3;d.g.position.set(Math.cos(a)*14,TOP+14+d.i*4+Math.sin(t*.8)*.5,-8+Math.sin(a)*8);d.g.rotation.y=-a;d.r.visible=Math.sin(t*5+d.i)>0}
  B.forEach((b,i)=>{const fl=smooth(scatter,b.ph/40,b.ph/40+.2),hop=Math.abs(Math.sin(t*5+i))*.04
   M.compose(v(b.x+fl*(6*Math.sin(i)+3*Math.sin(t*3+i)),b.y+.08+hop+fl*(3+4*Math.abs(Math.sin(i*1.7))+t*0),b.z+fl*(4*Math.cos(i))),Q.setFromAxisAngle(v(0,1,0),b.ph+t*(.2+fl*4)),v(1,1,1));birds.setMatrixAt(i,M)})
  birds.instanceMatrix.needsUpdate=true
 }
 const floorAt=(x,z)=>z>=0?0:z<=ZT?TOP:Math.min(TOP,Math.ceil(-z/RUN)*RISE)
 return {root,lights,floorAt,
  anchors:{stairsBottom:v(0,0,1.5),stairsTop:v(0,TOP,ZT-1),entrance:v(0,TOP,-15),fountain:F.clone(),statue:SP.clone(),guide:v(4,0,16)},
  walkable:{min:v(-W/2+1,0,ZT-6),max:v(W/2-1,0,25)},
  set(p){if(p.scatter!=null)scatter=p.scatter},update}
}
