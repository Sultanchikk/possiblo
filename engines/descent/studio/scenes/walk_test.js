// Walk + collision test: the authored path goes straight through a crate; world.detour bends it.
// A wall stands between one camera key and the hero; the rig must stop in front of the wall.
import * as T from 'three'
import {studio,v} from '../core.js'
import {World} from '../world.js'
import {createHero} from '../cast/hero.js'
import {lightFrame,LIGHT} from '../cast/toon.js'
import {pathThrough,travel,walk} from '../cast/gait.js'
import {rig} from '../camera.js'
export function build(canvas){
 const S=studio(canvas,{fov:40}),world=new World()
 S.scene.background=new T.Color('#232848')
 S.scene.add(new T.HemisphereLight('#c8d0ff','#30284a',1.3))
 const sun=new T.DirectionalLight('#ffd2a0',2);sun.position.set(3,6,2);S.scene.add(sun)
 const box=(id,kind,x,y,z,w,h,d,col)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:col}));m.position.set(x,y,z);S.scene.add(m);world.addMesh(m,{id,kind});return m}
 box('floor','floor',0,-.1,0,20,.2,20,'#4a4766')
 box('crate','prop',0,.45,0,.9,.9,.9,'#b07a4c')
 box('wall.east','wall',3.2,1.5,0,.2,3,8,'#5b5878')
 const hero=createHero(S.scene)
 const raw=pathThrough([v(-3,0,0),v(-1,0,0),v(1,0,0),v(3,0,-.1)].map(p=>p.clone()))
 const t0=.3,t1=4.3,dist=travel(t0,t1,raw.len)
 // authoring check + automatic detour of the root path
 const root=t=>raw.at(dist(t))
 world.checkPath('hero',root,0,5)
 const bent=world.detour('hero',root,0,5,{radius:.26})
 // re-parametrise: a new path through the bent samples, same timing
 const pts=[];for(let i=0;i<=40;i++){const q=bent(t0+(t1-t0)*i/40);if(!pts.length||q.distanceTo(pts.at(-1))>.02)pts.push(q)}
 const path=pathThrough(pts),go=walk(path,travel(t0,t1,path.len))
 LIGHT.rimColor.value.set('#8fb6ff')
 const cam=rig(S,world,[
  {name:'wide',t0:0,t1:2.5,pos:[[0,v(-2,1.6,5)],[1,v(0,1.5,4.6)]],aim:t=>hero.root.position.clone().add(v(0,.3,0)),lens:24},
  {name:'behind-wall',t0:2.5,t1:5,pos:[[0,v(5,1.6,0)],[1,v(5,1.6,.5)]],aim:t=>hero.root.position.clone().add(v(0,.5,0)),lens:35},
 ],{avoid:()=>hero.last().proxies})
 let qa={bad:[],notes:[]}
 return {duration:5,fps:30,
  draw(t){const P=go(t);const r=hero.pose(P,world)
   const c=cam.apply(t);if(Math.abs(t-3.2)<.01)console.log('QA cam',S.cam.position.toArray().map(x=>x.toFixed(2)),c.note);lightFrame(S.cam,S.H);S.set({focus:c.focus,aperture:c.aperture});S.frame(t)},
  qa(){const bad=[];const notes=new Set()
   for(let i=0;i<=150;i++){const t=i/30,r=hero.pose(go(t),world);r.notes.forEach(n=>notes.add(n.split(' ')[0]))
    const a=world.audit(r.proxies);if(a.length)bad.push({t:+t.toFixed(2),a});const low=hero.lowest();if(low<-.003)bad.push({t,floor:low})}
   return {fail:bad.length>0,bad:bad.slice(0,8),notes:[...notes],log:world.log,cam:[...cam.notes]}}}
}
