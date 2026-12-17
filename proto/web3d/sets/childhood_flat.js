// sets/childhood_flat.js: childhood_flat (monk_crush c02 s001-s018): the small flat where five-year-old Kirito lives with his father.
// Include sets/tartarus/kit.js first. Lead, 2026-12-17.
// Clutter list (from real small 90s-era city flats):
//   architecture: flowered wallpaper (cream with faded orange-red blossoms, a lifted seam, a sun-faded rectangle where a picture hung), a wooden
//     skirting with scuffs, a low cracked ceiling, worn honey parquet with a darker path from the door to the table, a fringed fabric ceiling
//     shade (the warm key), a window on the back wall (night city lights, a red sports car at the kerb below, rain streaks), the front door in
//     the back wall (peephole, chain, a brass knob), a landing beyond it (stair rail, a wall lamp) where the five women stand.
//   furniture: the cereal table (oilcloth with a cherry print, a milk carton, the cereal box with an invented cartoon tiger, the bowl), two
//     chairs, a kid's booster cushion, a stool, a gilt plastic hall mirror (a real reflection), a tear-off day calendar, a coat rack with
//     the father's jackets and a tiny purple jacket, the shoe shelf by the door (big pointed shoes, tiny sneakers, a key bowl), the wardrobe
//     whose doors fling open on nine shiny shirts in nine colours on one rail, a radio, a potted plant with one yellow leaf.
//   light: day state 'evening' = the fringed shade warm yellow + orange wallpaper bounce + deep blue window; 'night' = blue moonlight from
//     the window, a warm strip from the half-open door, red tail-light spill sweeping the wall.
//   live: rain on the window, the shade's fringe sways, steam from the cereal bowl, city lights twinkle, the tail-light sweep.
// Plan (m, Z up): room x 0..5.2, y 0..4.2, z 0..2.55. Back wall y 4.2: window x .7..2.1 (z .9..2.05), mirror x 2.45..3.05 (z .95..2.0),
//   front door x 3.5..4.4; landing y 4.2..5.8. Table centre (1.75, 1.5) .95 x .65 at z .72; kid sits at its -X end (1.22, 1.5) facing +X;
//   the father's mirror spot (2.75, 3.75) facing +Y; wardrobe on the right wall x 5.2 at y 1.6..2.8; shoe shelf (3.1, 4.05); calendar (2.2, 4.17, 1.6).
// API: const CF = buildChildhoodFlat(); CF.root; CF.show(v); CF.env(); CF.live(t); CF.mode('evening'|'night'); CF.door(open 0..1);
//   CF.wardrobe(open 0..1, slide 0..1); CF.calendar(n torn sheets 0..7, t); CF.tail(k) red tail-light sweep; CF.anchors; CF.cams.
function buildChildhoodFlat() {
  const PI = Math.PI, R = rng(5201);
  const S = { mode: 'evening', door: 0, ward: 0, slide: 0, cal: 0, tail: 0 };
  const api = SK.build('childhood_flat', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 5.2, Y = 4.2, H = 2.55;
    const flowers = texCanvas(512, 512, (c, w, h) => { const r = rng(5202); c.fillStyle = '#efe2c4'; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(190,120,70,.12)'; c.fillRect(x, 0, 18, h); }
      for (let i = 0; i < 48; i++) { const x = (i % 8) * 64 + 32 + (Math.floor(i / 8) % 2) * 32, y = Math.floor(i / 8) * 86 + 30;
        for (let p = 0; p < 5; p++) { const a = p / 5 * PI * 2; c.fillStyle = `rgba(${200 + r() * 30},${90 + r() * 30},${60 + r() * 20},.75)`; c.beginPath(); c.ellipse(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 4, a, 0, 7); c.fill(); }
        c.fillStyle = '#e8b040'; c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,120,60,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 10); c.quadraticCurveTo(x + 12, y + 28, x + 4, y + 40); c.stroke(); }
      SK.noise(c, w, h, 4000, .05, r); const g2 = c.createLinearGradient(0, h * .75, 0, h); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(60,40,20,.25)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const wallM = mat(rep(flowers, 3, 1.3), '#7a5a40', { mid: '#b08a66' }), floorM = mat(rep(T.wood('#b8884e', 5203, 10), 3, 3), '#5a3a1c', { rim: .25 });
    const ceilM = mat(rep(T.plaster('#e8e2d4', 5204), 2, 2), '#8a8070'), trim = col('#7a4e2c', '#2c180a', '#54341c', .2), metal = mat(T.metal('#c8a860', 5205), '#5a4418', { rim: .8 });
    const wood = mat(rep(T.wood('#8a5a34', 5206, 3), 1, 1), '#2e1a0a', { rim: .3 });
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X, Y, .05, ceilM, [X / 2, Y / 2, H + .025]);
    B(.12, Y, H, wallM, [-.06, Y / 2, H / 2]); B(.12, Y, H, wallM, [X + .06, Y / 2, H / 2]); B(X, .12, H, wallM, [X / 2, -.06, H / 2]);
    // back wall with the window opening (x .7..2.1, z .9..2.05) and the door opening (x 3.5..4.4, z 0..2.1)
    B(.7, .12, H, wallM, [.35, Y + .06, H / 2]); B(1.4, .12, .9, wallM, [1.4, Y + .06, .45]); B(1.4, .12, H - 2.05, wallM, [1.4, Y + .06, (H + 2.05) / 2]);
    B(1.4, .12, H, wallM, [2.8, Y + .06, H / 2]); B(.9, .12, H - 2.1, wallM, [3.95, Y + .06, (H + 2.1) / 2]); B(.8, .12, H, wallM, [4.8, Y + .06, H / 2]);
    for (const [w, d, x, y] of [[X, .02, X / 2, Y - .01], [.02, Y, .01, Y / 2], [.02, Y, X - .01, Y / 2]]) B(w, d, .09, trim, [x, y, .045], .003);
    const faded = new THREE.Mesh(new THREE.PlaneGeometry(.5, .6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .12 })); faded.position.set(.02, 2.6, 1.6); faded.rotation.set(PI / 2, PI / 2, 0); scene.add(faded);
    // the window: frame, sill, a night city painting outside (lit), rain streak layer (live)
    const night = texCanvas(512, 384, (c, w, h) => { const r = rng(5207); const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0e1430'); g2.addColorStop(.6, '#22305a'); g2.addColorStop(1, '#3a2a4a'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) { const bx = i * 34 - 10, bh = 120 + r() * 200; c.fillStyle = `rgb(${14 + r() * 10},${18 + r() * 10},${36 + r() * 14})`; c.fillRect(bx, h - bh, 30 + r() * 10, bh);
        for (let y = h - bh + 8; y < h - 10; y += 14) for (let x = bx + 4; x < bx + 28; x += 8) if (r() < .45) { c.fillStyle = r() < .7 ? '#ffd27a' : '#9ad0ff'; c.fillRect(x, y, 4, 6); } }
      c.fillStyle = '#c8202a'; c.fillRect(w * .55, h * .86, 90, 18); c.fillStyle = '#ff3a3a'; c.fillRect(w * .55 + 2, h * .86 + 6, 8, 5); c.fillRect(w * .55 + 80, h * .86 + 6, 8, 5);
      c.fillStyle = 'rgba(20,20,30,.9)'; c.beginPath(); c.arc(w * .55 + 18, h * .86 + 18, 8, 0, 7); c.arc(w * .55 + 72, h * .86 + 18, 8, 0, 7); c.fill(); });
    const view = sign(2.2, 1.65, night, V3(1.4, Y + .9, 1.45), V3(0, -1, 0), true);
    const rainC = document.createElement('canvas'); rainC.width = 256; rainC.height = 256; const rainT = new THREE.CanvasTexture(rainC);
    const rainM = new THREE.MeshBasicMaterial({ map: rainT, transparent: true, depthWrite: false }); const rain = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.15), rainM); rain.position.set(1.4, Y + .02, 1.475); rain.rotation.x = PI / 2; rain.rotation.y = PI; scene.add(rain);
    for (const [w, h, x, z] of [[.07, 1.27, .7, 1.475], [.07, 1.27, 2.1, 1.475], [.07, 1.27, 1.4, 1.475], [1.5, .07, 1.4, .9], [1.5, .07, 1.4, 2.05]]) B(w, .1, h, trim, [x, Y + .02, z], .003);
    B(1.6, .26, .04, trim, [1.4, Y - .08, .88]);
    const curtM = cel417('#c85a3a', '#5a1a10', '#8a3a24', .2, rep(T.carpet('#c85a3a', 5208), 1, 2)); curtM.side = THREE.DoubleSide;
    for (const sd of [-1, 1]) { const g2 = new THREE.PlaneGeometry(.32, 1.6, 10, 1), P0 = g2.attributes.position; for (let i = 0; i < P0.count; i++) P0.setZ(i, .03 * Math.sin(P0.getX(i) * 40)); g2.computeVertexNormals();
      const cu = M(g2, curtM, .004); cu.position.set(1.4 + sd * .86, Y - .08, 1.35); cu.rotation.x = PI / 2; }
    B(1.9, .04, .04, metal, [1.4, Y - .08, 2.18], .003);
    // the hall mirror: a gilt plastic frame around a real Reflector
    const mirror = new Reflector(new THREE.PlaneGeometry(.56, 1.0), { textureWidth: 512, textureHeight: 512, color: 0xc8c0b8, clipBias: .003 }); mirror.position.set(2.75, Y - .015, 1.48); mirror.rotation.x = PI / 2; mirror.rotation.y = PI; mirror.userData.mirror = true; scene.add(mirror);
    const gilt = mat(T.metal('#e0b850', 5209), '#6a4a10', { rim: 1.2 });
    for (const [w, h, x, z] of [[.68, .08, 2.75, 2.02], [.68, .08, 2.75, .94], [.07, 1.12, 2.44, 1.48], [.07, 1.12, 3.06, 1.48]]) B(w, .05, h, gilt, [x, Y - .03, z], .004);
    for (const z of [2.08, .88]) { const orn = M(geo(...ellipGeo(.1, .02, .04, 16, 8)), gilt, .004); orn.position.set(2.75, Y - .04, z); }
    // the front door (opens inward, hinge at x 3.5) and the landing beyond: stair rail, a wall lamp, worn tiles
    const doorM = mat(rep(T.wood('#7a4a2a', 5210, 1), 1, 2), '#2a1608', { rim: .3 });
    const door = new THREE.Group(); door.position.set(3.5, Y, 0); scene.add(door);
    const dp = new THREE.Mesh(new THREE.BoxGeometry(.9, .05, 2.08), doorM); dp.position.set(.45, 0, 1.04); door.add(dp); dp.add(new THREE.Mesh(dp.geometry, inkMat(.006))); dp.castShadow = true;
    for (const z of [.55, 1.5]) { const pn = new THREE.Mesh(new THREE.BoxGeometry(.62, .065, .62), doorM); pn.position.set(.45, 0, z); door.add(pn); pn.add(new THREE.Mesh(pn.geometry, inkMat(.004))); }
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 10), gilt); knob.position.set(.8, -.05, 1.0); door.add(knob);
    const peep = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .07, 10), gilt); peep.position.set(.45, 0, 1.55); door.add(peep);
    const chain = new THREE.Mesh(new THREE.TorusGeometry(.05, .004, 6, 16, PI), gilt); chain.position.set(.8, -.04, 1.35); chain.rotation.x = PI / 2; door.add(chain);
    for (const [w, x, z] of [[.06, 3.47, 1.06], [.06, 4.43, 1.06]]) B(w, .14, 2.14, trim, [x, Y, z], .003); B(1.02, .14, .07, trim, [3.95, Y, 2.14], .003);
    const land = mat(rep(T.tiles('#b8b2a4', '#6a6458', 6, 5211), 2, 2), '#5a544a'); B(2.4, 1.6, .05, land, [3.95, Y + .8, -.025]);
    B(2.4, .1, 2.6, mat(rep(T.plaster('#9aa0a8', 5212), 2, 2), '#4a5058'), [3.95, Y + 1.6, 1.3]); B(.1, 1.6, 2.6, mat(rep(T.plaster('#9aa0a8', 5212), 2, 2), '#4a5058'), [5.15, Y + .8, 1.3]);
    for (let i = 0; i < 6; i++) B(.03, .03, .9, metal, [2.95 + i * .1, Y + 1.3, .45], .002); B(.7, .05, .05, metal, [3.2, Y + 1.3, .92], .002);
    const wl = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 10), SK.glowM('#ffe0a0', 1.2)); wl.position.set(4.6, Y + 1.5, 2.1); scene.add(wl);
    const landL = new THREE.PointLight(0xffd08a, 3.2, 4, 1.6); landL.position.set(4.4, Y + 1.0, 2.0); scene.add(landL);
    // shoe shelf by the door + key bowl + shoes (big pointed, tiny sneakers); the coat rack with the jackets and a tiny purple one
    B(.8, .3, .04, wood, [3.05, Y - .17, .45]); B(.8, .3, .04, wood, [3.05, Y - .17, .2]); for (const x of [2.67, 3.43]) B(.03, .3, .48, wood, [x, Y - .17, .24]);
    const bowl = M(new THREE.CylinderGeometry(.08, .05, .04, 16).rotateX(PI / 2), col('#3a6a8a', '#122434', null, .5), .004); bowl.position.set(3.25, Y - .17, .49);
    for (const [x, c2, s] of [[2.8, '#5a1a2a', 1], [2.95, '#5a1a2a', 1], [3.15, '#f2f2f4', .55], [3.25, '#f2f2f4', .55]]) { const sh = M(geo(...ellipGeo(.13 * s, .045 * s, .04 * s, 16, 10)), col(c2, '#2a1a20', null, .5), .004); sh.position.set(x, Y - .17, .25); sh.rotation.z = PI / 2; }
    B(.06, .5, .04, wood, [-.0, 3.6, 1.75]); for (let i = 0; i < 4; i++) { const hk = M(geo(...capsuleGeo(.08, .012, .01)), metal, .003); hk.position.set(.03, 3.4 + i * .14, 1.72); hk.rotation.y = PI / 2 - .4; }
    for (const [y, c2, s] of [[3.42, '#c03a8a', 1], [3.58, '#2a2a34', 1], [3.72, '#7448b0', .5]]) { const jk = new THREE.Mesh(new RoundedBoxGeometry(.1, .32 * s, .6 * s, 3, .04), col(c2, '#1a0a1a', null, .5)); jk.position.set(.08, y, 1.68 - .3 * s); scene.add(jk); jk.add(new THREE.Mesh(jk.geometry, inkMat(.004))); }
    // the cereal table: oilcloth with a cherry print, the bowl with milk and rings, the milk carton, the cereal box (invented tiger), two chairs + booster
    const cherry = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(200,40,50,.25)'; c.lineWidth = 6; for (let i = 0; i <= w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
      for (let i = 0; i < 18; i++) { const x = (i * 53) % w, y = (i * 97) % h; c.fillStyle = '#d0202e'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.arc(x + 10, y + 3, 7, 0, 7); c.fill(); c.strokeStyle = '#3a6a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 6, y - 16); c.lineTo(x + 10, y - 3); c.stroke(); } });
    B(.98, .68, .04, cel417('#ffffff', '#8a8278', null, .2, rep(cherry, 2, 1.4)), [1.75, 1.5, .74]);
    for (const [x, y] of [[1.33, 1.24], [2.17, 1.24], [1.33, 1.76], [2.17, 1.76]]) B(.04, .04, .72, wood, [x, y, .36], .003);
    const bowlM = col('#f8f4ec', '#9a948a', null, .4); const cb = M(new THREE.CylinderGeometry(.075, .045, .06, 20, 1, true).rotateX(PI / 2), bowlM, .004); cb.material.side = THREE.DoubleSide; cb.position.set(1.6, 1.74, .79);
    const milk = new THREE.Mesh(new THREE.CircleGeometry(.068, 20), col('#fbfaf6', '#c8c4bc')); milk.position.set(1.6, 1.74, .81); scene.add(milk);
    for (let i = 0; i < 9; i++) { const ring = M(new THREE.TorusGeometry(.009, .004, 5, 10), col(['#f0a030', '#e04a3a', '#5ab040'][i % 3], '#5a3010', null, .3), .002); ring.position.set(1.6 + (R() - .5) * .09, 1.74 + (R() - .5) * .09, .815); }
    const box = new THREE.Mesh(new RoundedBoxGeometry(.2, .07, .28, 2, .006), cel417('#ffffff', '#8a8a8a', null, .3, texCanvas(128, 180, (c, w, h) => { c.fillStyle = '#f0b020'; c.fillRect(0, 0, w, h); c.fillStyle = '#e04a20'; c.fillRect(0, 0, w, 40);
      c.fillStyle = '#fff'; c.font = 'bold 22px sans-serif'; c.fillText('ZOOM-O', 14, 28); c.fillStyle = '#f08020'; c.beginPath(); c.arc(64, 110, 34, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; for (const k of [-1, 1]) { c.beginPath(); c.arc(64 + k * 12, 102, 5, 0, 7); c.fill(); } c.fillRect(46, 120, 36, 4); for (let i = 0; i < 4; i++) c.fillRect(34 + i * 18, 80, 4, 14); })));
    box.position.set(1.95, 1.62, .9); scene.add(box); box.add(new THREE.Mesh(box.geometry, inkMat(.004)));
    const carton = new THREE.Mesh(new RoundedBoxGeometry(.08, .08, .2, 2, .006), col('#f4f6f8', '#8a909a', null, .3)); carton.position.set(2.05, 1.38, .86); scene.add(carton); carton.add(new THREE.Mesh(carton.geometry, inkMat(.004)));
    const chair = (x, y, yaw) => { const g = new THREE.Group(); g.position.set(x, y, 0); g.rotation.z = yaw; scene.add(g);
      for (const [a, b] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.035, .035, .45), wood); l.position.set(a, b, .225); g.add(l); l.add(new THREE.Mesh(l.geometry, inkMat(.003))); }
      const seat = new THREE.Mesh(new THREE.BoxGeometry(.42, .42, .04), wood); seat.position.z = .47; g.add(seat); seat.add(new THREE.Mesh(seat.geometry, inkMat(.003)));
      const back = new THREE.Mesh(new THREE.BoxGeometry(.04, .42, .45), wood); back.position.set(-.2, 0, .72); g.add(back); back.add(new THREE.Mesh(back.geometry, inkMat(.003))); return g; };
    chair(1.6, 2.12, -PI / 2); chair(2.5, 1.5, PI);
    const booster = new THREE.Mesh(new RoundedBoxGeometry(.34, .34, .14, 3, .05), col('#3a8ad0', '#10284a', null, .4)); booster.position.set(1.6, 2.12, .56); scene.add(booster); booster.add(new THREE.Mesh(booster.geometry, inkMat(.003)));
    const stool = new THREE.Group(); stool.position.set(2.75, 3.55, 0); scene.add(stool); const st2 = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .04, 20).rotateX(PI / 2), col('#e04a3a', '#5a1010', null, .4)); st2.position.z = .42; stool.add(st2); st2.add(new THREE.Mesh(st2.geometry, inkMat(.003)));
    for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2, l = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .42, 8).rotateX(PI / 2), metal); l.position.set(.1 * Math.cos(a), .1 * Math.sin(a), .21); stool.add(l); }
    // tear-off day calendar beside the mirror: the pad, a big date number, torn sheets fall (live)
    const calC = document.createElement('canvas'); calC.width = 128; calC.height = 160; const calT = new THREE.CanvasTexture(calC);
    const calPad = new THREE.Mesh(new THREE.PlaneGeometry(.22, .28), cel417('#ffffff', '#9a9a9a', null, 0, calT)); calPad.position.set(2.2, Y - .012, 1.62); calPad.rotation.set(PI / 2, 0, 0); scene.add(calPad);
    B(.24, .02, .05, col('#c02030', '#500a10'), [2.2, Y - .012, 1.78]);
    const sheets = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.22, .28), cel417('#fbfaf6', '#9a9890', null, 0)); m.material.side = THREE.DoubleSide; m.visible = false; scene.add(m); return m; });
    // the wardrobe on the right wall: two doors (open by S.ward), a rail with nine shiny shirts in nine colours that slide (S.slide)
    const wardM = mat(rep(T.wood('#6a3e22', 5213, 2), 1, 2), '#22120a', { rim: .3 });
    B(.6, 1.3, .05, wardM, [X - .3, 2.2, 2.05]); B(.6, .05, 2.05, wardM, [X - .3, 1.55, 1.03]); B(.6, .05, 2.05, wardM, [X - .3, 2.85, 1.03]); B(.05, 1.3, 2.05, wardM, [X - .02, 2.2, 1.03]); B(.6, 1.3, .05, wardM, [X - .3, 2.2, .03]);
    const wdoors = [0, 1].map(i => { const g = new THREE.Group(); g.position.set(X - .6, i ? 2.85 : 1.55, 0); scene.add(g); const p = new THREE.Mesh(new THREE.BoxGeometry(.04, .65, 2.0), wardM); p.position.set(0, i ? -.325 : .325, 1.03); g.add(p); p.add(new THREE.Mesh(p.geometry, inkMat(.005)));
      const kb = new THREE.Mesh(new THREE.SphereGeometry(.02, 10, 8), gilt); kb.position.set(-.03, i ? -.6 : .6, 1.05); g.add(kb); return g; });
    B(.02, 1.2, .02, metal, [X - .3, 2.2, 1.85], .002);
    const shirtCols = ['#e84a8a', '#f0c030', '#3ac0e8', '#8a4ad0', '#e85a2a', '#3ad08a', '#ffffff', '#e03a3a', '#30d0c0'];
    const shirts = shirtCols.map((c2, i) => { const g = new THREE.Group(); scene.add(g); const body = new THREE.Mesh(new RoundedBoxGeometry(.06, .42, .62, 3, .03), cel417(c2, hex(c2).multiplyScalar(.3).getStyle(), hex(c2).multiplyScalar(.65).getStyle(), 1.3)); body.position.z = -.32; g.add(body); body.add(new THREE.Mesh(body.geometry, inkMat(.004)));
      const hg = new THREE.Mesh(new THREE.TorusGeometry(.05, .004, 5, 14, PI), metal); hg.rotation.x = PI / 2; g.add(hg); return g; });
    // the fringed ceiling shade (warm key) and its bulb
    const shadeM = cel417('#f0b860', '#8a4a10', '#d08a30', .3); shadeM.side = THREE.DoubleSide;
    const lamp = new THREE.Group(); lamp.position.set(1.9, 1.9, H - .45); scene.add(lamp);
    const sh2 = M(new THREE.CylinderGeometry(.18, .34, .26, 24, 1, true).rotateX(PI / 2), shadeM, .004); lamp.add(sh2);
    const fringe = []; for (let i = 0; i < 36; i++) { const a = i / 36 * PI * 2, f = new THREE.Mesh(new THREE.CylinderGeometry(.004, .002, .09, 4).rotateX(PI / 2), cel417('#d89040', '#6a3a10')); f.position.set(.34 * Math.cos(a), .34 * Math.sin(a), -.18); lamp.add(f); fringe.push(f); }
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), SK.glowM('#fff0c0', 1.4)); bulb.position.z = -.05; lamp.add(bulb); bulb.layers.enable(2);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .45, 6).rotateX(PI / 2), col('#2a2020', '#0a0808')); cord.position.set(1.9, 1.9, H - .22); scene.add(cord);
    // a radio, a potted plant with one yellow leaf, a rug
    const radio = new THREE.Mesh(new RoundedBoxGeometry(.3, .12, .18, 3, .02), col('#c86a3a', '#5a2a10', null, .5)); radio.position.set(.25, 2.4, .98); scene.add(radio); radio.add(new THREE.Mesh(radio.geometry, inkMat(.004)));
    B(.5, .4, .04, wood, [.25, 2.4, .87]); for (const [x, y] of [[.05, 2.22], [.45, 2.22], [.05, 2.58], [.45, 2.58]]) B(.03, .03, .85, wood, [x, y, .43], .002);
    const pot = M(new THREE.CylinderGeometry(.13, .1, .22, 16).rotateX(PI / 2), col('#b85a30', '#4a1a08', null, .3), .004); pot.position.set(.3, .4, .11);
    for (let i = 0; i < 9; i++) { const lf = M(geo(...ellipGeo(.05, .015, .16, 10, 6)), col(i === 4 ? '#e8c030' : '#3a8a3a', i === 4 ? '#6a5010' : '#103a10', null, .3), .003); lf.position.set(.3, .4, .3); lf.rotation.set((R() - .5) * 1.2, (R() - .5) * 1.2, i * .7); }
    sign(1.6, 1.1, T.carpet('#8a3a3a', 5214), V3(1.75, 1.5, .004), V3(0, 0, 1));
    // lights: the warm shade (key), wallpaper bounce, the blue window, night lights
    const key = new THREE.PointLight(0xffc070, 9, 7, 1.4); key.position.set(1.9, 1.9, H - .7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.002; scene.add(key);
    const bounce = new THREE.HemisphereLight(0xffb878, 0x5a3a28, .55); scene.add(bounce);
    const winL = new THREE.DirectionalLight(0x4a6aff, .6); winL.position.set(1.4, Y + 4, 2.5); winL.target.position.set(1.4, 1, 0); scene.add(winL, winL.target);
    const moon = new THREE.DirectionalLight(0x8ab0ff, 0); moon.position.set(1.4, Y + 5, 3.5); moon.target.position.set(2.5, 2, 0); moon.castShadow = true; Object.assign(moon.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(moon, moon.target);
    const strip = new THREE.SpotLight(0xffc880, 0, 6, .35, .6, 1.2); strip.position.set(3.95, Y + .8, 2.0); strip.target.position.set(3.3, 1.8, 0); scene.add(strip, strip.target);
    const tailL = new THREE.PointLight(0xff2020, 0, 6, 1.5); tailL.position.set(1.4, Y + .6, 1.0); scene.add(tailL);
    return { key, bounce, winL, moon, strip, tailL, landL, door, wdoors, shirts, fringe, lamp, sheets, calC, calT, rainC, rainT, mirror };
  });
  const P2 = api;
  function env() { scene.background = hex(S.mode === 'night' ? '#05070e' : '#1a120a'); scene.fog = new THREE.Fog(scene.background.clone(), 9, 22); }
  function drawCal(t) { const c = P2.calC.getContext('2d'); c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, 128, 160); c.fillStyle = '#c02030'; c.fillRect(0, 0, 128, 30); c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText('JUNE', 64, 22);
    c.fillStyle = '#1a1a1a'; c.font = 'bold 80px sans-serif'; c.fillText(String(12 + Math.floor(S.cal)), 64, 120); c.font = '14px sans-serif'; c.fillStyle = '#666'; c.fillText(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][Math.floor(S.cal) % 7], 64, 148); P2.calT.needsUpdate = true; }
  function live(t) {
    // rain streaks on the window (deterministic in t)
    const c = P2.rainC.getContext('2d'), r = rng(9); c.clearRect(0, 0, 256, 256); c.strokeStyle = 'rgba(200,220,255,.45)'; c.lineWidth = 1.5;
    for (let i = 0; i < 70; i++) { const x = r() * 256, sp = 60 + r() * 120, y = ((r() * 256 + t * sp) % 300) - 40; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y + 10 + r() * 14); c.stroke(); }
    for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(220,235,255,.35)'; c.beginPath(); c.arc(r() * 256, r() * 256, 1 + r() * 2.5, 0, 7); c.fill(); } P2.rainT.needsUpdate = true;
    P2.fringe.forEach((f, i) => { f.rotation.x = .05 * Math.sin(t * 1.3 + i * .7); });
    P2.lamp.rotation.z = .02 * Math.sin(t * .6);
    // door, wardrobe, shirts, calendar sheets
    P2.door.rotation.z = -S.door * 1.6;
    P2.wdoors[0].rotation.z = -S.ward * 1.7; P2.wdoors[1].rotation.z = S.ward * 1.7;
    P2.shirts.forEach((g, i) => { const y = 1.68 + ((i * .13 + S.slide * 1.6) % 1.17); g.position.set(5.2 - .3, y, 1.85); g.rotation.z = PI / 2; });
    drawCal(t);
    P2.sheets.forEach((m, i) => { const k = S.cal - i; m.visible = k > 0 && k < 1.6; if (!m.visible) return; const u = Math.min(1, k / 1.2); m.position.set(2.2 + .15 * Math.sin(u * 5 + i), 4.2 - .05 - .3 * u, 1.62 - 1.55 * u * u); m.rotation.set(PI / 2 + u * 2.5, PI + u * 1.5 * (i % 2 ? 1 : -1), u); });
    const night = S.mode === 'night';
    P2.key.intensity = night ? 0 : 9; P2.bounce.intensity = night ? .12 : .55; P2.winL.intensity = night ? .3 : .6; P2.moon.intensity = night ? 1.1 : 0; P2.strip.intensity = night ? 14 * (.3 + .7 * S.door) : 0; P2.landL.intensity = night ? 1.2 : 3.2;
    P2.tailL.intensity = night ? 6 * S.tail * (.75 + .25 * Math.sin(t * 3)) : 0; P2.tailL.position.x = 1.4 + .8 * Math.sin(t * .9);
  }
  return {
    root: api.root, show(v) { api.root.visible = v; }, env, live,
    mode(m) { S.mode = m; }, door(k) { S.door = k; }, wardrobe(k, s) { S.ward = k; S.slide = s; }, calendar(n) { S.cal = n; }, tail(k) { S.tail = k; },
    anchors: { kid: V3(1.6, 2.1, 0), table: V3(1.75, 1.5, .76), bowl: V3(1.6, 1.74, .8), mirrorSpot: V3(2.75, 3.75, 0), mirror: V3(2.75, 4.18, 1.48), door: V3(3.95, 4.2, 0),
      landing: V3(3.95, 5.0, 0), shelf: V3(3.05, 4.03, .47), wardrobe: V3(4.7, 2.2, 0), window: V3(1.4, 4.1, 1.45), calendar: V3(2.2, 4.17, 1.62), stool: V3(2.75, 3.55, .44) },
    cams: { wide: [V3(2.8, .25, 1.4), V3(2.0, 3.0, .95), 24], mirror: [V3(2.6, 2.6, 1.55), V3(2.75, 4.2, 1.5), 45], table: [V3(1.75, .2, .95), V3(1.6, 1.6, .85), 35] },
  };
}
