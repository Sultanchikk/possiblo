// sets/waterfall_pool.js: waterfall_pool, the training waterfall below the monk_crush temple (c09_s009-c09_s021; film/monk_crush/shots/BIBLE.md §4).
// Include sets/tartarus/kit.js and sets/monk_city_kit.js first (SK.build: one root group; MCK.chalkText, MCK.wetGround idea), then this file.
// Everything is invented; no real place. Generic and respectful: a mountain stream, a flat rock, a chalk note.
//
// Clutter list (written first, from photos of real gorge waterfalls and plunge pools):
//   the GORGE: a horseshoe amphitheatre of wet black basalt (strata ledges, vertical cracks, dark water stains under the lip, green moss on every
//     ledge top, pale lichen rosettes, ferns rooted in the cracks, hanging moss strands), its overhanging lip 19 m up with the main fall and two
//     thin side threads; the FALL: a glassy tongue at the lip breaking into white streaks, a spray veil, a thundering white foot on the flat rock
//     (or on his head and shoulders: the water splits and sheds off them), spray, mist rolling outward, a faint rainbow in the spray;
//   the PLUNGE POOL (round, r 4.4): dark teal water, foam streaks, rings from the falling threads, foam patches drifting outward; the FLAT ROCK
//     (the seat) in its middle, stepping stones and a flat BANK ROCK beside it; rim boulders (wet black at the waterline, moss on top);
//   the CALM POOL downstream (lee of the rocks): a mirror (Reflector) with a light teal tint, a few floating leaves; a low sill of rocks between;
//   a ROCK with the chalk note "1,000 L / s" and "DAY 31" (chalk tally strokes under it);
//   the RIVER running off downhill: riffles, a small fall (1.2 m) with foam, boulders with white wakes, pebbles at the edges;
//   banks: mossy ground, ferns, roots, a wooden bucket on the bank rock, pines on the cliff top and the valley sides;
//   far: a forested ridge in mist, blue mountain ranges, a sky from warm gold (sun side) to cool blue.
// Live (pure in t): four layered fall sheets scroll (accelerating streaks), side threads, the mantle on his shoulders, spray particles, two depths of
//   mist, ripple rings, drifting foam, floating leaves, the river flow and its small fall, ferns and pines sway, splash(t0, at), fishJump(t0),
//   dragonfly(t, headTop), sun(u) time of day (shadows sweep).
// Depth layers (for the s009 camera from downstream looking up the gorge): 1 river with its small fall and foreground boulders + ferns, 2 calm pool,
//   chalk rock, bank, 3 plunge pool, flat rock, Kirito, the fall foot and spray, 4 the gorge walls with moss and ferns, 5 cliff-top pines and the
//   forested ridge in mist, 6 far ranges, 7 sky and sun.
//
// Plan (Z up, metres): water level z 0 (both pools). Plunge pool: circle centre (0, 0) r 4.4. Flat rock: top z .56, centre (-.1, 0); Kirito sits on
//   it facing +X (yaw 0). The gorge wall: polar radius ~4.75 around the origin for |a| < 2.15 (a = angle from -X), height H(a) 19 m at the back;
//   the lip overhangs to x -1.55, so the main fall drops onto the flat rock (onto his head when he sits there). Calm pool: ellipse centre (8, .2)
//   rx 3.7 ry 2.7, joined to the plunge pool through a gap |y| < 1.2 in a low sill at x 4.3-4.9. River: from x 11 running +X and downhill,
//   small fall at x 16.2 (z -.1 -> -1.35). Bank rock (Yuna) at (.85, 1.6) top .48, stepping stones out to the +Y shore (4.4, 5.0).
//   Sun: default WP.morning() (low, warm, from the downstream-left: az -15 deg, el 24 deg); sun(u) swings it from -55 deg to +55 deg through the open
//   front of the gorge (the gorge wall never blocks it), the shadows of the rocks sweep round the seat like clock hands.
// API: const WP = buildWaterfallPool(); WP.root; WP.show(v); WP.env(); WP.live(t); WP.anchors; WP.cams[id] = [pos, target, lens];
//   WP.setHead(topOfHead | null, h) aims the fall's foot at his head top (h = drop from there to the rock it sheds onto; null = the fall hits the rock);
//   WP.flow(k) 0..1 thickness of the fall (1 = thundering); WP.sun(u) time of day 0..1, WP.morning() back to the default, WP.sunAzEl(az, el); WP.splash(t0, at, k = 1) a ring that spreads and goes flat in
//   exactly 1 s + a crown + bubbles after; WP.fishJump(t0, at?, dir?); WP.dragonfly(t, headTop, tLand = 1.2) (call every frame; hidden if headTop null);
//   WP.riverAt(u) -> point on the river surface (u 0 = calm-pool exit .. 1 = far downstream), WP.riverPath(n) -> n points (for KS.robeTear);
//   Call WP.live(t) AFTER look(): spray and mist fade out near the lens. WP.track015(u) -> [pos, target, lens] for the c09_s015 downstream track; WP.bucket (THREE.Group, the wooden bucket; WP.bucketHandle() world).
function buildWaterfallPool(opt = {}) {
  const PI = Math.PI, R = rng(931);
  const S = { splashes: [], fish: [], head: null, headH: 1.1, flow: 1, sunU: .2 }, NWF = 11, NHF = 48;
  const SEAT = V3(-.1, 0, .56), LIP = V3(-1.55, 0, 19.2), BANK = V3(.85, 1.55, .48);
  const CALM = { cx: 8, cy: .2, rx: 3.7, ry: 2.7 }, POOLR = 4.4;
  const RIV = [[10.6, .3, 0], [13, .6, -.02], [15.2, .85, -.06], [16.15, .95, -.1], [16.5, .98, -1.32], [18.5, .7, -1.42], [23, -.6, -1.85], [30, -2.4, -2.55], [39, -3, -3.4], [51, -1.6, -4.7], [68, 2, -6.4], [90, 5, -8.5]];
  const river = new THREE.CatmullRomCurve3(RIV.map(([x, y, z]) => V3(x, y, z)), false, 'centripetal');
  const RS = []; for (let i = 0; i <= 600; i++) { const p = river.getPointAt(i / 600); RS.push(p); }
  const riverW = u => lerp(2.5, 3.4, clamp(u * 1.4, 0, 1));
  const track015 = u => { const e = ss(u), uu = lerp(UF - .045, UF + .04, e), uc = uu + .075, p = river.getPointAt(uu), c = river.getPointAt(uc), tg = river.getTangentAt(uc), side = V3(-tg.y, tg.x, 0).normalize();
    return [c.clone().addScaledVector(side, -.5).add(V3(0, 0, 1.35)), p.clone().add(V3(0, 0, -.3))]; };   // low over the water just ahead (downstream), looking back up at the robe and the small fall
  let UF = 0; { let best = 0; for (let i = 1; i < RS.length; i++) { const dz = RS[i - 1].z - RS[i].z; if (dz > best) { best = dz; UF = i / 600; } } }   // u of the small fall (steepest step)
  // ---------------------------------------------------------------- noise
  const hsh = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(hsh(xi, yi), hsh(xi + 1, yi), u), lerp(hsh(xi, yi + 1), hsh(xi + 1, yi + 1), u), v); };
  const fbm = (x, y) => vn(x, y) * .5 + vn(x * 2.1, y * 2.1) * .25 + vn(x * 4.3, y * 4.3) * .125 + vn(x * 8.7, y * 8.7) * .0625;
  // ---------------------------------------------------------------- water regions and terrain height
  const H = a => 1.3 + 17.9 * Math.pow(Math.max(0, Math.cos(Math.min(Math.abs(a), 2.1) * .745)), 1.3);   // gorge wall height by angle (0 = back)
  const riverD = (x, y) => { let best = 1e9, bu = 0; for (let i = 0; i < RS.length; i += 3) { const p = RS[i], d = (x - p.x) ** 2 + (y - p.y) ** 2; if (d < best) { best = d; bu = i / 600; } } return [Math.sqrt(best), bu]; };
  function waterD(x, y) {   // signed distance to the water edge (< 0 inside) and the water level there
    const dp = Math.hypot(x, y) - POOLR;
    const ex = (x - CALM.cx) / CALM.rx, ey = (y - CALM.cy) / CALM.ry, dc = (Math.hypot(ex, ey) - 1) * Math.min(CALM.rx, CALM.ry);
    const [dr, ru] = riverD(x, y), drr = x > 10 ? dr - riverW(ru) / 2 : 1e9, rz = river.getPointAt(ru).z;
    const d = Math.min(dp, dc, drr); return [d, d === drr ? rz : 0];
  }
  function height(x, y) {
    const a = Math.atan2(y, -x), r = Math.hypot(x, y), back = ss((2.25 - Math.abs(a)) / .5);
    const n = fbm(x * .12 + 3, y * .12), n2 = fbm(x * .5, y * .5);
    const hBack = r > 5.1 ? H(a) - .25 + Math.max(0, r - 9) * .35 + (n - .5) * 3 : -1.4;
    const [d, wz] = waterD(x, y);
    let hFront = wz + .35 + Math.max(0, d) * .32 + Math.max(0, Math.abs(y) - 6) * .5 + (n - .45) * 2.2 * clamp(d / 3, 0, 1) + (n2 - .5) * .25;
    hFront -= .06 * Math.max(0, x - 12);
    let z = lerp(hFront, hBack, back);
    if (d < .6) z = Math.min(z, wz - .6 + 1.0 * ss((d + .6) / .9));   // banks rise just above the water edge
    return z;
  }
  const api = SK.build('waterfall_pool', root => {
    const C = SK.col;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    // ---------------------------------------------------------------- textures
    const rockT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(9311); c.fillStyle = '#c9c9c6'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 60000, .16, r);
      for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 90, g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(${r() < .5 ? '20,22,26' : '230,230,225'},${.12 + r() * .12})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
      for (let k = 0; k < 26; k++) { c.strokeStyle = `rgba(10,10,12,${.35 + r() * .3})`; c.lineWidth = 1 + r() * 2.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 8; i++) { x += (r() - .5) * 50; y += 10 + r() * 40; c.lineTo(x, y); } c.stroke(); }   // cracks
      for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rr = 3 + r() * 12; c.fillStyle = `rgba(${r() < .6 ? '214,222,170' : '236,236,214'},${.35 + r() * .4})`; c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 7, q = rr * (.6 + r() * .5); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); }   // lichen rosettes
      for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(255,255,255,${.25 + r() * .35})`; c.lineWidth = 1 + r() * 1.5; const x = r() * w, y = r() * h, l = 6 + r() * 30; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 4, y + l); c.stroke(); } });   // wet glints
    rockT.wrapS = rockT.wrapT = THREE.RepeatWrapping;
    const mossT = texCanvas(512, 512, (c, w, h) => { const r = rng(9312); c.fillStyle = '#c8d0b0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r() < .5 ? '40,70,20' : '220,240,160'},${r() * .25})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); c.fill(); } });
    mossT.wrapS = mossT.wrapT = THREE.RepeatWrapping;
    const streakT = (seed, n, a0, wmax) => { const t = texCanvas(256, 1024, (c, w, h) => { const r = rng(seed); c.clearRect(0, 0, w, h);
        for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, l = 60 + r() * 260, ww = 1 + r() * wmax, g = c.createLinearGradient(0, y, 0, y + l); const a = a0 * (.4 + r() * .6);
          g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.3, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g;
          for (const dy of [-h, 0, h]) c.fillRect(x, y + dy, ww, l); } });
      t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const softT = MCK.soft;
    // ---------------------------------------------------------------- terrain (vertex colours: moss, wet rock near water, earth)
    { const X0 = -40, X1 = 95, Y0 = -48, Y1 = 48, NX = 225, NY = 160, g = new THREE.PlaneGeometry(X1 - X0, Y1 - Y0, NX, NY), P = g.attributes.position, col = new Float32Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { const x = P.getX(i) + (X0 + X1) / 2, y = P.getY(i) + (Y0 + Y1) / 2; P.setXYZ(i, x, y, height(x, y)); }
      g.computeVertexNormals(); const N = g.attributes.normal;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nz = N.getZ(i), n = fbm(x * .3, y * .3), [d, wz] = waterD(x, y);
        let r = lerp(.2, .34, n), gg = lerp(.32, .46, n), b = lerp(.16, .22, n);   // moss and grass
        const steep = clamp((.75 - nz) / .3, 0, 1); r = lerp(r, .24, steep); gg = lerp(gg, .25, steep); b = lerp(b, .27, steep);   // rock on the steep parts
        const wet = clamp(1 - (z - wz) / .6, 0, 1); r = lerp(r, .1, wet); gg = lerp(gg, .12, wet); b = lerp(b, .14, wet);   // black wet rock at the waterline
        if (n > .62 && wet < .3) { r = lerp(r, .4, .5); gg = lerp(gg, .34, .5); b = lerp(b, .22, .5); }   // bare earth / needles
        col[i * 3] = r; col[i * 3 + 1] = gg; col[i * 3 + 2] = b; void d; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.count * 2).map((_, k) => k % 2 ? P.getY(k >> 1) * .25 : P.getX(k >> 1) * .25), 2));
      const m = cel417('#ffffff', '#3a4250', '#7a8070', 0, mossT); m.vertexColors = true;
      const terr = new THREE.Mesh(g, m); terr.receiveShadow = true; NC(terr); scene.add(terr); S.terrain = terr; }
    // ---------------------------------------------------------------- the gorge wall: polar grid, strata ledges, overhanging lip at the back
    { const NA = 120, NZ = 80, A0 = -2.18, A1 = 2.18, pos = [], uv = [], idx = [], rows = NZ + 3;
      const wallR = (a, z, hA) => { const q = clamp(z / hA, 0, 1), ledge = .22 * Math.pow(1 - ((z + 40) / 1.7 % 1), 3), over = 3.2 * Math.exp(-((a / .42) ** 2)) * Math.pow(ss(q), 1.6);
        return 4.75 + .3 * Math.abs(Math.sin(a * 2.3)) + .55 * (fbm(a * 3.1 + 7, z * .33) - .5) * 2 + ledge - over; };
      for (let i = 0; i <= NA; i++) { const a = lerp(A0, A1, i / NA), hA = H(a) + .35;
        for (let j = 0; j < rows; j++) { let r, z;
          if (j <= NZ) { z = -1.4 + (hA + 1.4) * j / NZ; r = wallR(a, z, hA); }
          else if (j === NZ + 1) { z = hA + .25; r = wallR(a, hA, hA) + .7; }
          else { z = hA + .1; r = wallR(a, hA, hA) + 7; }
          pos.push(-Math.cos(a) * r, Math.sin(a) * r, z); uv.push(a * 3.2, z / 1.6); } }
      for (let i = 0; i < NA; i++) for (let j = 0; j < rows - 1; j++) { const p = i * rows + j, q = (i + 1) * rows + j; idx.push(p, p + 1, q, q, p + 1, q + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const P = g.attributes.position, Nn = g.attributes.normal, col = new Float32Array(P.count * 3);
      for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k), nz = Nn.getZ(k), a = Math.atan2(y, -x), n = fbm(x * .4 + z * .2, y * .4 + 9);
        let r = .2 + .06 * n, gg = .21 + .06 * n, b = .24 + .05 * n;   // dark basalt
        const moss = clamp((nz - .25) / .3, 0, 1) * (n > .35 ? 1 : .5); r = lerp(r, .2, moss); gg = lerp(gg, .36, moss); b = lerp(b, .15, moss);
        const stain = Math.exp(-((a / .55) ** 2)) * clamp((z - 1) / 4, 0, 1) * (1 - moss * .6); r = lerp(r, .08, stain); gg = lerp(gg, .09, stain); b = lerp(b, .11, stain);   // wet stain under the lip
        const drip = Math.max(0, Math.sin(a * 37 + n * 6)) ** 12 * .7; r = lerp(r, .17, drip); gg = lerp(gg, .3, drip); b = lerp(b, .14, drip);   // green moss drip lines
        const wl = clamp(1 - z / .8, 0, 1); r = lerp(r, .07, wl); gg = lerp(gg, .08, wl); b = lerp(b, .09, wl);
        col[k * 3] = r; col[k * 3 + 1] = gg; col[k * 3 + 2] = b; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const m = cel417('#ffffff', '#1a1e26', '#4c525e', .7, rockT); m.vertexColors = true; m.side = THREE.DoubleSide;
      const wall = new THREE.Mesh(g, m); wall.castShadow = true; wall.receiveShadow = true; NC(wall); scene.add(wall); S.wall = wall;
      S.wallR = wallR; }
    // ---------------------------------------------------------------- boulders: smooth displaced spheres, wet black at the waterline, moss on top
    const rockMat = cel417('#ffffff', '#141820', '#3c424c', .95, SK.rep(rockT, 1, 1)); rockMat.vertexColors = true;
    S.rocks = [];
    function rock(x, y, zTop, sx, sy, sz, seed, o = {}) {
      const g = new THREE.SphereGeometry(1, 44, 26), P = g.attributes.position, r = rng(seed), bumps = Array.from({ length: 11 }, () => [V3(r() - .5, r() - .5, r() - .5).normalize(), (r() - .35) * .3, 2 + r() * 4]);
      const flat = o.flat ?? 0;
      for (let i = 0; i < P.count; i++) { const v = V3(P.getX(i), P.getY(i), P.getZ(i)).normalize(); let k = 1; for (const [d, a, s] of bumps) k += a * Math.max(0, v.dot(d)) ** s;
        k += .035 * Math.sin(v.x * 11 + seed) * Math.sin(v.y * 9 - seed) + .02 * Math.sin(v.z * 23 + seed * 3);
        let px = v.x * sx * k, py = v.y * sy * k, pz = v.z * sz * k;
        if (flat && pz > sz * (1 - flat)) pz = sz * (1 - flat) + (pz - sz * (1 - flat)) * .06;   // a flat top (sitting rock)
        if (o.face) { const dd = px * o.face.x + py * o.face.y + pz * o.face.z, lim = Math.min(sx, sy) * .62; if (dd > lim) { const e = (dd - lim) * .96; px -= o.face.x * e; py -= o.face.y * e; pz -= o.face.z * e; } }   // a flat face (the chalk board)
        P.setXYZ(i, px, py, pz); }
      g.computeVertexNormals(); g.computeBoundingBox(); const top = g.boundingBox.max.z;
      const m = M(g, rockMat, o.ol ?? .012); m.position.set(x, y, zTop - top); m.castShadow = true;
      const N = g.attributes.normal, col = new Float32Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { const wz = P.getZ(i) + m.position.z, nz = N.getZ(i), n = fbm(P.getX(i) * 2 + seed, P.getY(i) * 2);
        let rr = .16 + .05 * n, gg = .17 + .05 * n, bb = .2 + .05 * n;
        const moss = clamp((nz - .45) / .3, 0, 1) * clamp((wz - (o.wet ?? .25)) / .3, 0, 1) * (o.moss ?? 1) * (n > .3 ? 1 : .4);
        rr = lerp(rr, .21, moss); gg = lerp(gg, .38, moss); bb = lerp(bb, .15, moss);
        const wet = clamp(1 - (wz - (o.wl ?? 0)) / .35, 0, 1); rr = lerp(rr, .06, wet); gg = lerp(gg, .07, wet); bb = lerp(bb, .08, wet);
        col[i * 3] = rr; col[i * 3 + 1] = gg; col[i * 3 + 2] = bb; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      S.rocks.push({ m, x, y, top: zTop, rx: sx, ry: sy }); return m;
    }
    // the flat rock (seat): wide, dark, a smooth wet top; the bank rock; stepping stones to the +Y shore
    S.seatRock = rock(SEAT.x, SEAT.y, SEAT.z, 1.2, 1.0, .95, 31, { flat: .42, moss: .25, wet: .7 });
    rock(BANK.x + .05, BANK.y + .12, BANK.z, .7, .6, .7, 32, { flat: .35, moss: .5, wet: .55 });
    const STONES = [[1.75, 2.55, .36, .55], [2.6, 3.35, .42, .5], [3.45, 4.15, .5, .55], [4.35, 4.95, .66, .7]];
    STONES.forEach(([x, y, z, k], i) => rock(x, y, z, k, k * .85, .6, 40 + i, { flat: .3, wet: .5 }));
    // rim boulders round the plunge pool (gap in front for the sill), the sill, round the calm pool, along the river, foreground
    for (let i = 0; i < 26; i++) { const a = -2.2 + 4.4 * i / 25 + (R() - .5) * .1, rr = POOLR + .1 + R() * .5, k = .5 + R() * .7;
      if (Math.abs(a) > 2.1 && false) continue; const x = -Math.cos(a) * rr, y = Math.sin(a) * rr; if (Math.abs(y) < 1.4 && x > 3) continue;
      rock(x, y, .25 + R() * .7 * k, k * 1.1, k * .9, k * .9, 60 + i, { wet: .4 }); }
    for (const [x, y, k] of [[4.6, 1.75, .55], [4.45, 2.7, .6], [4.7, -1.8, .5], [4.4, -2.75, .65], [5.0, -1.35, .3], [4.95, 1.3, .28]]) rock(x, y, .18 + k * .35, k * 1.2, k, k * .7, 90 + Math.round(x * y * 10), { wet: .35 });
    for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI, x = CALM.cx + Math.cos(a) * (CALM.rx + .3 + R() * .5), y = CALM.cy + Math.sin(a) * (CALM.ry + .3 + R() * .5);
      if (x > CALM.cx + 2.6 && Math.abs(y - .6) < 1.6) continue; if (x < 5.2 && Math.abs(y) < 3.2) continue; const k = .35 + R() * .55; rock(x, y, height(x, y) * .3 + .2 + k * .5, k * 1.2, k, k * .8, 120 + i, { wet: .35 }); }
    S.riverRocks = [];
    for (let i = 0; i < 34; i++) { const u = .02 + R() * .5, p = river.getPointAt(u), tg = river.getTangentAt(u), side = V3(-tg.y, tg.x, 0).normalize(), s = R() < .5 ? -1 : 1, mid = R() < .25 && !(u > UF - .06 && u < UF + .12);
      const s2 = !mid && u < .26 ? 1 : s, off = mid ? (R() - .5) * riverW(u) * .6 : s2 * (riverW(u) / 2 + .1 + R() * .6), k = mid ? .2 + R() * .25 : .35 + R() * .6, x = p.x + side.x * off, y = p.y + side.y * off;
      rock(x, y, p.z + (mid ? .12 + k * .3 : .2 + k * .55), k * 1.2, k, k * .8, 200 + i, { wl: p.z, wet: p.z + .3 }); if (mid) S.riverRocks.push({ p: V3(x, y, p.z), k, dir: tg.clone() }); }
    for (const [x, y, z, k] of [[14.8, 3.1, .9, 1.1], [12.4, -4.8, .9, .9], [17.6, -2.6, -.2, 1.2], [18.8, 3.4, -.3, 1.0], [12.1, 3.6, .9, .7]]) rock(x, y, z, k * 1.3, k, k * .9, 300 + Math.round(x * 7), { wet: .3 });
    // ---------------------------------------------------------------- chalk rock: "1,000 L / s" and "DAY 31" (+ a little tally), facing the pools
    { if (!MCK.GLY['/']) MCK.GLY['/'] = [[[.85, 0], [.15, 1]]];
      if (!MCK.GLY.s) MCK.GLY.s = [[[.8, .5], [.5, .4], [.22, .5], [.28, .7], [.72, .78], [.78, .94], [.5, 1.02], [.18, .94]]];
      const cr = rock(5.85, 3.55, 1.25, .95, .7, 1.05, 777, { moss: .35, wet: .5, face: V3(.88, -.42, .22).normalize() }); S.chalkRock = cr;
      const tex = texCanvas(1024, 520, (c, w, h) => { const r = rng(7771); c.clearRect(0, 0, w, h);
        MCK.chalkText(c, '1,000 L / s', 34, 50, 104, r, .95, 12);
        MCK.chalkText(c, 'DAY 31', 150, 270, 112, r, .95, 12);
        for (let k = 0; k < 4; k++) MCK.chalkLine(c, [[760 + k * 30, 290], [770 + k * 30, 390]], 9, r, .8);
        MCK.chalkLine(c, [[740, 370], [880, 300]], 9, r, .8); MCK.chalkLine(c, [[900, 290], [905, 390]], 9, r, .8); });
      const n = V3(.88, -.42, .22).normalize(), rc = new THREE.Raycaster(V3(5.85, 3.55, .82).addScaledVector(n, 3), n.clone().negate()); cr.updateMatrixWorld(true);
      const hit = rc.intersectObject(cr, false)[0], at = (hit ? hit.point : V3(5.85, 3.55, .82).addScaledVector(n, .9)).addScaledVector(n, .035);
      const pl = SK.sign(1.15, .58, tex, at, n); pl.material = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: hex('#e9ece6'), side: THREE.DoubleSide }); pl.renderOrder = 4; NC(pl);
      S.chalkN = n.clone();
      S.chalkAt = at.clone(); }
    // ---------------------------------------------------------------- the wooden bucket (Yuna's) on the bank rock
    { const g0 = new THREE.Group(); const staveT = texCanvas(512, 128, (c, w, h) => { const r = rng(7781); c.fillStyle = '#b48a58'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = `rgba(60,34,14,${.15 + r() * .2})`; c.fillRect(x, 0, 32, h); c.fillStyle = 'rgba(30,16,6,.7)'; c.fillRect(x, 0, 2, h);
          for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(70,40,18,.35)'; c.beginPath(); c.moveTo(x + 6 + r() * 20, 0); c.lineTo(x + 6 + r() * 20, h); c.stroke(); } } SK.noise(c, w, h, 3000, .12, r); });
      const wood = cel417('#ffffff', '#4a2c18', '#8a6038', .3, staveT), iron = C('#3a3a3e', '#121214', '#26262a', .5), rope = C('#c8b07a', '#5a4a2a');
      const body = M(new THREE.CylinderGeometry(.2, .17, .3, 24, 1, true).rotateX(PI / 2), wood, .008); body.material.side = THREE.DoubleSide; body.position.z = .15; g0.add(body);
      const bot = M(new THREE.CircleGeometry(.17, 24), wood, 0); bot.position.z = .01; g0.add(bot);
      const water = new THREE.Mesh(new THREE.CircleGeometry(.185, 24), C('#2a4a58', '#10202a')); water.position.z = .24; g0.add(water);
      for (const z of [.06, .25]) { const hp = M(new THREE.TorusGeometry(.17 + z * .1, .009, 6, 32), iron, .004); hp.position.z = z; g0.add(hp); }
      const hd = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, -.2, .28), V3(0, -.12, .5), V3(0, .12, .5), V3(0, .2, .28)]), 16, .012, 6), rope, .004); g0.add(hd);
      g0.position.copy(BANK).add(V3(.25, .22, 0)); g0.rotation.z = .4; scene.add(g0); S.bucket = g0; }
    // ---------------------------------------------------------------- pines (cliff top, valley sides) and ferns (cracks, banks)
    const pineM = C('#3c6a4a', '#132820', '#24443a'), trunkM = C('#5a3e2c', '#1e140e');
    const merge = list => { const pos = [], nor = []; for (const g0 of list) { const gi = g0.index ? g0.toNonIndexed() : g0; gi.computeVertexNormals(); const P = gi.attributes.position, Nn = gi.attributes.normal; for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i)); } }
      const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g2; };
    const pineVariant = seed => { const r = rng(seed), lean = (r() - .5) * .6, Ht = 7 + r() * 3, spine = []; for (let i = 0; i <= 6; i++) { const u = i / 6; spine.push(V3(lean * u * u * 1.5 + Math.sin(u * 3 + seed) * .2, Math.cos(u * 2.4 + seed) * .2, u * Ht)); }
      const sc = new THREE.CatmullRomCurve3(spine), trunk = new THREE.TubeGeometry(sc, 12, .22, 6, false), pads = [], nP = 7 + Math.floor(r() * 3);
      for (let k = 0; k < nP; k++) { const u = .3 + .7 * k / (nP - 1), c = sc.getPoint(Math.min(1, u)), a = r() * 7, out = (1 - u) * 1.2 + .2, sx = .6 + (1 - u) * 1.1 + r() * .3;
        const pd = new THREE.IcosahedronGeometry(1, 1), P = pd.attributes.position; for (let i = 0; i < P.count; i++) { const j = .8 + .4 * Math.abs(Math.sin(P.getX(i) * 7.1 + P.getY(i) * 5.3 + seed + k)); P.setXYZ(i, P.getX(i) * sx * j, P.getY(i) * sx * .85 * j, P.getZ(i) * (.34 + .1 * j)); }
        pd.rotateZ(a).translate(c.x + Math.cos(a) * out, c.y + Math.sin(a) * out, c.z + .2); pads.push(pd); }
      return { crown: merge(pads), trunk: merge([trunk]) }; };
    const PV = [pineVariant(11), pineVariant(23), pineVariant(37)];
    { const spots = [];
      for (let i = 0; i < 2600; i++) { const x = lerp(-38, 92, R()), y = lerp(-46, 46, R()), [d] = waterD(x, y), a = Math.atan2(y, -x), r = Math.hypot(x, y);
        if (d < 2.2) continue; if (Math.abs(a) < 2.3 && r < 6.5) continue; if (Math.abs(y) < 7 && x > -4 && x < 34) continue; if (x > 6 && x < 30 && y > 0 && y < 14) continue; if (R() > .55) continue; spots.push([x, y, .8 + R() * .7]); }
      for (let i = 0; i < 34; i++) { const a = (R() - .5) * 4.0, rr = 6 + R() * 10; spots.push([-Math.cos(a) * rr, Math.sin(a) * rr, .7 + R() * .6]); }   // the cliff-top rim
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(); S.pines = [];
      PV.forEach((pv, vi) => { const mine = spots.filter((_, i) => i % 3 === vi), N = mine.length, cr = new THREE.InstancedMesh(pv.crown, pineM, N), crH = new THREE.InstancedMesh(pv.crown, inkMat(.05), N), tr = new THREE.InstancedMesh(pv.trunk, trunkM, N), trH = new THREE.InstancedMesh(pv.trunk, inkMat(.03), N);
        mine.forEach(([x, y, k], i) => { const z = height(x, y) - .3; q.setFromEuler(new THREE.Euler((R() - .5) * .08, (R() - .5) * .08, R() * 7)); m4.compose(V3(x, y, z), q, V3(k, k, k)); cr.setMatrixAt(i, m4); crH.setMatrixAt(i, m4); tr.setMatrixAt(i, m4); trH.setMatrixAt(i, m4); });
        cr.castShadow = tr.castShadow = true; cr.receiveShadow = true; scene.add(cr, crH, tr, trH); S.pines.push(cr, crH); }); }
    // ferns: a frond = curved rachis with alternating pinnae; a clump = 7-9 fronds; instanced clumps that sway
    { const frond = (len, seed) => { const r = rng(seed), pos = [], curve = u => V3(u * len * .95, 0, Math.sin(u * PI * .8) * len * .42 - u * u * len * .3), NP = 20;
        for (let i = 0; i < NP; i++) { const u = .08 + .9 * i / NP, c = curve(u), d = curve(Math.min(1, u + .02)).sub(c).normalize(), pl = Math.sin(PI * Math.min(1, u * 1.15)) * len * .2 + .015, wdt = pl * .2;
          for (const sd of [-1, 1]) { const dir = V3(d.x * .45, sd, d.z * .45 - .25).normalize(), tip = c.clone().addScaledVector(dir, pl), mid = c.clone().addScaledVector(dir, pl * .45), off = d.clone().multiplyScalar(wdt);
            pos.push(c.x, c.y, c.z, mid.x + off.x, mid.y + off.y, mid.z + off.z, tip.x, tip.y, tip.z, c.x, c.y, c.z, tip.x, tip.y, tip.z, mid.x - off.x, mid.y - off.y, mid.z - off.z); } }
        for (let i = 0; i < 24; i++) { const a0 = curve(i / 24), a1 = curve((i + 1) / 24); pos.push(a0.x, -.006, a0.z, a1.x, -.004, a1.z, a1.x, .004, a1.z, a0.x, -.006, a0.z, a1.x, .004, a1.z, a0.x, .006, a0.z); }   // the rachis
        void r; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g; };
      const clump = seed => { const r = rng(seed), list = []; for (let k = 0; k < 9; k++) { const g = frond(.5 + r() * .35, seed + k); g.rotateY(-.25 - r() * .5); g.rotateZ(k / 8 * 2 * PI + r() * .4); list.push(g); } return merge(list); };
      const fernM = C('#5f9a48', '#1d3a1c', '#3c6e30'); fernM.side = THREE.DoubleSide;
      const FG = clump(5), spots = [];
      for (let i = 0; i < 260; i++) { const x = lerp(-8, 30, R()), y = lerp(-12, 12, R()), [d] = waterD(x, y); if (d < .3 || d > 4) continue; const z = height(x, y); if (z > 4) continue; if ([0, .25, .5, .75, 1].some(u => { const c = track015(u)[0]; return Math.hypot(c.x - x, c.y - y) < 3; })) continue; spots.push([x, y, z, .7 + R() * .6]); }
      for (let i = 0; i < 40; i++) { const a = (R() - .5) * 4.1, z = .8 + R() * 12, r = S.wallR(a, z, H(a) + .35) - .15; if (z > H(a)) continue; spots.push([-Math.cos(a) * r, Math.sin(a) * r, z, .55 + R() * .5]); }   // ferns in the wall's cracks
      const N = spots.length, inst = new THREE.InstancedMesh(FG, fernM, N), hull = new THREE.InstancedMesh(FG, inkMat(.0035), N);
      S.ferns = { inst, hull, spots: spots.map(([x, y, z, k]) => ({ x, y, z, k, rot: R() * 7, ph: R() * 7 })) }; inst.castShadow = true; NC(inst); NC(hull); scene.add(inst, hull); }
    // hanging moss strands from the ledges beside the fall
    { const strandM = C('#4e7a3a', '#1a2e16', '#365a2a'); for (let i = 0; i < 26; i++) { const a = (R() < .5 ? -1 : 1) * (.45 + R() * 1.1), z = 3 + R() * 13; if (z > H(a) - .5) continue; const r = S.wallR(a, z, H(a) + .35) - .05, x = -Math.cos(a) * r, y = Math.sin(a) * r, L = .5 + R() * 1.4;
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(x, y, z), V3(x + .05, y, z - L * .5), V3(x + .08, y + (R() - .5) * .1, z - L)]), 6, .025 + R() * .02, 4); const m = M(g, strandM, .004, false); NC(m); } }
    // ---------------------------------------------------------------- water: one Reflector under a painted layer (plunge pool rough, calm pool a mirror)
    const WX0 = -6, WX1 = 12.5, WY0 = -6, WY1 = 6;
    { const mirror = new Reflector(new THREE.PlaneGeometry(WX1 - WX0, WY1 - WY0), { textureWidth: 1280, textureHeight: 720, color: 0x8a9aa4, clipBias: .003 });
      mirror.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, -.003); mirror.userData.mirror = true; NC(mirror); scene.add(mirror); S.mirror = mirror;
      const px = x => (x - WX0) / (WX1 - WX0), py = y => (WY1 - y) / (WY1 - WY0);
      const waterT = texCanvas(2048, 1320, (c, w, h) => { const r = rng(9321); c.fillStyle = '#17323c'; c.fillRect(0, 0, w, h);
        const gC = c.createRadialGradient(px(-.1) * w, py(0) * h, 20, px(-.1) * w, py(0) * h, w * .26); gC.addColorStop(0, '#5f8a92'); gC.addColorStop(.5, '#2b5560'); gC.addColorStop(1, 'rgba(23,50,60,0)'); c.fillStyle = gC; c.fillRect(0, 0, w, h);
        c.lineCap = 'round'; for (let i = 0; i < 420; i++) { const a = r() * 2 * PI, d0 = 1 + r() * 2.6, x0 = Math.cos(a) * d0, y0 = Math.sin(a) * d0; c.strokeStyle = `rgba(235,245,250,${.08 + r() * .22})`; c.lineWidth = 2 + r() * 6; c.beginPath();
          c.moveTo(px(x0) * w, py(y0) * h); const a1 = a + (r() - .5) * .9, d1 = d0 + .4 + r() * 1.1; c.quadraticCurveTo(px(Math.cos(a + .2) * (d0 + d1) / 2) * w, py(Math.sin(a + .2) * (d0 + d1) / 2) * h, px(Math.cos(a1) * d1) * w, py(Math.sin(a1) * d1) * h); c.stroke(); }   // foam streaks
        for (let i = 0; i < 2400; i++) { const x = r() * w, y = r() * h; c.fillStyle = `rgba(255,255,255,${r() * .06})`; c.fillRect(x, y, 2 + r() * 8, 1); } });
      const alphaT = texCanvas(1024, 660, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
        const g1 = c.createRadialGradient(px(-.6) * w, py(0) * h, 0, px(-.6) * w, py(0) * h, w * .26); g1.addColorStop(0, '#fff'); g1.addColorStop(.55, '#e8e8e8'); g1.addColorStop(1, '#6a6a6a'); c.fillStyle = g1;
        c.beginPath(); c.arc(px(0) * w, py(0) * h, w * (POOLR + .3) / (WX1 - WX0), 0, 7); c.fill();
        const g2 = c.createLinearGradient(px(3.2) * w, 0, px(5.8) * w, 0); g2.addColorStop(0, 'rgba(60,60,60,1)'); g2.addColorStop(1, 'rgba(26,26,26,1)'); c.fillStyle = g2; c.fillRect(px(3.2) * w, 0, w, h);
        c.fillStyle = '#101010'; c.beginPath(); c.ellipse(px(CALM.cx) * w, py(CALM.cy) * h, CALM.rx / (WX1 - WX0) * w, CALM.ry / (WY1 - WY0) * h, 0, 0, 7); c.fill();
        const g4 = c.createLinearGradient(px(3.6) * w, 0, px(5.2) * w, 0); g4.addColorStop(0, 'rgba(16,16,16,0)'); g4.addColorStop(1, 'rgba(16,16,16,1)'); c.fillStyle = g4; c.fillRect(px(3.6) * w, py(1.3) * h, px(5.2) * w - px(3.6) * w, (py(-1.3) - py(1.3)) * h);
        const g3 = c.createLinearGradient(px(10) * w, 0, px(12.4) * w, 0); g3.addColorStop(0, 'rgba(26,26,26,0)'); g3.addColorStop(1, 'rgba(120,120,120,1)'); c.fillStyle = g3; c.fillRect(px(10) * w, 0, w, h); });
      const wm = new THREE.MeshBasicMaterial({ map: waterT, alphaMap: alphaT, transparent: true, depthWrite: false, color: hex('#ffffff') });
      const wl = new THREE.Mesh(new THREE.PlaneGeometry(WX1 - WX0, WY1 - WY0), wm); wl.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, .004); wl.renderOrder = 1; NC(wl); scene.add(wl); S.waterLayer = wl;
      // ripple sheen: a repeating squiggle highlight that scrolls (its own repeat), masked to the plunge pool
      const sheenT = texCanvas(512, 512, (c, w, h) => { const r = rng(9322); c.clearRect(0, 0, w, h); c.lineCap = 'round';
        for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, l = 10 + r() * 40; c.strokeStyle = `rgba(255,255,255,${.25 + r() * .5})`; c.lineWidth = 1.5 + r() * 2.5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 4 - r() * 5, x + l, y); for (const dx of [-w, w]) { c.moveTo(x + dx, y); c.quadraticCurveTo(x + dx + l / 2, y - 6, x + dx + l, y); } c.stroke(); } });
      sheenT.wrapS = sheenT.wrapT = THREE.RepeatWrapping; sheenT.repeat.set(9, 6);
      const maskT = texCanvas(512, 330, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(px(-.3) * w, py(0) * h, 0, px(-.3) * w, py(0) * h, w * (POOLR + .2) / (WX1 - WX0)); g.addColorStop(0, '#ddd'); g.addColorStop(.75, '#999'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        const g2 = c.createRadialGradient(px(CALM.cx) * w, py(CALM.cy) * h, 0, px(CALM.cx) * w, py(CALM.cy) * h, w * .2); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(WX1 - WX0, WY1 - WY0), new THREE.MeshBasicMaterial({ map: sheenT, alphaMap: maskT, transparent: true, depthWrite: false, opacity: .3, color: hex('#d8ecf4') }));
      sh.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, .008); sh.renderOrder = 2; NC(sh); scene.add(sh); S.sheen = sheenT;
      // sky-tinted glints on the calm pool (a few bright dashes; the mirror does the rest)
      S.waterBox = [WX0, WX1, WY0, WY1]; }
    // ---------------------------------------------------------------- the river: one ribbon along the curve (flow streaks scroll), with its small fall
    { const NL = 300, NWv = 9, pos = [], uv = [], idx = []; let acc = 0, prev = null;
      for (let i = 0; i <= NL; i++) { const u = i / NL, p = river.getPointAt(u), tg = river.getTangentAt(u), side = V3(-tg.y, tg.x, 0).normalize(), w = riverW(u) - .05;
        if (prev) acc += p.distanceTo(prev); prev = p;
        for (let k = 0; k < NWv; k++) { const c = k / (NWv - 1) - .5, q = p.clone().addScaledVector(side, c * w); q.z += .01 + .03 * (1 - 4 * c * c) * (tg.z < -.3 ? 3 : 1); pos.push(q.x, q.y, q.z); uv.push(k / (NWv - 1), acc / 3); } }
      for (let i = 0; i < NL; i++) for (let k = 0; k < NWv - 1; k++) { const a = i * NWv + k, b = a + NWv; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const baseT = texCanvas(256, 1024, (c, w, h) => { const r = rng(9331); const gg = c.createLinearGradient(0, 0, w, 0); gg.addColorStop(0, '#5a6a5a'); gg.addColorStop(.12, '#24464e'); gg.addColorStop(.5, '#2e5a64'); gg.addColorStop(.88, '#24464e'); gg.addColorStop(1, '#5a6a5a'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
        c.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = 20 + r() * (w - 40), y = r() * h, l = 20 + r() * 90; c.strokeStyle = `rgba(230,244,248,${.1 + r() * .35})`; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (r() - .5) * 12, y + l / 2, x + (r() - .5) * 8, y + l); c.stroke();
          c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y - h + l); c.stroke(); }
        for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${.3 + r() * .4})`; c.fillRect(r() < .5 ? r() * 30 : w - r() * 30, r() * h, 3 + r() * 8, 6 + r() * 20); } });   // edge foam
      baseT.wrapS = THREE.ClampToEdgeWrapping; baseT.wrapT = THREE.RepeatWrapping;
      const rm = new THREE.MeshBasicMaterial({ map: baseT, side: THREE.DoubleSide });
      const rv = new THREE.Mesh(g, rm); rv.renderOrder = 1; NC(rv); scene.add(rv); S.riverTex = baseT;
      const g2 = g.clone(); const P2 = g2.attributes.position; for (let i = 0; i < P2.count; i++) P2.setZ(i, P2.getZ(i) + .012);
      const fT = streakT(9332, 140, .6, 4); fT.repeat.set(2, 1);
      const fm = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ map: fT, transparent: true, opacity: .55, depthWrite: false, color: hex('#eef8fb') })); fm.renderOrder = 2; NC(fm); scene.add(fm); S.riverFoamTex = fT; }
    // ---------------------------------------------------------------- the falls: four layered sheets + two side threads + the mantle on his shoulders
    const fallMat = (tex, color, op) => new THREE.MeshBasicMaterial({ map: tex, color: hex(color), transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, fog: true });
    const TEX = { core: streakT(9341, 90, .55, 14), a: streakT(9342, 300, .95, 5), b: streakT(9343, 220, .9, 3), veil: streakT(9344, 60, .5, 30) };
    for (const k of ['core', 'a', 'b', 'veil']) TEX[k].repeat.set(1, 1);

    const ribbon = (cols, rows) => { const g = new THREE.BufferGeometry(), idx = [];
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((rows + 1) * cols * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((rows + 1) * cols * 2), 2));
      for (let i = 0; i < rows; i++) for (let k = 0; k < cols - 1; k++) { const a = i * cols + k, b = a + cols; idx.push(a, b, a + 1, a + 1, b, b + 1); } g.setIndex(idx); return g; };
    S.fall = [['core', '#9cc4d8', .85, 1.0, -.08, 1.0], ['a', '#f6faff', 1.0, .94, .04, 1.25], ['b', '#ffffff', .9, 1.06, .12, 1.7], ['veil', '#e6f0f6', .3, 1.4, -.18, .8]].map(([k, colr, op, wk, off, spd]) => {
      const g = ribbon(NWF, NHF), m = new THREE.Mesh(g, fallMat(TEX[k], colr, op)); m.frustumCulled = false; m.renderOrder = 5; NC(m); scene.add(m); return { g, m, wk, off, spd, op, tex: TEX[k] }; });
    S.threads = [-1, 1].map(s => { const g = ribbon(5, 30), m = new THREE.Mesh(g, fallMat(TEX.a, '#eef6fc', .8)); m.frustumCulled = false; m.renderOrder = 5; NC(m); scene.add(m); return { g, m, s }; });
    S.mantle = [0, 1, 2].map(i => { const g = ribbon(7, 16), m = new THREE.Mesh(g, fallMat(TEX.a, '#eef6fc', .72)); m.frustumCulled = false; m.renderOrder = 6; NC(m); scene.add(m); return { g, m, i }; });
    // ---------------------------------------------------------------- particles: spray at the foot, mist, crowns (soft points, pure in t)
    const ptsMat = (color, additive = false) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { map: { value: softT }, col: { value: hex(color) }, scale: { value: 600 } },
      vertexShader: 'attribute float aSize; attribute float aAlpha; varying float vA; uniform float scale; void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * scale / max(.1, -mv.z); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform sampler2D map; uniform vec3 col; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(col, t.a * vA); }' });
    const points = (n, color, additive) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(n), 1)); g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(n), 1));
      const p = new THREE.Points(g, ptsMat(color, additive)); p.frustumCulled = false; p.renderOrder = 7; NC(p); scene.add(p); return { p, g, n, D: Array.from({ length: n }, () => [R(), R(), R(), R(), R(), R()]) }; };
    S.spray = points(420, '#f4f8fb'); S.mist = points(36, '#e4ecf1'); S.mistFar = points(22, '#dce6ec'); S.footFoam = points(220, '#ffffff'); S.smallFallFoam = points(160, '#ffffff');
    S.crowns = Array.from({ length: 6 }, () => points(70, '#ffffff'));
    // splash rings / foam discs / bubbles (pooled), ripple rings, drifting foam patches, floating leaves
    const ringGeo = new THREE.RingGeometry(.86, 1, 48), discGeo = new THREE.CircleGeometry(1, 32);
    const foamT = texCanvas(256, 256, (c, w, h) => { const r = rng(9351); c.clearRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const a = r() * 7, d = r() * 100, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, rr = 4 + r() * 18; c.fillStyle = `rgba(255,255,255,${.25 + r() * .5})`; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,0)'; }
      c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(0,0,0,.8)'; c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 7, 0, 7); c.fill(); } });
    const mkFlat = (geo2, color, op, map = null) => { const m = new THREE.Mesh(geo2, new THREE.MeshBasicMaterial({ color: hex(color), map, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 3; m.visible = false; NC(m); scene.add(m); return m; };
    S.splashPool = Array.from({ length: 6 }, (_, i) => ({ ring: mkFlat(ringGeo, '#f4fbff', .9), ring2: mkFlat(ringGeo, '#dcecf4', .6), disc: mkFlat(discGeo, '#ffffff', .8, foamT), crown: S.crowns[i],
      bubbles: Array.from({ length: 10 }, () => { const b = M(new THREE.SphereGeometry(1, 12, 8, 0, 2 * PI, 0, PI / 2).rotateX(PI / 2), C('#e8f4fa', '#6a8a9a', null, .9), .002, false); b.visible = false; NC(b); return b; }) }));
    S.ripples = Array.from({ length: 34 }, (_, i) => ({ m: mkFlat(ringGeo, '#dfeef4', .5), ph: R(), life: .9 + R() * .7, seed: i }));
    S.foam = Array.from({ length: 30 }, () => ({ m: mkFlat(discGeo, '#ffffff', .75, foamT), ph: R(), a: R() * 2 * PI, sp: .18 + R() * .2, k: .3 + R() * .5, rot: R() * 7 }));
    { const leafG = (() => { const s = new THREE.Shape(); s.moveTo(0, -.05); s.quadraticCurveTo(.045, 0, 0, .06); s.quadraticCurveTo(-.045, 0, 0, -.05); return new THREE.ShapeGeometry(s, 5); })();
      S.leaves = Array.from({ length: 9 }, (_, i) => { const m = M(leafG, C(['#c8642a', '#d8a03a', '#8a9a3a'][i % 3], '#5a2a10', null, .3), .003, false); m.material.side = THREE.DoubleSide; m.scale.setScalar(.8 + R() * .5); NC(m); return { m, ph: R(), y0: (R() - .5) * 3.4, sp: .05 + R() * .05, rot: R() * 7 }; }); }
    // ---------------------------------------------------------------- the rainbow (a faint arc in the spray, sunward side)
    { const rbT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const cols = ['255,80,80', '255,170,60', '255,240,90', '110,230,110', '90,170,255', '160,110,255'];
        cols.forEach((cc, i) => { c.strokeStyle = `rgba(${cc},.55)`; c.lineWidth = 9; c.beginPath(); c.arc(w / 2, h, h * .9 - i * 9, PI, 2 * PI); c.stroke(); });
        c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(0,0,0,1)'); g.addColorStop(.75, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const rb = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ map: rbT, transparent: true, opacity: .07, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      rb.position.set(1.2, -.3, 1.8); rb.up.set(0, 0, 1); rb.lookAt(V3(20, -2, 2.4)); rb.renderOrder = 8; NC(rb); scene.add(rb); S.rainbow = rb; }
    // ---------------------------------------------------------------- far: forested ridge, mountain ranges in mist, sky
    { const farH = (x, y) => { const d = Math.hypot(x - 10, y), ring = clamp((d - 120) / 200, 0, 1), rd = (u, v) => 1 - Math.abs(fbm(u, v) * 2 - 1);
        return (Math.pow(rd(x * .004, y * .004), 2) * 160 + Math.pow(rd(x * .012 + 7, y * .012), 2) * 40) * ring + 18 * clamp((d - 60) / 80, 0, 1); };
      const g = new THREE.PlaneGeometry(3000, 3000, 180, 180), P = g.attributes.position, col = new Float32Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { const x = P.getX(i) + 10, y = P.getY(i), d = Math.hypot(x - 10, y), h0 = farH(x, y); P.setXYZ(i, x, y, h0 - 8); const f = clamp((d - 100) / 900, 0, 1);
        col[i * 3] = lerp(.24, .66, f); col[i * 3 + 1] = lerp(.36, .72, f); col[i * 3 + 2] = lerp(.3, .82, f); }
      g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const m = cel417('#ffffff', '#4a5a78', '#7a88a6'); m.vertexColors = true; const far = new THREE.Mesh(g, m); far.position.z = 0; NC(far); scene.add(far);
      const puffT = texCanvas(128, 128, (c, w, h) => { const r = rng(9361); for (let i = 0; i < 14; i++) { const x = 64 + (r() - .5) * 50, y = 64 + (r() - .5) * 30, rad = 22 + r() * 34, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, 'rgba(255,255,255,.5)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
      S.farMist = []; for (let i = 0; i < 90; i++) { const a = R() * 2 * PI, d = 70 + Math.pow(R(), .7) * 700, x = 10 + Math.cos(a) * d, y = Math.sin(a) * d, z = 10 + R() * 30 + d * .02;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, color: hex('#e4ecf2'), transparent: true, opacity: .7, depthWrite: false, fog: true })); const k = 30 + d * .12; sp.scale.set(k * 2, k * .6, 1); sp.position.set(x, y, z); sp.renderOrder = 0; NC(sp); scene.add(sp); S.farMist.push({ sp, base: sp.position.clone(), ph: R() * 7, v: .3 + R() * .8 }); }
      const sky = new THREE.Mesh(new THREE.SphereGeometry(2400, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: V3(1, 0, .3) } },
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform vec3 sun; varying vec3 vD; void main(){ float up = clamp(vD.z, -.1, 1.0), s = max(dot(normalize(vD), normalize(sun)), 0.0);
          vec3 top = vec3(.33, .53, .82), hor = vec3(.82, .86, .9), warm = vec3(1.0, .8, .55); float low = 1.0 - clamp(sun.z * 2.2, 0.0, 1.0);
          vec3 c = mix(hor, top, pow(clamp(up * 1.6, 0.0, 1.0), .7)); float sh = clamp(dot(normalize(vD.xy), normalize(sun.xy)) * .5 + .5, 0.0, 1.0);
          c = mix(c, warm, (pow(sh, 3.0) * .55 + pow(s, 14.0) * .4) * (1.0 - clamp(up * 1.8, 0.0, 1.0)) * (.35 + .65 * low)); c += vec3(1.0, .92, .75) * pow(s, 700.0) * 1.4;
          gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` }));
      sky.position.set(10, 0, 0); sky.renderOrder = -10; NC(sky); scene.add(sky); S.sky = sky; }
    // ---------------------------------------------------------------- the dragonfly and the fish (props driven by dragonfly(t) / fishJump(t0))
    { const g0 = new THREE.Group(), body = C('#2a8aa8', '#0a2a3a', '#1a5a74', .8), eye = C('#5ad0a0', '#0e3a2c', '#2a8a68', .9), dark = C('#14181e', '#050608');
      const th = M(geo(...ellipGeo(.016, .013, .014, 14, 10)), body, .002); g0.add(th);
      for (let i = 0; i < 9; i++) { const sg = M(geo(...ellipGeo(.008, .0065, .0065, 10, 8)), i % 2 ? dark : body, .0015); sg.position.set(-.018 - i * .0125, 0, -.001 * i); g0.add(sg); }
      const hd = M(geo(...ellipGeo(.009, .011, .009, 12, 8)), body, .0015); hd.position.set(.02, 0, .002); g0.add(hd);
      for (const s of [-1, 1]) { const e = M(geo(...ellipGeo(.0075, .0075, .0075, 12, 8)), eye, .0015); e.position.set(.023, s * .008, .006); g0.add(e); }
      const wT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = 'rgba(220,240,250,.35)'; c.beginPath(); c.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 4, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(30,40,50,.6)'; c.lineWidth = 1.2;
        for (let x = 10; x < w; x += 14) { c.beginPath(); c.moveTo(x, 8); c.lineTo(x + 4, h - 8); c.stroke(); } c.beginPath(); c.moveTo(4, h / 2); c.lineTo(w - 4, h / 2); c.stroke(); c.fillStyle = 'rgba(30,40,50,.8)'; c.fillRect(w - 26, h / 2 - 10, 10, 6); });
      const wm = new THREE.MeshBasicMaterial({ map: wT, transparent: true, depthWrite: false, side: THREE.DoubleSide });
      const wings = []; for (const [x, s] of [[.006, 1], [.006, -1], [-.006, 1], [-.006, -1]]) { const piv = new THREE.Group(); piv.position.set(x, s * .006, .009);
        const wpl = new THREE.Mesh(new THREE.PlaneGeometry(.018, .075), wm); wpl.position.y = s * .04; wpl.rotation.z = (x > 0 ? 1 : -1) * s * .12; piv.add(wpl); g0.add(piv); wings.push({ piv, s, fr: x > 0 }); }
      g0.scale.setScalar(1.7); g0.visible = false; NC(g0); scene.add(g0); S.df = { g0, wings }; }
    { const g0 = new THREE.Group(), silver = C('#b8c8d0', '#3a4a5a', '#7a8c9a', .9), back = C('#4a6a7a', '#16242e', '#2e4656', .6), fin = C('#7a9aaa', '#2a3a48', null, .4); fin.side = THREE.DoubleSide;
      const b1 = M(geo(...ellipGeo(.17, .045, .06, 20, 12)), silver, .004); g0.add(b1); const b2 = M(geo(...ellipGeo(.15, .035, .03, 18, 10)), back, .003); b2.position.set(-.005, 0, .03); g0.add(b2);
      const tailG = new THREE.BufferGeometry(); tailG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.1, 0, .065, -.1, 0, -.065], 3)); tailG.computeVertexNormals();
      const tail = new THREE.Group(); tail.position.x = -.16; const tm = M(tailG, fin, .003); tail.add(tm); g0.add(tail);
      const dors = M(tailG.clone().scale(.55, 1, .7), fin, .002); dors.position.set(.02, 0, .055); dors.rotation.y = .3; g0.add(dors);
      for (const s of [-1, 1]) { const e = M(new THREE.SphereGeometry(.01, 8, 6), C('#101014', '#000'), .001); e.position.set(.12, s * .028, .015); g0.add(e); }
      g0.visible = false; NC(g0); scene.add(g0); S.fishM = { g0, tail }; }
    // ---------------------------------------------------------------- lights: the sun (moved by sun(u)), cool sky fill, a crisp back rim, warm bounce
    const sunL = new THREE.DirectionalLight(0xffd29a, 2.9); sunL.castShadow = true; sunL.target.position.set(1, 0, 1); scene.add(sunL.target);
    Object.assign(sunL.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 220 }); sunL.shadow.camera.updateProjectionMatrix(); sunL.shadow.mapSize.set(4096, 4096); sunL.shadow.bias = -.0004; sunL.shadow.normalBias = .05; scene.add(sunL);
    const hemi = new THREE.HemisphereLight(0xa8c2e6, 0x3a4a3c, .5); scene.add(hemi);
    const fill = new THREE.DirectionalLight(0x9ab4dc, .45); fill.position.set(40, 30, 20); scene.add(fill);
    const rimL = new THREE.DirectionalLight(0xfff0d8, 1.1); rimL.position.set(-30, -6, 12); scene.add(rimL);   // from the falls side: a crisp rim on him and the rocks
    S.lights = { sunL, hemi, fill, rimL };
    return {};
  });
  // ================================================================ API
  const WP = { root: api.root, group: api.root, lights: S.lights, river, height };
  // sun: WP.sunAzEl(az, el) in degrees (az 0 = from downstream +X, negative = from the -Y bank side); the valley opens downstream, so a low sun
  // only reaches the pool from about -30..+30 deg; WP.sun(u) is the time-lapse (s011): u 0 = early (az -55, low, the bank shades the pool),
  // .5 = noon (az 0, high), 1 = late (az +55, low); the rock and wall shadows sweep round the seat like clock hands.
  WP.sunAzEl = (azD, elD) => { const az = azD * PI / 180, el = elD * PI / 180, d = V3(Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el)), L = S.lights.sunL, warm = clamp(1.25 - el / .7, 0, 1);
    L.position.copy(L.target.position).addScaledVector(d, 90); L.color.setRGB(1, lerp(.95, .8, warm), lerp(.86, .58, warm)); L.intensity = lerp(3.5, 3.2, warm);
    S.lights.hemi.intensity = lerp(.55, .42, warm); S.sky.material.uniforms.sun.value.copy(d); return d; };
  WP.sun = u => { S.sunU = u; u = clamp(u, 0, 1); return WP.sunAzEl(lerp(-55, 55, u), 14 + 44 * Math.sin(PI * u)); };
  WP.morning = () => WP.sunAzEl(-15, 24);   // the default: warm low morning sun from the downstream-left, crisp shadows
  WP.morning();
  WP.flow = k => { S.flow = clamp(k, 0, 1); };
  WP.setHead = (p, h) => { S.head = p ? p.clone() : null; S.headH = h ?? (p ? p.z - SEAT.z : 0); };
  WP.splash = (t0, at, k = 1) => { S.splashes.push({ t0, at: at.clone(), k }); return S.splashes.length - 1; };
  WP.riverAt = u => river.getPointAt(clamp(u, 0, 1)).clone();
  WP.riverPath = (n = 24, u0 = 0, u1 = .5) => Array.from({ length: n }, (_, i) => { const p = river.getPointAt(lerp(u0, u1, i / (n - 1))); return V3(p.x, p.y, p.z + .06); });   // just above the ribbon's crown
  const FISH0 = river.getPointAt(UF + .045);   // a little below the small fall
  WP.fishJump = (t0, at = FISH0, dir = null) => { S.fish.push({ t0, at: at.clone(), dir: (dir || V3(0, 1, 0)).clone().setZ(0).normalize() }); };
  // the fall's foot: on his head (mantle) or on the rock
  const fallEnd = () => S.head ? S.head.clone() : SEAT.clone().add(V3(.1, 0, .02));
  // ---------------------------------------------------------------- anchors and cameras
  WP.anchors = { seat: SEAT.clone(), seatYaw: 0, bank: BANK.clone(), bankYaw: Math.atan2(-BANK.y, -BANK.x),
    bankPath: [V3(5.4, 5.6, height(5.4, 5.6)), V3(4.35, 4.95, .66), V3(3.45, 4.15, .5), V3(2.6, 3.35, .42), V3(1.75, 2.55, .36), BANK.clone()],
    landing: V3(.5, -2.75, 0), lip: LIP.clone(), chalk: S.chalkAt.clone(), calm: V3(CALM.cx, CALM.cy, 0), smallFall: river.getPointAt(UF).clone(), uFall: UF, fish: FISH0.clone(),
    reflect: V3(6.3, -.1, 0), bucket: S.bucket.position.clone(), chalkN: S.chalkN.clone() };
  const safe = (p, clear = 1.2) => { p.z = Math.max(p.z, height(p.x, p.y) + clear); return p; };   // cameras never inside the banks
  WP.cams = {
    s009: [safe(V3(22, 5.2, 4.2), 2.2), V3(-1.2, 0, 7.6), 22],          // extreme wide from downstream: river, calm pool, chalk rock, the flat rock under the fall, the gorge
    s011: [V3(3.0, -.75, 1.42), V3(-.1, 0, 1.28), 48],       // medium, chest height: his face and shoulders under the water
    s012: [V3(8.6, -.35, .38), V3(-.1, 0, -1.0), 95],         // close (long lens, low) on the calm pool surface: his reflection, upside down; the real him is out of frame
    s013: [safe(V3(8.4, -5.0, 2.3)), V3(.7, 1.1, 1.05), 26],       // wide on the pool and the bank: Yuna comes up the stepping stones
    s015: [V3(12.2, -2.6, 1.1), V3(14.2, .6, -.2), 30],      // insert on the river (the start of the downstream track)
    s016: [safe(V3(8.8, -3.4, 1.95)), V3(.3, .55, 1.55), 24],      // the one wide: him standing on the rock, Yuna on the bank, chest-height camera
    s019: [safe(V3(9.4, -4.6, 3.1)), V3(-.6, .4, 2.6), 22],        // wide with sky room for the flip into the pool
    s021: [V3(1.7, -.9, 1.35), V3(.45, -2.75, 0), 32],       // medium on the pool surface at the landing point (looking at the side wall)
  };
  WP.track015 = u => { const [c, q] = track015(u); return [c, q, 26]; };
  WP.bucket = S.bucket; WP.bucketHandle = () => S.bucket.localToWorld(V3(0, 0, .5));
  WP.show = v => { api.root.visible = v; };
  WP.env = () => { scene.background = hex('#c4d2dc'); scene.fog = new THREE.FogExp2(hex('#c4d2dc'), .0042); };
  // ---------------------------------------------------------------- live (everything pure in t)
  const tmp = V3(), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), eu = new THREE.Euler();
  function setRibbon(g, cols, rows, fn) { const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i <= rows; i++) for (let k = 0; k < cols; k++) { const [p, u, v] = fn(i / rows, k / (cols - 1) * 2 - 1); P.setXYZ(i * cols + k, p.x, p.y, p.z); U.setXY(i * cols + k, u, v); } P.needsUpdate = U.needsUpdate = true; g.computeBoundingSphere(); }
  function pointsSet(sys, fn) { const P = sys.g.attributes.position, Sz = sys.g.attributes.aSize, A = sys.g.attributes.aAlpha; for (let i = 0; i < sys.n; i++) { const r = fn(i, sys.D[i]); if (!r) { A.setX(i, 0); P.setXYZ(i, 0, 0, -50); continue; } P.setXYZ(i, r[0], r[1], r[2]); Sz.setX(i, r[3]); A.setX(i, r[4]); } P.needsUpdate = Sz.needsUpdate = A.needsUpdate = true; }
  WP.live = t => {
    const H0 = gl.getSize(new THREE.Vector2()).y, sc = H0 / (2 * Math.tan(cam.fov * PI / 360));
    for (const sys of [S.spray, S.mist, S.mistFar, S.footFoam, S.smallFallFoam, ...S.crowns]) sys.p.material.uniforms.scale.value = sc;
    const E = fallEnd(), fk = S.flow, onHead = !!S.head;
    // ---- main fall: lip -> E, accelerating streaks (v ~ sqrt(drop)), narrowing; four sheets at different depths and speeds
    const drop = LIP.z - E.z;
    for (const L of S.fall) { L.m.visible = fk > .02; L.m.material.opacity = L.op * (.35 + .65 * fk);
      setRibbon(L.g, NWF, NHF, (tau, c) => { const z = LIP.z - drop * tau * tau, x = lerp(LIP.x, E.x, tau) + L.off * (1 - tau * .7), w = lerp(3.2, onHead ? .7 : 1.15, Math.pow(tau, .7)) * L.wk * (.45 + .55 * fk);
        const y = lerp(LIP.y, E.y, tau) + c * w / 2, bulge = .22 * w * (1 - c * c), wob = .04 * Math.sin(c * 5 + tau * 9) * tau;
        return [V3(x + bulge + wob, y, z), (c + 1) / 2, Math.sqrt(Math.max(0, LIP.z - z)) * .42]; });
      L.tex.offset.y = -t * L.spd * 1.6; L.tex.offset.x = .03 * Math.sin(t * .7 + L.spd); }
    // side threads: straight into the plunge pool behind the rock
    for (const T of S.threads) { const top = V3(LIP.x - .55, T.s * 1.35, LIP.z - .8), bot = V3(-2.75, T.s * 1.85, 0); T.m.visible = fk > .02;
      setRibbon(T.g, 5, 30, (tau, c) => [top.clone().lerp(bot, tau).add(V3(0, c * .18 * (1 + tau), (top.z - bot.z) * (tau - tau * tau) * 0 )).setZ(lerp(top.z, bot.z, tau * tau)), (c + 1) / 2, Math.sqrt(tau) * 3]); }
    // the mantle: the water splits on his head and sheds off both shoulders and his back
    for (const Mn of S.mantle) { Mn.m.visible = onHead && fk > .02; if (!Mn.m.visible) continue; const hH = S.headH, sd = Mn.i === 0 ? 1 : Mn.i === 1 ? -1 : 0;
      setRibbon(Mn.g, 7, 16, (q, c) => { const side = sd ? V3(0, sd, 0) : V3(-1, 0, 0), dn = Math.min(1, q * 1.15);
        const out = sd ? (.1 + .28 * Math.sqrt(dn) + .12 * dn) : (.12 + .26 * Math.sqrt(dn)), p = E.clone().addScaledVector(side, out).add(V3(sd ? -.05 - .06 * dn : -.02, 0, -hH * (dn * dn * .55 + dn * .45) + .02));
        const across = sd ? V3(1, 0, 0) : V3(0, 1, 0), wdt = (sd ? .22 : .3) + .2 * dn; return [p.addScaledVector(across, c * wdt / 2), (c + 1) / 2, q * 1.6]; });
      Mn.m.material.map.offset.y = -t * 2.4; }
    // ---- spray at the foot (bursting outward, drifting toward the camera side), foam boil, mist at two depths
    const sprayA = .32 * (.08 + .92 * fk), cp = cam.position, near = p => clamp((Math.hypot(p[0] - cp.x, p[1] - cp.y, p[2] - cp.z) - 1.2) / 2.5, 0, 1);
    pointsSet(S.spray, (i, D) => { const life = .6 + D[0] * .7, a = ((t + D[1] * life) % life), u = a / life, ang = PI * (.45 + 1.1 * D[2]), up = .2 + D[3] * .9, sp = (1.2 + D[4] * 2.2) * (.5 + .5 * fk);
      const dx = Math.cos(ang) * sp, dy = Math.sin(ang) * sp, k = (1 - Math.exp(-2.4 * a)) / 2.4, sd = onHead ? (D[5] < .5 ? -1 : 1) * .22 : 0;
      const q = [E.x + dx * k - .05, E.y + sd + dy * k, E.z - (onHead ? .32 : 0) + up * 2 * k - 2.4 * a * a, .025 + .06 * u + D[5] * .03, 0]; q[4] = sprayA * 1.6 * Math.sin(PI * u) * near(q); return q; });
    pointsSet(S.footFoam, (i, D) => { const life = .5 + D[0] * .5, a = ((t + D[1] * life) % life), u = a / life, ang = D[2] * 2 * PI, r0 = .4 + D[3] * 1.4;
      const base = D[5] < .55 ? V3(-2.75, (D[5] < .27 ? -1 : 1) * 1.85, 0) : SEAT.clone().add(V3(0, 0, -SEAT.z));
      const rr = (D[5] < .55 ? .2 + .5 * D[3] : r0 * .8 + .5) + u * .25; const q = [base.x + Math.cos(ang) * rr, base.y + Math.sin(ang) * rr, .03 + .1 * Math.sin(PI * u), .1 + .14 * D[4], 0]; q[4] = .6 * Math.sin(PI * u) * fk * near(q); return q; });
    pointsSet(S.mist, (i, D) => { const life = 6 + D[0] * 5, a = ((t + D[1] * life) % life), u = a / life, ang = PI + (D[2] - .5) * 2.4, r0 = .6 + D[3] * 2.4;
      const q = [-.8 + Math.cos(ang) * (r0 + u * 1.5), Math.sin(ang) * (r0 + u * 2.2), .5 + D[4] * 2 + u * 3.5, 1.6 + 2 * u + D[5], 0]; q[4] = .07 * Math.sin(PI * u) * (.4 + .6 * fk) * near(q); return q; });
    pointsSet(S.mistFar, (i, D) => { const life = 14 + D[0] * 8, a = ((t + D[1] * life) % life), u = a / life, ang = PI + (D[2] - .5) * 3.4, rr = 3.5 + D[3] * 3;
      const q = [Math.cos(ang) * rr + u * 2, Math.sin(ang) * rr * 1.3, 2 + D[4] * 14 + u * 2, 5 + D[5] * 4, 0]; q[4] = .03 * Math.sin(PI * u) * near(q); return q; });
    // small fall on the river: foam boil at its foot
    { const top = river.getPointAt(UF - .004), foot = river.getPointAt(UF + .01);
      pointsSet(S.smallFallFoam, (i, D) => { const life = .45 + D[0] * .5, a = ((t + D[1] * life) % life), u = a / life, ang = D[2] * 2 * PI, rr = .2 + D[3] * 1.1;
        const q = [foot.x + Math.cos(ang) * rr * .6 + u * .5, foot.y + Math.sin(ang) * rr * .8, foot.z + .04 + .25 * Math.sin(PI * u) * D[4], .06 + .12 * D[5], 0]; q[4] = .6 * Math.sin(PI * u) * near(q); return q; }); void top; }
    // ---- water: sheen scroll, river flow, ripple rings, drifting foam, floating leaves
    S.sheen.offset.set(t * .013, -t * .021);
    S.riverTex.offset.y = -t * .55; S.riverFoamTex.offset.y = -t * .95;
    S.ripples.forEach((rp, i) => { const q = t / rp.life + rp.ph, cyc = Math.floor(q), u = q - cyc, rr = rng(11 + i * 131 + cyc * 7919);
      let src; const pick = rr(); if (pick < .35) src = V3(-2.75, -1.85, 0); else if (pick < .7) src = V3(-2.75, 1.85, 0); else { const a = rr() * 2 * PI; src = V3(SEAT.x + Math.cos(a) * 1.25, Math.sin(a) * 1.05, 0); }
      const jx = (rr() - .5) * .8, jy = (rr() - .5) * .8, s = .12 + u * 1.1; rp.m.visible = fk > .05; rp.m.position.set(src.x + jx, src.y + jy, .012); rp.m.scale.set(s, s, 1); rp.m.material.opacity = .5 * (1 - u) ** 1.6 * Math.min(1, u * 6); });
    S.foam.forEach((f, i) => { const life = 9, q = t / life + f.ph, u = q - Math.floor(q), d = 1.1 + u * life * f.sp, a = f.a + .25 * Math.sin(u * 3 + i);
      let x = SEAT.x + Math.cos(a) * d, y = Math.sin(a) * d * .9; if (Math.hypot(x, y) > POOLR - .2 && x < 4) { f.m.visible = false; return; }
      f.m.visible = fk > .05; f.m.position.set(x, y, .014); f.m.rotation.z = f.rot + u * 1.5; f.m.scale.setScalar(f.k * (.7 + u * .6)); f.m.material.opacity = .3 * Math.sin(PI * u) ** .6; });
    S.leaves.forEach((L, i) => { const life = 70, q = t / life + L.ph, u = q - Math.floor(q), x = lerp(5.2, 10.8, u), y = CALM.cy + L.y0 * Math.sin(PI * u) * .9 + .2 * Math.sin(u * 7 + i);
      L.m.position.set(x, y, .016); L.m.rotation.set(0, 0, L.rot + u * 2 + .2 * Math.sin(t * .8 + i)); });
    // ---- splashes: ring spreads and the surface is flat again at exactly 1 s; crown droplets; then a few bubbles
    S.splashPool.forEach((P, si) => { const sp = S.splashes[S.splashes.length - 1 - si]; const hide = () => { P.ring.visible = P.ring2.visible = P.disc.visible = false; P.crown.p.visible = false; P.bubbles.forEach(b => { b.visible = false; }); };
      if (!sp) return hide(); const a = t - sp.t0, k = sp.k; if (a < 0 || a > 3) return hide();
      const u = clamp(a, 0, 1), on = a < 1, z = sp.at.z + .015;
      P.ring.visible = on; P.ring2.visible = on && a > .12; P.disc.visible = on; P.crown.p.visible = a < .7;
      if (on) { const r1 = k * (.15 + 1.6 * (1 - (1 - u) ** 2)), r2 = k * (.1 + 1.1 * (1 - (1 - clamp((a - .12) / .88, 0, 1)) ** 2));
        P.ring.position.set(sp.at.x, sp.at.y, z); P.ring.scale.set(r1, r1, 1); P.ring.material.opacity = .9 * (1 - u) ** 1.4;
        P.ring2.position.set(sp.at.x, sp.at.y, z); P.ring2.scale.set(r2, r2, 1); P.ring2.material.opacity = .6 * (1 - u) ** 1.6;
        P.disc.position.set(sp.at.x, sp.at.y, z - .002); P.disc.scale.setScalar(k * (.35 + .5 * u)); P.disc.material.opacity = .85 * (1 - u) ** 2; }
      if (a < .7) pointsSet(P.crown, (i, D) => { const ang = D[0] * 2 * PI, v = (1.6 + D[1] * 2.4) * k, vz = (2.5 + D[2] * 3) * Math.sqrt(k), zz = vz * a - 4.9 * a * a; if (zz < -.02) return null;
        return [sp.at.x + Math.cos(ang) * v * a * .5, sp.at.y + Math.sin(ang) * v * a * .5, z + zz, .05 + .06 * D[3], .9 * (1 - a / .7)]; });
      P.bubbles.forEach((b, i) => { const rr = rng(sp.t0 * 1000 + i * 17 + 5), tb = 1 + .13 * i + rr() * .1, ab = a - tb, life = .32 + rr() * .2; b.visible = ab >= 0 && ab < life; if (!b.visible) return;
        const s = (.018 + rr() * .03) * k * Math.min(1, ab / (life * .7) * 1.2); b.position.set(sp.at.x + (rr() - .5) * .7 * k, sp.at.y + (rr() - .5) * .7 * k, sp.at.z + .005); b.scale.setScalar(s); }); });
    // ---- the fish: one arc (1.6 m long, .85 m high, .9 s), splash in and out
    { const F = S.fish[S.fish.length - 1], g0 = S.fishM.g0; g0.visible = false;
      if (F) { const a = t - F.t0, D = .9; if (a >= 0 && a <= D) { const u = a / D, p = F.at.clone().addScaledVector(F.dir, (u - .5) * 1.6); p.z += .85 * 4 * u * (1 - u) - .05;
          const vz = .85 * 4 * (1 - 2 * u) / D, vh = 1.6 / D; g0.visible = true; g0.position.copy(p); g0.rotation.set(0, -Math.atan2(vz, vh), Math.atan2(F.dir.y, F.dir.x), 'ZYX'); S.fishM.tail.rotation.z = .5 * Math.sin(a * 40); } } }
    // ---- ferns sway, far mist drifts
    { const fs = S.ferns; fs.spots.forEach((f, i) => { eu.set(.06 * Math.sin(t * 1.3 + f.ph) * (f.z < 1.5 ? 1.6 : 1), .05 * Math.cos(t * 1.1 + f.ph * 1.7), f.rot); qq.setFromEuler(eu); m4.compose(tmp.set(f.x, f.y, f.z - .05), qq, V3(f.k, f.k, f.k)); fs.inst.setMatrixAt(i, m4); fs.hull.setMatrixAt(i, m4); });
      fs.inst.instanceMatrix.needsUpdate = fs.hull.instanceMatrix.needsUpdate = true; }
    S.farMist.forEach(({ sp, base, ph, v }) => sp.position.set(base.x + t * v, base.y + 3 * Math.sin(t * .05 + ph), base.z + Math.sin(t * .08 + ph)));
  };
  // ---------------------------------------------------------------- the dragonfly: flies in (zig-zag hover), lands on the head top at tLand, stays
  WP.dragonfly = (t, headTop, tLand = 1.2) => { const D = S.df; if (!headTop) { D.g0.visible = false; return; } const T0 = tLand - 1.7;
    if (t < T0) { D.g0.visible = false; return; } D.g0.visible = true; const perch = headTop.clone().add(V3(0, 0, .012));
    let pos, yaw, pitch = 0, flap;
    if (t < tLand) { const u = (t - T0) / 1.7, pts = [perch.clone().add(V3(2.2, -1.6, .9)), perch.clone().add(V3(1.1, -.5, .55)), perch.clone().add(V3(.55, .35, .35)), perch.clone().add(V3(.25, .1, .18)), perch.clone().add(V3(.06, 0, .05)), perch];
      const cv = new THREE.CatmullRomCurve3(pts), e = 1 - (1 - u) ** 1.6; pos = cv.getPoint(e); const tg = cv.getTangent(Math.min(.999, e)); yaw = Math.atan2(tg.y, tg.x); pos.z += .02 * Math.sin(t * 31) * (1 - u); flap = 1; }
    else { pos = perch; yaw = .35; const a = t - tLand; flap = a < .25 ? 1 - a / .25 : (Math.sin(t * 2.1) > .985 ? .4 : 0); }
    D.g0.position.copy(pos); D.g0.rotation.set(0, pitch, yaw, 'ZYX');
    D.wings.forEach((w, i) => { const beat = Math.sin(t * 2 * PI * 27 + (w.fr ? 0 : 1.6)); w.piv.rotation.x = w.s * (flap ? .9 * beat * flap : .05) ; w.piv.rotation.z = (w.fr ? 1 : -1) * .18; void i; }); };
  WP.live(0);
  return WP;
}
