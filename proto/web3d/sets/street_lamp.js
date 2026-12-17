// sets/street_lamp.js: street_lamp, the city street corner of the c03 glove gag: Kirito, eyes shut, walks into a cast-iron LAMP POST that rings
// like a gong and wobbles (c03_s016 panel three, c03_s019; film/monk_crush/shots/BIBLE.md §1 city light, §4). Include sets/tartarus/kit.js and
// sets/monk_city_kit.js first. Everything is invented: "Crumb & Kettle" bakery, "Petal Room" florist, Maple St / Kettle Rd.
//
// Clutter list (written first, from real old-town street corners):
//   the LAMP POST: an octagonal fluted cast-iron base with a bolted access door and rust at the foot, a fluted column, a collar ring, the ladder
//     rest crossbar, a decorative scroll bracket, a four-pane lantern with a crown and finial; flaking green-black paint, a ghost of a removed
//     sticker, a small dent at head height (where the city keeps meeting it). hit(t0, dir): a damped spring wobble pivoting at the base plus a fast
//     ring shiver, pure in t; the lantern swings on its own lag.
//   pavement: wet square slabs with puddles (mirror), a granite kerb with a dropped crossing and tactile paving, a tree pit with an iron grate and a
//     young maple dropping leaves, fallen leaves stuck to the wet slabs, a manhole cover, two bollards, a slatted bench with iron ends.
//   shop fronts (+Y): the bakery (fascia, awning, a window of bread and cakes on stands, a chalk A-board "MELON BREAD"), the florist (green
//     fascia, buckets of flowers on a stepped stand outside, a hand-written price card), a recessed door between, a gutter downpipe, a meter box;
//     upper floors (painted elevation) with balconies and AC units.
//   the corner (+X): a side road with a zebra crossing, a street-name sign on a pole, a pedestrian light that cycles, the far block across.
//   light: overcast (default, c03 table): a soft cool top key, crisp cool rim from the open sky behind, warm spill from the bakery window;
//     dusk (mood('dusk')): blue hour, the lantern on (warm sodium-gold pool), shop windows glowing, sky deep blue. True blacks under the bench, in
//     the tree pit and in the door recess.
//   live (deterministic in t): leaves falling and tumbling across the slabs, the maple's branches swaying, puddle rings from drips off the awning,
//     the pedestrian light cycling, the lantern's flame-like flicker at dusk, the wobble after hit().
//   depth layers (s019, looking +Y): 1 the kerb and road edge, 2 the lamp post, the bench and the marks, 3 the shop fronts and their displays,
//     4 the upper floors, 5 the side road and the far block, 6 the sky.
//
// Plan (Z up, metres): pavement top z 0 for y 0..4.2 (kerb at y 0; road z -.15); shops along y 4.2 for x -8.5..5.2; the corner at x 5.2 with
//   the side road x 6.4..14 (z -.15). LAMP base at (1.8, .75). Kirito's walk line y .72 toward +X, contact on the -X face of the column at z 1.6.
// API: const SL = buildStreetLamp(); SL.root; SL.update(t) (= SL.live); SL.env(); SL.mood('overcast' | 'dusk'); SL.hit(t0, dir = V3(1,0,0)) (the
//   bonk at t0; call again to re-hit); SL.ring(t) (0..1 current ring amplitude, for sound / FX); SL.lamp (the post group); SL.anchors; SL.cams.
function buildStreetLamp() {
  const PI = Math.PI, R = rng(3401), C = SK.col, Mt = SK.mat, { rep, B } = SK;
  const S = { hit: [], mood: 'overcast' };
  const LX = 1.8, LY = .75;
  const api = SK.build('street_lamp', root => {
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    // ---------------------------------------------------------------- painted textures
    const slabT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3402), n = 3, s = w / n; c.fillStyle = '#2c2a28'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (r() - .5) * 18; c.fillStyle = `rgb(${112 + v},${108 + v},${102 + v})`; c.fillRect(i * s + 4, j * s + 4, s - 8, s - 8);
        const gg = c.createRadialGradient(i * s + s / 2, j * s + s / 2, s * .15, i * s + s / 2, j * s + s / 2, s * .75); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(20,18,16,.4)'); c.fillStyle = gg; c.fillRect(i * s + 4, j * s + 4, s - 8, s - 8);
        for (let k = 0; k < 400; k++) { c.fillStyle = `rgba(${r() < .5 ? '60,56,52' : '170,166,160'},.4)`; c.fillRect(i * s + r() * s, j * s + r() * s, 2, 2); } }
      SK.noise(c, w, h, 30000, .1, r); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(30,28,26,.35)'; c.beginPath(); c.arc(r() * w, r() * h, 3 + r() * 6, 0, 7); c.fill(); } });
    const asphaltT = SK.T.asphalt(3403);
    const ironT = texCanvas(256, 1024, (c, w, h) => { const r = rng(3404); c.fillStyle = '#2a3a32'; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x, 0, 6, h); c.fillStyle = 'rgba(160,200,180,.16)'; c.fillRect(x + 8, 0, 4, h); }   // flutes
      for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${r() < .5 ? '150,80,40' : '120,110,90'},${.3 + r() * .4})`; c.beginPath(); c.ellipse(r() * w, h * (.75 + r() * .25), 2 + r() * 10, 2 + r() * 6, r() * 3, 0, 7); c.fill(); }   // rust and chips at the foot
      for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(200,210,200,.3)'; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); }
      c.fillStyle = 'rgba(230,230,220,.22)'; c.fillRect(70, h * .38, 70, 50);   // a removed sticker ghost
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(w * .5, h * .3, 18, 10, 0, 0, 7); c.fill();   // the dent at head height
      MCK.grime(c, w, h, r, .9, '10,14,12'); });
    // ---------------------------------------------------------------- materials
    const iron = Mt(rep(ironT, 1, 1), '#0e1612', { mid: '#18241e', rim: .35 }), ironPlain = C('#2a3a32', '#0a100c', '#16201a', .35), brassM = C('#c8a050', '#4a3410', '#8a6a2a', .4);
    const dark = C('#1e2024', '#070708', '#111214'), slatM = Mt(rep(SK.T.wood('#8a5a32', 3405, 5), 2, 1), '#3a2414', { mid: '#5a3a22' }), granite = Mt(rep(SK.T.concrete('#9a9894', 3406), 6, 1), '#3a3a3c', { mid: '#5a5a5c' });
    const glassM = new THREE.MeshBasicMaterial({ color: hex('#b8c8d0'), transparent: true, opacity: .22, depthWrite: false });
    // ---------------------------------------------------------------- ground
    MCK.wetGround({ x0: -9, x1: 6.2, y0: 0, y1: 4.2, z: 0, tex: slabT, tile: 1.8, shade: '#4a4846', mid: '#66625e', opacity: .8, mirrorColor: 0x9aa0a8, res: 1024,
      mask: (c, w, h, X, Y, ppm) => { const r = rng(3407); for (const [x, y, rx, ry] of [[-.4, .9, .7, .3], [3.4, .6, .55, .25], [-4.2, 1.5, .8, .3], [4.6, 2.2, .4, .2], [.8, 2.8, .35, .15]]) MCK.puddle(c, X(x), Y(y), rx * ppm, ry * ppm, r, .95); for (let i = 0; i < 30; i++) MCK.puddle(c, r() * w, r() * h, 4 + r() * 14, 3 + r() * 6, r, .3); } });
    NC(plane(30, 10, Mt(rep(asphaltT, 8, 3), '#1c1e22', { mid: '#2a2c32' }), V3(0, -5, -.15), V3(0, 0, 1), V3(0, 1, 0)));
    NC(plane(8, 26, Mt(rep(asphaltT, 3, 8), '#1c1e22', { mid: '#2a2c32' }), V3(10.2, 4, -.15), V3(0, 0, 1), V3(0, 1, 0)));
    // granite kerb (main street) with the dropped crossing at the corner; kerb along the side road; tactile paving
    NC(B(15.2, .25, .16, granite, [-1.4, .125, -.08], .006)); NC(B(.25, 4.4, .16, granite, [6.3, 2.2, -.08], .006));
    { const tacT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#c8a040'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c060'; for (let x = 8; x < w; x += 20) for (let y = 8; y < h; y += 20) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(x + 2, y + 2, 6, 0, 7); c.fill(); c.fillStyle = '#e8c060'; } });
      NC(plane(.8, 1.6, Mt(rep(tacT, 2, 4), '#6a5a2a', { mid: '#9a8040' }), V3(5.75, 2.4, .004), V3(0, 0, 1), V3(0, 1, 0))); }
    // zebra crossing on the side road, lane line on the main road
    for (let k = 0; k < 7; k++) NC(plane(1.6, .4, C('#e8e6dc', '#6a6862'), V3(10.2, 1.4 + k * .75, -.147), V3(0, 0, 1), V3(1, 0, 0)));
    for (let x = -14; x < 6; x += 4) NC(plane(2.2, .12, C('#d8d6cc', '#6a6a64'), V3(x, -4.5, -.147), V3(0, 0, 1), V3(0, 1, 0)));
    // manhole, tree pit with grate, the young maple
    { const mhT = texCanvas(256, 256, (c, w, h) => { const r = rng(3408); c.fillStyle = '#3a3a3c'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.strokeStyle = '#26262a'; c.lineWidth = 6; for (let k = 1; k < 6; k++) { c.beginPath(); c.arc(128, 128, k * 22, 0, 7); c.stroke(); } for (let a = 0; a < 12; a++) { c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.cos(a * PI / 6) * 120, 128 + Math.sin(a * PI / 6) * 120); c.stroke(); } MCK.label(c, 'WATER', 128, 128, 26, { color: '#4a4a4e' }); SK.noise(c, w, h, 5000, .15, r); });
      const mh = new THREE.Mesh(new THREE.CircleGeometry(.32, 32), Mt(mhT, '#2a2a2c', { mid: '#3a3a3e' })); mh.position.set(-2.4, 2.2, .004); NC(mh); scene.add(mh);
      const tx = -5.0, ty = 1.0; B(1.2, 1.2, .03, dark, [tx, ty, -.005], .003); for (let k = 0; k < 10; k++) NC(B(.03, 1.12, .02, ironPlain, [tx - .5 + k * .11, ty, .012], .001));
      const trunk = M(new THREE.CylinderGeometry(.07, .1, 3.2, 10).rotateX(PI / 2), C('#5a4a3a', '#1a140e', '#3a2e22'), .005); trunk.position.set(tx, ty, 1.6);
      for (const s of [-1, 1]) { const st = M(new THREE.CylinderGeometry(.02, .02, 1.4, 5).rotateX(PI / 2), C('#c8b080', '#5a4a30'), .002); st.position.set(tx + s * .35, ty, .7); st.rotation.y = -s * .2; }
      S.crown = new THREE.Group(); S.crown.position.set(tx, ty, 3.0); scene.add(S.crown); const lm = [C('#d8742a', '#5a2408', '#a84e18'), C('#e8a030', '#6a3a08', '#b87a20'), C('#c84a2a', '#4a1408', '#8a2e18')];
      for (let k = 0; k < 16; k++) { const lf = M(new THREE.IcosahedronGeometry(.42 + R() * .3, 1), lm[k % 3], .006); lf.position.set((R() - .5) * 2.0, (R() - .5) * 1.6, (R() - .3) * 1.4); S.crown.add(lf); }
      for (let k = 0; k < 4; k++) { const br = M(new THREE.CylinderGeometry(.025, .04, 1.2, 6).rotateX(PI / 2), C('#5a4a3a', '#1a140e'), .003); br.position.set(tx + Math.cos(k * 1.6) * .3, ty + Math.sin(k * 1.6) * .3, 2.6); br.rotation.set(Math.sin(k * 1.6) * .6, -Math.cos(k * 1.6) * .6, 0); }
      NC(S.crown); }
    // fallen leaves stuck to the slabs (instanced shapes)
    { const lg = MCK.leafGeo, cols = ['#d8742a', '#e8a030', '#c84a2a', '#b8902a', '#8a3a1a'], n = 160, R2 = rng(3409);
      for (const col of cols) { const im = new THREE.InstancedMesh(lg, dbl(C(col, hex(col).multiplyScalar(.4).getStyle(), hex(col).multiplyScalar(.7).getStyle())), n / cols.length), o = new THREE.Object3D();
        for (let i = 0; i < n / cols.length; i++) { const near = R2() < .55; o.position.set(near ? -3.6 + (R2() - .5) * 5 : -8.5 + R2() * 14.5, near ? 1.0 + (R2() - .5) * 2.4 : .3 + R2() * 3.7, .006 + R2() * .004); o.rotation.set(0, 0, R2() * 7); o.scale.setScalar(.06 + R2() * .05); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
        im.receiveShadow = true; NC(im); scene.add(im); } }
    // drifting leaves (live)
    S.drift = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(MCK.leafGeo, dbl(C(['#d8742a', '#e8a030', '#c84a2a'][i % 3], '#4a1e08', '#8a4a18'))); m.scale.setScalar(.07); NC(m); scene.add(m); return [m, R(), R(), R()]; });
    // bench with iron ends (x -3.6, y 3.0, facing -Y), bollards
    { const bx = -3.6, by = 3.1; for (const s of [-1, 1]) { const e = new THREE.Shape(); e.moveTo(-.25, 0); e.lineTo(-.2, .02); e.quadraticCurveTo(-.05, .3, -.2, .44); e.lineTo(.22, .44); e.lineTo(.24, .9); e.lineTo(.3, .9); e.lineTo(.28, .44); e.quadraticCurveTo(.1, .3, .25, .02); e.lineTo(.3, 0); e.closePath();
        const end = M(new THREE.ExtrudeGeometry(e, { depth: .05, bevelEnabled: false }), ironPlain, .004); end.rotation.set(PI / 2, PI / 2, 0); end.position.set(bx + s * .75 - .025, by, 0); }
      for (let k = 0; k < 4; k++) B(1.7, .09, .035, slatM, [bx, by - .2 + k * .11, .45], .003); for (let k = 0; k < 3; k++) { const sl = B(1.7, .03, .09, slatM, [bx, by + .26, .6 + k * .12], .003); sl.rotation.x = -.15; }
      for (const x of [-6.2, 5.6]) { const bo = M(new THREE.CylinderGeometry(.08, .09, .95, 14).rotateX(PI / 2), ironPlain, .004); bo.position.set(x, .45, .475); const cap = M(new THREE.SphereGeometry(.09, 14, 8, 0, PI * 2, 0, PI / 2).rotateX(PI / 2), ironPlain, .003); cap.position.set(x, .45, .95); const ring = M(new THREE.TorusGeometry(.09, .015, 6, 16), brassM, .002); ring.position.set(x, .45, .8); } }
    // ---------------------------------------------------------------- the LAMP POST (one group; pivot at the base for the wobble)
    const lamp = new THREE.Group(); lamp.position.set(LX, LY, 0); scene.add(lamp); S.lamp = lamp;
    const wob = new THREE.Group(); lamp.add(wob); S.wob = wob;
    { const add = m => { wob.add(m); return m; };
      const base = add(M(new THREE.CylinderGeometry(.2, .26, .9, 8).rotateX(PI / 2), iron, .007)); base.position.z = .45;
      for (const [z, r0, h0] of [[.04, .3, .08], [.9, .22, .06], [.98, .16, .1]]) { const rg = add(M(new THREE.CylinderGeometry(r0, r0 + .02, h0, 8).rotateX(PI / 2), ironPlain, .005)); rg.position.z = z; }
      const door = add(B(.16, .02, .36, ironPlain, [0, -.225, .5], .003)); void door; for (const z of [.36, .64]) add(B(.025, .03, .025, dark, [.05, -.24, z], .001));
      const col = add(M(new THREE.CylinderGeometry(.085, .12, 2.9, 24).rotateX(PI / 2), iron, .006)); col.position.z = 1.0 + 1.45;
      for (const z of [1.7, 2.55]) { const cr = add(M(new THREE.TorusGeometry(.1, .025, 8, 20), ironPlain, .003)); cr.position.z = z; }
      const bar = add(B(.7, .05, .05, ironPlain, [0, 0, 3.55], .004)); void bar; for (const s of [-1, 1]) { const kb = add(M(new THREE.SphereGeometry(.04, 10, 8), ironPlain, .002)); kb.position.set(s * .35, 0, 3.55); }
      for (const s of [-1, 1]) { const sc = add(M(new THREE.TorusGeometry(.12, .018, 6, 16, PI * 1.3), ironPlain, .003)); sc.rotation.set(PI / 2, 0, s > 0 ? 0 : PI); sc.position.set(s * .13, 0, 3.32); }
      const neck = add(M(new THREE.CylinderGeometry(.06, .08, .3, 12).rotateX(PI / 2), ironPlain, .004)); neck.position.z = 3.95;
      // the lantern: its own group (swings with lag), four panes, corner posts, crown, finial, the light inside
      const lan = new THREE.Group(); lan.position.z = 4.08; wob.add(lan); S.lan = lan;
      const la = m => { lan.add(m); return m; };
      la(B(.34, .34, .04, ironPlain, [0, 0, 0], .004)); la(B(.46, .46, .04, ironPlain, [0, 0, .58], .004));
      for (const [x, y] of [[-.19, -.19], [.19, -.19], [-.19, .19], [.19, .19]]) { const p = la(B(.03, .03, .56, ironPlain, [x * 1.08, y * 1.08, .3], .002)); p.rotation.set(-y * .35, x * .35, 0); }
      const lgM = new THREE.MeshBasicMaterial({ color: hex('#b8c8d0'), transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }); S.lgM = lgM;
      for (let k = 0; k < 4; k++) { const a = k * PI / 2, gp = new THREE.Mesh(new THREE.PlaneGeometry(.36, .5), lgM); S.lgP = S.lgP || []; S.lgP.push(gp); gp.position.set(Math.cos(a) * .2, Math.sin(a) * .2, .3); gp.rotation.order = 'ZXY'; gp.rotation.set(PI / 2 + .17, 0, a + PI / 2); NC(gp); gp.renderOrder = 7; lan.add(gp); }
      const crown = la(M(new THREE.ConeGeometry(.33, .3, 4).rotateX(PI / 2).rotateZ(PI / 4), ironPlain, .004)); crown.position.z = .75;
      const fin = la(M(new THREE.SphereGeometry(.04, 10, 8), brassM, .002)); fin.position.z = .95; const sp = la(M(new THREE.ConeGeometry(.02, .12, 8).rotateX(PI / 2), brassM, .002)); sp.position.z = 1.04;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), flatM('#d8d0c0')); bulb.position.z = .3; lan.add(bulb); S.bulb = bulb; NC(bulb);
      const L = new THREE.PointLight(0xffb868, 0, 11, 1.5); L.position.z = .25; lan.add(L); S.lampL = L; }
    NC(lamp);
    // the street-name sign at the corner and the pedestrian light
    { const sx = 5.9, sy = .5; const p = M(new THREE.CylinderGeometry(.04, .045, 3.2, 10).rotateX(PI / 2), ironPlain, .004); p.position.set(sx, sy, 1.6);
      const sn = (t2) => texCanvas(512, 112, (c, w, h) => { const r = rng(3410 + t2.length); c.fillStyle = '#1e3a5a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f4f0e6'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); MCK.label(c, t2, w / 2, h / 2, 58, { color: '#f4f0e6', track: 6 }); MCK.grime(c, w, h, r, .6); });
      const s1 = SK.sign(.9, .2, sn('MAPLE ST'), V3(sx - .1, sy - .03, 3.0), V3(0, -1, 0)); NC(s1); const s1b = SK.sign(.9, .2, sn('MAPLE ST'), V3(sx - .1, sy + .03, 3.0), V3(0, 1, 0)); NC(s1b);
      const s2 = SK.sign(.9, .2, sn('KETTLE RD'), V3(sx + .03, sy + .1, 2.75), V3(1, 0, 0)); NC(s2); const s2b = SK.sign(.9, .2, sn('KETTLE RD'), V3(sx - .03, sy + .1, 2.75), V3(-1, 0, 0)); NC(s2b);
      const px = 6.1, py = .6, pp = M(new THREE.CylinderGeometry(.05, .05, 2.6, 8).rotateX(PI / 2), dark, .004); pp.position.set(px + .2, py + 1.3, 1.3); NC(pp);
      B(.28, .2, .6, dark, [px + .2, py + 1.3, 2.35], .004); S.ped = ['#e83a2a', '#3ad86a'].map((col, i) => { const l = new THREE.Mesh(new THREE.PlaneGeometry(.18, .18), flatM(col, 1.2)); l.position.set(px + .2, py + 1.19, 2.5 - i * .25); l.rotation.x = PI / 2; l.layers.enable(2); NC(l); scene.add(l); return l; }); }
    // ---------------------------------------------------------------- shop fronts along y 4.2 (bakery x -8.5..-1.8, door recess, florist x -1.2..5.2)
    const SY = 4.2;
    const shopFront = (x0, x1, o) => { const cx = (x0 + x1) / 2, w = x1 - x0;
      const fasT = texCanvas(1024, 160, (c, ww, hh) => { const r = rng(o.seed); c.fillStyle = o.bg; c.fillRect(0, 0, ww, hh); c.strokeStyle = o.trim; c.lineWidth = 6; c.strokeRect(10, 10, ww - 20, hh - 20); MCK.label(c, o.name, ww / 2, hh * .48, 84, { color: o.fg, font: '"DejaVu Serif", serif', track: 4 }); MCK.label(c, o.sub, ww / 2, hh * .84, 22, { color: o.fg, weight: 'normal', track: 6 }); MCK.grime(c, ww, hh, r, .9); });
      B(w, .25, .7, Mt(fasT, '#4a4a46', { mid: '#7a7a74' }), [cx, SY - .05, 2.95], .006);
      B(w, .3, .55, C(o.riser, hex(o.riser).multiplyScalar(.35).getStyle(), hex(o.riser).multiplyScalar(.65).getStyle()), [cx, SY, .275], .005);
      for (const x of [x0 + .06, x1 - .06]) B(.12, .3, 2.6, C(o.riser, hex(o.riser).multiplyScalar(.35).getStyle()), [x, SY, 1.3], .005);
      B(w, .3, .06, C(o.riser, hex(o.riser).multiplyScalar(.35).getStyle()), [cx, SY, 2.58], .004);
      const disp = plane(w - .2, 2.0, MCK.cardM(o.display, 1), V3(cx, SY + .45, 1.56), V3(0, -1, 0)); NC(disp); (S.disp = S.disp || []).push(disp);
      const back = B(w - .1, .1, 2.1, dark, [cx, SY + .5, 1.6], 0); NC(back);
      const gp = plane(w - .2, 2.0, glassM, V3(cx, SY - .1, 1.56), V3(0, -1, 0)); gp.renderOrder = 7; NC(gp);
      for (let k = 1; k < o.bays; k++) B(.05, .1, 2.0, C(o.riser, hex(o.riser).multiplyScalar(.35).getStyle()), [x0 + w * k / o.bays, SY - .08, 1.56], .003);
      // striped awning
      const awT = texCanvas(512, 256, (c, ww, hh) => { const r = rng(o.seed + 1); for (let x = 0; x < ww; x += 48) { c.fillStyle = (x / 48) % 2 ? o.aw[0] : o.aw[1]; c.fillRect(x, 0, 48, hh); } for (let x = 0; x < ww; x += 24) { c.fillStyle = (x / 24) % 2 ? o.aw[0] : o.aw[1]; c.beginPath(); c.moveTo(x, hh - 36); c.lineTo(x + 24, hh - 36); c.lineTo(x + 12, hh); c.fill(); } MCK.grime(c, ww, hh, r, .8); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(20,20,30,.2)'; c.fillRect(r() * ww, 0, 3, hh * .8); } });
      const aw = M(new THREE.PlaneGeometry(w - .1, 1.1), dbl(Mt(rep(awT, Math.round(w / 1.2), 1), '#4a4a46', { mid: '#7a7a74' })), 0); aw.position.set(cx, SY - .48, 2.3); aw.rotation.x = .6; NC(aw);
      (S.awEdge = S.awEdge || []).push([x0 + .2, x1 - .2, SY - .95, 1.98]); };
    const breadT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3411), gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#f8e2b8'); gg.addColorStop(1, '#c8965a'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
      for (const y of [150, 290, 420]) { c.fillStyle = '#8a5a30'; c.fillRect(0, y, w, 12); for (let x = 30; x < w - 30; x += 70 + r() * 30) { const kind = Math.floor(r() * 4); c.fillStyle = ['#d8984a', '#c8803a', '#e8c070', '#f4dc9a'][kind]; c.beginPath(); if (kind === 0) c.ellipse(x, y - 22, 34, 22, 0, PI, 0); else if (kind === 1) { c.ellipse(x, y - 18, 40, 18, 0, PI, 0); } else c.arc(x, y - 20, 24, PI, 0); c.fill();
          c.strokeStyle = 'rgba(120,60,20,.6)'; c.lineWidth = 3; if (kind === 3) { for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(x - 18, y - 22 + q * 8); c.lineTo(x + 18, y - 22 + q * 8); c.stroke(); } } else { for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(x + q * 12 - 6, y - 34); c.lineTo(x + q * 12 + 6, y - 14); c.stroke(); } } } }
      for (let k = 0; k < 4; k++) { const x = 140 + k * 240; c.fillStyle = '#fff'; c.fillRect(x - 30, 470, 60, 28); MCK.label(c, (2.2 + k * .4).toFixed(2), x, 484, 16, { color: '#5a3a1a' }); } SK.noise(c, w, h, 8000, .05, r); });
    const flowerT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3412); c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${60 + r() * 40},${110 + r() * 50},${60 + r() * 30},.9)`; c.beginPath(); c.ellipse(r() * w, h * (.2 + r() * .8), 10 + r() * 30, 20 + r() * 40, r() * 3, 0, 7); c.fill(); }
      for (let i = 0; i < 140; i++) { c.fillStyle = ['#f4a0c0', '#ffffff', '#f4d040', '#e85a4a', '#c8a0f0', '#ff8a40'][i % 6]; c.beginPath(); c.arc(r() * w, h * (.15 + r() * .7), 6 + r() * 10, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(255,240,210,.18)'; c.fillRect(0, 0, w, h); });
    shopFront(-8.5, -1.9, { name: 'CRUMB & KETTLE', sub: 'BAKERY · SINCE THE OVEN WORKED', bg: '#5a2a1a', fg: '#f4dca0', trim: '#c8a060', riser: '#6a3a22', display: breadT, bays: 3, seed: 3413, aw: ['#f4ead8', '#b8402a'] });
    shopFront(-1.1, 5.2, { name: 'PETAL ROOM', sub: 'FLOWERS · PLANTS · APOLOGIES', bg: '#2a4a3a', fg: '#f4f0e6', trim: '#c8d8b0', riser: '#2e5a46', display: flowerT, bays: 3, seed: 3414, aw: ['#f4f0e6', '#3a7a5a'] });
    // door recess between the shops (true black inside), its glass door
    { B(.8, .6, 2.4, dark, [-1.5, SY + .3, 1.2], 0); const dg = plane(.7, 2.1, glassM, V3(-1.5, SY - .05, 1.05), V3(0, -1, 0)); dg.renderOrder = 7; NC(dg); B(.06, .06, 2.2, ironPlain, [-1.86, SY, 1.1], .003); B(.06, .06, 2.2, ironPlain, [-1.14, SY, 1.1], .003);
      NC(SK.sign(.16, .16, texCanvas(96, 96, (c, w, h) => { c.fillStyle = '#c8a050'; c.fillRect(0, 0, w, h); MCK.label(c, '12', w / 2, h / 2, 46, { color: '#3a2410', font: '"DejaVu Serif", serif' }); }), V3(-1.5, SY - .07, 2.45), V3(0, -1, 0))); }
    // florist stand of buckets (stepped) and the bakery A-board
    { for (let tier = 0; tier < 3; tier++) { B(3.2, .35, .05, slatM, [2.0, SY - .5 - tier * .35, .2 + (2 - tier) * .25], .003); for (const x of [.5, 3.5]) B(.05, .05, .2 + (2 - tier) * .25, ironPlain, [x, SY - .5 - tier * .35, (.2 + (2 - tier) * .25) / 2], .002);
        for (let k = 0; k < 6; k++) { const bx = .7 + k * .52, by = SY - .5 - tier * .35, bz = .22 + (2 - tier) * .25; const bk = M(new THREE.CylinderGeometry(.13, .1, .26, 14, 1, true).rotateX(PI / 2), C('#9aa2aa', '#3a4048', '#6a727a', .3), .003); bk.material = dbl(bk.material); bk.position.set(bx, by, bz + .13);
          const fc = ['#f4a0c0', '#ffffff', '#f4d040', '#e85a4a', '#c8a0f0', '#ff8a40'][(k + tier * 2) % 6];
          for (let q = 0; q < 9; q++) { const fl = M(new THREE.IcosahedronGeometry(.045, 0), C(fc, hex(fc).multiplyScalar(.4).getStyle(), hex(fc).multiplyScalar(.7).getStyle()), .002); const a = q * 2.4, rr = .03 + (q % 3) * .035; fl.position.set(bx + Math.cos(a) * rr, by + Math.sin(a) * rr, bz + .45 + (q % 4) * .05); NC(fl); }
          for (let q = 0; q < 5; q++) { const lf = M(MCK.leafGeo, dbl(C('#4a8a4a', '#183418', '#2e5e2e')), 0, false); lf.scale.setScalar(.12); lf.position.set(bx + (q - 2) * .03, by, bz + .32); lf.rotation.order = 'ZXY'; lf.rotation.set(PI / 2 - .3, 0, q * 1.3); NC(lf); } } }
      const pc = SK.sign(.3, .2, texCanvas(192, 128, (c, w, h) => { const r = rng(3415); c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, h); MCK.label(c, 'any bunch', w / 2, 40, 26, { color: '#2a4a3a', font: '"DejaVu Serif", serif' }); MCK.label(c, '5.00', w / 2, 88, 40, { color: '#c8302a' }); MCK.grime(c, w, h, r, .4); }), V3(.45, SY - 1.25, .38), V3(0, -1, 0)); NC(pc);
      const ab = texCanvas(256, 360, (c, w, h) => { const r = rng(3416); c.fillStyle = '#1e2422'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a30'; c.lineWidth = 16; c.strokeRect(0, 0, w, h); MCK.chalkText(c, 'MELON', 40, 50, 44, r, .95, 5); MCK.chalkText(c, 'BREAD', 40, 110, 44, r, .95, 5); MCK.chalkText(c, 'WARM NOW', 30, 200, 30, r, .9, 4, '255,220,150'); MCK.chalkLine(c, [[40, 270], [210, 270]], 5, r, .7); });
      const abm = Mt(ab, '#5a5a5a', { mid: '#8a8a8a' }); for (const s of [-1, 1]) { const p = M(new THREE.BoxGeometry(.55, .03, .8), abm, .004); p.position.set(-5.4, SY - 1.2 + s * .14, .41); p.rotation.x = s * .17; } }
    // downpipe, meter box
    { const dp = M(new THREE.CylinderGeometry(.05, .05, 6.4, 10).rotateX(PI / 2), C('#3a3e44', '#0c0e10', '#22262a', .3), .004); dp.position.set(5.05, SY - .12, 3.2); B(.4, .16, .5, C('#8a8a80', '#2a2a26', '#5a5a54'), [-8.0, SY - .1, 1.0], .004); }
    // upper floors (painted elevation) and the corner side wall, the far block across the side road, the sky
    { NC(plane(13.7, 6.8, Mt(MCK.facadeTex({ w: 13.7, h: 6.8, floors: 2, bays: 7, wall: '#b8a48a', seed: 3417, balcony: true, tiles: true }), '#5a5048', { mid: '#8a7a6a' }), V3(-1.65, SY + .12, 3.3 + 3.4), V3(0, -1, 0)));
      B(.2, 4.4, 10, Mt(rep(SK.T.concrete('#a8988a', 3418), 1, 3), '#4a4038', { mid: '#6a5e52' }), [5.3, SY + 2.2, 5], .006);
      MCK.card(22, 14, MCK.facadeTex({ w: 22, h: 14, floors: 4, bays: 7, wall: '#8a9098', seed: 3419, balcony: true, lit: .3, shop: { name: 'LAUNDRY 24  ·  CORNER BOOKS', bg: '#5a3a6a' } }), V3(13.5, 6, 7), V3(-1, 0, 0), .8);
      MCK.card(40, 18, MCK.facadeTex({ w: 40, h: 18, floors: 5, bays: 12, wall: '#9a8e84', seed: 3420, lit: .25, shop: { name: 'NOODLES · PHOTO · KEYS CUT · TEA', bg: '#2a4a6a' } }), V3(0, -10.5, 9), V3(0, 1, 0), .8);
      const skyT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3421); c.clearRect(0, 0, w, h); for (let x = 0; x < w;) { const bw = 30 + r() * 80, bh = h * (.3 + r() * .7); c.fillStyle = '#8a96a8'; c.fillRect(x, h - bh, bw, bh); x += bw + 2; } });
      S.sky = MCK.card(120, 30, skyT, V3(30, 20, 14), V3(-1, -.4, 0).normalize(), 1, true); }
    // ---------------------------------------------------------------- weather: drips off the awnings with rings below
    S.drips = []; for (const [a, b, y, z] of S.awEdge) for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 5), new THREE.MeshBasicMaterial({ color: hex('#dce6f0'), transparent: true, opacity: .8 })); m.scale.z = 3; NC(m); scene.add(m); S.drips.push([m, lerp(a, b, R()), y, z, R()]); }
    S.rings = MCK.ripples({ x0: -8.3, x1: 5.0, y0: SY - 1.0, y1: SY - .9, n: 14, size: .05, z: 0, opacity: .35, seed: 3422 });
    // ---------------------------------------------------------------- lights
    const key = new THREE.DirectionalLight(0xd4dce8, 1.4); key.position.set(-5, -7, 14); key.target.position.set(0, 1.5, 0); scene.add(key.target);
    key.castShadow = true; Object.assign(key.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 2, far: 40 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .02; key.shadow.radius = 4; scene.add(key);
    const rim = new THREE.DirectionalLight(0xe0eaff, .85); rim.position.set(3, 14, 6); scene.add(rim);
    const hemi = new THREE.HemisphereLight(0xa8b4c8, 0x2a2826, .45); scene.add(hemi);
    const shopL = [new THREE.PointLight(0xffc888, .6, 5, 1.6), new THREE.PointLight(0xfff0d8, .4, 5, 1.6)]; shopL[0].position.set(-5.2, SY - 1.0, 1.8); shopL[1].position.set(2.0, SY - 1.0, 1.8); shopL.forEach(l => scene.add(l));
    S.L = { key, rim, hemi, shopL };
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { root: api.root, group: api.root, lamp: S.lamp, lights: S.L };
  // the wobble: each hit adds a damped spring (f 2.1 Hz, zeta .07, amp .055 rad) about the base, tilting away from the hit; plus a 23 Hz ring shiver
  T.hit = (t0, dir = V3(1, 0, 0)) => { S.hit.push([t0, dir.clone().setZ(0).normalize()]); };
  const spring = (a, f, z, A) => a < 0 ? 0 : A * Math.exp(-z * 2 * PI * f * a) * Math.sin(2 * PI * f * Math.sqrt(1 - z * z) * a);
  T.ring = t => S.hit.reduce((m, [t0]) => { const a = t - t0; return a < 0 ? m : Math.max(m, Math.exp(-a * 1.1)); }, 0);
  T.mood = m => { S.mood = m; const d = m === 'dusk', L = S.L;
    L.key.intensity = d ? .2 : 1.4; L.key.color.set(d ? '#7a8ac0' : '#d4dce8'); L.rim.intensity = d ? .5 : .85; L.rim.color.set(d ? '#8aa0e0' : '#e0eaff'); L.hemi.intensity = d ? .13 : .45; L.hemi.color.set(d ? '#3a4a80' : '#a8b4c8');
    S.lampL.intensity = d ? 9 : 0; S.bulb.material.color.set(d ? '#fff0c0' : '#7a766c').multiplyScalar(d ? 1.6 : 1); d ? S.bulb.layers.enable(2) : S.bulb.layers.disable(2);
    S.lgM.color.set(d ? '#ffd890' : '#b8c8d0'); S.lgM.opacity = d ? .55 : .22; S.lgP.forEach(p => d ? p.layers.enable(2) : p.layers.disable(2));
    L.shopL[0].intensity = d ? 1.6 : .6; L.shopL[1].intensity = d ? 1.1 : .4; S.disp.forEach(p => p.material.color.setScalar(d ? 1.05 : .85)); S.sky.material.color.set(d ? '#2a3a6a' : '#b8c2d0'); T.env(); };
  T.anchors = { lampBase: V3(LX, LY, 0), lampContact: V3(LX - .1, LY, 1.6), walkLine: [V3(-4.5, .72, 0), V3(LX - .32, .72, 0)], walkOn: V3(LX + 2.5, .4, 0), girlMark: V3(-1.4, 1.75, 0), girlFacing: V3(1, -.3, 0).normalize(),
    bench: V3(-3.6, 3.0, .46), lantern: V3(LX, LY, 4.4), corner: V3(5.9, .5, 0), florist: V3(2.0, 3.6, 0), bakery: V3(-5.2, 3.6, 0) };
  T.cams = {
    s019: [V3(-.5, -5.3, 1.45), V3(.45, 1.3, 2.45), 24, 6.0],      // medium across the kerb: the girl left, the post right of centre, the shops behind
    s016: [V3(-.9, -6.2, 1.6), V3(.5, 1.4, 1.8), 26, 7.0],      // the split-screen panel (a little wider)
    head: [V3(.6, -1.2, 3.2), V3(LX, LY, 4.2), 32, 3.0],         // the lantern ringing (looking up past the column)
    wide: [V3(-6.5, -4.2, 2.1), V3(3.0, 2.2, 1.5), 22, 8.0] };  // geography: the corner, both shops, the side road
  T.env = () => { const d = S.mood === 'dusk'; scene.background = hex(d ? '#1e2a4a' : '#9aa6b6'); scene.fog = new THREE.FogExp2(hex(d ? '#1a2440' : '#8e9aac'), .016); };
  T.live = t => {
    // wobble: sum of springs; the column tilts about the base away from the hit, the lantern lags (second spring, 1.6 Hz) and shivers
    let ax = 0, ay = 0, la = 0, shv = 0; for (const [t0, d] of S.hit) { const a = t - t0, s1 = spring(a, 2.1, .07, .055), s2 = spring(a - .04, 1.6, .09, .09), sv = a >= 0 ? .004 * Math.exp(-a * 3) * Math.sin(2 * PI * 23 * a) : 0;
      ax += -d.y * s1; ay += d.x * s1; la += s2; shv += sv; }
    S.wob.rotation.set(ax + shv, ay + shv * .7, 0); const d0 = S.hit.length ? S.hit[S.hit.length - 1][1] : V3(1, 0, 0); S.lan.rotation.set(-d0.y * la * .5, d0.x * la * .5, 0);
    if (S.mood === 'dusk') { const f = .94 + .04 * Math.sin(t * 13) + .02 * Math.sin(t * 31); S.lampL.intensity = 9 * f; }
    S.crown.rotation.z = .01 * Math.sin(t * .7); S.crown.position.x = -5.0 + .03 * Math.sin(t * .9);
    S.drift.forEach(([m, a, b, c0], i) => { const life = 5 + a * 3, q = ((t / life + b) % 1 + 1) % 1, cyc = Math.floor(t / life + b), rr = rng(9000 + i * 31 + cyc); const x0 = -2.6 + rr() * 2.4, y0 = .2 + rr() * 2.2;
      const z = Math.max(.008, 3.0 * (1 - q * 1.6)), dx = q * 3.2, x = x0 + dx + .2 * Math.sin(q * 20 + c0 * 7); m.position.set(x, y0 + .3 * Math.sin(q * 9 + a * 5), z); m.rotation.set(z > .01 ? q * 17 + a : PI / 2, z > .01 ? q * 11 : 0, q * 6 + b * 7); m.rotation.order = 'ZXY'; m.visible = x < 6; });
    S.drips.forEach(([m, x, y, z, ph]) => { const q = ((t * .8 + ph) % 1), zz = z - 4.9 * (q * .7) ** 2; m.position.set(x, y, zz); m.visible = zz > 0; });
    S.rings.update(t);
    const ph = (t % 10) / 10; S.ped[0].material.color.set(ph < .6 ? '#ff4a3a' : '#2a1010'); S.ped[1].material.color.set(ph >= .6 ? '#4aff8a' : '#0a2a14'); };
  T.update = T.live;
  T.mood('overcast'); T.live(0);
  return T;
}
