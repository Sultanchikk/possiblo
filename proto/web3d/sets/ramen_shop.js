// sets/ramen_shop.js: ramen_shop (monk_crush c02 s024-s029, c03, c05, c07): the back kitchen of a small ramen shop. Lead, 2026-12-17.
// Include sets/tartarus/kit.js first.
// Clutter list (from real small ramen-shop kitchens):
//   architecture: white square wall tiles with grey grout (grease at the stove side, chips, one cracked tile), a red-brown tile floor with a drain,
//     wet and shining; a low ceiling with an extractor hood, pipes and a fan; the back door to the alley (blue night light, a crate outside).
//   working props: the deep steel sink with a MOUNTAIN of white bowls (blue rim pattern) and the scrubbing brush, a drying rack, a tap that drips;
//     the stove line: two huge stock pots on ring burners (blue gas flames, broth bubbling, steam), a wok, ladles on hooks, a noodle basket;
//     shelves of stacked bowls, soy and vinegar bottles, a rice cooker, an order rail with paper tickets, the shop's front noren curtain at the
//     pass-through (an invented shop name in brush strokes), a calendar from a fish supplier (invented), a small shrine shelf with a lucky cat (generic).
//   anchor: the POSTCARD taped on the tiles above the sink (the father on a beach with five women waving, "WISH YOU WERE HERE · DAD") and the
//     steamed tile beside it where Kirito writes MANY / ONE / NONE (canvas, live).
//   light: one bare bulb over the sink (warm steam yellow), steam glowing in it, cool blue alley light from the back door, the gas flames.
//   live: steam columns from the pots and the sink, flames, the dripping tap, the fan, condensation on the tiles.
// Plan (m, Z up): room x 0..5, y 0..3.4, z 0..2.4. Back wall y 3.4 (tiles). Sink x 1.3..2.3 at the back wall, rim z .9; Kirito stands at (1.8, 2.75)
//   facing +Y; the postcard (2.05, 3.39, 1.55); the write tile (1.6, 3.39, 1.5); the stove x 3.2..4.6 along the back wall; the chef at (3.9, 2.7);
//   back door on the left wall x 0 at y 1.2..2.1; the pass-through + noren on the front-right.
// API: const RS = buildRamenShop(); RS.root; RS.show(v); RS.env(); RS.live(t); RS.write(state) (state: { words: [{text, t0, t1, strike}], circle: t }),
//   RS.postcard(flip 0..1); RS.wipe(k 0..1 cleared square); RS.anchors; RS.cams.
function buildRamenShop() {
  const PI = Math.PI, R = rng(7301), S = { flip: 0, wipe: 0, write: null, t: 0 };
  const api = SK.build('ramen_shop', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 5, Y = 3.4, H = 2.4;
    const tileT = texCanvas(512, 512, (c, w, h) => { const r = rng(7302); c.fillStyle = '#9a9a96'; c.fillRect(0, 0, w, h); const s = 64;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = 238 - r() * 14; c.fillStyle = `rgb(${v},${v},${v - 4})`; c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(i * s + 6, j * s + 6, s - 30, 4); if (r() < .05) { c.strokeStyle = 'rgba(60,60,60,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(i * s + 10, j * s + 8); c.lineTo(i * s + 40, j * s + 50); c.stroke(); } }
      const g2 = c.createLinearGradient(w, 0, w * .5, 0); g2.addColorStop(0, 'rgba(150,110,40,.25)'); g2.addColorStop(1, 'rgba(150,110,40,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 2500, .05, r); });
    const wallM = mat(rep(tileT, 4, 2), '#6a6a66', { mid: '#b0b0aa', rim: .4 }), floorM = mat(rep(T.tiles('#8a3a24', '#3a1a10', 10, 7303), 3, 2), '#3a140a', { rim: .5 });
    const ceilM = mat(rep(T.plaster('#d8d4c8', 7304), 2, 2), '#6a665a'), steel = mat(T.metal('#c8ccd2', 7305), '#4a4e56', { rim: 1.0 }), wood = mat(rep(T.wood('#7a5032', 7306, 3), 1, 1), '#2a160a', { rim: .3 });
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X, Y, .05, ceilM, [X / 2, Y / 2, H + .025]);
    B(X, .12, H, wallM, [X / 2, Y + .06, H / 2]); B(.12, 1.2, H, wallM, [-.06, .6, H / 2]); B(.12, 1.3, H, wallM, [-.06, 2.75, H / 2]); B(.12, .9, H - 2.1, wallM, [-.06, 1.65, (H + 2.1) / 2]); B(.12, Y, H, wallM, [X + .06, Y / 2, H / 2]);
    // wet floor: a Reflector under a see-through tile layer with puddles
    const refl = new Reflector(new THREE.PlaneGeometry(X, Y), { textureWidth: 512, textureHeight: 512, color: 0x8a6a5a, clipBias: .003 }); refl.position.set(X / 2, Y / 2, -.03); refl.userData.mirror = true; scene.add(refl);
    const puddle = texCanvas(256, 256, (c, w, h) => { const r = rng(7307); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(0,0,0,${.4 + r() * .5})`; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 40, 10 + r() * 25, r() * 3, 0, 7); c.fill(); } });
    const wetM = cel417('#ffffff', '#5a2a1a', null, .5, rep(T.tiles('#8a3a24', '#3a1a10', 10, 7303), 3, 2)); wetM.transparent = true; wetM.alphaMap = puddle; wetM.opacity = .9;
    const wet = new THREE.Mesh(new THREE.PlaneGeometry(X, Y), wetM); wet.position.set(X / 2, Y / 2, .001); scene.add(wet);
    const drain = M(new THREE.CylinderGeometry(.08, .08, .01, 16).rotateX(PI / 2), steel, .003); drain.position.set(2.0, 1.9, .005);
    // the sink and the mountain of bowls
    B(1.1, .65, .08, steel, [1.8, 3.07, .88]); B(1.1, .05, .45, steel, [1.8, 2.75, .7]); B(.05, .65, .45, steel, [1.25, 3.07, .7]); B(.05, .65, .45, steel, [2.35, 3.07, .7]);
    B(1.0, .55, .4, mat(T.metal('#8a9098', 7308), '#30343c'), [1.8, 3.07, .45]);
    const tap = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(1.8, 3.35, .92), V3(1.8, 3.35, 1.25), V3(1.8, 3.15, 1.3), V3(1.8, 3.05, 1.18)]), 16, .015, 8), steel, .003);
    const bowlT = texCanvas(128, 64, (c, w, h) => { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a5aa0'; c.fillRect(0, 6, w, 5); for (let x = 0; x < w; x += 16) { c.beginPath(); c.arc(x + 8, 22, 4, 0, 7); c.fill(); } });
    const bowlM = cel417('#ffffff', '#9a9890', null, .6, bowlT); bowlM.side = THREE.DoubleSide;
    const bowls = [];
    for (let i = 0; i < 26; i++) { const stack = i % 6, lvl = Math.floor(i / 6); const b = M(new THREE.CylinderGeometry(.1, .055, .07, 18, 1, true).rotateX(PI / 2), bowlM, .003);
      b.position.set(1.45 + stack * .13 + (R() - .5) * .03, 2.95 + (stack % 2) * .14, .97 + lvl * .055 + (stack === 2 ? .08 : 0)); b.rotation.set((R() - .5) * .3, (R() - .5) * .3, 0); bowls.push(b); }
    for (let i = 0; i < 12; i++) { const b = M(new THREE.CylinderGeometry(.1, .055, .07, 18, 1, true).rotateX(PI / 2), bowlM, .003); b.position.set(2.6 + (i % 3) * .05, 3.1, .97 + Math.floor(i / 3) * .055); b.rotation.x = PI / 2 * .9; }
    B(.6, .4, .03, steel, [2.75, 3.1, .92]);
    // shelves of stacked bowls, bottles, the rice cooker; the order rail with tickets; the shrine shelf with a lucky cat (generic, invented)
    for (const z of [1.75, 2.1]) { B(1.4, .3, .03, wood, [1.0, 3.25, z]); for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) { const b = M(new THREE.CylinderGeometry(.085, .05, .06, 14, 1, true).rotateX(PI / 2), bowlM, .002); b.position.set(.45 + i * .2, 3.25, z + .05 + k * .045); } }
    for (let i = 0; i < 5; i++) { const bt = M(new THREE.CylinderGeometry(.03, .035, .22, 10).rotateX(PI / 2), col(['#3a1a0a', '#e8e0c8', '#c83a2a', '#2a3a1a', '#f0c040'][i], '#100808', null, 1), .003); bt.position.set(3.0 + i * .1, 3.25, 1.88); }
    B(.6, .3, .03, wood, [3.2, 3.25, 1.75]);
    const cooker = new THREE.Mesh(new RoundedBoxGeometry(.36, .3, .28, 4, .06), col('#f2f0ec', '#8a8880', null, .5)); cooker.position.set(.5, 2.9, 1.06); scene.add(cooker); cooker.add(new THREE.Mesh(cooker.geometry, inkMat(.004))); B(.8, .55, .9, wood, [.5, 2.95, .45]);
    B(1.2, .02, .02, steel, [3.9, 3.3, 1.95], .002);
    for (let i = 0; i < 5; i++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(.08, .14), cel417('#fbf8ee', '#9a9488')); tk.material.side = THREE.DoubleSide; tk.position.set(3.45 + i * .2, 3.28, 1.86); tk.rotation.set(PI / 2, 0, (i % 2 - .5) * .1); scene.add(tk); }
    const cat = new THREE.Group(); cat.position.set(4.6, 3.25, 2.05); scene.add(cat); B(.4, .25, .03, wood, [4.6, 3.27, 2.0]);
    const catB = M(geo(...ellipGeo(.06, .05, .07, 14, 8)), col('#fbf8f0', '#9a948a', null, .4), .003); catB.position.z = .07; cat.add(catB);
    const catH = M(geo(...ellipGeo(.055, .05, .045, 14, 8)), col('#fbf8f0', '#9a948a', null, .4), .003); catH.position.z = .17; cat.add(catH);
    const paw = M(geo(...ellipGeo(.018, .016, .04, 8, 6)), col('#fbf8f0', '#9a948a'), .002); paw.position.set(.03, .045, .17); cat.add(paw); const coin = M(new THREE.CylinderGeometry(.03, .03, .006, 14), col('#e8c040', '#6a5010', null, 1.2), .002); coin.position.set(.05, 0, .07); coin.rotation.z = PI / 2; cat.add(coin);
    // the stove line: two big stock pots on ring burners with blue flames, a wok, ladles on hooks, a noodle basket; an extractor hood
    B(1.5, .65, .85, steel, [3.9, 3.05, .43]); B(1.5, .65, .03, mat(T.metal('#3a3c40', 7309), '#101214'), [3.9, 3.05, .87]);
    const pots = [], flames = [];
    for (const [x, r2, hh] of [[3.5, .24, .5], [4.25, .2, .42]]) { const pot = M(new THREE.CylinderGeometry(r2, r2 * .95, hh, 28, 1, true).rotateX(PI / 2), steel, .005); pot.material.side = THREE.DoubleSide; pot.position.set(x, 3.05, .9 + hh / 2); pots.push(pot);
      const broth = new THREE.Mesh(new THREE.CircleGeometry(r2 * .97, 24), col('#d8b070', '#6a4a20', null, .4)); broth.position.set(x, 3.05, .9 + hh - .04); scene.add(broth);
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, f = new THREE.Mesh(new THREE.ConeGeometry(.018, .06, 6).rotateX(PI / 2), SK.glowM('#4a8aff', 1.3)); f.position.set(x + (r2 * .8) * Math.cos(a), 3.05 + (r2 * .8) * Math.sin(a), .92); f.layers.enable(2); scene.add(f); flames.push(f); } }
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(.5, .9, .5, 4, 1, true).rotateX(PI / 2).rotateZ(PI / 4), steel); hood.material.side = THREE.DoubleSide; hood.position.set(3.9, 3.0, 2.05); hood.scale.set(1.2, .6, 1); scene.add(hood); hood.add(new THREE.Mesh(hood.geometry, inkMat(.004)));
    for (let i = 0; i < 4; i++) { const ld = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0, 0, -.3), V3(.03, 0, -.36)]), 8, .006, 5), steel, .002); ld.position.set(4.7 + i * .06, 3.36, 1.65); }
    // the back door to the alley (open), cool blue light, a crate outside
    const doorM = mat(rep(T.wood('#3a4a5a', 7310, 1), 1, 2), '#101820', { rim: .2 }); const bd = new THREE.Mesh(new THREE.BoxGeometry(.05, .9, 2.05), doorM); bd.position.set(.3, .75, 1.02); bd.rotation.z = 1.0; scene.add(bd); bd.add(new THREE.Mesh(bd.geometry, inkMat(.005)));
    const alley = texCanvas(256, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#1a2a4a'); g2.addColorStop(1, '#3a4a6a'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#0e1626'; c.fillRect(0, h * .2, w * .4, h * .8); c.fillStyle = '#5a7aa0'; c.fillRect(w * .6, h * .3, 30, 40); });
    sign(1.2, 2.4, alley, V3(-1.2, 1.65, 1.2), V3(1, 0, 0), true);
    const crate = new THREE.Mesh(new RoundedBoxGeometry(.5, .4, .35, 2, .02), mat(T.wood('#8a6a40', 7311, 4), '#2a1a0a')); crate.position.set(-.6, 1.4, .18); scene.add(crate); crate.add(new THREE.Mesh(crate.geometry, inkMat(.004)));
    const alleyL = new THREE.SpotLight(0x5a8aff, 9, 7, .6, .7, 1.3); alleyL.position.set(-1.5, 1.65, 2.0); alleyL.target.position.set(1.5, 1.8, 0); scene.add(alleyL, alleyL.target);
    // the pass-through + noren curtain (invented shop name strokes)
    const noren = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#1e2a4a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0ebe0'; c.lineCap = 'round'; c.strokeStyle = '#f0ebe0'; for (let i = 0; i < 3; i++) { c.lineWidth = 10; c.beginPath(); c.moveTo(40 + i * 80, 30); c.quadraticCurveTo(70 + i * 80, 60, 50 + i * 80, 100); c.stroke(); } });
    for (let i = 0; i < 3; i++) { const nm = new THREE.Mesh(new THREE.PlaneGeometry(.33, .45, 1, 6), cel417('#ffffff', '#5a5a6a', null, 0, noren)); nm.material.side = THREE.DoubleSide; nm.position.set(X - .05, .5 + i * .34, 1.95); nm.rotation.set(PI / 2, -PI / 2, 0); scene.add(nm); }
    // the postcard (front: the beach painting; back: plain card) and the steamed write tile (canvas)
    const card = texCanvas(256, 176, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#6ac8f0'); g2.addColorStop(.55, '#bfe8ff'); g2.addColorStop(.56, '#e8d8a8'); g2.addColorStop(1, '#f0e0b0'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffd040'; c.beginPath(); c.arc(220, 30, 16, 0, 7); c.fill();
      const fig = (x, col2, s, hair) => { c.fillStyle = '#1a141a'; c.beginPath(); c.arc(x, 92 - 22 * s, 12 * s, 0, 7); c.fill(); c.fillStyle = col2; c.fillRect(x - 9 * s, 92 - 10 * s, 18 * s, 34 * s); c.fillStyle = '#1a141a'; c.fillRect(x - 7 * s, 92 + 24 * s, 4 * s, 20 * s); c.fillRect(x + 3 * s, 92 + 24 * s, 4 * s, 20 * s);
        c.strokeStyle = '#1a141a'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x + 9 * s, 92 - 5 * s); c.lineTo(x + 18 * s, 92 - 25 * s); c.stroke(); if (hair) { c.fillStyle = hair; c.beginPath(); c.arc(x, 92 - 28 * s, 11 * s, PI, 0); c.fill(); } };
      [['#e85a7a', '#6a3a24'], ['#3a8ad8', '#2a1a40'], ['#f0c030', '#e0a040']].forEach(([cl, hr], i) => fig(40 + i * 30, cl, .9, hr)); fig(128, '#c03a8a', 1.15); [['#2aa878', '#8a1a2a'], ['#8a4ad0', '#d8d0e8']].forEach(([cl, hr], i) => fig(170 + i * 30, cl, .9, hr));
      c.fillStyle = '#1a1a1a'; c.fillRect(118, 60, 20, 5);
      c.fillStyle = '#f0c040'; c.font = 'bold 15px sans-serif'; c.fillText('WISH YOU WERE HERE · DAD', 22, 168); });
    const pc = new THREE.Group(); pc.position.set(2.05, Y - .012, 1.55); scene.add(pc);
    const front = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), cel417('#ffffff', '#8a8a8a', null, 0, card)); front.rotation.set(PI / 2, 0, 0); front.position.y = -.001; pc.add(front);
    const backM = cel417('#f4f0e6', '#9a948a', null, 0); const back = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), backM); back.rotation.set(PI / 2, PI, 0); back.position.y = .001; pc.add(back);
    const tape = new THREE.Mesh(new THREE.PlaneGeometry(.08, .03), new THREE.MeshBasicMaterial({ color: 0xf0e8c0, transparent: true, opacity: .7 })); tape.position.set(0, -.004, .1); tape.rotation.x = PI / 2; pc.add(tape);
    const wC = document.createElement('canvas'); wC.width = 256; wC.height = 256; const wT = new THREE.CanvasTexture(wC);
    const wPane = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ map: wT, transparent: true, depthWrite: false })); wPane.position.set(1.55, Y - .008, 1.5); wPane.rotation.set(PI / 2, 0, 0); scene.add(wPane);
    // the bare bulb over the sink (warm key) + steam-glow; ambient tile bounce
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), SK.glowM('#fff2c0', 1.5)); bulb.position.set(1.8, 2.7, 2.05); bulb.layers.enable(2); scene.add(bulb);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .32, 6).rotateX(PI / 2), col('#2a2020', '#0a0808')); cord.position.set(1.8, 2.7, 2.24); scene.add(cord);
    const key = new THREE.PointLight(0xffc878, 10, 6, 1.4); key.position.set(1.8, 2.6, 1.95); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.002; scene.add(key);
    scene.add(new THREE.HemisphereLight(0xffe8c0, 0x4a2a20, .45));
    const flameL = new THREE.PointLight(0x5a8aff, 2, 2.5, 1.6); flameL.position.set(3.9, 2.8, 1.0); scene.add(flameL);
    // steam: soft sprites rising from the pots and the sink (live)
    const steamT = texCanvas(64, 64, (c, w, h) => { const g2 = c.createRadialGradient(32, 32, 2, 32, 32, 30); g2.addColorStop(0, 'rgba(255,250,240,.55)'); g2.addColorStop(1, 'rgba(255,250,240,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const steam = Array.from({ length: 70 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamT, transparent: true, depthWrite: false, opacity: .5 })); scene.add(s); return s; });
    return { pc, wC, wT, wPane, steam, flames, bowls };
  });
  function env() { scene.background = hex('#120c08'); scene.fog = new THREE.Fog(hex('#2a1e14'), 6, 16); }
  function live(t) {
    const A = api, r = rng(5);
    A.steam.forEach((s, i) => { const src = i < 25 ? [3.5, 3.05, 1.4] : i < 45 ? [4.25, 3.05, 1.32] : [1.8, 3.0, 1.0]; const per = 2.6 + r() * 1.4, ph = ((t / per + r()) % 1), z = src[2] + ph * 1.3;
      s.position.set(src[0] + (r() - .5) * .3 + .12 * Math.sin(t * .8 + i) * ph, src[1] + (r() - .5) * .25 - ph * .25, z); const sc = .25 + ph * .7; s.scale.set(sc, sc, 1); s.material.opacity = .45 * Math.sin(Math.PI * ph); });
    A.flames.forEach((f, i) => { f.scale.z = .8 + .4 * Math.abs(Math.sin(t * 13 + i * 1.7)); });
    A.pc.rotation.x = S.flip * PI;
    const c = A.wC.getContext('2d'); c.clearRect(0, 0, 256, 256);
    c.fillStyle = 'rgba(240,240,236,.55)'; c.fillRect(0, 0, 256, 256); if (S.wipe > 0) { c.clearRect(18, 18, 220 * S.wipe, 220); c.fillStyle = 'rgba(245,245,242,.78)'; c.fillRect(18, 18, 220 * S.wipe, 220); }   // the sleeve wipes the drips off a square: an even fresh fog (the blackboard)
    if (S.write) { c.strokeStyle = 'rgba(40,36,30,.0)'; c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineJoin = 'round'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center';
      S.write.words.forEach((wd, i) => { const y = 70 + i * 70, k = clamp((S.t - wd.t0) / Math.max(.01, wd.t1 - wd.t0), 0, 1); if (k <= 0) return;
        c.save(); c.beginPath(); c.rect(0, y - 52, 30 + 200 * k, 70); c.clip(); c.fillStyle = 'rgba(0,0,0,1)'; c.fillText(wd.text, 128, y); c.restore();
        if (wd.strike != null && S.t > wd.strike) { const s2 = clamp((S.t - wd.strike) / .12, 0, 1); c.lineWidth = 6; c.strokeStyle = 'rgba(0,0,0,1)'; c.beginPath(); c.moveTo(40, y - 18); c.lineTo(40 + 176 * s2, y - 22); c.stroke(); } });
      if (S.write.circle != null && S.t > S.write.circle) { const s2 = clamp((S.t - S.write.circle) / .2, 0, 1); c.lineWidth = 6; c.beginPath(); c.ellipse(128, 70 + 2 * 70 - 18, 100, 40, 0, 0, PI * 2 * s2); c.stroke(); }
      c.globalCompositeOperation = 'source-over'; }
    c.fillStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < 30; i++) { const x = r() * 256, y = (r() * 256 + t * 8) % 256; if (S.wipe > 0 && x > 18 && x < 18 + 220 * S.wipe && y > 18 && y < 238) continue; c.fillRect(x, y, 2, 6 + r() * 8); }   // drips
    A.wT.needsUpdate = true;
  }
  return {
    root: api.root, show(v) { api.root.visible = v; }, env, live,
    postcard(k) { S.flip = k; }, wipe(k) { S.wipe = k; }, write(w, t) { S.write = w; S.t = t; },
    anchors: { kirito: V3(1.8, 2.72, 0), sink: V3(1.8, 3.07, .92), postcard: V3(2.05, 3.39, 1.55), tile: V3(1.55, 3.39, 1.5), chef: V3(3.9, 2.55, 0), bowls: V3(1.75, 3.0, 1.05) },
    cams: { medium: [V3(1.3, 1.2, 1.5), V3(1.85, 3.2, 1.15), 32], insertCard: [V3(2.05, 2.95, 1.55), V3(2.05, 3.4, 1.55), 40], tile: [V3(1.55, 3.0, 1.5), V3(1.55, 3.4, 1.5), 40], wide: [V3(3.3, .4, 1.6), V3(2.4, 3.2, 1.0), 24] },
  };
}
