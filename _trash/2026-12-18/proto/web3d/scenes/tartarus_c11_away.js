// tartarus c11 block "away" (included by scenes/tartarus_c11.js): s006 the café TV shows Kael's home world, s007 the memorial and his
// brother's name at the very top, s028 the empty billboard frame against the sunset.
// Sets from c10 (sets/tartarus/c10sets.js, built on sets/tartarus/kit.js): homeworldSet (hall along +Y, memorial mark at (4, 15)),
// cafeSet (front glass on y 0, counter along +Y, the TV on the -X wall at (-2.9, 2.2, 2.3) facing +X), skylineSet (camera looks +Y,
// billboard board 8 x 4.5 at (4, 14.4, 22.5)). Daylight and sunset versions are added here over the c10 night looks.
const KH = homeworldSet(), CS = cafeSet(), SKL = skylineSet();
const KHS = KH.root.userData, CSS = CS.root.userData, SKS = SKL.root.userData;
// ---------------------------------------------------------------- the memorial: a 3 m stele of carved, softly glowing names; the brother's name at the very top
const MEM = new THREE.Group(); KH.root.add(MEM); MEM.position.set(4, 15, 0);
{ KH.root.traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === 'BoxGeometry' && Math.abs(m.position.x - 4) < .01 && Math.abs(m.position.y - 15) < .01) m.visible = false; });   // c10's placeholder stone
  const nameT = texCanvas(512, 1024, (c, w2, h2) => { c.fillStyle = '#7d6a58'; c.fillRect(0, 0, w2, h2); const r = rng(1601);
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(40,25,15,${r() * .12})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 6, 2); }
    c.font = '22px serif'; c.textAlign = 'center';
    for (let y = 150; y < h2 - 20; y += 26) for (let col = 0; col < 3; col++) { let s = ''; for (let i = 0; i < 3 + (r() * 4 | 0); i++) s += String.fromCharCode(0x16a0 + (r() * 60 | 0));
      c.fillStyle = 'rgba(30,18,8,.85)'; c.fillText(s, w2 * (.2 + col * .3), y); c.fillStyle = 'rgba(255,214,150,.35)'; c.fillText(s, w2 * (.2 + col * .3) - 1, y - 1); }
    // the brother's name alone at the very top, larger, the carving lit from inside
    c.font = 'bold 54px serif'; const nm = '\u16b1\u16a8\u16be\u16d6\u16b2'; c.fillStyle = 'rgba(30,18,8,.9)'; c.fillText(nm, w2 / 2, 96); c.fillStyle = 'rgba(255,220,150,.9)'; c.fillText(nm, w2 / 2 - 2, 94);
    c.strokeStyle = 'rgba(255,220,150,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(w2 * .2, 124); c.lineTo(w2 * .8, 124); c.stroke(); });
  const stone = M(new THREE.BoxGeometry(1.5, .5, 3.0), cel417('#ffffff', '#4a3a2a', null, 0), .008); stone.position.z = 1.5; MEM.add(stone);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 2.96), new THREE.MeshBasicMaterial({ map: nameT, toneMapped: false })); face.position.set(0, -.252, 1.5); face.rotation.x = Math.PI / 2; MEM.add(face);
  const cap = M(new THREE.BoxGeometry(1.7, .7, .18), cel417('#9a8470', '#3a2a1a', null, .2), .008); cap.position.z = 3.09; MEM.add(cap);
  const foot = M(new THREE.BoxGeometry(2.2, 1.1, .3), cel417('#8a7460', '#2a1a0a', null, .2), .008); foot.position.z = .15; MEM.add(foot);
  for (const sd of [-1, 1]) { const lamp = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ffc070').multiplyScalar(2), toneMapped: false })); lamp.position.set(sd * .95, -.6, .4); lamp.layers.enable(2); MEM.add(lamp); }
  MEM.userData.top = V3(4, 15 - .26, 2.72); MEM.userData.glow = new THREE.PointLight(0xffc070, 0, 3, 1.6); MEM.userData.glow.position.set(4, 14.2, 2.7); KH.root.add(MEM.userData.glow); }
