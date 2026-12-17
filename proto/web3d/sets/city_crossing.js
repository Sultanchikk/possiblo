// sets/city_crossing.js: city_crossing, a crowded downtown crossing in light rain at 9 a.m. (monk_crush c04, helper 1's c03_s025; BIBLE §4).
// Include sets/tartarus/kit.js first (SK.build collects every mesh and light into one root group); src/vehicles/Fleet.js is optional
// (if `vehicles` exists, three cars wait at the red light, re-skinned to the cel shader). Invented names only, no real brands.
//
// Clutter list (written first, from real rainy downtown crossings): two four-lane roads crossing; wet asphalt that mirrors the sky and the
//   signs, lane marks, stop lines, worn zebra stripes on all four arms, manhole covers, drain grates, puddles with ripples, oil sheen;
//   granite kerbs, tactile paving at the kerb ramps, wet slab sidewalks; corner buildings 3-8 storeys (brick, tile, concrete) with lit and
//   dark windows, curtains, AC units, drain pipes, balconies, vertical blade signs, ground-floor shopfronts with lit windows and awnings:
//   the PAPER CUP café across the street (stools in the window), BOOKS & TEA, FLOWERS, LAUNDRY, PHONE REPAIR, a BAKERY, SHOES, NOODLE BAR;
//   a striped awning with a drip edge down the street (c04_s022); utility poles with sagging wires; traffic lights; pedestrian signals with
//   a countdown (signal(n, walk)); guard rails, bollards, street lamps (sodium, still on in the rain), vending machines, parked bicycles,
//   a bin, a newspaper box, a bus stop shelter; overcast blue-grey sky, haze; three waiting cars.
// Live (deterministic in t): rain streaks, splash rings on the road and puddles, puddle ripples, dripping awning edge, the countdown, signs
//   flicker a hair, a plastic bag tumbling (bag(t)), haze drifts.
// Depth layers along the main view (camera south of the crossing looking north): 1 rain + kerb + puddles, 2 the crosswalk and the cast,
//   3 the intersection + cars, 4 the far corner shops (café), 5 the street running north with facades, 6 towers in the haze, 7 sky.
//
// Plan (Z up, metres): crossing centre (0, 0); road X (east-west) y -5..5, road Y (north-south) x -5..5, both 140 m long; sidewalks 4.5 m,
//   kerb 0.15; buildings start at |x|, |y| = 9.5. THE crosswalk of the c04 meeting: on road Y's south arm, stripes y -9..-6, people walk
//   along X; meeting point anchors.meet (0, -7.5). Pedestrian signals at (+-5.9, -9.9) facing across. Café PAPER CUP: north side of road X,
//   first building east of the crossing (x 9.5..), facing -Y. Striped awning (c04_s022): south side of road X, x 34..40 (on the building face y -9.5, Kirito stands under it at anchors.awning). Kerb puddle + takeaway bag spot: anchors.bagSpot.
// API: const CC = buildCityCrossing(); CC.group; CC.show(v); CC.env(); CC.live(t); CC.signal(n, walk) (countdown number or -1, walk bool);
//   CC.bag(t, t0) (plastic bag tumbles from t0); CC.rainAt(v) (centre of the rain box, follow the camera); CC.anchors; CC.cams.
// the MOON RAMEN logo (anchor 9: the takeaway bag in c04, c07; the shop sign is the lead's ramen_shop): a red disc, a cream crescent moon, steam
function moonRamenLogo417(c, w, h) { c.fillStyle = '#b8302a'; c.beginPath(); c.arc(w / 2, h * .42, w * .21, 0, 7); c.fill(); c.fillStyle = '#f6e6b8'; c.beginPath(); c.arc(w / 2 - w * .03, h * .42, w * .14, 0, 7); c.fill();
  c.fillStyle = '#b8302a'; c.beginPath(); c.arc(w / 2 + w * .035, h * .4, w * .12, 0, 7); c.fill(); c.strokeStyle = '#f6e6b8'; c.lineWidth = w * .018; c.lineCap = 'round';
  for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(w / 2 + w * (.02 + k * .05), h * .34); c.bezierCurveTo(w / 2 + w * (.0 + k * .05), h * .3, w / 2 + w * (.05 + k * .05), h * .27, w / 2 + w * (.03 + k * .05), h * .23); c.stroke(); }
  c.fillStyle = '#2a2a2a'; c.font = `900 ${Math.round(w * .1)}px "DejaVu Sans", Arial`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('MOON RAMEN', w / 2, h * .82); }
