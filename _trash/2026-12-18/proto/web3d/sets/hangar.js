// hangar (tartarus, BIBLE §4: "forgotten maintenance bay turned hangar: Nox's ship under a tarp, open hatch, blast doors to space"; c09_s003, s034, s035).
// Needs characters/nox_ship.js included before this file (the set builds Nox's ship and exposes it as S.ship).
// Clutter list (a decommissioned maintenance bay Nox took over): riveted deck plates with oil stains, scuffs and tyre marks; a faded yellow landing
// circle, chevrons to the doors, hazard stripes on the threshold, the floor stencil "BAY 13"; ribbed side walls (I-beam columns every 4 m),
// pipe runs, cable trays, vent fans, faded wall stencils ("MAINTENANCE BAY 13", "DECOMMISSIONED"), warning plates, a fire-hose box, lockers;
// a catwalk on the back wall with railings and a stair, the dead control booth window above it; an overhead gantry bridge with a crane
// trolley, chain and hook; roof trusses with dead cage lamps; the blast doors (two slabs sliding apart) in a heavy frame with hazard edges,
// space beyond (stars, the dying red star, the station cage edge) behind a faint shield film; Nox's ship on its struts under a patched tarp;
// a scaffold work stand at the nose, a fuel cart with a hose snaking to the ship, cable spools, gas cylinders in a rack, crate stacks, drum
// clusters, a tool cart, scattered debris (bolts, sheet scraps, rags); the red alarm beacon chain (rotating beams); dust motes in the air.
// Depth layers (camera from the back/side looking to the doors): debris + crates near the lens / Nox's ship / gantry, spools, scaffold /
// the door wall and frame / space (stars, red star).
// Plan in metres (Z up): floor z 0 over x -12..14, y -10..10; back wall x -12 (catwalk z 5, x -12..-10.5); side walls y +-10; ceiling z 12;
//   door wall x 14 with the opening y -7..7, z 0..9 (doors slide apart along y, S.doors(u)); space backdrop at x 90.
//   Nox's ship at the origin, nose +X (to the doors), hatch on the -Y flank: S.hatch = sill centre (.55, -1.47, 1.05) world (a jump from the floor).
//   S.hatchTip() = the lip tip when open (about (.55, -2.98, .78)); S.inside = a point .6 m inside the opening (Kael leans out from here).
//   Free run lane to the hatch: the floor x -2..4, y -2.5..-9 is clear. Tarp pile when pulled off: centre (-4.3, -5.9); fuel cart at (-7.8, -6.6).
// API: const HG = hangar(); HG.light(t, { alarm 0..1, engine 0..1, hatch, gear, shake, fog }) (sets background, fog, lights, tkLook, and updates the ship);
//      HG.tarp(u) 0 covering .. 1 gone (lies in a heap); HG.doors(u) 0 shut .. 1 open; HG.ship (noxShip417); HG.hatch; HG.root; HG.beacons.

