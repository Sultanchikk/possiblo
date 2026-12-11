// sets/garage.js: set `garage_night` (film absorb_touch; helper bx-fx). Built in code, all names invented.
// Include in a chunk scene:  //#include sets/garage.js   then call once:  garageBuild();
// Props a chunk may replace: GARAGE_GLASS (the glass pane leaning on the bench; set .visible = false if the chunk brings its own).
// Several sets in one chunk: every object of this set (lights too) lives under GARAGE_ROOT; per shot call garageShow(true|false):
//   it toggles the whole set and, when shown, puts this set's background and fog back on the scene. garageOverlay draws nothing while hidden.   (sets background + fog, builds the set and its lights)
// Every frame:  garageLive(t)  before gl.render (animated parts);  after drawing the render to the canvas:  garageOverlay(t)  then  garageGrade(seed).
//   garageOverlay(t): moths around the bulb + bulb halo (2D, after the render)
// Plan (metres, Z up): garage x -3..3, y 0..6, ceiling 2.7; roll-up door in the wall y = 0 (x -1.3..1.3), half open (up to z 1.3); bench along the back wall y = 5.4 (notebook, HARDWARE bag, red ball, glass pane); bulb on a cord at (0, 3.2, 2.35); driveway y < 0 with a street lamp at (-3.6, -2.2).
// Where Kirito stands: at the bench: HOME.K = [V3(0.3, 4.4, 0), PI/2 + 0.3]; on the driveway outside: y -1..-6, z 0.
// All other names live inside the closure below, so several sets can be included in one page.
// ---- original notes
// garage_night (absorb_touch, chunks 1-3): the family garage at night. One buzzing warm bulb swinging slightly, moths, deep shadows.
// Clutter list: oil-stained concrete floor with a drain and expansion joints; breeze-block walls painted pale green, peeling;
// workbench with a vice, pegboard of tools, a clamp lamp (off), the notebook "MATERIALS TRIED", a paper bag "HARDWARE", a red rubber ball,
// a glass pane leaning on the bench, an ice block in a cooler; shelves of paint cans, jars of screws, boxes, a bike on hooks, a garden hose;
// the roll-up door half open onto the night driveway (wet asphalt, a street lamp, the neighbour's lit window). Live: bulb swing + flicker,
// moths circling, dust, the cord. Plan (m, Z up): garage x -3..3, y 0..6, ceiling 2.7; door in the wall y = 0 (x -1.3..1.3), up to z 1.3;
// bench along the back wall y = 5.4; bulb at (0, 3.2, 2.35).
const GARAGE_SET = await (async () => {
  const ROOT = new THREE.Group(); ROOT.name = 'garage'; let BG = null, FOG = null;
  const adopt = (n, attach = true) => { for (const o of scene.children.slice(n)) if (o !== ROOT) ROOT.add(o); if (attach && !ROOT.parent) scene.add(ROOT); };   // everything this set adds goes under ROOT
  const n00 = scene.children.length;
  const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
  function env() { scene.background = hex('#060812'); scene.fog = new THREE.FogExp2(hex('#0a0c16'), 0.03); BG = scene.background; FOG = scene.fog; }
  const GW = 3, GL = 6, GH = 2.7, BULB0 = V3(0, 3.2, 2.35);
  const R0 = rng(202);
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const TX = {
    concrete: texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#8e8c86'; c.fillRect(0, 0, w, h); const r = rng(1);
      for (let i = 0; i < 20000; i++) { const v = 100 + r() * 120; c.fillStyle = `rgba(${v},${v},${v - 6},${0.08 + r() * 0.12})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
      for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h, rr = 30 + r() * 120, gr = c.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(20,16,12,0.55)'); gr.addColorStop(0.6, 'rgba(30,24,16,0.25)'); gr.addColorStop(1, 'rgba(30,24,16,0)'); c.fillStyle = gr; c.beginPath(); c.ellipse(x, y, rr, rr * (0.5 + r() * 0.5), r() * 3, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(40,36,30,0.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
      c.strokeStyle = 'rgba(30,26,20,0.5)'; c.lineWidth = 1.5; for (let k = 0; k < 7; k++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let j = 0; j < 10; j++) { x += (r() - 0.5) * 50; y += (r() - 0.5) * 50; c.lineTo(x, y); } c.stroke(); } }),
    blocks: texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#a9b8a0'; c.fillRect(0, 0, w, h); const r = rng(2), bw = 256, bh = 128;
      for (let y = 0; y < h; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < w; x += bw) { c.fillStyle = `rgba(${120 + r() * 30},${135 + r() * 30},${115 + r() * 20},0.35)`; c.fillRect(x + 4, y + 4, bw - 8, bh - 8); c.strokeStyle = 'rgba(60,70,55,0.6)'; c.lineWidth = 6; c.strokeRect(x, y, bw, bh); }
      for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(120,120,110,${0.4 + r() * 0.4})`; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 6; j++) c.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 40); c.fill(); }
      for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(40,50,40,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2, 2); }
      const gr = c.createLinearGradient(0, h * 0.75, 0, h); gr.addColorStop(0, 'rgba(60,50,30,0)'); gr.addColorStop(1, 'rgba(60,50,30,0.35)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }),
    peg: texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#b08a5a'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a341c'; for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
      // tool outlines painted on the board + the tools
      const tool = (x, y, draw) => { c.save(); c.translate(x, y); draw(); c.restore(); };
      c.lineWidth = 10; c.lineCap = 'round';
      tool(120, 120, () => { c.strokeStyle = '#3a3a40'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 200); c.stroke(); c.fillStyle = '#d83a2a'; c.fillRect(-12, 130, 24, 90); });
      tool(220, 120, () => { c.strokeStyle = '#6a6a70'; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 150); c.stroke(); c.fillStyle = '#3a3a40'; c.fillRect(-40, -10, 80, 30); c.fillStyle = '#8a5a2a'; c.fillRect(-8, 60, 16, 110); });
      tool(340, 100, () => { c.strokeStyle = '#9aa0a8'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 40, 0.5, 5.8); c.stroke(); c.beginPath(); c.moveTo(30, 20); c.lineTo(30, 240); c.stroke(); });
      tool(480, 110, () => { c.fillStyle = '#e0b020'; c.fillRect(-50, 0, 100, 70); c.fillStyle = '#2a2a2a'; c.fillRect(-20, 70, 40, 140); });
      for (let i = 0; i < 6; i++) tool(600 + i * 40, 100, () => { c.strokeStyle = ['#d83a2a', '#e0b020', '#3a7ad8', '#2a2a30', '#d83a2a', '#3a9a4a'][i]; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 70); c.stroke(); c.strokeStyle = '#a0a6ae'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 70); c.lineTo(0, 170 + i * 8); c.stroke(); });
      tool(900, 120, () => { c.strokeStyle = '#a0a6ae'; c.lineWidth = 10; c.beginPath(); c.moveTo(-30, 0); c.lineTo(0, 120); c.lineTo(30, 0); c.stroke(); c.fillStyle = '#d83a2a'; c.fillRect(-40, -60, 20, 60); c.fillRect(20, -60, 20, 60); });
      c.fillStyle = 'rgba(30,20,10,0.25)'; for (let i = 0; i < 400; i++) c.fillRect(Math.random() * w, Math.random() * h, 3, 3); }),
    asphalt: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#26282e'; c.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 9000; i++) { const v = 30 + r() * 60; c.fillStyle = `rgba(${v},${v},${v + 4},0.5)`; c.fillRect(r() * w, r() * h, 2, 2); } }),
    note: texCanvas(512, 360, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(80,120,200,0.4)'; c.lineWidth = 2; for (let y = 60; y < h; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      c.strokeStyle = 'rgba(220,60,60,0.5)'; c.beginPath(); c.moveTo(48, 0); c.lineTo(48, h); c.stroke(); c.fillStyle = '#2a2a6a'; c.font = 'bold 34px "PB Mono", monospace'; c.fillText('MATERIALS TRIED', 64, 44);
      c.font = '26px "PB Mono", monospace'; ['1. brass  ✓', '2. rubber  ?', '3. glass', '4.'].forEach((s, i) => c.fillText(s, 64, 108 + i * 56)); }),
    bag: texCanvas(256, 320, (c, w, h) => { c.fillStyle = '#c49a64'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(90,60,30,0.2)'; for (let i = 0; i < 30; i++) c.fillRect(0, Math.random() * h, w, 2); c.fillStyle = '#5a3a1a'; c.font = 'bold 40px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText('HARDWARE', w / 2, h * 0.45); }),
    window: texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ffcf7a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8a040'; c.fillRect(0, h * 0.6, w, h * 0.4); c.fillStyle = '#5a3a2a'; c.fillRect(w / 2 - 4, 0, 8, h); c.fillRect(0, h / 2 - 4, w, 8); c.fillStyle = 'rgba(40,20,10,0.4)'; c.fillRect(w * 0.6, h * 0.2, 40, 90); }),
  };
  const MT = {   // floor/wall: close mid tones so the bulb's falloff steps read as soft pools, not cut-outs
    floor: tmat(rep(TX.concrete, 2, 2), '#3a3732', { mid: '#8a857a', step: 0.5 }), wall: tmat(rep(TX.blocks, 2, 1), '#2e3a2a', { mid: '#78886c', step: 0.5 }), peg: tmat(TX.peg, '#3a2a14', { mid: '#7a5a34' }),
    wood: toon('#9a6a3a', '#3a2410', { rim: '#ffd8a0', rimAmt: 0.6, mid: '#6a4424' }), steel: toon('#b8c0c8', '#3a4048', { rim: '#ffffff', rimAmt: 0.9, mid: '#7a828a' }),
    dark: toon('#3a3a40', '#101014', { rim: '#ffd8a0', rimAmt: 0.6 }), red: toon('#e03a2a', '#5a0e08', { rim: '#ffd0b0', rimAmt: 0.8, mid: '#a01e14' }), blue: toon('#3a6ab0', '#10203a', { rim: '#ffd8a0', rimAmt: 0.6 }),
    yellow: toon('#e8b830', '#5a3a08', { rim: '#fff0c0', rimAmt: 0.7 }), green: toon('#4a8a4a', '#14301a', { rim: '#e0ffc0', rimAmt: 0.6 }), card: toon('#b08a58', '#4a3418', { rim: '#ffd8a0', rimAmt: 0.5, mid: '#86663e' }),
    door: toon('#a8aeb4', '#30343a', { rim: '#ffffff', rimAmt: 0.4, mid: '#6a7078' }), asphalt: tmat(rep(TX.asphalt, 4, 4), '#0c0d10', { mid: '#1a1c22' }),
  };
  function build() {
    plane(GW * 2, GL, MT.floor, V3(0, GL / 2, 0), V3(0, 0, 1), V3(0, 1, 0));
    plane(GW * 2, GL, toon('#4a4a44', '#14140f', { rimAmt: 0, mid: '#2a2a24' }), V3(0, GL / 2, GH), V3(0, 0, -1), V3(0, 1, 0)).castShadow = true;
    for (const [c, n, w] of [[V3(-GW, GL / 2, GH / 2), V3(1, 0, 0), GL], [V3(GW, GL / 2, GH / 2), V3(-1, 0, 0), GL], [V3(0, GL, GH / 2), V3(0, -1, 0), GW * 2]]) plane(w, GH, MT.wall, c, n).castShadow = true;
    // front wall around the door opening x -1.3..1.3 (z 0..2.2); the roll-up door is up to z 1.3 (half open)
    for (const s of [-1, 1]) plane(GW - 1.3, GH, MT.wall, V3(s * (GW + 1.3) / 2, 0, GH / 2), V3(0, 1, 0)).castShadow = true;
    plane(2.6, GH - 2.2, MT.wall, V3(0, 0, 2.2 + (GH - 2.2) / 2), V3(0, 1, 0)).castShadow = true;
    for (let i = 0; i < 6; i++) { const sl = box(2.6, 0.03, 0.15, MT.door, [0, 0.02, 1.38 + i * 0.15], 0.003); sl.castShadow = true; }
    box(2.62, 0.05, 0.05, MT.dark, [0, 0.03, 1.33], 0.003);
    // outside face of the front wall: painted siding, a gutter, the roof edge, a house number, a wall lamp (off)
    { const sid = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#b8b0a0'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(40,36,30,0.45)'; c.fillRect(0, y, w, 3); c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(0, y + 3, w, 4); } const r = rng(9); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(60,50,30,${r() * 0.2})`; c.fillRect(r() * w, r() * h, 2 + r() * 30, 2 + r() * 50); } });
      const SM = tmat(rep(sid, 2, 2), '#2a2822', { mid: '#6a665a' });
      for (const sgn of [-1, 1]) plane(GW - 1.3 + 0.3, GH + 0.2, SM, V3(sgn * (GW + 1.3 + 0.3) / 2, -0.02, (GH + 0.2) / 2), V3(0, -1, 0));
      plane(2.6, GH + 0.2 - 2.2, SM, V3(0, -0.02, 2.2 + (GH + 0.2 - 2.2) / 2), V3(0, -1, 0));
      for (let i = 0; i < 6; i++) box(2.6, 0.03, 0.15, MT.door, [0, -0.005, 1.38 + i * 0.15], 0.003);
      box(GW * 2 + 0.8, 0.5, 0.12, toon('#4a3a44', '#140e14', { rim: '#8a7aa8', rimAmt: 0.6 }), [0, -0.2, GH + 0.25], 0.004);
      box(GW * 2 + 0.8, 0.12, 0.1, MT.steel, [0, -0.45, GH + 0.15], 0.003); box(0.07, 0.07, GH + 0.1, MT.steel, [GW + 0.3, -0.45, (GH + 0.1) / 2], 0.002);
      for (const x of [-1.5, 1.5]) box(0.12, 0.08, 2.25, MT.wood, [x * 0.92, -0.04, 1.12], 0.003); }
    // outside details: a lit wall lamp over the door (motivates the light on the siding), a side window with the kitchen glow, two wheelie bins, a house number
    { const lampBox = M(new RoundedBoxGeometry(0.16, 0.12, 0.22, 2, 0.02), MT.dark, 0.002); lampBox.position.set(1.75, -0.08, 2.35);
      const lampGlass = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.14), flatM('#ffd890', 1.4)); lampGlass.position.set(1.75, -0.15, 2.33); scene.add(lampGlass);
      const wl = new THREE.PointLight(hex('#ffcf80'), 2.2, 5, 1.6); wl.position.set(1.75, -0.4, 2.3); scene.add(wl);
      const winTex = texCanvas(256, 192, (c, w, h) => { c.fillStyle = '#ffc870'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(160,80,30,0.45)'; c.fillRect(0, h * 0.55, w, h * 0.45); c.fillStyle = 'rgba(80,40,20,0.6)'; c.fillRect(w * 0.15, h * 0.1, w * 0.25, h * 0.5);
        c.fillStyle = '#e8e2d4'; c.fillRect(w / 2 - 4, 0, 8, h); c.fillRect(0, h / 2 - 4, w, 8); c.fillStyle = 'rgba(255,240,210,0.5)'; c.fillRect(0, 0, w, 12); });
      plane(1.0, 0.75, new THREE.MeshBasicMaterial({ map: winTex }), V3(-2.3, -0.035, 1.6), V3(0, -1, 0)); box(1.1, 0.06, 0.06, MT.door, [-2.3, -0.06, 1.2], 0.002); box(1.1, 0.06, 0.06, MT.door, [-2.3, -0.06, 2.0], 0.002);
      for (const [x, col] of [[2.35, '#2a5a3a'], [2.95, '#4a4a52']]) { const bin = M(new RoundedBoxGeometry(0.55, 0.6, 1.05, 2, 0.04), toon(col, '#101414', { rim: '#ffd890', rimAmt: 0.5 }), 0.003); bin.position.set(x, -0.5, 0.52); const lid = M(new RoundedBoxGeometry(0.6, 0.66, 0.06, 2, 0.02), toon(col, '#101414'), 0.002); lid.position.set(x, -0.5, 1.07); }
      const num = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#2a2a2e'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8dcc0'; c.font = '900 92px "PB Display", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('14', w / 2, h / 2 + 4); });
      plane(0.22, 0.22, new THREE.MeshBasicMaterial({ map: num }), V3(1.75, -0.035, 2.0), V3(0, -1, 0)); }
    // rafters and the bulb cord
    for (let y = 0.8; y < GL; y += 1.0) box(GW * 2, 0.08, 0.16, MT.wood, [0, y, GH - 0.08], 0.003);
    // ---- outside: driveway, street lamp, neighbour's house with a lit window
    plane(14, 10, MT.asphalt, V3(0, -5, -0.01), V3(0, 0, 1), V3(0, 1, 0));
    { const refl = new Reflector(new THREE.PlaneGeometry(10, 8), { textureWidth: W / 3, textureHeight: H / 3, color: 0x555a66, clipBias: 0.003 }); refl.position.set(0, -4.2, -0.012); scene.add(refl); }
    const wet = plane(14, 10, toon('#2a2c34', '#0c0d10', { rimAmt: 0 }), V3(0, -5, -0.005), V3(0, 0, 1), V3(0, 1, 0)); wet.material.transparent = true; wet.material.opacity = 0.6;
    const pole = cyl(0.06, 5, MT.dark, [-3.6, -2.2, 2.5], 0.004); pole.rotation.x = Math.PI / 2; pole.rotation.x = 0; pole.geometry = new THREE.CylinderGeometry(0.06, 0.08, 5, 12); pole.geometry.rotateX(Math.PI / 2); pole.children[0].geometry = pole.geometry;
    box(0.6, 0.15, 0.08, MT.dark, [-3.35, -2.2, 4.95], 0.004); const lampG = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), flatM('#ffe2a0', 1.6)); lampG.position.set(-3.1, -2.2, 4.86); scene.add(lampG);
    const house = box(8, 0.5, 4, toon('#3a3448', '#141020', { rim: '#8a7aa8', rimAmt: 0.6 }), [2, -9.5, 2], 0.004); void house;
    for (const [x, z] of [[0.5, 1.6], [3.2, 1.6], [3.2, 3.0]]) plane(1.0, 0.9, new THREE.MeshBasicMaterial({ map: TX.window }), V3(x, -9.24, z), V3(0, 1, 0));
    const roof = M(new THREE.ConeGeometry(5.8, 1.6, 4), toon('#2a2230', '#0c0a10', { rim: '#6a5a88', rimAmt: 0.6 }), 0.004); roof.position.set(2, -9.5, 4.8); roof.rotation.set(Math.PI / 2, Math.PI / 4, 0); roof.scale.set(1, 1, 0.25);
    { const sky = texCanvas(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05070f'); gr.addColorStop(1, '#1c2238'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.6})`; c.fillRect(r() * w, r() * h * 0.7, 1.5, 1.5); } });
      plane(80, 30, new THREE.MeshBasicMaterial({ map: sky, fog: false }), V3(0, -30, 10), V3(0, 1, 0));
      const fenceM = toon('#d8d2c4', '#4a463c', { rim: '#ffd890', rimAmt: 0.5 }), hedgeM = toon('#2e4a2a', '#0c160c', { rim: '#8ab0ff', rimAmt: 0.5 });
      for (let y = -1.5; y > -14; y -= 0.16) box(0.08, 0.025, 1.0, fenceM, [4.2, y, 0.5], 0.002); for (const z of [0.3, 0.8]) box(0.03, 12.6, 0.06, fenceM, [4.17, -7.8, z], 0.002);
      for (let i = 0; i < 14; i++) { const hb = M(geo(...ellipGeo(0.7, 0.9, 0.8, 14, 8)), hedgeM, 0.004); hb.position.set(5.2 + (i % 2) * 0.3, -1.8 - i * 0.9, 0.7); }
      for (let i = 0; i < 6; i++) { const tr = M(geo(...ellipGeo(1.6, 1.6, 2.2, 14, 8)), hedgeM, 0.005); tr.position.set(7 + (i % 3) * 3, -14 - i * 2.2, 3.2); } }
    // ---- workbench along the back wall
    const top = M(new RoundedBoxGeometry(3.0, 0.75, 0.07, 2, 0.01), MT.wood, 0.003); top.position.set(0.4, 5.55, 0.9);
    for (const x of [-1.0, 1.8]) for (const y of [5.25, 5.85]) box(0.07, 0.07, 0.88, MT.wood, [x, y, 0.44], 0.003);
    box(2.9, 0.6, 0.03, MT.wood, [0.4, 5.55, 0.18], 0.003);
    plane(2.6, 1.3, MT.peg, V3(0.4, GL - 0.02, 1.65), V3(0, -1, 0));
    // vice, clamp lamp (off), jars, the notebook, the hardware bag, the red ball, the glass pane, the cooler with ice
    box(0.22, 0.18, 0.12, MT.blue, [1.65, 5.3, 1.0], 0.003); box(0.06, 0.24, 0.04, MT.steel, [1.65, 5.15, 1.06], 0.002);
    for (let i = 0; i < 5; i++) { const j = cyl(0.045, 0.12, toon('#d8e0e4', '#6a767c', { rim: '#ffffff', rimAmt: 0.9 }), [-0.9 + i * 0.12, 5.82, 1.0], 0.002, 14); j.rotation.x = 0; j.geometry = new THREE.CylinderGeometry(0.045, 0.045, 0.12, 14); j.geometry.rotateX(Math.PI / 2); j.children[0].geometry = j.geometry; cyl(0.047, 0.02, MT.red, [-0.9 + i * 0.12, 5.82, 1.07], 0.002, 14).rotation.x = 0; }
    const nb = box(0.34, 0.25, 0.015, MT.blue, [0.35, 5.4, 0.945], 0.002); void nb; const pg = plane(0.32, 0.23, tmat(TX.note, '#8a8270'), V3(0.35, 5.4, 0.954), V3(0, 0, 1), V3(0, 1, 0)); pg.rotation.z += 0.1;
    const bag = M(new RoundedBoxGeometry(0.25, 0.16, 0.32, 2, 0.02), MT.card, 0.002); bag.position.set(0.95, 5.55, 1.1); plane(0.24, 0.3, tmat(TX.bag, '#6a4a24'), V3(0.95, 5.468, 1.1), V3(0, -1, 0));
    const ball = window.GARAGE_BALL = M(new THREE.SphereGeometry(0.11, 24, 16), MT.red, 0.003); ball.position.set(-1.75, 5.65, 0.11);   // on the floor by the wall (it sat on the bench, right under the bench cameras: ch-B c03)
    const glass = window.GARAGE_GLASS = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ color: hex('#bfe0ff'), transparent: true, opacity: 0.18, side: THREE.DoubleSide })); glass.position.set(-0.75, 5.72, 1.33); glass.rotation.set(Math.PI / 2 - 0.22, 0, 0.0); scene.add(glass);   // stands on the bench, leaning back against the pegboard
    const gEdge = new THREE.LineSegments(new THREE.EdgesGeometry(glass.geometry), new THREE.LineBasicMaterial({ color: hex('#e8f6ff') })); glass.add(gEdge);
    const cooler = M(new RoundedBoxGeometry(0.6, 0.4, 0.4, 3, 0.03), toon('#2a8ad8', '#0a2a50', { rim: '#d0f0ff', rimAmt: 0.7 }), 0.003); cooler.position.set(-2.2, 4.6, 0.2);
    const ice = M(new RoundedBoxGeometry(0.4, 0.28, 0.22, 2, 0.03), toon('#e0f6ff', '#7ab0d0', { rim: '#ffffff', rimAmt: 1 }), 0.002); ice.position.set(-2.2, 4.6, 0.48);
    // ---- shelves of paint cans and boxes on the left wall, a bike on hooks on the right wall, hose coil
    for (const z of [0.4, 1.1, 1.8]) { box(0.45, 2.4, 0.03, MT.wood, [-GW + 0.23, 2.6, z], 0.003); for (let i = 0; i < 6; i++) { const k = R0(); if (k < 0.55) { const can = cyl(0.09, 0.2, [MT.red, MT.blue, MT.yellow, MT.green][i % 4], [-GW + 0.25, 1.6 + i * 0.38, z + 0.115], 0.003, 16); can.rotation.x = 0; can.geometry = new THREE.CylinderGeometry(0.09, 0.09, 0.2, 16); can.geometry.rotateX(Math.PI / 2); can.children[0].geometry = can.geometry; }
        else { const bx = M(new RoundedBoxGeometry(0.36, 0.3 + k * 0.1, 0.22 + k * 0.1, 2, 0.01), MT.card, 0.003); bx.position.set(-GW + 0.24, 1.6 + i * 0.38, z + 0.13 + k * 0.05); } } }
    for (const x of [-GW + 0.03]) for (const y of [1.4, 3.8]) box(0.04, 0.04, 2.1, MT.wood, [x + 0.4, y, 1.05], 0.002);
    // bike on wall hooks (right wall): two wheels + frame
    for (const y of [2.0, 3.1]) { const wh = M(new THREE.TorusGeometry(0.33, 0.025, 8, 40), MT.dark, 0.003); wh.position.set(GW - 0.12, y, 1.5); wh.rotation.y = Math.PI / 2; for (let k = 0; k < 8; k++) { const sp = box(0.005, 0.66, 0.005, MT.steel, [GW - 0.12, y, 1.5], 0); sp.rotation.x = k * Math.PI / 8; } }
    for (const [a, b] of [[[2.0, 1.5], [2.55, 1.95]], [[2.55, 1.95], [3.1, 1.5]], [[2.55, 1.95], [2.35, 1.5]], [[2.35, 1.5], [2.0, 1.5]], [[2.55, 1.95], [2.95, 2.0]]]) { const tb = M(geo(...capsuleGeo(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.02, 0.02)), MT.red, 0.003); segPlace(tb, V3(GW - 0.12, a[0], a[1]), V3(GW - 0.12, b[0], b[1])); }
    const hose = M(new THREE.TorusGeometry(0.28, 0.03, 8, 40), MT.green, 0.003); hose.position.set(GW - 0.1, 4.6, 1.0); hose.rotation.y = Math.PI / 2;
    // drain + an old rag + tins on the floor
    cyl(0.08, 0.005, MT.dark, [0.6, 2.4, 0.003], 0, 16).rotation.x = 0;
    // ---- the bulb on its cord
    const cord = M(geo(...capsuleGeo(0.35, 0.005, 0.005)), MT.dark, 0.0015); window.CORD = cord;
    const socket = M(geo(...capsuleGeo(0.07, 0.022, 0.02)), MT.dark, 0.002); window.SOCKET = socket;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), flatM('#ffe0a0', 1.5)); scene.add(bulb); window.BULB = bulb;
  }
  function lighting() {
    const L = new THREE.PointLight(hex('#ffbe6a'), 3.2, 7, 2.0); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.002; L.shadow.radius = 2; scene.add(L); window.BULBL = L;
    const street = new THREE.SpotLight(hex('#ffd890'), 10, 14, 0.55, 0.9, 1.4); street.position.set(-3.1, -2.2, 4.8); street.target.position.set(-2.4, -2.6, 0); scene.add(street); scene.add(street.target);
    const moon = new THREE.DirectionalLight(hex('#5a70b0'), 0.12); moon.position.set(3, -6, 6); scene.add(moon);
  }
  function live(t) {
    const sw = 0.06 * Math.sin(t * 1.6) + 0.02 * Math.sin(t * 3.7), top = V3(0, 3.2, GH - 0.02), dir = V3(0, Math.sin(sw), -Math.cos(sw)), b = top.clone().addScaledVector(dir, 0.35);
    segPlace(window.CORD, top, b); segPlace(window.SOCKET, b, b.clone().addScaledVector(dir, 0.07)); window.BULB.position.copy(b.clone().addScaledVector(dir, 0.11)); window.BULBL.position.copy(window.BULB.position);
    const fl = 1 + 0.06 * Math.sin(t * 120) + (Math.sin(t * 7.3) > 0.985 ? -0.12 : 0); window.BULBL.intensity = 3.2 * fl; window.BULB.material.color.setScalar(1).multiply(hex('#ffe0a0')).multiplyScalar(1.4 * fl);
  }
  function moths(t) { const c = FX.project(window.BULB.position); g.save(); for (let i = 0; i < 5; i++) { const a = t * (5 + i * 1.7) + i * 2, rr = 50 + 30 * Math.sin(t * 2 + i), x = c[0] + Math.cos(a) * rr * 1.4, y = c[1] + Math.sin(a * 1.3) * rr * 0.7 - 10;
    g.fillStyle = 'rgba(40,30,20,0.85)'; g.beginPath(); g.ellipse(x, y, 7, 3 + 3 * Math.abs(Math.sin(t * 40 + i)), a, 0, 7); g.fill(); } g.restore();
    // bulb halo
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], 260); gr.addColorStop(0, 'rgba(255,200,120,0.55)'); gr.addColorStop(0.2, 'rgba(255,170,90,0.15)'); gr.addColorStop(1, 'rgba(255,150,80,0)'); g.fillStyle = gr; g.fillRect(c[0] - 300, c[1] - 300, 600, 600); g.restore(); }
  function grade(seed) {
    bg2.filter = 'brightness(0.6) contrast(2.8) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,2,8,.7)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  }
  adopt(n00, false);   // objects made when the file was included; the root joins the scene on the first build (spray, glints...)
  const show = v => { ROOT.visible = v; if (v && BG) { scene.background = BG; scene.fog = FOG; } };
  return { root: ROOT, show, adopt, env, build, lighting, live: t => { live(t); }, overlay: (t, o = {}) => { if (!ROOT.visible) return; moths(t); }, grade };
})();
function garageBuild() { const n = scene.children.length; GARAGE_SET.env(); GARAGE_SET.build(); GARAGE_SET.lighting(); GARAGE_SET.adopt(n); }
function garageShow(v) { GARAGE_SET.show(v); }   // hide/show the whole set (lights included) and put its background + fog on the scene
const GARAGE_ROOT = GARAGE_SET.root;
function garageLive(t) { GARAGE_SET.live(t); }
function garageOverlay(t, o) { GARAGE_SET.overlay(t, o); }
function garageGrade(seed) { GARAGE_SET.grade(seed); }
