// cockpit (tartarus, BIBLE §4: Nox's ship cockpit; c09_s036, s038, s041, s042; reused as Lyra's cockpit in c10_s022, c10_s039, c11_s008).
// Needs characters/nox_ship.js included before this file (the dashboard sticker uses the same painter as the hull doodle: noxDoodle417).
// Clutter list (a scrap-built two-seat cockpit, every surface hand-fitted): a riveted interior shell with mismatched panels, a grated floor,
// two bucket seats with patched cushions and orange harness straps (pilot left, weapons right), a pilot stick, a weapons stick with a trigger
// guard and a fold-down scope, a centre console with the big throttle lever (T-grip), the dashboard under a glareshield: round gauges, rows of
// toggle switches with guards, chunky knobs, three small screens (radar sweep, engine bars, a green text log), duct tape and a hand-written
// label, loose cable bundles under the dash; the smiling-robot sticker on a spring on the glareshield (it bobs); a bubble canopy with a welded
// frame, the HUD combiner with target brackets; the overhead grab pipe behind the seats, roof switch panel and a dome lamp, a lucky nut on a
// string hanging from the canopy frame, a fire extinguisher, a mug in a cup ring, pipes along the walls, the hatch to the hold in the back
// bulkhead (hand wheel). Outside: two depths of stars that stretch into white warp lines, the dying red star, the station (black sphere, cage arcs).
// Depth layers (camera behind the seats): grab pipe and roof / seats / dashboard and sticker / canopy frame and HUD / space.
// Plan in metres (cockpit-local, Z up, nose +X): floor z 0 over x -1.6..1.0, |y| < 1.0; roof z 2.15 at the centre line; canopy from x .7 forward.
//   S.seats = { pilot: (0, .5, .5) left, weapons: (0, -.5, .5) right } = seat-pan top centres, both facing +X (seat back at x -.3).
//   S.throttleGrip() world T-grip point (pivot (.42, .2, .64), lever .36 m; u 0 back .. 1 slammed forward); S.stick = pilot stick top (.42, .5, .82).
//   S.grab = overhead pipe centre (-.78, 0, 1.86) (pipe runs y -.62..62; S.grabL / S.grabR at y +-.35); a person stands behind the seats at x -1.1.
//   S.doodlePos = sticker centre on the glareshield (1.02, 0, 1.2). HUD plane at x 1.75 (faces the seats).
// API: const CP = cockpit(); CP.light(t, { warp 0..1, alarm 0..1, engine 0..1, instr 0..1, station true }); CP.throttle(u); CP.doodle(t, amp) (bob, decays by amp);
//      CP.hud({ on, n, label, brackets: [[u, v, size, lock], ...] }) (u, v 0..1 across the canopy view); CP.root; CP.space (outside group).

