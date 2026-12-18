// Run with node tests/collision.mjs from proto/web3d: body vs set push of src/animation/CollisionConstraintSolver.js.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import * as THREE from '../../../engine3/node_modules/three/build/three.module.js';
const eng=readFileSync(new URL('../core/engine.js',import.meta.url),'utf8');
const ikSrc=eng.slice(eng.indexOf('function ik('),eng.indexOf('// ---------------------------------------------------------------- scene-overridable'));
const src=readFileSync(new URL('../src/animation/CollisionConstraintSolver.js',import.meta.url),'utf8');
const CCS=Function('THREE',`const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const R_HEAD=.215;const DIM={torso:.5,neck:.07,shW:.15,hipW:.085,ua:.29,fa:.28,th:.4,sh:.4,ank:.075};${ikSrc}\n${src}\nreturn CollisionConstraintSolver;`)(THREE);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// a minimal actor: root moves, J local joints, poseVisual no-op
function actor(x){const root=new THREE.Group();root.position.set(x,0,0);
  const J={hip:V(0,0,.95),neck:V(0,0,1.45),hc:V(0,0,1.7)};for(const s of['L','R']){const y=s==='L'?.1:-.1;Object.assign(J,{['sh'+s]:V(0,y*1.5,1.4),['el'+s]:V(0,y*1.8,1.12),['wr'+s]:V(0,y*1.8,.85),['hj'+s]:V(0,y,.9),['kn'+s]:V(0,y,.5),['an'+s]:V(0,y,.09)});}
  const a={id:'K',root,J,scale:1,poseVisual(){},_ts:0};a.root.updateMatrixWorld(true);a.W={};for(const k in J)a.W[k]=root.localToWorld(J[k].clone());return a;}
// lamp post 0.2 m wide, 4 m tall at x=0
const post=new THREE.Box3(V(-.1,-.1,0),V(.1,.1,4));
const solver=new CCS({});solver.setWorld({boxes:()=>[post]});
// walk across the post: the torso never overlaps it, the push grows smoothly (no jump > 6 cm per 1 cm of walk)
let prev=null;
for(let x=-.6;x<=.6001;x+=.01){const a=actor(x);a.root.position.y=.02;a.root.updateMatrixWorld(true);a.W.hip=a.root.localToWorld(a.J.hip.clone());
  solver.solve([a],{},()=>0);const p=a.root.position;const gap=Math.hypot(Math.max(0,Math.abs(p.x)-.1),Math.max(0,Math.abs(p.y)-.1));
  assert.ok(gap>=.16-1e-6||Math.abs(p.y)>=.1+.16-1e-6,'torso inside the post at x='+x.toFixed(2)+' root '+p.x.toFixed(3)+','+p.y.toFixed(3));
  if(prev&&Math.abs(x)>.05)assert.ok(p.distanceTo(prev)<.06,'jump at x='+x.toFixed(2));prev=p.clone();}
// a low bench (top under the hip) is not a wall: no push
const bench=new THREE.Box3(V(-.5,-.5,0),V(.5,.5,.45));const s2=new CCS({});s2.setWorld({boxes:()=>[bench]});
const b=actor(0);s2.solve([b],{},()=>0);assert.ok(Math.abs(b.root.position.x)<1e-9&&Math.abs(b.root.position.y)<1e-9);
// ignoreBounds beat: no push
const c=actor(0);solver.solve([c],{disableWallClamp:true},()=>0);assert.ok(c.root.position.length()<1e-9);
// a rotated wall (OBB, 45 deg): the push is perpendicular to the wall, horizontal
const wall=new THREE.Mesh(new THREE.BoxGeometry(4,.2,3));wall.position.set(0,0,1.5);wall.rotation.z=Math.PI/4;wall.updateMatrixWorld(true);
wall.geometry.computeBoundingBox();const wb=new THREE.Box3().setFromObject(wall);wb.obb={lb:wall.geometry.boundingBox.clone(),M:wall.matrixWorld.clone(),inv:wall.matrixWorld.clone().invert()};
const s3=new CCS({});s3.setWorld({boxes:()=>[wb]});const d=actor(.05);s3.solve([d],{},()=>0);
const n=V(-Math.SQRT1_2,Math.SQRT1_2,0),dist=Math.abs(d.root.position.dot(n));assert.ok(dist>=.1+.16-1e-3,'OBB wall gap '+dist);assert.equal(d.root.position.z,0);
console.log('PASS walk past a post (no overlap, no jump), bench is a seat, ignoreBounds, rotated wall');
