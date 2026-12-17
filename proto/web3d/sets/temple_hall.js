// sets/temple_hall.js: temple_hall, the long meditation hall of the monk_crush temple (c01 cold open, c07-c12; film/monk_crush/shots/BIBLE.md §4).
// Include sets/tartarus/kit.js first (SK.build collects every mesh and light into one root group), then this file.
// Generic and respectful (BIBLE §8): no real deity, no real scripture. The altar figure is an invented old hermit-sage (beard, cloud brows,
// walking staff, a gourd); every banner, plaque and scroll carries abstract brush strokes only.
//
// Clutter list (written first, from real mountain-temple halls):
//   architecture: dark polished plank floor (long boards along X, nail dots, knots, a worn dull path along both aisles and in front of the altar);
//     thick round lacquered pillars on stone plinths (cracks, lacquer worn at hand height); post-and-beam walls: dark posts, cream plaster panels
//     with water stains, wooden wainscot; on -Y the band of high paper windows (lattice; every other pane slid open: the sun comes through);
//     on +Y a row of closed shoji screens glowing cool blue-grey; at -X the entrance: big sliding doors, a plaque of brush strokes above;
//     tie beams, king posts, rafters and roof boards falling off into deep brown; the CHALK BEAM over Kirito (x -0.3, z 4.0):
//     "4,812" and tally bundles trailing into the dark.
//   floor: rows of straw mats with black cloth binding (Kirito's mat, eight monk mats, spare mats), the CHALK TALLY of 23 by his mat,
//     a stack of floor cushions, a folded robe on a low bench, a water bucket with a ladle, a bamboo broom against a pillar.
//   altar (+X): a low lacquered altar with brass corner fittings, a stepped stone plinth with the small stone sage, candle stands with wax drips,
//     a bowl of round fruit, offering cups, a central bronze censer with sand and sticks, two long hanging banners (abstract strokes),
//     brass hanging lamps; the INCENSE CLOCK on a low table at (3.6, -0.7): a long stick on a brass tray, nine red threads with brass balls,
//     a brass dish under it.
//   light: the low 9 a.m. sun through the open window panes: long gold shafts (additive fresnel volumes) slanting 25 deg down toward +Y,
//     lattice shadows on the floor, gold pools that the polished floor mirrors; cool blue-grey fill from the +Y shoji; candle glow at the altar;
//     the ember of the incense clock (tiny orange point light).
//   live (deterministic in t): incense smoke from three censers and the clock, dust motes drifting in the shafts, slow incense haze, candle
//     flames flicker, hanging lamps sway a hair, the ember glows and creeps, the clock ball drops, the 23rd chalk stroke draws itself.
//   depth layers (parallax) for the front master camera looking -X: 1 Kirito's mat and the tally, 2 Yuna and the monk rows, 3 pillars and shafts,
//     4 the back wall with the entrance doors, 5 rafters and roof in deep brown; for the side wide: altar, pillars, mats, shafts, back wall.
//
// Plan (Z up, metres): floor z 0; hall x -7.2..5.8, y -4.5..4.5; wall eaves 4.4, ridge 7.2. Kirito sits at (0, 0) facing +X; Yuna kneels at
//   (-1.15, .3); monk rows x -2.6 and -3.8, y -1.8 -.6 .6 1.8. Pillars at y +-3.0, x -6 -3.6 -1.2 1.2 3.6 (the aisles run outside them).
//   Window band on -Y: z 2.2..3.6 between wall posts at x -6 -3.6 -1.2 1.2 3.6 (openings centred -4.8 -2.4 0 2.4 4.8); the sun (from -Y, elevation
//   25 deg, a little from +X so the lattice shadows lean) lights Kirito's head and the tally strip y .0..3.2 on the floor.
// API: const TH = buildTempleHall(); TH.group (all meshes and lights); TH.show(v); TH.env() (background + fog); TH.live(t);
//   TH.incenseClock(t, tDrop) (ember reaches the ninth thread and its balls drop at tDrop; default tDrop = 1e9: never);
//   TH.chalkTally(t0, t1) (the 23rd stroke draws from t0 to t1, chalk dust on the end; default drawn); TH.anchors; TH.cams (study cameras:
//   [pos, target, lens]); TH.sun (direction toward the sun), TH.lights.
function buildTempleHall() {
  const PI = Math.PI, R = rng(4120), SUNDIR = V3(-.08, -.9, .42).normalize();   // toward the sun: low, from -Y (screen left of the master)
  const S = { tDrop: 1e9, tally: [-2, -1] };
  const api = SK.build('temple_hall', root => {
    const { rep, B } = SK;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const add = (m, ...k) => { for (const o of k) m.add(o); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };   // Material.clone drops the cel shader
    // ---------------------------------------------------------------- painted textures
    const grain = (c, x0, y0, w, h, n, col, r, horiz = true) => { for (let i = 0; i < n; i++) { c.strokeStyle = col(r()); c.lineWidth = .6 + r() * 1.6; c.beginPath();
      if (horiz) { const y = y0 + r() * h; c.moveTo(x0, y); c.bezierCurveTo(x0 + w * .33, y + (r() - .5) * 6, x0 + w * .66, y + (r() - .5) * 6, x0 + w, y + (r() - .5) * 4); }
      else { const x = x0 + r() * w; c.moveTo(x, y0); c.bezierCurveTo(x + (r() - .5) * 6, y0 + h * .33, x + (r() - .5) * 6, y0 + h * .66, x + (r() - .5) * 4, y0 + h); } c.stroke(); } };
    // floor boards: one tile = 2 m (X) x 2 m (Y), 512 px/m; boards 20 cm wide along X with staggered butt joints, knots, nail dots, a polish sheen
    const floorT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(4121), bw = h / 10; c.fillStyle = '#5a3620'; c.fillRect(0, 0, w, h);
      for (let b = 0; b < 10; b++) { const v = (r() - .5) * 26, y = b * bw; c.fillStyle = `rgb(${92 + v},${56 + v * .7},${33 + v * .4})`; c.fillRect(0, y, w, bw);
        grain(c, 0, y, w, bw, 34, u => `rgba(${u < .5 ? '30,14,6' : '140,92,56'},${.12 + u * .2})`, r);
        for (let k = 0; k < 2; k++) { const kx = r() * w, ky = y + bw * (.25 + r() * .5); c.strokeStyle = 'rgba(30,14,6,.45)'; c.lineWidth = 1.4; for (let q = 1; q < 5; q++) { c.beginPath(); c.ellipse(kx, ky, q * 5 + 3, q * 1.6 + 1, 0, 0, 7); c.stroke(); } c.fillStyle = 'rgba(25,10,4,.7)'; c.beginPath(); c.ellipse(kx, ky, 4, 2, 0, 0, 7); c.fill(); }
        const jx = (b * 389 + 120) % w; c.fillStyle = 'rgba(16,8,3,.9)'; c.fillRect(jx, y, 3, bw); c.fillStyle = 'rgba(16,8,3,.85)'; c.fillRect(0, y, w, 3);
        for (const nx of [jx - 14, jx + 17]) for (const ny of [y + bw * .25, y + bw * .75]) { c.fillStyle = 'rgba(20,12,8,.9)'; c.beginPath(); c.arc(nx, ny, 2.4, 0, 7); c.fill(); } }
      SK.noise(c, w, h, 9000, .05, r); });
    floorT.anisotropy = 8;
    // floor wear: dull pale scuffs along the aisles (y +-3.6), in front of the altar and around the mats (whole floor in one sheet, 13 x 9 m)
    const wearT = texCanvas(1300, 900, (c, w, h) => { const r = rng(4122), X = x => (x + 7.2) * 100, Y = y => (4.5 - y) * 100;
      const scuff = (x, y, rx, ry, a) => { const gg = c.createRadialGradient(X(x), Y(y), 1, X(x), Y(y), rx * 100); gg.addColorStop(0, `rgba(150,118,88,${a})`); gg.addColorStop(1, 'rgba(150,118,88,0)'); c.save(); c.translate(X(x), Y(y)); c.scale(1, ry / rx); c.translate(-X(x), -Y(y)); c.fillStyle = gg; c.fillRect(0, 0, w, h); c.restore(); };
      for (const ya of [-3.7, 3.7]) for (let x = -7; x < 5.6; x += .35) scuff(x + r() * .2, ya + (r() - .5) * .3, .55, .32, .16 + r() * .08);
      for (let y = -3.5; y < 3.5; y += .35) scuff(3.0 + r() * .3, y, .5, .4, .14);
      for (let x = -6.8; x < -4.6; x += .3) scuff(x, (r() - .5) * 1.4, .5, .5, .12);
      for (let i = 0; i < 400; i++) { c.strokeStyle = `rgba(170,140,110,${.05 + r() * .1})`; c.lineWidth = 1; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 40, y + (r() - .5) * 6); c.stroke(); } });
    // reflection breakup (more mirror on the polished boards, less on the worn aisles)
    const mirrorMask = texCanvas(512, 512, (c, w, h) => { const r = rng(4123); c.fillStyle = '#9a9a9a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) { c.fillStyle = r() > .5 ? 'rgba(255,255,255,.18)' : 'rgba(40,40,40,.14)'; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 80, 2 + r() * 5, 0, 0, 7); c.fill(); } });
    // straw mat: tight rush weave along the long side, stitch rows, black cloth binding on the long edges
    const matT = texCanvas(512, 512, (c, w, h) => { const r = rng(4124); c.fillStyle = '#b39a5c'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${r() < .5 ? '90,70,30' : '220,200,140'},${.12 + r() * .14})`; c.fillRect(0, y, w, 1.5); }
      for (let x = 30; x < w; x += 34) { c.fillStyle = 'rgba(80,60,25,.35)'; c.fillRect(x, 0, 2, h); }
      for (let i = 0; i < 60; i++) { const gg = c.createRadialGradient(r() * w, r() * h, 2, r() * w, r() * h, 40 + r() * 60); gg.addColorStop(0, 'rgba(90,70,30,.12)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
      for (const y0 of [0, h - 46]) { c.fillStyle = '#1c1916'; c.fillRect(0, y0, w, 46); c.strokeStyle = 'rgba(160,150,130,.35)'; c.lineWidth = 2; for (let x = 6; x < w; x += 18) { c.beginPath(); c.moveTo(x, y0 + 8); c.lineTo(x + 9, y0 + 23); c.lineTo(x, y0 + 38); c.stroke(); } }
      SK.noise(c, w, h, 3000, .06, r); });
    // lacquered pillar wood: vertical grain, hairline cracks, lacquer rubbed pale at hand height (u wraps around, v = height 0..4 m)
    const pillarT = texCanvas(512, 1024, (c, w, h) => { const r = rng(4125); c.fillStyle = '#5c2c1a'; c.fillRect(0, 0, w, h);
      grain(c, 0, 0, w, h, 90, u => `rgba(${u < .6 ? '25,8,3' : '150,80,50'},${.12 + u * .18})`, r, false);
      const gg = c.createLinearGradient(0, h * .52, 0, h * .78); gg.addColorStop(0, 'rgba(160,100,60,0)'); gg.addColorStop(.5, 'rgba(160,100,60,.28)'); gg.addColorStop(1, 'rgba(160,100,60,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 7; k++) { c.strokeStyle = 'rgba(12,4,2,.8)'; c.lineWidth = 1.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 9; i++) { x += (r() - .5) * 5; y += 12 + r() * 20; c.lineTo(x, y); } c.stroke(); }
      SK.noise(c, w, h, 5000, .05, r); });
    const plasterT = texCanvas(512, 512, (c, w, h) => { const r = rng(4126); c.fillStyle = '#d2c3a2'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 9000, .06, r);
      for (let k = 0; k < 5; k++) { const x = r() * w, gg = c.createLinearGradient(x, 0, x, h); gg.addColorStop(0, 'rgba(110,80,40,.0)'); gg.addColorStop(.4 + r() * .3, 'rgba(110,80,40,.16)'); gg.addColorStop(1, 'rgba(110,80,40,.0)'); c.fillStyle = gg; c.fillRect(x - 20 - r() * 30, 0, 40 + r() * 50, h); }
      for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(60,40,20,.25)'; c.lineWidth = 1; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 7; i++) { x += (r() - .5) * 30; y += r() * 18; c.lineTo(x, y); } c.stroke(); }
      const gg = c.createLinearGradient(0, h * .75, 0, h); gg.addColorStop(0, 'rgba(60,40,20,0)'); gg.addColorStop(1, 'rgba(60,40,20,.3)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    const darkWoodT = SK.T.wood('#4a2a18', 4127, 3);
    const paperT = (warm, seed) => texCanvas(256, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = warm ? '#fff1d2' : '#dde4ea'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(${warm ? '170,140,90' : '120,135,150'},${.08 + r() * .12})`; c.lineWidth = .7; c.beginPath(); const x = r() * w, y = r() * h, a = r() * 7, l = 6 + r() * 22; c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + (r() - .5) * 6, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
      const gg = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * .7); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(1, warm ? 'rgba(170,120,60,.18)' : 'rgba(80,95,115,.16)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    const stoneT = texCanvas(256, 256, (c, w, h) => { const r = rng(4128); c.fillStyle = '#8f897c'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 7000, .12, r);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < .5 ? '90,105,60' : '60,55,45'},${.1 + r() * .18})`; c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 9, 0, 7); c.fill(); } });
    const brassT = texCanvas(256, 256, (c, w, h) => { const r = rng(4129); const bg = c.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#e0b45a'); bg.addColorStop(.35, '#a8762c'); bg.addColorStop(.55, '#f0cc78'); bg.addColorStop(1, '#8a5e22'); c.fillStyle = bg; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${r() < .6 ? '70,110,90' : '250,220,150'},${.08 + r() * .14})`; c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 10, 0, 7); c.fill(); } SK.noise(c, w, h, 2000, .07, r); });
    // banner / plaque of abstract brush strokes (NO real script: random strokes, dots and hooks)
    const strokesT = (wpx, hpx, bg, ink, seed, cols = 1) => texCanvas(wpx, hpx, (c, w, h) => { const r = rng(seed); c.fillStyle = bg; c.fillRect(0, 0, w, h); SK.noise(c, w, h, w * h / 30, .06, r);
      c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round'; const cw = w / cols, sw = (x0, y0, x1, y1, w0, bend) => { const n = 24; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, pt = u => [lerp(x0, x1, u) + Math.sin(u * PI) * bend, lerp(y0, y1, u)], [ax, ay] = pt(u0), [bx, by] = pt(u1);
          c.lineWidth = w0 * (.25 + .75 * Math.sin(Math.min(1, u0 * 1.3) * PI * .9)) * (u0 > .8 && r() < .3 ? .5 : 1); c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); } };
      for (let k = 0; k < cols; k++) { const x0 = cw * (k + .5), s0 = Math.min(cw, h);
        sw(x0 - cw * .05, h * .06, x0 + cw * .08, h * (.45 + r() * .3), s0 * .14, cw * (r() - .5) * .5);   // one long falling swash
        if (r() < .7) sw(x0 + cw * .18, h * (.5 + r() * .1), x0 - cw * .1, h * .92, s0 * .09, cw * (r() - .5) * .4);
        if (r() < .6) { c.lineWidth = s0 * .05; c.beginPath(); c.arc(x0 + (r() - .5) * cw * .2, h * (.3 + r() * .4), cw * .22, r() * 2, r() * 2 + PI * 1.75); c.stroke(); }   // an open circle
        for (let q = 0; q < 3; q++) { c.beginPath(); c.arc(x0 + (r() - .5) * cw * .6, h * (.1 + r() * .8), s0 * (.02 + r() * .03), 0, 7); c.fill(); } } });
    // ---------------------------------------------------------------- materials (cel: base where the sun or a lamp hits, shade elsewhere)
    const C = SK.col, Mt = SK.mat;
    const wood = Mt(rep(darkWoodT, 1, 1), '#3a2a28', { mid: '#6a5048' }), beamWood = Mt(rep(darkWoodT, 3, 1), '#2e2020', { mid: '#584038' });
    const rafterM = C('#5a3420', '#21120a', '#3a2214'), roofM = C('#43281a', '#1a0e07', '#2c1a10');
    const plaster = Mt(plasterT, '#6a6058', { mid: '#9a8c7a' }), stone = Mt(stoneT, '#4a4a50', { mid: '#6e6c6c' }), brass = Mt(brassT, '#5a4a38', { mid: '#8a6a40', rim: .3 });
    const lacquer = C('#5a1c14', '#1e0a08', '#3a120e', .2), black = C('#26201c', '#0c0a09', '#181412');
    const pillarM = Mt(pillarT, '#3e2c2a', { mid: '#644644' }), matM = Mt(matT, '#5a5048', { mid: '#8a7a60' });
    const cloth = C('#5d6470', '#22262e', '#3c424c'), clothWarm = C('#8a6a48', '#2e2418', '#5a4430');
    const paperWarm = new THREE.MeshBasicMaterial({ map: paperT(true, 4130), color: hex('#ffe9c0') }), paperCool = new THREE.MeshBasicMaterial({ map: paperT(false, 4131), color: hex('#aeb9c6') });
    // ---------------------------------------------------------------- floor: mirror + toon boards + wear
    const FX0 = -7.2, FX1 = 5.8, FY = 4.5, FW = FX1 - FX0, FH = 2 * FY;
    const mirror = new Reflector(new THREE.PlaneGeometry(FW, FH), { textureWidth: 960, textureHeight: 540, color: 0x8a7a6a, clipBias: .003 });
    mirror.position.set((FX0 + FX1) / 2, 0, -.001); mirror.userData.mirror = true; scene.add(mirror);
    const floorM = Mt(rep(floorT, FW / 2, FH / 2), '#5a5058', { mid: '#8a7a72' }); floorM.transparent = true; floorM.opacity = .74; floorM.depthWrite = false;
    floorM.alphaMap = rep(mirrorMask, 3, 2);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), floorM); floor.position.set((FX0 + FX1) / 2, 0, .001); floor.receiveShadow = true; floor.renderOrder = -2; scene.add(floor);
    const wearM = Mt(wearT, '#5a5058', { mid: '#8a7a72' }); wearM.transparent = true; wearM.depthWrite = false;
    const wear = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), wearM); wear.position.set((FX0 + FX1) / 2, 0, .002); wear.receiveShadow = true; wear.renderOrder = -1; scene.add(wear);
    // ---------------------------------------------------------------- walls
    const POSTX = [-7.2, -6, -3.6, -1.2, 1.2, 3.6, 5.8], WZ = 4.4, WIN0 = 2.2, WIN1 = 3.6;
    // slid-open window panes per bay (the rest is warm glowing paper): a wide opening over Kirito and the tally, single panes elsewhere
    const OPEN = { 0: [3], 1: [1, 4], 2: [2], 3: [1, 2, 3, 4], 4: [2], 5: [3] }, isOpen = (i, k) => OPEN[i].includes(k);
    for (const s of [-1, 1]) { const y = s * FY;
      for (const x of POSTX) B(.22, .26, WZ, wood, [x, y, WZ / 2]);
      for (const [z, hh] of [[.12, .24], [.95, .08], [WIN0 - .06, .14], [WIN1 + .06, .14], [WZ - .08, .2]]) B(FW, .2, hh, wood, [(FX0 + FX1) / 2, y - s * .02, z]).userData.noCollide = true;
      for (let i = 0; i < POSTX.length - 1; i++) { const x0 = POSTX[i] + .11, x1 = POSTX[i + 1] - .11, cx = (x0 + x1) / 2, ww = x1 - x0;
        B(ww, .12, .7, wood, [cx, y + s * .03, .6]);   // wainscot
        for (let k = 1; k < 4; k++) B(.03, .03, .66, beamWood, [x0 + ww * k / 4, y - s * .045, .6], .003);
        B(ww, .12, WZ - (WIN1 + .13) - .18, plaster, [cx, y + s * .03, (WIN1 + .13 + WZ - .18) / 2]);
        if (s > 0) {   // +Y: closed shoji screens 1.0..2.15 glowing cool, plaster below the window band elsewhere
          B(ww, .12, .05, beamWood, [cx, y, .99]);
          const sh = plane(ww, 1.16, paperCool, V3(cx, y - .05, 1.58), V3(0, -1, 0)); sh.userData.noCollide = true;
          for (let k = 1; k < 6; k++) B(.025, .03, 1.16, beamWood, [x0 + ww * k / 6, y - .07, 1.58], .002); for (let k = 1; k < 5; k++) B(ww, .03, .025, beamWood, [cx, y - .07, 1.0 + k * .232], .002);
          const hi = plane(ww, WIN1 - WIN0 - .02, paperCool, V3(cx, y - .05, (WIN0 + WIN1) / 2), V3(0, -1, 0)); hi.userData.noCollide = true;
          for (let k = 0; k <= 6; k++) B(.035, .06, WIN1 - WIN0, beamWood, [x0 + ww * k / 6, y - .07, (WIN0 + WIN1) / 2], .003);
          for (const z of [WIN0 + (WIN1 - WIN0) / 3, WIN0 + 2 * (WIN1 - WIN0) / 3]) B(ww, .05, .03, beamWood, [cx, y - .08, z], .003);
        } else {
          B(ww, .12, WIN0 - 1.0 - .07, plaster, [cx, y - .03, (1.0 + WIN0 - .07) / 2]);
          // window band: 6 panes, the even ones slid open (sun shafts), the odd ones paper glowing warm; lattice bars cast shadows
          const n = 6, pw = ww / n;
          for (let k = 0; k < n; k++) { const px = x0 + pw * (k + .5), open = isOpen(i, k);
            if (!open) { const p = plane(pw - .02, WIN1 - WIN0 - .02, paperWarm, V3(px, y + .02, (WIN0 + WIN1) / 2), V3(0, 1, 0)); p.userData.noCollide = true; }
            B(.035, .06, WIN1 - WIN0, beamWood, [x0 + pw * k, y + .03, (WIN0 + WIN1) / 2], .003); }
          for (const z of [WIN0 + (WIN1 - WIN0) / 3, WIN0 + 2 * (WIN1 - WIN0) / 3]) B(ww, .05, .03, beamWood, [cx, y + .04, z], .003);
          S.windows = S.windows || []; S.windows.push(V3(cx, y, (WIN0 + WIN1) / 2));
        } } }
    // -X: entrance wall with two big sliding doors (paper lattice glowing cool daylight), a stroke plaque above
    for (const sx of [FX0, FX1]) { const front = sx === FX0;
      for (const y of [-4.5, -2.6, -.9, .9, 2.6, 4.5]) B(.26, .22, WZ, wood, [sx, y, WZ / 2]);
      B(.2, FH, .24, wood, [sx + (front ? .02 : -.02), 0, .12]); B(.2, FH, .16, wood, [sx, 0, 2.5]); B(.2, FH, .2, wood, [sx, 0, WZ - .1]);
      B(.1, FH, WZ - 2.58 - .2, plaster, [sx + (front ? -.03 : .03), 0, (2.58 + WZ - .2) / 2]);
      if (front) {
        for (const [y0, y1] of [[-4.39, -2.71], [-2.49, -1.01], [1.01, 2.49], [2.71, 4.39]]) B(.1, y1 - y0, 2.18, wood, [sx - .02, (y0 + y1) / 2, 1.33]);
        for (const [y0, y1] of [[-.8, 0], [0, .8]]) { const cy = (y0 + y1) / 2; const d = plane(y1 - y0 - .04, 2.1, paperCool, V3(sx + .06, cy, 1.3), V3(1, 0, 0)); d.userData.noCollide = true;
          B(.05, y1 - y0, .06, beamWood, [sx + .08, cy, .27], .003); B(.05, y1 - y0, .06, beamWood, [sx + .08, cy, 2.34], .003);
          for (let k = 0; k <= 4; k++) B(.04, .035, 2.1, beamWood, [sx + .09, y0 + (y1 - y0) * k / 4, 1.3], .002);
          for (let k = 1; k < 8; k++) B(.04, y1 - y0, .03, beamWood, [sx + .09, cy, .27 + k * .259], .002); }
        const pl = SK.sign(1.9, .52, strokesT(760, 208, '#2a1a10', '#e8d6a8', 4132, 4), V3(sx + .14, 0, 3.1), V3(1, 0, 0)); B(.06, 2.02, .62, black, [sx + .1, 0, 3.1], .004);
        pl.userData.noCollide = true;
      } else {
        B(.1, FH, 2.3, wood, [sx - .03, 0, 1.25]);   // altar wall: dark wood boards
        for (let k = -8; k <= 8; k++) B(.02, .025, 2.3, beamWood, [sx - .09, k * .5, 1.25], .002);
      } }
    // ---------------------------------------------------------------- pillars, beams, rafters, roof
    const pillarGeo = new THREE.CylinderGeometry(.22, .235, 4.0, 28, 1).rotateX(PI / 2);
    for (const x of [-6, -3.6, -1.2, 1.2, 3.6]) for (const s of [-1, 1]) { const p = M(pillarGeo, pillarM, .008); p.position.set(x, s * 3.0, 2.0);
      const base = M(new THREE.CylinderGeometry(.33, .36, .16, 24).rotateX(PI / 2), stone, .006); base.position.set(x, s * 3.0, .08);
      B(.5, .5, .1, beamWood, [x, s * 3.0, 4.05]); }
    // long beams along X on the pillar heads and under the eaves
    for (const y of [-3.0, 3.0]) B(FW, .26, .34, beamWood, [(FX0 + FX1) / 2, y, 4.25]).userData.noCollide = true;
    // tie beams across Y (one per pillar pair) and the CHALK BEAM at x -0.3
    const TIEX = [-6, -3.6, -1.2, 1.2, 3.6, -.3];
    for (const x of TIEX) { const chalk = x === -.3, bh = chalk ? .56 : .36, bz = chalk ? 4.0 : 4.25;
      const b = B(.28, FH, bh, beamWood, [x, 0, bz], .01); b.userData.noCollide = true; if (chalk) S.chalkBeam = b;
      if (!chalk) { B(.16, .16, 2.4, beamWood, [x, 0, 4.25 + 1.2]); for (const s of [-1, 1]) { const st = B(.14, 2.6, .14, beamWood, [x, s * 1.6, 5.2], .006); st.rotation.x = s * .62; st.userData.noCollide = true; } } }
    // roof: two pitched slabs that cast the shadows (the sun comes in through the windows only), rafters under them, purlins along X
    const pitch = Math.atan2(7.2 - WZ, FY + .6), slabL = Math.hypot(FY + .6, 7.2 - WZ) + .2;
    for (const s of [-1, 1]) { const sl = B(FW + 1.2, slabL, .14, roofM, [(FX0 + FX1) / 2, s * (FY + .6) / 2, (WZ + 7.2) / 2 + .1], 0); sl.rotation.x = -s * pitch; sl.userData.noCollide = true;
      for (let x = FX0; x <= FX1 + .01; x += .6) { const rf = B(.09, slabL, .12, rafterM, [x, s * (FY + .6) / 2, (WZ + 7.2) / 2 - .03], .004); rf.rotation.x = -s * pitch; rf.userData.noCollide = true; rf.castShadow = false; }
      for (const u of [.2, .45, .7]) { const py = s * (FY + .6) * (1 - u), pz = WZ + (7.2 - WZ) * u - .12; B(FW, .16, .16, beamWood, [(FX0 + FX1) / 2, py, pz]).userData.noCollide = true; } }
    B(FW, .22, .3, beamWood, [(FX0 + FX1) / 2, 0, 7.1]).userData.noCollide = true;
    // gable ends: dark boards above the end walls
    for (const sx of [FX0, FX1]) { const sh = new THREE.Shape([new THREE.Vector2(-FY - .6, 0), new THREE.Vector2(FY + .6, 0), new THREE.Vector2(0, 7.2 - WZ + .1)]);
      const ge = new THREE.Mesh(new THREE.ShapeGeometry(sh), roofM); ge.rotation.set(PI / 2, sx < 0 ? PI / 2 : -PI / 2, 0); ge.position.set(sx, 0, WZ - .02); ge.castShadow = true; ge.userData.noCollide = true; ge.material = dbl(roofM); scene.add(ge); }
    // ---------------------------------------------------------------- outside the -Y windows: a sun-washed backdrop (bright haze, pine tops)
    const outT = texCanvas(1024, 256, (c, w, h) => { const r = rng(4133), gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#fff3d6'); gg.addColorStop(.6, '#ffe2a8'); gg.addColorStop(1, '#e6c48a'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 2; k++) { c.fillStyle = k ? 'rgba(150,140,110,.55)' : 'rgba(190,180,150,.45)'; for (let x = -20; x < w; x += 22 + r() * 30) { const tH = h * (.35 + r() * .35) + k * 30, tx = x + r() * 10; c.beginPath(); c.moveTo(tx - 16, h); for (let q = 0; q < 6; q++) { const yy = h - tH * q / 6; c.lineTo(tx - 16 * (1 - q / 6) - 6, yy); c.lineTo(tx - 8 * (1 - q / 6), yy - 6); } c.lineTo(tx, h - tH); for (let q = 6; q >= 0; q--) { const yy = h - tH * q / 6; c.lineTo(tx + 8 * (1 - q / 6), yy - 6); c.lineTo(tx + 16 * (1 - q / 6) + 6, yy); } c.closePath(); c.fill(); } } });
    const outM = new THREE.MeshBasicMaterial({ map: outT, fog: false }); const outP = plane(16, 4, outM, V3(-.7, -6.6, 2.9), V3(0, 1, 0)); outP.userData.noCollide = true;
    // ---------------------------------------------------------------- straw mats in rows (Kirito's, Yuna's spot is bare floor, 8 monks, spares)
    const matGeo = new THREE.BoxGeometry(.92, .92, .035);
    const mat = (x, y, rot = 0) => { const m = M(matGeo, matM, .004, false); m.position.set(x, y, .0175); m.rotation.z = rot; return m; };
    S.mats = [];
    S.mats.push(mat(0, 0, PI / 2));
    for (const x of [-2.6, -3.8]) for (const y of [-1.8, -.6, .6, 1.8]) S.mats.push(mat(x, y, PI / 2));
    for (const y of [-1.8, 1.8]) mat(0, y, PI / 2); for (const y of [-1.8, -.6, .6, 1.8]) mat(-5.0, y, PI / 2);
    // floor cushions stacked by the +Y aisle, a folded robe on a low bench, a bucket with a ladle, a broom against a pillar
    for (let k = 0; k < 5; k++) { const cu = B(.56, .56, .09, k % 2 ? cloth : clothWarm, [-5.4 + (R() - .5) * .04, 3.85, .05 + k * .095], .005); cu.rotation.z = (R() - .5) * .12; }
    B(1.6, .36, .06, wood, [-2.2, 4.05, .38]); for (const dx of [-.7, .7]) B(.06, .3, .35, wood, [-2.2 + dx, 4.05, .18]);
    B(.55, .3, .07, cloth, [-2.5, 4.05, .445]); B(.5, .28, .05, cloth, [-2.48, 4.04, .5]);
    { const bk = M(new THREE.CylinderGeometry(.16, .13, .28, 20, 1, true).rotateX(PI / 2), wood, .005); bk.position.set(-1.6, 4.0, .14); bk.material = dbl(wood);
      B(.33, .02, .02, black, [-1.6, 4.0, .27], .002); const ld = M(new THREE.CylinderGeometry(.008, .008, .45, 6).rotateX(PI / 2), wood, .003); ld.position.set(-1.55, 4.0, .33); ld.rotation.y = .7; }
    { const br = M(new THREE.CylinderGeometry(.012, .012, 1.3, 6).rotateX(PI / 2), C('#c8b070', '#5a4a28'), .003); br.position.set(-6.2, -2.72, .68); br.rotation.x = .16;
      const head = M(new THREE.ConeGeometry(.12, .35, 12).rotateX(-PI / 2), C('#a88a4a', '#4a3a1c'), .004); head.position.set(-6.2, -2.62, .12); }
    // ---------------------------------------------------------------- altar (+X): lacquered platform, stone plinth, the sage, candles, censer, offerings
    B(1.5, 3.4, .42, lacquer, [4.85, 0, .21]); B(1.6, 3.5, .05, black, [4.85, 0, .445]);
    for (const [x, y] of [[4.1, -1.7], [4.1, 1.7], [5.6, -1.7], [5.6, 1.7]]) B(.08, .08, .44, brass, [x, y, .22], .003);
    B(.7, .9, .3, stone, [5.15, 0, .62]); B(.56, .74, .22, stone, [5.15, 0, .88]);
    // the sage: an old hermit sitting on a rock, beard, cloud brows, a staff on his shoulder, a gourd at the hip (stone, mossy)
    { const sg = new THREE.Group(); sg.position.set(5.15, 0, .99);   // faces -X (down the hall): features are built on local -X
      const part = (geo, x, y, z, sx = 1, sy = 1, sz = 1, ol = .004) => { const m = M(geo, stone, ol); m.position.set(x, y, z); m.scale.set(sx, sy, sz); sg.add(m); return m; };
      const sph = new THREE.SphereGeometry(1, 20, 14);
      part(sph, 0, 0, .2, .2, .25, .22);  part(sph, -.06, 0, .05, .24, .3, .08);   // robe body, folded legs
      part(sph, -.02, 0, .46, .11, .1, .12); part(sph, -.11, 0, .38, .05, .06, .02);   // head, nose bridge
      const beard = part(new THREE.ConeGeometry(.075, .2, 14).rotateX(PI / 2).rotateX(PI), -.1, 0, .3); beard.rotation.y = .35;
      for (const s of [-1, 1]) { const brw = part(sph, -.1, s * .045, .5, .03, .05, .018); brw.rotation.x = s * .4; part(sph, -.09, s * .2, .2, .07, .06, .12); }
      part(sph, -.16, 0, .18, .07, .14, .05);   // hands folded in the lap
      const st = part(new THREE.CylinderGeometry(.014, .016, .9, 8).rotateX(PI / 2), -.12, -.18, .45); st.rotation.x = -.35;
      part(sph, .02, .2, .12, .05, .04, .07);   // gourd
      scene.add(sg); }
    // candle stands with wax drips and flames
    S.flames = [];
    for (const y of [-1.1, 1.1]) { const x = 4.45; B(.14, .14, .03, brass, [x, y, .485], .003); const st = M(new THREE.CylinderGeometry(.02, .03, .3, 10).rotateX(PI / 2), brass, .003); st.position.set(x, y, .62);
      B(.12, .12, .02, brass, [x, y, .78], .003);
      const cd = M(new THREE.CylinderGeometry(.03, .032, .2, 14).rotateX(PI / 2), C('#f4ead2', '#9a8a70', '#d0c2a4'), .003); cd.position.set(x, y, .89);
      for (let k = 0; k < 5; k++) { const a = R() * 7, d = M(new THREE.SphereGeometry(.009, 6, 6), C('#f4ead2', '#9a8a70'), 0, false); d.position.set(x + Math.cos(a) * .031, y + Math.sin(a) * .031, .93 - R() * .1); d.scale.set(1, 1, 2.2 + R() * 2); }
      const fl = new THREE.Mesh(new THREE.ConeGeometry(.012, .05, 10).rotateX(PI / 2), flatM('#ffd27a', 1.6)); fl.position.set(x, y, 1.02); fl.layers.enable(2); scene.add(fl);
      const fc = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), flatM('#fff6d8', 2)); fc.position.set(x, y, 1.007); fc.layers.enable(2); scene.add(fc);
      const L = new THREE.PointLight(0xffb060, 1.4, 3.2, 1.6); L.position.set(x - .05, y, 1.06); scene.add(L); S.flames.push([fl, L, y * 13]); }
    // central censer on the altar: bronze pot on three legs, sand, three sticks
    const censer = (x, y, z, s = 1) => { const pot = M(new THREE.SphereGeometry(.12 * s, 18, 10, 0, 2 * PI, PI * .35, PI * .65).rotateX(PI / 2), brass, .004); pot.position.set(x, y, z + .14 * s); pot.material = dbl(brass);
      const sand = new THREE.Mesh(new THREE.CircleGeometry(.105 * s, 18), C('#9a9080', '#4a4440')); sand.position.set(x, y, z + .2 * s); scene.add(sand);
      for (let k = 0; k < 3; k++) { const a = k * 2.1; B(.025 * s, .025 * s, .1 * s, brass, [x + Math.cos(a) * .08 * s, y + Math.sin(a) * .08 * s, z + .05 * s], .002); }
      const tops = []; for (let k = 0; k < 3; k++) { const sx = x + (k - 1) * .03 * s, tz = z + .2 * s + .16; const st = M(new THREE.CylinderGeometry(.003, .003, .17, 5).rotateX(PI / 2), C('#7a4a2a', '#3a2010'), 0, false); st.position.set(sx, y, z + .2 * s + .08);
        const em = new THREE.Mesh(new THREE.SphereGeometry(.005, 6, 5), flatM('#ff7a2a', 1.4)); em.position.set(sx, y, tz); em.layers.enable(2); scene.add(em); tops.push(V3(sx, y, tz)); }
      return tops; };
    S.smokeSrc = [];
    S.smokeSrc.push(...censer(4.3, 0, .47, 1).map(p => [p, .9]));
    // two tall floor censers flanking the altar (in the shafts' warm air)
    for (const y of [-2.2, 2.2]) { B(.06, .06, .5, brass, [3.05, y, .25], .003); S.smokeSrc.push([censer(3.05, y, .5, 1.4)[1], 1.2]); }
    // offerings: fruit bowl, cups, a small bell on a cushion
    { const ped = M(new THREE.CylinderGeometry(.035, .05, .06, 14).rotateX(PI / 2), lacquer, .003); ped.position.set(4.35, -.5, .5); const bowl = M(new THREE.SphereGeometry(.09, 16, 8, 0, 2 * PI, PI / 2, PI / 2).rotateX(PI / 2), lacquer, .003); bowl.position.set(4.35, -.5, .6); bowl.scale.z = .45; bowl.material = dbl(lacquer);
      for (let k = 0; k < 5; k++) { const f = M(new THREE.SphereGeometry(.04, 12, 8), C('#e88a2a', '#7a3a10', '#b8601a', .3), .003); f.position.set(4.35 + (k < 4 ? Math.cos(k * 1.57 + .4) * .042 : 0), -.5 + (k < 4 ? Math.sin(k * 1.57 + .4) * .042 : 0), k < 4 ? .6 : .655); f.scale.z = .85; }
      for (const y of [.35, .5, .65]) { const cp = M(new THREE.CylinderGeometry(.025, .018, .04, 12).rotateX(PI / 2), C('#e8e2d4', '#7a7468'), .002); cp.position.set(4.3, y, .49); }
      B(.16, .16, .05, C('#7a2a24', '#2a0c0a'), [4.3, 1.45, .495], .003); const bl = M(new THREE.SphereGeometry(.07, 16, 8, 0, 2 * PI, PI / 2, PI / 2).rotateX(PI / 2), brass, .003); bl.position.set(4.3, 1.45, .59); bl.material = dbl(brass); }
    // hanging banners (abstract strokes) and brass lamps
    for (const y of [-1.35, 1.35]) { const bn = SK.sign(.42, 2.1, strokesT(168, 840, '#efe2c4', '#2a1a12', 4134 + (y > 0 ? 1 : 0)), V3(5.66, y, 2.1), V3(-1, 0, 0)); bn.userData.noCollide = true;
      B(.04, .5, .04, black, [5.64, y, 3.17], .003); B(.04, .48, .03, black, [5.64, y, 1.04], .003); }
    S.lamps = [];
    for (const [x, y] of [[4.6, -.6], [4.6, .6], [2.4, -2.0], [2.4, 2.0], [-2.4, -2.0], [-2.4, 2.0], [-4.8, 0]]) { const lg = new THREE.Group(); lg.position.set(x, y, 4.07);
      const ch = M(new THREE.CylinderGeometry(.006, .006, 1.3, 5).rotateX(PI / 2), black, 0, false); ch.position.z = -.65; lg.add(ch);
      const cap = M(new THREE.ConeGeometry(.12, .08, 12).rotateX(PI / 2), brass, .003); cap.position.z = -1.33; lg.add(cap);
      const body = M(new THREE.CylinderGeometry(.09, .1, .2, 12, 1, true).rotateX(PI / 2), brass, .003); body.position.z = -1.47; body.material = dbl(brass); lg.add(body);
      const gl2 = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .16, 12).rotateX(PI / 2), flatM('#ffc070', .9)); gl2.position.z = -1.47; lg.add(gl2);
      scene.add(lg); S.lamps.push(lg); }
    // ---------------------------------------------------------------- the incense clock on its low table (3.6, -0.7)
    { const cx = 3.6, cy = -.7, tz = .3;
      B(.9, .4, .04, lacquer, [cx, cy, tz - .02]); for (const [dx, dy] of [[-.4, -.16], [-.4, .16], [.4, -.16], [.4, .16]]) B(.04, .04, tz - .04, lacquer, [cx + dx, cy + dy, (tz - .04) / 2], .003);
      const dish = M(new THREE.BoxGeometry(.78, .19, .02), brass, .003); dish.position.set(cx, cy, tz + .01);
      for (const s of [-1, 1]) B(.78, .012, .03, brass, [cx, cy + s * .095, tz + .025], .002); for (const s of [-1, 1]) B(.012, .19, .03, brass, [cx + s * .39, cy, tz + .025], .002);
      for (const s of [-1, 1]) B(.03, .05, .12, brass, [cx + s * .34, cy, tz + .07], .003);
      B(.72, .045, .012, brass, [cx, cy, tz + .136], .002); for (const s of [-1, 1]) B(.72, .006, .02, brass, [cx, cy + s * .022, tz + .145], .001);
      const ZS = tz + .152, X0 = cx - .3, X1 = cx + .32;   // stick top surface, ember end X0
      const stickM = C('#7a4a2e', '#3a2014', '#5a341e');
      const stick = M(new THREE.BoxGeometry(1, .012, .012), stickM, .002); stick.position.set(cx, cy, ZS); S.stick = stick;
      const ash = M(new THREE.CylinderGeometry(.0045, .0055, .045, 8).rotateZ(PI / 2), C('#cfc8be', '#77706a'), .0015); ash.rotation.y = .18; S.ash = ash;
      const ember = new THREE.Mesh(new THREE.SphereGeometry(.0055, 10, 8), flatM('#ff6a1a', 2.2)); ember.layers.enable(2); scene.add(ember); S.ember = ember;
      const emL = new THREE.PointLight(0xff7a30, .35, .7, 1.8); scene.add(emL); S.emberL = emL;
      const threadM = C('#c4302a', '#5a1010'), ballM = brass, TX = [];
      S.threads = [];
      for (let i = 0; i < 9; i++) { const x = X0 + .07 + i * .062; TX.push(x);
        const pts = [V3(0, -.04, -.035), V3(0, -.028, .004), V3(0, -.006, .009), V3(0, .006, .009), V3(0, .028, .004), V3(0, .04, -.035)];
        const th = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .0016, 5), threadM, 0, false); th.position.set(x, cy, ZS);
        const balls = [-1, 1].map(s => { const b = M(new THREE.SphereGeometry(.0105, 12, 8), ballM, .0015); b.position.set(x, cy + s * .04, ZS - .045); return b; });
        S.threads.push({ th, balls, x }); }
      S.clock = { cx, cy, tz, ZS, X0, X1, TX, dishZ: tz + .03 }; }
    // ---------------------------------------------------------------- the CHALK BEAM: "4,812" and tally bundles trailing off into the dark
    // hand-drawn digits (single-stroke chalk glyphs), so no font is needed
    const GLY = { '0': [[[.5, 0], [.15, .12], [.05, .5], [.15, .88], [.5, 1], [.85, .88], [.95, .5], [.85, .12], [.5, 0]]], '1': [[[.25, .2], [.55, 0], [.55, 1]], [[.25, 1], [.85, 1]]],
      '2': [[[.1, .22], [.4, 0], [.8, .08], [.85, .35], [.1, 1], [.92, 1]]], '3': [[[.1, .1], [.5, 0], [.85, .2], [.5, .48], [.9, .7], [.55, 1], [.08, .9]]],
      '4': [[[.7, 1], [.7, 0], [.06, .68], [.95, .68]]], '5': [[[.85, 0], [.2, 0], [.15, .45], [.6, .38], [.9, .65], [.6, 1], [.1, .92]]],
      '6': [[[.8, .05], [.35, .15], [.1, .6], [.35, 1], [.8, .9], [.85, .6], [.45, .5], [.12, .68]]], '7': [[[.08, 0], [.92, 0], [.4, 1]]],
      '8': [[[.5, .48], [.15, .25], [.5, 0], [.85, .25], [.5, .48], [.12, .74], [.5, 1], [.88, .74], [.5, .48]]], '9': [[[.88, .38], [.5, .5], [.15, .35], [.5, 0], [.88, .3], [.8, 1]]],
      ',': [[[.55, .82], [.5, 1.08], [.35, 1.2]]] };
    const chalkLine = (c, pts, lw, r, a = .9) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.floor(L / (lw * .12)));
        for (let k = 0; k <= n; k++) { const u = k / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u); if (r() < .18) continue; c.fillStyle = `rgba(242,240,232,${a * (.35 + r() * .65)})`; c.beginPath(); c.ellipse(x + (r() - .5) * lw * .55, y + (r() - .5) * lw * .55, lw * (.16 + r() * .2), lw * (.1 + r() * .14), r() * 3, 0, 7); c.fill(); } } };
    S.chalkLine = chalkLine;
    const beamT = texCanvas(4096, 256, (c, w, h) => { const r = rng(4140); c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h);
      // y along the beam: canvas x 0 = world y -4.5 ... 4096 = +4.5 (455 px/m); the number sits over Kirito (y 0)
      const txt = '4,812', gh = 196, gw = 120; let x = w / 2 - txt.length * gw * .52;
      for (const ch of txt) { for (const st of GLY[ch]) chalkLine(c, st.map(([u, v]) => [x + u * gw * .8, 22 + v * gh + (r() - .5) * 4]), 17, r, 1); x += ch === ',' ? gw * .5 : gw * 1.02; }
      chalkLine(c, [[w / 2 - 330, 240], [w / 2 + 310, 236]], 8, r, .7);   // underline
      // tally bundles: fresh near the number, older (smudged, fainter) toward the walls
      for (const side of [-1, 1]) { let bx = w / 2 + side * 400; while (bx > 40 && bx < w - 40) { const age = Math.abs(bx - w / 2) / (w / 2), a = .85 - age * .55, sw = 13;
          for (let k = 0; k < 4; k++) chalkLine(c, [[bx + k * sw, 50 + r() * 6], [bx + k * sw + (r() - .5) * 4, 200 - r() * 6]], 7, r, a);
          chalkLine(c, [[bx - 8, 180], [bx + 4 * sw + 4, 68]], 7, r, a); bx += side * (82 + r() * 10); } }
      c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(0,0,0,${r() * .5})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } });
    const beamChalkM = Mt(beamT, '#c4bcb0', { mid: '#ddd6ca' }); beamChalkM.transparent = true; beamChalkM.depthWrite = false;
    { const bc = new THREE.Mesh(new THREE.PlaneGeometry(FH, .56), beamChalkM); bc.position.set(-.3 + .142, 0, 4.0); bc.rotation.set(PI / 2, PI / 2, 0); bc.userData.noCollide = true; scene.add(bc); }
    // ---------------------------------------------------------------- the floor CHALK TALLY of 23 at (-0.55, 0.55)
    // canvas 512 x 256 maps world x (along the strokes, 0.25 m) to canvas y and world y (along the row of bundles, 0.5 m) to canvas x
    const tallyC = document.createElement('canvas'); tallyC.width = 1024; tallyC.height = 512; const tallyG = tallyC.getContext('2d');
    const tallyTex = new THREE.CanvasTexture(tallyC); tallyTex.colorSpace = THREE.SRGBColorSpace; tallyTex.anisotropy = 8;
    const strokeAt = i => { const b = Math.floor(i / 5), k = i % 5, bx = 70 + b * 200; return k < 4 ? [[bx + k * 34, 110], [bx + k * 34 + 6, 410]] : [[bx - 26, 380], [bx + 4 * 34 + 28, 150]]; };
    S.paintTally = u => { const c = tallyG, r = rng(4150); c.clearRect(0, 0, 1024, 512);
      for (let i = 0; i < 23; i++) { const [p0, p1] = strokeAt(i), uu = i < 22 ? 1 : u; if (uu <= 0) continue; const rr = rng(4151 + i * 7);
        const j = (v, s) => v + (rr() - .5) * s; const a = [j(p0[0], 10), j(p0[1], 14)], b = [j(p1[0], 10), j(p1[1], 14)];
        chalkLine(c, [a, [lerp(a[0], b[0], uu), lerp(a[1], b[1], uu)]], 13, rr, .95); }
      tallyTex.needsUpdate = true; S.tallyU = u; };
    const tallyM = Mt(tallyTex, '#9a948c', { mid: '#c8c0b4' }); tallyM.transparent = true; tallyM.depthWrite = false;
    const tally = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), tallyM); tally.position.set(-.55, .55, .0035); tally.rotation.z = PI / 2; tally.receiveShadow = true; tally.renderOrder = 0; scene.add(tally);
    S.paintTally(1);
    // chalk dust puff (sprites) at the end of the 23rd stroke
    const softT = texCanvas(64, 64, (c, w, h) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(.5, 'rgba(255,255,255,.45)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    S.puff = Array.from({ length: 10 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: hex('#f2eee6'), transparent: true, opacity: 0, depthWrite: false })); sp.userData.seed = [R(), R(), R()]; scene.add(sp); return sp; });
    // ---------------------------------------------------------------- incense smoke (sprite ribbons), haze, dust motes in the shafts
    const smokeM = () => new THREE.SpriteMaterial({ map: softT, color: hex('#c9cdd6'), transparent: true, opacity: 0, depthWrite: false });
    S.smoke = [];
    // a smoke source = 2 ribbons (camera-facing triangle strips along the curling path, rebuilt per camera in onBeforeRender, so the
    // mirror pass gets its own facing) + diffuse sprites where the ribbon breaks up; path p(a) for age a is continuous in a and t
    const RN = 70, ribM = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true });
    const addSmoke = (src, scale, n = 46, seed = 1) => { const sp = Array.from({ length: n }, () => { const s = new THREE.Sprite(smokeM()); scene.add(s); return s; }); const sm = { src, scale, sp, seed, ribs: [] };
      for (let q = 0; q < 2; q++) { const geo = new THREE.BufferGeometry(), P = new Float32Array(RN * 2 * 3), Cc = new Float32Array(RN * 2 * 4), I = [];
        for (let i = 0; i < RN - 1; i++) { const a0 = i * 2; I.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2); }
        geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.BufferAttribute(Cc, 4)); geo.setIndex(I);
        const rb = new THREE.Mesh(geo, ribM); rb.frustumCulled = false; rb.renderOrder = 4; rb.userData.noCollide = true; const ph = q * 2.1 + seed;
        rb.onBeforeRender = (rr, sc, camera) => { const t = S.t || 0, life = 3.6 * (q ? .8 : 1), view = V3(), side = V3(), tan = V3(), pts = [];
          for (let i = 0; i < RN; i++) { const a = life * i / (RN - 1); pts.push(S.smokePath(sm, a, t, ph)); }
          for (let i = 0; i < RN; i++) { const p = pts[i], a = life * i / (RN - 1); tan.subVectors(pts[Math.min(i + 1, RN - 1)], pts[Math.max(i - 1, 0)]).normalize(); view.subVectors(camera.position, p).normalize(); side.crossVectors(tan, view).normalize();
            const wd = (.0025 + .022 * a * a / life) * scale * (q ? .7 : 1), u = a / life, al = .42 * Math.min(1, u * 10) * (1 - u) ** 1.4 * (.62 + .38 * Math.sin(a * 6.5 - t * 2.4 + ph)) * (q ? .7 : 1);
            P.set([p.x + side.x * wd, p.y + side.y * wd, p.z + side.z * wd, p.x - side.x * wd, p.y - side.y * wd, p.z - side.z * wd], i * 6);
            Cc.set([.8, .82, .87, al, .8, .82, .87, al], i * 8); }
          geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; };
        scene.add(rb); sm.ribs.push(rb); }
      S.smoke.push(sm); };
    S.smokePath = (sm, a, t, ph) => { const sd = sm.seed + ph, sway = .022 * a + .012 * a * a;
      return V3(sm.src.x + Math.sin(a * 1.9 - t * .9 + sd * 5) * sway + .025 * a * Math.sin(sd * 3), sm.src.y + Math.cos(a * 1.4 - t * .7 + sd * 4) * sway * .8 + .04 * a, sm.src.z + (.17 * a + .02 * a * a) * sm.scale); };
    S.smokeSrc.forEach(([p, sc], i) => addSmoke(p, sc, 14, 7 + i));
    addSmoke(V3(S.clock.X0, S.clock.cy, S.clock.ZS + .01), .7, 10, 99); S.clockSmoke = S.smoke[S.smoke.length - 1];
    S.haze = Array.from({ length: 14 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: hex('#d8c4a0'), transparent: true, opacity: .022, depthWrite: false, fog: false }));
      s.userData.p = V3(lerp(-6.5, 5, R()), lerp(-3.5, 3.5, R()), lerp(1.2, 4.2, R())); s.userData.ph = R() * 7; const k = 1.8 + R() * 2.2; s.scale.set(k, k * .6, 1); scene.add(s); return s; });
    // sun shafts: one elliptic fresnel volume per open pane, from the pane along -SUNDIR down to the floor; motes inside them
    const shaftMat = (op, col) => new THREE.ShaderMaterial({ uniforms: { col: { value: hex(col) }, op: { value: op }, uT: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW; void main(){ vY = uv.y; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mv = viewMatrix * wp; vV = -mv.xyz; vN = normalize(mat3(modelViewMatrix) * normal); gl_Position = projectionMatrix * mv; }',
      fragmentShader: `uniform vec3 col; uniform float op, uT; varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
        float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float haze = .55 + .9 * n3(vW * 1.3 + vec3(uT * .07, uT * .05, -uT * .04)) * n3(vW * .45 - vec3(0., uT * .03, 0.));
          float a = pow(f, 2.2) * smoothstep(.4, 1.8, length(vV)) * smoothstep(0.0, .05, vY) * mix(1.0, .4, vY) * smoothstep(1.0, .8, vY) * haze * op; gl_FragColor = vec4(col * a, 1.0); }` });
    S.shaftMats = [];
    const sunDn = SUNDIR.clone().negate(); S.motes = [];
    for (let i = 0; i < POSTX.length - 1; i++) { const x0 = POSTX[i] + .11, x1 = POSTX[i + 1] - .11, ww = x1 - x0, pw = ww / 6;
      const runs = []; for (const k of OPEN[i]) { const last = runs[runs.length - 1]; if (last && last[1] === k - 1) last[1] = k; else runs.push([k, k]); }
      for (const [k0, k1] of runs) { const rw = pw * (k1 - k0 + 1), c0 = V3(x0 + pw * (k0 + k1 + 1) / 2, -FY + .05, (WIN0 + WIN1) / 2), L = c0.z / -sunDn.z + .4;
        for (const [sc, op, col] of [[1, .055, '#ffc56a'], [.6, .05, '#ffe2a6']]) { const m = shaftMat(op, col); S.shaftMats.push(m);
          const geo = new THREE.CylinderGeometry(1, 1, L, 32, 1, true); geo.translate(0, -L / 2, 0); geo.attributes.uv.array.forEach((v, j, A) => { if (j % 2) A[j] = 1 - v; });
          const sh = new THREE.Mesh(geo, m); sh.scale.set(rw * .5 * sc, 1, (WIN1 - WIN0) * .5 * sc * .92); sh.quaternion.setFromUnitVectors(V3(0, -1, 0), sunDn); sh.position.copy(c0); sh.renderOrder = 5; sh.userData.noCollide = true; scene.add(sh); }
        for (let q = 0; q < 40 * (k1 - k0 + 1); q++) { const u = R(), off = V3((R() - .5) * rw * .85, 0, (R() - .5) * (WIN1 - WIN0) * .8); S.motes.push({ base: c0.clone().add(off).addScaledVector(sunDn, u * L * .95), ph: R() * 7, sp: .02 + R() * .04 }); } } }
    const moteGeo = new THREE.BufferGeometry(); moteGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(S.motes.length * 3), 3));
    const moteT = texCanvas(32, 32, (c, w, h) => { const gg = c.createRadialGradient(16, 16, 0, 16, 16, 16); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
    S.moteP = new THREE.Points(moteGeo, new THREE.PointsMaterial({ map: moteT, color: hex('#ffe3a8'), size: .018, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); S.moteP.frustumCulled = false; scene.add(S.moteP);
    // ---------------------------------------------------------------- detail pass (lead note 2026-12-17: Tartarus-level clutter, no bare primitives)
    const strawT = texCanvas(256, 256, (c, w, h) => { const r = rng(4160); c.fillStyle = '#c8b27a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { c.fillStyle = `rgba(${r() < .5 ? '110,85,40' : '235,215,160'},${.25 + r() * .2})`; c.fillRect(0, y, w, 2); } for (let x = 0; x < w; x += 24) { c.fillStyle = 'rgba(90,70,30,.4)'; c.fillRect(x, 0, 3, h); } SK.noise(c, w, h, 2000, .08, r); });
    const strawM = Mt(strawT, '#6a5a3a', { mid: '#9a845a' }), cordM = C('#2a2420', '#0c0a08'), ivory = C('#efe6d0', '#8a8270', '#c4baa4');
    // straw sandals: oval sole + thong strap
    const sandal = (x, y, rot, k = 1) => { const g0 = new THREE.Group(); g0.position.set(x, y, 0); g0.rotation.z = rot;
      for (const sd of [-1, 1]) { const so = M(new THREE.CylinderGeometry(.055 * k, .05 * k, .018, 16).rotateX(PI / 2), strawM, .002); so.scale.set(2.1, 1, 1); so.position.set(0, sd * .065 * k, .009); g0.add(so);
        const st = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.06 * k, sd * .065 * k - .03, .02), V3(.07 * k, sd * .065 * k, .045), V3(.06 * k, sd * .065 * k + .03, .02)]), 8, .006, 5), cordM, 0, false); g0.add(st);
        const th = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.07 * k, sd * .065 * k, .045), V3(.1 * k, sd * .065 * k, .02)]), 4, .005, 5), cordM, 0, false); g0.add(th); }
      scene.add(g0); return g0; };
    // the entrance: a worn stone step strip inside the door, a shoe shelf with sandals, pairs left on the floor
    { const st = M(new THREE.BoxGeometry(.5, 2.2, .06), stone, .004); st.position.set(-6.88, 0, .03);
      const sh0 = -1.75, shx = -6.98; B(.32, 1.3, .03, wood, [shx, sh0, .82]); for (const dy of [-.63, .63]) B(.32, .04, .84, wood, [shx, sh0 + dy, .42]); for (const z of [.06, .32, .58]) B(.32, 1.3, .025, wood, [shx, sh0, z]);
      for (let k = 0; k < 9; k++) { const z = [.075, .335, .595][k % 3], yy = sh0 - .45 + Math.floor(k / 3) * .45; if (k === 4) continue; const sd = sandal(shx - .02, yy, PI / 2 + (R() - .5) * .2, .82); sd.position.z = z; }
      for (const [y, rt] of [[.55, -.1], [1.0, .25], [-1.3, .05]]) sandal(-6.55, y, rt + PI, 1); }
    // robes on a peg rail on the entrance wall
    { const rail = B(.06, 1.6, .06, beamWood, [-7.06, 3.4, 1.85], .004); void rail;
      for (const [y, colr] of [[2.95, cloth], [3.55, clothWarm], [3.95, cloth]]) { const shp = new THREE.Shape(); shp.moveTo(-.12, 0); shp.lineTo(.12, 0); shp.lineTo(.36, -.12); shp.lineTo(.3, -.26); shp.lineTo(.17, -.2); shp.lineTo(.2, -1.05); shp.lineTo(-.2, -1.05); shp.lineTo(-.17, -.2); shp.lineTo(-.3, -.26); shp.lineTo(-.36, -.12); shp.closePath();
        const rb = M(new THREE.ExtrudeGeometry(shp, { depth: .05, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 2 }), colr, .004); rb.rotation.set(PI / 2, PI / 2, 0); rb.position.set(-7.03, y, 1.86); B(.03, .03, .1, beamWood, [-7.0, y, 1.88], .002); } }
    // round paper lanterns (ribbed, abstract stroke) hanging from the tie beams
    const lanternT = texCanvas(256, 256, (c, w, h) => { const r = rng(4161); c.fillStyle = '#f0e2c0'; c.fillRect(0, 0, w, h); for (let y = 8; y < h; y += 16) { c.fillStyle = 'rgba(120,80,40,.35)'; c.fillRect(0, y, w, 2); }
      c.strokeStyle = 'rgba(150,30,20,.85)'; c.lineCap = 'round'; c.lineWidth = 12; c.beginPath(); c.moveTo(w * .42, h * .2); c.quadraticCurveTo(w * .62, h * .5, w * .46, h * .82); c.stroke(); c.lineWidth = 6; c.beginPath(); c.arc(w * .58, h * .4, 18, .5, 4.6); c.stroke(); SK.noise(c, w, h, 1500, .05, r); });
    const lanternM = Mt(lanternT, '#8a7a60', { mid: '#c8b490' });
    for (const [x, y] of [[-3.6, -1.2], [-3.6, 1.2], [-1.2, -2.2], [-1.2, 2.2], [1.2, -2.2], [1.2, 2.2]]) { const lg = new THREE.Group(); lg.position.set(x, y, 4.07);
      const cd = M(new THREE.CylinderGeometry(.005, .005, .6, 4).rotateX(PI / 2), black, 0, false); cd.position.z = -.3; lg.add(cd);
      const body = M(new THREE.SphereGeometry(.2, 20, 14), lanternM, .004); body.scale.set(1, 1, 1.25); body.position.z = -.88; lg.add(body);
      for (const dz of [-.62, -1.14]) { const rim = M(new THREE.CylinderGeometry(.08, .08, .045, 14).rotateX(PI / 2), black, .003); rim.position.z = dz; lg.add(rim); }
      const tas = M(new THREE.CylinderGeometry(.012, .02, .16, 6).rotateX(PI / 2), C('#a82a20', '#3a0c08'), .002); tas.position.z = -1.24; lg.add(tas); scene.add(lg); S.lamps.push(lg); }
    // pillar head brackets (stacked blocks and arms under the beams) and brass foot bands
    for (const x of [-6, -3.6, -1.2, 1.2, 3.6]) for (const sd of [-1, 1]) { const y = sd * 3.0;
      B(.4, .4, .14, beamWood, [x, y, 3.93], .004); B(.9, .16, .14, beamWood, [x, y, 3.79], .004); B(.16, .9, .14, beamWood, [x, y, 3.79], .004);
      for (const d of [-.38, .38]) { B(.18, .18, .1, beamWood, [x + d, y, 3.91], .003); B(.18, .18, .1, beamWood, [x, y + d, 3.91], .003); }
      const band = M(new THREE.CylinderGeometry(.245, .245, .08, 28, 1, true).rotateX(PI / 2), brass, .003); band.material = dbl(brass); band.position.set(x, y, .2); }
    // altar dressing: a front cloth runner, rice offerings, flower vases, wax drips, a brass incense box
    const runnerT = texCanvas(512, 256, (c, w, h) => { const r = rng(4162); c.fillStyle = '#7a1a16'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(230,180,80,.85)'; c.lineWidth = 4;
      for (let x = 20; x < w; x += 70) { c.beginPath(); c.arc(x, h * .55, 24, PI, 0); c.arc(x + 35, h * .55, 11, PI, 0, true); c.stroke(); } c.fillStyle = 'rgba(230,180,80,.85)'; c.fillRect(0, 10, w, 6); c.fillRect(0, h - 22, w, 6);
      for (let x = 0; x < w; x += 8) c.fillRect(x, h - 10, 3, 10); SK.noise(c, w, h, 3000, .08, r); });
    { const rn = SK.sign(1.2, .34, runnerT, V3(4.09, 0, .27), V3(-1, 0, 0)); rn.userData.noCollide = true;
      for (const y of [-.25, .25]) { const bw = M(new THREE.SphereGeometry(.05, 14, 8, 0, 2 * PI, PI / 2, PI / 2).rotateX(PI / 2), ivory, .002); bw.material = dbl(ivory); bw.position.set(4.42, y, .5);
        const rice = M(new THREE.SphereGeometry(.042, 12, 8), C('#fbf6ea', '#9a9484'), .002); rice.scale.z = .9; rice.position.set(4.42, y, .51); }
      for (const y of [-1.45, 1.45]) { const vz = M(new THREE.LatheGeometry([[0, 0], [.04, 0], [.05, .05], [.03, .14], [.025, .18], [.035, .22]].map(([a, b]) => new THREE.Vector2(a, b)), 16).rotateX(PI / 2), brass, .002); vz.material = dbl(brass); vz.position.set(4.6, y, .47);
        for (let k = 0; k < 9; k++) { const fl = M(new THREE.IcosahedronGeometry(.032, 1), k % 3 ? C('#f4f0e4', '#8a867a', '#c8c2b0') : C('#f0c84a', '#8a6a1a'), .002); const a = k * 2.4, rr = .02 + (k % 4) * .022; fl.position.set(4.6 + Math.cos(a) * rr, y + Math.sin(a) * rr, .74 + (k % 3) * .05); }
        for (let k = 0; k < 5; k++) { const lf = M(new THREE.ConeGeometry(.018, .12, 5).rotateX(PI / 2), C('#4a7a3a', '#1a3418'), .002); lf.position.set(4.6 + Math.cos(k * 1.3) * .05, y + Math.sin(k * 1.3) * .05, .68); lf.rotation.set(Math.cos(k * 1.3) * .6, Math.sin(k * 1.3) * .6, 0); } }
      for (const y of [-1.1, 1.1]) for (let k = 0; k < 6; k++) { const wx = M(new THREE.CylinderGeometry(.012 + R() * .012, .014 + R() * .012, .004, 10).rotateX(PI / 2), C('#f4ead2', '#9a8a70'), 0, false); wx.position.set(4.45 + (R() - .5) * .14, y + (R() - .5) * .14, .787); }
      B(.18, .1, .07, brass, [4.75, .3, .5], .002); B(.19, .11, .015, C('#3a2418', '#120a06'), [4.75, .3, .54], .002); }
    // a hanging bronze gong in a frame (+Y altar corner) and a barrel drum on a stand (-Y altar corner)
    { const gx = 4.0, gy = 2.65; for (const d of [-.5, .5]) B(.08, .08, 1.3, lacquer, [gx, gy + d, .65], .004); B(.1, 1.16, .1, lacquer, [gx, gy, 1.32], .004); for (const d of [-.5, .5]) B(.3, .1, .06, lacquer, [gx, gy + d, .03], .003);
      const gong = M(new THREE.CylinderGeometry(.3, .3, .025, 32).rotateZ(PI / 2), brass, .004); gong.position.set(gx, gy, .82); const boss = M(new THREE.SphereGeometry(.07, 14, 8), brass, .003); boss.scale.x = .5; boss.position.set(gx - .02, gy, .82);
      for (const d of [-.18, .18]) { const cd = M(new THREE.CylinderGeometry(.005, .005, .36, 4).rotateX(PI / 2), cordM, 0, false); cd.position.set(gx, gy + d, 1.12); cd.rotation.x = d > 0 ? .5 : -.5; }
      const mal = M(new THREE.CylinderGeometry(.012, .012, .5, 6).rotateX(PI / 2), wood, .002); mal.position.set(gx - .25, gy + .45, .25); mal.rotation.y = .5; const mh = M(new THREE.SphereGeometry(.05, 10, 8), clothWarm, .002); mh.position.set(gx - .37, gy + .45, .03); }
    { const dx = 4.0, dy = -2.65, staves = texCanvas(512, 128, (c, w, h) => { const r = rng(4163); c.fillStyle = '#7a3a1e'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 22) { c.fillStyle = `rgba(0,0,0,${.15 + r() * .2})`; c.fillRect(x, 0, 2, h); } c.fillStyle = '#c8a050'; for (const y of [14, h - 18]) for (let x = 6; x < w; x += 12) { c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); } SK.noise(c, w, h, 2000, .07, r); });
      const prof = [[.2, 0], [.25, .1], [.27, .22], [.25, .34], [.2, .44]].map(([a, b]) => new THREE.Vector2(a, b));
      const drum = M(new THREE.LatheGeometry(prof, 24).rotateZ(PI / 2), Mt(staves, '#3a2018', { mid: '#5a3020' }), .004); drum.material = dbl(drum.material); drum.position.set(dx - .22, dy, .62);
      for (const d of [0, .44]) { const hd = M(new THREE.CircleGeometry(.2, 24).rotateY(d ? PI / 2 : -PI / 2), ivory, .003); hd.material = dbl(ivory); hd.position.set(dx - .22 + d, dy, .62); }
      for (const s2 of [-1, 1]) { const lg = B(.06, .06, .75, black, [dx, dy + s2 * .2, .33], .003); lg.rotation.x = s2 * .35; }
      for (const s2 of [-1, 1]) { const st = M(new THREE.CylinderGeometry(.015, .015, .4, 6).rotateX(PI / 2), wood, .002); st.position.set(dx - .55, dy + s2 * .08, .2); st.rotation.y = .3; } }
    // a low lectern with an open folding book of abstract strokes
    { const lx = 3.0, ly = 1.15; B(.4, .5, .05, lacquer, [lx, ly, .3]); for (const d of [-.2, .2]) B(.35, .05, .28, lacquer, [lx, ly + d, .14], .003);
      const bookT = strokesT(256, 192, '#efe4c8', '#1a1410', 4164, 3);
      for (const sd of [-1, 1]) { const pg = new THREE.Mesh(new THREE.PlaneGeometry(.17, .24), Mt(bookT, '#8a8070', { mid: '#c0b49c' })); pg.position.set(lx, ly + sd * .088, .34); pg.rotation.set(0, 0, PI / 2); pg.rotateX(sd * .18); pg.userData.noCollide = true; scene.add(pg); } }
    // wooden name plaques with abstract strokes on the altar wall
    for (const s2 of [-1, 1]) for (let k = 0; k < 6; k++) { const y = s2 * (2.3 + k * .32), pl = SK.sign(.2, .5, strokesT(64, 160, '#c8a878', '#2a1a10', 4170 + k + (s2 > 0 ? 10 : 0), 1), V3(5.64, y, 2.85 + (k % 2) * .04), V3(-1, 0, 0)); pl.userData.noCollide = true; B(.03, .22, .52, beamWood, [5.66, y, 2.85 + (k % 2) * .04], .002); }
    // ---------------------------------------------------------------- lights: sun (shadows through the windows only), cool shoji fill, hemisphere
    const sun = new THREE.DirectionalLight(0xffc77a, 2.9); sun.position.copy(V3(0, 0, 1.5).addScaledVector(SUNDIR, 22)); sun.target.position.set(0, 0, 1.5); scene.add(sun.target);
    sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 4, far: 46 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9fb4d0, .5); fill.position.set(-1, 10, 2.2); scene.add(fill);
    const back = new THREE.DirectionalLight(0xb8c4d8, .22); back.position.set(-10, 0, 3); scene.add(back);
    scene.add(new THREE.HemisphereLight(0x8a90a0, 0x3a2416, .26));
    const altarWarm = new THREE.PointLight(0xffa860, .9, 5, 1.5); altarWarm.position.set(4.2, 0, 1.6); scene.add(altarWarm);
    S.lights = { sun, fill, back, altarWarm };
    return {};
  });
  // ---------------------------------------------------------------- live and API
  const T0 = 0; const T = { group: api.root, anchors: {}, lights: S.lights, sun: SUNDIR.clone() };
  T.anchors = { mat: V3(0, 0, .035), yuna: V3(-1.15, .3, 0), altar: V3(4.85, 0, .47), sage: V3(5.15, 0, 1.3), clock: V3(S.clock.cx, S.clock.cy, S.clock.ZS),
    clockThread9: V3(S.clock.TX[0], S.clock.cy, S.clock.ZS), beamTally: V3(-.158, 0, 4.0), floorTally: V3(-.55, .55, .004), windows: S.windows, door: V3(-7.1, 0, 1.2),
    monks: [-2.6, -3.8].flatMap(x => [-1.8, -.6, .6, 1.8].map(y => V3(x, y, .035))) };
  T.cams = {   // [position, target, lens] study cameras matching c01
    front: [V3(1.6, 0, .95), V3(0, 0, .9), 85], frontWide: [V3(1.9, 0, .98), V3(0, 0, .82), 58],
    side: [V3(2.3, -2.25, 1.3), V3(-2.6, 1.0, .7), 22], tally: [V3(-.2, .28, .75), V3(-.55, .55, 0), 55],
    clock: [V3(2.6, -1.25, .55), V3(3.49, -.79, .66), 40], beam: [V3(1.6, 0, 1.0), V3(-.3, 0, 4.0), 32], altar: [V3(-1.2, -.8, 1.3), V3(4.6, 0, .9), 30] };
  T.show = v => { api.root.visible = v; };
  T.env = () => { scene.background = hex('#2a1a12'); scene.fog = new THREE.FogExp2(hex('#3a2a20'), .045); };
  T.incenseClock = (t, tDrop = S.tDrop) => { S.tDrop = tDrop; const K = S.clock, rate = .004, xe = clamp(K.TX[0] + rate * (t - tDrop), K.X0, K.X1 - .02), len = K.X1 - xe;
    S.stick.scale.x = len; S.stick.position.x = xe + len / 2; S.ash.position.set(xe - .022, K.cy, K.ZS - .002);
    const fl = .8 + .2 * Math.sin(t * 9.1) * Math.sin(t * 3.7); S.ember.position.set(xe, K.cy, K.ZS + .002); S.ember.scale.setScalar(.9 + .2 * fl); S.emberL.position.set(xe, K.cy, K.ZS + .03); S.emberL.intensity = .35 * fl;
    S.clockSmoke.src.set(xe, K.cy, K.ZS + .01);
    S.threads.forEach((T9, i) => { const burnt = i === 0 ? t >= tDrop : xe > T9.x + .004; T9.th.visible = !burnt;
      // the ninth thread (i = 0, nearest the ember) breaks at tDrop: both balls fall .045 m into the dish, two small bounces (restitution .35)
      T9.balls.forEach((b, s) => { const z0 = K.ZS - .045, zd = K.dishZ + .0105, dz = z0 - zd, tf = Math.sqrt(2 * dz / 9.8);
        if (!burnt) { b.position.set(T9.x, K.cy + (s ? .04 : -.04), z0 + .0015 * Math.sin(t * 2 + i)); return; }
        let tau = t - (i === 0 ? tDrop : -99), z = zd, side = s ? 1 : -1;
        if (tau < tf) z = z0 - 4.9 * tau * tau; else { let tt = tau - tf, v = 9.8 * tf * .35; while (v > .05) { const tb = 2 * v / 9.8; if (tt < tb) { z = zd + v * tt - 4.9 * tt * tt; break; } tt -= tb; v *= .35; } }
        b.position.set(T9.x + .012 * clamp(tau / .4, 0, 1) * (s ? 1 : -.6), K.cy + side * (.04 + .006 * clamp(tau / .3, 0, 1)), Math.max(zd, z)); }); }); };
  T.chalkTally = (t0, t1) => { S.tally = [t0, t1]; };
  T.live = t => {
    // the 23rd stroke and its chalk puff
    const [a0, a1] = S.tally, u = a1 > a0 ? clamp((t - a0) / (a1 - a0), 0, 1) : (t >= a1 ? 1 : 0), uq = Math.round(u * 24) / 24;
    if (uq !== S.tallyU) S.paintTally(uq);
    const pa = t - a1; S.puff.forEach(sp => { const [r1, r2, r3] = sp.userData.seed, life = .55 + r3 * .3, q = pa / life; sp.visible = q > 0 && q < 1; if (!sp.visible) return;
      const e = 1 - (1 - q) ** 3; sp.position.set(-.55 + (r1 - .5) * .1 * e + .1, .55 + .07 + (r2 - .5) * .14 * e, .01 + .05 * e * (.5 + r3)); sp.scale.setScalar(.015 + .05 * e); sp.material.opacity = .55 * (1 - q) * Math.min(1, q * 8); });
    // incense smoke ribbons: particles ride a curling path; age phase wraps seamlessly (opacity 0 at both ends)
    S.t = t;
    for (const sm of S.smoke) { const n = sm.sp.length, life = 4;
      sm.sp.forEach((s, i) => { const q = ((t / life + i / n) % 1 + 1) % 1, a = 2.6 + q * life, cyc = Math.floor(t / life + i / n), p = S.smokePath(sm, a, t, i * .7 + cyc * 1.3);
        s.position.copy(p); const k = (.05 + .05 * q) * sm.scale; s.scale.set(k, k * 1.3, 1); s.material.opacity = .13 * Math.min(1, q * 6) * (1 - q) ** 1.5; }); }
    S.haze.forEach(s => { const p = s.userData.p; s.position.set(p.x + .25 * Math.sin(t * .05 + s.userData.ph), p.y + .2 * Math.cos(t * .04 + s.userData.ph), p.z + .1 * Math.sin(t * .07 + s.userData.ph)); });
    const pos = S.moteP.geometry.attributes.position; S.motes.forEach((m, i) => { const a = t * m.sp + m.ph; pos.setXYZ(i, m.base.x + .12 * Math.sin(a * 1.3) + .05 * Math.sin(a * 3.1), m.base.y + .1 * Math.cos(a * .9), m.base.z + .08 * Math.sin(a * 1.7)); }); pos.needsUpdate = true;
    S.shaftMats.forEach(m => { m.uniforms.uT.value = t; });
    S.flames.forEach(([fl, L, ph]) => { const f = .85 + .1 * Math.sin(t * 11 + ph) + .05 * Math.sin(t * 23.7 + ph * 2); fl.scale.set(1, 1, f); fl.rotation.x = .06 * Math.sin(t * 2.3 + ph); L.intensity = 1.4 * f; });
    S.lamps.forEach((lg, i) => { lg.rotation.x = .012 * Math.sin(t * .7 + i); lg.rotation.y = .01 * Math.cos(t * .55 + i * 2); });
    T.incenseClock(t, S.tDrop); };
  T.live(0);
  return T;
}
