// intake_ring (tartarus, BIBLE §4; c04_s001-s005). Built once.
// Clutter list: a round hall of worn deck plates with a painted ring stencil and the floor counter "INTAKE TODAY: 1" (LED digits set into a floor plate);
// twenty floors of cells stacked in a ring (bar doors, cell lamps, stencilled numbers, laundry and blankets hung over the rails, a few lit cells),
// a walkway slab and a railing on every floor, support columns every 30 deg, cable bundles and pipes running up the ring, red beacons on every
// third floor, hundreds of prisoners leaning on the railings (3D figures on the first three floors, painted silhouettes above),
// the Warden's balcony jutting from floor 3 (steel railing with the Helix logo stamped in its corner, a hydraulic lift mast),
// the entry gate (the transport tunnel with hazard stripes), the guard desk (curved, a screen, a keyboard, the guard's helmet, a mug, a stamp),
// the laser name-plate machine on the desk wing; far up: haze and a white skylight disc. Live: haze drift, beacons, screen cursor, crowd.
// Plan in metres (Z up): hall centre at the origin, floor z 0, ring radius 16 (cells in the wall at r 16..18), floor pitch 3.2 (20 floors = 64 m),
//   walkways r 14.6..16, railing at r 14.65. The entry gate at azimuth -90 deg (y = -16). Guard desk at (3.2, -6.5) facing -Y (toward the gate),
//   the Warden's balcony at azimuth +90 deg on floor 3 (z 9.6), jutting to r 12.5. Kirito's walk: from the gate (0, -15) to the desk front (2.4, -8.2).
// API: const IR = intakeRing(); IR.light(t, o) every frame; IR.screen(text|null); IR.plate(u) laser burn 0..1; IR.counter(n);
//   IR.desk, IR.deskTop (z), IR.balcony (group), IR.railZ(floor), IR.crowdSlots (3D crowd marks on floors 1-3), IR.sil (silhouette groups).