function hangar() {
  const R = rng(1313), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const mk = (g, m, ol = .006, p = root) => add(M(g, m, ol), p);
  // ---------------------------------------------------------------- materials and painted maps
  const deckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(131); c.fillStyle = '#cfccc4'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.fillStyle = `rgba(0,0,0,${.03 + r() * .08})`; c.fillRect(x + 4, y + 4, 248, 248);
      c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, 252, 252); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.5; c.strokeRect(x + 6, y + 6, 244, 244);
      for (const [bx, by] of [[14, 14], [242, 14], [14, 242], [242, 242]]) { c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.arc(x + bx, y + by, 6, 0, 7); c.fill(); } }
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 110; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(15,10,6,.5)'); g2.addColorStop(.7, 'rgba(15,10,6,.2)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }   // oil
    c.strokeStyle = 'rgba(20,14,10,.3)'; for (let i = 0; i < 12; i++) { c.lineWidth = 8 + r() * 10; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.bezierCurveTo(x + r() * 300, y + (r() - .5) * 200, x + r() * 300, y + (r() - .5) * 300, x + 200 + r() * 300, y + (r() - .5) * 300); c.stroke(); }   // tyre marks
    c.strokeStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 160; i++) { c.lineWidth = 1 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 80, y + (r() - .5) * 30); c.stroke(); } });
  deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(6.5, 5);
  const deck = cel417('#8a8780', '#2a2622', '#5c5850', 0, deckT);
  const wallT = tkPlate('#6b6f76', 1314, { chips: 140, rivets: [[.04, .04], [.96, .04], [.04, .96], [.96, .96], [.5, .04], [.5, .96], [.04, .5], [.96, .5]] }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping;
  const wallM = cel417('#646870', '#1a1c20', '#3c4046', .2, wallT), steel = cel417('#878a8e', '#26282c', '#55585d', .5), dark = cel417('#34363b', '#0b0b0d', '#1e2024', .3);
  const rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3), yel = cel417('#d4a020', '#5a4410', '#9a7418', .4), olive = cel417('#6e7450', '#23261a', '#4a4e36', .3), red = cel417('#a83a30', '#3a1010', null, .3);
  const teal = cel417('#4f7a76', '#16302e', null, .3), blueM = cel417('#3a5a8a', '#101a2a', null, .3);
  const hazT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 44) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 22, h); c.lineTo(x + 22 + h, 0); c.lineTo(x + h, 0); c.fill(); }
    const r = rng(9); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 12, 1 + r() * 4); } });
  hazT.wrapS = THREE.RepeatWrapping;
  const decal = (tex, w, h, pos, rot, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, opacity: o.op ?? 1 }));
    m.position.set(...pos); m.rotation.set(...rot, 'ZXY'); add(m); return m; };   // rot [0,0,a] lies on the floor; [PI/2, 0, a]: a wall decal; a = 0 faces -Y, PI faces +Y, PI/2 faces +X, -PI/2 faces -X
  // ---------------------------------------------------------------- floor, walls, ceiling
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(26, 20), deck)); S.floor.position.set(1, 0, 0); S.floor.receiveShadow = true;
  const wallPanel = (w, h, pos, rot, rep) => { const t2 = wallT.clone(); t2.needsUpdate = true; t2.repeat.set(...rep); const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), cel417('#646870', '#1a1c20', '#3c4046', .2, t2))); m.position.set(...pos); m.rotation.set(...rot, 'ZXY'); m.receiveShadow = true; return m; };
  wallPanel(20, 12, [-12, 0, 6], [Math.PI / 2, 0, Math.PI / 2], [6, 4]);   // back wall, faces +X
  wallPanel(26, 12, [1, 10, 6], [Math.PI / 2, 0, 0], [8, 4]);         // +Y wall, faces -Y
  wallPanel(26, 12, [1, -10, 6], [Math.PI / 2, 0, Math.PI], [8, 4]);              // -Y wall, faces +Y
  { const c = add(new THREE.Mesh(new THREE.PlaneGeometry(26, 20), dark)); c.position.set(1, 0, 12); c.rotation.x = Math.PI; }
  // the door wall: header above the opening and the two jambs, a heavy frame with hazard edges
  for (const [w, h, y, z] of [[20, 3, 0, 10.5], [3, 9, 8.5, 4.5], [3, 9, -8.5, 4.5]]) { const p = mk(new THREE.BoxGeometry(.8, w, h), wallM, .01); p.position.set(14.4, y, z); }
  for (const [sy, sz, y, z] of [[14.8, .7, 0, 9.35], [.7, 9.7, 7.35, 4.85], [.7, 9.7, -7.35, 4.85]]) { const f = mk(new THREE.BoxGeometry(1.1, sy, sz), steel, .01); f.position.set(13.9, y, z); }
  { const hz2 = hazT.clone(); hz2.needsUpdate = true; hz2.repeat.set(14, 1); decal(hz2, 14, .7, [13.34, 0, 9.35], [Math.PI / 2, 0, -Math.PI / 2]);
    for (const y of [7.0, -7.0]) { const hz3 = hazT.clone(); hz3.needsUpdate = true; hz3.repeat.set(9, 1); add(plane(9.4, .5, new THREE.MeshBasicMaterial({ map: hz3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), V3(13.34, y, 4.75), V3(-1, 0, 0), V3(0, 1, 0))); } }
  // threshold hazard band on the floor + chevrons from the ship to the doors + the landing circle + BAY 13
  { const hz4 = hazT.clone(); hz4.needsUpdate = true; hz4.repeat.set(16, 1); decal(hz4, 14, 1.0, [12.8, 0, .005], [0, 0, Math.PI / 2]); }
  const floorT = texCanvas(2048, 2048, (c, w, h) => { c.clearRect(0, 0, w, h); const r = rng(132);
    c.strokeStyle = 'rgba(226,180,40,.8)'; c.lineWidth = 34; c.setLineDash([180, 60]); c.beginPath(); c.arc(w / 2, h / 2, w * .44, 0, 7); c.stroke(); c.setLineDash([]);
    c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h / 2, w * .40, 0, 7); c.stroke();
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2400; i++) { c.fillStyle = `rgba(0,0,0,${r() * .8})`; c.fillRect(r() * w, r() * h, 3 + r() * 30, 2 + r() * 8); } });
  S.circle = decal(floorT, 13, 13, [0, 0, .004], [0, 0, 0], { op: .9 });
  const chevT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(240,236,226,.85)'; c.beginPath(); c.moveTo(40, 20); c.lineTo(250, 128); c.lineTo(40, 236); c.lineTo(130, 236); c.lineTo(340, 128); c.lineTo(130, 20); c.fill();
    const r = rng(133); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${r() * .8})`; c.fillRect(r() * w, r() * h, 3 + r() * 14, 2 + r() * 5); } });
  for (const x of [7.4, 9.0, 10.6]) decal(chevT, 1.5, .75, [x, 0, .006], [0, 0, 0]);
  decal(tkStencil('BAY 13', { w: 1024, h: 256, seed: 134, color: 'rgba(240,236,226,.8)' }), 5.2, 1.3, [-8.6, -2.5, .006], [0, 0, -Math.PI / 2]);
  // ---------------------------------------------------------------- wall structure: I-beam columns, pipe runs, cable trays, vents, stencils, lockers, hose box
  for (const sy of [-1, 1]) for (let x = -10; x <= 12; x += 4) { const col = mk(new THREE.BoxGeometry(.45, .35, 12).translate(0, 0, 6), steel, .007); col.position.set(x, sy * 9.8, 0);
    mk(new THREE.BoxGeometry(.6, .12, 12).translate(0, 0, 6), dark, .004).position.set(x, sy * 9.6, 0); }
  for (const y of [-6, -2, 2, 6]) { const col = mk(new THREE.BoxGeometry(.35, .45, 12).translate(0, 0, 6), steel, .007); col.position.set(-11.8, y, 0); }
  for (const sy of [-1, 1]) for (const [z, r0, m] of [[3.1, .16, rust], [3.55, .1, steel], [3.85, .1, olive], [6.2, .22, steel]]) { const p = mk(new THREE.CylinderGeometry(r0, r0, 25, 12).rotateZ(Math.PI / 2), m, .005); p.position.set(1, sy * (9.5 - r0), z);
    for (let x = -10; x < 13; x += 3.2) mk(new THREE.TorusGeometry(r0 + .03, .025, 6, 14).rotateY(Math.PI / 2), dark, .002).position.set(x + R(), sy * (9.5 - r0), z); }
  for (const sy of [-1, 1]) { const tr = mk(new THREE.BoxGeometry(25, .5, .08), dark, .004); tr.position.set(1, sy * 9.3, 7.2);
    for (let i = 0; i < 5; i++) { const cvv = new THREE.CatmullRomCurve3([V3(-11 + i * .3, sy * 9.2, 7.25), V3(-3 + i, sy * 9.25, 7.0 - i * .05), V3(5 + i, sy * 9.2, 7.28), V3(12.5, sy * 9.2, 7.25)]); mk(new THREE.TubeGeometry(cvv, 40, .025, 5), i % 2 ? dark : red, 0); } }
  // vent fans in the back wall (they spin)
  S.fans = []; for (const [y, z] of [[-6.5, 8.5], [6.5, 8.5]]) { mk(new THREE.TorusGeometry(.9, .1, 8, 28).rotateY(Math.PI / 2), steel, .006).position.set(-11.9, y, z);
    const f = new THREE.Group(); add(f); f.position.set(-11.85, y, z); for (let i = 0; i < 5; i++) { const b = mk(new THREE.BoxGeometry(.04, .85, .25).translate(0, .43, 0), dark, .003, f); b.rotation.x = i / 5 * Math.PI * 2; } S.fans.push(f); }
  const signT = (t1, t2, col, seed) => texCanvas(1024, 256, (c, w, h) => { const r = rng(seed); c.clearRect(0, 0, w, h); c.font = `900 ${Math.min(120, Math.floor(1700 / t1.length))}px "DejaVu Sans Mono", monospace`; c.textAlign = 'center'; c.fillStyle = col; c.fillText(t1, w / 2, 130); if (t2) { c.font = '700 54px "DejaVu Sans Mono", monospace'; c.fillText(t2, w / 2, 215); }
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .8})`; c.fillRect(r() * w, r() * h, 2 + r() * 14, 1 + r() * 4); } });
  decal(signT('MAINTENANCE BAY 13', 'AUTHORISED CREW ONLY', 'rgba(232,228,214,.7)', 135), 9, 2.25, [2, 9.58, 9.0], [Math.PI / 2, 0, 0]);
  decal(signT('DECOMMISSIONED', 'YEAR 61', 'rgba(220,70,50,.75)', 136), 6, 1.5, [-3, -9.58, 9.0], [Math.PI / 2, 0, Math.PI]);
  decal(signT('NO ENTRY', 'BLAST DOORS', 'rgba(232,228,214,.8)', 137), 3.2, .8, [-11.88, 0, 4.0], [Math.PI / 2, 0, Math.PI / 2]);
  for (let i = 0; i < 6; i++) { const lk = mk(new THREE.BoxGeometry(.55, .5, 2.0).translate(0, 0, 1), i % 3 === 1 ? teal : olive, .006); lk.position.set(-7.4 + i * .58, 9.55, 0); lk.rotation.z = (R() - .5) * .04;
    mk(new THREE.BoxGeometry(.04, .02, .3), dark, 0).position.set(-7.4 + i * .58 + .15, 9.29, 1.2); }
  { const hb = mk(new THREE.BoxGeometry(.9, .3, 1.0), red, .006); hb.position.set(6.2, -9.75, 1.6); const reel = mk(new THREE.TorusGeometry(.3, .07, 8, 20).rotateX(Math.PI / 2), red, .003); reel.position.set(6.2, -9.55, 1.6); }
  // ---------------------------------------------------------------- catwalk on the back wall + stair, the dead control booth window above
  { const cw = new THREE.Group(); add(cw); cw.position.set(-11.2, 0, 5);
    mk(new THREE.BoxGeometry(1.6, 19, .12), dark, .006, cw);
    for (let y = -9; y <= 9; y += 1.5) mk(new THREE.CylinderGeometry(.03, .03, 1.1, 6).rotateX(Math.PI / 2).translate(0, 0, .55), yel, .003, cw).position.set(.75, y, 0);
    for (const z of [1.1, .55]) mk(new THREE.CylinderGeometry(.03, .03, 19, 6), yel, .003, cw).position.set(.75, 0, z);
    for (let y = -8; y <= 8; y += 4) mk(new THREE.BoxGeometry(.12, .12, .5).translate(0, 0, -.25), steel, .003, cw).position.set(-.6, y, 0);   // brackets
    const st = new THREE.Group(); add(st); st.position.set(-10.0, -6.0, 0);   // stair down toward -Y, x along the wall
    for (let i = 0; i < 16; i++) mk(new THREE.BoxGeometry(1.0, .28, .05), dark, .003, st).position.set(0, i * .3, 5 - i * .31);
    for (const sx of [-.5, .5]) { const s2 = mk(new THREE.BoxGeometry(.06, 5.6, .2), steel, .004, st); s2.position.set(sx, 2.3, 2.6); s2.rotation.x = Math.atan2(5, 4.8); }
    const booth = mk(new THREE.BoxGeometry(.3, 5, 2.2), steel, .008); booth.position.set(-11.85, 2.5, 8.0);
    const winT = texCanvas(512, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, h); g2.addColorStop(0, '#1a2430'); g2.addColorStop(1, '#0a0e14'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(200,220,255,.25)'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(60 + i * 140, h); c.lineTo(160 + i * 140, 0); c.stroke(); }
      c.strokeStyle = 'rgba(230,240,255,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(300, 80); c.lineTo(340, 130); c.lineTo(310, 190); c.moveTo(340, 130); c.lineTo(400, 120); c.stroke(); });   // cracked glass
    const win = add(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.6), cel417('#ffffff', '#506070', null, 0, winT))); win.position.set(-11.69, 2.5, 8.1); win.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY');
    decal(signT('CONTROL', null, 'rgba(232,228,214,.8)', 138), 2.4, .6, [-11.68, 2.5, 9.55], [Math.PI / 2, 0, Math.PI / 2]); }
  // ---------------------------------------------------------------- roof trusses, dead cage lamps, the gantry bridge with crane trolley, chain and hook
  for (let x = -10; x <= 12; x += 4) { mk(new THREE.BoxGeometry(.3, 20, .5), dark, .006).position.set(x, 0, 11.6);
    for (let y = -9; y < 9; y += 2) { const d = mk(new THREE.BoxGeometry(.08, 2.3, .08), dark, .002); d.position.set(x, y + 1, 11.1); d.rotation.x = .4 * (y % 4 ? 1 : -1); } }
  S.lamps = []; for (const [x, y] of [[-6, -4], [-6, 4], [2, -5], [2, 5], [8, -4], [8, 4]]) { mk(new THREE.CylinderGeometry(.01, .01, 1.5, 4).rotateX(Math.PI / 2), dark, 0).position.set(x, y, 10.6);
    mk(new THREE.ConeGeometry(.45, .35, 12, 1, true).rotateX(-Math.PI / 2), steel, .004).position.set(x, y, 9.75);
    const b = add(new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), flatM('#ffcf88', 1))); b.position.set(x, y, 9.62); b.layers.enable(2); S.lamps.push(b); }
  { const gb = new THREE.Group(); add(gb); gb.position.set(-5.5, 0, 8.2); S.gantry = gb;
    for (const sx of [-.45, .45]) mk(new THREE.BoxGeometry(.25, 20, .6), yel, .008, gb).position.set(sx, 0, 0);
    for (let y = -9; y <= 9; y += 1.5) mk(new THREE.BoxGeometry(1.0, .12, .12), yel, .003, gb).position.set(0, y, .3);
    for (const sy of [-1, 1]) mk(new THREE.BoxGeometry(1.4, .6, .8), dark, .006, gb).position.set(0, sy * 9.6, .2);
    S.trolley = new THREE.Group(); gb.add(S.trolley); S.trolley.position.set(0, 3.0, -.35); mk(new THREE.BoxGeometry(1.2, 1.0, .5), olive, .006, S.trolley);
    S.chain = new THREE.Group(); S.trolley.add(S.chain); S.chain.position.z = -.25;
    for (let i = 0; i < 26; i++) { const l = mk(new THREE.TorusGeometry(.06, .016, 5, 10), steel, 0, S.chain); l.position.z = -i * .1; l.rotation.set(i % 2 ? Math.PI / 2 : 0, 0, Math.PI / 2); }
    const hook = mk(new THREE.TorusGeometry(.22, .06, 8, 16, Math.PI * 1.4), steel, .004, S.chain); hook.position.z = -2.85; hook.rotation.set(Math.PI / 2, 0, -.6);
    mk(new THREE.BoxGeometry(.3, .2, .3), dark, .003, S.chain).position.z = -2.6; }
  // ---------------------------------------------------------------- the blast doors and the space view beyond
  S.doorL = []; for (const sy of [1, -1]) { const g = new THREE.Group(); add(g); g.position.set(14.75, sy * 3.55, 0);
    const slab = mk(new THREE.BoxGeometry(.5, 7.1, 9.2).translate(0, 0, 4.6), wallM, .012, g);
    for (let z = 1.2; z < 9; z += 2.2) mk(new THREE.BoxGeometry(.2, 7.1, .3), steel, .004, g).position.set(-.3, 0, z);
    const ed = hazT.clone(); ed.needsUpdate = true; ed.repeat.set(10, 1); const d = plane(9.2, .5, new THREE.MeshBasicMaterial({ map: ed }), V3(-.26, -sy * 3.25, 4.6), V3(-1, 0, 0), V3(0, 1, 0)); g.add(d);
    S.doorL.push({ g, sy }); }
  const spaceT = texCanvas(2048, 1024, (c, w, h) => { const r = rng(139); c.fillStyle = '#030208'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { const s = r() < .08 ? 2.6 : 1.3; c.fillStyle = `rgba(230,232,255,${.3 + r() * .7})`; c.fillRect(r() * w, r() * h, s, s); }
    const cx = w * .53, cy = h * .58, rr = h * .42; let g2 = c.createRadialGradient(cx, cy, rr * .9, cx, cy, rr * 1.6); g2.addColorStop(0, 'rgba(255,90,40,.55)'); g2.addColorStop(1, 'rgba(120,10,5,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    g2 = c.createRadialGradient(cx - rr * .2, cy - rr * .2, rr * .1, cx, cy, rr); g2.addColorStop(0, '#ffb070'); g2.addColorStop(.6, '#f0602a'); g2.addColorStop(1, '#9a2010'); c.fillStyle = g2; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.fill();
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,${200 + r() * 40 | 0},120,${r() * .25})`; c.beginPath(); c.arc(cx + (r() - .5) * rr * 1.4, cy + (r() - .5) * rr * 1.4, 10 + r() * 60, 0, 7); c.fill(); }
    c.strokeStyle = '#0a0a10'; for (const [k, lw] of [[.0, 26], [.16, 16], [.3, 12]]) { c.lineWidth = lw; c.beginPath(); c.ellipse(w * .12, h * 1.05, w * (.42 + k), h * (.9 + k), 0, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }   // the station cage edge, lower left
    c.fillStyle = 'rgba(255,40,20,.9)'; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.2 + i * .07); c.fillRect(w * .12 + Math.cos(a) * w * .42 - 3, h * 1.05 + Math.sin(a) * h * .9 - 3, 6, 6); } });
  S.space = add(new THREE.Mesh(new THREE.PlaneGeometry(100, 50), new THREE.MeshBasicMaterial({ map: spaceT, toneMapped: false, fog: false }))); S.space.position.set(60, 0, 8); S.space.rotation.set(Math.PI / 2, 0, -Math.PI / 2, 'ZXY'); S.space.layers.enable(2);
  S.shield = add(new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({ color: 0x4a8aff, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }))); S.shield.position.set(14.2, 0, 4.5); S.shield.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY');
  S.doors = u => { u = clamp(u, 0, 1); for (const D of S.doorL) D.g.position.y = D.sy * (3.55 + u * 7.3); S.space.visible = u > .001; };
  // ---------------------------------------------------------------- clutter on the floor: scaffold, fuel cart + hose, spools, cylinders, crates, drums, tool cart, debris
  { const sc = new THREE.Group(); add(sc); sc.position.set(5.6, 2.6, 0); S.scaffold = sc;
    for (const [x, y] of [[-.7, -.6], [.7, -.6], [-.7, .6], [.7, .6]]) mk(new THREE.CylinderGeometry(.04, .04, 3.4, 6).rotateX(Math.PI / 2).translate(0, 0, 1.7), yel, .003, sc).position.set(x, y, 0);
    for (const z of [1.2, 2.4]) { mk(new THREE.BoxGeometry(1.5, 1.3, .06), dark, .003, sc).position.z = z; for (const y of [-.6, .6]) mk(new THREE.CylinderGeometry(.03, .03, 1.4, 6).rotateZ(Math.PI / 2), yel, .002, sc).position.set(0, y, z + 1.0); }
    for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(.05, .5, .04), steel, 0, sc).position.set(-.72, 0, .25 + i * .38);
    for (const [x, y] of [[-.7, -.6], [.7, -.6], [-.7, .6], [.7, .6]]) mk(new THREE.CylinderGeometry(.08, .08, .08, 10).rotateX(Math.PI / 2), dark, .002, sc).position.set(x, y, .04);
    mk(new THREE.BoxGeometry(.4, .3, .25), red, .003, sc).position.set(.3, .2, 2.56); }
  { const fc = new THREE.Group(); add(fc); fc.position.set(-7.8, -6.6, 0); fc.rotation.z = .3; S.fuelCart = fc;
    mk(new THREE.BoxGeometry(2.6, 1.3, .25).translate(0, 0, .45), dark, .006, fc);
    mk(new THREE.CylinderGeometry(.6, .6, 2.3, 18).rotateZ(Math.PI / 2).translate(0, 0, 1.15), red, .008, fc);
    for (const sx of [-1.15, 1.15]) mk(new THREE.SphereGeometry(.6, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(sx > 0 ? -Math.PI / 2 : Math.PI / 2).translate(sx, 0, 1.15), red, .006, fc);
    for (const [x, y] of [[-.9, .6], [.9, .6], [-.9, -.6], [.9, -.6]]) mk(new THREE.CylinderGeometry(.22, .22, .14, 14), dark, .004, fc).position.set(x, y, .22);
    mk(new THREE.TorusGeometry(.18, .03, 6, 14), yel, .002, fc).position.set(.6, 0, 1.85);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(.9, .28), new THREE.MeshBasicMaterial({ map: tkStencil('FUEL', { w: 512, h: 160, seed: 140 }), transparent: true, depthWrite: false })); fl.position.set(0, -.62, 1.2); fl.rotation.set(Math.PI / 2, 0, 0); fc.add(fl); }
  { const hose = new THREE.CatmullRomCurve3([V3(-7.0, -6.1, 1.0), V3(-6.2, -5.2, .08), V3(-5.6, -3.6, .08), V3(-4.2, -3.2, .08), V3(-4.4, -2.0, .08), V3(-3.4, -1.4, .08), V3(-2.4, -1.15, .5), V3(-2.1, -1.0, 1.0)]); mk(new THREE.TubeGeometry(hose, 70, .07, 7), dark, .004);
    const hose2 = new THREE.CatmullRomCurve3([V3(-7.4, -6.0, .9), V3(-7.0, -4.6, .08), V3(-6.6, -2.6, .08), V3(-8.0, -1.8, .08), V3(-9.6, -2.6, .08), V3(-11.3, -2.8, .6), V3(-11.8, -2.8, 1.2)]); mk(new THREE.TubeGeometry(hose2, 70, .06, 7), olive, .004);
    const man = mk(new THREE.BoxGeometry(.4, 1.6, 1.0), steel, .006); man.position.set(-11.75, -2.8, 1.3);
    for (const y of [-3.3, -2.3]) { const vw = mk(new THREE.TorusGeometry(.18, .03, 6, 16).rotateY(Math.PI / 2), red, .002); vw.position.set(-11.5, y, 1.6); } }
  const spool = (x, y, rad, len, m, side = false, rz = 0) => { const g = new THREE.Group(); add(g); g.position.set(x, y, side ? len / 2 + .05 : rad); g.rotation.set(0, 0, rz);
    const ax = side ? 'z' : 'y';
    const fl1 = mk(new THREE.CylinderGeometry(rad, rad, .08, 24).rotateX(side ? Math.PI / 2 : 0), m, .006, g), fl2 = mk(new THREE.CylinderGeometry(rad, rad, .08, 24).rotateX(side ? Math.PI / 2 : 0), m, .006, g);
    fl1.position[ax] = len / 2; fl2.position[ax] = -len / 2;
    mk(new THREE.CylinderGeometry(rad * .72, rad * .72, len - .08, 24).rotateX(side ? Math.PI / 2 : 0), dark, .005, g);
    for (let i = 0; i < 5; i++) { const ring = mk(new THREE.TorusGeometry(rad * .74, .03, 5, 24).rotateX(side ? 0 : Math.PI / 2), i % 2 ? dark : red, 0, g); ring.position[ax] = -len / 2 + .12 + i * (len - .24) / 4; }
    return g; };
  spool(-8.6, 7.0, .9, 1.0, cel417('#9a7a52', '#3a2816', null, .1), false, .4); spool(-7.0, 8.4, .7, .8, cel417('#9a7a52', '#3a2816', null, .1), true); spool(8.2, 8.0, .8, .9, steel, false, -.2); spool(9.8, -5.2, .55, .6, cel417('#9a7a52', '#3a2816', null, .1), true);
  { const rk = new THREE.Group(); add(rk); rk.position.set(2.6, 9.3, 0);
    mk(new THREE.BoxGeometry(2.4, .5, .08), dark, .004, rk).position.z = 1.2; mk(new THREE.BoxGeometry(2.4, .08, 1.6), dark, .004, rk).position.set(0, .25, .8);
    for (let i = 0; i < 6; i++) { const cy = mk(new THREE.CylinderGeometry(.13, .13, 1.4, 12).rotateX(Math.PI / 2).translate(0, 0, .7), [teal, yel, red, teal, blueM, yel][i], .004, rk); cy.position.set(-1.0 + i * .4, -.05, 0);
      mk(new THREE.SphereGeometry(.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), steel, .002, rk).position.set(-1.0 + i * .4, -.05, 1.4); } }
  const crateT = (txt, seed, col) => texCanvas(256, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = 'rgba(240,236,226,.9)'; c.font = '900 34px "DejaVu Sans Mono", monospace'; c.fillText(txt, 20, 140); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .2})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 1 + r() * 3); } });
  const crateMs = [['SPARES', '#8a7a5a'], ['HULL-7', '#6e7450'], ['O2 KIT', '#5d6f74'], ['SEALANT', '#8a6a4a'], ['MESS', '#7a7470']].map(([t2, col], i) => cel417('#ffffff', '#3a3028', null, .2, crateT(t2, 150 + i, col)));
  const crate = (x, y, z, s, yaw, i) => { const b = mk(new THREE.BoxGeometry(s, s * .9, s * .85).translate(0, 0, s * .425), crateMs[i % crateMs.length], .007); b.position.set(x, y, z); b.rotation.z = yaw; return b; };
  for (const [x, y, n, sd] of [[-10, -8, 5, 160], [10.2, -8.4, 4, 161], [-10.4, 3.4, 4, 162], [10, 4.6, 3, 163], [-3.2, 8.4, 3, 164]]) { const r = rng(sd); let z = 0;
    for (let i = 0; i < n; i++) { const s = 1.0 + r() * .4; if (i === 2) z = 0; crate(x + (i % 2) * 1.2 * (r() > .5 ? 1 : -1) + (r() - .5) * .2, y + (i < 2 ? 0 : (r() - .5) * .4), i >= 2 && i < 4 ? 1.0 : 0, s, (r() - .5) * .3, i + sd); } }
  const drum = (x, y, m, tip = false) => { const d = mk(new THREE.CylinderGeometry(.3, .3, .9, 16).rotateX(tip ? 0 : Math.PI / 2), m, .005); d.position.set(x, y, tip ? .3 : .45); if (tip) d.rotation.z = R() * 3;
    for (const z of [-.3, .3]) { const r2 = mk(new THREE.TorusGeometry(.305, .02, 5, 18).rotateX(tip ? Math.PI / 2 : 0), dark, 0, d); if (tip) r2.position.y = z; else r2.position.z = z; } return d; };
  for (const [x, y, m, tip] of [[-9.0, -4.2, rust, false], [-8.4, -4.8, blueM, false], [-9.4, -5.0, rust, false], [-8.2, -3.6, olive, true], [11.2, 7.1, red, false], [11.8, 6.4, rust, false], [10.6, 7.8, olive, false], [12.2, -2.6, blueM, true]]) drum(x, y, m, tip);
  { const tc = new THREE.Group(); add(tc); tc.position.set(6.0, -6.4, 0); tc.rotation.z = -.4;
    mk(new THREE.BoxGeometry(1.2, .6, .7).translate(0, 0, .55), red, .006, tc); for (const z of [.95, .45]) mk(new THREE.BoxGeometry(1.15, .55, .04), dark, .002, tc).position.z = z;
    for (const [x, y] of [[-.5, .25], [.5, .25], [-.5, -.25], [.5, -.25]]) mk(new THREE.CylinderGeometry(.08, .08, .06, 10), dark, .002, tc).position.set(x, y, .08);
    for (let i = 0; i < 5; i++) { const tl = mk(new THREE.BoxGeometry(.3, .04, .03), i % 2 ? steel : yel, 0, tc); tl.position.set(-.4 + i * .2, (R() - .5) * .3, .93); tl.rotation.z = R() * 3; } }
  // debris: bolts, sheet scraps, rags, a dropped wrench (kept out of the run lane x -2..4, y < -2.5)
  { const r = rng(170); for (let i = 0; i < 70; i++) { let x = -11 + r() * 24, y = -9.5 + r() * 19; if (x > -2.2 && x < 4.2 && y < -2.3) x = x < 1 ? -2.6 - r() * 2 : 4.6 + r() * 2; if (Math.abs(x) < 5 && Math.abs(y) < 3.2) continue;
      const k = r(); let m;
      if (k < .4) m = mk(new THREE.CylinderGeometry(.025, .025, .06, 6), steel, .001);
      else if (k < .7) { m = mk(new THREE.BoxGeometry(.2 + r() * .4, .15 + r() * .3, .01), [steel, rust, olive][i % 3], .002); }
      else if (k < .85) m = mk(tkRockGeo(.15, .12, .03, 900 + i, 1, .4), cel417('#6a6458', '#2a2620', null, .1), .002);
      else m = mk(new THREE.BoxGeometry(.3, .04, .02), steel, .001);
      m.position.set(x, y, .02); m.rotation.z = r() * 6; } }
  // ---------------------------------------------------------------- the red alarm beacon chain (rotating beams) on both side walls and over the doors
  const beamT = texCanvas(64, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(255,40,20,0)'); g2.addColorStop(1, 'rgba(255,60,30,.8)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  S.beacons = [];
  const beacon = (p, out) => { const g = new THREE.Group(); add(g); g.position.copy(p); g.quaternion.setFromUnitVectors(V3(0, 0, 1), out);
    mk(new THREE.BoxGeometry(.4, .4, .2).translate(0, 0, .1), dark, .004, g); mk(new THREE.CylinderGeometry(.16, .18, .12, 12).rotateX(Math.PI / 2).translate(0, 0, .26), steel, .003, g);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(0, 0, .32), flatM('#ff2a14', 1)); dome.layers.enable(2); g.add(dome);
    const spin = new THREE.Group(); spin.position.z = .4; g.add(spin);
    for (const s of [1, -1]) { const b = new THREE.Mesh(new THREE.ConeGeometry(1.1, 5, 16, 1, true).translate(0, -2.5, 0).rotateZ(s * Math.PI / 2), new THREE.MeshBasicMaterial({ map: beamT, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      b.layers.enable(2); spin.add(b); }
    for (const c of g.children) if (c.isMesh) c.layers.enable(1);
    S.beacons.push({ g, dome, spin, ph: R() }); };
  for (const sy of [-1, 1]) for (const x of [-8, -2, 4, 10]) beacon(V3(x + 2, sy * 9.55, 8.0), V3(0, -sy, 0));
  for (const y of [-5, 5]) beacon(V3(13.3, y, 10.2), V3(-1, 0, 0));
  S.reds = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(hex('#ff2214'), 0, 18, 1.5); add(l); return l; });
  // ---------------------------------------------------------------- Nox's ship on its struts at the origin + the tarp
  S.ship = noxShip417(); root.add(S.ship.root); S.ship.root.position.set(0, 0, 0);
  S.ship.update(0, { hatch: 0, gear: 1 }); S.ship.root.updateMatrixWorld(true);
  S.hatch = S.ship.hatch(); S.hatchTip = () => S.ship.hatchTip(); S.inside = S.ship.inside();
  { const NX = 64, NY = 48, X0 = -6.4, X1 = 6.0, Y0 = -4.6, Y1 = 4.6, dx = (X1 - X0) / NX, dy = (Y1 - Y0) / NY;
    const hits = [], rc = new THREE.Raycaster(), targets = []; S.ship.root.traverse(m => { if (m.isMesh && !m.material.isShaderMaterial && !m.material.transparent && !m.isSprite) targets.push(m); });
    const sup = new Float32Array((NX + 1) * (NY + 1));
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { rc.set(V3(X0 + i * dx, Y0 + j * dy, 20), V3(0, 0, -1)); const h2 = rc.intersectObjects(targets, false)[0]; sup[j * (NX + 1) + i] = h2 ? h2.point.z + .07 : 0; }
    const hgt = sup.slice(); for (let it = 0; it < 140; it++) for (let j = 1; j < NY; j++) for (let i = 1; i < NX; i++) { const k = j * (NX + 1) + i, av = (hgt[k - 1] + hgt[k + 1] + hgt[k - NX - 1] + hgt[k + NX + 1]) / 4; hgt[k] = Math.max(sup[k], av - .05); }
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) if (i === 0 || j === 0 || i === NX || j === NY) hgt[j * (NX + 1) + i] = .03;
    const supAt = (x, y) => { const fi = (x - X0) / dx, fj = (y - Y0) / dy; if (fi < 0 || fj < 0 || fi >= NX || fj >= NY) return 0; const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j, k = j * (NX + 1) + i;
      return (hgt[k] * (1 - u) + hgt[k + 1] * u) * (1 - v) + (hgt[k + NX + 1] * (1 - u) + hgt[k + NX + 2] * u) * v; };
    const G = new THREE.PlaneGeometry(X1 - X0, Y1 - Y0, NX, NY), Pp = G.attributes.position, n = Pp.count, cover = new Float32Array(n * 3), pile = new Float32Array(n * 3), dly = new Float32Array(n), rp = rng(171);
    const PC = V3(-4.3, -5.9, 0);
    for (let k = 0; k < n; k++) { const x = Pp.getX(k) + (X0 + X1) / 2, y = Pp.getY(k) + (Y0 + Y1) / 2, i = Math.round((x - X0) / dx), j = Math.round((y - Y0) / dy), z = hgt[j * (NX + 1) + i] + .012 * Math.sin(x * 9 + y * 3);
      cover.set([x, y, z], k * 3); const u = (x - X0) / (X1 - X0), v = (y - Y0) / (Y1 - Y0), a = u * 9 + v * 4;
      pile.set([PC.x + (u - .5) * 2.6 + .25 * Math.sin(a * 2.1), PC.y + (v - .5) * 1.0 + .2 * Math.cos(a * 1.7), .04 + .55 * Math.max(0, 1 - ((u - .5) * 2) ** 2 - ((v - .5) * 1.6) ** 2) * (.6 + .4 * Math.abs(Math.sin(u * 23 + v * 11)))], k * 3);
      dly[k] = v; }
    const tarpT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(172); c.fillStyle = '#dcd8cc'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(0,0,0,${r() * .06})`; c.fillRect(r() * w, r() * h, 6 + r() * 30, 2 + r() * 4); }
      for (const [x, y, pw, ph] of [[120, 200, 220, 160], [600, 640, 260, 200], [700, 140, 150, 180], [260, 720, 180, 140]]) { c.fillStyle = `rgba(${r() < .5 ? '60,70,50' : '120,80,50'},.35)`; c.fillRect(x, y, pw, ph); c.strokeStyle = 'rgba(0,0,0,.6)'; c.setLineDash([10, 8]); c.lineWidth = 4; c.strokeRect(x, y, pw, ph); c.setLineDash([]); }
      for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 80, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(30,24,16,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
      c.fillStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i < 24; i++) for (const [x, y] of [[i * w / 24 + 20, 18], [i * w / 24 + 20, h - 18], [18, i * h / 24 + 20], [w - 18, i * h / 24 + 20]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } });   // eyelets
    S.tarpM = cel417('#5f6e54', '#1c2418', '#3c4a34', .1, tarpT); S.tarpM.side = THREE.DoubleSide;
    S.tarpMesh = add(M(G, S.tarpM, .006)); S.tarpMesh.position.set(0, 0, 0); S.tarpMesh.userData.noCollide = true; S.tarpMesh.frustumCulled = false;
    for (let k = 0; k < n; k++) Pp.setXYZ(k, cover[k * 3], cover[k * 3 + 1], cover[k * 3 + 2]); G.computeVertexNormals();
    let lastU = -1;
    S.tarp = u => { u = clamp(u, 0, 1); if (u === lastU) return; lastU = u; S.tarpMesh.visible = true;
      for (let k = 0; k < n; k++) { const s0 = clamp((u * 1.6 - dly[k] * .6), 0, 1), s = s0 * s0 * (3 - 2 * s0), x = lerp(cover[k * 3], pile[k * 3], s), y = lerp(cover[k * 3 + 1], pile[k * 3 + 1], s);
        let z = lerp(cover[k * 3 + 2], pile[k * 3 + 2], s); if (s > 0 && s < 1) z = Math.max(z, supAt(x, y) + .02) + Math.sin(Math.PI * s) * .45 * (1 - dly[k] * .5); Pp.setXYZ(k, x, y, z); }
      Pp.needsUpdate = true; G.computeVertexNormals(); G.computeBoundingSphere(); };
    S.tarp(0); }
  // ---------------------------------------------------------------- dust motes (live), lights
  { const NDu = 500, P2 = new Float32Array(NDu * 3), r = rng(180); for (let i = 0; i < NDu; i++) P2.set([-11 + r() * 24, -9 + r() * 18, r() * 10], i * 3);
    const gD = new THREE.BufferGeometry(); gD.setAttribute('position', new THREE.BufferAttribute(P2, 3)); S.dust0 = P2.slice();
    S.dust = add(new THREE.Points(gD, new THREE.PointsMaterial({ color: 0xffc8b0, size: 1.6, sizeAttenuation: false, transparent: true, opacity: .22, depthWrite: false }))); S.dust.frustumCulled = false; }
  S.hemi = add(new THREE.HemisphereLight(0xc8d0e8, 0x403038, .6));
  S.key = add(new THREE.DirectionalLight(0xdfe6ff, 1.2)); S.key.position.set(16, -8, 20); S.key.target.position.set(0, 0, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0006;
  S.starL = add(new THREE.DirectionalLight(0xff6a3a, .0)); S.starL.position.set(40, 0, 6); S.starL.target.position.set(0, 0, 2); add(S.starL.target);
  S.engL = add(new THREE.PointLight(hex('#4a9aff'), 0, 12, 1.4)); S.engL.position.set(-4, 0, .6);
  S.work = [[-6, -4], [2, 5], [8, -4]].map(([x, y]) => { const l = add(new THREE.SpotLight(hex('#ffc890'), 0, 14, .8, .6, 1.4)); l.position.set(x, y, 9.5); l.target.position.set(x * .6, y * .6, 0); add(l.target); return l; });
  const strobe = t => { const ph = (t * 1.5) % 1; return ph < .3 ? 1 - .3 * ph / .3 : ph < .5 ? .7 * (1 - (ph - .3) / .2) : .06; };
  S.strobe = strobe;
  S.light = (t, o = {}) => {
    scene.background = hex('#05060a'); if (!scene.fog || !scene.fog.isFogExp2) scene.fog = new THREE.FogExp2(hex('#2a1418'), .02); scene.fog.color.set(o.fogCol || '#3a2428'); scene.fog.density = o.fog ?? .016;
    const al = o.alarm ?? 1, eng = o.engine ?? 0, k = strobe(t) * al;
    S.beacons.forEach((B, i) => { B.spin.rotation.z = t * 5 + B.ph * 6; B.dome.material.color.set(al > .01 ? '#ff2a14' : '#3a0a06').multiplyScalar(al > .01 ? .6 + 1.6 * k : 1); B.spin.visible = al > .01;
      for (const b of B.spin.children) b.material.opacity = .28 * al; });
    const camP = cam.position, near = S.beacons.slice().sort((a, b) => a.g.position.distanceToSquared(camP) - b.g.position.distanceToSquared(camP));
    S.reds.forEach((l, i) => { const B = near[i]; l.position.copy(B.g.position).add(V3(0, -Math.sign(B.g.position.y || 1) * .8, -.5)); l.intensity = 40 * k; });
    S.hemi.intensity = .55 + .2 * (1 - al); S.key.intensity = 1.1; S.starL.intensity = .5 * (S.space.visible ? 1 : 0);
    S.engL.intensity = 16 * eng * (1 + .1 * Math.sin(t * 37));
    S.work.forEach((l, i) => l.intensity = (o.work ?? 1) * 30 * (i === 1 && Math.sin(t * 19) > .9 ? .3 : 1));
    S.lamps.forEach((b, i) => b.material.color.set(i % 3 === 1 ? '#2a2016' : '#ffcf88').multiplyScalar(i % 3 === 1 ? 1 : 1.6));
    for (const f of S.fans) f.rotation.x = t * 1.6;
    S.chain.rotation.x = .05 * Math.sin(t * 1.3); S.chain.rotation.y = .04 * Math.sin(t * .9 + 1);
    { const P2 = S.dust.geometry.attributes.position; for (let i = 0; i < P2.count; i++) { const x0 = S.dust0[i * 3], y0 = S.dust0[i * 3 + 1], z0 = S.dust0[i * 3 + 2];
        P2.setXYZ(i, x0 + .2 * Math.sin(t * .3 + i), y0 + .2 * Math.cos(t * .25 + i * 1.3), ((z0 + t * .08 * (1 + (i % 5) * .2)) % 10)); } P2.needsUpdate = true; }
    S.shield.material.opacity = .05 + .02 * Math.sin(t * 3);
    S.ship.update(t, { hatch: o.hatch ?? 0, engine: eng, gear: o.gear ?? 1, shake: o.shake ?? 0 });
    const base = new THREE.Color(1, .95, .95).lerp(new THREE.Color(1, .62, .6), clamp(k, 0, 1) * .8).lerp(new THREE.Color(.75, .85, 1.1), eng * .25);
    tkLook(base, o.shade || [.5, .5, .66], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !m.material.isShaderMaterial && !m.layers.isEnabled(2)) m.layers.enable(1); });
  S.doors(0);
  return S;
}
