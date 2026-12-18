import * as T from 'three'
import {texture,mesh,glow} from './forms'
import {random} from './ink'
import {sample,v,ease,wall,strikes} from './motion.mjs'
export function glass(scene){
 const r=random(412)
 const panel=texture(1536,2048,c=>{
 c.fillStyle='#191d38';c.fillRect(0,0,1536,2048)
 for(let i=0;i<12;i++)for(let j=0;j<16;j++){
 let x=i*128,y=j*128
 let g=c.createLinearGradient(x,y,x+124,y+125)
 g.addColorStop(0,r()>.8?'#edb588':'#515d8b');g.addColorStop(.54,'#303563');g.addColorStop(1,'#182044')
 c.fillStyle=g;c.fillRect(x,y,124,125)
 for(let k=0;k<10;k++){c.fillStyle=r()>.78?'#ffd9a742':'#0e1b3785';c.fillRect(x+4+k*12,y+24,8,87)}
 c.fillStyle='#a7eaff';c.fillRect(x,y,2,125);c.fillRect(x,y+124,124,1)
 c.fillStyle='#10173388';c.fillRect(x,y+15,124,11)
 }
 for(let i=0;i<24;i++){c.fillStyle='#afdaff12';c.beginPath();let x=r()*2400;c.moveTo(x,0);c.lineTo(x+44,0);c.lineTo(x-821,2048);c.lineTo(x-860,2048);c.fill()}
 })
 const pane=mesh(scene,new T.PlaneGeometry(24,24),panel,wall,35,0);pane.rotation.y=-Math.PI/2
 const shards=new T.InstancedMesh(new T.TetrahedronGeometry(1),new T.MeshBasicMaterial(),360)
 shards.frustumCulled=false;scene.add(shards)
 const soft=texture(128,128,g=>{let b=g.createRadialGradient(64,64,4,64,64,63);b.addColorStop(0,"#08091df5");b.addColorStop(1,"#11163500");g.fillStyle=b;g.fillRect(0,0,128,128)})
 const contact=[.86,1.36,.57].map(size=>{let s=mesh(scene,new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false}));s.rotation.y=-Math.PI/2;return s})
 const dummy=new T.Object3D(),paths=[],scars=[]
 for(let k=0;k<19;k++){
 let t=k<2?strikes[k]:2.3+(k-2)*.078
 let m=sample(t),a=m.root;a.y+=.695+.335*Math.cos(m.tilt);a.x=wall-.006-k*.0004
 const map=texture(384,384,c=>{
 c.translate(192,192)
 for(let j=0;j<24;j++){
 c.rotate(.61);c.beginPath();c.moveTo(0,0)
 for(let l=1;l<7;l++){let x=l*(12+r()*16),y=r()*16-8;c.lineTo(x,y);if(r()<.38){c.lineTo(x+21,y-27);c.moveTo(x,y)}}
 c.strokeStyle='#09142f';c.lineWidth=4;c.stroke();c.strokeStyle='#b4eaff';c.lineWidth=1.8;c.stroke()
 }
 })
 let size=k<2?4.8:1.7
 const scar=mesh(scene,new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),...a.toArray());scar.rotation.y=-Math.PI/2
 let light=glow(scene,3.77,a.y,a.z,size*1.6,'#99daff')
 scars.push({scar,light,t})
 for(let i=0;i<(k<2?95:10);i++){
 shards.setColorAt(paths.length,new T.Color(['#ecffff','#82cdfc','#78a6ed','#ffde91'][i%4]))
 paths.push({a,t,dx:-.3-r()*6,dy:r()*12-4,dz:r()*12-6,s:.018+.131*r()**3})
 }
 }
 return ({t,root,tilt,brace})=>{
 contact.forEach((s,i)=>{s.visible=t<4; s.position.set(3.996,root.y+[.695+.335*Math.cos(tilt),.38,.42+.19*Math.sin(10*t)][i],root.z+(i===2?.37:0));s.material.opacity=ease(root.x-.335*Math.sin(tilt),3.05,3.72)*[.86,.58,brace*.85][i]})
 for(let {scar,light,t:start} of scars){
 let d=t-start;scar.visible=d>=0;scar.scale.setScalar(.22+.78*ease(d,0,.125))
 light.visible=d>=0&&d<.32;light.material.opacity=1-ease(d,0,.25)
 }
 let j=0
 for(let f of paths){
 let u=t-f.t;if(u<0||u>1.16)continue
 dummy.position.copy(f.a).add(v(f.dx*u,f.dy*u-10*u*u,f.dz*u))
 let s=f.s*(1-ease(u,.5,1.16))
 dummy.scale.set(s*.6,s,s*.104);dummy.rotation.set(12*u+j,8*u,j*3.2);dummy.updateMatrix();shards.setMatrixAt(j++,dummy.matrix)
 }
 shards.count=j;shards.instanceMatrix.needsUpdate=true
 }
}
