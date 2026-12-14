// Bake the different light received by each face into a batched street mesh.
function avenue(){
 const rand=rng(424),brick=new THREE.BoxGeometry(),p=brick.attributes.position,n=brick.attributes.normal
 const colors={},dark='#20203d',blue='#414f88',silver='#879bef'
 let vertices=[],shades=[],indices=[]
 function block(x,y,z,w,d,h,color,lit=false){
  const tint=colors[color]??=hex(color),i=vertices.length/3
  for(let k=0;k<p.count;k++){
   vertices.push(x+w*p.getX(k),y+d*p.getY(k),z+h*p.getZ(k))
   const f=lit?1+.24*p.getZ(k):(.68+.24*Math.abs(n.getX(k))+.49*n.getZ(k)+.16*n.getY(k))*(1+.27*p.getZ(k))
   shades.push(tint.r*f+.003,tint.g*f+.003,tint.b*f+.013)
  }
  for(let a of brick.index.array)indices.push(a+i)
 }
 function flush(){
  const geo=new THREE.BufferGeometry()
  geo.setIndex(indices);geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(shades,3))
  scene.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true})))
  vertices=[];indices=[];shades=[]
 }
 for(const s of [-1,1])for(let i=0;i<12;i++){
  let y=i*8-4+(s>0?2:0),x=5.57+rand()*.62
  const wall=['#44548e','#305f89','#564173','#386987','#47467d'][i%5],warm=s===-1&&i%4!==1,accent=['#ff539a','#8ef5ff','#ff724b','#ce77ff'][i%4]
  const b=(q,a,z,w,d,h,c,l)=>block(s*(x+q),y+a,z,w,d,h,c,l)
  b(2,0,10,4,8,13,wall)
  b(.12,0,3.54,1.44,8,.27,blue);b(-.61,0,3.56,.035,7.8,.063,warm?'#ffc195':accent,true)
  for(let f=0;f<4;f++)for(let j=-3;j<=3;j+=2){
   let z=4.98+f*2.87
   b(-.061,j,z,.14,1.08,1.74,dark)
   b(-.14,j,z,.04,.93,1.56,rand()<.35?'#ffd29f':'#34426f',true)
   b(-.22,j,z-.86,.47,1.27,.12,'#8290cd')
   b(-.21,j+.542,z,.24,.09,1.69,wall)
   b(-.19,j,z,.1,.044,1.55,blue)
   if(f%2&&j===1){b(-.48,j,z-.71,1.04,2.53,.21,blue);b(-.96,j,z,.066,2.52,.066,dark);for(let k=-4;k<=4;k++)b(-.96,j+k*.29,z-.35,.035,.035,.72,dark)}
  }
  const back=warm?'#ffb266':i%2?'#71c7ed':'#a692df'
  b(1.55,0,1.8,.13,8,3.34,back,true)
  b(.6,0,3.32,2.09,8,.13,warm?'#ffdbac':silver,true)
  b(.76,0,.56,1.5,8,.85,warm?'#854451':'#293958')
  for(let j=-4;j<=4;j+=2)b(-.026,j,1.76,.28,.09,3.35,dark)
  for(let j of [-3,-1,1,3]){
   b(.52,j,3.15,.32,1.15,.088,warm?'#fff6d8':'#a6faff',true)
   b(.56,j,2.89,.088,.082,.46,dark)
   b(.56,j,2.65,.21,.21,.16,'#fff6cd',true)
  }
  for(let k=0;k<3;k++){
   let z=1.16+k*.57
   b(.95,0,z,.54,7.98,.062,warm?'#9c5650':'#263764')
   for(let j=-3.85;j<3.78;j+=.153+rand()*.068){
    const h=.12+.32*rand()
    b(.86+rand()*.15,j,z+.03+h/2,.14,.075+rand()*.09,h,['#f47f65','#fff0bf','#8e5b91','#39a797','#ffce62','#4c70b6'][Math.floor(6*rand())])
   }
  }
  b(-.36,3.76,1.74,.84,.49,3.51,wall)
  b(-.53,3.76,.75,1.12,.72,1.23,blue)
  b(-.88,3.78,4.16,1.88,.12,.14,dark)
  b(-1.59,3.78,4.72,.68,.32,2.18,dark)
  for(let j=0;j<3;j++)b(-1.59,3.59,4.13+j*.58,.49,.055,.37,accent,true)
  b(-1.36,-2.8,.72,.48,.65,1.16,i%2?blue:'#276790')
  b(-1.36,-2.8,1.31,.52,.7,.07,silver)
  flush()
 }
}
avenue()
const coupe=new THREE.Group();scene.add(coupe)
function vehicle(){
 const body='#282344'
 function part(x,y,z,w,d,h,c,r=.05,lit=false){
 const m=new THREE.Mesh(new RoundedBoxGeometry(w,d,h,3,r),lit?new THREE.MeshBasicMaterial({color:c}):new THREE.MeshPhongMaterial({color:c,specular:0x494379,shininess:15}))
 m.position.set(x,y,z);coupe.add(m);return m}
 part(0,0,.737,2.06,4.48,.862,body,.29)
 part(0,.03,1.099,1.79,2.78,.69,'#172444',.31)
 part(0,.02,1.413,1.52,2,.103,body)
 part(0,-1.97,1.117,2.01,.56,.154,'#3e3962')
 part(0,-2.18,.535,1.76,.18,.238,'#879bd6',.087)
 part(0,-2.265,.65,1.57,.035,.038,'#b0eaff',.012,true)
 part(0,-2.246,.862,.44,.043,.159,'#b1b6e3',.018,true)
 for(const s of [-1,1]){
  part(.67*s,-2.204,.96,.62,.12,.219,'#82244d')
  part(.67*s,-2.276,.965,.54,.046,.134,'#ff245a',.024,true)
  part(.67*s,-2.305,.969,.5,.018,.059,'#ff9eb6',.009,true)
  part(.99*s,.82,1.131,.32,.21,.121,body)
  for(const a of [-1.42,1.42])for(const hub of [false,true]){
   const m=new THREE.Mesh(new THREE.CylinderGeometry(hub?.21:.367,hub?.21:.367,hub?.028:.266,36),new THREE.MeshPhongMaterial({color:hub?'#575681':'#0c0a1d'}));m.position.set(s*(hub?1.063:.935),a,.37);m.rotation.z=pi/2;coupe.add(m)
  }
 }
}
vehicle()
const bloom=document.createElement('canvas');bloom.width=W/3;bloom.height=H/3
window.afterCel=()=>{
 const ctx=bloom.getContext('2d');ctx.filter='contrast(210%) brightness(93%)';ctx.drawImage(cv,0,0,bloom.width,bloom.height)
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=.32;g.filter='blur(16px) saturate(145%)';g.drawImage(bloom,0,0,W,H);g.restore()
}
const carShade=floorZ();coupe.add(carShade);carShade.position.set(0,0,.013);carShade.scale.set(1.58,3.32,1)
for(const s of [-1,1]){
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:shadeTex,color:0xff184e,transparent:true,opacity:.46,blending:THREE.AdditiveBlending,depthWrite:false}))
 glow.position.set(s*.67,-2.33,.963);glow.scale.set(1.24,.54,1);coupe.add(glow)
}
