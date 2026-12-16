// nox_ship (tartarus, BIBLE §2 data cube / §4 hangar, space_tartarus; c08_s009, c09_s003, c09_s034-s042): Nox's escape ship as a group prop.
// Clutter list (a small rugged ship built from scrap by one old mechanic): a fat lofted hull of mismatched curved plates (olive, rust, primer red,
// grey, teal patches, each with its own riveted border), weld beads, a bubble canopy with a heavy welded frame, two big engine nacelles on stub
// pylons (different sizes and paint: the left one olive and larger, the right one grey-rust with clamp bands), intake fans that spin, blue nozzle
// glow with a plume, a crooked dorsal fin, antennae and a dish, a strapped cargo pod, belly vents, a hazard band under the side hatch, the hand
// painted name "EXIT" on the nose, running lights (red -Y, green +Y, white top), three landing struts with pads, and the scratched smiling-robot
// doodle on the hull right next to the hatch (BIBLE: Nox's tag; same painter as the cockpit sticker: noxDoodle417).
// Plan (ship-local metres, Z up, nose +X; origin = the floor point under the hull centre with the gear down; ~9.1 m long incl. nozzles):
//   hull x -4.5..4.5, half width 1.5, centre line z 1.75, belly z .85, top z 3.05; canopy centre (2.35, 0, 2.6) radii (1.25, .9, .62)
//   nacelles: axis y +-2.3, z 2.0, x -4.6..0.4 (left/+Y R .72, right/-Y R .62); nozzle planes at x ~ -4.55
//   side hatch on the -Y flank: opening x -1.05..-.15, z 1.05..2.6; the door hinges at the sill and swings out and down into a lip with treads
//   (hatch 1 = 100 deg: the lip tip is at about y -2.95, z .8). o.hatchLocal = sill centre (-.6, -1.47, 1.05) -> N.hatch() gives it in world space.
//   gear: nose strut x 3.0, mains x -1.6 / y +-1.2; gear 1 = down (pads on z 0), 0 = folded into the belly (the scene lifts the root).
// API: const N = noxShip417({ scale = 1, ink = .014, doodle = true });  N.root (scene moves/turns it), N.update(t, { hatch 0..1, engine 0..1, gear 0..1, shake 0.. m });
//      N.hatch() world sill point; N.hatchTip() world lip tip; N.inside() world point 0.6 m inside the opening; N.nozzles() world nozzle centres; N.o (parts); N.len 9.1.

function noxDoodle417(c, w, h, o = {}) {   // the scratched smiling robot (Nox's tag): white scratch lines on transparent (o.bg paints a sticker card)
  const r = rng(o.seed || 77), s = Math.min(w, h), ox = (w - s) / 2, oy = (h - s) / 2; c.clearRect(0, 0, w, h);
  if (o.bg) { c.fillStyle = o.bg; c.beginPath(); c.roundRect(ox + s * .04, oy + s * .02, s * .92, s * .96, s * .12); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = s * .02; c.stroke(); }
  c.strokeStyle = o.col || 'rgba(238,236,228,.95)'; c.fillStyle = o.col || 'rgba(238,236,228,.95)'; c.lineCap = 'round'; c.lineJoin = 'round';
  const P = (x, y) => [ox + x * s, oy + y * s], J = () => (r() - .5) * s * (o.jit ?? .012);
  const line = (pts, lw = .028, passes = o.passes || 3) => { for (let k = 0; k < passes; k++) { c.lineWidth = s * lw * (.55 + r() * .5); c.beginPath(); pts.forEach(([x, y], i) => { const [X, Y] = P(x, y); i ? c.lineTo(X + J(), Y + J()) : c.moveTo(X + J(), Y + J()); }); c.stroke(); } };
  const arc = (cx, cy, rr, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; });
  line([[.3, .2], [.7, .19], [.71, .52], [.29, .53], [.3, .2]]);                    // head
  line([[.5, .19], [.51, .09]]); line(arc(.51, .065, .03, 0, 6.3, 10), .022);       // antenna + ball
  for (const ex of [.41, .59]) { const [X, Y] = P(ex, .31); c.beginPath(); c.arc(X, Y, s * .042, 0, 7); c.fill(); }   // eyes
  line(arc(.5, .36, .12, .18 * Math.PI, .82 * Math.PI), .03);                        // the big smile
  line([[.36, .56], [.64, .56], [.65, .83], [.35, .84], [.36, .56]]);                // body
  line([[.36, .62], [.24, .52], [.18, .41]]); line([[.64, .63], [.77, .7], [.86, .66]]);   // a waving arm + one out
  line([[.44, .84], [.43, .95]]); line([[.56, .84], [.57, .95]]);
  line([[.5, .74], [.45, .67], [.48, .64], [.5, .66], [.52, .64], [.55, .67], [.5, .74]], .018, 2);   // a tiny heart on the chest
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 380; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(ox + r() * s, oy + r() * s, 1 + r() * s * .02, 1 + r() * 3); }
  c.globalCompositeOperation = 'source-over';
}

