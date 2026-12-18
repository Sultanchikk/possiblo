// Face style sheet: one style per second (t = 0,1,2,3,4 -> styles D (current), E, F, G, H),
// six heads in a row: neutral, blink, smile, sad, serious, angry.
import * as T from 'three'
import {studio} from '../core.js'
import {createHero} from '../cast/hero.js'
import {LIGHT,lightFrame} from '../cast/toon.js'
import {stand} from '../cast/poses.js'
export const STYLES=['D','I','J','K']
export function build(canvas){
 const S=studio(canvas,{fov:30})
 S.scene.background=new T.Color('#2a2f55')
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.4))
 const ex=[{},{blink:1},{smile:1},{sad:1},{squint:.8,look:[0,-.2]},{angry:1}]
 const rows=STYLES.map(f=>ex.map(()=>createHero(S.scene,{tone:'black',face:f})))
 LIGHT.keyDir.value.set(.45,.7,.7).normalize();LIGHT.rimDir.value.set(-.7,.25,-.6).normalize();LIGHT.rimColor.value.set('#8fb0ff')
 return {duration:STYLES.length,fps:30,draw(t){
  const k=Math.min(STYLES.length-1,Math.floor(t))
  rows.forEach((row,r)=>row.forEach((h,i)=>{h.root.visible=r===k;if(r===k)h.pose(stand((i-2.5)*.6,0,0,0,{face:ex[i]}))}))
  S.cam.position.set(0,1.95,4.0);S.cam.lookAt(0,1.9,0)
  lightFrame(S.cam,S.H);S.set({focus:4.0,aperture:0,glowCut:.95,grain:.006,vignette:.2});S.frame(t)}}
}
