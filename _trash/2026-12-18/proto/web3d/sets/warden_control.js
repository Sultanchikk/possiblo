// warden_control (tartarus, BIBLE §4; c07_s007, s008, s012). Built once.
// Clutter list: a dark room; the monitor wall (12 screens in a steel frame, cables hanging below, two dead pixels, a cracked one) showing the
// green security feed of 417; the long console under it (keys, switches, a mic on a goose-neck, warning tape, a dented edge that crumples);
// the stamp desk to the right (transfer slips in a tray, the stamp on its pad, an ink pad, a lamp hood) with the pneumatic tube rising from it
// through the ceiling (brass bands, a hatch mouth); server racks with blinking status lights on both side walls; ceiling pipes and a cable tray;
// floor plates with cable runs and a drain; the Helix stamp painted on the back wall; a red emergency lamp over the door. Live: the feed
// (moving silhouettes, scan lines, noise), rack lights, the monitors die one by one (S.kill), the console edge crumples (S.crush).
// Plan in metres (Z up): the room spans x -6..6, y -4..5, ceiling 4.6. Monitor wall at y 4.4 (faces -Y), screens x -3.3..3.3, z 1.3..3.3;
// the console along x -3.4..3.4 at y 3.5 (top z 1.0, front edge y 3.1); the Warden stands at (0, 2.2) facing +Y; the stamp desk at (4.4, 2.0)
// (top z 1.05) with the slip at (4.4, 1.95) and the tube mouth at (4.95, 2.3, 1.05).
// API: const WC = wardenControl(); WC.light(t, o); WC.feed(t, o) redraws the screens (o.dead = number of dead screens, o.mode);
// WC.crush(u) 0..1 the console edge under the fist; WC.slip (mesh), WC.stamp (group), WC.tubeMouth (V3), WC.screens (meshes), WC.screenPos(i) (V3).

