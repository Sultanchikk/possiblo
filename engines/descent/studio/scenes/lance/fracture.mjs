import {T,V,mesh,box,group,light,PI,abs,sin,cos,min,max,ease,exp,rng} from './mesh.mjs'
import {sec,FLOOR,WALL} from './beats.mjs'
// Pre-fractured laminated panel. Each triangle has its own centre of mass,
// angular velocity, floor contact and chipped edge.
export function fracture(scene){
 const R=rng(457),wall=group(scene,WALL,4.85,0),pane=group(wall),seams=group(wall),bits=group(wall),shards=[],bars=[]
 const size=2.67
 box(pane,'!#27385b',0,.15,0,.076,5,size*2)
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
 let z=i*1.78,y=-1.1+2.5*j
 box(pane,'!#405775',.045,y,z,.025,2.36,1.7)
 for(let k=0;k<8;k++)box(pane,'!#56708f',.069,y+.07*k+.44,z,.018,.02,1.69)
 for(let m=0;m<6;m++){
 let h=.28+R()*.95
 box(pane,'!#233654',.07,y-.99+h*.5,z-.7+m*.28,.035,h,.26)
 }
 }
 for(let s of [-1,1]){
 box(wall,'#30364c',.09,.15,s*2.68,.36,5,.21)
 box(wall,'#8daabb',.24,.15,s*2.61,.082,4.95,.044)
 box(wall,'#121626',0,.15+s*2.49,0,.43,.16,5.38)
 for(let z of [-.89,.89]){
 const part=group(wall,.11,s*2.44+.1,z)
 box(part,'#131d37',0,-s*1.21,0,.18,2.44,.083)
 box(part,'#87b7cc',.096,-s*1.21,0,.021,2.44,.032)
 bars.push([part,s,0])
 }
 const beam=group(wall,.12,.13,2.64*s)
 box(beam,'#131a2f',0,0,-1.33*s,.22,.108,2.69)
 box(beam,'#8fa1b6',.11,.043,-1.33*s,.02,.035,2.69)
 bars.push([beam,0,s])
 }
 const rings=[],n=39
 for(let j=0;j<=7;j++){
 let line=[]
 for(let i=0;i<n;i++){
 const a=2*PI*(i+.24*(R()-.5))/n,c=cos(a),s=sin(a)
 const l=min(size/abs(c),(s>0?2.65:2.35)/abs(s))
 let d=l*(j===7?1:j?(j-.4+R()*.65)/7:0)
 line.push(V(.083,d*s,d*c))
 }
 rings.push(line)
 }
 const edges=[]
 function triangle(a,b,c,j){
 const m=a.clone().add(b).add(c).multiplyScalar(1/3),g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([a,b,c].flatMap(v=>v.clone().sub(m).toArray()),3))
 g.computeVertexNormals()
 let o=mesh(bits,g,glass[(R()*4)|0]);o.position.copy(m)
 const rim=new T.LineLoop(g,edgeMat);o.add(rim)
 const speed=(1.1+R()*8.5)*(1.2-j*.083)
 const permanent=j===7&&R()>.48
 shards.push({o,m,speed,permanent,vy:(R()-.33)*4.5+m.y*.61,vz:(.65+R()*1.23)*m.z,spin:V(R()*12-6,R()*15-7,R()*18-9),lag:j*.009+R()*.012})
 for(let v of [a,b])edges.push(...v.toArray())
 }
 const glass=['#a9e2ff','#385986','#77c6ef','#d8eeff'].map((color,i)=>new T.MeshBasicMaterial({color,transparent:true,opacity:[.33,.54,.42,.68][i],side:T.DoubleSide,depthWrite:false,forceSinglePass:true}))
 const edgeMat=new T.LineBasicMaterial({color:'#c4edff',transparent:true,opacity:.6,depthWrite:false})
 for(let j=1;j<8;j++)for(let i=0;i<n;i++){
 const q=(i+1)%n,a=rings[j-1][i],b=rings[j][i],c=rings[j][q],d=rings[j-1][q]
 triangle(a,b,c,j);if(j>1)triangle(c,d,a,j)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(edges,3))
 seams.add(new T.LineSegments(geo,new T.LineBasicMaterial({color:'#dcf8ff'})))
 seams.position.x=.084
 return t=>{
 wall.visible=t<1.21||t>7.78
 const r=t-sec.glass
 pane.visible=r<.048;bits.visible=r>=.048;seams.visible=r>=-.017&&r<.065
 seams.scale.setScalar(.1+ease(r,-.018,.047)*.91)
 for(const [o,s,q] of bars){
 const w=ease(r,0,.36)
 o.rotation.z=-s*w*1.03;o.rotation.y=q*w*1.38;o.rotation.x=q*.28*w
 }
 if(!bits.visible)return
 for(const {o,m,speed,permanent,vy,vz,spin,lag} of shards){
 if(permanent){o.rotation.y=.26*sin(m.z*8);continue}
 const u=max(0,r-lag),floor=FLOOR-4.85+.027,vy0=vy+1.06
 const land=(vy0+Math.sqrt(max(0,vy0*vy0+19.62*(m.y-floor))))/9.81
 const v=min(land,u),s=max(0,u-land),h=v+.24*(1-exp(-5*s))
 o.position.set(m.x-h*speed,max(floor,m.y+vy0*v-4.905*v*v)+.21*abs(sin(16*s))*exp(-5*s),m.z+vz*h)
 o.rotation.set(spin.x*h,spin.y*h,spin.z*h+(PI/2-spin.z*h)*ease(s,0,.27))
 }
 }
}
