import * as T from 'three'
import {lab,breakable,smear} from '../dynamics/stage.mjs'
import {direct,audit} from '../director/index.mjs'
const v=(...a)=>new T.Vector3(...a)
const cards=[{name:'test bay',reason:'Establish the suspended target and the incoming tracer',type:'wide',end:54,az:[-23,-8],el:[8,2],fill:[.28,.38],x:.61},
 {name:'fracture',reason:'Hold the contact then reveal the fragments',type:'action',end:120,az:[11,27],fill:[.78,.44],el:[-5,9]}]
export function build(canvas){
 const gl=new T.WebGLRenderer({canvas,preserveDrawingBuffer:true,antialias:true})
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(),room=lab(scene)
 const origin=v(0,1.55,0),plate=new T.Mesh(new T.BoxGeometry(.85,1.25,.05),new T.MeshStandardMaterial({color:0x57c9ec,transparent:true,opacity:.68}))
 plate.castShadow=true;plate.position.copy(origin);scene.add(plate)
 const metal=new T.MeshStandardMaterial({color:0x50617a,roughness:.31,metalness:.48})
 const amber=new T.MeshBasicMaterial({color:0xff9f36})
 function bar(x,y,z,w,h,d,mat=metal){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat)
 m.castShadow=true;m.receiveShadow=true;m.position.set(x,y,z);scene.add(m)
 }
 for(const side of [-1,1]){
 const x=side*.5
 bar(x,.045,0,.29,.09,.68);bar(x,1.125,0,.075,2.25,.11)
 for(const y of [1,2.1]){bar(side*.449,y,0,.19,.104,.121);bar(side*.45,y,.063,.102,.024,.009,amber)}
 for(let i=0;i<5;i++)bar(x,.21+i*.1,.056,.071,.043,.008,amber)
 bar(side*1.25,.005,0,.018,.009,3.35,amber)
 for(let j=0;j<8;j++)bar(side*(.18+j*.114),.005,1.67,.057,.009,.15,amber)
 }
 bar(0,.867,0,1.05,.105,.11)
 const shot=new T.Mesh(new T.SphereGeometry(.065),new T.MeshBasicMaterial({color:0xbaffff}));scene.add(shot)
 const path=t=>v((t-1)*9,1.55+.35*Math.sin((1-t)*4),.09+(1-t)*7)
 const burst=breakable(scene,plate,{origin,material:'glass',mass:1,velocity:v(9,-1.4,-7),time:1})
 const streak=smear(scene,path,.55,1,.048)
 const blockers=room.boxes.map((box,i)=>({box,id:'fixture'+i}))
 const place=direct(cam,cards,120,()=>({at:origin,height:1.25,blockers}))
 return {duration:2,fps:60,qa(){
 const report=audit(cam,cards,120,f=>place(f).p)
 const err=Math.abs(path(1).distanceTo(origin)-.065-.025)
 if(err>.001)report.errors.push('MISSED_PLATE')
 report.pass=!report.errors.length
 return report
 },draw(t){
 const f=T.MathUtils.clamp(Math.round(t*60),0,119);t=f/60
 place(f);room.update(f);shot.position.copy(path(t));shot.visible=t<=1
 burst(t);streak(t,cam);gl.render(scene,cam)
 }}
}
