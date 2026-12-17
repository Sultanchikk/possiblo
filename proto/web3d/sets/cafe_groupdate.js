// sets/cafe_groupdate.js: cafe_groupdate, the bright corner café of the c03 group date (film/monk_crush/shots/BIBLE.md §4; c03_s010-s015).
// Include sets/tartarus/kit.js and sets/monk_city_kit.js first. Everything is invented: the café "Sugar Lantern", its menu, posters and band.
//
// Clutter list (written first, from real small corner cafés):
//   shell: a street front of big steel-framed windows (three panes, transom band with mirrored gold lettering seen from inside), a glazed door
//     with a push plate, a brass bell on a spring and a kick plate; painted wood stall-riser under the glass; pastel plaster walls (peach above,
//     mint wainscot below, a cream chair rail); a boarded ceiling with two painted beams, a slow ceiling fan; a basket-weave parquet floor with a
//     worn traffic path from the door to the counter.
//   the table of six by the window: a long tabletop (walnut, ring stains, a chip), two cast pedestals; a buttoned teal booth bench along the glass
//     for the three girls; three bentwood chairs for Kirito, Haru and Ben; on the table: five milkshake glasses (strawberry, chocolate, mint,
//     banana, berry) with cream, a cherry and striped straws, a water glass with ice for Kirito (water(v)), a napkin dispenser, a sugar caddy, a bud
//     vase with a daisy, two spare menus, a plate with a cake slice, a girl's phone; the HERO MENU (nine invented items, WATER is item 9,
//     neat pencil tallies beside every line) that can sit on the table or be held (menuAt / menuAtHand).
//   counter side (-X): a panelled counter with a butcher-block top, a glass pastry case lit from inside (cakes, tarts, buns, cookies, price cards),
//     an espresso machine with steam wand, a grinder, stacked cups, a cake stand under a glass dome, a tip jar, a till, syrup bottles and jars on
//     two backbar shelves, a big chalk menu board with invented drinks, the WALL CLOCK (clock(hours): hands spin for the time-lapse).
//   back (+Y): two small round tables with chairs and leftover cups, a shelf of plants and books, a coat rack with an umbrella stand, three
//     invented posters (Strawberry Week, the Velvet Spoons on Tuesdays, a lost cat), a cork board of flyers, a big fiddle-leaf plant in the corner.
//   light: one key, the low late-afternoon sun through the window from -Y (mullion shadows across the floor and table), warm pendant lamps
//     (three over the table, two over the counter) that take over at night; cool sky fill from the window; the pastry case glow.
//   outside (parallax through the glass): the sidewalk with a bike rack, bicycles and a planter, the street with passing cars, the opposite
//     block (painted elevation with shops), a far skyline card, the sky; street lamps that light up at night.
//   live (deterministic in t): steam from the espresso machine and two cups, the ceiling fan, pendants swaying a hair, the clock's second hand,
//     cars passing outside, plants breathing, the pastry-case light shimmer; timeOfDay(u) day -> night for c03_s013.
//   depth layers for the wide master (s010, from the back corner): 1 back chair and table, 2 the table of six and its chairs, 3 the booth and the
//     window frame, 4 the sidewalk props and bikes, 5 the street and cars, 6 the opposite block, 7 skyline and sky.
//
// Plan (Z up, metres): floor z 0, ceiling 3.2; room x -4.6..4.6, y -3.5 (street front) .. 3.6. Door in the front at x -3.0..-2.1 (opens inward).
//   Table of six centre (0.3, -1.62), top z .76, long along X. Booth along y -2.5 (girls at x -.5, .3, 1.1, facing +Y); chairs at y -.72
//   (Ben x -.5, Kirito x .3, Haru x 1.1, facing -Y). Counter x -4.5..-3.5, y -1.4..2.6, front faces +X. Clock on the -X wall at (-4.56, -.55, 2.42).
// API: const CF = buildCafeGroupdate(); CF.root; CF.update(t) (= CF.live); CF.env() (background + fog for the current time of day);
//   CF.timeOfDay(u) (0 = late afternoon, 1 = night; lights, sky, street lamps, cars' lights); CF.clock(hours) (12.0 = noon; 2 full turns = +2);
//   CF.door(a) (0 closed .. 1 open 95 deg inward); CF.water(v) (Kirito's water glass on/off); CF.drinks(levels[5]) (milkshake levels 0..1);
//   CF.menu (group) + CF.menuAt(centre, facing, up?) (the item side faces `facing`) + CF.menuAtHand(handPos, facing, side 'L'|'R')
//   + CF.menuItem(i) (world point of item i, 0..8; i = CF.MENU.water is WATER) + CF.menuOnTable(); CF.anchors; CF.cams ([pos, target, lens, focus]).
function buildCafeGroupdate() {
  const PI = Math.PI, R = rng(3101), C = SK.col, Mt = SK.mat, { rep, B } = SK;
  const S = { u: 0, hours: 16.5, door: 0 };
  const MENU_ITEMS = [['Cloud Milkshake', '5.20'], ['Strawberry Moon Shake', '5.60'], ['Cocoa Volcano', '5.40'], ['Mint Rain Float', '4.90'], ['Honey Toast Tower', '6.80'],
    ['Purple Yam Pudding', '4.60'], ['Cat Paw Waffle', '5.90'], ['Lemon Cloud Cake', '4.40'], ['WATER', 'free']];
  const TALLY = [26, 31, 24, 29, 22, 27, 33, 25, 38];   // pencil marks beside each item: how often he read it
  const api = SK.build('cafe_groupdate', root => {
    const add = (g, ...m) => { for (const o of m) g.add(o); return g; };
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    // ---------------------------------------------------------------- painted textures
    const parquetT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3102), n = 8, s = w / n; c.fillStyle = '#3a2414'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const vert = (i + j) % 2, x0 = i * s, y0 = j * s;
        for (let k = 0; k < 3; k++) { const v = (r() - .5) * 30, col = `rgb(${176 + v},${118 + v * .8},${70 + v * .5})`; c.fillStyle = col;
          const px = vert ? x0 + k * s / 3 + 1 : x0 + 1, py = vert ? y0 + 1 : y0 + k * s / 3 + 1, pw = vert ? s / 3 - 2 : s - 2, ph = vert ? s - 2 : s / 3 - 2; c.fillRect(px, py, pw, ph);
          for (let q = 0; q < 9; q++) { c.strokeStyle = `rgba(${r() < .5 ? '70,40,20' : '220,170,110'},${.12 + r() * .15})`; c.lineWidth = .8 + r(); c.beginPath();
            if (vert) { const x = px + r() * pw; c.moveTo(x, py); c.bezierCurveTo(x + (r() - .5) * 4, py + ph * .4, x + (r() - .5) * 4, py + ph * .7, x + (r() - .5) * 3, py + ph); } else { const y = py + r() * ph; c.moveTo(px, y); c.bezierCurveTo(px + pw * .4, y + (r() - .5) * 4, px + pw * .7, y + (r() - .5) * 4, px + pw, y + (r() - .5) * 3); } c.stroke(); } } }
      SK.noise(c, w, h, 12000, .06, r); MCK.scratches(c, w, h, r, 120, 'rgba(255,230,190,.14)'); });
    const wearT = texCanvas(920, 710, (c, w, h) => { const r = rng(3103), X = x => (x + 4.6) * 100, Y = y => (3.6 - y) * 100;   // whole floor 9.2 x 7.1 m
      const scuff = (x, y, rx, a) => { const g2 = c.createRadialGradient(X(x), Y(y), 1, X(x), Y(y), rx * 100); g2.addColorStop(0, `rgba(235,200,150,${a})`); g2.addColorStop(1, 'rgba(235,200,150,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); };
      for (let k = 0; k < 40; k++) { const u = k / 40; scuff(lerp(-2.55, -3.0, u) + (r() - .5) * .3, lerp(-3.2, 1.0, u), .45, .16); }
      for (let k = 0; k < 30; k++) scuff(-3.2 + (r() - .5) * .3, -1.2 + r() * 3.6, .4, .12);
      for (const x of [-.5, .3, 1.1]) scuff(x, -.6, .45, .2);
      for (let i = 0; i < 300; i++) { c.strokeStyle = `rgba(30,18,10,${.05 + r() * .1})`; c.lineWidth = 1; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 30, y + (r() - .5) * 8); c.stroke(); }
      for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(30,18,10,.12)'; c.beginPath(); c.ellipse(r() * w, r() * h, 4 + r() * 10, 3 + r() * 6, r() * 3, 0, 7); c.fill(); } });
    const plasterT = (base, seed, stain = .12) => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 9000, .05, r);
      for (let k = 0; k < 8; k++) { const x = r() * w, y = r() * h, g2 = c.createRadialGradient(x, y, 4, x, y, 60 + r() * 90); g2.addColorStop(0, `rgba(120,90,60,${stain * (.5 + r() * .5)})`); g2.addColorStop(1, 'rgba(120,90,60,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
      for (let k = 0; k < 5; k++) { c.strokeStyle = 'rgba(80,60,40,.18)'; c.lineWidth = 1; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (r() - .5) * 24; y += r() * 16; c.lineTo(x, y); } c.stroke(); } });
    const peachT = plasterT('#f2c9a8', 3104), mintT = texCanvas(512, 256, (c, w, h) => { const r = rng(3105); c.fillStyle = '#9fd0bf'; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(30,60,50,.35)'; c.fillRect(x, 0, 3, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + 3, 0, 2, h); }   // tongue-and-groove boards
      MCK.grime(c, w, h, r, .8, '40,60,50'); MCK.scratches(c, w, h, r, 50, 'rgba(255,255,255,.25)'); for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(240,240,230,.5)'; c.fillRect(r() * w, h * (.75 + r() * .25), 3 + r() * 8, 2 + r() * 4); } });   // chair-bump chips
    const ceilT = texCanvas(512, 512, (c, w, h) => { const r = rng(3106); c.fillStyle = '#efe2cc'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(90,70,50,.3)'; c.fillRect(0, y, w, 2); } SK.noise(c, w, h, 6000, .04, r); });
    const walnutT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3107); c.fillStyle = '#6a3e22'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(${r() < .6 ? '35,18,8' : '170,110,70'},${.12 + r() * .18})`; c.lineWidth = .8 + r() * 2; c.beginPath(); const y = r() * h; c.moveTo(0, y); c.bezierCurveTo(w * .3, y + (r() - .5) * 30, w * .6, y + (r() - .5) * 30, w, y + (r() - .5) * 20); c.stroke(); }
      for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(30,14,6,.25)'; c.lineWidth = 3; c.beginPath(); c.arc(r() * w, r() * h, 18 + r() * 8, 0, 7); c.stroke(); }   // glass rings
      c.fillStyle = 'rgba(220,170,120,.5)'; c.beginPath(); c.moveTo(w * .97, 0); c.lineTo(w, 0); c.lineTo(w, 18); c.closePath(); c.fill(); MCK.scratches(c, w, h, r, 90, 'rgba(255,220,180,.16)'); SK.noise(c, w, h, 6000, .05, r); });
    const tealT = texCanvas(512, 256, (c, w, h) => { const r = rng(3108); c.fillStyle = '#2f7a78'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 14000, .08, r);
      for (let x = 32; x < w; x += 64) for (let y = 32; y < h; y += 64) { const xx = x + ((y / 64) % 2) * 32; c.fillStyle = 'rgba(10,40,40,.6)'; c.beginPath(); c.arc(xx, y, 5, 0, 7); c.fill();
        c.strokeStyle = 'rgba(10,40,40,.3)'; c.lineWidth = 2; for (const [dx, dy] of [[-30, -30], [30, -30], [-30, 30], [30, 30]]) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx + dx * .9, y + dy * .9); c.stroke(); } }   // buttoned tufting
      c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 20; i++) c.fillRect(r() * w, r() * h, 20 + r() * 40, 2); });
    const steelT = SK.T.metal('#c4c8cc', 3109), brassT = texCanvas(256, 256, (c, w, h) => { const r = rng(3110), g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#e8c070'); g2.addColorStop(.4, '#a87a30'); g2.addColorStop(.6, '#f4d488'); g2.addColorStop(1, '#8a6224'); c.fillStyle = g2; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 2000, .08, r); });
    const chalkT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3111); c.fillStyle = '#1e2422'; c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(220,220,210,${.03 + r() * .04})`; c.beginPath(); c.ellipse(r() * w, r() * h, 40 + r() * 120, 10 + r() * 30, r() * 3, 0, 7); c.fill(); }   // old erased chalk
      MCK.chalkText(c, 'DRINKS', 60, 40, 60, r, .95, 7); MCK.chalkText(c, 'SWEETS', 560, 40, 60, r, .95, 7, '255,200,210');
      const L = [['LATTE', '3.80'], ['CLOUD MOCHA', '4.60'], ['HOT COCOA', '3.40'], ['LEMON SODA', '3.20'], ['ICED TEA', '2.90']], L2 = [['HONEY TOAST', '6.80'], ['CAT WAFFLE', '5.90'], ['LEMON CAKE', '4.40'], ['YAM PUDDING', '4.60']];
      L.forEach(([a, p], i) => { MCK.chalkText(c, a, 60, 140 + i * 66, 34, r, .85, 4.5); MCK.chalkText(c, p, 380, 140 + i * 66, 34, r, .85, 4.5, '255,230,150'); });
      L2.forEach(([a, p], i) => { MCK.chalkText(c, a, 560, 140 + i * 66, 34, r, .85, 4.5); MCK.chalkText(c, p, 880, 140 + i * 66, 34, r, .85, 4.5, '255,230,150'); });
      c.strokeStyle = 'rgba(255,200,210,.8)'; c.lineWidth = 4; for (let k = 0; k < 5; k++) { const x = 470 + k * 10; c.beginPath(); c.arc(x + 30, 470, 8, 0, 7); c.stroke(); }   // a doodled flower chain
      MCK.chalkLine(c, [[520, 30], [520, 480]], 5, r, .5); });
    // posters (invented)
    const posterT = (kind) => texCanvas(400, 560, (c, w, h) => { const r = rng(3120 + kind.length);
      if (kind === 'straw') { c.fillStyle = '#ffd6dc'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(r() * w, r() * h, 6 + r() * 14, 0, 7); c.fill(); }
        c.fillStyle = '#e0303e'; c.beginPath(); c.moveTo(w / 2, 400); c.bezierCurveTo(60, 300, 90, 150, w / 2, 170); c.bezierCurveTo(310, 150, 340, 300, w / 2, 400); c.fill(); c.fillStyle = '#2e8a3a'; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(w / 2 + (k - 2) * 22, 170, 12, 34, (k - 2) * .4, 0, 7); c.fill(); }
        c.fillStyle = '#ffe68a'; for (let k = 0; k < 30; k++) { c.beginPath(); c.ellipse(120 + r() * 160, 200 + r() * 170, 3, 5, 0, 0, 7); c.fill(); }
        MCK.label(c, 'STRAWBERRY', w / 2, 60, 48, { color: '#b01e32', font: '"DejaVu Serif", serif' }); MCK.label(c, 'WEEK', w / 2, 112, 44, { color: '#b01e32', font: '"DejaVu Serif", serif' }); MCK.label(c, 'every shake +1 berry', w / 2, 470, 24, { color: '#7a2030', weight: 'normal' }); }
      else if (kind === 'jazz') { c.fillStyle = '#1e2a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c04a'; c.beginPath(); c.arc(w / 2, 230, 120, 0, 7); c.fill(); c.fillStyle = '#1e2a4a';
        c.beginPath(); c.ellipse(w / 2 - 20, 250, 26, 70, .5, 0, 7); c.fill(); c.fillRect(w / 2 - 6, 140, 14, 120); c.beginPath(); c.arc(w / 2 + 50, 150, 22, 0, 7); c.fill();   // a spoon-shaped sax silhouette
        MCK.label(c, 'THE VELVET', w / 2, 400, 40, { color: '#f2c04a' }); MCK.label(c, 'SPOONS', w / 2, 446, 48, { color: '#f2c04a' }); MCK.label(c, 'live · tuesdays 8 pm', w / 2, 510, 24, { color: '#e8e0d0', weight: 'normal' }); }
      else { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); MCK.label(c, 'LOST CAT', w / 2, 56, 54, { color: '#1a1a1a' });
        c.fillStyle = '#d88a3a'; c.beginPath(); c.ellipse(w / 2, 250, 110, 90, 0, 0, 7); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2 + s * 90, 200); c.lineTo(w / 2 + s * 70, 130); c.lineTo(w / 2 + s * 40, 180); c.fill(); }
        c.fillStyle = '#1a1a1a'; for (const s of [-1, 1]) { c.beginPath(); c.arc(w / 2 + s * 40, 240, 10, 0, 7); c.fill(); } c.fillRect(w / 2 - 20, 280, 40, 3);
        MCK.label(c, '"MR. BISCUIT"', w / 2, 390, 34, { color: '#1a1a1a' }); MCK.label(c, 'orange, round, loves naps', w / 2, 432, 22, { color: '#333', weight: 'normal' });
        for (let k = 0; k < 7; k++) { c.fillStyle = '#e8e4d8'; c.fillRect(20 + k * 52, 470, 46, 90); c.save(); c.translate(43 + k * 52, 515); c.rotate(-PI / 2); MCK.label(c, '555-0' + (130 + k), 0, 0, 14, { color: '#333', weight: 'normal' }); c.restore(); }
        c.fillStyle = '#f4f0e6'; c.fillRect(20 + 2 * 52, 470, 46, 90); }   // one tab torn off
      c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); MCK.grime(c, w, h, r, .5, '90,70,50'); for (const [x, y] of [[14, 14], [w - 14, 14]]) { c.fillStyle = 'rgba(240,240,240,.7)'; c.fillRect(x - 12, y - 8, 24, 16); } });
    // the café sign and window lettering
    const signT = texCanvas(1024, 192, (c, w, h) => { const r = rng(3130); c.fillStyle = '#26413e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b060'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
      MCK.label(c, 'SUGAR LANTERN', w / 2, 86, 84, { color: '#f4d488', font: '"DejaVu Serif", serif', track: 6 }); MCK.label(c, 'café · shakes · cakes', w / 2, 150, 30, { color: '#e8dcc0', weight: 'normal' });
      MCK.grime(c, w, h, r, .6); MCK.scratches(c, w, h, r, 40); });
    const letterT = texCanvas(1024, 256, (c, w, h) => { c.clearRect(0, 0, w, h); MCK.label(c, 'Sugar Lantern', w / 2, 110, 110, { color: 'rgba(240,200,110,.95)', font: '"DejaVu Serif", serif', stroke: 'rgba(90,60,20,.9)', strokeW: 6 }); MCK.label(c, 'SINCE TUESDAY', w / 2, 205, 40, { color: 'rgba(240,200,110,.9)', track: 8 }); });
    // ---------------------------------------------------------------- materials
    const floorM = Mt(rep(parquetT, 4.6, 3.55), '#7a5a4a', { mid: '#a8826a' }), wearM = Mt(wearT, '#7a5a4a', { mid: '#a8826a' }); wearM.transparent = true; wearM.depthWrite = false;
    const peach = Mt(rep(peachT, 2, 1), '#b0806a', { mid: '#d8a488' }), mint = Mt(rep(mintT, 2, 1), '#5a8a7a', { mid: '#7aac9a' }), cream = C('#f4ead4', '#9a8a70', '#c8b898');
    const ceil = Mt(rep(ceilT, 3, 3), '#8a7a68', { mid: '#b0a088' }), beamM = Mt(rep(SK.T.wood('#7a4a2a', 3112, 3), 1, 1), '#3a2418', { mid: '#5a3824' });
    const frameM = C('#2a3a36', '#0c1412', '#1a2624', .2), walnut = Mt(walnutT, '#4a3028', { mid: '#6a4636' }), teal = Mt(rep(tealT, 2, 1), '#1a4a48', { mid: '#26605e' });
    const bentM = C('#5a3420', '#1e0e06', '#3e2214', .25), iron = C('#2a2c30', '#08090a', '#16181a', .3), steel = Mt(steelT, '#5a6068', { mid: '#8a9098', rim: .4 }), brass = Mt(brassT, '#6a4a20', { mid: '#9a7030', rim: .4 });
    const glassM = new THREE.MeshBasicMaterial({ color: hex('#d8ecf4'), transparent: true, opacity: .18, depthWrite: false }), white = C('#f6f2ea', '#9a968e', '#cac6be'), counterWood = Mt(rep(SK.T.wood('#b88a5a', 3113, 6), 2, 1), '#6a4a34', { mid: '#94704e' });
    // ---------------------------------------------------------------- floor, walls, ceiling
    const FX0 = -4.6, FX1 = 4.6, FY0 = -3.5, FY1 = 3.6, CZ = 3.2, FW = FX1 - FX0, FH = FY1 - FY0;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), floorM); floor.position.set(0, (FY0 + FY1) / 2, 0); floor.receiveShadow = true; scene.add(floor);
    const wear = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), wearM); wear.position.set(0, (FY0 + FY1) / 2, .002); wear.receiveShadow = true; wear.renderOrder = -1; NC(wear); scene.add(wear);
    const cl = plane(FW, FH, ceil, V3(0, (FY0 + FY1) / 2, CZ), V3(0, 0, -1), V3(0, 1, 0)); NC(cl);
    for (const y of [-1.2, 1.4]) NC(B(FW, .22, .26, beamM, [0, y, CZ - .13]));
    // back wall (+Y) and side walls: mint boards to .95, cream chair rail, peach plaster above, a cream crown band
    const wallRun = (cx, cy, len, nrm, along) => { const n = V3(...nrm), a = V3(...along);
      B(along[0] ? len : .1, along[1] ? len : .1, CZ, peach, [cx - n.x * .05, cy - n.y * .05, CZ / 2], .006);
      NC(B(along[0] ? len : .03, along[1] ? len : .03, .95, mint, [cx + n.x * .01, cy + n.y * .01, .475], .004));
      NC(B(along[0] ? len : .06, along[1] ? len : .06, .06, cream, [cx + n.x * .03, cy + n.y * .03, .97], .004)); NC(B(along[0] ? len : .05, along[1] ? len : .05, .12, cream, [cx + n.x * .02, cy + n.y * .02, CZ - .06], .004));
      NC(B(along[0] ? len : .04, along[1] ? len : .04, .1, C('#3a4a44', '#121816'), [cx + n.x * .03, cy + n.y * .03, .05], .003)); void a; };
    wallRun(0, FY1, FW, [0, -1, 0], [1, 0, 0]); wallRun(FX0, (FY0 + FY1) / 2, FH, [1, 0, 0], [0, 1, 0]); wallRun(FX1, (FY0 + FY1) / 2, FH, [-1, 0, 0], [0, 1, 0]);
    // ---------------------------------------------------------------- the street front (y = FY0): stall-riser, posts, three glass panes, transom, door
    const DX0 = -3.0, DX1 = -2.1, WX0 = -1.9, WX1 = 4.4, SILL = .62, TOPW = 2.62;
    const riserT = texCanvas(512, 128, (c, w, h) => { const r = rng(3114); c.fillStyle = '#2f4a44'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 4; for (let x = 8; x < w; x += 128) c.strokeRect(x, 14, 112, h - 28); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; for (let x = 8; x < w; x += 128) c.strokeRect(x + 6, 20, 100, h - 40); MCK.grime(c, w, h, r, .9); MCK.scratches(c, w, h, r, 30); });
    const riserM = Mt(rep(riserT, 2, 1), '#162420', { mid: '#22362f' });
    B(WX1 - WX0, .14, SILL, riserM, [(WX0 + WX1) / 2, FY0, SILL / 2]); B(WX1 - WX0 + .1, .3, .05, cream, [(WX0 + WX1) / 2, FY0 + .05, SILL + .02], .004);   // riser + inner sill
    const postT = texCanvas(256, 1024, (c, w, h) => { const r = rng(3115); c.fillStyle = '#2f4a44'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 5; c.strokeRect(18, 30, w - 36, h * .45); c.strokeRect(18, h * .52, w - 36, h * .44);
      c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; c.strokeRect(26, 38, w - 52, h * .45 - 16); c.strokeRect(26, h * .52 + 8, w - 52, h * .44 - 16); c.fillStyle = '#d8b060'; c.fillRect(0, h * .49, w, 8); MCK.grime(c, w, h, r, 1.3); MCK.scratches(c, w, h, r, 60, 'rgba(200,220,210,.25)');
      for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(160,150,130,.6)'; c.fillRect(r() * w, h * (.8 + r() * .2), 4 + r() * 10, 3 + r() * 5); } });
    const postM = Mt(postT, '#162420', { mid: '#22362f', rim: .2 });
    for (const [x0, x1] of [[FX0, DX0 - .04], [DX1 + .02, WX0], [WX1, FX1]]) { B(x1 - x0, .16, CZ, postM, [(x0 + x1) / 2, FY0, CZ / 2]); }
    // street side of the left wall: a lit menu case, a brass house plaque, a wall lantern, a door mat, a potted bay tree by the door
    { const mc = texCanvas(256, 360, (c, w, h) => { c.fillStyle = '#f6efdf'; c.fillRect(0, 0, w, h); MCK.label(c, 'SUGAR LANTERN', w / 2, 34, 22, { color: '#26413e', font: '"DejaVu Serif", serif' }); MENU_ITEMS.forEach(([n2, p2], i) => { MCK.label(c, n2, 20, 80 + i * 30, 15, { color: '#333', align: 'left', weight: 'normal', max: 170 }); MCK.label(c, p2, w - 20, 80 + i * 30, 15, { color: '#26413e', align: 'right' }); }); });
      NC(SK.sign(.42, .58, mc, V3(-3.85, FY0 - .1, 1.45), V3(0, -1, 0), true)); B(.5, .06, .66, brass, [-3.85, FY0 - .07, 1.45], .004);
      const pq = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#c8a050'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a4a20'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); MCK.label(c, '27', w / 2, h / 2, 60, { color: '#3a2410', font: '"DejaVu Serif", serif' }); });
      NC(SK.sign(.16, .16, pq, V3(-1.98, FY0 - .085, 2.2), V3(0, -1, 0)));
      const lg = new THREE.Group(); lg.position.set(-3.25, FY0 - .3, 2.25); scene.add(lg); lg.add(B(.04, .3, .04, iron, [0, .14, .12], .003)); const lb = M(new THREE.CylinderGeometry(.09, .07, .22, 6).rotateX(PI / 2), glassM, .003); lb.position.z = -.02; lg.add(lb);
      const lgl = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .12, 8).rotateX(PI / 2), flatM('#ffd890', 1.1)); lgl.position.z = -.02; lgl.layers.enable(2); lg.add(lgl); lg.add(B(.22, .22, .03, iron, [0, 0, .1], .003)); lg.add(B(.2, .2, .03, iron, [0, 0, -.14], .003));
      plane(.95, .6, Mt(texCanvas(256, 160, (c, w, h) => { const r = rng(3116); c.fillStyle = '#4a3a2a'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 9000, .2, r); MCK.label(c, 'HELLO', w / 2, h / 2, 50, { color: '#c8a868' }); c.strokeStyle = '#2a2018'; c.lineWidth = 10; c.strokeRect(0, 0, w, h); }), '#3a3028', { mid: '#5a4838' }), V3(-2.55, FY0 - .45, .006), V3(0, 0, 1), V3(0, 1, 0)).userData.noCollide = true;
      MCK.plant(-1.75, -3.85, 0, .9, 3117, { pot: '#c8c0b0', h: .7, leaf: .14 }); }
    // little framed pictures on the back wall (invented art: a cat, a cake, a sunset, a lantern)
    { const art = [(c, w, h) => { c.fillStyle = '#f4e0c0'; c.fillRect(0, 0, w, h); c.fillStyle = '#d88a3a'; c.beginPath(); c.arc(w / 2, h * .6, w * .3, 0, 7); c.fill(); for (const s2 of [-1, 1]) { c.beginPath(); c.moveTo(w / 2 + s2 * w * .25, h * .45); c.lineTo(w / 2 + s2 * w * .2, h * .22); c.lineTo(w / 2 + s2 * w * .05, h * .38); c.fill(); } },
        (c, w, h) => { c.fillStyle = '#e8f0f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4c8d0'; c.fillRect(w * .2, h * .45, w * .6, h * .35); c.fillStyle = '#fffaf2'; c.fillRect(w * .2, h * .4, w * .6, h * .08); c.fillStyle = '#d8202a'; c.beginPath(); c.arc(w / 2, h * .34, w * .06, 0, 7); c.fill(); },
        (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#f4a060'); g2.addColorStop(1, '#6a4a8a'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe0a0'; c.beginPath(); c.arc(w / 2, h * .6, w * .18, 0, 7); c.fill(); c.fillStyle = '#2a2040'; c.fillRect(0, h * .7, w, h * .3); },
        (c, w, h) => { c.fillStyle = '#26413e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4d488'; c.lineWidth = 5; c.beginPath(); c.moveTo(w * .35, h * .3); c.quadraticCurveTo(w / 2, h * .15, w * .65, h * .3); c.lineTo(w * .6, h * .7); c.lineTo(w * .4, h * .7); c.closePath(); c.stroke(); }];
      art.forEach((f, i) => { const x = 1.8 + i * .5, z = 2.05 + (i % 2) * .22, w2 = .34, h2 = .42; NC(SK.sign(w2 - .05, h2 - .05, texCanvas(128, 160, (c, w, h) => { f(c, w, h); SK.noise(c, w, h, 800, .05, rng(i)); }), V3(x, 3.535, z), V3(0, -1, 0))); B(w2, .025, h2, i % 2 ? brass : C('#2a2420', '#0a0806'), [x, 3.557, z], .003); }); }
    B(FW, .16, CZ - TOPW, frameM, [0, FY0, (CZ + TOPW) / 2]);   // header band
    // inner face of the solid front wall bits gets the peach plaster (so the poster wall left of the door reads)
    NC(B(DX0 - .04 - FX0, .02, CZ - 1.0, peach, [(FX0 + DX0 - .04) / 2, FY0 + .09, (CZ + 1.0) / 2], .003)); NC(B(DX0 - .04 - FX0, .03, .95, mint, [(FX0 + DX0 - .04) / 2, FY0 + .09, .475], .003));
    const panes = [[WX0, .2], [.2, 2.3], [2.3, WX1]];
    for (const [x0, x1] of panes) { const gp = plane(x1 - x0 - .06, TOPW - SILL - .06, glassM, V3((x0 + x1) / 2, FY0 - .02, (SILL + TOPW) / 2), V3(0, 1, 0)); NC(gp); gp.renderOrder = 7; }
    for (const x of [.2, 2.3]) B(.08, .1, TOPW - SILL, frameM, [x, FY0, (SILL + TOPW) / 2], .004);
    B(WX1 - WX0, .1, .06, frameM, [(WX0 + WX1) / 2, FY0, TOPW], .004);
    // gold window lettering on the middle pane (painted on the outside: mirrored from inside, readable from the street)
    { const lt = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .48), new THREE.MeshBasicMaterial({ map: letterT, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); lt.position.set(1.25, FY0 - .035, 1.62); lt.rotation.x = PI / 2; NC(lt); lt.renderOrder = 8; scene.add(lt); }
    // the door: frame, glazed leaf (hinged on x = DX0, opens inward to +Y), push plate, kick plate, the bell on a spring arm
    const doorG = new THREE.Group(); doorG.position.set(DX0, FY0, 0); scene.add(doorG);
    { const lw = DX1 - DX0, add2 = m => { doorG.add(m); return m; };
      for (const [x, w2] of [[.05, .1], [lw - .05, .1]]) add2(B(w2, .06, 2.2, frameM, [x, 0, 1.1], .005)); for (const [z, h2] of [[.15, .3], [2.15, .1], [1.0, .08]]) add2(B(lw, .06, h2, frameM, [lw / 2, 0, z], .005));
      const dg = new THREE.Mesh(new THREE.PlaneGeometry(lw - .2, 1.85), glassM); dg.position.set(lw / 2, 0, 1.2); dg.rotation.x = PI / 2; dg.renderOrder = 7; NC(dg); add2(dg);
      add2(B(lw - .14, .065, .26, brass, [lw / 2, 0, .17], .003)); add2(B(.08, .09, .3, brass, [lw - .16, .05, 1.05], .003)); add2(B(.08, .09, .3, brass, [lw - .16, -.05, 1.05], .003));
      const openT = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#26413e'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); MCK.label(c, 'OPEN', w / 2, 56, 52, { color: '#b0303a', font: '"DejaVu Serif", serif' }); MCK.label(c, 'come in, it is warm', w / 2, 100, 18, { color: '#26413e', weight: 'normal' }); });
      const os = new THREE.Mesh(new THREE.PlaneGeometry(.3, .15), new THREE.MeshBasicMaterial({ map: openT, side: THREE.DoubleSide })); os.position.set(lw / 2, -.04, 1.55); os.rotation.x = PI / 2; NC(os); add2(os);
      for (const s of [-1, 1]) { const cd = M(new THREE.CylinderGeometry(.002, .002, .2, 4), iron, 0, false); cd.position.set(lw / 2 + s * .1, -.04, 1.67); cd.rotation.z = s * .6; add2(cd); } }
    const bellG = new THREE.Group(); bellG.position.set(DX0 + .25, FY0 + .2, 2.42); scene.add(bellG);
    { const arm = M(new THREE.CylinderGeometry(.006, .006, .2, 6).rotateX(PI / 2), brass, .002); arm.position.z = .06; arm.rotation.x = PI / 2; NC(arm); B(.04, .04, .04, brass, [DX0 + .25, FY0 + .1, 2.5], .002);
      const bell = M(new THREE.LatheGeometry([[0, .0], [.03, .0], [.032, .01], [.026, .04], [.012, .055], [0, .058]].map(([a, b]) => new THREE.Vector2(a, b)), 14).rotateX(-PI / 2), brass, .002); bell.position.z = -.06; bell.rotation.x = PI; bellG.add(bell); bell.material = dbl(brass);
      const spring = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => V3(Math.cos(i * 1.6) * .008, Math.sin(i * 1.6) * .008, -i * .0025))), 60, .0012, 4), brass, 0, false); bellG.add(spring); NC(bellG); }
    // ---------------------------------------------------------------- outside: sidewalk, curb, road, the opposite block, skyline, sky
    const pavT = texCanvas(512, 512, (c, w, h) => { const r = rng(3140); c.fillStyle = '#9a968e'; c.fillRect(0, 0, w, h); const s = w / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = (r() - .5) * 18; c.fillStyle = `rgb(${154 + v},${150 + v},${142 + v})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); }
      SK.noise(c, w, h, 14000, .1, r); for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(40,40,40,.25)'; c.beginPath(); c.arc(r() * w, r() * h, 3 + r() * 6, 0, 7); c.fill(); } });   // gum spots
    const pav = plane(16, 3.2, Mt(rep(pavT, 8, 1.6), '#5a5a5e', { mid: '#7a7a7e' }), V3(0, -5.1, 0), V3(0, 0, 1), V3(0, 1, 0)); NC(pav);
    NC(B(16, .2, .14, C('#b0aca4', '#4a4a4e', '#7a7a7a'), [0, -6.7, -.05], .004));
    const road = plane(40, 8, Mt(rep(SK.T.asphalt(3141), 10, 2), '#2a2c32', { mid: '#3e4048' }), V3(0, -10.7, -.12), V3(0, 0, 1), V3(0, 1, 0)); NC(road);
    for (let x = -18; x < 18; x += 3) NC(plane(1.6, .12, C('#e8e4d8', '#6a6860'), V3(x, -10.7, -.115), V3(0, 0, 1), V3(0, 1, 0)));
    const opp = MCK.card(30, 13, MCK.facadeTex({ w: 30, h: 13, floors: 3, bays: 10, wall: '#c8b8a0', trim: 'rgba(80,60,40,.35)', seed: 3142, balcony: true, shop: { name: 'PAPER CRANE BOOKS  ·  NOODLE CORNER  ·  BLUE DOOR FLOWERS', bg: '#7a2e2a', sub: 'open late' } }), V3(0, -15.2, 6.4), V3(0, 1, 0), .95);
    const oppN = MCK.card(30, 13, MCK.facadeTex({ w: 30, h: 13, floors: 3, bays: 10, wall: '#3a3440', trim: 'rgba(0,0,0,.4)', seed: 3142, balcony: true, lit: .55, night: true, shop: { name: 'PAPER CRANE BOOKS  ·  NOODLE CORNER  ·  BLUE DOOR FLOWERS', bg: '#7a2e2a', sub: 'open late', glow: '#ffe0a8', glow2: '#e09a50' } }), V3(0, -15.18, 6.4), V3(0, 1, 0), 1, true);
    oppN.material.opacity = 0; oppN.renderOrder = 1;
    const skyT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3143); c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h); for (let x = 0; x < w;) { const bw = 30 + r() * 70, bh = h * (.3 + r() * .65); c.fillStyle = `rgb(${120 + r() * 20},${128 + r() * 20},${145 + r() * 20})`; c.fillRect(x, h - bh, bw, bh); for (let k = 0; k < 10; k++) { c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 4 + r() * (bw - 10), h - bh + 6 + r() * (bh - 12), 4, 5); } x += bw + 2; } });
    const sky1 = MCK.card(80, 20, skyT, V3(0, -40, 10), V3(0, 1, 0), 1, true); sky1.material.color.set('#b8c4d4');
    // sidewalk props: a planter with lavender, a bike rack with two bicycles, the A-frame chalk sign by the door, a bollard pair, a street lamp
    const planter = B(1.4, .45, .45, C('#8a8a86', '#3a3a3c', '#62625e'), [-.9, -3.9, .225], .005); void planter;
    MCK.plant(-1.3, -3.9, .3, .55, 3144, { pot: '#8a8a86', h: .5, leaf: .1 }); MCK.plant(-.6, -3.9, .3, .55, 3145, { pot: '#8a8a86', h: .45, leaf: .1 });
    const bike = (x, y, rot, col) => { const g0 = new THREE.Group(), bm = C(col, '#1a1a20', null, .3), tyre = C('#1a1a1c', '#050505');
      for (const dx of [-.52, .52]) { const w = M(new THREE.TorusGeometry(.33, .025, 8, 28), tyre, .004); w.rotation.x = PI / 2; w.position.set(dx, 0, .35); g0.add(w); }
      for (const [a, b] of [[[-.52, .35], [-.05, .4]], [[-.05, .4], [.4, .8]], [[-.05, .4], [-.15, .85]], [[-.15, .85], [.4, .8]], [[.4, .8], [.52, .35]], [[-.52, .35], [-.15, .85]]]) { const p0 = V3(a[0], 0, a[1]), p1 = V3(b[0], 0, b[1]), L = p0.distanceTo(p1); const tb = M(new THREE.CylinderGeometry(.015, .015, L, 6), bm, .003); tb.position.copy(p0.clone().add(p1).multiplyScalar(.5)); tb.quaternion.setFromUnitVectors(V3(0, 1, 0), p1.clone().sub(p0).normalize()); g0.add(tb); }
      const seat = M(new THREE.BoxGeometry(.2, .08, .04), iron, .003); seat.position.set(-.17, 0, .89); g0.add(seat); const hb = M(new THREE.CylinderGeometry(.012, .012, .45, 6), iron, .003); hb.position.set(.42, 0, .9); g0.add(hb);
      const bk = M(new THREE.BoxGeometry(.25, .3, .18), C('#c8a060', '#5a4020'), .003); bk.position.set(.55, 0, .82); g0.add(bk);
      g0.position.set(x, y, 0); g0.rotation.z = rot; scene.add(g0); return g0; };
    for (const x of [2.0, 3.2]) { const rk = M(new THREE.TorusGeometry(.35, .025, 8, 20, PI), steel, .004); rk.rotation.x = PI / 2; rk.rotation.y = 0; rk.position.set(x, -4.6, .2); rk.rotation.set(PI / 2, 0, PI / 2); }
    bike(2.1, -4.6, PI / 2 + .1, '#d0503a'); bike(3.3, -4.55, PI / 2 - .05, '#4a7aa0');
    { const ax = -3.75, ay = -4.25; const af = texCanvas(256, 360, (c, w, h) => { const r = rng(3146); c.fillStyle = '#1e2422'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a30'; c.lineWidth = 16; c.strokeRect(0, 0, w, h);
        MCK.chalkText(c, 'TODAY', 40, 40, 40, r, .95, 5); MCK.chalkText(c, 'SHAKE', 40, 110, 34, r, .9, 4.5, '255,200,210'); MCK.chalkText(c, '2 FOR 1', 40, 160, 34, r, .9, 4.5, '255,200,210'); MCK.chalkText(c, 'COME IN', 40, 250, 30, r, .85, 4); c.strokeStyle = 'rgba(255,230,150,.8)'; c.lineWidth = 4; c.beginPath(); c.arc(190, 300, 22, 0, 7); c.stroke(); });
      const afm = Mt(af, '#5a5a5a', { mid: '#8a8a8a' });
      for (const s of [-1, 1]) { const p = M(new THREE.BoxGeometry(.55, .03, .8), afm, .004); p.position.set(ax, ay + s * .14, .42); p.rotation.x = s * .17; } }
    for (const x of [-4.4, 4.4]) { const bl = M(new THREE.CylinderGeometry(.06, .07, .8, 12).rotateX(PI / 2), iron, .004); bl.position.set(x, -6.4, .4); const cap = M(new THREE.SphereGeometry(.07, 12, 8), iron, .003); cap.position.set(x, -6.4, .8); }
    S.lamps = [];
    for (const x of [-6.0, 5.2]) { const p = M(new THREE.CylinderGeometry(.06, .09, 4.4, 10).rotateX(PI / 2), iron, .005); p.position.set(x, -6.4, 2.2); const arm = B(.8, .06, .06, iron, [x + .35, -6.4, 4.35], .004); void arm;
      const hd = B(.4, .22, .1, iron, [x + .7, -6.4, 4.3], .004); void hd; const bulb = new THREE.Mesh(new THREE.BoxGeometry(.32, .16, .03), flatM('#4a4a46')); bulb.position.set(x + .7, -6.4, 4.24); scene.add(bulb);
      const L = new THREE.PointLight(0xffb060, 0, 9, 1.6); L.position.set(x + .7, -6.4, 4.1); scene.add(L); S.lamps.push([bulb, L]); }
    // passing cars (two lanes; deterministic loops)
    S.cars = [MCK.car('#c84a3a', 3147), MCK.car('#e8e4dc', 3148), MCK.car('#4a6a8a', 3149)]; S.cars.forEach(c0 => NC(c0.root));
    // ---------------------------------------------------------------- exterior over the café: sign board, striped awning, upper floors
    { const sg = SK.sign(3.4, .64, signT, V3(.8, FY0 - .12, 3.0), V3(0, -1, 0)); NC(sg); B(3.5, .1, .74, frameM, [.8, FY0 - .06, 3.0], .005);
      const awT = texCanvas(512, 256, (c, w, h) => { const r = rng(3150); for (let x = 0; x < w; x += 64) { c.fillStyle = (x / 64) % 2 ? '#f4ece0' : '#2f7a6a'; c.fillRect(x, 0, 64, h); } for (let x = 0; x < w; x += 32) { c.fillStyle = (x / 32) % 2 ? '#f4ece0' : '#2f7a6a'; c.beginPath(); c.moveTo(x, h - 40); c.lineTo(x + 32, h - 40); c.lineTo(x + 16, h); c.fill(); } MCK.grime(c, w, h, r, .7); });
      const aw = M(new THREE.PlaneGeometry(3.0, 1.0), dbl(Mt(rep(awT, 3, 1), '#6a6a62', { mid: '#9a9a90' })), 0); aw.position.set(-2.55, FY0 - .42, 2.62); aw.rotation.x = .644; NC(aw);
      const upT = MCK.facadeTex({ w: 9.4, h: 6, floors: 2, bays: 4, wall: '#d8c0a8', seed: 3151, pipe: true, tiles: true });
      NC(plane(9.4, 6, Mt(upT, '#7a6a5e', { mid: '#a8927e' }), V3(0, FY0 - .085, CZ + 3), V3(0, -1, 0))); }
    // ---------------------------------------------------------------- the table of six, booth bench, chairs
    const TX = .3, TY = -1.62, TZ = .76;
    { NC(B(2.3, .86, .045, walnut, [TX, TY, TZ - .022], .006)); B(2.3, .86, .03, C('#3a2014', '#120804'), [TX, TY, TZ - .06], .004);
      for (const dx of [-.7, .7]) { const col = M(new THREE.CylinderGeometry(.045, .05, TZ - .1, 12).rotateX(PI / 2), iron, .004); col.position.set(TX + dx, TY, (TZ - .1) / 2 + .02);
        for (let k = 0; k < 4; k++) { const ft = B(.34, .05, .035, iron, [TX + dx, TY, .02], .003); ft.rotation.z = k * PI / 2 + PI / 4; ft.position.x += Math.cos(k * PI / 2 + PI / 4) * .12; ft.position.y += Math.sin(k * PI / 2 + PI / 4) * .12; } } }
    // booth bench against the window riser: seat, buttoned back, wooden plinth
    { const bx0 = -.95, bx1 = 1.55, by = -2.62, bl = bx1 - bx0, bc = (bx0 + bx1) / 2;
      B(bl, .56, .36, C('#4a2e1e', '#180c06', '#30200e'), [bc, by, .18], .005); B(bl, .58, .12, teal, [bc, by + .02, .42], .006);
      const back = B(bl, .14, .58, teal, [bc, by - .26, .78], .006); back.rotation.x = -.1; B(bl + .04, .2, .05, C('#4a2e1e', '#180c06'), [bc, by - .3, 1.09], .004);
      for (const x of [bx0 - .03, bx1 + .03]) B(.06, .6, .9, C('#4a2e1e', '#180c06', '#30200e'), [x, by - .02, .45], .004); }
    const chair = (x, y, rot) => { const g0 = new THREE.Group();
      const seat = M(new THREE.CylinderGeometry(.21, .2, .04, 20).rotateX(PI / 2), bentM, .004); seat.position.z = .46; g0.add(seat);
      const ring = M(new THREE.TorusGeometry(.16, .012, 6, 20), bentM, .003); ring.position.z = .22; g0.add(ring);
      for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4, lg = M(new THREE.CylinderGeometry(.015, .013, .47, 6).rotateX(PI / 2), bentM, .003); lg.position.set(Math.cos(a) * .15, Math.sin(a) * .15, .23); lg.rotation.set(-Math.sin(a) * .1, Math.cos(a) * .1, 0); g0.add(lg); }
      const hoop = M(new THREE.TorusGeometry(.17, .014, 6, 20, PI), bentM, .003); hoop.rotation.x = PI / 2; hoop.position.set(0, .17, .62); hoop.scale.y = 1.25; g0.add(hoop);
      for (const dx of [-.06, 0, .06]) { const sp = M(new THREE.CylinderGeometry(.007, .007, .36, 5).rotateX(PI / 2), bentM, .002); sp.position.set(dx, .18, .64); g0.add(sp); }
      g0.position.set(x, y, 0); g0.rotation.z = rot; scene.add(g0); return g0; };
    for (const x of [-.5, .3, 1.1]) chair(x, -.72, 0);   // backs toward +Y, sitters face -Y (toward the table)
    // ---------------------------------------------------------------- table props: milkshakes, water glass, napkins, sugar, vase, plate, phone, spare menus
    const shakeCols = ['#f4a6b8', '#7a4a32', '#a8e0c4', '#f4dc8a', '#b07ad0'];
    S.shakes = [];
    const glassProf = [[0, 0], [.028, 0], [.03, .01], [.022, .03], [.024, .08], [.04, .19], [.042, .2]].map(([a, b]) => new THREE.Vector2(a, b));
    const shake = (x, y, col, tilt = .25, seed = 1) => { const g0 = new THREE.Group(), rr = rng(seed);
      const gl0 = new THREE.Mesh(new THREE.LatheGeometry(glassProf, 20).rotateX(PI / 2), glassM); gl0.renderOrder = 6; g0.add(gl0); const hull = new THREE.Mesh(gl0.geometry, inkMat(.0025)); g0.add(hull);
      const fill = M(new THREE.CylinderGeometry(.037, .022, .15, 18).rotateX(PI / 2), C(col, hex(col).multiplyScalar(.45).getStyle(), null, .2), 0, false); fill.position.z = .1; g0.add(fill);
      const cream2 = M(new THREE.SphereGeometry(.042, 14, 10), C('#fffaf2', '#c8c0b4', '#e8e2d8'), .002); cream2.scale.z = .7; cream2.position.z = .2; g0.add(cream2);
      const ch = M(new THREE.SphereGeometry(.012, 10, 8), C('#d8202a', '#5a0a0e', null, .4), .0015); ch.position.set(.008, -.006, .236); g0.add(ch);
      const strT = texCanvas(32, 256, (c, w, h) => { for (let y = 0; y < h; y += 32) { c.fillStyle = '#fff'; c.fillRect(0, y, w, 16); c.fillStyle = rr() < .5 ? '#e04a6a' : '#3a8ac8'; c.fillRect(0, y + 16, w, 16); } });
      const st = M(new THREE.CylinderGeometry(.0045, .0045, .26, 8).rotateX(PI / 2), Mt(strT, '#8a8a8a', { mid: '#c0c0c0' }), .0015); st.position.set(-.01, .008, .23); st.rotation.set(.0, -tilt, 0); g0.add(st);
      g0.position.set(x, y, TZ); scene.add(g0); S.shakes.push({ g0, fill, cream: cream2, ch }); return g0; };
    shake(-.5, -1.92, shakeCols[0], .25, 1); shake(.32, -1.9, shakeCols[1], -.2, 2); shake(1.08, -1.94, shakeCols[2], .3, 3); shake(-.62, -1.36, shakeCols[3], -.25, 4); shake(1.2, -1.33, shakeCols[4], .2, 5);
    { const g0 = new THREE.Group(); const wp = [[0, 0], [.032, 0], [.034, .01], [.036, .13], [.037, .14]].map(([a, b]) => new THREE.Vector2(a, b));
      const gw = new THREE.Mesh(new THREE.LatheGeometry(wp, 20).rotateX(PI / 2), glassM); gw.renderOrder = 6; g0.add(gw); g0.add(new THREE.Mesh(gw.geometry, inkMat(.0025)));
      const wt = new THREE.Mesh(new THREE.CylinderGeometry(.032, .031, .1, 18).rotateX(PI / 2), new THREE.MeshBasicMaterial({ color: hex('#cfe6f2'), transparent: true, opacity: .4, depthWrite: false })); wt.position.z = .055; wt.renderOrder = 5; g0.add(wt);
      for (let k = 0; k < 3; k++) { const ic = M(new THREE.BoxGeometry(.022, .022, .02), new THREE.MeshBasicMaterial({ color: hex('#f2fbff'), transparent: true, opacity: .75 }), .0015); ic.position.set((k - 1) * .014, (k % 2) * .01 - .005, .1 + k * .006); ic.rotation.set(k, k * 2, k * .5); g0.add(ic); }
      const lem = M(new THREE.CylinderGeometry(.025, .025, .004, 16), C('#f4e070', '#8a7a20'), .0015); lem.position.set(.03, 0, .13); lem.rotation.z = .5; g0.add(lem);
      g0.position.set(.3, -1.34, TZ); scene.add(g0); S.water = g0; }
    // napkin dispenser, sugar caddy, salt, the bud vase with a daisy, a plate with a cake slice, a girl's phone, two spare menus
    B(.11, .07, .13, steel, [.0, -1.62, TZ + .065], .003); for (let k = 0; k < 6; k++) NC(B(.1, .004, .1, white, [.0, -1.59 + k * .002, TZ + .1], 0));
    { const cd = M(new THREE.CylinderGeometry(.04, .04, .08, 14).rotateX(PI / 2), glassM, .002); cd.position.set(.6, -1.62, TZ + .04); const su = M(new THREE.CylinderGeometry(.036, .036, .05, 14).rotateX(PI / 2), white, 0, false); su.position.set(.6, -1.62, TZ + .03); const lid = M(new THREE.CylinderGeometry(.042, .038, .03, 14).rotateX(PI / 2), steel, .002); lid.position.set(.6, -1.62, TZ + .09); }
    { const vz = M(new THREE.LatheGeometry([[0, 0], [.03, 0], [.035, .04], [.014, .11], [.018, .13]].map(([a, b]) => new THREE.Vector2(a, b)), 14).rotateX(PI / 2), C('#7ab8d8', '#2a4a6a', '#4a80a8', .4), .002); vz.position.set(-.15, -1.62, TZ); vz.material = dbl(vz.material);
      const stm = M(new THREE.CylinderGeometry(.003, .003, .2, 4).rotateX(PI / 2), C('#4a7a32', '#1a3010'), 0, false); stm.position.set(-.15, -1.62, TZ + .2);
      for (let k = 0; k < 10; k++) { const pt = M(new THREE.SphereGeometry(.014, 8, 6), white, .0012); const a = k / 10 * PI * 2; pt.scale.set(1, .4, .25); pt.position.set(-.15 + Math.cos(a) * .018, -1.62 + Math.sin(a) * .018 - .004, TZ + .3); pt.rotation.z = a; }
      const ctr = M(new THREE.SphereGeometry(.01, 10, 8), C('#f4c430', '#8a6010'), .0012); ctr.position.set(-.15, -1.625, TZ + .3); }
    { const pl = M(new THREE.CylinderGeometry(.09, .07, .015, 22).rotateX(PI / 2), white, .002); pl.position.set(1.4, -1.85, TZ + .008);
      const cake = M(new THREE.CylinderGeometry(.06, .06, .07, 3, 1, false, 0, PI * .45).rotateX(PI / 2), C('#f6e6c0', '#9a8460', '#d0b88c'), .002); cake.position.set(1.38, -1.87, TZ + .05);
      const fork = B(.12, .012, .004, steel, [1.43, -1.8, TZ + .018], .001); fork.rotation.z = .4; }
    { const ph = B(.075, .15, .008, C('#e6c8e0', '#5a4058'), [-.35, -2.0, TZ + .005], .002); ph.rotation.z = .3; const sc = plane(.065, .13, new THREE.MeshBasicMaterial({ color: hex('#2a3a5a') }), V3(-.35, -2.0, TZ + .0095), V3(0, 0, 1), V3(Math.sin(-.3), Math.cos(-.3), 0)); NC(sc); }
    // ---------------------------------------------------------------- the HERO MENU (and two spare closed menus)
    const menuFront = texCanvas(480, 680, (c, w, h) => { const r = rng(3160); c.fillStyle = '#26413e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b060'; c.lineWidth = 8; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 2; c.strokeRect(30, 30, w - 60, h - 60);
      c.strokeStyle = '#f4d488'; c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2 - 50, 230); c.quadraticCurveTo(w / 2, 150, w / 2 + 50, 230); c.lineTo(w / 2 + 40, 330); c.quadraticCurveTo(w / 2, 360, w / 2 - 40, 330); c.closePath(); c.stroke();   // a lantern
      c.fillStyle = 'rgba(244,212,136,.35)'; c.fill(); c.beginPath(); c.moveTo(w / 2, 140); c.lineTo(w / 2, 160); c.stroke();
      MCK.label(c, 'SUGAR', w / 2, 440, 72, { color: '#f4d488', font: '"DejaVu Serif", serif', track: 4 }); MCK.label(c, 'LANTERN', w / 2, 510, 60, { color: '#f4d488', font: '"DejaVu Serif", serif', track: 4 }); MCK.label(c, 'MENU', w / 2, 600, 30, { color: '#e8dcc0', track: 10 });
      MCK.grime(c, w, h, r, .5); MCK.scratches(c, w, h, r, 30); c.fillStyle = 'rgba(120,80,40,.25)'; c.beginPath(); c.arc(w * .8, h * .85, 40, 0, 7); c.fill(); });
    const menuInside = texCanvas(720, 1020, (c, w, h) => { const r = rng(3161); c.fillStyle = '#f6efdf'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 9000, .04, r); c.strokeStyle = '#26413e'; c.lineWidth = 5; c.strokeRect(20, 20, w - 40, h - 40);
      MCK.label(c, 'SUGAR LANTERN', w / 2, 80, 46, { color: '#26413e', font: '"DejaVu Serif", serif', track: 4 }); c.fillStyle = '#d8b060'; c.fillRect(w / 2 - 120, 112, 240, 3);
      MENU_ITEMS.forEach(([name, price], i) => { const y = 170 + i * 92, water = name === 'WATER';
        MCK.label(c, `${i + 1}.`, 56, y, 30, { color: '#8a6a4a', align: 'left' }); MCK.label(c, name, 100, y, water ? 40 : 32, { color: water ? '#1a5a8a' : '#2a2a2a', align: 'left', font: '"DejaVu Serif", serif', max: 300 });
        c.strokeStyle = 'rgba(80,60,40,.4)'; c.setLineDash([2, 8]); c.beginPath(); c.moveTo(100, y + 26); c.lineTo(480, y + 26); c.stroke(); c.setLineDash([]); MCK.label(c, price, 470, y, 28, { color: '#26413e', align: 'right' });
        // neat pencil tally in the right margin: bundles of five (graphite grey, slightly glossy)
        let x = 500; const n = TALLY[i]; for (let k = 0; k < n; k++) { const b = Math.floor(k / 5), m = k % 5, bx = 500 + (b % 4) * 48, by = y - 22 + Math.floor(b / 4) * 30; if (by > y + 40) break;
          c.strokeStyle = `rgba(70,70,78,${.75 + r() * .2})`; c.lineWidth = 2.2; c.beginPath(); if (m < 4) { c.moveTo(bx + m * 8 + (r() - .5), by); c.lineTo(bx + m * 8 + (r() - .5) * 2, by + 24); } else { c.moveTo(bx - 4, by + 20); c.lineTo(bx + 30, by + 4); } c.stroke(); x = bx; } void x; });
      MCK.label(c, 'ask us about the cat', w / 2, h - 48, 22, { color: '#8a6a4a', weight: 'normal', font: '"DejaVu Serif", serif' }); MCK.grime(c, w, h, r, .35, '120,90,50'); });
    const MW = .24, MH = .34;
    const menuG = new THREE.Group(); scene.add(menuG);
    { const core = M(new THREE.BoxGeometry(MW, .006, MH), C('#26413e', '#0c1614'), .003); menuG.add(core);
      const fr = new THREE.Mesh(new THREE.PlaneGeometry(MW - .004, MH - .004), Mt(menuFront, '#6a6a66', { mid: '#a8a8a0' })); fr.position.y = -.0035; fr.rotation.x = PI / 2; menuG.add(fr);
      const ins = new THREE.Mesh(new THREE.PlaneGeometry(MW - .004, MH - .004), Mt(menuInside, '#7a7670', { mid: '#b8b2a8' })); ins.position.y = .0035; ins.rotation.set(-PI / 2, 0, PI); menuG.add(ins); NC(menuG); }
    // local frame: item side faces local +Y (text reads right toward local -X); up = local +Z; the reader's right hand grips the -X edge
    menuG.userData = { grip: { L: V3(MW / 2 - .01, 0, -.04), R: V3(-MW / 2 + .01, 0, -.04) } };
    S.menu = menuG;
    for (const [x, y, rz] of [[-.85, -1.5, .2], [1.42, -1.55, -.15]]) { const mm = B(MW, MH, .008, Mt(menuFront, '#6a6a66', { mid: '#a8a8a0' }), [x, y, TZ + .004], .002); mm.rotation.z = rz; }
    // ---------------------------------------------------------------- counter, pastry case, espresso machine, backbar, chalk board, clock
    const CX0 = -4.5, CX1 = -3.5, CY0 = -1.4, CY1 = 2.6, CH = 1.02;
    { const panT = texCanvas(512, 256, (c, w, h) => { const r = rng(3170); c.fillStyle = '#efe4cc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(90,70,50,.35)'; c.lineWidth = 4; for (let x = 10; x < w; x += 100) c.strokeRect(x, 20, 86, h - 40); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; for (let x = 10; x < w; x += 100) c.strokeRect(x + 6, 26, 74, h - 52); MCK.grime(c, w, h, r, 1, '80,60,40'); MCK.scratches(c, w, h, r, 40, 'rgba(90,70,50,.25)'); });
      B(CX1 - CX0, CY1 - CY0, CH - .05, Mt(rep(panT, 3, 1), '#8a7a62', { mid: '#b8a688' }), [(CX0 + CX1) / 2, (CY0 + CY1) / 2, (CH - .05) / 2]);
      B(CX1 - CX0 + .1, CY1 - CY0 + .1, .05, counterWood, [(CX0 + CX1) / 2 + .02, (CY0 + CY1) / 2, CH - .025], .005); B(.06, CY1 - CY0, .1, C('#3a4a44', '#121816'), [CX1 + .02, (CY0 + CY1) / 2, .05], .003); }
    // pastry case (y .6 .. 1.9): glass box, two shelves, cakes, glow strip, price cards
    { const px0 = -4.45, px1 = -3.55, py0 = .55, py1 = 1.95, pz0 = CH, pz1 = CH + .5, pcx = (px0 + px1) / 2, pcy = (py0 + py1) / 2;
      B(px1 - px0, py1 - py0, .04, steel, [pcx, pcy, pz0 + .02], .004); B(px1 - px0, py1 - py0, .03, steel, [pcx, pcy, pz1], .004);
      for (const [x, y] of [[px0, py0], [px0, py1], [px1, py0], [px1, py1]]) B(.025, .025, pz1 - pz0, steel, [x, y, (pz0 + pz1) / 2], .002);
      for (const [n, c0, sz] of [[V3(1, 0, 0), V3(px1, pcy, (pz0 + pz1) / 2), [py1 - py0, pz1 - pz0]], [V3(0, -1, 0), V3(pcx, py0, (pz0 + pz1) / 2), [px1 - px0, pz1 - pz0]], [V3(0, 1, 0), V3(pcx, py1, (pz0 + pz1) / 2), [px1 - px0, pz1 - pz0]]]) { const gp = plane(sz[0], sz[1], glassM, c0, n); gp.renderOrder = 7; NC(gp); }
      const shelf = B(px1 - px0 - .04, py1 - py0 - .04, .01, glassM, [pcx, pcy, pz0 + .24], 0); NC(shelf);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(.02, py1 - py0 - .1, .01), flatM('#fff2d0', 1.2)); glow.position.set(px1 - .05, pcy, pz1 - .03); glow.layers.enable(2); scene.add(glow); S.caseGlow = glow;
      const caseL = new THREE.PointLight(0xffe2b0, .5, 1.6, 2); caseL.position.set(pcx, pcy, pz1 - .08); scene.add(caseL); S.caseL = caseL;
      const cakeM = [C('#f4c8d0', '#8a5a64', '#c89aa4'), C('#5a3220', '#1e0e06', '#3a1e10'), C('#f6e6b0', '#9a8450', '#c8b07a'), C('#c8e0a0', '#5a7a3a', '#94b070')];
      for (let k = 0; k < 4; k++) { const y = py0 + .2 + k * .33; for (const z of [pz0 + .04, pz0 + .25]) { const ck = M(new THREE.CylinderGeometry(.1, .1, .08, 20).rotateX(PI / 2), cakeM[(k + (z > pz0 + .1 ? 2 : 0)) % 4], .003); ck.position.set(pcx + .05, y, z + .04);
          for (let q = 0; q < 6; q++) { const dot = M(new THREE.SphereGeometry(.012, 8, 6), C('#fffaf2', '#c8c0b4'), .001); dot.position.set(pcx + .05 + Math.cos(q) * .07, y + Math.sin(q) * .07, z + .085); }
          const berry = M(new THREE.SphereGeometry(.015, 8, 6), C('#d8202a', '#5a0a0e'), .001); berry.position.set(pcx + .05, y, z + .095);
          const pc = SK.sign(.07, .04, texCanvas(96, 56, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); MCK.label(c, (3.2 + ((k * 7 + (z > pz0 + .1 ? 3 : 0)) % 9) * .3).toFixed(2), w / 2, h / 2, 26, { color: '#26413e' }); }), V3(px1 - .03, y, z + .02), V3(1, 0, 0)); NC(pc); } } }
    // espresso machine (y -.9), grinder, cups, till, tip jar, cake dome, napkins
    { const ex = -4.05, ey = -.85, ez = CH; B(.5, .55, .42, steel, [ex, ey, ez + .21], .005); B(.52, .57, .03, C('#c8303a', '#4a0e12', null, .3), [ex, ey, ez + .435], .004);
      for (const dy of [-.13, .13]) { const gh = M(new THREE.CylinderGeometry(.035, .03, .06, 12).rotateX(PI / 2), steel, .003); gh.position.set(ex + .27, ey + dy, ez + .2); const hd = B(.18, .03, .025, iron, [ex + .36, ey + dy, ez + .2], .002); void hd; }
      const wand = M(new THREE.CylinderGeometry(.006, .006, .25, 6).rotateX(PI / 2), steel, .002); wand.position.set(ex + .28, ey + .25, ez + .15); wand.rotation.y = .3; S.wandTip = V3(ex + .32, ey + .25, ez + .03);
      for (const dy of [-.08, .08]) { const gg = M(new THREE.CylinderGeometry(.03, .03, .01, 16).rotateZ(PI / 2), C('#f4f0e6', '#6a6660'), .002); gg.position.set(ex + .26, ey + dy, ez + .33); }
      for (let k = 0; k < 6; k++) { const cu = M(new THREE.CylinderGeometry(.04, .03, .07, 14).rotateX(PI / 2), white, .002); cu.position.set(ex - .1 + (k % 3) * .1, ey + (k < 3 ? -.12 : .12), ez + .48); }
      const gr = M(new THREE.CylinderGeometry(.08, .1, .3, 14).rotateX(PI / 2), iron, .004); gr.position.set(-4.1, -1.25, CH + .15); const hop = M(new THREE.CylinderGeometry(.07, .04, .15, 14).rotateX(PI / 2), glassM, .003); hop.position.set(-4.1, -1.25, CH + .37); const bn = M(new THREE.CylinderGeometry(.065, .035, .1, 14).rotateX(PI / 2), C('#3a2010', '#100804'), 0, false); bn.position.set(-4.1, -1.25, CH + .35);
      const till = B(.28, .3, .1, C('#e8e4dc', '#7a7670'), [-3.95, .1, CH + .05], .004); till.rotation.z = .2; const scr = B(.22, .02, .16, C('#2a2e36', '#0a0a0e'), [-4.0, .05, CH + .2], .003); scr.rotation.x = -.3;
      const tj = M(new THREE.CylinderGeometry(.06, .06, .16, 14).rotateX(PI / 2), glassM, .002); tj.position.set(-3.7, .3, CH + .08); for (let k = 0; k < 5; k++) { const co = M(new THREE.CylinderGeometry(.012, .012, .003, 10).rotateX(PI / 2), brass, 0, false); co.position.set(-3.7 + (k - 2) * .01, .3 + (k % 2) * .01, CH + .005 + k * .003); }
      const tag = SK.sign(.1, .05, texCanvas(128, 64, (c, w, h) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); MCK.label(c, 'TIPS = HUGS', w / 2, h / 2, 16, { color: '#c8303a' }); }), V3(-3.64, .3, CH + .1), V3(1, 0, 0)); NC(tag);
      const st = M(new THREE.CylinderGeometry(.13, .05, .14, 20).rotateX(PI / 2), white, .003); st.position.set(-3.85, 2.25, CH + .07); const ck = M(new THREE.CylinderGeometry(.11, .11, .1, 20).rotateX(PI / 2), C('#f6e6b0', '#9a8450', '#c8b07a'), .003); ck.position.set(-3.85, 2.25, CH + .19);
      const dome = M(new THREE.SphereGeometry(.15, 18, 10, 0, PI * 2, 0, PI / 2).rotateX(PI / 2), glassM, .002); dome.position.set(-3.85, 2.25, CH + .14); dome.scale.z = 1.3; const knob = M(new THREE.SphereGeometry(.02, 8, 6), glassM, .002); knob.position.set(-3.85, 2.25, CH + .35); }
    // backbar shelves on the -X wall: jars, syrup bottles (invented colour labels), cups, a small plant
    { for (const z of [1.55, 1.95]) { B(.26, 3.4, .04, counterWood, [-4.45, .6, z], .004); for (const y of [-1.0, 2.2]) B(.2, .04, .14, iron, [-4.5, y, z - .09], .003); }
      const bottleCols = ['#c8303a', '#e8a030', '#5a8a3a', '#7a3aa0', '#3a6ac8', '#e06a8a', '#a8702a'];
      for (let k = 0; k < 14; k++) { const y = -.9 + k * .22, z = k < 7 ? 1.57 : 1.97, col = bottleCols[k % 7];
        if (k % 3 === 2) { const jr = M(new THREE.CylinderGeometry(.06, .06, .16, 14).rotateX(PI / 2), glassM, .002); jr.position.set(-4.42, y, z + .1); const ct = M(new THREE.CylinderGeometry(.055, .055, .11, 12).rotateX(PI / 2), C(k % 2 ? '#c8a070' : '#6a4028', '#3a2010'), 0, false); ct.position.set(-4.42, y, z + .075); const ld = M(new THREE.CylinderGeometry(.062, .062, .025, 14).rotateX(PI / 2), C('#c8a060', '#5a4020'), .002); ld.position.set(-4.42, y, z + .19); continue; }
        const bt = M(new THREE.LatheGeometry([[0, 0], [.035, 0], [.035, .18], [.015, .23], [.012, .28], [.014, .29]].map(([a, b]) => new THREE.Vector2(a, b)), 14).rotateX(PI / 2), C(col, hex(col).multiplyScalar(.35).getStyle(), null, .4), .002); bt.position.set(-4.42, y, z + .02);
        const lb = SK.sign(.06, .07, texCanvas(64, 72, (c, w, h) => { c.fillStyle = '#f6efe0'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.fillRect(0, h - 18, w, 18); c.beginPath(); c.arc(w / 2, 26, 14, 0, 7); c.fill(); }), V3(-4.38, y, z + .11), V3(1, 0, 0)); NC(lb); } }
    // the chalk menu board above the backbar (y .3 .. 2.5)
    { NC(SK.sign(2.1, 1.05, chalkT, V3(-4.52, 1.4, 2.62), V3(1, 0, 0))); NC(B(.06, 2.2, 1.15, C('#6a4228', '#221008', '#48301a'), [-4.56, 1.4, 2.62], .005)); }
    // the WALL CLOCK: cream face with numerals, brass bezel, black hands (pivot on the wall normal +X)
    const CLK = V3(-4.52, -.55, 2.42);
    { const faceT = texCanvas(512, 512, (c, w, h) => { const r = rng(3171); c.fillStyle = '#f8f2e2'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); SK.noise(c, w, h, 3000, .03, r);
        for (let k = 0; k < 60; k += 5) { const a = k / 60 * PI * 2, r0 = 214; c.strokeStyle = '#2a2a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(256 + Math.sin(a) * r0, 256 - Math.cos(a) * r0); c.lineTo(256 + Math.sin(a) * 236, 256 - Math.cos(a) * 236); c.stroke(); }
        for (let k = 1; k <= 12; k++) { const a = k / 12 * PI * 2; MCK.label(c, String(k), 256 + Math.sin(a) * 170, 256 - Math.cos(a) * 170, 50, { color: '#1a1a1a', font: '"DejaVu Serif", serif' }); }
        MCK.label(c, 'SUGAR LANTERN', 256, 340, 22, { color: '#8a6a3a', track: 3 }); const gg = c.createRadialGradient(200, 160, 10, 256, 256, 260); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(120,90,50,.18)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
      const face = new THREE.Mesh(new THREE.CircleGeometry(.28, 48), Mt(faceT, '#ddd5c6', { mid: '#ece6da' })); face.position.copy(CLK); face.rotation.set(PI / 2, PI / 2, 0); scene.add(face);
      const bez = M(new THREE.TorusGeometry(.29, .025, 10, 48), brass, .004); bez.position.copy(CLK); bez.rotation.set(0, PI / 2, 0);
      const backc = M(new THREE.CylinderGeometry(.3, .3, .05, 40).rotateZ(PI / 2), C('#3a2a1a', '#100804'), .004); backc.position.set(CLK.x - .045, CLK.y, CLK.z);   // behind the face (a coplanar cap z-fights into a dartboard)
      const hand = (len, wd, col, z) => { const g0 = new THREE.Group(); g0.position.set(CLK.x + z, CLK.y, CLK.z); g0.rotation.order = 'YXZ'; scene.add(g0);
        const hm = new THREE.Mesh(new THREE.BoxGeometry(.004, wd, len), flatM(col)); hm.position.z = len / 2 - .03; g0.add(hm); return g0; };
      S.hHand = hand(.15, .026, '#141414', .012); S.mHand = hand(.23, .018, '#141414', .016); S.sHand = hand(.25, .006, '#c8303a', .02);
      const pin = M(new THREE.SphereGeometry(.012, 10, 8), brass, .001); pin.position.set(CLK.x + .024, CLK.y, CLK.z); NC(pin); }
    // ---------------------------------------------------------------- back of the room: two round tables, plant shelf, coat rack, posters, cork board
    const smallTable = (x, y) => { const tp = M(new THREE.CylinderGeometry(.34, .34, .03, 28).rotateX(PI / 2), walnut, .004); tp.position.set(x, y, TZ - .015); const col = M(new THREE.CylinderGeometry(.03, .04, TZ - .05, 10).rotateX(PI / 2), iron, .003); col.position.set(x, y, (TZ - .05) / 2); const ft = M(new THREE.CylinderGeometry(.2, .22, .03, 18).rotateX(PI / 2), iron, .003); ft.position.set(x, y, .015); };
    smallTable(1.6, 2.5); smallTable(3.4, 1.1); chair(1.6, 1.95, PI); chair(1.6, 3.05, 0); chair(3.4, .55, PI); chair(2.85, 1.1, PI / 2);
    S.steamSrc = [];
    for (const [x, y] of [[1.5, 2.45], [3.48, 1.18]]) { const cu = M(new THREE.CylinderGeometry(.045, .035, .075, 16).rotateX(PI / 2), white, .002); cu.position.set(x, y, TZ + .038); const sau = M(new THREE.CylinderGeometry(.07, .06, .01, 18).rotateX(PI / 2), white, .002); sau.position.set(x, y, TZ + .005);
      const cof = M(new THREE.CircleGeometry(.04, 16), C('#5a3018', '#2a1408'), 0, false); cof.position.set(x, y, TZ + .07); S.steamSrc.push(V3(x, y, TZ + .08)); }
    { const sh = (z) => B(1.6, .22, .035, counterWood, [-1.6, 3.49, z], .004); sh(1.6); sh(2.1); for (const x of [-2.3, -.9]) for (const z of [1.6, 2.1]) B(.03, .16, .12, iron, [x, 3.53, z - .07], .002);
      const bookC = ['#8a3a2a', '#2a5a7a', '#d8b060', '#3a6a4a', '#7a5a8a', '#c86a3a'];
      for (let k = 0; k < 11; k++) { const h2 = .18 + (k * 37 % 7) * .012; const bk = B(.035, .15, h2, C(bookC[k % 6], hex(bookC[k % 6]).multiplyScalar(.35).getStyle()), [-2.25 + k * .04, 3.47, 1.62 + h2 / 2], .002); if (k === 10) bk.rotation.x = .25; }
      MCK.plant(-1.5, 3.47, 1.62, .45, 3172, { pot: '#e8e0d0', h: .45, leaf: .12 }); MCK.plant(-1.0, 3.47, 2.12, .4, 3173, { pot: '#c86a4a', h: .4, leaf: .11 });
      for (let k = 0; k < 4; k++) { const cu = M(new THREE.CylinderGeometry(.04, .035, .09, 14).rotateX(PI / 2), C(['#f4c8d0', '#a8e0c4', '#f4dc8a', '#f6f2ea'][k], '#6a6660'), .002); cu.position.set(-2.2 + k * .14, 3.47, 2.17); } }
    S.plants = [MCK.plant(4.05, 3.15, 0, 1.6, 3174, { pot: '#d8d2c4', h: .9, leaf: .22, stems: 12 }), MCK.plant(-3.3, 2.95, CH, .45, 3175, { h: .4, leaf: .1 })];
    S.plants.push(MCK.plant(4.1, -3.15, 0, 1.1, 3176, { pot: '#2f7a6a', h: .8, leaf: .2 }));
    { const rx = -4.2, ry = -2.9; const pole = M(new THREE.CylinderGeometry(.02, .02, 1.8, 8).rotateX(PI / 2), bentM, .003); pole.position.set(rx, ry, .9); const ft = M(new THREE.CylinderGeometry(.2, .22, .03, 16).rotateX(PI / 2), bentM, .003); ft.position.set(rx, ry, .015);
      for (let k = 0; k < 4; k++) { const a = k * PI / 2, hk = M(new THREE.CylinderGeometry(.01, .01, .2, 6).rotateX(PI / 2), bentM, .002); hk.position.set(rx + Math.cos(a) * .07, ry + Math.sin(a) * .07, 1.75); hk.rotation.set(-Math.sin(a) * .9, Math.cos(a) * .9, 0); }
      const coat = M(new THREE.CapsuleGeometry(.14, .55, 4, 10).rotateX(PI / 2), C('#c8a060', '#5a4020', '#8a6a3a'), .004); coat.position.set(rx + .08, ry, 1.35); coat.scale.y = .6; const scarf = M(new THREE.TorusGeometry(.08, .025, 6, 14), C('#c8303a', '#4a0e12'), .002); scarf.position.set(rx - .06, ry, 1.66); scarf.rotation.y = PI / 2;
      const us = M(new THREE.CylinderGeometry(.11, .1, .5, 14, 1, true).rotateX(PI / 2), brass, .003); us.material = dbl(brass); us.position.set(-3.75, -3.2, .25);
      for (const [dx, col] of [[-.03, '#2a3a5a'], [.04, '#e8c030']]) { const ub = M(new THREE.CylinderGeometry(.03, .012, .7, 8).rotateX(PI / 2), C(col, '#101010'), .003); ub.position.set(-3.75 + dx, -3.2, .55); ub.rotation.y = dx * 3; const hd = M(new THREE.TorusGeometry(.04, .009, 6, 10, PI), iron, .002); hd.position.set(-3.75 + dx + .04, -3.2, .92); hd.rotation.x = PI / 2; } }
    NC(SK.sign(.62, .86, posterT('straw'), V3(-.4, 3.54, 2.15), V3(0, -1, 0))); NC(SK.sign(.62, .86, posterT('jazz'), V3(.5, 3.54, 2.2), V3(0, -1, 0))); NC(SK.sign(.4, .56, posterT('lostcat'), V3(-3.85, FY0 + .1, 1.95), V3(0, 1, 0)));
    for (const [x, n] of [[-.4, 0], [.5, 1]]) B(.68, .02, .92, C('#2a2420', '#0a0806'), [x, 3.562, n ? 2.2 : 2.15], .003);
    { const cork = texCanvas(512, 384, (c, w, h) => { const r = rng(3177); c.fillStyle = '#b8864e'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 20000, .14, r);
        const fl = ['YOGA IN THE PARK', 'PIANO LESSONS', 'ROOM FOR RENT', 'BOOK SWAP SAT', 'BAND NEEDS DRUMS']; fl.forEach((t2, i) => { c.save(); c.translate(70 + (i % 3) * 150, 90 + Math.floor(i / 3) * 170); c.rotate((r() - .5) * .2); c.fillStyle = ['#fff8e0', '#e0f0ff', '#ffe0e8', '#f0ffe0', '#ffffff'][i]; c.fillRect(-60, -70, 130, 150); MCK.label(c, t2, 5, -40, 13, { color: '#2a2a2a', max: 120 }); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(60,60,60,.5)'; c.fillRect(-45, -15 + k * 16, 90 - (k % 2) * 20, 3); } c.fillStyle = ['#d8303a', '#3a6ac8', '#e8a030'][i % 3]; c.beginPath(); c.arc(5, -66, 7, 0, 7); c.fill(); c.restore(); });
        c.strokeStyle = '#6a4220'; c.lineWidth = 14; c.strokeRect(0, 0, w, h); });
      NC(SK.sign(1.0, .75, cork, V3(2.6, 3.54, 1.9), V3(0, -1, 0))); }
    // pendant lamps: enamel domes (cream) on cords; warm bulbs (bloom layer); point lights
    S.pend = [];
    for (const [x, y, k] of [[-.45, -1.62, 1], [.35, -1.62, 1], [1.15, -1.62, 1], [-3.9, .2, .8], [-3.9, 1.6, .8], [2.5, 1.8, .7]]) { const g0 = new THREE.Group(); g0.position.set(x, y, CZ); scene.add(g0);
      const cd = M(new THREE.CylinderGeometry(.004, .004, 1.1, 4).rotateX(PI / 2), iron, 0, false); cd.position.z = -.55; g0.add(cd);
      const dm = M(new THREE.SphereGeometry(.16, 20, 10, 0, PI * 2, 0, PI / 2.2).rotateX(PI / 2), dbl(C('#f4ead4', '#8a7a60', '#c8b898', .3)), .004); dm.position.z = -1.18; g0.add(dm);
      const cap = M(new THREE.CylinderGeometry(.03, .04, .05, 10).rotateX(PI / 2), brass, .002); cap.position.z = -1.04; g0.add(cap);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), flatM('#fff0c8', 1.3)); bulb.position.z = -1.2; bulb.layers.enable(2); g0.add(bulb);
      const L = new THREE.PointLight(0xffc890, .7 * k, 4.2, 1.7); L.position.set(x, y, CZ - 1.3); scene.add(L); S.pend.push([g0, L, k, bulb]); }
    // ceiling fan over the room centre
    { const fg = new THREE.Group(); fg.position.set(1.6, .4, CZ - .45); scene.add(fg); const rod = M(new THREE.CylinderGeometry(.015, .015, .4, 6).rotateX(PI / 2), brass, .002); rod.position.z = .22; fg.add(rod);
      const hub = M(new THREE.CylinderGeometry(.09, .07, .1, 14).rotateX(PI / 2), brass, .003); fg.add(hub); const blades = new THREE.Group(); fg.add(blades);
      for (let k = 0; k < 4; k++) { const bl = M(new THREE.BoxGeometry(.6, .12, .012), counterWood, .003); bl.position.set(Math.cos(k * PI / 2) * .38, Math.sin(k * PI / 2) * .38, -.02); bl.rotation.z = k * PI / 2; bl.rotation.x = .15; blades.add(bl); }
      S.fan = blades; NC(fg); }
    // steam from the espresso wand and the two cups (sprites)
    S.steam = [...S.steamSrc.map(p => [p, .6]), [S.wandTip, 1]].map(([p, k], si) => Array.from({ length: 10 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: MCK.soft, color: hex('#f4f2ee'), transparent: true, opacity: 0, depthWrite: false })); scene.add(sp); return { sp, p, k, ph: i / 10, si }; })).flat();
    // ---------------------------------------------------------------- lights: the sun through the window (key), sky fill, room bounce
    const SUN = V3(-.35, -.85, .42).normalize();   // toward the sun: low, from the street side, a touch from -X (left in the master)
    const sun = new THREE.DirectionalLight(0xffd29a, 2.6); sun.position.copy(V3(0, -1, 1.2).addScaledVector(SUN, 24)); sun.target.position.set(0, -1, 0); scene.add(sun.target);
    sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 4, far: 50 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun);
    const sky = new THREE.HemisphereLight(0xbfd2e8, 0x6a4a34, .42); scene.add(sky);
    const fill = new THREE.DirectionalLight(0xc8dcf0, .35); fill.position.set(.5, -10, 3); scene.add(fill);
    const back = new THREE.DirectionalLight(0xffe0c0, .25); back.position.set(-8, 6, 4); scene.add(back);
    S.L = { sun, sky, fill, back };
    S.opp = [opp, oppN]; S.sky1 = sky1; S.glassM = glassM;
    S.CLK = CLK; S.TX = TX; S.TY = TY; S.TZ = TZ; S.doorG = doorG; S.bellG = bellG;
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { root: api.root, group: api.root, menu: S.menu, MENU: { items: MENU_ITEMS.map(a => a[0]), water: 8, tally: TALLY.slice() }, lights: S.L };
  T.anchors = {
    table: V3(S.TX, S.TY, S.TZ), tableTop: S.TZ,
    seats: {   // seat point (hip on the seat), facing direction
      ben: [V3(-.5, -.72, .48), V3(0, -1, 0)], kirito: [V3(.3, -.72, .48), V3(0, -1, 0)], haru: [V3(1.1, -.72, .48), V3(0, -1, 0)],
      girlA: [V3(-.5, -2.55, .48), V3(0, 1, 0)], girlB: [V3(.3, -2.55, .48), V3(0, 1, 0)], girlC: [V3(1.1, -2.55, .48), V3(0, 1, 0)] },
    drinks: [V3(-.5, -1.92, .76), V3(.32, -1.9, .76), V3(1.08, -1.94, .76), V3(-.62, -1.36, .76), V3(1.2, -1.33, .76)], water: V3(.3, -1.34, .76),
    menuHold: V3(.3, -1.08, 1.06), menuRest: V3(.3, -1.25, .77),
    doorOutside: V3(-2.55, -4.5, 0), doorInside: V3(-2.55, -2.7, 0), doorHinge: V3(-3.0, -3.5, 0), doorHandle: V3(-2.26, -3.5, 1.05),
    standByTable: V3(1.8, -1.3, 0), clock: S.CLK.clone(), window: V3(1.25, -3.5, 1.6), counter: V3(-3.4, .4, 1.02), bell: V3(-2.75, -3.3, 2.36) };
  T.cams = {   // [position, target, lens, dof focus metres]
    s010: [V3(-.3, 3.25, 1.95), V3(-2.4, -3.4, 1.05), 22, 5.6],         // wide from the back corner: door far left, window left, table centre, counter
    s011: [V3(-2.55, -7.4, 1.35), V3(-2.4, -3.5, 1.2), 30, 3.9],      // outside the door on the sidewalk, looking in (Kirito at doorOutside)
    s012: [V3(3.15, .95, 1.62), V3(0, -1.9, .95), 24, 3.4],         // reverse: over the arrival spot at the table end onto the table of six
    s013: [V3(2.6, -2.15, 1.35), V3(-.9, -1.5, 1.2), 26, 2.7],       // medium diagonal from the booth end: Kirito centre (menu shield), Haru right, girls left, clock behind
    s014: [V3(-.05, -.5, 1.45), V3(.3, -1.08, 1.03), 35, .7],          // insert over his shoulder onto the menu
    s015: [V3(2.25, -2.35, 1.32), V3(.55, -.9, 1.02), 30, 2.3] };      // two-shot from the booth end: Kirito left, Haru screen right, the water glass
  T.env = () => { const u = S.u; scene.background = hex('#c8d6e6').lerp(hex('#0e1424'), u); scene.fog = new THREE.FogExp2(hex('#b8c6d6').lerp(hex('#101624'), u), .012); };
  T.timeOfDay = u => { u = clamp(u, 0, 1); S.u = u; const L = S.L;
    L.sun.intensity = 2.6 * (1 - ss(u / .7)); L.sun.color.set('#ffd29a').lerp(hex('#ff8a4a'), clamp(u * 1.6, 0, 1));
    L.sky.intensity = lerp(.42, .07, u); L.sky.color.set('#bfd2e8').lerp(hex('#3a4a80'), u); L.fill.intensity = lerp(.35, .02, u); L.back.intensity = lerp(.25, .05, u); L.fill.color.set('#c8dcf0').lerp(hex('#5a6aa8'), u);
    S.pend.forEach(([, Lp, k]) => { Lp.intensity = lerp(.7, 1.7, u) * k; }); S.caseL.intensity = lerp(.5, .9, u);
    S.opp[0].material.color.setScalar(lerp(.95, .25, u)); S.opp[1].material.opacity = ss((u - .35) / .5); S.sky1.material.color.set('#b8c4d4').lerp(hex('#1a2238'), u);
    const on = u > .62; S.lamps.forEach(([b, Lp]) => { b.material.color.set(on ? '#ffd890' : '#4a4a46'); on ? b.layers.enable(2) : b.layers.disable(2); Lp.intensity = on ? 2.2 : 0; });
    S.cars.forEach(c0 => c0.lights(u > .5)); S.glassM.color.set('#d8ecf4').lerp(hex('#3a4660'), u); S.glassM.opacity = lerp(.18, .3, u); T.env(); };
  T.clock = h => { S.hours = h; const hh = h % 12, mm = (h * 60) % 60;
    S.hHand.rotation.set(0, 0, 0); S.hHand.rotation.x = -hh / 12 * PI * 2; S.mHand.rotation.x = -mm / 60 * PI * 2; S.sHand.rotation.x = -((h * 3600) % 60) / 60 * PI * 2; };
  T.door = a => { S.door = clamp(a, 0, 1); S.doorG.rotation.z = S.door * 95 / 180 * PI; };
  T.water = v => { S.water.visible = !!v; };
  T.drinks = lv => { S.shakes.forEach((sh, i) => { const v = clamp(lv[i] ?? 1, 0, 1); sh.fill.scale.z = Math.max(.02, v); sh.fill.position.z = .025 + .075 * v; sh.cream.visible = v > .7; sh.ch.visible = v > .7; }); };
  // menu placement: item side (local +Y) faces `facing`, text up ~ `up`
  T.menuAt = (centre, facing, up = V3(0, 0, 1)) => { const y = facing.clone().normalize(), x = V3().crossVectors(y, up).normalize(), z = V3().crossVectors(x, y).normalize();
    S.menu.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); S.menu.position.copy(centre); S.menu.updateMatrixWorld(true); return S.menu; };
  T.menuAtHand = (hand, facing, side = 'R', up) => { T.menuAt(V3(), facing, up); const g = S.menu.userData.grip[side].clone().applyQuaternion(S.menu.quaternion); S.menu.position.copy(hand).sub(g); S.menu.updateMatrixWorld(true); return S.menu; };
  T.menuOnTable = () => { S.menu.position.set(.3, -1.25, .77 + .004); S.menu.quaternion.setFromEuler(new THREE.Euler(PI / 2, 0, 0)); S.menu.updateMatrixWorld(true); };
  T.menuItem = i => { const v = (170 + i * 92) / 1020, u = 160 / 720; return V3((.5 - u) * .236, .004, (.5 - v) * .336).applyMatrix4(S.menu.matrixWorld); };
  T.live = t => {
    S.sHand.rotation.x = -((S.hours * 3600 + Math.floor(t)) % 60) / 60 * PI * 2;
    S.fan.rotation.z = t * 2.2;
    S.pend.forEach(([g0], i) => { g0.rotation.x = .01 * Math.sin(t * .8 + i); g0.rotation.y = .008 * Math.cos(t * .6 + i * 1.7); });
    S.plants.forEach((p, i) => p.sway(t + i * 3, .012));
    S.caseGlow.scale.y = 1 + .01 * Math.sin(t * 40);
    S.bellG.rotation.x = .35 * S.door + .06 * S.door * Math.sin(t * 9);
    // cars: lane at y -9.4 to +X and y -12 to -X, 14 m/s, looping over 60 m (seeded offsets)
    S.cars.forEach((c0, i) => { const dir = i % 2 ? -1 : 1, span = 64, x = (((t * 11 + i * 23) % span) - span / 2) * dir; c0.root.position.set(x, dir > 0 ? -9.4 : -12.0, -.12); c0.root.rotation.z = dir > 0 ? 0 : PI; });
    for (const s of S.steam) { const life = 2.4, q = ((t / life + s.ph) % 1 + 1) % 1, a = q * life; s.sp.position.set(s.p.x + .03 * Math.sin(a * 2 + s.si) * a, s.p.y + .02 * Math.cos(a * 1.6 + s.si), s.p.z + .12 * a * s.k);
      const k = (.03 + .07 * q) * s.k; s.sp.scale.set(k, k * 1.4, 1); s.sp.material.opacity = .22 * Math.min(1, q * 5) * (1 - q) ** 1.6; } };
  T.update = T.live;
  T.timeOfDay(0); T.clock(16.5); T.door(0); T.menuOnTable(); T.live(0);
  return T;
}