function noxShip417(opt = {}) {
  const R = rng(opt.seed || 9090), root = new THREE.Group(), body = new THREE.Group(); root.add(body); scene.add(root);
  const o = { body }, ol = opt.ink ?? .014, N = { root, o, len: 9.1 };
  const add = (m, p = body) => { p.add(m); return m; };
  const invGeo = G => { const I = G.index.array; for (let i = 0; i < I.length; i += 3) { const t2 = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t2; } const Nn = G.attributes.normal.array; for (let i = 0; i < Nn.length; i++) Nn[i] *= -1; return G; };   // a room seen from inside, front faces (BackSide drops out of the ink + bloom passes)

  const mk = (g, m, w = ol, p = body) => add(M(g, m, w), p);
  // ---------------------------------------------------------------- painted maps (light maps: the material carries the hue)
  const plateTex = (seed, o2 = {}) => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#dcdcd8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${r() * .06})`; c.fillRect(r() * w, r() * h, 12 + r() * 50, 1); }
    for (let i = 0; i < (o2.chips ?? 90); i++) { c.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '40,30,20'},${.3 + r() * .4})`; c.beginPath(); const x = r() * w, y = r() * h; for (let k = 0; k < 6; k++) { const a = k / 6 * 7, rr = 2 + r() * 7; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); }
    for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 80, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(30,20,12,.3)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    c.strokeStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 40; i++) { c.lineWidth = .6 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 140, y + (r() - .5) * 40); c.stroke(); }
    const g3 = c.createLinearGradient(0, h * .6, 0, h); g3.addColorStop(0, 'rgba(20,12,6,0)'); g3.addColorStop(1, 'rgba(20,12,6,.35)'); c.fillStyle = g3; c.fillRect(0, 0, w, h);   // streaks of grime
    if (o2.grid) { c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 5; for (let k = 0; k <= o2.grid; k++) { c.beginPath(); c.moveTo(k * w / o2.grid, 0); c.lineTo(k * w / o2.grid, h); c.stroke(); c.beginPath(); c.moveTo(0, k * h / o2.grid); c.lineTo(w, k * h / o2.grid); c.stroke(); }
      c.fillStyle = 'rgba(0,0,0,.5)'; for (let k = 0; k <= o2.grid; k++) for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(k * w / o2.grid + 9, i * h / 16 + 8, 3.5, 0, 7); c.fill(); c.beginPath(); c.arc(i * w / 16 + 8, k * h / o2.grid + 9, 3.5, 0, 7); c.fill(); } }
    if (o2.border) { c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 12; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = 'rgba(0,0,0,.6)';
      for (let i = 0; i < 9; i++) for (const [x, y] of [[20 + i * (w - 40) / 8, 22], [20 + i * (w - 40) / 8, h - 22], [22, 20 + i * (h - 40) / 8], [w - 22, 20 + i * (h - 40) / 8]]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(255,240,220,.35)'; c.lineWidth = 3; c.strokeRect(15, 15, w - 30, h - 30); } });
  const hullT = plateTex(1, { grid: 3, chips: 160 }); hullT.wrapS = hullT.wrapT = THREE.RepeatWrapping; hullT.repeat.set(4, 3);
  const hull = cel417('#7d8186', '#262830', '#50545c', .4, hullT);
  const paints = [['#6e7450', 2], ['#8f5f43', 3], ['#9a4a3a', 4], ['#5d6f74', 5], ['#9a9488', 6], ['#6c5c48', 7]].map(([c, s]) => cel417(c, '#202018', null, .3, plateTex(10 + s, { border: true })));
  const dark = cel417('#33353a', '#0b0b0d', '#1e2024', .3), steel = cel417('#8a8e94', '#26282c', '#55585d', .5), rust = cel417('#8f5f43', '#2c1a10', null, .3);
  const olive = cel417('#6e7450', '#23261a', null, .3, plateTex(21, { border: true })), greyR = cel417('#7a7470', '#22201e', null, .3, plateTex(22, { border: true }));
  const yel = cel417('#d4a020', '#5a4410', null, .3), glass = cel417('#2a3c52', '#0c1420', '#1a2838', .9, texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#c8d4e0'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.9)'; c.save(); c.translate(w * .35, h * .3); c.rotate(-.6); c.fillRect(-90, -9, 180, 18); c.fillRect(-60, 18, 120, 6); c.restore(); }));
  // ---------------------------------------------------------------- the hull: a lofted superellipse body, with the hatch opening cut out
  const SEC = [{ x: -4.5, w: 1.7, ht: .7, hb: .5, z: 1.92, n: 3 }, { x: -3.9, w: 2.5, ht: 1.0, hb: .74, z: 1.86, n: 4 }, { x: -2.4, w: 2.95, ht: 1.2, hb: .88, z: 1.78, n: 5 },
    { x: -.5, w: 3.0, ht: 1.3, hb: .9, z: 1.75, n: 5 }, { x: 1.2, w: 2.8, ht: 1.22, hb: .87, z: 1.75, n: 4.5 }, { x: 2.6, w: 2.3, ht: 1.0, hb: .8, z: 1.72, n: 3.5 },
    { x: 3.6, w: 1.6, ht: .68, hb: .64, z: 1.66, n: 3 }, { x: 4.2, w: .95, ht: .4, hb: .44, z: 1.62, n: 2.6 }, { x: 4.5, w: .4, ht: .14, hb: .18, z: 1.6, n: 2.2 }];
  const secAt = x => { let i = 0; while (i < SEC.length - 2 && x > SEC[i + 1].x) i++; const a = SEC[i], b = SEC[i + 1], u = clamp((x - a.x) / (b.x - a.x), 0, 1), A = SEC[Math.max(0, i - 1)], B = SEC[Math.min(SEC.length - 1, i + 2)], o2 = {};
    for (const k of ['w', 'ht', 'hb', 'z', 'n']) { const p0 = A[k], p1 = a[k], p2 = b[k], p3 = B[k]; o2[k] = .5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u); }
    o2.x = x; return o2; };
  const ptS = (s, a, off = 0) => { const c = Math.cos(a), sn = Math.sin(a), e = 2 / s.n; return V3(s.x, Math.sign(c) * Math.abs(c) ** e * (s.w / 2 + off), s.z + Math.sign(sn) * Math.abs(sn) ** e * ((sn > 0 ? s.ht : s.hb) + off)); };
  const surf = (x, a) => ptS(secAt(x), a);
  const nrm = (x, a) => { const e = .01, tx = surf(x + e, a).sub(surf(x - e, a)), ta = surf(x, a + e).sub(surf(x, a - e)); return ta.cross(tx).normalize(); };
  const aAtZ = (x, z, side) => { const s = secAt(x), r = clamp((z - s.z) / (z > s.z ? s.ht : s.hb), -.999, .999), sn = Math.sign(r) * Math.abs(r) ** (s.n / 2); return Math.atan2(sn, side * Math.sqrt(1 - sn * sn)); };
  const toHull = (v, off) => { const s = secAt(v.x), cy = Math.sign(v.y) * Math.abs(v.y / (s.w / 2)) ** (s.n / 2), cz = (v.z - s.z) / (v.z > s.z ? s.ht : s.hb), sz = Math.sign(cz) * Math.abs(cz) ** (s.n / 2); return ptS(s, Math.atan2(sz, cy), off); };
  const hullDecal = (tex, w, h, x, z, side, off = .03, lit = false) => {   // a plane bent onto the hull at (x, z) on the side +1 (+Y) / -1 (-Y); text reads from outside
    const a = aAtZ(x, z, side), p = surf(x, a), n = nrm(x, a), X = V3(-side, 0, 0), Y = n.clone().cross(X).normalize(); X.copy(Y.clone().cross(n)).normalize();
    const G = new THREE.PlaneGeometry(w, h, 16, 8), Pp = G.attributes.position, Mb = new THREE.Matrix4().makeBasis(X, Y, n).setPosition(p);
    for (let i = 0; i < Pp.count; i++) { const v = toHull(V3(Pp.getX(i), Pp.getY(i), 0).applyMatrix4(Mb), off); Pp.setXYZ(i, v.x, v.y, v.z); } G.computeVertexNormals();
    const mat = lit ? cel417('#ffffff', '#9aa0ad', null, 0, tex) : new THREE.MeshBasicMaterial({ map: tex }); Object.assign(mat, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    return add(new THREE.Mesh(G, mat)); };
  const HOLE = { x0: .1, x1: 1.0, z0: 1.05, z1: 2.6 };
  o.hatchLocal = V3(.55, -1.47, 1.05);
  { const NA = 64, xs = []; for (let x = -4.5; x < 4.5 - 1e-6; x += .12) xs.push(x); xs.push(4.5);
    const pos = [], uv = [], idx = [];
    xs.forEach(x => { const s = secAt(x); for (let j = 0; j < NA; j++) { const p = ptS(s, j / NA * Math.PI * 2); pos.push(p.x, p.y, p.z); uv.push((x + 4.5) / 9, j / NA); } });
    const c0 = pos.length / 3; pos.push(-4.5, 0, SEC[0].z, 4.5, 0, SEC.at(-1).z); uv.push(0, .5, 1, .5);
    const P = (i, j) => i * NA + (j % NA), cen = (...k) => { const v = V3(); for (const q of k) v.add(V3(pos[q * 3], pos[q * 3 + 1], pos[q * 3 + 2])); return v.multiplyScalar(1 / k.length); };
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < NA; j++) { const A = P(i, j), B = P(i, j + 1), C = P(i + 1, j + 1), D = P(i + 1, j), m = cen(A, B, C, D);
      if (m.y < 0 && m.x > HOLE.x0 && m.x < HOLE.x1 && m.z > HOLE.z0 && m.z < HOLE.z1) continue; idx.push(A, B, C, A, C, D); }
    for (let j = 0; j < NA; j++) { idx.push(c0, P(0, j + 1), P(0, j)); idx.push(c0 + 1, P(xs.length - 1, j), P(xs.length - 1, j + 1)); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
    o.hull = mk(G, hull, ol * 1.2); }
  // curved patch plates riding the hull (x0..x1, a0..a1), offset a few cm, each its own riveted border texture
  const patch = (x0, x1, a0, a1, mat, off = .022) => { const nx = 8, na = 8, pos = [], uv = [], idx = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= na; j++) { const x = x0 + (x1 - x0) * i / nx, a = a0 + (a1 - a0) * j / na, p = surf(x, a).addScaledVector(nrm(x, a), off); pos.push(p.x, p.y, p.z); uv.push(i / nx, j / na); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const A = i * (na + 1) + j, B = A + 1, D = A + na + 1, C = D + 1; idx.push(A, B, C, A, C, D); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
    return mk(G, mat, 0); };
  const D2R = Math.PI / 180;
  o.patches = [];
  for (const [x0, x1, a0, a1, k] of [[-3.6, -2.3, 20, 70, 0], [-2.1, -1.2, -40, 10, 1], [-.05, 1.1, -60, -15, 2], [1.2, 2.2, -35, 20, 3], [-3.2, -1.9, 100, 150, 4], [-1.5, -.2, 115, 175, 5],
    [1.15, 2.3, 150, 200, 0], [-3.0, -1.6, 190, 240, 2], [-.9, .4, 220, 260, 3], [.8, 2.0, 230, 275, 1], [2.6, 3.4, 200, 240, 4], [3.0, 3.9, 120, 165, 5], [-4.2, -3.4, -70, -20, 3], [-4.3, -3.5, 160, 210, 1],
    [-2.2, -1.25, 25, 60, 4], [1.5, 2.3, 120, 150, 2], [2.4, 3.2, -15, 25, 0]]) o.patches.push(patch(x0, x1, a0 * D2R, a1 * D2R, paints[k]));
  // weld beads: short tubes along a few patch seams
  for (const [x, a0, a1] of [[-2.3, 15, 75], [1.15, -62, -10], [-1.2, 110, 180], [2.25, -40, 25]]) { const pts = []; for (let k = 0; k <= 12; k++) { const a = (a0 + (a1 - a0) * k / 12) * D2R; pts.push(surf(x, a).addScaledVector(nrm(x, a), .025)); }
    mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .022, 5), steel, 0); }
  // ---------------------------------------------------------------- the canopy: a tinted bubble in a heavy welded frame
  { const G = new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1.25, .9, .62).translate(2.35, 0, 2.45); o.canopy = mk(G, glass, ol);
    const fr = (pts, r = .05) => mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 6), dark, ol * .6);
    const onC = (u, v) => V3(2.35 + Math.cos(u) * Math.cos(v) * 1.27, Math.sin(u) * Math.cos(v) * .92, 2.45 + Math.sin(v) * .64);
    fr(Array.from({ length: 41 }, (_, i) => onC(i / 40 * Math.PI * 2, .02)).slice(0, 40).concat([onC(0, .02)]), .07);
    for (const u of [-.45, .45]) fr(Array.from({ length: 13 }, (_, i) => { const v = i / 12 * 1.35; return onC(u, v); }), .045);
    fr(Array.from({ length: 21 }, (_, i) => onC(-1.4 + i / 20 * 2.8, .75)), .04); }
  // ---------------------------------------------------------------- the side hatch: opening frame, dark interior with a lamp, the door/lip with treads
  { const F = new THREE.Group(); add(F); const yF = -1.49;
    for (const [x, z, w, h] of [[.55, 2.67, 1.12, .16], [.55, .98, 1.12, .14], [.04, 1.82, .14, 1.84], [1.06, 1.82, .14, 1.84]]) mk(new THREE.BoxGeometry(w, .2, h), dark, ol * .7, F).position.set(x, yF + .04, z);
    const inner = new THREE.Mesh(invGeo(new THREE.BoxGeometry(.94, 1.5, 1.58)), cel417('#4a4c52', '#15161a', '#2e3036', 0, plateTex(31, { grid: 2 }))); inner.position.set(.55, yF + .76, 1.83); add(inner); inner.userData.noCollide = true;
    o.hatchLamp = add(new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .04), flatM('#bfe8ff', 1.8))); o.hatchLamp.position.set(.55, -.4, 2.56); o.hatchLamp.layers.enable(2);
    o.hatchL = add(new THREE.PointLight(hex('#bfe0ff'), 0, 4, 1.6)); o.hatchL.position.set(.55, -.9, 2.3);
    for (let i = 0; i < 3; i++) mk(new THREE.BoxGeometry(.04, .04, .5), dark, 0).position.set(.23 + i * .32, -.35, 2.0);   // pipes on the inner wall
    const hz = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 44) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 22, h); c.lineTo(x + 22 + h, 0); c.lineTo(x + h, 0); c.fill(); }
      const r = rng(5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 10, 1 + r() * 4); } });
    o.hazard = hullDecal(hz, 1.4, .16, .55, .93, -1, .025);   // band under the sill (faces -Y)
    o.hingeG = new THREE.Group(); add(o.hingeG); o.hingeG.position.copy(o.hatchLocal).add(V3(0, -.03, 0));
    const doorM = paints[3]; mk(new THREE.BoxGeometry(.9, .08, 1.54).translate(0, 0, .77), doorM, ol * .8, o.hingeG);
    for (let i = 0; i < 5; i++) mk(new THREE.BoxGeometry(.78, .05, .05).translate(0, .06, .2 + i * .28), steel, 0, o.hingeG);   // treads on the inner face (up when open)
    for (const sx of [-.48, .48]) mk(new THREE.CylinderGeometry(.05, .05, .2, 8).rotateZ(Math.PI / 2).translate(sx * .9, 0, 0), dark, 0, o.hingeG);
    mk(new THREE.BoxGeometry(.16, .06, .08).translate(.3, -.06, 1.2), yel, 0, o.hingeG);   // the outer handle
    o.hatchTipLocal = V3(0, 0, 1.54); }
  // the scratched smiling-robot doodle, right of the hatch, scratched into the paint at chest height of a person on the lip
  o.doodle = hullDecal(texCanvas(512, 512, (c, w, h) => noxDoodle417(c, w, h)), .62, .62, 1.55, 1.95, -1);
  o.name = hullDecal(tkStencil('EXIT', { w: 512, h: 160, seed: 12, color: 'rgba(236,230,214,.95)' }), 1.0, .32, 3.1, 1.75, -1);
  o.name2 = hullDecal(tkStencil('EXIT', { w: 512, h: 160, seed: 13, color: 'rgba(236,230,214,.95)' }), 1.0, .32, 3.1, 1.75, 1);
  // ---------------------------------------------------------------- nacelles on stub pylons: intakes with fans, clamp bands, nozzles with blue glow + plume
  const glowTex = texCanvas(128, 128, (c, w) => { const g2 = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g2.addColorStop(0, 'rgba(235,250,255,1)'); g2.addColorStop(.35, 'rgba(90,170,255,.75)'); g2.addColorStop(1, 'rgba(20,60,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, w); });
  const plumeTex = texCanvas(64, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(1, 'rgba(220,245,255,.8)'); g2.addColorStop(.75, 'rgba(80,160,255,.4)'); g2.addColorStop(0, 'rgba(20,60,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  o.nacelles = [];
  for (const [sd, Rn, mat] of [[1, .72, olive], [-1, .62, greyR]]) { const g = new THREE.Group(); add(g); g.position.set(-2.6, sd * (2.25 + (Rn - .62) * .5), 2.45);
    const L = 4.8, prof = [[.0, -L / 2 - .05], [Rn * .78, -L / 2], [Rn * .9, -L / 2 + .25], [Rn * .92, -L / 2 + .9], [Rn, -.2], [Rn * .98, L / 2 - .7], [Rn * .9, L / 2 - .15], [Rn * .8, L / 2], [Rn * .72, L / 2 - .1]].map(([r, y]) => new THREE.Vector2(r, y));
    const nb = mk(new THREE.LatheGeometry(prof, 28).rotateZ(-Math.PI / 2), mat, ol, g);
    const fan = new THREE.Group(); g.add(fan); fan.position.x = L / 2 - .2;
    mk(new THREE.CircleGeometry(Rn * .7, 24).rotateY(Math.PI / 2), dark, 0, fan).position.x = -.05;
    for (let i = 0; i < 9; i++) { const bl = mk(new THREE.BoxGeometry(.03, Rn * .62, .1).translate(0, Rn * .33, 0), steel, 0, fan); bl.rotation.x = i / 9 * Math.PI * 2; bl.rotateY(.5); }
    mk(new THREE.SphereGeometry(Rn * .2, 10, 8).scale(1.4, 1, 1), dark, 0, fan);
    mk(new THREE.TorusGeometry(Rn * .8, .05, 8, 28).rotateY(Math.PI / 2), steel, ol * .5, g).position.x = L / 2;
    for (const bx of sd > 0 ? [-.9, .7] : [-1.3, -.2, .9]) mk(new THREE.TorusGeometry(Rn * 1.0, .045, 6, 28).rotateY(Math.PI / 2), sd > 0 ? rust : dark, 0, g).position.x = bx;
    mk(new THREE.TorusGeometry(Rn * .8, .07, 8, 28).rotateY(Math.PI / 2), dark, ol * .5, g).position.x = -L / 2;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(Rn * .76, 28).rotateY(-Math.PI / 2), flatM('#6fb8ff', 1.5)); disc.position.x = -L / 2 + .03; disc.layers.enable(2); g.add(disc);
    const cone = mk(new THREE.ConeGeometry(Rn * .3, .4, 14).rotateZ(Math.PI / 2), dark, 0, g); cone.position.x = -L / 2 - .05;
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false })); spr.position.x = -L / 2 - .25; spr.layers.enable(2); g.add(spr);
    const plume = new THREE.Mesh(new THREE.CylinderGeometry(Rn * .12, Rn * .7, 1, 20, 1, true).rotateZ(Math.PI / 2).translate(-.5, 0, 0), new THREE.MeshBasicMaterial({ map: plumeTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    plume.position.x = -L / 2; plume.layers.enable(2); g.add(plume);
    const Lt = new THREE.PointLight(hex('#5aa8ff'), 0, 9, 1.6); Lt.position.set(-L / 2 - .6, 0, -.6); g.add(Lt);
    // the pylon: a slanted box from the hull flank into the nacelle
    const py = mk(new THREE.BoxGeometry(1.6, 1.2, .24), paints[sd > 0 ? 5 : 1], ol * .7); py.position.set(-2.5, sd * 1.62, 2.4); py.rotation.x = sd * -.12;
    mk(new THREE.BoxGeometry(1.3, .5, .1), dark, 0).position.set(-2.6, sd * 1.7, 2.22);
    const run = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: sd > 0 ? 0x30ff60 : 0xff2a1a, toneMapped: false })); run.position.set(L / 2 - .1, sd * Rn * .95, 0); run.layers.enable(2); g.add(run);
    o.nacelles.push({ g, fan, disc, spr, plume, Lt, run, Rn, L }); }
  // ---------------------------------------------------------------- top clutter: crooked dorsal fin, antennae, dish, a strapped cargo pod, belly vents, pipes
  { const sh = new THREE.Shape([[0, 0], [1.5, 0], [.55, .95], [.1, 1.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const fin = mk(new THREE.ExtrudeGeometry(sh, { depth: .09, bevelEnabled: false }).translate(0, 0, -.045).rotateX(Math.PI / 2), paints[2], ol * .7); fin.position.set(-4.1, .15, 2.5); fin.rotation.x = .12;
    mk(new THREE.CylinderGeometry(.015, .02, 1.3, 5).rotateX(Math.PI / 2).translate(0, 0, .65), dark, 0).position.set(-1.0, .5, 2.95);
    mk(new THREE.CylinderGeometry(.012, .016, .8, 5).rotateX(Math.PI / 2).translate(0, 0, .4), dark, 0).position.set(-1.25, .62, 2.92);
    const top = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); top.position.set(-1.0, .5, 4.27); top.layers.enable(2); add(top); o.topLight = top;
    const dish = mk(new THREE.SphereGeometry(.32, 16, 8, 0, Math.PI * 2, 0, Math.PI * .35).rotateX(Math.PI / 2), steel, ol * .5); dish.position.set(.1, -.55, 3.05); dish.rotation.set(-.5, .3, 0); dish.material = steel;
    mk(new THREE.CylinderGeometry(.04, .05, .3, 6).rotateX(Math.PI / 2), dark, 0).position.set(.1, -.5, 2.92);
    const pod = mk(new THREE.BoxGeometry(1.5, .7, .55), paints[0], ol * .7); pod.position.set(-.3, 1.25, 2.78); pod.rotation.x = -.45;
    for (const px of [-.8, .2]) { const st = mk(new THREE.BoxGeometry(.08, .78, .6), dark, 0); st.position.set(-.3 + px + .25, 1.25, 2.78); st.rotation.x = -.45; }
    for (let i = 0; i < 5; i++) mk(new THREE.BoxGeometry(.5, .06, .04), dark, 0).position.set(-2.8 + i * .22, 0, .86);   // belly vent louvres
    const exP = mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-3.8, -1.05, 2.7), V3(-2.6, -1.35, 2.55), V3(-1.4, -1.45, 2.45), V3(-1.2, -1.42, 2.75)]), 20, .05, 6), rust, ol * .4);
    for (const [x, y, z] of [[-3.6, -.9, 1.18], [-3.3, -.98, 1.18], [-3.0, -1.05, 1.18]]) mk(new THREE.CylinderGeometry(.06, .06, .25, 8).rotateZ(Math.PI / 2), dark, 0).position.set(x, y, z); }
  // ---------------------------------------------------------------- landing gear: nose + two mains, each pivots at the belly and folds backward
  o.gear = [];
  for (const [x, y] of [[3.0, 0], [-1.6, 1.2], [-1.6, -1.2]]) { const s = secAt(x), zt = s.z - s.hb * (y === 0 ? .92 : .8), pv = new THREE.Group(); add(pv); pv.position.set(x, y * .82, zt);
    const hou = mk(new THREE.CylinderGeometry(.13, .15, .45, 10).rotateX(Math.PI / 2).translate(0, 0, -.2), dark, ol * .6, pv);
    const pis = mk(new THREE.CylinderGeometry(.07, .07, 1, 8).rotateX(Math.PI / 2).translate(0, 0, -.5), steel, ol * .5, pv);
    const foot = new THREE.Group(); pv.add(foot); mk(new THREE.CylinderGeometry(.34, .38, .09, 16).rotateX(Math.PI / 2).translate(0, 0, .045), dark, ol * .6, foot);
    mk(new THREE.BoxGeometry(.1, .1, .22).translate(0, 0, .14), yel, 0, foot);
    const brace = mk(new THREE.CylinderGeometry(.035, .035, 1, 6).rotateX(Math.PI / 2).translate(0, 0, -.5), dark, 0, pv);
    o.gear.push({ pv, pis, foot, brace, zt }); }
  // ---------------------------------------------------------------- per frame
  const tmp = V3();
  N.update = (t, s = {}) => {
    const hatch = clamp(s.hatch ?? 0, 0, 1), eng = clamp(s.engine ?? 0, 0, 1), gear = clamp(s.gear ?? 1, 0, 1), sh = s.shake ?? 0;
    o.hingeG.rotation.x = hatch * 1.75; o.hatchL.intensity = 2.2 * hatch; o.hatchLamp.material.color.set('#bfe8ff').multiplyScalar(.4 + 1.4 * Math.min(1, hatch * 3));
    for (const n of o.nacelles) { const fl = 1 + .08 * Math.sin(t * 41 + n.Rn * 9) + .05 * Math.sin(t * 17); n.fan.rotation.x = t * (2 + 30 * eng);
      n.disc.material.color.set('#6fb8ff').multiplyScalar(.25 + 1.1 * eng * fl); n.spr.scale.setScalar(n.Rn * (1 + 1.5 * eng * fl)); n.spr.material.opacity = Math.min(.8, eng);
      n.plume.scale.set(.3 + 2.2 * eng * fl, 1, 1); n.plume.material.opacity = .7 * Math.min(1, eng * 1.5); n.plume.visible = eng > .03; n.Lt.intensity = 14 * eng * fl; }
    o.topLight.material.color.setScalar(((t * 1.1) % 1) < .15 ? 2 : .25);
    for (const n of o.nacelles) n.run.material.color.set(n.g.position.y > 0 ? '#30ff60' : '#ff2a1a').multiplyScalar(((t * .9 + (n.g.position.y > 0 ? .5 : 0)) % 1) < .5 ? 1.6 : .35);
    // gear: first half compresses the leg, second half folds it back into the belly
    for (const G of o.gear) { const ext = clamp(gear * 2 - 1, 0, 1), fold = 1 - clamp(gear * 2, 0, 1), Lfull = G.zt - .09, L = Lfull * (.4 + .6 * ext);
      G.pis.scale.z = L; G.foot.position.z = -L - .09; G.brace.scale.z = L * .9; G.brace.rotation.y = .38; G.brace.position.x = .02; G.pv.rotation.y = -fold * 1.45; }
    body.position.set(sh * Math.sin(t * 61), sh * Math.sin(t * 47 + 1), sh * .6 * Math.sin(t * 53 + 2)); body.rotation.set(sh * .25 * Math.sin(t * 37), sh * .15 * Math.sin(t * 29), 0);
  };
  N.hatch = () => { body.updateMatrixWorld(true); return body.localToWorld(o.hatchLocal.clone()); };
  N.hatchTip = () => { o.hingeG.updateMatrixWorld(true); return o.hingeG.localToWorld(o.hatchTipLocal.clone()); };
  N.inside = () => { body.updateMatrixWorld(true); return body.localToWorld(V3(.55, -.85, 1.15)); };
  N.nozzles = () => o.nacelles.map(n => { n.g.updateMatrixWorld(true); return n.g.localToWorld(V3(-n.L / 2, 0, 0)); });
  N.secAt = secAt;
  root.scale.setScalar(opt.scale || 1);
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !m.material.isShaderMaterial && !m.layers.isEnabled(2)) m.layers.enable(1); });
  N.update(0, {});
  return N;
}
