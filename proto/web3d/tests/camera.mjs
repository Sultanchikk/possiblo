// Run from proto/web3d with the same Node version as render3d.mjs.
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {AnimeCameraRig} from '../src/camera/AnimeCameraRig.ts';
import * as THREE from '../../../engine3/node_modules/three/build/three.module.js';
const src=readFileSync(new URL('../src/animation/AnimeMotionConfig.js',import.meta.url),'utf8');
const cfg=Function(src+'\nreturn AnimeMotionConfig.camera')();
const v=(...a)=>new THREE.Vector3(...a);
const camera=new THREE.PerspectiveCamera(50,16/9,.08,200);
const rig=new AnimeCameraRig(camera,cfg);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' != '+b);
const steady=()=>v();
function render(t,target=steady,anticipation=0,dash=-Infinity){
  rig.apply(t,v(0,-3,1),v(0,0,1),0,target,anticipation,dash);
  close(camera.projectionMatrix.elements[5],1/Math.tan(camera.fov*Math.PI/360));
  return [...camera.position,...camera.quaternion,camera.fov];
}
rig.cutToPreset('DYNAMIC_ACTION_3Q',0);
close(render(.1).at(-1),50);
close(render(.2,steady,1).at(-1),42);
close(render(.3,steady,0,.3).at(-1),78);
const moving=t=>v(t*4,t,.5*t);
const step=t=>v(t<.3?0:1,0,0);
assert.ok(rig.follow(.31,step).x<-.8);
assert.ok(rig.follow(.48,step).x>0);
const axis=v(4,0,0);
rig.hitStop(1,axis,1,3/30);
axis.x=-1;
const held=render(1,moving);
for(let i=1;i<3;i++){
  const frame=render(1+i/30,moving);
  assert.deepEqual(frame.slice(0,7),held.slice(0,7));
  assert.ok(frame.at(-1)<50);
}
const released=render(1.1);
close(released[0],cfg.shakeDistance);
close(released.at(-1),78);
assert.ok(Math.abs(camera.rotation.z)>1e-4);
assert.ok(render(1.1+.5/cfg.shakeFrequency)[0]<0);
close(render(1.85)[0],0);
close(camera.fov,50);
rig.hitStop(2,v(-1,0,0),.5,2/30);
close(render(2+2/30)[0],-cfg.shakeDistance*.25);
const expected=render(1.185,moving);
render(2.1);render(.27,moving);
assert.deepEqual(render(1.185,moving),expected);
rig.cutToPreset('LOW_ANGLE_HERO',1.15);
close(render(1.15,moving)[0],0);
close(camera.fov,50);
console.log('PASS direction, trauma squared, frequency, projection, impulse, freeze, lag, overshoot, cut reset and seeks');
