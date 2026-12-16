// gravity_chamber (tartarus, BIBLE §4; c05_s008-s070). Kael's round abandoned training room; later Nox's upgrade (c05_s057+). Built only when called.
// Clutter list: scorched floor plates laid in rings (radial seams, bolts, black blast burns, scuffs, grit, a faded hazard ring near the wall, a worn
// centre disc), riveted curved wall panels with rust streaks and soot climbing from the floor, steel ribs every 30 deg running up the wall and across
// the ceiling edge, a flat plated ceiling (real plates and seams: the gravity flip fight, c05_s057) with dead cage lamps and a round hatch; the doorway
// at -Y (heavy jambs with hazard paint, the door slab slid open into the wall, a short corridor with its own lamp behind); the control panel at +X (one
// round analogue dial with red needle, stencilled G and 1G..20G, a small text screen, a speaker grille, the big lever, warning stickers, conduit);
// Kael's crate and the bread-wrapper pile; a flashlight on a small crate (early years: one beam in dust); 3 work lamps on tripod stands (later years)
// with cables snaking to a wall socket; an old rack with scrap "dumbbells" (bars + mismatched discs), loose weights, a bucket, a rag; grit and dust motes.
// Nox's upgrade (hidden until S.upgrade(true)): a junction box with blinking lights, extra cables over the floor and up the wall, four field coils bolted
// to ribs, painted direction arrows. Live: dust drifting in the beams, the red warning lamp pulsing (red10), junction lights blinking, corridor lamp hum.
// Plan in metres (Z up): floor z 0, centre at origin, wall radius 5, flat ceiling z 4.2. Floor within r 3.6 stays clear (fights).
//   Doorway at -Y: centre (0, -5), opening 1.8 m x 2.5 m, corridor y -5..-9. Panel on the +X wall: dial centre (4.55, 0.9, 1.45) facing -X, screen above
//   (z 1.88), lever pivot (4.5, 0.42, 1.08) (below-right of the dial seen from the room), speaker grille left of the dial. Kael's crate (2.9, -2.9),
//   wrapper pile beside it at (3.45, -2.4). Work lamps at (-4.1, 2.2), (-1.2, 4.4), (4.1, 2.5) aiming at the centre. Flashlight crate (-3.5, -2.9).
//   Weight rack along the wall at (-4.4, -1.0).
// API: const GC = gravityChamber(); GC.light(t, o) o.preset 'beam' | 'lamps' | 'red10' | 'door' (+ o.fog, o.base, o.shade, o.lamps override);
//   GC.dial(g) 1..20; GC.screen(text, color = '#9fe8a0', blink = 0) (blink 0..1 = how far the text is off this frame, '' = dark);
//   GC.lever(u) 0 up .. 1 down; GC.leverGrip(u) -> world V3; GC.dust(u) 1 dusty .. 0 clean; GC.wrappers(n) 0..40; GC.crate (group, movable);
//   GC.wrapG (wrapper pile group); GC.crack(i, x, y, size, u, glow = 0) floor slots 0..3 (u > 1: plates sink up to 3 cm); GC.crackHide();
//   GC.ceilCrack(i, x, y, size, u, glow = 0) slots 0..1; GC.upgrade(on); GC.lampsOn(n) 0..3 (overrides the preset's lamp count until the next light()
//   call that passes o.lamps); GC.panelPos, GC.panelN, GC.ceilZ = 4.2, GC.R = 5, GC.doorway, GC.root.

