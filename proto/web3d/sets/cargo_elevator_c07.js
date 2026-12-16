// cargo_elevator_c07 (lead's c07 version; c05's sets/cargo_elevator.js is the canonical cargo_elevator) (tartarus, BIBLE §4; c07_s009, s013-s019; later chunks reuse it). Built once.
// Clutter list: a landing deck in the rings in front of an open cage elevator: the car behind a scissor gate and two heavy sliding doors,
// the gap at the threshold glowing red from the core below; the stencil "INDUSTRIAL RINGS · ALL INMATES" over the doors, the Level Nine call
// button (green, blinking), the shared G gauge (round dial, red needle), hazard stripes on the threshold; a crane gantry overhead with a trolley,
// a cage lamp and a cable with a hook block; crates and drums, a chain heap, a work lamp on a post, pipes and cable trays on the side walls,
// the corridor mouth behind the camera side glowing white (the backlight that rims the three in c07_s014); dust hanging in the air.
// Area core_shaft (x 200): the drop down the station's core: a ribbed vertical well with ledges and stencils "LEVEL 7 / 8 / 9", red light
// rising from below, the black sphere at the bottom in its machinery with containment rings and crawling lightning.
// Plan in metres (Z up): the landing x -6..6, y -4..4, ceiling 6; the door wall at y 4 (faces -Y), doors x -1.6..1.6, z 0..3.2; the car
// interior y 4..7.5; the call button at (2.15, 3.94, 1.35); the gauge at (-2.3, 3.94, 1.9); the gantry beam along X at y .6, z 5.4,
// the trolley at x -1 (cable down to S.hook); the corridor mouth at y -4 (x -1.5..1.5). Shaft: centre (200, 0), radius 7, z -130..0.
// API: const CE = cargoElevatorC07(); CE.light(t, o); CE.doors(u) 0 shut .. 1 open; CE.button(on); CE.gauge(v) (needle 0..1); CE.shaft (group);
// CE.shaftLight(t, o); CE.lightning(t, seed) (shaft); CE.hookAt(p) puts the hook block at a world point; CE.SPHERE (world centre of the shaft's sphere).

