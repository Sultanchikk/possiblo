// Cell block set (original design): an orbital prison block, two tiers of barred cells on both sides of a long
// walkway, catwalks with railings, ceiling beams, pipes and cable trays, light panels (one broken and flickering),
// floor grates with steam, a blast door at the far end with a red beacon and a status strip. Every solid is
// registered in the World (bars as thin camera-transparent planes, so a lens may look through them).
// cellblock(scene, world, {seed}) -> {root, anchors, lights, walkable, update(t), door(t01)}
// Y up, metres. The walkway runs along -z: x in [-HW, HW], z from Z0 (entry) to ZD (blast door).
import * as T from 'three'
import {v,rng,noise1,smooth} from '../core.js'
import {kit} from './kit.js'
import {toon,paint,TEX,speckle,blotch,scratches,edge} from './toon.js'

export const CB={HW:1.8,CD:2.8,CW:2.4,N:6,Z0:4.2,TIER:3.0,H:6.6,ZD:-12.4}

const rgba=(c,a)=>{const k=new T.Color(c);return `rgba(${k.r*255|0},${k.g*255|0},${k.b*255|0},${a})`}
const hazard=seed=>paint(512,128,seed,(g,w,h,r)=>{g.fillStyle='#e7b531';g.fillRect(0,0,w,h);g.fillStyle='#17151d'
 for(let x=-h;x<w+h;x+=64){g.beginPath();g.moveTo(x,h);g.lineTo(x+32,h);g.lineTo(x+32+h,0);g.lineTo(x+h,0);g.fill()}
 blotch(g,w,h,r,14,'#2a1a10',.25,10,40);scratches(g,w,h,r,30,'#f2ecd8',.3,30,1);edge(g,w,h,5,.6)})
const plate=(seed,txt)=>paint(256,96,seed,(g,w,h,r)=>{g.fillStyle='#d9dde6';g.fillRect(0,0,w,h);g.fillStyle='#1b1d2a';g.font='bold 62px sans-serif'
 g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+3);speckle(g,w,h,r,120,'#2a2c38',.1,.3,.5,1.5);edge(g,w,h,6,.8)},{repeat:false})
const panelTex=seed=>paint(512,512,seed,(g,w,h,r)=>{g.fillStyle='#4b5468';g.fillRect(0,0,w,h)
 for(let y=0;y<h;y+=128)for(let x=0;x<w;x+=256){g.fillStyle=rgba(r()<.5?'#5a647b':'#424a5e',1);g.fillRect(x+4,y+4,248,120)
  g.fillStyle=rgba('#0d0e16',.7);g.fillRect(x,y,w,4);g.fillRect(x,y,4,h)
  for(const[bx,by]of[[14,14],[238,14],[14,114],[238,114]]){g.fillStyle='#262a36';g.beginPath();g.arc(x+bx,y+by,5,0,7);g.fill()}}
 blotch(g,w,h,r,26,'#16131c',.2,20,90);blotch(g,w,h,r,10,'#6b3a1c',.16,10,50);scratches(g,w,h,r,60,'#cfd6e6',.2,40,1)
 const gr=g.createLinearGradient(0,h,0,h*.8);gr.addColorStop(0,rgba('#0e0c14',.55));gr.addColorStop(1,rgba('#0e0c14',0));g.fillStyle=gr;g.fillRect(0,0,w,h)})
const grate=seed=>paint(256,256,seed,(g,w,h,r)=>{g.fillStyle='#14151d';g.fillRect(0,0,w,h);g.fillStyle='#5b6376'
 for(let x=8;x<w;x+=22)g.fillRect(x,0,9,h);g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10);edge(g,w,h,6,.8)})

