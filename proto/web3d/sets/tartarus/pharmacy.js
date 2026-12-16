// sets/tartarus/pharmacy.js: pharmacy (tartarus c02 s011-s014; warm "day_free" version in c10_s063).
// Clutter list: a counter behind a glass partition (scratched, a voice grille and a coin tray slot), a register with a
// "COMPANY POLICY" sticker, a card reader, a receipt spike; behind it shelves to the ceiling of white boxes stamped with the
// Helix logo, a ladder, drawers with labels; a price board "FULL PACK · 89.00"; rope queue posts and floor arrows; a wall clock
// above the glass entrance door (bell, push bar, opening hours sticker); outside the door a grey street with the line; cold
// white panel lights, one warm desk lamp at the till. Live: the clock's second hand (one tick), the door bell, breath outside.
// Plan (m): counter along x at y = 2.0 (customer side y < 2), glass at y = 1.98, staff side y 2..4; entrance door in the
// front wall y = 0 at x 1.2..2.1 (clock above it); shelves on the back wall y = 4.
function pharmacySet() {
  return SK.build('pharmacy', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(61);
    const wall = mat(rep(T.plaster('#e4ece8', 62), 2, 1), '#7a8a84');
    B(6, 6, .05, mat(rep(T.tiles('#e2e6e2', '#9aa29e', 8, 63), 6, 6), '#7a827e', { rim: .1 }), [0, 2, -.025]); B(6, 6, .05, mat(rep(T.plaster('#eef2f2', 64), 2, 2), '#8a9092'), [0, 2, 2.9]);
    B(.1, 6, 2.9, wall, [-3, 2, 1.45]); B(.1, 6, 2.9, wall, [3, 2, 1.45]); B(6, .1, 2.9, wall, [0, 4.6, 1.45]);
    B(4.2, .12, 2.9, wall, [-.9 - 1.2, 0, 1.45]); B(.9, .12, 2.9, wall, [2.55, 0, 1.45]); B(.9, .12, .8, wall, [1.65, 0, 2.5]);    // front wall with the door gap x 1.2..2.1
    // panel lights + cold fill
    for (const [x, y] of [[-1.5, 1], [1.5, 1], [-1.5, 3.2], [1.5, 3.2]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1, .5, .03), SK.glowM('#f2f8ff', 1.25)); p.position.set(x, y, 2.86); p.layers.enable(2); scene.add(p); }
    scene.add(new THREE.HemisphereLight(0xeef6ff, 0x8a9088, .9));
    const kl = new THREE.DirectionalLight(0xeef4ff, .9); kl.position.set(1, -2, 4); kl.castShadow = true; kl.shadow.mapSize.set(2048, 2048); Object.assign(kl.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(kl);
    // counter + glass partition
    const ctr = mat(rep(T.wood('#c8c8c4', 65, 2), 2, 1), '#6a6e70');
    B(5, .6, 1.0, ctr, [0, 2.3, .5]); B(5.1, .7, .05, col('#e8eaee', '#9aa0a8', null, .3), [0, 2.3, 1.02]);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshBasicMaterial({ color: 0xd8ecf4, transparent: true, opacity: .16, depthWrite: false })); glass.position.set(0, 1.98, 1.75); glass.rotation.x = Math.PI / 2; scene.add(glass); root.userData.glass = glass;
    const scratch = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 40; i++) { c.lineWidth = r() * 1.5; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 80, y + (r() - .5) * 20); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(r() * w, r() * h, 10 + r() * 20, 0, 7); c.fill(); } });
    const gs = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), new THREE.MeshBasicMaterial({ map: scratch, transparent: true, depthWrite: false })); gs.position.set(0, 1.975, 1.75); gs.rotation.x = Math.PI / 2; scene.add(gs);
    for (const x of [-2.5, -.8, .8, 2.5]) B(.05, .05, 1.4, col('#b8bcc4', '#4a4e56', null, .6), [x, 1.98, 1.75], .003);
    B(.4, .04, .12, col('#9aa0a8', '#3a3e44', null, .7), [0, 1.98, 1.1], .003);   // coin slot
    const grille = new THREE.Mesh(new THREE.CircleGeometry(.07, 20), col('#7a8088', '#2a2e34', null, .7)); grille.position.set(0, 1.97, 1.6); grille.rotation.x = Math.PI / 2; scene.add(grille);
    // register with the sticker, card reader, receipt spike, the lamp
    const reg = new THREE.Group(); reg.position.set(-.35, 2.35, 1.05); scene.add(reg); root.userData.register = reg;
    const rb = new THREE.Mesh(new RoundedBoxGeometry(.4, .35, .14, 3, .02), col('#3a3e48', '#121418', null, .5)); rb.position.z = .07; reg.add(rb); rb.add(new THREE.Mesh(rb.geometry, inkMat(.004)));
    const rs = new THREE.Mesh(new RoundedBoxGeometry(.3, .04, .2, 3, .01), col('#2a2e36', '#0a0c10')); rs.position.set(0, .1, .26); rs.rotation.x = -.4; reg.add(rs);
    const regScr = texCanvas(256, 160, (c, w, h) => { c.fillStyle = '#0a1a14'; c.fillRect(0, 0, w, h); c.fillStyle = '#5af0a0'; c.font = 'bold 26px monospace'; c.fillText('TOTAL', 12, 40); c.font = 'bold 44px monospace'; c.fillText('89.00', 12, 100); c.font = '16px monospace'; c.fillText('ITEM: FULL PACK x1', 12, 140); });
    const rsS = new THREE.Mesh(new THREE.PlaneGeometry(.26, .16), new THREE.MeshBasicMaterial({ map: regScr, toneMapped: false })); rsS.position.set(0, .078, .27); rsS.rotation.x = -.4 + Math.PI / 2; rsS.rotation.order = 'XYZ'; rsS.rotation.set(Math.PI / 2 - .4, Math.PI, 0); reg.add(rsS);
    const stk = texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#f8e04a'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('COMPANY', w / 2, 40); c.fillText('POLICY', w / 2, 80); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8); });
    const st = new THREE.Mesh(new THREE.PlaneGeometry(.16, .06), cel417('#ffffff', '#9a9a7a', null, 0, stk)); st.position.set(0, -.177, .08); st.rotation.x = Math.PI / 2; st.rotation.y = Math.PI; st.rotation.set(Math.PI / 2, 0, Math.PI); reg.add(st); root.userData.policySticker = st;
    const lamp = new THREE.PointLight(0xffd49a, 2.4, 2.2, 1.6); lamp.position.set(.4, 2.4, 1.6); scene.add(lamp);
    const lampHead = new THREE.Mesh(new THREE.ConeGeometry(.08, .12, 16, 1, true).rotateX(Math.PI), col('#3a6a5a', '#123020', null, .6)); lampHead.position.set(.45, 2.5, 1.5); scene.add(lampHead);
    // shelves of white Helix boxes up to the ceiling
    const boxT = texCanvas(128, 96, (c, w, h) => { c.fillStyle = '#f6f8fa'; c.fillRect(0, 0, w, h); helixLogo417(c, 30, 46, 16, '#2a3a5a'); c.fillStyle = '#2a3a5a'; c.font = 'bold 14px sans-serif'; c.fillText('HELIXIN', 54, 40); c.font = '11px sans-serif'; c.fillText('500 mg · 28 tab', 54, 58); c.fillStyle = '#3aa0c8'; c.fillRect(0, h - 12, w, 12); });
    const boxM = cel417('#ffffff', '#8a94a4', null, .2, boxT), shelfM = col('#dfe3e8', '#7a8088', null, .3);
    for (let lv = 0; lv < 6; lv++) { const z = .3 + lv * .42; B(5.6, .4, .03, shelfM, [0, 4.35, z], .003);
      for (let i = 0; i < 26; i++) { if (r() < .06) continue; const m = B(.17, .26, .12, boxM, [-2.7 + i * .21 + (r() - .5) * .02, 4.32, z + .075], .003); m.rotation.z = (r() - .5) * .08; } }
    for (const x of [-2.8, 2.8]) B(.04, .45, 2.8, shelfM, [x, 4.35, 1.4], .003);
    const lad = col('#c8ccd4', '#5a5e66', null, .6); B(.04, .04, 2.4, lad, [2.2, 3.9, 1.2], .002); B(.04, .04, 2.4, lad, [2.55, 3.9, 1.2], .002); for (let i = 0; i < 6; i++) B(.35, .03, .03, lad, [2.37, 3.9, .3 + i * .38], .002);
    // price board above the counter
    const pb = texCanvas(512, 200, (c, w, h) => { c.fillStyle = '#1b2236'; c.fillRect(0, 0, w, h); helixLogo417(c, 60, 100, 34, '#d8dee8'); c.fillStyle = '#e8ecf4'; c.font = 'bold 40px sans-serif'; c.fillText('HELIXIN', 120, 72); c.font = '28px sans-serif'; c.fillText('FULL PACK · 89.00', 120, 120); c.fillStyle = '#f0c040'; c.font = 'bold 22px sans-serif'; c.fillText('NO SPLIT PACKS', 120, 166); });
    root.userData.priceBoard = sign(1.3, .5, pb, V3(1.2, 2.62, 2.35), V3(0, -1, 0));
    // queue posts, floor arrows
    for (const x of [-1.6, -.4, .8]) { B(.06, .06, .9, col('#c8ccd4', '#4a4e56', null, .8), [x, .9, .45], .003); B(.25, .25, .03, col('#3a3e44', '#101216'), [x, .9, .015], .003); }
    const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-1.6, .9, .85), V3(-1, .9, .72), V3(-.4, .9, .85), V3(.2, .9, .72), V3(.8, .9, .85)]), 40, .015, 6), col('#c8302e', '#5a0e0e', null, .5)); scene.add(rope);
    const arrow = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#f0c040'; c.beginPath(); c.moveTo(64, 10); c.lineTo(110, 64); c.lineTo(80, 64); c.lineTo(80, 118); c.lineTo(48, 118); c.lineTo(48, 64); c.lineTo(18, 64); c.fill(); });
    for (let i = 0; i < 3; i++) { const a = new THREE.Mesh(new THREE.PlaneGeometry(.35, .35), new THREE.MeshBasicMaterial({ map: arrow, transparent: true, opacity: .8 })); a.position.set(-1.0 + i * .6, 1.4, .004); scene.add(a); }
    // the entrance door, the wall clock above it, the street outside (grey, the line)
    const dg = new THREE.Group(); dg.position.set(1.2, .0, 0); scene.add(dg); root.userData.door = dg;
    const frame = col('#b8bcc4', '#4a4e56', null, .7);
    for (const [x, z, w, h] of [[.02, 1.05, .05, 2.1], [.88, 1.05, .05, 2.1], [.45, 2.08, .9, .05], [.45, .03, .9, .06], [.45, 1.0, .86, .06]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .05, h), frame); m.position.set(x, 0, z); dg.add(m); }
    const dgl = new THREE.Mesh(new THREE.PlaneGeometry(.84, 2.0), new THREE.MeshBasicMaterial({ color: 0xd8ecf4, transparent: true, opacity: .14, depthWrite: false })); dgl.position.set(.45, 0, 1.05); dgl.rotation.x = Math.PI / 2; dg.add(dgl);
    const hours = texCanvas(128, 128, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b2236'; c.font = 'bold 16px sans-serif'; c.fillText('OPEN', 10, 24); c.font = '13px sans-serif'; ['MON-FRI 8-20', 'SAT 9-14', 'SUN CLOSED', 'LIMIT 1 PACK'].forEach((L, i) => c.fillText(L, 10, 50 + i * 20)); });
    const hs = new THREE.Mesh(new THREE.PlaneGeometry(.16, .16), new THREE.MeshBasicMaterial({ map: hours })); hs.position.set(.7, .03, 1.4); hs.rotation.x = Math.PI / 2; hs.rotation.set(Math.PI / 2, 0, Math.PI); dg.add(hs);
    root.userData.clockCanvas = document.createElement('canvas'); root.userData.clockCanvas.width = root.userData.clockCanvas.height = 256;
    root.userData.clockTex = new THREE.CanvasTexture(root.userData.clockCanvas); root.userData.clockTex.colorSpace = THREE.SRGBColorSpace;
    const ck = new THREE.Group(); ck.position.set(1.65, .08, 2.45); scene.add(ck); root.userData.clock = ck;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.16, .02, 10, 40), col('#2a2a30', '#0a0a0e', null, .8)); rim.rotation.x = Math.PI / 2; ck.add(rim);
    const cf = new THREE.Mesh(new THREE.CircleGeometry(.16, 40), new THREE.MeshBasicMaterial({ map: root.userData.clockTex })); cf.rotation.x = -Math.PI / 2; cf.rotation.set(Math.PI / 2, 0, Math.PI); cf.position.y = .005; ck.add(cf);
    const outside = texCanvas(512, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#9aa4b0'); g2.addColorStop(1, '#6a7078'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#5a5e66'; c.fillRect(0, h * .72, w, h * .28);
      c.fillStyle = '#4a4e56'; for (let i = 0; i < 5; i++) c.fillRect(i * 110, h * .2, 90, h * .52); c.fillStyle = '#c8ccd0'; for (let i = 0; i < 30; i++) c.fillRect((i * 37) % w, h * .25 + (i * 53) % 150, 12, 16); });
    root.userData.outside = sign(4, 3, outside, V3(1.65, -2.5, 1.4), V3(0, 1, 0), true);
    root.userData.X = 0;
  });
}
function pharmacyClock(Ph, sec, min = 32, hr = 8) {
  const c = Ph.root.userData.clockCanvas.getContext('2d'), w = 256; c.fillStyle = '#f8f8f4'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2);
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i / 60 * Math.PI * 2); c.fillStyle = '#1a1a1a'; c.fillRect(-1.5, -118, 3, i % 5 ? 8 : 18); c.restore(); }
  const hand = (a, L, wd, col2) => { c.save(); c.rotate(a); c.fillStyle = col2; c.fillRect(-wd / 2, -L, wd, L + 14); c.restore(); };
  hand((hr + min / 60) / 12 * Math.PI * 2, 60, 8, '#1a1a1a'); hand(min / 60 * Math.PI * 2, 90, 6, '#1a1a1a'); hand(sec / 60 * Math.PI * 2, 104, 2.5, '#c8201a');
  c.fillStyle = '#c8201a'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.setTransform(1, 0, 0, 1, 0, 0); Ph.root.userData.clockTex.needsUpdate = true;
}