function gravityChamber() {
  const root = new THREE.Group(); scene.add(root);
  const S = { root, R: 5, ceilZ: 4.2, doorway: V3(0, -5, 0) };
  const RR = 5, CZ = 4.2, DW = .9, DH = 2.5, DELTA = Math.asin(DW / RR);
  const add = (m, p = root) => { p.add(m); return m; };
  const mono = '"DejaVu Sans Mono", monospace';
  const flip = g2 => { const ix = g2.index.array; for (let i = 0; i < ix.length; i += 3) { const t2 = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t2; } const n = g2.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] = -n[i]; return g2; };
  const pl = (w, h, mat, c, n, up = V3(0, 0, 1), p = root) => { const m = plane(w, h, mat, c, n, up); p.add(m); return m; };
  const decalM = (map, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o));
  // soft additive light cone with fresnel edges (scenes/metro.js recipe): a lamp beam in dust
  const beam = (top, bottom, r0, r1, col, op) => {
    const L2 = top.distanceTo(bottom), mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
      uniforms: { col: { value: hex(col) }, op: { value: op } },
      vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); vY = uv.y; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 vN, vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(col * op * f * (.25 + .75 * vY), 1.); }' });
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, L2, 36, 1, true), mat);
    m.position.copy(top.clone().add(bottom).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), top.clone().sub(bottom).normalize());
    add(m); m.layers.enable(2); return m;
  };

  // ---------------------------------------------------------------- materials
  const steel = cel417('#8b8f95', '#2a2d32', '#585c62', .4), dark = cel417('#3d4046', '#0d0e11', '#23252a', .3), rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .2);
  const hazT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); }
    const r = rng(41); for (let i = 0; i < 220; i++) { c.fillStyle = `rgba(40,36,30,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 4); } });
  hazT.wrapS = hazT.wrapT = THREE.RepeatWrapping;
  const hazM = cel417('#ffffff', '#5a4a26', null, 0, hazT);

  // ---------------------------------------------------------------- floor: scorched ring plates (polar painting, planar UV of the ring geometry)
  const floorT = texCanvas(2048, 2048, (c, w, h) => {
    const r = rng(9101), C = w / 2, k = C / RR;
    c.fillStyle = '#9a958c'; c.fillRect(0, 0, w, h);
    const rings = [0, .95, 2.05, 3.2, 4.35, 5.05], segs = [1, 7, 13, 19, 25];
    for (let i = 0; i < 5; i++) { const n = segs[i], a0 = r() * 6;
      for (let j = 0; j < n; j++) { const a = a0 + j / n * Math.PI * 2, b = a0 + (j + 1) / n * Math.PI * 2, v = 138 + r() * 30 - i * 4;
        c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.beginPath(); c.arc(C, C, rings[i + 1] * k, a, b); c.arc(C, C, rings[i] * k, b, a, true); c.closePath(); c.fill();
        // brushed streaks along the plate
        c.save(); c.clip(); for (let q = 0; q < 70; q++) { const rr = (rings[i] + r() * (rings[i + 1] - rings[i])) * k, aa = a + r() * (b - a); c.strokeStyle = `rgba(255,255,255,${r() * .06})`; c.lineWidth = 1 + r() * 2; c.beginPath(); c.arc(C, C, rr, aa, aa + .05 + r() * .2); c.stroke(); }
        for (let q = 0; q < 40; q++) { const rr = (rings[i] + r() * (rings[i + 1] - rings[i])) * k, aa = a + r() * (b - a); c.fillStyle = `rgba(30,22,16,${r() * .12})`; c.beginPath(); c.arc(C + Math.cos(aa) * rr, C + Math.sin(aa) * rr, 3 + r() * 14, 0, 7); c.fill(); }
        c.restore();
        // radial seam + bolts
        if (n > 1) { c.strokeStyle = 'rgba(14,12,10,.85)'; c.lineWidth = 5; c.beginPath(); c.moveTo(C + Math.cos(a) * rings[i] * k, C + Math.sin(a) * rings[i] * k); c.lineTo(C + Math.cos(a) * rings[i + 1] * k, C + Math.sin(a) * rings[i + 1] * k); c.stroke();
          c.strokeStyle = 'rgba(255,250,240,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(C + Math.cos(a + .006) * rings[i] * k, C + Math.sin(a + .006) * rings[i] * k); c.lineTo(C + Math.cos(a + .006) * rings[i + 1] * k, C + Math.sin(a + .006) * rings[i + 1] * k); c.stroke(); }
        for (let q = 0; q < 4; q++) { const rr = (rings[i] + (q + .5) / 4 * (rings[i + 1] - rings[i])) * k; for (const aa of [a + .02, b - .02]) { const x = C + Math.cos(aa) * rr, y = C + Math.sin(aa) * rr; c.fillStyle = 'rgba(10,9,8,.7)'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(x - 1.5, y - 1.5, 2.4, 0, 7); c.fill(); } } } }
    // ring seams
    for (const rr of rings.slice(1, 5)) { c.strokeStyle = 'rgba(14,12,10,.9)'; c.lineWidth = 7; c.beginPath(); c.arc(C, C, rr * k, 0, 7); c.stroke(); c.strokeStyle = 'rgba(255,250,240,.16)'; c.lineWidth = 2; c.beginPath(); c.arc(C, C, rr * k + 4, 0, 7); c.stroke(); }
    // faded hazard ring near the wall (r 4.45..4.7)
    for (let a = 0; a < Math.PI * 2; a += .05) { c.fillStyle = (Math.floor(a / .05) % 2) ? 'rgba(200,150,30,.55)' : 'rgba(20,20,22,.55)'; c.beginPath(); c.arc(C, C, 4.7 * k, a, a + .05); c.arc(C, C, 4.45 * k, a + .05, a, true); c.closePath(); c.fill(); }
    // the worn centre disc: a faded painted target ring and a big worn "G"
    c.strokeStyle = 'rgba(235,228,210,.35)'; c.lineWidth = 16; c.beginPath(); c.arc(C, C, .72 * k, 0, 7); c.stroke();
    c.fillStyle = 'rgba(235,228,210,.22)'; c.font = `900 ${.9 * k}px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('G', C, C + 8);
    // scorch: black blast burns with brown halos, radial blast streaks
    for (let i = 0; i < 34; i++) { const a = r() * 7, rr = (.3 + r() * 4.4) * k, x = C + Math.cos(a) * rr, y = C + Math.sin(a) * rr, s = (.25 + r() * .9) * k;
      const g2 = c.createRadialGradient(x, y, 0, x, y, s); g2.addColorStop(0, `rgba(8,6,5,${.55 + r() * .35})`); g2.addColorStop(.45, `rgba(30,18,10,${.35 + r() * .2})`); g2.addColorStop(.8, 'rgba(90,50,20,.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - s, y - s, 2 * s, 2 * s);
      for (let q = 0; q < 10; q++) { const b = r() * 7, L2 = s * (.6 + r() * .9); c.strokeStyle = `rgba(10,7,5,${r() * .35})`; c.lineWidth = 2 + r() * 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(b) * L2, y + Math.sin(b) * L2); c.stroke(); } }
    // scuffs (arcs from shuffling feet), gouges, grit
    for (let i = 0; i < 160; i++) { const a = r() * 7, rr = r() * 4.3 * k; c.strokeStyle = `rgba(255,255,255,${.06 + r() * .14})`; c.lineWidth = 1 + r() * 2.5; c.beginPath(); c.arc(C + Math.cos(a) * rr, C + Math.sin(a) * rr, 20 + r() * 80, r() * 7, r() * 7 + .4 + r()); c.stroke(); }
    for (let i = 0; i < 40; i++) { const x = C + (r() - .5) * 8 * k, y = C + (r() - .5) * 8 * k; c.strokeStyle = 'rgba(15,12,10,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 90, y + (r() - .5) * 90); c.stroke(); }
    for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${r() < .5 ? '20,16,12' : '230,222,206'},${r() * .25})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    // dust drifts piled against the wall
    const gd = c.createRadialGradient(C, C, 4.2 * k, C, C, 5 * k); gd.addColorStop(0, 'rgba(120,110,96,0)'); gd.addColorStop(1, 'rgba(120,110,96,.55)'); c.fillStyle = gd; c.fillRect(0, 0, w, h);
  });
  const floorM = cel417('#a9a49a', '#2e2c29', '#5e5a53', 0, floorT);
  const floorG = new THREE.RingGeometry(.02, RR, 128, 48);
  S.floor = add(new THREE.Mesh(floorG, floorM)); S.floor.receiveShadow = true;
  const fP = floorG.attributes.position, fBase = Float32Array.from(fP.array);
  // a cheap dark skirt below the floor edge (no light leaks between wall and floor)
  const under = add(new THREE.Mesh(new THREE.CircleGeometry(RR + .3, 48), flatM('#050506'))); under.position.z = -.06;

  // ---------------------------------------------------------------- wall: riveted curved panels, soot from the floor, rust streaks
  const wallT = texCanvas(1024, 1024, (c, w, h) => {
    const r = rng(9102); c.fillStyle = '#a39d92'; c.fillRect(0, 0, w, h);
    const rows = [0, .3, .62, 1];   // v from the top of the texture (z 4.2 .. 0)
    for (let ci = 0; ci < 2; ci++) for (let ri = 0; ri < 3; ri++) { const x0 = ci * w / 2, y0 = rows[ri] * h, x1 = x0 + w / 2, y1 = rows[ri + 1] * h, v = 150 + r() * 26;
      c.fillStyle = `rgb(${v},${v - 5},${v - 12})`; c.fillRect(x0 + 3, y0 + 3, x1 - x0 - 6, y1 - y0 - 6);
      for (let q = 0; q < 160; q++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 20 + r() * 60, 1); }
      c.strokeStyle = 'rgba(12,10,8,.9)'; c.lineWidth = 6; c.strokeRect(x0 + 3, y0 + 3, x1 - x0 - 6, y1 - y0 - 6);
      c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 + 8, y0 + 8); c.lineTo(x1 - 8, y0 + 8); c.stroke();
      for (let q = 0; q <= 8; q++) for (const yy of [y0 + 16, y1 - 16]) { const xx = x0 + 16 + q / 8 * (x1 - x0 - 32); c.fillStyle = 'rgba(10,9,8,.65)'; c.beginPath(); c.arc(xx, yy, 5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.32)'; c.beginPath(); c.arc(xx - 1.5, yy - 1.5, 2, 0, 7); c.fill(); }
      for (let q = 0; q < 50; q++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); c.fillStyle = `rgba(255,255,255,${.4 + r() * .4})`; c.beginPath(); for (let e = 0; e < 6; e++) { const a = e / 6 * 7, rr = 2 + r() * 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); } }
    // rust streaks running down from the rivet rows
    for (let i = 0; i < 26; i++) { const x = r() * w, y = (r() < .5 ? rows[1] : rows[2]) * h + 14, L2 = 60 + r() * 260, gg = c.createLinearGradient(0, y, 0, y + L2); gg.addColorStop(0, `rgba(120,60,25,${.35 + r() * .3})`); gg.addColorStop(1, 'rgba(120,60,25,0)'); c.fillStyle = gg; c.fillRect(x, y, 3 + r() * 9, L2); }
    // soot climbing from the floor (training burns), uneven tongues
    c.filter = 'blur(14px)'; for (let i = 0; i < 9; i++) { const x = r() * w, s = 90 + r() * 200, top = h - (120 + r() * 380), gg = c.createLinearGradient(0, h, 0, top); gg.addColorStop(0, 'rgba(10,8,6,.5)'); gg.addColorStop(.5, 'rgba(20,14,10,.2)'); gg.addColorStop(1, 'rgba(20,14,10,0)'); c.fillStyle = gg;
      c.beginPath(); c.moveTo(x - s, h); c.quadraticCurveTo(x - s * .4, top + (h - top) * .4, x, top); c.quadraticCurveTo(x + s * .4, top + (h - top) * .4, x + s, h); c.fill(); } c.filter = 'none';
    const gb = c.createLinearGradient(0, h * .86, 0, h); gb.addColorStop(0, 'rgba(18,14,10,0)'); gb.addColorStop(1, 'rgba(18,14,10,.6)'); c.fillStyle = gb; c.fillRect(0, 0, w, h);
    // old stencil numbers on some panels
    c.fillStyle = 'rgba(235,230,215,.5)'; c.font = `900 70px ${mono}`; c.fillText('G-04', 60, h * .42); c.font = `700 34px ${mono}`; c.fillText('GRAV TEST', w / 2 + 40, h * .4); c.fillText('KEEP CLEAR', w / 2 + 40, h * .45);
  });
  wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(-11, 1);   /* negative: the inward-facing wall reads unmirrored */
  const wallM = cel417('#aaa499', '#2d2b28', '#5d5951', 0, wallT);
  const wallG = flip(new THREE.CylinderGeometry(RR, RR, CZ, 120, 1, true, DELTA, Math.PI * 2 - 2 * DELTA).rotateX(Math.PI / 2).translate(0, 0, CZ / 2));
  S.wall = add(new THREE.Mesh(wallG, wallM)); S.wall.receiveShadow = true;
  const lintG = flip(new THREE.CylinderGeometry(RR, RR, CZ - DH, 8, 1, true, -DELTA, 2 * DELTA).rotateX(Math.PI / 2).translate(0, 0, DH + (CZ - DH) / 2));
  add(new THREE.Mesh(lintG, wallM));
  const wallOut = add(new THREE.Mesh(new THREE.CylinderGeometry(RR + .35, RR + .35, CZ + .4, 48, 1, true).rotateX(Math.PI / 2).translate(0, 0, CZ / 2), flatM('#030304')));
  wallOut.material.side = THREE.BackSide;
  // the soot skirting band: a dark kick plate at the foot of the wall
  const kickG = flip(new THREE.CylinderGeometry(RR - .03, RR - .03, .22, 120, 1, true, DELTA + .03, Math.PI * 2 - 2 * DELTA - .06).rotateX(Math.PI / 2).translate(0, 0, .11));
  add(new THREE.Mesh(kickG, cel417('#5a5650', '#151412', null, 0)));

  // ---------------------------------------------------------------- ceiling: flat plates (fight surface in s057), cove ribs, dead cage lamps, hatch
  const ceilT = texCanvas(2048, 2048, (c, w, h) => {
    const r = rng(9103), C = w / 2, k = C / RR; c.fillStyle = '#7f7b74'; c.fillRect(0, 0, w, h);
    // a square-ish grid of plates clipped to the disc, seams + bolts
    const s = 1.25 * k;
    for (let x = -4; x < 4; x++) for (let y = -4; y < 4; y++) { const v = 112 + r() * 26; c.fillStyle = `rgb(${v},${v - 3},${v - 8})`; c.fillRect(C + x * s + 3, C + y * s + 3, s - 6, s - 6);
      for (let q = 0; q < 30; q++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(C + x * s + r() * s, C + y * s + r() * s, 15 + r() * 40, 1); }
      c.strokeStyle = 'rgba(10,9,8,.85)'; c.lineWidth = 6; c.strokeRect(C + x * s + 3, C + y * s + 3, s - 6, s - 6);
      for (const [bx, by] of [[.06, .06], [.94, .06], [.06, .94], [.94, .94], [.5, .06], [.5, .94], [.06, .5], [.94, .5]]) { c.fillStyle = 'rgba(8,7,6,.7)'; c.beginPath(); c.arc(C + (x + bx) * s, C + (y + by) * s, 6, 0, 7); c.fill(); } }
    // soot plumes from below, water stains, a central hatch ring
    for (let i = 0; i < 20; i++) { const x = C + (r() - .5) * 8 * k, y = C + (r() - .5) * 8 * k, rr = (.3 + r() * .9) * k, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(12,10,8,${.3 + r() * .35})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    for (let i = 0; i < 10; i++) { const x = C + (r() - .5) * 7 * k, y = C + (r() - .5) * 7 * k; c.strokeStyle = 'rgba(110,70,40,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 30 + r() * 70, 0, 7); c.stroke(); }
    c.strokeStyle = 'rgba(10,9,8,.9)'; c.lineWidth = 10; c.beginPath(); c.arc(C, C, .55 * k, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(C, C, .45 * k, 0, 7); c.stroke();
    for (let a = 0; a < 7; a += Math.PI / 6) { c.fillStyle = 'rgba(10,9,8,.8)'; c.beginPath(); c.arc(C + Math.cos(a) * .5 * k, C + Math.sin(a) * .5 * k, 7, 0, 7); c.fill(); }
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '10,8,6' : '220,214,200'},${r() * .2})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  });
  const ceilM = cel417('#9c978e', '#262421', '#4f4b45', 0, ceilT);
  S.ceil = add(new THREE.Mesh(new THREE.CircleGeometry(RR, 96).rotateX(Math.PI), ceilM)); S.ceil.position.z = CZ;
  const ribM = cel417('#6f7378', '#1b1d20', '#404348', .3);
  const ribs = [];
  for (let k = 0; k < 12; k++) { const a = (15 + k * 30) / 180 * Math.PI, x = RR * Math.sin(a), y = -RR * Math.cos(a), yaw = Math.atan2(y, x);
    const rib = add(M(new THREE.BoxGeometry(.24, .16, CZ - .05).translate(-.12, 0, (CZ - .05) / 2), ribM, .006)); rib.position.set(x, y, 0); rib.rotation.z = yaw;
    const top = add(M(new THREE.BoxGeometry(1.5, .16, .2).translate(-.75, 0, 0), ribM, .006)); top.position.set(x, y, CZ - .1); top.rotation.z = yaw;
    const foot = add(M(new THREE.BoxGeometry(.34, .26, .1).translate(-.12, 0, .05), dark, .004)); foot.position.set(x, y, 0); foot.rotation.z = yaw;
    ribs.push({ a, x, y, yaw }); }
  const ringBeam = add(M(new THREE.TorusGeometry(RR - 1.55, .07, 6, 96), ribM, .005)); ringBeam.position.z = CZ - .1;
  // dead cage lamps on the ceiling (flush, they barely protrude: the ceiling stays walkable)
  const cageG = new THREE.CylinderGeometry(.16, .18, .08, 12).rotateX(Math.PI / 2), cageM = cel417('#4a4d52', '#101113', null, .3), deadBulb = cel417('#6a6a60', '#1c1c18', null, 0);
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + .3, m = add(M(cageG, cageM, .004)); m.position.set(Math.cos(a) * 2.6, Math.sin(a) * 2.6, CZ - .04);
    const b = add(new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), deadBulb)); b.position.set(Math.cos(a) * 2.6, Math.sin(a) * 2.6, CZ - .07); }

  // ---------------------------------------------------------------- doorway at -Y: jambs, hazard paint, the slab slid open, a short corridor
  const jambM = cel417('#7d8288', '#1e2023', '#4a4e54', .3);
  for (const sx of [-1, 1]) { const j = add(M(new THREE.BoxGeometry(.28, .6, DH + .1).translate(0, 0, (DH + .1) / 2), jambM, .008)); j.position.set(sx * (DW + .14), -RR + .05, 0);
    pl(.12, DH - .1, hazM, V3(sx * (DW + .14), -RR + .356, (DH - .1) / 2 + .05), V3(0, 1, 0)); }
  const lintel = add(M(new THREE.BoxGeometry(2 * DW + .56, .6, .34).translate(0, 0, .17), jambM, .008)); lintel.position.set(0, -RR + .05, DH);
  const lintHaz = pl(2 * DW + .5, .14, hazM, V3(0, -RR + .356, DH + .17), V3(0, 1, 0));
  const doorT = tkPlate('#6f747a', 9104, { chips: 160, rivets: [[.05, .05], [.95, .05], [.05, .95], [.95, .95], [.5, .05], [.5, .95]] });
  S.door = add(M(new THREE.BoxGeometry(2.0, .22, DH + .2).translate(-1.0, 0, (DH + .2) / 2), cel417('#7b8087', '#1d1f22', '#474b51', .3, doorT), .01)); S.door.position.set(-DW + .16, -RR - .2, 0);
  const doorHaz = pl(.14, DH, hazM, V3(-DW + .17, -RR - .2, DH / 2 + .05), V3(1, 0, 0));
  // corridor: floor, walls, ceiling, end wall (inward faces), one lamp
  const corT = tkPlate('#6a6f76', 9105, { chips: 90, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }); corT.wrapS = corT.wrapT = THREE.RepeatWrapping; corT.repeat.set(3, 1);
  const corM = cel417('#8a8e93', '#25272b', '#55585d', 0, corT);
  const corr = add(new THREE.Mesh(flip(new THREE.BoxGeometry(2.2, 4.4, DH + .3)), corM)); corr.position.set(0, -RR - 2.6, (DH + .3) / 2 - .01);
  S.corrLamp = add(new THREE.Mesh(new THREE.BoxGeometry(.9, .12, .06), flatM('#fff0d0', 1.6))); S.corrLamp.position.set(0, -RR - 2.2, DH + .24); S.corrLamp.layers.enable(2);
  S.corrL = add(new THREE.PointLight(hex('#ffd9a0'), 0, 7, 1.5)); S.corrL.position.set(0, -RR - 2.0, DH - .1);
  S.doorSpot = add(new THREE.SpotLight(hex('#ffcf90'), 0, 16, .62, .55, 1.3)); S.doorSpot.position.set(0, -RR - 2.4, 2.0); S.doorSpot.target.position.set(0, 0, 0); add(S.doorSpot.target);
  S.doorSpot.shadow.mapSize.set(1024, 1024); S.doorSpot.shadow.bias = -.0008;
  const spillT = texCanvas(256, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, 'rgba(255,214,150,.75)'); gg.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = gg;
    c.beginPath(); c.moveTo(w * .3, 0); c.lineTo(w * .7, 0); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill(); });
  S.spill = add(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5), decalM(spillT, { blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }))); S.spill.position.set(0, -RR + 2.45, .006); S.spill.rotation.z = Math.PI; S.spill.layers.enable(2);
  S.doorBeam = beam(V3(0, -RR - .3, 2.0), V3(0, -RR + 3.2, .1), .7, 1.6, '#ffcf90', 0);

  // ---------------------------------------------------------------- the control panel at +X (panel-local: X = viewer's right, Y = up, Z = toward the room)
  S.panelPos = V3(4.55, .9, 1.45); S.panelN = V3(-1, 0, 0);
  const PG = new THREE.Group(); add(PG); PG.position.copy(S.panelPos); PG.up.set(0, 0, 1); PG.lookAt(S.panelPos.clone().add(S.panelN)); S.panelGroup = PG;
  const panT = tkPlate('#5d6268', 9106, { chips: 120, rivets: [[.04, .03], [.96, .03], [.04, .97], [.96, .97]] });
  const housing = add(M(new THREE.BoxGeometry(1.3, 1.75, .5).translate(0, 0, -.27), cel417('#6c7178', '#1a1c1f', '#3f4349', .3, panT), .008), PG); housing.position.set(.1, -.05, 0);
  const bezel = add(M(new THREE.TorusGeometry(.215, .03, 8, 40), cel417('#2c2e33', '#08090a', null, .5), .004), PG); bezel.position.z = .02;
  const dialT = texCanvas(512, 512, (c, w, h) => {
    const r = rng(9107), C = w / 2; c.fillStyle = '#ddd5bd'; c.beginPath(); c.arc(C, C, C, 0, 7); c.fill();
    const g2 = c.createRadialGradient(C, C, C * .2, C, C, C); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(60,45,25,.35)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    const ang = f => .75 * Math.PI + f * 1.5 * Math.PI;
    c.strokeStyle = 'rgba(190,30,25,.85)'; c.lineWidth = 26; c.beginPath(); c.arc(C, C, C * .8, ang(14 / 19), ang(1)); c.stroke();
    for (let g = 1; g <= 20; g++) { const a = ang((g - 1) / 19), big = g === 1 || g % 5 === 0; c.strokeStyle = '#141414'; c.lineWidth = big ? 9 : 4;
      c.beginPath(); c.moveTo(C + Math.cos(a) * C * (big ? .66 : .73), C + Math.sin(a) * C * (big ? .66 : .73)); c.lineTo(C + Math.cos(a) * C * .88, C + Math.sin(a) * C * .88); c.stroke();
      if (big) { c.fillStyle = '#141414'; c.font = `900 ${g >= 10 ? 44 : 50}px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(g + 'G', C + Math.cos(a) * C * .47, C + Math.sin(a) * C * .47); } }
    c.fillStyle = '#141414'; c.font = `900 110px ${mono}`; c.textAlign = 'center'; c.fillText('G', C, C + 120); c.font = `700 22px ${mono}`; c.fillText('x EARTH', C, C + 178);
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(60,45,25,${r() * .18})`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 1 + r() * 3); }
  });
  const dialFace = add(new THREE.Mesh(new THREE.CircleGeometry(.2, 40), cel417('#ffffff', '#6a6458', null, 0, dialT)), PG); dialFace.position.z = .012;
  S.needle = new THREE.Group(); add(S.needle, PG); S.needle.position.z = .024;
  const needleM = new THREE.MeshBasicMaterial({ color: hex('#d81e18') });
  add(new THREE.Mesh(new THREE.BoxGeometry(.17, .012, .006).translate(.07, 0, 0), needleM), S.needle);
  add(M(new THREE.CylinderGeometry(.022, .022, .014, 14).rotateX(Math.PI / 2), cel417('#1a1a1c', '#050505', null, .4), .002), S.needle);
  S.dial = g => { const f = clamp((g - 1) / 19, 0, 1), a = .75 * Math.PI + f * 1.5 * Math.PI; S.needle.rotation.z = -a; S.g = g; };
  S.dial(1);
  // screen above the dial
  const scC = document.createElement('canvas'); scC.width = 512; scC.height = 200; const scT = new THREE.CanvasTexture(scC); scT.colorSpace = THREE.SRGBColorSpace;
  const scFrame = add(M(new THREE.BoxGeometry(.5, .22, .05).translate(0, 0, -.02), cel417('#2a2c30', '#08090a', null, .4), .004), PG); scFrame.position.set(0, .43, 0);
  S.screenMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(.44, .17), new THREE.MeshBasicMaterial({ map: scT, toneMapped: false })), PG); S.screenMesh.position.set(0, .43, .008); S.screenMesh.layers.enable(2);
  let scKey = null;
  S.screen = (text, color = '#9fe8a0', blink = 0) => {
    const key = text + '|' + color + '|' + Math.round(blink * 8); if (key === scKey) return; scKey = key;
    const c = scC.getContext('2d'); c.fillStyle = '#050806'; c.fillRect(0, 0, 512, 200);
    if (text) { const col = hex(color); c.fillStyle = `rgba(${col.r * 255 * .12},${col.g * 255 * .12},${col.b * 255 * .12},1)`; c.fillRect(0, 0, 512, 200);
      c.globalAlpha = 1 - clamp(blink, 0, 1); c.fillStyle = color; c.shadowColor = color; c.shadowBlur = 14; const lines = String(text).split('\n'), fs = lines.length > 1 ? 58 : Math.min(120, 900 / Math.max(4, lines[0].length));
      c.font = `900 ${fs}px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((L2, i) => c.fillText(L2, 256, 100 + (i - (lines.length - 1) / 2) * fs * 1.05)); c.globalAlpha = 1; c.shadowBlur = 0; }
    for (let y = 0; y < 200; y += 4) { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, y, 512, 2); }
    scT.needsUpdate = true; S.screenMesh.material.color.set(text ? '#ffffff' : '#303030'); };
  S.screen('');
  // speaker grille (left of the dial), labels, warning sticker
  const grT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#2a2c30'; c.fillRect(0, 0, w, h); c.fillStyle = '#060607'; for (let y = 10; y < h; y += 14) for (let x = 10; x < w; x += 14) { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); } });
  const grille = add(M(new THREE.CylinderGeometry(.1, .1, .03, 20).rotateX(Math.PI / 2), cel417('#ffffff', '#3a3a3a', null, 0, grT), .003), PG); grille.position.set(-.4, .4, .01);
  const lblT = texCanvas(512, 96, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; c.font = `900 46px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FIELD CONTROL', w / 2, h / 2 + 2);
    const r = rng(77); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(30,30,30,${r() * .5})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } });
  pl(.5, .09, cel417('#ffffff', '#5a4a26', null, 0, lblT), V3(0, 0, 0), V3(0, 0, 1), V3(0, 1, 0), PG).position.set(0, .66, .004);
  const warnT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0281e'; c.beginPath(); c.moveTo(w / 2, 26); c.lineTo(w - 26, h - 70); c.lineTo(26, h - 70); c.closePath(); c.fill(); c.fillStyle = '#e9e4d6'; c.font = `900 110px ${mono}`; c.textAlign = 'center'; c.fillText('!', w / 2, h - 90);
    c.fillStyle = '#16171a'; c.font = `900 30px ${mono}`; c.fillText('NO FIELD > 12G', w / 2, h - 28); const r = rng(5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 180; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w, r() * h, 2 + r() * 9, 1 + r() * 4); } });
  pl(.17, .17, cel417('#ffffff', '#6a6458', null, 0, warnT), V3(), V3(0, 0, 1), V3(0, 1, 0), PG).position.set(-.4, .06, .004);
  // toggle switches + a pilot light row under the screen
  S.pilots = [];
  for (let i = 0; i < 4; i++) { const sw = add(M(new THREE.BoxGeometry(.03, .06, .03), steel, .002), PG); sw.position.set(-.48 + i * .07, -.3, .02); sw.rotation.x = i % 2 ? .4 : -.4;
    const pi2 = add(new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), flatM(i === 3 ? '#ff4030' : '#60ff70', .5)), PG); pi2.position.set(-.48 + i * .07, -.2, .01); pi2.layers.enable(2); S.pilots.push(pi2); }
  // lever: slot plate, pivot boss, arm, crossbar grip (rotates about panel-local X)
  const slot = add(M(new THREE.BoxGeometry(.1, .7, .03), dark, .003), PG); slot.position.set(.46, -.36, .01);
  const boss = add(M(new THREE.CylinderGeometry(.06, .06, .12, 16).rotateZ(Math.PI / 2), steel, .004), PG); boss.position.set(.46, -.37, .05);
  S.leverArm = new THREE.Group(); add(S.leverArm, PG); S.leverArm.position.set(.46, -.37, .05);
  const LL = .5;
  add(M(new THREE.BoxGeometry(.035, LL, .035).translate(0, LL / 2, 0), cel417('#a8acb2', '#30333a', null, .6), .004), S.leverArm);
  const grip = add(M(new THREE.CylinderGeometry(.03, .03, .16, 12).rotateZ(Math.PI / 2), cel417('#c0281e', '#3c0c09', null, .4), .004), S.leverArm); grip.position.y = LL;
  const leverA = u => .25 + clamp(u, 0, 1) * (Math.PI - .6);
  S.lever = u => { S.leverArm.rotation.x = leverA(u); S.leverU = u; };
  S.leverGrip = u => { PG.updateMatrixWorld(true); const a = leverA(u); return PG.localToWorld(V3(.46, -.37 + Math.cos(a) * LL, .05 + Math.sin(a) * LL)); };
  S.lever(0);
  // conduit from the panel up the wall and down into the floor
  for (const [x0, z0, z1] of [[4.86, 2.2, 4.1], [4.86, 0, .55]]) { const cd = add(M(new THREE.CylinderGeometry(.04, .04, z1 - z0, 8).rotateX(Math.PI / 2), steel, .003)); cd.position.set(x0, .6, (z0 + z1) / 2); }
  // dust over the dial and the screen (wiped by Kael's sleeve: S.dust(u) shrinks it from the viewer's left edge)
  const dustT = texCanvas(512, 512, (c, w, h) => { const r = rng(9108); c.clearRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(168,160,146,${.05 + r() * .1})`); g2.addColorStop(1, 'rgba(168,160,146,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${r() < .7 ? '190,184,170' : '90,84,74'},${r() * .35})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(120,112,100,.35)'; c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.bezierCurveTo(x + 20, y + 30, x - 20, y + 60, x + (r() - .5) * 40, y + 90); c.stroke(); }
    c.globalCompositeOperation = 'destination-out'; for (let x = 0; x < w; x += 6) for (const top of [true, false]) { const d = 8 + r() * 30, gg = c.createLinearGradient(0, top ? 0 : h, 0, top ? d : h - d); gg.addColorStop(0, 'rgba(0,0,0,1)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(x, top ? 0 : h - d, 6, d); }
    for (let y = 0; y < h; y += 6) { const d2 = 8 + r() * 30, g3 = c.createLinearGradient(w, 0, w - d2, 0); g3.addColorStop(0, 'rgba(0,0,0,1)'); g3.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g3; c.fillRect(w - d2, y, d2, 6); }
    for (let y = 0; y < h; y += 6) { const d = 10 + r() * 34; const gg = c.createLinearGradient(0, 0, d, 0); gg.addColorStop(0, 'rgba(0,0,0,1)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, y, d, 6); } });
  const dustM = new THREE.MeshBasicMaterial({ color: hex('#b8ae9c'), map: dustT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6 });
  S.dustMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(.5, 0, 0), dustM), PG); S.dustMesh.position.set(-.3, .18, .05); S.dustMesh.scale.set(.62, .95, 1);
  S.dust = u => { u = clamp(u, 0, 1); S.dustMesh.visible = u > .01; S.dustMesh.position.x = -.3 + .62 * (1 - u); S.dustMesh.scale.x = .62 * Math.max(u, .01); };
  S.dust(0);
  S.panelL = add(new THREE.PointLight(hex('#bfe8ff'), 0, 1.8, 2)); S.panelL.position.set(4.0, .75, 1.65);
  // red warning beacon above the panel (red10)
  S.beacon = add(new THREE.Mesh(new THREE.SphereGeometry(.09, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), flatM('#401010'))); S.beacon.position.set(4.86, .9, 2.55); S.beacon.rotation.x = 0; S.beacon.layers.enable(2);
  const bcage = add(M(new THREE.CylinderGeometry(.1, .11, .06, 14).rotateX(Math.PI / 2), dark, .003)); bcage.position.set(4.86, .9, 2.52);
  S.redL = add(new THREE.PointLight(hex('#ff2a1a'), 0, 9, 1.4)); S.redL.position.set(4.3, .9, 2.5);

  // ---------------------------------------------------------------- Kael's crate + the bread-wrapper pile
  const crateT = texCanvas(512, 512, (c, w, h) => { const r = rng(9109); c.fillStyle = '#7d8a6a'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(0,0,0,${.08 + r() * .08})`; c.fillRect(0, i * h / 6, w, 3); }
    c.strokeStyle = 'rgba(20,22,16,.8)'; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18);
    c.fillStyle = 'rgba(236,232,220,.85)'; c.font = `900 64px ${mono}`; c.textAlign = 'center'; c.fillText('HX-CARGO', w / 2, h / 2 - 10); c.font = `700 38px ${mono}`; c.fillText('RATION 24', w / 2, h / 2 + 48);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${r() < .6 ? '20,18,12' : '220,214,190'},${r() * .25})`; c.fillRect(r() * w, r() * h, 3 + r() * 12, 1 + r() * 4); }
    const gg = c.createLinearGradient(0, h * .6, 0, h); gg.addColorStop(0, 'rgba(30,20,10,0)'); gg.addColorStop(1, 'rgba(30,20,10,.45)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
  const crateM = cel417('#ffffff', '#3c4234', null, .1, crateT);
  S.crate = new THREE.Group(); add(S.crate); S.crate.position.set(2.9, -2.9, 0); S.crate.rotation.z = .5;
  add(M(new THREE.BoxGeometry(.55, .55, .55).rotateX(Math.PI / 2).translate(0, 0, .275), crateM, .008), S.crate);
  for (const z of [.08, .47]) add(M(new THREE.BoxGeometry(.57, .57, .04).translate(0, 0, z), cel417('#4c5242', '#13150f', null, .2), .004), S.crate);
  S.crate.sitZ = .55;
  S.wrapG = new THREE.Group(); add(S.wrapG); S.wrapG.position.set(3.45, -2.35, 0);
  const wrapGeo = new THREE.IcosahedronGeometry(.07, 1); { const P = wrapGeo.attributes.position, r = rng(9110); for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) * (1.3 + r() * .3), P.getY(i) * (.8 + r() * .5), P.getZ(i) * (.35 + r() * .3)); wrapGeo.computeVertexNormals(); }
  const wrapM = cel417('#e8dcb0', '#7a6a40', '#b8a878', .2);
  S.wrapIM = new THREE.InstancedMesh(wrapGeo, wrapM, 40); S.wrapIM.castShadow = true; add(S.wrapIM, S.wrapG);
  const wrapCol = ['#e8dcb0', '#d6c08a', '#e9e2cf', '#c9a860', '#f0e6c4'];
  { const r = rng(9111), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    S.wrapPos = [];
    for (let i = 0; i < 40; i++) { const a = i * 2.39996, rr = .05 + .085 * Math.sqrt(i), z = .018 + Math.max(0, .1 - rr * .22) * (i > 6 ? 1 : 0) + r() * .015;
      e.set((r() - .5) * .6, (r() - .5) * .6, r() * 7); q.setFromEuler(e); S.wrapPos.push([Math.cos(a) * rr, Math.sin(a) * rr * .8, z, q.clone(), .8 + r() * .5]);
      S.wrapIM.setColorAt(i, hex(wrapCol[i % 5])); } }
  S.wrappers = n => { n = Math.round(clamp(n, 0, 40)); const m4 = new THREE.Matrix4();
    for (let i = 0; i < 40; i++) { const [x, y, z, q, s] = S.wrapPos[i]; m4.compose(V3(x, y, z), q, V3(s, s, s).multiplyScalar(i < n ? 1 : 0)); S.wrapIM.setMatrixAt(i, m4); }
    S.wrapIM.instanceMatrix.needsUpdate = true; S.wrapIM.visible = n > 0; };
  S.wrappers(0);

  // ---------------------------------------------------------------- flashlight on a small crate (early years), its beam and dust in it
  const fc = add(M(new THREE.BoxGeometry(.46, .42, .4).rotateX(Math.PI / 2).translate(0, 0, .21), crateM, .007)); fc.position.set(-3.5, -2.9, 0); fc.rotation.z = -.3;
  const flashFrom = V3(-3.4, -2.82, .5), flashTo = V3(1.4, .8, 0), fdir = flashTo.clone().sub(flashFrom).normalize();
  S.flash = new THREE.Group(); add(S.flash); S.flash.position.copy(flashFrom); S.flash.quaternion.setFromUnitVectors(V3(0, 0, 1), fdir);
  add(M(new THREE.CylinderGeometry(.035, .03, .24, 12).rotateX(Math.PI / 2).translate(0, 0, -.12), cel417('#2a2c30', '#08090a', null, .4), .004), S.flash);
  add(M(new THREE.CylinderGeometry(.05, .04, .06, 14).rotateX(Math.PI / 2).translate(0, 0, .01), cel417('#c8a24a', '#4a3a12', null, .4), .004), S.flash);
  const lens = add(new THREE.Mesh(new THREE.CircleGeometry(.042, 14), flatM('#fff6e0', 2.2)), S.flash); lens.position.z = .045; lens.layers.enable(2);
  S.flashL = add(new THREE.SpotLight(hex('#e8f0ff'), 0, 16, .34, .5, 1.3)); S.flashL.position.copy(flashFrom).addScaledVector(fdir, .06); S.flashL.target.position.copy(flashTo); add(S.flashL.target);
  S.flashL.shadow.mapSize.set(1024, 1024); S.flashL.shadow.bias = -.0008;
  S.flashBeam = beam(flashFrom.clone().addScaledVector(fdir, .05), flashFrom.clone().addScaledVector(fdir, 5.6), .05, 1.75, '#d8e4ff', 0);

  // ---------------------------------------------------------------- work lamps on tripod stands (later years), cables to a wall socket
  const LAMPS = [[-4.1, 2.2], [-1.2, 4.4], [4.1, 2.5]];
  const lampHeadM = cel417('#c8a24a', '#4a3a12', '#8a6e2a', .4);
  S.lamps = LAMPS.map(([x, y], i) => {
    const G = new THREE.Group(); add(G); G.position.set(x, y, 0);
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + i, leg = add(M(new THREE.CylinderGeometry(.014, .014, 1.25, 6), dark, .003), G); leg.position.set(Math.cos(a) * .25, Math.sin(a) * .25, .6); leg.rotation.set(Math.sin(a) * .42, -Math.cos(a) * .42, 0); leg.rotation.order = 'XYZ';
      leg.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(-Math.cos(a) * .5, -Math.sin(a) * .5, 1.2).normalize()); }
    const pole = add(M(new THREE.CylinderGeometry(.018, .018, 1.3, 8).rotateX(Math.PI / 2).translate(0, 0, 1.75), steel, .003), G);
    const head = new THREE.Group(); add(head, G); head.position.set(0, 0, 2.45); const aim = V3(0, 0, 0).sub(V3(x, y, 2.45)).normalize(); head.quaternion.setFromUnitVectors(V3(0, 0, 1), aim);
    add(M(new THREE.BoxGeometry(.34, .26, .16).translate(0, 0, -.06), lampHeadM, .005), head);
    for (let q = -2; q <= 2; q++) { const bar = add(new THREE.Mesh(new THREE.BoxGeometry(.012, .26, .012), dark), head); bar.position.set(q * .06, 0, .03); }
    const face = add(new THREE.Mesh(new THREE.PlaneGeometry(.3, .22), flatM('#fff0c8', 1.8)), head); face.position.z = .022; face.layers.enable(2);
    const L = add(new THREE.SpotLight(hex('#ffd49a'), 0, 13, .62, .6, 1.25)); L.position.set(x, y, 2.45).addScaledVector(aim, .1); L.target.position.set(x * .15, y * .15, 0); add(L.target);
    L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -.0008;
    const bm = beam(V3(x, y, 2.45).addScaledVector(aim, .12), V3(x, y, 2.45).addScaledVector(aim, 3.6), .16, 1.25, '#ffd49a', 0);
    // cable from the stand to the wall socket (lying on the floor)
    const pts = [V3(x, y, .02), V3(x * 1.06, y * 1.06, .02), V3(x * 1.12 + .2, y * 1.12, .02), V3(x / Math.hypot(x, y) * 4.95, y / Math.hypot(x, y) * 4.95, .05), V3(x / Math.hypot(x, y) * 4.95, y / Math.hypot(x, y) * 4.95, .45)];
    add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .016, 6), cel417('#1d1e22', '#050506', null, .2), .003));
    return { G, L, face, bm };
  });
  let lampN = null;
  S.lampsOn = n => { lampN = n; };
  // sockets on the wall
  for (const [x, y] of LAMPS) { const k = 4.93 / Math.hypot(x, y), sk = add(M(new THREE.BoxGeometry(.16, .1, .2), cel417('#d9a31c', '#5a4410', null, .2), .003)); sk.position.set(x * k, y * k, .5); sk.rotation.z = Math.atan2(y, x); }

  // ---------------------------------------------------------------- weight rack + scrap dumbbells, bucket, rag, loose weights, a pipe bundle
  const rack = new THREE.Group(); add(rack); rack.position.set(-4.35, -1.05, 0); rack.rotation.z = Math.atan2(-1.05, -4.35) + Math.PI;
  for (const sy of [-.7, .7]) for (const sx of [-.18, .18]) { const p = add(M(new THREE.BoxGeometry(.05, .05, 1.2).translate(0, 0, .6), rust, .004), rack); p.position.set(sx, sy, 0); }
  for (const z of [.35, .85]) for (const sx of [-.18, .18]) { const b = add(M(new THREE.BoxGeometry(.05, 1.45, .05), rust, .004), rack); b.position.set(sx, 0, z); }
  const discM = [cel417('#4a4d52', '#101113', null, .4), cel417('#8f5f43', '#2c1a10', null, .2), cel417('#6f747a', '#1c1e21', null, .4)];
  const dumb = (p, x, y, z, r1, r2, seed) => { const G = new THREE.Group(); add(G, p); G.position.set(x, y, z);
    add(M(new THREE.CylinderGeometry(.018, .018, .5, 8), steel, .002), G);
    for (const [sy, rr] of [[-.2, r1], [.2, r2]]) { const d = add(M(new THREE.CylinderGeometry(rr, rr, .06, 14), discM[(seed + (sy > 0 ? 1 : 0)) % 3], .003), G); d.position.y = sy; } return G; };
  [[0, -.34, .96, .1, .11], [0, .34, .95, .08, .1], [0, -.34, .5, .15, .14], [0, .34, .49, .12, .14]].forEach(([x, y, z, a, b], i) => dumb(rack, x, y, z, a, b, i));
  const loose = dumb(root, -3.8, -2.05, .1, .1, .1, 2); loose.rotation.z = .7;
  const disc1 = add(M(new THREE.CylinderGeometry(.16, .16, .05, 16).rotateX(Math.PI / 2).translate(0, 0, .025), discM[0], .003)); disc1.position.set(-3.75, -1.85, 0);
  const disc2 = add(M(new THREE.CylinderGeometry(.12, .12, .05, 16).rotateX(Math.PI / 2).translate(0, 0, .075), discM[1], .003)); disc2.position.set(-3.73, -1.83, 0);
  const bucket = add(M(new THREE.CylinderGeometry(.16, .13, .32, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, .16), cel417('#5d7a8a', '#18232a', null, .3), .004)); bucket.position.set(-4.3, .55, 0); bucket.material.side = THREE.DoubleSide;
  const rag = add(M(new THREE.SphereGeometry(.12, 10, 6).scale(1.4, 1, .18), cel417('#8a3a2e', '#2a0e0a', null, 0, tkFabric('#8a3a2e', 9112)), .003)); rag.position.set(-4.05, .9, .02);
  const pipes = new THREE.Group(); add(pipes); pipes.position.set(-2.4, 4.2, 0); pipes.rotation.z = -.55;
  for (let i = 0; i < 4; i++) { const p = add(M(new THREE.CylinderGeometry(.05, .05, 1.6, 10).rotateZ(Math.PI / 2), i % 2 ? rust : steel, .004), pipes); p.position.set(0, (i % 2) * .1 - .05, .05 + Math.floor(i / 2) * .09); }
  // grit (instanced pebbles) near the wall and in the corners of plates
  { const gG = tkRockGeo(.025, .02, .015, 9113, 0, .3), im = new THREE.InstancedMesh(gG, cel417('#8c857a', '#2e2a24', null, 0), 260), r = rng(9114), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    for (let i = 0; i < 260; i++) { const a = r() * 7, rr = i < 200 ? 3.9 + r() * 1.05 : 1 + r() * 2.6, s = .5 + r() * 1.3; q.setFromAxisAngle(V3(0, 0, 1), r() * 7); m4.compose(V3(Math.cos(a) * rr, Math.sin(a) * rr, .008), q, V3(s, s, s)); im.setMatrixAt(i, m4); }
    im.receiveShadow = true; add(im); }
  // dust motes in the air (drift) and pinned dust on the floor (red10)
  const motes = (n, seed, box, extra) => { const r = rng(seed), p = []; for (let i = 0; i < n; i++) p.push(box(r)); for (const e of extra) p.push(e); return new THREE.BufferGeometry().setFromPoints(p); };
  const beamPts = []; { const r = rng(9115); for (let i = 0; i < 700; i++) { const u = r(), rad = (.05 + u * 1.6) * Math.sqrt(r()), a = r() * 7, axis = flashFrom.clone().addScaledVector(fdir, .2 + u * 5.3); const side = V3(-fdir.y, fdir.x, 0).normalize(), up2 = fdir.clone().cross(side); beamPts.push(axis.addScaledVector(side, Math.cos(a) * rad).addScaledVector(up2, Math.sin(a) * rad)); } }
  const dotT = texCanvas(64, 64, (c, w) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 30); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(.35, 'rgba(255,255,255,.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, w); });
  const moteM = op => new THREE.PointsMaterial({ map: dotT, color: hex('#fff2dc'), size: .02, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  S.motes = add(new THREE.Points(motes(500, 9116, r => { const a = r() * 7, rr = Math.sqrt(r()) * 4.6; return V3(Math.cos(a) * rr, Math.sin(a) * rr, .1 + r() * 3.6); }, []), moteM(.22)));
  S.beamMotes = add(new THREE.Points(motes(0, 1, () => V3(), beamPts), moteM(.6)));
  S.motes.layers.enable(2); S.beamMotes.layers.enable(2);
  const pinT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(9117); c.clearRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 90, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(196,186,166,${.05 + r() * .08})`); g2.addColorStop(1, 'rgba(196,186,166,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); } for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(210,200,180,${r() * .3})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    c.globalCompositeOperation = 'destination-in'; const g2 = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.9, 'rgba(0,0,0,.8)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  S.pinned = add(new THREE.Mesh(new THREE.CircleGeometry(RR - .05, 64), decalM(pinT, { opacity: .7 }))); S.pinned.position.z = .004; S.pinned.visible = false;

  // ---------------------------------------------------------------- cracks: floor slots 0..3 (dent when u > 1), ceiling slots 0..1
  const crackTex = seed => { const r = rng(seed), segs = [];
    const branch = (x, y, a, len, d0, depth) => { let px = x, py = y, d = d0; const n = 6 + Math.floor(r() * 4);
      for (let i = 0; i < n && d < 1; i++) { const step = len / n * (.7 + r() * .6); a += (r() - .5) * .55; const nx = px + Math.cos(a) * step, ny = py + Math.sin(a) * step, nd = Math.hypot(nx, ny); segs.push([px, py, nx, ny, d, Math.max(1, 6 - depth * 2 - i * .4)]); px = nx; py = ny; d = nd;
        if (depth < 2 && r() < .35) branch(px, py, a + (r() < .5 ? -1 : 1) * (.5 + r() * .6), len * .45, d, depth + 1); } };
    const n = 9 + Math.floor(r() * 5); for (let i = 0; i < n; i++) branch(0, 0, i / n * Math.PI * 2 + r() * .4, .55 + r() * .45, 0, 0);
    for (let ring = 1; ring <= 3; ring++) { const rr = ring * .22 + r() * .05; let a = r() * 7; for (let q = 0; q < 7; q++) { const b = a + .3 + r() * .5; if (r() < .65) segs.push([Math.cos(a) * rr, Math.sin(a) * rr, Math.cos(b) * rr * (1 + (r() - .5) * .15), Math.sin(b) * rr * (1 + (r() - .5) * .15), rr, 2]); a = b + r() * .4; } }
    const draw = (c, w, alpha) => { const C = w / 2, k = w / 2;
      if (!alpha) { c.clearRect(0, 0, w, w); const g2 = c.createRadialGradient(C, C, 0, C, C, w * .16); g2.addColorStop(0, 'rgba(6,5,4,.95)'); g2.addColorStop(1, 'rgba(6,5,4,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, w); }
      else { c.fillStyle = '#000'; c.fillRect(0, 0, w, w); const g2 = c.createRadialGradient(C, C, 0, C, C, w * .16); g2.addColorStop(0, 'rgb(255,255,255)'); g2.addColorStop(1, 'rgb(200,200,200)'); c.fillStyle = g2; c.beginPath(); c.arc(C, C, w * .16, 0, 7); c.fill(); }
      c.lineCap = 'round';
      for (const [x0, y0, x1, y1, d, lw] of segs) { const v = Math.round(255 * (1 - .92 * clamp(d, 0, 1)));
        if (alpha) { c.strokeStyle = `rgb(${v},${v},${v})`; c.lineWidth = lw * 1.6 + 3; }
        else { c.strokeStyle = 'rgba(240,236,226,.7)'; c.lineWidth = lw + 3; c.beginPath(); c.moveTo(C + x0 * k + 2, C + y0 * k + 2); c.lineTo(C + x1 * k + 2, C + y1 * k + 2); c.stroke(); c.strokeStyle = 'rgba(8,6,5,.95)'; c.lineWidth = lw * 1.4; }
        c.beginPath(); c.moveTo(C + x0 * k, C + y0 * k); c.lineTo(C + x1 * k, C + y1 * k); c.stroke(); } };
    const map = texCanvas(512, 512, (c, w) => draw(c, w, false)), am = texCanvas(512, 512, (c, w) => draw(c, w, true)); am.colorSpace = THREE.NoColorSpace; return [map, am]; };
  const mkCrack = (seed, ceil) => { const [map, am] = crackTex(seed), mat = new THREE.MeshBasicMaterial({ map, alphaMap: am, transparent: true, alphaTest: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
    const g2 = new THREE.PlaneGeometry(2, 2, 20, 20); if (ceil) g2.rotateX(Math.PI); const m = add(new THREE.Mesh(g2, mat)); m.visible = false; m.userData.base = Float32Array.from(g2.attributes.position.array); return m; };
  S.cracks = [0, 1, 2, 3].map(i => mkCrack(9120 + i, false)); S.ceilCracks = [0, 1].map(i => mkCrack(9130 + i, true));
  const dents = [null, null, null, null]; let dentKey = '';
  const dentAt = (x, y) => { let z = 0; for (const d of dents) if (d) { const q = Math.hypot(x - d[0], y - d[1]) / (d[2] * 1.1); if (q < 1) z += d[3] * (1 - q * q) ** 2; } return z; };
  const applyDents = () => { const key = JSON.stringify(dents); if (key === dentKey) return; dentKey = key;
    for (let i = 0; i < fP.count; i++) { const x = fBase[i * 3], y = fBase[i * 3 + 1]; fP.setZ(i, -dentAt(x, y)); } fP.needsUpdate = true; floorG.computeVertexNormals(); };
  const placeCrack = (m, x, y, size, u, glow, z0, ceil) => { if (!(u > 0)) { m.visible = false; return; } m.visible = true;
    const P = m.geometry.attributes.position, B = m.userData.base;
    for (let i = 0; i < P.count; i++) { const lx = B[i * 3] * size, ly = B[i * 3 + 1] * size, wx = x + lx, wy = y + ly; P.setXYZ(i, wx, wy, ceil ? z0 : z0 - dentAt(wx, wy)); }
    P.needsUpdate = true; m.geometry.computeBoundingSphere(); m.material.alphaTest = clamp(1 - Math.min(u, 1) * .96, .03, .99);
    m.material.color.setRGB(1, 1, 1).lerp(hex('#ffffff').multiplyScalar(6), clamp(glow, 0, 1)); m.material.userData.c0 = m.material.color.clone(); m.material.toneMapped = !(glow > 0); m.layers[glow > 0 ? 'enable' : 'disable'](2); };
  S.crack = (i, x, y, size, u, glow = 0) => { dents[i] = u > 1 ? [x, y, size, .03 * clamp(u - 1, 0, 1)] : null; applyDents(); placeCrack(S.cracks[i], x, y, size, u, glow, .004, false); };
  S.ceilCrack = (i, x, y, size, u, glow = 0) => placeCrack(S.ceilCracks[i], x, y, size, u, glow, CZ - .004, true);
  S.crackHide = () => { for (let i = 0; i < 4; i++) { dents[i] = null; S.cracks[i].visible = false; } for (const m of S.ceilCracks) m.visible = false; applyDents(); };

  // ---------------------------------------------------------------- Nox's upgrade: junction box, blinking lights, cables, field coils, painted arrows
  S.upG = new THREE.Group(); add(S.upG); S.upG.visible = false;
  const jb = new THREE.Group(); add(jb, S.upG); jb.position.set(4.6, -1.7, 1.1); jb.rotation.z = Math.atan2(-1.7, 4.6) + Math.PI;
  const jbT = tkPlate('#c9b06a', 9140, { chips: 90, rivets: [[.06, .06], [.94, .06], [.06, .94], [.94, .94]] });
  add(M(new THREE.BoxGeometry(.2, .55, .7), cel417('#c9a43a', '#4a3a12', '#8a6e2a', .3, jbT), .006), jb);
  const jbLab = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#16171a'; c.fillRect(0, 0, w, h); c.fillStyle = '#7ff0ff'; c.font = `900 40px ${mono}`; c.textAlign = 'center'; c.fillText('NOX MK.II', w / 2, 52); c.font = `700 24px ${mono}`; c.fillText('DO NOT LICK', w / 2, 96); });
  pl(.4, .2, new THREE.MeshBasicMaterial({ map: jbLab }), V3(), V3(1, 0, 0), V3(0, 0, 1), jb).position.set(.105, 0, .2);
  S.blinks = [];
  for (let i = 0; i < 8; i++) { const b = add(new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), flatM(['#60ff70', '#ffcf40', '#ff4030', '#60d8ff'][i % 4], 2)), jb); b.position.set(.105, -.2 + (i % 4) * .13, -.12 - Math.floor(i / 4) * .1); b.layers.enable(2); S.blinks.push(b); }
  const cabM = cel417('#202126', '#050506', null, .2), cabY = cel417('#c9a43a', '#4a3a12', null, .2);
  [[V3(4.55, -1.6, .8), V3(4.5, -1.45, .02), V3(4.62, -.4, .02), V3(4.75, .1, .03), V3(4.8, .25, .5)],
   [V3(4.55, -1.85, .8), V3(4.4, -2.2, .02), V3(3.75, -3.1, .02), V3(2.6, -4.05, .02), V3(1.5, -4.62, .03), V3(1.3, -4.75, .2)],
   [V3(4.6, -1.7, 1.45), V3(4.75, -1.75, 2.6), V3(4.72, -1.4, 4.1), V3(3.8, -1.0, 4.17), V3(2.2, -.6, 4.17)]].forEach((pts, i) => add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, i === 2 ? .02 : .028, 6), i === 1 ? cabY : cabM, .003), S.upG));
  for (const k of [1, 4, 7, 10]) { const rb = ribs[k], coil = new THREE.Group(); add(coil, S.upG); coil.position.set(rb.x * .955, rb.y * .955, 2.0); coil.rotation.z = rb.yaw;
    add(M(new THREE.CylinderGeometry(.16, .16, .36, 16).rotateX(Math.PI / 2), cel417('#4a4d52', '#101113', null, .4), .005), coil);
    for (const z of [-.12, 0, .12]) { const rg = add(new THREE.Mesh(new THREE.TorusGeometry(.17, .018, 6, 20), flatM('#60e8ff', 1.4)), coil); rg.position.z = z; rg.layers.enable(2); } }
  const arrowT = (txt, seed) => texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(230,190,40,.92)'; c.beginPath(); c.moveTo(40, 100); c.lineTo(320, 100); c.lineTo(320, 40); c.lineTo(470, 128); c.lineTo(320, 216); c.lineTo(320, 156); c.lineTo(40, 156); c.closePath(); c.fill();
    c.fillStyle = '#16171a'; c.font = `900 44px ${mono}`; c.textBaseline = 'middle'; c.fillText(txt, 60, 130); const r = rng(seed); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } });
  [['DOWN', -Math.PI / 2, 2.2, 1.0], ['DOWN?', Math.PI / 2, 2.7, -.6], ['DOWN', 0, 3.4, 2.3], ['UP-ISH', Math.PI, 1.6, -2.1]].forEach(([txt, rot, z, a], i) => {
    const x = Math.cos(a) * (RR - .03), y = Math.sin(a) * (RR - .03), m = pl(1.0, .5, decalM(arrowT(txt, 9150 + i)), V3(x, y, z), V3(-x, -y, 0), V3(0, 0, 1), S.upG); m.rotateZ(rot); });
  S.upgrade = on => { S.upG.visible = !!on; S.up = !!on; };
  S.up = false;

  // ---------------------------------------------------------------- lights and presets
  S.hemi = add(new THREE.HemisphereLight(0xdfe6ff, 0x3a3430, .4));
  S.key = add(new THREE.DirectionalLight(0xffe6c8, 0)); S.key.position.set(-3, -4, 12); S.key.target.position.set(0, 0, 0); add(S.key.target);
  S.fog = new THREE.FogExp2(hex('#1a1c22'), .04);
  S.light = (t, o = {}) => {
    const pre = o.preset || 'lamps', early = pre === 'beam';
    scene.background = hex(early ? '#030406' : pre === 'red10' ? '#120404' : '#0d0a08'); scene.fog = S.fog;
    // props per era
    fc.visible = S.flash.visible = early;
    const nL = o.lamps ?? (lampN ?? (early ? 0 : 3));
    S.lamps.forEach((Lp, i) => { const on = i < nL; Lp.G.visible = !early || on; Lp.L.intensity = on ? (pre === 'red10' ? 26 : 32) * (1 - .04 * Math.max(0, Math.sin(t * 9 + i * 2.1))) : 0; Lp.face.material.color.set(on ? '#fff0c8' : '#3a3428').multiplyScalar(on ? 1.8 : 1);
      Lp.bm.material.uniforms.op.value = on ? (pre === 'red10' ? .05 : .085) : 0; Lp.L.castShadow = on && i === 0; });
    // flashlight
    S.flashL.intensity = early ? 34 : 0; S.flashL.castShadow = early; S.flashBeam.material.uniforms.op.value = early ? .16 : 0;
    // corridor + doorway spill
    const door = pre === 'door' ? (o.door ?? 1) : 0;
    S.corrL.intensity = early ? 1.2 : 3 + 9 * door; S.corrLamp.material.color.set(early ? '#8a96a8' : '#fff0d0').multiplyScalar(early ? .7 : 1.4 + door);
    S.doorSpot.intensity = 40 * door; S.doorSpot.castShadow = door > 0; S.spill.material.opacity = .55 * door; S.doorBeam.material.uniforms.op.value = .07 * door;
    // panel: faint in the dark, red in red10
    const red = pre === 'red10', pulse = .5 + .5 * Math.sin(t * Math.PI * 2 * 1.2);
    S.panelL.color.set(red ? '#ff5040' : '#bfe8ff'); S.panelL.intensity = early ? 1.6 : red ? 2.2 + 1.4 * pulse : 1.2;
    S.redL.intensity = red ? 3 + 9 * pulse * pulse : 0; S.beacon.material.color.set(red ? '#ff2a1a' : '#401010').multiplyScalar(red ? .6 + 1.8 * pulse : 1);
    S.pilots.forEach((p, i) => p.material.color.set(red ? '#ff3020' : i === 3 ? '#ff4030' : '#60ff70').multiplyScalar(red ? .6 + pulse : .9));
    // upgrade lights blink
    S.blinks.forEach((b, i) => b.visible = Math.sin(t * (3 + i * .7) + i * 1.3) > -.2);
    // dust: drifting motes; pinned flat at 10 G
    S.motes.visible = !red; S.motes.material.opacity = early ? .12 : .3; S.motes.rotation.z = t * .015; S.motes.position.z = Math.sin(t * .4) * .04; S.pinned.visible = red;
    S.beamMotes.visible = early; S.beamMotes.position.set(Math.sin(t * .3) * .05, Math.cos(t * .23) * .05, Math.sin(t * .5) * .03);
    // fill + mood
    S.hemi.color.set(early ? '#9fb0d8' : red ? '#ffb0a0' : '#ffe2c0'); S.hemi.groundColor.set(early ? '#101218' : red ? '#3a1410' : '#3a3026');
    S.hemi.intensity = early ? .3 : .55; S.key.intensity = 0;
    S.fog.color.set(o.fogCol || (early ? '#0c1016' : red ? '#5a1810' : '#3a2c20')); S.fog.density = o.fog ?? (early ? .05 : red ? .06 : .035);
    const base = o.base || (early ? '#b8c6e6' : red ? '#ffcfc0' : door ? '#fff0d8' : '#ffe8cc');
    const shade = o.shade || (early ? [.1, .11, .17] : red ? [.36, .16, .18] : [.36, .32, .4]);
    tkLook(base, shade, .15, red ? '#ff9080' : '#ffe0b8');
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !(m.material.blending === THREE.AdditiveBlending)) m.layers.enable(1); });
  return S;
}
