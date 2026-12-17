// sets/classroom_hall.js: classroom_hall, the school corridor outside class 2-B with the VENDING MACHINE Kirito hides behind (c03_s016, s018;
// film/monk_crush/shots/BIBLE.md §4). Include sets/tartarus/kit.js and sets/monk_city_kit.js first. Optional: include src/interiors/Rooms.js
// before this file and the classroom behind the door glass is the engine's classroom preset (its own lights removed); without it a painted
// classroom card stands behind the door. Everything is invented: the "Droplet" machine and its drinks, the clubs on the notice board.
//
// Clutter list (written first, from real school corridors):
//   corridor shell: speckled vinyl tiles with a waxed shine (soft mirror), black heel scuffs, a worn path down the middle; walls two-tone (sage
//     green dado to 1.1 m with a rubber kick strip, cream above, a dark green stripe); an acoustic tile ceiling with fluorescent troffers
//     (one flickers), sprinkler heads, a smoke detector, a speaker grille, an exit sign with a running figure.
//   +Y wall: the class 2-B sliding door (frame, door glass with wired-glass grid, a pull handle, a class plate sticking out), steel lockers in two
//     banks (vents, numbers, combination dials, stickers, a dent, one door ajar with a gym bag), a cork notice board with invented club flyers
//     (one corner flutters), a wall clock, the VENDING MACHINE in a niche by a wall pilaster (the hiding gap between them), three sorting bins.
//   -Y wall: four big windows (aluminium frames, opening top lights, sills with a plant and a forgotten textbook), cast-iron radiators under them,
//     a fire-hose cabinet, a drinking fountain, a mop bucket with a yellow wet-floor sign.
//   vending machine: a lit product window with 4 rows of cans and bottles (invented labels), price strips and lit selection buttons, a coin and
//     note panel with a red price display, the dispensing flap and tray (drop(t0): a can thunks into the tray, the flap swings, the machine shudders),
//     a lit header, side panel art, scuffs and stickers, a plinth; the gap at its right side hides Kirito (only his sneakers poke out).
//   outside the windows (parallax): a school-yard tree near the glass, a row of trees, the gym roof and far houses, the sky.
//   light: the bright fluorescent top light is the key (cool white, from above); the window daylight lies in warm patches on the floor and rims
//     the cast from -Y; the machine glow; true blacks inside the hiding gap and under the radiators.
//   live (deterministic in t): one troffer flickers, dust motes in the window light, the tree outside sways, a flyer corner flutters, the clock's
//     second hand, the machine's compressor shimmer and glow pulse; drop(t0).
//   depth layers (s018, looking +X+Y): 1 the window side radiator and floor patches, 2 the girl's mark and the machine, 3 the lockers and notice
//     board, 4 the far corridor end with the stairwell door, 5 the windows' trees and sky.
//
// Plan (Z up, metres): floor z 0, ceiling 3.0; corridor x -7..7, y -1.6..1.6. Machine: x 0..1.0, back to the wall at y 1.6, front at y .78
//   (selection buttons at z 1.0, tray at z .22..36). Pilaster x 1.5..1.8 (y 1.3..1.6). Hiding gap x 1.0..1.5. Door to 2-B at x -3.7..-2.7.
// API: const CH = buildClassroomHall(); CH.root; CH.update(t) (= CH.live); CH.env(); CH.drop(t0) (the can lands at t0: thunk; call before update);
//   CH.anchors; CH.cams ([pos, target, lens, focus]).
function buildClassroomHall() {
  const PI = Math.PI, R = rng(3301), C = SK.col, Mt = SK.mat, { rep, B } = SK;
  const S = { tDrop: 1e9 };
  const api = SK.build('classroom_hall', root => {
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    const FX0 = -7, FX1 = 7, FY = 1.6, CZ = 3.0, FW = FX1 - FX0;
    // ---------------------------------------------------------------- painted textures
    const vinylT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3302), n = 4, s = w / n; c.fillStyle = '#7a7466'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (r() - .5) * 10, alt = (i + j) % 2; c.fillStyle = alt ? `rgb(${206 + v},${200 + v},${184 + v})` : `rgb(${190 + v},${196 + v},${186 + v})`; c.fillRect(i * s + 1, j * s + 1, s - 2, s - 2);
        for (let k = 0; k < 900; k++) { c.fillStyle = ['rgba(80,74,64,.55)', 'rgba(150,140,120,.5)', 'rgba(255,255,255,.5)', 'rgba(110,130,120,.4)'][k % 4]; c.fillRect(i * s + r() * s, j * s + r() * s, 1 + r() * 3, 1 + r() * 2); } }   // speckle
      for (let i = 0; i < 26; i++) { c.strokeStyle = 'rgba(20,18,16,.5)'; c.lineWidth = 2 + r() * 2; c.beginPath(); const x = r() * w, y = r() * h, a = r() * 7; c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 10, x + Math.cos(a + .5) * 40, y + Math.sin(a + .5) * 18); c.stroke(); } });   // heel marks
    const wearT = texCanvas(1400, 320, (c, w, h) => { const r = rng(3303); c.clearRect(0, 0, w, h); for (let x = 0; x < w; x += 12) { const gg = c.createRadialGradient(x, h / 2 + (r() - .5) * 40, 2, x, h / 2, 80); gg.addColorStop(0, 'rgba(90,80,60,.14)'); gg.addColorStop(1, 'rgba(90,80,60,0)'); c.fillStyle = gg; c.fillRect(x - 80, 0, 160, h); } });
    const wallT = texCanvas(512, 512, (c, w, h) => { const r = rng(3304); c.fillStyle = '#efe6d0'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 9000, .04, r); for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(80,70,50,.12)'; c.lineWidth = 1; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 5; i++) { x += (r() - .5) * 20; y += r() * 14; c.lineTo(x, y); } c.stroke(); } for (let i = 0; i < 12; i++) { c.fillStyle = 'rgba(120,110,90,.12)'; c.fillRect(r() * w, r() * h, 6 + r() * 10, 2); } });
    const dadoT = texCanvas(512, 256, (c, w, h) => { const r = rng(3305); c.fillStyle = '#8fae94'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 8000, .06, r); MCK.grime(c, w, h, r, 1, '40,60,40'); MCK.scratches(c, w, h, r, 80, 'rgba(255,255,255,.3)'); for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(230,230,220,.55)'; c.fillRect(r() * w, h * .6 + r() * h * .4, 3 + r() * 9, 2 + r() * 4); } });   // bag-bump chips
    const ceilT = texCanvas(512, 512, (c, w, h) => { const r = rng(3306), s = w / 4; c.fillStyle = '#f0ece2'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { for (let k = 0; k < 300; k++) { c.fillStyle = 'rgba(120,110,95,.35)'; c.fillRect(i * s + r() * s, j * s + r() * s, 1.5, 1.5); } if (r() < .12) { const gg = c.createRadialGradient(i * s + s / 2, j * s + s / 2, 4, i * s + s / 2, j * s + s / 2, s * .5); gg.addColorStop(0, 'rgba(170,140,80,.4)'); gg.addColorStop(1, 'rgba(170,140,80,0)'); c.fillStyle = gg; c.fillRect(i * s, j * s, s, s); } }   // a water stain
      c.fillStyle = '#c8c4ba'; for (let i = 0; i <= 4; i++) { c.fillRect(i * s - 3, 0, 6, h); c.fillRect(0, i * s - 3, w, 6); } });
    const lockerT = texCanvas(256, 1024, (c, w, h) => { const r = rng(3307); c.fillStyle = '#4a7aa8'; c.fillRect(0, 0, w, h); const gg = c.createLinearGradient(0, 0, w, 0); gg.addColorStop(0, 'rgba(255,255,255,.08)'); gg.addColorStop(.5, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(10,20,40,.6)'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); for (const y0 of [60, h - 200]) for (let k = 0; k < 6; k++) { c.fillStyle = '#16202e'; c.fillRect(60, y0 + k * 18, w - 120, 8); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(60, y0 + k * 18 + 8, w - 120, 2); }   // vents
      c.fillStyle = '#e8e4d8'; c.fillRect(w / 2 - 40, 230, 80, 40); MCK.scratches(c, w, h, r, 70, 'rgba(220,235,255,.35)'); MCK.grime(c, w, h, r, .8, '20,30,40'); });
    const corkT = texCanvas(1024, 600, (c, w, h) => { const r = rng(3308); c.fillStyle = '#b8864e'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 50000, .16, r);
      const fl = [['SCIENCE CLUB', '#e0f0ff', 'volcano day thursday'], ['CHOIR TRYOUTS', '#ffe0e8', 'sing anything'], ['LOST: BLUE UMBRELLA', '#fff8e0', 'it has a duck handle'], ['SPORTS DAY', '#e8ffe0', 'teams by height'], ['ART CLUB', '#f4e8ff', 'bring an apron'], ['BAKE SALE', '#ffeccc', 'friday, room 2-B'], ['CHESS CLUB', '#ffffff', 'every lunch, quietly']];
      fl.forEach(([t2, bg, sub], i) => { c.save(); c.translate(110 + (i % 4) * 250 + (r() - .5) * 30, 150 + Math.floor(i / 4) * 290 + (r() - .5) * 30); c.rotate((r() - .5) * .16); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-92, -112, 196, 236); c.fillStyle = bg; c.fillRect(-98, -118, 196, 236);
        MCK.label(c, t2, 0, -80, 20, { color: '#1a1a1a', max: 180 }); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(40,40,40,.45)'; c.fillRect(-80, -40 + k * 18, 160 - (k % 3) * 30, 4); } MCK.label(c, sub, 0, 90, 14, { color: '#333', weight: 'normal', max: 180 });
        c.fillStyle = ['#d8303a', '#3a6ac8', '#e8a030', '#2a9a5a'][i % 4]; c.beginPath(); c.arc(0, -110, 9, 0, 7); c.fill(); c.restore(); });
      c.strokeStyle = '#7a5a30'; c.lineWidth = 22; c.strokeRect(0, 0, w, h); });
    // ---------------------------------------------------------------- materials
    const wallM = Mt(rep(wallT, 4, 1), '#a8a090', { mid: '#ccc4b0' }), dado = Mt(rep(dadoT, 6, 1), '#5a7460', { mid: '#7a947e' }), stripe = C('#2e5a44', '#0e1e16', '#1e3a2c');
    const alu = Mt(SK.T.metal('#c8ccd0', 3309), '#6a7078', { mid: '#9aa0a8', rim: .3 }), steel = Mt(SK.T.metal('#9aa2aa', 3310), '#4a525a', { mid: '#6a727a', rim: .3 }), dark = C('#1e2228', '#07080a', '#111418');
    const rubber = C('#2a2a2c', '#0a0a0b'), cream = C('#f4ecd8', '#9a927e', '#c8c0aa'), lockM = Mt(lockerT, '#26405a', { mid: '#365878', rim: .25 }), woodDoor = Mt(rep(SK.T.wood('#b8865a', 3311, 3), 1, 2), '#6a4a34', { mid: '#94704e' });
    const glassM = new THREE.MeshBasicMaterial({ color: hex('#d8e8f0'), transparent: true, opacity: .16, depthWrite: false });
    // ---------------------------------------------------------------- floor (waxed: a soft mirror), wear path, ceiling
    MCK.wetGround({ x0: FX0, x1: FX1, y0: -FY, y1: FY, z: 0, tex: vinylT, tile: 1.2, shade: '#8a867a', mid: '#a8a496', opacity: .93, mirrorColor: 0x707070, res: 1024,
      mask: (c, w, h) => { const r = rng(3312); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${.04 + r() * .06})`; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 60, 2 + r() * 4, 0, 0, 7); c.fill(); } } });   // wax streaks (faint)
    { const wm = Mt(wearT, '#8a867a', { mid: '#a8a496' }); wm.transparent = true; wm.depthWrite = false; const wp = new THREE.Mesh(new THREE.PlaneGeometry(FW, 1.4), wm); wp.position.set(0, -.1, .003); wp.renderOrder = -1; NC(wp); scene.add(wp); }
    NC(plane(FW, 2 * FY, Mt(rep(ceilT, 7, 1.6), '#a8a498', { mid: '#ccc8bc' }), V3(0, 0, CZ), V3(0, 0, -1), V3(0, 1, 0)));
    // ---------------------------------------------------------------- walls (both sides): cream + sage dado + stripe + rubber kick strip; end walls
    // walls are built in pieces around the openings (windows on -Y, the class door on +Y)
    const WINX = [-5.6, -3.2, -.8, 1.6, 4.0].map(c => [c - .95, c + .95]), DOORX = [-3.7, -2.7];
    const gaps = (spans) => { const out = []; let x = FX0; for (const [a, b] of spans) { if (a > x) out.push([x, a]); x = b; } if (x < FX1) out.push([x, FX1]); return out; };
    for (const s of [-1, 1]) { const y = s * FY, yw = y + s * .05;
      if (s < 0) { B(FW, .1, .95, wallM, [0, yw, .475], .006); B(FW, .1, CZ - 2.55, wallM, [0, yw, (2.55 + CZ) / 2], .006); for (const [a, b] of gaps(WINX)) B(b - a, .1, 1.6, wallM, [(a + b) / 2, yw, 1.75], .006);
        NC(B(FW, .02, .9, dado, [0, y + .01, .45], .003)); NC(B(FW, .03, .04, stripe, [0, y + .015, .92], .003)); }
      else { for (const [a, b] of gaps([DOORX])) B(b - a, .1, CZ, wallM, [(a + b) / 2, yw, CZ / 2], .006); B(DOORX[1] - DOORX[0], .1, CZ - 2.15, wallM, [(DOORX[0] + DOORX[1]) / 2, yw, (2.15 + CZ) / 2], .006);
        for (const [a, b] of gaps([DOORX])) { NC(B(b - a, .02, 1.1, dado, [(a + b) / 2, y - .01, .55], .003)); NC(B(b - a, .03, .05, stripe, [(a + b) / 2, y - .015, 1.12], .003)); } }
      NC(B(FW, .025, .1, rubber, [0, y - s * .013, .05], .003)); }
    for (const x of [FX0, FX1]) B(.1, 2 * FY, CZ, wallM, [x + Math.sign(x) * .05, 0, CZ / 2], .006);
    // far end (+X): a stairwell door with a round window and push bar; near end (-X): a corridor opening into darkness
    { const dx = FX1 - .06; B(.06, 1.2, 2.2, Mt(rep(SK.T.metal('#5a7a6a', 3313), 1, 1), '#2a3a32', { mid: '#3e5248', rim: .2 }), [dx, .2, 1.1], .005); const rw = M(new THREE.CircleGeometry(.18, 24), glassM, 0); rw.position.set(dx - .035, .2, 1.65); rw.rotation.y = -PI / 2; NC(rw);
      B(.05, .9, .06, steel, [dx - .05, .2, 1.0], .003); const ex = SK.sign(.36, .16, texCanvas(256, 112, (c, w, h) => { c.fillStyle = '#1e9a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.arc(70, 26, 11, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.beginPath(); c.moveTo(66, 42); c.lineTo(58, 70); c.lineTo(38, 92); c.moveTo(58, 70); c.lineTo(80, 88); c.moveTo(64, 48); c.lineTo(88, 58); c.moveTo(64, 48); c.lineTo(42, 58); c.stroke(); c.beginPath(); c.moveTo(130, 56); c.lineTo(220, 56); c.moveTo(200, 36); c.lineTo(222, 56); c.lineTo(200, 76); c.stroke(); }), V3(dx - .04, .2, 2.5), V3(-1, 0, 0), true); NC(ex); }
    // ---------------------------------------------------------------- -Y side: windows, radiators, sills, fountain, hose cabinet, mop bucket + wet-floor sign
    const WIN = [-5.6, -3.2, -.8, 1.6, 4.0], WW = 1.9, W0 = .95, W1 = 2.55;
    { for (const cx of WIN) { const y = -FY;
        for (const x of [cx - WW / 2, cx + WW / 2]) B(.06, .12, W1 - W0, alu, [x, y + .02, (W0 + W1) / 2], .004);
        for (const z of [W0, W1, 2.05]) B(WW, .12, .06, alu, [cx, y + .02, z], .004); B(.05, .1, W1 - W0, alu, [cx, y + .02, (W0 + W1) / 2], .003);
        for (const [x0, x1] of [[cx - WW / 2, cx], [cx, cx + WW / 2]]) { const gp = plane(x1 - x0 - .05, W1 - W0 - .05, glassM, V3((x0 + x1) / 2, y + .02, (W0 + W1) / 2), V3(0, 1, 0)); gp.renderOrder = 7; NC(gp); }
        B(WW + .1, .26, .04, cream, [cx, y + .1, W0 - .02], .004);   // sill
        // cast-iron radiator under the window: fins, pipes, valve
        const rx0 = cx - .7; for (let k = 0; k < 16; k++) B(.05, .14, .55, C('#e8e4da', '#7a766c', '#b8b4aa', .2), [rx0 + k * .09, y + .18, .4], .003);
        B(1.5, .04, .04, C('#e8e4da', '#7a766c'), [cx + .02, y + .18, .7], .002); const vl = M(new THREE.CylinderGeometry(.03, .03, .06, 10).rotateX(PI / 2), C('#c8302a', '#4a0e0a'), .002); vl.position.set(cx + .8, y + .18, .2); }
      // the gaps between windows are wall; plants and a book on sills
      MCK.plant(-3.5, -1.45, W0, .45, 3314, { pot: '#c86a4a', h: .35, leaf: .1 }); MCK.plant(1.9, -1.45, W0, .5, 3315, { pot: '#e8e4d8', h: .4, leaf: .11 });
      { const bk = B(.2, .27, .03, C('#c8402a', '#4a1008'), [-.6, -1.48, W0 + .015], .002); bk.rotation.z = .3; const bk2 = B(.19, .26, .02, C('#2a6ac8', '#0a1a4a'), [-.58, -1.47, W0 + .04], .002); bk2.rotation.z = .1; }
      // fountain between windows 2 and 3
      { const fx = -2.0, fy = -FY + .22; B(.42, .34, .5, steel, [fx, fy, .7], .004); const bowl = M(new THREE.CylinderGeometry(.16, .12, .06, 16).rotateX(PI / 2), steel, .003); bowl.position.set(fx, fy - .02, .98); B(.05, .05, .1, steel, [fx + .1, fy - .02, 1.02], .002); B(.08, .2, .45, steel, [fx, fy + .06, .22], .003); }
      // fire-hose cabinet
      { const hx = 2.8, hy = -FY + .1; B(.6, .16, .8, C('#c8302a', '#4a0a08', '#8a1a16', .3), [hx, hy, 1.35], .005); NC(SK.sign(.4, .12, texCanvas(256, 80, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); MCK.label(c, 'FIRE HOSE', w / 2, h / 2, 34, { color: '#c8302a' }); }), V3(hx, hy + .085, 1.55), V3(0, 1, 0))); const hw = M(new THREE.TorusGeometry(.18, .045, 8, 20), C('#e8d8b0', '#6a5a3a'), .003); hw.position.set(hx, hy + .1, 1.25); hw.rotation.x = PI / 2; }
      // mop bucket and wet-floor sign by window 1
      { const mb = M(new THREE.CylinderGeometry(.2, .17, .32, 16).rotateX(PI / 2), C('#e8c030', '#5a4a10', '#a88a20', .3), .004); mb.position.set(-5.0, -1.15, .2); const wr = B(.3, .2, .12, C('#e8c030', '#5a4a10'), [-5.0, -1.15, .42], .003); void wr;
        const mh = M(new THREE.CylinderGeometry(.015, .015, 1.3, 6).rotateX(PI / 2), C('#c8b080', '#5a4a30'), .002); mh.position.set(-5.05, -1.1, .9); mh.rotation.x = .2;
        const wfT = texCanvas(256, 360, (c, w, h) => { c.fillStyle = '#f4d030'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; MCK.label(c, 'CAREFUL', w / 2, 40, 34, { color: '#1a1a1a' }); MCK.label(c, 'WET FLOOR', w / 2, 80, 28, { color: '#1a1a1a' }); c.beginPath(); c.moveTo(w / 2, 120); c.lineTo(w / 2 + 90, 300); c.lineTo(w / 2 - 90, 300); c.closePath(); c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; c.stroke();
          c.beginPath(); c.arc(w / 2 + 10, 175, 10, 0, 7); c.fill(); c.lineWidth = 8; c.beginPath(); c.moveTo(w / 2 + 5, 190); c.lineTo(w / 2 - 15, 240); c.lineTo(w / 2 - 40, 255); c.moveTo(w / 2 - 15, 240); c.lineTo(w / 2 + 20, 265); c.moveTo(w / 2, 200); c.lineTo(w / 2 + 30, 215); c.stroke(); });
        const wfm = Mt(wfT, '#8a7a2a', { mid: '#c8b040' }); for (const s of [-1, 1]) { const p = M(new THREE.BoxGeometry(.3, .02, .62), wfm, .004); p.position.set(-4.4, -1.0 + s * .1, .31); p.rotation.x = s * .17; p.rotation.z = .5; } } }
    // outside: a near tree (3D foliage clumps), a far tree row card, the gym roof and houses card, sky
    { const trunk = M(new THREE.CylinderGeometry(.14, .2, 5, 10).rotateX(PI / 2), C('#5a4636', '#1a120c', '#3a2c20'), .006); trunk.position.set(-1.5, -4.2, 2.0); NC(trunk);
      S.leaves = []; const lm = [C('#6a9a4a', '#1e3a18', '#3e6a2e'), C('#7aaa52', '#2a4a1c', '#4e7a36'), C('#5a8a44', '#183216', '#36602a')];
      for (let k = 0; k < 22; k++) { const lf = M(new THREE.IcosahedronGeometry(.6 + R() * .4, 1), lm[k % 3], .006); lf.position.set(-1.5 + (R() - .5) * 4.4, -4.2 + (R() - .5) * 1.6, 3.4 + R() * 1.8); NC(lf); S.leaves.push([lf, lf.position.clone(), R() * 7]); }
      const rowT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3316); c.clearRect(0, 0, w, h); for (let x = -20; x < w; x += 40 + r() * 40) { c.fillStyle = `rgb(${70 + r() * 30},${110 + r() * 30},${70 + r() * 20})`; c.beginPath(); c.arc(x, h * .55, 40 + r() * 30, 0, 7); c.fill(); c.beginPath(); c.arc(x + 25, h * .45, 30 + r() * 20, 0, 7); c.fill(); } c.fillStyle = '#7a9a6a'; c.fillRect(0, h * .6, w, h * .4); });
      MCK.card(40, 10, rowT, V3(0, -16, 4), V3(0, 1, 0), .95, true);
      const gymT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3317); c.clearRect(0, 0, w, h); c.fillStyle = '#b8a890'; c.fillRect(w * .2, h * .45, w * .5, h * .55); c.fillStyle = '#6a7a8a'; c.beginPath(); c.moveTo(w * .18, h * .47); c.quadraticCurveTo(w * .45, h * .15, w * .72, h * .47); c.fill();
        for (let x = 0; x < w * .2; x += 50) { c.fillStyle = `rgb(${180 + r() * 40},${170 + r() * 30},${150 + r() * 30})`; c.fillRect(x, h * (.55 + r() * .15), 44, h); c.fillStyle = '#8a5a4a'; c.beginPath(); c.moveTo(x - 4, h * .58); c.lineTo(x + 22, h * .42); c.lineTo(x + 48, h * .58); c.fill(); } });
      MCK.card(60, 15, gymT, V3(0, -30, 6), V3(0, 1, 0), .95, true); }
    // ---------------------------------------------------------------- +Y side: class door, lockers, notice board, clock, bins, pilaster, VENDING MACHINE
    // class 2-B sliding door (x -3.7..-2.7), frame, wired glass window, pull handle, the projecting class plate
    { const dx0 = -3.7, dx1 = -2.7, y = FY - .02, cx = (dx0 + dx1) / 2;
      B(.08, .14, 2.15, woodDoor, [dx0 - .04, y, 1.075], .004); B(.08, .14, 2.15, woodDoor, [dx1 + .04, y, 1.075], .004); B(dx1 - dx0 + .16, .14, .08, woodDoor, [cx, y, 2.19], .004);
      for (const [x0, x1, z0, z1] of [[dx0, -3.35, 0, 2.1], [-2.85, dx1, 0, 2.1], [-3.35, -2.85, 0, 1.15], [-3.35, -2.85, 1.95, 2.1]]) B(x1 - x0, .05, z1 - z0, woodDoor, [(x0 + x1) / 2, y - .06, (z0 + z1) / 2], .005);
      const wireT = texCanvas(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(60,60,60,.55)'; c.lineWidth = 2; for (let k = 0; k < w; k += 22) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k, h); c.stroke(); c.beginPath(); c.moveTo(0, k); c.lineTo(w, k); c.stroke(); } });
      const gw = plane(.5, .8, new THREE.MeshBasicMaterial({ map: wireT, transparent: true, depthWrite: false, color: hex('#d8e4ea') }), V3(cx + .1, y - .09, 1.55), V3(0, -1, 0)); gw.renderOrder = 8; NC(gw);
      const gh = plane(.5, .8, new THREE.MeshBasicMaterial({ color: hex('#000000') }), V3(cx + .1, y - .055, 1.55), V3(0, -1, 0)); NC(gh); S.doorHole = gh;
      B(.04, .03, .25, steel, [dx0 + .1, y - .1, 1.0], .002);
      const plT = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2e5a44'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); MCK.label(c, '2-B', w / 2, h / 2, 74, { color: '#1a1a1a' }); });
      for (const s of [-1, 1]) NC(SK.sign(.34, .17, plT, V3(dx1 + .2, y - .2 + s * .012, 2.55), V3(s, 0, 0))); B(.02, .4, .2, cream, [dx1 + .2, y - .2, 2.55], .003); }
    // what is behind the door glass: the engine's classroom preset when Rooms.js is included, else a painted classroom card
    if (typeof interiors !== 'undefined') { const room = interiors.createRoom({ type: 'classroom', seed: 417, time: 'day', detail: 'high' }); const lights = []; room.root.traverse(o => { if (o.isLight) lights.push(o); }); lights.forEach(l => l.parent.remove(l));
      room.root.position.set(-3.2, FY + 4.12, 0); room.root.rotation.z = 0; NC(room.root); scene.add(room.root); S.doorHole.visible = false;
      const cl = new THREE.PointLight(0xfff4e0, 3, 9, 1.4); cl.position.set(-3.2, FY + 3, 2.6); scene.add(cl); }
    else { const clsT = texCanvas(512, 512, (c, w, h) => { const r = rng(3318); c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a4a3a'; c.fillRect(40, 60, 430, 180); for (let k = 0; k < 6; k++) { c.fillStyle = '#c8a070'; c.fillRect(40 + k * 75, 330 + (k % 2) * 30, 60, 30); c.fillStyle = '#5a6470'; c.fillRect(48 + k * 75, 360 + (k % 2) * 30, 8, 70); } SK.noise(c, w, h, 5000, .05, r); });
      NC(MCK.card(2.6, 2.6, clsT, V3(-3.0, FY + 1.6, 1.4), V3(0, -1, 0), .9)); S.doorHole.visible = false; }
    // steel lockers: two banks along +Y (x -6.6..-4.1 and 2.1..6.6), 0.36 wide, 1.85 tall; numbers, dials, stickers, a dent, one ajar
    S.ajar = null;
    const lockerBank = (x0, n, n0) => { for (let k = 0; k < n; k++) { const x = x0 + k * .36 + .18, y = FY - .25, num = n0 + k;
      B(.36, .46, .12, dark, [x, y, .06], .003);   // plinth
      const body = B(.355, .46, 1.73, steel, [x, y, .12 + .865], .004); void body;
      const door = new THREE.Group(); door.position.set(x - .17, y - .235, .14); scene.add(door); const dm = B(.33, .02, 1.68, lockM, [.165, 0, .84], .004); door.add(dm);
      const nt = SK.sign(.07, .035, texCanvas(96, 48, (c, w, h) => { c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, w, h); MCK.label(c, String(num), w / 2, h / 2, 30, { color: '#1a1a1a' }); }), V3(.165, -.012, 1.42), V3(0, -1, 0)); door.add(nt); NC(nt);
      const dial = M(new THREE.CylinderGeometry(.025, .025, .015, 16), C('#1a1a1c', '#050505'), .002); dial.position.set(.27, -.02, .95); door.add(dial); const hd = B(.03, .03, .1, steel, [.27, -.025, .8], .002); door.add(hd);
      if (k % 5 === 2) { const st = SK.sign(.08, .08, texCanvas(64, 64, (c, w, h) => { c.fillStyle = ['#ff7aa0', '#7ad0ff', '#ffd040'][num % 3]; c.beginPath(); c.arc(32, 32, 30, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(24, 26, 4, 0, 7); c.arc(40, 26, 4, 0, 7); c.fill(); c.lineWidth = 4; c.beginPath(); c.arc(32, 36, 10, .3, PI - .3); c.stroke(); }), V3(.1, -.012, 1.15), V3(0, -1, 0)); door.add(st); NC(st); }
      if (num === n0 + 5 && n0 === 31) { door.rotation.z = -.55; S.ajar = door; const bag = M(new THREE.CapsuleGeometry(.12, .25, 4, 10).rotateZ(PI / 2), C('#c8302a', '#4a0e0a', '#8a1e1a'), .004); bag.position.set(x, y - .05, .3); }
      NC(door); } };
    lockerBank(-6.6, 7, 11); lockerBank(3.3, 9, 31);
    // notice board between the door and the left locker bank (x -4.0..-4.0 + 0), above the dado; pins; a fluttering flyer corner
    { NC(SK.sign(1.4, .82, corkT, V3(-1.9, FY - .03, 1.75), V3(0, -1, 0))); B(1.46, .03, .88, C('#7a5a30', '#2a1a08'), [-1.9, FY - .015, 1.75], .004);
      const flapT = texCanvas(64, 64, (c, w, h) => { c.fillStyle = '#ffe0e8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(40,40,40,.4)'; c.fillRect(8, 20, 40, 4); });
      const flap = new THREE.Mesh(new THREE.PlaneGeometry(.12, .12), new THREE.MeshBasicMaterial({ map: flapT, side: THREE.DoubleSide })); flap.geometry.translate(.06, -.06, 0); flap.position.set(-1.58, FY - .045, 1.62); flap.rotation.x = PI / 2; NC(flap); scene.add(flap); S.flap = flap; }
    // wall clock above the notice board
    const CLK = V3(-1.9, FY - .04, 2.55);
    { const faceT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#fbf8f0'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); for (let k = 0; k < 60; k++) { const a = k / 60 * PI * 2, r0 = k % 5 ? 112 : 100; c.strokeStyle = '#222'; c.lineWidth = k % 5 ? 2 : 5; c.beginPath(); c.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); c.lineTo(128 + Math.sin(a) * 120, 128 - Math.cos(a) * 120); c.stroke(); } for (let k = 1; k <= 12; k++) { const a = k / 12 * PI * 2; MCK.label(c, String(k), 128 + Math.sin(a) * 82, 128 - Math.cos(a) * 82, 22, { color: '#1a1a1a' }); } });
      const face = new THREE.Mesh(new THREE.CircleGeometry(.17, 40), Mt(faceT, '#d8d4c8', { mid: '#ece8dc' })); face.position.copy(CLK); face.rotation.x = PI / 2; NC(face); scene.add(face);
      const rim = M(new THREE.TorusGeometry(.18, .018, 8, 40), C('#2a2a2c', '#08080a'), .003); rim.position.copy(CLK); rim.rotation.x = PI / 2; NC(rim);
      const hand = (len, wd, col, dy) => { const g0 = new THREE.Group(); g0.position.set(CLK.x, CLK.y - dy, CLK.z); scene.add(g0); const hm = new THREE.Mesh(new THREE.BoxGeometry(wd, .004, len), flatM(col)); hm.position.z = len / 2 - .02; g0.add(hm); return g0; };
      S.hh = hand(.1, .012, '#141414', .006); S.mh = hand(.15, .008, '#141414', .009); S.sh = hand(.15, .003, '#c8302a', .012); S.hh.rotation.y = (10.3 / 12) * PI * 2; S.mh.rotation.y = .3 * PI * 2; }
    // three sorting bins by the pilaster's far side
    for (const [k, col, lab] of [[0, '#2a6ac8', 'PAPER'], [1, '#e8c030', 'CANS'], [2, '#2a8a4a', 'OTHER']]) { const bx = 1.95 + k * .38 + .1, by = FY - .25; B(.34, .4, .62, C(col, hex(col).multiplyScalar(.35).getStyle(), hex(col).multiplyScalar(.65).getStyle(), .25), [bx, by - .02, .31], .004); B(.36, .42, .04, C('#e8e4d8', '#6a6660'), [bx, by - .02, .64], .003);
      NC(SK.sign(.26, .08, texCanvas(128, 40, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); MCK.label(c, lab, w / 2, h / 2, 22, { color: col }); }), V3(bx, by - .225, .5), V3(0, -1, 0))); }
    // the wall pilaster that makes the hiding gap
    B(.3, .3, CZ, wallM, [1.65, FY - .15, CZ / 2], .006); NC(B(.32, .32, 1.1, dado, [1.65, FY - .15, .55], .003)); NC(B(.32, .32, .1, rubber, [1.65, FY - .15, .05], .003));
    // ---------------------------------------------------------------- the VENDING MACHINE (x 0..1.0, y .78..1.58)
    const VX = .5, VY0 = .78, VY1 = 1.58, VH = 1.83, VD = VY1 - VY0;
    const vend = new THREE.Group(); scene.add(vend); S.vend = vend;
    { const add = m => { vend.add(m); return m; };
      const sideT = texCanvas(512, 1024, (c, w, h) => { const r = rng(3320); const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#2a7ad0'); gg.addColorStop(1, '#1a4a90'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
        for (let k = 0; k < 7; k++) { c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(w * (.3 + r() * .5), h * (.2 + k * .1), 30 + r() * 30, 40 + r() * 30, 0, 0, 7); c.fill(); }   // bubbles
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(w / 2, h * .28); c.bezierCurveTo(w * .78, h * .44, w * .72, h * .6, w / 2, h * .6); c.bezierCurveTo(w * .28, h * .6, w * .22, h * .44, w / 2, h * .28); c.fill();   // the drop logo
        MCK.label(c, 'DROPLET', w / 2, h * .72, 86, { color: '#fff', track: 6 }); MCK.label(c, 'ice cold, always', w / 2, h * .79, 34, { color: '#d8ecff', weight: 'normal' });
        MCK.scratches(c, w, h, r, 120, 'rgba(255,255,255,.3)'); MCK.grime(c, w, h, r, 1.1, '10,20,40'); c.fillStyle = '#f4d040'; c.save(); c.translate(w * .2, h * .9); c.rotate(-.2); c.fillRect(-50, -18, 100, 36); MCK.label(c, 'NO KICKING', 0, 0, 16, { color: '#1a1a1a' }); c.restore(); });
      const sideM = Mt(sideT, '#1a3a6a', { mid: '#2a5a9a', rim: .3 }), shellM = C('#2a6ac0', '#0e2448', '#1a4a88', .3);
      for (const s of [-1, 1]) { const sp = add(B(.04, VD, VH, shellM, [VX + s * .48, (VY0 + VY1) / 2, .08 + VH / 2], .006)); void sp; const art = plane(VD - .04, VH - .1, sideM, V3(VX + s * .502, (VY0 + VY1) / 2, .08 + VH / 2), V3(s, 0, 0)); NC(art); vend.add(art); }
      add(B(1.0, VD, .06, shellM, [VX, (VY0 + VY1) / 2, VH + .05], .005)); add(B(.98, VD, .1, dark, [VX, (VY0 + VY1) / 2, .05], .004)); add(B(.92, .04, VH, shellM, [VX, VY1 - .02, .08 + VH / 2], .004));
      // lit header
      const hdT = texCanvas(512, 96, (c, w, h) => { const gg = c.createLinearGradient(0, 0, w, 0); gg.addColorStop(0, '#4aa8ff'); gg.addColorStop(1, '#2a6ad0'); c.fillStyle = gg; c.fillRect(0, 0, w, h); MCK.label(c, 'DROPLET', w * .4, h / 2, 54, { color: '#fff', track: 6 }); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(w * .82, h * .18); c.bezierCurveTo(w * .88, h * .5, w * .86, h * .78, w * .82, h * .8); c.bezierCurveTo(w * .78, h * .78, w * .76, h * .5, w * .82, h * .18); c.fill(); });
      const hd = SK.sign(.9, .17, hdT, V3(VX, VY0 - .005, VH - .03), V3(0, -1, 0), true); NC(hd); vend.add(hd); S.vendGlow = [hd];
      // product window: back light panel, 4 shelves x 6 drinks (3D cans/bottles), price strips with lit buttons
      const pwx0 = VX - .44, pwx1 = VX + .2, pwz0 = .92, pwz1 = VH - .16, pwc = (pwx0 + pwx1) / 2;
      const backT = texCanvas(256, 512, (c, w, h) => { const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#f4fbff'); gg.addColorStop(1, '#c8e4f8'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
      const bp = SK.sign(pwx1 - pwx0, pwz1 - pwz0, backT, V3(pwc, VY0 + .32, (pwz0 + pwz1) / 2), V3(0, -1, 0), true); NC(bp); bp.material.color.setScalar(.85); vend.add(bp); S.vendGlow.push(bp);
      const drinkCols = [['#c8302a', '#fff'], ['#f4d040', '#2a2a2a'], ['#2a9a5a', '#fff'], ['#f4f0e6', '#2a6ac8'], ['#7a3aa0', '#fff'], ['#e8803a', '#fff'], ['#3a3a3a', '#e8c030'], ['#a8d8f0', '#1a4a8a']];
      const canT = drinkCols.map(([bg, fg], i) => texCanvas(128, 128, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.beginPath(); c.arc(w / 2, h * .45, 22 + (i % 3) * 4, 0, 7); c.fill(); c.fillStyle = bg; c.beginPath(); c.arc(w / 2 + 6, h * .42, 10, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(w * .18, 0, 6, h); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(w * .8, 0, 14, h); }));
      for (let row = 0; row < 4; row++) { const z = pwz0 + .04 + row * (pwz1 - pwz0) / 4;
        add(B(pwx1 - pwx0, .32, .012, steel, [pwc, VY0 + .17, z - .006], .002));
        for (let k = 0; k < 6; k++) { const x = pwx0 + .055 + k * (pwx1 - pwx0 - .11) / 5, di = (row * 3 + k) % 8, bottle = (row + k) % 3 === 0;
          const g2 = bottle ? new THREE.LatheGeometry([[0, 0], [.028, 0], [.03, .01], [.03, .12], [.014, .17], [.012, .2]].map(([a, b]) => new THREE.Vector2(a, b)), 14).rotateX(PI / 2) : new THREE.CylinderGeometry(.03, .03, .12, 14).rotateX(PI / 2).translate(0, 0, .06);
          const dm = M(g2, Mt(canT[di], '#5a5a60', { mid: '#9a9aa0', rim: .4 }), .002); dm.position.set(x, VY0 + .12, z); vend.add(dm);
          const bt = new THREE.Mesh(new THREE.BoxGeometry(.035, .01, .016), flatM(k % 4 === 1 ? '#ff5a4a' : '#ffe8a0', 1.1)); bt.position.set(x, VY0 - .006, z - .028); bt.layers.enable(2); vend.add(bt); } }
      const glass = plane(pwx1 - pwx0, pwz1 - pwz0, glassM, V3(pwc, VY0 - .01, (pwz0 + pwz1) / 2), V3(0, -1, 0)); glass.renderOrder = 7; NC(glass); vend.add(glass);
      add(B(pwx1 - pwx0 + .04, .03, .03, steel, [pwc, VY0 - .005, pwz0 - .015], .002)); add(B(pwx1 - pwx0 + .04, .03, .03, steel, [pwc, VY0 - .005, pwz1 + .015], .002));
      // the front fascia below the window and the right control column
      const facT = texCanvas(512, 512, (c, w, h) => { const r = rng(3321); c.fillStyle = '#2a6ac0'; c.fillRect(0, 0, w, h); MCK.scratches(c, w, h, r, 90, 'rgba(255,255,255,.3)'); MCK.grime(c, w, h, r, 1.2, '10,20,40'); c.fillStyle = 'rgba(160,210,255,.9)'; c.fillRect(0, h * .05, w, 10); MCK.label(c, 'COLD', w * .2, h * .12, 26, { color: '#d8ecff' }); });
      const fac = SK.sign(.92, .82, facT, V3(VX, VY0 - .006, .5), V3(0, -1, 0)); NC(fac); vend.add(fac);
      const colT = texCanvas(160, 640, (c, w, h) => { c.fillStyle = '#d8dce0'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1c'; c.fillRect(20, 40, 120, 50); c.fillStyle = '#ff3a2a'; c.font = 'bold 40px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.fillText('120', w / 2, 80);
        c.fillStyle = '#2a2a2c'; c.fillRect(60, 140, 40, 70); c.fillStyle = '#888'; c.fillRect(76, 150, 8, 50); c.fillStyle = '#2a2a2c'; c.fillRect(25, 260, 110, 22); MCK.label(c, 'COINS', w / 2, 125, 16, { color: '#333' }); MCK.label(c, 'NOTES', w / 2, 300, 16, { color: '#333' });
        c.fillStyle = '#9aa0a8'; c.beginPath(); c.arc(w / 2, 400, 26, 0, 7); c.fill(); c.fillStyle = '#4a4e54'; c.beginPath(); c.arc(w / 2, 400, 12, 0, 7); c.fill(); MCK.label(c, 'RETURN', w / 2, 446, 14, { color: '#333' }); c.fillStyle = '#1a1a1c'; c.fillRect(30, 520, 100, 70); SK.noise(c, w, h, 3000, .08, rng(3322)); });
      const col = SK.sign(.2, .8, colT, V3(VX + .34, VY0 - .008, 1.45), V3(0, -1, 0)); NC(col); vend.add(col); add(B(.24, .03, .86, steel, [VX + .34, VY0 + .005, 1.45], .003));
      // dispensing tray and flap (the flap hinges at its top edge, swings inward)
      add(B(.62, .02, .2, dark, [VX - .12, VY0 + .12, .29], .003)); add(B(.62, .12, .02, dark, [VX - .12, VY0 + .06, .19], .003)); add(B(.68, .04, .04, steel, [VX - .12, VY0 - .015, .4], .002)); add(B(.68, .04, .04, steel, [VX - .12, VY0 - .015, .17], .002));
      const flapG = new THREE.Group(); flapG.position.set(VX - .12, VY0 - .01, .385); vend.add(flapG); const fpm = C('#3a4a5e', '#0c1018', '#1e2836', .4); fpm.transparent = true; fpm.opacity = .62; const fp = B(.6, .015, .2, fpm, [0, 0, -.1], .003); flapG.add(fp); NC(flapG); S.flapG = flapG;
      const can = M(new THREE.CylinderGeometry(.03, .03, .12, 14).rotateZ(PI / 2), Mt(canT[0], '#5a5a60', { mid: '#9a9aa0', rim: .4 }), .002); vend.add(can); can.visible = false; NC(can); S.can = can;
      // a dent and a sticker on the front fascia, a cable to the wall socket
      const st = SK.sign(.1, .1, texCanvas(64, 64, (c, w, h) => { c.fillStyle = '#ff7aa0'; c.beginPath(); c.arc(32, 32, 30, 0, 7); c.fill(); MCK.label(c, '♥', 32, 34, 36, { color: '#fff' }); }), V3(VX - .3, VY0 - .009, .72), V3(0, -1, 0)); NC(st); vend.add(st);
      const cab = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(VX - .4, VY1, .2), V3(VX - .5, VY1 + .01, .05), V3(VX - .7, VY1 - .01, .02), V3(-.4, FY - .02, .3)]), 16, .008, 5), dark, 0, false); NC(cab);
      const sock = B(.08, .02, .12, cream, [-.4, FY - .01, .32], .002); void sock; }
    const vendL = new THREE.PointLight(0xc8e4ff, 1.0, 2.6, 1.8); vendL.position.set(VX - .1, VY0 - .45, 1.3); scene.add(vendL); S.vendL = vendL;
    // ---------------------------------------------------------------- ceiling: troffers (one flickers), sprinklers, detector, speaker
    S.tubes = [];
    for (const x of [-5.4, -2.7, 0, 2.7, 5.4]) { NC(B(1.24, .62, .08, C('#e8e8e4', '#8a8a86'), [x, .1, CZ - .04], .004));
      const df = new THREE.Mesh(new THREE.PlaneGeometry(1.14, .54), flatM('#f4f8fa', 1.25)); df.position.set(x, .1, CZ - .085); df.rotation.x = PI; df.layers.enable(2); NC(df); scene.add(df);
      for (let k = 0; k < 4; k++) NC(B(1.14, .01, .01, C('#c8c8c4', '#6a6a66'), [x, .1 - .2 + k * .133, CZ - .09], 0));
      const L = new THREE.PointLight(0xf0f6ff, .9, 6, 1.3); L.position.set(x, .1, CZ - 1.0); scene.add(L); S.tubes.push([df, L]); }
    for (const x of [-4, -1.3, 1.4, 4.1]) { const sp = M(new THREE.CylinderGeometry(.02, .03, .04, 8).rotateX(PI / 2), steel, .001); sp.position.set(x, -.5, CZ - .02); NC(sp); }
    { const sd = M(new THREE.CylinderGeometry(.07, .07, .04, 18).rotateX(PI / 2), cream, .002); sd.position.set(.9, .6, CZ - .02); NC(sd); const spk = M(new THREE.CylinderGeometry(.14, .14, .02, 20).rotateX(PI / 2), C('#d8d4ca', '#6a665c'), .002); spk.position.set(-4.0, .6, CZ - .01); NC(spk); }
    // dust motes in the window light (floor-to-sill band in front of the windows)
    S.motes = []; for (let i = 0; i < 260; i++) S.motes.push({ base: V3(-6 + R() * 12, -1.5 + R() * 2.2, .2 + R() * 2.4), ph: R() * 7, sp: .03 + R() * .05 });
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(S.motes.length * 3), 3));
    S.moteP = new THREE.Points(mg, new THREE.PointsMaterial({ map: MCK.soft, color: hex('#fff2d0'), size: .014, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); S.moteP.frustumCulled = false; NC(S.moteP); scene.add(S.moteP);
    // ---------------------------------------------------------------- lights: fluorescent top key (soft, from above), window sun (patches on the floor, rim), fill
    const key = new THREE.DirectionalLight(0xf0f4f8, .9); key.position.set(.5, .3, 12); key.target.position.set(0, 0, 0); scene.add(key.target); scene.add(key);
    const sun = new THREE.DirectionalLight(0xffe2b0, 2.2); const SUN = V3(.35, -.75, .55).normalize(); sun.position.copy(V3(0, 0, 1).addScaledVector(SUN, 20)); sun.target.position.set(0, 0, 1); scene.add(sun.target);
    sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 6, bottom: -6, near: 4, far: 40 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun);
    const hemi = new THREE.HemisphereLight(0xe8eef4, 0x8a8478, .55); scene.add(hemi);
    S.L = { key, sun, hemi }; S.CLK = CLK;
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { root: api.root, group: api.root, lights: S.L };
  T.anchors = { machineFront: V3(.4, .74, 0), buttons: V3(.3, .74, 1.0), tray: V3(.38, .74, .3), hideSpot: V3(1.22, 1.2, 0), hideFacing: V3(0, -1, 0), sneakerPeek: V3(1.18, .9, 0),
    girlMark: V3(-.95, .3, 0), girlFacing: V3(1, .25, 0).normalize(), classDoor: V3(-3.2, 1.5, 0), noticeBoard: V3(-1.9, 1.56, 1.75), clock: S.CLK.clone(), lockers: V3(4.0, 1.3, 0), corridorEnd: V3(6.8, .2, 0) };
  T.cams = {
    s018: [V3(-2.4, -1.3, 1.45), V3(.45, .85, .95), 30, 3.4],   // medium: the girl waves at the machine; the hiding gap and the sneakers at frame right
    s016: [V3(-3.1, -1.35, 1.5), V3(.5, .9, 1.05), 26, 4.0],     // the split-screen panel (a little wider)
    feet: [V3(-.1, -.5, .4), V3(1.1, .95, .15), 32, 1.7],      // insert: the sneakers poking out of the gap, the tray (can thunk)
    corridor: [V3(-6.6, -.9, 1.6), V3(2.0, .6, 1.2), 22, 6.0] }; // the long corridor wide (geography)
  T.env = () => { scene.background = hex('#c8d8e6'); scene.fog = new THREE.FogExp2(hex('#d8dee4'), .008); };
  T.drop = t0 => { S.tDrop = t0; };
  T.live = t => {
    const ft = (Math.sin(t * 53) > .9 || ((t * 1.7) % 5) < .12) ? .25 : 1; S.tubes[3][0].material.color.set('#f4f8fa').multiplyScalar(1.25 * ft); S.tubes[3][1].intensity = .9 * ft;
    const pos = S.moteP.geometry.attributes.position; S.motes.forEach((m, i) => { const a = t * m.sp + m.ph; pos.setXYZ(i, m.base.x + .15 * Math.sin(a * 1.3), m.base.y + .1 * Math.cos(a * .9), m.base.z + .08 * Math.sin(a * 1.7)); }); pos.needsUpdate = true;
    S.leaves.forEach(([lf, p, ph]) => { lf.position.set(p.x + .05 * Math.sin(t * .8 + ph), p.y, p.z + .03 * Math.sin(t * 1.1 + ph)); });
    S.flap.rotation.x = PI / 2 - (.12 + .3 * Math.max(0, Math.sin(t * 2.3)) * (.6 + .4 * Math.sin(t * 7.1)));
    S.sh.rotation.y = (Math.floor(t) % 60) / 60 * PI * 2;
    const pulse = .85 + .03 * Math.sin(t * 3.1); S.vendGlow[1].material.color.setScalar(pulse); S.vendL.intensity = 1.0 * (pulse / .85);
    // the can drop: lands in the tray at tDrop (falls .5 m inside first), two small bounces; the flap swings in and back (damped), the machine shudders
    const a = t - S.tDrop, VX = .5, VY0 = .78; S.can.visible = a > -.04;
    if (S.can.visible) { const zr = .245; let z = zr; if (a < 0) z = zr + 4.9 * a * a * 25; else { const e = Math.exp(-a * 9); z = zr + .03 * Math.abs(Math.sin(a * 22)) * e; } S.can.position.set(VX - .14 + .02 * clamp(a * 4, 0, 1), VY0 + .06, z); S.can.rotation.y = .3 * Math.exp(-Math.max(0, a) * 6) * Math.sin(Math.max(0, a) * 30); }
    S.flapG.rotation.x = a > 0 ? -.55 * Math.exp(-a * 7) * Math.cos(a * 24) * (a < .02 ? a / .02 : 1) : 0;
    const sh = a > 0 && a < .3 ? .004 * Math.exp(-a * 14) * Math.sin(a * 90) : 0; S.vend.position.set(sh, 0, 0); S.vend.rotation.z = sh * 1.5; };
  T.update = T.live;
  T.live(0);
  return T;
}
