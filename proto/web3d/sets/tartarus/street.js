// sets/tartarus/street.js: city_street, Helix city on a winter morning (tartarus c02 s003, s007 lamp, s008, s009; later night_rain).
// Clutter list: wet asphalt with lane marks, slush along the curbs and puddles that mirror the sky; granite curbs; cracked
// sidewalk slabs; facades on both sides (brick and concrete, 4-6 storeys, windows with curtains and AC units, fire escapes,
// pipes), ground-floor shopfronts (QUICK MART, a shuttered BAKERY with "SOLD OUT", LAUNDRY, the PHARMACY with the line out
// front); a bus stop shelter with a timetable and an ad; the bus itself (route 31); the billboard "WE ALL SACRIFICE" with the
// Helix logo; streetlamps; bare trees in grates; a newspaper box; the glass Helix tower dominating the skyline (logo on its
// crown), other towers in haze behind. Live: snow flurries, traffic, breath steam, a flickering dying streetlamp (s007).
// Plan (m): street along X; road y -3.5..3.5; north sidewalk y 3.5..7 (kerb 0.15); south sidewalk y -7..-3.5;
// facades at y = +-7 (north faces -Y). Bus stop at x = 6 north; the queue in front of the pharmacy at x = -6 north.
function streetSet() {
  return SK.build('city_street', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(71), SZ = .15;
    // road + wet mirror + sidewalks + kerbs + slush
    const road = mat(rep(T.asphalt(72), 12, 2), '#2a2c32', { rim: .1 }); road.transparent = true; road.opacity = .82; road.depthWrite = false;
    const refl = new Reflector(new THREE.PlaneGeometry(90, 7), { textureWidth: 1024, textureHeight: 512, color: 0x8a909a, clipBias: .003 }); refl.position.set(0, 0, -.005); refl.userData.mirror = true; scene.add(refl); root.userData.refl = refl;
    const rm = new THREE.Mesh(new THREE.PlaneGeometry(90, 7), road); rm.receiveShadow = true; scene.add(rm);
    const marks = texCanvas(1024, 64, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(236,236,226,.85)'; for (let x = 0; x < w; x += 128) c.fillRect(x, 26, 72, 12); });
    marks.wrapS = THREE.RepeatWrapping; marks.repeat.set(10, 1); const mk = new THREE.Mesh(new THREE.PlaneGeometry(90, .4), new THREE.MeshBasicMaterial({ map: marks, transparent: true, depthWrite: false })); mk.position.set(0, 0, .002); scene.add(mk);
    const slab = mat(rep(T.concrete('#a8aaac', 73), 30, 2), '#4a4c50', { rim: .1 });
    for (const sd of [-1, 1]) { B(90, 3.5, SZ, slab, [0, sd * 5.25, SZ / 2], .004); B(90, .25, SZ + .02, col('#8a8c90', '#3a3c40', null, .2), [0, sd * 3.58, (SZ + .02) / 2], .004);
      for (let i = 0; i < 40; i++) { const sl = new THREE.Mesh(new THREE.SphereGeometry(.4 + r() * .6, 10, 6), col('#e4e8ee', '#8a96a8', null, .3)); sl.scale.set(1.5 + r(), .5, .12 + r() * .1); sl.position.set(-44 + i * 2.2 + r(), sd * (3.3 - r() * .25), 0); scene.add(sl); } }
    // facades: one painter per building, shopfront signs
    const facade = (seed, storeys, brick) => texCanvas(512, 512 * storeys / 5, (c, w, h) => { const rr = rng(seed); c.fillStyle = brick ? ['#8a5a48', '#7a5040', '#9a6a52'][seed % 3] : ['#a8a49a', '#9a9a96', '#b4ae9e'][seed % 3]; c.fillRect(0, 0, w, h);
      if (brick) { c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < h; y += 8) { c.fillRect(0, y, w, 1); for (let x = (y / 8) % 2 * 12; x < w; x += 24) c.fillRect(x, y, 1, 8); } }
      SK.noise(c, w, h, 4000, .08, rr); const fl = h / storeys;
      for (let f = 1; f < storeys; f++) for (let k = 0; k < 4; k++) { const x = 30 + k * 122, y = h - (f + 1) * fl + fl * .2, ww = 70, hh = fl * .55;
        c.fillStyle = '#2a2e36'; c.fillRect(x - 5, y - 5, ww + 10, hh + 10); const lit = rr() < .3; c.fillStyle = lit ? '#e8c890' : ['#4a5a6e', '#5a6a7e', '#3a4656'][k % 3]; c.fillRect(x, y, ww, hh);
        if (!lit) { c.fillStyle = 'rgba(220,230,255,.25)'; c.beginPath(); c.moveTo(x, y + hh); c.lineTo(x + ww * .6, y); c.lineTo(x + ww * .8, y); c.lineTo(x + ww * .2, y + hh); c.fill(); }
        c.fillStyle = rr() < .5 ? '#d8d0c0' : '#a84a3a'; c.fillRect(x, y, ww * .3, hh * (.4 + rr() * .5)); c.fillStyle = '#d8d8d4'; c.fillRect(x - 8, y + hh + 4, ww + 16, 6);
        if (rr() < .25) { c.fillStyle = '#c8ccd0'; c.fillRect(x + 10, y + hh - 18, 46, 26); c.fillStyle = '#8a8e94'; for (let q = 0; q < 5; q++) c.fillRect(x + 14 + q * 8, y + hh - 14, 4, 18); } }
      c.fillStyle = 'rgba(30,20,10,.3)'; for (let i = 0; i < 6; i++) { c.fillRect(rr() * w, 0, 3, h); }
      const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, 'rgba(255,255,255,.08)'); g2.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const shopfront = (name, bgc, fg, kind) => texCanvas(512, 256, (c, w, h) => { c.fillStyle = '#2a2c30'; c.fillRect(0, 0, w, h); c.fillStyle = bgc; c.fillRect(0, 0, w, 64); c.fillStyle = fg; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.fillText(name, w / 2, 48);
      if (kind === 'shutter') { c.fillStyle = '#7a7e84'; c.fillRect(20, 70, w - 40, h - 70); c.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 74; y < h; y += 10) c.fillRect(20, y, w - 40, 3); c.fillStyle = '#fff4d8'; c.fillRect(180, 130, 150, 70); c.fillStyle = '#c8301e'; c.font = 'bold 30px sans-serif'; c.fillText('SOLD OUT', 255, 176); }
      else { c.fillStyle = kind === 'lit' ? '#e8dcc0' : '#5a6878'; c.fillRect(20, 74, w - 40, h - 90); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(40, 80, 80, h - 100); c.fillStyle = '#2a2c30'; c.fillRect(w / 2 - 4, 74, 8, h - 90);
        if (kind === 'lit') { c.fillStyle = '#8a6a4a'; for (let i = 0; i < 6; i++) c.fillRect(40 + i * 75, 150, 50, 60); } } });
    const bld = [];
    for (const sd of [-1, 1]) for (let i = 0; i < 9; i++) {
      const w = 9 + r() * 3, x = -42 + i * 10.5 + (sd > 0 ? 0 : 4), st = 4 + Math.floor(r() * 3), h = st * 3.2, seed = 74 + i * 3 + (sd > 0 ? 0 : 50), brick = (i + (sd > 0 ? 1 : 0)) % 2 === 0;
      const fm = mat(facade(seed, st, brick), '#3a3c44', { rim: .15 });
      const b = B(w, 6, h, fm, [x, sd * 10, h / 2], .01); bld.push(b);
      B(w + .3, 6.3, .3, col('#6a6c70', '#2a2c30'), [x, sd * 10, h + .15], .006);
      const names = sd > 0 ? [['QUICK MART', '#2a8a4a', '#fff', 'lit'], ['BAKERY', '#c89a3a', '#2a1a0a', 'shutter'], ['PHARMACY', '#2a9a8a', '#fff', 'lit'], ['LAUNDRY', '#3a5ac8', '#fff', 'dark'], ['NOODLE BAR', '#c8302e', '#fff', 'dark']] :
        [['CAFE 31', '#6a4a3a', '#f0e0c0', 'dark'], ['PAWN', '#e8c83a', '#1a1a1a', 'shutter'], ['PHONES', '#1a2a5a', '#fff', 'lit'], ['SHOES', '#8a3a6a', '#fff', 'dark']];
      const nm = names[i % names.length]; sign(w * .9, 3.0, shopfront(...nm), V3(x, sd * 7 - sd * .01, 1.65 + SZ), V3(0, -sd, 0));
      if (sd > 0 && nm[0] === 'PHARMACY' && root.userData.pharmacyX == null) root.userData.pharmacyX = x;
      // fire escape and pipes on some
      if (r() < .5) for (let f = 1; f < st; f++) { B(2.4, .9, .05, col('#2a2c30', '#0a0a0c', null, .5), [x + w * .2, sd * (7 - .45), f * 3.2 + .1], .003); B(2.4, .03, .9, col('#2a2c30', '#0a0a0c'), [x + w * .2, sd * (7 - .88), f * 3.2 + .55], .002); }
      B(.12, .12, h, col('#5a5e64', '#1a1c20', null, .5), [x - w / 2 + .3, sd * (7 - .08), h / 2], .003);
    }
    // bus stop shelter (north, x 6): posts, roof, glass, timetable, ad
    const bsx = 6, post = col('#3a4048', '#101418', null, .7);
    for (const dx of [-1.4, 1.4]) B(.08, .08, 2.4, post, [bsx + dx, 6.3, SZ + 1.2], .003);
    B(3.0, 1.3, .08, col('#c8ccd4', '#4a4e56', null, .6), [bsx, 5.9, SZ + 2.45], .004);
    const adT = texCanvas(256, 384, (c, w, h) => { c.fillStyle = '#1b2236'; c.fillRect(0, 0, w, h); helixLogo417(c, w / 2, 120, 70, '#d8dee8'); c.fillStyle = '#e8ecf4'; c.font = 'bold 32px sans-serif'; c.textAlign = 'center'; c.fillText('HELIX', w / 2, 250); c.font = '18px sans-serif'; c.fillText('Caring for tomorrow', w / 2, 290); });
    sign(1.1, 1.65, adT, V3(bsx + .8, 6.34, SZ + 1.25), V3(0, -1, 0), true);
    const tt = texCanvas(128, 192, (c, w, h) => { c.fillStyle = '#f2f2ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.font = 'bold 22px sans-serif'; c.fillText('31', 10, 28); c.font = '12px monospace'; for (let i = 0; i < 9; i++) c.fillText('0' + (6 + Math.floor(i / 3)) + ':' + ['05', '25', '45'][i % 3], 12, 54 + i * 15); });
    sign(.4, .6, tt, V3(bsx - .9, 6.34, SZ + 1.4), V3(0, -1, 0));
    const bsg = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.8), new THREE.MeshBasicMaterial({ color: 0xcfe0ee, transparent: true, opacity: .18, depthWrite: false })); bsg.position.set(bsx, 6.35, SZ + 1.3); bsg.rotation.x = Math.PI / 2; scene.add(bsg);
    // the bus (route 31): body, windows band, doors, wheels; the scene moves root.userData.bus.position.x
    const bus = new THREE.Group(); scene.add(bus); root.userData.bus = bus;
    const busT = texCanvas(1024, 256, (c, w, h) => { c.fillStyle = '#d8dce4'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a6fd6'; c.fillRect(0, h * .72, w, h * .1); c.fillStyle = '#2a3a4a'; c.fillRect(20, 40, w - 40, 100);
      c.fillStyle = 'rgba(200,220,240,.35)'; for (let i = 0; i < 9; i++) c.fillRect(30 + i * 110, 46, 90, 88); c.fillStyle = '#1a1a1a'; for (let i = 0; i < 9; i++) c.fillRect(24 + i * 110, 40, 6, 100);
      c.fillStyle = '#1a1a1a'; c.font = 'bold 30px sans-serif'; c.fillText('31  CENTRAL', 40, 220); helixLogo417(c, w - 90, 210, 22, '#2a3a5a'); });
    const bb = new THREE.Mesh(new RoundedBoxGeometry(11, 2.5, 3.0, 4, .25), cel417('#ffffff', '#5a6070', null, .4, busT)); bb.position.set(0, 0, 1.75); bus.add(bb); bb.add(new THREE.Mesh(bb.geometry, inkMat(.012))); bb.castShadow = true;
    for (const x of [-3.6, 3.4]) for (const sd of [-1, 1]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 20), col('#1a1a1e', '#050506', null, .4)); wh.position.set(x, sd * 1.15, .5); bus.add(wh); }
    root.userData.busDoor = new THREE.Mesh(new THREE.BoxGeometry(1.1, .04, 2.2), col('#2a3440', '#0a1018', null, .6)); root.userData.busDoor.position.set(3.2, 1.27, 1.45); bus.add(root.userData.busDoor);
    const hl = new THREE.Mesh(new THREE.CircleGeometry(.18, 16), SK.glowM('#fff8e0', 1.5)); hl.position.set(5.52, .8, 1.0); hl.rotation.y = Math.PI / 2; hl.layers.enable(2); bus.add(hl);
    bus.position.set(30, 1.8, 0);
    // billboard over the queue: "WE ALL SACRIFICE" with the logo
    const bbT = texCanvas(1024, 384, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#1b2236'); g2.addColorStop(1, '#2a3a5a'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.fillStyle = '#e8ecf4'; c.font = 'bold 96px sans-serif'; c.fillText('WE ALL', 60, 160); c.fillText('SACRIFICE', 60, 270); helixLogo417(c, w - 170, h / 2, 90, '#d8dee8'); c.font = 'bold 30px sans-serif'; c.fillText('HELIX DYNAMICS', w - 290, h - 40);
      c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 12; i++) c.fillRect(0, i * 32, w, 2); });
    const bbx = root.userData.pharmacyX + 7; root.userData.billboard = sign(10, 3.75, bbT, V3(bbx, 6.9, 9.5), V3(0, -1, 0), true);
    B(10.4, .3, 4.1, col('#3a3c42', '#101216', null, .5), [bbx, 7.1, 9.5], .006);
    // streetlamps (one dying over the dark block: s007), bare trees in grates, a newspaper box
    root.userData.lamps = [];
    for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const x = -36 + i * 14 + (sd > 0 ? 0 : 7), y = sd * 4.0;
      B(.14, .14, 5.4, post, [x, y, SZ + 2.7], .004); B(1.4, .1, .1, post, [x, y - sd * .65, SZ + 5.35], .003);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(.6, .25, .12), SK.glowM('#fff0d0', 1.1)); hd.position.set(x, y - sd * 1.25, SZ + 5.25); hd.layers.enable(2); scene.add(hd); root.userData.lamps.push(hd); }
    const treeM = col('#3a3028', '#120c08', null, .3);
    for (let i = 0; i < 8; i++) for (const sd of [-1, 1]) { const x = -32 + i * 10 + (sd > 0 ? 3 : -2), y = sd * 4.5, g2 = new THREE.Group(); g2.position.set(x, y, SZ); scene.add(g2);
      const trunk = M(geo(...capsuleGeo(3, .14, .08)), treeM, .006); g2.add(trunk);
      for (let k = 0; k < 7; k++) { const br = M(geo(...capsuleGeo(1.2 + r(), .05, .015)), treeM, .004); br.position.z = 1.6 + r() * 1.3; br.rotation.set((r() - .5) * 1.6, (r() - .5) * 1.6, r() * 6); g2.add(br); }
      B(1, 1, .04, col('#3a3a3e', '#101012'), [x, y, SZ + .02], .003); }
    const nbx = B(.5, .45, 1.0, col('#c8302e', '#5a0e0e', null, .5), [-2, 4.2, SZ + .5]);
    // the skyline: the glass Helix tower (logo on the crown) and towers in haze, sky gradient
    const towerT = texCanvas(512, 1024, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, '#6a7a90'); g2.addColorStop(.5, '#a8b8cc'); g2.addColorStop(1, '#5a6a80'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(30,40,60,.45)'; c.lineWidth = 2; for (let y = 0; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * .4, 0); c.lineTo(w * .55, 0); c.lineTo(w * .15, h); c.fill();
      c.fillStyle = '#1b2236'; c.fillRect(0, 30, w, 180); helixLogo417(c, w / 2, 120, 70, '#e0e8f4'); });
    const tower = new THREE.Mesh(new THREE.BoxGeometry(26, 26, 150), cel417('#ffffff', '#5a6a80', null, .5, towerT)); tower.position.set(14, 95, 75); scene.add(tower); root.userData.tower = tower; tower.add(new THREE.Mesh(tower.geometry, inkMat(.05)));
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(2, 13, 18, 4).rotateX(Math.PI / 2).rotateZ(Math.PI / 4), col('#8a9aae', '#3a4658', null, .6)); crown.position.set(14, 95, 159); scene.add(crown);
    for (let i = 0; i < 14; i++) { const h = 30 + r() * 70, x = -90 + i * 14 + r() * 5; if (Math.abs(x - 14) < 18) continue; const tw = new THREE.Mesh(new THREE.BoxGeometry(10 + r() * 6, 10, h), col('#8a96a8', '#5a6478')); tw.position.set(x, 110 + r() * 30, h / 2); scene.add(tw); }
    const skyT = texCanvas(512, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#7a889c'); g2.addColorStop(.6, '#b4bcc8'); g2.addColorStop(1, '#d8d8d8'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h * .6, 120, 20, 0, 0, 7); c.fill(); } });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(600, 260), new THREE.MeshBasicMaterial({ map: skyT, fog: false })); sky.position.set(0, 200, 100); sky.rotation.x = Math.PI / 2; scene.add(sky); root.userData.sky = sky;
    // light: overcast winter morning, a cold soft key, a fill from the sky
    root.userData.hemi = new THREE.HemisphereLight(0xc8d4e8, 0x5a5a60, 1.1); scene.add(root.userData.hemi);
    const key = new THREE.DirectionalLight(0xe8eef8, 1.0); key.position.set(-20, -14, 30); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); Object.assign(key.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, far: 120 }); scene.add(key, key.target); root.userData.key = key;
    // snow flurries
    const n = 5000, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) pos.set([-30 + r() * 60, -8 + r() * 18, r() * 12], i * 3);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); root.userData.snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .05, transparent: true, opacity: .8, depthWrite: false })); scene.add(root.userData.snow);
    root.userData.SZ = SZ; root.userData.fog = new THREE.FogExp2('#b8c0cc', .012); root.userData.bg = hex('#b4bcc8');
  });
}
