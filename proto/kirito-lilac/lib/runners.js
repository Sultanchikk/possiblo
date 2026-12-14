// Shoe last in ankle coordinates: longitudinal section, half-width and top.
function runner(side){
 const group=new THREE.Group();scene.add(group)
 group.scale.set(.857,.905,.90)
 const sole='#fff7ea',ink='#17162c',upper='#504b70',accent='#b798ff'
 function mesh(geo,colour){const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:colour}));group.add(m);return m}
 const sections=[[-.101,.015,.01],[-.092,.057,.042],[-.065,.072,.050],[-.012,.074,.058],[.035,.069,.055],[.073,.065,.033],[.112,.071,.005],[.164,.075,-.02],[.20,.065,-.029],[.223,.044,-.036],[.233,.012,-.052]]
 function layer(bottom,top,width,color){
 let points=[],faces=[]
 for(let [x,w,h] of sections){
 let tilt=Math.max(0,x-.164)*.26
 let a=bottom+tilt,b=top===null?h:top+tilt
 for(let [y,z] of [[-1,0],[-1,.7],[-.77,.96],[0,1],[.77,.96],[1,.7],[1,0],[0,0]])points.push(x,y*w*width,lerp(a,b,z))}
 for(let i=0;i<sections.length-1;i++)for(let j=0;j<8;j++){let a=i*8+j,b=i*8+(j+1)%8;faces.push(a,a+8,b,b,a+8,b+8)}
 for(let j=1;j<7;j++)faces.push(0,j+1,j,80,80+j,81+j)
 let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));geo.setIndex(faces);geo.computeVertexNormals()
 let m=mesh(geo,color);m.material.side=THREE.DoubleSide}
 layer(-.105,-.092,1.08,ink);layer(-.092,-.064,1.1,sole);layer(-.064,null,1,upper)
 function line(pts,r,c){mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>V3(...v))),14,r,7,false),c)}
 for(let s of [-1,1]){
 line([[-.087,.067*s,-.008],[-.049,.074*s,-.034],[.015,.072*s,-.041],[.084,.069*s,-.009]],.009,accent)
 line([[-.044,.075*s,.011],[.009,.076*s,-.022],[.095,.070*s,.003]],.009,sole)
 line([[.116,.069*s,-.044],[.145,.073*s,-.028],[.183,.066*s,-.023]],.006,ink)
 line([[-.085,.059*s,-.074],[-.055,.078*s,-.074],[.008,.082*s,-.074]],.004,accent)}
 for(let j=0;j<4;j++){let x=.043+.019*j,z=.057-.012*j;line([[x-.008,-.047,z-.01],[x,0,z+.004],[x+.008,.047,z-.015]],.0048,sole)}
 const rim=mesh(new THREE.TorusGeometry(.057,.013,8,24),ink);rim.position.set(-.016,0,.048)
 mesh(new RoundedBoxGeometry(.018,.041,.075,2,.006),accent).position.set(-.092,0,.041)
 const contact=floorZ();contact.renderOrder=3;contact.scale.set(.184,.091,1)
 return (rig,tilt)=>{
 let shoe=heroZ.o['ft'+side];shoe.visible=heroZ.o['so'+side].visible=false
 group.position.copy(rig['an'+side]);group.quaternion.copy(shoe.quaternion);group.rotateY(tilt)
 contact.position.copy(group.position).add(V3(.06,0,0).applyQuaternion(group.quaternion));contact.position.z=.009;contact.rotation.z=yawZ;contact.material.opacity=.76*(1-ss((group.position.z-.13)/.27))
 }}
const leftZ=runner('L'),rightZ=runner('R')
function pathZ(t){return 24*moveTime(t,1.2,4.4)}
function moveTime(t,a,b){const u=clamp((t-a)/(b-a),0,1),h=.105;return (u<h?u*u/(2*h):u>1-h?1-h-(1-u)**2/(2*h):u-h*.5)/(1-h)}
// Alternating footprints in street coordinates. Keep the same anchor through stance.
function plant(n){
 if(n<1)return n%2?-.062:.062
 if(n>=15)return 24+(n%2?-.23:.22)
 return pathZ(1.2+n*.2+.039)
}
function strideZ(t,off,period,origin){
 const f=(t-origin)/period+off,u=f-Math.floor(f),n=2*Math.floor(f)-2*off
 const a=plant(n),b=plant(n+2),k=clamp((u-.2)/.8,0,1)
 const power=Math.min(1,Math.abs(b-a)/1.9)
 const x=lerp(a,b,ss(k))-xxZ
 // Early heel recovery followed by extension and a quiet forefoot landing.
 const arc=Math.sin(pi*k)**2
 const pitch=power*arc*(.77+1.13*cosT(pi*k))
 const lift=power*arc*(.418+.111*cosT(pi*k))
 const z=lift+Math.max(0,.175*sinT(pitch),-.083*sinT(pitch))-.0945*(1-cosT(pitch))
 return {x,z,pitch,u}
}
