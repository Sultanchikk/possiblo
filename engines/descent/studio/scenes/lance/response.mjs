// Local rig convention +Y down, +Z forward. Rotations in radians.
// Supply contact times in seconds, sample at absolute time, including on seeks.
import {T,V,ease} from './mesh.mjs'
export function response(t,{hit,glass,desk,land},power=1,side=1){
 const pulse=(event,delay,rise,decay)=>{
 const x=t-event-delay
 return ease(x,0,rise)*(1-ease(x,rise,rise+decay))
 }
 const strength=Math.min(1.1,Math.max(0,power))
 const fold=(lag)=>strength*(pulse(hit,lag,.117,.47)+.86*pulse(glass,lag,.108,.47)+.93*pulse(desk,lag,.094,.33)+.47*pulse(land,lag,.09,.27))
 const bend=fold(.038),lag=fold(.105),arrest=ease(t,land-.22,land+.08)
 const curl=.8*bend+.22*lag-.15*fold(.24)
 const twist=side*(.21*bend-.33*lag+.22*pulse(glass,.12,.21,.58)-.1*arrest)
 const still=ease(t,land+.17,land+.84)
 const breath=.5+.5*Math.sin(5.3*(t-land))
 const mark=ease(t,hit,hit+.056)
 const limbs=s=>{
 const near=s*side>0,delay=near?.018:.078
 const knee=fold(delay+.044),swing=fold(delay)
 const fling=pulse(glass,delay,.21,.45)+pulse(desk,delay,.143,.24)
 const settle=ease(t,land-.06+delay,land+.49+delay)
 const base=near?.48:.09
 const hip=(near?.78:.36)*swing+.26*knee+base*settle
 const shin=-(near?1.21:.68)*knee-.23*fling-2*base*settle
 return {hip,shin,spread:.085+.16*swing+(near?.18:.07)*arrest,
 reach:(near?1.14:.72)*swing-.67*fling,
 elbow:.91*knee+.43*fling,
 fan:.64*fling-.28*swing+.16*arrest,
 wrist:.38*fold(delay+.16)-.29*knee}
 }
 return {curl,twist,mark,limbs,arrest,still,breath,
 tuck:-.64*fold(.061)+.27*fold(.205)+.345*arrest,
 flinch:fold(.006),turn:side*(.42*lag-.38*bend-.54*arrest)}
}
// Smooth waist deformation using immutable bind points. Use unique geometries.
export function flexSpine(meshes,pivot,span){
 const bind=meshes.map(o=>[o.geometry,o.geometry.attributes.position.array.slice()])
 const v=V(),q=new T.Quaternion(),unit=new T.Quaternion()
 return rotation=>{
 for(const [g,src] of bind){
 const a=g.attributes.position
 for(let j=0;j<a.count;j++){
 v.fromArray(src,j*3)
 const w=ease(v.y,pivot.y-span,pivot.y+span)
 v.sub(pivot).applyQuaternion(q.slerpQuaternions(unit,rotation,w)).add(pivot)
 a.setXYZ(j,v.x,v.y,v.z)
 }
 a.needsUpdate=true;g.computeVertexNormals()
 }
 }
}
export function lowest(root,skip){
 let low=Infinity
 root.updateWorldMatrix(true,true)
 root.traverseVisible(o=>{
 if(!o.isMesh||o===skip)return
 const e=o.matrixWorld.elements,a=o.geometry.attributes.position.array
 for(let j=0;j<a.length;j+=3)low=Math.min(low,e[1]*a[j]+e[5]*a[j+1]+e[9]*a[j+2]+e[13])
 })
 return low
}
