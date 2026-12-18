// sets/school.js: set `school_corridor` (film absorb_touch; helper bx-fx). Built in code, all names invented.
// Include in a chunk scene:  //#include sets/school.js   then call once:  schoolBuild();
// Several sets in one chunk: every object of this set (lights too) lives under SCHOOL_ROOT; per shot call schoolShow(true|false):
//   it toggles the whole set and, when shown, puts this set's background and fog back on the scene. schoolOverlay draws nothing while hidden.   (sets background + fog, builds the set and its lights)
// Every frame:  schoolLive(t)  before gl.render (animated parts);  after drawing the render to the canvas:  schoolOverlay(t)  then  schoolGrade(seed).
//   schoolOverlay(t): nothing yet (kept for symmetry)
// Plan (metres, Z up): corridor x -1.6..1.6, y 0..24, ceiling 3.0; lockers numbered from 101 along both walls; classroom doors left y 6 and 14, right y 10; windows in the end wall y = 24 (June sun); steel bin at (1.0, 16.5), bench at (-1.0, 18.6).
// Where Kirito stands: mid-corridor: HOME.K = [V3(0.2, 7.5, 0), PI/2 - 0.2] (facing +Y toward the windows).
// All other names live inside the closure below, so several sets can be included in one page.
// ---- original notes
// school_corridor (absorb_touch, chunks 3-4, 11): lockers, classroom doors, cool fluorescent light (one tube flickering), June sun through
// the far windows. Clutter: speckled terrazzo floor with a polished shine (reflector), two rows of dented lockers (vents, numbers,
// stickers, padlocks, one door ajar), classroom doors with wired-glass windows and invented room signs, notice board with papers,
// a steel bin (dented), a bench, fire extinguisher, ceiling tiles + tube fittings, a ball on the floor. Plan (m, Z up): corridor x -1.6..1.6,
// y 0..24, ceiling 3.0; windows in the end wall y = 24; lockers on both walls; doors at y 6, 14 (left) and 10 (right).
const SCHOOL_SET = await (async () => {
  const ROOT = new THREE.Group(); ROOT.name = 'school'; let BG = null, FOG = null;
  const adopt = (n, attach = true) => { for (const o of scene.children.slice(n)) if (o !== ROOT) ROOT.add(o); if (attach && !ROOT.parent) scene.add(ROOT); };   // everything this set adds goes under ROOT
  const n00 = scene.children.length;
  const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
  function env() { scene.background = hex('#cfe0ea'); scene.fog = new THREE.FogExp2(hex('#cbd8de'), 0.025); BG = scene.background; FOG = scene.fog; }
  const CW = 1.6, CL = 24, CHT = 3.0, R0 = rng(404);
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const TX = {
    terrazzo: texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#c8c4b8'; c.fillRect(0, 0, w, h); const r = rng(1); for (let i = 0; i < 30000; i++) { const k = r(); c.fillStyle = k < 0.4 ? 'rgba(90,90,96,0.6)' : k < 0.7 ? 'rgba(160,120,90,0.5)' : k < 0.85 ? 'rgba(240,240,236,0.8)' : 'rgba(60,90,110,0.5)'; c.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 4); }
      c.fillStyle = 'rgba(80,76,70,0.7)'; c.fillRect(0, 0, w, 6); c.fillRect(0, 0, 6, h); }),
    locker: (seed, num) => texCanvas(256, 1024, (c, w, h) => { c.fillStyle = '#3a6aa0'; c.fillRect(0, 0, w, h); const r = rng(seed); c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, 0, 4, h); c.fillRect(w - 4, 0, 4, h);
      for (let i = 0; i < 6; i++) { c.fillStyle = '#244a76'; c.fillRect(60, 60 + i * 18, w - 120, 8); } for (let i = 0; i < 6; i++) { c.fillStyle = '#244a76'; c.fillRect(60, h - 200 + i * 18, w - 120, 8); }
      c.fillStyle = '#c8ccd0'; c.fillRect(w - 60, h * 0.5 - 40, 24, 80); c.fillStyle = '#e8e0c8'; c.fillRect(w / 2 - 30, 190, 60, 34); c.fillStyle = '#2a2a2a'; c.font = 'bold 26px "PB Mono", monospace'; c.textAlign = 'center'; c.fillText(String(num), w / 2, 216);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(200,220,240,${r() * 0.3})`; c.fillRect(r() * w, r() * h, 2 + r() * 30, 1); }
      if (r() > 0.4) { c.fillStyle = ['#ffd84a', '#ff6a8a', '#7aff9a'][Math.floor(r() * 3)]; c.beginPath(); c.arc(w * 0.4, h * 0.4, 26, 0, 7); c.fill(); } }),
    door: texCanvas(512, 1024, (c, w, h) => { c.fillStyle = '#b07a48'; c.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(80,40,10,${0.1 + r() * 0.1})`; c.lineWidth = 1 + r() * 3; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 30, h); c.stroke(); }
      c.fillStyle = '#9ab0c0'; c.fillRect(w * 0.25, 120, w * 0.5, 300); c.strokeStyle = 'rgba(60,70,80,0.6)'; c.lineWidth = 2; for (let x = 0; x < w * 0.5; x += 22) for (let y = 0; y < 300; y += 22) c.strokeRect(w * 0.25 + x, 120 + y, 22, 22);
      c.fillStyle = '#d8dce0'; c.fillRect(w * 0.82, h * 0.48, 50, 16); c.fillStyle = '#c8ccd0'; c.fillRect(0, h - 120, w, 120); }),
    sign: [0, 1, 2].map(k => texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#1e3a5a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2f2f2'; c.font = 'bold 40px "PB Display", sans-serif'; c.textAlign = 'center'; c.fillText(['ROOM 12', 'SCIENCE', 'ROOM 14'][k], w / 2, 62); })),
    board: texCanvas(512, 320, (c, w, h) => { c.fillStyle = '#b8885a'; c.fillRect(0, 0, w, h); const r = rng(4); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(80,50,20,${r() * 0.3})`; c.fillRect(r() * w, r() * h, 2, 2); }
      for (let i = 0; i < 9; i++) { c.save(); c.translate(30 + r() * (w - 120), 20 + r() * (h - 120)); c.rotate((r() - 0.5) * 0.2); c.fillStyle = ['#f6f2e8', '#ffe68a', '#a8e0ff', '#ffb0c8'][i % 4]; c.fillRect(0, 0, 80 + r() * 40, 90 + r() * 30); c.fillStyle = 'rgba(40,40,40,0.5)'; for (let l = 0; l < 6; l++) c.fillRect(8, 16 + l * 12, 50 + r() * 40, 3); c.fillStyle = '#d83a2a'; c.beginPath(); c.arc(40, 6, 5, 0, 7); c.fill(); c.restore(); } }),
    ceil: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#e8e8e2'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(120,120,110,${r() * 0.25})`; c.fillRect(r() * w, r() * h, 2, 1); } c.fillStyle = '#a8aaa8'; c.fillRect(0, 0, w, 6); c.fillRect(0, 0, 6, h); c.fillStyle = 'rgba(160,130,80,0.25)'; c.beginPath(); c.ellipse(w * 0.7, h * 0.3, 60, 40, 0.4, 0, 7); c.fill(); }),
    sky: texCanvas(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9ad0ff'); gr.addColorStop(1, '#e8f6ff'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#6aa860'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(i * 32, h * 0.82, 30, 0, 7); c.fill(); } }),
  };
  const MT = {
    floor: tmat(rep(TX.terrazzo, 3, 20), '#6a6860', { mid: '#a8a498' }), wall: toon('#e8e4d4', '#8a8678', { rimAmt: 0, mid: '#c0bcac' }), wallLow: toon('#6a8aa0', '#2a3a48', { rimAmt: 0, mid: '#4a6a80' }),
    ceil: tmat(rep(TX.ceil, 3, 24), '#b4b4ac', { mid: '#d2d2ca' }), steel: toon('#c8d0d8', '#4a5058', { rim: '#ffffff', rimAmt: 0.9, mid: '#8a929a' }), dark: toon('#3a3a40', '#121216', { rim: '#ffffff', rimAmt: 0.5 }),
    red: toon('#d83a2a', '#5a1008', { rim: '#ffffff', rimAmt: 0.7 }), wood: toon('#a87040', '#3a2008', { rim: '#ffffff', rimAmt: 0.4 }), tube: flatM('#f4fbff', 1.25),
  };
  const lockerSide = toon('#3a6aa0', '#1e3452', { rimAmt: 0, mid: '#345e90' }); let LNUM = 101;   // no rim on lockers: the corridor sees them at grazing angles, where the rim tinted them lavender
  const lockerFront = () => { const n = LNUM++; const tx = TX.locker(11 + n * 7, n); tx.anisotropy = 4; return toon('#eef2f8', '#5a6a80', { map: tx, rimAmt: 0, mid: '#cdd6e2' }); };   // close base and mid: the sun's cone edge must not paint bands across the lockers
  function build() {
    plane(CW * 2, CL, MT.floor, V3(0, CL / 2, 0), V3(0, 0, 1), V3(0, 1, 0));
    { const refl = new Reflector(new THREE.PlaneGeometry(CW * 2, CL), { textureWidth: W / 2, textureHeight: H / 2, color: 0x8a8a86, clipBias: 0.003 }); refl.position.set(0, CL / 2, -0.01); scene.add(refl); }
    MT.floor.transparent = true; MT.floor.opacity = 0.72;
    plane(CW * 2, CL, MT.ceil, V3(0, CL / 2, CHT), V3(0, 0, -1), V3(0, 1, 0));
    for (const s of [-1, 1]) { plane(CL, CHT - 1.0, MT.wall, V3(s * CW, CL / 2, 1.0 + (CHT - 1.0) / 2), V3(-s, 0, 0)); plane(CL, 1.0, MT.wallLow, V3(s * CW, CL / 2, 0.5), V3(-s, 0, 0)); box(0.03, CL, 0.12, MT.dark, [s * (CW - 0.015), CL / 2, 0.06], 0.002); }
    // end wall with windows (June sun), the near wall
    plane(CW * 2, CHT, MT.wall, V3(0, -0.01, CHT / 2), V3(0, 1, 0));
    plane(CW * 2 + 0.2, 3, new THREE.MeshBasicMaterial({ map: TX.sky, fog: false }), V3(0, CL + 0.6, 1.6), V3(0, -1, 0));
    for (const x of [-CW, -0.53, 0.53, CW]) box(0.12, 0.12, CHT, MT.wall, [x, CL, CHT / 2], 0.003); box(CW * 2, 0.15, 0.9, MT.wall, [0, CL, 0.45], 0.003); box(CW * 2, 0.15, 0.3, MT.wall, [0, CL, CHT - 0.15], 0.003); box(CW * 2, 0.1, 0.06, MT.wall, [0, CL, 1.8], 0.003);
    // lockers: banks on both walls with gaps for doors
    const doors = [[-1, 6], [1, 10], [-1, 14]];
    for (const s of [-1, 1]) for (let y = 1.0; y < CL - 1.5; y += 0.42) { if (doors.some(([ds, dy]) => ds === s && Math.abs(y - dy) < 0.9)) continue;
      const lk = M(new THREE.BoxGeometry(0.42, 0.4, 1.8), [lockerSide, lockerSide, lockerSide, lockerFront(), lockerSide, lockerSide], 0.003); lk.position.set(s * (CW - 0.21), y, 0.9 + 0.1); lk.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2;   // number plate on the door face only (-y, toward the corridor)
      if (R0() > 0.75) { const pl = M(new RoundedBoxGeometry(0.04, 0.02, 0.05, 2, 0.006), MT.red, 0.001); pl.position.set(s * (CW - 0.43), y + 0.12, 1.0); }
      if (R0() > 0.92) { const dent = M(geo(...ellipGeo(0.05, 0.08, 0.06)), MT.dark, 0); dent.position.set(s * (CW - 0.42), y, 0.6); dent.scale.set(0.2, 1, 1); } }
    box(0.42, CL - 2.5, 0.2, MT.dark, [-(CW - 0.21), CL / 2 - 0.25, 0.05], 0.002); box(0.42, CL - 2.5, 0.2, MT.dark, [CW - 0.21, CL / 2 - 0.25, 0.05], 0.002);
    // classroom doors, signs, notice board
    doors.forEach(([s, y], i) => { plane(1.0, 2.1, tmat(TX.door, '#4a2a10', { mid: '#7a5028' }), V3(s * (CW - 0.02), y, 1.05), V3(-s, 0, 0)); box(0.06, 1.12, 0.06, MT.dark, [s * (CW - 0.03), y, 2.13], 0.002);
      plane(0.5, 0.19, new THREE.MeshBasicMaterial({ map: TX.sign[i] }), V3(s * (CW - 0.02), y + 0.8, 2.35), V3(-s, 0, 0)); });
    plane(1.4, 0.9, tmat(TX.board, '#4a3218', { mid: '#8a6a40' }), V3(CW - 0.02, 12.2, 1.55), V3(-1, 0, 0));
    // tubes: fittings every 2 m; one flickers
    window.TUBES = []; for (let y = 1.5; y < CL; y += 2.0) { box(0.3, 1.3, 0.06, MT.steel, [0, y, CHT - 0.03], 0.002); const tb = cyl(0.025, 1.2, MT.tube, [0, y, CHT - 0.08], 0, 10); tb.rotation.set(0, 0, 0); tb.geometry = new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10); tb.children.length = 0; window.TUBES.push(tb); }
    // the near end: double doors with push bars and wired glass, an EXIT sign, a trophy case
    { const dm = tmat(TX.door, '#4a2a10', { mid: '#7a5028' }); for (const sx of [-0.52, 0.52]) { const d = plane(1.0, 2.2, dm, V3(sx, 0.015, 1.1), V3(0, 1, 0)); void d; box(0.8, 0.05, 0.05, MT.steel, [sx, 0.06, 1.05], 0.002); }
      box(2.2, 0.08, 0.1, MT.dark, [0, 0.03, 2.25], 0.002); box(0.06, 0.08, 2.25, MT.dark, [0, 0.03, 1.12], 0.002);
      const ex = texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#1a7a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.font = '900 64px "PB Display", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('EXIT', w / 2, h / 2 + 3); });
      plane(0.5, 0.19, new THREE.MeshBasicMaterial({ map: ex }), V3(0, 0.04, 2.55), V3(0, 1, 0));
      const tc = M(new THREE.BoxGeometry(0.4, 1.2, 1.4), toon('#7a4a2a', '#2a1408', { rim: '#ffd8a0', rimAmt: 0.4 }), 0.003); tc.position.set(-(CW - 0.2), 0.75, 1.3);
      for (let k = 0; k < 4; k++) { const cup = M(new THREE.LatheGeometry([[0.0, 0], [0.05, 0], [0.02, 0.05], [0.02, 0.1], [0.07, 0.16], [0.08, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)), 16), toon('#f0c040', '#6a4a08', { rim: '#ffffff', rimAmt: 1 }), 0.0015); cup.rotation.x = Math.PI / 2; cup.position.set(-(CW - 0.42), 0.35 + k * 0.28, 1.4 + (k % 2) * 0.32); } }
    // posters and a clock above the lockers, a drinking fountain between the banks
    { const POST = [['SCIENCE FAIR', '#2a7ad8'], ['READ MORE', '#d84a3a'], ['CHESS CLUB', '#3a9a4a'], ['BE KIND', '#e0a020'], ['SPRING CONCERT', '#7b52dc'], ['RECYCLE', '#2a9a8a']];
      POST.forEach(([txt, col], i) => { const tx = texCanvas(256, 340, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,0.9)'; c.font = '900 40px "PB Display", sans-serif'; c.textAlign = 'center'; const words = txt.split(' '); words.forEach((wd, k) => c.fillText(wd, w / 2, 80 + k * 46));
          const r = rng(30 + i); for (let k = 0; k < 6; k++) { c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.4})`; c.beginPath(); c.arc(40 + r() * (w - 80), 200 + r() * 110, 10 + r() * 24, 0, 7); c.fill(); } c.fillStyle = '#d0d0d0'; c.beginPath(); c.arc(w / 2, 10, 6, 0, 7); c.fill(); });
        const s2 = i % 2 ? 1 : -1, y = 3 + i * 3.1; plane(0.5, 0.66, toon('#ffffff', '#8a8a8a', { map: tx, rimAmt: 0 }), V3(s2 * (CW - 0.015), y, 2.45), V3(-s2, 0, 0)); });
      const ck = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 7; c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 26); c.stroke(); c.beginPath(); c.moveTo(64, 64); c.lineTo(94, 74); c.stroke(); });
      plane(0.34, 0.34, new THREE.MeshBasicMaterial({ map: ck }), V3(0, CL - 0.08, 2.55), V3(0, -1, 0));
      const df = M(new RoundedBoxGeometry(0.3, 0.45, 0.25, 2, 0.04), MT.steel, 0.002); df.position.set(CW - 0.23, 13.2, 0.95); box(0.2, 0.1, 0.7, MT.steel, [CW - 0.12, 13.2, 0.45], 0.002); }
    // bin, bench, extinguisher, a ball
    const bin = cyl(0.2, 0.55, MT.steel, [CW - 0.6, 16.5, 0.275], 0.003, 20); bin.rotation.x = 0; bin.geometry = new THREE.CylinderGeometry(0.2, 0.17, 0.55, 20); bin.geometry.rotateX(Math.PI / 2); bin.children[0].geometry = bin.geometry;
    const bench = box(0.4, 1.6, 0.06, MT.wood, [-(CW - 0.62), 18.6, 0.45], 0.003); void bench; for (const dy of [-0.7, 0.7]) box(0.36, 0.05, 0.45, MT.steel, [-(CW - 0.62), 18.6 + dy, 0.22], 0.002);
    const ext = cyl(0.08, 0.5, MT.red, [CW - 0.12, 8.2, 0.8], 0.003, 16); ext.rotation.x = 0; ext.geometry = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16); ext.geometry.rotateX(Math.PI / 2); ext.children[0].geometry = ext.geometry;
    const ball = M(new THREE.SphereGeometry(0.11, 20, 14), toon('#e86a2a', '#6a2008', { rim: '#ffffff', rimAmt: 0.6 }), 0.003); ball.position.set(-0.4, 9.0, 0.11); window.BALL = ball;
  }
  function lighting() {
    window.TL = []; for (let y = 1.5; y < CL; y += 4.0) { const L = new THREE.PointLight(hex('#e8f4ff'), 2.2, 6, 1.6); L.position.set(0, y, CHT - 0.3); scene.add(L); window.TL.push(L); }
    const sun = new THREE.SpotLight(hex('#ffe2b0'), 120, 30, 0.35, 0.5, 1.2); sun.position.set(0.5, CL + 6, 4.5); sun.target.position.set(-0.3, CL - 6, 0); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0015; sun.shadow.normalBias = 0.03; scene.add(sun); scene.add(sun.target);
  }
  function live(t) { const fl = Math.sin(t * 37) > 0.6 || Math.sin(t * 5.1) > 0.9; window.TUBES[5].material = fl ? flatM('#8a9098') : MT.tube; window.TL[2].intensity = fl ? 0.6 : 2.2; window.BALL.position.y = 9.0 + t * 0.4; window.BALL.rotation.x = -t * 3.6; }
  function grade(seed) {
    bg2.filter = 'brightness(0.7) contrast(2.4) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.3; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(140,190,220,0.25)'; g.fillRect(0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,16,24,.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  }
  adopt(n00, false);   // objects made when the file was included; the root joins the scene on the first build (spray, glints...)
  const show = v => { ROOT.visible = v; if (v && BG) { scene.background = BG; scene.fog = FOG; } };
  return { root: ROOT, show, adopt, env, build, lighting, live: t => { live(t); }, overlay: (t, o = {}) => { if (!ROOT.visible) return; ; }, grade };
})();
function schoolBuild() { const n = scene.children.length; SCHOOL_SET.env(); SCHOOL_SET.build(); SCHOOL_SET.lighting(); SCHOOL_SET.adopt(n); }
function schoolShow(v) { SCHOOL_SET.show(v); }   // hide/show the whole set (lights included) and put its background + fog on the scene
const SCHOOL_ROOT = SCHOOL_SET.root;
function schoolLive(t) { SCHOOL_SET.live(t); }
function schoolOverlay(t, o) { SCHOOL_SET.overlay(t, o); }
function schoolGrade(seed) { SCHOOL_SET.grade(seed); }
