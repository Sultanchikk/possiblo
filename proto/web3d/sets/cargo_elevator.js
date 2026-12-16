// cargo_elevator (tartarus, BIBLE §4; c05_s001-s007). The open cage elevator in the ring shaft + the shaft itself (s001 crane shot without the cage).
// Clutter list: the cage (a riveted deck plate with two see-through grating panels and a hazard edge, bars on three sides, a solid back panel at +Y
// with the stencil "INDUSTRIAL RINGS · ALL INMATES" and scratched tallies, the top frame with cross beams, the hoist block, the cable rising out of
// frame, a caged bulb, the sliding grid gate on -Y with its track, the old round needle gauge on a post, the call-button panel with the Level Nine
// button, tie-down rings, grime); the shaft: concentric ring decks every 4.5 m (riveted grating, hazard lip, rusty railings, a back wall of panels
// with doors, sodium lamps and pipes, crates and drums, chains hanging from the deck above, under-deck beams), a red glow far below (the core) that
// deepens with depth. Landings: 'punish' (the red-glowing punishment ring right outside the gate, a sign over it, heat glow, grime) and 'tunnel'
// (a dark side tunnel mouth outside the -X bars, a short bridge, bars opened). Live: lamp hum, heat shimmer plane, cable stretch, bulb sway.
// Plan in metres (Z up): the cage deck z 0, centre at origin, 4.4 (X) x 3.2 (Y), bars to z 2.8, top frame z 2.8..3.0, cable from z 3.4 up.
//   Gate on -Y (opening x -1.2..1.2, slides toward +X). Gauge on a post at (-1.9, -1.35, 1.5) facing inward (+Y, a little +X). Call panel (1.95, -1.42, 1.3).
//   Back panel inner face y 1.55 (the stencil at z 1.45). Ring decks: inner lip r 4.0, railing r 4.2 (S.shaftR), deck to r 8.5 (>= 4 m walkable past
//   the railing), back wall r 8.5, spacing S.SP = 4.5. S.depth(d): ring k (k = 0..9, plus two above) sits at z = d * 9 * 4.5 - k * 4.5.
// API: const CE = cargoElevator(); CE.light(t, o) (o.depth 0..1, o.fog, o.base, o.shade); CE.depth(d); CE.gauge(g) 0..20; CE.gaugePos, CE.gaugeN;
//   CE.gate(u) 0 shut .. 1 open; CE.cableStretch(u) 0..1; CE.landing(null | 'punish' | 'tunnel'); CE.cage (group: deck, bars, gate, gauge, cable);
//   CE.shaftR (4.2), CE.SP (4.5), CE.ringZ(i, d) world z of ring deck i (0 = the deck nearest the platform at depth d, 1 = next below, -1 above);
//   CE.callPos (world V3 of the Level Nine button); CE.root.