// ---------------------------------------------------------------- the café by day: the painted night street becomes a sunny park view, the neon off, sun through the glass
const DAY_ST = texCanvas(1024, 512, (c, w2, h2) => { const gr = c.createLinearGradient(0, 0, 0, h2); gr.addColorStop(0, '#9cc8ec'); gr.addColorStop(.55, '#f4e2bc'); gr.addColorStop(.56, '#8a8a84'); gr.addColorStop(1, '#6a6a66'); c.fillStyle = gr; c.fillRect(0, 0, w2, h2);
  const r = rng(1701); for (let i = 0; i < 40; i++) { const x = r() * w2, y = h2 * (.25 + r() * .25), rr = 30 + r() * 60; c.fillStyle = ['#d89a3a', '#e8b850', '#c87a30', '#a8a040'][i % 4]; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
  c.fillStyle = '#4a3a2a'; for (let i = 0; i < 14; i++) c.fillRect(r() * w2, h2 * .45, 8, h2 * .12); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 8; i++) c.fillRect(i * 140, h2 * .78, 70, 10); });
let CAFE_OUT = null; CS.root.traverse(m => { if (m.isMesh && Math.abs(m.position.y + 1.2) < .01 && Math.abs(m.position.z - 1.5) < .01) CAFE_OUT = m; });
const CAFE_NIGHT = CAFE_OUT && CAFE_OUT.material.map;
const cafeSun = new THREE.DirectionalLight(0xffe2b0, 0); cafeSun.position.set(-3, -8, 5); cafeSun.target.position.set(0, 2.5, 0); CS.root.add(cafeSun, cafeSun.target);
function cafeDay(T) {
  CSS.light(T); CSS.pend.forEach(l => l.intensity = 2.5); CSS.neon.intensity = 0; CSS.hemi.intensity = 1.0; cafeSun.intensity = 2.2;
  if (CAFE_OUT) CAFE_OUT.material.map = DAY_ST;
  scene.background = hex('#f4e2bc'); scene.fog = null; tkLook(new THREE.Color(1.05, 1.0, .92), [.52, .5, .64], .15);
}
// the TV picture: a render target filmed in the homeworld hall (Kael by the new memorial, the officials round it), with a news strip in 2D on top
const TV_RT = new THREE.WebGLRenderTarget(512, 296), tvCam = new THREE.PerspectiveCamera(36, 512 / 296, .05, 400); tvCam.up.set(0, 0, 1);
const tvC = document.createElement('canvas'); tvC.width = 512; tvC.height = 296; const tvTex = new THREE.CanvasTexture(tvC); tvTex.colorSpace = THREE.SRGBColorSpace;
CSS.tv.material = new THREE.MeshBasicMaterial({ map: tvTex, toneMapped: false });
const tvPix = new Uint8Array(512 * 296 * 4), tvImg = new ImageData(512, 296);
function paintTV(T) {
  const vis = SETS_VIS(); for (const k in SETS) SETS[k].visible = k === 'home';
  KHS.light(T); MEM.userData.glow.intensity = 4; scene.background = hex('#e8a860');
  tvCam.position.set(2.0 + .25 * (T - 13.53), 10.6, 1.75 + .2 * (T - 13.53)); tvCam.lookAt(3.6, 14.2, 1.95 + .3 * (T - 13.53)); tvCam.updateMatrixWorld(true);
  gl.setRenderTarget(TV_RT); gl.render(scene, tvCam); gl.readRenderTargetPixels(TV_RT, 0, 0, 512, 296, tvPix); gl.setRenderTarget(null);
  for (let y = 0; y < 296; y++) tvImg.data.set(tvPix.subarray((295 - y) * 2048, (296 - y) * 2048), y * 2048);
  const c = tvC.getContext('2d'); c.putImageData(tvImg, 0, 0);
  c.fillStyle = 'rgba(160,20,30,.92)'; c.fillRect(0, 238, 512, 30); c.fillStyle = '#fff'; c.font = 'bold 18px "DejaVu Sans"'; c.fillText('LIVE', 10, 259);
  c.fillStyle = 'rgba(10,12,20,.9)'; c.fillRect(0, 268, 512, 28); c.fillStyle = '#e8eef8'; c.font = '16px "DejaVu Sans"';
  const tk = 'KAEL RETURNS HOME  \u2022  MEMORIAL FOR THE TAKEN UNVEILED  \u2022  TARTARUS PRISONERS FREED  \u2022  '; const off = (T * 90) % 700; c.fillText(tk + tk, 10 - off, 288);
  c.fillStyle = '#fff'; c.font = 'bold 20px "DejaVu Sans"'; c.fillText('HOME AT LAST', 64, 259);
  tvTex.needsUpdate = true;
  for (const k in SETS) SETS[k].visible = vis[k];
}
const SETS_VIS = () => { const o = {}; for (const k in SETS) o[k] = SETS[k].visible; return o; };
// ---------------------------------------------------------------- s006 (13.53-15.03) "Kael went home.": the café TV; the camera pushes in on the report
SH.c11_s006 = (T, u) => {
  cafeDay(T);
  // Kael on the report: by the memorial, the half badge polished, a small smile (he is filmed inside paintTV)
  const kp = V3(3.2, 13.7, 0), kyaw = Math.atan2(10.6 - kp.y, 2.0 - kp.x); stage(KA, kp.x, kp.y, kyaw);   // he faces the news camera, the memorial behind him
  use(KA, kp.x, kp.y, kyaw, [[0, tkAt(0, { hz: .9, LH: [.06, .23, .72], RH: [.06, -.23, .72] })], [15.0, tkAt(0, { hz: .9, hyw: -.3, LH: [.06, .23, .72], RH: [.06, -.23, .72] }), 'io']]);
  KA.face = 'normal, level, smile'; KA.live = { gaze: [-.3, 0] };
  const push = eio(u / 1.5);
  lookF(V3(lerp(1.9, -1.4, push), lerp(.7, 2.0, push), lerp(1.55, 2.15, push)), lv(V3(-.6, 2.6, 1.5), CSS.tv.position, ss(u / .9)), lerp(30, 46, push));
  return { set: 'cafe', post: () => { paintTV(T); KA.root.visible = false; } };   // (park2 wraps this post to film the officials too)
};
// ---------------------------------------------------------------- s007 (15.03-18.4) the memorial: a slow tilt up the carved names; at the very top his brother's name and Kael's one-finger touch
SH.c11_s007 = (T, u) => {
  KHS.light(T); MEM.userData.glow.intensity = 3 + 2 * ss((u - 1.6) / .8); scene.background = hex('#e8a860'); scene.fog = null; tkLook(new THREE.Color(1.08, .98, .86), [.56, .48, .52], .15);
  const top = MEM.userData.top, tTouch = wt('top', 15.5) - .05, kp = V3(top.x + .36, top.y - .42, 0), yaw = Math.atan2(top.y - kp.y, top.x - kp.x);
  stage(KA, kp.x, kp.y, yaw);
  const stand = tkAt(0, { hz: .9, LH: [.06, .23, .72], RH: [.06, -.23, .72], hp: -.25 });
  const reach = k => tkAt(0, { hz: .9, hp: -.35, lean: -.05, RH: [.06, -.23, .72], wL: wHand(KA, top.clone().add(V3(.04, -.05 * (1 - k), -.05))), cL: .6, ixL: 1 });   // the left hand: the near side to the name
  use(KA, kp.x, kp.y, yaw, [[0, stand], [tTouch - .7, stand], [tTouch - .05, reach(0), 'io'], [tTouch + .15, reach(1), 'out'], [18.4, reach(1)]]);
  KA.face = 'normal, sad, smile'; KA.live = { gaze: [0, .9], blink: T > tTouch + .6 && T < tTouch + .8 ? 1 : 0 };
  // tilt: from the names low on the stone, up past Kael's shoulder to the top name and the finger
  const tl = eio(u / 2.6), whip = ss((u - 3.15) / .22);
  lookF(V3(top.x - 1.7, top.y - 2.3, lerp(.9, 2.3, tl)), V3(top.x - .05, top.y, lerp(.9, top.z - .1, tl) - 1.6 * whip), lerp(34, 38, tl));   // from the open left side (the columns stand at x +-4.6)
  return { set: 'home', collision: { allowCollisionPairs: [['KA.handL', '*.*']] }, speed: whip,
    after: () => { if (whip > 0) smear(0, 90 * PX * whip, 8); } };
};
// ---------------------------------------------------------------- s028 (58.45-59.95) "Because you want to.": the empty billboard frame against the sunset, birds along its edge
const SUNSET = new THREE.Mesh(new THREE.PlaneGeometry(220, 110), new THREE.MeshBasicMaterial({ map: texCanvas(1024, 512, (c, w2, h2) => { const gr = c.createLinearGradient(0, 0, 0, h2); gr.addColorStop(0, '#2a3a6a'); gr.addColorStop(.45, '#e87a4a'); gr.addColorStop(.7, '#ffd08a'); gr.addColorStop(1, '#ff9a5a'); c.fillStyle = gr; c.fillRect(0, 0, w2, h2);
  const sg = c.createRadialGradient(w2 * .58, h2 * .66, 10, w2 * .58, h2 * .66, 180); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(.25, 'rgba(255,230,160,.8)'); sg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = sg; c.fillRect(0, 0, w2, h2); }), toneMapped: false, fog: false }));
