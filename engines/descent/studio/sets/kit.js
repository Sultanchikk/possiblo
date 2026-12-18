// Set-building kit: meshes that register themselves in the collision World as they are placed.
// Every helper casts and receives shadows (the window/door gobo needs walls and furniture to cast).
import * as T from 'three'
import {planarUV} from './toon.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function kit(root,world){
 const K={root,world,
  // mesh helper. o: {rot:[x,y,z], parent, cast, recv, name}
  mesh(geo,mat,pos,o={}){const m=new T.Mesh(geo,mat);m.position.copy(pos);if(o.rot)m.rotation.set(...o.rot)
   m.castShadow=o.cast??true;m.receiveShadow=o.recv??true;if(o.name)m.name=o.name;(o.parent||root).add(m);return m},
  // box with size [w,h,d]; registers if o.id is given (kind from o.kind, default 'prop')
  box(size,mat,pos,o={}){const m=K.mesh(new T.BoxGeometry(...size),mat,pos,o)
   if(o.id){m.updateWorldMatrix(true,false);world.addMesh(m,{id:o.id,kind:o.kind||'prop',blocksCamera:o.blocksCamera})}return m},
  // soft box (upholstery, cushions, bags): rounded edges, same registration as box()
  rbox(size,mat,pos,o={}){const m=K.mesh(new RoundedBoxGeometry(...size,o.seg||3,o.r??Math.min(.06,Math.min(...size)*.3)),mat,pos,o)
   if(o.id){m.updateWorldMatrix(true,false);world.addMesh(m,{id:o.id,kind:o.kind||'prop',blocksCamera:o.blocksCamera})}return m},
  cyl(rt,rb,h,mat,pos,o={}){const m=K.mesh(new T.CylinderGeometry(rt,rb,h,o.seg||18,1,!!o.open),mat,pos,o)
   if(o.id){m.updateWorldMatrix(true,false);const wp=m.getWorldPosition(new T.Vector3());world.addCylinder(o.id,wp,Math.max(rt,rb),h,{kind:o.kind||'prop',mesh:m})}return m},
  // architecture piece: world-placed geometry with planar UVs (continuous texture across split pieces)
  arch(id,kind,min,max,mat,su,sv,o={}){
   const s=new T.Vector3().subVectors(max,min),c=new T.Vector3().addVectors(min,max).multiplyScalar(.5)
   const g=new T.BoxGeometry(s.x,s.y,s.z);g.translate(c.x,c.y,c.z);planarUV(g,su,sv,{v0:o.v0??0})
   const m=new T.Mesh(g,mat);m.castShadow=o.cast??true;m.receiveShadow=true;m.name=id;root.add(m)
   world.addBox(id,c,s,{kind,blocksCamera:o.blocksCamera});return m},
  // wall along x (axis 'x': spans x0..x1 at z=at) or along z (axis 'z': spans z0..z1 at x=at), with real openings.
  // openings: [{a0,a1,y0,y1}] in wall coordinates (a = x or z). Pieces: full-height piers + below/above each opening.
  wall(id,axis,a0,a1,at,th,H,mat,su,openings=[],o={}){
   const ops=[...openings].sort((p,q)=>p.a0-q.a0),pieces=[];let a=a0,k=0
   for(const op of ops){if(op.a0>a)pieces.push([a,op.a0,0,H]);if(op.y0>0)pieces.push([op.a0,op.a1,0,op.y0]);if(op.y1<H)pieces.push([op.a0,op.a1,op.y1,H]);a=op.a1}
   if(a<a1)pieces.push([a,a1,0,H])
   const out=[],h=th/2
   for(const[p0,p1,y0,y1]of pieces){const nm=pieces.length>1?`${id}.${k++}`:id
    const min=axis==='x'?new T.Vector3(p0,y0,at-h):new T.Vector3(at-h,y0,p0),max=axis==='x'?new T.Vector3(p1,y1,at+h):new T.Vector3(at+h,y1,p1)
    out.push(K.arch(nm,'wall',min,max,mat,su,o.sv??H,o))}
   return out},
 }
 return K
}
