// mess_hall (tartarus, BIBLE §4; c04_s006-s014, c07_s002). Built once.
// Clutter list: worn deck plates with scuffs and drain grates; rows of long steel tables bolted to the floor with steel benches (scratched tops, tally
// scratches, dented edges); the food hatch in the back wall (a lit opening with a counter, stacked trays, a pot of grey paste with a ladle, steam,
// the amber spill on the floor); the heavyweights' table (bigger, cracked top); a queue rail along the left wall; fluorescent tube rows on the ceiling
// (one flickers); a menu board "NUTRIENT A / B" and a clock; pipes, vents, cable trays; posters ("CHEW SLOWLY · GRAVITY IS YOUR FRIEND"); a camera dome;
// bins with trays; floor stencils "2G". Live: hatch steam, a flickering tube, paste bubbling.
// Plan in metres (Z up): the hall runs along X (hatch wall at x = 10, entry at x = -10), width y -7..7, ceiling 4.4. Tables along X at y = -4.6, -1.6, 1.6
//   (length 6, x -6..0 and x 2..8), the heavyweights' table at y 4.8 (x 1..7), the queue rail at y -6.4. Kirito's seat: table y -1.6, bench y -2.15, x 3.
// API: const MH = messHall(); MH.light(t, o); MH.table(i) world info; MH.tableTop (z 0.78); MH.benchZ (0.46); MH.grunt (heavy table group); MH.wallPanel (dentable).