function intakeRing() {
  const R = rng(5417), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const RAD = 16, PITCH = 3.2, NF = 20;
  // ---------------------------------------------------------------- materials
  const plateT = tkPlate('#6b717b', 501, { chips: 120, rivets: [[.06, .06], [.94, .06], [.06, .94], [.94, .94]] }); plateT.wrapS = plateT.wrapT = THREE.RepeatWrapping; plateT.repeat.set(10, 10);
  const deck = cel417('#7c818a', '#20232a', '#474c55', 0, plateT), steel = cel417('#7e848e', '#1a1c21', '#4a4f58', .5), dark = cel417('#3a3e45', '#0a0b0d', '#1f2226', .3);
  const rail = cel417('#9aa1ab', '#2a2d33', '#5e636c', .6), red = cel417('#b8343a', '#4a1013', '#7a2024', .4);
  // the ring wall: a painted strip of cells (bar doors, numbers, lamps, laundry), one texture repeated round and up
  const cellT = texCanvas(1024, 256, (c, w, h) => { const r = rng(502); c.fillStyle = '#5d636c'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { const x = i * 256; c.fillStyle = '#1a1c21'; c.fillRect(x + 40, 40, 176, 200);   // dark cell opening
      const lit = r() < .3; if (lit) { const g2 = c.createLinearGradient(0, 40, 0, 240); g2.addColorStop(0, 'rgba(255,214,160,.75)'); g2.addColorStop(1, 'rgba(120,80,50,.3)'); c.fillStyle = g2; c.fillRect(x + 46, 46, 164, 194); }
      c.strokeStyle = '#a7adb6'; c.lineWidth = 5; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(x + 52 + k * 22, 40); c.lineTo(x + 52 + k * 22, 240); c.stroke(); }
      c.fillRect(x + 40, 40, 176, 8); c.strokeRect(x + 40, 40, 176, 200);
      c.fillStyle = 'rgba(235,235,230,.85)'; c.font = '700 22px "DejaVu Sans Mono", monospace'; c.fillText(`${['C', 'D', 'E', 'F'][i]}-${100 + Math.floor(r() * 899)}`, x + 90, 30);
      c.fillStyle = r() < .5 ? '#ff3020' : '#3a1010'; c.beginPath(); c.arc(x + 230, 30, 7, 0, 7); c.fill();
      if (r() < .4) { c.fillStyle = ['#7a6e62', '#8d939b', '#5a6070'][Math.floor(r() * 3)]; c.fillRect(x + 60 + r() * 80, 160, 40 + r() * 40, 60 + r() * 30); }   // a blanket hung over the bars
      c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 3; c.strokeRect(x + 2, 2, 252, 252); }
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(0,0,0,${r() * .12})`; c.fillRect(r() * w, r() * h, 3 + r() * 20, 1 + r() * 3); }
    c.fillStyle = 'rgba(20,10,5,.35)'; for (let i = 0; i < 14; i++) { const x = r() * w; c.fillRect(x, 0, 2 + r() * 4, h * r()); } });   // rust streaks
  cellT.wrapS = cellT.wrapT = THREE.RepeatWrapping; cellT.repeat.set(30, NF);
  const ringWall = add(new THREE.Mesh(new THREE.CylinderGeometry(RAD + .6, RAD + .6, NF * PITCH, 120, 1, true).rotateX(Math.PI / 2).translate(0, 0, NF * PITCH / 2), cel417('#ffffff', '#3a3e48', null, 0, cellT)));
  ringWall.material.side = THREE.BackSide; ringWall.receiveShadow = true;
  // floor: deck with a painted ring stencil and the counter plate
  S.floor = add(new THREE.Mesh(new THREE.CircleGeometry(RAD + .7, 96), deck)); S.floor.receiveShadow = true;
  const stencilT = texCanvas(1024, 1024, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(232,206,72,.85)'; c.lineWidth = 22; c.beginPath(); c.arc(512, 512, 470, 0, 7); c.stroke(); c.lineWidth = 8; c.beginPath(); c.arc(512, 512, 430, 0, 7); c.stroke();
    c.font = '900 64px "DejaVu Sans Mono", monospace'; c.fillStyle = 'rgba(232,206,72,.85)'; c.textAlign = 'center'; for (let i = 0; i < 4; i++) { c.save(); c.translate(512, 512); c.rotate(i * Math.PI / 2); c.fillText('INTAKE · LEVEL 1', 0, -350); c.restore(); }
    const r = rng(7); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } });
  const sten = add(new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ map: stencilT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))); sten.position.z = .004;
  // floor counter "INTAKE TODAY: 1": a dark LED plate set into the deck between the gate and the desk
  const cc = document.createElement('canvas'); cc.width = 1024; cc.height = 256; const ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  S.counterPlate = add(new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), new THREE.MeshBasicMaterial({ map: ct, toneMapped: false }))); S.counterPlate.position.set(-1.2, -11.6, .006); S.counterPlate.layers.enable(2);
  const cframe = add(M(new THREE.BoxGeometry(5.4, 1.5, .04), dark, .004)); cframe.position.set(-1.2, -11.6, -.012);
  S.counter = (n) => { const c = cc.getContext('2d'); c.fillStyle = '#07090c'; c.fillRect(0, 0, 1024, 256); c.font = '900 118px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,60,40,.14)'; c.fillText('88888 88888 8', 512, 132); c.fillStyle = '#ff4630'; c.shadowColor = '#ff2a1a'; c.shadowBlur = 18; c.fillText(`INTAKE TODAY: ${n}`, 512, 132); ct.needsUpdate = true; };
  S.counter(1);
  // ---------------------------------------------------------------- twenty floors: walkway slabs, railings, columns, beacons, pipes
  S.railZ = f => f * PITCH + 1.05;
  const slabG = new THREE.RingGeometry(RAD - 1.4, RAD + .6, 120, 1);
  for (let f = 1; f < NF; f++) { const z = f * PITCH;
    const sl = add(new THREE.Mesh(slabG, steel)); sl.position.z = z; const slB = add(new THREE.Mesh(slabG, dark)); slB.position.z = z - .25; slB.rotation.x = Math.PI;   // underside reads darker
    const lip = add(M(new THREE.CylinderGeometry(RAD - 1.4, RAD - 1.4, .25, 120, 1, true).rotateX(Math.PI / 2).translate(0, 0, -.125), steel, .02)); lip.position.z = z;
    const top = add(M(new THREE.TorusGeometry(RAD - 1.35, .045, 6, 160), rail, .012)); top.position.z = z + 1.05;
    const mid = add(new THREE.Mesh(new THREE.TorusGeometry(RAD - 1.35, .02, 4, 160), rail)); mid.position.z = z + .55;
    if (f % 3 === 0) for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2 + f; const b = add(new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), flatM('#ff2a1a', 2))); b.position.set(Math.cos(an) * (RAD + .4), Math.sin(an) * (RAD + .4), z + 2.6); b.layers.enable(2); }
  }
  const postG = new THREE.CylinderGeometry(.03, .03, 1.05, 6).rotateX(Math.PI / 2).translate(0, 0, .525);
  const posts = new THREE.InstancedMesh(postG, rail, (NF - 1) * 90); let pi = 0; const mtx = new THREE.Matrix4();
  for (let f = 1; f < NF; f++) for (let k = 0; k < 90; k++) { const an = k / 90 * Math.PI * 2; mtx.makeTranslation(Math.cos(an) * (RAD - 1.35), Math.sin(an) * (RAD - 1.35), f * PITCH); posts.setMatrixAt(pi++, mtx); } add(posts);
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2 + .13; const col = add(M(new THREE.BoxGeometry(.5, .5, NF * PITCH), steel, .02)); col.position.set(Math.cos(an) * (RAD - 1.15), Math.sin(an) * (RAD - 1.15), NF * PITCH / 2); col.rotation.z = an;
    for (const dy of [-.38, .38]) { const p = add(new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, NF * PITCH, 8).rotateX(Math.PI / 2), dark)); p.position.set(Math.cos(an + dy * .03) * (RAD - .8), Math.sin(an + dy * .03) * (RAD - .8), NF * PITCH / 2); } }
  // ---------------------------------------------------------------- crowd silhouettes on the railings (floors 2..19): painted flat cut-outs facing the centre
  const silT = texCanvas(2048, 256, (c, w, h) => { const r = rng(503); c.clearRect(0, 0, w, h);
    for (let x = 10; x < w - 40;) { const kind = Math.floor(r() * 3), sw = kind === 0 ? 70 + r() * 30 : 46 + r() * 18, hh = kind === 2 ? 150 : 120 + r() * 40;
      if (r() < .2) { x += sw * .7; continue; }   // a gap
      c.fillStyle = ['#4d4741', '#3c4140', '#47424f'][kind]; c.strokeStyle = '#0E1015'; c.lineWidth = 5; c.beginPath();
      const cx = x + sw / 2, base = h;
      if (kind === 0) { c.ellipse(cx, base - hh * .45, sw * .55, hh * .42, 0, 0, 7); c.moveTo(cx + 14, base - hh * .82); c.ellipse(cx, base - hh * .82, 16, 13, 0, 0, 7); }   // rock: boulder + pebble head
      else if (kind === 1) { c.moveTo(cx - sw * .45, base); c.lineTo(cx - sw * .5, base - hh * .55); c.lineTo(cx - 8, base - hh * .72); c.lineTo(cx - 14, base - hh); c.lineTo(cx, base - hh * .8); c.lineTo(cx + 14, base - hh); c.lineTo(cx + 8, base - hh * .72); c.lineTo(cx + sw * .5, base - hh * .55); c.lineTo(cx + sw * .45, base); c.closePath(); }   // insect: antennae + mandible head
      else { c.ellipse(cx, base - hh * .5, sw * .5, hh * .32, 0, 0, 7); c.moveTo(cx + 18, base - hh * .86); c.arc(cx, base - hh * .86, 18, 0, 7); for (const s of [-1, 1]) { c.moveTo(cx + s * sw * .4, base - hh * .65); c.lineTo(cx + s * sw * .95, base - hh * .45); c.lineTo(cx + s * sw * .85, base - hh * .4); c.lineTo(cx + s * sw * .35, base - hh * .55); } }   // four-arm
      c.fill(); c.stroke();
      c.fillStyle = kind === 0 ? '#ffb347' : '#e8e2d2'; const ey = kind === 0 ? base - hh * .82 : kind === 1 ? base - hh * .78 : base - hh * .86; c.fillRect(cx - 7, ey - 2, 4, 4); c.fillRect(cx + 3, ey - 2, 4, 4);
      x += sw + 4 + r() * 10; } });
  S.sil = [];
  for (let f = 1; f < NF; f++) { const g2 = new THREE.Group(); add(g2); S.sil.push(g2);
    const dens = f <= 3 ? 0 : 1; if (!dens) continue;
    for (let k = 0; k < 6; k++) { const a0 = k / 6 * Math.PI * 2 + f * .4, seg = new THREE.Mesh(new THREE.CylinderGeometry(RAD - 1.05, RAD - 1.05, 1.25, 40, 1, true, a0, Math.PI / 3 * .96).rotateX(Math.PI / 2).translate(0, 0, 1.2),
        new THREE.MeshBasicMaterial({ map: silT, transparent: true, side: THREE.BackSide, alphaTest: .5 })); seg.position.z = f * PITCH; g2.add(seg); } }
  S.silWave = (t, k) => S.sil.forEach((g2, f) => { g2.position.z = k * .06 * Math.max(0, Math.sin(t * 14 + f * 1.7)); });   // laughter: the rows bob
  // 3D crowd marks on floors 1-3 (shot code places low-LOD prisoners there, leaning on the rail): [x, y, z, yaw]
  S.crowdSlots = []; for (let f = 1; f <= 3; f++) for (let k = 0; k < 28; k++) { const an = k / 28 * Math.PI * 2 + f * .11; if (Math.abs(Math.sin(an) - 1) < .06 && f === 3) continue; const rr = RAD - 1.85;
    S.crowdSlots.push([Math.cos(an) * rr, Math.sin(an) * rr, f * PITCH, an + Math.PI, f]); }
  // ---------------------------------------------------------------- the entry gate (azimuth -90): a tunnel mouth with hazard jambs and a raised door
  const hazT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); } }); hazT.wrapS = THREE.RepeatWrapping;
  const gate = new THREE.Group(); add(gate); gate.position.set(0, -RAD - .2, 0);
  const tun = add(new THREE.Mesh(new THREE.BoxGeometry(4.4, 6, 4.2).translate(0, -3, 2.1), cel417('#3a3e45', '#0a0b0d', '#1f2226', 0)), gate); tun.material.side = THREE.BackSide;
  for (const sx of [-2.4, 2.4]) { const j = add(M(new THREE.BoxGeometry(.4, .6, 4.6), cel417('#ffffff', '#6b5a20', null, 0, hazT), .01), gate); j.position.set(sx, .3, 2.3); }
  const lintel = add(M(new THREE.BoxGeometry(5.2, .6, .5), steel, .01), gate); lintel.position.set(0, .3, 4.75);
  const gdoor = add(M(new THREE.BoxGeometry(4.4, .3, 4.2), dark, .01), gate); gdoor.position.set(0, -.4, 6.6);
  S.gateLight = add(new THREE.PointLight(hex('#ffb070'), 6, 12, 1.6)); S.gateLight.position.set(0, -RAD - 3, 2.6);
  // ---------------------------------------------------------------- the guard desk + laser plate machine
  const desk = new THREE.Group(); add(desk); desk.position.set(3.2, -6.5, 0); S.desk = desk; S.deskTop = 1.0;
  const deskM = cel417('#8a9099', '#262a31', '#5a6068', .4, tkPlate('#7b818b', 504, { chips: 50 }));
  const dk = add(M(new THREE.BoxGeometry(3.2, .9, .98).translate(0, 0, .49), deskM, .01), desk); dk.position.set(0, 0, 0);
  const dtop = add(M(new THREE.BoxGeometry(3.4, 1.1, .06), dark, .008), desk); dtop.position.set(0, .05, 1.0);
  const kick = add(M(new THREE.BoxGeometry(3.2, .1, .5), red, .004), desk); kick.position.set(0, -.46, .5);
  // screen (faces the guard, +Y side behind the desk; its back shows to the gate)
  const sc = document.createElement('canvas'); sc.width = 768; sc.height = 432; const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = THREE.RepeatWrapping; st.repeat.x = -1; st.offset.x = 1;   // the plane is seen from its mirrored side
  const mon = add(M(new THREE.BoxGeometry(.9, .06, .56), dark, .006), desk); mon.position.set(-.5, .05, 1.42); mon.rotation.z = .25;   // the screen faces the guard (+Y)
  S.screenMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(.84, .5), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })), mon); S.screenMesh.position.set(0, .035, 0); S.screenMesh.rotation.set(-Math.PI / 2, 0, 0); S.screenMesh.layers.enable(2);
  const mpost = add(M(new THREE.CylinderGeometry(.03, .03, .36, 8).rotateX(Math.PI / 2), dark, .004), desk); mpost.position.set(-.5, .05, 1.14);
  S.monitor = mon;
  S.screen = (lines, cursor = 0) => { const c = sc.getContext('2d'); c.fillStyle = '#0a1820'; c.fillRect(0, 0, 768, 432); c.fillStyle = '#123040'; c.fillRect(0, 0, 768, 54);
    c.font = '700 30px "DejaVu Sans Mono", monospace'; c.fillStyle = '#9fe0ff'; c.fillText('TARTARUS · INTAKE 01', 20, 38);
    c.font = '700 40px "DejaVu Sans Mono", monospace'; (lines || []).forEach((L, i) => { c.fillStyle = L.col || '#d8f4ff'; c.fillText(L.t, 26, 120 + i * 62); });
    if (cursor) { c.fillStyle = '#d8f4ff'; c.fillRect(26 + (lines && lines.length ? c.measureText(lines[lines.length - 1].t).width + 6 : 0), 90 + Math.max(0, (lines || []).length - 1) * 62, 22, 38); }
    st.needsUpdate = true; };
  S.screen([{ t: 'INMATE 417' }, { t: 'SPECIES: _' }]);
  const kb = add(M(new THREE.BoxGeometry(.5, .2, .03), dark, .004), desk); kb.position.set(-.45, .3, 1.045); kb.rotation.z = .25; S.keyboard = kb;
  const mug = add(M(new THREE.CylinderGeometry(.05, .045, .12, 14).rotateX(Math.PI / 2), cel417('#c9c2b4', '#5a5348', null, .3), .004), desk); mug.position.set(.55, .25, 1.09);
  const stamp = add(M(new THREE.CylinderGeometry(.04, .05, .12, 10).rotateX(Math.PI / 2), red, .004), desk); stamp.position.set(.85, .1, 1.09);
  const papers = add(new THREE.Mesh(new THREE.BoxGeometry(.32, .42, .02), cel417('#eceae4', '#8e8c86', null, 0)), desk); papers.position.set(.2, .2, 1.04); papers.rotation.z = .2;
  S.helmetSpot = desk.localToWorld(V3(-1.15, .25, 1.03 + .2));
  // laser plate machine on the desk wing (-X end): a hood with a red emitter over a steel file plate
  const lm = new THREE.Group(); add(lm, desk); lm.position.set(1.25, -.1, 1.03); S.laserBox = lm;
  const hood = add(M(new THREE.BoxGeometry(.5, .4, .2).translate(0, 0, .42), dark, .006), lm); const arm = add(M(new THREE.BoxGeometry(.08, .08, .32).translate(0, 0, .16), steel, .004), lm); arm.position.set(-.21, 0, 0);
  const pc = document.createElement('canvas'); pc.width = 512; pc.height = 192; const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  S.plateMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(.36, .135), cel417('#ffffff', '#7d8290', null, .5, pt)), lm); S.plateMesh.position.set(0, 0, .012);
  const plateBack = add(M(new THREE.BoxGeometry(.38, .15, .015), steel, .003), lm); plateBack.position.z = .002;
  S.emitter = add(new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), flatM('#ff3020', 2.5)), lm); S.emitter.position.set(0, 0, .31); S.emitter.layers.enable(2);
  S.beam = add(new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, 1, 6).rotateX(Math.PI / 2).translate(0, 0, .5), new THREE.MeshBasicMaterial({ color: hex('#ff3a2a').multiplyScalar(3), toneMapped: false })), lm); S.beam.layers.enable(2); S.beam.visible = false;
  S.laserLight = add(new THREE.PointLight(hex('#ff3020'), 0, 1.2, 2), lm); S.laserLight.position.set(0, -.05, .06);
  // plate: u 0..0.5 the name burns off letter by letter (to smoke), 0.5..1 "417" is engraved; returns the burn point (plate-local x) for the beam and smoke
  S.plate = (u, name = 'KIRITO') => { const c = pc.getContext('2d'); c.fillStyle = '#b9bec6'; c.fillRect(0, 0, 512, 192); const r = rng(9); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(255,255,255,${r() * .2})`; c.fillRect(r() * 512, r() * 192, 20 + r() * 60, 1); }
    c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 4; c.strokeRect(6, 6, 500, 180); c.font = '900 96px "DejaVu Sans Mono", monospace'; c.textBaseline = 'middle';
    const n = name.length, x0 = 256 - n * 29; let bx = 0;
    if (u < .5) { const gone = Math.floor(u / .5 * (n + .001)); for (let i = 0; i < n; i++) { if (i < gone) { c.fillStyle = 'rgba(40,20,10,.55)'; c.fillRect(x0 + i * 58 + 6, 70, 44, 54); continue; } c.fillStyle = '#1b1d22'; c.fillText(name[i], x0 + i * 58, 100); }
      bx = (x0 + Math.min(gone, n - 1) * 58 + 29) / 512; }
    else { c.fillStyle = 'rgba(40,20,10,.35)'; c.fillRect(x0, 70, n * 58, 54); const k = (u - .5) / .5, s = '417', shown = Math.floor(k * 3.999);
      c.font = '900 120px "DejaVu Sans Mono", monospace'; for (let i = 0; i < 3; i++) { if (i > shown) break; c.fillStyle = i === shown ? '#ff5a30' : '#15171b'; c.fillText(s[i], 160 + i * 72, 100); } bx = (160 + Math.min(shown, 2) * 72 + 36) / 512; }
    pt.needsUpdate = true; return bx - .5; };
  S.plate(0);
  // ---------------------------------------------------------------- the Warden's balcony (azimuth +90, floor 3)
  const bal = new THREE.Group(); add(bal); bal.position.set(0, RAD - 2.6, 3 * PITCH); S.balcony = bal;
  const bfl = add(M(new THREE.BoxGeometry(6, 3.2, .35).translate(0, -.4, -.175), steel, .02), bal);
  const bund = add(new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, .1).translate(0, -.4, -.4), dark), bal);
  const brT = texCanvas(1024, 256, (c, w, h) => { c.fillStyle = '#6d737c'; c.fillRect(0, 0, w, h); const r = rng(505); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${r() * .12})`; c.fillRect(r() * w, r() * h, 10 + r() * 50, 1); }
    c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 5; for (let x = 0; x < w; x += 128) c.strokeRect(x + 3, 3, 122, h - 6);
    c.save(); c.globalAlpha = .9; helixLogo(c, w - 90, h / 2, 64, '#1a1c20'); c.restore(); c.fillStyle = 'rgba(255,255,255,.25)'; c.save(); c.translate(1.5, 1.5); helixLogo(c, w - 90, h / 2, 64, 'rgba(255,255,255,.3)'); c.restore(); });   // the Helix logo stamped in the corner (anchor 3)
  const bwall = add(M(new THREE.BoxGeometry(6, .12, 1.1).translate(0, 0, .55), cel417('#ffffff', '#3a3f48', null, .4, brT), .01), bal); bwall.position.set(0, -1.95, 0);
  for (const sx of [-3, 3]) { const sw = add(M(new THREE.BoxGeometry(.12, 3.2, 1.1).translate(0, -.4, .55), steel, .01), bal); sw.position.x = sx; }
  const bcap = add(M(new THREE.BoxGeometry(6.2, .22, .1), rail, .006), bal); bcap.position.set(0, -1.95, 1.12);
  const mast = add(M(new THREE.BoxGeometry(.5, .5, 3 * PITCH).translate(0, 0, -3 * PITCH / 2), dark, .02), bal); mast.position.set(2.5, .6, -.4);
  const piston = add(M(new THREE.CylinderGeometry(.12, .12, 5, 10).rotateX(Math.PI / 2).translate(0, 0, -2.5), cel417('#dfe4ea', '#4a5260', '#9aa3ae', 1), .01), bal); piston.position.set(-2.5, .6, -.4);
  S.balLight = add(new THREE.PointLight(hex('#ff2a2a'), 0, 6, 2), bal); S.balLight.position.set(0, -1.5, 2.2);
  // ---------------------------------------------------------------- lights: cold top key (the skylight), cool hemi, red accents, haze
  S.hemi = add(new THREE.HemisphereLight(0xdfe8ff, 0x3a3f4e, .7));
  S.key = add(new THREE.DirectionalLight(0xf2f6ff, 1.8)); S.key.position.set(-3, 4, 40); S.key.target.position.set(0, -4, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 80 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0006;
  const sky = add(new THREE.Mesh(new THREE.CircleGeometry(RAD - 1, 64), new THREE.MeshBasicMaterial({ color: hex('#eef4ff').multiplyScalar(1.4), toneMapped: false }))); sky.position.z = NF * PITCH + 2; sky.rotation.x = Math.PI; sky.layers.enable(2);
  S.red = add(new THREE.PointLight(hex('#ff2a1a'), 0, 30, 1.4)); S.red.position.set(0, 0, 12);
  S.light = (t, o = {}) => {
    scene.background = hex('#c9d2e4'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#c9d2e4'), .02); scene.fog.color.set(o.fog || '#b7c0d2'); scene.fog.density = o.fogD ?? .016;
    S.red.intensity = o.red ?? 0; S.balLight.intensity = o.bal ?? 0; S.laserLight.intensity = o.laser ?? 0;
    tkLook(o.base || '#f3f6ff', o.shade || [.5, .54, .68], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  S.RAD = RAD; S.PITCH = PITCH;
  return S;
}
