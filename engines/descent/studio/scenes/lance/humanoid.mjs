import {T} from './mesh.mjs'
import {response} from './response.mjs'

// Bind while the character is in its neutral pose. 'axes' maps the local
// response axes into each bone's own space. Capture a fresh base after mixer
// evaluation if this layer should ride over a running animation.
export function bindHumanoid(bones,axes={}){
 const keys=['spine','neck',...['L','R'].flatMap(side=>['arm','forearm','hand','thigh','shin'].map(k=>side+k))]
 const base={},basis={},inverse={}
 const used=new Set()
 for(const k of keys){
 const bone=bones[k]
 if(!bone?.isObject3D||used.has(bone))throw Error('Missing or duplicated joint '+k)
 used.add(bone)
 base[k]=bone.quaternion.clone()
 basis[k]=(axes[k]||new T.Quaternion()).clone().normalize()
 inverse[k]=basis[k].clone().invert()
 }
 const delta=new T.Quaternion(),euler=new T.Euler()
 function capture(){for(const k of keys)base[k].copy(bones[k].quaternion)}
 function apply(time,events,{weight=1,power=1,side=1}={}){
 if(!Number.isFinite(time)||![events.hit,events.glass,events.desk,events.land].every(Number.isFinite))throw Error('Expected contact times in seconds')
 const r=response(time,events,power,side<0?-1:1)
 const w=T.MathUtils.clamp(weight,0,1)
 function rotate(k,x,y,z){
 delta.setFromEuler(euler.set(w*x,w*y,w*z))
 bones[k].quaternion.copy(base[k]).multiply(basis[k]).multiply(delta).multiply(inverse[k]).normalize()
 }
 rotate('spine',-r.curl,r.twist,.11*r.flinch)
 rotate('neck',r.tuck,r.turn,.16*r.flinch-.12*r.arrest)
 for(const s of [-1,1]){
 const k=r.limbs(s),b=s<0?'L':'R'
 rotate(b+'thigh',k.hip+.55*r.curl,0,-s*(k.spread-.085))
 rotate(b+'shin',k.shin,0,0)
 rotate(b+'arm',k.reach,0,-s*k.fan)
 rotate(b+'forearm',k.elbow,0,0)
 rotate(b+'hand',k.wrist,0,.12*s*r.arrest)
 }
 return r
 }
 return {capture,apply,reset(){for(const k of keys)bones[k].quaternion.copy(base[k])}}
}
