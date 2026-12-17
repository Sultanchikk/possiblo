// sets/grandpa_house.js: grandpa_house (monk_crush c02 s020-s023, c06, c07, c12): a tiny old house with a bonsai garden. Lead, 2026-12-17.
// Include sets/tartarus/kit.js first.
// Clutter list (from real old wooden houses with an engawa and a garden):
//   architecture: tatami floor (woven straw, black cloth borders, a worn path from the door to the table), dark wooden posts and beams,
//     cream plaster walls with hairline cracks, an alcove (tokonoma-like niche) with a scroll of abstract brush strokes and a bonsai,
//     the kitchen doorframe on the left with the pencil HEIGHT MARKS (fourteen marks, a year beside each), shoji sliding doors on the front
//     (paper lattice, two patched panes) opening onto the engawa (veranda boards) and the garden.
//   furniture/props: a low round table (a ring stain, a teapot, two cups), a drawer under it (half open: the COMB inside), floor cushions,
//     a small old TV on a cabinet (rabbit-ear antenna), a bonsai on the shelf (turned to the wall in s023), a wall clock, a radio,
//     a stack of gardening books, grandpa's slippers at the step.
//   garden (outside +Y): bonsai on stands of different heights, a stone lantern, a stepping-stone path, moss, a little maple, a bamboo fence,
//     WIND CHIMES on the eave (glass bell + paper strip, live), morning green light, leaf shadows dappling the screens.
//   light: soft green morning (sky fill), sun through the garden: dappled leaf shadows on the shoji and tatami (animated cookie),
//     warm wood bounce; a lamp-lit night state for the time-lapse.
// Plan (m, Z up): room x 0..4.8, y 0..3.8, z 0..2.45. Front (+Y) at y 3.8: shoji x .6..4.2, engawa y 3.8..4.7 (z .35), garden y 4.7..9.
//   Low table centre (2.3, 1.7) radius .55, z .34; drawer faces -X; kitchen doorframe on the left wall x 0 at y .8..1.6 (marks on its post at y .78);
//   TV on a cabinet (4.2, .6); bonsai shelf in the alcove (4.4, 2.4, 1.0); the door step (2.4, 3.8).
// API: const GH = buildGrandpaHouse(); GH.root; GH.show(v); GH.env(); GH.live(t); GH.shoji(open 0..1); GH.night(k 0..1); GH.marks(n 0..14);
//   GH.tv(on 0/1); GH.bonsaiTurn(k 0..1); GH.drawer(open 0..1); GH.anchors; GH.cams.
function buildGrandpaHouse() {
  const tableM0 = () => SK.mat(SK.rep(SK.T.wood('#6a4428', 6307, 4), 1, 1), '#24140a', { rim: .35 });
  const PI = Math.PI, R = rng(6301), S = { shoji: 0, night: 0, marks: 14, tv: 0, turn: 0, drawer: .5 };
  const api = SK.build('grandpa_house', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 4.8, Y = 3.8, H = 2.45;
    const tatamiT = texCanvas(512, 512, (c, w, h) => { const r = rng(6302); c.fillStyle = '#c8b878'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${r() < .5 ? '90,80,30' : '255,250,210'},${.08 + r() * .1})`; c.fillRect(0, y, w, 2); }
      c.fillStyle = '#1e1c18'; c.fillRect(0, 0, w, 18); c.fillRect(0, h - 18, w, 18); SK.noise(c, w, h, 3000, .06, r);
      const g2 = c.createLinearGradient(w * .3, 0, w * .7, 0); g2.addColorStop(0, 'rgba(120,100,50,0)'); g2.addColorStop(.5, 'rgba(120,100,50,.18)'); g2.addColorStop(1, 'rgba(120,100,50,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const floorM = mat(rep(tatamiT, 2.4, 2), '#6a5a28', { mid: '#a09050' }), post = mat(rep(T.wood('#5a3a20', 6303, 2), 1, 3), '#1e1008', { rim: .3 });
    const plaster = mat(rep(T.plaster('#e6dcc4', 6304), 2, 2), '#7a6e58'), ceil = mat(rep(T.wood('#7a5434', 6305, 8), 2, 2), '#2e1a0c');
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X, Y, .04, ceil, [X / 2, Y / 2, H + .02]);
    B(.12, Y, H, plaster, [-.06, Y / 2, H / 2]); B(.12, Y, H, plaster, [X + .06, Y / 2, H / 2]); B(X, .12, H, plaster, [X / 2, -.06, H / 2]);
    for (const x of [0, 1.2, 2.4, 3.6, X]) B(.12, .12, H, post, [x, Y, H / 2]); for (const y of [0, 1.9, Y]) { B(.12, .12, H, post, [0, y, H / 2]); B(.12, .12, H, post, [X, y, H / 2]); }
    B(X, .14, .14, post, [X / 2, Y, H - .07]); B(X, .14, .1, post, [X / 2, 0, 1.85]); B(.14, Y, .1, post, [0, Y / 2, 1.85]); B(.14, Y, .1, post, [X, Y / 2, 1.85]);
    // the kitchen doorframe on the left wall with the height marks (a canvas we redraw for the count) and the doorway to a dark kitchen
    B(.16, .1, 2.0, post, [.04, .8, 1.0]); B(.16, .1, 2.0, post, [.04, 1.6, 1.0]); B(.16, .9, .1, post, [.04, 1.2, 2.0]);
    B(.02, .7, 1.95, col('#2a2016', '#0a0604'), [-.05, 1.2, .98]);
    const markC = document.createElement('canvas'); markC.width = 64; markC.height = 512; const markT = new THREE.CanvasTexture(markC);
    const markP = new THREE.Mesh(new THREE.PlaneGeometry(.1, 1.8), new THREE.MeshBasicMaterial({ map: markT, transparent: true, depthWrite: false })); markP.position.set(.125, .8, .95); markP.rotation.set(PI / 2, PI / 2, 0); scene.add(markP);
    // the alcove with a scroll (abstract strokes) and the shelf bonsai
    B(1.0, .5, .08, post, [4.3, 2.65, .3]); B(1.0, .02, 2.1, plaster, [4.3, 2.4, 1.2]);
    const scroll = texCanvas(128, 384, (c, w, h) => { c.fillStyle = '#f0e8d4'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a7a6a'; c.fillRect(0, 0, w, 20); c.fillRect(0, h - 24, w, 24); c.strokeStyle = '#1a1612'; c.lineCap = 'round'; const r = rng(6306);
      for (let i = 0; i < 4; i++) { c.lineWidth = 8 + r() * 6; c.beginPath(); c.moveTo(40 + r() * 40, 60 + i * 70); c.quadraticCurveTo(64 + (r() - .5) * 60, 90 + i * 70, 60 + (r() - .5) * 40, 110 + i * 70); c.stroke(); } });
    sign(.32, .95, scroll, V3(4.3, 2.89, 1.35), V3(0, -1, 0));
    const bonsai = new THREE.Group(); bonsai.position.set(3.62, .42, .5); scene.add(bonsai);
    B(.36, .3, .5, tableM0(), [3.62, .42, .25]);
    const potM = col('#3a4a5a', '#101820', null, .6), barkM = col('#5a4030', '#20140a', null, .2), leafM = col('#4a8a3a', '#163a10', '#2e6024', .3);
    const pot2 = M(new RoundedBoxGeometry(.4, .26, .1, 3, .02), potM, .004); pot2.position.z = .05; bonsai.add(pot2);
    const trunk = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, .1), V3(.05, 0, .2), V3(-.04, .02, .3), V3(.06, -.01, .42)]), 20, .025, 8), barkM, .004); bonsai.add(trunk);
    for (const [x, y, z, s] of [[.1, 0, .42, .11], [-.08, .03, .36, .09], [.0, -.02, .5, .08], [.16, .02, .34, .07]]) { const pad = M(geo(...ellipGeo(s * 1.4, s, s * .6, 14, 8)), leafM, .004); pad.position.set(x, y, z); bonsai.add(pad); }
    // the low round table, its drawer (the comb inside), a teapot, cups, cushions
    const tableM = mat(rep(T.wood('#6a4428', 6307, 4), 1, 1), '#24140a', { rim: .35 });
    const top = M(new THREE.CylinderGeometry(.56, .56, .04, 40).rotateX(PI / 2), tableM, .005); top.position.set(2.3, 1.7, .34);
    const ringStain = new THREE.Mesh(new THREE.RingGeometry(.05, .06, 24), new THREE.MeshBasicMaterial({ color: 0x2a160a, transparent: true, opacity: .4 })); ringStain.position.set(2.5, 1.55, .362); scene.add(ringStain);
    for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4; B(.06, .06, .32, tableM, [2.3 + .4 * Math.cos(a), 1.7 + .4 * Math.sin(a), .16], .003); }
    const drawer = new THREE.Group(); scene.add(drawer); const dbox = new THREE.Mesh(new THREE.BoxGeometry(.4, .34, .08), tableM); dbox.position.z = .28; drawer.add(dbox); dbox.add(new THREE.Mesh(dbox.geometry, inkMat(.004)));
    const dpull = new THREE.Mesh(new THREE.BoxGeometry(.02, .08, .02), col('#c8a050', '#5a4010', null, .8)); dpull.position.set(-.21, 0, .28); drawer.add(dpull);
    const comb = new THREE.Group(); comb.position.set(0, 0, .33); drawer.add(comb);   // the father's comb (anchor 8): black tail comb, gold spine, one missing tooth
    const combM = col('#141218', '#040306', null, .6), goldM = col('#e0b048', '#6a4a10', null, 1.2);
    const cspine = new THREE.Mesh(new THREE.BoxGeometry(.16, .012, .008), goldM); comb.add(cspine); const ctail = new THREE.Mesh(new THREE.BoxGeometry(.1, .006, .005), combM); ctail.position.x = -.13; comb.add(ctail);
    for (let i = 0; i < 16; i++) { if (i === 13) continue; const tt = new THREE.Mesh(new THREE.BoxGeometry(.004, .03, .004), combM); tt.position.set(-.07 + i * .0095, .02, 0); comb.add(tt); }
    comb.rotation.z = -.6;
    const pot3 = M(geo(...ellipGeo(.08, .08, .07, 16, 10)), col('#3a5a4a', '#0e1e18', null, .6), .004); pot3.position.set(2.1, 1.85, .43);
    for (const [x, y] of [[2.45, 1.95], [2.55, 1.75]]) { const cup = M(new THREE.CylinderGeometry(.035, .028, .06, 14).rotateX(PI / 2), col('#e8e0d0', '#8a8070', null, .4), .003); cup.position.set(x, y, .39); }
    const cushM = col('#4a5a8a', '#141a30', '#2a3660', .3); for (const [x, y] of [[1.55, 1.7], [3.05, 1.7], [2.3, 2.45]]) { const cu = new THREE.Mesh(new RoundedBoxGeometry(.5, .5, .08, 3, .03), cushM); cu.position.set(x, y, .04); scene.add(cu); cu.add(new THREE.Mesh(cu.geometry, inkMat(.003))); }
    // the small old TV on a cabinet (screen = canvas: off, or an abstract romance drama: two silhouettes leaning in), rabbit ears
    const cab = new THREE.Mesh(new RoundedBoxGeometry(.8, .45, .45, 3, .02), tableM); cab.position.set(4.25, .45, .22); scene.add(cab); cab.add(new THREE.Mesh(cab.geometry, inkMat(.004)));
    const tv = new THREE.Mesh(new RoundedBoxGeometry(.5, .4, .4, 4, .05), col('#6a5a48', '#24180c', null, .5)); tv.position.set(4.25, .45, .65); scene.add(tv); tv.add(new THREE.Mesh(tv.geometry, inkMat(.004)));
    const tvC = document.createElement('canvas'); tvC.width = 256; tvC.height = 192; const tvT = new THREE.CanvasTexture(tvC);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.38, .28), new THREE.MeshBasicMaterial({ map: tvT, toneMapped: false })); scr.position.set(4.25, .655, .67); scr.rotation.set(PI / 2, PI, 0); scene.add(scr);
    for (const sd of [-1, 1]) { const ant = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .45, 6), col('#c8ccd4', '#5a5e68', null, 1)); ant.position.set(4.25 + sd * .1, .45, 1.0); ant.rotation.y = sd * .5; ant.rotation.x = PI / 2; scene.add(ant); }
    const tvGlow = new THREE.PointLight(0x9ab8ff, 0, 2.5, 1.6); tvGlow.position.set(4.2, 1.0, .8); scene.add(tvGlow);
    // wall clock, books, slippers at the step
    const clk = M(new THREE.CylinderGeometry(.16, .16, .05, 28).rotateX(PI / 2), tableM, .004); clk.position.set(2.4, .05, 1.9); clk.rotation.x = 0; clk.rotation.set(PI / 2, 0, 0);
    for (let i = 0; i < 5; i++) B(.22, .16, .04, col(['#8a3a2a', '#2a5a3a', '#c8a050', '#3a4a7a', '#6a6a6a'][i], '#1a1010'), [.4, 3.4, .02 + i * .045], .002);
    for (const sd of [-1, 1]) { const sl = M(geo(...ellipGeo(.12, .05, .02, 14, 8)), col('#c8b070', '#5a4a20', null, .3), .003); sl.position.set(2.3 + sd * .07, 3.95, .37); sl.rotation.z = PI / 2 + sd * .1; }
    // the shoji front: four sliding panels on a track (panels 1-2 slide open over 0-3 by S.shoji)
    const paperT = texCanvas(256, 512, (c, w, h) => { const r = rng(6308); c.fillStyle = '#f4eedc'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 4000, .05, r);
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(70, 140, 50, 60); c.fillStyle = '#4a3020'; for (let i = 0; i <= 4; i++) c.fillRect(i * (w - 10) / 4, 0, 10, h); for (let j = 0; j <= 8; j++) c.fillRect(0, j * (h - 8) / 8, w, 8); });
    const shojiM = cel417('#ffffff', '#b0a890', null, .1, paperT); shojiM.side = THREE.DoubleSide; shojiM.transparent = false;
    const panels = [0, 1, 2, 3].map(i => { const p = M(new THREE.BoxGeometry(.9, .03, 2.0), shojiM, .004); p.position.set(.6 + .45 + i * .9, Y - .02 + (i % 2) * .04, 1.0); return p; });
    // engawa (veranda) and the garden: boards, a step stone, bonsai on stands, a stone lantern, moss, maple, bamboo fence, sky backdrop
    const deck = mat(rep(T.wood('#8a6440', 6309, 10), 3, 1), '#2e1c0c', { rim: .3 }); B(X + .4, .9, .06, deck, [X / 2, Y + .45, .32]);
    for (let i = 0; i < 6; i++) B(.1, .1, .32, post, [.2 + i * .9, Y + .85, .16], .003);
    const step = M(geo(...ellipGeo(.4, .25, .1, 16, 8)), col('#8a8a84', '#3a3a36', null, .2), .004); step.position.set(2.4, Y + 1.15, .1);
    const moss = mat(rep(T.carpet('#5a8a3a', 6310), 3, 3), '#1e3a10'); B(12, 6, .04, moss, [2.4, Y + 3.9, -.02]);
    for (let i = 0; i < 6; i++) { const s = M(geo(...ellipGeo(.25, .2, .05, 12, 6)), col('#9a9890', '#44423c', null, .2), .003); s.position.set(2.4 + Math.sin(i * 1.3) * .5, Y + 1.6 + i * .5, .02); }
    const stand = (x, y, hh, s) => { B(.35, .35, hh, mat(rep(T.wood('#6a4a30', 6311, 2), 1, 1), '#24140a'), [x, y, hh / 2]); const g = bonsai.clone(true); g.rotation.set(0, 0, 0); g.position.set(x, y, hh); g.scale.setScalar(s); scene.add(g); return g; };
    const alcove = bonsai.clone(true); alcove.position.set(4.3, 2.65, .34); scene.add(alcove);
    const gb = [stand(.9, Y + 1.7, .5, .9), stand(1.6, Y + 2.2, .8, 1.1), stand(3.4, Y + 1.8, .65, 1.0), stand(4.1, Y + 2.4, .45, .8)];
    const lantern = new THREE.Group(); lantern.position.set(3.0, Y + 2.9, 0); scene.add(lantern); const stM = col('#9a968c', '#42403a', null, .2);
    for (const [g2, z] of [[new THREE.CylinderGeometry(.08, .1, .5, 8), .25], [new THREE.BoxGeometry(.32, .32, .25), .62], [new THREE.ConeGeometry(.3, .2, 4), .85], [new THREE.SphereGeometry(.05, 8, 6), .98]]) { const m = M(g2.rotateX(PI / 2), stM, .004); m.position.z = z; lantern.add(m); }
    const maple = new THREE.Group(); maple.position.set(.3, Y + 3.2, 0); scene.add(maple);
    const mtr = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(.1, 0, .8), V3(-.05, 0, 1.5), V3(.1, .05, 2.2)]), 20, .06, 8), barkM, .005); maple.add(mtr);
    for (let i = 0; i < 9; i++) { const lp = M(geo(...ellipGeo(.4, .35, .25, 12, 8)), col('#5a9a3a', '#1a4010', '#3a7024', .3), .004); lp.position.set((R() - .5) * 1.0, (R() - .5) * .8, 1.6 + R() * .9); maple.add(lp); }
    const bamboo = col('#c8b870', '#5a4a20', null, .3); for (let i = 0; i < 40; i++) B(.05, .05, 1.6, bamboo, [-1.5 + i * .2, Y + 4.9, .8], .002); B(8, .04, .05, bamboo, [2.4, Y + 4.88, 1.2], .002); B(8, .04, .05, bamboo, [2.4, Y + 4.88, .5], .002);
    const skyT = texCanvas(512, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#bfe0d0'); g2.addColorStop(1, '#e8f0d8'); c.fillStyle = g2; c.fillRect(0, 0, w, h); const r = rng(6312);
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(${60 + r() * 40},${110 + r() * 50},${60 + r() * 30},.55)`; c.beginPath(); c.arc(r() * w, h * .55 + r() * h * .5, 20 + r() * 40, 0, 7); c.fill(); } });
    sign(16, 6, skyT, V3(2.4, Y + 6.5, 2.4), V3(0, -1, 0), true);
    // wind chimes on the eave: a glass bell, a clapper, a paper strip that swings (live)
    const chime = new THREE.Group(); chime.position.set(3.0, Y + .75, H - .15); scene.add(chime);
    const bell = M(new THREE.SphereGeometry(.06, 16, 10, 0, PI * 2, 0, PI / 2).rotateX(PI / 2), col('#bfe8ff', '#5a8aa0', null, 1.4), .003); bell.material.side = THREE.DoubleSide; chime.add(bell);
    const strip = M(new THREE.PlaneGeometry(.06, .22), col('#f0e0b0', '#8a7a50'), .003); strip.material.side = THREE.DoubleSide; strip.position.z = -.2; chime.add(strip);
    // lights: soft green morning sky, the sun through the garden with dappled leaf shadows (a moving cookie via a canvas spot), warm bounce, night lamp
    const hemi = new THREE.HemisphereLight(0xdcf0d8, 0x6a5030, .8); scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff2c8, 1.3); sun.position.set(1.5, Y + 6, 5); sun.target.position.set(2.4, 1.5, 0); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); sun.shadow.mapSize.set(2048, 2048); scene.add(sun, sun.target);
    const dapC = document.createElement('canvas'); dapC.width = 256; dapC.height = 256; const dapT = new THREE.CanvasTexture(dapC);
    const dap = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.0), new THREE.MeshBasicMaterial({ map: dapT, transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true })); dap.position.set(2.4, Y - .06, 1.0); dap.rotation.x = PI / 2; scene.add(dap);
    const lampN = new THREE.PointLight(0xffc070, 0, 6, 1.5); lampN.position.set(2.3, 1.7, 2.1); scene.add(lampN);
    return { markC, markT, panels, tvC, tvT, tvGlow, bonsai, drawer, chime, strip, dapC, dapT, hemi, sun, lampN, gb };
  });
  function env() { const n = S.night; scene.background = hex('#cfe4d4').lerp(hex('#0a1020'), n); scene.fog = new THREE.Fog(scene.background.clone(), 12, 30); }
  function live(t) {
    const A = api;
    // height marks: fourteen pencil lines from knee to shoulder height, a year beside each (2007... invented ages 5..19)
    const c = A.markC.getContext('2d'); c.clearRect(0, 0, 64, 512); c.strokeStyle = 'rgba(30,30,40,.9)'; c.fillStyle = 'rgba(30,30,40,.9)'; c.font = '10px sans-serif';
    for (let i = 0; i < Math.min(14, S.marks); i++) { const y = 512 - (.35 + i * .07) / 1.8 * 512; c.lineWidth = 2; c.beginPath(); c.moveTo(6, y); c.lineTo(40, y + (i % 2)); c.stroke(); c.fillText(String(5 + i), 42, y + 4); } A.markT.needsUpdate = true;
    A.panels.forEach((p, i) => { if (i === 1 || i === 2) p.position.x = .6 + .45 + i * .9 + (i === 1 ? -1 : 1) * .9 * S.shoji; });
    const tc = A.tvC.getContext('2d'); if (S.tv) { tc.fillStyle = '#e88a9a'; tc.fillRect(0, 0, 256, 192); const lean = .5 + .5 * Math.sin(t * .8); tc.fillStyle = '#3a1a2a';
      for (const sd of [-1, 1]) { tc.beginPath(); tc.arc(128 + sd * (40 - 18 * lean), 80, 26, 0, 7); tc.fill(); tc.fillRect(128 + sd * (40 - 18 * lean) - 28, 100, 56, 100); }
      tc.fillStyle = 'rgba(255,255,255,.15)'; for (let y = 0; y < 192; y += 4) tc.fillRect(0, y, 256, 1); } else { tc.fillStyle = '#1a2024'; tc.fillRect(0, 0, 256, 192); tc.fillStyle = 'rgba(255,255,255,.08)'; tc.beginPath(); tc.arc(80, 60, 70, 0, 7); tc.fill(); }
    A.tvT.needsUpdate = true; A.tvGlow.intensity = S.tv ? 2.5 : 0;
    A.bonsai.rotation.z = S.turn * PI;
    A.drawer.position.set(2.3 - .1 - .25 * S.drawer, 1.7, 0);
    A.chime.rotation.x = .12 * Math.sin(t * 1.7); A.strip.rotation.x = .35 * Math.sin(t * 1.7 - .6);
    const d = A.dapC.getContext('2d'), r = rng(77); d.fillStyle = '#ffffff'; d.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 46; i++) { const x = r() * 256 + 6 * Math.sin(t * .7 + i), y = r() * 256 + 4 * Math.cos(t * .5 + i * .3); d.fillStyle = `rgba(150,170,130,${.35 + r() * .3})`; d.beginPath(); d.ellipse(x, y, 10 + r() * 20, 6 + r() * 12, r() * 3, 0, 7); d.fill(); } A.dapT.needsUpdate = true;
    const n = S.night; A.hemi.intensity = .8 * (1 - n) + .08; A.sun.intensity = 1.3 * (1 - n); A.lampN.intensity = 7 * n;
  }
  return {
    root: api.root, show(v) { api.root.visible = v; }, env, live,
    shoji(k) { S.shoji = k; }, night(k) { S.night = k; }, marks(n) { S.marks = n; }, tv(on) { S.tv = on; }, bonsaiTurn(k) { S.turn = k; }, drawer(k) { S.drawer = k; },
    anchors: { table: V3(2.3, 1.7, .36), drawer: V3(1.95, 1.7, .33), doorframe: V3(.12, .8, 0), tv: V3(4.25, .62, .65), bonsai: V3(3.62, .42, .5), step: V3(2.4, 4.0, .35), shoji: V3(2.4, 3.8, 0), garden: V3(2.4, 5.2, 0) },
    cams: { wide: [V3(2.4, .3, 1.5), V3(2.4, 3.6, 1.0), 24], door: [V3(2.4, 2.4, 1.1), V3(2.4, 4.2, .9), 30], table: [V3(1.2, 1.0, 1.0), V3(2.2, 1.8, .45), 32], frame: [V3(1.4, .9, 1.2), V3(.1, .8, 1.1), 34], tv: [V3(2.6, 1.6, 1.0), V3(4.2, .7, .7), 30] },
  };
}