function gGaugeC07(size = .32, seed = 1) {   // the shared round analogue G dial (BIBLE §2): white face, stencilled G, red needle; g.set(u) 0..1
  const grp = new THREE.Group(), steel = cel417('#878a8e', '#26282c', '#55585d', .5);
  const body = M(new THREE.CylinderGeometry(size, size, .08, 28).rotateX(Math.PI / 2), steel, .004); grp.add(body);
  const faceT = texCanvas(256, 256, (c, w2, h2) => { c.fillStyle = '#ece6d4'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; for (let i = 0; i <= 10; i++) { const a = Math.PI * (.75 + 1.5 * i / 10); c.beginPath(); c.moveTo(128 + Math.cos(a) * 95, 128 + Math.sin(a) * 95); c.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); c.stroke(); }
    c.fillStyle = '#b8343a'; c.beginPath(); c.arc(128, 128, 112, Math.PI * 1.95, Math.PI * 2.25); c.arc(128, 128, 96, Math.PI * 2.25, Math.PI * 1.95, true); c.fill(); c.fillStyle = '#1a1a1a'; c.font = '900 64px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('G', 128, 196); });
  const face = new THREE.Mesh(new THREE.CircleGeometry(size * .9, 28), cel417('#ffffff', '#9a9a9a', null, 0, faceT)); face.position.z = .041; grp.add(face);
  const nd = M(new THREE.BoxGeometry(size * .75, .02, .01).translate(size * .37, 0, 0), cel417('#d83a3a', '#5a1010', null, .3), .002); nd.position.z = .05; grp.add(nd);
  grp.set = u => { nd.rotation.z = Math.PI * (1.25 - 1.5 * clamp(u, 0, 1.15)); }; grp.set(.3);
  return grp; }

function cargoElevatorC07() {
  const R = rng(5417), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const deckT = tkPlate('#6f6a62', 5101, { chips: 140, rivets: [[.04, .04], [.96, .04], [.04, .96], [.96, .96]] }); deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(6, 4);
  const deck = cel417('#8c857a', '#2a251f', '#5a544a', 0, deckT), wallM = cel417('#7a7064', '#241e18', '#544a40', 0, tkPlate('#766c60', 5102, { chips: 90, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }));
  const steel = cel417('#878a8e', '#26282c', '#55585d', .5, tkPlate('#82868b', 5103, { chips: 70 })), dark = cel417('#2e3035', '#08080a', '#1b1c20', .3), rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3);
  const hazT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); } }); hazT.wrapS = THREE.RepeatWrapping; hazT.repeat.set(6, 1);
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(12, 8), deck)); fl.receiveShadow = true;
  const mkWall = (w2, h2, pos, rot, m = wallM) => { const x = add(new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), m)); x.position.set(...pos); x.rotation.set(...rot); x.receiveShadow = true; return x; };
  for (const [x0, x1] of [[-6, -1.75], [1.75, 6]]) mkWall(x1 - x0, 6, [(x0 + x1) / 2, 4, 3], [Math.PI / 2, 0, 0]);
  mkWall(3.5, 2.8, [0, 4, 4.6], [Math.PI / 2, 0, 0]);
  mkWall(8, 6, [-6, 0, 3], [Math.PI / 2, Math.PI / 2, 0]); mkWall(8, 6, [6, 0, 3], [Math.PI / 2, -Math.PI / 2, 0]);
  for (const [x0, x1] of [[-6, -1.5], [1.5, 6]]) mkWall(x1 - x0, 6, [(x0 + x1) / 2, -4, 3], [Math.PI / 2, Math.PI, 0]);
  mkWall(3, 2.6, [0, -4, 4.7], [Math.PI / 2, Math.PI, 0]);
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(12, 8), dark)); ceil.position.z = 6; ceil.rotation.x = Math.PI;
  // the corridor mouth behind (white backlight)
  const mouth = add(new THREE.Mesh(new THREE.PlaneGeometry(3, 3.4), new THREE.MeshBasicMaterial({ color: hex('#fff4e6').multiplyScalar(1.4), toneMapped: false }))); S.mouth = mouth; mouth.position.set(0, -4.6, 1.7); mouth.rotation.set(-Math.PI / 2, 0, Math.PI); mouth.layers.enable(2);
  S.back = new THREE.SpotLight(hex('#fff2e0'), 0, 14, .7, .5, 1.2); S.back.position.set(0, -4.4, 2.2); S.back.target.position.set(0, 2, 1.2); add(S.back); add(S.back.target);
  // the car: interior box, a red-glowing grate floor, a scissor gate, two sliding doors; the threshold gap glows red
  const car = new THREE.Group(); add(car); car.position.set(0, 4, 0);
  const cf = add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#3a0d08'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff5a2a'; c.lineWidth = 5; for (let i = 0; i < w; i += 20) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } }), toneMapped: false })), car); cf.position.set(0, 1.7, .02); cf.layers.enable(2);
  for (const sd of [-1, 1]) { const wl = add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), cel417('#5a5048', '#140f0b', '#3a322b', .2)), car); wl.position.set(sd * 1.7, 1.7, 1.7); wl.rotation.set(Math.PI / 2, -sd * Math.PI / 2, 0); }
  const cb = add(new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), cel417('#5a5048', '#140f0b', '#3a322b', .2)), car); cb.position.set(0, 3.4, 1.7); cb.rotation.set(Math.PI / 2, 0, 0);
  for (let i = 0; i < 9; i++) { const bar = add(M(new THREE.BoxGeometry(.04, .04, 3.1), steel, .002), car); bar.position.set(-1.6 + i * .4, 3.3, 1.55); }
  S.red = new THREE.PointLight(hex('#ff4a24'), 0, 9, 1.6); S.red.position.set(0, 5.2, .25); add(S.red);
  const gap = add(new THREE.Mesh(new THREE.PlaneGeometry(3.2, .1), new THREE.MeshBasicMaterial({ color: hex('#ff5a2a').multiplyScalar(1.6), toneMapped: false }))); gap.position.set(0, 3.98, .006); gap.layers.enable(2);
  const haz = add(new THREE.Mesh(new THREE.PlaneGeometry(3.6, .35), cel417('#ffffff', '#6b5a20', null, 0, hazT))); haz.position.set(0, 3.7, .004);
  S.doorL = add(M(new THREE.BoxGeometry(1.62, .14, 3.2).translate(0, 0, 1.6), steel, .008)); S.doorR = add(M(new THREE.BoxGeometry(1.62, .14, 3.2).translate(0, 0, 1.6), steel, .008));
  for (const d of [S.doorL, S.doorR]) for (let k = 0; k < 4; k++) { const rib = add(M(new THREE.BoxGeometry(1.5, .05, .08), dark, .003), d); rib.position.set(0, -.08, .5 + k * .75); }
  S.doors = u => { const q = clamp(u, 0, 1); S.doorL.position.set(-.8 - 1.6 * q, 4.02, 0); S.doorR.position.set(.8 + 1.6 * q, 4.02, 0); }; S.doors(0);
  const lintel = add(M(new THREE.BoxGeometry(3.8, .3, .35), steel, .006)); lintel.position.set(0, 3.9, 3.35);
  for (const sd of [-1, 1]) { const jamb = add(M(new THREE.BoxGeometry(.25, .3, 3.3).translate(0, 0, 1.65), steel, .006)); jamb.position.set(sd * 1.78, 3.9, 0); }
  const sT = tkStencil('INDUSTRIAL RINGS · ALL INMATES'), sign = add(new THREE.Mesh(new THREE.PlaneGeometry(3.6, .42), new THREE.MeshBasicMaterial({ map: sT, transparent: true, depthWrite: false }))); sign.position.set(0, 3.93, 3.85); sign.rotation.set(Math.PI / 2, 0, 0);
  // the call button panel and the G gauge
  const bp = add(M(new THREE.BoxGeometry(.32, .08, .5), dark, .004)); bp.position.set(2.15, 3.96, 1.35);
  S.btn = add(new THREE.Mesh(new THREE.CircleGeometry(.07, 18), new THREE.MeshBasicMaterial({ color: hex('#40ff70'), toneMapped: false }))); S.btn.position.set(2.15, 3.915, 1.42); S.btn.rotation.set(Math.PI / 2, 0, 0); S.btn.layers.enable(2);
  const b9T = tkStencil('LVL 9'), b9 = add(new THREE.Mesh(new THREE.PlaneGeometry(.28, .1), new THREE.MeshBasicMaterial({ map: b9T, transparent: true, depthWrite: false }))); b9.position.set(2.15, 3.914, 1.24); b9.rotation.set(Math.PI / 2, 0, 0);
  S.button = on => { S.btn.material.color.set(on ? '#7dff9a' : '#0c3a18'); };
  S.g = add(gGaugeC07(.3, 2)); S.g.position.set(-2.3, 3.94, 1.9); S.g.rotation.set(Math.PI / 2, 0, 0); S.gauge = u => S.g.set(u);
  // the crane gantry, trolley, cage lamp, cable and hook block
  const gb = add(M(new THREE.BoxGeometry(12, .3, .4), cel417('#c9a227', '#4a3a0c', '#8a7018', .4), .008)); gb.position.set(0, .6, 5.4);
  S.trolley = add(M(new THREE.BoxGeometry(.7, .6, .35), dark, .006)); S.trolley.position.set(-1, .6, 5.05);
  const cage = add(M(new THREE.CylinderGeometry(.18, .22, .3, 8, 1, true).rotateX(Math.PI / 2), dark, .003)); cage.position.set(-.4, .6, 4.75); cage.material.side = THREE.DoubleSide;
  S.cageL = new THREE.SpotLight(hex('#ffd9a0'), 0, 9, .9, .6, 1.4); S.cageL.position.set(-.4, .6, 4.7); S.cageL.target.position.set(-.6, .8, 0); add(S.cageL); add(S.cageL.target); S.cageL.castShadow = true;
  const bulb = add(new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ffe7b8'), toneMapped: false }))); bulb.position.set(-.4, .6, 4.68); bulb.layers.enable(2);
  S.hook = new THREE.Group(); add(S.hook); { const hb = M(new THREE.BoxGeometry(.22, .14, .3), dark, .004); hb.position.z = .25; S.hook.add(hb); const hk = M(new THREE.TorusGeometry(.09, .025, 6, 14, Math.PI * 1.4).rotateX(Math.PI / 2), steel, .003); S.hook.add(hk); }
  const cableG = new THREE.CylinderGeometry(.012, .012, 1, 5).rotateX(Math.PI / 2).translate(0, 0, .5); S.cable = add(new THREE.Mesh(cableG, dark));
  S.hookAt = p => { S.hook.position.copy(p); const top = V3(S.trolley.position.x, S.trolley.position.y, 4.9); S.cable.position.copy(p).setZ(p.z + .4); S.cable.scale.set(1, 1, Math.max(.01, top.z - p.z - .4)); S.cable.position.x = p.x; S.cable.position.y = p.y; };
  S.hookAt(V3(-1, .6, 3.6));
  // clutter: crates, drums, a chain heap, a lamp post, pipes along the side walls
  for (const [x, y, sx, sy, sz, rz] of [[-4.8, 2.6, 1.2, 1, .9, .1], [-4.6, 2.5, .9, .8, .7, -.2], [4.7, -2.6, 1.1, 1.1, 1.0, .3], [-5.1, -2.9, .8, .8, .8, 0]]) { const c = add(M(new THREE.BoxGeometry(sx, sy, sz).translate(0, 0, sz / 2), cel417('#8a6a3e', '#2c1e0c', '#5c4626', .2, tkPlate('#86683e', 5104 + x | 0, { chips: 40 })), .006)); c.position.set(x, y, y === 2.5 ? .9 : 0); c.rotation.z = rz; c.castShadow = true; }
  for (const [x, y] of [[4.9, 2.9], [5.3, 2.3], [4.4, 3.2]]) { const d = add(M(new THREE.CylinderGeometry(.3, .3, .9, 16).rotateX(Math.PI / 2).translate(0, 0, .45), x > 5 ? rust : cel417('#2f5a7a', '#0b1a26', '#1e3c52', .3), .006)); d.position.set(x, y, 0); d.castShadow = true; }
  for (let i = 0; i < 26; i++) { const lk = add(M(new THREE.TorusGeometry(.07, .02, 6, 10), steel, .002)); lk.position.set(-3.5 + R() * .7, -1.8 + R() * .6, .03 + R() * .12); lk.rotation.set(R() * 3, R() * 3, R() * 3); }
  const post = add(M(new THREE.CylinderGeometry(.05, .05, 3.6, 8).rotateX(Math.PI / 2).translate(0, 0, 1.8), dark, .003)); post.position.set(3.4, -3.2, 0);
  S.lamp = new THREE.PointLight(hex('#ffb35a'), 0, 8, 1.8); S.lamp.position.set(3.4, -3.2, 3.5); add(S.lamp);
  for (const sd of [-1, 1]) for (const z of [4.2, 4.6, 5.0]) { const p = add(M(new THREE.CylinderGeometry(.07, .07, 8, 8).rotateX(0), z === 4.6 ? rust : steel, .004)); p.position.set(sd * 5.85, 0, z); }
  // dust motes in the air (a sprite field)
  const dG = new THREE.BufferGeometry(), dN = 220, dP = new Float32Array(dN * 3); for (let i = 0; i < dN; i++) { dP[i * 3] = (R() - .5) * 11; dP[i * 3 + 1] = (R() - .5) * 7.5; dP[i * 3 + 2] = R() * 5; } dG.setAttribute('position', new THREE.BufferAttribute(dP, 3));
  S.dust = add(new THREE.Points(dG, new THREE.PointsMaterial({ color: hex('#ffe9d0'), size: .025, transparent: true, opacity: .55, depthWrite: false })));
  // ---------------------------------------------------------------- the core shaft (x 200): a ribbed well, ledges, the level stencils, the black sphere at the bottom
  S.shaft = new THREE.Group(); scene.add(S.shaft); S.shaft.position.set(200, 0, 0); S.shaft.visible = false;
  const wellT = tkPlate('#5a524a', 5111, { chips: 200, rivets: [[.05, .05], [.95, .05], [.05, .95], [.95, .95]] }); wellT.wrapS = wellT.wrapT = THREE.RepeatWrapping; wellT.repeat.set(10, 30);
  const well = add(new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 140, 40, 1, true).rotateX(Math.PI / 2).translate(0, 0, -65), cel417('#6a5e52', '#1a120c', '#40362c', 0, wellT)), S.shaft); well.material.side = THREE.BackSide;
  for (let z = -6; z > -130; z -= 9) { const lg = add(M(new THREE.TorusGeometry(6.8, .22, 6, 40), steel, .01), S.shaft); lg.position.z = z; const lamp = add(new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#ffb35a'), toneMapped: false })), S.shaft); const a = z * .7; lamp.position.set(Math.cos(a) * 6.6, Math.sin(a) * 6.6, z + .4); lamp.layers.enable(2); }
  S.levels = [7, 8, 9].map((n, i) => { const t2 = tkStencil(`LEVEL ${n}`), z = -38 - i * 32; const grp = new THREE.Group(); grp.position.z = z; S.shaft.add(grp);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4, m = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.6), new THREE.MeshBasicMaterial({ map: t2, transparent: true, depthWrite: false, toneMapped: false })); m.position.set(Math.cos(a) * 6.75, Math.sin(a) * 6.75, 0); m.rotation.set(Math.PI / 2, a + Math.PI / 2, 0); m.rotation.order = 'ZXY'; m.rotation.set(Math.PI / 2, 0, a - Math.PI / 2); grp.add(m); }
    return grp; });
  S.SPHERE = V3(200, 0, -128);
  const sph = add(new THREE.Mesh(new THREE.SphereGeometry(3.4, 40, 28), new THREE.MeshBasicMaterial({ color: hex('#000000') })), S.shaft); sph.position.set(0, 0, -128);
  S.shaftRings = [0, 1, 2].map(i => { const tr = add(M(new THREE.TorusGeometry(4.4 + i * .7, .18, 8, 48), cel417('#9a9ea4', '#2c2e33', '#64686e', .8), .01), S.shaft); tr.position.set(0, 0, -128); return tr; });
  S.shaftRed = new THREE.PointLight(hex('#ff3a1a'), 0, 120, 1.1); S.shaftRed.position.set(0, 0, -118); S.shaft.add(S.shaftRed);
  const halo = add(new THREE.Mesh(new THREE.RingGeometry(3.4, 6.5, 48), new THREE.MeshBasicMaterial({ color: hex('#ff4a1a'), transparent: true, opacity: .55, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending })), S.shaft); halo.position.set(0, 0, -127.5); halo.layers.enable(2);
  const boltM = new THREE.LineBasicMaterial({ color: hex('#cfe8ff'), toneMapped: false }), bolts = [0, 1, 2, 3].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 14 }, () => V3())), boltM); l.layers.enable(2); S.shaft.add(l); return l; });
  S.lightning = (t, seed = 1) => { const f = Math.floor(t * 15); bolts.forEach((l, i) => { const r = rng(f * 13 + i * 7 + seed), on = r() < .7; l.visible = on; if (!on) return; const a0 = r() * 7, z0 = -126 + r() * 8, P = l.geometry.attributes.position; let p = V3(Math.cos(a0) * 3.6, Math.sin(a0) * 3.6, z0 - 120 + 120);
      for (let k = 0; k < 14; k++) { P.setXYZ(k, p.x, p.y, p.z); const a = Math.atan2(p.y, p.x) + (r() - .3) * .5, rr = Math.min(6.8, Math.hypot(p.x, p.y) + .25 + r() * .3); p = V3(Math.cos(a) * rr, Math.sin(a) * rr, p.z + (r() - .3) * 1.4); } P.needsUpdate = true; }); };
  S.shaftLight = (t, o = {}) => { scene.background = hex('#120404'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#3a0c06'), .012); scene.fog.color.set('#3a0c06'); scene.fog.density = o.fog ?? .01;
    S.shaftRed.intensity = 30 * (1 + .25 * Math.sin(t * 5)); S.shaftRings.forEach((r2, i) => { r2.rotation.x = t * (.3 + i * .2); r2.rotation.y = t * (.2 - i * .15); }); S.lightning(t); tkLook('#ffe0d0', [.5, .42, .46], .15); };
  // ---------------------------------------------------------------- light
  S.light = (t, o = {}) => {
    scene.background = hex('#140a08'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#4a2418'), .03); scene.fog.color.set('#4a2418'); scene.fog.density = o.fog ?? .028;
    S.red.intensity = (o.red ?? 7) * (1 + .12 * Math.sin(t * 4.1)); S.cageL.intensity = o.cage ?? 16; S.back.intensity = o.back ?? 0; S.mouth.material.color.set('#fff4e6').multiplyScalar(o.mouth ?? 1.4); S.lamp.intensity = o.lamp ?? 3;
    S.btn.visible = (o.blink ? Math.sin(t * 12) > 0 : true); S.dust.rotation.z = t * .01; S.dust.position.z = -.05 * Math.sin(t * .4);
    tkLook(o.base || '#fff0e2', o.shade || [.52, .46, .52], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  S.shaft.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
