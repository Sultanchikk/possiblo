// Sculpted 3D heads for realistic cast members (the golden hero and others): a sphere deformed by
// anatomical landmarks (jaw, chin, cheekbones, brow ridge, eye sockets, nose, lips), real 3D eyes,
// and 2D ink drawn over the volume as strokes that sit on the surface (lid lines, brows, nose side, lips).
// Unit: metres in head space, front +z, up +y. Head height ~ .24 before the parent's scale.
import * as T from 'three'
import {cel} from './toon.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const g3=(p,c,s)=>Math.exp(-((p.x-c.x)**2/(s.x*s.x)+(p.y-c.y)**2/(s.y*s.y)+(p.z-c.z)**2/(s.z*s.z)))
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
export function skullGeometry(o={}){
 const geo=new T.SphereGeometry(1,96,72),P=geo.attributes.position,p=v()
 const jaw=o.jaw??.26,chin=o.chin??.01,nose=o.nose??.016
 for(let i=0;i<P.count;i++){
  p.fromBufferAttribute(P,i)
  // base: egg skull, taller than wide, deeper at the back
  let x=p.x*.086,y=p.y*.112,z=p.z*(p.z<0?.106:.096)
  // jaw narrows toward the chin; chin pushed forward and down
  const low=sm(-.0,-.11,y);x*=1-jaw*low*(.55+.45*Math.max(0,p.z))
  if(p.z>0){z*=1-.25*low*Math.abs(p.x);z+=chin*sm(-.07,-.115,y)*Math.exp(-(p.x*p.x)*30)}
  y-=.012*sm(-.06,-.11,y)
  const q=v(x,y,z)
  // cheekbones, brow ridge, eye sockets, nose, lips (displacement along the surface normal)
  const n=q.clone().normalize();let d=0
  for(const s of [-1,1]){
   d+=.008*g3(q,v(s*.058,-.012,.075),v(.022,.018,.03))         // cheekbone
   d+=.0075*g3(q,v(s*.031,.03,.093),v(.026,.008,.02))          // brow ridge
   d-=.011*g3(q,v(s*.032,.012,.092),v(.018,.012,.02))          // eye socket
  }
  d+=nose*g3(q,v(0,-.02,.1),v(.008,.024,.03))*(.75+.5*sm(.0,-.035,q.y))*(1-.6*sm(-.036,-.046,q.y)) // nose bridge to tip
  d+=.003*g3(q,v(0,-.05,.095),v(.016,.005,.02))               // upper lip
  d+=.003*g3(q,v(0,-.062,.093),v(.014,.005,.02))              // lower lip
  d-=.004*g3(q,v(0,-.071,.092),v(.02,.004,.02))               // lip-chin groove
  q.addScaledVector(n,d)
  P.setXYZ(i,q.x,q.y,q.z)
 }
 geo.computeVertexNormals();return geo
}
// a stroke that lies on the head surface: points in head space, projected onto the skull along +z
function onSkull(skull,pts){
 const ray=new T.Raycaster(),out=[]
 for(const p of pts){ray.set(v(p[0],p[1],.4),v(0,0,-1));const h=ray.intersectObject(skull,false)[0];out.push(h?h.point.clone().add(v(0,0,.0012)):v(...p))}
 return out
}
function stroke(parent,pts,w0,w1,mat){
 const curve=new T.CatmullRomCurve3(pts),seg=24,geo=new T.TubeGeometry(curve,seg,1,6,false),P=geo.attributes.position
 for(let j=0;j<=seg;j++){const u=j/seg,c=curve.getPointAt(u),w=(w0+(w1-w0)*u)*(.35+.65*Math.sin(Math.PI*Math.min(1,u*1.15+.05)))
  for(let k=0;k<=6;k++){const i=j*7+k,q=v(P.getX(i),P.getY(i),P.getZ(i)).sub(c);q.z*=.35;P.setXYZ(i,c.x+q.x*w,c.y+q.y*w,c.z+q.z*w)}}
 geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.userData.noInk=true;parent.add(m);return m
}
export function sculptedHead(parent,o={}){
 const g=new T.Group();parent.add(g)
 const skin=cel({lit:o.skin||'#ffd6b3',shade:o.skinShade||'#c48a86'}),inkM=new T.MeshBasicMaterial({color:o.ink||'#1c1020'})
 const skull=new T.Mesh(skullGeometry(o),skin);g.add(skull);skull.updateMatrixWorld(true)
 // ears
 for(const s of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(1,16,12),skin);e.scale.set(.007,.022,.014);e.position.set(s*.083,-.006,-.006);e.rotation.y=s*.4;g.add(e)}
 // eyes: white, iris, pupil, highlight as real geometry set into the socket
 const eyes=[]
 for(const s of [-1,1]){
  const eg=new T.Group();eg.position.set(s*.031,.009,.082);g.add(eg)
  const white=new T.Mesh(new T.SphereGeometry(1,20,14),new T.MeshBasicMaterial({color:'#f7f4f2'}));white.scale.set(.016,.0085,.01);white.userData.noInk=true;eg.add(white)
  const iris=new T.Mesh(new T.CircleGeometry(.0072,24),new T.MeshBasicMaterial({color:o.iris||'#2f7fd0'}));iris.position.z=.0098;iris.userData.noInk=true;eg.add(iris)
  const pupil=new T.Mesh(new T.CircleGeometry(.0036,20),new T.MeshBasicMaterial({color:'#0c0a14'}));pupil.position.z=.0101;pupil.userData.noInk=true;eg.add(pupil)
  const hl=new T.Mesh(new T.CircleGeometry(.0017,12),new T.MeshBasicMaterial({color:'#ffffff'}));hl.position.set(.002,.0025,.0104);hl.userData.noInk=true;eg.add(hl)
  eyes.push({eg,iris,pupil,hl,s})
 }
 // 2D ink over the volume: upper lid (thick, anime lash line), lower lid, crease, brows, nose side, nostril, lips
 const L=(pts,w0,w1,mat=inkM)=>stroke(g,onSkull(skull,pts),w0,w1,mat)
 const browM=new T.MeshBasicMaterial({color:o.brow||'#8a5a22'})
 const lids=[]
 for(const s of [-1,1]){
  lids.push(L([[s*.015,.012,0],[s*.026,.0175,0],[s*.04,.0165,0],[s*.049,.01,0]],.0026,.0022))
  L([[s*.019,.0005,0],[s*.031,-.0015,0],[s*.043,.002,0]],.001,.0008)
  L([[s*.018,.022,0],[s*.032,.026,0],[s*.045,.021,0]],.0009,.0007)
  L([[s*.012,.034,0],[s*.03,.041,0],[s*.05,.037,0]],.0042,.0026,browM)
 }
 L([[.005,.004,0],[.008,-.02,0],[.009,-.034,0]],.001,.0007)       // nose side line (shadow side)
 L([[-.007,-.04,0],[-.003,-.042,0]],.0013,.001);L([[.003,-.042,0],[.007,-.04,0]],.0013,.001)
 const mouth=L([[-.019,-.054,0],[-.007,-.0555,0],[.007,-.0555,0],[.019,-.0535,0]],.0016,.0016)
 L([[-.007,-.064,0],[.007,-.064,0]],.001,.001)                       // lower-lip shadow
 return {group:g,skull,eyes,lids,mouth,
  // look: [x,y] in -1..1; blink 0..1
  look(x,y){for(const e of eyes){e.iris.position.x=x*.005;e.pupil.position.x=x*.005;e.hl.position.x=.002+x*.005;e.iris.position.y=e.pupil.position.y=y*.003;e.hl.position.y=.0025+y*.003}},
  blink(k){for(const e of eyes)e.eg.scale.y=Math.max(.06,1-k)}}
}
