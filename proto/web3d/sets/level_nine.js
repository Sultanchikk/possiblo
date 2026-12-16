// level_nine (tartarus, BIBLE §4; c07_s010-s011, s020-s038). Built once.
// Clutter list: the hell around the sphere: a scorched floor of thick plates (dented, burnt, bolt holes) with steam pressed flat to it; the
// landing in front of the elevator doors with the intake board of scratched names (most crossed out); the black sphere far in the pit behind a
// railing, wrapped in three containment rings and a cage of machinery (struts, cables, coolant pipes), crawling white-blue lightning;
// two turbines in housings (one bulges and bursts in c07_s022), a crane with a hook on a rail, workbenches with tools, the shared G gauge and a
// thermometer on a pillar, alarm strobes, hanging chains, a ceiling of girders; the containment chamber bay (+X): the manual lever panel with
// a read-out, the support beam, the glass blast barrier that drops, the exit doorway (white) on the -Y wall.
// Plan in metres (Z up): the hall x -14..16, y -10..12, ceiling 9 (girders at 8.5). The elevator doors on the -Y wall at x -6 (y -10, opening
// +Y); the intake board on the -Y wall at x -10.5 (faces +Y), x -12.5..-8.5, z .6..2.8; the pit railing at y 9; the sphere at (0, 24, 3), r 4.5.
// Turbines at (-9, 5) and (8, 7); the gauge on a pillar at (-3.5, -2) (faces -Y), the thermometer next to it; the containment bay: the lever
// panel on the +X wall at (15.9, 2, 1.2) (faces -X), the barrier plane at x 12 (y -2..7, drops from z 5 to 0), the exit doorway at (12, -10).
// API: const L9 = levelNine(); L9.light(t, o) (o.alarm, o.blue, o.thermal); L9.doors(u); L9.barrier(u) 0 up .. 1 down; L9.crack(u) red crack
// on the outer ring; L9.gauge(u); L9.thermo(u) -80..+90 as 0..1; L9.housing(u) turbine bulge 0..1, L9.burst (bool); L9.SPHERE; L9.board (mesh);
// L9.beam (group, the support beam; the scene places it); L9.lever(u) 0 up .. 1 down; L9.readout(text, col).