function cargoElevator() {
  const root = new THREE.Group(); scene.add(root);
  const S = { root, shaftR: 4.2, SP: 4.5 };
  const add = (m, p = root) => { p.add(m); return m; };
  const mono = '"DejaVu Sans Mono", monospace';
  const flip = g2 => { const ix = g2.index.array; for (let i = 0; i < ix.length; i += 3) { const t2 = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t2; } const n = g2.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] = -n[i]; return g2; };
  const pl = (w, h, mat, c, n, up = V3(0, 0, 1), p = root) => { const m = plane(w, h, mat, c, n, up); p.add(m); return m; };
  const decalM = (map, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o));
  // instanced mesh with an instanced ink hull (shares the instance matrices)
  const instInk = (geo, mat, n, ol, p = root) => { const im = new THREE.InstancedMesh(geo, mat, n); im.castShadow = true; im.receiveShadow = true; add(im, p);
    if (ol > 0) { const h2 = new THREE.InstancedMesh(geo, inkMat(ol), n); h2.instanceMatrix = im.instanceMatrix; im.add(h2); } return im; };
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), one = V3(1, 1, 1);

  // ---------------------------------------------------------------- materials and textures
  const steel = cel417('#8b8f95', '#2a2d32', '#585c62', .4), dark = cel417('#3d4046', '#0d0e11', '#23252a', .3), rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .2);
  const yel = cel417('#c9a43a', '#4a3a12', '#8a6e2a', .3);
  const hazT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); }
    const r = rng(51); for (let i = 0; i < 220; i++) { c.fillStyle = `rgba(40,36,30,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 4); } });
  hazT.wrapS = hazT.wrapT = THREE.RepeatWrapping;
  const hazTex = rep => { const t2 = hazT.clone(); t2.needsUpdate = true; t2.repeat.set(rep, 1); return t2; };

  // ================================================================ THE CAGE
  const cage = new THREE.Group(); add(cage); S.cage = cage;
  // deck: plate with two grating panels (alpha-tested holes: the red glow shows through)
  const deckT = texCanvas(1024, 768, (c, w, h) => { const r = rng(5101); c.fillStyle = '#a19b90'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(r() * w, r() * h, 20 + r() * 60, 1); }
    // diamond tread pattern
    for (let y = 8; y < h; y += 22) for (let x = (y / 22 % 2) * 11 + 6; x < w; x += 22) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x, y, 9, 3); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y + 3, 9, 2); }
    c.strokeStyle = 'rgba(12,10,8,.9)'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke();
    for (const [gx, gy] of [[.27, .5], [.73, .5]]) { c.fillStyle = '#2a2622'; c.fillRect(w * gx - 125, h * gy - 125, 250, 250); c.strokeStyle = 'rgba(10,9,8,.9)'; c.lineWidth = 8; c.strokeRect(w * gx - 125, h * gy - 125, 250, 250); }
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 80, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(25,15,8,.42)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    c.strokeStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 90; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 140, y + (r() - .5) * 30); c.stroke(); }
    for (let i = 0; i < 40; i++) { const x = 20 + r() * (w - 40), y = 20 + r() * (h - 40); c.fillStyle = 'rgba(8,7,6,.6)'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } });
  const deckA = texCanvas(1024, 768, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#000';
    for (const [gx, gy] of [[.27, .5], [.73, .5]]) for (let y = -115; y < 115; y += 18) for (let x = -115; x < 115; x += 18) c.fillRect(w * gx + x, h * gy + y, 11, 11); });
  deckA.colorSpace = THREE.NoColorSpace;
  const deckM = cel417('#b0aa9e', '#2e2c29', '#5e5a53', 0, deckT); deckM.alphaMap = deckA; deckM.alphaTest = .5; deckM.side = THREE.DoubleSide;
  S.deck = add(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), deckM), cage); S.deck.receiveShadow = true;
  // under-deck frame (beams) + hazard lip
  for (const y of [-1.55, -.55, .55, 1.55]) { const b = add(M(new THREE.BoxGeometry(4.4, .12, .3).translate(0, 0, -.16), dark, .005), cage); b.position.y = y; }
  for (const x of [-2.15, 2.15]) { const b = add(M(new THREE.BoxGeometry(.12, 3.2, .3).translate(0, 0, -.16), dark, .005), cage); b.position.x = x; }
  const lipM = cel417('#ffffff', '#5a4a26', null, 0, hazTex(10));
  pl(4.4, .3, lipM, V3(0, -1.605, -.15), V3(0, -1, 0), V3(0, 0, 1), cage);
  // posts and bars (instanced): corners, +X / -X / +Y sides; -X bars split so the tunnel landing can open a section
  const postG = new THREE.BoxGeometry(.12, .12, 3.0).translate(0, 0, 1.5);
  for (const [x, y] of [[-2.15, -1.55], [2.15, -1.55], [-2.15, 1.55], [2.15, 1.55], [-1.25, -1.55], [1.25, -1.55]]) { const p = add(M(postG, yel, .006), cage); p.position.set(x, y, 0); }
  const barG = new THREE.CylinderGeometry(.018, .018, 2.75, 6).rotateX(Math.PI / 2).translate(0, 0, 1.43);
  const barsMain = [], barsTun = [];
  for (let x = -1.95; x < 2.1; x += .2) barsMain.push([x, 1.62]);
  for (const x of [-2.0, -1.8, -1.6, -1.4, 1.4, 1.6, 1.8, 2.0]) barsMain.push([x, -1.6]);
  for (let y = -1.35; y < 1.5; y += .2) { barsMain.push([2.18, y]); (Math.abs(y) < .65 ? barsTun : barsMain).push([-2.18, y]); }
  const fillBars = (list, im) => { list.forEach(([x, y], i) => { m4.makeTranslation(x, y, 0); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; };
  const barM = cel417('#7d8288', '#1e2023', '#4a4e54', .5);
  fillBars(barsMain, instInk(barG, barM, barsMain.length, .004, cage)); S.barsTun = instInk(barG, barM, barsTun.length, .004, cage); fillBars(barsTun, S.barsTun);
  // rails (horizontal) along the three barred sides
  const rail = (x0, y0, x1, y1, z) => { const L2 = Math.hypot(x1 - x0, y1 - y0), r2 = add(M(new THREE.BoxGeometry(L2, .06, .06), yel, .004), cage); r2.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); r2.rotation.z = Math.atan2(y1 - y0, x1 - x0); return r2; };
  for (const z of [.12, 1.1, 2.82]) { rail(-2.15, 1.6, 2.15, 1.6, z); rail(2.18, -1.55, 2.18, 1.55, z); }
  S.tunRails = [rail(-2.18, -1.55, -2.18, -.7, 1.1), rail(-2.18, .7, -2.18, 1.55, 1.1)]; S.tunRailFull = rail(-2.18, -.7, -2.18, .7, 1.1);
  for (const z of [.12, 2.82]) rail(-2.18, -1.55, -2.18, 1.55, z);
  // back panel (+Y): solid sheet, stencil, scratched tallies, a notice
  const backT = texCanvas(1024, 512, (c, w, h) => { const r = rng(5102); c.fillStyle = '#8a8478'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { const x0 = i * w / 4; c.strokeStyle = 'rgba(12,10,8,.85)'; c.lineWidth = 5; c.strokeRect(x0 + 3, 3, w / 4 - 6, h - 6); for (let k = 0; k < 6; k++) for (const yy of [14, h - 14]) { c.fillStyle = 'rgba(10,9,8,.6)'; c.beginPath(); c.arc(x0 + 14 + k * (w / 4 - 28) / 5, yy, 4.5, 0, 7); c.fill(); } }
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(r() * w, r() * h, 20 + r() * 60, 1); }
    for (let i = 0; i < 30; i++) { const x = r() * w, L2 = 40 + r() * 200, gg = c.createLinearGradient(0, 20, 0, 20 + L2); gg.addColorStop(0, 'rgba(110,55,22,.4)'); gg.addColorStop(1, 'rgba(110,55,22,0)'); c.fillStyle = gg; c.fillRect(x, 20, 3 + r() * 8, L2); }
    // hand-scratched tallies and a crossed-out name low on the panel
    c.strokeStyle = 'rgba(235,230,215,.55)'; c.lineWidth = 2.5; for (let k = 0; k < 4; k++) { const x0 = 70 + k * 46; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(x0 + q * 8, h - 120); c.lineTo(x0 + q * 8 + 2, h - 80); c.stroke(); } c.beginPath(); c.moveTo(x0 - 4, h - 90); c.lineTo(x0 + 32, h - 112); c.stroke(); }
    const gb = c.createLinearGradient(0, h * .7, 0, h); gb.addColorStop(0, 'rgba(20,14,10,0)'); gb.addColorStop(1, 'rgba(20,14,10,.55)'); c.fillStyle = gb; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h; c.fillStyle = `rgba(255,255,255,${.4 + r() * .4})`; c.beginPath(); for (let e = 0; e < 6; e++) { const a = e / 6 * 7, rr = 2 + r() * 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); } });
  const back = add(M(new THREE.BoxGeometry(4.3, .06, 2.3).translate(0, 0, 1.2), cel417('#9a9488', '#2b2924', '#5a564e', 0, backT), .006), cage); back.position.y = 1.6;
  const backFace = pl(4.3, 2.3, cel417('#9a9488', '#2b2924', '#5a564e', 0, backT), V3(0, 1.565, 1.2), V3(0, -1, 0), V3(0, 0, 1), cage);
  const stT = texCanvas(2048, 256, (c, w, h) => { const r = rng(5103); c.clearRect(0, 0, w, h); c.font = `900 124px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(240,236,226,.95)'; c.fillText('INDUSTRIAL RINGS · ALL INMATES', w / 2, h / 2 + 6);
    c.globalCompositeOperation = 'destination-out'; for (let x = 30; x < w; x += 74) c.fillRect(x, h * .47, 6, h * .07); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); }
    c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 30; i++) { const x = r() * w; c.fillStyle = 'rgba(240,236,226,.35)'; c.fillRect(x, h * .72 + r() * 10, 2, 20 + r() * 40); } });
  S.stencil = pl(4.0, .5, decalM(stT), V3(0, 1.555, 1.75), V3(0, -1, 0), V3(0, 0, 1), cage);
  // tie-down rings on the deck
  for (const [x, y] of [[-1.8, 1.2], [1.8, 1.2], [-1.8, -1.0], [1.8, -1.0], [0, 1.3]]) { const t2 = add(M(new THREE.TorusGeometry(.06, .014, 6, 12).rotateX(Math.PI / 2), steel, .002), cage); t2.position.set(x, y, .03); }
  // top frame, cross beams, hoist block, cable (with the stretch segment), caged bulb
  for (const [x0, y0, x1, y1] of [[-2.15, -1.55, 2.15, -1.55], [-2.15, 1.55, 2.15, 1.55], [-2.15, -1.55, -2.15, 1.55], [2.15, -1.55, 2.15, 1.55], [-2.15, 0, 2.15, 0], [0, -1.55, 0, 1.55]]) {
    const L2 = Math.hypot(x1 - x0, y1 - y0), b = add(M(new THREE.BoxGeometry(L2, .16, .2), yel, .006), cage); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, 2.92); b.rotation.z = Math.atan2(y1 - y0, x1 - x0); }
  const hoist = add(M(new THREE.BoxGeometry(.6, .5, .45).translate(0, 0, 3.2), dark, .008), cage);
  const sheave = add(M(new THREE.CylinderGeometry(.22, .22, .12, 18).rotateZ(Math.PI / 2).translate(0, 0, 3.55), steel, .005), cage);
  const cabM = cel417('#5a5d62', '#151618', null, .6);
  const cableLow = add(M(new THREE.CylinderGeometry(.03, .03, .6, 8).rotateX(Math.PI / 2).translate(0, 0, .3), cabM, .003), cage); cableLow.position.z = 3.45;
  S.cableSeg = add(M(new THREE.CylinderGeometry(.03, .03, 1, 8).rotateX(Math.PI / 2).translate(0, 0, .5), cabM, .003), cage); S.cableSeg.position.z = 4.05;
  S.cableUp = add(M(new THREE.CylinderGeometry(.03, .03, 60, 8).rotateX(Math.PI / 2).translate(0, 0, 30), cabM, .003), cage); S.cableUp.position.z = 5.05;
  // fray strands on the stretch segment (show as it stretches)
  S.frays = [0, 1, 2, 3].map(i => { const f = add(new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .22, 4).translate(0, .11, 0), cabM), S.cableSeg); f.position.set(0, 0, .4 + i * .08); f.rotation.set(0, 0, i * 1.7); f.rotation.x = .9; f.visible = false; return f; });
  S.cableStretch = u => { u = clamp(u, 0, 1); const L2 = 1 + .35 * u, r2 = 1 - .45 * u; S.cableSeg.scale.set(r2, r2, L2); S.cableUp.position.z = 4.05 + L2; S.frays.forEach((f, i) => f.visible = u > .3 + i * .15); };
  S.cableStretch(0);
  const bulbCage = add(M(new THREE.CylinderGeometry(.1, .1, .16, 10, 1, true).rotateX(Math.PI / 2), dark, .003), cage); bulbCage.position.set(.9, .5, 2.72); bulbCage.material.side = THREE.DoubleSide;
  S.bulb = add(new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), flatM('#ffc060', 2)), cage); S.bulb.position.set(.9, .5, 2.72); S.bulb.layers.enable(2);
  S.bulbL = add(new THREE.PointLight(hex('#ffb050'), 6, 6, 1.4), cage); S.bulbL.position.set(.9, .5, 2.55);
  // gate: a sliding grid on -Y (track on the top frame), slides toward +X behind the fixed bars
  S.gateG = new THREE.Group(); add(S.gateG, cage);
  const gx0 = -1.2, gw = 2.4;
  for (let x = 0; x <= gw + 1e-6; x += .2) { const b = add(M(new THREE.BoxGeometry(.035, .035, 2.4).translate(0, 0, 1.25), barM, .003), S.gateG); b.position.set(gx0 + x, 0, 0); }
  for (const z of [.1, .9, 1.7, 2.45]) { const b = add(M(new THREE.BoxGeometry(gw + .05, .05, .05), yel, .004), S.gateG); b.position.set(gx0 + gw / 2, 0, z); }
  for (const s of [-1, 1]) { const b = add(M(new THREE.BoxGeometry(1.7, .03, .03), barM, .003), S.gateG); b.position.set(gx0 + gw / 2 + s * .6, 0, 1.3); b.rotation.y = s * .55; }
  const gateHaz = pl(.12, 2.3, cel417('#ffffff', '#5a4a26', null, 0, hazTex(1)), V3(gx0 - .03, 0, 1.25), V3(-1, 0, 0), V3(0, 0, 1), S.gateG);
  const track = add(M(new THREE.BoxGeometry(5.2, .1, .08), dark, .004), cage); track.position.set(1.0, -1.66, 2.62);
  S.gateG.position.y = -1.66;
  S.gate = u => { S.gateG.position.x = clamp(u, 0, 1) * 2.35; };
  S.gate(0);
  // the gauge on a post at the -X,-Y corner, facing inward
  S.gaugePos = V3(-1.9, -1.35, 1.5); S.gaugeN = V3(.35, 1, 0).normalize();
  const gpost = add(M(new THREE.BoxGeometry(.08, .08, 1.5).translate(0, 0, .75), dark, .004), cage); gpost.position.set(-1.98, -1.43, 0);
  const GG = new THREE.Group(); add(GG, cage); GG.position.copy(S.gaugePos); GG.up.set(0, 0, 1); GG.lookAt(S.gaugePos.clone().add(S.gaugeN));
  add(M(new THREE.CylinderGeometry(.2, .2, .1, 28).rotateX(Math.PI / 2).translate(0, 0, -.05), cel417('#3a3c41', '#0b0c0e', null, .5), .004), GG);
  add(M(new THREE.TorusGeometry(.19, .022, 8, 36), cel417('#b9a46a', '#4a3a16', null, .6), .003), GG);
  const gT = texCanvas(512, 512, (c, w, h) => { const r = rng(5104), C = w / 2; c.fillStyle = '#e2dac2'; c.beginPath(); c.arc(C, C, C, 0, 7); c.fill();
    const g2 = c.createRadialGradient(C, C, C * .3, C, C, C); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(70,50,25,.4)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    const ang = g => .75 * Math.PI + g / 20 * 1.5 * Math.PI;
    c.strokeStyle = 'rgba(195,30,25,.9)'; c.lineWidth = 24; c.beginPath(); c.arc(C, C, C * .8, ang(10), ang(20)); c.stroke();
    for (let g = 0; g <= 20; g++) { const a = ang(g), big = [2, 5, 10, 20].includes(g); c.strokeStyle = '#141414'; c.lineWidth = big ? 9 : 3.5; c.beginPath(); c.moveTo(C + Math.cos(a) * C * (big ? .64 : .74), C + Math.sin(a) * C * (big ? .64 : .74)); c.lineTo(C + Math.cos(a) * C * .88, C + Math.sin(a) * C * .88); c.stroke();
      if (big) { c.fillStyle = '#141414'; c.font = `900 50px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(g + 'G', C + Math.cos(a) * C * .45, C + Math.sin(a) * C * .45); } }
    c.fillStyle = '#141414'; c.font = `900 120px ${mono}`; c.textAlign = 'center'; c.fillText('G', C, C + 135); c.font = `700 22px ${mono}`; c.fillText('LIFT LOAD', C, C + 185);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(60,45,25,${r() * .2})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); }
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(C, C, C * .93, -2.6, -2.0); c.stroke(); });
  add(new THREE.Mesh(new THREE.CircleGeometry(.18, 36), cel417('#ffffff', '#6a6458', null, 0, gT)), GG).position.z = .004;
  S.gNeedle = new THREE.Group(); add(S.gNeedle, GG); S.gNeedle.position.z = .016;
  add(new THREE.Mesh(new THREE.BoxGeometry(.16, .012, .005).translate(.06, 0, 0), new THREE.MeshBasicMaterial({ color: hex('#d81e18') })), S.gNeedle);
  add(M(new THREE.CylinderGeometry(.02, .02, .012, 12).rotateX(Math.PI / 2), cel417('#1a1a1c', '#050505', null, .4), .002), S.gNeedle);
  S.gauge = g => { S.gNeedle.rotation.z = -(.75 * Math.PI + clamp(g, 0, 20) / 20 * 1.5 * Math.PI); S.g = g; };
  S.gauge(2);
  // call-button panel at the +X,-Y post, facing inward: levels 1..8 and the big red Level Nine button
  const cpos = V3(1.98, -1.42, 1.3), cn = V3(-.5, 1, 0).normalize(), CP = new THREE.Group(); add(CP, cage); CP.position.copy(cpos); CP.up.set(0, 0, 1); CP.lookAt(cpos.clone().add(cn));
  add(M(new THREE.BoxGeometry(.26, .5, .08).translate(0, 0, -.04), cel417('#5d6268', '#16181b', null, .3, tkPlate('#5d6268', 5105, { chips: 80 })), .004), CP);
  const cpT = texCanvas(256, 512, (c, w, h) => { c.fillStyle = '#23252a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8e2d0'; c.font = `900 30px ${mono}`; c.textAlign = 'center'; c.fillText('LEVEL', w / 2, 40);
    for (let i = 0; i < 8; i++) { const x = 70 + (i % 2) * 116, y = 90 + Math.floor(i / 2) * 70; c.fillStyle = '#9a9ea4'; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); c.fillStyle = '#16171a'; c.font = `900 28px ${mono}`; c.fillText(String(i + 1), x, y + 10); }
    c.fillStyle = '#e8e2d0'; c.font = `900 26px ${mono}`; c.fillText('NINE: AUTH', w / 2, 400); });
  pl(.24, .48, cel417('#ffffff', '#4a4a4a', null, 0, cpT), V3(), V3(0, 0, 1), V3(0, 1, 0), CP).position.z = .002;
  S.nine = add(M(new THREE.CylinderGeometry(.045, .05, .04, 16).rotateX(Math.PI / 2), flatM('#d02018', 1.2), .003), CP); S.nine.position.set(0, -.17, .02); S.nine.layers.enable(2);
  CP.updateMatrixWorld(true); S.callPos = CP.localToWorld(V3(0, -.17, .04));

  // ================================================================ THE SHAFT: scrolling ring decks
  const shaft = new THREE.Group(); add(shaft); S.shaft = shaft;
  const RI = 4.0, RA = S.shaftR, RO = 8.5, SP = S.SP, NR = 10, KMIN = -2;
  const ringDeckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(5106); c.fillStyle = '#958e82'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, 252, 252);
      if ((i + j) % 2 === 0) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; for (let k = 12; k < 252; k += 14) { c.beginPath(); c.moveTo(x + k, y + 6); c.lineTo(x + k, y + 250); c.stroke(); } }
      for (const [bx, by] of [[14, 14], [242, 14], [14, 242], [242, 242]]) { c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.arc(x + bx, y + by, 6, 0, 7); c.fill(); } }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 110, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(25,15,8,.4)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 50, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(120,60,24,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    c.strokeStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 120; i++) { c.lineWidth = 1 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 120, y + (r() - .5) * 20); c.stroke(); } });
  ringDeckT.wrapS = ringDeckT.wrapT = THREE.RepeatWrapping; ringDeckT.repeat.set(4, 4);
  const ringWallT = texCanvas(1024, 512, (c, w, h) => { const r = rng(5107); c.fillStyle = '#7e776c'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { const x0 = i * 256; c.strokeStyle = 'rgba(10,9,8,.85)'; c.lineWidth = 5; c.strokeRect(x0 + 3, 3, 250, h - 6);
      if (i === 1) { c.fillStyle = '#3a3a3c'; c.fillRect(x0 + 70, h * .38, 116, h * .62 - 4); c.strokeStyle = 'rgba(10,9,8,.9)'; c.strokeRect(x0 + 70, h * .38, 116, h * .62 - 4); c.fillStyle = 'rgba(220,170,40,.8)'; c.fillRect(x0 + 70, h * .38 - 14, 116, 10); c.fillStyle = 'rgba(240,236,226,.8)'; c.font = `900 26px ${mono}`; c.fillText('R-' + (2 + Math.floor(r() * 7)), x0 + 96, h * .38 + 40); }
      if (i === 3) { c.fillStyle = 'rgba(240,236,226,.75)'; c.font = `900 44px ${mono}`; c.fillText('2G', x0 + 30, 120); c.font = `700 24px ${mono}`; c.fillText('HAUL LINE', x0 + 30, 160); } }
    for (let i = 0; i < 24; i++) { const x = r() * w, L2 = 40 + r() * 220, gg = c.createLinearGradient(0, 30, 0, 30 + L2); gg.addColorStop(0, `rgba(120,58,22,${.3 + r() * .3})`); gg.addColorStop(1, 'rgba(120,58,22,0)'); c.fillStyle = gg; c.fillRect(x, 30, 3 + r() * 9, L2); }
    // pipes painted along the top
    for (const y of [40, 62]) { c.fillStyle = '#4a4440'; c.fillRect(0, y, w, 14); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, y + 2, w, 3); }
    const gb = c.createLinearGradient(0, h * .75, 0, h); gb.addColorStop(0, 'rgba(18,14,10,0)'); gb.addColorStop(1, 'rgba(18,14,10,.6)'); c.fillStyle = gb; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(${r() < .5 ? '10,8,6' : '220,214,200'},${r() * .15})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } });
  ringWallT.wrapS = THREE.RepeatWrapping; ringWallT.repeat.set(-14, 1);
  const ringDeckM = cel417('#a39c90', '#2c2925', '#5b564e', 0, ringDeckT), ringWallM = cel417('#8f887c', '#26231f', '#514c44', 0, ringWallT);
  const underM = cel417('#5c564e', '#141210', null, 0);
  const lipRingM = cel417('#ffffff', '#5a4a26', null, 0, (() => { const t2 = hazT.clone(); t2.needsUpdate = true; t2.repeat.set(30, 1); return t2; })());
  const deckG = new THREE.RingGeometry(RI, RO, 72, 1), underG = new THREE.RingGeometry(RI, RO, 72, 1).rotateX(Math.PI);
  const lipG = new THREE.CylinderGeometry(RI, RI, .45, 72, 1, true).rotateX(Math.PI / 2).translate(0, 0, -.225);
  const wallG = flip(new THREE.CylinderGeometry(RO, RO, SP - .45, 72, 1, true).rotateX(Math.PI / 2).translate(0, 0, (SP - .45) / 2));
  const GAP = .36, railG = new THREE.TorusGeometry(RA, .035, 6, 96, Math.PI * 2 - 2 * GAP).rotateZ(Math.PI + GAP), railG2 = new THREE.TorusGeometry(RA, .022, 5, 96, Math.PI * 2 - 2 * GAP).rotateZ(Math.PI + GAP);   /* every ring has a gangway gap at -X (the tunnel side) */
  S.rings = [];
  const ringMats = { deck: ringDeckM, wall: ringWallM, under: underM, lip: lipRingM, rail: cel417('#a8743a', '#3a200c', '#6a4420', .4) };
  const mkRing = (k, mats) => { const G = new THREE.Group(); add(G, shaft); G.position.z = -k * SP;
    add(new THREE.Mesh(deckG, mats.deck), G).receiveShadow = true;
    const u = add(new THREE.Mesh(underG, mats.under), G); u.position.z = -.45;
    add(new THREE.Mesh(lipG, mats.lip), G);
    add(new THREE.Mesh(wallG, mats.wall), G).receiveShadow = true;
    const r1 = add(M(railG, mats.rail, .004), G); r1.position.z = 1.05; const r2 = add(new THREE.Mesh(railG2, mats.rail), G); r2.position.z = .55;
    S.rings.push({ k, G }); return G; };
  for (let k = KMIN; k < NR + 2; k++) mkRing(k, ringMats);
  // instanced per-ring repeats: railing posts, under-deck beams, wall lamps, crates, drums
  const NK = NR + 2 - KMIN, ks = Array.from({ length: NK }, (_, i) => KMIN + i);
  const postIM = instInk(new THREE.CylinderGeometry(.03, .03, 1.05, 6).rotateX(Math.PI / 2).translate(0, 0, .525), ringMats.rail, NK * 36, .003, shaft);
  const beamIM = instInk(new THREE.BoxGeometry(RO - RI, .18, .3).translate((RO + RI) / 2, 0, -.6), dark, NK * 18, .004, shaft);
  const lampIM = new THREE.InstancedMesh(new THREE.SphereGeometry(.16, 10, 8), flatM('#ffc060', 2.2), NK * 10); add(lampIM, shaft); lampIM.layers.enable(2);
  const lampHoodIM = instInk(new THREE.CylinderGeometry(.08, .26, .16, 12).rotateX(Math.PI / 2), dark, NK * 10, .003, shaft);
  const crateT = texCanvas(256, 256, (c, w, h) => { const r = rng(5108); c.fillStyle = '#8a7a5a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.moveTo(6, 6); c.lineTo(w - 6, h - 6); c.stroke();
    c.fillStyle = 'rgba(240,236,226,.9)'; c.font = `900 40px ${mono}`; c.fillText('R-7 ORE', 30, 140); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .2})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 1 + r() * 3); } });
  const crateIM = instInk(new THREE.BoxGeometry(1, 1, 1).rotateX(Math.PI / 2).translate(0, 0, .5), cel417('#ffffff', '#4a4030', null, .2, crateT), NK * 6, .006, shaft);
  const drumIM = instInk(new THREE.CylinderGeometry(.3, .3, .9, 14).rotateX(Math.PI / 2).translate(0, 0, .45), rust, NK * 4, .005, shaft);
  { const r = rng(5109); let ip = 0, ib = 0, il = 0, ic = 0, id = 0;
    for (const k of ks) { const z = -k * SP, a0 = r() * 7;
      for (let i = 0; i < 36; i++) { let a = i / 36 * Math.PI * 2; if (Math.abs(a - Math.PI) < GAP) a = Math.PI + (i % 2 ? GAP : -GAP); m4.makeTranslation(Math.cos(a) * RA, Math.sin(a) * RA, z); postIM.setMatrixAt(ip++, m4); }
      for (let i = 0; i < 18; i++) { q4.setFromAxisAngle(V3(0, 0, 1), i / 18 * Math.PI * 2 + a0); m4.compose(V3(0, 0, z), q4, one); beamIM.setMatrixAt(ib++, m4); }
      for (let i = 0; i < 10; i++) { const a = a0 + i / 10 * Math.PI * 2; m4.makeTranslation(Math.cos(a) * (RO - .2), Math.sin(a) * (RO - .2), z + 3.2); lampIM.setMatrixAt(il, m4); q4.setFromAxisAngle(V3(0, 0, 1), 0); m4.compose(V3(Math.cos(a) * (RO - .2), Math.sin(a) * (RO - .2), z + 3.32), q4, one); lampHoodIM.setMatrixAt(il++, m4); }
      for (let i = 0; i < 6; i++) { const a = a0 + r() * 7, rr = 7.2 + r() * .7, s = .7 + r() * .5; q4.setFromAxisAngle(V3(0, 0, 1), a + r() * .4); m4.compose(V3(Math.cos(a) * rr, Math.sin(a) * rr, z + (i === 5 ? .9 : 0)), q4, V3(s, s, s)); crateIM.setMatrixAt(ic++, m4); }
      for (let i = 0; i < 4; i++) { const a = a0 + 1 + r() * 7, rr = 7.6 + r() * .4; m4.makeTranslation(Math.cos(a) * rr, Math.sin(a) * rr, z); drumIM.setMatrixAt(id++, m4); } }
    for (const im of [postIM, beamIM, lampIM, lampHoodIM, crateIM, drumIM]) im.instanceMatrix.needsUpdate = true; }
  // chains hanging from the under-deck beams near the shaft (instanced links)
  const linkG = new THREE.TorusGeometry(.06, .017, 6, 10).scale(1, 1.5, 1), chainPts = [];
  { const r = rng(5110); for (const k of ks) for (let c2 = 0; c2 < 4; c2++) { const a = r() * 7, rr = 4.6 + r() * 1.6, top = -k * SP - .55, L2 = 1.2 + r() * 2.2, n = Math.round(L2 / .16), x = Math.cos(a) * rr, y = Math.sin(a) * rr, loop = r() < .35;
      for (let i = 0; i < n; i++) { const u = i / (n - 1); let p = V3(x, y, top - u * L2); if (loop) { const b = Math.sin(u * Math.PI); p = V3(x + Math.cos(a + 1.57) * u * 1.4, y + Math.sin(a + 1.57) * u * 1.4, top - b * L2 * .6); }
        chainPts.push([p, i % 2]); } } }
  const chainIM = new THREE.InstancedMesh(linkG, cel417('#8a8e94', '#26282c', '#585c62', .6), chainPts.length); add(chainIM, shaft); chainIM.castShadow = true;
  chainPts.forEach(([p, odd], i) => { q4.setFromAxisAngle(V3(0, 0, 1), odd ? Math.PI / 2 : 0); m4.compose(p, q4, one); chainIM.setMatrixAt(i, m4); }); chainIM.instanceMatrix.needsUpdate = true;
  // the core far below: a red glow disc + haze, and a dark sheath wall of the shaft between rings (outside the ring walls nothing shows)
  const bottomZ = -(NR + 2) * SP - 4;
  S.core = add(new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: hex('#ff3a14').multiplyScalar(1.4), toneMapped: false })), shaft); S.core.position.z = bottomZ; S.core.layers.enable(2);
  const hazeT = texCanvas(256, 256, (c, w, h) => { const g2 = c.createRadialGradient(128, 128, 0, 128, 128, 128); g2.addColorStop(0, 'rgba(255,90,40,.6)'); g2.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  S.coreHaze = [0, 1, 2].map(i => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ map: hazeT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })), shaft); m.position.z = bottomZ + 3 + i * 5; m.layers.enable(2); return m; });
  S.ringZ = (i, d = S.d || 0) => { const off = d * (NR - 1) * SP, k0 = Math.round(off / SP); return off - (k0 + i) * SP; };
  S.depth = d => { d = clamp(d, 0, 1); S.d = d; shaft.position.z = d * (NR - 1) * SP;
    for (const R of S.rings) { const z = shaft.position.z - R.k * SP; R.G.visible = z > -34 && z < 30 && !(S.hideNear && Math.abs(z) < 2.2); } };

  // ================================================================ LANDINGS
  // 'punish': the red-glowing punishment ring at the platform level (replaces the nearest scrolling ring), a sign over the gate side
  S.punG = new THREE.Group(); add(S.punG); S.punG.visible = false;
  const punDeckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(5111); c.fillStyle = '#6a5a50'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 5; c.strokeRect(x + 2, y + 2, 252, 252); if ((i + j) % 2) { c.fillStyle = '#ff4a1a'; for (let k = 20; k < 236; k += 22) c.fillRect(x + k, y + 30, 8, 196); } }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 120, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(10,6,4,.55)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '10,8,6' : '255,140,90'},${r() * .2})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } });
  punDeckT.wrapS = punDeckT.wrapT = THREE.RepeatWrapping; punDeckT.repeat.set(4, 4);
  const punMats = { deck: cel417('#b08878', '#2c1410', '#5a3028', 0, punDeckT), wall: cel417('#8a5a4a', '#240c08', '#4a2218', 0, ringWallT), under: underM, lip: lipRingM, rail: cel417('#8a3a2a', '#2a0c06', null, .4) };
  { const G = mkRing(0, punMats); S.rings.pop(); shaft.remove(G); add(G, S.punG); G.position.z = 0; }
  const glowStripT = texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(255,60,20,0)'); g2.addColorStop(.5, 'rgba(255,120,60,1)'); g2.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + .1, m = add(new THREE.Mesh(new THREE.PlaneGeometry(.35, 3.6), new THREE.MeshBasicMaterial({ map: glowStripT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })), S.punG);
    m.position.set(Math.cos(a) * 6.3, Math.sin(a) * 6.3, .01); m.rotation.z = a - Math.PI / 2; m.layers.enable(2); }
  const heatT = texCanvas(256, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, h, 0, 0); g2.addColorStop(0, 'rgba(255,80,30,.55)'); g2.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  S.heat = [0, 1, 2].map(i => { const a = -Math.PI / 2 + (i - 1) * .55, m = add(new THREE.Mesh(new THREE.PlaneGeometry(4.5, 3.2), new THREE.MeshBasicMaterial({ map: heatT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide })), S.punG);
    m.position.set(Math.cos(a) * 6.4, Math.sin(a) * 6.4, 1.6); m.rotation.set(Math.PI / 2, 0, a + Math.PI / 2); m.layers.enable(2); return m; });
  const signT = texCanvas(1024, 192, (c, w, h) => { const r = rng(5112); c.fillStyle = '#16171a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9a31c'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = '#ff3a22'; c.font = `900 96px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff3a22'; c.shadowBlur = 16; c.fillText('PUNISHMENT LEVEL', w / 2, h / 2 + 4); c.shadowBlur = 0;
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(0,0,0,${r() * .5})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } });
  const signBar = add(M(new THREE.BoxGeometry(5.6, .14, .14), dark, .005), S.punG); signBar.position.set(0, -4.25, 3.75);
  for (const x of [-2.2, 2.2]) { const ch = add(M(new THREE.BoxGeometry(.04, .04, .6), steel, .002), S.punG); ch.position.set(x, -4.25, 3.4); }
  const sign = add(M(new THREE.BoxGeometry(4.8, .1, .9), dark, .006), S.punG); sign.position.set(0, -4.3, 2.75);
  S.sign = pl(4.7, .86, new THREE.MeshBasicMaterial({ map: signT, toneMapped: false }), V3(0, -4.24, 2.75), V3(0, 1, 0), V3(0, 0, 1), S.punG); S.sign.layers.enable(2);
  S.punL = add(new THREE.PointLight(hex('#ff3a18'), 0, 10, 1.3), S.punG); S.punL.position.set(0, -6, 1.2);
  // a gangway from the gate to the punishment ring (flush with the deck)
  const gw2 = add(M(new THREE.BoxGeometry(2.4, 2.5, .12).translate(0, 0, -.06), cel417('#6a5a50', '#1c120e', null, 0, punDeckT), .005), S.punG); gw2.position.set(0, -2.85, 0);
  // 'tunnel': a dark side tunnel mouth outside the -X bars; bridge, tube with ribs, a dying lamp deep inside
  S.tunG = new THREE.Group(); add(S.tunG); S.tunG.visible = false;
  const bridge = add(M(new THREE.BoxGeometry(2.2, 1.4, .12).translate(0, 0, -.06), cel417('#8a8478', '#22201c', null, 0, ringDeckT), .005), S.tunG); bridge.position.set(-3.3, 0, 0);
  for (const y of [-.7, .7]) { const r1 = add(M(new THREE.BoxGeometry(2.2, .04, .04), rust, .003), S.tunG); r1.position.set(-3.3, y, 1.0); for (const x of [-2.3, -3.3, -4.3]) { const p = add(M(new THREE.BoxGeometry(.04, .04, 1), rust, .002), S.tunG); p.position.set(x, y, .5); } }
  const tubeM = cel417('#47423c', '#0c0b0a', '#211e1b', 0, tkPlate('#5e5850', 5113, { chips: 120 }));
  const tube = add(new THREE.Mesh(flip(new THREE.CylinderGeometry(1.35, 1.35, 4, 24, 1, true, 0, Math.PI * 2).rotateZ(Math.PI / 2).translate(-6.4, 0, 1.2)), tubeM), S.tunG);
  const tfloor = add(new THREE.Mesh(new THREE.PlaneGeometry(4, 1.9).translate(-6.4, 0, .02), cel417('#4a4640', '#100e0c', null, 0, ringDeckT)), S.tunG);
  for (let x = -4.9; x > -8.4; x -= 1.1) { const rb = add(M(new THREE.TorusGeometry(1.3, .07, 6, 24).rotateY(Math.PI / 2), dark, .004), S.tunG); rb.position.set(x, 0, 1.2); }
  const mouthT = texCanvas(512, 512, (c, w, h) => { const r = rng(5114); c.fillStyle = '#5a5248'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '10,8,6' : '200,190,170'},${r() * .25})`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); }
    for (let i = 0; i < 20; i++) { const x = r() * w, L2 = 60 + r() * 200, gg = c.createLinearGradient(0, 0, 0, L2); gg.addColorStop(0, 'rgba(110,55,22,.45)'); gg.addColorStop(1, 'rgba(110,55,22,0)'); c.fillStyle = gg; c.fillRect(x, 0, 4 + r() * 8, L2); } });
  const mouth = add(M(new THREE.TorusGeometry(1.45, .22, 8, 28).rotateY(Math.PI / 2), cel417('#7a7064', '#1e1a16', null, .2, mouthT), .008), S.tunG); mouth.position.set(-4.45, 0, 1.2);
  const mouthWall = add(new THREE.Mesh(new THREE.RingGeometry(1.5, 3.4, 32, 1).rotateY(Math.PI / 2), cel417('#6a6258', '#1a1612', null, 0, mouthT)), S.tunG); mouthWall.position.set(-4.5, 0, 1.2);
  const tdark = add(new THREE.Mesh(new THREE.CircleGeometry(1.4, 24).rotateY(Math.PI / 2), flatM('#020202')), S.tunG); tdark.position.set(-8.3, 0, 1.2);
  S.tunLamp = add(new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), flatM('#ffb070', 1.4)), S.tunG); S.tunLamp.position.set(-7.2, 0, 2.35); S.tunLamp.layers.enable(2);
  S.tunL = add(new THREE.PointLight(hex('#ffb070'), 0, 4, 1.8), S.tunG); S.tunL.position.set(-7.2, 0, 2.1);
  S.landing = kind => { S.land = kind || null; S.punG.visible = kind === 'punish'; S.tunG.visible = kind === 'tunnel'; S.barsTun.visible = S.tunRailFull.visible = kind !== 'tunnel'; S.hideNear = kind === 'punish'; S.depth(S.d || 0); };
  S.landing(null);

  // ================================================================ LIGHT
  S.hemi = add(new THREE.HemisphereLight(0xffe0b0, 0x7a2a1a, .6));
  S.key = add(new THREE.DirectionalLight(0xffd8a0, 1.5)); S.key.position.set(-5, -7, 14); S.key.target.position.set(0, 0, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0005;
  S.up = add(new THREE.DirectionalLight(0xff4a22, .8)); S.up.position.set(1, -2, -12); S.up.target.position.set(0, 0, 1); add(S.up.target);
  S.below = add(new THREE.PointLight(hex('#ff3a18'), 6, 14, 1.2)); S.below.position.set(0, 0, -2.5);
  S.ringL = [0, 1, 2].map(() => add(new THREE.PointLight(hex('#ffb050'), 0, 10, 1.4)));
  S.fog = new THREE.FogExp2(hex('#8a4a32'), .03);
  S.light = (t, o = {}) => {
    if (o.depth !== undefined) S.depth(o.depth); const d = S.d || 0, pun = S.land === 'punish';
    const amber = hex('#ffc070'), red = hex('#ff2a14'), mixC = (a, b, u) => a.clone().lerp(b, u);
    scene.background = mixC(hex('#2a1810'), hex('#2a0604'), d); scene.fog = S.fog; S.fog.color.copy(mixC(hex('#9a6038'), hex('#8a1c10'), d)); S.fog.density = o.fog ?? (.022 + .012 * d);
    S.key.color.copy(mixC(hex('#ffdcae'), hex('#ffb090'), d)); S.key.intensity = 1.55 - .35 * d;
    S.up.color.copy(mixC(hex('#ff7a3a'), red, d)); S.up.intensity = .7 + 1.0 * d + (pun ? .6 : 0);
    S.hemi.color.copy(mixC(hex('#ffe0b0'), hex('#ffb8a0'), d)); S.hemi.groundColor.copy(mixC(hex('#8a3a1a'), hex('#a01a0c'), d)); S.hemi.intensity = .55;
    S.below.color.copy(mixC(hex('#ff7030'), red, d)); S.below.intensity = (4 + 10 * d) * (1 + .08 * Math.sin(t * 5.3));
    S.core.material.color.copy(mixC(hex('#ff7a30'), hex('#ff2a10'), d)).multiplyScalar(1.4);
    S.coreHaze.forEach((m, i) => { m.material.opacity = .5 + .25 * Math.sin(t * 1.1 + i * 2); m.rotation.z = t * .05 * (i + 1); });
    // the three ring lamps nearest the cage carry real light
    const near = S.rings.filter(R => R.G.visible).sort((a, b) => Math.abs(shaft.position.z - a.k * SP - 1.5) - Math.abs(shaft.position.z - b.k * SP - 1.5));
    S.ringL.forEach((l, i) => { const R = near[Math.floor(i / 2)], a = i * 2.3 + .6; if (!R) { l.intensity = 0; return; } l.position.set(Math.cos(a) * 7.6, Math.sin(a) * 7.6, shaft.position.z - R.k * SP + 3); l.color.copy(mixC(amber, hex('#ff6a3a'), d)); l.intensity = 9 * (1 - .07 * Math.max(0, Math.sin(t * 7 + i * 2))); });
    lampIM.material.color.copy(mixC(hex('#ffc060'), hex('#ff6a40'), d)).multiplyScalar(2.2);
    S.bulbL.intensity = 6 * (1 - .1 * Math.max(0, Math.sin(t * 11))); S.bulb.position.x = .9 + Math.sin(t * 1.3) * .02;
    S.punL.intensity = pun ? 14 * (1 + .12 * Math.sin(t * 6.1)) : 0; S.heat.forEach((m, i) => { m.material.opacity = .55 + .25 * Math.sin(t * 2.3 + i); m.position.z = 1.6 + .08 * Math.sin(t * 1.7 + i); });
    S.tunL.intensity = S.land === 'tunnel' ? 2.5 * (Math.sin(t * 17) > .7 ? .3 : 1) : 0;
    S.nine.material.color.set('#d02018').multiplyScalar(1 + .3 * Math.sin(t * 4));
    const base = o.base || mixC(hex('#fff0dc'), hex('#ffc8b8'), d);
    tkLook(base, o.shade || [.56 - .1 * d, .44 - .16 * d, .5 - .14 * d], .15, '#ffb070');
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  S.depth(0);
  return S;
}
