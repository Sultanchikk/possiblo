// sets/square.js: set `town_square` (film absorb_touch; helper bx-fx). Built in code, all names invented.
// Include in a chunk scene:  //#include sets/square.js   then call once:  squareBuild();
// The fountain: SQUARE_FOUNTAIN = { group (basin, water, column, bowls, spouts; centre at the origin), meshes, spray (THREE.Points), show(bool), spraying(bool) }.
// Several sets in one chunk: every object of this set (lights too) lives under SQUARE_ROOT; per shot call squareShow(true|false):
//   it toggles the whole set and, when shown, puts this set's background and fog back on the scene. squareOverlay draws nothing while hidden.   (sets background + fog, builds the set and its lights)
// Every frame:  squareLive(t)  before gl.render (animated parts);  after drawing the render to the canvas:  squareOverlay(t)  then  squareGrade(seed).
//   squareOverlay(t): pigeons (2D, after the render; the fountain spray is 3D and runs in squareLive)
// Plan (metres, Z up): fountain at the origin (basin r 2.5, rim top z 0.7, column to z 2.7); 7 market stalls on a ring r 7.2; houses on a ring r 14..19 (shop fronts face the centre); the road north (+Y) climbs between two rows of houses toward the volcano backdrop (y 188).
// Where Kirito stands: by the fountain: HOME.K = [V3(1.2, -3.2, 0), PI/2 + 0.2]; the fountain basin has radius 2.5 at the origin; stalls on a ring r 7.2; houses from r 14.
// All other names live inside the closure below, so several sets can be included in one page.
// ---- original notes
// town_square (absorb_touch, chunk 6 + c01_s004): market day in the mountain town, flat grey daylight, wet cobbles.
// Clutter list: cobbles (wet, shining), the round stone fountain with a carved basin, a column and spraying jets; market stalls with striped
// awnings (apples, fish on steaming ice, pans and keys hanging at the hardware stall, a radio), crates, a lamp post, bunting flags,
// old stone houses around with shutters, balconies, shop signs (invented), the volcano above the roofs with a thin smoke plume.
// Live: fountain spray, flags and awnings flapping, pigeons, fish-ice steam. Plan (m, Z up): fountain at the origin (basin r 2.4);
// stalls on a ring r 6..8; houses on a ring r 12..14; the road leaves north (+Y) up toward the volcano.
const SQUARE_SET = await (async () => {
  const ROOT = new THREE.Group(); ROOT.name = 'square'; let BG = null, FOG = null;
  const adopt = (n, attach = true) => { for (const o of scene.children.slice(n)) if (o !== ROOT) ROOT.add(o); if (attach && !ROOT.parent) scene.add(ROOT); };   // everything this set adds goes under ROOT
  const n00 = scene.children.length;
  const FOUNTAIN = new THREE.Group(); FOUNTAIN.name = 'fountain';   // basin, water, column, bowls, lion spouts (Vey takes the fountain in c06)
  const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
  function env() { scene.background = hex('#b8bec4'); scene.fog = new THREE.FogExp2(hex('#aeb4ba'), 0.018); BG = scene.background; FOG = scene.fog; }
  const R0 = rng(303);
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const TX = {
    cobble: texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#3e3c3a'; c.fillRect(0, 0, w, h); const r = rng(1), s = 64;
      for (let y = 0; y < h; y += s * 0.8) for (let x = -(y / (s * 0.8) % 2) * s / 2; x < w; x += s) { const v = 105 + r() * 50, ww = s * (0.8 + r() * 0.12), hh = s * 0.66;
        c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.beginPath(); c.roundRect(x + 4, y + 4, ww, hh, 14); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.14)'; c.beginPath(); c.roundRect(x + 8, y + 6, ww * 0.7, hh * 0.3, 10); c.fill();
        for (let k = 0; k < 20; k++) { c.fillStyle = `rgba(0,0,0,${r() * 0.15})`; c.fillRect(x + 4 + r() * ww, y + 4 + r() * hh, 2, 2); } }
      for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,80,40,${r() * 0.4})`; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2); } }),
    stone: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#b4ac9c'; c.fillRect(0, 0, w, h); const r = rng(2); for (let y = 0; y < h; y += 64) { c.fillStyle = 'rgba(70,64,54,0.5)'; c.fillRect(0, y, w, 4); for (let x = (y / 64 % 2) * 64; x < w; x += 128) c.fillRect(x, y, 4, 64); }
      for (let i = 0; i < 8000; i++) { const v = 120 + r() * 100; c.fillStyle = `rgba(${v},${v - 6},${v - 16},0.15)`; c.fillRect(r() * w, r() * h, 2, 2); }
      for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(60,70,40,${0.15 + r() * 0.2})`; c.beginPath(); c.ellipse(r() * w, h - r() * 80, 20 + r() * 40, 8 + r() * 14, 0, 0, 7); c.fill(); } }),
    awning: [['#c8302a', '#f2ece0'], ['#2a6a9a', '#f2ece0'], ['#3a8a4a', '#f4e8c8'], ['#e0a020', '#f2ece0']].map(([a, b]) => texCanvas(256, 64, (c, w, h) => { for (let x = 0; x < w; x += 32) { c.fillStyle = (x / 32) % 2 ? a : b; c.fillRect(x, 0, 32, h); } c.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 200; i++) c.fillRect(Math.random() * w, Math.random() * h, 2, 2); })),
    house: [0, 1, 2, 3, 4, 5].map(k => texCanvas(512, 768, (c, w, h) => { const r = rng(40 + k), cols = ['#d8c8a8', '#c8a888', '#b8c0b0', '#e0d0b8', '#c0a8a0', '#d0c098'];
      c.fillStyle = cols[k]; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(60,50,40,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 3, 3); }
      const gr = c.createLinearGradient(0, h * 0.8, 0, h); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(1, 'rgba(60,50,40,0.4)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let fl = 0; fl < 3; fl++) for (let i = 0; i < 2; i++) { const x = 90 + i * 220, y = 80 + fl * 220; c.fillStyle = '#2a3038'; c.fillRect(x, y, 110, 150); c.fillStyle = 'rgba(200,210,220,0.35)'; c.fillRect(x + 8, y + 8, 40, 60);
        c.fillStyle = ['#3a6a4a', '#7a3a2a', '#3a4a7a'][k % 3]; c.fillRect(x - 46, y, 40, 150); c.fillRect(x + 116, y, 40, 150); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let s2 = 0; s2 < 8; s2++) { c.fillRect(x - 46, y + 10 + s2 * 18, 40, 4); c.fillRect(x + 116, y + 10 + s2 * 18, 40, 4); }
        c.fillStyle = '#e8e0d0'; c.fillRect(x - 6, y + 150, 122, 12); if (fl === 1 && r() > 0.4) { c.fillStyle = '#c83a3a'; for (let f = 0; f < 5; f++) { c.beginPath(); c.arc(x + 10 + f * 22, y + 145, 9, 0, 7); c.fill(); } } }
      c.fillStyle = '#4a3020'; c.fillRect(w / 2 - 60, h - 190, 120, 190); c.fillStyle = 'rgba(255,220,160,0.6)'; c.fillRect(w / 2 - 50, h - 180, 100, 60);
      const names = ['BREAD', 'POST', 'CAFÉ LUMA', 'TAILOR', 'KEYS & LOCKS', 'BOOKS']; c.fillStyle = '#2a2a2a'; c.fillRect(60, h - 250, w - 120, 50); c.fillStyle = '#f4ecd8'; c.font = 'bold 34px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText(names[k], w / 2, h - 213); })),
    volcano: texCanvas(2048, 768, (c, w, h) => { const r = rng(7); let gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8b0b8'); gr.addColorStop(0.6, '#c8ced2'); gr.addColorStop(1, '#d4d8da'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(240,242,244,${0.25 + r() * 0.25})`; const x = r() * w, y = h * (0.05 + r() * 0.3); for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(x + i * 40, y + Math.sin(i) * 8, 60 + r() * 40, 22 + r() * 12, 0, 0, 7); c.fill(); } }
      // the volcano: a broad cone with gullies, a darker crater rim, a thin smoke plume
      const cx = w * 0.5, top = h * 0.2; { const vg = c.createLinearGradient(0, top, 0, h); vg.addColorStop(0, '#4e4a50'); vg.addColorStop(0.5, '#6a6a70'); vg.addColorStop(1, '#9aa0a4'); c.fillStyle = vg; } c.beginPath(); c.moveTo(w * 0.08, h); c.bezierCurveTo(w * 0.3, h * 0.6, cx - 160, top + 40, cx - 110, top); c.lineTo(cx + 120, top + 6); c.bezierCurveTo(cx + 180, top + 50, w * 0.72, h * 0.6, w * 0.95, h); c.fill();
      for (let g2 = 0; g2 < 46; g2++) { const x0 = cx - 100 + r() * 210, sgn = (x0 - cx) / 110; c.strokeStyle = `rgba(${r() > 0.35 ? '40,38,44' : '170,168,170'},${0.12 + r() * 0.18})`; c.lineWidth = 2 + r() * 4; c.beginPath(); c.moveTo(x0, top + 10); c.bezierCurveTo(x0 + sgn * 120, h * 0.45, x0 + sgn * 300 + (r() - 0.5) * 80, h * 0.7, x0 + sgn * 520 + (r() - 0.5) * 200, h); c.stroke(); }
      c.fillStyle = '#4a4a50'; c.beginPath(); c.ellipse(cx + 5, top + 4, 118, 14, 0, 0, 7); c.fill();
      for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(215,215,218,${0.5 - i * 0.025})`; c.beginPath(); c.ellipse(cx + i * 26 + Math.sin(i) * 20, top - 20 - i * 26, 40 + i * 10, 24 + i * 5, 0, 0, 7); c.fill(); }
      // haze bands and forested foothills
      for (let b = 0; b < 3; b++) { const y0 = h * (0.62 + b * 0.12); c.fillStyle = ['#8a9496', '#6e7c78', '#56665e'][b]; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 16) c.lineTo(x, y0 + Math.sin(x * 0.004 + b * 2) * 30 + Math.sin(x * 0.017 + b) * 10 - (r() * 6)); c.lineTo(w, h); c.fill();
        c.fillStyle = 'rgba(200,206,210,0.35)'; c.fillRect(0, y0 - 10, w, 30); }
    }),
  };
  for (const t of TX.house) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }   // box faces show the canvas mirrored
  const MT = {
    cobble: tmat(rep(TX.cobble, 36, 36), '#1e1e1e', { mid: '#4a4846' }), stone: tmat(rep(TX.stone, 2, 1), '#4e483e', { mid: '#8a8272' }),
    wood: toon('#8a6038', '#30200e', { rim: '#ffffff', rimAmt: 0.4, mid: '#664424' }), dark: toon('#3a3a40', '#121216', { rim: '#ffffff', rimAmt: 0.5 }),
    water: toon('#6a8a96', '#203038', { rim: '#e8f6ff', rimAmt: 0.8, mid: '#4a6a76' }), red: toon('#d83a2a', '#5a1008', { rim: '#ffffff', rimAmt: 0.5 }), green: toon('#5a9a3a', '#1a3a10', { rim: '#ffffff', rimAmt: 0.5 }),
    fish: toon('#b8c4cc', '#4a5660', { rim: '#ffffff', rimAmt: 1, mid: '#8a98a2' }), ice: toon('#e8f4fa', '#8aa8b8', { rim: '#ffffff', rimAmt: 1 }), steel: toon('#c8d0d8', '#4a5058', { rim: '#ffffff', rimAmt: 0.9 }),
    roof: toon('#8a4a34', '#341810', { rim: '#ffffff', rimAmt: 0.3, mid: '#6a3424' }),
  };
  const STALLS = [];
  function build() {
    plane(80, 80, MT.cobble, V3(0, 0, 0), V3(0, 0, 1), V3(0, 1, 0));
    { const refl = new Reflector(new THREE.CircleGeometry(16, 48), { textureWidth: W / 3, textureHeight: H / 3, color: 0x6a6e72, clipBias: 0.003 }); refl.position.set(0, 0, -0.01); scene.add(refl); }
    const wetC = plane(80, 80, tmat(rep(TX.cobble.clone(), 36, 36), '#1e1e1e', { mid: '#4a4846' }), V3(0, 0, 0.002), V3(0, 0, 1), V3(0, 1, 0)); wetC.material.transparent = true; wetC.material.opacity = 0.78;
    const nF = scene.children.length;   // the fountain's meshes are collected into FOUNTAIN below
    // the fountain: basin ring, water, a column with two bowls
    const STN = tmat(rep(TX.stone, 6, 1), '#4e483e', { mid: '#8a8272' });
    const lath = (pts, mat, pos, seg = 48) => { const lg = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); lg.rotateX(Math.PI / 2); const m = M(lg, mat, 0.006); m.position.copy(pos); return m; };
    lath([[2.15, 0], [2.45, 0], [2.5, 0.12], [2.42, 0.55], [2.55, 0.62], [2.55, 0.7], [2.15, 0.7], [2.15, 0.1]], STN, V3(0, 0, 0), 64);
    const water = new THREE.Mesh(new THREE.CircleGeometry(2.16, 48), MT.water); water.position.set(0, 0, 0.5); scene.add(water);
    lath([[0, 0], [0.35, 0], [0.3, 0.3], [0.22, 1.3], [0.3, 1.4], [0.22, 1.5], [0.2, 2.3], [0, 2.3]], STN, V3(0, 0, 0.4));
    lath([[0, 0], [0.2, 0], [1.1, 0.25], [1.2, 0.35], [0.0, 0.2]], STN, V3(0, 0, 1.55)); lath([[0, 0], [0.12, 0], [0.6, 0.18], [0.65, 0.26], [0, 0.14]], STN, V3(0, 0, 2.45));
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; const lion = M(geo(...ellipGeo(0.18, 0.14, 0.16)), STN, 0.004); lion.position.set(Math.cos(a) * 0.28, Math.sin(a) * 0.28, 1.15); }
    for (const o of scene.children.slice(nF)) FOUNTAIN.add(o); scene.add(FOUNTAIN);
    // market stalls on a ring
    const goods = (k, x, y, a) => { const up = V3(Math.cos(a), Math.sin(a), 0);
      if (k === 0) for (let i = 0; i < 24; i++) { const ap2 = M(new THREE.SphereGeometry(0.06, 10, 8), i % 3 ? MT.red : MT.green, 0.002); ap2.position.set(x + (R0() - 0.5) * 1.4, y + (R0() - 0.5) * 0.4, 0.95 + R0() * 0.06); }
      if (k === 1) { box(1.5, 0.6, 0.08, MT.ice, [x, y, 0.92], 0.003); for (let i = 0; i < 6; i++) { const f = M(geo(...ellipGeo(0.2, 0.05, 0.035)), MT.fish, 0.002); f.position.set(x - 0.6 + i * 0.24, y + (R0() - 0.5) * 0.3, 0.99); f.rotation.z = 0.3 * (R0() - 0.5); } window.FISHP = V3(x, y, 1.0); }
      if (k === 2) { for (let i = 0; i < 6; i++) { const pan = cyl(0.11, 0.02, MT.steel, [x - 0.6 + i * 0.24, y + 0.2, 1.75], 0.002, 20); pan.rotation.set(Math.PI / 2, 0, a); } for (let i = 0; i < 14; i++) { const key = box(0.015, 0.004, 0.07, toon('#d8b860', '#6a5010', { rim: '#fff', rimAmt: 1 }), [x - 0.7 + i * 0.1, y + 0.25, 1.95], 0.001); key.rotation.z = a; }
        const radio = M(new RoundedBoxGeometry(0.3, 0.12, 0.18, 2, 0.02), MT.red, 0.002); radio.position.set(x + 0.5, y, 1.0); }
      if (k === 3) for (let i = 0; i < 5; i++) { const jar = cyl(0.06, 0.16, toon('#e0a030', '#6a4010', { rim: '#fff', rimAmt: 0.9 }), [x - 0.5 + i * 0.25, y, 1.0], 0.002, 14); jar.rotation.x = 0; jar.geometry = new THREE.CylinderGeometry(0.06, 0.06, 0.16, 14); jar.geometry.rotateX(Math.PI / 2); jar.children[0].geometry = jar.geometry; }
      void up; };
    for (let i = 0; i < 7; i++) { const a = -0.4 + i * 0.75, r = 7.2, x = Math.cos(a) * r, y = Math.sin(a) * r, k = i % 4;
      const G0 = new THREE.Group(); scene.add(G0);
      const table = box(1.8, 0.8, 0.08, MT.wood, [x, y, 0.86], 0.004); table.rotation.z = a + Math.PI / 2;
      for (const [dx, dy] of [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]]) { const c2 = Math.cos(a + Math.PI / 2), s2 = Math.sin(a + Math.PI / 2); box(0.06, 0.06, 2.2, MT.wood, [x + dx * c2 - dy * s2, y + dx * s2 + dy * c2, 1.1], 0.003); }
      const aw = M(new THREE.PlaneGeometry(2.1, 1.3, 12, 6), tmat(TX.awning[k], '#3a3030'), 0.003, true); aw.material.side = THREE.DoubleSide; aw.position.set(x, y, 2.25); aw.rotation.set(-0.35, 0, a + Math.PI / 2, 'ZXY'); aw.rotation.order = 'ZXY'; aw.rotation.set(-0.35, 0, a + Math.PI / 2);
      aw.userData.base = aw.geometry.attributes.position.array.slice(); STALLS.push(aw);
      goods(k, x, y, a);
      for (let j = 0; j < 3; j++) box(0.5, 0.35, 0.3, MT.wood, [x + Math.cos(a) * 0.8 + (R0() - 0.5), y + Math.sin(a) * 0.8 + (R0() - 0.5), 0.15], 0.003);
    }
    // houses: plaster walls with modelled windows (recessed glass, frames, sills, shutters, flower boxes), balconies, shop fronts with signs
    // and awnings, gutters, roofs with chimneys. A ring around the square, then two rows up the road north toward the volcano.
    const WALLC = ['#d8c8a8', '#c8a888', '#b8c0b0', '#e0d0b8', '#c0a8a0', '#d0c098'], SHUT = ['#3a6a4a', '#7a3a2a', '#3a4a7a', '#5a5a3a'];
    const NAMES = ['BREAD', 'POST', 'CAFÉ LUMA', 'TAILOR', 'KEYS & LOCKS', 'BOOKS', 'PHARMACY', 'HARDWARE', 'FLOWERS', 'BARBER', 'CHEESE', 'SHOES', 'TEA', 'CLOCKS'];
    const plasterTex = k => texCanvas(512, 512, (c, w, h) => { const r = rng(60 + k); c.fillStyle = WALLC[k % 6]; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(60,50,40,${r() * 0.07})`; c.fillRect(r() * w, r() * h, 3, 3); }
      for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(90,80,60,${0.08 + r() * 0.1})`; c.beginPath(); c.ellipse(r() * w, r() * h, 30 + r() * 80, 20 + r() * 50, r() * 3, 0, 7); c.fill(); }
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(150,120,90,0.5)'; const x = r() * w, y = r() * h; c.fillRect(x, y, 40 + r() * 40, 20 + r() * 20); c.strokeStyle = 'rgba(80,60,40,0.4)'; c.strokeRect(x, y, 40, 20); }
      const gr = c.createLinearGradient(0, h * 0.7, 0, h); gr.addColorStop(0, 'rgba(50,45,35,0)'); gr.addColorStop(1, 'rgba(50,45,35,0.35)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
    const signTex = n => texCanvas(512, 96, (c, w, h) => { c.fillStyle = '#2a2622'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8a860'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#f0e4c4'; let fs = 58; c.font = `900 ${fs}px "PB Display", sans-serif`; while (c.measureText(n).width > w - 50) { fs -= 2; c.font = `900 ${fs}px "PB Display", sans-serif`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, w / 2, h / 2 + 3); });
    const glassTex = texCanvas(128, 192, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#5a6a78'); gr.addColorStop(0.45, '#2a323c'); gr.addColorStop(1, '#1a1e24'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(220,230,240,0.35)'; c.beginPath(); c.moveTo(10, 0); c.lineTo(50, 0); c.lineTo(10, 70); c.fill(); c.fillStyle = 'rgba(240,230,210,0.5)'; c.fillRect(w * 0.55, h * 0.2, 30, 90); c.fillStyle = '#e8e0d0'; c.fillRect(w / 2 - 3, 0, 6, h); c.fillRect(0, h * 0.45, w, 6); });
    const GLASS = new THREE.MeshBasicMaterial({ map: glassTex }), FRAME = toon('#ece6da', '#8a8478', { rim: '#ffffff', rimAmt: 0.4 }), IRON = toon('#2a2a2e', '#0a0a0c', { rim: '#ffffff', rimAmt: 0.5 });
    function house(x, y, yaw, wid, hgt, k, z0 = 0) {
      const G0 = new THREE.Group(); G0.position.set(x, y, z0); G0.rotation.z = yaw; scene.add(G0); const put = m => { G0.add(m); return m; }, R = rng(80 + k);
      const add = (geo2, mat, pos, ol = 0.004) => { const m = M(geo2, mat, ol); m.position.set(...pos); return put(m); };
      const D = 5, F = D / 2;   // local +y is the facade
      add(new THREE.BoxGeometry(wid, D, hgt), toon('#ffffff', '#5a5448', { rimAmt: 0, map: rep(plasterTex(k), wid / 4, hgt / 4), mid: '#a09888' }), [0, 0, hgt / 2], 0.006);
      add(new THREE.BoxGeometry(wid + 0.06, 0.12, 0.2), toon('#8a8070', '#3a342a', { rimAmt: 0 }), [0, F + 0.04, 3.4]);                       // string course
      add(new THREE.BoxGeometry(wid + 0.04, 0.1, 0.6), toon('#7a7468', '#2a2620', { rimAmt: 0 }), [0, F + 0.03, 0.3]);                        // plinth
      const shut = toon(SHUT[k % 4], '#14181a', { rim: '#ffffff', rimAmt: 0.3 }), floors = Math.floor((hgt - 3.6) / 2.6), nW = wid > 7 ? 3 : 2;
      for (let fl = 0; fl < floors; fl++) for (let i = 0; i < nW; i++) { const wx = (i - (nW - 1) / 2) * (wid / nW), wz = 4.3 + fl * 2.6;
        const gl2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4), GLASS); gl2.position.set(wx, F + 0.005, wz); gl2.rotation.x = Math.PI / 2; gl2.rotateY(Math.PI); put(gl2);
        add(new THREE.BoxGeometry(1.06, 0.12, 0.08), FRAME, [wx, F + 0.04, wz + 0.74]); add(new THREE.BoxGeometry(0.08, 0.12, 1.5), FRAME, [wx - 0.49, F + 0.04, wz]); add(new THREE.BoxGeometry(0.08, 0.12, 1.5), FRAME, [wx + 0.49, F + 0.04, wz]);
        add(new THREE.BoxGeometry(1.2, 0.24, 0.07), FRAME, [wx, F + 0.1, wz - 0.74]);                                                                        // sill
        const open = R() > 0.35; for (const s2 of [-1, 1]) { const sh = add(new THREE.BoxGeometry(0.46, 0.05, 1.42), shut, [0, 0, 0], 0.003); if (open) { sh.position.set(wx + s2 * 0.76, F + 0.18, wz); sh.rotation.z = s2 * 0.5; } else { sh.position.set(wx + s2 * 0.23, F + 0.08, wz); }
          for (let l = 0; l < 6; l++) { const sl = add(new THREE.BoxGeometry(0.4, 0.02, 0.03), toon('#000000', '#000000', { rimAmt: 0 }), [0, 0, 0], 0); sl.position.copy(sh.position).add(V3(0, 0.03, -0.55 + l * 0.22)); sl.rotation.copy(sh.rotation); sl.material.transparent = true; sl.material.opacity = 0.25; } }
        if (fl === 0 && R() > 0.4) { add(new THREE.BoxGeometry(0.9, 0.22, 0.18), toon('#6a4a2a', '#2a1a0a', { rimAmt: 0.3 }), [wx, F + 0.16, wz - 0.62]); for (let f = 0; f < 6; f++) add(new THREE.SphereGeometry(0.07, 8, 6), toon(['#d83a3a', '#f2c234', '#e86aa0'][f % 3], '#5a1010', { rimAmt: 0.4 }), [wx - 0.36 + f * 0.145, F + 0.2, wz - 0.48], 0.002);
          for (let f = 0; f < 5; f++) add(new THREE.SphereGeometry(0.06, 6, 5), toon('#4a8a3a', '#1a3a10', { rimAmt: 0.3 }), [wx - 0.3 + f * 0.15, F + 0.26, wz - 0.53], 0.002); } }
      if (floors > 1 && k % 2 === 0) { add(new THREE.BoxGeometry(wid * 0.55, 0.9, 0.12), toon('#b8b0a0', '#4a4438', { rimAmt: 0.2 }), [0, F + 0.45, 6.85 - 0.8]);       // balcony
        for (let b = 0; b <= 14; b++) add(new THREE.BoxGeometry(0.03, 0.03, 0.85), IRON, [-wid * 0.27 + b * wid * 0.54 / 14, F + 0.86, 6.5], 0.0015); add(new THREE.BoxGeometry(wid * 0.56, 0.05, 0.05), IRON, [0, F + 0.86, 6.92], 0.002); }
      // shop front: door, display window, sign, striped awning
      const gl3 = new THREE.Mesh(new THREE.PlaneGeometry(wid * 0.42, 1.9), GLASS); gl3.position.set(-wid * 0.18, F + 0.005, 1.65); gl3.rotation.x = Math.PI / 2; gl3.rotateY(Math.PI); put(gl3);
      add(new THREE.BoxGeometry(wid * 0.44, 0.14, 0.1), FRAME, [-wid * 0.18, F + 0.05, 2.62]); add(new THREE.BoxGeometry(wid * 0.44, 0.2, 0.1), FRAME, [-wid * 0.18, F + 0.08, 0.7]);
      add(new THREE.BoxGeometry(1.0, 0.08, 2.2), toon(SHUT[(k + 1) % 4], '#14181a', { rim: '#ffffff', rimAmt: 0.3 }), [wid * 0.25, F + 0.03, 1.1]); add(new THREE.SphereGeometry(0.04, 8, 6), toon('#d8b860', '#6a5010', { rim: '#fff', rimAmt: 1 }), [wid * 0.25 + 0.35, F + 0.1, 1.1], 0.001);
      add(new THREE.BoxGeometry(1.3, 0.3, 0.16), toon('#8a8478', '#3a3630'), [wid * 0.25, F + 0.15, 0.06]);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(wid * 0.7, wid * 0.7 * 96 / 512), new THREE.MeshBasicMaterial({ map: signTex(NAMES[k % NAMES.length]) })); sg.position.set(0, F + 0.07, 3.05); sg.rotation.x = Math.PI / 2; sg.rotateY(Math.PI); put(sg);
      add(new THREE.BoxGeometry(wid * 0.72, 0.06, wid * 0.7 * 96 / 512 + 0.06), toon('#2a2622', '#0a0908'), [0, F + 0.03, 3.05], 0.002);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(wid * 0.46, 0.9), tmat(TX.awning[k % 4], '#3a3030')); aw.material.side = THREE.DoubleSide; aw.position.set(-wid * 0.18, F + 0.42, 2.55); aw.rotation.x = Math.PI / 2 + 1.0; put(aw);
      // gutter + downpipe, roof, chimney
      add(new THREE.BoxGeometry(wid + 0.3, 0.16, 0.14), toon('#8a8e92', '#3a3e42', { rim: '#ffffff', rimAmt: 0.6 }), [0, F + 0.2, hgt]); add(new THREE.BoxGeometry(0.1, 0.1, hgt), toon('#8a8e92', '#3a3e42', { rim: '#ffffff', rimAmt: 0.6 }), [wid / 2 - 0.2, F + 0.18, hgt / 2]);
      const rg = new THREE.BufferGeometry(); const hw = wid / 2 + 0.25, hd = F + 0.35, rh = 2.2; rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-hw, -hd, 0, hw, -hd, 0, hw, hd, 0, -hw, hd, 0, -hw, 0, rh, hw, 0, rh]), 3));
      rg.setIndex([0, 1, 5, 0, 5, 4, 2, 3, 4, 2, 4, 5, 1, 2, 5, 3, 0, 4]); rg.computeVertexNormals(); add(rg, toon('#9a5238', '#3a1810', { rim: '#ffd8c0', rimAmt: 0.3, mid: '#6a3424' }), [0, 0, hgt]);
      for (let r2 = 0; r2 < 7; r2++) add(new THREE.BoxGeometry(wid + 0.5, 0.05, 0.04), toon('#5a2a1a', '#2a1008', { rimAmt: 0 }), [0, F + 0.35 - r2 * (F + 0.35) / 7 - 0.02, hgt + r2 * rh / 7 + 0.03], 0).rotation.x = -Math.atan2(rh, F + 0.35);
      add(new THREE.BoxGeometry(0.6, 0.6, 1.6), toon('#8a6a5a', '#3a2a20'), [wid * 0.28, -0.6, hgt + 1.6]);
      return G0;
    }
    let hk = 0; for (let i = 0; i < 14; i++) { const a = i * (Math.PI * 2 / 14) + 0.1; if (Math.abs(a - Math.PI / 2) < 0.28) continue; const r = 14 + 2.5; house(Math.cos(a) * r, Math.sin(a) * r, a + Math.PI / 2, 6.2, 8 + (i % 3) * 1.5 + 1, hk++); }
    // the road north, climbing toward the volcano, with houses on both sides
    { const road = plane(5.5, 60, MT.cobble, V3(0, 44, 1.44), V3(0, -0.06, 1).normalize(), V3(0, 1, 0)); void road;
      for (let j = 0; j < 7; j++) for (const sd of [-1, 1]) { const yy = 20 + j * 7.4; house(sd * 6.6, yy, sd * Math.PI / 2, 7.0, 9 + ((j + (sd > 0 ? 1 : 0)) % 3) * 1.3, hk++, yy * 0.06 - 1.2); } }
    // volcano backdrop north
    plane(310, 116, new THREE.MeshBasicMaterial({ map: TX.volcano, fog: false }), V3(0, 188, 14), V3(0, -1, 0));   // inside the camera's far plane (200 m)
    // lamp post + bunting
    const lp = cyl(0.07, 4, MT.dark, [3.4, -3.4, 2], 0.004, 10); lp.rotation.x = 0; lp.geometry = new THREE.CylinderGeometry(0.06, 0.09, 4, 10); lp.geometry.rotateX(Math.PI / 2); lp.children[0].geometry = lp.geometry;
    const lantern = M(new RoundedBoxGeometry(0.3, 0.3, 0.45, 2, 0.03), toon('#e8e0c0', '#6a6040', { rim: '#fff', rimAmt: 0.8 }), 0.004); lantern.position.set(3.4, -3.4, 4.2);
    // bunting: two strings sagging between the lamp post and house fronts, small cloth flags hanging from them
    window.FLAGS = []; const strM = toon('#e8e2d4', '#6a6458', { rimAmt: 0.3 });
    for (const [A, B, n] of [[V3(3.4, -3.4, 3.95), V3(-10.6, 8.2, 6.2), 30], [V3(3.4, -3.4, 3.95), V3(12.4, 7.6, 6.0), 26]]) {
      const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, p = A.clone().lerp(B, u); p.z -= Math.sin(u * Math.PI) * 1.1; pts.push(p); }
      M(geo(...tubeGeo(pts, 0.008, 5)), strM, 0.002);
      for (let i = 1; i < n; i++) { const u = i / n, p = A.clone().lerp(B, u); p.z -= Math.sin(u * Math.PI) * 1.1 + 0.15; const fl = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.3, 3), toon(['#d83a2a', '#f2c234', '#3a7ad8', '#3a9a4a'][i % 4], '#2a2020', { rimAmt: 0.3 })); fl.position.copy(p); fl.rotation.x = Math.PI; fl.userData.yaw = Math.atan2(B.y - A.y, B.x - A.x); scene.add(fl); window.FLAGS.push(fl); } }
  }
  function lighting() {
    const sky = new THREE.DirectionalLight(hex('#e8ecf0'), 1.5); sky.position.set(-6, -10, 20); sky.castShadow = true; sky.shadow.mapSize.set(4096, 4096); const sc = sky.shadow.camera; sc.left = sc.bottom = -20; sc.right = sc.top = 20; sc.far = 60; sky.shadow.bias = -0.0004; scene.add(sky);
    const fill = new THREE.HemisphereLight(hex('#c8d0d8'), hex('#4a4640'), 0.0); scene.add(fill);
    const bounce = new THREE.DirectionalLight(hex('#b8c0c8'), 1.25); bounce.position.set(4, 3, 12); scene.add(bounce);   // overcast: strong soft top fill so cast shadows read as mid tones, not black
    for (let i = 0; i < 7; i++) { const a = -0.4 + i * 0.75; const b = new THREE.PointLight(hex('#ffc070'), 1.6, 3, 1.5); b.position.set(Math.cos(a) * 7.2, Math.sin(a) * 7.2, 1.9); scene.add(b); }
  }
  // ---------------------------------------------------------------- live: spray, awnings, flags, pigeons, fish-ice steam
  const JETS = Array.from({ length: 4 }, (_, i) => i * Math.PI / 2 + 0.4);
  // spray as depth-tested 3D points (a 2D overlay drew the jets through the stone rim)
  const SPN = 4 * 60 + 90, SPP = new Float32Array(SPN * 3), SPG = new THREE.BufferGeometry(); SPG.setAttribute('position', new THREE.BufferAttribute(SPP, 3));
  const SPRAY = new THREE.Points(SPG, new THREE.PointsMaterial({ map: texCanvas(32, 32, (c) => { const gr = c.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(235,245,255,0.6)'); gr.addColorStop(1, 'rgba(235,245,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 32, 32); }), color: hex('#eef6ff'), size: 0.12, transparent: true, opacity: 0.8, depthWrite: false })); scene.add(SPRAY);
  function spray(t) { let n = 0; const r = rng(Math.floor(t * 30));
    for (const a of JETS) for (let k = 0; k < 60; k++) { const s = ((t * 0.9 + k / 60) % 1), d = 0.3 + s * 1.5, z = 1.15 + s * 0.9 - s * s * 1.45; SPP.set([Math.cos(a) * d + (r() - 0.5) * 0.03, Math.sin(a) * d + (r() - 0.5) * 0.03, Math.max(0.5, z)], n * 3); n++; }
    for (let k = 0; k < 90; k++) { const a = k / 90 * 6.283, s = (t * 1.2 + k * 0.37) % 1; SPP.set([Math.cos(a) * 0.66, Math.sin(a) * 0.66, 2.7 - s * 1.0], n * 3); n++; }
    SPG.attributes.position.needsUpdate = true; }
  const PRC = new THREE.Raycaster();
  const PIG = Array.from({ length: 14 }, (_, i) => ({ x: (R0() - 0.5) * 8, y: -2 - R0() * 4, ph: R0() * 6, fly: i < 5 }));
  // window.SQUARE_PIGEONS = false hides them; window.SQUARE_PIG_AVOID = () => [[V3 centre, radius], ...] skips any pigeon within a radius (ground plane) of a point
  // window.SQUARE_PIG_OCCLUDERS = () => [meshes]: a pigeon that overlaps one of them on screen (ray from the camera) is skipped.
  // (they are 2D, drawn over the render, so a pigeon behind a character or the basin would show through it). Defaults: on, no zones.
  function pigeons(t) { if (window.SQUARE_PIGEONS === false) return; const AV = window.SQUARE_PIG_AVOID ? window.SQUARE_PIG_AVOID(t) : null, OC = window.SQUARE_PIG_OCCLUDERS ? window.SQUARE_PIG_OCCLUDERS(t).filter(m => m && m.isMesh && m.visible) : null; g.save(); for (const p of PIG) { let P3 = V3(p.x + Math.sin(t * 0.7 + p.ph) * 0.2, p.y, 0.1);
      if (p.fly) { const k = clamp((t % 4) / 4, 0, 1); P3 = V3(p.x + k * 6, p.y + k * 3, 0.1 + k * 6); }
      if (AV && AV.some(([c, r]) => Math.hypot(P3.x - c.x, P3.y - c.y) < r)) continue;
      if (OC) { PRC.set(cam.position, P3.clone().sub(cam.position).normalize()); PRC.far = 200; if (PRC.intersectObjects(OC, false).length) continue; }   // overlapping an occluder on screen (behind it, or reading as sitting on it)
      const [x, y, z] = FX.project(P3); if (z > 1) continue; const s = 0.16 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / Math.max(1, cam.position.distanceTo(P3)), dir = Math.sin(p.ph * 3) > 0 ? 1 : -1, peck = !p.fly && Math.sin(t * 5 + p.ph * 7) > 0.6 ? 0.25 : 0;
      g.save(); g.translate(x, y); g.scale(dir, 1); g.lineWidth = Math.max(1, s * 0.06); g.strokeStyle = '#1a1820';
      if (!p.fly) { g.strokeStyle = '#c86a5a'; g.beginPath(); g.moveTo(-s * 0.05, -s * 0.15); g.lineTo(-s * 0.08, 0); g.moveTo(s * 0.08, -s * 0.15); g.lineTo(s * 0.1, 0); g.stroke(); g.strokeStyle = '#1a1820'; }
      g.fillStyle = '#7e828e'; g.beginPath(); g.ellipse(0, -s * 0.38, s * 0.5, s * 0.26, -0.15, 0, 7); g.fill(); g.stroke();                             // body
      g.fillStyle = '#5a5e6a'; g.beginPath(); g.moveTo(-s * 0.45, -s * 0.42); g.lineTo(-s * 0.85, -s * 0.5); g.lineTo(-s * 0.45, -s * 0.3); g.fill();                // tail
      g.fillStyle = '#9a9eaa'; g.beginPath(); g.ellipse(-s * 0.08, -s * 0.44, s * 0.32, s * (p.fly ? 0.12 : 0.16), -0.2, 0, 7); g.fill();                           // wing
      if (p.fly) { const fl = Math.sin(t * 30 + p.ph) * s * 0.8; g.fillStyle = '#8a8e9a'; g.beginPath(); g.moveTo(-s * 0.2, -s * 0.45); g.lineTo(-s * 0.1, -s * 0.45 - fl); g.lineTo(s * 0.25, -s * 0.45); g.fill(); g.stroke(); }
      g.fillStyle = '#6e7a8a'; g.beginPath(); g.arc(s * 0.42, -s * (0.68 - peck), s * 0.17, 0, 7); g.fill(); g.stroke();                                           // head
      g.fillStyle = '#5a9a8a'; g.beginPath(); g.arc(s * 0.34, -s * (0.54 - peck * 0.5), s * 0.1, 0, 7); g.fill();                                                    // green neck sheen
      g.fillStyle = '#e8a040'; g.beginPath(); g.moveTo(s * 0.57, -s * (0.7 - peck)); g.lineTo(s * 0.7, -s * (0.66 - peck)); g.lineTo(s * 0.57, -s * (0.63 - peck)); g.fill();
      g.fillStyle = '#ff7a2a'; g.beginPath(); g.arc(s * 0.46, -s * (0.71 - peck), s * 0.035, 0, 7); g.fill(); g.restore(); } g.restore(); }
  function live(t) { for (const aw of STALLS) { const p = aw.geometry.attributes.position, b = aw.userData.base; for (let i = 0; i < p.count; i++) { const y = b[i * 3 + 1]; p.array[i * 3 + 2] = Math.sin(t * 3 + b[i * 3] * 2) * 0.03 * (0.65 - y) / 1.3; } p.needsUpdate = true; }
    window.FLAGS.forEach((f, i) => { f.rotation.set(Math.PI + Math.sin(t * 4 + i) * 0.25, 0, f.userData.yaw || 0); }); }
  function grade(seed) {
    bg2.filter = 'brightness(0.7) contrast(2.2) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.2; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = 'saturate(0.8) contrast(1.06)'; g.drawImage(satC, 0, 0); g.restore();   // flashback: slightly desaturated grey day
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,12,16,.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  }
  adopt(n00, false);   // objects made when the file was included; the root joins the scene on the first build (spray, glints...)
  const show = v => { ROOT.visible = v; if (v && BG) { scene.background = BG; scene.fog = FOG; } };
  const fountain = { group: FOUNTAIN, get meshes() { const m = []; FOUNTAIN.traverse(o => { if (o.isMesh) m.push(o); }); return m; }, spray: SPRAY, show(v) { FOUNTAIN.visible = v; SPRAY.visible = v; }, spraying(v) { SPRAY.visible = v; } };
  return { root: ROOT, show, adopt, fountain, env, build, lighting, live: t => { spray(t); live(t); }, overlay: (t, o = {}) => { if (!ROOT.visible) return; pigeons(t); }, grade };
})();
function squareBuild() { const n = scene.children.length; SQUARE_SET.env(); SQUARE_SET.build(); SQUARE_SET.lighting(); SQUARE_SET.adopt(n); }
const SQUARE_FOUNTAIN = SQUARE_SET.fountain;   // { group, meshes, spray, show(bool), spraying(bool) }
function squareShow(v) { SQUARE_SET.show(v); }   // hide/show the whole set (lights included) and put its background + fog on the scene
const SQUARE_ROOT = SQUARE_SET.root;
function squareLive(t) { SQUARE_SET.live(t); }
function squareOverlay(t, o) { SQUARE_SET.overlay(t, o); }
function squareGrade(seed) { SQUARE_SET.grade(seed); }