function levelNine() {
  const R = rng(9917), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const floorT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(9901); c.fillStyle = '#7a6a5e'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.strokeStyle = 'rgba(0,0,0,.65)'; c.lineWidth = 6; c.strokeRect(x + 3, y + 3, 250, 250); for (const [bx, by] of [[18, 18], [238, 18], [18, 238], [238, 238]]) { c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(x + bx, y + by, 8, 0, 7); c.fill(); } }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 140, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(20,8,4,.55)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }   // scorch
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h; c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 10 + r() * 30, 0, 7); c.stroke(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(x, y, 8 + r() * 20, 0, 7); c.fill(); } });   // dents
  floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set(7, 5.5);
  const floorM = cel417('#8a786a', '#22160f', '#5a4a3e', 0, floorT), wallM = cel417('#6a5a50', '#1a100b', '#443830', 0, tkPlate('#62544a', 9902, { chips: 160, rivets: [[.05, .08], [.95, .08], [.05, .92], [.95, .92]] }));
  const steel = cel417('#8a8d92', '#24262a', '#55585d', .5, tkPlate('#82868b', 9903, { chips: 90 })), dark = cel417('#2a2b2f', '#060607', '#18191c', .3), rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3), hazM = cel417('#d9a31c', '#5a3e08', '#9a7212', .3);
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(30, 22), floorM)); fl.position.set(1, 1, 0); fl.receiveShadow = true;
  const mkWall = (w2, h2, pos, rot) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), wallM)); m.position.set(...pos); m.rotation.set(...rot); m.receiveShadow = true; return m; };
  for (const [x0, x1] of [[-14, -7.6], [-4.4, 10.8], [13.2, 16]]) mkWall(x1 - x0, 9, [(x0 + x1) / 2, -10, 4.5], [Math.PI / 2, 0, 0]).rotation.set(-Math.PI / 2, 0, Math.PI);
  mkWall(3.2, 5.6, [-6, -10, 6.2], [-Math.PI / 2, 0, Math.PI]); mkWall(2.4, 5.4, [12, -10, 6.3], [-Math.PI / 2, 0, Math.PI]);
  mkWall(22, 9, [-14, 1, 4.5], [Math.PI / 2, Math.PI / 2, 0]); mkWall(22, 9, [16, 1, 4.5], [Math.PI / 2, -Math.PI / 2, 0]);
  for (let x = -14; x <= 16; x += 2.5) { const gd = add(M(new THREE.BoxGeometry(.35, 22, .5), dark, .006)); gd.position.set(x, 1, 8.6); }
  for (let y = -9; y <= 11; y += 5) { const gd = add(M(new THREE.BoxGeometry(30, .3, .4), dark, .006)); gd.position.set(1, y, 8.3); }
  // ---------------------------------------------------------------- the elevator doors (x -6) and the exit doorway (x 12)
  S.dL = add(M(new THREE.BoxGeometry(1.6, .2, 3.4).translate(0, 0, 1.7), steel, .008)); S.dR = add(M(new THREE.BoxGeometry(1.6, .2, 3.4).translate(0, 0, 1.7), steel, .008));
  S.doors = u => { const q = clamp(u, 0, 1); S.dL.position.set(-6.8 - 1.5 * q, -9.95, 0); S.dR.position.set(-5.2 + 1.5 * q, -9.95, 0); }; S.doors(0);
  const carIn = add(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.4), new THREE.MeshBasicMaterial({ color: hex('#ff5a2a').multiplyScalar(.9), toneMapped: false }))); carIn.position.set(-6, -10.6, 1.7); carIn.rotation.set(-Math.PI / 2, 0, Math.PI); carIn.layers.enable(2);
  const exitM = add(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), new THREE.MeshBasicMaterial({ color: hex('#f4f6ff').multiplyScalar(1.5), toneMapped: false }))); exitM.position.set(12, -10.3, 1.8); exitM.rotation.set(-Math.PI / 2, 0, Math.PI); exitM.layers.enable(2);
  const exT = tkStencil('EXIT · RING 3'), exS = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, .36), new THREE.MeshBasicMaterial({ map: exT, transparent: true, depthWrite: false }))); exS.position.set(12, -9.93, 3.9); exS.rotation.set(-Math.PI / 2, 0, Math.PI);
  const l9T = tkStencil('LEVEL 9'), l9S = add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, .7), new THREE.MeshBasicMaterial({ map: l9T, transparent: true, depthWrite: false }))); l9S.position.set(-6, -9.93, 4.4); l9S.rotation.set(-Math.PI / 2, 0, Math.PI);
  // ---------------------------------------------------------------- the intake board: scratched names, most crossed out
  S.boardT = texCanvas(2048, 1024, (c, w, h) => { const r = rng(9904); c.fillStyle = '#8c8680'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(0,0,0,${r() * .1})`; c.fillRect(r() * w, r() * h, 3, 3); }
    c.font = '700 40px "DejaVu Sans Mono", monospace'; c.fillStyle = '#22201e'; c.fillText('INTAKE · LEVEL 9', 40, 70);
    const syl = ['KOR', 'VAX', 'OTH', 'REN', 'MUL', 'ZE', 'DRA', 'NOK', 'TAR', 'IS', 'GRU', 'BEL', 'SAK', 'UL', 'YOR', 'FEN', 'QIR', 'ATH'];
    for (let col = 0; col < 7; col++) for (let row = 0; row < 15; row++) { const x = 40 + col * 285, y = 130 + row * 58, nm = Array.from({ length: 2 + (r() * 2 | 0) }, () => syl[r() * syl.length | 0]).join('') + '-' + (100 + r() * 899 | 0);
      c.save(); c.translate(x, y); c.rotate((r() - .5) * .04); c.strokeStyle = 'rgba(30,26,24,.9)'; c.lineWidth = 2.2; c.font = '600 30px "DejaVu Sans", sans-serif'; c.strokeText(nm, 0, 0);
      if (r() < .86) { c.strokeStyle = 'rgba(20,16,14,.95)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-6, -10 + (r() - .5) * 6); c.lineTo(c.measureText(nm).width + 8, -10 + (r() - .5) * 6); c.stroke(); } c.restore(); } });
  S.board = add(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), cel417('#ffffff', '#4a4642', '#9a948e', 0, S.boardT))); S.board.position.set(-10.5, -9.93, 1.7); S.board.rotation.set(-Math.PI / 2, 0, Math.PI);
  const bfr = add(M(new THREE.BoxGeometry(4.6, .1, 2.4), dark, .006)); bfr.position.set(-10.5, -9.98, 1.7);
  // ---------------------------------------------------------------- the pit, the sphere, its rings, its machinery cage, lightning
  const rail = add(M(new THREE.BoxGeometry(30, .08, .08), hazM, .004)); rail.position.set(1, 9, 1.05); for (let x = -13; x <= 15; x += 2) { const p = add(M(new THREE.BoxGeometry(.08, .08, 1.05).translate(0, 0, .52), hazM, .003)); p.position.set(x, 9, 0); }
  const pitEdge = add(M(new THREE.BoxGeometry(30, .4, 1.2).translate(0, 0, -.6), steel, .01)); pitEdge.position.set(1, 9.4, 0);
  const pitWall = add(new THREE.Mesh(new THREE.PlaneGeometry(60, 30), cel417('#4a3a32', '#120a06', '#2e221c', 0))); pitWall.position.set(1, 34, 10); pitWall.rotation.set(Math.PI / 2, 0, 0);
  S.SPHERE = V3(0, 24, 3);
  const sph = add(new THREE.Mesh(new THREE.SphereGeometry(4.5, 48, 32), new THREE.MeshBasicMaterial({ color: hex('#000000') }))); sph.position.copy(S.SPHERE);
  S.halo = add(new THREE.Mesh(new THREE.RingGeometry(4.5, 8, 64), new THREE.MeshBasicMaterial({ color: hex('#ff4a1a'), transparent: true, opacity: .45, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }))); S.halo.position.copy(S.SPHERE).add(V3(0, .5, 0)); S.halo.rotation.x = Math.PI / 2; S.halo.layers.enable(2);
  S.rings = [0, 1, 2].map(i => { const tr = add(M(new THREE.TorusGeometry(6 + i * 1.1, .26, 10, 64), steel, .012)); tr.position.copy(S.SPHERE); return tr; });
  const crackT = texCanvas(512, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#ff2a1a'; c.lineWidth = 6; c.beginPath(); let y = 32; c.moveTo(0, y); for (let x = 0; x < w; x += 16) { y = 32 + (Math.sin(x * .13) + Math.sin(x * .41)) * 9; c.lineTo(x, y); } c.stroke(); });
  S.crackM = new THREE.Mesh(new THREE.TorusGeometry(8.2, .3, 8, 64, 0.01), new THREE.MeshBasicMaterial({ color: hex('#ff2a1a').multiplyScalar(1.6), toneMapped: false })); S.crackM.layers.enable(2); add(S.crackM); S.crackM.position.copy(S.SPHERE);
  S.crack = u => { S.crackM.visible = u > 0; if (u > 0) { S.crackM.geometry.dispose(); S.crackM.geometry = new THREE.TorusGeometry(8.2, .32, 8, 64, Math.max(.01, u * Math.PI * 1.6)); } };
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const st = add(M(new THREE.CylinderGeometry(.22, .3, 14, 8).rotateX(Math.PI / 2).translate(0, 0, 7), dark, .008)); st.position.set(S.SPHERE.x + Math.cos(a) * 10, S.SPHERE.y + Math.sin(a) * 6, -4); st.rotation.set(Math.sin(a) * .25, -Math.cos(a) * .25, 0); }
  for (let i = 0; i < 6; i++) { const pts = [V3(-12 + i * 5, 9.5, 6 + R() * 2), V3(-6 + i * 2.4, 16, 9), S.SPHERE.clone().add(V3((R() - .5) * 4, -3, 3))]; add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .14, 6), i % 2 ? rust : dark, .005)); }
  const boltM = new THREE.LineBasicMaterial({ color: hex('#d8ecff'), toneMapped: false }), bolts = Array.from({ length: 7 }, () => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 16 }, () => V3())), boltM); l.layers.enable(2); add(l); return l; });
  S.lightning = (t, k = 1) => { const f = Math.floor(t * 15); bolts.forEach((l, i) => { const r = rng(f * 17 + i * 5), on = r() < .55 * k; l.visible = on; if (!on) return; const P = l.geometry.attributes.position;
      const wall = i >= 4; let p = wall ? V3(i === 4 ? -13.9 : 15.9, -6 + r() * 14, 1 + r() * 6) : S.SPHERE.clone().add(V3((r() - .5) * 8, -4, (r() - .5) * 6)); const d = wall ? V3(0, r() > .5 ? 1 : -1, (r() - .5) * .6) : V3((r() - .5) * 2, -1, (r() - .3));
      for (let q = 0; q < 16; q++) { P.setXYZ(q, p.x, p.y, p.z); p = p.clone().add(d.clone().multiplyScalar(.6 + r() * .5)).add(V3((r() - .5) * .5, (r() - .5) * .5, (r() - .5) * .5)); if (wall) p.x = i === 4 ? -13.85 : 15.85; } P.needsUpdate = true; }); };
  // ---------------------------------------------------------------- turbines, the crane, workbenches, gauge, thermometer, strobes, chains
  S.turbines = [[-9, 5], [8, 7]].map(([x, y], i) => { const grp = new THREE.Group(); grp.position.set(x, y, 0); add(grp);
    const hous = M(new THREE.CylinderGeometry(1.8, 1.8, 3.2, 24, 4).rotateZ(Math.PI / 2).translate(0, 0, 2.1), steel, .012); grp.add(hous); grp.hous = hous; grp.p0 = hous.geometry.attributes.position.array.slice();
    for (const xx of [-1.2, 0, 1.2]) { const b = M(new THREE.TorusGeometry(1.84, .09, 6, 24).rotateY(Math.PI / 2).translate(xx, 0, 2.1), dark, .004); grp.add(b); }
    const fan = new THREE.Group(); fan.position.set(1.65, 0, 2.1); grp.add(fan); grp.fan = fan; for (let k = 0; k < 7; k++) { const bl = M(new THREE.BoxGeometry(.05, .26, 1.5).translate(0, 0, .75), dark, .003); bl.rotation.x = k / 7 * Math.PI * 2; fan.add(bl); }
    const base = M(new THREE.BoxGeometry(3.6, 2.4, .5).translate(0, 0, .25), dark, .008); grp.add(base); return grp; });
  S.housing = u => { const t0 = S.turbines[0], P = t0.hous.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = t0.p0[i * 3], y = t0.p0[i * 3 + 1], z = t0.p0[i * 3 + 2] - 2.1, k = Math.max(0, 1 - Math.abs(x) / 1.6) * Math.max(0, -y / 1.8) * u * .45; P.setXYZ(i, x, y * (1 + k), (z) * (1 + k * .5) + 2.1); } P.needsUpdate = true; t0.hous.geometry.computeVertexNormals(); };
  const crRail = add(M(new THREE.BoxGeometry(.4, 22, .5), hazM, .006)); crRail.position.set(3, 1, 7.6);
  S.craneTrolley = add(M(new THREE.BoxGeometry(1.1, .9, .6), dark, .006)); S.craneTrolley.position.set(3, 2, 7.1);
  for (const [x, y, rot] of [[-11.5, 0, .1], [5, -6.5, -.05], [-2, 6.5, 0]]) { const wb = new THREE.Group(); wb.position.set(x, y, 0); wb.rotation.z = rot; add(wb); const top = M(new THREE.BoxGeometry(2.4, .9, .08), steel, .005); top.position.z = .95; wb.add(top); for (const [lx, ly] of [[-1.1, -.4], [1.1, -.4], [-1.1, .4], [1.1, .4]]) { const lg = M(new THREE.BoxGeometry(.08, .08, .95).translate(0, 0, .475), dark, .002); lg.position.set(lx, ly, 0); wb.add(lg); }
    for (let k = 0; k < 6; k++) { const tl = M(new THREE.BoxGeometry(.06 + R() * .3, .04 + R() * .1, .04 + R() * .08), k % 2 ? rust : dark, .002); tl.position.set((R() - .5) * 2, (R() - .5) * .7, 1.0); tl.rotation.z = R() * 3; wb.add(tl); } }
  const pil = add(M(new THREE.BoxGeometry(.8, .8, 9).translate(0, 0, 4.5), wallM, .01)); pil.position.set(-3.5, -1.6, 0);
  S.g = add(gGaugeC07(.32, 9)); S.g.position.set(-3.5, -2.02, 1.9); S.g.rotation.set(Math.PI / 2, 0, 0); S.gauge = u => S.g.set(u); S.g.set(.55);
  S.thermoT = (v) => texCanvas(128, 512, (c, w, h) => { c.fillStyle = '#e6e0cf'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; for (let i = 0; i <= 17; i++) { const y = 470 - i * 25; c.beginPath(); c.moveTo(78, y); c.lineTo(i % 2 ? 98 : 112, y); c.stroke(); } c.fillStyle = '#1a1a1a'; c.font = '700 20px "DejaVu Sans Mono"'; c.fillText('+90', 66, 40); c.fillText('-80', 66, 492); c.fillStyle = '#c8302a'; c.fillRect(46, 470 - v * 425, 22, v * 425); c.beginPath(); c.arc(57, 480, 20, 0, 7); c.fill(); });
  S.thermo = add(new THREE.Mesh(new THREE.PlaneGeometry(.28, 1.1), cel417('#ffffff', '#8a8a8a', null, 0, S.thermoT(.5)))); S.thermo.position.set(-3.1, -2.03, 1.3); S.thermo.rotation.set(Math.PI / 2, 0, 0); S.thermoV = .5;
  S.thermoSet = v => { const q = Math.round(clamp(v, 0, 1) * 20) / 20; if (q === S.thermoV) return; S.thermoV = q; S.thermo.material.map = S.thermoT(q); S.thermo.material.needsUpdate = true; };
  S.strobes = [[-13.8, -4, 6], [15.8, 4, 6], [-6, -9.8, 5.8], [12, -9.8, 4.6]].map(([x, y, z]) => { const m = add(new THREE.Mesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ff2a1a'), toneMapped: false }))); m.position.set(x, y, z); m.layers.enable(2); const l = new THREE.PointLight(hex('#ff2a1a'), 0, 14, 1.6); l.position.set(x, y, z); add(l); m.l = l; return m; });
  for (let i = 0; i < 8; i++) { const x = -12 + R() * 26, y = -8 + R() * 16, L = 2 + R() * 3; for (let k = 0; k < L / .16; k++) { const lk = add(M(new THREE.TorusGeometry(.06, .018, 5, 10), steel, .002)); lk.position.set(x, y, 8.2 - k * .16); lk.rotation.set(Math.PI / 2, 0, k % 2 ? Math.PI / 2 : 0); } }
  // ---------------------------------------------------------------- steam pressed flat to the floor (two scrolling sheets)
  const stT = texCanvas(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); const r = rng(9905); for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(255,240,230,.5)'); g2.addColorStop(1, 'rgba(255,240,230,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } }); stT.wrapS = stT.wrapT = THREE.RepeatWrapping; stT.repeat.set(3, 2);
  S.steam = [0, 1].map(i => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshBasicMaterial({ map: stT.clone(), transparent: true, opacity: .4 - i * .12, depthWrite: false }))); m.material.map.wrapS = m.material.map.wrapT = THREE.RepeatWrapping; m.material.map.repeat.set(3 - i, 2); m.material.map.needsUpdate = true; m.position.set(1, 1, .12 + i * .14); return m; });
  // ---------------------------------------------------------------- the containment bay: the lever panel, the read-out, the barrier, the support beam
  const panel = add(M(new THREE.BoxGeometry(.3, 1.6, 1.4).translate(0, 0, .7), steel, .008)); panel.position.set(15.8, 2, .5);
  S.readT = document.createElement('canvas'); S.readT.width = 512; S.readT.height = 256; S.readTex = new THREE.CanvasTexture(S.readT); S.readTex.colorSpace = THREE.SRGBColorSpace;
  const rd = add(new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshBasicMaterial({ map: S.readTex, toneMapped: false }))); rd.position.set(15.64, 2, 1.65); rd.rotation.set(Math.PI / 2, -Math.PI / 2, 0); rd.layers.enable(2);
  S.readout = (txt, col = '#ff4a3a') => { const c = S.readT.getContext('2d'); c.fillStyle = '#0a0302'; c.fillRect(0, 0, 512, 256); c.fillStyle = col; c.font = '700 40px "DejaVu Sans Mono", monospace'; txt.split('\n').forEach((l, i) => c.fillText(l, 22, 70 + i * 56)); S.readTex.needsUpdate = true; }; S.readout('CONTAINMENT\nNOMINAL', '#40ff70');
  S.leverG = new THREE.Group(); S.leverG.position.set(15.6, 2, 1.25); add(S.leverG); { const arm = M(new THREE.CylinderGeometry(.04, .04, .7, 8).translate(0, .35, 0), dark, .003); arm.rotation.x = 0; S.leverG.add(arm); const grip = M(new THREE.CylinderGeometry(.06, .06, .4, 10).rotateZ(Math.PI / 2).translate(0, .7, 0), hazM, .003); grip.rotation.z = Math.PI / 2; S.leverG.add(grip); S.leverG.rotation.set(Math.PI / 2, 0, 0); S.leverTip = () => S.leverG.localToWorld(V3(0, .7, 0)); }
  S.lever = u => { S.leverG.rotation.set(Math.PI / 2 - 1.6 * clamp(u, 0, 1), 0, 0); S.leverG.updateMatrixWorld(true); }; S.lever(0);
  const lglow = add(new THREE.PointLight(hex('#ffb040'), 1.5, 3, 2)); lglow.position.set(15.3, 2, 1.5);
  const glT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = 'rgba(200,230,255,.16)'; c.fillRect(0, 0, w, h); const r = rng(9906); for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 80, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(30,20,15,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); });
  S.glass = add(new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: glT, transparent: true, depthWrite: false, side: THREE.DoubleSide }))); S.glass.rotation.set(Math.PI / 2, Math.PI / 2, 0);
  const gFrame = add(M(new THREE.BoxGeometry(.3, 9.2, .3), dark, .006)); gFrame.position.set(12, 2.5, 5.2);
  S.barrier = u => { const q = clamp(u, 0, 1); S.glass.position.set(12, 2.5, 2.5 + 5.2 * (1 - q)); S.glass.visible = q > 0; }; S.barrier(0);
  S.beam = new THREE.Group(); add(S.beam); { const web = M(new THREE.BoxGeometry(6, .06, .4), steel, .006); const f1 = M(new THREE.BoxGeometry(6, .3, .05).translate(0, 0, .2), steel, .006); const f2 = M(new THREE.BoxGeometry(6, .3, .05).translate(0, 0, -.2), steel, .006); S.beam.add(web, f1, f2); const st = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .3), new THREE.MeshBasicMaterial({ map: tkStencil('40 T'), transparent: true, depthWrite: false })); st.position.set(-1.6, -.035, 0); st.rotation.set(Math.PI / 2, 0, 0); S.beam.add(st); }
  S.beam.visible = false;
  // ---------------------------------------------------------------- light: red heat from the pit, white-blue flicker, an amber work lamp, alarm strobes; o.blue = the containment wash
  S.heat = new THREE.PointLight(hex('#ff4a1a'), 0, 40, 1.2); S.heat.position.set(0, 14, 4); add(S.heat);
  S.flick = new THREE.PointLight(hex('#bfe0ff'), 0, 30, 1.4); S.flick.position.set(0, 4, 7); add(S.flick);
  S.work = new THREE.PointLight(hex('#ffb35a'), 0, 12, 1.8); S.work.position.set(-9, -6, 5); add(S.work);
  S.blueL = new THREE.PointLight(hex('#6ab8ff'), 0, 26, 1.3); S.blueL.position.set(13.5, 2, 4); add(S.blueL);
  S.light = (t, o = {}) => {
    scene.background = hex('#1a0805'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#5a2214'), .02); scene.fog.color.set(o.blue ? '#2a3a5a' : '#5a2214'); scene.fog.density = o.fog ?? .022;
    const pulse = o.pulse ? 1 + .6 * Math.max(0, Math.sin(t * 6)) : 1;
    S.heat.intensity = 14 * pulse * (1 - .5 * (o.blue || 0)); S.halo.material.opacity = .45 * pulse;
    const f = Math.floor(t * 15), r = rng(f * 7 + 3); S.flick.intensity = r() < .35 ? 8 + r() * 10 : 0; S.lightning(t, o.bolts ?? 1);
    S.work.intensity = o.work ?? 3; S.blueL.intensity = 18 * (o.blue || 0);
    const al = o.alarm ? (Math.sin(t * 9) > .2 ? 1 : 0) : 0; S.strobes.forEach(m => { m.l.intensity = 9 * al; m.visible = true; m.material.color.set(al ? '#ff2a1a' : '#3a0a06'); });
    S.rings.forEach((r2, i) => { r2.rotation.x = t * (.25 + i * .1) + i; r2.rotation.y = t * (.15 - i * .12); }); S.crackM.rotation.copy(S.rings[2].rotation);
    S.turbines.forEach((tb, i) => tb.fan.rotation.x = t * (8 + i * 3));
    S.steam.forEach((m, i) => { m.material.map.offset.set(t * (.012 + i * .008), t * .004 * (i ? -1 : 1)); });
    tkLook(o.base || '#ffe8dc', o.shade || [.5, .4, .44], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
