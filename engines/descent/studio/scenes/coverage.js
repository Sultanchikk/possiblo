import {fracture} from './lance/fracture.mjs'
// Four motivated cuts. All dimensions in metres. Frame boundaries are exclusive.
import {T,V,ease} from './lance/mesh.mjs'
import {city} from './lance/city.mjs'
import {practicals} from './lance/finish.mjs'
import {solid} from './lance/hero.mjs'
import {guardian} from './lance/guard.mjs'
import {handShot,lance,offset} from './lance/grip.mjs'
import {lens} from './lance/lens.mjs'
import {direct,audit} from '../director/index.mjs'
const cards=[
 {name:'avenue',reason:'Establish altitude and street direction',end:84,type:'wide',az:[58,72],el:[-19,-11],fill:[.38,.69],x:[.64,.59],whole:true,roll:[-3,0]},
 {name:'resolve',reason:'Shift attention to 417 before the squeeze',end:138,type:'portrait',az:[-44,-32],el:[-8,3],fill:[.59,.86],x:[.61,.55],y:.49,whole:true},
 {name:'steel',reason:'Read the changing shape under the fingers',end:246,type:'insert',az:[-11,3],el:[0,7],mm:39,fill:[.65,.84],x:[.39,.43],roll:[-4,0]},
 {name:'challenge',reason:'Return to the waiting opponent across the axis',end:300,type:'reaction',az:[64,78],el:[-9,-4],fill:[.48,.635],x:[.43,.37],y:[.42,.468],whole:true}
]
export function build(canvas){
 const gl=new T.WebGLRenderer({canvas,preserveDrawingBuffer:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera()
 const pane=fracture(scene),road=city(scene),lamps=practicals(scene),guard=guardian(scene),hero=solid(scene),hand=handShot(scene),shaft=lance(scene)
 const blocks=[-1,1].map(s=>({id:'building'+s,box:new T.Box3(V(-80,0,7*s-3+3*s),V(80,40,7*s+3+3*s))}))
 const track=(f,s)=>{
 const t=f/60
 if(s.name==='resolve'){
 hero.root.position.set(0,.79,0);hero.update(8.57+(f-84)*.79/54)
 return {at:hero.skull.getWorldPosition(V()),height:.504,depth:.24,blockers:blocks}
 }
 if(s.name==='steel')return {at:V(-.9,1.16+.83*offset*ease(2.2+(f-138)*2/108,3.97,4.29),.045),height:.212,blockers:blocks}
 const y=4.98+.044*Math.sin(4*t)
 guard.root.position.set(-33,y,0);guard.root.rotation.y=Math.PI/2
 return {at:V(-33,y-(f<84?1:.002),0),height:f<84?2.52:.39,depth:.12,blockers:blocks}
 }
 const camera=direct(cam,cards,300,track)
 const pose=f=>camera(f).p
 const draw=lens(gl,scene,cam,f=>{
 const t=f/60,close=f>=84&&f<138,detail=f>=138&&f<246
 const u=detail?2.2+(f-138)*2/108:0
 guard.root.visible=!close&&!detail;hero.root.visible=close;shaft.visible=hand.root.visible=detail
 pane(0);road(6);lamps(t);guard.update(t,f>=246?.27*Math.sin((f-246)*Math.PI/106):0,0)
 if(detail){hand.root.position.set(-.9,1.16,0);hand.update(u);shaft.update(u);shaft.position.copy(hand.root.position);shaft.rotation.copy(hand.root.rotation)}
 return {...camera(f).lens,source:detail?Math.round(u*60):0}
 })
 return {duration:5,fps:60,draw:t=>draw(Math.max(0,Math.min(299,Math.round(t*60)))),
 qa:()=>audit(cam,cards,300,pose)}
}
