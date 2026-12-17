// sets/bus_stop.js: bus_stop, the city bus shelter of the c03 escape gags (film/monk_crush/shots/BIBLE.md §1 city light, §4; c03_s016-s024).
// Include sets/tartarus/kit.js and sets/monk_city_kit.js first. Everything is invented: route lines 7, 12 and N3, stop names, the ad, the posters.
//
// Clutter list (written first, from real city bus shelters on a grey rainy afternoon):
//   shelter: galvanised steel posts with scuffed paint and bolted feet, a sloped roof with a gutter lip that drips, three back glass panes
//     (the middle one is the MIRROR pane of c03_s023: glassPane), a frosted dot band on the glass, a scratched sticker or two, an end glass panel,
//     a lit ad box at the right end (invented "Mochi Festival" ad, a flickering tube), the route map panel with three coloured invented lines,
//     a perforated steel bench with armrests, chewing-gum spots and a forgotten paper cup.
//   kerb side: a bus-stop flag on a pole (the round sign, route badges 7 / 12 / N3), a timetable case under it, a litter bin with a rain hood,
//     a bollard, painted kerb stones with a yellow "BUS" box on the road, a drain grate, wet leaves, puddles.
//   the TALLY WALL (right of the shelter): a dark slate-painted concrete wall with a low plinth, torn poster layers, tape, a drain pipe, an
//     electrical box, old erased chalk ghosts and the CHALK TALLY (tally(n): n marks in bundles of five under "ESCAPES", the number "47" and its
//     underline on request; "TALKS" with a lonely "0" low on the wall where the pigeon pecks).
//   behind: a planted strip with a clipped hedge, a chain-link fence, a block of flats (painted elevation) and taller buildings, poles with
//     overhead wires, a far traffic light; across the road (seen in reflections and the reverse): shop fronts.
//   light: grey-blue overcast top light as the key (soft shadows), a cool back light that rims the cast from behind, one warm sodium lamp at the
//     kerb just switched on, the cool ad box glow; true blacks under the bench and inside the hedge.
//   live (deterministic in t): rain streaks (none under the roof), splash rings on the pavement and puddles, drips off the roof gutter, the ad box
//     flicker, wires swaying, passing cars with spray, the far traffic light cycling.
//   depth layers (s016 wide, looking +Y): 1 the road and kerb with puddles, 2 the shelter, bench and the tally wall, 3 the hedge and fence,
//     4 the block of flats, 5 the towers and wires, 6 the sky.
//
// Plan (Z up, metres): pavement top z 0 for y 0..4.4 (kerb edge at y 0, road z -.15 for y < 0). Shelter x -2.4..1.4, back glass at y 4.0,
//   roof z 2.45. Tally wall face at y 4.2 for x 1.7..6.6 (plinth to y 4.0, top z .3). Tally: bundles from (2.1, z 1.65) in two rows; "47" at
//   x 3.55; "TALKS 0" at x 4.1..4.8, z .4..1.0. Glass mirror pane: centre (-.45, 3.99, 1.4), normal -Y, 1.2 x 1.9 m.
// API: const BS = buildBusStop(); BS.root; BS.update(t) (= BS.live); BS.env(); BS.tally(n, { number: bool, underline: 0..1, talks: bool })
//   (n may be fractional: the last mark draws partly; repaints only when the arguments change); BS.tallyStroke(i) -> [p0, p1] world ends of
//   mark i (0-based) for the chalk hand; BS.glassPane { centre, normal, width, height, mirror (the Reflector mesh), plane, reflect(p) };
//   BS.mirror(on) (the middle pane reflects, default on); BS.anchors; BS.cams ([pos, target, lens, focus]).
function buildBusStop() {
  const PI = Math.PI, R = rng(3201), C = SK.col, Mt = SK.mat, { rep, B } = SK;
  const S = { tallyKey: '' };
  const WX0 = 1.7, WX1 = 6.6, WY = 4.2, ROOF = 2.45;
  const api = SK.build('bus_stop', root => {
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    // ---------------------------------------------------------------- painted textures
    const paverT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3202), n = 4, s = w / n; c.fillStyle = '#2a2c30'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (r() - .5) * 16; c.fillStyle = `rgb(${92 + v},${96 + v},${104 + v})`; c.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        const gg = c.createRadialGradient(i * s + s / 2, j * s + s / 2, s * .1, i * s + s / 2, j * s + s / 2, s * .7); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(10,14,20,.35)'); c.fillStyle = gg; c.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);   // wet darker edges
        if (r() < .3) { c.strokeStyle = 'rgba(20,22,26,.7)'; c.lineWidth = 2; c.beginPath(); let x = i * s + r() * s, y = j * s + r() * s; c.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); } }
      SK.noise(c, w, h, 40000, .12, r); for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(${r() < .5 ? '30,30,34' : '170,170,170'},.35)`; c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 5, 0, 7); c.fill(); } });   // gum spots
    const asphaltT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(3203); c.fillStyle = '#34363c'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 70000, .16, r);
      for (let k = 0; k < 10; k++) { c.strokeStyle = 'rgba(12,12,14,.6)'; c.lineWidth = 3; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 12; i++) { x += (r() - .5) * 50; y += (r() - .5) * 50; c.lineTo(x, y); } c.stroke(); }
      for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(20,20,24,.5)'; c.fillRect(r() * w, r() * h, 120 + r() * 200, 80 + r() * 120); } });   // patch repairs
    const kerbT = texCanvas(512, 128, (c, w, h) => { const r = rng(3204); c.fillStyle = '#9a9a96'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { c.fillStyle = 'rgba(20,20,20,.6)'; c.fillRect(x, 0, 3, h); } SK.noise(c, w, h, 9000, .14, r); MCK.grime(c, w, h, r, 1.2, '30,30,34'); });
    const wallT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3205); c.fillStyle = '#3a4048'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 50000, .1, r);   // slate-painted concrete, 4.9 x 2.6 m
      for (let x = 0; x < w; x += 210) { c.fillStyle = 'rgba(10,12,16,.55)'; c.fillRect(x, 0, 3, h); }   // form-work joints
      for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(90,100,110,${.15 + r() * .15})`; c.fillRect(r() * w, r() * h * .8, 30 + r() * 120, 15 + r() * 40); }   // paint patches over old graffiti
      // torn poster layers (left end, high) and tape scraps
      for (let k = 0; k < 4; k++) { const x = 800 + k * 40 + r() * 20, y = 20 + r() * 30, pw = 90 + r() * 40, ph = 150; c.fillStyle = ['#d8d0bc', '#c8b0a0', '#a8c0c8', '#e0d8a0'][k]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + pw, y + r() * 10); for (let q = 0; q < 8; q++) c.lineTo(x + pw - q * pw / 8 + (r() - .5) * 20, y + ph * (.5 + r() * .5)); c.closePath(); c.fill(); c.fillStyle = 'rgba(60,50,40,.35)'; for (let q = 0; q < 5; q++) c.fillRect(x + 10, y + 20 + q * 22, pw * (.4 + r() * .4), 6); }
      for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(200,190,150,.55)'; c.save(); c.translate(r() * w * .4, r() * h * .5); c.rotate(r() - .5); c.fillRect(0, 0, 40, 12); c.restore(); }
      MCK.grime(c, w, h, r, 1.6, '12,14,18');
      // rain streaks down from the top edge and a wet dark band at the foot
      for (let i = 0; i < 60; i++) { const x = r() * w, gg = c.createLinearGradient(0, 0, 0, h * (.3 + r() * .5)); gg.addColorStop(0, 'rgba(8,10,14,.35)'); gg.addColorStop(1, 'rgba(8,10,14,0)'); c.fillStyle = gg; c.fillRect(x, 0, 2 + r() * 5, h); }
      const gb = c.createLinearGradient(0, h * .82, 0, h); gb.addColorStop(0, 'rgba(10,12,16,0)'); gb.addColorStop(1, 'rgba(10,12,16,.55)'); c.fillStyle = gb; c.fillRect(0, 0, w, h); });
    const steelT = SK.T.metal('#8a949c', 3206);
    const stickerT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#f4d040'; c.fillRect(0, 0, w, h); MCK.label(c, 'LOST UMBRELLA? ASK THE PIGEON', w / 2, h / 2, 14, { color: '#222', max: w - 8 }); });
    // ---------------------------------------------------------------- materials
    const steel = Mt(steelT, '#3a424c', { mid: '#5a646e', rim: .35 }), dark = C('#1e2228', '#07080a', '#111418'), wallM = Mt(wallT, '#4a525c', { mid: '#5c6570' });
    const glassM = new THREE.MeshBasicMaterial({ color: hex('#9aaabb'), transparent: true, opacity: .2, depthWrite: false }), hedgeM = C('#3a5a3a', '#0c160c', '#1e321e'), hedgeM2 = C('#4a6a40', '#101c0e', '#26401e');
    // ---------------------------------------------------------------- ground: wet pavement (mirror) + kerb + wet road
    MCK.wetGround({ x0: -9, x1: 9, y0: 0, y1: 8, z: 0, tex: paverT, tile: 1.6, shade: '#3a3e48', mid: '#565c68', opacity: .78, mirrorColor: 0x9aa4b2, res: 1024,
      mask: (c, w, h, X, Y, ppm) => { const r = rng(3207); for (const [x, y, rx, ry] of [[-1.2, 1.2, .9, .35], [2.6, .7, .7, .3], [.9, 2.3, .45, .2], [4.8, 1.6, 1.0, .4], [-3.8, .8, .6, .25], [3.4, 3.5, .5, .2]]) MCK.puddle(c, X(x), Y(y), rx * ppm, ry * ppm, r, .95);
        for (let i = 0; i < 40; i++) MCK.puddle(c, r() * w, r() * h, 4 + r() * 18, 3 + r() * 8, r, .35); } });
    { const kb = B(18, .22, .16, Mt(rep(kerbT, 9, 1), '#3a3a3c', { mid: '#5a5a5c' }), [0, .11, -.08], .006); kb.userData.noCollide = true;
      const road = plane(30, 9, Mt(rep(asphaltT, 6, 2), '#16181c', { mid: '#24262c' }), V3(0, -4.5, -.15), V3(0, 0, 1), V3(0, 1, 0)); NC(road); road.receiveShadow = true;
      // wet sheen streaks on the road (painted, additive), lane lines, the yellow BUS box
      const sheenT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3208); c.clearRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, gg = c.createRadialGradient(x, y, 1, x, y, 30 + r() * 80); gg.addColorStop(0, 'rgba(150,170,200,.35)'); gg.addColorStop(1, 'rgba(150,170,200,0)'); c.save(); c.translate(x, y); c.scale(3, .4); c.translate(-x, -y); c.fillStyle = gg; c.fillRect(0, 0, w, h); c.restore(); } });
      const sh = plane(30, 9, new THREE.MeshBasicMaterial({ map: sheenT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .6 }), V3(0, -4.5, -.148), V3(0, 0, 1), V3(0, 1, 0)); NC(sh);
      for (let x = -14; x < 14; x += 4) NC(plane(2.2, .12, C('#d8d6cc', '#6a6a64'), V3(x, -4.3, -.147), V3(0, 0, 1), V3(0, 1, 0)));
      const busT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3209); c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(230,190,40,.9)'; c.lineWidth = 14; c.strokeRect(10, 10, w - 20, h - 20); for (let x = 30; x < w; x += 60) { c.beginPath(); c.moveTo(x, 20); c.lineTo(x + 50, h - 20); c.stroke(); }
        c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 2 + r() * 4); } c.globalCompositeOperation = 'source-over'; MCK.label(c, 'BUS', w / 2, h / 2, 140, { color: 'rgba(240,200,50,.92)', track: 30 }); });
      NC(plane(7, 1.7, new THREE.MeshBasicMaterial({ map: busT, transparent: true, depthWrite: false, color: hex('#a8a090') }), V3(-.6, -1.0, -.146), V3(0, 0, 1), V3(0, 1, 0)));
      // drain grate in the gutter
      { const gr = B(.8, .4, .02, dark, [3.6, -.25, -.145], .003); void gr; for (let k = 0; k < 9; k++) NC(B(.03, .36, .025, steel, [3.25 + k * .088, -.25, -.135], .001)); } }
    // ---------------------------------------------------------------- the shelter
    const SX0 = -2.4, SX1 = 1.4, SY = 4.0, SYF = 2.75;
    { for (const x of [SX0, -1.05, .2, SX1]) { B(.09, .09, ROOF, steel, [x, SY, ROOF / 2], .006); B(.22, .22, .02, steel, [x, SY, .01], .003); for (const d of [[-.07, -.07], [.07, -.07], [-.07, .07], [.07, .07]]) NC(B(.025, .025, .025, dark, [x + d[0], SY + d[1], .03], .001)); }
      for (const x of [SX0, SX1]) { const fp = B(.09, .09, ROOF - .1, steel, [x, SYF + .15, (ROOF - .1) / 2], .006); fp.rotation.x = .0; }
      // roof: a slab sloping to the back, a front fascia with the stop name, a gutter lip
      const rf = B(SX1 - SX0 + .5, SY - SYF + .7, .06, C('#c8d0d8', '#5a626c', '#8a929c'), [(SX0 + SX1) / 2, (SY + SYF) / 2, ROOF + .08], .006); rf.rotation.x = -.06;
      const fasT = texCanvas(1024, 96, (c, w, h) => { const r = rng(3210); c.fillStyle = '#26303a'; c.fillRect(0, 0, w, h); MCK.label(c, 'WILLOW LANE  ·  stop 214', w * .35, h / 2, 46, { color: '#e8ecf0', track: 4 }); for (const [x, col, t2] of [[w * .72, '#d8403a', '7'], [w * .8, '#3a8ad8', '12'], [w * .88, '#2a2a6a', 'N3']]) { c.fillStyle = col; c.fillRect(x, 16, 64, 64); MCK.label(c, t2, x + 32, 50, 34, { color: '#fff' }); } MCK.grime(c, w, h, r, .8); });
      const fas = B(SX1 - SX0 + .5, .06, .22, Mt(fasT, '#5a5a5a', { mid: '#9a9a9a' }), [(SX0 + SX1) / 2, SYF - .3, ROOF + .02], .006); void fas;
      NC(B(SX1 - SX0 + .5, .12, .06, steel, [(SX0 + SX1) / 2, SYF - .34, ROOF - .1], .004));   // gutter
      S.dripX = Array.from({ length: 12 }, () => SX0 - .2 + R() * (SX1 - SX0 + .4)); S.dripY = SYF - .36; S.dripZ = ROOF - .13;
      // back glass panes (left and right plain, the middle one the mirror) with a frosted dot band; an end glass on the left
      const dotT = texCanvas(512, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(240,245,250,.7)'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { c.beginPath(); c.arc(x + ((y / 16) % 2) * 8, y, 4, 0, 7); c.fill(); } });
      const pane = (x0, x1, y, mirror) => { const cx = (x0 + x1) / 2, w = x1 - x0 - .08;
        if (!mirror) { const gp = plane(w, 1.9, glassM, V3(cx, y, 1.4), V3(0, -1, 0)); gp.renderOrder = 7; NC(gp); }
        const db = plane(w, .12, new THREE.MeshBasicMaterial({ map: dotT, transparent: true, depthWrite: false, color: hex('#c8d0d8') }), V3(cx, y - .012, 1.08), V3(0, -1, 0)); db.renderOrder = 8; NC(db);
        B(w + .02, .05, .04, steel, [cx, y, .43], .003); B(w + .02, .05, .04, steel, [cx, y, 2.37], .003); };
      pane(SX0, -1.05, SY, false); pane(-1.05, .2, SY, true); pane(.2, SX1, SY, false);
      // the MIRROR pane: a Reflector (dark glass that shows the street behind the camera and whoever stands in front of it)
      const mir = new Reflector(new THREE.PlaneGeometry(1.17, 1.9), { textureWidth: 768, textureHeight: 1248, color: 0x6c7684, clipBias: .003 });
      mir.position.set(-.425, SY + .01, 1.4); mir.rotation.x = PI / 2; mir.userData.mirror = true; mir.userData.noCollide = true; scene.add(mir); S.mir = mir;
      const backing = plane(1.17, 1.9, flatM('#0c1016'), V3(-.425, SY + .03, 1.4), V3(0, -1, 0)); NC(backing); S.mirBacking = backing;
      const plainMid = plane(1.17, 1.9, glassM, V3(-.425, SY - .005, 1.4), V3(0, -1, 0)); plainMid.renderOrder = 7; NC(plainMid); plainMid.visible = false; S.plainMid = plainMid;
      { const egp = plane(1.1, 1.9, glassM, V3(SX0, (SY + SYF + .15) / 2, 1.4), V3(1, 0, 0)); egp.renderOrder = 7; NC(egp); B(.05, 1.1, .04, steel, [SX0, (SY + SYF + .15) / 2, .43], .003); B(.05, 1.1, .04, steel, [SX0, (SY + SYF + .15) / 2, 2.37], .003);
        const st = SK.sign(.42, .1, stickerT, V3(SX0 + .012, 3.1, 1.05), V3(1, 0, 0)); NC(st); }
      // lit ad box at the right end (two-sided), with a flickering tube; the invented ad
      const adT = texCanvas(512, 860, (c, w, h) => { const r = rng(3211), gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#ffe0e8'); gg.addColorStop(1, '#ffb0c4'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(r() * w, r() * h, 4 + r() * 12, 0, 7); c.fill(); }
        for (let k = 0; k < 3; k++) { const cx = w / 2 + (k - 1) * 130, cy = 420; c.fillStyle = ['#f6f2ea', '#a8e0b0', '#f4b8c8'][k]; c.beginPath(); c.ellipse(cx, cy, 70, 58, 0, 0, 7); c.fill(); c.fillStyle = '#2a2a2a'; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(cx + s2 * 20, cy - 6, 6, 0, 7); c.fill(); } c.strokeStyle = '#2a2a2a'; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy + 8, 12, .2, PI - .2); c.stroke(); }
        MCK.label(c, 'MOCHI', w / 2, 150, 110, { color: '#c8304a', font: '"DejaVu Serif", serif' }); MCK.label(c, 'FESTIVAL', w / 2, 250, 72, { color: '#c8304a', font: '"DejaVu Serif", serif', track: 6 });
        MCK.label(c, 'riverside park · this weekend', w / 2, 600, 30, { color: '#6a2a3a', weight: 'normal' }); MCK.label(c, 'squish responsibly', w / 2, 760, 26, { color: '#6a2a3a', weight: 'normal' }); });
      const adx = SX1 + .02, ady = (SY + SYF + .15) / 2;
      B(.16, 1.2, 1.95, steel, [adx, ady, 1.38], .006);
      for (const s of [-1, 1]) { const ad = SK.sign(1.02, 1.72, adT, V3(adx + s * .085, ady, 1.38), V3(s, 0, 0), true); NC(ad); ad.material.color.setScalar(.6); (S.ads = S.ads || []).push(ad); }
      const adL = new THREE.PointLight(0xf0f4ff, .8, 3.2, 1.8); adL.position.set(adx - .4, ady, 1.5); scene.add(adL); S.adL = adL;
      // route map panel inside the left end (opaque), three invented lines and stops
      const mapT = texCanvas(512, 720, (c, w, h) => { const r = rng(3212); c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#26303a'; c.fillRect(0, 0, w, 70); MCK.label(c, 'ROUTES FROM HERE', w / 2, 36, 30, { color: '#fff' });
        c.strokeStyle = 'rgba(160,170,180,.5)'; c.lineWidth = 1; for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 70); c.lineTo(x, h - 120); c.stroke(); } for (let y = 70; y < h - 120; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
        c.fillStyle = '#a8d0e8'; c.beginPath(); c.moveTo(0, 420); c.bezierCurveTo(150, 380, 300, 470, w, 430); c.lineTo(w, 470); c.bezierCurveTo(300, 510, 150, 420, 0, 460); c.fill();   // river
        const L = [['#d8403a', [[40, 120], [160, 200], [250, 300], [300, 520], [460, 560]]], ['#3a8ad8', [[60, 560], [200, 480], [250, 300], [380, 220], [470, 110]]], ['#2a2a6a', [[20, 300], [250, 300], [480, 340]]]];
        for (const [col, pts] of L) { c.strokeStyle = col; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); for (const [x, y] of pts) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 3; c.stroke(); } }
        c.fillStyle = '#e8403a'; c.beginPath(); c.arc(250, 300, 16, 0, 7); c.fill(); MCK.label(c, 'YOU ARE HERE', 250, 272, 18, { color: '#c8302a' });
        const names = ['Hill Gate', 'Kettle St', 'Old Mill', 'Lantern Sq', 'Fern Row', 'Tide Pier', 'Moss Park']; names.forEach((n2, i) => MCK.label(c, n2, 70 + (i % 3) * 160, 150 + Math.floor(i / 3) * 190 + (i % 2) * 20, 16, { color: '#333', weight: 'normal' }));
        c.fillStyle = '#26303a'; c.fillRect(0, h - 120, w, 120); for (const [k, col, t2] of [[0, '#d8403a', '7  every 12 min'], [1, '#3a8ad8', '12 every 20 min'], [2, '#2a2a6a', 'N3 night only']]) { c.fillStyle = col; c.fillRect(24, h - 108 + k * 36, 40, 26); MCK.label(c, t2, 80, h - 95 + k * 36, 22, { color: '#fff', align: 'left', weight: 'normal' }); }
        MCK.grime(c, w, h, r, .6); MCK.scratches(c, w, h, r, 40, 'rgba(255,255,255,.4)'); });
      NC(SK.sign(.62, .88, mapT, V3(SX0 + .045, 3.25, 1.45), V3(1, 0, 0))); B(.04, .7, .96, steel, [SX0 + .02, 3.25, 1.45], .004);
      // perforated bench with armrests, gum, a paper cup left on it
      const perfT = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#5a646e'; c.fillRect(0, 0, w, h); c.fillStyle = '#0e1014'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill(); } SK.noise(c, w, h, 3000, .1, rng(3213)); });
      const perfM = Mt(rep(perfT, 3, 1), '#2a3038', { mid: '#40484f', rim: .3 });
      B(2.6, .42, .03, perfM, [-.4, 3.62, .45], .004); const bb = B(2.6, .03, .3, perfM, [-.4, 3.86, .72], .004); bb.rotation.x = .12;
      for (const x of [-1.6, -.4, .8]) { B(.05, .42, .04, steel, [x, 3.62, .58], .003); B(.05, .05, .45, steel, [x, 3.78, .225], .003); B(.05, .05, .45, steel, [x, 3.48, .225], .003); }
      const cup = M(new THREE.CylinderGeometry(.04, .03, .11, 14).rotateX(PI / 2), C('#f4f0e6', '#8a867c'), .002); cup.position.set(.3, 3.6, .52); const cl = M(new THREE.CylinderGeometry(.042, .042, .012, 14).rotateX(PI / 2), C('#5a3a2a', '#1a0e08'), .001); cl.position.set(.3, 3.6, .58); }
    // ---------------------------------------------------------------- kerb side: bus stop flag + timetable, bin, bollard
    { const fx = -3.1, fy = .55; const pole = M(new THREE.CylinderGeometry(.04, .045, 2.9, 12).rotateX(PI / 2), steel, .005); pole.position.set(fx, fy, 1.45);
      const flagT = texCanvas(256, 256, (c, w, h) => { const r = rng(3214); c.fillStyle = '#f4f4f0'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.strokeStyle = '#d8403a'; c.lineWidth = 22; c.beginPath(); c.arc(128, 128, 110, 0, 7); c.stroke();
        c.fillStyle = '#26303a'; c.fillRect(30, 100, 196, 56); MCK.label(c, 'BUS STOP', 128, 128, 34, { color: '#fff' }); MCK.grime(c, w, h, r, .5); });
      for (const s of [-1, 1]) { const fl = SK.sign(.5, .5, flagT, V3(fx, fy + s * .025, 2.7), V3(0, s, 0)); NC(fl); } B(.06, .03, .5, steel, [fx, fy, 2.7], .003);
      const badges = texCanvas(256, 96, (c, w, h) => { for (const [x, col, t2] of [[0, '#d8403a', '7'], [86, '#3a8ad8', '12'], [172, '#2a2a6a', 'N3']]) { c.fillStyle = col; c.fillRect(x + 2, 4, 80, 88); MCK.label(c, t2, x + 42, 50, 46, { color: '#fff' }); } });
      for (const s of [-1, 1]) NC(SK.sign(.42, .16, badges, V3(fx, fy + s * .03, 2.32), V3(0, s, 0)));
      const ttT = texCanvas(256, 384, (c, w, h) => { const r = rng(3215); c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#26303a'; c.fillRect(0, 0, w, 44); MCK.label(c, 'TIMETABLE  7', w / 2, 23, 22, { color: '#fff' });
        c.font = '15px "DejaVu Sans Mono", monospace'; c.fillStyle = '#222'; for (let hh = 6; hh < 23; hh++) { const y = 62 + (hh - 6) * 18; c.fillText(String(hh).padStart(2, '0'), 12, y); for (let k = 0; k < 5; k++) c.fillText(String((k * 12 + (hh % 3) * 4) % 60).padStart(2, '0'), 60 + k * 36, y); }
        MCK.grime(c, w, h, r, .8); c.fillStyle = 'rgba(150,170,190,.35)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(r() * w, r() * h, 2 + r() * 4, 0, 7); c.fill(); } });   // rain drops on the cover
      NC(SK.sign(.32, .48, ttT, V3(fx, fy - .07, 1.45), V3(0, -1, 0))); B(.38, .1, .56, steel, [fx, fy - .01, 1.45], .004);
      // bin with a rain hood
      const bx = 1.95, by = 3.65; const bin = M(new THREE.CylinderGeometry(.24, .22, .78, 20).rotateX(PI / 2), C('#2e4a3a', '#0c1610', '#1a2c22', .3), .006); bin.position.set(bx, by, .39);
      const hood = M(new THREE.SphereGeometry(.26, 20, 10, 0, 2 * PI, 0, PI / 2).rotateX(PI / 2), C('#2e4a3a', '#0c1610', '#1a2c22', .3), .006); hood.position.set(bx, by, .8); hood.scale.z = .5;
      const slot = M(new THREE.BoxGeometry(.2, .02, .09), dark, .002); slot.position.set(bx, by - .235, .82); NC(slot);
      for (const z of [.15, .65]) { const band = M(new THREE.TorusGeometry(.235, .012, 6, 24), steel, .002); band.position.set(bx, by, z); }
      const binLb = SK.sign(.14, .1, texCanvas(96, 64, (c, w, h) => { c.fillStyle = '#e8e4d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2e4a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(30, 18); c.lineTo(66, 18); c.lineTo(60, 50); c.lineTo(36, 50); c.closePath(); c.stroke(); }), V3(bx, by - .243, .55), V3(0, -1, 0)); NC(binLb);
      const bol = M(new THREE.CylinderGeometry(.07, .08, .9, 12).rotateX(PI / 2), dark, .004); bol.position.set(-4.6, .45, .45); const bc = M(new THREE.CylinderGeometry(.075, .075, .06, 12).rotateX(PI / 2), C('#d8b040', '#5a4010'), .002); bc.position.set(-4.6, .45, .78); }
    // ---------------------------------------------------------------- the TALLY WALL with its plinth, pipe and box
    { const ww = WX1 - WX0, wcx = (WX0 + WX1) / 2;
      B(ww, .3, 2.6, wallM, [wcx, WY + .15, 1.3], .008); B(ww + .1, .5, .3, Mt(rep(SK.T.concrete('#6a6c70', 3216), 3, 1), '#2a2c30', { mid: '#44464a' }), [wcx, WY - .05, .15], .006);   // wall + plinth (ledge top z .3, front at y 3.8)
      NC(B(ww + .1, .32, .08, C('#4a4e54', '#14161a', '#2a2e34'), [wcx, WY + .15, 2.64], .005));   // coping
      const pipe = M(new THREE.CylinderGeometry(.05, .05, 2.6, 12).rotateX(PI / 2), C('#3a3e44', '#0c0e10', '#22262a', .3), .004); pipe.position.set(6.25, WY - .06, 1.3);
      for (const z of [.6, 1.4, 2.2]) B(.14, .05, .04, steel, [6.25, WY - .02, z], .002);
      const shoe = M(new THREE.CylinderGeometry(.06, .06, .2, 10).rotateZ(PI / 2), C('#3a3e44', '#0c0e10'), .003); shoe.position.set(6.25, WY - .14, .38);
      B(.5, .22, .7, C('#7a8070', '#22261e', '#4a5044', .2), [5.65, WY - .1, 1.65], .005); NC(SK.sign(.16, .12, texCanvas(64, 48, (c, w, h) => { c.fillStyle = '#f4d040'; c.fillRect(0, 0, w, h); c.fillStyle = '#222'; c.beginPath(); c.moveTo(34, 6); c.lineTo(22, 26); c.lineTo(32, 26); c.lineTo(26, 44); c.lineTo(44, 20); c.lineTo(34, 20); c.lineTo(40, 6); c.fill(); }), V3(5.65, WY - .215, 1.8), V3(0, -1, 0))); }
    // the chalk layer (repainted by tally()): 640 px/m over x 1.9..5.1, z .3..1.9
    const TC = document.createElement('canvas'); TC.width = 2048; TC.height = 1024; const TG = TC.getContext('2d'); const TT = new THREE.CanvasTexture(TC); TT.colorSpace = THREE.SRGBColorSpace; TT.anisotropy = 8;
    const chalkM = Mt(TT, '#b8b4ac', { mid: '#d4d0c8' }); chalkM.transparent = true; chalkM.depthWrite = false;
    const chalk = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), chalkM); chalk.position.set(3.5, WY - .004, 1.1); chalk.rotation.x = PI / 2; chalk.rotation.y = 0; chalk.renderOrder = 2; NC(chalk); chalk.receiveShadow = true; scene.add(chalk);
    S.TC = { TG, TT, X0: 1.9, Z1: 1.9, ppm: 640 };
    // ---------------------------------------------------------------- behind: hedge, fence, flats, towers, wires, traffic light
    { for (let k = 0; k < 26; k++) { const x = -8.5 + k * .66 + (R() - .5) * .2; if (x > WX0 - .2 && x < WX1 + .1) continue; const hb = M(new THREE.IcosahedronGeometry(.55, 1), k % 3 ? hedgeM : hedgeM2, .006); hb.position.set(x, 4.85 + (R() - .5) * .15, .55 + R() * .2); hb.scale.set(1, .8, 1.1 + R() * .2); NC(hb); }
      const fenceT = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(150,160,170,.9)'; c.lineWidth = 2; for (let x = -h; x < w; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + h, h); c.stroke(); c.beginPath(); c.moveTo(x + h, 0); c.lineTo(x, h); c.stroke(); } });
      const fen = plane(18, 1.9, new THREE.MeshBasicMaterial({ map: rep(fenceT, 9, 1), transparent: true, depthWrite: false, color: hex('#8a949e'), side: THREE.DoubleSide }), V3(0, 5.6, .95), V3(0, -1, 0)); NC(fen);
      for (let x = -8; x <= 8; x += 2.5) { const fp = M(new THREE.CylinderGeometry(.025, .025, 1.95, 6).rotateX(PI / 2), steel, .003); fp.position.set(x, 5.6, .97); NC(fp); }
      MCK.card(22, 12, MCK.facadeTex({ w: 22, h: 12, floors: 4, bays: 9, wall: '#8a8a88', trim: 'rgba(40,40,44,.4)', seed: 3217, balcony: true, lit: .25, glass: '#6a7686' }), V3(0, 9.5, 5.6), V3(0, -1, 0), .78);
      const towT = texCanvas(1024, 512, (c, w, h) => { const r = rng(3218); c.clearRect(0, 0, w, h); for (let x = 0; x < w;) { const bw = 60 + r() * 110, bh = h * (.4 + r() * .6); c.fillStyle = `rgb(${96 + r() * 16},${104 + r() * 16},${118 + r() * 16})`; c.fillRect(x, h - bh, bw, bh);
          for (let yy = h - bh + 10; yy < h - 6; yy += 14) for (let xx = x + 6; xx < x + bw - 6; xx += 12) { c.fillStyle = r() < .12 ? 'rgba(255,220,150,.75)' : 'rgba(40,46,56,.45)'; c.fillRect(xx, yy, 6, 7); } x += bw + 4 + r() * 10; } });
      MCK.card(70, 30, towT, V3(0, 26, 13), V3(0, -1, 0), .9, true);
      const farT = texCanvas(1024, 256, (c, w, h) => { const r = rng(3219); c.clearRect(0, 0, w, h); for (let x = 0; x < w;) { const bw = 30 + r() * 80, bh = h * (.3 + r() * .7); c.fillStyle = '#9aa4b2'; c.fillRect(x, h - bh, bw, bh); x += bw + 2; } });
      MCK.card(160, 40, farT, V3(0, 60, 18), V3(0, -1, 0), .95, true);
      // poles and overhead wires (catenaries) across the frame; they sway a hair
      for (const x of [-7.5, 8.5]) { const p = M(new THREE.CylinderGeometry(.1, .14, 8, 10).rotateX(PI / 2), C('#5a5a58', '#1a1a1a', '#3a3a38'), .006); p.position.set(x, 6.4, 4); NC(p); B(1.2, .1, .1, C('#5a5a58', '#1a1a1a'), [x, 6.4, 7.4], .004); }
      S.wires = [];
      for (let k = 0; k < 4; k++) { const z0 = 7.35 + (k % 2) * .1, y0 = 6.4 + (k - 1.5) * .3, pts = Array.from({ length: 24 }, (_, i) => { const u = i / 23; return V3(lerp(-7.5, 8.5, u), y0, z0 - .9 * Math.sin(u * PI)); });
        const wm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 4), flatM('#14161a')); NC(wm); scene.add(wm); S.wires.push(wm); }
      const tl = B(.3, .25, .85, dark, [-6.8, -9.2, 3.2], .004); void tl; const tp = M(new THREE.CylinderGeometry(.06, .06, 3.2, 8).rotateX(PI / 2), dark, .004); tp.position.set(-6.8, -9.2, 1.4);
      S.tlights = ['#e83a2a', '#f0b030', '#3ad86a'].map((col, i) => { const l = new THREE.Mesh(new THREE.CircleGeometry(.08, 14), flatM(col, 1.2)); l.position.set(-6.8, -9.06, 3.48 - i * .26); l.rotation.x = PI / 2; l.layers.enable(2); scene.add(l); return l; }); }
    // across the road (reflections, the reverse): shop fronts with invented signs and an awning
    { MCK.card(26, 9, MCK.facadeTex({ w: 26, h: 9, floors: 2, bays: 8, wall: '#9a8e80', seed: 3220, lit: .3, shop: { name: 'HANA DRY CLEAN  ·  TEN-YEN STATIONERY  ·  KUMO TEA', bg: '#3a5a7a', sub: 'open till 9' } }), V3(0, -10.2, 4.3), V3(0, 1, 0), .8);
      const sl = M(new THREE.CylinderGeometry(.06, .08, 5.2, 10).rotateX(PI / 2), dark, .005); sl.position.set(-1.4, -8.4, 2.45); NC(sl); }
    // ---------------------------------------------------------------- the sodium lamp at the kerb (just switched on)
    { const lx = 7.1, ly = .45; const p = M(new THREE.CylinderGeometry(.07, .1, 5.0, 12).rotateX(PI / 2), C('#4a4e54', '#121418', '#2a2e34', .3), .006); p.position.set(lx, ly, 2.5);
      const arm = M(new THREE.CylinderGeometry(.04, .04, 1.4, 8).rotateZ(PI / 2), C('#4a4e54', '#121418'), .004); arm.position.set(lx, ly - .65, 4.95); arm.rotation.set(0, 0, PI / 2);
      const hd = M(new RoundedBoxGeometry(.55, .28, .14, 2, .05), C('#4a4e54', '#121418', '#2a2e34'), .005); hd.position.set(lx, ly - 1.3, 4.9);
      const lens = new THREE.Mesh(new THREE.BoxGeometry(.42, .18, .02), flatM('#ffb860', 1.3)); lens.position.set(lx, ly - 1.3, 4.82); lens.layers.enable(2); scene.add(lens);
      const L = new THREE.SpotLight(0xff9a40, 6, 14, .9, .6, 1.4); L.position.set(lx, ly - 1.3, 4.75); L.target.position.set(lx + .2, ly + .4, 0); scene.add(L.target); scene.add(L); S.sodium = L; }
    // passing cars (with spray)
    S.cars = [MCK.car('#8a2a2a', 3221), MCK.car('#c8ccd0', 3222)]; S.cars.forEach(c0 => { NC(c0.root); c0.lights(true); });
    S.spray = Array.from({ length: 24 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: MCK.soft, color: hex('#b8c4d0'), transparent: true, opacity: 0, depthWrite: false })); NC(sp); scene.add(sp); return [sp, i]; });
    // ---------------------------------------------------------------- weather: rain, splash rings, roof drips
    const roofOcc = (x, y) => (x > SX0 - .25 && x < SX1 + .25 && y > SYF - .35 && y < SY + .4) ? ROOF : -1;
    S.rain = MCK.rain({ x0: -9, x1: 9, y0: -2.6, y1: 7, n: 1700, top: 6, speed: 8, len: .3, wind: .14, opacity: .18, occl: roofOcc, floor: -.15, seed: 3223 });
    S.rings = MCK.ripples({ x0: -6, x1: 7, y0: .2, y1: 3.9, n: 60, size: .055, z: 0, opacity: .28, seed: 3224, where: (x, y) => roofOcc(x, y) < 0 && !(x > WX0 - .1 && y > 3.75) });
    S.drips = S.dripX.map((x, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.008, 6, 5), new THREE.MeshBasicMaterial({ color: hex('#dce6f0'), transparent: true, opacity: .8 })); m.scale.z = 3; NC(m); scene.add(m); return [m, x, i * .37]; });
    // ---------------------------------------------------------------- lights: overcast key from above, cool back rim, hemisphere
    const key = new THREE.DirectionalLight(0xc8d4e4, 1.5); key.position.set(-4, -6, 14); key.target.position.set(0, 2.5, 0); scene.add(key.target);
    key.castShadow = true; Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 2, far: 40 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .02; key.shadow.radius = 4; scene.add(key);
    const rim = new THREE.DirectionalLight(0xdce8ff, .9); rim.position.set(2, 14, 5); scene.add(rim);
    const hemi = new THREE.HemisphereLight(0x9aaac0, 0x2a2c34, .45); scene.add(hemi);
    S.L = { key, rim, hemi };
    return {};
  });
  // ---------------------------------------------------------------- API
  const T = { root: api.root, group: api.root, lights: S.L };
  // tally layout in wall metres: mark i -> bundle b = floor(i / 5), k = i % 5; rows of 5 bundles; bundle pitch .23 m
  const markWorld = i => { const b = Math.floor(i / 5), k = i % 5, row = Math.floor(b / 5), bx = 2.1 + (b % 5) * .23, zt = 1.66 - row * .3, zb = zt - .2;
    return k < 4 ? [V3(bx + k * .035, WY - .01, zt), V3(bx + k * .035 + .006, WY - .01, zb)] : [V3(bx - .03, WY - .01, zb + .03), V3(bx + .135, WY - .01, zt - .04)]; };
  T.tallyStroke = i => markWorld(i);
  T.tally = (n, o = {}) => { const key = [Math.round(n * 30) / 30, !!o.number, Math.round((o.underline || 0) * 30) / 30, o.talks !== false, o.heading !== false].join('|'); if (key === S.tallyKey) return; S.tallyKey = key;
    const { TG: c, TT, X0, Z1, ppm } = S.TC, P = p => [(p.x - X0) * ppm, (Z1 - p.z) * ppm]; c.clearRect(0, 0, 2048, 1024);
        if (o.heading !== false) MCK.chalkText(c, 'ESCAPES', P(V3(2.1, 0, 1.86))[0], P(V3(0, 0, 1.86))[1], 64, rng(3232), .9, 8);
    const full = Math.floor(n), frac = n - full;
    for (let i = 0; i < Math.min(full + (frac > 0 ? 1 : 0), 60); i++) { const [a, b] = markWorld(i), rr = rng(3240 + i * 7), u = i < full ? 1 : frac, pa = P(a), pb = P(b), j = (v, s) => v + (rr() - .5) * s;
      const A2 = [j(pa[0], 4), j(pa[1], 6)], B2 = [j(pb[0], 4), j(pb[1], 6)]; MCK.chalkLine(c, [A2, [lerp(A2[0], B2[0], u), lerp(A2[1], B2[1], u)]], 11, rr, .95); }
    if (o.number) { const p = P(V3(3.4, 0, 1.6)); MCK.chalkText(c, '47', p[0], p[1], 200, rng(3250), 1, 20); }
    if (o.underline > 0) { const a = P(V3(3.36, 0, 1.24)), b = P(V3(3.86, 0, 1.22)); MCK.chalkLine(c, [a, [lerp(a[0], b[0], o.underline), lerp(a[1], b[1], o.underline)]], 13, rng(3251), 1); }
    if (o.talks !== false) { const p = P(V3(4.1, 0, 1.0)); MCK.chalkText(c, 'TALKS', p[0], p[1], 72, rng(3252), .9, 8); const q = P(V3(4.38, 0, .68)); MCK.chalkText(c, '0', q[0], q[1], 150, rng(3253), 1, 15);
      const a = P(V3(4.1, 0, .86)), b = P(V3(4.82, 0, .86)); MCK.chalkLine(c, [a, b], 7, rng(3254), .8); }
    TT.needsUpdate = true; };
  const pc = V3(-.425, 4.0, 1.4), pn = V3(0, -1, 0), pl = new THREE.Plane().setFromNormalAndCoplanarPoint(pn, pc);
  T.glassPane = { centre: pc, normal: pn, width: 1.17, height: 1.9, mirror: S.mir, plane: pl, reflect: p => { const d = pl.distanceToPoint(p); return p.clone().addScaledVector(pn, -2 * d); } };
  T.mirror = on => { S.mir.visible = !!on; S.mirBacking.visible = !!on; S.plainMid.visible = !on; };
  T.anchors = {
    shelterStand: V3(-.42, 3.35, 0), mirrorStand: V3(-.42, 3.3, 0), bench: V3(-.4, 3.62, .46), girlMark: V3(1.75, 2.8, 0), sprintTo: V3(-7, 1.6, 0),
    tallyStand: V3(3.0, 3.35, 0), tallyNext: markWorld(46)[0], number47: V3(3.6, WY - .01, 1.45), underline: [V3(3.36, WY - .01, 1.24), V3(3.86, WY - .01, 1.22)],
    talks0: V3(4.5, WY - .01, .6), pigeonLedge: V3(4.45, 3.95, .3), pigeonCurb: V3(.6, .12, 0), kerbEdgeY: 0, wallFaceY: WY, ledgeTop: .3, sodium: V3(7.1, -.85, 4.8) };
  T.cams = {
    s016: [V3(-.6, -4.2, 1.55), V3(.3, 3.2, 1.2), 24, 7.4],     // wide across the road: shelter, bench, the tally wall, the kerb
    s017: [V3(.75, -.3, 1.5), V3(2.35, 3.6, 1.32), 40, 3.3],    // medium on the girl (girlMark) with the soft tally wall behind her
    s020: [V3(2.95, 2.5, 1.45), V3(2.95, 4.2, 1.42), 35, 1.7], // insert on the tally (s021 folded); the number rolls beside it
    s022: [V3(4.05, 3.0, .62), V3(4.42, 4.2, .62), 35, 1.25],   // insert on TALKS 0 and the pigeon on the ledge (pan right from s020)
    s023: [V3(.55, 2.0, 1.55), V3(-.55, 4.0, 1.45), 35, 2.3],  // medium behind Kirito's right shoulder onto the mirror pane
    s024: [V3(3.05, 2.45, 1.55), V3(3.55, 4.15, 1.38), 45, 1.8] };  // close: Kirito underlines the 47 (stands at tallyStand)
  T.env = () => { scene.background = hex('#8a96a8'); scene.fog = new THREE.FogExp2(hex('#7e8a9c'), .018); };
  T.live = t => { S.rain.update(t); S.rings.update(t);
    for (const [m, x, ph] of S.drips) { const q = ((t + ph) / .9) % 1, z = S.dripZ - 4.9 * (q * .7) ** 2; m.position.set(x, S.dripY, z); m.visible = z > 0; }
    const fl = (Math.sin(t * 37) > .93 || (t % 4.3) < .08) ? .55 : 1; S.ads.forEach(a => a.material.color.setScalar(.6 * fl)); S.adL.intensity = .8 * fl;
    S.wires.forEach((w, i) => { w.position.y = .05 * Math.sin(t * .9 + i); w.position.z = .02 * Math.sin(t * 1.3 + i * 2); });
    const ph = (t % 12) / 12; S.tlights.forEach((l, i) => { const on = i === 0 ? ph < .5 : i === 1 ? ph >= .5 && ph < .6 : ph >= .6; l.material.color.set(on ? ['#ff4a3a', '#ffc040', '#4aff8a'][i] : '#1a1a1a'); on ? l.layers.enable(2) : l.layers.disable(2); });
    S.cars.forEach((c0, i) => { const dir = i ? -1 : 1, span = 60, x = (((t * 12 + i * 31) % span) - span / 2) * dir; c0.root.position.set(x, dir > 0 ? -2.0 : -5.4, -.15); c0.root.rotation.z = dir > 0 ? 0 : PI; });
    S.spray.forEach(([sp, i]) => { const c0 = S.cars[i % 2].root, dir = i % 2 ? -1 : 1, q = ((t * 2.2 + i * .37) % 1), x = c0.position.x - dir * (1.9 + q * 1.4); sp.position.set(x, c0.position.y + ((i >> 1) % 2 ? .8 : -.8), -.05 + q * .35); const k = .25 + q * .5; sp.scale.set(k * 1.6, k, 1); sp.material.opacity = .18 * (1 - q); }); };
  T.update = T.live;
  T.tally(47, { number: false }); T.mirror(true); T.live(0);
  return T;
}
