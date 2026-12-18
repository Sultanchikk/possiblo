// Side-view gait check: one hero walking along +x, camera tracks at hip height.
import * as T from 'three'
import {studio,v} from '../core.js'
import {World} from '../world.js'
import {createHero} from '../cast/hero.js'
import {lightFrame} from '../cast/toon.js'
import {pathThrough,travel,walk} from '../cast/gait.js'
export function build(canvas){
 const S=studio(canvas,{fov:30}),world=new World()
 S.scene.background=new T.Color('#2a2f55');S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.4))
 const f=new T.Mesh(new T.BoxGeometry(40,.2,10),new T.MeshLambertMaterial({color:'#3d3d62'}));f.position.y=-.1;S.scene.add(f);world.addMesh(f,{id:'floor',kind:'floor'})
 const hero=createHero(S.scene,{hair:'fringe',collar:true,headY:.86})
 const path=pathThrough([v(-6,0,0),v(0,0,0),v(6,0,0)]),go=walk(path,travel(.2,6.2,path.len,.6))
 return {duration:6.4,fps:30,qa(){const o=[];for(const t of [3,3.1,3.2,3.3,3.4]){const P=go(t);const r=hero.pose({...P,t},world);o.push([t,P.root.y.toFixed(3),P.footL.p.toArray().map(x=>x.toFixed(2)).join(','),P.footR.p.toArray().map(x=>x.toFixed(2)).join(','),P.root.x.toFixed(2),r.notes.join(' ')].join(' | '))}return o},draw(t){const P=go(t);hero.pose({...P,t},world)
  S.cam.position.set(P.root.x,1.0,6);S.cam.lookAt(P.root.x,.95,0);lightFrame(S.cam,S.H);S.set({focus:6,aperture:0,glowCut:.92,grain:.008});S.frame(t)}}
}
