// c02 set test (villain_body): Kirito's bedroom, Vale's penthouse + marble bathroom, the downtown street, the hero
// tower exterior. Two slow camera moves per set (wide, then closer), 1.5 s each; every set has its own World.
import * as T from 'three'
import {studio,v,smooth} from '../core.js'
import {World} from '../world.js'
import {rig} from '../camera.js'
import {bedroom} from '../sets/bedroom.js'
import {penthouse} from '../sets/penthouse.js'
import {downtown} from '../sets/downtown.js'
import {herotower} from '../sets/herotower.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,samples:4,shadows:true,near:.05,far:1200})
 const W=[new World(),new World(),new World(),new World()]
 const sets=[bedroom(S.scene,W[0],{}),penthouse(S.scene,W[1],{}),downtown(S.scene,W[2],{camera:S.cam}),herotower(S.scene,W[3],{camera:S.cam})]
 const bg=['#070a18','#d9a5a0','#b8c2cf','#c8d2e0']
 const SH=[
  [{name:'bed_wide',t0:0,t1:1.5,lens:20,pos:[[0,v(-1.1,1.75,1.35)],[1,v(-.9,1.7,1.4)]],aim:v(.6,1.1,-.6),aperture:.006},
   {name:'bed_shelf',t0:1.5,t1:3,lens:35,pos:[[0,v(.6,1.55,-.3)],[1,v(.5,1.5,-.4)]],aim:v(-.4,1.45,-1.5),aperture:.03,focus:v(-.5,1.5,-1.47)}],
  [{name:'pent_wide',t0:3,t1:4.5,lens:20,pos:[[0,v(3.8,1.7,-3.0)],[1,v(3.5,1.72,-2.9)]],aim:v(-1,1.1,2.2),aperture:.004},
   {name:'pent_bath',t0:4.5,t1:6,lens:28,pos:[[0,v(5.4,1.75,1.8)],[1,v(5.6,1.72,1.6)]],aim:v(6.3,1.4,-3.3),aperture:.012}],
  [{name:'street_wide',t0:6,t1:7.5,lens:22,pos:[[0,v(-3,1.7,-15)],[1,v(-1.5,1.75,-15)]],aim:v(8,5,10),aperture:.004},
   {name:'street_cart',t0:7.5,t1:9,lens:35,pos:[[0,v(-1.5,1.75,-14.8)],[1,v(-1,1.75,-14.9)]],aim:v(2,1.4,-12.4),aperture:.02,focus:v(2,1.3,-12.6)}],
  [{name:'tower_wide',t0:9,t1:10.5,lens:18,pos:[[0,v(6,1.7,30)],[1,v(5,2.5,28)]],aim:[[0,v(0,12,-14)],[1,v(0,25,-14)]],aperture:.003},
   {name:'tower_steps',t0:10.5,t1:12,lens:30,pos:[[0,v(7,1.7,6)],[1,v(6,1.8,5.5)]],aim:v(0,2,-4),aperture:.01}]]
 const cams=SH.map((s,i)=>rig(S,W[i],s,{}))
 const pick=t=>Math.min(3,Math.floor(t/3))
 function draw(t){const k=pick(t);sets.forEach((s,i)=>s.root.visible=i===k);S.scene.background=new T.Color(bg[k])
  const c=cams[k].apply(t);sets[k].update(t,S.cam)
  S.set({focus:c.focus,aperture:c.aperture,ink:.9,inkFar:150,glow:.35,glowCut:.82,vignette:.3,grain:.014});S.frame(t)}
 return {duration:12,fps:30,draw,qa(){const r=[0,1,2,3].map(i=>sweep({duration:3-1/30,fps:30,pose:()=>{},world:W[i],cams:t=>cams[i].apply(t+i*3),characters:[]}))
  return {fail:r.some(x=>x.fail),issues:r.flatMap((x,i)=>x.issues.map(s=>`[set ${i}] `+s)),log:W.flatMap(w=>w.log)}}}
}
