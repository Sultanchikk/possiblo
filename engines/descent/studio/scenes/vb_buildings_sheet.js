// Buildings sheet (sets/buildings.js): the four styles near (shops, recessed windows, ledges, cornice, roof) at night
// and by day, plus a far-mode skyline.
import * as T from 'three'
import {studio,v} from '../core.js'
import {building} from '../sets/buildings.js'
export function build(canvas){
 const S=studio(canvas,{fov:35,shadows:true,far:2000})
 const fl=new T.Mesh(new T.PlaneGeometry(800,800),new T.MeshToonMaterial({color:'#3a3e48'}));fl.rotation.x=-Math.PI/2;S.scene.add(fl)
 const hemi=new T.HemisphereLight('#3a4a66','#1d2433',.8);S.scene.add(hemi);const key=new T.DirectionalLight('#e8f0ff',.6);key.position.set(-20,40,30);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-60,right:60,top:60,bottom:-60});S.scene.add(key)
 const B=['brick','stone','concrete','glass'].map((st,i)=>building(S.scene,null,{min:v(-44+i*22,0,-14),max:v(-24+i*22,18+i*6,0),faces:['+z','+x'],seed:i+2,style:st,shops:true,night:true}))
 const far=[];for(let i=0;i<16;i++){const x=-200+i*26,h=40+((i*37)%70);far.push(building(S.scene,null,{min:v(x,0,-160),max:v(x+20,h,-140),faces:['+z'],seed:20+i,style:['glass','concrete','stone'][i%3],mode:'far'}))}
 return {duration:3,fps:1,draw(t){const k=Math.floor(t+1e-6);for(const b of[...B,...far])b.update(t*7)
  S.scene.background=new T.Color(k===2?'#9aa6b6':'#0a0e1c');hemi.intensity=k===2?1.6:.8;key.intensity=k===2?1.4:.4
  if(k===0){S.cam.position.set(-20,6,40);S.cam.lookAt(-10,10,-6)}else{S.cam.position.set(-36,2.2,8);S.cam.lookAt(-33,4,-1)}
  S.cam.updateProjectionMatrix();S.set({focus:20,aperture:0,glowCut:.85,glow:.3,grain:.008,vignette:.25});S.frame(t)}}
}