function wardenControl() {
  const R = rng(9417), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const LX = 12, LY = 9, HH = 4.6, Y0 = -4;
  const floorT = tkPlate('#3c4148', 9101, { chips: 60, rivets: [[.04, .04], [.96, .04], [.04, .96], [.96, .96]] }); floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(6, 4.5);
  const floorM = cel417('#4a4f57', '#0c0d10', '#2a2d33', .1, floorT), wallM = cel417('#3d4249', '#0a0b0d', '#24272c', 0, tkPlate('#3a3f46', 9102, { chips: 40 })), steel = cel417('#6c7178', '#15171a', '#3e4248', .6, tkPlate('#62676e', 9103, { chips: 70 }));
  const dark = cel417('#1d1f24', '#050506', '#111216', .4), brass = cel417('#a8874a', '#3a2a12', '#6e5628', .8), hazM = cel417('#d9a31c', '#5a3e08', '#9a7212', .3);
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), floorM)); fl.position.set(0, Y0 + LY / 2, 0); fl.receiveShadow = true;
  const mkWall = (w2, h2, pos, rot) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), wallM)); m.position.set(...pos); m.rotation.set(...rot); m.receiveShadow = true; return m; };
  mkWall(LX, HH, [0, 5, HH / 2], [Math.PI / 2, 0, 0]);
  mkWall(LY, HH, [-LX / 2, Y0 + LY / 2, HH / 2], [Math.PI / 2, Math.PI / 2, 0]); mkWall(LY, HH, [LX / 2, Y0 + LY / 2, HH / 2], [Math.PI / 2, -Math.PI / 2, 0]);
  S.backWall = mkWall(LX, HH, [0, Y0, HH / 2], [Math.PI / 2, Math.PI, 0]);
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(LX, LY), dark)); ceil.position.set(0, Y0 + LY / 2, HH); ceil.rotation.x = Math.PI;
  // floor cable runs and a drain
  for (let i = 0; i < 7; i++) { const pts = []; const x0 = -4 + i * 1.3 + R() * .4; for (let k = 0; k <= 8; k++) pts.push(V3(x0 + Math.sin(k * 1.3 + i) * .25, 4.3 - k * 1.1, .03)); const c = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .025, 5), dark, .002)); c.castShadow = false; }
  // ---------------------------------------------------------------- the monitor wall: 12 screens, one canvas each (the green feed)
  const frame = add(M(new THREE.BoxGeometry(7.2, .3, 2.4).translate(0, 0, 2.3), steel, .01)); frame.position.set(0, 4.62, 0);
  S.screens = []; S.cvs = []; const SW = 1.55, SH2 = .66;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const cv2 = document.createElement('canvas'); cv2.width = 256; cv2.height = 110; const tex = new THREE.CanvasTexture(cv2); tex.colorSpace = THREE.SRGBColorSpace;
    const m = add(new THREE.Mesh(new THREE.PlaneGeometry(SW, SH2), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })));
    m.position.set(-2.4 + c * 1.6, 4.455, 1.5 + r * .76); m.rotation.set(Math.PI / 2, 0, 0); m.layers.enable(2); S.screens.push(m); S.cvs.push(cv2);
    const bez = add(M(new THREE.BoxGeometry(SW + .06, .06, SH2 + .06), dark, .004)); bez.position.set(m.position.x, 4.5, m.position.z); }
  S.screenPos = i => S.screens[i].position.clone();
  for (let i = 0; i < 9; i++) { const pts = [V3(-3.3 + i * .8, 4.5, 1.15), V3(-3.2 + i * .8 + R() * .3, 4.3, .7 + R() * .3), V3(-3.0 + i * .8, 4.4, .05)]; add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, .018, 5), dark, .002)); }   // cables below the screens
  // feed painter: a 417 silhouette doing the year-40 things (carry / walk / crowd), green on black, scan lines and noise; dead screens are black with a crack
  const paint = (i, t, o) => { const c = S.cvs[i].getContext('2d'), W2 = 256, H2 = 110, r = rng(i * 31 + Math.floor(t * 12));
    if (i < (o.dead || 0)) { c.fillStyle = '#020403'; c.fillRect(0, 0, W2, H2); c.strokeStyle = 'rgba(160,200,170,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(W2 * .5, H2 * .45); for (let k = 0; k < 6; k++) { c.lineTo(W2 * (.5 + (r() - .5) * .8), H2 * (.45 + (r() - .5) * .8)); c.moveTo(W2 * .5, H2 * .45); } c.stroke(); return; }
    c.fillStyle = '#04170a'; c.fillRect(0, 0, W2, H2); const gr = c.createRadialGradient(W2 / 2, H2 / 2, 10, W2 / 2, H2 / 2, W2 * .6); gr.addColorStop(0, 'rgba(70,255,120,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W2, H2);
    c.strokeStyle = 'rgba(120,255,150,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, H2 * .78); c.lineTo(W2, H2 * .72); c.stroke();   // floor line
    const mode = (o.mode || 'year40') === 'chains' ? 3 : i % 3, ph = t * .25 + i * .37, x = ((ph % 1) * 1.3 - .15) * W2, y = H2 * .74, s = 26 + (i % 4) * 4;
    c.fillStyle = '#b8ffc8'; c.strokeStyle = '#b8ffc8'; c.lineWidth = 4; c.lineCap = 'round';
    const fig = (fx, fy, k, arms) => { c.beginPath(); c.arc(fx, fy - k * 1.55, k * .28, 0, 7); c.fill(); c.beginPath(); c.moveTo(fx, fy - k * 1.27); c.lineTo(fx, fy - k * .6); const st = Math.sin(t * 9 + i) * k * .25; c.moveTo(fx, fy - k * .6); c.lineTo(fx - st, fy); c.moveTo(fx, fy - k * .6); c.lineTo(fx + st, fy); c.stroke(); if (arms) arms(fx, fy, k); };
    if (mode === 0) fig(x, y, s, (fx, fy, k) => { c.beginPath(); c.moveTo(fx, fy - k * 1.15); c.lineTo(fx + k * .2, fy - k * 1.6); c.stroke(); c.fillRect(fx - k * .9, fy - k * 2.4, k * 1.9, k * .75); });   // the carry
    else if (mode === 1) { fig(W2 * .5, y, s); for (let k = 0; k < 6; k++) { const px = W2 * (.5 + (k < 3 ? -1 : 1) * (.18 + (k % 3) * .1 + .06 * Math.min(1, ((t * .4 + i) % 1) * 2))); c.globalAlpha = .55; fig(px, y, s * .8); c.globalAlpha = 1; } }   // the crowd parting
    else if (mode === 2) fig(x, y, s, (fx, fy, k) => { c.beginPath(); c.moveTo(fx, fy - k * 1.15); c.lineTo(fx + k * .5, fy - k * .5); c.stroke(); c.fillRect(fx + k * .4, fy - k * .65, k * 1.2, k * .65); });   // setting it down
    else { fig(W2 * .55, y, s); c.strokeStyle = 'rgba(184,255,200,.8)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 10; k++) c.lineTo(W2 * .55 - 8 + k * 3, y - s * (1.1 - k * .08)); c.stroke(); fig(W2 * .3, y, s * 1.1); fig(W2 * .78, y, s * 1.1); }   // led in chains between two guards
    c.strokeStyle = 'rgba(220,255,230,.9)'; c.lineWidth = 2; const bx = mode === 1 ? W2 * .5 : x, by = y - s * 1.55, bs = s * .55; c.beginPath(); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.moveTo(bx + sx * bs, by + sy * bs * .6); c.lineTo(bx + sx * bs * .5, by + sy * bs * .6); c.moveTo(bx + sx * bs, by + sy * bs * .6); c.lineTo(bx + sx * bs, by + sy * bs * .2); } c.stroke();
    c.fillStyle = 'rgba(0,20,6,.35)'; for (let yy = (t * 40) % 3; yy < H2; yy += 3) c.fillRect(0, yy, W2, 1); c.fillStyle = 'rgba(200,255,210,.25)'; for (let k = 0; k < 60; k++) c.fillRect(r() * W2, r() * H2, 1.5, 1.5);
    c.font = '700 11px "DejaVu Sans Mono", monospace'; c.fillStyle = 'rgba(200,255,210,.85)'; c.fillText(`CAM ${String(i + 3).padStart(2, '0')} · 417`, 6, 13); };
  S.feed = (t, o = {}) => { for (let i = 0; i < 12; i++) { paint(i, t, o); S.screens[i].material.map.needsUpdate = true; } };
  // ---------------------------------------------------------------- the console (the front edge crumples)
  const con = add(M(new THREE.BoxGeometry(6.8, .9, .9).translate(0, 0, .45), steel, .01)); con.position.set(0, 3.55, 0); con.castShadow = true;
  const top = add(M(new THREE.BoxGeometry(6.9, 1.05, .08).rotateX(-.12), dark, .006)); top.position.set(0, 3.5, .97);
  const keysT = texCanvas(1024, 128, (c, w2, h2) => { c.fillStyle = '#16181c'; c.fillRect(0, 0, w2, h2); const r = rng(9104); for (let i = 0; i < 160; i++) { const x = r() * w2, y = r() * h2; c.fillStyle = r() < .08 ? '#ff4040' : r() < .2 ? '#40ff70' : r() < .35 ? '#d9a31c' : '#5b6068'; c.fillRect(x, y, 10 + r() * 14, 8 + r() * 8); } });
  const keys = add(new THREE.Mesh(new THREE.PlaneGeometry(6.6, .7), new THREE.MeshBasicMaterial({ map: keysT, toneMapped: false }))); keys.position.set(0, 3.48, 1.02); keys.rotation.x = -.12; keys.layers.enable(2);
  const edgeG = new THREE.BoxGeometry(1.6, .14, .12, 16, 2, 2), edgeP = edgeG.attributes.position, edge0 = edgeP.array.slice();
  S.edge = add(M(edgeG, hazM, .004)); S.edge.position.set(0, 2.98, .96);
  S.crush = u => { const r = rng(91); for (let i = 0; i < edgeP.count; i++) { const x = edge0[i * 3], y = edge0[i * 3 + 1], z = edge0[i * 3 + 2], k = Math.max(0, 1 - Math.abs(x) / .7) ** 1.3 * u, n = Math.sin(x * 23 + z * 9) * .5 + .5;
      edgeP.setXYZ(i, x * (1 - .25 * k), y + .16 * k * (.6 + .4 * n), z - .12 * k * n); } edgeP.needsUpdate = true; edgeG.computeVertexNormals(); };
  const mic = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-1.8, 3.7, 1.0), V3(-1.8, 3.6, 1.3), V3(-1.65, 3.35, 1.42)]), 12, .012, 5), dark, .002));
  // ---------------------------------------------------------------- the stamp desk, the slip, the stamp, the pneumatic tube
  const desk = add(M(new THREE.BoxGeometry(1.3, .9, 1.0).translate(0, 0, .5), steel, .008)); desk.position.set(4.4, 2.0, 0);
  const dtop = add(M(new THREE.BoxGeometry(1.4, 1.0, .05), dark, .004)); dtop.position.set(4.4, 2.0, 1.025);
  const slipT = texCanvas(512, 360, (c, w2, h2) => { c.fillStyle = '#e8e2cf'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#2a2a2a'; c.font = '700 34px "DejaVu Sans Mono", monospace'; c.fillText('TRANSFER ORDER', 30, 56); c.font = '24px "DejaVu Sans Mono", monospace'; for (const [i, s] of ['INMATE ........ 417', 'FROM .... RING 3', 'TO ...... ________', 'AUTH ..... WARDEN'].entries()) c.fillText(s, 30, 110 + i * 40); c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; c.strokeRect(14, 14, w2 - 28, h2 - 28); });
  S.slip = add(new THREE.Mesh(new THREE.PlaneGeometry(.42, .3), cel417('#ffffff', '#8a8a8a', null, 0, slipT))); S.slip.position.set(4.4, 1.95, 1.052); S.slip.rotation.z = .08;
  const tray = add(M(new THREE.BoxGeometry(.46, .34, .06).translate(0, 0, .03), dark, .003)); tray.position.set(3.95, 2.25, 1.05);
  for (let i = 0; i < 5; i++) { const s2 = add(new THREE.Mesh(new THREE.PlaneGeometry(.42, .3), cel417('#ffffff', '#8a8a8a', null, 0, slipT))); s2.position.set(3.95, 2.25, 1.06 + i * .006); s2.rotation.z = (R() - .5) * .1; }
  S.stamp = new THREE.Group(); add(S.stamp); { const h1 = M(new THREE.CylinderGeometry(.05, .06, .16, 12).rotateX(Math.PI / 2).translate(0, 0, .14), cel417('#5a1c1c', '#1a0606', null, .4), .003); const b = M(new THREE.BoxGeometry(.2, .14, .05).translate(0, 0, .025), dark, .003); const kn = M(new THREE.SphereGeometry(.06, 12, 8).translate(0, 0, .24), cel417('#5a1c1c', '#1a0606', null, .4), .003); S.stamp.add(h1, b, kn); }
  S.stamp.position.set(4.75, 1.75, 1.05); S.stampHome = S.stamp.position.clone();
  const inkPad = add(M(new THREE.BoxGeometry(.24, .18, .03).translate(0, 0, .015), cel417('#1a1c40', '#05060f', null, .2), .002)); inkPad.position.set(4.75, 1.75, 1.05);
  S.tubeMouth = V3(4.95, 2.32, 1.05);
  const tube = add(M(new THREE.CylinderGeometry(.11, .11, HH - 1.05, 16).rotateX(Math.PI / 2).translate(0, 0, (HH - 1.05) / 2), cel417('#9ccad8', '#2c4a55', '#6a98a6', .9), .004)); tube.position.set(4.95, 2.32, 1.05); tube.material.transparent = true; tube.material.opacity = .55;
  for (const z of [1.15, 1.9, 2.7, 3.4]) { const band = add(M(new THREE.TorusGeometry(.12, .02, 6, 18), brass, .002)); band.position.set(4.95, 2.32, z); }
  const hatch = add(M(new THREE.CylinderGeometry(.16, .16, .08, 16).rotateX(Math.PI / 2), brass, .003)); hatch.position.set(4.95, 2.32, 1.09);
  const lampH = add(M(new THREE.ConeGeometry(.22, .25, 16, 1, true).rotateX(-Math.PI / 2), dark, .003)); lampH.position.set(4.3, 2.0, 2.2); lampH.material.side = THREE.DoubleSide;
  S.deskLamp = new THREE.SpotLight(hex('#ffe2b0'), 0, 3, .7, .6, 1.5); S.deskLamp.position.set(4.3, 2.0, 2.1); S.deskLamp.target.position.set(4.4, 1.95, 1.0); add(S.deskLamp); add(S.deskLamp.target);
  // ---------------------------------------------------------------- side racks with blinking lights, ceiling pipes, the Helix stamp, the emergency lamp
  S.rackLeds = [];
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const rk = add(M(new THREE.BoxGeometry(.7, .9, 2.4).translate(0, 0, 1.2), dark, .008)); rk.position.set(sd * 5.55, -1.6 + i * 1.3, 0);
    for (let k = 0; k < 10; k++) { const led = add(new THREE.Mesh(new THREE.PlaneGeometry(.05, .05), new THREE.MeshBasicMaterial({ color: hex(R() < .3 ? '#ff4040' : '#40ff80'), toneMapped: false }))); led.position.set(sd * (5.55 - .36), -1.6 + i * 1.3 + (R() - .5) * .6, .5 + R() * 1.7); led.rotation.set(Math.PI / 2, sd * -Math.PI / 2, 0); led.layers.enable(2); led.ph = R() * 9; S.rackLeds.push(led); } }
  for (const [y, z, r2] of [[3.8, 4.3, .1], [3.4, 4.45, .07], [-1.0, 4.35, .12], [1.2, 4.4, .06]]) { const p = add(M(new THREE.CylinderGeometry(r2, r2, LX, 10).rotateZ(Math.PI / 2), steel, .004)); p.position.set(0, y, z); }
  const helT = texCanvas(512, 512, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.strokeStyle = 'rgba(200,60,60,.75)'; c.lineWidth = 18; c.beginPath(); c.ellipse(256, 256, 210, 70, -.3, 0, 7); c.stroke(); c.beginPath(); c.arc(256, 256, 110, 0, 7); c.stroke(); for (let k = 0; k < 2; k++) { c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, x = 170 + u * 172, y = 256 + Math.sin(u * Math.PI * 3 + k * Math.PI) * 60; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } });
  const hel = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: helT, transparent: true, depthWrite: false }))); hel.position.set(-4.6, 4.98, 2.4); hel.rotation.set(Math.PI / 2, 0, 0);
  const emerg = add(new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), new THREE.MeshBasicMaterial({ color: hex('#ff3030'), toneMapped: false }))); emerg.position.set(-3.4, Y0 + .1, 2.9); emerg.layers.enable(2);
  // ---------------------------------------------------------------- light: no ambient; green monitor spill (three wide points), a faint red from the door lamp, the desk lamp
  S.green = [-2.4, 0, 2.4].map(x => { const l = new THREE.PointLight(hex('#5cff8a'), 0, 7, 1.6); l.position.set(x, 3.6, 2.2); add(l); return l; });
  S.red = new THREE.PointLight(hex('#ff3030'), 0, 6, 2); S.red.position.set(-3.4, Y0 + .5, 2.8); add(S.red);
  S.fill = new THREE.PointLight(hex('#406070'), 0, 12, 1.5); S.fill.position.set(0, -2.5, 3.2); add(S.fill);
  S.light = (t, o = {}) => {
    scene.background = hex('#050607'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#08100a'), .03); scene.fog.color.set('#08120b'); scene.fog.density = o.fog ?? .03;
    const alive = 1 - (o.dead || 0) / 12; S.green.forEach((l, i) => l.intensity = (o.green ?? 5.5) * alive * (1 - .06 * Math.max(0, Math.sin(t * 13 + i * 2))));
    S.red.intensity = 1.2 + .5 * Math.max(0, Math.sin(t * 3)); S.fill.intensity = o.fill ?? .6; S.deskLamp.intensity = o.desk ?? 0;
    for (const l of S.rackLeds) l.visible = Math.sin(t * 2.3 + l.ph) > -.4;
    tkLook(o.base || '#e8fff0', o.shade || [.42, .5, .46], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
