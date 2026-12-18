// junk_corner (tartarus, BIBLE §4): Nox's workshop in a corner of the industrial rings (c05, c06, c07, c08).
// Clutter list (a mechanic's den built from scrap): two riveted bulkhead walls meeting in a corner, a low ceiling of pipes, cable runs and a
// slow fan; junk piles (plates, drums, gears, cable coils, dead monitors, robot limbs) in the corners; a long workbench on the back wall
// (vice, wrench rack, soldering iron, parts tray, a clamp lamp, a pin-up board of schematics); four cargo crates to sit on round a low
// planning table with a hologram emitter ring and the tally tape on its edge; the ancient terminal on a scrap stand (CRT box, chunky keys,
// cables into the floor); Nox's robots parked (the forklift "MEAN", a vacuum robot with fists); a scratched porthole onto the singularity
// on the side wall; the open +X side looks onto the ring's red haze with far lamps (depth layers: bench / crates / piles / opening / far ring).
// Plan in metres (Z up): back wall at y 4.2 (faces -Y), side wall at x -4.5 (faces +X), open toward +X past x 5.
//   Planning table centre (.2, 2.2), top z .72; hologram anchor S.holo0 = (.2, 2.2, 1.55). Terminal on its stand at (1.8, 3.0), screen faces (-.55, -.84).
//   Crates (seat height): S.seats = { kael (-1.55, 1.15, .6), kirito (-.5, .85, .5), lyra (.95, .8, .5), nox (1.55, 2.05, .45) }.
// API: const JC = junkCorner(); JC.light(t, o = { holo 0..1, lamp 0..1, fog }); JC.term(lines, on) paints the terminal; JC.termPos (screen centre);
//      JC.crates (by name, meshes, for the splinter/spring beats); JC.root.
function junkCorner() {
  const R = rng(6066), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const deckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(606); c.fillStyle = '#c4beb2'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, 252, 252);
      for (const [bx, by] of [[14, 14], [242, 14], [14, 242], [242, 242]]) { c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.arc(x + bx, y + by, 6, 0, 7); c.fill(); } }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 120; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(25,15,8,.45)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    c.fillStyle = 'rgba(30,20,10,.35)'; for (let i = 0; i < 260; i++) c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3);   // filings, screws
    c.strokeStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 90; i++) { c.lineWidth = 1 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 90, y + (r() - .5) * 30); c.stroke(); } });
  deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(3.2, 2.4);
  const deck = cel417('#8d857a', '#2c261f', '#5c5448', 0, deckT);
  const panelT = tkPlate('#6f6a62', 607, { chips: 160, rivets: [[.06, .06], [.94, .06], [.06, .94], [.94, .94], [.5, .06], [.5, .94]] });
  const panelM = cel417('#6f675e', '#1e1916', '#463e37', .3, panelT), steel = cel417('#878a8e', '#26282c', '#55585d', .5), dark = cel417('#34363b', '#0b0b0d', '#1e2024', .3);
  const rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3), yel = cel417('#d4a020', '#5a4410', '#9a7418', .4), olive = cel417('#6e7450', '#23261a', '#4a4e36', .3), teal = cel417('#4f8a86', '#16302e', '#33605c', .3);
  const wood = cel417('#9a7a52', '#3a2816', '#6a5032', .1, texCanvas(256, 256, (c, w, h) => { const r = rng(608); c.fillStyle = '#d8c8a8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(60,35,15,.45)'; for (let i = 0; i < 40; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const y = r() * h; c.moveTo(0, y); c.bezierCurveTo(w * .3, y + (r() - .5) * 14, w * .7, y + (r() - .5) * 14, w, y + (r() - .5) * 8); c.stroke(); } }));
  // ---- floor, walls, ceiling
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(16, 12), deck)); S.floor.position.set(.5, .6, 0); S.floor.receiveShadow = true;
  for (let x = -4.5; x < 5.2; x += 1.2) { const p = add(M(new THREE.BoxGeometry(1.18, .1, 3.6).translate(0, 0, 1.8), panelM, .006)); p.position.set(x + .6, 4.25, 0); }
  for (let y = -3.4; y < 4.2; y += 1.2) { const p = add(M(new THREE.BoxGeometry(.1, 1.18, 3.6).translate(0, 0, 1.8), panelM, .006)); p.position.set(-4.55, y + .6, 0); }
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(12, 10), dark)); ceil.position.set(.3, .6, 3.9); ceil.rotation.x = Math.PI;
  for (const [y, z, m] of [[3.9, 3.3, steel], [3.7, 3.55, rust], [3.95, 2.9, steel]]) { const pp = add(M(new THREE.CylinderGeometry(.08, .08, 10, 10).rotateZ(Math.PI / 2), m, .005)); pp.position.set(.3, y, z); }
  for (const [x, z] of [[-4.25, 3.3], [-4.2, 3.0]]) { const pp = add(M(new THREE.CylinderGeometry(.07, .07, 8, 10).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), steel, .005)); pp.position.set(x, .4, z); pp.rotation.set(Math.PI / 2, 0, 0); }
  for (const x of [-2.6, 1.0, 3.4]) { const v = add(M(new THREE.TorusGeometry(.11, .022, 6, 16), cel417('#b8343a', '#4a1013', null, .3), .004)); v.position.set(x, 3.78, 3.3); v.rotation.x = Math.PI / 2; }
  // sagging cable runs between ceiling hooks
  for (const [a, b, sag] of [[V3(-4.3, 3.9, 3.6), V3(3.6, 3.9, 3.7), .5], [V3(-4.4, -2.5, 3.5), V3(-4.4, 3.9, 3.6), .4], [V3(-3, 3.9, 3.5), V3(2, -1, 3.8), .6]]) {
    const mid = a.clone().lerp(b, .5).add(V3(0, 0, -sag)), cv2 = new THREE.QuadraticBezierCurve3(a, mid, b); add(M(new THREE.TubeGeometry(cv2, 24, .018, 5), dark, .004)); }
  // ---- the scratched porthole on the side wall (onto the singularity: a violet swirl, used again in c08)
  const portT = texCanvas(512, 512, (c, w, h) => { const r = rng(609); c.fillStyle = '#05030a'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(230,220,255,${r() * .8})`; c.fillRect(r() * w, r() * h, 1.5, 1.5); }
    for (let k = 0; k < 7; k++) { c.strokeStyle = `rgba(${170 + k * 10},${110 + k * 12},255,${.5 - k * .05})`; c.lineWidth = 16 - k * 1.6; c.beginPath(); for (let a = 0; a < 9; a += .05) { const rr = 18 + a * 22 + k * 6; c.lineTo(w / 2 + Math.cos(a + k) * rr, h / 2 + Math.sin(a + k) * rr * .55); } c.stroke(); }
    c.fillStyle = '#000'; c.beginPath(); c.arc(w / 2, h / 2, 34, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 160, y + (r() - .5) * 40); c.stroke(); } });   // scratches on the glass
  S.port = add(new THREE.Mesh(new THREE.CircleGeometry(.5, 40), new THREE.MeshBasicMaterial({ map: portT, toneMapped: false }))); S.port.position.set(-4.48, -1.2, 1.9); S.port.rotation.set(Math.PI / 2, Math.PI / 2, 0); S.port.layers.enable(2);
  const portRim = add(M(new THREE.TorusGeometry(.53, .07, 8, 32), steel, .006)); portRim.position.copy(S.port.position); portRim.rotation.copy(S.port.rotation);
  for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2, b = add(M(new THREE.SphereGeometry(.025, 6, 4), dark, .002)); b.position.set(-4.44, -1.2 + Math.cos(an) * .53, 1.9 + Math.sin(an) * .53); }
  // ---- the open +X side: a railing and the red haze of the ring with far lamps
  const railM = cel417('#c8a24a', '#4a3a12', '#8a6e2a', .5);
  const r1 = add(M(new THREE.CylinderGeometry(.04, .04, 8, 8).rotateX(Math.PI / 2), railM, .004)); r1.position.set(5.2, .4, 1.05); r1.rotation.set(Math.PI / 2, 0, 0);
  for (let y = -3.4; y < 4.2; y += 1.5) { const p = add(M(new THREE.CylinderGeometry(.035, .035, 1.05, 6).rotateX(Math.PI / 2).translate(0, 0, .525), railM, .003)); p.position.set(5.2, y, 0); }
  const farT = texCanvas(512, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#2a1410'); g2.addColorStop(.55, '#7a3220'); g2.addColorStop(1, '#ff7a3a'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    const r = rng(610); for (let i = 0; i < 5; i++) { c.strokeStyle = 'rgba(20,8,6,.9)'; c.lineWidth = 10 + i * 3; c.beginPath(); c.ellipse(w / 2, h * (1.4 + i * .1), w * (.6 + i * .12), h * (.6 + i * .1), 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      for (let k = 0; k < 14; k++) { const an = Math.PI * (1.05 + .9 * k / 13); c.fillStyle = 'rgba(255,190,110,.9)'; c.fillRect(w / 2 + Math.cos(an) * w * (.6 + i * .12) - 1.5, h * (1.4 + i * .1) + Math.sin(an) * h * (.6 + i * .1) - 1.5, 3, 3); } } });
  S.far = add(new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ map: farT, toneMapped: false, fog: false }))); S.far.position.set(22, .5, 2); S.far.rotation.set(Math.PI / 2, -Math.PI / 2, 0); S.far.layers.enable(2);
  // ---- junk piles: plates, drums, gears, coils, dead monitors, robot limbs
  const gearG = r0 => { const sh = new THREE.Shape(); const n = 10; for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r0 : r0 * 1.18; sh.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } const hole = new THREE.Path(); hole.absarc(0, 0, r0 * .35, 0, Math.PI * 2, true); sh.holes.push(hole); return new THREE.ExtrudeGeometry(sh, { depth: r0 * .2, bevelEnabled: false }); };
  const pile = (cx, cy, n, seed, rad = 1) => { const r = rng(seed); for (let i = 0; i < n; i++) { const k = r(), an = r() * 7, d = r() * rad, x = cx + Math.cos(an) * d, y = cy + Math.sin(an) * d, z = Math.max(0, (rad - d) * .7 * r());
      let m; const mat = [steel, rust, dark, olive, yel, teal][Math.floor(r() * 6)];
      if (k < .3) m = M(new THREE.BoxGeometry(.3 + r() * .6, .2 + r() * .5, .04 + r() * .06), mat, .004);
      else if (k < .45) m = M(new THREE.CylinderGeometry(.18 + r() * .1, .18 + r() * .1, .5 + r() * .3, 12).rotateX(Math.PI / 2), mat, .005);
      else if (k < .6) m = M(gearG(.1 + r() * .14), mat, .004);
      else if (k < .72) m = M(new THREE.TorusGeometry(.14 + r() * .1, .03, 6, 18), dark, .003);
      else if (k < .84) m = M(tkRockGeo(.2 + r() * .2, .15 + r() * .15, .12 + r() * .1, seed + i, 0, .3), mat, .005);
      else m = M(new THREE.BoxGeometry(.32, .26, .26), dark, .005);
      m.position.set(x, y, z + .06); m.rotation.set(r() * 3, r() * 3, r() * 3); add(m); } };
  pile(3.7, 3.5, 34, 611, 1.0); pile(-3.8, -.1, 26, 612, .8); pile(-3.5, -2.6, 22, 613, .9); pile(4.2, -2.4, 18, 614, .8);
  // dead monitors with cracked screens (two on the back pile, one on the side pile)
  for (const [x, y, z, yaw] of [[3.3, 3.35, .55, -1.9], [3.95, 3.1, .3, -2.3], [-3.7, .4, .45, -.2]]) { const mo = add(M(new THREE.BoxGeometry(.36, .3, .3), cel417('#c8c0b0', '#4a4438', null, .3), .005)); mo.position.set(x, y, z); mo.rotation.z = yaw;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.26, .2), flatM('#1b2a28', 1)); scr.position.set(.181, 0, .01); scr.rotation.set(Math.PI / 2, Math.PI / 2, 0); mo.add(scr); }
  // ---- the workbench on the back wall: top, legs, vice, tools rack, parts tray, clamp lamp, schematics board
  const wb = new THREE.Group(); add(wb); wb.position.set(-2.0, 3.75, 0); S.bench = wb;
  add(M(new THREE.BoxGeometry(2.4, .7, .07).translate(0, 0, .9), wood, .006), wb); for (const sx of [-1.1, 1.1]) for (const sy of [-.28, .28]) add(M(new THREE.BoxGeometry(.06, .06, .9).translate(sx, sy, .45), dark, .003), wb);
  add(M(new THREE.BoxGeometry(2.3, .6, .04).translate(0, 0, .25), steel, .004), wb);   // lower shelf
  { const vice = add(M(new THREE.BoxGeometry(.22, .14, .12).translate(-.85, -.2, 1.0), cel417('#3a6a8a', '#10202a', null, .4), .004), wb); }
  const rack = add(M(new THREE.BoxGeometry(1.6, .04, .6).translate(.2, .33, 1.55), wood, .004), wb);
  for (let i = 0; i < 9; i++) { const tl = add(M(new THREE.BoxGeometry(.03, .02, .22 + (i % 3) * .06).translate(-.45 + i * .16, .3, 1.5), i % 2 ? steel : rust, .002), wb); tl.rotation.y = (i % 3 - 1) * .08; }
  const tray = add(M(new THREE.BoxGeometry(.4, .25, .05).translate(.6, -.1, .96), steel, .003), wb);
  for (let i = 0; i < 12; i++) { const b = add(M(new THREE.SphereGeometry(.018, 6, 4), [yel, steel, rust][i % 3], .001), wb); b.position.set(.45 + (i % 4) * .08, -.18 + Math.floor(i / 4) * .07, .99); }
  const schemT = texCanvas(512, 384, (c, w, h) => { const r = rng(615); c.fillStyle = '#2a4a7a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 2;
    for (let i = 0; i < 9; i++) { c.strokeRect(20 + r() * 380, 20 + r() * 280, 30 + r() * 90, 20 + r() * 60); } for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(r() * w, r() * h); c.lineTo(r() * w, r() * h); c.stroke(); }
    c.beginPath(); c.arc(380, 200, 60, 0, 7); c.stroke(); c.beginPath(); c.arc(380, 200, 20, 0, 7); c.stroke(); c.font = '700 22px "DejaVu Sans Mono", monospace'; c.fillStyle = '#e8f0ff'; c.fillText('MEAN v4', 24, h - 20); c.fillText('LIFT 2G?', 320, h - 20); });
  for (const [x, z, rot, t] of [[-.5, 1.95, .04, schemT], [.55, 2.05, -.06, schemT]]) { const sp = add(new THREE.Mesh(new THREE.PlaneGeometry(.75, .56), cel417('#ffffff', '#606878', null, 0, t)), wb); sp.position.set(x, .41, z); sp.rotation.set(Math.PI / 2, 0, rot); sp.rotation.order = 'XZY'; sp.rotateY(Math.PI); sp.rotateY(Math.PI); }
  // clamp lamp: warm pool on the bench
  const cl = add(M(new THREE.ConeGeometry(.12, .18, 14, 1, true).rotateX(-Math.PI / 2), yel, .004), wb); cl.position.set(-.3, -.05, 1.55); cl.material.side = THREE.DoubleSide;
  const clB = add(new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), flatM('#ffd890', 2.4)), wb); clB.position.set(-.3, -.05, 1.48); clB.layers.enable(2);
  S.benchL = add(new THREE.SpotLight(hex('#ffc070'), 9, 5, .9, .6, 1.5), wb); S.benchL.position.set(-.3, -.05, 1.5); S.benchL.target.position.set(-.3, -.1, .9); wb.add(S.benchL.target);
  // ---- crates to sit on (stencilled cargo) + the planning table with the emitter ring and the tally tape
  const crateT = (txt, seed) => texCanvas(256, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = '#8a7a5a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.moveTo(6, 6); c.lineTo(w - 6, h - 6); c.stroke();
    c.fillStyle = 'rgba(240,236,226,.9)'; c.font = '900 36px "DejaVu Sans Mono", monospace'; c.fillText(txt, 22, 140); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .2})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 1 + r() * 3); } });
  S.seats = { kael: V3(-1.3, 1.85, .6), kirito: V3(-.45, 1.2, .5), lyra: V3(.95, 1.2, .5), nox: V3(1.3, 2.48, .45) };
  S.crates = {}; let ci = 0;
  for (const [k, p] of Object.entries(S.seats)) { const sz = k === 'kael' ? .62 : .52, ht = p.z; const g2 = new THREE.Group(); add(g2); g2.position.set(p.x, p.y, 0); g2.rotation.z = (ci - 1.5) * .22;
    const b = add(M(new THREE.BoxGeometry(sz, sz * .8, ht).translate(0, 0, ht / 2), cel417('#ffffff', '#4a4030', null, .2, crateT(['C-7 ORE', 'R-12', 'SLAG', 'PARTS'][ci], 620 + ci)), .007), g2); g2.box = b; S.crates[k] = g2; ci++;
    for (const sy of [-1, 1]) { const st = add(M(new THREE.BoxGeometry(sz + .01, .04, ht + .01).translate(0, sy * sz * .25, ht / 2), dark, .002), g2); } }
  // a tally board scratched into Nox's crate side: "YEAR 26" (shot c06_s004)
  S.yearT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(250,245,235,.92)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { const x = 40 + i * 70; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 12, 40); c.lineTo(x + k * 12 + 3, 120); c.stroke(); } c.beginPath(); c.moveTo(x - 8, 110); c.lineTo(x + 50, 50); c.stroke(); }
    c.font = '900 70px "DejaVu Sans Mono", monospace'; c.fillStyle = 'rgba(250,245,235,.95)'; c.fillText('YEAR 26', 60, 220); });
  { const cr = S.crates.nox, sz = .52; S.yearDecal = add(new THREE.Mesh(new THREE.PlaneGeometry(.46, .23), new THREE.MeshBasicMaterial({ map: S.yearT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })), cr); S.yearDecal.position.set(0, -sz * .4 - .006, .25); S.yearDecal.rotation.set(Math.PI / 2, Math.PI, 0); }
  const tbl = new THREE.Group(); add(tbl); tbl.position.set(.2, 2.2, 0); S.table = tbl;
  add(M(new THREE.CylinderGeometry(.7, .72, .06, 28).rotateX(Math.PI / 2).translate(0, 0, .72), steel, .006), tbl);
  add(M(new THREE.CylinderGeometry(.12, .3, .7, 12).rotateX(Math.PI / 2).translate(0, 0, .35), dark, .004), tbl);
  S.emit = add(new THREE.Mesh(new THREE.TorusGeometry(.22, .02, 6, 28), flatM('#6ff0ff', 1.6)), tbl); S.emit.position.z = .76; S.emit.layers.enable(2);
  const tapeT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; for (let i = 0; i < 46; i++) { const x = 8 + i * 11; c.beginPath(); c.moveTo(x, 12); c.lineTo(x + 2, 52); c.stroke(); if (i % 5 === 4) { c.beginPath(); c.moveTo(x - 46, 48); c.lineTo(x + 4, 14); c.stroke(); } } });
  { const tp = add(new THREE.Mesh(new THREE.CylinderGeometry(.722, .722, .05, 40, 1, true, -.9, 1.8).rotateX(Math.PI / 2), cel417('#ffffff', '#606060', null, 0, tapeT)), tbl); tp.position.z = .72; }
  // ---- the ancient terminal on a scrap stand: a CRT box, chunky keyboard, cables
  const tg = new THREE.Group(); add(tg); tg.position.set(1.8, 3.0, 0); tg.rotation.z = Math.atan2(-.84, -.55); S.termG = tg;
  add(M(new THREE.BoxGeometry(.5, .6, .62).translate(0, 0, .31), rust, .006), tg);   // stand (a scrap drum crate)
  const crt = add(M(new THREE.BoxGeometry(.52, .5, .44).translate(-.02, 0, .86), cel417('#c9bc9a', '#4a4232', '#8a7f62', .3), .007), tg);
  add(M(new THREE.BoxGeometry(.3, .4, .34).translate(-.3, 0, .84), cel417('#b8ab8a', '#443c2c', null, .2), .005), tg);   // CRT back hump
  add(M(new THREE.BoxGeometry(.26, .5, .05).translate(.36, 0, .64).rotateY(0), cel417('#7a705a', '#2a2418', null, .2), .004), tg);   // keyboard
  for (let i = 0; i < 18; i++) { const k = add(M(new THREE.BoxGeometry(.04, .04, .03), cel417('#d8ccb0', '#5a503a', null, .2), .0015), tg); k.position.set(.3 + (i % 3) * .05, -.2 + Math.floor(i / 3) * .08, .675); }
  const tc = document.createElement('canvas'); tc.width = 512; tc.height = 384; const tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace;
  S.termScr = add(new THREE.Mesh(new THREE.PlaneGeometry(.4, .3), new THREE.MeshBasicMaterial({ map: tt, toneMapped: false })), tg); S.termScr.position.set(.252, 0, .88); S.termScr.rotation.set(Math.PI / 2, Math.PI / 2, 0); S.termScr.layers.enable(2);
  S.termGlow = add(new THREE.PointLight(hex('#8affc8'), 0, 2.4, 2), tg); S.termGlow.position.set(.5, 0, .9);
  for (let i = 0; i < 3; i++) { const cvv = new THREE.QuadraticBezierCurve3(V3(-.3, 0, .7), V3(-.5, (i - 1) * .3, .1), V3(-.7 - i * .2, (i - 1) * .5, .02)); add(M(new THREE.TubeGeometry(cvv, 12, .015, 5), dark, .003), tg); }
  S.term = (lines, on = 1, t = 0) => { const c = tc.getContext('2d'); c.fillStyle = on ? '#06140c' : '#0a0c0a'; c.fillRect(0, 0, 512, 384); if (on) { c.font = '700 30px "DejaVu Sans Mono", monospace';
      lines.forEach((L, i) => { c.fillStyle = L.col || '#9affc8'; c.fillText(L.t, 20, 50 + i * 42); }); c.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 384; y += 4) c.fillRect(0, y, 512, 2); }
    tt.needsUpdate = true; S.termGlow.intensity = on ? 2.2 : 0; };
  S.term([], 0);
  S.termPos = () => S.termScr.getWorldPosition(V3());
  // ---- Nox's parked robots: the forklift "MEAN" and a vacuum robot with fists
  const fk = new THREE.Group(); add(fk); fk.position.set(3.7, 1.0, 0); fk.rotation.z = Math.PI * .85; S.forklift = fk;
  add(M(new THREE.BoxGeometry(.9, .6, .45).translate(0, 0, .4), yel, .007), fk); add(M(new THREE.BoxGeometry(.4, .5, .5).translate(-.2, 0, .85), yel, .006), fk);
  for (const [x, y] of [[.3, .32], [.3, -.32], [-.3, .32], [-.3, -.32]]) { const wh = add(M(new THREE.CylinderGeometry(.14, .14, .1, 14), dark, .004), fk); wh.position.set(x, y, .14); }
  for (const sy of [-.18, .18]) { add(M(new THREE.BoxGeometry(.05, .05, 1.2).translate(.47, sy, .6), steel, .003), fk); add(M(new THREE.BoxGeometry(.6, .06, .03).translate(.78, sy, .08), steel, .003), fk); }
  tkDecal(fk.children[0], tkStencil('MEAN', { w: 256, h: 96, seed: 61 }), .4, .15, [0, -.302, .45], [Math.PI / 2, 0, Math.PI]);
  const eyeF = add(new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), flatM('#ff4030', 2)), fk); eyeF.position.set(-.02, 0, 1.12); eyeF.layers.enable(2); S.mean = eyeF;
  const vb = new THREE.Group(); add(vb); vb.position.set(-3.3, 2.7, 0); vb.rotation.z = -.4; S.vacuum = vb;
  add(M(new THREE.CylinderGeometry(.3, .32, .22, 20).rotateX(Math.PI / 2).translate(0, 0, .14), teal, .006), vb); add(M(new THREE.SphereGeometry(.12, 12, 8).translate(0, 0, .3), dark, .004), vb);
  for (const sd of [-1, 1]) { add(M(new THREE.CylinderGeometry(.025, .025, .3, 6).rotateZ(Math.PI / 2).translate(.1, sd * .42, .25), steel, .002), vb); add(M(new THREE.SphereGeometry(.09, 10, 8).scale(1.2, 1, 1).translate(.12, sd * .58, .25), cel417('#c83a30', '#4a1010', null, .4), .004), vb); }
  // ---- string bulbs on the back wall + the hanging work lamp over the table + a slow fan
  for (let i = 0; i < 9; i++) { const b = add(new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), flatM('#ffd080', 2.2))); b.position.set(-3.8 + i * .95, 4.1 - .04 * Math.sin(i), 3.0 - .12 * Math.sin(i * 1.3 + 1) ** 2); b.layers.enable(2); }
  { const cvv = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => V3(-3.8 + i * .95, 4.12, 3.04 - .12 * Math.sin(i * 1.3 + 1) ** 2))); add(new THREE.Mesh(new THREE.TubeGeometry(cvv, 40, .006, 4), dark)); }
  const shade = add(M(new THREE.ConeGeometry(.3, .25, 18, 1, true).rotateX(-Math.PI / 2), cel417('#5a6a5a', '#1a221a', null, .5), .005)); shade.position.set(.2, 2.0, 2.65); shade.material.side = THREE.DoubleSide;
  add(new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1.2, 4).rotateX(Math.PI / 2), dark)).position.set(.2, 2.0, 3.35);
  const bulb = add(new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), flatM('#ffe0a0', 2.6))); bulb.position.set(.2, 2.0, 2.56); bulb.layers.enable(2); S.bulb = bulb;
  S.lamp = add(new THREE.SpotLight(hex('#ffc27a'), 26, 7, 1.05, .55, 1.4)); S.lamp.position.set(.2, 2.0, 2.5); S.lamp.target.position.set(.1, 1.5, 0); add(S.lamp.target); S.lamp.castShadow = true; S.lamp.shadow.mapSize.set(1024, 1024); S.lamp.shadow.bias = -.0005;
  S.fan = new THREE.Group(); add(S.fan); S.fan.position.set(3.2, 3.6, 3.4); S.fan.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const bl = add(M(new THREE.BoxGeometry(.45, .1, .015).translate(.25, 0, 0), dark, .003), S.fan); bl.rotation.z = i * Math.PI / 2; }
  add(M(new THREE.TorusGeometry(.52, .025, 6, 28), steel, .003), S.fan);

  // ---- wall clutter: shelves of jars and boxes on the side wall, a pegboard, vertical pipes, posters, Nox's spray tag, chalk sums, a tarp
  const shelfM = cel417('#5a5048', '#1a1612', null, .2);
  for (const z of [1.2, 1.75, 2.3]) { add(M(new THREE.BoxGeometry(.4, 2.2, .04).translate(-4.28, 2.4, z), shelfM, .004));
    const r = rng(z * 100); for (let i = 0; i < 9; i++) { const k = r(), y = 1.45 + i * .23 + r() * .05; let m;
      if (k < .4) m = M(new THREE.CylinderGeometry(.06, .06, .16 + r() * .08, 10).rotateX(Math.PI / 2), [teal, yel, rust, steel][i % 4], .002);
      else if (k < .75) m = M(new THREE.BoxGeometry(.25, .18, .14 + r() * .1), [olive, dark, wood][i % 3], .003);
      else m = M(new THREE.TorusGeometry(.08, .025, 6, 14), dark, .002);
      m.position.set(-4.25, y, z + .1 + (k < .75 ? .04 : .08)); add(m); } }
  const pegT = texCanvas(512, 256, (c, w, h) => { c.fillStyle = '#7a6a52'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.55)'; for (let x = 12; x < w; x += 24) for (let y = 12; y < h; y += 24) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
    c.strokeStyle = '#1a1a1e'; c.lineCap = 'round'; const r = rng(616); for (let i = 0; i < 12; i++) { const x = 30 + i * 38; c.lineWidth = 6 + r() * 6; c.beginPath(); c.moveTo(x, 40); c.lineTo(x + (r() - .5) * 10, 120 + r() * 90); c.stroke(); if (i % 3 === 0) { c.beginPath(); c.arc(x, 40, 14, 0, 7); c.stroke(); } } });
  { const pg = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), cel417('#ffffff', '#4a4038', null, 0, pegT))); pg.position.set(1.1, 4.18, 1.75); pg.rotation.set(Math.PI / 2, 0, 0); }
  for (const x of [-3.7, -.9, 2.6, 4.6]) { const vp = add(M(new THREE.CylinderGeometry(.06, .06, 3.9, 8).rotateX(Math.PI / 2).translate(0, 0, 1.95), x > 2 ? rust : steel, .004)); vp.position.set(x, 4.1, 0); }
  const posterT = (title, sub, col, seed) => texCanvas(256, 384, (c, w, h) => { const r = rng(seed); c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; c.font = '900 44px "DejaVu Sans", sans-serif'; c.fillText(title, 18, 70); c.font = '700 22px "DejaVu Sans Mono", monospace'; c.fillText(sub, 18, 110);
    c.strokeStyle = '#16171a'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, 240, 70, 0, 7); c.stroke(); c.beginPath(); c.moveTo(w / 2 - 90, 240); c.lineTo(w / 2 + 90, 240); c.stroke();
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${r() * .5})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } c.globalCompositeOperation = 'source-over';
    c.fillStyle = 'rgba(60,40,20,.25)'; c.fillRect(0, h - 60, w, 60); });
  for (const [x, z, t, rot] of [[3.4, 2.1, posterT('WORK', 'IS ORDER', '#c8b070', 617), .05], [-3.1, 2.3, posterT('2G', 'BEND THE KNEES', '#b86048', 618), -.04]]) { const pp = add(new THREE.Mesh(new THREE.PlaneGeometry(.6, .9), cel417('#ffffff', '#605040', null, 0, t))); pp.position.set(x, 4.18, z); pp.rotation.set(Math.PI / 2, 0, rot); }
  const tagT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(120,230,200,.85)'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.font = '900 150px "DejaVu Sans", sans-serif'; c.strokeText('NOX', 70, 175); c.fillStyle = 'rgba(30,20,20,.9)'; c.fillText('NOX', 70, 175);
    c.fillStyle = 'rgba(120,230,200,.6)'; for (let i = 0; i < 6; i++) c.fillRect(90 + i * 55, 180, 5, 20 + i * 9); });
  { const tg2 = add(new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), new THREE.MeshBasicMaterial({ map: tagT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }))); tg2.position.set(-4.48, .9, 2.0); tg2.rotation.set(Math.PI / 2, Math.PI / 2, 0); }
  const sumT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(245,240,230,.8)'; c.font = '700 34px "DejaVu Sans Mono", monospace'; ['F = m·2g', '417 → ? ', 'Δv 11.2', 'x³ ≠ 9G'].forEach((t, i) => c.fillText(t, 20 + (i % 2) * 250, 60 + Math.floor(i / 2) * 90)); });
  { const sm = add(new THREE.Mesh(new THREE.PlaneGeometry(1.1, .55), new THREE.MeshBasicMaterial({ map: sumT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }))); sm.position.set(-.1, 4.16, 2.55); sm.rotation.set(Math.PI / 2, 0, 0); }
  { const tarp = add(M(new THREE.PlaneGeometry(1.4, 2.2, 6, 8), cel417('#4f6a5a', '#16221c', '#344a3e', .1), .004)); const P = tarp.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, .08 * Math.sin(P.getX(i) * 7) * (1 - (P.getY(i) + 1.1) / 2.2)); tarp.geometry.computeVertexNormals(); tarp.material.side = THREE.DoubleSide; tarp.position.set(4.6, 3.9, 1.4); tarp.rotation.set(Math.PI / 2, 0, 0); }
  // ---- lights: dim warm hemi, the hologram key (cyan), a red ring spill from the open side
  S.hemi = add(new THREE.HemisphereLight(0xffd8b0, 0x3a2a30, .55));
  S.holoL = add(new THREE.PointLight(hex('#66e8ff'), 0, 6, 1.6)); S.holoL.position.set(.2, 2.2, 1.6);
  S.ringL = add(new THREE.DirectionalLight(0xff6a3a, .5)); S.ringL.position.set(10, -2, 3); S.ringL.target.position.set(0, 1, 1); add(S.ringL.target);
  S.fill = add(new THREE.DirectionalLight(0xffe4c0, .55)); S.fill.position.set(-3, -6, 6); S.fill.target.position.set(0, 1.5, .5); add(S.fill.target); S.fill.castShadow = true;
  Object.assign(S.fill.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 }); S.fill.shadow.mapSize.set(2048, 2048); S.fill.shadow.bias = -.0005;
  S.holo0 = V3(.2, 2.2, 1.55);
  S.light = (t, o = {}) => {
    scene.background = hex('#1c1410'); if (!scene.fog || !scene.fog.isFogExp2) scene.fog = new THREE.FogExp2(hex('#3a2a24'), .02); scene.fog.color.set('#3a2620'); scene.fog.density = o.fog ?? .022;
    const hol = o.holo ?? 0, fl = 1 - .06 * Math.max(0, Math.sin(t * 23)) * Math.max(0, Math.sin(t * 3.1));
    S.lamp.intensity = 26 * (o.lamp ?? 1) * fl; S.bulb.material.color.setScalar((o.lamp ?? 1) * 2.6 * fl);
    S.holoL.intensity = 5 * hol * (1 - .12 * Math.max(0, Math.sin(t * 17))); S.emit.material.color.set('#6ff0ff').multiplyScalar(.6 + 1.2 * hol);
    S.fan.rotation.z = t * 2.4; S.mean.material.color.set('#ff4030').multiplyScalar(1.2 + .8 * (Math.sin(t * 2) > 0));
    tkLook(o.base || '#fff0e0', o.shade || [.42, .4, .52], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
