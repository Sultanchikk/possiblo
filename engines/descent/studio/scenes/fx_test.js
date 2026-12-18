// FX test: a dark room corner with a burning barrel (fire + smoke column), a window light shaft with motes,
// a dust burst at 0.6 s, sparks at 1.0 s and a smoke explosion at 1.4 s. Camera always drifts.
import * as T from 'three'
import {studio,v,smooth,noise1} from '../core.js'
import {World} from '../world.js'
import {smokePuffs,smokeColumn,fire,dustBurst,motes,sparks,lightShaft} from '../fx/toonfx.js'
export function build(canvas){
 const S=studio(canvas,{fov:40,shadows:true}),world=new World(),sc=S.scene
 sc.background=new T.Color('#07070f')
 const grad=new T.DataTexture(new Uint8Array([40,40,40,255,120,120,120,255,255,255,255,255]),3,1);grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true
 const toon=c=>new T.MeshToonMaterial({color:c,gradientMap:grad})
 sc.add(new T.HemisphereLight('#3a4880','#120e1a',.9))
 const moon=new T.DirectionalLight('#b8c8ff',2.6);moon.position.set(-1.8,4.2,-6.5);moon.target.position.set(0,0,.5);sc.add(moon,moon.target)
 moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16});moon.shadow.bias=-.0005
 const box=(w,h,d,x,y,z,c,id,kind)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),toon(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;sc.add(m);if(id)world.addMesh(m,{id,kind});return m}
 box(9,.2,9,0,-.1,0,'#3b3a4a','floor','floor')
 // back wall (z=-2) with a window hole x -1.3..-.3, y 1.3..2.4
 const wc='#4a4860'
 box(1.2,3.2,.2,-1.9,1.6,-2.1,wc,'wallB1','wall');box(3.8,3.2,.2,1.6,1.6,-2.1,wc,'wallB2','wall')
 box(1,1.3,.2,-.8,.65,-2.1,wc,'wallB3','wall');box(1,.8,.2,-.8,2.8,-2.1,wc,'wallB4','wall')
 box(.2,3.2,5,-2.6,1.6,.4,'#423f56','wallL','wall')
 // window frame and mullion
 box(1.04,.06,.26,-.8,1.3,-2.1,'#2a2834');box(.05,1.1,.1,-.8,1.85,-2.05,'#2a2834');box(1,.05,.1,-.8,1.85,-2.05,'#2a2834')
 const sky=new T.Mesh(new T.PlaneGeometry(4,3),new T.MeshBasicMaterial({color:new T.Color('#9fb6ff').multiplyScalar(1.3)}));sky.position.set(-.8,1.9,-2.6);sc.add(sky)
 // burning barrel with rings and a crate, a junction box on the wall
 const bar=new T.Mesh(new T.CylinderGeometry(.3,.3,.86,28,1,true),toon('#7a3a2c'));bar.position.set(.7,.43,-1.1);bar.material.side=T.DoubleSide;bar.castShadow=bar.receiveShadow=true;sc.add(bar)
 for(const y of [.12,.43,.74]){const r=new T.Mesh(new T.TorusGeometry(.305,.018,6,28),toon('#3a2622'));r.rotation.x=Math.PI/2;r.position.set(.7,y,-1.1);sc.add(r)}
 const coal=new T.Mesh(new T.CircleGeometry(.29,24),new T.MeshBasicMaterial({color:new T.Color('#ff6a20').multiplyScalar(1.4)}));coal.rotation.x=-Math.PI/2;coal.position.set(.7,.78,-1.1);sc.add(coal)
 world.addCylinder('barrel',v(.7,.43,-1.1),.3,.86)
 box(.6,.5,.5,1.55,.25,-1.4,'#6b5640','crate','prop');box(.35,.3,.3,1.45,.65,-1.45,'#5d4a38')
 box(.3,.4,.12,1.9,1.55,-1.95,'#555a6a');box(2,.03,.03,2.6,1.75,-1.97,'#1e1d26')
 // effects
 const F=fire(sc,{origin:v(.7,.76,-1.1),size:.36,seed:4})
 const fx=[F,
  smokeColumn(sc,{origin:v(.7,1.25,-1.1),rate:8,height:2.2,wind:v(.25,0,.05),width:.24,light:F.light,seed:2}),
  lightShaft(sc,{from:v(-.8,1.85,-2),to:v(-.15,0,.6),radius:.42,opacity:.1,color:'#c8d6ff'}),
  motes(sc,{box:[v(-1.6,0,-2),v(.6,2.3,1)],count:220,seed:6,color:'#dfe6ff',shaft:{from:v(-.8,1.85,-2),to:v(-.15,0,.6),radius:.42}}),
  dustBurst(sc,{origin:v(-.2,0,.2),start:.6,radius:.75,seed:8,color:'#6a6274'}),
  sparks(sc,{origin:v(1.85,1.5,-1.88),start:1.0,count:45,seed:3,dir:v(-.4,.1,1),speed:4}),
  smokePuffs(sc,{origin:v(-1.55,.35,-1.35),start:1.4,count:32,duration:2.2,spread:.8,rise:.5,heat:1,seed:21,colors:['#b4b2c4','#77748c','#3e3c50']}),
 ]
 return {duration:3,fps:30,draw(t){
  const k=smooth(t,0,3)
  S.cam.position.set(2.7-.7*k+noise1(t*.7,1)*.03,1.45+.1*k+noise1(t*.6,2)*.02,3.5-.3*k)
  const tg=v(-.25+.1*k,.85,-1)
  S.cam.lookAt(tg) // camera path stays inside the open room front (world.clampCamera has a tmp-vector bug, see report)
  for(const f of fx)f.update(t,S.cam)
  S.set({focus:S.cam.position.distanceTo(tg),aperture:.0025,glowCut:.8,glow:.4,vignette:.35,grain:.015});S.frame(t)}}
}
