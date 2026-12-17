// sets/thousand_steps.js: thousand_steps, the endless stone stair down the temple mountain (monk_crush c01_s015, c01_s019 plate 2, c06_s016,
// c07_s001, c12_s028; film/monk_crush/shots/BIBLE.md §4, anchor 7). Include sets/tartarus/kit.js first (SK.build: one root group), then this file.
// NO red cable car here (chunk 7's joke is added by its own chunk). Generic temple, no real deity or script (BIBLE §8).
//
// Clutter list (written first): the peak plateau: raked-gravel courtyard on a stone retaining wall, a low white wall with a dark tile cap,
//   the MAIN HALL with its screens slid open (warm dim interior), two side halls, the BELL FRAME with the great bronze bell (open frame: the
//   bell reads from above), stone lanterns, a maple, pines on the rim; the GREAT GATE at the head of the stair: two massive lacquered
//   posts, heavy doors standing open with iron rings, a two-tier roof with upturned eaves, every roof edged in gold that catches the sun;
//   the STAIR: 1,000 grey stone steps (worn treads, moss in the joints) snaking down the ridge, a white number carved on every tenth
//   riser (1000 at the gate, 990, 980 ... 10), stone lanterns every hundred steps; pine forest on the ridge and the flanks, rocks;
//   crows on the pines (they lift off); far away a waterfall glinting down a cliff; a sea of mist filling the valleys; two ranges of far
//   peaks fading blue; a warm low sun over the mist sea, a sky from gold at the horizon to cool blue.
// Live (deterministic in t): three mist layers drift at different speeds, the waterfall streams and glints, crows lift off at tCrows,
//   pines sway a hair, sun glints along the gold roof edges.
// Depth layers: 1 temple roofs and gate, 2 stair with pines and lanterns, 3 the mountain flanks, 4 the mist sea, 5 far peaks with the
//   waterfall, 6 farthest range, 7 sky and sun.
//
// Plan (Z up, metres): the peak plateau top z = ZT 220, courtyard x -36..42, y -28..28; the gate at x -38 facing -X (the stair runs
//   downhill toward -X); bell frame at (6, 9); main hall x 20..40 with its open front at x 20 facing -X (the crane starts there).
//   Stair centre line: a Catmull-Rom spline of ten switchback legs (+-24 m in Y) from (-40, 0) down to (-334, 0); 1,000 steps by arc length,
//   step n (1 at the bottom, 1000 at the gate) has its tread top at z = ZT * n / 1000. Mist sea tops at z 55-75 swallow the lower third.
//   Sun: low (12 deg) from the west-north-west over the mist sea (screen left of the c01_s015 end frame), pine shadows fall across the steps.
// API: const TS = buildThousandSteps(); TS.group; TS.show(v); TS.env(); TS.live(t); TS.stepPoint(n) -> { pos (tread centre, top), heading
//   (yaw of the UPHILL direction, Kirito HOME convention: faces (cos, sin)), up (unit uphill tangent incl. slope), rise, run };
//   TS.crows(tLift) sets the lift-off time; TS.crane(u) -> [pos, target, lens] for c01_s015 (u 0..1, eased inside); TS.cams; TS.anchors.
function buildThousandSteps() {
  const PI = Math.PI, ZT = 220, NSTEP = 1000, R = rng(1000), S = { tCrows: 1e9 };
  const SUNDIR = V3(-.86, .44, .21).normalize();   // toward the sun: low (12 deg) in the west-north-west, screen left of the crane end frame
  // ---------------------------------------------------------------- stair centre line (xy) and step frames
  // switchbacks: ten legs zigzag across the ridge (+-24 m) so the stair reads as a white zigzag from afar
  const CTRL = [[-40, 0], [-50, -4], [-72, -24], [-100, 22], [-128, -24], [-156, 22], [-184, -24], [-212, 22], [-240, -22], [-266, 20], [-292, -18], [-318, 10], [-334, 0]];
  const curve = new THREE.CatmullRomCurve3(CTRL.map(([x, y]) => V3(x, y, 0)), false, 'centripetal');
  const LEN = curve.getLength(), RUN = LEN / NSTEP, RISE = ZT / NSTEP;
  const stepCache = new Map();
  function stepPoint(n) {   // n in 1..1000 (fractions allowed for walking)
    const nn = clamp(n, 0, NSTEP); if (stepCache.has(nn)) return stepCache.get(nn);
    const u = clamp((NSTEP - nn) / NSTEP, 0, 1), p = curve.getPointAt(u), tdown = curve.getTangentAt(u);
    const heading = Math.atan2(-tdown.y, -tdown.x), up = V3(-tdown.x * RUN, -tdown.y * RUN, RISE).normalize();
    const res = { pos: V3(p.x, p.y, ZT * nn / NSTEP), heading, up, rise: RISE, run: RUN }; if (Number.isInteger(nn)) stepCache.set(nn, res); return res; }
  // ---------------------------------------------------------------- terrain height: plateau + a ridge carrying the stair + flanks + noise
  const PS = []; for (let i = 0; i <= 400; i++) { const u = i / 400, p = curve.getPointAt(u); PS.push([p.x, p.y, ZT * (1 - u)]); }
  const hsh = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(hsh(xi, yi), hsh(xi + 1, yi), u), lerp(hsh(xi, yi + 1), hsh(xi + 1, yi + 1), u), v); };
  const fbm = (x, y) => vn(x, y) * .5 + vn(x * 2.1, y * 2.1) * .25 + vn(x * 4.3, y * 4.3) * .125 + vn(x * 8.7, y * 8.7) * .0625;
  const inYard = (x, y) => x > -37 && x < 43 && Math.abs(y) < 29;
  function height(x, y) {
    let best = -1e9, dmin = 1e9;
    for (let i = 0; i < PS.length; i += 2) { const [px, py, pz] = PS[i], d = Math.hypot(x - px, y - py); if (d < dmin) dmin = d; const v = pz - .3 - Math.max(0, d - 2.2) * .95 - Math.max(0, d - 18) * .35; if (v > best) best = v; }
    const dPeak = Math.hypot(Math.max(0, Math.abs(x - 3) - 40), Math.max(0, Math.abs(y) - 29)), peak = ZT - .2 - Math.max(0, dPeak) * 1.05 - Math.max(0, dPeak - 15) * .5;
    let h = Math.max(best, peak), n = (fbm(x * .02, y * .02) - .45) * 34 + (fbm(x * .09, y * .09) - .5) * 6;
    const keep = Math.min(1, dmin / 9) * Math.min(1, Math.max(0, dPeak - 1) / 8);   // no noise on the stair bed and the plateau
    h += n * keep * (h > 20 ? 1 : .5);
    return Math.max(h, -20 + n * .3); }
  const api = SK.build('thousand_steps', root => {
    const { rep, B } = SK, C = SK.col, Mt = SK.mat;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    // ---------------------------------------------------------------- textures
    const stoneT = texCanvas(512, 512, (c, w, h) => { const r = rng(1001); c.fillStyle = '#e2ddd0'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 16000, .13, r);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < .5 ? '70,90,50' : '60,58,52'},${.08 + r() * .14})`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 40, 4 + r() * 18, r() * 3, 0, 7); c.fill(); }
      for (let k = 0; k < 8; k++) { c.strokeStyle = 'rgba(40,38,34,.35)'; c.lineWidth = 1.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
      const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, 'rgba(255,255,255,.12)'); gg.addColorStop(.5, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(60,80,40,.25)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    const gravelT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(1002); c.fillStyle = '#cfc8b8'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 40000, .12, r);
      c.strokeStyle = 'rgba(120,110,95,.45)'; c.lineWidth = 2; for (let y = 6; y < h; y += 12) { c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x * .01 + y * .02) * 2); c.stroke(); } });
    const plasterT = SK.T.plaster('#e8e0cc', 1003), woodT = SK.T.wood('#6a3a22', 1004, 4);
    const tileT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#6a7486'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { const gg = c.createLinearGradient(x, 0, x + 16, 0); gg.addColorStop(0, 'rgba(255,255,255,.14)'); gg.addColorStop(.5, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = gg; c.fillRect(x, 0, 16, h); }
      for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, y, w, 3); } });
    const rockGeoBasin = () => { const G = new THREE.IcosahedronGeometry(1, 2), P = G.attributes.position, r = rng(1030); for (let i = 0; i < P.count; i++) { const v = V3(P.getX(i), P.getY(i), P.getZ(i)), k = 1 + .12 * Math.sin(v.x * 5 + v.y * 3) + (r() - .5) * .06; P.setXYZ(i, v.x * .9 * k, v.y * .8 * k, v.z * .45 * k); } G.computeVertexNormals(); return G; };
    const strokesT2 = () => texCanvas(280, 160, (c, w, h) => { const r = rng(1031); c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a1a10'; c.lineCap = 'round'; for (let k = 0; k < 9; k++) { c.lineWidth = 3 + r() * 6; c.beginPath(); const x = 20 + (k % 5) * 52, y = 20 + Math.floor(k / 5) * 70; c.moveTo(x, y); c.quadraticCurveTo(x + 20, y + 20, x + 6, y + 50); c.stroke(); } c.fillStyle = '#b83a2a'; c.beginPath(); c.arc(w - 30, h - 30, 12, 0, 7); c.fill(); });
    // ---------------------------------------------------------------- materials
    const stone = Mt(rep(stoneT, 1, 1), '#7a7c8c', { mid: '#a4a4ac' }), gravel = Mt(rep(gravelT, 6, 4), '#6a6a78', { mid: '#a09a94' });
    const plaster = Mt(plasterT, '#7a7a86', { mid: '#b0aaa0' }), wood = Mt(rep(woodT, 1, 1), '#3a2a2a', { mid: '#5a3a30' }), lacq = C('#8a2a1e', '#2e0c0a', '#5a1a14');
    const tile = Mt(rep(tileT, 4, 2), '#3a4256', { mid: '#5a6478' }), gold = C('#ffd36a', '#8a5a1a', '#c8902a', .6), bronze = C('#7a6a3a', '#2a2418', '#54482a', .4);
    const pineM = C('#3e6a48', '#142a24', '#24443a'), trunkM = C('#5a3a2a', '#1e140e'), rockM = C('#8a8478', '#34343c', '#5a5a60');
    // ---------------------------------------------------------------- terrain (vertex colours: forest green, rock on the steep parts, sun-warm tops)
    { const X0 = -440, X1 = 140, Y0 = -260, Y1 = 260, NX = 194, NY = 174, geo = new THREE.PlaneGeometry(X1 - X0, Y1 - Y0, NX, NY), P = geo.attributes.position, col = new Float32Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { const x = P.getX(i) + (X0 + X1) / 2, y = P.getY(i) + (Y0 + Y1) / 2; let z = height(x, y); if (inYard(x, y)) z = Math.min(z, ZT - .4); P.setXYZ(i, x, y, z); }
      geo.computeVertexNormals(); const N = geo.attributes.normal;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), nz = N.getZ(i), z = P.getZ(i), steep = clamp((.6 - nz) / .25, 0, 1), n = fbm(x * .05, y * .05), hi = clamp((z - 60) / 160, 0, 1);
        let dmin = 1e9; for (let k = 0; k < PS.length; k += 2) { const d = Math.abs(x - PS[k][0]) + Math.abs(y - PS[k][1]); if (d < dmin) dmin = d; }
        let r = lerp(.26, .4, n), g2 = lerp(.44, .56, n), b = lerp(.3, .36, n); r = lerp(r, .5, steep); g2 = lerp(g2, .46, steep); b = lerp(b, .42, steep);
        const shoulder = clamp((6.5 - dmin) / 3, 0, 1); r = lerp(r, .74, shoulder); g2 = lerp(g2, .7, shoulder); b = lerp(b, .6, shoulder);
        if (z < 55) { const mz = clamp((55 - z) / 25, 0, 1); r = lerp(r, .62, mz); g2 = lerp(g2, .68, mz); b = lerp(b, .8, mz); }
        col[i * 3] = r * (1 + .08 * hi); col[i * 3 + 1] = g2; col[i * 3 + 2] = b; }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const m = cel417('#ffffff', '#3c4566', '#68708e'); m.vertexColors = true;
      const terr = new THREE.Mesh(geo, m); terr.receiveShadow = true; terr.castShadow = false; NC(terr); scene.add(terr); S.terrain = terr; }   // no terrain self-shadow (acne): pines, steps and buildings cast
    // ---------------------------------------------------------------- the stair: instanced step blocks + curbs, numbered risers, lanterns
    { const geo = new THREE.BoxGeometry(1, 1, 1), N = NSTEP, steps = new THREE.InstancedMesh(geo, stone, N), hull = new THREE.InstancedMesh(geo, inkMat(.012), N), curbs = new THREE.InstancedMesh(geo, C('#bcb8aa', '#4a4c56', '#7a7a80'), N * 2);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = V3(), pos = V3();
      for (let n = 1; n <= N; n++) { const sp = stepPoint(n), wd = 3.2 + .25 * Math.sin(n * .37), hh = 1.1;
        e.set(0, 0, sp.heading); q.setFromEuler(e); pos.copy(sp.pos).add(V3(0, 0, -hh / 2)).addScaledVector(V3(Math.cos(sp.heading), Math.sin(sp.heading), 0), -RUN * .5);   // tread spans from the riser uphill
        sc.set(RUN * 1.04, wd, hh); m4.compose(pos, q, sc); steps.setMatrixAt(n - 1, m4); hull.setMatrixAt(n - 1, m4);
        for (const s of [-1, 1]) { const cp = pos.clone().add(V3(-Math.sin(sp.heading) * s * (wd / 2 + .18), Math.cos(sp.heading) * s * (wd / 2 + .18), .16)); m4.compose(cp, q, V3(RUN * 1.06, .36, hh + .32)); curbs.setMatrixAt((n - 1) * 2 + (s > 0 ? 1 : 0), m4); } }
      steps.castShadow = curbs.castShadow = true; steps.receiveShadow = curbs.receiveShadow = true; scene.add(steps, hull, curbs); S.steps = steps;
      // white carved numbers on every tenth riser (1000 at the gate): one atlas, one small plane per number
      const atlas = texCanvas(2048, 2048, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '900 120px "DejaVu Sans", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        for (let i = 0; i < 100; i++) { const cx = (i % 10) * 204.8 + 102.4, cy = Math.floor(i / 10) * 204.8 + 102.4, txt = String((i + 1) * 10); c.save(); c.translate(cx, cy); c.scale(txt.length > 3 ? .62 : .82, 1.2);
          c.fillStyle = 'rgba(40,36,30,.55)'; c.fillText(txt, 3, 4); c.fillStyle = '#f6f3ea'; c.fillText(txt, 0, 0); c.restore(); } });
      const numM = new THREE.MeshBasicMaterial({ map: atlas, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, color: hex('#e8e4da') });
      for (let i = 0; i < 100; i++) { const n = (i + 1) * 10, sp = stepPoint(n), g2 = new THREE.PlaneGeometry(1.3, .2 * 1.25), uv = g2.attributes.uv, cx = i % 10, cy = Math.floor(i / 10);
        for (let k = 0; k < uv.count; k++) uv.setXY(k, (cx + uv.getX(k)) / 10, 1 - (cy + 1 - uv.getY(k)) / 10);
        const pl = new THREE.Mesh(g2, numM), fwd = V3(Math.cos(sp.heading), Math.sin(sp.heading), 0); pl.position.copy(sp.pos).addScaledVector(fwd, -RUN - .01).add(V3(0, 0, -RISE * .5)); pl.up.set(0, 0, 1); pl.lookAt(pl.position.clone().sub(fwd)); pl.renderOrder = 3; scene.add(pl);
        const tread = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9 * 1.0), numM); }   // (risers only; treads stay plain stone)
      // stone lanterns every hundred steps, both sides
      for (let n = 100; n < 1000; n += 100) { const sp = stepPoint(n); for (const s of [-1, 1]) { const off = V3(-Math.sin(sp.heading) * s * 2.5, Math.cos(sp.heading) * s * 2.5, 0), b = sp.pos.clone().add(off);
          B(.5, .5, .25, stone, [b.x, b.y, b.z + .12]); B(.18, .18, .8, stone, [b.x, b.y, b.z + .6]); B(.48, .48, .32, stone, [b.x, b.y, b.z + 1.15]); const cap = M(new THREE.ConeGeometry(.45, .3, 4).rotateX(PI / 2), stone, .006); cap.position.set(b.x, b.y, b.z + 1.46); cap.rotation.z = sp.heading + PI / 4; } } }
    // ---------------------------------------------------------------- pines: instanced trunks + three-cone crowns, along the stair and over the slopes
    // mountain pines: crooked trunks with flat cloud-like needle pads (three seeded variants, jittered low-poly pads read as painted clumps)
    const merge = list => { const pos = [], nor = []; for (const g0 of list) { const gi = g0.index ? g0.toNonIndexed() : g0; gi.computeVertexNormals(); const P = gi.attributes.position, Nn = gi.attributes.normal; for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i)); } }
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g2; };
    const pineVariant = seed => { const r = rng(seed), lean = (r() - .5) * .8, bend = (r() - .5) * 1.2, H = 6.5 + r() * 2.5, spine = []; for (let i = 0; i <= 6; i++) { const u = i / 6; spine.push(V3(lean * u * u * 1.5 + Math.sin(u * 3 + seed) * .25 * bend, Math.cos(u * 2.4 + seed) * .25 * bend, u * H)); }
      const trunk = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spine), 12, .2, 6, false); const P0 = trunk.attributes.position; for (let i = 0; i < P0.count; i++) { const z = P0.getZ(i), k = 1.35 - .6 * z / H; const c = spine[Math.min(6, Math.round(z / H * 6))]; P0.setXYZ(i, c.x + (P0.getX(i) - c.x) * k, c.y + (P0.getY(i) - c.y) * k, z); }
      const pads = []; const nP = 6 + Math.floor(r() * 3);
      for (let k = 0; k < nP; k++) { const u = .35 + .65 * k / (nP - 1), c = new THREE.CatmullRomCurve3(spine).getPoint(Math.min(1, u)), a = r() * 7, out = (1 - u) * 1.1 + .25, sx = .6 + (1 - u) * .9 + r() * .3;
        const pd = new THREE.IcosahedronGeometry(1, 1), P = pd.attributes.position; for (let i = 0; i < P.count; i++) { const j = .8 + .4 * Math.abs(Math.sin(P.getX(i) * 7.1 + P.getY(i) * 5.3 + seed + k)); P.setXYZ(i, P.getX(i) * sx * j, P.getY(i) * sx * .85 * j, P.getZ(i) * (.32 + .1 * j) * (k === nP - 1 ? 1.6 : 1)); }
        pd.rotateZ(a).translate(c.x + Math.cos(a) * out, c.y + Math.sin(a) * out, c.z + .2); pads.push(pd); }
      return { crown: merge(pads), trunk: merge([trunk]) }; };
    const PV = [pineVariant(11), pineVariant(23), pineVariant(37)];
    {
      const spots = [];
      for (let n = 6; n < 1000; n += 1) { if (R() > .55) continue; const sp = stepPoint(n), s = R() < .5 ? -1 : 1, d = 5.2 + R() * 9, x = sp.pos.x - Math.sin(sp.heading) * s * d, y = sp.pos.y + Math.cos(sp.heading) * s * d; spots.push([x, y, .7 + R() * .7]); }
      for (let i = 0; i < 5200; i++) { const x = lerp(-430, 130, R()), y = lerp(-250, 250, R()), h0 = height(x, y); if (h0 < 35 || inYard(x, y)) continue; let dmin = 1e9; for (let k = 0; k < PS.length; k += 4) dmin = Math.min(dmin, Math.hypot(x - PS[k][0], y - PS[k][1])); if (dmin < 4.2) continue; spots.push([x, y, .8 + R() * .9]); }
      for (const [x, y, k] of [[-34, -26, 1.4], [-34, 27, 1.3], [44, -24, 1.5], [44, 22, 1.2], [-20, -31, 1.1], [30, 31, 1.3]]) spots.push([x, y, k]);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(); S.pines = [];
      PV.forEach((pv, vi) => { const mine = spots.filter((_, i) => i % 3 === vi), N = mine.length, cr = new THREE.InstancedMesh(pv.crown, pineM, N), crH = new THREE.InstancedMesh(pv.crown, inkMat(.05), N), tr = new THREE.InstancedMesh(pv.trunk, trunkM, N), trH = new THREE.InstancedMesh(pv.trunk, inkMat(.03), N);
        mine.forEach(([x, y, k], i) => { const z = height(x, y) - .3; q.setFromEuler(new THREE.Euler((R() - .5) * .08, (R() - .5) * .08, R() * 7)); m4.compose(V3(x, y, z), q, V3(k * (.85 + R() * .3), k * (.85 + R() * .3), k)); cr.setMatrixAt(i, m4); crH.setMatrixAt(i, m4); tr.setMatrixAt(i, m4); trH.setMatrixAt(i, m4); S.pines.push({ x, y, z, k }); });
        cr.castShadow = tr.castShadow = true; cr.receiveShadow = tr.receiveShadow = true; scene.add(cr, crH, tr, trH); });
      // rocks
      const rockGeoV = seed => { const G = new THREE.IcosahedronGeometry(1, 2), P = G.attributes.position, r = rng(seed), bumps = Array.from({ length: 9 }, () => [V3(r() - .5, r() - .5, r() - .5).normalize(), (r() - .3) * .35]);
        for (let i = 0; i < P.count; i++) { const v = V3(P.getX(i), P.getY(i), P.getZ(i)).normalize(); let k = 1; for (const [d, a] of bumps) k += a * Math.max(0, v.dot(d)) ** 3; k *= v.z > .2 ? 1 - (v.z - .2) * .35 : 1; P.setXYZ(i, v.x * k, v.y * k, v.z * k); } G.computeVertexNormals(); return G; };
      const rkS = Array.from({ length: 3 }, (_, vi) => { const G = rockGeoV(70 + vi), rk = new THREE.InstancedMesh(G, rockM, 90), rkH = new THREE.InstancedMesh(G, inkMat(.04), 90); rk.castShadow = rk.receiveShadow = true; scene.add(rk, rkH); return [rk, rkH]; });
      for (let i = 0; i < 270; i++) { const n = 5 + Math.floor(R() * 990), sp = stepPoint(n), s2 = R() < .5 ? -1 : 1, d = 2.9 + R() * 14, x = sp.pos.x - Math.sin(sp.heading) * s2 * d, y = sp.pos.y + Math.cos(sp.heading) * s2 * d, k = .4 + R() * 1.6;
        m4.compose(V3(x, y, height(x, y) - k * .25), new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - .5) * .4, (R() - .5) * .4, R() * 7)), V3(k * 1.3, k, k * .75)); const [rk, rkH] = rkS[i % 3]; rk.setMatrixAt(Math.floor(i / 3), m4); rkH.setMatrixAt(Math.floor(i / 3), m4); }
      // moss tufts in the step joints and at the curbs; short stone posts on every tenth step
      const tuftG = new THREE.IcosahedronGeometry(1, 0), tf = new THREE.InstancedMesh(tuftG, C('#5a8a4a', '#1e3a22', '#3a6236'), 900);
      for (let i = 0; i < 900; i++) { const n = 2 + Math.floor(R() * 996), sp = stepPoint(n), s2 = R() < .5 ? -1 : 1, d = 1.3 + R() * .5, x = sp.pos.x - Math.sin(sp.heading) * s2 * d, y = sp.pos.y + Math.cos(sp.heading) * s2 * d, k = .08 + R() * .12;
        m4.compose(V3(x, y, sp.pos.z + .01), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, R() * 7)), V3(k * 1.6, k * 1.2, k * .6)); tf.setMatrixAt(i, m4); } tf.receiveShadow = true; scene.add(tf);
      const postG = new THREE.CylinderGeometry(.14, .17, .9, 8).rotateX(PI / 2), pst = new THREE.InstancedMesh(postG, stone, 200), pstH = new THREE.InstancedMesh(postG, inkMat(.012), 200);
      for (let i = 0; i < 100; i++) { const sp = stepPoint((i + 1) * 10); for (const s2 of [-1, 1]) { const d = 1.95, x = sp.pos.x - Math.sin(sp.heading) * s2 * d, y = sp.pos.y + Math.cos(sp.heading) * s2 * d; m4.compose(V3(x, y, sp.pos.z + .45), q.setFromEuler(new THREE.Euler(0, 0, sp.heading)), V3(1, 1, 1)); pst.setMatrixAt(i * 2 + (s2 > 0 ? 1 : 0), m4); pstH.setMatrixAt(i * 2 + (s2 > 0 ? 1 : 0), m4); } }
      pst.castShadow = true; scene.add(pst, pstH);
    }
    // ---------------------------------------------------------------- the temple on the peak
    const yard = B(80, 58, 3, gravel, [3, 0, ZT - 1.5], 0); NC(yard);
    for (const [x, y, w, d] of [[3, -29.4, 81, .8], [3, 29.4, 81, .8], [43.4, 0, .8, 59.6]]) NC(B(w, d, 1.4, plaster, [x, y, ZT + .7], .01));
    for (const [x, y, w, d] of [[3, -29.4, 81.6, 1.2], [3, 29.4, 81.6, 1.2], [43.4, 0, 1.2, 60.4]]) NC(B(w, d, .25, tile, [x, y, ZT + 1.5], .008));
    for (const s of [-1, 1]) { NC(B(.8, 22, 1.4, plaster, [-37.4, s * 18.4, ZT + .7], .01)); NC(B(1.2, 22.4, .25, tile, [-37.4, s * 18.4, ZT + 1.5], .008)); }
    // flagstone path gate -> bell -> hall
    for (let x = -34; x < 20; x += 1.6) NC(B(1.5, 3.2, .08, stone, [x, 0, ZT + .04], .004));
    // hip roof with upturned corners and a gold rim: two stacked frustums (steep upper, flared lower), gold tubes on the eaves and ridge
    const roofGeo = (w, d, h, ov) => { const s0 = [w / 2 + ov, d / 2 + ov], s1 = [w / 2 - .1, d / 2 - .1], s2 = [Math.max(.2, w / 2 - d / 2 + .4), .25], z0 = 0, z1 = h * .32, z2 = h;
      const ring = (s, z, lift) => [[-s[0], -s[1], z + lift], [s[0], -s[1], z + lift], [s[0], s[1], z + lift], [-s[0], s[1], z + lift]];
      const r0 = ring(s0, z0, 0).map((p, i) => [p[0], p[1], p[2] + .55]), r0m = [[0, -s0[1], z0], [s0[0], 0, z0], [0, s0[1], z0], [-s0[0], 0, z0]], r1 = ring(s1, z1, 0), r2 = ring(s2, z2, 0);
      const pos = [], tri = (a, b, c) => pos.push(...a, ...b, ...c);
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, a = r0[i], b = r0[j], m = r0m[i], c = r1[i], d2 = r1[j]; tri(a, m, c); tri(m, d2, c); tri(m, b, d2); const e = r2[i], f = r2[j]; tri(c, d2, f); tri(c, f, e); }
      tri(r2[0], r2[1], r2[2]); tri(r2[0], r2[2], r2[3]);
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.computeVertexNormals(); return { g2, r0, r0m, r2 }; };
    S.goldEdges = [];
    const roof = (cx, cy, cz, w, d, h, ov, rot = 0) => { const { g2, r0, r0m, r2 } = roofGeo(w, d, h, ov), grp = new THREE.Group(); grp.position.set(cx, cy, cz); grp.rotation.z = rot;
      const rm = M(g2, tile, .03); rm.material = dbl(tile); grp.add(rm);
      const edge = []; for (let i = 0; i < 4; i++) edge.push(r0[i], r0m[i]); edge.push(r0[0]);
      const tube = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge.map(p => V3(...p)), true, 'catmullrom', .2), 80, .14, 6, true), gold, .01); grp.add(tube);
      const ridge = M(new THREE.TubeGeometry(new THREE.LineCurve3(V3(r2[0][0], 0, r2[0][2] + .15), V3(r2[1][0], 0, r2[1][2] + .15)), 4, .2, 6), gold, .01); grp.add(ridge);
      for (const e of [r2[0], r2[1]]) { const fin = M(new THREE.ConeGeometry(.35, 1.4, 6).rotateX(PI / 2), gold, .01); fin.position.set(e[0], 0, e[2] + .7); fin.rotation.y = Math.sign(e[0]) * .5; grp.add(fin); }
      scene.add(grp); NC(grp); S.goldEdges.push(tube, ridge); return grp; };
    const hall = (x0, x1, y0, y1, hW, roofH, openFront) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, d = y1 - y0;
      NC(B(w + 1.2, d + 1.2, .9, stone, [cx, cy, ZT + .45], .01));
      for (let x = x0; x <= x1 + .01; x += w / 6) for (const y of [y0, y1]) NC(B(.5, .5, hW, lacq, [x, y, ZT + .9 + hW / 2], .01));
      for (let y = y0; y <= y1 + .01; y += d / 4) NC(B(.5, .5, hW, lacq, [x1, y, ZT + .9 + hW / 2], .01));
      NC(B(.3, d, hW * .9, plaster, [x1, cy, ZT + .9 + hW * .45], .01)); for (const y of [y0, y1]) NC(B(w, .3, hW * .55, plaster, [cx, y, ZT + .9 + hW * .28], .01));
      for (const y of [y0, y1]) NC(B(w, .5, .6, wood, [cx, y, ZT + .9 + hW - .3], .01)); NC(B(.5, d, .6, wood, [x0, cy, ZT + .9 + hW - .3], .01));
      if (openFront) { const inner = plane(d - 1, hW - .8, new THREE.MeshBasicMaterial({ color: hex('#5a3418') }), V3(x0 + 3, cy, ZT + .9 + (hW - .8) / 2), V3(-1, 0, 0)); NC(inner);
        const glowP = plane(d - 3, hW * .5, new THREE.MeshBasicMaterial({ color: hex('#c8823a') }), V3(x0 + 2.9, cy, ZT + .9 + hW * .3), V3(-1, 0, 0)); NC(glowP);
        for (let k = 0; k < 4; k++) { const y = y0 + .8 + k * 1.2; NC(B(1.1, .08, hW - .9, wood, [x0 + .4, y, ZT + .9 + (hW - .9) / 2], .004)); }   // the slid-open screens stacked at one side
        for (const s of [-1, 1]) NC(B(.4, d / 2 - 4, hW - .6, plaster, [x0 + .2, cy + s * (d / 4 + 2), ZT + .9 + (hW - .6) / 2], .01));
        NC(B(1.2, d + 1, .2, wood, [x0 - .3, cy, ZT + 1.0], .006)); NC(B(w, d, .06, Mt(rep(woodT, 6, 4), '#3a2a2a', { mid: '#5a3a30' }), [cx, cy, ZT + .93], .004)); }
      else NC(B(.3, d, hW * .9, plaster, [x0, cy, ZT + .9 + hW * .45], .01));
      roof(cx, cy, ZT + .9 + hW, w, d, roofH, 3); };
    hall(20, 40, -9, 9, 6, 7.5, true); hall(-20, -6, -26, -17, 4.2, 4.5, false); hall(-20, -6, 17, 26, 4.2, 4.5, false);
    // the bell frame (open) and the great bronze bell
    { const bx = 6, by = 9; for (const [dx, dy] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) NC(B(.4, .4, 5.4, lacq, [bx + dx, by + dy, ZT + 2.7], .01));
      for (const dy of [-2, 2]) NC(B(4.6, .45, .45, wood, [bx, by + dy, ZT + 5.2], .01)); NC(B(.5, 4.6, .5, wood, [bx, by, ZT + 5.45], .01));
      roof(bx, by, ZT + 5.7, 3.6, 3.6, 1.8, 1.1);
      const prof = [[0, 0], [1.0, 0], [1.05, .15], [.92, .6], [.86, 1.6], [.8, 2.2], [.6, 2.45], [.2, 2.55], [0, 2.56]].map(([r, z]) => new THREE.Vector2(r, z));
      const bell = M(new THREE.LatheGeometry(prof, 32).rotateX(PI / 2), bronze, .02); bell.position.set(bx, by, ZT + 2.4); bell.material = dbl(bronze); NC(bell);
      for (let k = 0; k < 4; k++) NC(B(1.9, .04, .06, bronze, [bx, by, ZT + 3.0 + k * .45], 0)).rotation.z = 0;
      const beam = M(new THREE.CylinderGeometry(.16, .16, 3.4, 10), wood, .01); beam.position.set(bx, by - 1.4, ZT + 3.4); beam.rotation.z = PI / 2; NC(beam); S.bell = bell; }
    // stone lanterns in the yard, a maple
    for (const [x, y] of [[-26, -4], [-26, 4], [-4, -4], [-4, 4], [14, -4], [14, 4]]) { NC(B(.6, .6, .3, stone, [x, y, ZT + .15])); NC(B(.22, .22, 1.1, stone, [x, y, ZT + .85])); NC(B(.6, .6, .45, stone, [x, y, ZT + 1.6])); const cap = M(new THREE.ConeGeometry(.6, .4, 4).rotateX(PI / 2), stone, .008); cap.position.set(x, y, ZT + 2.0); cap.rotation.z = PI / 4; NC(cap); }
    { const tr = M(new THREE.CylinderGeometry(.25, .35, 4, 8).rotateX(PI / 2), trunkM, .01); tr.position.set(-14, -10, ZT + 2); NC(tr);
      for (let k = 0; k < 7; k++) { const b = M(new THREE.IcosahedronGeometry(1.6 + R(), 1), C('#d8462a', '#5a1410', '#9a2a1a'), .02); b.position.set(-14 + (R() - .5) * 4, -10 + (R() - .5) * 4, ZT + 4.2 + R() * 2.2); NC(b); } }
    // the great gate at the head of the stair (faces -X down the stair)
    { const gx = -38; for (const s of [-1, 1]) { NC(B(1.3, 1.3, 9, lacq, [gx, s * 3.6, ZT + 4.5], .02)); NC(B(1.0, 1.0, 7, lacq, [gx, s * 6.6, ZT + 3.5], .02)); NC(B(2, 2, .6, stone, [gx, s * 3.6, ZT + .3], .01)); }
      NC(B(1.6, 15.4, 1.0, lacq, [gx, 0, ZT + 8.4], .02)); NC(B(1.4, 15, .6, wood, [gx, 0, ZT + 6.2], .02));
      for (const s of [-1, 1]) { const th = s * 80 * PI / 180, dir = V3(Math.sin(Math.abs(th)), -s * Math.cos(th), 0), hinge = V3(gx, s * 2.95, ZT + 2.95), ctr = hinge.clone().addScaledVector(dir, 1.3);
        const door = M(new THREE.BoxGeometry(.3, 2.6, 5.8), wood, .015); door.position.copy(ctr); door.rotation.z = th; NC(door);
        for (let k = 0; k < 4; k++) { const st = M(new THREE.BoxGeometry(.06, 2.6, .12), C('#2e2e34', '#0c0c10'), .004); st.position.copy(ctr).add(V3(0, 0, -2.2 + k * 1.45)); st.rotation.z = th; st.position.addScaledVector(V3(-Math.cos(th), -Math.sin(th), 0), .17); NC(st); }
        const lx = V3(Math.cos(th), Math.sin(th), 0), ring = M(new THREE.TorusGeometry(.3, .055, 8, 20), C('#3a3a40', '#0c0c10', '#22222a', .3), .006); ring.position.copy(ctr).addScaledVector(lx, -.2).add(V3(0, 0, -.2)); ring.lookAt(ring.position.clone().sub(lx)); NC(ring); }
      roof(gx, 0, ZT + 8.9, 17, 3.8, 3.2, 2.2, PI / 2); roof(gx, 0, ZT + 12.4, 11, 3, 2.6, 1.6, PI / 2);
      S.gate = V3(gx, 0, ZT); }
    // ---------------------------------------------------------------- mist sea (three drifting layers), far peaks, the waterfall, sky and sun
    const mistT = (seed, dense) => texCanvas(1024, 1024, (c, w, h) => { const r = rng(seed); c.clearRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, rad = 40 + r() * 160, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(255,255,255,${dense * (.25 + r() * .35)})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg;
        for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { c.save(); c.translate(dx, dy); c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); } } });
    const puffT = texCanvas(128, 128, (c, w, h) => { const r = rng(1009); for (let i = 0; i < 14; i++) { const x = 64 + (r() - .5) * 50, y = 64 + (r() - .5) * 30, rad = 22 + r() * 34, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, 'rgba(255,255,255,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
    S.mist = [];
    const puffCol = (x, y, z) => { const lit = clamp(.5 + .5 * (x * SUNDIR.x + y * SUNDIR.y) / Math.max(1, Math.hypot(x, y)), 0, 1), top = clamp((z - 32) / 28, 0, 1); return new THREE.Color().setRGB(lerp(.66, 1.0, lit * top + .2), lerp(.74, .9, top), lerp(.88, .84, lit * top)); };
    for (let i = 0; i < 520; i++) { const a = R() * PI * 2, d = 60 + Math.pow(R(), .7) * 2400, x = -170 + Math.cos(a) * d * 1.2, y = Math.sin(a) * d, z = 34 + R() * 22 + (d < 300 ? R() * 14 : 0);
      if (height(x, y) > z + 25) continue; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, color: puffCol(x, y, z), transparent: true, opacity: .85, depthWrite: false, fog: true }));
      const k = 60 + d * .09 + R() * 60; sp.scale.set(k * 1.8, k * .7, 1); sp.position.set(x, y, z); sp.renderOrder = 2; NC(sp); scene.add(sp); S.mist.push({ sp, base: sp.position.clone(), ph: R() * 7, sp0: .6 + R() * 1.4 }); }
    { const baseT = texCanvas(512, 512, (c, w, h) => { const gg = c.createRadialGradient(256, 256, 0, 256, 256, 256); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(.75, 'rgba(255,255,255,1)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
      const base = new THREE.Mesh(new THREE.PlaneGeometry(12000, 12000), new THREE.MeshBasicMaterial({ map: baseT, color: hex('#c3cde0'), transparent: true, depthWrite: false })); base.position.set(-300, 0, 35); base.renderOrder = 1; NC(base); scene.add(base); }
    const farH = (x, y) => { const d = Math.hypot((x + 170) / 1.2, y), ring = clamp((d - 1000) / 600, 0, 1), rd = (u, v) => 1 - Math.abs(fbm(u, v) * 2 - 1);
      return (Math.pow(rd(x * .0013, y * .0013), 2.2) * 300 + Math.pow(rd(x * .004 + 7, y * .004), 2) * 80) * ring * (1 - clamp((d - 3600) / 900, 0, 1) * .4) + 10; };
    // far ranges: a ridged heightfield ring (nothing near the temple mountain), blue with distance; they rise out of the mist
    { const geo = new THREE.PlaneGeometry(9000, 9000, 230, 230), P = geo.attributes.position, col = new Float32Array(P.count * 3), cx = -300;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i) + cx, y = P.getY(i), d = Math.hypot((x + 170) / 1.2, y), hgt = farH(x, y);
        P.setXYZ(i, x, y, hgt); const fade = clamp((d - 1000) / 3000, 0, 1); col[i * 3] = lerp(.56, .78, fade); col[i * 3 + 1] = lerp(.62, .8, fade); col[i * 3 + 2] = lerp(.74, .88, fade); }
      geo.computeVertexNormals(); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const m = cel417('#ffffff', '#5a6688', '#8a94b0'); m.vertexColors = true; const far = new THREE.Mesh(geo, m); far.layers.enable(1); NC(far); scene.add(far); S.far = far; }
    // the waterfall on the near-far peak (-760, 520): a thin streaming strip down its sunlit face + a glint
    { const wT = texCanvas(64, 512, (c, w, h) => { const r = rng(1008); c.fillStyle = 'rgba(255,255,255,0)'; c.clearRect(0, 0, w, h); for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 20 + r() * 80); } });
      wT.wrapS = wT.wrapT = THREE.RepeatWrapping; wT.repeat.set(1, 3);
      let best = [700, 1050, 0], bs = -1; for (let k = 0; k < 400; k++) { const x = 700 + (k % 20 - 10) * 24, y = 1050 + (Math.floor(k / 20) - 10) * 24, hh = farH(x, y), sc = hh > 110 && hh < 240 ? 1000 - Math.abs(hh - 180) : -1; if (sc > bs) { bs = sc; best = [x, y, hh]; } }
      const [wx, wy, wz] = best, face = V3(-.45, -.89, 0).normalize(), side = V3(-face.y, face.x, 0), wpts = [];
      for (let k = 0; k < 120; k++) { const x = wx + face.x * k * 6, y = wy + face.y * k * 6, z = farH(x, y) + 3; if (k > 2 && z < 52) break; if (k < 3 && k > 0) continue; wpts.push(V3(x, y, z)); }
      const wP = [], wUV = [], wI = []; let acc = 0; wpts.forEach((p, i) => { if (i) acc += p.distanceTo(wpts[i - 1]); const hw = 1.6 + i * .12; wP.push(p.x - side.x * hw, p.y - side.y * hw, p.z, p.x + side.x * hw, p.y + side.y * hw, p.z); wUV.push(0, acc / 60, 1, acc / 60); if (i) { const a = (i - 1) * 2; wI.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
      const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wP, 3)); wg.setAttribute('uv', new THREE.Float32BufferAttribute(wUV, 2)); wg.setIndex(wI);
      const wf = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ map: wT, color: hex('#eef3fb'), transparent: true, opacity: .85, depthWrite: false, side: THREE.DoubleSide })); NC(wf); scene.add(wf); S.waterfall = wf; S.wfTop = wpts[0].clone(); const wLen = wpts.length > 1 ? wpts[0].z - wpts[wpts.length - 1].z : 100;
      const spT = texCanvas(64, 64, (c, w, h) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(.25, 'rgba(255,250,230,.6)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(30, 0, 4, 64); c.fillRect(0, 30, 64, 4); });
      S.glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: spT, color: hex('#fff6dc'), transparent: true, depthWrite: false, fog: false })); S.glint.position.copy(S.wfTop).add(V3(0, 0, -wLen * .3)); S.glint.layers.enable(2); NC(S.glint); scene.add(S.glint);
      const pool = new THREE.Mesh(new THREE.CircleGeometry(12, 24), new THREE.MeshBasicMaterial({ color: hex('#ffffff'), transparent: true, opacity: .5, depthWrite: false })); pool.position.copy(wpts[wpts.length - 1]).add(V3(0, 0, 1)); NC(pool); scene.add(pool); }
    // sky dome: gold at the horizon on the sun side to cool blue overhead; sun disc
    { const sky = new THREE.Mesh(new THREE.SphereGeometry(6000, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUNDIR } },
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform vec3 sun; varying vec3 vD; void main(){ float up = clamp(vD.z, -.1, 1.0), s = max(dot(normalize(vD), normalize(sun)), 0.0);
          vec3 top = vec3(.30, .50, .82), hor = vec3(.80, .84, .90), warm = vec3(1.0, .78, .5);
          vec3 c = mix(hor, top, pow(clamp(up * 1.6, 0.0, 1.0), .7)); float sh = clamp(dot(normalize(vD.xy), normalize(sun.xy)) * .5 + .5, 0.0, 1.0); c = mix(c, warm, (pow(sh, 3.0) * .6 + pow(s, 16.0) * .4) * (1.0 - clamp(up * 1.7, 0.0, 1.0))); c += vec3(1.0, .9, .7) * pow(s, 900.0) * 1.5;
          gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` }));
      sky.position.set(-300, 0, 0); sky.renderOrder = -10; NC(sky); scene.add(sky); S.sky = sky; }
    // ---------------------------------------------------------------- crows (perched on pines near steps 640-700; lift off at tCrows)
    { const body = new THREE.SphereGeometry(.22, 10, 8), wingG = new THREE.BufferGeometry(); wingG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.18, .62, 0, .2, .55, 0, 0, 0, 0, .2, .55, 0, .26, .1, 0], 3)); wingG.computeVertexNormals();
      const crowM = C('#1c1c24', '#08080c', '#121218'), wingM = dbl(crowM);
      S.crowsA = Array.from({ length: 9 }, (_, i) => { const sp = stepPoint(640 + i * 7), s = i % 2 ? 1 : -1, d = 4.5 + (i % 3) * 1.8, x = sp.pos.x - Math.sin(sp.heading) * s * d, y = sp.pos.y + Math.cos(sp.heading) * s * d;
        const grp = new THREE.Group(), b = M(body, crowM, .02); b.scale.set(1.5, .8, .8); grp.add(b); const hd = M(new THREE.SphereGeometry(.12, 8, 6), crowM, .015); hd.position.set(.3, 0, .1); grp.add(hd);
        const wl = new THREE.Mesh(wingG, wingM), wr = new THREE.Mesh(wingG, wingM); wr.scale.y = -1; grp.add(wl, wr); grp.scale.setScalar(1.6);
        const perch = V3(x, y, height(x, y) + 6.4 + (i % 3)); grp.position.copy(perch); scene.add(grp); NC(grp);
        return { grp, wl, wr, perch, dir: V3(Math.cos(i * 1.9) * .7 - .4, Math.sin(i * 1.9) * .7, .45).normalize(), ph: i * .37 }; }); }
    // ---------------------------------------------------------------- detail pass (lead note 2026-12-17): gate carvings, yard clutter, eave lanterns
    { const gx = -38, carveT = texCanvas(1024, 128, (c, w, h) => { const r = rng(1020); c.fillStyle = '#7a2218'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8b84a'; c.lineWidth = 5;
        for (let x = 30; x < w; x += 90) { c.beginPath(); for (let k = 0; k < 3; k++) c.arc(x + k * 4, h / 2, 34 - k * 10, PI * .2, PI * 1.9); c.stroke(); c.beginPath(); c.moveTo(x + 34, h / 2); c.bezierCurveTo(x + 50, 10, x + 70, h - 10, x + 88, h / 2); c.stroke(); }
        c.fillStyle = '#e8b84a'; c.fillRect(0, 6, w, 5); c.fillRect(0, h - 11, w, 5); SK.noise(c, w, h, 4000, .1, r); });
      const cb = SK.sign(15, .9, carveT, V3(gx - .81, 0, ZT + 8.4), V3(-1, 0, 0)); NC(cb);
      const plq = SK.sign(2.6, 1.1, texCanvas(512, 220, (c, w, h) => { const r = rng(1021); c.fillStyle = '#1e140e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8c060'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20); c.lineCap = 'round';
        c.lineWidth = 14; c.beginPath(); c.arc(w * .5, h * .5, 62, .6, .6 + PI * 1.8); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(70, h * .7); c.bezierCurveTo(150, h * .2, 360, h * .9, 450, h * .3); c.stroke(); void r; }), V3(gx - .82, 0, ZT + 7.0), V3(-1, 0, 0)); NC(plq);
      for (const s2 of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(gx - 1.2, s2 * 5.2, ZT + 8.7); const body = M(new THREE.SphereGeometry(.55, 18, 12), C('#f0e0b8', '#8a7a5a', '#c8b48c'), .01); body.scale.z = 1.3; body.position.z = -1.4; lg.add(body);
        for (const dz of [-.7, -2.1]) { const rim = M(new THREE.CylinderGeometry(.24, .24, .12, 12).rotateX(PI / 2), C('#1e1a18', '#080606'), .006); rim.position.z = dz; lg.add(rim); } scene.add(lg); NC(lg); } }
    // stone water basin with bamboo ladles, a stone with raked gravel rings, laundry line, firewood, brooms, a notice board, bonsai pots
    { const bx = -30, by = -7; const bs = M(rockGeoBasin(), stone, .01); bs.position.set(bx, by, ZT + .45); NC(bs); const wt = new THREE.Mesh(new THREE.CircleGeometry(.5, 20), C('#5a7a90', '#1a2a3a')); wt.position.set(bx, by, ZT + .86); NC(wt); scene.add(wt);
      for (let k = 0; k < 3; k++) { const ld = M(new THREE.CylinderGeometry(.025, .025, 1.2, 6).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .004); ld.position.set(bx + .2 - k * .2, by + .62, ZT + 1.0); ld.rotation.x = PI / 2 - .2; NC(ld); const cp = M(new THREE.CylinderGeometry(.07, .07, .12, 10).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .004); cp.position.set(bx + .2 - k * .2, by + 1.2, ZT + 1.1); NC(cp); } }
    for (const [x, y, k] of [[-10, 14, 1.6], [26, -16, 1.3]]) { const rk = M(rockGeoBasin(), rockM, .012); rk.scale.set(k, k * .8, k * .9); rk.position.set(x, y, ZT + .3); NC(rk);
      for (let i = 1; i <= 4; i++) { const ring = new THREE.Mesh(new THREE.RingGeometry(k * .9 + i * .5, k * .9 + i * .5 + .12, 40), C('#a8a090', '#5a5650')); ring.position.set(x, y, ZT + .012); NC(ring); scene.add(ring); } }
    { for (const y of [20, 27]) NC(B(.15, .15, 2.4, wood, [32, y, ZT + 1.2], .006)); const ln = M(new THREE.CylinderGeometry(.012, .012, 7, 4).rotateX(PI / 2).rotateX(PI / 2), C('#d8d0c0', '#6a6458'), 0, false); ln.position.set(32, 23.5, ZT + 2.3); NC(ln);
      for (let k = 0; k < 4; k++) { const cl = M(new THREE.BoxGeometry(.04, .8, 1.0), C(k % 2 ? '#f2eee4' : '#9aa0a8', '#6a6a70', '#c0bcb4'), .006); cl.position.set(32, 21 + k * 1.3, ZT + 1.8); cl.rotation.x = (k - 1.5) * .04; NC(cl); } }
    { for (let k = 0; k < 18; k++) { const lg = M(new THREE.CylinderGeometry(.09, .09, 1.1, 8).rotateZ(PI / 2), C('#8a5a3a', '#3a2216', '#6a4228'), .005); lg.position.set(-13 + (k % 6) * .02, -16.2 + (k % 6) * .2, ZT + .1 + Math.floor(k / 6) * .17); lg.rotation.z = PI / 2 + (R() - .5) * .1; NC(lg); }
      for (let k = 0; k < 2; k++) { const st = M(new THREE.CylinderGeometry(.025, .025, 1.6, 6).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .004); st.position.set(-36.9, -10 - k * .5, ZT + .8); st.rotation.y = -.2; NC(st); const hd = M(new THREE.ConeGeometry(.22, .5, 10).rotateX(-PI / 2), C('#a88a4a', '#4a3a1c'), .004); hd.position.set(-36.7, -10 - k * .5, ZT + .2); NC(hd); }
      NC(B(.12, 1.6, 1.0, wood, [-8, -27.6, ZT + 1.6], .006)); for (const d of [-.7, .7]) NC(B(.1, .1, 2.2, wood, [-8, -27.6 + d, ZT + 1.1], .004)); const nt = SK.sign(1.4, .8, strokesT2(), V3(-7.93, -27.6, ZT + 1.6), V3(1, 0, 0)); NC(nt);
      for (const [x, y] of [[16, -6], [16, 6], [-24, 9]]) { const pot = M(new THREE.CylinderGeometry(.35, .28, .4, 14).rotateX(PI / 2), C('#5a6a7a', '#1e2630', '#3a4654'), .006); pot.position.set(x, y, ZT + .2); NC(pot);
        const bt = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(x, y, ZT + .35), V3(x + .2, y, ZT + .7), V3(x - .2, y + .1, ZT + 1.0)]), 8, .05, 5), trunkM, .004); NC(bt); for (const [dx, dz] of [[.35, .85], [-.4, 1.05]]) { const pd = M(new THREE.IcosahedronGeometry(.35, 1), pineM, .008); pd.scale.z = .45; pd.position.set(x + dx, y, ZT + dz); NC(pd); } } }
    // paper lanterns under the main hall eaves
    for (const y of [-6, -2.5, 2.5, 6]) { const lg = new THREE.Group(); lg.position.set(19.2, y, ZT + 6.6); const body = M(new THREE.SphereGeometry(.32, 16, 12), C('#f4e4c0', '#9a8462', '#d4bc94'), .006); body.scale.z = 1.3; body.position.z = -.8; lg.add(body);
      for (const dz of [-.4, -1.2]) { const rim = M(new THREE.CylinderGeometry(.14, .14, .08, 10).rotateX(PI / 2), C('#1e1a18', '#080606'), .004); rim.position.z = dz; lg.add(rim); } scene.add(lg); NC(lg); }
    // ---------------------------------------------------------------- lights: low warm sun (long shadows), cool sky fill from the valleys, warm bounce
    const sun = new THREE.DirectionalLight(0xffc878, 3.4); sun.position.copy(V3(-150, 0, 120).addScaledVector(SUNDIR, 500)); sun.target.position.set(-150, 0, 120); scene.add(sun.target);
    sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 150, bottom: -150, near: 100, far: 1100 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = .4; scene.add(sun);
    const yardSun = new THREE.DirectionalLight(0xffcf8a, 0); yardSun.position.set(0, 0, 0); scene.add(yardSun);
    scene.add(new THREE.HemisphereLight(0x9fb4d8, 0x4a4a5a, .34));
    const fill = new THREE.DirectionalLight(0x8ea4cc, .55); fill.position.set(300, -300, 60); scene.add(fill);
    S.lights = { sun, fill };
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { group: api.root, stepPoint, lights: S.lights, sun: SUNDIR.clone(), anchors: { gate: S.gate, hallFront: V3(19.5, 0, ZT + 1.6), bell: S.bell.position.clone(), top: stepPoint(1000).pos, bottom: stepPoint(1).pos, waterfall: S.wfTop.clone() } };
  // c01_s015 crane: from the open hall screens, up over the bell and the gate, then a wide pull back down the mountain (looking back up at the
  // peak: the stair snakes from the top third to the bottom corner). Position and target ride separate Catmull-Rom splines; u is eased.
  const CP = [V3(26, 0, ZT + 1.9), V3(10, -3, ZT + 9), V3(-24, -12, ZT + 48), V3(-150, -150, ZT + 10), V3(-400, -190, 100)];
  const CT = [V3(-30, 0, ZT + 3), V3(-38, 0, ZT + 2), V3(-75, 0, ZT - 35), V3(-130, 0, ZT - 70), V3(-175, 0, 140)];
  const cP = new THREE.CatmullRomCurve3(CP, false, 'centripetal'), cT = new THREE.CatmullRomCurve3(CT, false, 'centripetal');
  T.crane = u => { const e = u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u), ee = e * .35 + .65 * (1 - (1 - e) ** 2.2); return [cP.getPoint(ee), cT.getPoint(ee), lerp(24, 30, ee)]; };   // end frame: from the south-west over the mist, temple in the top third, the stair down to the lower left
  T.cams = { hallScreens: [CP[0], CT[0], 24], overBell: [CP[1], CT[1], 24], overGate: [CP[2], CT[2], 24], end: T.crane(1),
    stepsLow: (() => { const a = stepPoint(985), b = stepPoint(1000); return [a.pos.clone().add(V3(0, -1.6, 1.4)).addScaledVector(V3(Math.cos(a.heading), Math.sin(a.heading), 0), -6), b.pos.clone().add(V3(0, 0, 3)), 28]; })(),
    stepsDown: (() => { const a = stepPoint(1000), b = stepPoint(900); return [a.pos.clone().add(V3(1.2, 0, 2.2)), b.pos.clone(), 30]; })() };
  T.show = v => { api.root.visible = v; };
  T.env = () => { scene.background = hex('#c3cde0'); scene.fog = new THREE.FogExp2(hex('#c3cde0'), .00042); };
  T.crows = tLift => { S.tCrows = tLift; };
  // ---------------------------------------------------------------- the red cable car (c07, c11; NOT in c01): built on the first call, inside the group
  // cable straight up the north flank beside the stair, from the valley station in the mist to the summit station by the courtyard's north wall;
  // T.cableCar(u, o) u 0..1 along the line (eased by the caller), o.show; returns { car (Group: cabin interior + seats, origin = cabin floor
  // centre, +X = uphill), seat (world point on the uphill bench), window (world point of the downhill window), sign (world point of the sign) }.
  let CAR = null;
  T.cableCar = (u, o = {}) => { if (!CAR) CAR = buildCar(); CAR.root.visible = o.show !== false; const A = CAR.A, B = CAR.B, p = A.clone().lerp(B, clamp(u, 0, 1));
    CAR.hang.position.copy(p); const sway = .03 * Math.sin((o.t || 0) * 1.3); CAR.hang.rotation.set(sway, 0, CAR.yaw);
    CAR.hang.updateMatrixWorld(true); return { car: CAR.cabin, seat: CAR.seat.getWorldPosition(V3()), window: CAR.win.getWorldPosition(V3()), sign: CAR.sign.getWorldPosition(V3()), pos: p }; };
  function buildCar() { const C = SK.col, root = new THREE.Group(); api.root.add(root);
    const A = V3(-330, 48, 62), Bt = V3(-30, 34, ZT + 8), dir = Bt.clone().sub(A), yaw = Math.atan2(dir.y, dir.x), red = C('#d8322a', '#6a0e0a', '#a8201a', .5), steel = C('#a8acb4', '#3a3e46', '#6a6e78', .4), dark = C('#2a2c34', '#0c0d12');
    const add = (m, par = root) => { par.add(m); m.traverse(x => { x.userData.noCollide = true; }); return m; };
    // cables (two), pylons every ~60 m, the stations
    for (const dy of [-.9, .9]) { const cb = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, dir.length(), 6), steel); cb.position.copy(A.clone().lerp(Bt, .5)).add(V3(-Math.sin(yaw) * dy, Math.cos(yaw) * dy, 0)); cb.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); add(cb); }
    for (let k = 1; k < 6; k++) { const q = A.clone().lerp(Bt, k / 6), gz = height(q.x, q.y), hh = q.z - gz + 1.5; if (hh < 2) continue; const py = M(new THREE.BoxGeometry(.8, .8, hh), steel, .02); py.position.set(q.x, q.y, gz + hh / 2); add(py);
      const arm = M(new THREE.BoxGeometry(.5, 3.2, .4), steel, .01); arm.position.set(q.x, q.y, q.z + .3); arm.rotation.z = yaw; add(arm); }
    for (const [q, sz] of [[A, 1], [Bt, 1]]) { const st = M(new RoundedBoxGeometry(8, 6, 5, 2, .2), C('#e8e2d4', '#7a766c'), .02); st.position.copy(q).add(V3(0, 0, -2)); st.rotation.z = yaw; add(st); const rf = M(new THREE.BoxGeometry(9, 7, .5), red, .02); rf.position.copy(q).add(V3(0, 0, .8)); rf.rotation.z = yaw; add(rf); void sz; }
    // the car: hanger + carriage on the cable, the red cabin with big windows, two benches inside, the enamel sign, a window frame toward the stair
    const hang = new THREE.Group(); add(hang); const carriage = M(new RoundedBoxGeometry(1.4, .5, .4, 2, .08), dark, .01); carriage.position.set(0, 0, .1); hang.add(carriage);
    for (const dx of [-.5, .5]) { const wh = M(new THREE.CylinderGeometry(.16, .16, .12, 14), steel, .006); wh.position.set(dx, 0, .2); hang.add(wh); }
    const arm = M(new THREE.CylinderGeometry(.06, .06, 2.0, 8).rotateX(PI / 2), steel, .006); arm.position.set(0, 0, -1.0); hang.add(arm);
    const cabin = new THREE.Group(); cabin.position.set(0, 0, -4.2); hang.add(cabin);
    const shell = (x, y, z, sx, sy, sz) => { const m = M(new RoundedBoxGeometry(sx, sy, sz, 2, .06), red, .01); m.position.set(x, y, z); cabin.add(m); return m; };
    shell(0, 0, .1, 2.4, 1.7, .2); shell(0, 0, 2.15, 2.6, 1.9, .3); for (const sx of [-1.15, 1.15]) for (const sy of [-.8, .8]) shell(sx, sy, 1.1, .12, .12, 1.9);   // floor, roof, corner posts
    for (const sy of [-.82, .82]) shell(0, sy, .5, 2.3, .06, .8); for (const sx of [-1.17, 1.17]) shell(sx, 0, .5, .06, 1.6, .8);   // lower walls
    const glass = new THREE.MeshBasicMaterial({ color: hex('#cfe4f0'), transparent: true, opacity: .25, depthWrite: false, side: THREE.DoubleSide });
    for (const sy of [-.82, .82]) { const g0 = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.0), glass); g0.position.set(0, sy, 1.42); g0.rotation.x = PI / 2; cabin.add(g0); }
    for (const sx of [-1.17, 1.17]) { const g0 = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), glass); g0.position.set(sx, 0, 1.42); g0.rotation.set(PI / 2, PI / 2, 0); cabin.add(g0); }
    for (const sy of [-.84, .84]) shell(0, sy, 1.42, .06, .05, 1.0);   // mullions
    const cream = C('#f2ead8', '#8a8070', '#c8bea8', .3), chrome = C('#d8dce2', '#5a5e66', '#a8acb4', .7);
    for (const sy of [-.86, .86]) { const st = M(new THREE.BoxGeometry(2.42, .03, .1), cream, .004); st.position.set(0, sy, .93); cabin.add(st); const st2 = st.clone(); st2.position.z = 1.94; cabin.add(st2); }
    for (const sx of [-1.21, 1.21]) { const st = M(new THREE.BoxGeometry(.03, 1.62, .1), cream, .004); st.position.set(sx, 0, .93); cabin.add(st); }
    const cap = M(new THREE.CylinderGeometry(.5, .75, .28, 16), red, .008); cap.rotation.x = PI / 2; cap.position.set(0, 0, 2.42); cabin.add(cap);
    const lamp = M(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ffd890') })); lamp.position.set(0, 0, 1.98); cabin.add(lamp);
    const door = M(new THREE.BoxGeometry(.7, .02, 1.75), C('#c42a22', '#5a0c08'), .004); door.position.set(.2, -.85, 1.02); cabin.add(door);
    const handle = M(new THREE.CylinderGeometry(.015, .015, .3, 6), chrome, .002); handle.position.set(.48, -.88, 1.05); cabin.add(handle);
    const rail = M(new THREE.CylinderGeometry(.018, .018, 2.1, 6).rotateZ(PI / 2), chrome, .002); rail.position.set(0, .55, 1.95); cabin.add(rail);
    for (let k = 0; k < 4; k++) { const strap = M(new THREE.TorusGeometry(.05, .01, 5, 10), cream, .001); strap.position.set(-.75 + k * .5, .55, 1.84); strap.rotation.x = PI / 2; cabin.add(strap); }
    const mat0 = M(new THREE.BoxGeometry(2.2, 1.5, .02), C('#3a3a40', '#15151a'), .002); mat0.position.set(0, 0, .21); cabin.add(mat0);
    for (const sx of [-1.15, 1.15]) for (const sy of [-.8, .8]) for (const sz of [.25, 2.0]) { const rv = M(new THREE.SphereGeometry(.025, 6, 4), chrome, 0); rv.position.set(sx * 1.02, sy * 1.04, sz); cabin.add(rv); }
    for (const sx of [-.8, .8]) { const bench = M(new RoundedBoxGeometry(.45, 1.5, .12, 2, .03), C('#6a4a2e', '#2a1a0e'), .006); bench.position.set(sx, 0, .52); cabin.add(bench); const bk = M(new RoundedBoxGeometry(.08, 1.5, .5, 2, .03), C('#6a4a2e', '#2a1a0e'), .006); bk.position.set(sx + Math.sign(sx) * .22, 0, .8); cabin.add(bk); }
    const seat = new THREE.Object3D(); seat.position.set(.8, .1, .58); cabin.add(seat); const win = new THREE.Object3D(); win.position.set(0, .82, 1.4); cabin.add(win);
    const signT = texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#1e3a6a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4f0e4'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#f4f0e4'; c.font = '700 30px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SUMMIT \u00b7 9 MIN', w / 2, h / 2 + 2); });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(.6, .22), new THREE.MeshBasicMaterial({ map: signT })); sign.position.set(-1.1, 0, 1.75); sign.rotation.set(PI / 2, PI / 2, 0); cabin.add(sign);
    const num = new THREE.Mesh(new THREE.PlaneGeometry(.5, .3), new THREE.MeshBasicMaterial({ map: texCanvas(128, 76, (c, w, h) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8322a'; c.font = '900 52px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7', w / 2, h / 2 + 3); }) }));
    num.position.set(0, -.86, 1.95); num.rotation.x = -PI / 2; num.rotation.set(PI / 2, 0, PI); cabin.add(num);
    return { root, hang, cabin, seat, win, sign, A, B: Bt, yaw }; }
  T.live = t => {
    S.mist.forEach(({ sp, base, ph, sp0 }) => { sp.position.set(base.x + t * sp0 * .8 + 6 * Math.sin(t * .05 + ph), base.y + 4 * Math.cos(t * .04 + ph), base.z + 1.5 * Math.sin(t * .1 + ph)); });
    S.waterfall.material.map.offset.y = -t * .9; const gk = Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 5.1)); S.glint.scale.setScalar(6 + 26 * gk * gk); S.glint.material.opacity = .4 + .6 * gk;
    S.crowsA.forEach((c, i) => { const a = t - S.tCrows - c.ph * .25; if (a <= 0) { c.grp.position.copy(c.perch); c.grp.rotation.set(0, 0, c.ph * 4); const pk = Math.max(0, Math.sin(t * 1.3 + c.ph * 9)) ** 8; c.wl.rotation.x = .1 + pk * .4; c.wr.rotation.x = -.1 - pk * .4; return; }
      const f = 1 - Math.exp(-a * 1.2); c.grp.position.copy(c.perch).addScaledVector(c.dir, 14 * a + 6 * a * a).add(V3(0, 0, 3 * Math.sin(a * 2))); c.grp.rotation.set(0, -.3 * f, Math.atan2(c.dir.y, c.dir.x));
      const fl = Math.sin(a * 22 + c.ph * 7); c.wl.rotation.x = .9 * fl; c.wr.rotation.x = -.9 * fl; });
  };
  T.live(0);
  return T;
}
