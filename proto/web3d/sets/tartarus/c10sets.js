// sets/tartarus/c10sets.js: the Part 10 Earth sets (BIBLE §4) on sets/tartarus/kit.js: elena_apartment, coffee_shop, city_skyline, kael_homeworld.
// Every set is one SK.build root with its own lights; Z up, metres.

// elena_apartment: a cramped flat at night in the rain. Clutter: the wall of missing people's photos tied with red string (S.wall), maps,
// a calendar with five years crossed off, a laptop desk with three monitors of news feeds (S.monitors(draw)), a notepad, a camera bag, a mug,
// a swinging lamp (S.lamp angle; its light ticks between faces), the door with the frame mark "8 FT", a window with rain streaks,
// a sofa with a blanket, boxes of files, a kettle. Plan: room x -3..3, y 0..4.5, ceiling 2.7; the door on the -X wall at y 1 (opens +Y);
// the photo wall on +Y (y 4.45), x -1.5..2.2; the desk against +X wall at y 2.2 (top z .76), monitors facing -X; the lamp hangs at (.2, 2.2, 2.7).
// API: const EA = elenaSet(); EA.light(t, o) (o.swing amplitude); EA.monitors(draw) ; EA.lampPos() world bulb; EA.door (pivot group).
function elenaSet() {
  return SK.build('elena_apartment', root => {
    const { T, mat, col, B, sign, rep, glowM } = SK, r = rng(1201), S = root.userData;
    B(6, 4.5, .05, mat(rep(T.wood('#6a4a34', 1202, 7), 2, 2), '#1a0e08', { rim: .2 }), [0, 2.25, -.025]);
    const wallM = mat(rep(T.paper('#b8b0a0', '#a49c8c', 1203), 2, 1), '#3a342c');
    B(.08, 4.5, 2.7, wallM, [-3, 2.25, 1.35]); B(.08, 4.5, 2.7, wallM, [3, 2.25, 1.35]); B(6, .08, 2.7, wallM, [0, 4.5, 1.35]);
    B(6, 4.5, .06, col('#c8c2b4', '#5a544a'), [0, 2.25, 2.73]);
    // the photo wall: a cork board with photos tied by red string, maps, the calendar
    const wallT = texCanvas(1400, 700, (c, w, h) => { c.fillStyle = '#9a7a54'; c.fillRect(0, 0, w, h); const rr = rng(1204); for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(0,0,0,${rr() * .12})`; c.fillRect(rr() * w, rr() * h, 3, 3); }
      const pins = []; for (let i = 0; i < 34; i++) { const x = 60 + rr() * (w - 160), y = 40 + rr() * (h - 160), pw = 70 + rr() * 30, ph = 90 + rr() * 30; c.save(); c.translate(x, y); c.rotate((rr() - .5) * .2); c.fillStyle = '#f0ece0'; c.fillRect(0, 0, pw, ph); c.fillStyle = ['#5a6a7a', '#7a5a4a', '#4a5a4a', '#6a5a7a'][i % 4]; c.fillRect(6, 6, pw - 12, ph - 30);
        c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(pw / 2, ph * .35, 14, 0, 7); c.fill(); c.fillRect(pw / 2 - 18, ph * .5, 36, ph * .3); c.fillStyle = '#333'; c.font = '12px sans-serif'; c.fillText('MISSING', 8, ph - 10); c.restore(); pins.push([x + pw / 2, y + 4]); }
      for (const m of [[1000, 60, 300, 200], [80, 450, 260, 180]]) { c.fillStyle = '#d8d0b0'; c.fillRect(...m); c.strokeStyle = '#6a8aa0'; c.lineWidth = 3; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(m[0] + rr() * m[2], m[1] + rr() * m[3]); c.lineTo(m[0] + rr() * m[2], m[1] + rr() * m[3]); c.stroke(); } }
      c.strokeStyle = '#c81e1e'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = pins[(rr() * pins.length) | 0], b = pins[(rr() * pins.length) | 0]; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 30, ...b); c.stroke(); }
      for (const p of pins) { c.fillStyle = '#e02020'; c.beginPath(); c.arc(p[0], p[1], 5, 0, 7); c.fill(); }
      c.fillStyle = '#f4f0e4'; c.fillRect(w - 330, h - 230, 280, 200); c.fillStyle = '#222'; c.font = 'bold 22px sans-serif'; c.fillText('5 YEARS', w - 300, h - 200); c.strokeStyle = '#c81e1e'; c.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = w - 315 + (i % 10) * 26, y = h - 180 + ((i / 10) | 0) * 24; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 18, y + 16); c.moveTo(x + 18, y); c.lineTo(x, y + 16); c.stroke(); } });
    S.wall = sign(3.8, 1.9, wallT, V3(.35, 4.44, 1.5), V3(0, -1, 0));
    // the desk, three monitors (canvas), the laptop, notepad, camera bag, mug
    B(.8, 1.9, .05, mat(rep(T.wood('#4a3424', 1205, 3), 1, 1), '#140a04'), [2.55, 2.2, .76]); for (const y of [1.35, 3.05]) B(.05, .05, .76, col('#2a2a2e', '#0a0a0a'), [2.25, y, .38]);
    S.mcv = document.createElement('canvas'); S.mcv.width = 1200; S.mcv.height = 300; S.mtex = new THREE.CanvasTexture(S.mcv); S.mtex.colorSpace = THREE.SRGBColorSpace;
    S.mon = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.62, .38), new THREE.MeshBasicMaterial({ map: S.mtex, toneMapped: false })); const tex = m.material.map.clone(); tex.needsUpdate = true; m.material.map = S.mtex; m.geometry.attributes.uv.array.set([i / 3, 1, (i + 1) / 3, 1, i / 3, 0, (i + 1) / 3, 0]); m.geometry.attributes.uv.needsUpdate = true;
      m.position.set(2.72, 1.55 + i * .66, 1.18); m.rotation.set(Math.PI / 2, -Math.PI / 2, 0); m.layers.enable(2); scene.add(m); S.mon.push(m); B(.04, .66, .42, col('#111', '#000'), [2.75, 1.55 + i * .66, 1.18]); }
    S.monitors = draw => { const c = S.mcv.getContext('2d'); draw(c, S.mcv.width, S.mcv.height); S.mtex.needsUpdate = true; };
    S.monitors(c => { c.fillStyle = '#0a1424'; c.fillRect(0, 0, 1200, 300); });
    const lap = B(.35, .5, .02, col('#3a3c44', '#0a0a0c', null, .6), [2.45, 2.2, .79]); const lapS = new THREE.Mesh(new THREE.PlaneGeometry(.48, .3), glowM('#9ac0ff', .9)); lapS.position.set(2.62, 2.2, .95); lapS.rotation.set(Math.PI / 2, -Math.PI / 2 - .3, 0); lapS.layers.enable(2); scene.add(lapS);
    B(.2, .28, .01, col('#f4eed8', '#8a8470'), [2.35, 2.7, .79]);
    const bag = new THREE.Mesh(new RoundedBoxGeometry(.35, .22, .25, 3, .05), col('#3a3028', '#120c08', null, .4)); bag.position.set(1.9, 3.7, .125); scene.add(bag);
    S.mug = new THREE.Mesh(new THREE.CylinderGeometry(.045, .04, .1, 14).rotateX(Math.PI / 2).translate(0, 0, .05), col('#e8e4dc', '#7a7470', null, .4)); S.mug.position.set(2.4, 1.7, .785); scene.add(S.mug);
    // sofa, boxes of files, the window with rain, the kettle
    const sofa = new THREE.Group(); sofa.position.set(-1.6, 3.6, 0); scene.add(sofa); const sofM = col('#4a5a6a', '#141a22', null, .3);
    const sb = new THREE.Mesh(new RoundedBoxGeometry(2.0, .9, .45, 4, .08), sofM); sb.position.z = .225; sofa.add(sb); const sk = new THREE.Mesh(new RoundedBoxGeometry(2.0, .25, .5, 4, .08), sofM); sk.position.set(0, .35, .6); sofa.add(sk);
    const blanket = new THREE.Mesh(new RoundedBoxGeometry(.9, .7, .08, 3, .03), col('#8a3a3a', '#2a0a0a')); blanket.position.set(.4, 0, .47); blanket.rotation.z = .2; sofa.add(blanket);
    for (let i = 0; i < 5; i++) { const bx = new THREE.Mesh(new THREE.BoxGeometry(.45, .35, .3), col('#b89a6a', '#4a3a20')); bx.position.set(-2.5 + (i % 2) * .5, .6 + i * .4, .15 + (i > 2 ? .3 : 0)); bx.rotation.z = r() * .3; scene.add(bx); }
    const winT = texCanvas(512, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0a1020'); g2.addColorStop(1, '#2a3048'); c.fillStyle = g2; c.fillRect(0, 0, w, h); const rr = rng(1206); for (let i = 0; i < 40; i++) { c.fillStyle = rr() < .5 ? '#e8b060' : '#6a9ad8'; c.fillRect(rr() * w, h * .4 + rr() * h * .6, 6, 10); } c.strokeStyle = 'rgba(200,220,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = rr() * w, y = rr() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y + 20 + rr() * 30); c.stroke(); } c.strokeStyle = '#2a2a2e'; c.lineWidth = 14; c.strokeRect(0, 0, w, h); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke(); });
    S.win = sign(1.3, 1.2, winT, V3(-2.96, 2.9, 1.55), V3(1, 0, 0), true);
    // the door (pivot group on the hinge) and the frame with the "8 FT" pencil mark
    S.door = new THREE.Group(); S.door.position.set(-2.96, .55, 0); scene.add(S.door); const dp = new THREE.Mesh(new THREE.BoxGeometry(.05, .9, 2.05), col('#6a5a48', '#1e160e', null, .2)); dp.position.set(0, .45, 1.025); S.door.add(dp);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), col('#c8a050', '#5a4010', null, 1)); knob.position.set(.05, .82, 1.0); S.door.add(knob);
    for (const y of [.53, 1.47]) B(.1, .06, 2.15, col('#e8e2d4', '#7a7468'), [-2.94, y, 1.075]); B(.1, 1.0, .08, col('#e8e2d4', '#7a7468'), [-2.94, 1.0, 2.13]);
    const ftT = texCanvas(256, 128, c => { c.clearRect(0, 0, 256, 128); c.strokeStyle = '#333'; c.lineWidth = 4; c.beginPath(); c.moveTo(10, 60); c.lineTo(120, 60); c.stroke(); c.fillStyle = '#333'; c.font = 'bold 40px sans-serif'; c.fillText('8 FT', 130, 74); });
    const ft = new THREE.Mesh(new THREE.PlaneGeometry(.26, .13), new THREE.MeshBasicMaterial({ map: ftT, transparent: true, depthWrite: false })); ft.position.set(-2.88, 1.5, 2.44); ft.rotation.set(Math.PI / 2, Math.PI / 2, 0); scene.add(ft);
    // the swinging lamp: cord + shade + bulb + spot; S.lampAng set per frame
    S.lampG = new THREE.Group(); S.lampG.position.set(.2, 2.2, 2.7); scene.add(S.lampG);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .7, 5).rotateX(Math.PI / 2).translate(0, 0, -.35), col('#111', '#000')); S.lampG.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.22, .2, 18, 1, true).rotateX(-Math.PI / 2), col('#c8a050', '#4a3010', null, .8)); shade.position.z = -.75; shade.material.side = THREE.DoubleSide; S.lampG.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), glowM('#fff0c8', 2)); bulb.position.z = -.82; bulb.layers.enable(2); S.lampG.add(bulb);
    S.spot = new THREE.SpotLight(0xffd8a0, 0, 7, .9, .5, 1.3); S.spot.position.z = -.78; S.lampG.add(S.spot); S.spot.target.position.set(0, 0, -3); S.lampG.add(S.spot.target); S.spot.castShadow = true;
    S.lampPos = () => bulb.getWorldPosition(V3());
    S.blue = new THREE.PointLight(0x7a9aff, 0, 6, 1.5); S.blue.position.set(2.2, 2.2, 1.3); scene.add(S.blue);
    S.hemi = new THREE.HemisphereLight(0x3a4a7a, 0x1a1008, 0); scene.add(S.hemi);
    S.light = (t, o = {}) => { const a = (o.swing ?? .18) * Math.sin(t * 2.2); S.lampG.rotation.set(a, a * .4, 0); S.spot.intensity = 30; S.blue.intensity = 4; S.hemi.intensity = .35; };
  });
}

// coffee_shop: night, warm inside, neon outside. Clutter: the glass door with a steel pull handle (S.handle, it snaps off), the counter with
// the espresso machine, cups, the till, pastry case, menu board, the barista's side; stools at the window bar; a TV on a bracket; neon sign
// through the window; wet street outside (painted). Plan: room x -3..3, y 0..4, ceiling 3; the door on the -Y wall at x -1.6 (y 0);
// the counter along +Y (y 3.2, top z 1.05), x -1..2.5; the handle at (-1.25, -.02, 1.05).
// API: const CS = cafeSet(); CS.light(t, o); CS.handle (mesh); CS.handleHome (V3); CS.cup (mesh).
function cafeSet() {
  return SK.build('coffee_shop', root => {
    const { T, mat, col, B, sign, rep, glowM } = SK, S = root.userData, r = rng(1301);
    B(6, 4, .05, mat(rep(T.tiles('#3a2a22', '#1a120e', 6, 1302), 3, 2), '#0a0604'), [0, 2, -.025]);
    const wallM = mat(rep(T.plaster('#b8946a', 1303), 2, 1), '#3a2410');
    B(.08, 4, 3, wallM, [-3, 2, 1.5]); B(.08, 4, 3, wallM, [3, 2, 1.5]); B(6, .08, 3, wallM, [0, 4, 1.5]); B(6, 4, .06, col('#2a1e16', '#0a0604'), [0, 2, 3.03]);
    // the front: glass wall with the door and neon outside
    const outT = texCanvas(1024, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0a0e1e'); g2.addColorStop(1, '#1a1e30'); c.fillStyle = g2; c.fillRect(0, 0, w, h); const rr = rng(1304); for (let i = 0; i < 30; i++) { c.fillStyle = ['#ff3a8a', '#3ae0ff', '#ffb030'][i % 3]; c.globalAlpha = .5; c.fillRect(rr() * w, h * .3 + rr() * h * .4, 30 + rr() * 60, 6); } c.globalAlpha = 1; c.fillStyle = '#2a2c34'; c.fillRect(0, h * .78, w, h * .22); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,120,200,.25)'; c.fillRect(rr() * w, h * .8 + rr() * h * .2, 40, 2); } });
    sign(6, 3, outT, V3(0, -1.2, 1.5), V3(0, 1, 0), true);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: 0x9ac0d8, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide })); glass.position.set(0, 0, 1.5); glass.rotation.x = Math.PI / 2; scene.add(glass);
    for (const x of [-3, -2.2, -1, 1, 3]) B(.08, .1, 3, col('#1a1a1e', '#050506', null, .6), [x, 0, 1.5]);
    const neonT = texCanvas(512, 128, c => { c.clearRect(0, 0, 512, 128); c.strokeStyle = '#ff4a9a'; c.lineWidth = 8; c.shadowColor = '#ff4a9a'; c.shadowBlur = 20; c.font = 'bold 80px sans-serif'; c.strokeText('OPEN LATE', 30, 96); });
    const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .35), new THREE.MeshBasicMaterial({ map: neonT, transparent: true, toneMapped: false, depthWrite: false })); neon.position.set(1.6, .05, 2.3); neon.rotation.x = Math.PI / 2; neon.layers.enable(2); scene.add(neon);
    S.doorG = new THREE.Group(); S.doorG.position.set(-2.2, 0, 0); scene.add(S.doorG); const dg = new THREE.Mesh(new THREE.BoxGeometry(1.2, .04, 2.3), new THREE.MeshBasicMaterial({ color: 0xa8c8d8, transparent: true, opacity: .2, depthWrite: false })); dg.position.set(.6, 0, 1.15); S.doorG.add(dg);
    const dfr = new THREE.LineSegments(new THREE.EdgesGeometry(dg.geometry), new THREE.LineBasicMaterial({ color: 0x2a2a2e })); dg.add(dfr);
    S.handle = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .45, 10).rotateX(Math.PI / 2), col('#c8ccd4', '#4a4e56', null, 1)); S.handleHome = V3(-1.25, -.06, 1.05); S.handle.position.copy(S.handleHome); scene.add(S.handle);
    // counter, espresso machine, pastry case, till, menu board, cups, TV
    B(3.5, .7, 1.05, mat(rep(T.wood('#4a2e1e', 1305, 4), 2, 1), '#140a04'), [.75, 3.3, .525]); B(3.6, .8, .05, col('#2a2a2e', '#0a0a0c', null, .8), [.75, 3.3, 1.07]);
    const esp = new THREE.Mesh(new RoundedBoxGeometry(.7, .45, .5, 3, .04), col('#c8ccd4', '#4a4e56', null, 1)); esp.position.set(1.8, 3.4, 1.35); scene.add(esp);
    const pc = new THREE.Mesh(new THREE.BoxGeometry(.9, .45, .4), new THREE.MeshBasicMaterial({ color: 0xe8f4ff, transparent: true, opacity: .2, depthWrite: false })); pc.position.set(-.4, 3.25, 1.3); scene.add(pc);
    for (let i = 0; i < 8; i++) { const pa = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 8).scale(1.4, 1, .6), col('#c88a40', '#4a2a10')); pa.position.set(-.75 + (i % 4) * .22, 3.2 + ((i / 4) | 0) * .14, 1.16); scene.add(pa); }
    const menuT = texCanvas(512, 256, c => { c.fillStyle = '#1a1a14'; c.fillRect(0, 0, 512, 256); c.fillStyle = '#e8e4c8'; c.font = 'bold 34px sans-serif'; c.fillText('COFFEE  3.20', 30, 70); c.fillText('TEA  2.50', 30, 130); c.fillText('CAKE  4.00', 30, 190); });
    sign(1.8, .9, menuT, V3(.6, 3.95, 2.3), V3(0, -1, 0));
    S.cup = new THREE.Mesh(new THREE.CylinderGeometry(.045, .035, .12, 14).rotateX(Math.PI / 2).translate(0, 0, .06), col('#f4f0e8', '#8a847a', null, .3)); S.cup.position.set(.2, 2.98, 1.095); scene.add(S.cup);
    S.tv = new THREE.Mesh(new THREE.PlaneGeometry(.9, .52), glowM('#2a3a5a', 1)); S.tv.position.set(-2.9, 2.2, 2.3); S.tv.rotation.set(Math.PI / 2, Math.PI / 2, 0); S.tv.layers.enable(2); scene.add(S.tv);
    for (let i = 0; i < 3; i++) { const st = new THREE.Group(); st.position.set(-.8 + i * .9, .55, 0); scene.add(st); const tp = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .05, 14).rotateX(Math.PI / 2), col('#2a2a2e', '#0a0a0c', null, .6)); tp.position.z = .75; st.add(tp); const lg2 = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .75, 6).rotateX(Math.PI / 2), col('#2a2a2e', '#000')); lg2.position.z = .375; st.add(lg2); }
    B(3, .35, .05, mat(rep(T.wood('#4a2e1e', 1306, 2), 2, 1), '#140a04'), [.1, .3, 1.05]);
    // lights: warm pendants inside, pink neon spill from outside
    S.pend = [-.5, .75, 2].map(x => { const l = new THREE.PointLight(0xffc880, 0, 5, 1.5); l.position.set(x, 3.0, 2.4); scene.add(l); const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), glowM('#ffe0a8', 2)); b.position.set(x, 3.0, 2.5); b.layers.enable(2); scene.add(b); return l; });
    S.neon = new THREE.PointLight(0xff4a9a, 0, 6, 1.5); S.neon.position.set(1.6, -.4, 2.2); scene.add(S.neon);
    S.hemi = new THREE.HemisphereLight(0xffd8b0, 0x2a1a14, 0); scene.add(S.hemi);
    S.light = (t, o = {}) => { S.pend.forEach(l => l.intensity = 6); S.neon.intensity = 3 + .5 * Math.sin(t * 9); S.hemi.intensity = .45; };
  });
}

// city_skyline: the rain-soaked night skyline with the Helix billboard on a tower (c10_s001, s005 lightning) and a newsroom mosaic area.
// Built as layered painted planes (far towers, mid towers with lit windows, the billboard tower, near roofs, rain sheet) for parallax.
// Plan: the camera looks +Y; layers at y 60 (sky), 40 (far), 25 (mid), 15 (billboard tower at x 4, board 8 x 4.5 at z 22), 6 (near roofs).
// API: const SKY = skylineSet(); SKY.light(t, o) (o.flash 0..1 lightning); SKY.board(mode) 'helix' | 'dark'; SKY.BOARD (world centre).
function skylineSet() {
  return SK.build('city_skyline', root => {
    const { sign, glowM } = SK, S = root.userData, r = rng(1401);
    const layer = (y, w, h, z0, seed, dens, colB, winA) => texCanvas(1024, 512, (c, W2, H2) => { c.clearRect(0, 0, W2, H2); const rr = rng(seed); let x = 0; while (x < W2) { const bw = 40 + rr() * 90, bh = H2 * (dens + rr() * (1 - dens)); c.fillStyle = colB; c.fillRect(x, H2 - bh, bw, bh); for (let wy = H2 - bh + 10; wy < H2 - 6; wy += 14) for (let wx = x + 6; wx < x + bw - 8; wx += 12) if (rr() < winA) { c.fillStyle = rr() < .7 ? '#e8b868' : '#8ab8ff'; c.fillRect(wx, wy, 5, 7); } x += bw + 4 + rr() * 10; } });
    const sky = texCanvas(512, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#05070e'); g2.addColorStop(.7, '#1a2038'); g2.addColorStop(1, '#3a2a40'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    sign(200, 90, sky, V3(0, 70, 30), V3(0, -1, 0), true);
    const lay = [[45, 120, 45, 1402, .3, '#0c1020', .25], [30, 90, 40, 1403, .2, '#121628', .35], [8, 50, 18, 1404, .5, '#06070c', .12]];
    for (const [y, w2, h2, seed, d, cB, wa] of lay) { const tx = layer(y, w2, h2, 0, seed, d, cB, wa); const m = new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, depthWrite: false })); m.position.set(0, y, h2 / 2 - 2); m.rotation.x = Math.PI / 2; m.layers.enable(2); scene.add(m); }
    // the billboard tower (3D) with its board
    const tw = new THREE.Mesh(new THREE.BoxGeometry(7, 7, 26), SK.col('#141826', '#04050a', null, .6)); tw.position.set(4, 18, 13); scene.add(tw); tw.add(new THREE.Mesh(tw.geometry, inkMat(.01)));
    for (let k = 0; k < 40; k++) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(.4, .6), glowM(r() < .7 ? '#e8b868' : '#8ab8ff', .9)); wn.position.set(4 - 3 + r() * 6, 14.49, 2 + r() * 18); wn.rotation.x = Math.PI / 2; scene.add(wn); }
    S.BOARD = V3(4, 14.4, 22.5);
    S.bcv = document.createElement('canvas'); S.bcv.width = 1024; S.bcv.height = 576; S.btex = new THREE.CanvasTexture(S.bcv); S.btex.colorSpace = THREE.SRGBColorSpace;
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.5), new THREE.MeshBasicMaterial({ map: S.btex, toneMapped: false })); bm.position.copy(S.BOARD); bm.rotation.x = Math.PI / 2; bm.layers.enable(2); scene.add(bm);
    S.board = mode => { const c = S.bcv.getContext('2d'); if (mode === 'dark') { c.fillStyle = '#05060a'; c.fillRect(0, 0, 1024, 576); } else { const g2 = c.createLinearGradient(0, 0, 1024, 576); g2.addColorStop(0, '#0b1730'); g2.addColorStop(1, '#22305a'); c.fillStyle = g2; c.fillRect(0, 0, 1024, 576); helixLogo417(c, 260, 288, 150, '#dfe6f2'); c.fillStyle = '#dfe6f2'; c.font = 'bold 92px sans-serif'; c.fillText('HELIX', 470, 260); c.font = '40px sans-serif'; c.fillText('WE ALL SACRIFICE', 470, 340); } S.btex.needsUpdate = true; };
    S.board('helix');
    // near rooftops (3D blocks) with water tanks and antennas
    for (let i = 0; i < 9; i++) { const bx = new THREE.Mesh(new THREE.BoxGeometry(4 + r() * 4, 4, 4 + r() * 8), SK.col('#0a0c14', '#020306', null, .4)); bx.position.set(-18 + i * 4.5, 4 + r() * 3, -2 + r() * 3); scene.add(bx); bx.add(new THREE.Mesh(bx.geometry, inkMat(.008))); }
    // rain: a sprite field that the scene scrolls
    const rG = new THREE.BufferGeometry(), N = 1600, P = new Float32Array(N * 3); for (let i = 0; i < N; i++) { P[i * 3] = (r() - .5) * 40; P[i * 3 + 1] = r() * 30; P[i * 3 + 2] = r() * 30; } rG.setAttribute('position', new THREE.BufferAttribute(P, 3));
    S.rain = new THREE.Points(rG, new THREE.PointsMaterial({ color: 0xb8c8e8, size: .06, transparent: true, opacity: .6, depthWrite: false })); scene.add(S.rain);
    S.flashL = new THREE.DirectionalLight(0xdfe8ff, 0); S.flashL.position.set(-10, -10, 40); scene.add(S.flashL);
    S.hemi = new THREE.HemisphereLight(0x2a3a6a, 0x05060a, 0); scene.add(S.hemi);
    S.light = (t, o = {}) => { S.rain.position.z = -((t * 18) % 30); S.flashL.intensity = 6 * (o.flash || 0); S.hemi.intensity = .5 + 1.5 * (o.flash || 0); };
  });
}

// kael_homeworld: a grand alien hall in warm amber light: tall stone columns, high pointed windows with an amber sun, a floating record
// crystal on a plinth (S.crystal), officials' benches, banners with an invented sigil, the tall memorial stone carved with names (c11).
// Plan: hall along +Y, x -6..6, y 0..20, ceiling 14; the crystal at (0, 8, 1.6); the memorial at (4, 15).
// API: const KH = homeworldSet(); KH.light(t, o); KH.crystal (mesh).
function homeworldSet() {
  return SK.build('kael_homeworld', root => {
    const { T, mat, col, B, sign, rep, glowM } = SK, S = root.userData, r = rng(1501);
    const stone = mat(rep(T.concrete('#b89a7a', 1502), 3, 3), '#4a3020', { rim: .2 });
    B(12, 20, .1, mat(rep(T.marble('#c8a888', '#7a5a40', 1503, 4), 4, 6), '#4a3020'), [0, 10, -.05]);
    B(.4, 20, 14, stone, [-6, 10, 7]); B(.4, 20, 14, stone, [6, 10, 7]); B(12, .4, 14, stone, [0, 20, 7]);
    for (let y = 2; y < 20; y += 3.5) for (const sd of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.5, .6, 13, 16).rotateX(Math.PI / 2), stone); c.position.set(sd * 4.6, y, 6.5); scene.add(c); c.add(new THREE.Mesh(c.geometry, inkMat(.008))); }
    const winT = texCanvas(256, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#ffcf7a'); g2.addColorStop(1, '#e8743a'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#fff4c8'; c.beginPath(); c.arc(w * .5, h * .35, 60, 0, 7); c.fill(); });
    for (let y = 3.5; y < 20; y += 3.5) sign(1.6, 5, winT, V3(5.78, y, 8), V3(-1, 0, 0), true);
    const banT = texCanvas(256, 768, (c, w, h) => { c.fillStyle = '#5a1a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8c070'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h * .35, 70, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2, h * .2); c.lineTo(w / 2, h * .55); c.stroke(); c.fillStyle = '#e8c070'; c.fillRect(20, h - 40, w - 40, 12); });
    for (const x of [-3, 3]) sign(1.2, 3.6, banT, V3(x, 19.75, 8), V3(0, -1, 0));
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, 1.0, 8).rotateX(Math.PI / 2), stone); plinth.position.set(0, 8, .5); scene.add(plinth); plinth.add(new THREE.Mesh(plinth.geometry, inkMat(.006)));
    S.crystal = new THREE.Mesh(new THREE.OctahedronGeometry(.32, 0).scale(1, 1, 1.6), glowM('#8af0ff', 1.3)); S.crystal.position.set(0, 8, 1.75); S.crystal.layers.enable(2); scene.add(S.crystal);
    for (let k = 0; k < 4; k++) B(3.6, .5, .45, col('#6a4a30', '#2a160a', null, .3), [-2 + (k % 2) * 4, 4 + ((k / 2) | 0) * 1.6, .225]);
    const memT = texCanvas(256, 1024, (c, w, h) => { c.fillStyle = '#8a7a6a'; c.fillRect(0, 0, w, h); const rr = rng(1504); c.fillStyle = '#3a2a1a'; c.font = '16px serif'; for (let y = 30; y < h - 10; y += 22) { let s = ''; for (let i = 0; i < 3 + (rr() * 3 | 0); i++) s += String.fromCharCode(0x16a0 + (rr() * 60 | 0)); c.fillText(s, 20 + rr() * 30, y); } });
    const mem = new THREE.Mesh(new THREE.BoxGeometry(1.4, .6, 6), cel417('#ffffff', '#4a3a2a', null, 0, memT)); mem.position.set(4, 15, 3); scene.add(mem); mem.add(new THREE.Mesh(mem.geometry, inkMat(.008)));
    S.sun = new THREE.DirectionalLight(0xffc070, 0); S.sun.position.set(20, 8, 14); S.sun.target.position.set(0, 10, 0); S.sun.castShadow = true; Object.assign(S.sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); scene.add(S.sun, S.sun.target);
    S.cryL = new THREE.PointLight(0x8af0ff, 0, 6, 1.5); S.cryL.position.set(0, 8, 2.2); scene.add(S.cryL);
    S.hemi = new THREE.HemisphereLight(0xffd8a0, 0x4a2a14, 0); scene.add(S.hemi);
    S.light = (t, o = {}) => { S.sun.intensity = 2.2; S.cryL.intensity = 5 + Math.sin(t * 3); S.hemi.intensity = .6; S.crystal.rotation.z = t * .6; S.crystal.position.z = 1.75 + .05 * Math.sin(t * 1.4); };
  });
}