function buildCityCrossing() {
  const PI = Math.PI, R = rng(4040), S = { bagT0: 1e9, rainC: V3(0, -6, 0) };
  const api = SK.build('city_crossing', root => {
    const { T, rep, B, mat, col } = SK, SZ = .15;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const RB = (sx, sy, sz, m, p, ol = .006, rr = .03) => { const m2 = M(new RoundedBoxGeometry(sx, sy, sz, 2, Math.min(rr, sx / 3, sy / 3, sz / 3)), m, ol); m2.position.set(...p); return m2; };   // bevelled box (render3d imports RoundedBoxGeometry)
    // ---------------------------------------------------------------- textures
    const asphT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(4041); c.fillStyle = '#3e4048'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 60000, .16, r);
      for (let k = 0; k < 14; k++) { c.strokeStyle = 'rgba(18,18,22,.7)'; c.lineWidth = 2 + r() * 2; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 9; i++) { x += (r() - .5) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); }
      for (let k = 0; k < 10; k++) { const gg = c.createRadialGradient(r() * w, r() * h, 4, r() * w, r() * h, 120); gg.addColorStop(0, 'rgba(10,10,14,.3)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
      for (let k = 0; k < 6; k++) { const x = r() * w, y = r() * h, gg = c.createRadialGradient(x, y, 2, x, y, 40); gg.addColorStop(0, 'rgba(120,80,160,.18)'); gg.addColorStop(.5, 'rgba(60,140,140,.12)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(x - 40, y - 40, 80, 80); } });
    const slabT = texCanvas(512, 512, (c, w, h) => { const r = rng(4042); c.fillStyle = '#8a8c90'; c.fillRect(0, 0, w, h); const s = w / 4;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = (r() - .5) * 20; c.fillStyle = `rgb(${132 + v},${134 + v},${140 + v})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
      SK.noise(c, w, h, 14000, .1, r); for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(40,40,44,.4)'; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 5; i++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
      for (let k = 0; k < 30; k++) { c.fillStyle = 'rgba(20,20,26,.35)'; c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 3, 0, 7); c.fill(); } });   // gum spots
    const tactT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#c8a83a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e0c252'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } SK.noise(c, w, h, 1500, .1, rng(4043)); });
    const zebraT = texCanvas(512, 256, (c, w, h) => { const r = rng(4044); c.clearRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(232,232,224,.92)'; c.fillRect(x + 6, 0, 36, h); }
      c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 4); } });
    const facadeT = (seed, storeys, kind) => texCanvas(512, Math.round(512 * storeys / 5), (c, w, h) => { const r = rng(seed); const base = { brick: ['#8a5a48', '#7a5040', '#9a6a52'], tile: ['#c8c4b8', '#b8c0c4', '#d4ccbc'], conc: ['#a8a49a', '#9a9a96', '#8e949a'] }[kind][seed % 3];
      c.fillStyle = base; c.fillRect(0, 0, w, h);
      if (kind === 'brick') { c.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < h; y += 8) { c.fillRect(0, y, w, 1); for (let x = (y / 8) % 2 * 12; x < w; x += 24) c.fillRect(x, y, 1, 8); } }
      if (kind === 'tile') { c.strokeStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < h; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (let x = 0; x < w; x += 20) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } }
      SK.noise(c, w, h, 5000, .08, r); const fl = h / storeys;
      for (let f = 0; f < storeys; f++) for (let k = 0; k < 4; k++) { const x = 28 + k * 122, y = f * fl + fl * .18, ww = 76, hh = fl * .56;
        c.fillStyle = '#22262e'; c.fillRect(x - 5, y - 5, ww + 10, hh + 10); const lit = r() < .32; c.fillStyle = lit ? ['#f0d098', '#e8c080', '#f4e0b0'][k % 3] : ['#4a5a6e', '#56667a', '#3a4656'][k % 3]; c.fillRect(x, y, ww, hh);
        if (!lit) { c.fillStyle = 'rgba(220,230,255,.22)'; c.beginPath(); c.moveTo(x, y + hh); c.lineTo(x + ww * .6, y); c.lineTo(x + ww * .8, y); c.lineTo(x + ww * .2, y + hh); c.fill(); }
        c.fillStyle = r() < .5 ? '#d8d0c0' : ['#a84a3a', '#5a7a9a', '#c8b06a'][k % 3]; c.fillRect(x, y, ww * (.2 + r() * .2), hh * (.4 + r() * .5)); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + ww / 2 - 1, y, 2, hh);
        c.fillStyle = '#d0d0cc'; c.fillRect(x - 8, y + hh + 4, ww + 16, 5);
        if (r() < .3) { c.fillStyle = '#c4c8cc'; c.fillRect(x + 12, y + hh - 16, 48, 24); c.fillStyle = '#7a7e84'; for (let q = 0; q < 6; q++) c.fillRect(x + 15 + q * 7, y + hh - 12, 3, 16); }
        if (r() < .15) { c.fillStyle = 'rgba(240,240,236,.9)'; for (let q = 0; q < 4; q++) c.fillRect(x + q * 18, y + hh + 10, 10, 14); } }   // laundry on a rail
      const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(20,20,30,.28)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 4; k++) { const x = r() * w; c.fillStyle = 'rgba(30,30,40,.12)'; c.fillRect(x, 0, 6 + r() * 10, h); } });   // rain streaks down the wall
    // shopfront: lit window with interior silhouettes, name board (invented names)
    const shopT = (name, seed, tint, kind) => texCanvas(768, 384, (c, w, h) => { const r = rng(seed); c.fillStyle = '#20232a'; c.fillRect(0, 0, w, h);
      c.fillStyle = tint; c.fillRect(0, 0, w, 92); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 84, w, 8);
      c.font = '900 62px "DejaVu Sans", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff8ea'; c.fillText(name, w / 2, 48);
      const gg = c.createLinearGradient(0, 100, 0, h); gg.addColorStop(0, '#f4dca8'); gg.addColorStop(1, '#c89a5a'); c.fillStyle = gg; c.fillRect(24, 110, w - 48, h - 130);
      c.fillStyle = 'rgba(60,40,30,.55)';
      if (kind === 'cafe') { for (let k = 0; k < 6; k++) { c.fillRect(60 + k * 112, 290, 6, 70); c.beginPath(); c.ellipse(63 + k * 112, 288, 24, 6, 0, 0, 7); c.fill(); } c.fillRect(24, 270, w - 48, 10); for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(140 + k * 220, 230, 24, 0, 7); c.fill(); c.fillRect(118 + k * 220, 250, 44, 40); } }
      else if (kind === 'books') { for (let s2 = 0; s2 < 3; s2++) for (let k = 0; k < 40; k++) { c.fillStyle = ['#a84a3a', '#3a5a7a', '#c8a84a', '#4a6a4a', '#6a3a5a'][Math.floor(r() * 5)]; c.fillRect(40 + k * 17, 130 + s2 * 80, 13, 60 + r() * 10); } }
      else if (kind === 'flowers') { for (let k = 0; k < 60; k++) { c.fillStyle = ['#e84a6a', '#f4c43a', '#f0f0e8', '#c84ac8', '#4a9a4a'][k % 5]; c.beginPath(); c.arc(40 + r() * (w - 80), 200 + r() * 160, 8 + r() * 12, 0, 7); c.fill(); } }
      else { for (let k = 0; k < 7; k++) { c.fillRect(50 + k * 100, 150 + r() * 40, 60, 200); } }
      c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(24, h - 20); c.lineTo(260, 110); c.lineTo(330, 110); c.lineTo(94, h - 20); c.fill();
      c.fillStyle = '#20232a'; for (let x = 24; x < w; x += 180) c.fillRect(x, 100, 8, h - 110); });
    const bladeT = (txt, seed, bg) => texCanvas(128, 512, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.font = '900 64px "DejaVu Sans", Arial, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#fff';
      [...txt].forEach((ch, i) => c.fillText(ch, w / 2, 80 + i * 76)); SK.noise(c, w, h, 800, .1, rng(seed)); });
    // ---------------------------------------------------------------- materials
    const road = mat(rep(asphT, 14, 1), '#262830', { mid: '#34363e' }); road.transparent = true; road.opacity = .8; road.depthWrite = false;
    const slab = mat(rep(slabT, 1, 1), '#4a4c54', { mid: '#6a6c74' }), kerb = col('#9a9ca0', '#3a3c44', '#62646a'), dark = col('#2a2d34', '#0e1014', '#1c1e24');
    const metal = col('#6a7078', '#22262c', '#464c54'), green = col('#3a6a52', '#14261e', '#26463a'), white = col('#e8e8e4', '#7a7a80', '#b4b4b4'), yellowM = col('#e8c03a', '#6a5418', '#a8882a');
    // ---------------------------------------------------------------- ground: wet road mirror + asphalt layer, marks, zebras, kerbs, sidewalks
    const L = 140, RW = 5, SW = 4.5;
    const mirror = new Reflector(new THREE.PlaneGeometry(L, L), { textureWidth: 1024, textureHeight: 1024, color: 0x7e8694, clipBias: .003 }); mirror.position.set(0, 0, -.004); mirror.userData.mirror = true; scene.add(mirror);
    for (const [w0, h0] of [[L, 2 * RW], [2 * RW, L]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w0, h0), road); m.position.z = .001; m.receiveShadow = true; m.renderOrder = -2; NC(m); scene.add(m); m.material = road.clone(); m.material.onBeforeCompile = road.onBeforeCompile; m.material.customProgramCacheKey = road.customProgramCacheKey; m.material.map = rep(asphT, w0 / 10, h0 / 10); }
    const markM = new THREE.MeshBasicMaterial({ color: hex('#dedcd2'), transparent: true, opacity: .85, depthWrite: false }), yelM = new THREE.MeshBasicMaterial({ color: hex('#d8b23a'), transparent: true, opacity: .85, depthWrite: false });
    const dec = (w0, h0, x, y, m, rot = 0) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(w0, h0), m); d.position.set(x, y, .006); d.rotation.z = rot; d.renderOrder = -1; NC(d); scene.add(d); return d; };
    for (const sd of [-1, 1]) { for (let x = 12; x < 70; x += 6) { dec(3, .15, sd * x, 2.5, markM); dec(3, .15, sd * x, -2.5, markM); dec(.15, 3, 2.5, sd * x, markM); dec(.15, 3, -2.5, sd * x, markM); }
      dec(L / 2 - 10, .12, sd * (L / 4 + 5), .1, yelM); dec(L / 2 - 10, .12, sd * (L / 4 + 5), -.1, yelM); dec(.12, L / 2 - 10, .1, sd * (L / 4 + 5), yelM); dec(.12, L / 2 - 10, -.1, sd * (L / 4 + 5), yelM);
      dec(RW, .4, sd * 0 + 0, sd * 10.2, markM); dec(.4, RW, sd * 10.2, 0, markM); }   // stop lines
    const zM = new THREE.MeshBasicMaterial({ map: zebraT, transparent: true, depthWrite: false });
    for (const [x, y, rot] of [[0, -7.5, 0], [0, 7.5, 0], [-7.5, 0, PI / 2], [7.5, 0, PI / 2]]) { const zt = zebraT.clone(); zt.needsUpdate = true; zt.wrapS = THREE.RepeatWrapping; zt.repeat.set(2 * RW / 8, 1); const m = new THREE.MeshBasicMaterial({ map: zt, transparent: true, depthWrite: false, color: hex('#d8d8d0') });
      const zb = dec(2 * RW, 3, x, y, m, rot); zb.position.z = .007; }
    // manholes, drain grates
    const mhT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#2a2c30'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#4a4c52'; c.lineWidth = 3; for (let r0 = 14; r0 < 60; r0 += 12) { c.beginPath(); c.arc(64, 64, r0, 0, 7); c.stroke(); } for (let a = 0; a < 8; a++) { c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.cos(a * .785) * 60, 64 + Math.sin(a * .785) * 60); c.stroke(); } });
    for (const [x, y] of [[2.6, -14], [-2.8, 18], [16, 1.8], [-22, -2.6]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(.4, 24), new THREE.MeshBasicMaterial({ map: mhT, transparent: true })); m.position.set(x, y, .008); NC(m); scene.add(m); }
    for (const sd of [-1, 1]) for (let x = 14; x < 68; x += 13) { dec(.8, .35, sd * x, -4.75, new THREE.MeshBasicMaterial({ color: hex('#14161a') })); dec(.35, .8, -4.75, sd * x, new THREE.MeshBasicMaterial({ color: hex('#14161a') })); }
    // sidewalks + kerbs (four quadrants), tactile pads at the ramps
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const sl = B(L / 2 - RW, SW, SZ, slab, [sx * (RW + (L / 2 - RW) / 2), sy * (RW + SW / 2), SZ / 2], .004); sl.material = mat(rep(slabT, (L / 2 - RW) / 2, SW / 2), '#4a4c54', { mid: '#6a6c74' });
      const sl2 = B(SW, L / 2 - RW - SW, SZ, slab, [sx * (RW + SW / 2), sy * (RW + SW + (L / 2 - RW - SW) / 2), SZ / 2], .004); sl2.material = mat(rep(slabT, SW / 2, (L / 2 - RW - SW) / 2), '#4a4c54', { mid: '#6a6c74' });
      B(L / 2 - RW, .3, SZ + .01, kerb, [sx * (RW + (L / 2 - RW) / 2), sy * (RW + .15), (SZ + .01) / 2], .004); B(.3, L / 2 - RW, SZ + .01, kerb, [sx * (RW + .15), sy * (RW + (L / 2 - RW) / 2), (SZ + .01) / 2], .004);
      for (const [x, y, rot] of [[sx * 6.2, sy * (RW + .6), 0], [sx * (RW + .6), sy * 6.2, PI / 2]]) { const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .6), mat(tactT, '#6a5a20', { mid: '#9a8430' })); tp.position.set(x, y, SZ + .004); tp.rotation.z = rot; NC(tp); scene.add(tp); } }
    // puddles (dark mirror patches), each with ripples driven in live()
    S.puddles = [];
    const pudM = new THREE.MeshBasicMaterial({ color: hex('#5a6678'), transparent: true, opacity: .55, depthWrite: false });
    for (const [x, y, rx, ry, z] of [[-3.4, -9.9, .9, .35, .006], [3.8, -6.2, .7, .4, .009], [-6.6, -11.5, .8, .45, SZ + .004], [7.2, -12.6, 1.1, .5, SZ + .004], [-1.2, -3.8, .6, .3, .009], [12, -6.6, .9, .4, SZ + .004], [-14, 6.4, 1.2, .5, SZ + .004], [2.2, 12, .9, .4, .009]]) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), pudM); p.scale.set(rx, ry, 1); p.position.set(x, y, z); p.renderOrder = -1; NC(p); scene.add(p); S.puddles.push({ x, y, z, rx, ry }); }
    // ---------------------------------------------------------------- buildings: four corner blocks, facades on the road faces, shopfronts, signs
    const SHOPS = [['PAPER CUP', '#3a5a4a', 'cafe'], ['BOOKS & TEA', '#5a3a2a', 'books'], ['FLOWERS', '#7a3a5a', 'flowers'], ['LAUNDRY', '#2a4a7a', 'x'], ['PHONE REPAIR', '#3a3a4a', 'x'], ['BAKERY', '#8a5a2a', 'x'], ['SHOES', '#4a2a3a', 'x'], ['NOODLE BAR', '#8a2a1e', 'x'], ['STATIONERY', '#2a5a6a', 'books'], ['OPTICIAN', '#3a4a5a', 'x']];
    const BLADES = [['CAFE', '#1e5a3a'], ['HOTEL', '#7a1e2a'], ['DENTIST', '#1e3a7a'], ['KARAOKE', '#6a1e6a'], ['ROOMS', '#5a4a1e']];
    let shopI = 0, bladeI = 0; S.signs = [];
    const building = (x0, x1, y0, y1, face, storeys, seed, shopIdx = null) => {   // face: the side toward the road: '+x','-x','+y','-y'
      const kind = ['brick', 'tile', 'conc'][seed % 3], H0 = storeys * 3.2 + .6, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w0 = x1 - x0, d0 = y1 - y0;
      const core = B(w0, d0, H0, col(['#7a5a4a', '#a8a49a', '#8e949a'][seed % 3], '#3a3a44', '#5a5a62'), [cx, cy, H0 / 2], .012);
      const along = face === '+y' || face === '-y', span = along ? w0 : d0, nrm = { '+x': V3(1, 0, 0), '-x': V3(-1, 0, 0), '+y': V3(0, 1, 0), '-y': V3(0, -1, 0) }[face];
      const fx = face === '+x' ? x1 : face === '-x' ? x0 : cx, fy = face === '+y' ? y1 : face === '-y' ? y0 : cy, f0 = V3(fx, fy, 0).addScaledVector(nrm, .02);
      const fac = SK.sign(span, H0 - 4, facadeT(seed, storeys - 1, kind), f0.clone().add(V3(0, 0, 4 + (H0 - 4) / 2)), nrm); NC(fac);
      // ground floor: shopfront window (lit) and the name board
      const [nm, tint, sk] = shopIdx !== null ? SHOPS[shopIdx] : SHOPS[1 + (shopI++ % (SHOPS.length - 1))]; const sf = SK.sign(span - .6, 3.4, shopT(nm, seed * 7, tint, sk), f0.clone().add(V3(0, 0, 1.85)), nrm, true); sf.layers.disable(2); sf.material.color.setScalar(.88); NC(sf); S.signs.push(sf);   // lit, but no bloom (no milky blow-out up close)
      if (nm === 'PAPER CUP') S.cafe = f0.clone().add(V3(0, 0, 1.5));
      // cornice and floor bands, drain pipe, AC units, a balcony, a blade sign
      const side = V3(-nrm.y, nrm.x, 0);
      B(along ? span + .2 : .35, along ? .35 : span + .2, .3, col('#d8d4cc', '#6a6a70', '#a4a4a4'), [fx + nrm.x * .15, fy + nrm.y * .15, H0 - .15], .006);
      for (let f = 2; f < storeys; f++) B(along ? span : .12, along ? .12 : span, .12, col('#c8c4bc', '#5a5a60'), [fx + nrm.x * .06, fy + nrm.y * .06, 4 + (f - 1) * 3.2 - .2], .004);
      const pp = f0.clone().addScaledVector(side, span / 2 - .25); const pipe = M(new THREE.CylinderGeometry(.06, .06, H0, 8).rotateX(PI / 2), metal, .004); pipe.position.set(pp.x + nrm.x * .08, pp.y + nrm.y * .08, H0 / 2);
      const rr2 = rng(seed * 13); for (let k = 0; k < 3; k++) { const ap = f0.clone().addScaledVector(side, (rr2() - .5) * (span - 2)).addScaledVector(nrm, .35); const ac = RB(along ? .8 : .6, along ? .6 : .8, .55, white, [ap.x, ap.y, 4.6 + Math.floor(rr2() * (storeys - 2)) * 3.2], .005, .04); NC(ac); }
      if (rr2() < .6) { const bp = f0.clone().addScaledVector(side, (rr2() - .5) * (span - 3)).addScaledVector(nrm, .55); const bz = 7.4 + Math.floor(rr2() * Math.max(1, storeys - 3)) * 3.2; B(along ? 2.2 : 1.1, along ? 1.1 : 2.2, .1, kerb, [bp.x, bp.y, bz], .004);
        for (let k = 0; k <= 8; k++) { const q = bp.clone().addScaledVector(side, -1.1 + k * .275).addScaledVector(nrm, .5); B(.03, .03, .9, metal, [q.x, q.y, bz + .45], .002); } const rl = bp.clone().addScaledVector(nrm, .5); B(along ? 2.2 : .05, along ? .05 : 2.2, .05, metal, [rl.x, rl.y, bz + .9], .002); }
      if (rr2() < .7) { const [bt, bc] = BLADES[bladeI++ % BLADES.length], bpos = f0.clone().addScaledVector(side, -span / 2 + .9).addScaledVector(nrm, .5).add(V3(0, 0, 5.5)); const bl = SK.sign(.75, 3, bladeT(bt, seed, bc), bpos, side, true); NC(bl); S.signs.push(bl); const bl2 = SK.sign(.75, 3, bladeT(bt, seed, bc), bpos.clone().addScaledVector(side, -.02), side.clone().negate(), true); NC(bl2); }
      // awning over the shopfront
      if (rr2() < .55 || nm === 'PAPER CUP') { const aw = B(along ? span - .8 : 1.1, along ? 1.1 : span - .8, .08, col(['#2a5a4a', '#7a2a2a', '#2a3a6a'][seed % 3], '#0e1a16', '#1a3028'), [fx + nrm.x * .6, fy + nrm.y * .6, 3.75], .006); aw.rotation[along ? 'x' : 'y'] = (along ? -nrm.y : nrm.x) * -.28; }
      return { core, f0, nrm }; };
    let seed = 1;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const X0 = 9.5; let x = X0;   // along road X (face toward y = 0)
      while (x < 66) { const wd = 6 + ((seed * 37) % 5), st = 3 + (seed * 7) % 6; const a = sx > 0 ? x : -x - wd, b = sx > 0 ? x + wd : -x; building(a, b, sy > 0 ? 9.5 : -21.5, sy > 0 ? 21.5 : -9.5, sy > 0 ? '-y' : '+y', st, seed++, sx > 0 && sy > 0 && x === X0 ? 0 : null); x += wd + .1; }
      let y = 21.6;   // along road Y (face toward x = 0)
      while (y < 66) { const wd = 6 + ((seed * 31) % 5), st = 3 + (seed * 5) % 6; const a = sy > 0 ? y : -y - wd, b = sy > 0 ? y + wd : -y; building(sx > 0 ? 9.5 : -21.5, sx > 0 ? 21.5 : -9.5, a, b, sx > 0 ? '-x' : '+x', st, seed++); y += wd + .1; } }
    // distant towers in the haze (north and east)
    for (let k = 0; k < 14; k++) { const a = -PI * .1 + k * .12, d = 110 + (k % 4) * 30, hh = 40 + (k * 17) % 50; const tw = B(14 + k % 3 * 4, 14, hh, col('#8a94a6', '#5a647a', '#727c90'), [Math.cos(a) * d * .6, Math.sin(a) * d + 40, hh / 2], .02); NC(tw); }
    // the striped awning down the street (c04_s022) with a drip edge
    { const stripeT = texCanvas(256, 64, (c, w, h) => { for (let x = 0; x < w; x += 32) { c.fillStyle = (x / 32) % 2 ? '#f0ece0' : '#2a6a5a'; c.fillRect(x, 0, 32, h); } c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, h - 10, w, 10); });
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), mat(rep(stripeT, 4, 1), '#4a4a4a', { mid: '#8a8a88' })); aw.position.set(37, -8.95, 3.25); aw.rotation.set(PI / 2 - .45, 0, 0); aw.material.side = THREE.DoubleSide; NC(aw); scene.add(aw); S.awning = V3(37, -8.6, .15);   // where Kirito stands under it (sidewalk)
      for (let k = 0; k < 12; k++) { const sc = new THREE.Mesh(new THREE.PlaneGeometry(.5, .22), mat(rep(stripeT, .3, 1), '#4a4a4a', { mid: '#8a8a88' })); sc.position.set(34.25 + k * .5, -8.24, 2.86); sc.rotation.x = PI / 2; sc.material.side = THREE.DoubleSide; NC(sc); scene.add(sc); } }
    // ---------------------------------------------------------------- street furniture: poles and wires, lamps, traffic lights, ped signals, rails, bikes, machines, bus stop
    const pole = (x, y, hh = 9) => { const p = M(new THREE.CylinderGeometry(.14, .18, hh, 10).rotateX(PI / 2), col('#a8a49c', '#4a4a50', '#76767a'), .006); p.position.set(x, y, hh / 2); for (const z of [hh - .5, hh - 1.2]) B(1.6, .1, .1, metal, [x, y, z], .003); const tr = RB(.5, .5, .7, col('#6a6e74', '#2a2e34'), [x + .3, y, hh - 2.2], .004, .05); NC(tr); return V3(x, y, hh - .5); };
    const wireM = new THREE.LineBasicMaterial({ color: 0x1a1c22 });
    const wire = (a, b, sag = .6) => { const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(a.clone().lerp(b, u).add(V3(0, 0, -sag * 4 * u * (1 - u)))); } const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM); NC(l); scene.add(l); };
    for (const sy of [-1, 1]) { let prev = null; for (let x = -62; x <= 62; x += 16) { if (Math.abs(x) < 8) continue; const tp = pole(x, sy * (RW + SW - .4)); if (prev) for (const dz of [0, -.7, -1.3]) wire(prev.clone().add(V3(0, 0, dz)), tp.clone().add(V3(0, 0, dz)), .5 + Math.abs(dz) * .2); prev = tp; } }
    S.lamps = [];
    const lamp = (x, y, rot) => { const p = M(new THREE.CylinderGeometry(.08, .11, 6.5, 10).rotateX(PI / 2), metal, .004); p.position.set(x, y, 3.25); const arm = B(1.6, .08, .08, metal, [x + Math.cos(rot) * .8, y + Math.sin(rot) * .8, 6.4], .003); arm.rotation.z = rot;
      const hd = RB(.6, .3, .14, dark, [x + Math.cos(rot) * 1.55, y + Math.sin(rot) * 1.55, 6.35], .004, .04); hd.rotation.z = rot; const gl = new THREE.Mesh(new THREE.PlaneGeometry(.5, .22), flatM('#ffc070', 1.6)); gl.position.set(x + Math.cos(rot) * 1.55, y + Math.sin(rot) * 1.55, 6.27); gl.rotation.set(PI, 0, rot); gl.layers.enable(2); NC(gl); scene.add(gl); S.lamps.push(gl); };
    for (const [x, y, r0] of [[-10, -9.4, PI / 2], [10, -9.4, PI / 2], [-10, 9.4, -PI / 2], [10, 9.4, -PI / 2], [-30, -9.4, PI / 2], [30, 9.4, -PI / 2], [-9.4, 30, 0], [9.4, -30, PI], [44, -9.4, PI / 2], [-9.4, -44, 0]]) lamp(x, y, r0);
    // traffic lights (vehicle) on the four corners, arm over the road
    const tlight = (x, y, rot, red) => { const p = M(new THREE.CylinderGeometry(.1, .12, 5.6, 10).rotateX(PI / 2), metal, .004); p.position.set(x, y, 2.8); const ax = Math.cos(rot), ay = Math.sin(rot); const arm = B(4.2, .1, .1, metal, [x + ax * 2.1, y + ay * 2.1, 5.4], .003); arm.rotation.z = rot;
      const hd = RB(1.2, .36, .42, col('#2a3a2a', '#0e140e'), [x + ax * 3.6, y + ay * 3.6, 5.1], .004, .05); hd.rotation.z = rot;
      [['#ff4030', red], ['#ffc030', false], ['#40ff80', !red]].forEach(([c0, on], i) => { const l = new THREE.Mesh(new THREE.CircleGeometry(.12, 16), on ? flatM(c0, 1.8) : flatM('#20262a')); const o = V3(x + ax * (3.6 - .38 + i * .38), y + ay * (3.6 - .38 + i * .38), 5.1).add(V3(-ay * .19, ax * .19, 0).multiplyScalar(-1)); l.position.copy(o); l.up.set(0, 0, 1); l.lookAt(o.clone().add(V3(ay, -ax, 0))); if (on) l.layers.enable(2); NC(l); scene.add(l); }); };
    tlight(-RW - .6, -RW - .6, 0, false); tlight(RW + .6, RW + .6, PI, false); tlight(RW + .6, -RW - .6, PI / 2, true); tlight(-RW - .6, RW + .6, -PI / 2, true);
    // pedestrian signals with a countdown (the c04 crosswalk ends) + two on the far side
    const sigC = document.createElement('canvas'); sigC.width = 256; sigC.height = 512; const sigG = sigC.getContext('2d'), sigTex = new THREE.CanvasTexture(sigC); sigTex.colorSpace = THREE.SRGBColorSpace;
    S.paintSignal = (n, walk) => { const c = sigG, w = 256, h = 512; c.fillStyle = '#141618'; c.fillRect(0, 0, w, h);
      const man = (cx, cy, s, colr, walking) => { c.fillStyle = colr; c.beginPath(); c.arc(cx, cy - 60 * s, 16 * s, 0, 7); c.fill(); c.lineCap = 'round'; c.strokeStyle = colr; c.lineWidth = 18 * s; c.beginPath(); c.moveTo(cx, cy - 40 * s); c.lineTo(cx, cy + 10 * s); c.stroke(); c.lineWidth = 12 * s; c.beginPath();
        if (walking) { c.moveTo(cx, cy + 10 * s); c.lineTo(cx - 22 * s, cy + 55 * s); c.moveTo(cx, cy + 10 * s); c.lineTo(cx + 24 * s, cy + 52 * s); c.moveTo(cx, cy - 30 * s); c.lineTo(cx - 22 * s, cy); c.moveTo(cx, cy - 30 * s); c.lineTo(cx + 24 * s, cy - 6 * s); }
        else { c.moveTo(cx - 6 * s, cy + 10 * s); c.lineTo(cx - 8 * s, cy + 58 * s); c.moveTo(cx + 6 * s, cy + 10 * s); c.lineTo(cx + 8 * s, cy + 58 * s); c.moveTo(cx - 8 * s, cy - 30 * s); c.lineTo(cx - 12 * s, cy + 8 * s); c.moveTo(cx + 8 * s, cy - 30 * s); c.lineTo(cx + 12 * s, cy + 8 * s); } c.stroke(); };
      c.fillStyle = '#1e2224'; c.fillRect(14, 14, w - 28, 230); c.fillRect(14, 266, w - 28, 230);
      man(128, 150, 1.1, walk ? '#203a28' : '#ff5a3a', false); man(128, 400, 1.1, walk ? '#6aff9a' : '#1e3424', true);
      if (n >= 0) { c.font = '900 120px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = walk ? '#6aff9a' : '#ff5a3a'; c.shadowColor = c.fillStyle; c.shadowBlur = 18; c.fillText(String(n).padStart(2, '0'), 128, walk ? 130 : 380); c.shadowBlur = 0; }
      sigTex.needsUpdate = true; S.sigState = n + '|' + walk; };
    S.paintSignal(11, true);
    const sigM = new THREE.MeshBasicMaterial({ map: sigTex, toneMapped: false });
    S.sigHeads = [];
    for (const [x, y, fx] of [[-5.9, -9.9, 1], [5.9, -9.9, -1], [-5.9, 9.9, 1], [5.9, 9.9, -1]]) { const p = M(new THREE.CylinderGeometry(.07, .08, 3.2, 8).rotateX(PI / 2), metal, .003); p.position.set(x, y, 1.6);
      const box0 = RB(.36, .3, .62, col('#2a3a30', '#0c140e'), [x, y, 2.6], .004, .04); box0.rotation.z = fx > 0 ? 0 : PI; const face = new THREE.Mesh(new THREE.PlaneGeometry(.28, .56), sigM); face.position.set(x + fx * .19, y, 2.6); face.up.set(0, 0, 1); face.lookAt(V3(x + fx * 3, y, 2.6)); face.layers.enable(2); NC(face); scene.add(face); S.sigHeads.push(face);
      const btn = RB(.12, .1, .2, yellowM, [x, y + .1, 1.1], .002, .02); NC(btn); }
    // guard rails along the kerbs (gaps at the crossings), bollards, bikes, vending machines, a bin, a newspaper box, a bus stop
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { for (let x = 12; x < 60; x += 2.4) { B(.06, .06, .9, white, [sx * x, sy * (RW + .45), .6], .002); } B(48, .06, .06, white, [sx * 36, sy * (RW + .45), 1.0], .002); B(48, .06, .06, white, [sx * 36, sy * (RW + .45), .7], .002);
      for (const d of [6.4, 8.2]) { const bo = M(new THREE.CylinderGeometry(.1, .12, .8, 10).rotateX(PI / 2), col('#c8c8c0', '#4a4a50'), .004); bo.position.set(sx * d, sy * (RW + .5), .55); } }
    const bike = (x, y, rot) => { const g0 = new THREE.Group(); g0.position.set(x, y, SZ); g0.rotation.z = rot; const tM = dark, fM = col(['#a83a2a', '#3a6a9a', '#e8e4d8'][Math.floor(R() * 3)], '#2a2a30');
      for (const d of [-.5, .5]) { const wh = M(new THREE.TorusGeometry(.32, .025, 6, 24), tM, .002); wh.rotation.x = PI / 2; wh.position.set(d, 0, .34); g0.add(wh); }
      for (const [a, b] of [[[-.5, 0, .34], [0, 0, .4]], [[0, 0, .4], [.4, 0, .75]], [[-.5, 0, .34], [-.1, 0, .78]], [[-.1, 0, .78], [.4, 0, .75]], [[0, 0, .4], [-.1, 0, .78]], [[.5, 0, .34], [.4, 0, .75]], [[.4, 0, .75], [.35, 0, .95]]]) { const tb = M(new THREE.TubeGeometry(new THREE.LineCurve3(V3(...a), V3(...b)), 1, .018, 5), fM, .002); g0.add(tb); }
      const bar = B(.04, .5, .04, dark, [0, 0, 0], .002); bar.position.set(.35, 0, .96); g0.add(bar); const seat = RB(.22, .1, .05, dark, [0, 0, 0], .002, .02); seat.position.set(-.1, 0, .82); g0.add(seat); const bk = RB(.28, .24, .18, metal, [0, 0, 0], .002, .02); bk.position.set(.55, 0, .7); g0.add(bk); scene.add(g0); NC(g0); };
    for (let k = 0; k < 7; k++) bike(14 + k * .7, -13.6, PI / 2 + (R() - .5) * .2);
    for (const [x, y, c0] of [[-12, -13.8, '#c83a3a'], [-13.1, -13.8, '#3a6ac8'], [18, 13.8, '#e8e8e0']]) { const vm = RB(1.0, .8, 1.9, col(c0, '#2a2a30', null), [x, y, SZ + .95], .006, .05); NC(vm); const vf = SK.sign(.8, 1.1, texCanvas(128, 176, (c, w, h) => { c.fillStyle = '#e8eef4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ['#c83a3a', '#3a8a4a', '#e8b83a', '#3a5ac8'][(i + j) % 4]; c.fillRect(10 + i * 28, 12 + j * 34, 18, 26); } }), V3(x, y + (y < 0 ? .41 : -.41), SZ + 1.25), V3(0, y < 0 ? 1 : -1, 0), true); NC(vf); }
    { const bn = M(new THREE.CylinderGeometry(.28, .26, .9, 14).rotateX(PI / 2), green, .005); bn.position.set(8.6, -10.6, SZ + .45); const np = RB(.5, .45, 1.1, col('#2a5aa8', '#0e1a3a'), [8.4, -11.6, SZ + .55], .004, .03); NC(np); }
    { const bx = -24, by = -12.6; for (const d of [-1.8, 1.8]) B(.08, .08, 2.6, metal, [bx + d, by - .6, SZ + 1.3], .003); const rf = RB(4, 1.6, .1, col('#8a9aa8', '#3a4450'), [bx, by - .2, SZ + 2.65], .004, .04); NC(rf);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2), new THREE.MeshBasicMaterial({ color: hex('#9ab0c0'), transparent: true, opacity: .35 })); back.position.set(bx, by + .55, SZ + 1.4); back.rotation.x = PI / 2; NC(back); scene.add(back); B(3.4, .4, .08, metal, [bx, by + .3, SZ + .5], .003);
      const ad = SK.sign(1.2, 1.8, texCanvas(200, 300, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#f4b8c8'); gg.addColorStop(1, '#8a5ac8'); c.fillStyle = gg; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 36px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.fillText('SPRING', w / 2, 80); c.fillText('SALE', w / 2, 124); c.beginPath(); c.arc(w / 2, 210, 50, 0, 7); c.fill(); }), V3(bx + 1.5, by + .5, SZ + 1.3), V3(0, -1, 0), true); NC(ad); }
    // waiting cars (optional Fleet.js), re-skinned to cel materials
    if (typeof vehicles !== 'undefined') { S.cars = [];
      for (const [id, x, y, rot, c0] of [['Sakura_C11', -14, -2.5, 0, 0xd8dce2], ['Atlas_S90', -20.5, -2.5, 0, 0x30486a], ['Sakura_C11', 14, 2.5, PI, 0xa83a2a]]) { const car = vehicles.spawn(id, { color: c0, headlights: true }); car.root.position.set(x, y, 0); car.root.rotation.z = rot;
        car.root.traverse(m => { if (!m.isMesh || !m.material || !m.material.isMeshStandardMaterial) return; const cc = m.material.color.clone(); m.material = cel417('#' + cc.getHexString(), '#' + cc.clone().multiplyScalar(.35).getHexString(), '#' + cc.clone().multiplyScalar(.65).getHexString(), .2); m.castShadow = true; });
        scene.add(car.root); NC(car.root); S.cars.push(car); } }
    // ---------------------------------------------------------------- props: takeaway bag (c04 anchor 9), the plastic bag tumbleweed
    { const bagT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#f4f2ec'; c.fillRect(0, 0, w, h); moonRamenLogo417(c, w, h); SK.noise(c, w, h, 1500, .05, rng(4050)); });
      const tb = new THREE.Group(); const body = RB(.32, .2, .34, mat(bagT, '#8a8880', { mid: '#c8c6be' }), [0, 0, .17], .004, .02); tb.add(body);
      for (const d of [-.07, .07]) { const hnd = M(new THREE.TorusGeometry(.06, .008, 6, 14, PI), white, .002); hnd.rotation.x = PI / 2; hnd.position.set(d, 0, .34); hnd.rotation.y = 0; tb.add(hnd); }
      const rc = new THREE.Mesh(new THREE.PlaneGeometry(.07, .16), new THREE.MeshBasicMaterial({ map: texCanvas(64, 160, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); c.fillStyle = '#555'; for (let y = 14; y < h - 10; y += 10) c.fillRect(8, y, 20 + ((y * 7) % 30), 3); }) }));
      rc.position.set(.12, -.105, .24); rc.rotation.set(PI / 2, 0, 0); tb.add(rc); const stp = B(.02, .005, .006, metal, [0, 0, 0], 0); stp.position.set(.12, -.108, .315); tb.add(stp);
      tb.visible = false; scene.add(tb); NC(tb); S.takeaway = tb; }
    { const pbT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = 'rgba(240,240,236,.9)'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(160,160,170,.6)'; for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(Math.random() * 0 + k * 9, 0); c.lineTo(k * 9 + 20, h); c.stroke(); } });
      const geo = new THREE.SphereGeometry(.22, 12, 8), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const k = .7 + .5 * Math.abs(Math.sin(P.getX(i) * 13 + P.getY(i) * 9)); P.setXYZ(i, P.getX(i) * k, P.getY(i) * k, P.getZ(i) * k * .8); } geo.computeVertexNormals();
      const pb = M(geo, mat(pbT, '#8a8a90', { mid: '#c8c8cc' }), .004); pb.visible = false; NC(pb); S.plasticBag = pb; }
    // ---------------------------------------------------------------- rain: streak lines in a box around S.rainC, splash rings, puddle ripples
    { const N = 2600; S.rain = []; const pos = new Float32Array(N * 6); for (let i = 0; i < N; i++) S.rain.push([R() * 30 - 15, R() * 30 - 15, R() * 14, .7 + R() * .6]);
      const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.BufferAttribute(pos, 3)); S.rainL = new THREE.LineSegments(g0, new THREE.LineBasicMaterial({ color: 0xd8e2f0, transparent: true, opacity: .42, depthWrite: false })); S.rainL.frustumCulled = false; NC(S.rainL); scene.add(S.rainL);
      const ringT = texCanvas(64, 64, (c, w, h) => { c.strokeStyle = 'rgba(230,236,245,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(32, 32, 26, 0, 7); c.stroke(); });
      S.splash = Array.from({ length: 160 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ringT, transparent: true, depthWrite: false, opacity: 0 })); m.userData.seed = [R(), R(), R()]; m.renderOrder = 1; NC(m); scene.add(m); return m; }); }
    // ---------------------------------------------------------------- light: overcast morning (no sun), cool sky fill, warm sodium lamps near the crossing, shop glow
    const key = new THREE.DirectionalLight(0xc8d4e8, 1.35); key.position.set(-30, -40, 60); key.target.position.set(0, -4, 0); scene.add(key.target); key.castShadow = true;
    Object.assign(key.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 10, far: 160 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.radius = 4; scene.add(key);
    scene.add(new THREE.HemisphereLight(0xa8b8d0, 0x3a3c44, .75));
    for (const [x, y] of [[-10, -11], [10, -11], [10, 11], [-10, 11]]) { const L0 = new THREE.PointLight(0xffb060, 1.2, 12, 1.6); L0.position.set(x, y, 6); scene.add(L0); }
    for (const [x, y] of [[15, 8.6], [-15, -8.6]]) { const L0 = new THREE.PointLight(0xffd8a0, 1.0, 8, 1.6); L0.position.set(x, y, 2); scene.add(L0); }
    S.lights = { key };
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { group: api.root, lights: S.lights };
  T.anchors = { meet: V3(0, -7.5, 0), yunaStart: V3(-6.5, -7.3, SZcc()), kiritoStart: V3(6.5, -7.7, SZcc()), cafe: S.cafe, awning: S.awning, bagSpot: V3(-.6, -7.2, 0), signalL: V3(-5.9, -9.9, 2.6), signalR: V3(5.9, -9.9, 2.6), sprintEnd: V3(40, -7.5, .15) };
  function SZcc() { return .15; }
  T.cams = {   // [pos, target, lens]
    wide: [V3(0, -22, 2.4), V3(0, -5, 1.4), 28], close: [V3(-1.2, -10.5, 1.55), V3(-1.4, -7.4, 1.5), 70], insertWatch: [V3(-.4, -8.4, 1.25), V3(-.6, -7.6, 1.1), 85],
    meetMedium: [V3(.2, -12.6, 1.45), V3(0, -7.5, 1.3), 45], side: [V3(-4.5, -15, 1.3), V3(1, -7.5, 1.2), 32], street: [V3(-4, -7.8, 1.6), V3(40, -8.5, 1.2), 50], awning: [V3(33.2, -3.2, 1.6), V3(37.4, -8.8, 2.0), 30] };
  T.show = v => { api.root.visible = v; };
  T.env = () => { scene.background = hex('#9aa6b8'); scene.fog = new THREE.FogExp2(hex('#97a3b4'), .012); };
  T.rainAt = v => { S.rainC.copy(v); };
  T.signal = (n, walk) => { const k = n + '|' + walk; if (k !== S.sigState) S.paintSignal(n, walk); };
  T.bag = (t, t0) => { S.bagT0 = t0; };
  T.takeaway = (v, at) => { S.takeaway.visible = v; if (at) S.takeaway.position.copy(at); return S.takeaway; };
  T.live = t => {
    // rain streaks fall 9 m/s, slanting a little in the wind
    const P = S.rainL.geometry.attributes.position, c = S.rainC;
    S.rain.forEach(([x, y, z0, k], i) => { const z = ((z0 - t * 9 * k) % 14 + 14) % 14, X = c.x + x + z * .06, Y = c.y + y; P.setXYZ(i * 2, X, Y, z); P.setXYZ(i * 2 + 1, X - .035, Y, z + .38 * k); }); P.needsUpdate = true;
    S.splash.forEach((m, i) => { const [a, b, d] = m.userData.seed, life = .32, ph = ((t / life + d) % 1 + 1) % 1, cyc = Math.floor(t / life + d); const rr = rng(i * 977 + cyc)(), rr2 = rng(i * 131 + cyc * 7)();
      const onP = i < 50 && S.puddles.length, pd = S.puddles[(i + cyc) % S.puddles.length]; let x, y, z;
      if (onP) { const a2 = rr * 6.28, r2 = Math.sqrt(rr2); x = pd.x + Math.cos(a2) * r2 * pd.rx * .9; y = pd.y + Math.sin(a2) * r2 * pd.ry * .9; z = pd.z + .003; }
      else { x = c.x + (rr - .5) * 24; y = c.y + (rr2 - .5) * 24; z = (Math.abs(x) > 5 && Math.abs(y) > 5) || Math.abs(x) > 5.2 && Math.abs(y) > 5.2 ? .153 : .012; if ((Math.abs(x) > 5.2 && Math.abs(y) < 5) || (Math.abs(y) > 5.2 && Math.abs(x) < 5)) z = (Math.abs(x) > 5.2 && Math.abs(x) < 9.5) || (Math.abs(y) > 5.2 && Math.abs(y) < 9.5) ? .153 : .012; }
      const s = .02 + ph * (onP ? .22 : .12); m.position.set(x, y, z); m.scale.set(s, s, 1); m.material.opacity = .7 * (1 - ph); });
    // the plastic bag tumbles along the kerb from S.bagT0 (rolls and hops, wind from -X)
    const ba = t - S.bagT0; S.plasticBag.visible = ba >= 0 && ba < 4; if (S.plasticBag.visible) { const x = -8 + ba * 3.2, hop = Math.abs(Math.sin(ba * 4.2)) * .25; S.plasticBag.position.set(x, -9.0 + Math.sin(ba * 1.3) * .3, .2 + hop); S.plasticBag.rotation.set(ba * 5, ba * 3.1, ba * 2); }
    S.lamps.forEach((l, i) => { l.material.color.setScalar(1).multiply(hex('#ffc070')).multiplyScalar(1.5 + .1 * Math.sin(t * 37 + i)); });
  };
  T.live(0);
  return T;
}
