// Sky sheet (villain_body): the shared 3D sky (sets/sky.js) in every preset, seen from street level looking up
// over the real sets: plaza (night storm, lightning), alley (night storm), downtown (day overcast), hero tower (day),
// penthouse (dawn). 2 s per view, a slow tilt; every set has its own World.
import * as T from 'three'
import {studio,v} from '../core.js'
import {World} from '../world.js'
import {rig} from '../camera.js'
import {plaza} from '../sets/plaza.js'
import {alley} from '../sets/alley.js'
import {downtown} from '../sets/downtown.js'
import {herotower} from '../sets/herotower.js'
import {penthouse} from '../sets/penthouse.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true,near:.05,far:1200})
 const W=[0,1,2,3,4].map(()=>new World())
 const sets=[plaza(S.scene,W[0],{camera:S.cam}),alley(S.scene,W[1],{camera:S.cam}),downtown(S.scene,W[2],{camera:S.cam}),herotower(S.scene,W[3],{camera:S.cam}),penthouse(S.scene,W[4],{})]
 const bg=['#05070f','#05070f','#b8c2cf','#c8d2e0','#d9a5a0']
 const SH=[
  [{name:'plaza_sky',t0:0,t1:2,lens:20,pos:[[0,v(-8,1.7,12)],[1,v(-7,1.7,12)]],aim:[[0,v(-30,30,-90)],[1,v(-40,45,-90)]],aperture:.002}],
  [{name:'alley_sky',t0:2,t1:4,lens:18,pos:[[0,v(0,1.7,-3)],[1,v(0,1.7,-3.4)]],aim:[[0,v(0,22,-30)],[1,v(0,30,-30)]],aperture:.002}],
  [{name:'street_sky',t0:4,t1:6,lens:20,pos:[[0,v(-3,1.7,-15)],[1,v(-2.5,1.7,-15)]],aim:[[0,v(40,30,10)],[1,v(40,45,0)]],aperture:.002}],
  [{name:'tower_sky',t0:6,t1:8,lens:18,pos:[[0,v(-14,1.7,28)],[1,v(-13,1.7,28)]],aim:[[0,v(-60,25,-40)],[1,v(-70,35,-40)]],aperture:.002}],
  [{name:'pent_sky',t0:8,t1:10,lens:24,pos:[[0,v(0,1.7,-1)],[1,v(.4,1.7,-1)]],aim:[[0,v(-20,10,60)],[1,v(-30,16,60)]],aperture:.002}]]
 const cams=SH.map((s,i)=>rig(S,W[i],s,{}))
 const pick=t=>Math.min(4,Math.floor(t/2))
 function draw(t){const k=pick(t);sets.forEach((s,i)=>s.root.visible=i===k);S.scene.background=new T.Color(bg[k])
  const c=cams[k].apply(t);sets[k].update(t,S.cam)
  S.set({focus:c.focus,aperture:c.aperture,ink:.9,inkFar:150,glow:.35,glowCut:.82,vignette:.3,grain:.014});S.frame(t)}
 return {duration:10,fps:30,draw,qa(){const r=[0,1,2,3,4].map(i=>sweep({duration:2-1/30,fps:30,pose:()=>{},world:W[i],cams:t=>cams[i].apply(t+i*2),characters:[]}))
  return {fail:r.some(x=>x.fail),issues:r.flatMap((x,i)=>x.issues.map(s=>`[set ${i}] `+s)),log:W.flatMap(w=>w.log)}}}
}
