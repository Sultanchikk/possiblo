// fx/rain.js test (villain_body): a wet night corner with a wall, a ledge that drips, two puddles, a sodium lamp.
// 0-1.6 s rain at three depths + splashes + drips; 1.6-3.6 s the drops near a point freeze and bend into a ring
// (the "one finger" look); 3.6-5 s the puddle water lifts as hanging drops (alley grab); 5-6 s all of it falls.
import * as T from 'three'
import {studio,v,smooth,smoother} from '../core.js'
import {World} from '../world.js'
import {rig} from '../camera.js'
import {kit} from '../sets/kit.js'
import {toon,TEX} from '../sets/toon.js'
import {rain} from '../fx/rain.js'
import {sweep} from '../qa.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,shadows:true}),world=new World()
 S.scene.background=new T.Color('#0a0d18');S.scene.fog=new T.FogExp2('#1d2433',.03)
 const K=kit(S.scene,world)
 K.arch('floor','floor',v(-12,-.3,-12),v(12,0,12),toon({map:TEX.concrete(4,'#323a4e',2)}),4,4,{cast:false})
 K.arch('wall','wall',v(-12,0,-4.3),v(12,7,-4),toon({map:TEX.wall(6,'#3b4357')}),6,7)
 K.box([4,.12,.5],toon({color:'#2a2f3c'}),v(.5,2.6,-3.75),{id:'ledge',kind:'prop'})
 const pm=new T.MeshBasicMaterial({color:'#5a6c92',transparent:true,opacity:.16,depthWrite:false})
 const puddles=[{p:v(-1.2,0,-.5),r:.9},{p:v(1.6,0,.6),r:.6}]
 for(const pd of puddles){const m=new T.Mesh(new T.CircleGeometry(pd.r,24),pm);m.rotation.x=-Math.PI/2;m.position.set(pd.p.x,.012,pd.p.z);S.scene.add(m)}
 const lamp=new T.PointLight('#ffb45a',40,0,2);lamp.position.set(-2.5,3.5,-3.2);S.scene.add(lamp)
 S.scene.add(new T.HemisphereLight('#3a4a66','#1d2433',.7))
 const key=new T.DirectionalLight('#e8f0ff',.4);key.position.set(4,8,6);S.scene.add(key)
 const R=rain(S.scene,{area:new T.Box3(v(-12,0,-4),v(12,9,12)),seed:3,puddles,edges:[{a:v(-1.4,2.53,-3.52),b:v(2.4,2.53,-3.52),rate:2}]})
 const C=v(.4,1.6,1.2)
 const cam=rig(S,world,[{name:'corner',t0:0,t1:6,lens:[[0,28],[1,32]],pos:[[0,v(.6,1.5,6.2)],[1,v(.3,1.45,5.3)]],aim:[[0,v(.2,1.2,0)],[1,v(.3,1.3,0)]],drift:.01,aperture:.01,focus:C}],{})
 function draw(t){
  const c=cam.apply(t)
  R.hang(1.6,C,.32,smoother(t,1.6,2.2)*(1-smooth(t,5,5.15)))
  R.lift(smoother(t,3.6,4.6)*(1-smooth(t,5,5.25)))
  R.update(t,S.cam)
  S.set({focus:c.focus,aperture:c.aperture,glow:.35,glowCut:.8,vignette:.35,grain:.014})
  S.frame(t)}
 return {duration:6,fps:30,draw,qa(){return sweep({duration:6,fps:30,pose:()=>{},world,cams:t=>cam.apply(t),characters:[]})}}
}
