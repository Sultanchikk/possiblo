// sets/park_autumn.js: park_autumn, a city park on an autumn morning (tartarus c11 s001-s005, s010-s029; BIBLE §4). Built on sets/tartarus/kit.js
// (include kit.js first, then this file), the house style of the Earth sets of c02/c10 (street.js, pharmacy.js).
// Clutter list (from real city parks in October): golden and orange plane/maple trees with swaying canopies and leaf drifts at their roots;
// a paved path with stone edging and painted leaf litter; a cast-iron slatted bench (the hero bench) and a second bench; a litter bin with a
// leaf bag; park lanterns; a drinking fountain; a round flower bed of mums; a rake and two leaf bags left by the groundskeeper; a pretzel
// cart with a striped umbrella; a picnic blanket with a wicker basket, thermos and apples; chalk hopscotch 1..10 with a "20" chalked on the
// last square, plus a kid's chalk sun and heart; a flock of pigeons; the iron park fence on brick piers, the open gate under an arch
// "CITY PARK" with lantern globes, an opening-hours board; outside: sidewalk, dropped kerb, zebra crosswalk with pedestrian signals,
// a two-lane street with lane marks and a manhole, parked cars, the slow police car (lights off); across the street a row of 4-5 storey
// facades with shopfronts (BAKERY, the PHARMACY with a green cross and no line, CAFE, BOOKS, FLOWERS), awnings, flower boxes, street trees;
// far layers: a tree line, hazy city towers, a warm sky with the low sun disc.
// Live: falling leaves (wind gusts), dust motes in the sun, swaying canopies, pigeons (peck, bob, scatter), the police car, chalk scuffing,
// the walk signal, the gate leaves, the sun moving (bar shadows shorten).
// Depth layers (parallax): 1 foreground leaves/hopscotch/pigeons, 2 path, bench, cart, 3 lawn trees and picnic, 4 fence, gate, street and
// car, 5 facades across the street, 6 far tree line and towers, 7 sky and sun.
// Plan (Z up, metres; x east, y north). Sun: low in the WSW (to-sun dir ~(-1, -.25), elevation 14 deg), shadows run +X along the path.
//   main path: along X, y -1.5..1.5, x -40..40 (walking lane; only flat decals on it)
//   hero bench: x -.9..+.9, front edge y 2.06, back y 2.55; seat top z .45; sitters face -Y (yaw -PI/2 in HOME convention);
//     S.marks.seatL (-.45, 2.28, .45), seatR (.45, 2.28, .45), cupSpot (.78, 2.3, .45); second bench at x -15 (same y)
//   hopscotch (on the main path): square .5 m; centres 1 (-7.5,0) 2 (-7,0) 3 (-6.5,0) 4 (-6,.25) 5 (-6,-.25) 6 (-5.5,0) 7 (-5,.25)
//     8 (-5,-.25) 9 (-4.5,0) 10 (-4,0) 20 (-3.45,0) (last, larger .6); played toward +X, numbers read from the west
//   pigeons: flock centre (-1.8, -.4) on the path in front of the bench
//   branch path to the gate: x 6.5..9.5, y -12..-1.5 (walking lane)
//   fence: y = -12 (x -40..6, 10..40); gate hinges (6.5,-12) and (9.5,-12), leaves open into the park (S.gate(deg), default 100);
//     piers x 6.2 and 9.8, arch top z 3.6. Bar shadows of the west leaf fall across the branch path at y -12..-10.4, x 6.5..12
//   picnic lawn: blanket centre (-4.5, -7), 2.0 x 1.6; friends sit around it (radius 1.3)
//   pretzel cart: (12, 2.7), faces -Y, vendor stands at (12, 3.4)
//   sidewalk (park side) y -12.2..-14.5; road y -14.5..-21.5 (near lane centre y -16.25 = police car, heading -X; far lane -19.75);
//   zebra crosswalk x 6.6..9.4; walk signals at (6.2,-14.3) and (9.8,-21.7); far sidewalk y -21.5..-24.5
//   pharmacy across the street: facade plane y -24.5 facing +Y, x 3.5..12.5, door at x 8
//   cameras (pos -> target, lens): S.cams.s001 (-9.6,-2.3,.7)->(0,2.3,.8) 22 [track to (-5.5,-2.4,.85)]; bench (.3,-1.5,1.05)->(0,2.3,.8) 32;
//     gate (5.2,-3.2,1.5)->(8.2,-12,2) 20; cross (3.2,-12.9,1.5)->(9,-18.5,1.4) 22; sunwalk (14,-.4,1.5)->(-8,0,1.4) 24;
//     crane (-3,-7,16)->(3,-3,0) 22; picnic (-8.5,-3.2,.6)->(-4.5,-7,.5) 26
// API: const PA = parkAutumn(); PA.root; PA.light(t, o) (o.sunEl deg 14, o.sunAz deg, o.wind 0..1 gust, o.leaves 0..1 density);
//   PA.chalk(scuff 0..1, n 0..11 numbers drawn, 11 = with the "20"); PA.pigeons(t, scatterT, o) (o.at [x,y] flock centre, o.from [x,y] scare
//   origin); PA.makePigeon(seed) -> {g, head, wL, wR}; PA.pigeonPose(p, flap 0..1 phase, peck 0..1); PA.car(u 0..1, o) (police car x 42 -> -42);
//   PA.gate(deg); PA.signal(walk bool); PA.marks; PA.cams; PA.fog; PA.bg.
function parkAutumn() {
  return SK.build('park_autumn', root => {
    const { T, mat, col, B, sign, rep, glowM } = SK, r = rng(1101), S = {}, PI = Math.PI;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); m.userData.noCollide = true; return m; };
    const add = (g, ...ms) => { for (const m of ms) g.add(m); return g; };
    // ---------------------------------------------------------------- textures
    const lawnT = texCanvas(512, 512, (c, w, h) => { const rr = rng(1102); c.fillStyle = '#9a9448'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) { const g = rr(); c.strokeStyle = g < .4 ? 'rgba(70,90,40,.35)' : g < .8 ? 'rgba(190,190,90,.3)' : 'rgba(120,80,30,.3)'; c.lineWidth = 1; c.beginPath(); const x = rr() * w, y = rr() * h; c.moveTo(x, y); c.lineTo(x + (rr() - .5) * 3, y - 3 - rr() * 5); c.stroke(); }
      for (let i = 0; i < 260; i++) { c.fillStyle = ['#e8a030', '#d86a24', '#c84a20', '#f0c040', '#a8642a'][i % 5]; c.save(); c.translate(rr() * w, rr() * h); c.rotate(rr() * 7); c.beginPath(); c.ellipse(0, 0, 4 + rr() * 3, 2 + rr() * 1.5, 0, 0, 7); c.fill(); c.restore(); }
      for (let k = 0; k < 6; k++) { const g2 = c.createRadialGradient(rr() * w, rr() * h, 4, rr() * w, rr() * h, 90); g2.addColorStop(0, 'rgba(60,70,20,.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
    const PPM = 256;   // path textures: 256 px per metre, pavers .5 m, aligned to world multiples of 2 m
    const paintPavers = (c, w, h, seed, edgeV = true) => { const rr = rng(seed), s = PPM / 2; c.fillStyle = '#857a6a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i * s < w; i++) for (let j = 0; j * s < h; j++) { const v = (rr() - .5) * 18; c.fillStyle = `rgb(${178 + v},${162 + v},${138 + v})`; c.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); }
      SK.noise(c, w, h, w * h / 60, .12, rr);
      for (let k = 0; k < 14; k++) { c.strokeStyle = 'rgba(60,50,40,.25)'; c.lineWidth = 1.5; c.beginPath(); let x = rr() * w, y = rr() * h; c.moveTo(x, y); for (let i = 0; i < 5; i++) { x += (rr() - .5) * 30; y += (rr() - .5) * 30; c.lineTo(x, y); } c.stroke(); }
      if (edgeV) { c.fillStyle = '#6e665a'; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 26, w, 3); c.fillRect(0, h - 29, w, 3); }
      else { c.fillStyle = '#6e665a'; c.fillRect(0, 0, 26, h); c.fillRect(w - 26, 0, 26, h); }
      for (let i = 0; i < w * h / 3000; i++) { const nearEdge = rr() < .7; const y = nearEdge ? (rr() < .5 ? rr() * 70 : h - rr() * 70) : rr() * h, x = rr() * w;
        c.fillStyle = ['#e8a030', '#d86a24', '#c84a20', '#f0c040', '#8a5a2a'][i % 5]; c.save(); c.translate(edgeV ? x : y * w / h, edgeV ? y : x * h / w); c.rotate(rr() * 7); c.beginPath(); c.ellipse(0, 0, 9 + rr() * 6, 5 + rr() * 3, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(80,40,10,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.stroke(); c.restore(); } };
    const pathT = texCanvas(512, 768, (c, w, h) => paintPavers(c, w, h, 1103));
    const branchT = texCanvas(768, 512, (c, w, h) => paintPavers(c, w, h, 1104, false));
    const pathM = (tex, a, b) => mat(rep(tex, a, b), '#6a5a48', { rim: .1 });
    // ---------------------------------------------------------------- ground: lawn, paths, the hopscotch tile, sidewalks, road
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), mat(rep(lawnT, 60, 60), '#5a5430', { rim: .05 })); lawn.position.set(0, 0, 0); scene.add(lawn);
    const flat = (w, h, m, x, y, z) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); scene.add(p); return p; };
    flat(32, 3, pathM(pathT, 16, 1), -24, 0, .006); flat(42, 3, pathM(pathT, 21, 1), 19, 0, .006);
    flat(3, 10.5, pathM(branchT, 1, 5.25), 8, -6.75, .005);
    // hopscotch tile x -8..-2: pavers + chalk on one canvas (S.chalk redraws)
    const HW = 6 * PPM, HH = 3 * PPM, hopBase = document.createElement('canvas'); hopBase.width = HW; hopBase.height = HH; paintPavers(hopBase.getContext('2d'), HW, HH, 1103);
    const hopCv = document.createElement('canvas'); hopCv.width = HW; hopCv.height = HH; const hopTex = new THREE.CanvasTexture(hopCv); hopTex.colorSpace = THREE.SRGBColorSpace; hopTex.anisotropy = 8;
    const chalkCv = document.createElement('canvas'); chalkCv.width = HW; chalkCv.height = HH;
    flat(6, 3, mat(hopTex, '#6a5a48', { rim: .1 }), -5, 0, .006);
    const hp = (x, y) => [(x + 8) * PPM, (1.5 - y) * PPM];
    S.hop = { 1: [-7.5, 0], 2: [-7, 0], 3: [-6.5, 0], 4: [-6, .25], 5: [-6, -.25], 6: [-5.5, 0], 7: [-5, .25], 8: [-5, -.25], 9: [-4.5, 0], 10: [-4, 0], 20: [-3.45, 0] };
    const scuffBlobs = (() => { const rr = rng(1105), out = []; for (let i = 0; i < 520; i++) { const k = rr(); const x = -7.8 + rr() * 4.7, y = (rr() - .5) * 1.1; out.push([k, x, y, .05 + rr() * .14, .02 + rr() * .05, (rr() - .5) * .6]); } return out.sort((a, b) => a[0] - b[0]); })();
    let chalkKey = '';
    S.chalk = (scuff = 0, n = 11) => {
      const key = scuff.toFixed(3) + ':' + n; if (key === chalkKey) return; chalkKey = key;
      const c = chalkCv.getContext('2d'), rr = rng(1106); c.clearRect(0, 0, HW, HH);
      const chalkLine = (pts, colr, wdt) => { for (let p = 0; p < 3; p++) { c.strokeStyle = colr; c.globalAlpha = .6 + rr() * .3; c.lineWidth = wdt * (.6 + rr() * .6); c.lineCap = 'round'; c.beginPath();
        pts.forEach((q, i) => { const [x, y] = hp(...q); const jx = (rr() - .5) * 5, jy = (rr() - .5) * 5; i ? c.lineTo(x + jx, y + jy) : c.moveTo(x + jx, y + jy); }); c.stroke(); } c.globalAlpha = 1; };
      const sq = (cx, cy, s) => chalkLine([[cx - s / 2, cy - s / 2], [cx + s / 2, cy - s / 2], [cx + s / 2, cy + s / 2], [cx - s / 2, cy + s / 2], [cx - s / 2, cy - s / 2]], '#f4f2ea', 15);
      for (const k of [1, 2, 3, 6, 9, 10]) sq(...S.hop[k], .5); for (const k of [4, 5, 7, 8]) sq(...S.hop[k], .5); sq(S.hop[20][0] + .05, 0, .62);
      const pal = ['#ffb0c8', '#fff0a0', '#a8d8ff', '#ffc8a0', '#c8f0b0'];
      const num = (txt, x, y, colr, size, rot, bold) => { const [px, py] = hp(x, y); c.save(); c.translate(px, py); c.rotate(PI / 2 + rot); c.fillStyle = colr; c.font = `${bold ? 'bold ' : ''}${size}px "Comic Sans MS", "Chalkboard", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
        for (let p = 0; p < 4; p++) { c.globalAlpha = .5 + rr() * .3; c.fillText(txt, (rr() - .5) * 4, (rr() - .5) * 4); } c.globalAlpha = 1; c.restore(); };
      const order = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      order.forEach((k, i) => { if (i < n) num(String(k), ...S.hop[k], pal[i % 5], 74, (rr() - .5) * .25, false); });
      if (n >= 11) { num('20', S.hop[20][0] + .05, 0, '#ffffff', 104, -.12, true); chalkLine([[-3.62, -.2], [-3.66, .2]], '#ffffff', 7); }   // the "20" in another, bolder hand, underlined
      // the kid's doodles: a sun and a heart beside the squares
      const [sx, sy] = hp(-7.6, .95); c.strokeStyle = '#fff0a0'; c.lineWidth = 6; c.globalAlpha = .6; c.beginPath(); c.arc(sx, sy, 34, 0, 7); c.stroke(); for (let i = 0; i < 9; i++) { const a = i * .7; c.beginPath(); c.moveTo(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44); c.lineTo(sx + Math.cos(a) * 64, sy + Math.sin(a) * 64); c.stroke(); }
      const [hx, hy] = hp(-2.6, -.9); c.strokeStyle = '#ffb0c8'; c.beginPath(); c.moveTo(hx, hy + 24); c.bezierCurveTo(hx - 50, hy - 10, hx - 20, hy - 44, hx, hy - 16); c.bezierCurveTo(hx + 20, hy - 44, hx + 50, hy - 10, hx, hy + 24); c.stroke(); c.globalAlpha = 1;
      // scuffing: sole-shaped smears erase the chalk, monotonic in scuff
      c.globalCompositeOperation = 'destination-out';
      for (const b of scuffBlobs) { if (b[0] > scuff) break; const [px, py] = hp(b[1], b[2]); c.globalAlpha = .55; c.beginPath(); c.ellipse(px, py, b[3] * PPM, b[4] * PPM, b[5], 0, 7); c.fill(); }
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      const h = hopCv.getContext('2d'); h.drawImage(hopBase, 0, 0); h.globalAlpha = .92; h.drawImage(chalkCv, 0, 0); h.globalAlpha = 1;
      if (scuff > 0) { h.fillStyle = 'rgba(240,236,226,.10)'; for (const b of scuffBlobs) { if (b[0] > scuff) break; const [px, py] = hp(b[1], b[2]); h.beginPath(); h.ellipse(px, py, b[3] * PPM * 1.2, b[4] * PPM * 1.4, b[5], 0, 7); h.fill(); } }   // the chalk dust smeared into the stone
      hopTex.needsUpdate = true;
    };
    S.chalk(0, 11);
    // park-side sidewalk, road, far sidewalk, crosswalk, lane marks
    const swM = mat(rep(T.concrete('#b8b2a6', 1107), 40, 1.25), '#6a6258', { rim: .05 });
    flat(240, 2.3, swM, 0, -13.35, .004); flat(240, 3, swM, 0, -23, .004);
    const road = flat(240, 7, mat(rep(T.asphalt(1108), 60, 2), '#3a3634', { rim: .05 }), 0, -18, .002);
    const roadMk = texCanvas(2048, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(240,236,220,.9)'; for (let x = 0; x < w; x += 128) c.fillRect(x, 124, 70, 8); c.fillRect(0, 10, w, 6); c.fillRect(0, h - 16, w, 6); });
    roadMk.wrapS = THREE.RepeatWrapping; roadMk.repeat.set(4, 1); NC(flat(240, 6.6, new THREE.MeshBasicMaterial({ map: roadMk, transparent: true, depthWrite: false, color: 0xd8d0c0 }), 0, -18, .003));
    const zebra = texCanvas(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(244,240,228,.92)'; for (let y = 6; y < h; y += 37) c.fillRect(0, y, w, 18); SK.noise(c, w, h, 3000, .3, rng(1109)); });
    NC(flat(2.8, 7, new THREE.MeshBasicMaterial({ map: zebra, transparent: true, depthWrite: false, color: 0xe0d8c8 }), 8, -18, .0035));
    const mh = new THREE.Mesh(new THREE.CircleGeometry(.35, 20), col('#3a3a3a', '#1a1a1a', null, .3)); mh.position.set(-6, -19, .004); scene.add(NC(mh));
    const kerbM = col('#a8a49a', '#4a4840', null, .2);
    for (const [x0, x1] of [[-60, 6.4], [9.6, 60]]) { NC(B(x1 - x0, .2, .1, kerbM, [(x0 + x1) / 2, -14.5, .05], .003)); NC(B(x1 - x0, .2, .1, kerbM, [(x0 + x1) / 2, -21.5, .05], .003)); }
    // ---------------------------------------------------------------- trees (golden canopies sway: S.canopies)
    const barkM = col('#5a4434', '#1e140c', null, .2);
    const leafCols = [['#f0b030', '#a85a18', '#d88a24'], ['#e8782a', '#8a3414', '#c85a20'], ['#f4c848', '#b06a1c', '#e0a030'], ['#d24a22', '#7a2010', '#b03a18'], ['#c8b040', '#6a6018', '#a89030']];
    S.canopies = [];
    const tree = (x, y, s, seed, ink = .02) => { const rr = rng(seed), g = new THREE.Group(); g.position.set(x, y, 0); scene.add(g);
      const h = (3.2 + rr() * 1.4) * s, lean = (rr() - .5) * .12, tr = M(geo(...capsuleGeo(h * .62, .2 * s, .12 * s)), barkM, .012 * s); tr.rotation.y = lean; g.add(tr);
      for (let k = 0; k < 3; k++) { const br = M(geo(...capsuleGeo(h * .32, .08 * s, .04 * s)), barkM, .006); br.position.set(0, 0, h * (.42 + k * .08)); br.rotation.set((rr() - .5) * 1.4, (rr() - .5) * 1.4, 0); g.add(br); }
      const cp = new THREE.Group(); cp.position.set(Math.sin(lean) * h * .6, 0, h * .6); g.add(cp); cp.userData.ph = rr() * 7; cp.userData.ph2 = rr() * 7; S.canopies.push(cp);
      const pal = leafCols[Math.floor(rr() * leafCols.length)];
      for (let k = 0; k < 9; k++) { const R = (.9 + rr() * .8) * s, a = rr() * 7, d = k ? (.6 + rr() * 1.1) * s : 0;
        const p2 = k % 3 === 2 ? leafCols[Math.floor(rr() * leafCols.length)] : pal;
        const bl = M(new THREE.IcosahedronGeometry(R, 1), cel417(p2[0], p2[1], p2[2], .25), ink); bl.position.set(Math.cos(a) * d, Math.sin(a) * d, (k ? (rr() - .2) * 1.2 : .5) * s + R * .4); bl.scale.set(1, 1, .85); cp.add(bl); }
      NC(cp); return g; };
    const TREES = [[-22, 5, 1.05], [-16, 4.3, .95], [-9.5, 5.2, 1.1], [-3.6, 5.6, 1.0], [3.2, 5.0, 1.05], [10.5, 5.6, .95], [16.5, 4.6, 1.1], [23, 5.4, 1.0],
      [-14, -5, 1.0], [-10, -10, .9], [1.5, -9.5, 1.0], [13.5, -6.5, 1.05], [18, -10, .9], [-20, -8.5, 1.1], [-26, -3.5, 1.0], [26, -5, 1.0],
      [-19, 10, 1.2], [-8, 11, 1.25], [2, 12, 1.2], [12, 10.5, 1.15], [22, 12, 1.2], [-28, 12, 1.1], [30, 9, 1.0], [-2, 17, 1.3], [16, 18, 1.3], [-14, 18, 1.3]];
    TREES.forEach(([x, y, s], i) => tree(x, y, s, 1110 + i));
    for (const x of [-22, -6, 22, 30]) tree(x, -23.6, .75, 1150 + x);   // street trees across the road
    // leaf drifts at the roots (flat decals)
    const driftT = texCanvas(256, 256, (c, w, h) => { const rr = rng(1112); c.clearRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const d = Math.pow(rr(), .6) * 120, a = rr() * 7; c.fillStyle = ['#e8a030', '#d86a24', '#c84a20', '#f0c040', '#9a5a24'][i % 5]; c.globalAlpha = .9 * (1 - d / 125); c.save(); c.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); c.rotate(rr() * 7); c.beginPath(); c.ellipse(0, 0, 7, 4, 0, 0, 7); c.fill(); c.restore(); } });
    const driftM = cel417('#ffffff', '#9a7a5a', null, 0, driftT); driftM.transparent = true; driftM.depthWrite = false;
    TREES.slice(0, 17).forEach(([x, y]) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), driftM); d.position.set(x, y, .008); d.rotation.z = x; scene.add(NC(d)); });
    // ---------------------------------------------------------------- benches, bin, lanterns, fountain, flower bed, rake and leaf bags
    const woodM = mat(rep(T.wood('#9a6a40', 1113, 2), 1, 1), '#4a2a14', { rim: .2 }), ironM = col('#22262a', '#08090a', null, .5);
    const bench = (x, y) => { const g = new THREE.Group(); g.position.set(x, y + .24, 0); scene.add(g);
      for (let i = 0; i < 5; i++) g.add(B(1.8, .075, .035, woodM, [0, -.2 + i * .093, .4325], .004));
      for (let i = 0; i < 3; i++) { const sl = B(1.8, .035, .085, woodM, [0, .28 + i * .025, .6 + i * .12], .004); sl.rotation.x = -.18; g.add(sl); }
      for (const sx of [-.86, .86]) { g.add(B(.05, .48, .06, ironM, [sx, 0, .39], .003)); g.add(B(.05, .05, .41, ironM, [sx, -.2, .2], .003)); g.add(B(.05, .05, .41, ironM, [sx, .2, .2], .003));
        g.add(B(.05, .05, .5, ironM, [sx, .28, .66], .003)); g.add(B(.05, .46, .04, ironM, [sx, .0, .66], .003)); g.add(B(.05, .05, .2, ironM, [sx, -.22, .56], .003)); }
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.5), mat(rep(T.concrete('#b0a898', 1114), 1, 1), '#5a5448')); pad.position.set(0, .05, .003); g.add(NC(pad));
      return g; };
    S.bench = bench(0, 2.06); bench(-15, 2.06);
    S.marks = { seatL: V3(-.45, 2.28, .45), seatR: V3(.45, 2.28, .45), seatYaw: -PI / 2, seatTop: .45, benchFront: 2.06, cupSpot: V3(.78, 2.3, .45) };
    const bin = M(new THREE.CylinderGeometry(.24, .21, .8, 18).rotateX(PI / 2), col('#2a4a3a', '#0a1a12', null, .4), .006); bin.position.set(1.45, 2.4, .4);
    const bag = M(new THREE.IcosahedronGeometry(.3, 1), col('#2a2a2e', '#0a0a0c', null, .6), .006); bag.scale.set(1, 1, 1.25); bag.position.set(1.95, 2.55, .34);
    const lantern = (x, y) => { B(.14, .14, .4, ironM, [x, y, .2], .004); cyl(.05, 3.1, ironM, [x, y, 1.55], .004);
      B(.26, .26, .36, col('#f0e4c0', '#8a7a58', null, .2), [x, y, 3.25], .004); const cap = M(new THREE.ConeGeometry(.24, .2, 4).rotateX(PI / 2).rotateZ(PI / 4), ironM, .004); cap.position.set(x, y, 3.53); };
    for (const x of [-11, 5, 17.5]) lantern(x, 1.95); for (const x of [-18, -1.5, 14]) lantern(x, -1.95);
    cyl(.18, .85, col('#8a8a86', '#3a3a38', null, .3), [-12, -2.3, .425], .005); cyl(.25, .06, col('#9a9a96', '#3a3a38', null, .4), [-12, -2.3, .88], .004);
    const bed = M(new THREE.CylinderGeometry(1.6, 1.7, .25, 32).rotateX(PI / 2), col('#6a5a4a', '#2a1e14'), .008); bed.position.set(-18.5, -4.2, .125);
    for (let i = 0; i < 46; i++) { const a = r() * 7, d = Math.sqrt(r()) * 1.4; const f = M(new THREE.IcosahedronGeometry(.13 + r() * .06, 0), cel417(['#f0a020', '#e0602a', '#f4d040', '#b02a3a'][i % 4], '#6a3010', null, .2), .004); f.position.set(-18.5 + Math.cos(a) * d, -4.2 + Math.sin(a) * d, .32); NC(f); }
    for (const [x, y] of [[17.6, 4.0], [18.2, 4.3]]) { const lb = M(new THREE.IcosahedronGeometry(.34, 1), col('#d8c8a0', '#7a6a48', null, .2), .006); lb.scale.set(1, 1, 1.35); lb.position.set(x, y, .42); }
    const rake = cyl(.02, 1.6, col('#b08a5a', '#4a3018'), [17.2, 4.5, .8], .003); rake.rotation.y = -.35; NC(rake);
    // ---------------------------------------------------------------- pretzel cart
    const cartT = texCanvas(512, 256, (c, w, h) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f2ece0' : '#c8382a'; c.fillRect(i * 32, 0, 32, h); } c.fillStyle = '#2a1e14'; c.fillRect(60, 70, 392, 90); c.fillStyle = '#f4d890'; c.font = 'bold 62px serif'; c.textAlign = 'center'; c.fillText('PRETZELS', w / 2, 138); });
    B(1.6, .8, .85, col('#8a3a2a', '#3a140c', null, .3), [12, 2.7, .65], .006); sign(1.5, .75, cartT, V3(12, 2.29, .65), V3(0, -1, 0));
    const glassBox = new THREE.Mesh(new THREE.BoxGeometry(1.2, .55, .4), new THREE.MeshBasicMaterial({ color: 0xf0f4f8, transparent: true, opacity: .22, depthWrite: false })); glassBox.position.set(12, 2.7, 1.3); scene.add(glassBox);
    for (let i = 0; i < 6; i++) { const pz = M(new THREE.TorusGeometry(.08, .028, 8, 16), col('#b8763a', '#5a3010', null, .3), .003); pz.position.set(11.6 + (i % 3) * .3, 2.6 + Math.floor(i / 3) * .2, 1.15); }
    for (const x of [11.4, 12.6]) { const wh = M(new THREE.CylinderGeometry(.22, .22, .06, 20), ironM, .004); wh.position.set(x, 2.28, .22); }
    cyl(.03, 1.8, ironM, [12.6, 2.9, 1.9], .003); const umb = M(new THREE.ConeGeometry(1.2, .45, 12).rotateX(PI / 2), cel417('#f2ece0', '#9a8a78', '#c8382a', .2), .008); umb.position.set(12.6, 2.9, 2.95); NC(umb);
    S.marks.cart = V3(12, 2.7, 0); S.marks.vendor = V3(12, 3.4, 0);
    // ---------------------------------------------------------------- picnic lawn
    const blT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#e8e0d0'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(200,50,40,.7)'; for (let i = 0; i < w; i += 32) { c.fillRect(i, 0, 14, h); c.fillRect(0, i, w, 14); } });
    const blanket = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.6), cel417('#ffffff', '#8a7a6a', null, 0, blT)); blanket.position.set(-4.5, -7, .012); blanket.rotation.z = .12; scene.add(NC(blanket));
    const bask = new THREE.Mesh(new RoundedBoxGeometry(.5, .32, .26, 3, .04), mat(rep(T.wood('#b88a4a', 1115, 10), 1, 1), '#5a3a18')); bask.position.set(-4.0, -6.8, .14); bask.castShadow = true; scene.add(bask); bask.add(new THREE.Mesh(bask.geometry, inkMat(.006)));
    cyl(.045, .3, col('#3a6a9a', '#142a40', null, .5), [-4.9, -6.6, .16], .003);
    for (let i = 0; i < 4; i++) { const ap = M(new THREE.SphereGeometry(.045, 10, 8), col(i % 2 ? '#c8302a' : '#a8c040', '#4a1008'), .003); ap.position.set(-4.6 + i * .09, -7.35, .05); NC(ap); }
    const book = B(.2, .14, .03, col('#2a5a8a', '#0a1a2a'), [-5.0, -7.25, .03], .002); NC(book);
    S.marks.picnic = V3(-4.5, -7, 0); S.marks.picnicSeats = [V3(-4.5, -5.75, 0), V3(-5.85, -7.1, 0), V3(-3.2, -7.4, 0), V3(-4.6, -8.3, 0)];
    // ---------------------------------------------------------------- fence, piers, the open gate and the arch
    const barGeo = new THREE.CylinderGeometry(.013, .013, 1.9, 6).rotateX(PI / 2).translate(0, 0, .95), tipGeo = new THREE.ConeGeometry(.03, .1, 6).rotateX(PI / 2).translate(0, 0, 1.95);
    const fenceXs = []; for (let x = -60; x <= 60; x += .16) if (x < 5.9 || x > 10.1) if (Math.abs(x % 8) > .3) fenceXs.push(x);
    for (const g2 of [barGeo, tipGeo]) { const im = new THREE.InstancedMesh(g2, ironM, fenceXs.length), d = new THREE.Object3D(); fenceXs.forEach((x, i) => { d.position.set(x, -12, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); im.castShadow = true; scene.add(im);
      const ih = new THREE.InstancedMesh(g2, inkMat(.006), fenceXs.length); ih.instanceMatrix = im.instanceMatrix; scene.add(ih); }
    for (const [x0, x1] of [[-60, 5.95], [10.05, 60]]) for (const z of [.12, 1.72]) B(x1 - x0, .04, .05, ironM, [(x0 + x1) / 2, -12, z], .003);
    const brickT = texCanvas(256, 256, (c, w, h) => { const rr = rng(1116); c.fillStyle = '#8a4a34'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 * 16; x < w; x += 32) { const v = (rr() - .5) * 30; c.fillStyle = `rgb(${150 + v},${80 + v * .6},${56 + v * .4})`; c.fillRect(x + 1, y + 1, 30, 14); } });
    const brickM = mat(brickT, '#3a1a10', { rim: .15 }), capM = col('#c8c0b0', '#5a5448', null, .3);
    for (let x = -56; x <= 56; x += 8) { if (Math.abs(x - 8) < 3) continue; B(.45, .45, 2.2, brickM, [x, -12, 1.1], .005); B(.55, .55, .1, capM, [x, -12, 2.25], .004); }
    for (const x of [6.2, 9.8]) { B(.5, .5, 2.8, brickM, [x, -12, 1.4], .006); B(.62, .62, .12, capM, [x, -12, 2.86], .004); const gl2 = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 12), col('#f4ecd0', '#a8987a', null, .4)); gl2.position.set(x, -12, 3.12); scene.add(gl2); }
    const archT = texCanvas(1024, 160, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1a1c1e'; c.font = 'bold 110px serif'; c.textAlign = 'center'; c.fillText('CITY  PARK', w / 2, 120); });
    B(3.6, .05, .05, ironM, [8, -12, 3.0], .003); B(3.6, .05, .05, ironM, [8, -12, 3.6], .003);
    for (let i = 0; i <= 12; i++) B(.03, .03, .6, ironM, [6.2 + i * .3, -12, 3.3], .002);
    const archSign = new THREE.Mesh(new THREE.PlaneGeometry(3.0, .45), new THREE.MeshBasicMaterial({ map: archT, transparent: true, alphaTest: .4, side: THREE.DoubleSide })); archSign.position.set(8, -12.03, 3.3); archSign.rotation.x = PI / 2; scene.add(NC(archSign));
    const hoursT = texCanvas(256, 320, (c, w, h) => { c.fillStyle = '#2a4a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0ead8'; c.font = 'bold 34px serif'; c.textAlign = 'center'; c.fillText('CITY PARK', w / 2, 60); c.font = '24px serif'; c.fillText('Open daily', w / 2, 120); c.fillText('6:00 - 22:00', w / 2, 160); c.font = '18px sans-serif'; c.fillText('Dogs on leads please', w / 2, 230); c.fillText('Keep the lawns tidy', w / 2, 262); });
    sign(.55, .7, hoursT, V3(5.6, -11.72, 1.3), V3(0, 1, 0)); B(.06, .06, 1.0, ironM, [5.6, -11.76, .5], .003);
    // gate leaves: pivot at the hinge, leaf along local +X (closed), 1.45 m wide, 2.0 m tall, bars every .14
    const leaf = (hx, sgn) => { const g = new THREE.Group(); g.position.set(hx, -12, 0); scene.add(g); const L = 1.45;
      for (const z of [.15, 1.0, 1.85]) { const rl = B(L, .045, .05, ironM, [sgn * L / 2, 0, z], .003); g.add(rl); }
      g.add(B(.05, .05, 2.0, ironM, [sgn * .03, 0, 1.0], .003)); g.add(B(.05, .05, 2.0, ironM, [sgn * (L - .03), 0, 1.0], .003));
      for (let x = .14; x < L - .05; x += .14) { const b = M(new THREE.CylinderGeometry(.013, .013, 2.05, 6).rotateX(PI / 2), ironM, .004); b.position.set(sgn * x, 0, 1.08); g.add(b); const tp = M(new THREE.ConeGeometry(.03, .1, 6).rotateX(PI / 2), ironM, .003); tp.position.set(sgn * x, 0, 2.15); g.add(tp); }
      const ring = M(new THREE.TorusGeometry(.25, .018, 8, 24).rotateX(PI / 2), ironM, .003); ring.position.set(sgn * L / 2, 0, 1.42); g.add(ring);
      return g; };
    S.leafW = leaf(6.5, 1); S.leafE = leaf(9.5, -1);
    S.gate = (deg = 100) => { const a = deg * PI / 180; S.leafW.rotation.z = a; S.leafE.rotation.z = -a; };
    S.gate(100);
    S.marks.gate = V3(8, -12, 0); S.marks.gateHinges = [V3(6.5, -12, 0), V3(9.5, -12, 0)];
    // ---------------------------------------------------------------- walk signals and a traffic light
    const sigT = walk => texCanvas(128, 160, (c, w, h) => { c.fillStyle = '#121416'; c.fillRect(0, 0, w, h); c.fillStyle = walk ? '#40f08a' : '#ff5030'; c.font = '90px sans-serif'; c.textAlign = 'center';
      if (walk) { c.beginPath(); c.arc(64, 34, 12, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = c.fillStyle; c.lineCap = 'round'; c.beginPath(); c.moveTo(64, 52); c.lineTo(60, 96); c.lineTo(42, 140); c.moveTo(60, 96); c.lineTo(84, 138); c.moveTo(62, 62); c.lineTo(40, 88); c.moveTo(62, 62); c.lineTo(88, 84); c.stroke(); }
      else { c.beginPath(); c.roundRect(36, 40, 56, 80, 14); c.fill(); for (let i = 0; i < 4; i++) c.fillRect(38 + i * 14, 20, 10, 40); } });
    const sWalk = sigT(true), sStop = sigT(false); S.sigs = [];
    for (const [x, y, n] of [[6.2, -14.3, -1], [9.8, -21.7, 1]]) { cyl(.05, 3.0, ironM, [x, y, 1.5], .004); B(.3, .22, .36, col('#2a2c2e', '#0a0a0c', null, .5), [x, y, 2.4], .004);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(.24, .3), new THREE.MeshBasicMaterial({ map: sStop, toneMapped: false })); sg.position.set(x, y + n * .115, 2.4); sg.rotation.x = n * PI / 2; if (n < 0) sg.rotation.y = PI; sg.layers.enable(2); scene.add(sg); S.sigs.push(sg); }
    S.signal = walk => { for (const s of S.sigs) s.material.map = walk ? sWalk : sStop; };
    // ---------------------------------------------------------------- cars: the police car (S.car) and parked cars
    const carMesh = (paint, shade, police) => { const g = new THREE.Group(); scene.add(g);
      const body = new THREE.Mesh(new RoundedBoxGeometry(4.6, 1.85, .72, 4, .16), col(paint, shade, null, .5)); body.position.z = .6; g.add(body); body.add(new THREE.Mesh(body.geometry, inkMat(.012))); body.castShadow = true;
      const cab = new THREE.Mesh(new RoundedBoxGeometry(2.4, 1.66, .62, 4, .18), col('#2a3440', '#0a1018', null, .9)); cab.position.set(.25, 0, 1.18); g.add(cab); cab.add(new THREE.Mesh(cab.geometry, inkMat(.01))); cab.castShadow = true;
      const roof = new THREE.Mesh(new RoundedBoxGeometry(2.0, 1.6, .1, 3, .04), col(paint, shade, null, .5)); roof.position.set(.3, 0, 1.5); g.add(roof);
      g.wheels = []; for (const x of [-1.5, 1.5]) for (const sd of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .24, 18), col('#141416', '#000', null, .3)); w.position.set(x, sd * .86, .34); g.add(w); g.wheels.push(w); const hb = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .25, 12), col('#a8acb0', '#3a3c40', null, .6)); w.add(hb); }
      for (const sd of [-1, 1]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(.12, 12), col('#f4f0e0', '#8a8678')); hl.position.set(-2.31, sd * .65, .7); hl.rotation.y = -PI / 2; g.add(hl); const tl = new THREE.Mesh(new THREE.PlaneGeometry(.1, .22), col('#c8201e', '#5a0808')); tl.position.set(2.31, sd * .7, .75); tl.rotation.y = PI / 2; g.add(tl); }
      if (police) { const pT = texCanvas(1024, 160, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#1a3a8a'; c.fillRect(0, 70, w, 44); c.fillStyle = '#f4f4f0'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.fillText('POLICE', w * .45, 108); c.fillStyle = '#1a3a8a'; c.font = 'bold 40px sans-serif'; c.fillText('CITY PATROL  14', w * .45, 52); });
        for (const sd of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(4.4, .7), new THREE.MeshBasicMaterial({ map: pT, transparent: true, depthWrite: false })); p.position.set(0, sd * .93, .62); p.rotation.x = PI / 2; if (sd < 0) p.rotation.y = PI; g.add(p); }
        const bar = new THREE.Mesh(new RoundedBoxGeometry(.3, 1.3, .12, 2, .04), col('#2a2c30', '#0a0a0c', null, .6)); bar.position.set(.3, 0, 1.61); g.add(bar);
        for (const [y, c2] of [[-.35, '#6a1418'], [.35, '#142a6a']]) { const lz = new THREE.Mesh(new THREE.BoxGeometry(.26, .5, .1), col(c2, '#0a0408', null, .8)); lz.position.set(.3, y, 1.66); g.add(lz); } }
      NC(g); return g; };
    S.police = carMesh('#f2f2ee', '#8a8e96', true);
    S.car = (u = .5, o = {}) => { const x = 42 - 84 * u; S.police.position.set(x, o.y ?? -16.25, 0); S.police.wheels.forEach(w => w.rotation.y = x / .34); };
    S.car(-1);   // parked off-screen until a shot calls S.car(u)
    for (const [x, c1, c2] of [[-14, '#7a2a2a', '#2a0a0a'], [-8.5, '#3a4a5a', '#101820'], [17, '#c8b890', '#5a4a30'], [24, '#2a4a3a', '#0a1a12']]) { const pc = carMesh(c1, c2, false); pc.position.set(x, -20.6, 0); pc.rotation.z = PI; pc.userData.noCollide = false; pc.traverse(o => { o.userData.noCollide = false; }); }
    // ---------------------------------------------------------------- facades across the street (the PHARMACY with no line)
    const facade = (seed, st, kind) => texCanvas(512, 128 * st, (c, w, h) => { const rr = rng(seed);
      c.fillStyle = kind === 0 ? '#c8a27a' : kind === 1 ? '#9a5a44' : '#d8c8a8'; c.fillRect(0, 0, w, h);
      if (kind === 1) { c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < h; y += 8) { c.fillRect(0, y, w, 1); for (let x = (y / 8) % 2 * 12; x < w; x += 24) c.fillRect(x, y, 1, 8); } }
      SK.noise(c, w, h, 4000, .07, rr); const fl = h / st;
      for (let f = 1; f < st; f++) { const y0 = h - (f + 1) * fl; c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, y0 + fl - 6, w, 5);
        for (let k = 0; k < 4; k++) { const x = 30 + k * 122, y = y0 + fl * .18, ww = 72, hh = fl * .6;
          c.fillStyle = '#efe6d2'; c.fillRect(x - 7, y - 7, ww + 14, hh + 14); c.fillStyle = ['#5a6a7a', '#6a7a88', '#4a5868'][k % 3]; c.fillRect(x, y, ww, hh);
          c.fillStyle = 'rgba(255,236,200,.35)'; c.beginPath(); c.moveTo(x, y + hh); c.lineTo(x + ww * .5, y); c.lineTo(x + ww * .75, y); c.lineTo(x + ww * .25, y + hh); c.fill();
          c.fillStyle = rr() < .5 ? '#f0e8d8' : '#c86a4a'; c.fillRect(x + ww * .7, y, ww * .3, hh * (.5 + rr() * .4)); c.fillStyle = '#efe6d2'; c.fillRect(x - 2, y + hh / 2 - 2, ww + 4, 4);
          if (rr() < .45) { c.fillStyle = '#5a3a24'; c.fillRect(x - 6, y + hh + 6, ww + 12, 10); for (let q = 0; q < 7; q++) { c.fillStyle = ['#e03a3a', '#f0a020', '#f4d040', '#3a8a3a'][q % 4]; c.beginPath(); c.arc(x + 4 + q * 11, y + hh + 4, 6, 0, 7); c.fill(); } } } }
      const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(255,200,120,.16)'); g2.addColorStop(1, 'rgba(60,30,10,.12)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const shop = (name, bg, fg, fn) => texCanvas(768, 384, (c, w, h) => { c.fillStyle = '#2a2622'; c.fillRect(0, 0, w, h); c.fillStyle = bg; c.fillRect(0, 0, w, 80); c.fillStyle = fg; c.font = 'bold 56px sans-serif'; c.textAlign = 'center'; c.fillText(name, w / 2, 60);
      c.fillStyle = '#e8d8b8'; c.fillRect(24, 96, w - 48, h - 110); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(40, h - 14); c.lineTo(180, 96); c.lineTo(250, 96); c.lineTo(110, h - 14); c.fill(); c.fillStyle = '#2a2622'; c.fillRect(w / 2 - 70, 96, 8, h - 110); c.fillRect(w / 2 + 62, 96, 8, h - 110); if (fn) fn(c, w, h); });
    const SHOPS = [['BAKERY', '#c89a3a', '#2a1a0a', (c) => { c.fillStyle = '#b8823a'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(70 + i * 40, 250, 16, 10, 0, 0, 7); c.fill(); } }],
      ['CAFE', '#5a3a2a', '#f4e4c4', (c) => { c.fillStyle = '#3a2418'; for (let i = 0; i < 4; i++) c.fillRect(60 + i * 60, 220, 30, 80); }],
      ['PHARMACY', '#2a9a8a', '#ffffff', (c, w, h) => { c.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) c.fillRect(60 + i * 46, 130 + j * 70, 34, 50); c.fillStyle = '#2a9a8a'; c.fillRect(w - 250, 140, 26, 26); c.fillStyle = '#1a1a1a'; c.font = 'bold 26px sans-serif'; c.fillText('OPEN', w - 150, 300); c.font = '20px sans-serif'; c.fillText('8:00 - 20:00', w - 150, 330); }],
      ['BOOKS', '#3a4a7a', '#f0e8d0', (c) => { for (let i = 0; i < 30; i++) { c.fillStyle = ['#8a2a2a', '#2a5a3a', '#c8a040', '#3a3a6a'][i % 4]; c.fillRect(50 + i * 10, 200, 8, 50 + (i * 7) % 20); } }],
      ['FLOWERS', '#6a8a3a', '#ffffff', (c) => { for (let i = 0; i < 20; i++) { c.fillStyle = ['#e03a5a', '#f0a020', '#f4d040', '#c84ac8'][i % 4]; c.beginPath(); c.arc(60 + (i % 10) * 26, 230 + Math.floor(i / 10) * 40, 11, 0, 7); c.fill(); } }]];
    const BLD = [[-28, 13, 5, 0, 1], [-15, 12, 4, 1, 3], [-3, 11, 5, 2, 0], [8, 9, 4, 0, 2], [18, 11, 5, 1, 4], [30, 13, 4, 2, 1], [-40, 11, 4, 1, 4], [42, 11, 5, 0, 3]];
    for (const [x, w, st, kind, si] of BLD) { const h = st * 3.3; B(w, 9, h, mat(facade(1120 + x * 3 & 255, st, kind), '#5a3a2a', { rim: .15 }), [x, -29, h / 2], .01);
      B(w + .4, .5, .4, capM, [x, -24.6, h - .2], .005); const nm = SHOPS[si]; sign(w * .86, 3.3, shop(...nm), V3(x, -24.48, 1.75), V3(0, 1, 0));
      if (si !== 2) { const aw = B(w * .8, 1.2, .06, cel417(['#c8382a', '#2a6a4a', '#d89a2a', '#3a4a8a', '#6a8a3a'][si], '#3a1a10', null, .2), [x, -23.95, 3.55], .004); aw.rotation.x = -.32; }
      if (r() < .7) { B(1.2, 1.2, 1.6, col('#9aa0a4', '#3a3c40', null, .4), [x + w * .25, -30, h + .8], .005); } }
    S.ph = V3(8, -24.5, 0); S.marks.pharmacy = S.ph;
    const cross = texCanvas(128, 128, c => { c.fillStyle = '#20b04a'; c.fillRect(44, 8, 40, 112); c.fillRect(8, 44, 112, 40); });
    const crs = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshBasicMaterial({ map: cross, toneMapped: false })); crs.position.set(12.0, -24.0, 4.0); crs.rotation.set(PI / 2, PI / 2, 0); crs.layers.enable(2); scene.add(crs);
    B(.08, .5, .08, ironM, [12.0, -24.25, 4.0], .003);
    const aFrame = B(.5, .35, .8, col('#2a2622', '#0a0806', null, .3), [10.5, -23.6, .4], .004);
    // ---------------------------------------------------------------- far layers: tree line, towers, sky, sun
    const farTree = (x, y, s, c1, c2) => { const t2 = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), cel417(c1, c2, null, .1)); t2.position.set(x, y, s * .9); t2.scale.z = .9; scene.add(NC(t2)); };
    for (let i = 0; i < 46; i++) { const p = leafCols[i % 5]; farTree(-70 + i * 3.2 + r() * 2, 26 + r() * 10, 2.6 + r() * 1.5, p[0], p[2]); farTree(-70 + i * 3.2 + r() * 2, 40 + r() * 8, 3.5 + r() * 2, p[2], p[1]); }
    for (const sx of [-1, 1]) for (let i = 0; i < 12; i++) { const p = leafCols[(i + 2) % 5]; farTree(sx * (44 + r() * 14), -10 + i * 3.5, 2.6 + r() * 1.5, p[0], p[2]); }
    const skyline = (seed, wpx, hpx, tint) => texCanvas(wpx, hpx, (c, w, h) => { const rr = rng(seed); c.clearRect(0, 0, w, h); let x = 0; while (x < w) { const bw = 40 + rr() * 90, bh = h * (.3 + rr() * .65); c.fillStyle = tint; c.globalAlpha = .55 + rr() * .3; c.fillRect(x, h - bh, bw, bh);
      c.fillStyle = 'rgba(255,230,190,.35)'; for (let yy = h - bh + 8; yy < h - 6; yy += 12) for (let xx = x + 6; xx < x + bw - 6; xx += 10) if (rr() < .4) c.fillRect(xx, yy, 5, 6); x += bw + rr() * 10; } c.globalAlpha = 1; });
    const skyN = new THREE.Mesh(new THREE.PlaneGeometry(420, 70), new THREE.MeshBasicMaterial({ map: skyline(1130, 2048, 340, '#b8a08a'), transparent: true, fog: false, depthWrite: false })); skyN.position.set(0, 140, 32); skyN.rotation.x = PI / 2; scene.add(NC(skyN));
    const skyS = new THREE.Mesh(new THREE.PlaneGeometry(420, 80), new THREE.MeshBasicMaterial({ map: skyline(1131, 2048, 380, '#a8988a'), transparent: true, fog: false, depthWrite: false })); skyS.position.set(0, -130, 38); skyS.rotation.x = -PI / 2; skyS.rotation.y = PI; scene.add(NC(skyS));
    const skyT = texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#6f9ccc'); g2.addColorStop(.32, '#a8c0d4'); g2.addColorStop(.46, '#f4d4a0'); g2.addColorStop(.5, '#f8c88a'); g2.addColorStop(.56, '#d8b890'); g2.addColorStop(1, '#8a7a60'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 24).rotateX(PI / 2), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })); scene.add(NC(sky));
    const sunT = texCanvas(256, 256, (c, w, h) => { const g2 = c.createRadialGradient(128, 128, 10, 128, 128, 128); g2.addColorStop(0, 'rgba(255,252,236,1)'); g2.addColorStop(.18, 'rgba(255,240,200,1)'); g2.addColorStop(.26, 'rgba(255,210,140,.55)'); g2.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    S.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunT, fog: false, depthWrite: false, toneMapped: false })); S.sunDisc.scale.set(90, 90, 1); S.sunDisc.layers.enable(2); scene.add(NC(S.sunDisc));
    // ---------------------------------------------------------------- lights: the low golden sun and a warm sky fill
    S.hemi = new THREE.HemisphereLight(0xffe0b8, 0x6a5434, .45); scene.add(S.hemi);
    S.sun = new THREE.DirectionalLight(0xffc27a, 6.0); S.sun.castShadow = true; S.sun.shadow.mapSize.set(4096, 4096); Object.assign(S.sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 220 }); S.sun.shadow.bias = -.0004; S.sun.shadow.normalBias = .03;
    S.sun.target.position.set(2, -5, 0); scene.add(S.sun, S.sun.target);
    // ---------------------------------------------------------------- falling leaves, ground leaves, dust motes, pigeons
    const leafShape = new THREE.Shape(); leafShape.moveTo(0, -.045); leafShape.quadraticCurveTo(.04, -.01, 0, .045); leafShape.quadraticCurveTo(-.04, -.01, 0, -.045);
    const leafGeo = new THREE.ShapeGeometry(leafShape, 3); const leafM = cel417('#ffffff', '#9a6a4a', null, 0); leafM.side = THREE.DoubleSide;
    const leafColsI = ['#f0b030', '#e8782a', '#d24a22', '#f4c848', '#c8862a', '#b05a20'].map(c => hex(c));
    const NF = 520, fall = new THREE.InstancedMesh(leafGeo, leafM, NF), fd = []; const dmy = new THREE.Object3D();
    for (let i = 0; i < NF; i++) { fd.push({ x: -16 + r() * 34, y: -13 + r() * 21, ph: r() * 100, sp: .45 + r() * .4, sw: .3 + r() * .5, f: .7 + r() * 1.2, s: .8 + r() * .8 }); fall.setColorAt(i, leafColsI[i % 6]); }
    fall.castShadow = false; fall.frustumCulled = false; scene.add(NC(fall));
    const NG = 2600, gnd = new THREE.InstancedMesh(leafGeo, leafM, NG);
    for (let i = 0; i < NG; i++) { let x, y; const k = r(); if (k < .45) { const tr2 = TREES[Math.floor(r() * 17)]; const a = r() * 7, d = Math.pow(r(), .7) * 4; x = tr2[0] + Math.cos(a) * d; y = tr2[1] + Math.sin(a) * d; } else if (k < .75) { x = -30 + r() * 60; y = (r() < .5 ? 1 : -1) * (1.1 + r() * .7); } else { x = -30 + r() * 60; y = -11.5 + r() * 18; }
      if (x > -8 && x < -2 && Math.abs(y) < 1.1) { x -= 7; }   // keep the hopscotch readable
      dmy.position.set(x, y, .012 + r() * .01); dmy.rotation.set((r() - .5) * .3, (r() - .5) * .3, r() * 7); const s = .9 + r() * .9; dmy.scale.set(s, s, s); dmy.updateMatrix(); gnd.setMatrixAt(i, dmy.matrix); gnd.setColorAt(i, leafColsI[(i * 7) % 6]); }
    gnd.receiveShadow = true; scene.add(NC(gnd));
    const ND = 900, dpos = new Float32Array(ND * 3), dd = []; for (let i = 0; i < ND; i++) dd.push([-14 + r() * 30, -13 + r() * 19, .2 + r() * 4, r() * 7]);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
    const moteT = texCanvas(32, 32, (c, w, h) => { const g2 = c.createRadialGradient(16, 16, 1, 16, 16, 16); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(.4, 'rgba(255,255,255,.5)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    S.dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: moteT, color: 0xffe8b8, size: .022, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); S.dust.frustumCulled = false; S.dust.layers.enable(2); scene.add(NC(S.dust));
    // pigeons
    const pgM = [[col('#8a92a2', '#454c5c', '#6a7282', .3), col('#a8b0be', '#5a6272', null, .3), col('#5a6070', '#22262e', null, .3)],
      [col('#d8d6d0', '#8a8882', null, .3), col('#ece8e0', '#9a968e', null, .3), col('#a8a49c', '#54504a', null, .3)],
      [col('#8a6a54', '#40302a', null, .3), col('#a88a72', '#5a4436', null, .3), col('#5a4436', '#2a1e16', null, .3)]];
    const neckM = col('#5a8a7a', '#2a3a44', '#7a5a8a', .6), beakM = col('#2a2a2a', '#0a0a0a'), footM = col('#d8706a', '#7a2a28'), eyeM = col('#e8701a', '#7a3008');
    S.makePigeon = (seed = 1) => { const rr = rng(1140 + seed), pm = pgM[rr() < .7 ? 0 : rr() < .5 ? 1 : 2], g = new THREE.Group(); scene.add(g); const s = .92 + rr() * .16;
      const body = M(new THREE.SphereGeometry(1, 16, 12).scale(.155, .085, .09), pm[0], .005); body.position.set(0, 0, .12); body.rotation.y = .18; g.add(body);
      const neck = M(new THREE.SphereGeometry(1, 12, 10).scale(.06, .055, .07), neckM, .004); neck.position.set(.1, 0, .17); g.add(neck);
      const head = new THREE.Group(); head.position.set(.12, 0, .2); g.add(head);
      const hd = M(new THREE.SphereGeometry(.042, 12, 10), pm[0], .004); hd.position.set(.03, 0, .03); head.add(hd);
      const bk = M(new THREE.ConeGeometry(.012, .04, 6).rotateZ(-PI / 2), beakM, .002); bk.position.set(.08, 0, .025); head.add(bk);
      for (const sd of [-1, 1]) { const ey = new THREE.Mesh(new THREE.SphereGeometry(.009, 6, 6), eyeM); ey.position.set(.05, sd * .032, .04); head.add(ey); }
      const tail = M(new THREE.BoxGeometry(.14, .07, .015), pm[2], .003); tail.position.set(-.18, 0, .11); tail.rotation.y = -.15; g.add(tail);
      const wing = sd => { const w = new THREE.Group(); w.position.set(.02, sd * .055, .16); g.add(w); const wm = M(new THREE.SphereGeometry(1, 12, 8).scale(.12, .06, .014), pm[1], .004); wm.position.set(-.04, sd * .04, 0); w.add(wm);
        for (const bx of [-.06, -.1]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(.012, .07, .016), pm[2]); bar.position.set(bx, sd * .04, .002); w.add(bar); } return w; };
      const wL = wing(1), wR = wing(-1);
      for (const sd of [-1, 1]) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .06, 5).rotateX(PI / 2), footM); lg.position.set(0, sd * .03, .03); g.add(lg); }
      g.scale.setScalar(s); NC(g); return { g, head, wL, wR }; };
    S.pigeonPose = (p, flap = -1, peck = 0, bob = 0) => { if (flap >= 0) { const a = .25 + 1.05 * (.5 + .5 * Math.sin(flap * 2 * PI)); p.wL.rotation.x = -a; p.wR.rotation.x = a; } else { p.wL.rotation.x = 0; p.wR.rotation.x = 0; }
      p.head.rotation.y = peck * .9; p.head.position.x = .12 + bob * .025 + peck * .03; p.head.position.z = .2 - peck * .07; };
    const NP = 11, flock = []; for (let i = 0; i < NP; i++) { const p = S.makePigeon(i); const a = r() * 7, d = .4 + r() * 1.5; flock.push({ p, ox: Math.cos(a) * d, oy: Math.sin(a) * d * .55, ph: r() * 7, hd: r() * 7, del: r() * .3, dir: r() * 2 - 1, v: .8 + r() * .5 }); }
    S.flock = flock;
    S.pigeons = (t, scatterT = 1e9, o = {}) => { const [cx, cy] = o.at || [-1.8, -.4], [fx, fy] = o.from || [cx, cy - 2.5];
      for (const b of flock) { const x0 = cx + b.ox + .25 * Math.sin(t * .35 + b.ph), y0 = cy + b.oy + .2 * Math.sin(t * .27 + b.ph * 1.3), dt = t - scatterT - b.del;
        if (dt <= 0) { const vx = .25 * .35 * Math.cos(t * .35 + b.ph), vy = .2 * .27 * Math.cos(t * .27 + b.ph * 1.3); b.p.g.position.set(x0, y0, 0); b.p.g.rotation.set(0, 0, Math.atan2(vy, vx) + .6 * Math.sin(t * .5 + b.hd));
          const stp = (t * 2.6 + b.ph) % 1, pk = Math.max(0, Math.sin((t * .45 + b.ph) * 2 * PI) - .82) / .18; S.pigeonPose(b.p, -1, pk, Math.sin(stp * 2 * PI)); b.p.g.position.z = 0; continue; }
        const a0 = Math.atan2(y0 - fy, x0 - fx) + b.dir * .5, d = 1.6 * dt + 2.2 * dt * dt, z = 1.4 * dt + 1.3 * dt * dt;
        b.p.g.position.set(x0 + Math.cos(a0) * d, y0 + Math.sin(a0) * d, Math.min(z, 14)); b.p.g.rotation.set(0, -.35 * Math.min(1, dt * 3), a0); S.pigeonPose(b.p, dt * 9 * b.v + b.ph, 0, 0); } };
    S.pigeons(0);
    // ---------------------------------------------------------------- per-frame: sun, sway, leaves, dust
    S.light = (t, o = {}) => { const el = (o.sunEl ?? 14) * PI / 180, az = (o.sunAz ?? 194) * PI / 180, wind = o.wind ?? 0;   // az: degrees from +X toward +Y of the to-sun direction
      const sd = V3(Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)); S.sun.position.copy(S.sun.target.position).addScaledVector(sd, 100); S.sunDisc.position.copy(sd).multiplyScalar(360); S.sunDir = sd;
      S.sun.intensity = 6.0 * (o.sunK ?? 1); S.hemi.intensity = .45 * (o.skyK ?? 1);
      for (const c of S.canopies) { const a = (.012 + .03 * wind) * (Math.sin(t * 1.1 + c.userData.ph) + .45 * Math.sin(t * 2.6 + c.userData.ph2)); c.rotation.set(a, a * .7, 0); }
      const dens = o.leaves ?? 1, gust = wind * 2.2;
      for (let i = 0; i < NF; i++) { const L = fd[i], H = 7.5, u = ((t * L.sp + L.ph) % H + H) % H, z = H - u;
        if (i / NF > dens) { dmy.scale.setScalar(0); } else { const sw = Math.sin(t * L.f + L.ph) * L.sw; dmy.position.set(L.x + sw + (t + L.ph) * gust % 30, L.y + Math.cos(t * L.f * .8 + L.ph) * L.sw * .6, z + .05); dmy.rotation.set(t * L.f * 1.7 + L.ph, Math.sin(t * L.f + L.ph) * 1.2, t * .4 + L.ph); dmy.scale.setScalar(L.s); }
        dmy.updateMatrix(); fall.setMatrixAt(i, dmy.matrix); }
      fall.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < ND; i++) { const d = dd[i]; dpos[i * 3] = d[0] + .25 * Math.sin(t * .23 + d[3]) + wind * ((t * .8 + d[3]) % 6); dpos[i * 3 + 1] = d[1] + .2 * Math.cos(t * .19 + d[3] * 1.7); dpos[i * 3 + 2] = d[2] + .15 * Math.sin(t * .31 + d[3] * 2.3); }
      dg.attributes.position.needsUpdate = true; };
    S.light(0);
    S.cams = { s001: [[-9.6, -2.3, .7], [0, 2.3, .8], 22, [-5.5, -2.4, .85]], bench: [[.3, -1.5, 1.05], [0, 2.3, .8], 32], gate: [[5.2, -3.2, 1.5], [8.2, -12, 2], 20], cross: [[3.2, -12.9, 1.5], [9, -18.5, 1.4], 22],
      sunwalk: [[14, -.4, 1.5], [-8, 0, 1.4], 24], crane: [[-3, -7, 16], [3, -3, 0], 22], picnic: [[-8.5, -3.2, .6], [-4.5, -7, .5], 26] };
    S.fog = new THREE.FogExp2('#efcf9e', .0085); S.bg = hex('#f0d0a0');
    return S;
  });
}
