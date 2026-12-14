const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#1e2450'); scene.fog = new THREE.FogExp2(hex('#4a5490'), 0.022);
window.STYLE_EDGE_EVERY = true;   // style E: ink lines from the last (character) pass only, so the soft background gets none
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}

//#include lib/kref_char.js

// ---------------------------------------------------------------- street set
const RW = 3.6, SW = 2.6, BX = RW + SW;          // road half-width, sidewalk width, building line
const CAR = {}, UMB = {}, RIPPLES = [];
function buildStreet() {
  const r = rng(31);
  // sky backdrop
  const skyT = texCanvas(64, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#141a3a'); gg.addColorStop(0.55, '#2a3068'); gg.addColorStop(0.8, '#4a4a8a'); gg.addColorStop(1, '#6a5a9a'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 80), new THREE.MeshBasicMaterial({ map: skyT, fog: false })); m.rotation.x = Math.PI / 2; m.position.set(0, 120, 30); scene.add(m); }
  // wet road = mirror under a semi-transparent asphalt layer (puddles show more mirror)
  const refl = new Reflector(new THREE.PlaneGeometry(2 * RW + 0.4, 220), { textureWidth: W / 3, textureHeight: H / 3, color: 0x9a9ad0, clipBias: 0.003 }); refl.position.set(0, 90, -0.001); scene.add(refl);
 refl.material.fragmentShader=refl.material.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`vec2 uv=vUv.xy/vUv.w;
 vec4 base=vec4(0.);
 for(int i=-4;i<=4;i++)base+=texture2D(tDiffuse,uv+vec2(.00015,.00155)*float(i))/9.;
 base.rgb=base.rgb*.59+vec3(.042,.064,.17);`);
  const asphalt = texCanvas(512, 2048, (c, w, h) => { const rr = rng(2); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 2, 2); } });
  const alpha = texCanvas(256, 1024, (c, w, h) => { const rr = rng(4); c.fillStyle = '#c4c4c4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const gg = c.createRadialGradient(0, 0, 0, 0, 0, 1); c.save(); c.translate(rr() * w, rr() * h); c.scale(10 + rr() * 50, 20 + rr() * 90); gg.addColorStop(0, 'rgba(60,60,60,.9)'); gg.addColorStop(1, 'rgba(60,60,60,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); } });
  for (const tx of [asphalt, alpha]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1, 10); }
  { const mat = toon('#384884', '#1b214d', { rimAmt: 0, map: asphalt, step: 0.3, mid: '#313565' }); mat.transparent = true; mat.opacity=.77;mat.alphaMap = alpha; mat.depthWrite = false;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * RW, 220), mat); m.position.set(0, 90, 0.002); m.receiveShadow = true; scene.add(m); }
  // lane marks: dashed centre line, edge lines
  const markM = toon('#d8d6f0', '#8a88b8', { rimAmt: 0 }); markM.transparent = true; markM.opacity = 0.75;
  for (let y = 6; y < 200; y += 6) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 3), markM); m.position.set(0, y, 0.004); m.receiveShadow = true; scene.add(m); }
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 220), markM); m.position.set(s * (RW - 0.25), 90, 0.004); scene.add(m); }
  // zebra crossing
  const zM = toon('#dcd2f2', '#968cc0', { rimAmt: 0, step: 0.3, mid: '#aeacdc' }); zM.transparent = true; zM.opacity = 0.8;
  for (let x = -RW + 0.35; x < RW - 0.3; x += 1.0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), zM); m.position.set(x + 0.27, 1.8, 0.005); m.receiveShadow = true; scene.add(m); }
  // stop lines
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(RW, 0.3), markM); m.position.set(RW / 2, 3.9, 0.005); scene.add(m); }
  // sidewalks with kerbs and tiles
  const tile = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,40,90,.35)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } const rr = rng(9); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,40,${rr() * 0.08})`; c.fillRect(rr() * w, rr() * h, 3, 3); } });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(1.3, 110);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(SW, 220), toon('#282745', '#13142c', { rimAmt: 0, map: tile, mid: '#1d2443' })); m.position.set(s * (RW + SW / 2), 90, 0.15); m.receiveShadow = true; scene.add(m);
    box(0.18, 220, 0.16, toon('#657ab0', '#5a5e98', { rimAmt: 0.4, rim: '#ffd8f0' }), [s * (RW + 0.09), 90, 0.075], 0.004); }
  // street lamps
  const pole = toon('#3a3e6a', '#16182e', { rim: '#ffd8b0', rimAmt: 0.8 });
  for (const [s, yy] of [[1, 9], [-1, 16], [1, 30], [-1, 38], [1, 52], [-1, 60], [1, 75], [-1, 84]]) {
    const x = s * (RW + 0.5); cyl(0.07, 6.2, pole, [x, yy, 3.1]); const arm = M(geo(...capsuleGeo(1.3, 0.04, 0.04)), pole, 0.004); segPlace(arm, V3(x, yy, 6.1), V3(x - s * 1.3, yy, 6.15));
    box(0.5, 0.26, 0.12, pole, [x - s * 1.35, yy, 6.1], 0.005); const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.03), flatM('#fff4d8', 3)); bulb.position.set(x - s * 1.35, yy, 6.03); scene.add(bulb);
    const sp = new THREE.SpotLight(hex('#ffe2b8'), 9, 16, 0.75, 0.6, 1.5); sp.position.set(x - s * 1.35, yy, 6.0); sp.target.position.set(x - s * 1.6, yy, 0); scene.add(sp); scene.add(sp.target); }
  // traffic + pedestrian lights at the crossing
  for (const [x, yy, s] of [[RW + 0.4, -0.3, 1], [-RW - 0.4, 3.9, -1]]) { cyl(0.06, 3.4, pole, [x, yy, 1.85]); box(0.3, 0.28, 0.8, toon('#22243a', '#0c0c16', { rim: '#ffd8b0' }), [x, yy, 3.3], 0.005);
    for (const [z, c2] of [[3.55, '#2a1010'], [3.3, '#2a2410'], [3.05, '#3aff9a']]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), flatM(c2, c2 === '#3aff9a' ? 2.6 : 1)); l.rotation.x = Math.PI / 2; l.position.set(x, yy - 0.15, z); scene.add(l); }
    const gl3 = new THREE.PointLight(hex('#3aff9a'), 0.8, 4, 1.6); gl3.position.set(x, yy - 0.4, 3.0); scene.add(gl3); }
  // parked junk: bins, hydrant, bollards, a bench
  for (const [x, yy] of [[-(RW + 2.0), 7.5], [RW + 2.1, 13], [-(RW + 1.9), 23]]) { cyl(0.28, 0.85, toon('#2a6a5a', '#143430', { rim: '#ffd8b0' }), [x, yy, 0.58], 0.008); cyl(0.3, 0.06, toon('#1c4a40', '#0c2420'), [x, yy, 1.03]); }
  cyl(0.12, 0.6, toon('#c83a4a', '#5a1018', { rim: '#ffd8b0' }), [RW + 0.5, 6, 0.45], 0.006);
  for (let k = 0; k < 6; k++) cyl(0.06, 0.8, toon('#c8c8e0', '#5a5a80', { rim: '#fff' }), [-(RW + 0.35), -1.5 + k * 0.9 + (k > 2 ? 2.4 : 0), 0.55], 0.004);
  // overhead wires
  const wire = toon('#121222', '#080810', { rimAmt: 0 });
  for (const [yy, z0] of [[14, 9.5], [33, 10.5], [56, 11]]) for (const dz of [0, 0.35]) { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(V3(-BX + u * 2 * BX, yy + u * 2, z0 + dz - Math.sin(Math.PI * u) * 0.8)); } M(geo(...tubeGeo(pts, 0.015, 5)), wire, 0); }
  // rain ripples on the road + sidewalks
  const ringM = new THREE.MeshBasicMaterial({ color: hex('#c8d4ff'), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let k = 0; k < 420; k++) { const yy = -2 + Math.pow(r(), 1.7) * 40, x = (r() - 0.5) * 2 * (RW + SW), rad = 0.03 + r() * 0.12; const m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.86, rad, 24), ringM); m.position.set(x, yy, Math.abs(x) > RW ? 0.153 : 0.007); m.scale.y = 1; scene.add(m); RIPPLES.push(m); }
  // rain streaks
  const n = 5000, pos = new Float32Array(n * 6);
  for (let k = 0; k < n; k++) { const x = (r() - 0.5) * 12, yy = -3 + Math.pow(r(), 1.8) * 16, z = r() * 7, L = 0.3 + r() * 0.3; pos.set([x, yy, z, x + 0.04 * L, yy - 0.02 * L, z - L], k * 6); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#c0ccff'), transparent: true, opacity: 0.21, blending: THREE.AdditiveBlending, depthWrite: false })));
}

// ---------------------------------------------------------------- lights: the night street plus a soft key and a violet rim on Kirito
function lighting() {
  scene.add(new THREE.AmbientLight(hex('#6a6aa8'), 0.5));
  const moon = new THREE.DirectionalLight(hex('#8a98ff'), 0.3); moon.position.set(-6, 30, 22); scene.add(moon);
  const key = new THREE.DirectionalLight(hex('#ffe6d0'), 2.4); key.position.set(-3, -5, 4); key.target.position.copy(KPOS); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(hex('#9aa4ff'), 1.0); fill.position.set(4, -4, 2); fill.target.position.copy(KPOS); scene.add(fill, fill.target);
  const rim = new THREE.DirectionalLight(hex('#c88aff'), 1.6); rim.position.set(1, 8, 3); rim.target.position.copy(KPOS); scene.add(rim, rim.target);
}
const KPOS = V3(0.6, 3.2, 0), KYAW = -Math.PI / 2 + 0.45;
Object.assign(CK.CAST.kflat.D,{headR:.1995,torso:.72,ua:.357,fa:.336,hipW:.078,th:.45,sh:.444,rL:.0414,shW:.1518,ank:.099})
const FD = CK.CAST.kflat.D, fz = (FD.th + FD.sh) * 0.985 + 0.125, fsh = fz + FD.torso - 0.06, farm = FD.ua + FD.fa;
const FIDLE = CK.P0({ hz: fz, LF: [0.01, 0.05], RF: [-0.01, -0.05], LHr: 0.9, RHr: 0.9, LH: [0.1, FD.shW - 0.005, hl(fsh - farm * 0.88, fz)], RH: [0.1, -FD.shW + 0.005, hl(fsh - farm * 0.88, fz)] });
LIVE.tl = [[0, 'serious']];   // (F5 timeline unused: the head angles come from the F6 preset)
const pi=Math.PI, sinT=Math.sin, cosT=Math.cos,random=rng(219),smooth=(t,a,b)=>ss((t-a)/(b-a)),pulse=(t,a,b,c,d)=>smooth(t,a,b)*(1-smooth(t,c,d))
gl.shadowMap.enabled=false;scene.fog=new THREE.FogExp2("#383364",.039)
const cubeZ=new THREE.BoxGeometry(),ballZ=new THREE.SphereGeometry(1,16,12),matsZ={},batchZ={}
function matZ(col){return matsZ[col]??=(col[0]=='!'?new THREE.MeshBasicMaterial({color:col.slice(1)}):new THREE.MeshLambertMaterial({color:col}))}
function objZ(parent,col,x,y,z,l,w,h,geo=cubeZ){
 let m=new THREE.Mesh(geo,typeof col=='string'?matZ(col):col);m.position.set(x,y,z);m.scale.set(l,w,h);parent.add(m);return m}
function canvasMap(w,h,draw){
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;draw(sheet.getContext('2d'),w,h)
 const tx=new THREE.CanvasTexture(sheet);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx
}
const shadeTex=canvasMap(128,128,c=>{let a=c.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"white");a.addColorStop(.48,"#ffffffb0");a.addColorStop(1,"#ffffff00");c.fillStyle=a;c.fillRect(0,0,128,128)})
function floorZ(){return objZ(scene,new THREE.MeshBasicMaterial({color:0x080f28,map:shadeTex,transparent:true,opacity:.82,depthWrite:false}),0,0,.026,.69,.33,1,new THREE.CircleGeometry(1,24))}
const shadowZ=floorZ()
const castShadow=floorZ()
castShadow.renderOrder=2;shadowZ.renderOrder=2
let poseZ=FIDLE,xxZ=0,yawZ=0
const heroZ=CK.person('kflat',{id:'lead',home:()=>[V3(-1.74,28-xxZ,0),yawZ],keys:()=>poseZ});heroZ.fstyle=5
//#include lib/wardrobe.js
//#include lib/runners.js
heroZ.spec.handK=1.13
kflatHands(heroZ,'real')
for(const hand of Object.values(heroZ.hands)){
 for(const piece of [hand.palm,...hand.f.flat(),...hand.th]){
 piece.material=toon('#49405d','#1e192d',{rim:'#b4b5eb',rimAmt:0})
 for(const child of piece.children)if(child.material?.uniforms?.w)child.material.uniforms.w.value=.00135
 }}
lighting();buildStreet()
//#include lib/district.js
const rainZ=scene.children.findLast(m=>m.isLineSegments)
const pull=()=>0
const leaves=Array.from({length:64},(_,i)=>objZ(scene,i%2?'!#fab04d':'!#ce633b',0,0,0,.052,.017,.006,new THREE.OctahedronGeometry()))
const drops=Array.from({length:32},()=>objZ(scene,'!#bae3ff',0,0,0,.009,.009,.02,ballZ))
function renderFrame(t){
 cache.clear();EXPR=0
 coupe.position.set(1.54,18.4+13.6*t,0)
 xxZ=pathZ(t);yawZ=-pi/2
 const y=28-xxZ,jog=pulse(t,.98,1.37,4.10,4.46),brake=pulse(t,4.06,4.39,4.48,5.26),prep=pulse(t,.68,1.13,1.2,1.67)
 const fl=strideZ(t,0,.4,1.2),fr=strideZ(t,.5,.4,1.2),phase=2*pi*fl.u,wave=cosT(phase-.12),breath=sinT(3*t)+smooth(t,4.5,4.9)*sinT(8*t)
 const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k))
 function arm(s){
 const swing=s*wave,theta=-.48-swing*1.04,fore=theta+1.48-.29*swing
 let hand=mix([.073+.024*sinT(t*3+s),s*.226,.782],[.25-.36*s,s*.26,1.15-.14*s],prep)
 hand=mix(hand,[.236+.357*sinT(theta)+.336*sinT(fore),s*(.225+.036*swing),1.39-.357*cosT(theta)-.336*cosT(fore)],jog)
 return mix(hand,[.15+s*.36,s*.34,1.09+.12*s],brake)}
 const curls=k=>mix([.24,.1,.19,.3,.39],[.84,.92,.96,.98,.98],k)
 heroZ.dotEmo=t<.61?'serious':t<4.53?'determined':t<5.33?'serious':'smug'
 const step=s=>s>0?fl.x:fr.x
 poseZ={...FIDLE,...dotHead(heroZ),idle:0,hz:1.02-.032*smooth(t,4.08,4.45)+.004*breath-.212*prep-.182*brake-jog*(.138+.043*cosT(phase*2-1.22)),lean:.041+.358*jog+.48*prep-.27*brake+.17*pulse(t,4.45,4.82,4.92,5.41),twist:.236*wave*jog+.24*prep-.18*brake,hipYaw:-.16*wave*jog,roll:.045*jog*wave+.021*breath,
 hp:-.205*jog-.148*prep+.028*breath+.14*brake,hyw:.28*smooth(t,4.92,5.54),hr:.092*smooth(t,5.3,5.72),
 LF:[step(1),.108],RF:[step(-1),-.108],LFz:fl.z,RFz:fr.z,LH:arm(1),RH:arm(-1),LHc:curls(.76*jog+.22*prep),RHc:curls(.76*jog+.22*prep),LHr:.69,RHr:.68,LHf:0,RHf:0,poleL:[-.76,.38,-.68],poleR:[-.76,-.38,-.68]}
 const J=CK.pose(heroZ,t);wardrobe(J,0,t,jog);leftZ(J,fl.pitch);rightZ(J,fr.pitch)
 shadowZ.position.set(-1.62,y+.14,.021);shadowZ.rotation.z=1.2
 const lift=Math.min(fl.z,fr.z)
 shadowZ.material.opacity=.63-.29*smooth(lift,0,.13)
 castShadow.position.set(-1.21,y+.13,.012)
 castShadow.rotation.z=.17+.21*sinT((y+4)*pi/4)
 castShadow.scale.set(1.22,.33+.12*jog,1)
 castShadow.material.opacity=.38-.13*jog
 rainZ.position.set(0,t<.73?14:y-4,0);let pos=rainZ.geometry.attributes.position;for(let i=0;i<pos.count;i+=2){let h=(100+i*1.619-t*9)%7;pos.setZ(i,h);pos.setZ(i+1,h-.29)}pos.needsUpdate=true
 RIPPLES.forEach((m,i)=>m.scale.setScalar((t*2.7+i*.618)%1))
 leaves.forEach((m,i)=>{m.position.set((i*3.72+t*1.68+.25*sinT(t*4+i))%10-5,2+i*.263+.64*sinT(t+i),.04+(.5+.5*sinT(i*7+t*3))**3*(i%5?.33:1.73));m.rotation.set(t*6+i,t*4,i+t*3)})
 drops.forEach((m,i)=>{let n=Math.floor((t-1.2)/.2),u=t-1.2-n*.2,a=i*2.4;m.visible=n>=0&&n<=16;let force=n===16||n===0?1.85:1;m.position.set(-1.74+(n%2?-.108:.108)+cosT(a)*u*1.65*force,28-plant(n)+u*(1.5+sinT(a)*1.85)*force,.016+u*(.72+i%7*.24-8*u)*force);m.rotation.x=5*u;m.scale.set(.012,.012,.042*force)})
 // Camera travels less than the runner during each wide pass.
 let lens=28,dist=1.86-.37*smooth(t,0,.72),angle=.34,z=1.86,lead=.12,dz=-.12
 if(t>=.73 && t<2.5){
  lens=18;dist=4.88;angle=1.37;z=1.16;lead=2.88-.65*xxZ;dz=-.73
 }else if(t>=2.5 && t<3.7){
  let f=(t-2.5)/1.2
  lens=24;dist=4.12-.76*f;angle=.86+.55*f;z=1.03;lead=.87-.39*f;dz=-.82
 }else if(t>=3.7){
  let f=smooth(t,4.56,5.96)
  lens=19+12*f;dist=4.78-2.46*f;angle=1.2-.91*f;z=1.13+.44*f;lead=(.69*(24-xxZ)-.34)*(1-f)+.05*f;dz=-.79+.74*f
 }
 const impact=a=>t<a?0:sinT((t-a)*59)*Math.exp(-12*(t-a))
 let bump=impact(1.2)+impact(4.4)
 let target=V3(-1.74,y-lead,z+.012*breath+.10*bump)
 if(window.orbitZ!=null)angle=window.orbitZ
 look(target.clone().add(V3(dist*sinT(angle),-dist*cosT(angle),dz)),target,lens,.023*bump+.037*jog)
 if(t<.73&&window.orbitZ==null)look(V3(-.066,14+3*t,.55),V3(-.42,26,1.10),24)
 window.velocityPass=.41*jog*(t<2.5?.52:t<3.7?1:.54)
 gl.render(scene,cam);g.drawImage(gl.domElement,0,0)
}
window.renderFrame=renderFrame;window.DUR=6;window.READY=true