export function cellblock(scene,world,opts={}){
 const o={seed:417,...opts},{HW,CD,CW,N,Z0,TIER,H,ZD}=CB,R=rng(o.seed*31+5)
 const root=new T.Group();root.name='cellblock';scene.add(root)
 const K=kit(root,world),lights=[],upd=[]
 const XO=HW+CD,ZE=Z0-N*CW  // outer cell wall x, end of the cells along z
 // ---- materials ----
 const conc=TEX.concrete(o.seed+1,'#596273',2);conc.repeat.set(1,1)
 const floorM=toon({map:conc}),wallM=toon({map:panelTex(o.seed+2)}),cellWallM=toon({map:TEX.wall(o.seed+3,'#6f7890')})
 const steelM=toon({map:TEX.metal(o.seed+4,'#5d6679',{bolts:true}),rim:.25,rimColor:'#9fb4ff'}),darkM=toon({color:'#2a2e3c'})
 const barM=toon({color:'#8a93a8',rim:.35,rimColor:'#b9c8ff'}),hazM=toon({map:hazard(o.seed+5)}),grateM=toon({map:grate(o.seed+6)})
 const blanketM=toon({map:TEX.fabric(o.seed+7,'#c25b2e')}),mattM=toon({map:TEX.fabric(o.seed+8,'#8c93a6')}),pipeM=toon({map:TEX.metal(o.seed+9,'#6d5a4a',{rust:true,edge:false})})
 const lampOn=new T.MeshBasicMaterial({color:new T.Color('#e8f2ff').multiplyScalar(1.6)}),lampBroken=new T.MeshBasicMaterial({color:new T.Color('#e8f2ff')})
 const warmGlow=new T.MeshBasicMaterial({color:new T.Color('#ffb36b').multiplyScalar(1.4)})
 // ---- floor, ceiling, end walls ----
 K.arch('floor','floor',v(-XO-.3,-.3,ZD-1.5),v(XO+.3,0,Z0+.3),floorM,4,4,{cast:false})
 K.arch('ceiling','ceiling',v(-XO-.3,H,ZD-1.5),v(XO+.3,H+.3,Z0+.3),darkM,4,4)
 K.wall('wall.entry','x',-XO-.3,XO+.3,Z0+.15,.3,H,wallM,4)
 K.wall('wall.outerL','z',ZD-1.5,Z0+.3,-XO-.15,.3,H,cellWallM,4);K.wall('wall.outerR','z',ZD-1.5,Z0+.3,XO+.15,.3,H,cellWallM,4)
 // walls of the end bay between the last cells and the blast door
 K.wall('wall.bayL','z',ZD,ZE,-HW-.15,.3,H,wallM,4);K.wall('wall.bayR','z',ZD,ZE,HW+.15,.3,H,wallM,4)
 // safety lines along the walkway (thin painted strips on the floor)
 for(const s of[-1,1])K.box([.1,.006,Z0-ZD],toon({color:'#d9a92e'}),v(s*(HW-.25),.003,(Z0+ZD)/2),{cast:false})
 // ---- cells: two tiers, both sides ----
 const anchors={cells:[]}
 const cellLights=[]
 for(const s of[-1,1])for(let tier=0;tier<2;tier++){const y0=tier*TIER
  // tier floor slab (upper tier) with catwalk ledge
  if(tier){K.arch(`slab.${s}`,'floor',v(s<0?-XO:HW-.9,y0-.22,ZE),v(s<0?-HW+.9:XO,y0,Z0),steelM,2,2)
   const rail=toon({color:'#c9a43a',rim:.3})
   for(let z=Z0-.3;z>ZE;z-=1.2)K.cyl(.025,.025,1.05,rail,v(s*(HW-.88),y0+.52,z),{seg:8})
   for(const yy of[.55,1.05])K.mesh(new T.CylinderGeometry(.03,.03,Z0-ZE,8),rail,v(s*(HW-.88),y0+yy,(Z0+ZE)/2),{rot:[Math.PI/2,0,0]})
   world.addBox(`rail.${s}`,v(s*(HW-.88),y0+.55,(Z0+ZE)/2),v(.08,1.1,Z0-ZE),{kind:'prop'})
   K.box([.04,.18,Z0-ZE],hazM,v(s*(HW-.9),y0-.11,(Z0+ZE)/2),{cast:false})}
  for(let i=0;i<N;i++){const z1=Z0-i*CW,z0=z1-CW,zc=(z0+z1)/2,xi=s*HW,xo=s*XO,xc=(xi+xo)/2
   const id=`cell.${s<0?'L':'R'}${tier}${i}`
   // dividers between cells
   K.arch(`${id}.div`,'wall',v(Math.min(xi,xo),y0,z0-.08),v(Math.max(xi,xo),y0+TIER-.22,z0+.08),cellWallM,3,3)
   // front: header, bars, collider
   K.box([.16,.3,CW],steelM,v(xi,y0+TIER-.37,zc),{id:id+'.header',kind:'wall'})
   const nb=Math.floor(CW/.14)
   const bars=new T.InstancedMesh(new T.CylinderGeometry(.018,.018,TIER-.52,8),barM,nb),M=new T.Matrix4()
   for(let b=0;b<nb;b++){M.makeTranslation(xi,y0+(TIER-.52)/2,z0+.08+(b+.5)*(CW-.16)/nb);bars.setMatrixAt(b,M)}
   bars.castShadow=true;root.add(bars)
   for(const yy of[.08,1.2])K.box([.05,.05,CW-.1],barM,v(xi,y0+yy,zc))
   world.addBox(id+'.bars',v(xi,y0+(TIER-.4)/2,zc),v(.06,TIER-.4,CW-.1),{kind:'prop',blocksCamera:false})
   // number plate (invented codes)
   const code=`${tier?'B':'A'}-${String(4+i+(s>0?N:0)).padStart(2,'0')}${i===2&&s<0&&!tier?'7':''}`
   const pl=K.mesh(new T.PlaneGeometry(.42,.16),toon({map:plate(o.seed+40+i+tier*20+(s>0?10:0),code)}),v(xi-s*.085,y0+TIER-.36,zc),{rot:[0,-s*Math.PI/2,0],cast:false})
   // interior: bunk, mattress, blanket, toilet, shelf, small lamp
   const bz=z0+.5
   K.box([CD-.4,.08,.8],steelM,v(xo-s*(CD/2+.05),y0+.5,bz+.05),{id:id+'.bunk',kind:'furniture'})
   K.rbox([CD-.5,.1,.72],mattM,v(xo-s*(CD/2+.05),y0+.59,bz+.05))
   if(R()<.8){const bl=K.rbox([(CD-.6)*(.4+.3*R()),.07,.76],blanketM,v(xo-s*(.9+.3*R()),y0+.66,bz+.05));bl.rotation.y=(R()-.5)*.2}
   K.box([.06,.5,.06],darkM,v(xo-s*.3,y0+.25,bz-.28));K.box([.06,.5,.06],darkM,v(xo-s*(CD-.2),y0+.25,bz-.28))
   K.cyl(.17,.14,.42,toon({color:'#c8ccd6',rim:.2}),v(xo-s*.35,y0+.21,z1-.45),{id:id+'.wc',kind:'furniture'})
   K.box([.04,.03,.7],steelM,v(xo-s*.04,y0+1.55,zc+.3))
   const lit=(i+tier+(s>0?1:0))%3===0
   K.box([.04,.12,.3],lit?warmGlow:darkM,v(xo-s*.03,y0+2.25,zc),{cast:false})
   if(lit&&cellLights.length<5){const L=new T.PointLight('#ffad66',5,3.6,2);L.position.set(xo-s*.5,y0+2.1,zc);root.add(L);lights.push(L);cellLights.push(L)}
   anchors.cells.push({id,tier,side:s,front:v(xi,y0,zc),inside:v(xc,y0,zc)})}}
 // ---- ceiling: beams, pipes, cable trays, light panels ----
 for(let z=Z0-1;z>ZD;z-=2.4)K.box([2*XO,.35,.25],steelM,v(0,H-.18,z),{cast:false})
 for(const[x,y,r]of[[-1.1,H-.55,.12],[-.75,H-.5,.07],[1.25,H-.6,.15],[.9,H-.5,.06]])K.mesh(new T.CylinderGeometry(r,r,Z0-ZD+1,14),pipeM,v(x,y,(Z0+ZD)/2),{rot:[Math.PI/2,0,0],cast:false})
 for(const s of[-1,1])K.box([.45,.08,Z0-ZD],darkM,v(s*.25,H-.85,(Z0+ZD)/2),{cast:false})
 const lampZ=[2.2,-1.6,-5.4,-9.2],BROKEN=2,spots=[],panels=[]
 lampZ.forEach((z,k)=>{K.box([.5,.12,1.6],darkM,v(0,H-1.02,z),{cast:false})
  panels.push(K.mesh(new T.BoxGeometry(.4,.02,1.5),k===BROKEN?lampBroken:lampOn,v(0,H-1.09,z),{cast:false}))
  const sp=new T.SpotLight('#dbe8ff',k===BROKEN?42:38,11,.62,.6,1.6);sp.position.set(0,H-1.15,z);sp.target.position.set(0,0,z-.3)
  if(k<3){sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.0005;sp.shadow.normalBias=.02}
  root.add(sp,sp.target);lights.push(sp);spots.push(sp)})
 // ---- floor grates (steam) ----
 const grates=[v(-1.1,0,-3.6),v(-1.3,0,-11.5)]
 for(const[i,g]of grates.entries())K.box([.7,.012,.5],grateM,g.clone().setY(.006),{cast:false,name:'grate'+i})
 // ---- blast door ----
 const doorW=3.2,doorH=3.8
 K.wall('wall.door','x',-HW-.3,HW+.3,ZD-.2,.4,H,wallM,4,[{a0:-doorW/2,a1:doorW/2,y0:0,y1:doorH}])
 K.box([doorW+.5,.35,.5],hazM,v(0,doorH+.17,ZD),{cast:false})
 for(const s of[-1,1])K.box([.25,doorH,.5],hazM,v(s*(doorW/2+.12),doorH/2,ZD),{cast:false})
 const leaves=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*doorW/4,0,ZD-.2);root.add(g)
  const m=new T.Mesh(new T.BoxGeometry(doorW/2,doorH,.35),toon({map:TEX.metal(o.seed+20+s,'#6a7388',{bolts:true}),rim:.2}));m.position.y=doorH/2;m.castShadow=m.receiveShadow=true;g.add(m)
  const st=new T.Mesh(new T.BoxGeometry(doorW/2-.3,.3,.02),hazM);st.position.set(0,1.2,.19);g.add(st)
  return g})
 world.addBox('door',v(0,doorH/2,ZD-.2),v(doorW,doorH,.35),{kind:'wall'})
 // light behind the door (seen when it opens)
 const beyond=new T.Mesh(new T.PlaneGeometry(doorW+1,doorH+1),new T.MeshBasicMaterial({color:new T.Color('#cfe6ff').multiplyScalar(2.2)}));beyond.position.set(0,doorH/2,ZD-1.3);root.add(beyond)
 const doorLight=new T.SpotLight('#cfe6ff',0,26,.9,.6,1.2);doorLight.position.set(0,doorH*.6,ZD-1);doorLight.target.position.set(0,0,Z0);root.add(doorLight,doorLight.target);lights.push(doorLight)
 // status strip + red beacon
 const strip=K.mesh(new T.BoxGeometry(doorW*.8,.08,.03),new T.MeshBasicMaterial({color:'#ff3b2f'}),v(0,doorH+.5,ZD+.2),{cast:false})
 const beaconM=new T.MeshBasicMaterial({color:new T.Color('#ff3b2f').multiplyScalar(1.8)})
 const beacon=K.mesh(new T.SphereGeometry(.16,16,8,0,Math.PI*2,0,Math.PI/2),beaconM,v(0,doorH+.75,ZD+.25),{cast:false})
 const bSpot=new T.SpotLight('#ff3020',0,16,.45,.5,1.2);bSpot.position.copy(beacon.position);root.add(bSpot,bSpot.target);lights.push(bSpot)
 const bFill=new T.PointLight('#ff3020',0,7,2);bFill.position.copy(beacon.position).add(v(0,0,.6));root.add(bFill);lights.push(bFill)
 // ---- ambience ----
 const hemi=new T.HemisphereLight('#5a6cb0','#141020',.32);root.add(hemi);lights.push(hemi)
 let doorOpen=0,alarm=0,deadAt=o.deadAt??null
 function update(t){
  // broken lamp: flicker in bursts, dead at the spark moment window set by the scene (flickerAt)
  const fb=noise1(t*13,3)>.15?1:.18+.25*Math.abs(noise1(t*31,4)),burst=Math.max(0,noise1(t*.9,9))
  const f=1-burst*(1-fb),k=f*(1-.85*(deadAt!=null?smooth(t,deadAt,deadAt+.05)*(1-smooth(t,deadAt+.5,deadAt+.9)):0))
  spots[BROKEN].intensity=42*k;lampBroken.color.setRGB(1.6*k,1.65*k,1.7*k)
  for(const[i,L]of cellLights.entries())L.intensity=5*(1+.06*noise1(t*4,i+20))
  // alarm: beacon turns, strip pulses
  const a=alarm,ang=t*4.2
  bSpot.intensity=140*a;bFill.intensity=6*a*(.6+.4*Math.max(0,Math.cos(ang)))
  bSpot.target.position.set(beacon.position.x+Math.sin(ang)*4,0,beacon.position.z+Math.cos(ang)*4*.5+3)
  beaconM.color.set('#ff3b2f').multiplyScalar(a>0?1.2+1.4*Math.max(0,Math.cos(ang)):.35)
  strip.material.color.set(a>0?'#ff3b2f':'#3a6b4f').multiplyScalar(a>0?.6+.6*(Math.sin(t*8)>0?1:0):1)
  // door
  leaves.forEach((g,i)=>{const s=i?1:-1;g.position.x=s*(doorW/4+doorOpen*doorW*.42)})
  doorLight.intensity=doorOpen*220
 }
 return {root,lights,anchors:{...anchors,entry:v(0,0,Z0-1.2),doorFront:v(0,0,ZD+2.4),lamp:v(0,H-1.09,lampZ[BROKEN]),lamps:lampZ.map(z=>v(0,H-1.09,z)),grates,beacon:beacon.position.clone(),door:v(0,0,ZD)},
  walkable:{min:v(-HW+.2,0,ZD+.6),max:v(HW-.2,0,Z0-.3)},
  update,set(p){if(p.deadAt!=null)deadAt=p.deadAt;if(p.alarm!=null)alarm=p.alarm;if(p.door!=null)doorOpen=p.door}}
}