SUNSET.position.set(0, 62, 30); SUNSET.rotation.x = Math.PI / 2; SUNSET.renderOrder = -1; SKL.root.add(SUNSET);
const FRAME = new THREE.Group(); SKL.root.add(FRAME); FRAME.position.set(4, 16, 26 + 2.9);   // the empty billboard frame stands on the tower roof (z 26)
{ const st = cel417('#1a1a22', '#050508', null, .3); for (const [sx, sz, x, z] of [[8.4, .25, 0, 2.35], [8.4, .25, 0, -2.35], [.25, 4.9, -4.1, 0], [.25, 4.9, 4.1, 0], [.12, 4.6, -1.4, 0], [.12, 4.6, 1.4, 0], [8, .1, 0, 0], [.2, 3.0, -3.0, -3.8], [.2, 3.0, 3.0, -3.8]]) { const b = M(new THREE.BoxGeometry(sx, .25, sz), st, .01); b.position.set(x, 0, z); FRAME.add(b); }
  FRAME.userData.birds = []; const R = rng(1801); for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6).scale(1.3, .8, 1), new THREE.MeshBasicMaterial({ color: 0x0c0c10 })); b.position.set(-3.6 + i * .85 + R() * .3, -.1, 2.62); FRAME.add(b); FRAME.userData.birds.push(b);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), b.material); hd.position.set(.12 * (R() < .5 ? 1 : -1), 0, .16); b.add(hd); } }
SH.c11_s028 = (T, u) => {
  SKS.light(T); SKS.rain.visible = false; SKS.board('dark'); scene.background = hex('#ffb070'); scene.fog = null; tkLook(new THREE.Color(1.1, .9, .78), [.4, .36, .46], .2);
  FRAME.userData.birds.forEach((b, i) => { b.rotation.z = .3 * Math.sin(T * 1.5 + i * 2); b.position.z = 2.62 + (Math.sin(T * 9 + i * 3) > .96 ? .05 : 0); });
  const cr = eio(u / 1.3), crash = ss((u - 1.3) / .2);
  lookF(V3(-3 + 2 * cr, -8, lerp(14, 20, cr) - 10 * crash), V3(4, 16, lerp(24, 29, cr) - 14 * crash), lerp(34, 40, cr) + 20 * crash);
  return { set: 'skyline', speed: crash, after: () => { if (crash > 0) smear(0, 120 * PX * crash, 8); } };
};
