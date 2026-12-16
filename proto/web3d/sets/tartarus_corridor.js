// cell_block_corridor + cell_417 (tartarus, BIBLE §4). Built once; light presets alarm | dark_sparks.
// Clutter list: gunmetal deck plates with bolts and a worn path; rows of cell doors (bar doors hanging open, red status lamps, stencilled numbers, dark
// cells with bunks); steel ribs every 2.2 m arching into the ceiling; cage lamps on the ceiling centre line (they burst in a chain); pipes and cable trays;
// vent grilles; the CELLS OPEN counter board over the vanishing point; wanted posters; a cross bulkhead with a steel door (the guard-shaped hole);
// the blast door with the Helix stamp; a dark side bay the Warden steps out of; cell 417 with the tally wall (walls and ceiling) and its bunk;
// moving life: strobing lamps, haze, dust motes, sparks.
// Plan in metres (Z up): the corridor runs along X (hangar at -X, the deep end at +X), floor z = 0, width y = -3..3, ceiling 4.2.
//   cells every 2.2 m on both walls (doors at x = 1.1 + 2.2n); cell 417 on the +Y side at x -3.3 (tally wall at y = 5.6); bulkhead + steel door at x = -7;
//   blast door at x = 8 (drops from the ceiling); the Warden's bay opens the -Y wall over x 2.6..6.4; counter board over x = 30.
// API: const CB = tartarusCorridor(); CB.alarm(t) | CB.dark(t); CB.burst(t0, x0) lamp chain; CB.counter(n); CB.blast(u) 0 up .. 1 shut; CB.doorHole(on)

