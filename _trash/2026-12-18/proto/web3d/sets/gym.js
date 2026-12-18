// sets/gym.js: set `gym_festival` (film loyalty_meter, chunks 1 and 9). Built in code, all names invented (Westbridge High, the Owls).
// Include in a chunk scene inside a loadSet closure:  //#include sets/gym.js   then  gymBuild();
// Every frame:  gymLive(t)  before the render;  gymGrade(seed, o)  after drawing the render to the canvas.
// Plan (metres, Z up): court x -14..14, y -7.5..7.5, floor z 0; ceiling trusses at z 11.
//   Bleachers on both long sides: tier i (0..11) starts at |y| = 8 + i*0.85, top at z = (i+1)*0.47; people sit on tier i+1's front edge, feet on tier i.
//   GYM.seat(i, x, side) -> [V3 hip-floor home, yaw] for a rigged sitter (feet on tier i, facing the court). side = +1 (north stand) or -1.
//   The centre-hung screen (4 faces) hangs at z 7.2 over the court centre; GYM.screenTex(tex) puts a texture (a render target) on the N and S faces,
//   GYM.overlayTex(tex) puts a transparent overlay just in front of them.
//   The crowd: ~1500 instanced stickmen (torso, head with two eyes, thighs, two arms, a phone); GYM.crowd(t, f) poses them every frame:
//   f(i, P) -> { look: V3 world point the head turns to, arm: 'down'|'clap'|'phone'|'point'|'pump', at: V3 (point/phone target) }.
//   GYM.hole(x0, x1, rows, side) clears instanced seats (for rigged characters) - call before gymBuild().
// Clutter: maple floor with court lines and an owl centre logo, folded hoops, end-wall scoreboard, padded walls, festival bunting,
//   string lights, a WINTER FESTIVAL banner, balloon clusters, exit signs, trusses with high-bay lamps, confetti falling, phone screens.
const GYM = (() => {
  const API = {}, R0 = rng(909), holes = [];
  const TIER = 0.85, RISE = 0.47, NT = 12, Y0 = 8.0, XL = 14;
  API.TIER = TIER; API.RISE = RISE; API.Y0 = Y0;
  API.tierY = (i, side = 1) => side * (Y0 + i * TIER);
  API.seat = (i, x, side = 1) => [V3(x, side * (Y0 + (i + 1) * TIER + 0.12), (i + 1) * RISE), side > 0 ? -Math.PI / 2 : Math.PI / 2];
  API.hole = (x0, x1, r0, r1, side) => holes.push([x0, x1, r0, r1, side]);
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const TX = {
    floor: texCanvas(2048, 1024, (c, w, h) => { const r = rng(5); c.fillStyle = '#c98f52'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) for (let x = -r() * 300; x < w; x += 180 + r() * 260) { const v = r(); c.fillStyle = `rgba(${150 + v * 60},${95 + v * 40},${50 + v * 25},0.55)`; c.fillRect(x, y, 175 + r() * 250, 15); c.fillStyle = 'rgba(60,30,10,0.35)'; c.fillRect(x, y, 2, 16); }
      for (let i = 0; i < 1200; i++) { c.fillStyle = `rgba(90,50,20,${r() * 0.12})`; c.fillRect(r() * w, r() * h, 20 + r() * 120, 1); }
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(30,20,10,${0.05 + r() * 0.08})`; c.beginPath(); c.ellipse(r() * w, r() * h, 4 + r() * 18, 2 + r() * 6, r() * 3, 0, 7); c.fill(); }   // scuffs
      const X = x => (x + 15) / 30 * w, Y = y => (y + 8.5) / 17 * h, line = (col, lw, f) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); f(); c.stroke(); };
      c.fillStyle = 'rgba(110,40,140,0.55)'; c.fillRect(X(-14), Y(-7.5), X(-8.2) - X(-14), Y(7.5) - Y(-7.5)); c.fillRect(X(8.2), Y(-7.5), X(14) - X(8.2), Y(7.5) - Y(-7.5));   // painted keys at both ends
      line('#f4efe6', 7, () => c.rect(X(-14), Y(-7.5), X(14) - X(-14), Y(7.5) - Y(-7.5)));
      line('#f4efe6', 7, () => { c.moveTo(X(0), Y(-7.5)); c.lineTo(X(0), Y(7.5)); });
      line('#f4efe6', 7, () => c.ellipse(X(0), Y(0), X(1.8) - X(0), Y(1.8) - Y(0), 0, 0, 7));
      for (const s of [-1, 1]) { line('#f4efe6', 7, () => c.ellipse(X(s * 12.4), Y(0), X(6.7) - X(0), Y(6.7) - Y(0), 0, s > 0 ? Math.PI / 2 : -Math.PI / 2, s > 0 ? Math.PI * 1.5 : Math.PI / 2)); }
      c.save(); c.translate(X(0), Y(0)); c.fillStyle = '#5a2a78'; c.beginPath(); c.ellipse(0, 0, X(1.45) - X(0), Y(1.45) - Y(0), 0, 0, 7); c.fill();   // owl logo
      c.fillStyle = '#f2c84a'; c.beginPath(); c.ellipse(0, 6, 46, 58, 0, 0, 7); c.fill(); c.fillStyle = '#5a2a78'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 20, -8, 16, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(s * 20, -8, 7, 0, 7); c.fill(); c.fillStyle = '#5a2a78'; }
      c.fillStyle = '#e88a2a'; c.beginPath(); c.moveTo(-7, 4); c.lineTo(7, 4); c.lineTo(0, 16); c.fill(); c.restore();
      c.save(); c.translate(X(0), Y(-5.2)); c.fillStyle = 'rgba(244,239,230,0.85)'; c.font = '900 64px "PB Big", sans-serif'; c.textAlign = 'center'; c.fillText('WESTBRIDGE OWLS', 0, 0); c.restore(); }),
    wall: texCanvas(1024, 512, (c, w, h) => { const r = rng(7); c.fillStyle = '#c8c2b4'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 32; x < w; x += 64) { c.fillStyle = `rgba(${170 + r() * 40},${165 + r() * 35},${150 + r() * 30},0.6)`; c.fillRect(x + 1, y + 1, 62, 30); }
      c.fillStyle = 'rgba(80,70,60,0.25)'; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 2); }),
    pad: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#4a2466'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { c.fillStyle = 'rgba(20,6,30,0.6)'; c.fillRect(x, 0, 4, h); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x + 8, 0, 10, h); } }),
    bleach: texCanvas(512, 256, (c, w, h) => { const r = rng(9); c.fillStyle = '#b07a42'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(80,40,10,${r() * 0.2})`; c.fillRect(r() * w, r() * h, 30 + r() * 90, 1); }
      for (let x = 0; x < w; x += 128) { c.fillStyle = 'rgba(40,20,5,0.5)'; c.fillRect(x, 0, 3, h); } for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(30,20,10,${0.2 + r() * 0.3})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); c.fill(); } }),
    banner: texCanvas(2048, 384, (c, w, h) => { c.fillStyle = '#2a0f44'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2c84a'; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 18, w, 18);
      c.font = '900 210px "PB Big", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText('WINTER FESTIVAL', w / 2, h / 2 + 8);
      const r = rng(3); for (let i = 0; i < 70; i++) { c.fillStyle = ['#ff7ab8', '#8fd4ff', '#f2c84a'][i % 3]; const x = r() * w, y = r() * h; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 5 : 12; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); } }),
    score: texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#0c0c10'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a3a44'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
      c.font = '700 64px "PB Mono", monospace'; c.textAlign = 'center'; c.fillStyle = '#f2c84a'; c.fillText('HOME', 230, 90); c.fillText('GUEST', 794, 90);
      c.font = '700 190px "PB Mono", monospace'; c.fillStyle = '#ff3a2a'; c.fillText('48', 230, 290); c.fillText('45', 794, 290); c.fillStyle = '#5aff8a'; c.font = '700 120px "PB Mono", monospace'; c.fillText('HALF', 512, 440); }),
    exit: texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#0a3a1a'; c.fillRect(0, 0, w, h); c.font = '900 70px "PB Big", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#6aff9a'; c.fillText('EXIT', w / 2, h / 2 + 4); }),
    screenOff: texCanvas(512, 288, (c, w, h) => { c.fillStyle = '#0a0612'; c.fillRect(0, 0, w, h); }),
  };
  const M_ = {
    floor: toon('#ffffff', '#8a6a52', { map: rep(TX.floor, 1, 1), rimAmt: 0, mid: '#c0a48c' }),
    wall: toon('#ffffff', '#5a5866', { map: rep(TX.wall, 6, 3), rimAmt: 0 }),
    pad: toon('#ffffff', '#3a2a50', { map: rep(TX.pad, 8, 1), rimAmt: 0 }),
    bleach: toon('#ffffff', '#5a3a2a', { map: rep(TX.bleach, 10, 1), rimAmt: 0.2, rim: '#ffd8a0' }),
    riser: toon('#3a2a26', '#120a08', { rimAmt: 0 }),
    steel: toon('#8a8a96', '#2a2a34', { rim: '#ffffff', rimAmt: 0.5 }),
    dark: toon('#22222a', '#08080c', { rimAmt: 0.3, rim: '#8a7aaa' }),
    glass: new THREE.MeshBasicMaterial({ color: hex('#d8e8f0'), transparent: true, opacity: 0.35 }),
  };
  const ADD = o => { scene.add(o); return o; };
  API.build = () => {
    scene.background = hex('#07050c'); scene.fog = new THREE.FogExp2(hex('#120a1c'), 0.018);
    // floor, walls, ceiling
    const fl = ADD(new THREE.Mesh(new THREE.PlaneGeometry(30, 17), M_.floor)); fl.receiveShadow = true;
    const apron = ADD(new THREE.Mesh(new THREE.PlaneGeometry(60, 50), toon('#6a4a30', '#2a1a10', { rimAmt: 0 }))); apron.position.z = -0.01; apron.receiveShadow = true;
    for (const s of [-1, 1]) { const w = plane(36, 12, M_.wall, V3(s * 16, 0, 6 + 0.01), V3(-s, 0, 0)); w.castShadow = true;
      const p = plane(36, 2, M_.pad, V3(s * 15.95, 0, 1), V3(-s, 0, 0));
      const wl = plane(34, 9, M_.wall, V3(0, s * 19.5, 8.5), V3(0, -s, 0)); void p; void wl; }
    const ceil = plane(36, 42, toon('#2a2632', '#0a080e', { rimAmt: 0 }), V3(0, 0, 12), V3(0, 0, -1), V3(0, 1, 0)); void ceil;
    // trusses and high-bay lamps
    API.lamps = [];
    for (let x = -12; x <= 12; x += 6) { const tr = box(0.3, 38, 0.5, M_.steel, [x, 0, 11.2], 0.006); ADD(tr);
      for (let y = -13; y <= 13; y += 0.9) { const d = box(0.04, 0.04, 0.62, M_.steel, [x, y, 11.2], 0.002); d.rotation.x = 0.6 * ((Math.round(y / 0.9) % 2) ? 1 : -1); ADD(d); }
      for (const y of [-9, 0, 9]) { const hood = cyl(0.42, 0.35, M_.dark, [x, y, 10.6], 0.006, 18); ADD(hood);
        const disc = ADD(new THREE.Mesh(new THREE.CircleGeometry(0.36, 20), new THREE.MeshBasicMaterial({ color: hex('#fff2d8') }))); disc.position.set(x, y, 10.41); disc.rotation.x = Math.PI; API.lamps.push(disc); } }
    // bleachers: risers, seat planks, steel rails, aisles with steps
    for (const s of [-1, 1]) for (let i = 0; i < NT; i++) {
      const y0 = s * (Y0 + i * TIER), z1 = (i + 1) * RISE;
      const rs = box(XL * 2 + 1, TIER, z1, M_.riser, [0, y0 + s * TIER / 2, z1 / 2], 0.004); ADD(rs); rs.receiveShadow = true;
      const pl = box(XL * 2 + 1, 0.32, 0.05, M_.bleach, [0, y0 + s * 0.2, z1 + 0.025], 0.003); ADD(pl); pl.receiveShadow = true; pl.castShadow = true;
      const fb = box(XL * 2 + 1, 0.38, 0.03, M_.bleach, [0, y0 + s * 0.6, z1 - 0.0], 0.002); ADD(fb); fb.receiveShadow = true;
    }
    for (const s of [-1, 1]) { const rail = ADD(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, XL * 2 + 1, 8), M_.steel)); rail.rotation.z = Math.PI / 2; rail.position.set(0, s * (Y0 - 0.15), 1.0);
      for (let x = -XL; x <= XL; x += 2.5) { const post = cyl(0.025, 1.0, M_.steel, [x, s * (Y0 - 0.15), 0.5], 0.002, 8); ADD(post); }
      const back = plane(XL * 2 + 2, 7, M_.pad, V3(0, s * (Y0 + NT * TIER + 0.05), NT * RISE + 2.5), V3(0, -s, 0)); void back; }
    // end walls: folded hoops, scoreboard, exit signs, padding
    for (const s of [-1, 1]) {
      const bb = box(0.06, 1.8, 1.05, M_.glass, [s * 15.0, 0, 8.6], 0.004); ADD(bb);
      const rim = ADD(new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.018, 8, 24), toon('#ff6a1a', '#7a2a08', { rim: '#ffd0a0' }))); rim.position.set(s * 14.55, 0, 8.25); rim.rotation.y = s * 1.2;
      const arm = box(0.12, 0.12, 2.6, M_.steel, [s * 15.4, 0, 9.6], 0.003); ADD(arm);
      const ex = plane(0.9, 0.34, new THREE.MeshBasicMaterial({ map: TX.exit }), V3(s * 15.9, s * 6, 3.2), V3(-s, 0, 0)); void ex;
      const ex2 = plane(0.9, 0.34, new THREE.MeshBasicMaterial({ map: TX.exit }), V3(s * 15.9, -s * 6, 3.2), V3(-s, 0, 0)); void ex2; }
    const sb = plane(5, 2.5, new THREE.MeshBasicMaterial({ map: TX.score }), V3(15.9, 0, 5.2), V3(-1, 0, 0)); void sb;
    const sbf = box(0.2, 5.3, 2.8, M_.dark, [15.98, 0, 5.2], 0.006); ADD(sbf);
    // the festival: banner, bunting, string lights, balloons
    const bn = plane(10, 1.9, new THREE.MeshBasicMaterial({ map: TX.banner }), V3(-15.9, 0, 6.4), V3(1, 0, 0)); void bn;
    API.flags = [];
    const flagCol = ['#ff5aa8', '#f2c84a', '#8fd4ff', '#a06ae0', '#ffffff'];
    for (let k = 0; k < 6; k++) { const xa = -13 + k * 5.2; const sag = (u) => 9.6 - Math.sin(Math.PI * u) * 1.2;
      for (let j = 0; j < 26; j++) { const u = j / 25, y = lerp(-16, 16, u), z = sag(u); const f = ADD(new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([V3(0, -0.16, 0), V3(0, 0.16, 0), V3(0, 0, -0.42)]), new THREE.MeshBasicMaterial({ color: hex(flagCol[(j + k) % 5]), side: THREE.DoubleSide })));
        f.position.set(xa, y, z); API.flags.push([f, R0() * 6]); } }
    API.bulbs = [];
    const bulbM = ['#ffd9a0', '#ff8ac8', '#9ad8ff'].map(c => new THREE.MeshBasicMaterial({ color: hex(c) }));
    for (const s of [-1, 1]) for (let j = 0; j < 70; j++) { const u = j / 69, x = lerp(-15, 15, u), z = NT * RISE + 4.6 - Math.sin(Math.PI * ((u * 5) % 1)) * 0.6; const b = ADD(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), bulbM[j % 3])); b.position.set(x, s * (Y0 + NT * TIER - 0.1), z); API.bulbs.push(b); }
    for (const [x, y] of [[-13.5, 7.3], [13.5, 7.3], [-13.5, -7.3], [13.5, -7.3]]) for (let k = 0; k < 7; k++) { const c = ['#ff5aa8', '#a06ae0', '#ffffff', '#8fd4ff'][k % 4]; const bl = ADD(M(new THREE.SphereGeometry(0.3, 16, 12), toon(c, hex(c).multiplyScalar(0.35).getStyle(), { rim: '#ffffff', rimAmt: 0.9 }), 0.006)); bl.scale.set(1, 1, 1.18); bl.position.set(x + (R0() - 0.5) * 0.6, y + (R0() - 0.5) * 0.5, 2.0 + k * 0.25 + R0() * 0.4);
      const str = ADD(new THREE.Line(new THREE.BufferGeometry().setFromPoints([bl.position.clone().add(V3(0, 0, -0.34)), V3(x, y, 0.9)]), new THREE.LineBasicMaterial({ color: 0xdddddd }))); void str; }
    // centre-hung screen: a four-sided cube, N and S faces carry the live feed
    const SC = new THREE.Group(); ADD(SC); SC.position.set(0, 0, 7.2); API.SC = SC;
    const body = M(new THREE.BoxGeometry(4.8, 3.2, 2.9), M_.dark, 0.012); SC.add(body);
    const ring = M(new THREE.BoxGeometry(5.0, 3.4, 0.35), toon('#5a2a78', '#1a0a26', { rim: '#ff9ad0' }), 0.008); ring.position.z = 1.6; SC.add(ring);
    const ring2 = ring.clone(); ring2.position.z = -1.6; SC.add(ring2);
    for (const [x, y] of [[-2, -1.2], [2, -1.2], [-2, 1.2], [2, 1.2]]) { const c = ADD(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 3.8, 6), M_.steel)); c.rotation.x = Math.PI / 2; c.position.set(x, y, 10.1); }
    API.screens = []; API.overlays = [];
    for (const s of [-1, 1]) {
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.6), new THREE.MeshBasicMaterial({ map: TX.screenOff, toneMapped: false })); scr.position.set(0, s * 1.63, 0); scr.lookAt(V3(0, s * 10, 0).add(SC.position)); SC.add(scr); scr.up.set(0, 0, 1); scr.lookAt(SC.position.clone().add(V3(0, s * 10, 0))); API.screens.push(scr);
      const ov = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.6), new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false })); ov.position.set(0, s * 1.645, 0); ov.up.set(0, 0, 1); SC.add(ov); ov.lookAt(SC.position.clone().add(V3(0, s * 10, 0))); ov.visible = false; API.overlays.push(ov);
      const side = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: TX.score })); side.position.set(s * 2.42, 0, 0); side.up.set(0, 0, 1); SC.add(side); side.lookAt(SC.position.clone().add(V3(s * 10, 0, 0))); }
    API.screenLight = new THREE.PointLight(hex('#ff8ac8'), 30, 16, 1.6); API.screenLight.position.set(0, 3.5, 6.6); ADD(API.screenLight);
    API.screenLight2 = new THREE.PointLight(hex('#ff8ac8'), 30, 16, 1.6); API.screenLight2.position.set(0, -3.5, 6.6); ADD(API.screenLight2);
    // light: dimmed house lamps (cool), warm and pink festival spots on the stands, a key over row nine
    for (let x = -12; x <= 12; x += 6) for (const y of [-9, 0, 9]) { const L = new THREE.PointLight(hex('#f4ecdc'), 9, 14, 1.4); L.position.set(x, y, 10.2); ADD(L); }
    const spots = [];
    for (const s of [-1, 1]) for (const x of [-10, -3.5, 3.5, 10]) { const sp = new THREE.SpotLight(hex(x % 7 === 0 ? '#c890ff' : '#ff9ad0'), 90, 30, 0.42, 0.6, 1.2); sp.position.set(x * 0.8, -s * 3, 10.5); sp.target.position.set(x, s * 11.5, 2.5); ADD(sp); ADD(sp.target); spots.push(sp); }
    const key = new THREE.SpotLight(hex('#ffe8cc'), 160, 30, 0.22, 0.5, 1.2); key.position.set(3, 2, 10.6); key.target.position.set(0, 15.6, 4.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0012; ADD(key); ADD(key.target); API.key = key;
    const courtL = new THREE.SpotLight(hex('#fff0dc'), 140, 30, 0.6, 0.5, 1.3); courtL.position.set(0, 0, 11); courtL.target.position.set(0, 0, 0); courtL.castShadow = true; courtL.shadow.mapSize.set(2048, 2048); ADD(courtL); ADD(courtL.target);
    buildCrowd(); buildConfetti();
  };
  // ---------------------------------------------------------------- the crowd (instanced)
  const C = { n: 0, list: [] };
  const TOPS = ['#c23a4a', '#2a5aa0', '#e8e4dc', '#3a7a4a', '#d88a2a', '#6a3a8a', '#2a2a30', '#a0a0a8', '#e85a8a', '#4a8ac8', '#7a5a3a', '#f2c84a'].map(hex);
  function outline(geo, ol) { const g2 = geo.clone(); const p = g2.attributes.position, n = g2.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * ol, p.getY(i) + n.getY(i) * ol, p.getZ(i) + n.getZ(i) * ol); return g2; }
  const INKB = new THREE.MeshBasicMaterial({ color: INKC, side: THREE.BackSide });
  function IM(geo, mat, n, ol) { const m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.castShadow = false; m.frustumCulled = false; scene.add(m);
    let h = null; if (ol) { h = new THREE.InstancedMesh(outline(geo, ol), INKB, n); h.instanceMatrix = m.instanceMatrix; h.frustumCulled = false; scene.add(h); } return { m, h }; }
  function buildCrowd() {
    for (const s of [-1, 1]) for (let i = 0; i < NT - 1; i++) for (let x = -XL + 0.35; x < XL - 0.2; x += 0.62 + R0() * 0.12) {
      if (R0() < 0.08) continue;
      if (holes.some(([a, b, r0, r1, sd]) => sd === s && i >= r0 && i <= r1 && x > a && x < b)) continue;
      const [home] = API.seat(i, x + (R0() - 0.5) * 0.08, s);
      C.list.push({ s, i, home, ph: R0() * 6.28, top: TOPS[Math.floor(R0() * TOPS.length)], sc: 0.9 + R0() * 0.16, wide: 0.9 + R0() * 0.25, react: R0(), tall: R0() });
    }
    const n = C.n = C.list.length;
    const tor = new THREE.CapsuleGeometry(0.13, 0.3, 4, 10); tor.rotateX(Math.PI / 2);
    const head = new THREE.SphereGeometry(0.2, 14, 10);
    const thigh = new THREE.CapsuleGeometry(0.07, 0.3, 3, 8); thigh.rotateX(Math.PI / 2);
    const arm = new THREE.CapsuleGeometry(0.045, 0.48, 3, 8); arm.rotateX(Math.PI / 2);
    const hand = new THREE.SphereGeometry(0.06, 10, 8);
    const eyeG = new THREE.SphereGeometry(0.032, 8, 6);
    const phone = new THREE.BoxGeometry(0.03, 0.12, 0.22);
    C.tor = IM(tor, toon('#ffffff', '#2a2a34', { rim: '#ffd8e8', rimAmt: 0.6 }), n, 0.012);
    C.head = IM(head, toon('#2a2138', '#0b0810', { rim: '#c9b8ff', rimAmt: 0.8 }), n, 0.012);
    C.thL = IM(thigh, toon('#2a2a34', '#0c0c10', { rimAmt: 0.3 }), n, 0.01); C.thR = IM(thigh, toon('#2a2a34', '#0c0c10', { rimAmt: 0.3 }), n, 0.01);
    C.shL = IM(thigh, toon('#2a2a34', '#0c0c10', { rimAmt: 0.3 }), n, 0.01); C.shR = IM(thigh, toon('#2a2a34', '#0c0c10', { rimAmt: 0.3 }), n, 0.01);
    C.aL = IM(arm, toon('#ffffff', '#2a2a34', { rimAmt: 0.5, rim: '#ffd8e8' }), n, 0.01); C.aR = IM(arm, toon('#ffffff', '#2a2a34', { rimAmt: 0.5, rim: '#ffd8e8' }), n, 0.01);
    C.hL = IM(hand, toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 }), n, 0.006); C.hR = IM(hand, toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 }), n, 0.006);
    C.eL = IM(eyeG, new THREE.MeshBasicMaterial({ color: hex('#f6f1ea') }), n, 0); C.eR = IM(eyeG, new THREE.MeshBasicMaterial({ color: hex('#f6f1ea') }), n, 0);
    C.ph = IM(phone, new THREE.MeshBasicMaterial({ color: hex('#cfe8ff'), toneMapped: false }), n, 0.006);
    for (let k = 0; k < n; k++) { const P2 = C.list[k]; for (const part of [C.tor, C.aL, C.aR]) part.m.setColorAt(k, P2.top); }
    for (const part of [C.tor, C.aL, C.aR]) part.m.instanceColor.needsUpdate = true;
  }
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _z = V3(0, 0, 1);
  function setSeg(part, k, a, b, base = 0.44) { const d = b.clone().sub(a), L = d.length(); _q.setFromUnitVectors(_z, d.normalize()); _s.set(1, 1, L / base); _m.compose(a.clone().lerp(b, 0.5), _q, _s); part.m.setMatrixAt(k, _m); }
  function setAt(part, k, p, q, s = 1) { _s.set(s, s, s); _m.compose(p, q || _q.identity(), _s); part.m.setMatrixAt(k, _m); }
  function hideAt(part, k) { _s.set(0, 0, 0); _m.compose(V3(0, 0, -50), _q.identity(), _s); part.m.setMatrixAt(k, _m); }
  API.crowd = (t, f) => {
    for (let k = 0; k < C.n; k++) {
      const P2 = C.list[k], s = P2.s, sc = P2.sc, fw = V3(0, -s, 0), sd = V3(s, 0, 0).multiplyScalar(1), st = f ? f(k, P2) : {};
      const sway = Math.sin(t * 1.3 + P2.ph) * 0.025, bob = (st.arm === 'pump' ? Math.abs(Math.sin(t * 6.2 + P2.ph * 0.2)) * 0.05 : 0);
      const hip = P2.home.clone().add(V3(sway, 0, 0.12 * sc + bob));
      const lean = st.lean ?? 0.08, up = V3(0, 0, 1).addScaledVector(fw, lean).normalize();
      const neck = hip.clone().addScaledVector(up, 0.56 * sc);
      setSeg(C.tor, k, hip.clone().addScaledVector(up, 0.04), neck.clone().addScaledVector(up, -0.06));
      const hc = neck.clone().addScaledVector(up, 0.22 * sc);
      setAt(C.head, k, hc, null, sc);
      // eyes: turn to the look target (yaw only, a little pitch)
      const tgt = st.look || P2.home.clone().add(V3(0, -s * 10, 2)); const dir = tgt.clone().sub(hc); dir.z *= 0.5; dir.normalize();
      const rt = V3(0, 0, 1).cross(dir).normalize();
      for (const [e, sgn] of [[C.eL, 1], [C.eR, -1]]) setAt(e, k, hc.clone().addScaledVector(dir, 0.185 * sc).addScaledVector(rt, -sgn * 0.07 * sc).add(V3(0, 0, 0.03 * sc)), null, sc);
      // legs: thighs forward from the hip, shins down to the footboard
      for (const [th, sh, sg] of [[C.thL, C.shL, 1], [C.thR, C.shR, -1]]) { const h0 = hip.clone().addScaledVector(sd, sg * 0.09).add(V3(0, 0, -0.04)), kn = h0.clone().addScaledVector(fw, 0.4 * sc).add(V3(0, 0, 0.02)), ft = kn.clone().add(V3(0, 0, -0.44 * sc)).addScaledVector(fw, 0.05);
        setSeg(th, k, h0, kn); setSeg(sh, k, kn, ft); }
      // arms
      const shL = neck.clone().addScaledVector(sd, 0.17 * sc).addScaledVector(up, -0.05), shR = neck.clone().addScaledVector(sd, -0.17 * sc).addScaledVector(up, -0.05);
      const kneeC = hip.clone().addScaledVector(fw, 0.38 * sc).add(V3(0, 0, 0.06));
      let hL = kneeC.clone().addScaledVector(sd, 0.12), hR = kneeC.clone().addScaledVector(sd, -0.12), phoneAt = null;
      const arm = st.arm || 'down';
      if (arm === 'clap') { const c = Math.abs(Math.sin(t * 7 + P2.ph)) * 0.08; const mid = neck.clone().addScaledVector(fw, 0.32).add(V3(0, 0, -0.12)); hL = mid.clone().addScaledVector(sd, 0.02 + c); hR = mid.clone().addScaledVector(sd, -0.02 - c); }
      else if (arm === 'phone') { const ph = hc.clone().addScaledVector(fw, 0.42).add(V3(0, 0, 0.12 + (st.raise ?? 0.15))).addScaledVector(sd, -0.04); hR = ph.clone(); hL = ph.clone().addScaledVector(sd, 0.06); phoneAt = ph; }
      else if (arm === 'point') { const d2 = st.at.clone().sub(shR).normalize(); hR = shR.clone().addScaledVector(d2, 0.55 * sc); }
      else if (arm === 'pump') { const u = 0.5 + 0.5 * Math.sin(t * 6.2 + P2.ph * 0.2), d2 = (st.at || hc.clone().addScaledVector(fw, 3)).clone().sub(shR).normalize(); hR = shR.clone().addScaledVector(d2, 0.3 + 0.24 * u).add(V3(0, 0, 0.12 + 0.12 * u)); }
      else if (arm === 'boo') { const mouth = hc.clone().addScaledVector(fw, 0.2).add(V3(0, 0, -0.06)); hL = mouth.clone().addScaledVector(sd, 0.07); hR = mouth.clone().addScaledVector(sd, -0.07); }
      const clampArm = (sh, h) => { const d = h.clone().sub(sh); if (d.length() > 0.56 * sc) d.setLength(0.56 * sc); return sh.clone().add(d); };
      const eL = clampArm(shL, hL), eR = clampArm(shR, hR); setSeg(C.aL, k, shL, eL, 0.57); setSeg(C.aR, k, shR, eR, 0.57); setAt(C.hL, k, eL, null, sc); setAt(C.hR, k, eR, null, sc);
      if (phoneAt) { void 0; _q.setFromUnitVectors(V3(1, 0, 0), dir.clone().negate()); setAt(C.ph, k, eR.clone().addScaledVector(up, 0.08), _q, 1); } else hideAt(C.ph, k);
    }
    for (const key of ['tor', 'head', 'thL', 'thR', 'shL', 'shR', 'aL', 'aR', 'hL', 'hR', 'eL', 'eR', 'ph']) C[key].m.instanceMatrix.needsUpdate = true;
  };
  API.crowdList = () => C.list;
  API.crowdVisible = v => { for (const key of ['tor', 'head', 'thL', 'thR', 'shL', 'shR', 'aL', 'aR', 'hL', 'hR', 'eL', 'eR', 'ph']) { C[key].m.visible = v; if (C[key].h) C[key].h.visible = v; } };
  // ---------------------------------------------------------------- confetti (falls slowly through the light)
  const CF = [];
  function buildConfetti() { const cols = ['#ff5aa8', '#f2c84a', '#8fd4ff', '#ffffff', '#a06ae0'].map(c => new THREE.MeshBasicMaterial({ color: hex(c), side: THREE.DoubleSide }));
    const gq = new THREE.PlaneGeometry(0.05, 0.03); for (let i = 0; i < 420; i++) { const m = ADD(new THREE.Mesh(gq, cols[i % 5])); CF.push([m, V3((R0() - 0.5) * 28, (R0() - 0.5) * 30, R0()), R0() * 6, 0.35 + R0() * 0.35]); } }
  API.live = t => {
    for (const [m, p, ph, sp] of CF) { const z = 10.5 - ((t * sp + p.z * 10.5) % 10.5); m.position.set(p.x + Math.sin(t * 1.1 + ph) * 0.4, p.y + Math.cos(t * 0.9 + ph) * 0.3, z); m.rotation.set(t * 3 + ph, t * 2.1 + ph, ph); }
    for (const [f, ph] of API.flags) f.rotation.y = Math.sin(t * 1.6 + ph) * 0.25;
    API.bulbs.forEach((b, i) => { const on = 0.6 + 0.4 * Math.sin(t * 2.2 + i * 0.9); b.scale.setScalar(0.8 + on * 0.4); });
  };
  API.grade = (seed, o = {}) => {
    bg2.filter = 'brightness(0.75) contrast(2.2) blur(10px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = o.bloom ?? 0.42; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = o.tint || 'rgba(150,90,200,0.22)'; g.fillRect(0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(8,4,16,${o.vig ?? 0.6})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  };
  API.screenTex = tex => { for (const s of API.screens) { s.material.map = tex; s.material.needsUpdate = true; } };
  API.overlayTex = tex => { for (const s of API.overlays) { s.material.map = tex; s.material.needsUpdate = true; s.visible = !!tex; } };
  return API;
})();
function gymBuild() { GYM.build(); }
function gymLive(t) { GYM.live(t); }
function gymGrade(seed, o) { GYM.grade(seed, o); }
