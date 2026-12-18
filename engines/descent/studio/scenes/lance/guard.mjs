import {response,flexSpine,lowest} from './response.mjs'
import {sec,FLOOR} from './beats.mjs'
import {T,V,group,box,ball,tube,loft,light,ease,mesh,grid,sin,cos,PI} from './mesh.mjs'
const skin='#efb68e',lip='#904e48',ink='!#201928',gold='#f6b541',suit='#f2efff',hair='#ffda80',brown='#5b3526'
function head(p){
 const neck=group(p,0,47,0),h=group(neck,0,-47,0)
 loft(h,skin,[[-69,1,1],[-62,26,33],[-44,43,45],[-17,47,49],[0,46,48],[14,45,48],[31,40,45,0,1],[48,35,39,0,4],[61,20,30,0,10],[64,10,21,0,17],[64,1,1,0,20]],48)
 const eyes=[],brows=[]
 for(let s of [-1,1]){
 ball(h,skin,s*45,8,1,8.5,15,8);ball(h,lip,s*48,8,6,4.7,8,2.2)
 const e=group(h,s*19,-1,43.1);e.rotation.y=s*.4
 ball(e,'#fff9eb',0,0,0,12,5.35,3.12)
 ball(e,'#428099',-.9,0,2.48,4.32,4.66,1.32)
 ball(e,ink,-1.2,.2,3.52,2.84,3.4,.9)
 ball(e,'!#ffffff',-2.35,-1.62,4.47,1.15)
 tube(e,ink,[[-11*s,2,2],[-6*s,-2.8,3],[4*s,-4.2,3.15],[13*s,-3.4,1.2]],1.12)
 tube(e,lip,[[1*s,6,1],[9*s,4,1],[13*s,1,1]],.6)
 const brow=group(e,0,-8,1.7)
 tube(brow,brown,[[-12*s,1,0],[-3*s,-1,2],[6*s,-3,1],[14*s,-2,-1]],2.61)
 brows.push([brow,s]);eyes.push(e)
 tube(h,lip,[[s*32,8,34],[s*28,13,37.5],[s*24,14,40]],.48)
 }
 loft(h,skin,[[-10,2,2,0,46],[4,4,5,0,47],[16,6,8,0,49],[19,8,6,0,49],[22,4,3,0,46]])
 for(let s of [-1,1])ball(h,lip,s*4.1,20,52,1.6,.85,1)
 const mouth=group(h,0,34,45.8)
 ball(mouth,'!#481f2c',0,.48,0,15,3.8,2.2)
 ball(mouth,'!#fff0d5',0,-.44,1.32,13,1.74,1.28)
 tube(h,lip,[[-17,33,41],[-10,35,45],[0,35,46],[11,34,44],[17,31,41]],.9)
 tube(h,lip,[[-7,42,43],[0,43,44],[7,42,43]],.76)
 // Sculpted hair cap, separate tapered locks and temples
 ball(h,'#bc8041',0,-33,-9,51,46,48)
 for(let i=-5;i<=5;i++){
 let x=i*8.1,z=47-.011*x*x,l=15+(i*11+90)%17
 loft(h,i%2?hair:'#edb95e',[[-78+abs(i)*3,1,1,x+12,z-36],[-62+abs(i)*2,13,14,x+8,z-18],[-46,12,12,x+3,z-6],[-35,8,9,x,z-1],[-l,1,.8,x-7,z+3]],12)
 }
 for(let s of [-1,1])loft(h,'#c2884e',[[-48,9,26,39*s,0],[-25,10,24,42*s,3],[8,1,4,44*s,16]])
 return (t,d,i,r)=>{
 neck.rotation.set(r.tuck,r.turn,.16*r.flinch-.12*r.arrest)

 const wince=ease(t,10.11,10.19)-ease(t,10.31,10.51)+ease(t,10.8,10.89)-ease(t,11.13,11.35)
 const drop=ease(t,10.95,11.94)
 const blink=ease(t,.36,.41)-ease(t,.41,.49)
 h.rotation.set(-.045+i*.22+.16*wince-.215*drop,-.18+d*.36-.2*drop,-.04-.13*d+.21*i-.17*wince)
 mouth.scale.y=.52+.56*r.flinch+d*.78+i*1.21-1.65*drop;mouth.rotation.z=-.07+.09*d
 eyes.forEach(e=>e.scale.y=(.91+.33*d-.49*i)*(1-.94*blink-.88*wince)*(1-.94*r.arrest))
 brows.forEach(([b,s])=>{b.rotation.z=-s*(.18+.06*d+.28*i);b.position.y=-9-3*d+3*i})
 }
}
const {abs}=Math
export function guardian(scene){
 const root=group(scene),p=group(root);p.scale.set(.00272,-.00272,.00272)
 const act=head(p)
 loft(p,skin,[[36,31,33],[83,39,37]])
 const halo=group(p,0,-4,-87)
 mesh(halo,new T.TorusGeometry(110,3.1,10,80),'!#fff1a2')
 for(let j=0;j<3;j++)mesh(halo,new T.TorusGeometry(110,6+6*j,8,72),new T.MeshBasicMaterial({color:'#ffbb43',transparent:true,opacity:.22/(j+1),blending:T.AdditiveBlending,depthWrite:false}))
 light(halo,'#ffb13e',0,0,0,190,.22)
 const profile=[[59,50,40],[74,93,57],[94,120,67],[122,127,77],[157,125,79],[194,114,73],[223,103,64],[279,87,54],[340,88,56],[392,103,63],[428,91,50],[455,1,1]]
 const torso=loft(p,suit,profile,64)
 const waist=group(p,0,228,0),hips=group(waist,0,-228,0)
 const skinning=[torso]
 for(let s of [-1,1]){
 let curve=profile.slice(1,10).map(([y,w,z])=>{let a=.49+.35*Math.max(0,(151-y)/77);return [s*w*sin(a),y,z*cos(a)+1]})
 skinning.push(tube(p,gold,curve,3.4,32))
 tube(p,'#6f668b',[[s*12,195,74],[s*53,196,65],[s*90,190,46]],1.15)
 }
 loft(p,suit,[[56,43,49],[66,48,56],[88,57,72]])
 loft(p,gold,[[84,57,73],[90,58,75]])
 loft(hips,gold,[[342,94,60],[351,95,62],[382,104,67],[386,101,64]])
 box(hips,'#ffe5a2',0,363,68,43,36,8)
 const star=group(p,0,164,82)
 for(let i=0;i<8;i++){
 const g=group(star);g.rotation.z=PI*i/4
 const L=i%2?38:53
 mesh(g,new T.ConeGeometry(9,L,4),i%2?gold:'#553543',0,L/2,0)
 mesh(g,new T.ConeGeometry(5,L*.82,4),gold,0,L*.41,6)
 }
 ball(star,'#fff8c5',0,0,10,10)
 for(let s of [-1,1]){
 tube(p,'#6c6582',[[s*32,225,61],[s*65,220,51],[s*91,210,34]],1)
 skinning.push(tube(p,'#b49f9f',[[s*87,289,14],[s*72,299,32],[s*53,304,45]],1.15))
 ball(p,gold,s*86,84,47,13,13,5)
 ball(p,'#fff5be',s*86,84,51,8,8,3)
 }
 const flex=flexSpine(skinning,V(0,228,0),85)
 // Concave impact cup with a rolled lip and radiating enamel fractures.
 const scar=group(star,0,0,4)
 for(const [radius,color,z,depth] of [[25,'#51313b',0,3],[21,'#201b30',2,3],[14,'#100e20',4,2]])ball(scar,color,0,0,z,radius,radius,depth)
 mesh(scar,new T.TorusGeometry(21,2.1,8,40),'#db8046',0,0,4)
 for(let j=0;j<11;j++){
 const g=group(scar);g.rotation.z=j*2.399
 tube(g,'#432634',[[0,20,4],[3,29,1],[-2,35,-1],[4,41+j%4*6,-4]],1.3)
 }
 const arms=[],legs=[]
 for(let s of [-1,1]){
 const arm=group(p,112*s,115,0)
 loft(arm,suit,[[-37,1],[-28,27,36],[-9,42,47],[16,43,48],[61,35,39],[86,38,41],[123,26,29],[137,18]])
 const fore=group(arm,0,123,0)
 loft(fore,suit,[[-23,12],[-5,30,32],[28,36,40],[68,30,32],[109,22,25]])
 loft(fore,gold,[[94,27],[97,31],[118,29],[124,23]])
 const wrist=group(fore,0,119,0),palm=group(wrist,0,-119,0)
 ball(palm,skin,0,146,0,33,37,29)
 for(let i=0;i<4;i++)ball(palm,skin,(i-1.5)*13,155,21,7.4,19,10)
 ball(palm,skin,-21*s,139,25,11,20,12).rotation.z=-s*.62
 arms.push([s,arm,fore,wrist])
 const leg=group(hips,s*51,399,0),knee=group(leg,0,196,0)
 legs.push([leg,s,knee])
 loft(leg,suit,[[-14,46],[23,56],[129,43],[187,34],[201,32],[218,21],[225,1]])
 loft(knee,suit,[[-29,1],[-22,23],[0,33],[28,39],[47,40]])
 loft(knee,gold,[[20,41],[32,44],[147,27],[183,31],[202,37,68,0,36],[226,38,70,0,36],[227,1]])
 }
 const cape=grid(p,'#d3792f',26,32,(u,a)=>[(a/PI-1)*(113+127*u),86+586*u,-51])
 cape.frustumCulled=false
 return {root,update(t,d,i){
 const r=response(t,sec),{mark,arrest}=r
 act(t,d,i,r)
 star.rotation.z=-.21*mark;star.scale.set(1+.12*mark,1-.22*mark,1)
 star.position.z=82-7*mark
 star.children[8].visible=!mark
 scar.visible=mark>0;scar.scale.setScalar(mark)
 for(let j=0;j<8;j++)star.children[j].rotation.x=mark*(.11+.055*(j%3))
 halo.visible=t<10.71||(t<10.9&&Math.sin(t*177)>.17)
 halo.rotation.set(.28*r.flinch,.25*i,.21*i)
 p.rotation.y=r.twist
 waist.rotation.set(r.curl,-r.twist*.72,-.11*r.flinch)
 flex(waist.quaternion)
 const down=ease(t,10.87,11.87)
 for(let [leg,s,knee] of legs){
 const k=r.limbs(s)
 leg.rotation.set(.12*s*(1-i)+k.hip-.45*r.curl,0,-s*(k.spread+.035*(1-i)))
 knee.rotation.x=k.shin
 }
 for(let [s,a,f,w] of arms){
 const k=r.limbs(s)
 a.rotation.set((.11+.36*d)*(1-i)+k.reach-(s>0?.27:.152)*arrest,0,-s*(.19+d*.77*(1-i)+i*(.4+.13*s)*(1-arrest)+k.fan))
 f.rotation.set(.42*(1-i)+k.elbow-(s>0?.171:.006)*arrest,0,s*(.32-.39*d-.32*arrest))
 w.rotation.set(k.wrist,0,.12*s*arrest)
 }
 const lift=t>sec.desk?Math.max(0,FLOOR+.004-lowest(root,cape)+.009*r.still):0
 root.position.y+=lift+(.004-.013)*r.still+.003*r.breath*r.still
 root.updateMatrixWorld(true)
 let v=cape.geometry.attributes.position
 for(let j=0;j<v.count;j++){
 let u=Math.floor(j/33)/26,q=(j%33)/32
 v.setXYZ(j,(q-.5)*(226+270*u)+u*u*(104+67*sin(t*4+u*4)+108*i)*(1-down*.77),85+u*584+31*u*u*sin(q*13+t*5)*(1-down),-54-u*(153-131*down)+u*47*cos(q*28+u*3-t*4)*(1-down))
 }
 if(t>sec.desk){
 const e=cape.matrixWorld.elements
 for(let j=0;j<v.count;j++){
 const h=e[1]*v.getX(j)+e[5]*v.getY(j)+e[9]*v.getZ(j)+e[13]
 if(h<FLOOR+.002)v.setZ(j,v.getZ(j)+(FLOOR+.002-h)/e[9])
 }
 }
 v.needsUpdate=true;cape.geometry.computeVertexNormals()
 }}
}