function cockpit() {
  const R = rng(2424), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const mk = (g, m, ol = .004, p = root) => add(M(g, m, ol), p);
  // ---------------------------------------------------------------- materials
  const panT = (seed, o = {}) => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#d6d6d0'; c.fillRect(0, 0, w, h);
    const n = o.grid || 3; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w / n + (r() - .5) * 20, 0); c.lineTo(i * w / n, h); c.stroke(); c.beginPath(); c.moveTo(0, i * h / n); c.lineTo(w, i * h / n + (r() - .5) * 16); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.5)'; for (let i = 0; i <= n; i++) for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(i * w / n + 8, k * h / 14 + 10, 3.5, 0, 7); c.fill(); }
    for (let i = 0; i < 5; i++) { c.fillStyle = `rgba(${r() < .5 ? '90,100,70' : '140,90,60'},.25)`; c.fillRect(r() * w, r() * h, 60 + r() * 140, 40 + r() * 120); }
    for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(0,0,0,${.15 + r() * .25})`; c.fillRect(r() * w, r() * h, 3 + r() * 8, 2 + r() * 3); }
    for (let i = 0; i < 12; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 60, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(25,18,10,.3)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
  const shellT = panT(1); shellT.wrapS = shellT.wrapT = THREE.RepeatWrapping; shellT.repeat.set(3, 4);
  const shellM = cel417('#7a7c78', '#24262a', '#4c4e50', 0, shellT);
  const dark = cel417('#2e3034', '#0a0a0c', '#1c1e22', .3), steel = cel417('#8a8e94', '#26282c', '#55585d', .4), olive = cel417('#6e7450', '#23261a', null, .3, panT(2, { grid: 2 }));
  const rust = cel417('#8f5f43', '#2c1a10', null, .3), orange = cel417('#d0702a', '#4a2008', null, .2), yel = cel417('#d4a020', '#5a4410', null, .3), red = cel417('#b0362c', '#3a0c08', null, .3);
  const seatM = cel417('#5a4a3c', '#1a120c', '#3a2e24', .1, texCanvas(256, 256, (c, w, h) => { const r = rng(3); c.fillStyle = '#d8d0c0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; for (let y = 20; y < h; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.fillStyle = 'rgba(70,90,60,.6)'; c.fillRect(60, 100, 90, 70); c.setLineDash([6, 5]); c.strokeRect(60, 100, 90, 70); c.setLineDash([]); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(0,0,0,${r() * .15})`; c.fillRect(r() * w, r() * h, 3, 3); } }));
  // ---------------------------------------------------------------- the interior shell (lofted, seen from inside), floor grating, back bulkhead
  { const SEC = [[-1.65, 2.0, 1.1, 1.05, 4], [-.6, 2.1, 1.12, 1.05, 4.5], [.3, 2.1, 1.1, 1.05, 4.5], [.9, 2.0, .95, 1.05, 4]];
    const NA = 48, pos = [], uv = [], idx = [], NX = 24;
    for (let i = 0; i <= NX; i++) { const u = i / NX, x = -1.65 + u * 2.55, k = Math.min(SEC.length - 2, Math.floor(u * (SEC.length - 1))), f = u * (SEC.length - 1) - k, A = SEC[k], B = SEC[k + 1], s = A.map((v, q) => v + (B[q] - v) * f);
      for (let j = 0; j < NA; j++) { const a = j / NA * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), e = 2 / s[4]; pos.push(x, Math.sign(c) * Math.abs(c) ** e * s[1] / 2, s[3] + Math.sign(sn) * Math.abs(sn) ** e * (sn > 0 ? s[2] : s[3])); uv.push(u, j / NA); } }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NA; j++) { const A = i * NA + j, B = i * NA + (j + 1) % NA, C = (i + 1) * NA + (j + 1) % NA, D = (i + 1) * NA + j, x = pos[A * 3], z = pos[A * 3 + 2];
      if (x > .62 && z > .9) continue; idx.push(A, C, B, A, D, C); }   // wound inward (front faces seen from inside; BackSide would drop out of the ink and bloom passes); the canopy takes over above the dash
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
    S.shell = add(new THREE.Mesh(G, shellM)); S.shell.receiveShadow = true; S.shell.userData.noCollide = true; }
  const gratT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#2a2a2c'; c.fillRect(0, 0, w, h); c.fillStyle = '#9a9a96'; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 10); for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 8, h);
    const r = rng(4); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(20,14,8,${r() * .4})`; c.fillRect(r() * w, r() * h, 6 + r() * 20, 3 + r() * 8); } });
  gratT.wrapS = gratT.wrapT = THREE.RepeatWrapping; gratT.repeat.set(4, 3);
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.9), cel417('#8a8a86', '#202022', null, 0, gratT))); S.floor.position.set(-.35, 0, .015); S.floor.receiveShadow = true;
  { const bh = add(new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.2), cel417('#6a6e6a', '#1e2020', null, 0, panT(5, { grid: 2 })))); bh.position.set(-1.6, 0, 1.08); bh.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY');
    const door = mk(new THREE.BoxGeometry(.06, .8, 1.5).translate(0, 0, .8), olive, .005); door.position.set(-1.58, 0, .05);
    const wh = mk(new THREE.TorusGeometry(.17, .03, 6, 18).rotateY(Math.PI / 2), red, .003); wh.position.set(-1.52, 0, 1.0);
    for (let i = 0; i < 4; i++) { const sp = mk(new THREE.BoxGeometry(.02, .34, .02), red, 0); sp.position.set(-1.52, 0, 1.0); sp.rotation.x = i * Math.PI / 4; }
    mk(new THREE.CylinderGeometry(.09, .09, .45, 12).rotateX(Math.PI / 2).translate(0, 0, .22), red, .003).position.set(-1.45, .72, .25);   // fire extinguisher
    mk(new THREE.BoxGeometry(.04, .2, .14), dark, .002).position.set(-1.43, .72, .55); }
  // pipes along the side walls and a cable bundle across the roof
  for (const sy of [-1, 1]) for (const [z, r0, m] of [[1.35, .035, rust], [1.5, .025, steel], [.35, .04, dark]]) { const p = mk(new THREE.CylinderGeometry(r0, r0, 2.4, 8).rotateZ(Math.PI / 2), m, .002); p.position.set(-.45, sy * (.98 - (z > 1 ? .05 : 0)), z); }
  for (let i = 0; i < 3; i++) mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-1.5, -.2 + i * .1, 2.08), V3(-.6, -.15 + i * .1, 2.02 - i * .02), V3(.3, -.25 + i * .12, 2.06), V3(.65, -.3 + i * .1, 2.0)]), 20, .018, 5), i === 1 ? red : dark, 0);
  // ---------------------------------------------------------------- seats (pilot left +Y, weapons right -Y), harnesses, sticks
  S.seats = { pilot: V3(0, .5, .5), weapons: V3(0, -.5, .5) };
  const seat = (y, patch) => { const g = new THREE.Group(); add(g); g.position.set(0, y, 0);
    mk(new THREE.CylinderGeometry(.07, .12, .36, 10).rotateX(Math.PI / 2).translate(0, 0, .18), dark, .003, g);
    mk(new THREE.BoxGeometry(.56, .56, .12).translate(0, 0, .43), dark, .003, g);
    const cu = mk(new RoundedBoxGeometry(.52, .52, .1, 3, .04).translate(0, 0, .5), seatM, .004, g);
    const bk = new THREE.Group(); g.add(bk); bk.position.set(-.27, 0, .45); bk.rotation.y = -.16;
    mk(new RoundedBoxGeometry(.12, .56, .85, 3, .04).translate(0, 0, .45), seatM, .004, bk);
    mk(new RoundedBoxGeometry(.12, .34, .24, 3, .04).translate(-.01, 0, 1.03), seatM, .004, bk);   // headrest
    mk(new THREE.BoxGeometry(.06, .6, .9).translate(-.08, 0, .45), dark, .003, bk);
    for (const sy of [-.17, .17]) { const st = mk(new THREE.BoxGeometry(.015, .07, .78).translate(.07, sy, .45), orange, 0, bk); st.rotation.x = -sy * .5; }
    mk(new THREE.BoxGeometry(.1, .08, .05), steel, 0, g).position.set(.18, 0, .58);
    for (const sy of [-.3, .3]) mk(new THREE.BoxGeometry(.42, .05, .16).translate(0, 0, .62), dark, .002, g).position.y = sy;   // armrests
    if (patch) { const p2 = mk(new THREE.BoxGeometry(.18, .2, .012), olive, 0, g); p2.position.set(.05, .1, .556); p2.rotation.z = .3; }
    return g; };
  S.seatG = { pilot: seat(.5, true), weapons: seat(-.5, false) };
  { const st = new THREE.Group(); add(st); st.position.set(.42, .5, 0); mk(new THREE.CylinderGeometry(.02, .03, .78, 8).rotateX(Math.PI / 2).translate(0, 0, .39), dark, .002, st); mk(new THREE.CylinderGeometry(.04, .035, .14, 10).rotateX(Math.PI / 2).translate(0, 0, .82), dark, .003, st);
    mk(new THREE.BoxGeometry(.03, .03, .03), red, 0, st).position.set(.02, 0, .9); S.stick = V3(.42, .5, .82); S.stickG = st; }
  { const st = new THREE.Group(); add(st); st.position.set(.42, -.5, 0); mk(new THREE.CylinderGeometry(.02, .03, .76, 8).rotateX(Math.PI / 2).translate(0, 0, .38), dark, .002, st); mk(new THREE.BoxGeometry(.07, .06, .16).translate(0, 0, .82), dark, .003, st);
    mk(new THREE.TorusGeometry(.05, .008, 5, 12, Math.PI), yel, 0, st).position.set(.05, 0, .8);
    const sc = mk(new THREE.CylinderGeometry(.05, .06, .26, 10).rotateZ(Math.PI / 2), dark, .003); sc.position.set(.62, -.5, 1.16); }   // fold-down scope over the weapons seat
  // ---------------------------------------------------------------- centre console + the throttle lever
  mk(new THREE.BoxGeometry(.7, .34, .6).translate(.4, 0, .3), dark, .004);
  mk(new THREE.BoxGeometry(.68, .32, .04).translate(.4, 0, .62), olive, .003);
  for (let i = 0; i < 6; i++) { const k = mk(new THREE.CylinderGeometry(.025, .025, .03, 10).rotateX(Math.PI / 2), i % 2 ? steel : red, 0); k.position.set(.18 + (i % 3) * .08, -.08 - Math.floor(i / 3) * .07, .655); }
  mk(new THREE.BoxGeometry(.3, .03, .02), cel417('#101010', '#000000', null, 0), 0).position.set(.42, .2, .645);   // the throttle slot
  S.thrG = new THREE.Group(); add(S.thrG); S.thrG.position.set(.42, .2, .64);
  mk(new THREE.CylinderGeometry(.018, .022, .36, 8).rotateX(Math.PI / 2).translate(0, 0, .18), steel, .002, S.thrG);
  mk(new THREE.CylinderGeometry(.04, .04, .16, 10).translate(0, 0, .37), red, .003, S.thrG);   // T-grip across y
  mk(new THREE.BoxGeometry(.05, .05, .03).translate(0, 0, .02), dark, 0, S.thrG);
  S.throttle = u => { S.thrG.rotation.y = lerp(-.55, .65, clamp(u, 0, 1)); };
  S.throttleGrip = () => { S.thrG.updateMatrixWorld(true); return S.thrG.localToWorld(V3(0, 0, .37)); };
  S.throttle(0);
  // ---------------------------------------------------------------- dashboard: tub, angled instrument face (gauges, switches, screens), glareshield, tape
  mk(new THREE.BoxGeometry(1.0, 2.0, .9).translate(1.3, 0, .45), dark, .006);   // the dash tub
  const dashT = texCanvas(1024, 512, (c, w, h) => { const r = rng(6); c.fillStyle = '#3a3c3a'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; for (const x of [250, 520, 780]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    const gauge = (x, y, rr, col) => { c.fillStyle = '#e8e4d8'; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 6; c.stroke(); c.lineWidth = 2; for (let k = 0; k < 11; k++) { const a = Math.PI * (.75 + k * .15); c.beginPath(); c.moveTo(x + Math.cos(a) * rr * .8, y + Math.sin(a) * rr * .8); c.lineTo(x + Math.cos(a) * rr * .95, y + Math.sin(a) * rr * .95); c.stroke(); }
      c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); const a = Math.PI * (.9 + r() * 1.2); c.lineTo(x + Math.cos(a) * rr * .75, y + Math.sin(a) * rr * .75); c.stroke(); };
    gauge(80, 120, 58, '#c02020'); gauge(190, 140, 44, '#c02020'); gauge(110, 300, 50, '#202020'); gauge(600, 360, 46, '#c02020'); gauge(700, 380, 40, '#202020'); gauge(900, 140, 60, '#c02020'); gauge(960, 330, 42, '#202020');
    c.fillStyle = '#e8e4d8'; c.font = '700 26px "DejaVu Sans Mono", monospace'; c.fillText('G', 70, 210); c.fillText('FUEL', 860, 230);
    for (let k = 0; k < 14; k++) { const x = 280 + (k % 7) * 34, y = 360 + Math.floor(k / 7) * 70; c.fillStyle = '#16171a'; c.fillRect(x, y, 22, 40); c.fillStyle = k % 4 ? '#bbb' : '#d03020'; c.fillRect(x + 6, y + (k % 3 ? 4 : 18), 10, 18); }
    c.fillStyle = 'rgba(220,214,196,.9)'; c.fillRect(300, 470, 170, 26); c.fillStyle = '#222'; c.font = '700 20px "DejaVu Sans Mono", monospace'; c.fillText("DON'T TOUCH", 310, 490);   // tape label
    c.fillStyle = 'rgba(190,186,176,.85)'; c.save(); c.translate(820, 460); c.rotate(-.2); c.fillRect(-60, -12, 160, 24); c.restore();
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${r() * .12})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 2); } });
  S.dashFace = add(new THREE.Mesh(new THREE.PlaneGeometry(1.9, .62), cel417('#ffffff', '#40403a', null, 0, dashT))); S.dashFace.position.set(.86, 0, .95); S.dashFace.up.set(0, 0, 1); S.dashFace.lookAt(V3(-1, 0, 1.95));
  { const n = S.dashFace.getWorldDirection(V3());   // switches and knobs standing out of the face
    S.dashFace.updateMatrixWorld(true);
    for (let i = 0; i < 24; i++) { const u = -.85 + (i % 12) * .065 + (i % 12 > 5 ? .62 : 0), v = -.05 - Math.floor(i / 12) * .1, p = S.dashFace.localToWorld(V3(u, v, .01)); const sw = mk(new THREE.CylinderGeometry(.007, .009, .05, 6).rotateX(Math.PI / 2), steel, 0); sw.position.copy(p).addScaledVector(n, .025); sw.lookAt(p.clone().addScaledVector(n, 1).add(V3(0, 0, i % 3 ? .4 : -.4))); }
    for (const [u, v, rr, m] of [[-.1, .18, .035, red], [.05, .2, .03, yel], [.68, -.15, .04, steel], [.8, -.18, .03, red]]) { const p = S.dashFace.localToWorld(V3(u, v, .01)); const k = mk(new THREE.CylinderGeometry(rr, rr, .04, 12).rotateX(Math.PI / 2), m, .002); k.position.copy(p).addScaledVector(n, .02); k.lookAt(p.clone().addScaledVector(n, 1)); }
    S.screens = []; const scr = (u, v, sw2, sh2) => { const cvs = document.createElement('canvas'); cvs.width = 256; cvs.height = 192; const tx = new THREE.CanvasTexture(cvs); tx.colorSpace = THREE.SRGBColorSpace;
      const m = add(new THREE.Mesh(new THREE.PlaneGeometry(sw2, sh2), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }))); m.position.copy(S.dashFace.localToWorld(V3(u, v, .012))); m.quaternion.copy(S.dashFace.quaternion); m.layers.enable(2);
      const fr = mk(new THREE.BoxGeometry(sw2 + .04, sh2 + .04, .03), dark, .002); fr.position.copy(m.position).addScaledVector(n, -.01); fr.quaternion.copy(m.quaternion); S.screens.push({ cvs, tx, m }); };
    scr(-.42, .06, .26, .19); scr(-.08, -.04, .2, .15); scr(.42, .04, .26, .19); }
  S.paintScreens = (t, k = 1, warp = 0) => { const [A, B, C] = S.screens;
    { const c = A.cvs.getContext('2d'); c.fillStyle = '#04140a'; c.fillRect(0, 0, 256, 192); c.strokeStyle = 'rgba(90,255,140,.5)'; c.lineWidth = 2; for (const rr of [30, 60, 90]) { c.beginPath(); c.arc(128, 96, rr, 0, 7); c.stroke(); }
      const a = t * 2.5; c.strokeStyle = 'rgba(120,255,160,.95)'; c.lineWidth = 4; c.beginPath(); c.moveTo(128, 96); c.lineTo(128 + Math.cos(a) * 92, 96 + Math.sin(a) * 92); c.stroke();
      c.fillStyle = 'rgba(255,80,60,.95)'; const r = rng(7); for (let i = 0; i < 12 * k; i++) { const b = r() * 7, d = 30 + r() * 55; c.fillRect(128 + Math.cos(b) * d - 3, 96 + Math.sin(b) * d - 3, 6, 6); } A.tx.needsUpdate = true; }
    { const c = B.cvs.getContext('2d'); c.fillStyle = '#100a02'; c.fillRect(0, 0, 256, 192); for (let i = 0; i < 6; i++) { const v = .3 + .6 * Math.abs(Math.sin(t * 3 + i)) * (.4 + .6 * k) + warp * .4; c.fillStyle = v > .85 ? '#ff5030' : '#ffb040'; c.fillRect(20 + i * 38, 170 - v * 150, 26, v * 150); } B.tx.needsUpdate = true; }
    { const c = C.cvs.getContext('2d'); c.fillStyle = '#021008'; c.fillRect(0, 0, 256, 192); c.font = '700 18px "DejaVu Sans Mono", monospace'; c.fillStyle = '#8affc0';
      ['> NAV  LOCKED', '> HULL 92%', '> G-RATED 20', warp > .1 ? '> JUMP ' + Math.round(warp * 100) + '%' : '> ENG  ' + (t % 1 < .5 ? '_' : ' ')].forEach((s2, i) => c.fillText(s2, 12, 36 + i * 40)); C.tx.needsUpdate = true; } };
  { const gs = mk(new THREE.BoxGeometry(.34, 1.95, .07).translate(0, 0, 0), dark, .005); gs.position.set(1.02, 0, 1.15); gs.rotation.y = .12; }   // glareshield lip
  for (let i = 0; i < 4; i++) mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.82, -.8 + i * .5, .7), V3(.7, -.75 + i * .5, .35 - i * .03), V3(.78, -.7 + i * .5, .08)]), 12, .015, 5), [dark, red, dark, yel][i], 0);   // cables under the dash
  // ---------------------------------------------------------------- the robot sticker on a spring (bobs), the mug, the lucky nut
  S.doodleG = new THREE.Group(); add(S.doodleG); S.doodleG.position.set(1.02, 0, 1.19); S.doodlePos = V3(1.02, 0, 1.2);
  for (let i = 0; i < 5; i++) mk(new THREE.TorusGeometry(.018, .004, 4, 10), steel, 0, S.doodleG).position.z = i * .012;
  S.doodleCard = new THREE.Group(); S.doodleG.add(S.doodleCard); S.doodleCard.position.z = .06;
  { const t2 = texCanvas(256, 256, (c, w, h) => noxDoodle417(c, w, h, { bg: '#f0e6c8', col: 'rgba(30,30,36,.95)', passes: 2, jit: .006 }));
    const card = add(new THREE.Mesh(new THREE.PlaneGeometry(.14, .14), cel417('#ffffff', '#b0a890', null, 0, t2)), S.doodleCard); card.position.set(0, 0, .07); card.rotation.set(Math.PI / 2, 0, -Math.PI / 2, 'ZXY');
    const back = mk(new THREE.BoxGeometry(.008, .145, .145), cel417('#c8c0a8', '#3a3628', null, 0), .002, S.doodleCard); back.position.set(.006, 0, .07); }
  S.doodle = (t, amp = 1) => { const a = amp * (Math.sin(t * 14) * .5); S.doodleCard.rotation.y = .25 * a; S.doodleCard.rotation.x = .18 * a * Math.cos(t * 9); S.doodleCard.position.z = .06 + .012 * Math.abs(a); };
  { const mug = mk(new THREE.CylinderGeometry(.045, .04, .1, 12).rotateX(Math.PI / 2).translate(0, 0, .05), cel417('#c8c4b8', '#4a463c', null, .2), .002); mug.position.set(.12, .12, .66);
    mk(new THREE.TorusGeometry(.03, .008, 5, 10, Math.PI).rotateX(Math.PI / 2), cel417('#c8c4b8', '#4a463c', null, .2), 0, mug).position.set(0, .05, .05); }
  S.nutG = new THREE.Group(); add(S.nutG); S.nutG.position.set(1.2, .35, 1.98);
  mk(new THREE.CylinderGeometry(.003, .003, .3, 4).rotateX(Math.PI / 2).translate(0, 0, -.15), dark, 0, S.nutG);
  mk(new THREE.CylinderGeometry(.03, .03, .02, 6).rotateX(Math.PI / 2).translate(0, 0, -.31), yel, .002, S.nutG);
  // ---------------------------------------------------------------- canopy glass + frame, HUD combiner
  S.glass = add(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, Math.PI / 2, Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1.45, 1.02, 1.12).translate(.66, 0, .95),
    new THREE.MeshBasicMaterial({ color: 0x8ab0d0, transparent: true, opacity: .07, depthWrite: false, side: THREE.DoubleSide })));
  S.glass.userData.noCollide = true;
  const onC = (u, v) => V3(.66 + Math.cos(u) * Math.cos(v) * 1.43, Math.sin(u) * Math.cos(v) * 1.0, .95 + Math.sin(v) * 1.1);
  const bar = (pts, r0 = .035) => mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r0, 6), dark, .003);
  bar(Array.from({ length: 21 }, (_, i) => onC(-Math.PI / 2 + i / 20 * Math.PI, .02)), .05);   // sill
  for (const u of [-.62, 0, .62]) bar(Array.from({ length: 15 }, (_, i) => onC(u, i / 14 * Math.PI / 2 * .999)), u ? .03 : .04);
  bar(Array.from({ length: 21 }, (_, i) => onC(-Math.PI / 2 + i / 20 * Math.PI, .9)), .03);
  bar(Array.from({ length: 21 }, (_, i) => onC(-Math.PI / 2 + i / 20 * Math.PI, 1.48)), .05);   // the arch where the roof meets the glass
  for (const sy of [-1, 1]) mk(new THREE.BoxGeometry(.04, .05, .35), steel, .002).position.set(.55, sy * .9, 1.3);   // welded gusset plates
  const hc = document.createElement('canvas'); hc.width = 1024; hc.height = 640; const hudTx = new THREE.CanvasTexture(hc); hudTx.colorSpace = THREE.SRGBColorSpace;
  S.hudM = add(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.06), new THREE.MeshBasicMaterial({ map: hudTx, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))); S.hudM.position.set(1.75, 0, 1.5); S.hudM.rotation.set(Math.PI / 2, 0, -Math.PI / 2, 'ZXY'); S.hudM.layers.enable(2); S.hudM.userData.noCollide = true;
  S.hud = (o = {}) => { const c = hc.getContext('2d'), w = hc.width, h = hc.height; c.clearRect(0, 0, w, h); if (!o.on && o.on !== undefined) { hudTx.needsUpdate = true; return; }
    const col = o.col || 'rgba(120,255,190,.9)'; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4;
    c.beginPath(); c.arc(w / 2, h / 2, 26, 0, 7); c.moveTo(w / 2 - 60, h / 2); c.lineTo(w / 2 - 32, h / 2); c.moveTo(w / 2 + 32, h / 2); c.lineTo(w / 2 + 60, h / 2); c.stroke();   // reticle
    c.lineWidth = 2; c.beginPath(); c.moveTo(80, h / 2 + 40); c.lineTo(w / 2 - 120, h / 2 + 40); c.moveTo(w / 2 + 120, h / 2 + 40); c.lineTo(w - 80, h / 2 + 40); c.stroke();
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(40, h / 2 + k * 50); c.lineTo(70, h / 2 + k * 50); c.stroke(); c.beginPath(); c.moveTo(w - 40, h / 2 + k * 50); c.lineTo(w - 70, h / 2 + k * 50); c.stroke(); }
    for (const [u, v, s, lock] of o.brackets || []) { const x = u * w, y = v * h, d = s * h / 2, L = d * .45; c.lineWidth = lock ? 6 : 3; c.strokeStyle = lock ? 'rgba(255,90,70,.95)' : col;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(x + sx * d, y + sy * (d - L)); c.lineTo(x + sx * d, y + sy * d); c.lineTo(x + sx * (d - L), y + sy * d); c.stroke(); } }
    c.font = '900 64px "DejaVu Sans Mono", monospace'; c.fillStyle = col; if (o.n !== undefined) c.fillText(String(o.n), w - 190, 92); c.font = '700 30px "DejaVu Sans Mono", monospace'; c.fillText(o.label || 'TGT', w - 190, 130);
    hudTx.needsUpdate = true; };
  S.hud({ on: false });
  // ---------------------------------------------------------------- roof: the grab pipe behind the seats, switch panel, dome lamp
  S.grab = V3(-.78, 0, 1.86); S.grabL = V3(-.78, .35, 1.86); S.grabR = V3(-.78, -.35, 1.86);
  mk(new THREE.CylinderGeometry(.03, .03, 1.24, 10), yel, .003).position.copy(S.grab);
  for (const y of [-.62, .62]) { mk(new THREE.CylinderGeometry(.022, .022, .26, 8).rotateX(Math.PI / 2), steel, .002).position.set(-.78, y, 1.99); mk(new THREE.SphereGeometry(.04, 8, 6), steel, .002).position.set(-.78, y, 1.86); }
  for (let i = 0; i < 5; i++) mk(new THREE.BoxGeometry(.05, .015, .016), dark, 0).position.set(-.78, -.4 + i * .2, 1.89);   // grip tape wraps
  { const rp = mk(new THREE.BoxGeometry(.6, .7, .06), olive, .004); rp.position.set(.2, 0, 2.06);
    for (let i = 0; i < 10; i++) { const s2 = mk(new THREE.CylinderGeometry(.008, .008, .05, 6).rotateX(Math.PI / 2), i % 3 ? steel : red, 0); s2.position.set(.05 + (i % 5) * .07, -.15 + Math.floor(i / 5) * .3, 2.01); } }
  S.dome = add(new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), flatM('#ffe2b0', 1))); S.dome.position.set(-.35, 0, 2.12); S.dome.layers.enable(2);
  // ---------------------------------------------------------------- outside: stars (warp streaks), the red star, the station
  S.space = new THREE.Group(); add(S.space);
  { const N = 1400, r = rng(2425); S.st = []; const pos = new Float32Array(N * 12), idx = [];
    for (let i = 0; i < N; i++) { const x = 20 + r() ** .7 * 420, th = r() * Math.PI * 2, rr = (.04 + r() * .9) * x * 1.1; S.st.push([x, Math.cos(th) * rr, Math.sin(th) * rr, th, .0015 + r() * .0016]); idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setIndex(idx);
    S.stars = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ color: 0xe8eeff, side: THREE.DoubleSide, toneMapped: false, fog: false })); S.stars.frustumCulled = false; S.stars.layers.enable(2); S.space.add(S.stars); S.stars.userData.noCollide = true; }
  const glowTex = (inner, outer) => texCanvas(256, 256, (c, w) => { const g2 = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g2.addColorStop(0, inner); g2.addColorStop(.5, outer); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, w); });
  S.redStar = new THREE.Mesh(new THREE.SphereGeometry(150, 40, 20), new THREE.MeshBasicMaterial({ map: texCanvas(512, 256, (c, w, h) => { const r = rng(8); c.fillStyle = '#d0481c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,${150 + r() * 80 | 0},90,${r() * .35})`; c.beginPath(); c.arc(r() * w, r() * h, 6 + r() * 26, 0, 7); c.fill(); } }), toneMapped: false, fog: false }));
  S.redStar.position.set(700, 420, 120); S.redStar.layers.enable(2); S.space.add(S.redStar);
  S.corona = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,110,50,.8)', 'rgba(160,30,10,.3)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); S.corona.scale.set(560, 560, 1); S.corona.position.copy(S.redStar.position); S.corona.layers.enable(2); S.space.add(S.corona);
  S.station = new THREE.Group(); S.space.add(S.station); S.station.position.set(330, -150, -30);
  { S.station.add(new THREE.Mesh(new THREE.SphereGeometry(28, 32, 16), new THREE.MeshBasicMaterial({ color: 0x000000, fog: false })));
    const lens = new THREE.Sprite(new THREE.SpriteMaterial({ map: texCanvas(256, 256, (c, w) => { c.translate(w / 2, w / 2); c.strokeStyle = 'rgba(255,170,120,.9)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, w * .25, 0, 7); c.stroke(); const g2 = c.createRadialGradient(0, 0, w * .24, 0, 0, w * .5); g2.addColorStop(0, 'rgba(255,140,90,.5)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(-w / 2, -w / 2, w, w); }), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    lens.scale.set(115, 115, 1); lens.layers.enable(2); S.station.add(lens);
    const ribM = new THREE.MeshBasicMaterial({ color: 0x1a1416, fog: false }); for (let i = 0; i < 6; i++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(35, .9, 6, 64, Math.PI * .86).rotateZ(-Math.PI * .43), ribM); rb.rotation.order = 'ZXY'; rb.rotation.set(Math.PI / 2, 0, i / 6 * Math.PI); S.station.add(rb); }
    const band = new THREE.Mesh(new THREE.CylinderGeometry(34.5, 34.5, 6, 64, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: texCanvas(1024, 64, (c, w, h) => { const r = rng(9); c.fillStyle = '#16120f'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = r() < .1 ? '#ff4a2a' : 'rgba(255,210,150,.9)'; c.fillRect(r() * w, 10 + r() * 44, 2, 4); } }), fog: false, toneMapped: false, side: THREE.DoubleSide }));
    S.station.add(band); S.station.traverse(m => m.isMesh && m.layers.enable(2)); }
  S.warpL = add(new THREE.PointLight(hex('#dfe8ff'), 0, 8, 1.4)); S.warpL.position.set(2.4, 0, 1.4);
  // ---------------------------------------------------------------- lights
  S.hemi = add(new THREE.HemisphereLight(0xc8d4f0, 0x2a2228, .7));
  S.key = add(new THREE.DirectionalLight(0xffffff, .9)); S.key.position.set(4, 3, 6); S.key.target.position.set(0, 0, .8); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 20 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0008;
  S.instr = [[1.0, .1, .95, '#66f0ff'], [1.0, .7, .9, '#ffb050'], [1.0, -.6, .9, '#7aff9a']].map(([x, y, z, c]) => { const l = add(new THREE.PointLight(hex(c), 0, 2.2, 1.6)); l.position.set(x, y, z); return l; });
  S.engL = add(new THREE.PointLight(hex('#4a90ff'), 0, 4.5, 1.5)); S.engL.position.set(-1.45, 0, .5);
  S.alarmL = add(new THREE.PointLight(hex('#ff2a18'), 0, 6, 1.5)); S.alarmL.position.set(2.3, .4, 2.2);
  S.domeL = add(new THREE.PointLight(hex('#ffe2b0'), 0, 3, 1.6)); S.domeL.position.set(-.35, 0, 1.95);
  let lastWarp = -1;
  const paintStars = warp => { const P = S.stars.geometry.attributes.position, L0 = warp * warp;
    S.st.forEach(([x, y, z, th, k], i) => { const L = Math.max(x * k * 1.2, L0 * x * .85), xt = x + L, ty = -Math.sin(th), tz = Math.cos(th), wh = x * k * (1 - .55 * warp), wt = xt * k * (1 - .85 * warp);
      P.setXYZ(i * 4, x, y + ty * wh, z + tz * wh); P.setXYZ(i * 4 + 1, x, y - ty * wh, z - tz * wh); P.setXYZ(i * 4 + 2, xt, y - ty * wt, z - tz * wt); P.setXYZ(i * 4 + 3, xt, y + ty * wt, z + tz * wt); });
    P.needsUpdate = true; S.stars.geometry.computeBoundingSphere(); };
  const strobe = t => { const ph = (t * 1.5) % 1; return ph < .3 ? 1 : ph < .5 ? .6 : .08; };
  S.light = (t, o = {}) => {
    const warp = clamp(o.warp ?? 0, 0, 1), al = o.alarm ?? 0, eng = o.engine ?? .5, ins = o.instr ?? 1;
    scene.background = hex('#020208').lerp(hex('#0c1430'), warp); scene.fog = null; if (cam.far < 2000) { cam.far = 2000; cam.updateProjectionMatrix(); } if (cam.near > .02) { cam.near = .02; cam.updateProjectionMatrix(); }
    const wq = Math.round(warp * 200) / 200; if (wq !== lastWarp) { lastWarp = wq; paintStars(wq); }
    S.stars.material.color.set('#e8eeff').multiplyScalar(1 - warp * .25);
    const st = o.station ?? true; S.station.visible = st && warp < .5; S.redStar.visible = S.corona.visible = warp < .7;
    S.instr.forEach((l, i) => l.intensity = ins * (2.4 + .4 * Math.sin(t * (5 + i * 3)))); S.engL.intensity = 6 * eng * (1 + .12 * Math.sin(t * 31));
    S.alarmL.intensity = 14 * al * strobe(t); S.domeL.intensity = o.dome ?? 1.2; S.warpL.intensity = 5 * warp;
    S.paintScreens(t, ins, warp);
    S.nutG.rotation.x = .2 * Math.sin(t * 2.1) + (o.nutKick || 0); S.nutG.rotation.y = .12 * Math.sin(t * 1.4 + 1);
    const base = new THREE.Color(1, .97, .95).lerp(new THREE.Color(1, .66, .62), al * strobe(t) * .6).lerp(new THREE.Color(.92, .96, 1.1), warp * .5);
    tkLook(base, o.shade || [.46, .48, .64], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !m.material.isShaderMaterial && !m.layers.isEnabled(2)) m.layers.enable(1); });
  return S;
}
