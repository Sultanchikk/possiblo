// sets/tartarus/apartment.js: kirito_apartment (tartarus c02 s001, s002, s004, s035-s040; later the tenant in c10_s002).
// Clutter list: a cheap one-room flat. Architecture: four walls with tired wallpaper (a damp ring in one corner), skirting board,
// cracked ceiling with one bare bulb on a cord, worn laminate floor, a rug; window on the left wall with bent blinds (dawn light
// slats on the bed); entrance door with a chain and a peephole, a coat hook with the office jacket. Furniture: single bed with a
// rumpled grey blanket and a dented pillow, a nightstand (drawer, water glass, phone charger cable) with THE plastic alarm clock
// (red LED digits, the warm point), a small desk with the laptop and a chair with clothes over it, kitchenette on the right
// (fridge with three payslips under magnets, a counter with a kettle, mugs, a sink, an instant-noodle cup), a bathroom nook behind
// the right wall (fogged mirror with "22", sink, round faucet handle, toothbrush cup). Live: blinds' light slats, the clock digits,
// steam on the mirror, headlights sweeping the ceiling at night, dust motes at dawn.
// Plan (m): room x 0..4.2, y 0..3.6, z 0..2.6; bed head at x .45, foot x 2.45, y 2.5..3.5; nightstand x .05..0.5, y 1.95..2.45;
// door on the front wall y = 0 at x 2.7..3.6; fridge x 3.55..4.15, y 2.85..3.5; bathroom nook x 4.2..5.9, y 1.6..3.6 (mirror on x = 5.9).
function apartmentSet() {
  return SK.build('kirito_apartment', root => {
    const { T, mat, col, B, sign, rep } = SK;
    const wallM = mat(rep(T.paper('#bdb6a4', '#aca592', 31), 3, 2), '#4e5650'), floorM = mat(rep(T.wood('#8a6a4c', 32, 7), 3, 3), '#3e2c1e', { rim: .2 });
    const ceilM = mat(rep(T.plaster('#c4c6c4', 33), 2, 2), '#6a6e70'), trimM = col('#e4e0d4', '#8a8678'), metal = mat(T.metal('#b8bcc4', 34), '#4a4e56', { rim: .6 });
    const H = 2.6, X = 4.2, Y = 3.6;
    // floor, ceiling, walls (walls are boxes so reverse angles see thickness)
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X + 1.8, Y, .05, ceilM, [(X + 1.8) / 2, Y / 2, H + .025]);
    B(.12, .97, H, wallM, [-.06, .485, H / 2]); B(.12, Y - 2.03, H, wallM, [-.06, (Y + 2.03) / 2, H / 2]); B(.12, 1.06, .9, wallM, [-.06, 1.5, .45]); B(.12, 1.06, H - 2.1, wallM, [-.06, 1.5, (H + 2.1) / 2]);   // left wall around the window
    B(X + 1.8, .12, H, wallM, [(X + 1.8) / 2, Y + .06, H / 2]);                       // back wall
    B(.12, 1.6, H, wallM, [X + .06, .8, H / 2]); B(.12, 1.2, H, wallM, [X + .06, 3.0, H / 2]); B(.12, .4, .5, wallM, [X + .06, 2.2, H - .25]);   // right wall with the bathroom doorway
    B(2.7, .12, H, wallM, [1.35, -.06, H / 2]); B(.6, .12, H, wallM, [3.9, -.06, H / 2]); B(.9, .12, .5, wallM, [3.15, -.06, H - .25]);         // front wall with the door
    B(1.7, .12, H, wallM, [X + .95, 1.54, H / 2]); B(.12, 2.1, H, wallM, [X + 1.86, 2.6, H / 2]);                   // bathroom nook walls
    B(1.7, 2.1, .05, mat(rep(T.tiles('#dfe6e8', '#9aa4a8', 8, 35), 3, 4), '#6a7478'), [X + .95, 2.6, -.02]);
    // skirting
    for (const [w, d, x, y] of [[X, .02, X / 2, Y - .01], [.02, Y, .01, Y / 2], [2.7, .02, 1.35, .01]]) B(w, d, .08, trimM, [x, y, .04], .003);
    // window on the left wall: frame, glass (dawn sky), blinds
    const sky = texCanvas(256, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#6f86a8'); g2.addColorStop(.7, '#aab8cc'); g2.addColorStop(1, '#d8c8c0'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.fillStyle = '#3a4250'; for (let i = 0; i < 9; i++) { const bw = 20 + (i * 37) % 30, bh = 60 + (i * 53) % 90; c.fillRect(i * 30 - 5, h - bh, bw, bh); } c.fillStyle = '#ffd890'; for (let i = 0; i < 14; i++) c.fillRect((i * 47) % w, h - 30 - (i * 29) % 80, 3, 4); });
    const win = sign(1.0, 1.15, sky, V3(.005, 1.5, 1.5), V3(1, 0, 0), true);
    for (const [w, h, y, z] of [[.06, 1.27, 0.97, 1.5], [.06, 1.27, 2.03, 1.5], [1.12, .06, 1.5, .9], [1.12, .06, 1.5, 2.1], [1.12, .04, 1.5, 1.5]]) B(.08, w === .06 ? .06 : w, w === .06 ? h : .06, trimM, [.02, y, z], .004);
    B(.25, 1.2, .04, trimM, [.12, 1.5, .87]);                                                            // sill
    const slatM = col('#e8e6dc', '#9a968a'); root.userData.slats = [];
    for (let i = 0; i < 22; i++) { const s = B(.04, 1.04, .012, slatM, [.07, 1.5, 2.05 - i * .052], .002); s.rotation.x = i === 7 || i === 13 ? .5 : .15; s.rotation.y = .9; if (i === 16) s.rotation.z = .08; root.userData.slats.push(s); }
    // bed: frame, mattress, sheet, pillow, rumpled blanket
    const frameM = mat(rep(T.wood('#5a4030', 36, 3), 1, 1), '#24160c', { rim: .3 });
    B(2.05, 1.05, .28, frameM, [1.45, 3.0, .14]); B(.06, 1.05, .8, frameM, [.42, 3.0, .4]);
    B(2.0, .98, .2, col('#e4e6ea', '#8c94a4'), [1.45, 3.0, .38]);
    const pillow = new THREE.Mesh(new RoundedBoxGeometry(.42, .62, .14, 4, .06), col('#f0f0f2', '#9aa0b0')); pillow.position.set(.72, 3.0, .54); pillow.scale.set(1, 1, .8); scene.add(pillow); pillow.castShadow = true;
    root.userData.blanket = (() => { const g2 = new THREE.PlaneGeometry(1.7, 1.3, 40, 30), P0 = g2.attributes.position, r = rng(37);
      for (let i = 0; i < P0.count; i++) { const x = P0.getX(i), y = P0.getY(i), e = Math.max(0, Math.abs(y) - .45) / .2; P0.setZ(i, .07 * Math.sin(x * 7 + y * 3) * Math.cos(y * 5) + .03 * Math.sin(x * 17) - .3 * Math.min(1, e) * Math.min(1, e)); }
      g2.computeVertexNormals(); const bm = cel417('#ffffff', '#3a4050', '#5a6270', .2, rep(T.carpet('#7a8494', 38), 2, 2)); bm.side = THREE.DoubleSide; const m = M(g2, bm, .006); m.position.set(1.62, 3.0, .56); m.castShadow = true; return m; })();
    // nightstand, alarm clock, glass, charger cable
    B(.44, .46, .5, frameM, [.73, 2.22, .25]); B(.36, .02, .14, mat(T.wood('#6a4a36', 39, 2), '#2a1a10'), [.73, 1.985, .32]); B(.06, .02, .02, metal, [.73, 1.975, .32]);
    root.userData.clockCanvas = document.createElement('canvas'); root.userData.clockCanvas.width = 256; root.userData.clockCanvas.height = 128;
    const clockTex = new THREE.CanvasTexture(root.userData.clockCanvas); clockTex.colorSpace = THREE.SRGBColorSpace; root.userData.clockTex = clockTex;
    const clock = new THREE.Group(); clock.position.set(.68, 2.26, .5); scene.add(clock); root.userData.clock = clock;
    const body = new THREE.Mesh(new RoundedBoxGeometry(.13, .2, .1, 4, .025), col('#e8e4dc', '#9a9488', null, .4)); body.position.z = .05; clock.add(body); body.add(new THREE.Mesh(body.geometry, inkMat(.004)));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(.16, .07), new THREE.MeshBasicMaterial({ map: clockTex, toneMapped: false })); face.position.set(0, -.101, .055); face.rotation.x = Math.PI / 2; face.layers.enable(2); clock.add(face);
    for (const sd of [-1, 1]) { const ft = new THREE.Mesh(new THREE.CylinderGeometry(.012, .014, .012, 10).rotateX(Math.PI / 2), col('#2a2a2e', '#0a0a0c')); ft.position.set(sd * .045, 0, .004); clock.add(ft); }
    const snooze = new THREE.Mesh(new RoundedBoxGeometry(.07, .04, .02, 3, .008), col('#d83a3a', '#6a1010', null, .5)); snooze.position.set(0, .02, .105); clock.add(snooze); root.userData.snooze = snooze;
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, .11, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xbfd8e8, transparent: true, opacity: .35 })); glass.position.set(.86, 2.36, .555); scene.add(glass);
    const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.8, 2.3, .5), V3(.9, 2.4, .5), V3(.95, 2.45, .3), V3(.96, 2.47, .05), V3(1.0, 2.6, .01)]), 30, .004, 5), col('#f0f0f0', '#8a8a8a')); scene.add(cable);
    root.userData.redLight = new THREE.PointLight(0xff3a2a, 1.6, 1.4, 1.5); root.userData.redLight.position.set(.68, 2.0, .6); scene.add(root.userData.redLight);
    // rug, desk with the laptop, chair with clothes, bare bulb
    sign(1.8, 1.3, T.carpet('#6a5060', 40), V3(1.9, 1.5, .004), V3(0, 0, 1));
    B(1.0, .55, .04, frameM, [.6, .55, .74]); for (const [x, y] of [[.14, .32], [1.06, .32], [.14, .78], [1.06, .78]]) B(.04, .04, .72, metal, [x, y, .36], .003);
    root.userData.laptopCanvas = document.createElement('canvas'); root.userData.laptopCanvas.width = 512; root.userData.laptopCanvas.height = 320;
    const lt = new THREE.CanvasTexture(root.userData.laptopCanvas); lt.colorSpace = THREE.SRGBColorSpace; root.userData.laptopTex = lt;
    const lap = new THREE.Group(); lap.position.set(.62, .6, .76); scene.add(lap); root.userData.laptop = lap;
    const base = new THREE.Mesh(new RoundedBoxGeometry(.34, .24, .018, 3, .006), metal); base.position.z = .009; lap.add(base);
    const lid = new THREE.Group(); lid.position.set(0, -.12, .018); lid.rotation.x = 1.87; lap.add(lid);
    const lidB = new THREE.Mesh(new RoundedBoxGeometry(.34, .23, .01, 3, .005), metal); lidB.position.set(0, .115, 0); lid.add(lidB);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.31, .2), new THREE.MeshBasicMaterial({ map: lt, color: 0xb8b8b8 })); scr.position.set(0, .115, -.006); scr.rotation.set(Math.PI, 0, Math.PI); lid.add(scr);
    root.userData.laptopLight = new THREE.PointLight(0x9ac8ff, 0, 2.2, 1.6); root.userData.laptopLight.position.set(.62, .45, 1.0); scene.add(root.userData.laptopLight);
    B(.42, .42, .04, frameM, [.65, 1.15, .46]); B(.42, .04, .5, frameM, [.65, 1.36, .72]); for (const [x, y] of [[.47, .97], [.83, .97], [.47, 1.33], [.83, 1.33]]) B(.03, .03, .44, metal, [x, y, .22], .003);
    const jacket = new THREE.Mesh(new RoundedBoxGeometry(.06, .4, .5, 3, .03), col('#3a4256', '#141a26')); jacket.position.set(.65, 1.4, .8); jacket.rotation.x = .2; scene.add(jacket);
    const bulbCord = B(.008, .008, .5, col('#222', '#000'), [2.1, 1.8, H - .25], .002);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 10), SK.glowM('#fff4d8', 1)); bulb.position.set(2.1, 1.8, H - .53); scene.add(bulb); root.userData.bulb = bulb;
    // front door: panel, chain, peephole, coat hook
    const doorM = mat(rep(T.wood('#7a5a3e', 41, 1), 1, 2), '#2e1e10', { rim: .3 });
    const door = new THREE.Group(); door.position.set(2.7, -.02, 0); scene.add(door); root.userData.door = door;
    const dp = new THREE.Mesh(new THREE.BoxGeometry(.9, .05, 2.08), doorM); dp.position.set(.45, 0, 1.04); door.add(dp); dp.add(new THREE.Mesh(dp.geometry, inkMat(.006))); dp.castShadow = true;
    for (const [x, z] of [[.45, 1.55], [.45, .6]]) { const pan = new THREE.Mesh(new THREE.BoxGeometry(.6, .06, .6), doorM); pan.position.set(x, .01, z); door.add(pan); }
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 10), metal); knob.position.set(.8, .06, 1.0); door.add(knob);
    const chain = new THREE.Mesh(new THREE.BoxGeometry(.16, .01, .01), metal); chain.position.set(.82, .06, 1.35); door.add(chain);
    B(.04, .1, 2.12, trimM, [2.66, .02, 1.06], .003); B(.04, .1, 2.12, trimM, [3.64, .02, 1.06], .003); B(1.02, .1, .05, trimM, [3.15, .02, 2.12], .003);
    // kitchenette: fridge with payslips, counter, kettle, mugs, noodle cup, sink
    const fridgeM = col('#e8eaee', '#8a909c', null, .4);
    B(.6, .62, 1.75, fridgeM, [3.85, 3.18, .875]);
    const fdoor = new THREE.Group(); fdoor.position.set(3.55, 2.86, 0); scene.add(fdoor); root.userData.fridgeDoor = fdoor;
    const fd = new THREE.Mesh(new RoundedBoxGeometry(.04, .62, 1.12, 3, .015), fridgeM); fd.position.set(-.02, .31, 1.17); fdoor.add(fd); fd.add(new THREE.Mesh(fd.geometry, inkMat(.005)));
    const handle = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .4), metal); handle.position.set(-.05, .56, 1.2); fdoor.add(handle);
    root.userData.slipTex = (n) => texCanvas(200, 280, (c, w, h) => { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b2236'; c.fillRect(0, 0, w, 38); helixLogo417(c, 22, 19, 12, '#d8dee8'); c.fillStyle = '#fff'; c.font = 'bold 15px sans-serif'; c.fillText('HELIX DYNAMICS', 40, 25);
      c.fillStyle = '#222'; c.font = 'bold 16px monospace'; c.fillText('PAYSLIP ' + (2023 + n), 12, 64); c.font = '13px monospace'; ['BASE      2,850.00', 'BONUS         0.00', 'RAISE        +0.0%', 'TAX        -612.40'].forEach((L, i) => c.fillText(L, 12, 96 + i * 22));
      c.font = 'bold 18px monospace'; c.fillText('NET  2,237.60', 12, 210); c.strokeStyle = '#999'; c.beginPath(); c.moveTo(12, 222); c.lineTo(188, 222); c.stroke(); c.fillStyle = 'rgba(120,100,60,.15)'; c.fillRect(0, 230 + n * 8, w, 4); });
    root.userData.slips = [0, 1, 2].map(n => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.16, .22), cel417('#ffffff', '#9a9a9a', null, 0, root.userData.slipTex(n))); m.rotation.set(Math.PI / 2, -Math.PI / 2, 0); m.rotation.order = 'ZXY'; m.rotation.set(Math.PI / 2, 0, -Math.PI / 2); m.position.set(-.046, .12 + n * .19, 1.35 + (n === 1 ? .04 : 0)); m.rotation.z = -Math.PI / 2 + (n - 1) * .06; fdoor.add(m);
      const mag = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .012, 14).rotateZ(Math.PI / 2), col(['#e84a3a', '#3a8ae8', '#e8c83a'][n], '#3a2a2a', null, .5)); mag.position.set(-.052, .12 + n * .19, 1.45 + (n === 1 ? .04 : 0)); fdoor.add(mag); return m; });
    const counterM = mat(rep(T.tiles('#c8b8a0', '#7a6a58', 6, 42), 2, 1), '#5a4a38');
    B(.6, 1.0, .9, col('#6a7a8a', '#2a3440'), [3.88, 2.3, .45]); B(.64, 1.04, .04, counterM, [3.88, 2.3, .92]);
    const sink = B(.4, .4, .02, metal, [3.88, 2.1, .935], .003);
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(.07, .09, .2, 18).rotateX(Math.PI / 2), col('#c83a3a', '#5a1010', null, .6)); kettle.position.set(3.85, 2.6, 1.04); scene.add(kettle); kettle.add(new THREE.Mesh(kettle.geometry, inkMat(.004)));
    for (const [y, c2] of [[2.72, '#e8e0d0'], [2.78, '#3a6a9a']]) { const mug = new THREE.Mesh(new THREE.CylinderGeometry(.04, .036, .09, 14).rotateX(Math.PI / 2), col(c2, '#4a4a4a', null, .4)); mug.position.set(3.75, y, .985); scene.add(mug); }
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.055, .04, .1, 16).rotateX(Math.PI / 2), col('#f0e8d0', '#9a8a6a', null, .3)); cup.position.set(3.95, 2.45, .99); scene.add(cup);
    // bathroom nook: fogged mirror with "22", sink, round faucet handle, toothbrush cup, tube light
    root.userData.fogTex = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#b8c4c8'; c.fillRect(0, 0, w, h); const r = rng(43); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(255,255,255,${r() * .2})`; c.fillRect(r() * w, r() * h, 2, 2); }
      c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineWidth = 18; c.strokeStyle = 'rgba(0,0,0,.75)'; c.font = 'bold 120px sans-serif';
      c.save(); c.translate(70, 170); c.rotate(-.08); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, -55, 75, -10); c.lineTo(0, 70); c.lineTo(80, 72); c.moveTo(100, 0); c.quadraticCurveTo(140, -55, 175, -10); c.lineTo(100, 70); c.lineTo(180, 72); c.stroke(); c.restore();
      c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(200,215,220,.35)'; c.fillRect(70 + i * 20, 250, 3, 30 + i * 9); } });
    const mirrorBack = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.0), new THREE.MeshBasicMaterial({ map: root.userData.fogTex, transparent: true, opacity: .42, depthWrite: false })); mirrorBack.position.set(X + 1.79, 2.6, 1.55); mirrorBack.rotation.set(Math.PI / 2, -Math.PI / 2, 0, 'ZXY'); mirrorBack.rotation.set(0, 0, 0); scene.add(mirrorBack);
    mirrorBack.rotation.y = -Math.PI / 2; mirrorBack.rotation.x = 0; mirrorBack.up.set(0, 0, 1); mirrorBack.lookAt(V3(X, 2.6, 1.55)); root.userData.mirrorFog = mirrorBack;
    const refl = new Reflector(new THREE.PlaneGeometry(.9, 1.0), { textureWidth: 512, textureHeight: 512, color: 0x9aa4a8, clipBias: .003 }); refl.position.set(X + 1.795, 2.6, 1.55); refl.up.set(0, 0, 1); refl.lookAt(V3(X, 2.6, 1.55)); refl.userData.mirror = true; scene.add(refl); root.userData.mirror = refl;
    B(.04, 1.0, .04, metal, [X + 1.78, 2.6, 2.07], .003); B(.04, 1.0, .04, metal, [X + 1.78, 2.6, 1.03], .003);
    B(.45, .6, .1, col('#f2f4f4', '#9aa4a8', null, .4), [X + 1.6, 2.6, .85]); B(.35, .1, .8, col('#f2f4f4', '#9aa4a8'), [X + 1.7, 2.6, .4]);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .12, 10), metal); tap.position.set(X + 1.76, 2.6, .96); scene.add(tap);
    const handleR = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 8, 24), metal); handleR.position.set(X + 1.74, 2.72, .95); handleR.rotation.x = Math.PI / 2; scene.add(handleR); root.userData.faucetHandle = handleR;
    const tbcup = new THREE.Mesh(new THREE.CylinderGeometry(.03, .026, .09, 12).rotateX(Math.PI / 2), col('#7ac8c8', '#2a6060', null, .4)); tbcup.position.set(X + 1.7, 2.38, .95); scene.add(tbcup);
    const tube = new THREE.Mesh(new THREE.BoxGeometry(.05, .7, .04), SK.glowM('#e8f4ff', 1.2)); tube.position.set(X + 1.8, 2.6, 2.15); tube.layers.enable(2); scene.add(tube);
    root.userData.bathLight = new THREE.PointLight(0xdfeaff, 2, 1.8, 2); root.userData.bathLight.position.set(X + 1.3, 2.6, 2.0); scene.add(root.userData.bathLight);
    // light: dawn through the blinds (cool key), low fill; night and raid states are switched by the scene
    root.userData.hemi = new THREE.HemisphereLight(0xa8b8d4, 0x4a4038, .8); scene.add(root.userData.hemi);
    const key = new THREE.DirectionalLight(0xc8d8ff, 1.3); key.position.set(-3, 1.5, 3.2); key.target.position.set(1.6, 2.6, .4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(key, key.target); root.userData.key = key;
    root.userData.fill = new THREE.DirectionalLight(0xffe6cc, .35); root.userData.fill.position.set(3, -2, 2.5); scene.add(root.userData.fill);
    root.userData.headlight = new THREE.SpotLight(0xfff0d0, 0, 9, .35, .7, 1.2); root.userData.headlight.position.set(-1.5, 1.5, 1.4); scene.add(root.userData.headlight, root.userData.headlight.target);
    // dust motes in the dawn slats
    const n = 160, pos = new Float32Array(n * 3), r = rng(44); for (let i = 0; i < n; i++) pos.set([.2 + r() * 2.2, 1.0 + r() * 2.4, .3 + r() * 1.8], i * 3);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); root.userData.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xfff4e0, size: .012, transparent: true, opacity: .5, depthWrite: false })); scene.add(root.userData.dust);
    root.userData.X = X;
  });
}
// draw the alarm clock face: text like '6:00'; blink: colon on/off
function apartmentClock(A, txt, colon = true) {
  const c = A.root.userData.clockCanvas.getContext('2d'), w = 256, h = 128; c.fillStyle = '#140606'; c.fillRect(0, 0, w, h);
  c.font = 'bold 92px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3a0c0c'; c.fillText('8:88', w / 2, h / 2 + 4);
  c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff2a1a'; c.shadowBlur = 16; c.fillText(colon ? txt : txt.replace(':', ' '), w / 2, h / 2 + 4); c.shadowBlur = 0; A.root.userData.clockTex.needsUpdate = true;
}
// the laptop screen: an email to the police with the upload bar (s035), or dark
function apartmentLaptop(A, state, k = 0) {
  const c = A.root.userData.laptopCanvas.getContext('2d'), w = 512, h = 320;
  if (state === 'off') { c.fillStyle = '#05060a'; c.fillRect(0, 0, w, h); A.root.userData.laptopTex.needsUpdate = true; return; }
  c.fillStyle = '#eef1f6'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a3a5a'; c.fillRect(0, 0, w, 34); c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.fillText('New message', 14, 23);
  c.fillStyle = '#334'; c.font = '16px sans-serif'; c.fillText('To:  tips@citypolice.example', 14, 64); c.fillText('Subject:  Helix Dynamics - recording (urgent)', 14, 92);
  c.fillStyle = '#556'; c.font = '14px sans-serif'; ['I work at Helix Dynamics. Tonight on the 77th floor', 'I recorded the Director selling people to an alien', 'buyer. The video is attached. Please help.'].forEach((L, i) => c.fillText(L, 14, 130 + i * 22));
  c.fillStyle = '#dde3ee'; c.fillRect(14, 210, 300, 36); c.fillStyle = '#334'; c.fillText('VID_0412.mp4   184 MB', 24, 233);
  if (state === 'upload' || state === 'sent') { c.fillStyle = '#c8d0de'; c.fillRect(14, 262, 484, 18); c.fillStyle = '#2a6fd6'; c.fillRect(14, 262, 484 * (state === 'sent' ? 1 : k), 18);
    c.fillStyle = '#123'; c.font = 'bold 16px sans-serif'; c.fillText(state === 'sent' ? 'SENT ✓' : 'UPLOADING… ' + Math.round(k * 100) + '%', 14, 304); }
  if (state === 'sent') { c.fillStyle = '#2a9a4a'; c.beginPath(); c.arc(w - 60, 80, 34, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.moveTo(w - 76, 80); c.lineTo(w - 63, 94); c.lineTo(w - 42, 66); c.stroke(); }
  A.root.userData.laptopTex.needsUpdate = true;
}
