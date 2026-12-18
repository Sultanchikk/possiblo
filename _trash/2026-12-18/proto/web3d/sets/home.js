// sets/home.js: set `apartment_home` (film absorb_touch; helper bx-fx). Built in code, all names invented.
// Include in a chunk scene:  //#include sets/home.js   then call once:  homeBuild();
// Kitchen dressing (on by default): homeKitchen(false) hides the breakfast table, chairs, tableware, upper cabinets and the wall clock (group HOME_SET.kitchen.group).
// Several sets in one chunk: every object of this set (lights too) lives under HOME_ROOT; per shot call homeShow(true|false):
//   it toggles the whole set and, when shown, puts this set's background and fog back on the scene. homeOverlay draws nothing while hidden.   (sets background + fog, builds the set and its lights)
// Every frame:  homeLive(t)  before gl.render (animated parts);  after drawing the render to the canvas:  homeOverlay(t)  then  homeGrade(seed).
//   homeOverlay(t): kettle steam (2D, after the render)
// Plan (metres, Z up): front door in the wall y = 0 facing +Y (brass lever at (0.27, 0.07, 1.04)); hall x -0.75..0.75, y 0..5.2, ceiling 2.6; kitchen doorway in the right wall (x = 0.75) at y 1.7..2.6; kitchen to x = 3.6 (window, stove + kettle at (2.26, 3.18)); living room beyond y = 5.2 (TV, sofa).
// Where Kirito stands: hall by the front door: HOME.K = [V3(0.05, 0.75, 0), -PI/2 - 0.25] (faces the door at y = 0); kitchen: x 1.2..3.4, y 0.8..3.4; living room: y > 5.2.
// All other names live inside the closure below, so several sets can be included in one page.
// ---- original notes
// apartment_home (absorb_touch, chunk 2 flashback, age 6): the family's small apartment, morning.
// Clutter list: front door (enamel panel door, brass lever, chain, peephole, scuffs at kid height), hall (oak boards, runner rug,
// wallpaper, skirting, coat hooks with coats, shoes on a mat, a dresser with a drawer, mirror, light switch, family frames),
// kitchen through a doorway (window with a curtain moving, stove with a steaming kettle, fridge with drawings, hanging pans),
// living room at the far end (TV with a cartoon dog flickering, sofa, plant). Light: low warm sun through the kitchen window,
// a shaft with dust across the hall, cool bounce from the hall ceiling. Live: kettle steam, curtain, dust, TV flicker, bird shadow.
// Plan (metres, Z up): front door in the wall y = 0 facing +Y; hall x -0.75..0.75, y 0..5.2, ceiling 2.6;
// kitchen doorway in the right wall (x = 0.75) at y 1.7..2.6, kitchen x 0.75..3.6; living room opening at y = 5.2.
const HOME_SET = await (async () => {
  const ROOT = new THREE.Group(); ROOT.name = 'home'; let BG = null, FOG = null;
  const adopt = (n, attach = true) => { for (const o of scene.children.slice(n)) if (o !== ROOT) ROOT.add(o); if (attach && !ROOT.parent) scene.add(ROOT); };   // everything this set adds goes under ROOT
  const n00 = scene.children.length;
  const KITCHEN = new THREE.Group(); KITCHEN.name = 'kitchen_table';
  const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
  function env() { scene.background = hex('#2a1c14'); scene.fog = new THREE.FogExp2(hex('#c79a6a'), 0.012); BG = scene.background; FOG = scene.fog; }
  const HW = 0.75, HL = 5.2, CH_ = 2.6;
  const R0 = rng(101);
  const wrap = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };

  // ---------------------------------------------------------------- textures
  const TX = {
    boards: texCanvas(1024, 1024, (c, w, h) => { const r = rng(1); for (let i = 0; i < 8; i++) { const y = i * h / 8, base = 150 + r() * 30;
        c.fillStyle = `rgb(${base + 40},${base - 10},${base - 70})`; c.fillRect(0, y, w, h / 8);
        for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(90,50,20,${0.08 + r() * 0.12})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const yy = y + r() * h / 8; c.moveTo(0, yy); c.bezierCurveTo(w * 0.3, yy + (r() - 0.5) * 10, w * 0.6, yy + (r() - 0.5) * 10, w, yy + (r() - 0.5) * 8); c.stroke(); }
        if (r() > 0.4) { const kx = r() * w, ky = y + h / 16; c.fillStyle = 'rgba(80,40,15,0.5)'; c.beginPath(); c.ellipse(kx, ky, 10, 5, 0, 0, 7); c.fill(); }
        c.fillStyle = 'rgba(40,20,8,0.7)'; c.fillRect(0, y, w, 3); const jx = r() * w; c.fillRect(jx, y, 3, h / 8);
        // worn path in the middle
      } const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0.3, 'rgba(255,240,210,0)'); gr.addColorStop(0.5, 'rgba(255,240,210,0.12)'); gr.addColorStop(0.7, 'rgba(255,240,210,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }),
    paper: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#d9c7a4'; c.fillRect(0, 0, w, h); const r = rng(2);
      for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(150,110,70,0.16)'; c.fillRect(x + 28, 0, 8, h); }
      for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(170,90,70,0.28)'; c.beginPath(); const cx = x + 10, cy = y + (x / 64 % 2) * 32 + 16; for (let i = 0; i < 5; i++) { const a = i * 1.2566; c.ellipse(cx + Math.cos(a) * 4, cy + Math.sin(a) * 4, 3.5, 2, a, 0, 7); } c.fill(); }
      for (let i = 0; i < 2000; i++) { c.fillStyle = `rgba(90,60,30,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 2, 2); } }),
    plaster: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#e8dcc4'; c.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() > 0.5 ? 255 : 120},${r() > 0.5 ? 240 : 100},200,${r() * 0.05})`; c.fillRect(r() * w, r() * h, 3, 3); } }),
    door: texCanvas(512, 1024, (c, w, h) => { c.fillStyle = '#ebe3d4'; c.fillRect(0, 0, w, h); const r = rng(4);
      for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(150,120,80,${0.03 + r() * 0.05})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 20, h); c.stroke(); }
      // kid-height scuffs and grubby handprints around the lever
      for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(90,70,50,${0.06 + r() * 0.1})`; c.beginPath(); c.ellipse(w * (0.05 + r() * 0.4), h * (0.48 + r() * 0.12), 6 + r() * 14, 8 + r() * 14, r() * 3, 0, 7); c.fill(); }
      for (let i = 0; i < 18; i++) { c.strokeStyle = `rgba(60,50,40,${0.2 + r() * 0.2})`; c.lineWidth = 2; c.beginPath(); const x = r() * w, y = h * (0.82 + r() * 0.15); c.moveTo(x, y); c.lineTo(x + 10 + r() * 30, y + (r() - 0.5) * 6); c.stroke(); }
      for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(150,120,90,0.6)`; c.beginPath(); c.ellipse(r() * w, r() * h, 3 + r() * 6, 2 + r() * 3, r() * 3, 0, 7); c.fill(); } }),
    rug: texCanvas(512, 1024, (c, w, h) => { c.fillStyle = '#8a2f2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e0b060'; c.lineWidth = 10; c.strokeRect(24, 24, w - 48, h - 48); c.strokeStyle = '#2a3a5a'; c.lineWidth = 6; c.strokeRect(46, 46, w - 92, h - 92);
      for (let y = 120; y < h - 100; y += 150) { c.save(); c.translate(w / 2, y); c.rotate(Math.PI / 4); c.fillStyle = '#d89a4a'; c.fillRect(-50, -50, 100, 100); c.fillStyle = '#2a3a5a'; c.fillRect(-26, -26, 52, 52); c.restore(); }
      const r = rng(5); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 220 : 0},${r() > 0.5 ? 180 : 0},${r() * 0.07})`; c.fillRect(r() * w, r() * h, 2, 2); }
      const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0.35, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(40,10,0,0.25)'); gr.addColorStop(0.65, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#e8d8b8'; for (let x = 0; x < w; x += 8) { c.fillRect(x, 0, 3, 14); c.fillRect(x, h - 14, 3, 14); } }),
    tiles: texCanvas(512, 512, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#e8e2d4' : '#4a5a6a'; c.fillRect(x * 64, y * 64, 64, 64); } c.strokeStyle = 'rgba(60,50,40,0.4)'; c.lineWidth = 2; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }),
    frames: [0, 1, 2].map(k => texCanvas(256, 320, (c, w, h) => { const r = rng(20 + k); c.fillStyle = ['#a8c4d8', '#e8c890', '#b8d0a0'][k]; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(0, h * 0.6, w, h * 0.4);
      for (let i = 0; i < 1 + k; i++) { const x = w * (0.3 + i * 0.25), y = h * 0.62; c.fillStyle = '#1d1628'; c.beginPath(); c.arc(x, y - 70 + i * 16, 24 - i * 4, 0, 7); c.fill(); c.fillRect(x - 4, y - 46 + i * 16, 8, 70 - i * 16); c.fillStyle = ['#7b52dc', '#ffc93a', '#3a6a9a'][i]; c.fillRect(x - 16, y - 46 + i * 16, 32, 44 - i * 10); }
      c.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.1})`; c.fillRect(0, 0, w, h * 0.2); })),
    drawing: texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h); c.lineWidth = 6; c.strokeStyle = '#ffb400'; c.beginPath(); c.arc(60, 60, 30, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { const a = i * 0.785; c.beginPath(); c.moveTo(60 + Math.cos(a) * 40, 60 + Math.sin(a) * 40); c.lineTo(60 + Math.cos(a) * 55, 60 + Math.sin(a) * 55); c.stroke(); }
      c.strokeStyle = '#7b52dc'; c.beginPath(); c.moveTo(80, 220); c.lineTo(120, 140); c.lineTo(160, 220); c.stroke(); c.strokeStyle = '#1d1628'; c.beginPath(); c.arc(120, 120, 20, 0, 7); c.stroke(); c.strokeStyle = '#3a9a4a'; c.beginPath(); c.moveTo(0, 230); c.lineTo(w, 236); c.stroke(); }),
    sky: texCanvas(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe2b0'); gr.addColorStop(0.55, '#fff4dc'); gr.addColorStop(1, '#f0d4a0'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(77);
    // the street across: a row of houses in morning haze, a tree, a lamp post, a parked car
    for (let i = 0; i < 6; i++) { const x = i * 96 - 20, hh = 180 + r() * 90; c.fillStyle = ['#d8bc98', '#c8a888', '#e0cca8', '#bca88c'][i % 4]; c.fillRect(x, h - hh, 90, hh); c.fillStyle = '#9a6a50'; c.beginPath(); c.moveTo(x - 6, h - hh); c.lineTo(x + 45, h - hh - 40); c.lineTo(x + 96, h - hh); c.fill();
      c.fillStyle = 'rgba(90,80,90,0.55)'; for (let f = 0; f < 3; f++) for (let k = 0; k < 2; k++) c.fillRect(x + 14 + k * 40, h - hh + 24 + f * 56, 22, 30); }
    c.fillStyle = 'rgba(255,240,215,0.35)'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#6a8a4a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(330 + Math.cos(i) * 50, 250 + Math.sin(i * 1.7) * 40, 36, 0, 7); c.fill(); } c.fillStyle = '#5a4030'; c.fillRect(325, 280, 14, 140);
    c.fillStyle = '#3a6a9a'; c.beginPath(); c.roundRect(60, h - 70, 150, 50, 14); c.fill(); c.fillStyle = '#2a2a30'; for (const x of [90, 180]) { c.beginPath(); c.arc(x, h - 20, 14, 0, 7); c.fill(); }
    c.fillStyle = '#bfb6a6'; c.fillRect(0, h - 22, w, 22); }),
  };
  TX.tv = new THREE.CanvasTexture(Object.assign(document.createElement('canvas'), { width: 320, height: 240 })); TX.tv.colorSpace = THREE.SRGBColorSpace;
  function drawTV(t) { const c = TX.tv.image.getContext('2d'), w = 320, h = 240; c.fillStyle = '#7ad0ff'; c.fillRect(0, 0, w, h); c.fillStyle = '#5ac060'; c.fillRect(0, h * 0.7, w, h * 0.3);
    // an invented cartoon dog bouncing across (no real show)
    const x = (t * 90) % (w + 120) - 60, y = h * 0.62 - Math.abs(Math.sin(t * 6)) * 40; c.fillStyle = '#f2a040'; c.beginPath(); c.ellipse(x, y, 34, 22, 0, 0, 7); c.fill(); c.beginPath(); c.arc(x + 34, y - 18, 18, 0, 7); c.fill();
    c.fillStyle = '#8a4a10'; c.beginPath(); c.ellipse(x + 26, y - 32, 7, 14, -0.4, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(x + 40, y - 22, 3, 0, 7); c.fill(); c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(w * 0.82, h * 0.2, 22, 0, 7); c.fill();
    c.fillStyle = `rgba(255,255,255,${0.05 + 0.05 * Math.sin(t * 50)})`; for (let yy = 0; yy < h; yy += 4) c.fillRect(0, yy, w, 1); TX.tv.needsUpdate = true; }

  // ---------------------------------------------------------------- materials
  const MT = {
    boards: tmat(wrap(TX.boards, 1, 3), '#6a4428', { mid: '#a07048' }), paper: tmat(wrap(TX.paper, 3, 2), '#7a6448', { mid: '#b09a78' }), plaster: tmat(wrap(TX.plaster, 2, 2), '#8a7a64', { mid: '#c0ae92' }),
    door: tmat(TX.door, '#8e8070', { mid: '#c4b8a6' }), rug: tmat(TX.rug, '#3a1410', { mid: '#6a2420' }), tiles: tmat(wrap(TX.tiles, 4, 4), '#4a4a4a', { mid: '#8a8a88' }),
    trim: toon('#f2ece0', '#9a8e7c', { rimAmt: 0.3, mid: '#cfc4b2' }), wood: toon('#8a5a32', '#3a2010', { rim: '#ffd8a0', rimAmt: 0.5, mid: '#6a4022' }),
    brass: toon('#f0c060', '#6a4010', { rim: '#fff4c8', rimAmt: 1.0, mid: '#b88030' }), steel: toon('#dfe4ea', '#5a6068', { rim: '#ffffff', rimAmt: 1.0, mid: '#9aa2aa' }),
    enamelW: toon('#f6f2ea', '#9a948a', { rim: '#ffffff', rimAmt: 0.6, mid: '#d6d0c4' }), black: toon('#2a2630', '#0c0a10', { rim: '#ffd8a0', rimAmt: 0.6 }), red: toon('#d8463a', '#6a1410', { rim: '#ffd0a0', rimAmt: 0.6 }),
    coatB: toon('#3a5a8a', '#14243a', { rim: '#ffd8a0', rimAmt: 0.7, mid: '#2a446a' }), coatG: toon('#7a8a4a', '#2e3618', { rim: '#ffd8a0', rimAmt: 0.7 }), coatY: toon('#f2c234', '#8a6008', { rim: '#fff0c0', rimAmt: 0.7 }),
    green: toon('#4a8a3a', '#1a3a12', { rim: '#e8ffb0', rimAmt: 0.6 }), pot: toon('#c86a3a', '#5a2410', { rimAmt: 0.5 }), sofa: toon('#5a7a8a', '#22343c', { rim: '#ffd8a8', rimAmt: 0.6, mid: '#40606e' }),
  };
  MT.plaster.side = THREE.DoubleSide;

  // ---------------------------------------------------------------- architecture
  function wallPanel(x0, x1, y0, y1, mat, nx, ny) { // vertical wall from (x0,y0) to (x1,y1), height CH_, facing (nx, ny)
    const L = Math.hypot(x1 - x0, y1 - y0); const p = plane(L, CH_, mat, V3((x0 + x1) / 2, (y0 + y1) / 2, CH_ / 2), V3(nx, ny, 0)); p.castShadow = true; return p; }
  const wallBit = (w, h, c, n) => { const p = plane(w, h, MT.plaster, c, n); p.castShadow = true; return p; };
  function build() {
    // floors
    plane(HW * 2, HL + 0.4, MT.boards, V3(0, HL / 2, 0), V3(0, 0, 1), V3(0, 1, 0));
    plane(2.9, 3.0, MT.tiles, V3(HW + 1.45, 2.1, 0.001), V3(0, 0, 1), V3(0, 1, 0));
    plane(4, 3.5, MT.boards, V3(0.3, HL + 1.75, 0), V3(0, 0, 1), V3(0, 1, 0));
    const rug = plane(0.8, 2.6, MT.rug, V3(0, 2.0, 0.004), V3(0, 0, 1), V3(0, 1, 0)); void rug;
    // ceiling
    const CEILM = toon('#efe2c8', '#b8a688', { rimAmt: 0, mid: '#d8c8a8' }); plane(HW * 2, HL, CEILM, V3(0, HL / 2, CH_), V3(0, 0, -1), V3(0, 1, 0)).castShadow = true;   // up must not be parallel to the normal (else the plane vanishes)
    // left wall (x = -HW) with wallpaper, right wall with the kitchen doorway (y 1.7..2.6)
    wallPanel(-HW, -HW, 0, HL, MT.paper, 1, 0);
    wallPanel(HW, HW, 0, 1.7, MT.paper, -1, 0); wallPanel(HW, HW, 2.6, HL, MT.paper, -1, 0);
    plane(0.9, CH_ - 2.1, MT.paper, V3(HW, 2.15, 2.1 + (CH_ - 2.1) / 2), V3(-1, 0, 0));
    // front wall (y = 0) with the door opening x -0.45..0.45, h 2.05
    plane(HW - 0.45, CH_, MT.paper, V3(-(HW + 0.45) / 2, 0, CH_ / 2), V3(0, 1, 0)); plane(HW - 0.45, CH_, MT.paper, V3((HW + 0.45) / 2, 0, CH_ / 2), V3(0, 1, 0));
    plane(0.9, CH_ - 2.05, MT.paper, V3(0, 0, 2.05 + (CH_ - 2.05) / 2), V3(0, 1, 0));
    // skirting boards and the dado rail
    for (const [x0, x1, y0, y1] of [[-HW, -HW, 0, HL], [HW, HW, 0, 1.7], [HW, HW, 2.6, HL]]) { box(0.02, y1 - y0, 0.12, MT.trim, [x0 + (x0 < 0 ? 0.01 : -0.01), (y0 + y1) / 2, 0.06], 0.003); box(0.02, y1 - y0, 0.03, MT.trim, [x0 + (x0 < 0 ? 0.01 : -0.01), (y0 + y1) / 2, 0.95], 0.002); }
    // door frame (architrave) + the door itself, slightly ajar? closed: the kid has to open it
    for (const x of [-0.5, 0.5]) box(0.1, 0.03, 2.1, MT.trim, [x, 0.015, 1.05], 0.003); box(1.1, 0.03, 0.1, MT.trim, [0, 0.015, 2.1], 0.003);
    const door = M(new RoundedBoxGeometry(0.9, 0.045, 2.05, 3, 0.008), MT.door, 0.004); door.position.set(0, -0.005, 1.025);
    for (const [z, hh] of [[1.55, 0.7], [0.5, 0.7]]) for (const x of [-0.2, 0.2]) { const pn = M(new RoundedBoxGeometry(0.3, 0.012, hh, 2, 0.004), MT.door, 0.002); pn.position.set(x, 0.022, z); }
    // brass lever at adult height 1.02 m, chain, peephole, a kid's step-stool nowhere near (he reaches on tiptoe)
    const plate = M(new RoundedBoxGeometry(0.05, 0.01, 0.22, 3, 0.006), MT.brass, 0.0015); plate.position.set(0.34, 0.025, 1.0);
    const rose = cyl(0.018, 0.035, MT.brass, [0.34, 0.045, 1.04], 0.0015, 24); rose.rotation.x = 0; rose.geometry = new THREE.CylinderGeometry(0.018, 0.02, 0.035, 24); rose.children[0].geometry = rose.geometry;
    const lever = M(new RoundedBoxGeometry(0.15, 0.024, 0.03, 4, 0.01), MT.brass, 0.0015); lever.position.set(0.27, 0.068, 1.04);
    const keyh = new THREE.Mesh(new THREE.CircleGeometry(0.007, 16), flatM('#120a06')); keyh.position.set(0.34, 0.031, 0.94); keyh.lookAt(V3(0.34, 1, 0.94)); scene.add(keyh);
    const peep = cyl(0.012, 0.02, MT.brass, [0, 0.03, 1.55], 0.0015, 16); peep.geometry = new THREE.CylinderGeometry(0.012, 0.012, 0.02, 16); peep.children[0].geometry = peep.geometry;
    for (let i = 0; i < 7; i++) { const lk = M(new THREE.TorusGeometry(0.011, 0.0028, 6, 12), MT.brass, 0.001); lk.position.set(0.3 + 0.012 * i, 0.04, 1.72 - Math.sin(i / 6 * Math.PI) * 0.06); lk.rotation.set(Math.PI / 2, i % 2 ? Math.PI / 2 : 0, 0); }
    // doormat + shoes (adult, child), umbrella stand
    box(0.7, 0.45, 0.015, toon('#8a6a3a', '#3a2a10', { rimAmt: 0.2 }), [0, 0.35, 0.008], 0.003);
    const shoe = (x, y, l, mat, a) => { const sole = M(new RoundedBoxGeometry(l * 1.02, l * 0.4, l * 0.07, 2, l * 0.03), toon('#e8e2d6', '#7a7468', { rimAmt: 0.3 }), 0.002); sole.position.set(x, y, 0.016 + l * 0.035); sole.rotation.z = a; const hole = M(geo(...ellipGeo(l * 0.18, l * 0.12, l * 0.03)), toon('#1a1418', '#0a080a'), 0.001); hole.position.set(x - Math.cos(a) * l * 0.18, y - Math.sin(a) * l * 0.18, 0.016 + l * 0.33); hole.rotation.z = a;
    const s2 = M(new RoundedBoxGeometry(l, l * 0.38, l * 0.32, 3, l * 0.12), mat, 0.003); s2.position.set(x, y, l * 0.16 + 0.016); s2.rotation.z = a; };
    shoe(-0.25, 0.3, 0.29, MT.black, 0.3); shoe(-0.13, 0.32, 0.29, MT.black, 0.15); shoe(0.08, 0.42, 0.17, MT.red, -0.4); shoe(0.18, 0.38, 0.17, MT.red, -0.2); shoe(0.32, 0.28, 0.26, MT.coatB, 0.1);
    cyl(0.11, 0.45, toon('#2a4a5a', '#0e1a20', { rim: '#ffd8a0', rimAmt: 0.6 }), [-0.58, 0.25, 0.225], 0.004, 24);
    for (const [a, col] of [[0.1, MT.black], [-0.12, MT.coatY]]) { const u = M(geo(...capsuleGeo(0.8, 0.02, 0.012)), col, 0.003); u.position.set(-0.58 + a * 0.3, 0.25, 0.1); u.rotation.x = a; }
    // coat hooks on the left wall with coats (dad's blue, mum's green, a tiny yellow raincoat for the 3-year-old)
    box(0.03, 0.9, 0.08, MT.wood, [-HW + 0.015, 0.9, 1.75], 0.003);
    [[0.55, MT.coatB, 1], [0.85, MT.coatG, 0.95], [1.15, MT.coatY, 0.5]].forEach(([y, mat, s]) => { for (const sd of [-1, 1]) { const sl = M(geo(...capsuleGeo(0.55 * s, 0.045 * s, 0.038 * s)), mat, 0.003); segPlace(sl, V3(-HW + 0.12, y + sd * 0.16 * s, 1.68 - 0.02), V3(-HW + 0.14, y + sd * 0.19 * s, 1.68 - 0.55 * s)); } cyl(0.008, 0.06, MT.brass, [-HW + 0.05, y, 1.78], 0.001, 8).rotation.y = 0;
      const coat = M(geo(...ellipGeo(0.09 * s, 0.18 * s, 0.42 * s, 20, 12, (x2, y2, z2) => [x2 * (0.6 + 0.4 * (0.42 * s - z2) / (0.84 * s)), y2 * (0.75 + 0.35 * (0.42 * s - z2) / (0.84 * s)), z2])), mat, 0.004); coat.position.set(-HW + 0.11, y, 1.76 - 0.42 * s);
      const hood = M(geo(...ellipGeo(0.06 * s, 0.11 * s, 0.07 * s)), mat, 0.003); hood.position.set(-HW + 0.09, y, 1.72); });
    // dresser with a drawer (the drawer the gloves live in), mirror, bowl of keys, light switch
    const dr = M(new RoundedBoxGeometry(0.42, 0.9, 0.85, 3, 0.012), MT.wood, 0.004); dr.position.set(-HW + 0.22, 2.4, 0.425);
    for (const z of [0.2, 0.45, 0.7]) { const d2 = M(new RoundedBoxGeometry(0.02, 0.82, 0.2, 2, 0.005), toon('#9a6a3e', '#40220e', { rim: '#ffd8a0', rimAmt: 0.5 }), 0.002); d2.position.set(-HW + 0.435, 2.4, z); const kn = cyl(0.014, 0.025, MT.brass, [-HW + 0.45, 2.4, z], 0.001, 12); kn.rotation.y = Math.PI / 2; }
    const bowl = M(geo(...ellipGeo(0.09, 0.09, 0.035, 20, 10, (x2, y2, z2) => [x2, y2, Math.min(z2, 0.01)])), toon('#5a8ab0', '#1a3a5a', { rim: '#ffffff', rimAmt: 0.6 }), 0.002); bowl.position.set(-HW + 0.22, 2.25, 0.87);
    const mirror = box(0.02, 0.6, 0.8, MT.wood, [-HW + 0.01, 2.4, 1.5], 0.003); void mirror; { const mt = texCanvas(256, 360, (c, w, h) => { let gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e8d6b4'); gr.addColorStop(0.5, '#c8b08a'); gr.addColorStop(1, '#8a7458'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        c.fillStyle = 'rgba(240,232,214,0.8)'; c.fillRect(w * 0.55, h * 0.18, w * 0.3, h * 0.7); c.fillStyle = 'rgba(200,150,90,0.6)'; c.fillRect(w * 0.6, h * 0.5, 10, 14);   // the front door, reflected, blurred
        c.fillStyle = 'rgba(120,50,40,0.5)'; c.fillRect(0, h * 0.9, w, h * 0.1); gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0.15, 'rgba(255,255,255,0)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.32, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
      plane(0.52, 0.72, new THREE.MeshBasicMaterial({ map: mt }), V3(-HW + 0.025, 2.4, 1.5), V3(1, 0, 0)); }
    box(0.006, 0.075, 0.115, MT.enamelW, [HW - 0.003, 0.25, 1.15], 0.001); box(0.006, 0.02, 0.035, toon('#d8d2c4', '#8a8478'), [HW - 0.008, 0.25, 1.15], 0.0008);
    // family photos (invented stickmen family) on the right wall
    TX.frames.forEach((tx, i) => { const y = 3.3 + i * 0.45, z = 1.45 + (i % 2) * 0.18; box(0.02, 0.3, 0.38, MT.wood, [HW - 0.01, y, z], 0.003); plane(0.24, 0.31, new THREE.MeshBasicMaterial({ map: tx }), V3(HW - 0.022, y, z), V3(-1, 0, 0)); });
    // ceiling lamp (off, morning), radiator under the kitchen window
    const lamp = M(geo(...ellipGeo(0.18, 0.18, 0.08, 24, 10, (x2, y2, z2) => [x2, y2, Math.max(z2, -0.02)])), toon('#f6e8c8', '#b09a70', { rimAmt: 0.4 }), 0.003); lamp.position.set(0, 2.5, CH_ - 0.08);
    // ---- kitchen (through the doorway): floor tiles, window with the sun, curtain, stove + kettle, fridge with drawings, counter
    // kitchen end wall x = 3.6 built around the window hole (y 1.6..2.6, z 0.95..2.15)
    wallBit(1.0, CH_, V3(3.6, 1.1, CH_ / 2), V3(-1, 0, 0)); wallBit(1.0, CH_, V3(3.6, 3.1, CH_ / 2), V3(-1, 0, 0));
    wallBit(1.0, 0.95, V3(3.6, 2.1, 0.475), V3(-1, 0, 0)); wallBit(1.0, CH_ - 2.15, V3(3.6, 2.1, 2.15 + (CH_ - 2.15) / 2), V3(-1, 0, 0)); plane(2.85, CH_, MT.plaster, V3(HW + 1.425, 3.6, CH_ / 2), V3(0, -1, 0)); plane(2.85, CH_, MT.plaster, V3(HW + 1.425, 0.6, CH_ / 2), V3(0, 1, 0));
    plane(2.85, 3.0, CEILM, V3(HW + 1.425, 2.1, CH_), V3(0, 0, -1), V3(0, 1, 0)).castShadow = true;
    // window in the far kitchen wall x = 3.6, y 1.6..2.6, z 0.95..2.15: bright sky card behind
    plane(1.6, 1.8, new THREE.MeshBasicMaterial({ map: TX.sky }), V3(3.9, 2.1, 1.55), V3(-1, 0, 0));
    for (const y of [1.55, 2.1, 2.65]) box(0.06, 0.05, 1.3, MT.enamelW, [3.59, y, 1.55], 0.003); for (const z of [0.92, 1.55, 2.18]) box(0.06, 1.15, 0.05, MT.enamelW, [3.59, 2.1, z], 0.003);
    box(0.25, 1.3, 0.04, MT.enamelW, [3.5, 2.1, 0.9], 0.003);
    // plant on the sill
    cyl(0.06, 0.1, MT.pot, [3.48, 2.4, 0.97], 0.003, 16); for (let i = 0; i < 7; i++) { const lf = M(geo(...ellipGeo(0.015, 0.05, 0.11, 10, 6)), MT.green, 0.0015); lf.position.set(3.48, 2.4, 1.1); lf.rotation.set((R0() - 0.5) * 1.2, (R0() - 0.5) * 1.2, R0() * 6); }
    // counter + stove + kettle along the y = 3.6 wall
    const ctr = M(new RoundedBoxGeometry(0.9, 0.6, 0.9, 2, 0.01), toon('#e8e0d0', '#8a8070', { rimAmt: 0.3, mid: '#c0b6a4' }), 0.004); ctr.position.set(3.15, 3.3, 0.45);
    box(0.92, 0.62, 0.04, toon('#6a5a4a', '#2a2018', { rim: '#ffd8a0', rimAmt: 0.6 }), [3.15, 3.3, 0.92], 0.003);
    const stove = M(new RoundedBoxGeometry(0.6, 0.6, 0.92, 2, 0.01), MT.enamelW, 0.004); stove.position.set(2.4, 3.3, 0.46);
    for (const [dx, dy] of [[-0.14, -0.12], [0.14, -0.12], [-0.14, 0.12], [0.14, 0.12]]) { const b2 = cyl(0.08, 0.01, MT.black, [2.4 + dx, 3.3 + dy, 0.925], 0.002, 20); b2.rotation.x = 0; b2.geometry = new THREE.CylinderGeometry(0.08, 0.08, 0.01, 20); b2.geometry.rotateX(Math.PI / 2); b2.children[0].geometry = b2.geometry; }
    for (let i = 0; i < 4; i++) cyl(0.018, 0.03, MT.black, [2.16 + i * 0.16, 3.0, 0.85], 0.002, 12).rotation.x = Math.PI / 2;
    const kp = [[0, 0], [0.1, 0], [0.12, 0.05], [0.11, 0.13], [0.07, 0.17], [0.02, 0.19], [0, 0.19]].map(([x, y]) => new THREE.Vector2(x, y));
    const kg = new THREE.LatheGeometry(kp, 28); kg.rotateX(Math.PI / 2); const kettle = M(kg, toon('#d8463a', '#6a1410', { rim: '#ffe0c0', rimAmt: 1, mid: '#a82a20' }), 0.003); kettle.position.set(2.26, 3.18, 0.93);
    const spout = M(geo(...capsuleGeo(0.12, 0.022, 0.01)), kettle.material, 0.002); spout.position.set(2.32, 3.15, 0.99); spout.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(0.7, -0.5, 0.55).normalize());
    const handle = M(new THREE.TorusGeometry(0.07, 0.012, 8, 20, Math.PI), MT.black, 0.002); handle.position.set(2.26, 3.18, 1.12); handle.rotation.x = Math.PI / 2;
    window.KETTLE_TIP = V3(2.4, 3.06, 1.08);
    const nK = scene.children.length;   // breakfast table, chairs, tableware and the clock go into KITCHEN (optional)
    // breakfast table with two chairs, a checked cloth, cereal bowls, a mug and a jug of milk; upper cabinets; a wall clock at 7:40
    { const cloth = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#f4eee2'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(200,60,50,0.55)'; for (let i = 0; i < 8; i++) { c.fillRect(i * 32, 0, 14, h); c.fillRect(0, i * 32, w, 14); } });
      const top = M(new RoundedBoxGeometry(1.0, 0.75, 0.05, 2, 0.01), toon('#ffffff', '#8a8272', { map: cloth, rimAmt: 0.2, mid: '#d8d0c0' }), 0.003); top.position.set(1.95, 1.75, 0.76);
      for (const dx of [-0.42, 0.42]) for (const dy of [-0.3, 0.3]) box(0.05, 0.05, 0.74, MT.wood, [1.95 + dx, 1.75 + dy, 0.37], 0.002);
      for (const sd of [-1, 1]) { const cx = 1.95 + sd * 0.72; box(0.42, 0.42, 0.04, MT.wood, [cx, 1.75, 0.46], 0.002); for (const dx of [-0.17, 0.17]) for (const dy of [-0.17, 0.17]) box(0.035, 0.035, 0.45, MT.wood, [cx + dx, 1.75 + dy, 0.22], 0.0015);
        box(0.04, 0.42, 0.5, MT.wood, [cx + sd * 0.19, 1.75, 0.72], 0.002); }
      const bowlG = new THREE.LatheGeometry([[0, 0], [0.04, 0], [0.075, 0.04], [0.08, 0.055]].map(([x, y]) => new THREE.Vector2(x, y)), 20); bowlG.rotateX(Math.PI / 2);
      for (const [x, col] of [[1.7, '#ffcf3a'], [2.2, '#7b52dc']]) { const b2 = M(bowlG, toon(col, '#4a3010', { rim: '#ffffff', rimAmt: 0.6 }), 0.0015); b2.position.set(x, 1.75, 0.785); const sp = box(0.012, 0.15, 0.006, MT.steel, [x + 0.05, 1.82, 0.84], 0.001); sp.rotation.x = 0.4; }
      const mug = cyl(0.04, 0.1, toon('#e86a4a', '#6a2010', { rim: '#ffffff', rimAmt: 0.6 }), [1.95, 1.55, 0.835], 0.0015, 16); mug.rotation.x = 0; mug.geometry = new THREE.CylinderGeometry(0.04, 0.04, 0.1, 16); mug.geometry.rotateX(Math.PI / 2); mug.children[0].geometry = mug.geometry;
      const jug = cyl(0.05, 0.18, toon('#f8f6f0', '#9a968c', { rim: '#ffffff', rimAmt: 0.8 }), [2.0, 1.95, 0.875], 0.0015, 16); jug.rotation.x = 0; jug.geometry = new THREE.CylinderGeometry(0.045, 0.055, 0.18, 16); jug.geometry.rotateX(Math.PI / 2); jug.children[0].geometry = jug.geometry;
      for (let i = 0; i < 3; i++) { const cab = M(new RoundedBoxGeometry(0.6, 0.34, 0.7, 2, 0.015), toon('#e8e0d0', '#8a8070', { rimAmt: 0.3, mid: '#c8beac' }), 0.003); cab.position.set(2.15 + i * 0.62, 3.42, 2.05); box(0.12, 0.02, 0.02, MT.brass, [2.15 + i * 0.62, 3.24, 1.78], 0.001); }
      const clk = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#fbf6ea'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = '#2a2a2a'; c.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); }
        c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.cos(-Math.PI / 2 + 7.67 / 12 * 6.283) * 30, 64 + Math.sin(-Math.PI / 2 + 7.67 / 12 * 6.283) * 30); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.cos(-Math.PI / 2 + 40 / 60 * 6.283) * 46, 64 + Math.sin(-Math.PI / 2 + 40 / 60 * 6.283) * 46); c.stroke(); });
      plane(0.3, 0.3, new THREE.MeshBasicMaterial({ map: clk }), V3(1.6, 3.585, 2.1), V3(0, -1, 0)); }
    for (const o of scene.children.slice(nK)) KITCHEN.add(o); scene.add(KITCHEN);
    // pans hanging on a rail, fridge with a kid's drawing
    box(1.0, 0.02, 0.02, MT.steel, [2.6, 3.55, 1.75], 0.002); for (let i = 0; i < 4; i++) { const pan = cyl(0.1 + (i % 2) * 0.03, 0.02, MT.steel, [2.25 + i * 0.24, 3.54, 1.55 - (i % 2) * 0.05], 0.002, 24); pan.rotation.x = 0; pan.geometry = new THREE.CylinderGeometry(0.1 + (i % 2) * 0.03, 0.1 + (i % 2) * 0.03, 0.02, 24); pan.children[0].geometry = pan.geometry; }
    const fr = M(new RoundedBoxGeometry(0.7, 0.68, 1.8, 3, 0.04), MT.enamelW, 0.004); fr.position.set(3.15, 0.98, 0.9);
    plane(0.22, 0.22, new THREE.MeshBasicMaterial({ map: TX.drawing }), V3(3.0, 1.33, 1.25), V3(-0.2, 1, 0).normalize());
    // ---- living room at the far end: sofa, TV with the cartoon, a plant
    plane(4, CH_, MT.paper, V3(0.3, HL + 3.0, CH_ / 2), V3(0, -1, 0));
    const tvb = M(new RoundedBoxGeometry(0.75, 0.4, 0.55, 3, 0.03), MT.black, 0.004); tvb.position.set(0.9, HL + 2.6, 0.8);
    plane(0.62, 0.44, new THREE.MeshBasicMaterial({ map: TX.tv }), V3(0.9, HL + 2.39, 0.82), V3(0, -1, 0));
    box(0.9, 0.45, 0.5, MT.wood, [0.9, HL + 2.6, 0.25], 0.003);
    const sofa = M(new RoundedBoxGeometry(1.8, 0.8, 0.45, 3, 0.08), MT.sofa, 0.004); sofa.position.set(-0.6, HL + 1.2, 0.3); const sb = M(new RoundedBoxGeometry(1.8, 0.2, 0.5, 3, 0.08), MT.sofa, 0.004); sb.position.set(-0.6, HL + 1.55, 0.7);
    cyl(0.15, 0.3, MT.pot, [1.6, HL + 0.6, 0.15], 0.003, 16); for (let i = 0; i < 9; i++) { const lf = M(geo(...ellipGeo(0.03, 0.12, 0.3, 10, 6)), MT.green, 0.002); lf.position.set(1.6, HL + 0.6, 0.45); lf.rotation.set((R0() - 0.5) * 1.4, (R0() - 0.5) * 1.4, R0() * 6); }
    const tvL = new THREE.PointLight(hex('#8ad0ff'), 1.2, 3, 1.5); tvL.position.set(0.9, HL + 2.0, 0.85); scene.add(tvL); window.TVL = tvL;
    // the living room opening frame
    box(0.1, 0.1, CH_, MT.trim, [-HW, HL, CH_ / 2], 0.003); box(0.1, 0.1, CH_, MT.trim, [HW, HL, CH_ / 2], 0.003); box(2 * HW, 0.1, 0.45, MT.trim, [0, HL, CH_ - 0.22], 0.003);
    plane(2.4, CH_, MT.paper, V3(-HW - 1.2, HL, CH_ / 2), V3(0, 1, 0)); plane(2.4, CH_, MT.paper, V3(HW + 1.2, HL, CH_ / 2), V3(0, 1, 0));
    // curtain at the kitchen window (animated)
    const cg = new THREE.PlaneGeometry(0.5, 1.3, 16, 20); const curtain = M(cg, toon('#f6e6c8', '#b0946a', { rim: '#fff4d8', rimAmt: 0.8, mid: '#dcc49c' }), 0.002, false); curtain.material.side = THREE.DoubleSide;
    curtain.position.set(3.5, 2.85, 1.5); curtain.rotation.set(Math.PI / 2, Math.PI / 2, 0); window.CURTAIN = curtain; curtain.userData.base = cg.attributes.position.array.slice();
  }
  // ---------------------------------------------------------------- light: low warm morning sun through the kitchen window + shaft
  const SUNP = V3(7.5, 1.0, 4.0), SUNT = V3(-0.4, 2.2, 0.0);
  function lighting() {
    const sun = new THREE.SpotLight(hex('#ffc887'), 420, 20, 0.16, 0.2, 1.2); sun.position.copy(SUNP); sun.target.position.copy(SUNT); scene.add(sun); scene.add(sun.target);
    sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.camera.near = 2; sun.shadow.camera.far = 14;
    const hall = new THREE.PointLight(hex('#ffdcb0'), 2.2, 6, 1.4); hall.position.set(0, 1.6, 2.3); scene.add(hall);
    const doorL = new THREE.PointLight(hex('#ffe4c0'), 1.4, 3, 1.4); doorL.position.set(0.2, 1.2, 1.0); scene.add(doorL);
    const kit = new THREE.PointLight(hex('#ffd8a0'), 1.4, 4, 1.4); kit.position.set(2.6, 2.2, 2.0); scene.add(kit);
    const liv = new THREE.PointLight(hex('#ffc890'), 2.5, 5, 1.4); liv.position.set(0.3, HL + 1.5, 2.0); scene.add(liv);
    const fill = new THREE.DirectionalLight(hex('#a8b8e0'), 0.25); fill.position.set(-2, -3, 4); scene.add(fill);
    // the shaft: soft fresnel cone from the window to the hall floor
    const A = V3(3.6, 2.1, 1.55), B = V3(-0.1, 2.25, 0.05), L = A.distanceTo(B);
    const cgeo = new THREE.CylinderGeometry(0.5, 0.85, L, 40, 1, true);
    const mat = new THREE.ShaderMaterial({ uniforms: { col: { value: hex('#ffd8a0') }, op: { value: 0.16 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = uv.y; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(col * op * f * (0.35 + 0.65 * vY), 1.0); }' });
    const shaft = new THREE.Mesh(cgeo, mat); shaft.position.copy(A.clone().add(B).multiplyScalar(0.5)); shaft.quaternion.setFromUnitVectors(V3(0, 1, 0), A.clone().sub(B).normalize()); scene.add(shaft);
    // dust in the shaft
    const N = 700, pos = new Float32Array(N * 3), r = rng(9); for (let i = 0; i < N; i++) { const u = r(), p = B.clone().lerp(A, u), rad = (0.85 - 0.35 * u) * Math.sqrt(r()), a = r() * 6.283; pos[i * 3] = p.x + Math.cos(a) * rad * 0.3; pos[i * 3 + 1] = p.y + Math.cos(a) * rad; pos[i * 3 + 2] = p.z + Math.sin(a) * rad; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.userData.base = pos.slice();
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: hex('#fff0d0'), size: 0.012, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(pts); window.DUST = pts;
  }
  // ---------------------------------------------------------------- live details
  function live(t) {
    drawTV(t); window.TVL.intensity = 1.0 + 0.5 * Math.sin(t * 13) * Math.sin(t * 7.3);
    const c = window.CURTAIN, p = c.geometry.attributes.position, b = c.userData.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], k = (0.65 - y) / 1.3; p.array[i * 3 + 2] = Math.sin(t * 1.3 + x * 8) * 0.03 * k + Math.sin(t * 2.1 + y * 3) * 0.015 * k; } p.needsUpdate = true; c.geometry.computeVertexNormals();
    const d = window.DUST.geometry.attributes.position, db = window.DUST.geometry.userData.base; for (let i = 0; i < d.count; i++) { d.array[i * 3] = db[i * 3] + Math.sin(t * 0.3 + i) * 0.03; d.array[i * 3 + 1] = db[i * 3 + 1] + Math.sin(t * 0.21 + i * 1.7) * 0.04; d.array[i * 3 + 2] = db[i * 3 + 2] + Math.sin(t * 0.17 + i * 0.7) * 0.03; } d.needsUpdate = true;
  }
  function steam(t) { const [x, y] = FX.project(window.KETTLE_TIP); const r = rng(5); g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 26; i++) { const ph = (t * 0.6 + i / 26) % 1, sx = x + ph * 120 + Math.sin(ph * 9 + i) * 18 * ph, sy = y - ph * 260, rad = 8 + ph * 60;
    const gr = g.createRadialGradient(sx, sy, 0, sx, sy, rad); gr.addColorStop(0, `rgba(255,248,235,${0.28 * (1 - ph)})`); gr.addColorStop(1, 'rgba(255,248,235,0)'); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, rad, 0, 7); g.fill(); void r; } g.restore(); }
  function grade(seed) {
    bg2.filter = 'brightness(0.62) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.4; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    // flashback look: warm, soft (shots/BIBLE.md)
    g.save(); g.globalCompositeOperation = 'soft-light'; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,200,140,.35)'); gr.addColorStop(1, 'rgba(200,120,80,.25)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,12,4,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  }
  // ---------------------------------------------------------------- cameras (stills at t = 0, 1, 2, 3, 4)
  adopt(n00, false);   // objects made when the file was included; the root joins the scene on the first build (spray, glints...)
  const show = v => { ROOT.visible = v; if (v && BG) { scene.background = BG; scene.fog = FOG; } };
  const kitchen = { group: KITCHEN, show(v) { KITCHEN.visible = v; } };
  return { root: ROOT, show, adopt, kitchen, env, build, lighting, live: t => { live(t); }, overlay: (t, o = {}) => { if (!ROOT.visible) return; steam(t); }, grade };
})();
function homeBuild() { const n = scene.children.length; HOME_SET.env(); HOME_SET.build(); HOME_SET.lighting(); HOME_SET.adopt(n); }
function homeKitchen(v) { HOME_SET.kitchen.show(v); }   // the breakfast table, two chairs, tableware, upper cabinets and wall clock (on by default)
function homeShow(v) { HOME_SET.show(v); }   // hide/show the whole set (lights included) and put its background + fog on the scene
const HOME_ROOT = HOME_SET.root;
function homeLive(t) { HOME_SET.live(t); }
function homeOverlay(t, o) { HOME_SET.overlay(t, o); }
function homeGrade(seed) { HOME_SET.grade(seed); }