function messHall() {
  const R = rng(6417), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const LX = 22, LY = 14, HH = 4.4;
  const deckT = tkPlate('#6b717b', 601, { chips: 140, rivets: [[.04, .04], [.96, .04], [.04, .96], [.96, .96]] }); deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(11, 7);
  const deck = cel417('#8a8f86', '#2a2c27', '#585c54', 0, deckT);
  const wallT = tkPlate('#80867a', 602, { chips: 90, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(10, 2);
  const wall = cel417('#a2a593', '#3c3e35', '#6a6d60', 0, wallT), steel = cel417('#9aa0a6', '#2b2e33', '#62676e', .5, tkPlate('#8a9097', 603, { chips: 80 })), dark = cel417('#3a3e45', '#0a0b0d', '#1f2226', .3);
  const tableM = cel417('#b4b9bd', '#3b3f45', '#7a7f85', .6, tkPlate('#a0a6ab', 604, { chips: 60 }));
  // floor + walls + ceiling (the near wall -Y is open for cameras; it exists as a low strip for reverse angles)
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), deck)); S.floor.receiveShadow = true;
  const mkWall = (w2, h2, pos, rot) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), wall)); m.position.set(...pos); m.rotation.set(...rot); m.receiveShadow = true; return m; };
  mkWall(LY, HH, [LX / 2, 0, HH / 2], [Math.PI / 2, -Math.PI / 2, 0]);   // hatch wall (+X)
  mkWall(LY, HH, [-LX / 2, 0, HH / 2], [Math.PI / 2, Math.PI / 2, 0]);   // entry wall (-X)
  S.backWall = mkWall(LX, HH, [0, LY / 2, HH / 2], [Math.PI / 2, 0, 0]);   // +Y
  S.nearWall = mkWall(LX, HH, [0, -LY / 2, HH / 2], [Math.PI / 2, Math.PI, 0]);   // -Y (hide for wide shots from that side)
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), dark)); ceil.position.z = HH; ceil.rotation.x = Math.PI;
  for (let x = -LX / 2 + 1; x < LX / 2; x += 2.75) { const rib = add(M(new THREE.BoxGeometry(.25, LY, .3), steel, .004)); rib.position.set(x, 0, HH - .15); }
  // wainscot band and a dirty kick strip on every wall
  for (const [x, y, w2, rz] of [[0, LY / 2 - .02, LX, 0], [0, -LY / 2 + .02, LX, Math.PI], [-LX / 2 + .02, 0, LY, Math.PI / 2]]) { const b = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, 1.1), cel417('#6e7468', '#24261f', null, 0))); b.position.set(x, y, .55); b.rotation.set(Math.PI / 2, rz, 0); }
  // ---------------------------------------------------------------- fluorescent tubes (rows along X), one flickers
  S.tubes = [];
  for (const y of [-4.6, -1.6, 1.6, 4.8]) for (let x = -8; x <= 8; x += 4) { const g2 = new THREE.Group(); add(g2); g2.position.set(x, y, HH - .45);
    const hous = add(M(new THREE.BoxGeometry(1.6, .22, .08), steel, .004), g2); const tube = add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.5, 8).rotateZ(Math.PI / 2), flatM('#f4fff0', 1.8)), g2); tube.position.z = -.06; tube.layers.enable(2);
    for (const sx of [-.6, .6]) { const ch = add(new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .4, 4).rotateX(Math.PI / 2), dark), g2); ch.position.set(sx, 0, .22); }
    S.tubes.push({ tube, x, y }); }
  // ---------------------------------------------------------------- tables and benches (bolted, scratched) + trays on them
  const scratchT = texCanvas(512, 128, (c, w, h) => { const r = rng(605); c.fillStyle = '#d8dce0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,40,45,.5)'; for (let i = 0; i < 60; i++) { c.lineWidth = .6 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 60, y + (r() - .5) * 10); c.stroke(); }
    c.strokeStyle = 'rgba(30,30,35,.7)'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { const x0 = 40 + k * 90 + r() * 30, y0 = 40 + r() * 40; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(x0 + j * 6, y0); c.lineTo(x0 + j * 6, y0 + 18); c.stroke(); } c.beginPath(); c.moveTo(x0 - 4, y0 + 15); c.lineTo(x0 + 24, y0 + 3); c.stroke(); } });   // tally scratches
  const topM = cel417('#c4c9cd', '#40444a', '#868b91', .6, scratchT);
  const trayM = cel417('#9aa2aa', '#363b42', '#666c74', .7), paste = cel417('#a7a596', '#4c4a40', null, 0);
  S.tableTop = .78; S.benchZ = .46; S.tables = [];
  const mkTable = (x, y, L, big = 0) => { const g2 = new THREE.Group(); add(g2); g2.position.set(x, y, 0);
    const tw = big ? 1.4 : 1.0, tz = big ? .86 : .78;
    const top = add(M(new THREE.BoxGeometry(L, tw, .07).translate(0, 0, tz), topM, .006), g2); top.material = topM;
    for (const sx of [-L / 2 + .4, L / 2 - .4]) { const leg = add(M(new THREE.BoxGeometry(.12, tw * .6, tz).translate(0, 0, tz / 2), steel, .004), g2); leg.position.x = sx; const foot = add(M(new THREE.BoxGeometry(.3, tw * .7, .04), steel, .003), g2); foot.position.set(sx, 0, .02); }
    for (const sd of [-1, 1]) { const b = add(M(new THREE.BoxGeometry(L, .32, .06).translate(0, 0, big ? .5 : S.benchZ - .03), tableM, .005), g2); b.position.y = sd * (tw / 2 + .32);
      for (const sx of [-L / 2 + .5, L / 2 - .5]) { const bl = add(M(new THREE.BoxGeometry(.08, .2, big ? .5 : .43).translate(0, 0, (big ? .5 : .43) / 2), steel, .003), g2); bl.position.set(sx, sd * (tw / 2 + .32), 0); } }
    S.tables.push({ g: g2, x, y, L, tw, tz, top }); return g2; };
  for (const [x, y] of [[-3, -4.6], [5, -4.6], [-3, -1.6], [5, -1.6], [-3, 1.6], [5, 1.6]]) mkTable(x, y, 6);
  S.grunt = mkTable(4, 4.8, 6, 1); S.gruntTable = S.tables[S.tables.length - 1];
  S.trays = [];
  const mkTray = (p, rot = 0, full = 1) => { const g2 = new THREE.Group(); add(g2); g2.position.copy(p); g2.rotation.z = rot;
    const t2 = add(M(new THREE.BoxGeometry(.46, .32, .025), trayM, .004), g2); t2.position.z = .0125;
    for (const [sx, sy, r2] of [[-.1, 0, .09], [.11, .07, .06], [.11, -.07, .05]]) { const well = add(new THREE.Mesh(new THREE.CylinderGeometry(r2, r2 * .9, .02, 14).rotateX(Math.PI / 2), dark), g2); well.position.set(sx, sy, .026);
      if (full) { const blob = add(M(new THREE.SphereGeometry(r2 * .85, 12, 8).scale(1, 1, .35), paste, .003), g2); blob.position.set(sx, sy, .034); } }
    const sp = add(M(new THREE.BoxGeometry(.16, .02, .01), steel, .002), g2); sp.position.set(.02, -.13, .03);
    S.trays.push(g2); return g2; };
  S.mkTray = mkTray;
  for (const tb of S.tables) { const n = Math.floor(tb.L / .9); for (let i = 0; i < n; i++) if (R() < .55) mkTray(V3(tb.x - tb.L / 2 + .5 + i * .9, tb.y + (R() < .5 ? -1 : 1) * tb.tw * .25, tb.tz + .035), (R() - .5) * .3, R() < .7 ? 1 : 0); }
  // ---------------------------------------------------------------- the food hatch (+X wall): lit opening, counter, stacked trays, pot, steam, amber spill
  const hatch = new THREE.Group(); add(hatch); hatch.position.set(LX / 2, -1.5, 0); S.hatch = hatch;
  const hole = add(new THREE.Mesh(new THREE.PlaneGeometry(4, 1.3), new THREE.MeshBasicMaterial({ color: hex('#ffb35a').multiplyScalar(1.25), toneMapped: false })), hatch); hole.position.set(-.02, 0, 1.75); hole.rotation.set(Math.PI / 2, -Math.PI / 2, 0); hole.layers.enable(2);
  const ctr = add(M(new THREE.BoxGeometry(.7, 4.4, .08).translate(0, 0, 1.08), steel, .006), hatch); ctr.position.x = -.35;
  const hframe = add(M(new THREE.BoxGeometry(.2, 4.4, .2), steel, .006), hatch); hframe.position.set(-.1, 0, 2.45);
  for (let i = 0; i < 8; i++) { const tr = add(M(new THREE.BoxGeometry(.32, .46, .025), trayM, .003), hatch); tr.position.set(-.35, 1.6, 1.14 + i * .028); }
  const pot = add(M(new THREE.CylinderGeometry(.28, .25, .36, 18).rotateX(Math.PI / 2), steel, .006), hatch); pot.position.set(-.3, -1.2, 1.3);
  const ladle = add(M(new THREE.CylinderGeometry(.01, .01, .6, 6).rotateX(Math.PI / 2), steel, .003), hatch); ladle.position.set(-.3, -1.1, 1.55); ladle.rotation.y = .4;
  S.hatchLight = add(new THREE.PointLight(hex('#ffae55'), 9, 9, 1.4), hatch); S.hatchLight.position.set(-1.2, 0, 1.9);
  // menu board and clock over the hatch, posters along the back wall
  const menuT = texCanvas(512, 256, (c, w, h) => { c.fillStyle = '#1b2018'; c.fillRect(0, 0, w, h); c.font = '700 40px "DejaVu Sans Mono", monospace'; c.fillStyle = '#e8e4c8'; c.fillText('TODAY', 30, 56); c.font = '700 32px "DejaVu Sans Mono", monospace'; c.fillText('NUTRIENT A ...... 1', 30, 120); c.fillText('NUTRIENT B ...... 1', 30, 170); c.fillStyle = '#ff5a40'; c.fillText('SECONDS: NONE', 30, 225); });
  const menu = add(new THREE.Mesh(new THREE.PlaneGeometry(2, 1), cel417('#ffffff', '#5a5a5a', null, 0, menuT)), hatch); menu.position.set(-.03, 0, 3.2); menu.rotation.set(Math.PI / 2, -Math.PI / 2, 0);
  const posterT = (txt, seed) => texCanvas(256, 360, (c, w, h) => { const r = rng(seed); c.fillStyle = '#d8d2bd'; c.fillRect(0, 0, w, h); c.fillStyle = '#b8343a'; c.fillRect(0, 0, w, 70); c.font = '900 30px "DejaVu Sans", sans-serif'; c.fillStyle = '#fff'; c.fillText(txt[0], 16, 48);
    c.fillStyle = '#2a2a2a'; c.font = '700 26px "DejaVu Sans", sans-serif'; txt.slice(1).forEach((s, i) => c.fillText(s, 16, 120 + i * 36)); c.beginPath(); c.arc(w / 2, 280, 44, 0, 7); c.fill();
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .4})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } c.fillRect(w - 40, 0, 40, 30); });
  [['NOTICE', 'CHEW SLOWLY.', 'GRAVITY IS', 'YOUR FRIEND.'], ['RULE 7', 'NO TRADING', 'OF RATIONS.'], ['WORK = FOOD', 'REPORT TO', 'THE RINGS.']].forEach((t, i) => {
    const p = add(new THREE.Mesh(new THREE.PlaneGeometry(.7, 1), new THREE.MeshBasicMaterial({ map: posterT(t, 610 + i), transparent: true })), root); p.position.set(-6 + i * 5.2, LY / 2 - .03, 2.1); p.rotation.set(Math.PI / 2, 0, 0); });
  // queue rail along the -Y wall, bins, a camera dome, pipes, vents, floor stencils
  for (let x = -8; x < 8; x += 2) { const post = add(M(new THREE.CylinderGeometry(.03, .03, 1, 6).rotateX(Math.PI / 2).translate(0, 0, .5), steel, .003)); post.position.set(x, -6.4, 0); }
  const qrail = add(M(new THREE.CylinderGeometry(.025, .025, 16, 6).rotateZ(Math.PI / 2), steel, .003)); qrail.position.set(0, -6.4, 1.0);
  for (const [x, y] of [[-9.3, 6.2], [9.2, 6.2]]) { const bin = add(M(new THREE.CylinderGeometry(.3, .26, .8, 14).rotateX(Math.PI / 2).translate(0, 0, .4), cel417('#5a6a5a', '#1c241c', null, .3), .006)); bin.position.set(x, y, 0); }
  const dome = add(new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), cel417('#1a1c20', '#050506', null, 1))); dome.position.set(0, 0, HH - .3);
  for (const z of [3.5, 3.75]) { const p = add(M(new THREE.CylinderGeometry(.09, .09, LX, 10).rotateZ(Math.PI / 2), cel417('#7a7058', '#2a2418', null, .4), .006)); p.position.set(0, LY / 2 - .25, z); }
  for (const x of [-7, -1, 6]) { const v = add(M(new THREE.BoxGeometry(.9, .05, .5), dark, .004)); v.position.set(x, LY / 2 - .05, 3.0); }
  const st2 = texCanvas(256, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '900 100px "DejaVu Sans Mono", monospace'; c.fillStyle = 'rgba(232,206,72,.8)'; c.fillText('2G', 40, 100); const r = rng(9); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } });
  for (const [x, y] of [[-8.5, -5.6], [8.6, 3.2]]) { const s = add(new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshBasicMaterial({ map: st2, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))); s.position.set(x, y, .004); }
  // the wall the four-arm throws Kirito into (s013): a riveted panel on the -X wall that dents (S.dent(u))
  const wp = add(M(new THREE.BoxGeometry(.08, 1.6, 1.8), steel, .006)); wp.position.set(-LX / 2 + .05, -3.2, 1.3); S.wallPanel = wp;
  const dentT = texCanvas(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const g2 = c.createRadialGradient(128, 128, 10, 128, 128, 120); g2.addColorStop(0, 'rgba(10,10,12,.75)'); g2.addColorStop(.6, 'rgba(10,10,12,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(240,240,245,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(128, 128, 70, -2.2, -.6); c.stroke(); c.strokeStyle = 'rgba(10,10,12,.9)'; c.lineWidth = 4; for (let k = 0; k < 7; k++) { const a = k / 7 * 7; c.beginPath(); c.moveTo(128 + Math.cos(a) * 30, 128 + Math.sin(a) * 30); c.lineTo(128 + Math.cos(a + .2) * 95, 128 + Math.sin(a + .2) * 95); c.stroke(); } });
  S.dentDecal = add(new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: dentT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }))); S.dentDecal.position.set(-LX / 2 + .1, -3.2, 1.3); S.dentDecal.rotation.set(Math.PI / 2, Math.PI / 2, 0); S.dentDecal.visible = false;
  // ---------------------------------------------------------------- lights: flat sickly fluorescent (green-white) + the amber hatch spill
  S.hemi = add(new THREE.HemisphereLight(0xeef7e4, 0x5a5c4e, .75));
  S.key = add(new THREE.DirectionalLight(0xf2fbe8, 1.6)); S.key.position.set(-2, -3, 12); S.key.target.position.set(1, 0, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -12, right: 12, top: 9, bottom: -9, near: 1, far: 30 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0005;
  S.light = (t, o = {}) => {
    scene.background = hex('#2a2c26'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#8e9482'), .02); scene.fog.color.set('#8e9482'); scene.fog.density = o.fog ?? .018;
    const fl = (Math.sin(t * 31) > .7 && Math.sin(t * 3.1) > 0) ? .25 : 1; S.tubes.forEach((T2, i) => T2.tube.material.color.set('#f4fff0').multiplyScalar(i === 7 ? 1.8 * fl : 1.8));
    S.hatchLight.intensity = o.hatch ?? 9;
    tkLook(o.base || '#f2f8e8', o.shade || [.5, .55, .62], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  S.LX = LX; S.LY = LY; S.HH = HH;
  return S;
}
