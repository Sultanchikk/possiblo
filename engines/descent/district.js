import * as T from 'three'
import {texture,mesh,glow,ring,band,group,tube} from './forms'
import {random} from './ink'
import {v} from './motion.mjs'
export function district(scene,block){
 const r=random(6509),dark='#1c1832',blue='#393962',stone='#534866',bronze='#b48b65',lamp='#ffe0a0'
 // Illuminated clock over the station, with an Art Deco stepped parapet.
 const dial=texture(768,768,g=>{
 g.translate(384,384)
 for(const [size,c] of [[382,'#161630'],[370,'#b0875b'],[359,'#272241'],[332,'#fed694'],[322,'#302842'],[244,'#956454'],[237,'#181b38']]){
 g.beginPath();g.arc(0,0,size,0,7);g.fillStyle=c;g.fill()}
 g.strokeStyle='#ffdc98';g.fillStyle='#ffebbc';g.lineCap='round'
 for(let i=0;i<60;i++){
 let main=i%5===0
 g.lineWidth=main?9:3;g.beginPath();g.moveTo(0,-321);g.lineTo(0,main?-252:-290);g.stroke()
 if(main){g.beginPath();g.moveTo(0,-224);g.lineTo(9,-186);g.lineTo(0,-145);g.lineTo(-9,-186);g.fill()}
 g.rotate(Math.PI/30)}
 g.lineWidth=14;g.beginPath();g.moveTo(-124,-82);g.lineTo(0,0);g.lineTo(214,-148);g.stroke()
 g.beginPath();g.arc(0,0,24,0,7);g.fill()
 })
 block(8,7.91,-12,4.7,3.2,3.7,dark)
 block(8,9.69,-12,3.6,.49,3.4,stone)
 block(8,10.09,-12,2.21,.42,2.9,blue)
 block(8,11.25,-12,.11,2.2,.11,bronze)
 mesh(scene,new T.PlaneGeometry(3.12,3.12),new T.MeshBasicMaterial({map:dial,alphaTest:.12}),8,7.94,-10.1)
 for(let d of [-1,1])for(let k=0;k<3;k++){
 let x=8+d*(1.82+k*.26),h=3.54-k*.32
 block(x,6.16+h/2,-10.11,.19,h,.16,stone)
 block(x,6.16+h/2,-10,.051,h-.14,.043,lamp)
 }
 for(let x=2.4;x<=13.7;x+=1.4){
 block(x,1.45,-9.89,1.21,2.87,.1,'#25243f')
 for(let j of [-.25,.25]){
 block(x+j,1.65,-9.813,.44,2.1,.032,'#966054')
 block(x+j,1.95,-9.78,.37,1.35,.024,'#ffbd71')
 block(x+j,2.35,-9.754,.38,.05,.024,dark)
 }
 block(x,.22,-9.78,1.26,.18,.11,bronze)
 glow(scene,x,2,-9.51,2.4,'#ff9e66',.46)
 }
 block(8,3.16,-9.6,12.4,.27,1.66,dark)
 block(8,3.1,-8.75,12.4,.054,.044,lamp)
 for(let i=0;i<3;i++)block(8,.052+i*.11,-9.42-i*.16,12,.106,1.55-.32*i,stone)
 // Distinct stepped silhouettes, vertical piers and rooftop masts.
 for(let [x,z,h] of [[-3,-27,46],[10,-24,30],[24,-25,54],[-16,-24,53]]){
 for(let j=0;j<4;j++){
 let w=5.8-j*1.15,top=h+j*1.47
 block(x,top/2,z,w,top,w,dark)
 if(j===0){
 for(let q=0;q<6;q++){
 block(x-2.35+.94*q,top/2,z+w/2+.032,.12,top-.6,.09,blue)
 }
 for(let y=3;y<top-.7;y+=1.8){
 block(x,y,z+w/2+.03,w-.81,.074,.065,stone)
 if(Math.round(y*10)%4===0)block(x,y+.2,z+w/2+.03,w-.81,.062,.061,bronze)
 }
 }
 block(x,top-.15,z,w+.1,.1,w+.1,j%2?lamp:'#7bddff')
 for(let d of [-1,1]){
 block(x+d*(w/2-.12),top/2,z+w/2,.221,top,.15,stone)
 block(x+d*(w/2-.12),top/2,z+w/2+.097,.051,top-.44,.05,j%2?bronze:'#8ba1cc')
 }}
 block(x,h+6.1,z,.095,3.5,.095,bronze)
 glow(scene,x,h+7.85,z,1.7,'#ff5644',1)
 }
 {
 for(let z=-7;z<8;z+=2){
 let x=-3.77
 block(x,33.5,z,.145,19,.065,'#83b9f9')
 for(let i=0;i<5;i++)block(x+.045,26+i*3.8,z,.15,.16,.17,lamp)
 }
 }
 // Promenade benches between planters.
 for(let x of [1.4,6.45,11.55]){
 for(let y of [.41,.63,.79])block(x,y,-4.91,2.06,.098,.14,'#a67459')
 block(x,.42,-4.65,2.08,.092,.49,'#805454')
 for(let d of [-1,1])block(x+d*.84,.43,-4.78,.069,.86,.27,dark)
 }
 const leaf=new T.IcosahedronGeometry(1,0)
 const count=4*240,tree=new T.InstancedMesh(leaf,new T.MeshLambertMaterial({flatShading:true}),count)
 let index=0,temp=new T.Object3D()
 for(let x of [-1,4,9,14]){
 for(let j=0;j<5;j++){
 let a=j*2.4
 tube(scene,[[x,1.1,-5],[x+.44*Math.cos(a),2,-5+.35*Math.sin(a)],[x+1.04*Math.cos(a),2.86,-5+.88*Math.sin(a)]],.068,'#38243c')
 }
 for(let i=0;i<240;i++){
 let a=r()*6.28,d=Math.sqrt(r())*1.24,dy=.73*(r()*2-1),y=3.46+dy-.57*d*d
 let size=.17+r()*.24
 temp.position.set(x+Math.cos(a)*d,y,-5+Math.sin(a)*d);temp.scale.set(size*1.31,size*.75,size)
 temp.rotation.set(r()*.58,r()*6,.23*r());temp.updateMatrix()
 tree.setMatrixAt(index,temp.matrix)
 tree.setColorAt(index++,new T.Color(dy>.42?'#d67051':dy>.12?'#ae4645':dy>-.29?'#883449':'#552541'))
 }
 block(x,.577,-5,2.61,.091,2.61,'#b39686')
 block(x,.458,-3.723,2.49,.032,.044,lamp)
 glow(scene,x,.66,-3.62,2.8,'#ff9246',.36)
 }
 scene.add(tree)
 // Lit concentric inlays and streams at both fountains.
 for(let [x,z,radius] of [[0,0,2.24],[14,6,3.1]]){
 for(let j=0;j<5;j++){
 let t=ring(scene,x,.131+j*.05,z,radius,.024,j===2?'#75ddff':bronze);t.rotation.x=Math.PI/2}
 for(let i=0;i<14;i++){
 let a=i*6.283/14,c=Math.cos(a),s=Math.sin(a)
 tube(scene,[[x+radius*.86*c,.48,z+radius*.86*s],[x+radius*.6*c,1.15,z+radius*.6*s],[x+radius*.4*c,1.25,z+radius*.4*s],[x+radius*.22*c,.48,z+radius*.22*s]],.017,'#a2deff')
 }
 glow(scene,x,.62,z,5.6,'#40caff',.45)
 }
}
export function pave(g){
 let r=random(112)
 for(let [x,y,col] of [[1024,1024,'#65f4ff'],[1502,1229,'#72ebff'],[1296,720,'#ffb96c']]){
 g.save();g.translate(x,y)
 for(let size of [103,108,141,149,155]){
 g.strokeStyle=col+'88';g.lineWidth=2;g.beginPath();g.arc(0,0,size,0,Math.PI*2);g.stroke()}
 for(let j=0;j<48;j++){
 g.rotate(Math.PI/24);g.fillStyle=col+'59';g.fillRect(-1,108,2,j%4?21:34)}
 g.restore()
 }
 for(let x of [-1,4,9,14]){
 let xx=1024+x*34.13
 let a=g.createRadialGradient(xx,851,6,xx,851,106);a.addColorStop(0,'#23192fe0');a.addColorStop(1,'#22132a00');g.fillStyle=a;g.fillRect(xx-115,730,230,242)
 for(let j=0;j<290;j++){
 g.fillStyle=j%2?'#f2a15a9c':'#a45849a6';g.fillRect(xx+190*(r()-.5),866+r()**2*205,1+r()*3,1+r())}
 }
 for(let i=0;i<2600;i++){
 let x=1024+r()*570,y=726+r()*600,w=r()*19
 g.fillStyle=(Math.floor(x/38)%2?'#ffc799':'#9cd9ff')+ (r()>.6?'09':'04')
 g.fillRect(x,y,w,.7+r()*2)
 }
}