function tartarusCorridor() {
  const R = rng(4171), root = new THREE.Group(); scene.add(root);
  const add = (m, parent = root) => { parent.add(m); return m; };
  const S = {};
  // ---------------------------------------------------------------- materials (painted maps are light; the material carries the hue)
  const deckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(11); c.fillStyle = '#d6d9de'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.fillStyle = `rgba(0,0,0,${.04 + r() * .08})`; c.fillRect(x + 4, y + 4, 248, 248);
      c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, 252, 252); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; c.strokeRect(x + 6, y + 6, 244, 244);
      for (const [bx, by] of [[14, 14], [242, 14], [14, 242], [242, 242], [128, 14], [128, 242]]) { c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(x + bx, y + by, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x + bx - 1.5, y + by - 1.5, 2.5, 0, 7); c.fill(); }
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(255,255,255,${r() * .25})`; c.lineWidth = .8; c.beginPath(); const sx = x + r() * 256, sy = y + r() * 256; c.moveTo(sx, sy); c.lineTo(sx + (r() - .5) * 90, sy + (r() - .5) * 14); c.stroke(); } }
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 120; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(30,20,15,.28)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
  deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(30, 1.5);
  const deck = cel417('#7a7f88', '#1d2026', '#454a53', 0, deckT);
  const wallT = tkPlate('#6b717b', 21, { chips: 160, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping;
  const wall = cel417('#6a707a', '#16181d', '#3a3f47', 0, wallT), steel = cel417('#7e848e', '#1a1c21', '#4a4f58', .5, wallT), dark = cel417('#3a3e45', '#0a0b0d', '#1f2226', .3), darkIn = cel417('#2e3238', '#08090b', '#1a1c20', 0); darkIn.side = THREE.BackSide;
  const X417 = -3.3, BAY0 = 2.6, BAY1 = 6.4;   // cell 417: the +Y cell whose door is at x = -3.3 (centre x = -3.02); the Warden's bay opens the -Y wall over x 2.6..6.4
  const bars = cel417('#9ba1ab', '#24272d', '#5d626b', .8), pipeM = cel417('#5c626b', '#121418', '#343840', .6), rust = cel417('#8a5a40', '#2a1610', '#5a3626', .3);
  // ---------------------------------------------------------------- floor, walls, ceiling, ribs
  const X0 = -22, X1 = 70, L = X1 - X0, CX = (X0 + X1) / 2, HW = 3, HH = 4.2;
  const refl = new Reflector(new THREE.PlaneGeometry(L, 2 * HW), { textureWidth: W / 4, textureHeight: H / 4, color: 0x3a3838, clipBias: .003 }); refl.position.set(CX, 0, -.005); refl.userData.mirror = true; add(refl);
  const alphaT = texCanvas(256, 256, (c, w, h) => { const r = rng(5); c.fillStyle = '#efefef'; c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { const g2 = c.createRadialGradient(0, 0, 0, 0, 0, 1); c.save(); c.translate(r() * w, r() * h); c.scale(10 + r() * 40, 6 + r() * 20); g2.addColorStop(0, 'rgba(200,200,200,.6)'); g2.addColorStop(1, 'rgba(200,200,200,0)'); c.fillStyle = g2; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); } });
  alphaT.wrapS = alphaT.wrapT = THREE.RepeatWrapping; alphaT.repeat.set(18, 2);
  const deckTop = deck; deckTop.transparent = true; deckTop.alphaMap = alphaT;
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(L, 2 * HW), deckTop)); S.floor.position.set(CX, 0, 0); S.floor.receiveShadow = true;
  for (const sd of [-1, 1]) for (const [a0, a1] of sd > 0 ? [[X0, X1]] : [[X0, BAY0], [BAY1, X1]]) {   // walls are strips between door openings (built per cell below); the upper band runs whole except over the bay
    const band = add(new THREE.Mesh(new THREE.PlaneGeometry(a1 - a0, HH - 2.5), wall)); band.position.set((a0 + a1) / 2, sd * HW, 2.5 + (HH - 2.5) / 2); band.rotation.set(Math.PI / 2, sd > 0 ? 0 : Math.PI, 0); band.receiveShadow = true;
    wallT.repeat.set(L / 2.2, 1);
  }
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(L, 2 * HW), dark)); ceil.position.set(CX, 0, HH); ceil.rotation.x = Math.PI;
  const ribG = new THREE.BoxGeometry(.22, .22, HH), ribTop = new THREE.BoxGeometry(.22, 2 * HW, .26);
  S.cellX = []; S.lamps = []; S.doors = []; S.status = [];
  const cellNo = (x, sd) => `${sd > 0 ? 'B' : 'A'}-${400 + Math.round((x - X0) / 2.2) * 1}`;
  for (let x = X0 + 1.1, i = 0; x < X1; x += 2.2, i++) {
    for (const sd of [-1, 1]) {
      if (sd < 0 && x + .28 > BAY0 - .8 && x + .28 < BAY1 + .8) { if (x - 1.1 < BAY0 || x - 1.1 > BAY1) { const rib = add(M(ribG, steel, .004)); rib.position.set(x - 1.1, sd * (HW - .11), HH / 2); } continue; }
      const rib = add(M(ribG, steel, .004)); rib.position.set(x - 1.1, sd * (HW - .11), HH / 2);
      // wall piece between doors, door frame, the open bar door, the dark cell behind
      const pw = add(new THREE.Mesh(new THREE.PlaneGeometry(.75, 2.5), wall)); pw.position.set(x - .72, sd * HW, 1.25); pw.rotation.set(Math.PI / 2, sd > 0 ? 0 : Math.PI, 0);
      const frame = add(M(new THREE.BoxGeometry(1.5, .14, .12), steel, .004)); frame.position.set(x + .28, sd * HW, 2.44);
      for (const fx of [-.46, 1.02]) { const jamb = add(M(new THREE.BoxGeometry(.1, .14, 2.44), steel, .004)); jamb.position.set(x + fx, sd * HW, 1.22); }
      const is417 = sd > 0 && Math.abs(x - X417) < .01;
      if (!is417) { const cell = add(new THREE.Mesh(new THREE.BoxGeometry(1.44, 2.6, 2.4), darkIn)); cell.position.set(x + .28, sd * (HW + 1.32), 1.2);
        const bunk = add(M(new THREE.BoxGeometry(1.2, .55, .08), steel, .004)); bunk.position.set(x + .28, sd * (HW + 2.2), .55); }
      const door = new THREE.Group(); add(door); door.position.set(x - .4, sd * HW, 0);
      const ang = sd * (1.2 + R() * .7);
      for (let k = 0; k < 7; k++) { const b = M(new THREE.CylinderGeometry(.018, .018, 2.3, 8).rotateX(Math.PI / 2), bars, .003); b.position.set(.1 + k * .2, 0, 1.18); door.add(b); }
      for (const z of [.12, 1.2, 2.3]) { const h2 = M(new THREE.BoxGeometry(1.36, .05, .06), bars, .003); h2.position.set(.68, 0, z); door.add(h2); }
      door.rotation.z = ang; S.doors.push({ door, x, sd, ang });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), flatM('#ff2a1a', 1.6)); lamp.position.set(x + .28, sd * (HW - .06), 2.62); lamp.layers.enable(2); add(lamp); S.status.push(lamp);
      const num = tkDecal(root, tkStencil(cellNo(x, sd), { w: 256, h: 96, seed: i }), .52, .2, [x + .28, sd * (HW - .02), 2.85], [Math.PI / 2, 0, sd > 0 ? 0 : Math.PI]);
      S.cellX.push([x, sd]);
    }
    const arch = add(M(ribTop, steel, .004)); arch.position.set(x - 1.1, 0, HH - .13);
    if (i % 2 === 0) {   // cage lamp on the ceiling centre line
      const g2 = new THREE.Group(); add(g2); g2.position.set(x, 0, HH - .32);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(.09, 14, 10), flatM('#ff3020', 1)); bulb.layers.enable(2); g2.add(bulb);
      for (let k = 0; k < 6; k++) { const w2 = M(new THREE.TorusGeometry(.13, .008, 6, 20, Math.PI), bars, .002); w2.rotation.set(0, Math.PI / 2, k * Math.PI / 6); w2.position.z = 0; g2.add(w2); }
      const cap = M(new THREE.CylinderGeometry(.07, .1, .08, 16).rotateX(Math.PI / 2), dark, .003); cap.position.z = .15; g2.add(cap);
      S.lamps.push({ g: g2, bulb, x, burst: 99 });
    }
  }
  // pipes and cable trays along both upper corners
  for (const sd of [-1, 1]) for (const [dy, dz, r] of [[-.2, -.25, .07], [-.38, -.42, .045], [-.15, -.58, .03]]) { const p = add(M(new THREE.CylinderGeometry(r, r, L, 12).rotateZ(Math.PI / 2), pipeM, .003)); p.position.set(CX, sd * (HW + dy), HH + dz); }
  for (const sd of [-1, 1]) { const tray = add(M(new THREE.BoxGeometry(L, .3, .05), rust, .003)); tray.position.set(CX, sd * (HW - .55), HH - .2); }
  // ---------------------------------------------------------------- counter board "CELLS OPEN" over the vanishing point
  const cc = document.createElement('canvas'); cc.width = 1024; cc.height = 256; const ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  S.board = add(new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false }))); S.board.position.set(30, 0, 2.9); S.board.rotation.set(Math.PI / 2, -Math.PI / 2, 0); S.board.layers.enable(2);
  const boardBox = add(M(new THREE.BoxGeometry(.2, 5.9, 1.65), dark, .006)); boardBox.position.set(30.11, 0, 2.9);
  for (const sd of [-1, 1]) { const ch = add(M(new THREE.CylinderGeometry(.015, .015, .6, 6).rotateX(Math.PI / 2), bars, .002)); ch.position.set(30.1, sd * 2, 3.9); }
  S.boardLight = add(new THREE.PointLight(hex('#dfe8ff'), 30, 16, 1.6)); S.boardLight.position.set(28.5, 0, 2.6);
  let shownN = null;
  S.counter = (n, purple = 0) => { if (n === shownN) return; shownN = n; const c = cc.getContext('2d'); c.fillStyle = '#07080a'; c.fillRect(0, 0, 1024, 256);
    c.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < 256; y += 6) c.fillRect(0, y, 1024, 2);
    c.font = '700 64px "DejaVu Sans Mono", monospace'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#e9eef5'; c.shadowColor = '#cfe0ff'; c.shadowBlur = 12; c.fillText('CELLS OPEN:', 40, 128);
    c.font = '700 120px "DejaVu Sans Mono", monospace'; c.fillStyle = purple ? '#c9a2ff' : '#ffffff'; c.shadowColor = purple ? '#9a5cff' : '#ffffff'; c.shadowBlur = 22; c.textAlign = 'right'; c.fillText(n.toLocaleString('en-US'), 990, 134); c.shadowBlur = 0; ct.needsUpdate = true; };
  S.counter(13998);
  // ---------------------------------------------------------------- wanted posters on the +Y wall pieces (the crowd runs -X = screen left for a camera looking +Y)
  S.posters = [];
  const poster = (x, z, title, face, seed) => { const tx = texCanvas(384, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#e8e1cf'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(80,60,30,${r() * .12})`; c.fillRect(r() * w, r() * h, 3, 3); }
      c.fillStyle = '#1b1612'; c.font = '900 54px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('WANTED', w / 2, 62); c.fillStyle = '#2a2420'; c.fillRect(40, 84, w - 80, 250); face(c, w / 2, 210);
      c.fillStyle = '#a81e1e'; c.font = '900 40px "DejaVu Sans", sans-serif'; const lines = title.split('\n'); lines.forEach((ln, i) => c.fillText(ln, w / 2, 392 + i * 46)); c.strokeStyle = '#1b1612'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.66, .88), new THREE.MeshBasicMaterial({ map: tx })); m.position.set(x, HW - .03, z); m.rotation.set(Math.PI / 2, 0, (R() - .5) * .06); add(m); S.posters.push(m); return m; };   // printed paper: reads in every strobe phase (tkGrade tints it)
  const rockFace = (c, x, y) => { c.fillStyle = '#9c8a76'; c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 7, rr = 70 + (k % 3) * 9; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .95); } c.fill(); c.fillStyle = '#6e6254'; c.fillRect(x - 70, y - 40, 140, 22); c.fillStyle = '#ffb347'; c.fillRect(x - 38, y - 12, 18, 8); c.fillRect(x + 20, y - 12, 18, 8); c.strokeStyle = '#2a1a10'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 30, y + 32); c.lineTo(x - 8, y + 26); c.lineTo(x + 6, y + 34); c.lineTo(x + 30, y + 28); c.stroke(); };
  const bugFace = (c, x, y) => { c.fillStyle = '#3f6f62'; c.beginPath(); c.ellipse(x, y, 66, 76, 0, 0, 7); c.fill(); c.fillStyle = '#2b1218'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(x + sd * 34, y - 6, 26, 34, sd * .3, 0, 7); c.fill(); } c.strokeStyle = '#b0905a'; c.lineWidth = 7; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(x + sd * 10, y + 52); c.lineTo(x + sd * 22, y + 80); c.stroke(); } c.strokeStyle = '#294a40'; c.lineWidth = 4; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(x + sd * 16, y - 70); c.quadraticCurveTo(x + sd * 40, y - 120, x + sd * 70, y - 100); c.stroke(); } };
  const otherFace = (hue) => (c, x, y) => { c.fillStyle = hue; c.beginPath(); c.arc(x, y, 68, 0, 7); c.fill(); c.fillStyle = '#f3ece2'; c.fillRect(x - 34, y - 14, 16, 12); c.fillRect(x + 18, y - 14, 16, 12); c.fillStyle = '#1a1416'; c.fillRect(x - 24, y + 30, 48, 6); };
  S.posterRock = poster(.38, 1.55, 'BURNED\n3 CITIES', rockFace, 3);
  S.posterBug = poster(-1.82, 1.6, 'OWNED\n2 PLANETS', bugFace, 4);
  poster(2.58, 1.5, 'ATE A\nMOON', otherFace('#8e4a46'), 5); poster(4.78, 1.55, 'STOLE A\nSTAR', otherFace('#5a6a8a'), 6); poster(-6.22, 1.5, 'ESCAPED\nTWICE', otherFace('#6a5a3a'), 7);
  // ---------------------------------------------------------------- cross bulkhead at x = -7: a steel door in the middle (the guard-shaped hole), crowd gaps either side
  const bh = new THREE.Group(); add(bh); bh.position.set(-7, 0, 0);
  for (const sd of [-1, 1]) { const p = M(new THREE.BoxGeometry(.3, .9, HH), steel, .005); p.position.set(0, sd * .95, HH / 2); bh.add(p); }
  const lintel = M(new THREE.BoxGeometry(.3, 2.9, .7), steel, .005); lintel.position.set(0, 0, HH - .35); bh.add(lintel);
  const hazardT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 44) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 22, h); c.lineTo(x + 22 + h, 0); c.lineTo(x + h, 0); c.fill(); } });
  const hz = new THREE.Mesh(new THREE.PlaneGeometry(2.9, .2), cel417('#ffffff', '#6b5a20', null, 0, hazardT)); hz.position.set(.16, 0, HH - .62); hz.rotation.set(Math.PI / 2, Math.PI / 2, 0); bh.add(hz);
  const doorShape = (hole) => { const s = new THREE.Shape(); s.moveTo(-.55, 0); s.lineTo(.55, 0); s.lineTo(.55, 2.4); s.lineTo(-.55, 2.4); s.lineTo(-.55, 0);
    if (hole) { const h2 = new THREE.Path(); const pts = [[-.12, .05], [-.2, .65], [-.42, 1.05], [-.38, 1.5], [-.14, 1.45], [-.13, 1.62], [-.2, 1.72], [-.17, 1.98], [0, 2.08], [.17, 1.98], [.2, 1.72], [.13, 1.62], [.14, 1.45], [.38, 1.5], [.42, 1.05], [.2, .65], [.12, .05], [0, .3]];
      h2.moveTo(...pts[0]); for (const p of pts.slice(1)) h2.lineTo(...p); h2.lineTo(...pts[0]); s.holes.push(h2); } return s; };
  const doorT = tkPlate('#7a808a', 33, { chips: 60, rivets: [[.1, .05], [.9, .05], [.1, .95], [.9, .95]] });
  const doorM = cel417('#848a94', '#1b1d22', '#4d525b', .6, doorT); doorM.side = THREE.DoubleSide;
  S.doorClosed = M(new THREE.ExtrudeGeometry(doorShape(false), { depth: .06, bevelEnabled: false }), doorM, .005); S.doorClosed.rotation.set(Math.PI / 2, Math.PI / 2, 0); S.doorClosed.position.set(-.03, 0, 0); bh.add(S.doorClosed);
  S.doorHoled = M(new THREE.ExtrudeGeometry(doorShape(true), { depth: .06, bevelEnabled: false }), doorM, .005); S.doorHoled.rotation.copy(S.doorClosed.rotation); S.doorHoled.position.copy(S.doorClosed.position); bh.add(S.doorHoled); S.doorHoled.visible = false;
  // bent petals around the hole and the torn plug that flies with the guard
  S.petals = [0, 1, 2, 3, 4].map(i => { const m = M(new THREE.BoxGeometry(.04, .14, .22), doorM, .003); bh.add(m); m.visible = false; const a = i / 5 * Math.PI * 2; m.position.set(-.14, Math.cos(a) * .28, 1.1 + Math.sin(a) * .6); m.rotation.set(a, .0, 0); m.rotateY(-.9); return m; });
  S.plug = M(new THREE.ExtrudeGeometry((() => { const s = new THREE.Shape(); s.moveTo(-.3, 0); s.lineTo(.3, 0); s.lineTo(.4, 1.0); s.lineTo(.2, 2.0); s.lineTo(-.2, 2.0); s.lineTo(-.4, 1.0); return s; })(), { depth: .05, bevelEnabled: false }), doorM, .004); add(S.plug); S.plug.visible = false;
  S.doorHole = on => { S.doorClosed.visible = !on; S.doorHoled.visible = on; for (const p of S.petals) p.visible = on; };
  // ---------------------------------------------------------------- the door really breaks (user 2026-12-16: "нужно чтобы реально ломалась стена")
  // Plan: the guard-shaped hole is torn out as 27 jagged shards (outer ring of quads along the hole outline + inner wedges), each flying with
  //    its own velocity (mostly -X, spread outward, a few ricochet toward +X), spin, gravity and one floor bounce (fixed-step integration,
  //    a pure function of age, seekable); torn teeth along the hole edge bend away (-X) about their base; the slab rings (decaying shudder);
  //    crack decals spread across both side panels; steel chips fly off the panel edges. doorBreak(age): age < 0 closed door, else broken.
  {
    const HP = [[-.12, .05], [-.2, .65], [-.42, 1.05], [-.38, 1.5], [-.14, 1.45], [-.13, 1.62], [-.2, 1.72], [-.17, 1.98], [0, 2.08], [.17, 1.98], [.2, 1.72], [.13, 1.62], [.14, 1.45], [.38, 1.5], [.42, 1.05], [.2, .65], [.12, .05], [0, .3]];
    const RW = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.PI / 2, Math.PI / 2, 0));   // door local (u, v, depth) -> world (Y, Z, X)
    const XF = -7.03, R = rng(4170), c = HP.reduce((a, p) => [a[0] + p[0] / HP.length, a[1] + p[1] / HP.length], [0, 0]); c[1] = 1.15;
    const poly = (pts, depth) => { const sh = new THREE.Shape(); sh.moveTo(...pts[0]); for (const q of pts.slice(1)) sh.lineTo(...q); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.applyMatrix4(RW); return g; };
    const cen = pts => pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]);
    const mid = HP.map(p => [c[0] + (p[0] - c[0]) * (.42 + R() * .22), c[1] + (p[1] - c[1]) * (.42 + R() * .22)]), n = HP.length, pieces = [];
    for (let i = 0; i < n; i++) pieces.push([HP[i], HP[(i + 1) % n], mid[(i + 1) % n], mid[i]]);
    for (let i = 0; i < n; i += 2) pieces.push([c, mid[i], mid[(i + 1) % n], mid[(i + 2) % n]]);
    S.shards = pieces.map((pts, i) => { const q0 = cen(pts), loc = pts.map(p => [p[0] - q0[0], p[1] - q0[1]]);
      const m = M(poly(loc, .06), doorM, .004); m.visible = false; add(m); const out = V3(0, q0[0] - c[0], q0[1] - c[1]).normalize(), back = R() < .2;
      m.userData = { p0: V3(XF, q0[0], q0[1]), v: V3(back ? 1 + R() * 2 : -(3.2 + R() * 4.5), 0, 0).addScaledVector(out, 1.2 + R() * 2.4).add(V3(0, 0, .5 + R() * 1.2)),
        ax: V3(R() - .5, R() - .5, R() - .5).normalize(), w: 8 + R() * 22, h: .05 };
      return m; });
    // torn teeth on the hole's edge, bent away from the impact about their base line
    S.teeth = [];
    for (let i = 0; i < n; i++) { const a = HP[i], b = HP[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .08) continue;
      const k = Math.max(1, Math.round(L / .16));
      for (let j = 0; j < k; j++) { const t0 = j / k, t1 = (j + 1) / k, A = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], B = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1];
        const Mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], inw = [c[0] - Mid[0], c[1] - Mid[1]], il = Math.hypot(...inw), len = .06 + R() * .09;
        const apex = [Mid[0] + inw[0] / il * len + (R() - .5) * .04, Mid[1] + inw[1] / il * len];
        const m = M(poly([[A[0] - Mid[0], A[1] - Mid[1]], [B[0] - Mid[0], B[1] - Mid[1]], [apex[0] - Mid[0], apex[1] - Mid[1]]], .03), doorM, .003); m.visible = false; add(m);
        const kx = V3(0, B[0] - A[0], B[1] - A[1]).normalize(), r = V3(0, apex[0] - Mid[0], apex[1] - Mid[1]), sx = kx.y * r.z - kx.z * r.y;
        m.position.set(XF + .015, Mid[0], Mid[1]); m.userData = { ax: kx, th: -Math.sign(sx || 1) * (1.0 + R() * .5) }; S.teeth.push(m); } }
    // crack decals on both side panels (+X faces), radiating from the door edge at shoulder height
    const crackT = texCanvas(512, 1024, (g2, w, h) => { const r2 = rng(77); g2.clearRect(0, 0, w, h); g2.strokeStyle = '#0d0e12'; g2.lineCap = 'round';
      const br = (x, y, a, l, wd, d) => { if (d > 4 || l < 14) return; let X = x, Y = y; g2.lineWidth = wd; g2.beginPath(); g2.moveTo(X, Y);
        for (let s2 = 0; s2 < 4; s2++) { a += (r2() - .5) * .45; X += Math.cos(a) * l / 6; Y += Math.sin(a) * l / 6; g2.lineTo(X, Y); } g2.stroke();
        br(X, Y, a + (r2() - .5) * .9, l * .66, wd * .72, d + 1); if (r2() < .35) br(X, Y, a + (r2() - .5) * 1.4, l * .5, wd * .6, d + 1); };
      for (let i = 0; i < 6; i++) br(0, h * (.38 + r2() * .26), (r2() - .5) * 1.6, 170 + r2() * 150, 13, 0); });
    S.cracks = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, 2.4), new THREE.MeshBasicMaterial({ map: crackT, transparent: true, depthWrite: false, opacity: 0 }));
      m.rotation.set(Math.PI / 2, Math.PI / 2, 0); if (sd < 0) m.scale.x = -1; m.position.set(-6.84, sd * .95, 1.2); m.visible = false; add(m); return m; });
    // steel chips off the inner panel edges
    S.chips = Array.from({ length: 12 }, (_, i) => { const sd = i % 2 ? 1 : -1, m = M(tkRockGeo(.035 + R() * .04, .03 + R() * .03, .02, 900 + i, 0, .3), doorM, .003); m.visible = false; add(m);
      m.userData = { p0: V3(-6.86, sd * (.52 + R() * .08), .9 + R() * 1.1), v: V3(-1 + R() * 3.2, sd * (1 + R() * 2.5), .5 + R() * 2), ax: V3(R(), R(), R()).normalize(), w: 15 + R() * 20, h: .03 }; return m; });
    const fly = (m, age) => { const u = m.userData, p = u.p0.clone(), v = u.v.clone(), dt = 1 / 240; let t = 0;
      while (t < age) { const st = Math.min(dt, age - t); v.z -= 9.8 * st; p.addScaledVector(v, st); if (p.z < u.h) { p.z = u.h; if (v.z < 0) v.z *= -.3; v.x *= .6; v.y *= .6; } t += st; }
      m.position.copy(p); m.quaternion.setFromAxisAngle(u.ax, u.w * Math.min(age, .25 + age * .4)); };
    S.doorBreak = age => {
      const on = age >= 0; S.doorClosed.visible = !on; S.doorHoled.visible = on; for (const q of S.petals) q.visible = false; S.plug.visible = false;
      for (const m of [...S.shards, ...S.teeth, ...S.chips, ...S.cracks]) m.visible = on;
      S.doorHoled.position.x = -.03 + (on ? -.025 * Math.sin(age * 95) * Math.exp(-age * 14) : 0);
      if (!on) return;
      for (const m of S.shards) fly(m, age); for (const m of S.chips) fly(m, age);
      const bend = 1 - (1 - Math.min(1, age / .06)) ** 3; for (const m of S.teeth) m.quaternion.setFromAxisAngle(m.userData.ax, m.userData.th * bend);
      for (const m of S.cracks) m.material.opacity = Math.min(1, age / .03);
    };
  }
  S.bulkhead = bh;
  // ---------------------------------------------------------------- blast door at x = 12 (drops from the ceiling), with the Helix stamp in the lower corner
  const bdT = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#d9dce1'; c.fillRect(0, 0, w, h); const r = rng(44); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, i * 118, w, 6); }
    c.fillStyle = '#d9a31c'; c.fillRect(0, h - 90, w, 90); c.fillStyle = '#16171a'; for (let x = -90; x < w; x += 70) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 35, h); c.lineTo(x + 125, h - 90); c.lineTo(x + 90, h - 90); c.fill(); }
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${r() * .4})`; c.fillRect(r() * w, r() * h, 2 + r() * 9, 2 + r() * 3); }
    c.save(); c.globalAlpha = .85; helixLogo(c, w * .82, h * .74, 70, '#22252a'); c.restore(); c.font = '900 40px "DejaVu Sans Mono", monospace'; c.fillStyle = '#22252a'; c.fillText('HELIX · SEC-9', w * .64, h * .88); });
  S.blastDoor = add(M(new THREE.BoxGeometry(.4, 2 * HW, HH), cel417('#7d838d', '#16181c', '#454a52', .5, bdT), .008)); S.blastDoor.position.set(8, 0, HH * 1.5);
  S.blast = u => { S.blastDoor.position.z = HH / 2 + (1 - u) * HH * 1.05; };
  // the Warden's bay at x = 8.5 on the -Y side: a dark recess 3.6 m wide, 3.8 m tall
  const bayW = BAY1 - BAY0, bayX = (BAY0 + BAY1) / 2, bayD = 3.5;   // open-front recess: back, two sides, floor, ceiling
  for (const [w2, h2, px, py, pz, rx, ry] of [[bayW, HH, bayX, -HW - bayD, HH / 2, Math.PI / 2, Math.PI], [bayD, HH, BAY0, -HW - bayD / 2, HH / 2, Math.PI / 2, Math.PI / 2], [bayD, HH, BAY1, -HW - bayD / 2, HH / 2, Math.PI / 2, -Math.PI / 2], [bayW, bayD, bayX, -HW - bayD / 2, HH, Math.PI, 0]]) {
    const pl = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), dark)); pl.position.set(px, py, pz); pl.rotation.set(rx, ry, 0); }
  const bayFl = add(new THREE.Mesh(new THREE.PlaneGeometry(bayW, bayD), deck)); bayFl.position.set(bayX, -HW - bayD / 2, .001);
  for (const bx of [BAY0, BAY1]) { const jamb = add(M(new THREE.BoxGeometry(.3, .3, HH), steel, .005)); jamb.position.set(bx, -HW + .1, HH / 2); }
  const bayLamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, .1, .06), flatM('#ff3020', 1.2)); bayLamp.position.set((BAY0 + BAY1) / 2, -HW - 3.4, 3.6); bayLamp.layers.enable(2); add(bayLamp);
  // ---------------------------------------------------------------- cell 417 (+Y side at x = 2.2, deep): the tally wall
  const C4 = new THREE.Group(); add(C4); C4.position.set(X417 + .28, HW, 0); S.cell417 = C4;
  const tallyT = texCanvas(2048, 1024, (c, w, h) => { const r = rng(100); c.fillStyle = '#7e848c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * .08})`; c.fillRect(r() * w, r() * h, 3, 3); }
    c.strokeStyle = 'rgba(245,245,240,.92)'; c.lineCap = 'round'; for (let y = 30; y < h - 20; y += 42) for (let x = 24 + (y / 42 % 2) * 10; x < w - 60; x += 64) { if (r() < .03) continue; c.lineWidth = 2.6 + r();
      for (let k = 0; k < 4; k++) { const xx = x + k * 10 + (r() - .5) * 3; c.beginPath(); c.moveTo(xx, y); c.lineTo(xx + (r() - .5) * 4, y + 30); c.stroke(); } c.beginPath(); c.moveTo(x - 6, y + 26); c.lineTo(x + 40, y + 4); c.stroke(); } });
  S.tallyMat = cel417('#ffffff', '#3a3d42', '#8a8f97', 0, tallyT); S.tallySoft = new THREE.MeshLambertMaterial({ map: tallyT, color: hex('#e6dccd') }); S.tallyMeshes = [];   // soft falloff for spark light (dark preset)
  const cw = 1.44, cd = 2.6, ch = 2.4;
  const backW = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), S.tallyMat); backW.position.set(0, cd, ch / 2); backW.rotation.set(Math.PI / 2, 0, 0); C4.add(backW); backW.receiveShadow = true; S.tallyWall = backW; S.tallyMeshes.push(backW);
  for (const sd of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(cd, ch), S.tallyMat); sw.position.set(sd * cw / 2, cd / 2, ch / 2); sw.rotation.set(Math.PI / 2, -sd * Math.PI / 2, 0); C4.add(sw); S.tallyMeshes.push(sw); }
  const cceil = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), S.tallyMat); cceil.position.set(0, cd / 2, ch); cceil.rotation.set(Math.PI, 0, 0); C4.add(cceil); S.tallyMeshes.push(cceil);
  const cfl = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), deck); cfl.position.set(0, cd / 2, .002); C4.add(cfl);
  const bunk4 = M(new THREE.BoxGeometry(.62, 2.0, .1), steel, .004); bunk4.position.set(-.38, cd - 1.1, .55); C4.add(bunk4);
  const blanket = M(new THREE.BoxGeometry(.56, 1.6, .06), cel417('#7a7f88', '#2a2d33', null, 0), .003); blanket.position.set(-.38, cd - 1.0, .63); C4.add(blanket);
  // chalk "100 YEARS": a canvas written progressively by S.chalk(u)
  const chc = document.createElement('canvas'); chc.width = 1024; chc.height = 384; const cht = new THREE.CanvasTexture(chc); cht.colorSpace = THREE.SRGBColorSpace;
  S.chalkPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .49), new THREE.MeshBasicMaterial({ map: cht, transparent: true, depthWrite: false, toneMapped: false })); S.chalkPlane.position.set(0, cd - .02, 1.5); S.chalkPlane.rotation.set(Math.PI / 2, 0, 0); C4.add(S.chalkPlane);
  let chalkU = -1;
  S.chalk = (u, lit = 1) => { u = clamp(u, 0, 1); if (Math.abs(u - chalkU) < .004) return; chalkU = u; const c = chc.getContext('2d'); c.clearRect(0, 0, 1024, 384); if (u <= 0) { cht.needsUpdate = true; return; }
    c.save(); c.beginPath(); c.rect(0, 0, 40 + u * 960, 384); c.clip(); c.font = '700 168px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 12; c.lineJoin = 'round'; c.strokeText('100 YEARS', 512, 200); const r = rng(9); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * 1024, r() * 384, 2 + r() * 5, 1 + r() * 2); } c.restore(); cht.needsUpdate = true; };
  S.chalk(0);
  // ---------------------------------------------------------------- light rigs
  S.hemi = add(new THREE.HemisphereLight(0x6a1418, 0x0a0204, .5));
  S.rim = add(new THREE.DirectionalLight(0x9fc0ff, 1.1)); S.rim.position.set(30, 6, 8); S.rim.target.position.set(0, 0, 1); add(S.rim.target);
  S.key = add(new THREE.DirectionalLight(0xff3a2a, 1.2)); S.key.position.set(-8, -4, 9); S.key.target.position.set(0, 0, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 40 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0005;
  S.reds = [0, 1, 2, 3, 4, 5].map(i => { const l = new THREE.PointLight(hex('#ff2214'), 0, 9, 1.7); add(l); return l; });
  S.sparkL = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(hex('#ffd9a0'), 0, 1.4, 2); add(l); return l; });
  S.bg = hex('#0b0203'); S.fog = new THREE.FogExp2(hex('#2a0507'), .045);
  // ---------------------------------------------------------------- per-frame: alarm strobe at 2 Hz (flash then black gaps), lamps near the camera carry real lights
  const strobe = t => { const ph = (t * 2) % 1; return ph < .32 ? 1 - .25 * ph / .32 : ph < .5 ? .75 * (1 - (ph - .32) / .18) : .08; };
  S.strobe = strobe;
  S.alarm = (t, camX = 0, o = {}) => {   // flat 2D look (user 2026-12-16): steady bright fill + one hard lavender shadow band; the 2 Hz strobe drives lamps, bloom and a light red wash
    scene.background = S.bg; scene.fog = S.fog; S.fog.color.set(o.fogCol || '#7a5a68'); S.fog.density = o.fog ?? .022;
    const k = (o.hold !== undefined ? o.hold : strobe(t)) * (o.gain ?? 1), dead = o.dead || (() => false), lit = o.lit ?? 1;
    S.hemi.color.set('#ffffff'); S.hemi.groundColor.set('#8a90a2'); S.hemi.intensity = .62 * lit; S.key.color.set('#ffffff'); S.key.intensity = 1.75 * lit; S.rim.intensity = 0;
    for (const L of S.lamps) { const out = dead(L.x); L.bulb.material.color.set(out ? '#1a0606' : '#ff3020').multiplyScalar(out ? 1 : .5 + 2.0 * k); L.g.visible = L.burst > 0; }
    const near = S.lamps.filter(L => !dead(L.x)).sort((a2, b2) => Math.abs(a2.x - camX) - Math.abs(b2.x - camX)).slice(0, S.reds.length);
    S.reds.forEach((l, i) => { const L = near[i]; if (!L) { l.intensity = 0; return; } l.position.set(L.x, 0, HH - .5); l.intensity = 10 * k * (o.redGain ?? 1); });
    for (const st of S.status) st.material.color.set('#ff2a1a').multiplyScalar(.5 + 1.4 * k);
    S.boardLight.intensity = o.board ?? 30; S.sparkL.forEach(l => l.intensity = 0);
    S.chalkPlane.visible = !!o.chalk; for (const m of S.tallyMeshes) m.material = S.tallyMat;
    const pk = clamp(k, 0, 1) * lit, dim = o.dim ?? 1;   // light red wash on the flash, neutral between
    tkLook(new THREE.Color(1, .9, .89).lerp(new THREE.Color(1, .66, .63), pk).multiplyScalar(dim * (.75 + .25 * lit)), [.54, .58, .72]);
  };
  S.dark = (t, sparks = [], o = {}) => {   // dark_sparks: only falling sparks light the walls
    scene.background = hex('#020101'); scene.fog = S.fog; S.fog.color.set('#050102'); S.fog.density = .06;
    S.hemi.intensity = .04; S.key.intensity = 0; S.rim.intensity = o.rim ?? .15; S.boardLight.intensity = 0;
    for (const L of S.lamps) { L.bulb.material.color.set('#100404'); }
    S.reds.forEach(l => l.intensity = 0); for (const st of S.status) st.material.color.set('#200404');
    S.sparkL.forEach((l, i) => { const sp = sparks[i]; if (!sp) { l.intensity = 0; return; } l.position.copy(sp.p); l.intensity = sp.k * 1.8; });
    S.chalkPlane.visible = true; for (const m of S.tallyMeshes) m.material = S.tallySoft;
    tkLook(o.base || '#ffc890', o.shadeK || [.06, .045, .05], .15, '#ffb070');
  };
  // ---------------------------------------------------------------- c04 additions (lead): fresh tally (the first marks), Kael's cell opposite 417, night preset
  // S.tallyFresh(n, glow): the cell walls go bare grey with only n marks (bundles of five) low on the back wall by the bunk; null restores the year-100 wall.
  const frc = document.createElement('canvas'); frc.width = 2048; frc.height = 1024; const frt = new THREE.CanvasTexture(frc); frt.colorSpace = THREE.SRGBColorSpace;
  const freshMat = cel417('#ffffff', '#3a3d42', '#8a8f97', 0, frt); let freshN = -1;
  S.tallyFresh = (n, glow = 0) => { if (n == null) { for (const m of S.tallyMeshes) m.material = S.tallyMat; return; }
    const key = n + ':' + glow.toFixed(2); if (key !== freshN) { freshN = key; const c = frc.getContext('2d'), r = rng(100); c.fillStyle = '#868c94'; c.fillRect(0, 0, 2048, 1024); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * .08})`; c.fillRect(r() * 2048, r() * 1024, 3, 3); }
      c.strokeStyle = `rgba(250,250,245,${.92})`; c.shadowColor = `rgba(220,240,255,${glow})`; c.shadowBlur = 18 * glow; c.lineCap = 'round'; const r2 = rng(4);
      for (let i = 0; i < n; i++) { const b = Math.floor(i / 5), k = i % 5, bx = 1250 + (b % 5) * 150, by = 640 + Math.floor(b / 5) * 120; c.lineWidth = 7;
        if (k < 4) { const xx = bx + k * 24 + (r2() - .5) * 4; c.beginPath(); c.moveTo(xx, by); c.lineTo(xx + (r2() - .5) * 6, by + 78); c.stroke(); } else { c.beginPath(); c.moveTo(bx - 14, by + 66); c.lineTo(bx + 92, by + 10); c.stroke(); } }
      frt.needsUpdate = true; }
    for (const m of S.tallyMeshes) m.material = freshMat; };
  // Kael's cell: the -Y cell straight across from 417 (door at the same x), furnished; its door and 417's are shut at night
  const KC = new THREE.Group(); add(KC); KC.position.set(X417 + .28, -HW, 0); S.cellKael = KC;
  const kIn = new THREE.Mesh(new THREE.BoxGeometry(1.44, 2.6, 2.4), cel417('#5d636c', '#1a1c21', '#3a3f47', 0, wallT)); kIn.material.side = THREE.BackSide; kIn.position.set(0, -1.32, 1.2); KC.add(kIn);
  const kb = M(new THREE.BoxGeometry(.62, 2.0, .1), steel, .004); kb.position.set(-.38, -1.5, .55); KC.add(kb);
  const kbl = M(new THREE.BoxGeometry(.56, 1.5, .07), cel417('#5d6a58', '#232a22', null, 0), .003); kbl.position.set(-.38, -1.7, .63); KC.add(kbl);
  const kcrate = M(new THREE.BoxGeometry(.45, .45, .45).translate(0, 0, .225), cel417('#8a7a5a', '#3a2c18', null, .2), .004); kcrate.position.set(.42, -2.25, 0); KC.add(kcrate);
  const kcup = M(new THREE.CylinderGeometry(.04, .035, .1, 10).rotateX(Math.PI / 2), steel, .003); kcup.position.set(.42, -2.2, .5); KC.add(kcup);
  S.kaelLamp = new THREE.Mesh(new THREE.BoxGeometry(.3, .12, .06), flatM('#dfe8ff', 1.6)); S.kaelLamp.position.set(X417 + .28, -HW + .3, 2.75); S.kaelLamp.layers.enable(2); add(S.kaelLamp);
  S.kaelL = new THREE.PointLight(hex('#cfe0ff'), 0, 5, 1.6); S.kaelL.position.set(X417 + .28, -HW + .6, 2.5); add(S.kaelL);
  S.cellL = new THREE.PointLight(hex('#9fb8ff'), 0, 4, 1.6); S.cellL.position.set(X417 + .28, HW + 1.2, 2.2); add(S.cellL);
  // chalk arrows on the corridor floor linking the two doors (c04_s018)
  const arT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(250,250,245,.9)'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(40, 128); c.lineTo(470, 128); c.moveTo(400, 70); c.lineTo(470, 128); c.lineTo(400, 186); c.moveTo(110, 70); c.lineTo(40, 128); c.lineTo(110, 186); c.stroke();
    const r = rng(3); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 1 + r() * 2); } });
  S.arrows = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), new THREE.MeshBasicMaterial({ map: arT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); S.arrows.position.set(X417 + .28, 0, .006); S.arrows.rotation.z = Math.PI / 2; S.arrows.visible = false; add(S.arrows);
  const doorsAt = S.doors.filter(d => Math.abs(d.x - X417) < .01);
  const generic = root.children.filter(m => m.isMesh && Math.abs(m.position.x - (X417 + .28)) < .01 && m.position.y < -HW - .5);   // the plain cell + bunk built in the loop
  KC.visible = false; S.kaelLamp.visible = false;
  S.kaelCell = on => { KC.visible = on; S.kaelLamp.visible = on; for (const m of generic) m.visible = !on; };
  S.night = (t, o = {}) => {   // blue night cycle: lamps off, one flickering lamp over Kael's door, a cool fill in 417; both doors shut
    scene.background = hex('#05070d'); scene.fog = S.fog; S.fog.color.set('#1a2238'); S.fog.density = o.fog ?? .03;
    S.hemi.color.set('#9fb4e8'); S.hemi.groundColor.set('#2a3048'); S.hemi.intensity = .55; S.key.color.set('#b8c8ff'); S.key.intensity = .9; S.rim.intensity = .3; S.boardLight.intensity = 0;
    for (const L of S.lamps) L.bulb.material.color.set('#202838'); S.reds.forEach(l => l.intensity = 0); for (const st of S.status) st.material.color.set('#401010');
    const fl = (Math.sin(t * 23) > .85 || Math.sin(t * 2.3 + 1) > .97) ? .35 : 1; S.kaelLamp.material.color.set('#dfe8ff').multiplyScalar(1.6 * fl); S.kaelL.intensity = 7 * fl * (o.kael ?? 1); S.cellL.intensity = 1.6 * (o.cell ?? 1);
    S.sparkL.forEach(l => l.intensity = 0); S.chalkPlane.visible = false; S.arrows.visible = !!o.arrows;
    for (const d of doorsAt) d.door.rotation.z = 0; S.kaelCell(true);
    tkLook(o.base || '#b4c4ea', o.shade || [.34, .38, .56], .15, '#cfe0ff');
  };
  S.restoreDoors = () => { S.kaelCell(false); for (const d of doorsAt) d.door.rotation.z = d.ang; S.arrows.visible = false; S.kaelL.intensity = 0; S.cellL.intensity = 0; };
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !m.userData.mirror) m.layers.enable(1); });
  S.root = root; S.HW = HW; S.HH = HH; S.x417 = X417 + .28; S.bay = [BAY0, BAY1];
  return S;
}
