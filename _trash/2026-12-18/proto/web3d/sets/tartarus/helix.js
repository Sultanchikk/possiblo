// sets/tartarus/helix.js: the Helix tower interiors: helix_office (31st floor open plan at night, s015-s016), helix_top_floor
// (77th floor hall, s018, s027, s029, s031, s033) and director_office (s019-s028; c10 reuses the Director's look).
// helix_office clutter: rows of dark desks with monitor screensavers (the Helix logo drifting), chairs pushed in, cable trays,
// cubicle partitions with pinned memos, a water cooler, a dying plant, the wall clock 7:04 PM, floor-to-ceiling windows with
// the night city, ceiling grid with the lights off; HIS desk lit by a lamp: keyboard, mouse, mug, sticky notes, a photo frame.
// helix_top_floor clutter: polished marble floor (reflections), glass walls with frosted bands and the logo etched, a long hall
// with recessed light strips, the reception desk with a monitor, potted architectural plants, abstract art, a side door
// (security), the Director's double door ajar (a warm blade of light on the floor), the guard room monitor wall, emergency exit.
// director_office clutter: glass desk on steel trestles, a leather chair, the Broker's low seat, a hologram well in the desk,
// a wall of night city behind glass, a bar cart, a sculpture of the logo, warm desk lamp, cyan hologram spill.
function helixOfficeSet() {
  return SK.build('helix_office', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(81);
    B(14, 12, .05, mat(rep(T.carpet('#3a4250', 82), 6, 6), '#14181e'), [0, 0, -.025]); B(14, 12, .05, mat(rep(T.tiles('#c8ccd0', '#8a8e94', 8, 83), 6, 6), '#4a4e54'), [0, 0, 2.95]);
    const cityN = texCanvas(1024, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0a0e1a'); g2.addColorStop(1, '#1a2238'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) { const x = (i * 97) % w, bw = 20 + (i * 13) % 40, bh = 80 + (i * 61) % 300; c.fillStyle = '#0e1220'; c.fillRect(x, h - bh, bw, bh); c.fillStyle = '#e8c070'; for (let k = 0; k < 20; k++) if ((k * 7 + i) % 3 === 0) c.fillRect(x + 3 + (k % 4) * 5, h - bh + 6 + Math.floor(k / 4) * 14, 3, 5); } });
    sign(14, 3, cityN, V3(0, 6, 1.5), V3(0, -1, 0), true);
    for (let i = 0; i < 8; i++) B(.08, .08, 3, col('#2a2e36', '#0a0c10', null, .5), [-7 + i * 2, 5.95, 1.5], .003);
    B(.1, 12, 3, mat(T.plaster('#9aa0a8', 84), '#3a3e44'), [-7, 0, 1.5]); B(.1, 12, 3, mat(T.plaster('#9aa0a8', 84), '#3a3e44'), [7, 0, 1.5]); B(14, .1, 3, mat(T.plaster('#9aa0a8', 85), '#3a3e44'), [0, -6, 1.5]);
    const desk = mat(T.wood('#b8b4ac', 86, 2), '#4a4844'), leg = col('#4a4e56', '#14161a', null, .5), part = col('#5a6478', '#1a2030', null, .3);
    root.userData.screens = [];
    const ssTex = texCanvas(256, 160, (c, w, h) => { c.fillStyle = '#060a14'; c.fillRect(0, 0, w, h); helixLogo417(c, w * .62, h * .4, 26, '#3a5a8a'); });
    for (let row = 0; row < 3; row++) for (let k = 0; k < 4; k++) {
      const x = -4.5 + k * 2.6, y = -2.5 + row * 2.6, mine = row === 1 && k === 1;
      B(1.6, .8, .04, desk, [x, y, .74]); for (const [dx, dy] of [[-.75, -.35], [.75, -.35], [-.75, .35], [.75, .35]]) B(.04, .04, .72, leg, [x + dx, y + dy, .36], .002);
      B(1.6, .04, .5, part, [x, y + .42, .99], .003);
      const mon = new THREE.Group(); mon.position.set(x, y + .2, .76); scene.add(mon);
      const mb = new THREE.Mesh(new RoundedBoxGeometry(.56, .04, .34, 3, .01), col('#1a1c22', '#050608', null, .5)); mb.position.z = .3; mon.add(mb); mb.add(new THREE.Mesh(mb.geometry, inkMat(.004)));
      const st = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .14), col('#2a2c32', '#0a0a0c')); st.position.z = .07; mon.add(st);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(.52, .3), new THREE.MeshBasicMaterial({ map: mine ? null : ssTex, color: mine ? 0xffffff : 0xffffff, toneMapped: false })); scr.position.set(0, -.022, .3); scr.rotation.x = Math.PI / 2; scr.layers.enable(2); mon.add(scr); root.userData.screens.push(scr);
      if (mine) { root.userData.myScreen = scr; root.userData.myDesk = V3(x, y, .76); }
      const kb = B(.42, .14, .02, col('#2a2c32', '#0a0a0c', null, .4), [x, y - .12, .77], .002); if (mine) root.userData.keyboard = kb;
      const ch = new THREE.Group(); ch.position.set(x + (r() - .5) * .3, y - .6, 0); scene.add(ch); const seat = new THREE.Mesh(new RoundedBoxGeometry(.48, .46, .08, 3, .03), col('#2a2e3a', '#0a0c12')); seat.position.z = .48; ch.add(seat);
      const bk = new THREE.Mesh(new RoundedBoxGeometry(.46, .07, .55, 3, .03), col('#2a2e3a', '#0a0c12')); bk.position.set(0, -.22, .8); ch.add(bk); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .42, 8).rotateX(Math.PI / 2), leg); pole.position.z = .23; ch.add(pole); ch.rotation.z = (r() - .5) * .5;
      if (mine) root.userData.myChair = ch;
      if (r() < .5) { const memo = texCanvas(64, 64, (c) => { c.fillStyle = ['#f8e86a', '#8af0c8', '#f8a8c8'][k % 3]; c.fillRect(0, 0, 64, 64); c.fillStyle = '#333'; for (let q = 0; q < 4; q++) c.fillRect(8, 12 + q * 12, 30 + (q * 13) % 20, 3); }); sign(.08, .08, memo, V3(x + .4, y + .395, 1.05), V3(0, -1, 0)); }
    }
    // his desk: lamp, mug, sticky notes, photo, the folder lands here
    const md = root.userData.myDesk;
    const lampG = new THREE.Group(); lampG.position.set(md.x + .62, md.y + .2, .76); scene.add(lampG);
    const la = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .45, 8).rotateX(Math.PI / 2), col('#2a2c32', '#0a0a0c', null, .6)); la.position.z = .22; lampG.add(la);
    const lh = new THREE.Mesh(new THREE.ConeGeometry(.1, .14, 18, 1, true), col('#2a5a4a', '#0e2018', null, .6)); lh.material.side = THREE.DoubleSide; lh.position.set(-.08, -.1, .44); lh.rotation.x = -.6; lampG.add(lh);
    root.userData.deskLamp = new THREE.SpotLight(0xffd89a, 22, 4, .9, .6, 1.3); root.userData.deskLamp.position.set(md.x + .55, md.y + .1, 1.18); root.userData.deskLamp.target.position.set(md.x, md.y - .2, .76); root.userData.deskLamp.castShadow = true; scene.add(root.userData.deskLamp, root.userData.deskLamp.target);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(.04, .035, .1, 14).rotateX(Math.PI / 2), col('#e8e0d0', '#8a8070', null, .4)); mug.position.set(md.x - .55, md.y - .1, .81); scene.add(mug);
    for (let i = 0; i < 3; i++) { const nt = texCanvas(64, 64, (c) => { c.fillStyle = '#f8e86a'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#333'; c.font = 'bold 12px sans-serif'; c.fillText(['TPS!!', 'call HR', 'rent'][i], 6, 36); }); sign(.07, .07, nt, V3(md.x - .26 + i * .1, md.y + .17, 1.0), V3(0, -1, 0)); }
    root.userData.folder = (() => { const f = new THREE.Group(); scene.add(f); const fm = new THREE.Mesh(new RoundedBoxGeometry(.34, .25, .06, 3, .006), col('#c8a860', '#6a5020', null, .3)); f.add(fm); fm.add(new THREE.Mesh(fm.geometry, inkMat(.004)));
      const pages = new THREE.Mesh(new THREE.BoxGeometry(.32, .24, .05), col('#f4f2ec', '#9a988e')); pages.position.set(.006, 0, 0); f.add(pages); const stamp = texCanvas(128, 64, (c) => { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, 128, 64); c.strokeStyle = '#c8201a'; c.lineWidth = 5; c.strokeRect(4, 4, 120, 56); c.fillStyle = '#c8201a'; c.font = 'bold 22px sans-serif'; c.fillText('SIGN TONIGHT', 8, 42); });
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(.16, .08), new THREE.MeshBasicMaterial({ map: stamp, transparent: true })); sp.position.set(0, 0, .031); f.add(sp); return f; })();
    // wall clock 7:04 PM, the water cooler, a plant
    const clk = texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#0a0c10'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8f0ff'; c.font = 'bold 64px monospace'; c.textAlign = 'center'; c.fillText('7:04', w / 2 - 20, 70); c.font = 'bold 26px monospace'; c.fillText('PM', w - 34, 70); });
    root.userData.wallClock = sign(.9, .34, clk, V3(.4, 5.9, 2.5), V3(0, -1, 0), true); B(1.0, .06, .42, col('#1a1c22', '#050608'), [.4, 5.95, 2.5], .003);
    const wc = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .45, 16).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9ad0f0, transparent: true, opacity: .6 })); wc.position.set(6.3, -5.4, 1.25); scene.add(wc); B(.35, .35, 1.0, col('#e8eaee', '#8a8e96'), [6.3, -5.4, .5]);
    const pot = B(.35, .35, .4, col('#c8b8a0', '#6a5a48'), [6.3, 5.3, .2]); for (let i = 0; i < 6; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), col('#6a7a3a', '#2a3010', null, .2)); lf.scale.set(.4, 1, .25); lf.position.set(6.3 + (r() - .5) * .3, 5.3 + (r() - .5) * .3, .5 + r() * .3); lf.rotation.set(r(), r(), r()); scene.add(lf); }
    // ceiling grid off, emergency strip, faint city spill
    root.userData.hemi = new THREE.HemisphereLight(0x2a3a5a, 0x0a0a10, .5); scene.add(root.userData.hemi);
    const moon = new THREE.DirectionalLight(0x5a7ab0, .5); moon.position.set(0, 10, 6); scene.add(moon);
    for (const scr of root.userData.screens) { if (scr === root.userData.myScreen) continue; }
    const glow = new THREE.PointLight(0x5a8ae0, 1.2, 3, 1.8); glow.position.set(md.x, md.y - .1, 1.2); scene.add(glow); root.userData.screenGlow = glow;
  });
}
function helixTopSet() {
  return SK.build('helix_top_floor', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(91);
    // hall along +X: x -2..26, y -1.6..1.6; Director's door at the far end on the right wall (y = +1.6, x = 18); side door (security) at x = 9, y = -1.6
    const marble = mat(rep(T.marble('#e6e4e0', '#8a8680', 92, 4), 7, 1), '#7a7a80', { rim: .2 }); marble.transparent = true; marble.opacity = .95;   // matte floor, only a faint reflection marble.depthWrite = false;
    const refl = new Reflector(new THREE.PlaneGeometry(30, 3.2), { textureWidth: 1024, textureHeight: 256, color: 0x9a9aa0, clipBias: .003 }); refl.position.set(12, 0, -.004); refl.userData.mirror = true; scene.add(refl);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 3.2), marble); fl.position.set(12, 0, 0); scene.add(fl);
    B(30, 3.2, .05, col('#e8eaee', '#8a8e96'), [12, 0, 3.0]);
    for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(2.6, .06, .02), SK.glowM('#f4f8ff', 1.3)); st.position.set(-1 + i * 3.2, 0, 2.97); st.layers.enable(2); scene.add(st); }
    // glass walls with frosted bands and the etched logo; mullions
    const etch = texCanvas(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(235,242,250,.55)'; c.fillRect(0, h * .45, w, 60); helixLogo417(c, w / 2, h * .45 + 30, 40, 'rgba(160,175,200,.9)'); });
    for (const sd of [-1, 1]) for (let i = 0; i < 10; i++) { const x = -1 + i * 2.9;
      if (sd > 0 && x > 12.0 && x < 22.0) continue;                                          // the Director's office (its own set) docks here
      const gp = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.9), new THREE.MeshBasicMaterial({ color: 0xc8dcec, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide })); gp.position.set(x, sd * 1.6, 1.45); gp.rotation.x = Math.PI / 2; scene.add(gp);
      const eg = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.9), new THREE.MeshBasicMaterial({ map: etch, transparent: true, depthWrite: false, side: THREE.DoubleSide })); eg.position.set(x, sd * 1.595, 1.45); eg.rotation.x = Math.PI / 2; scene.add(eg);
      B(.06, .08, 3, col('#c8ccd4', '#4a4e56', null, .9), [x - 1.45, sd * 1.6, 1.5], .003); }
    // rooms behind the glass: dark offices with a desk each
    for (const sd of [-1, 1]) { B(sd > 0 ? 14 : 30, .1, 3, col('#4a5060', '#14161e'), [sd > 0 ? 5 : 12, sd * 4.5, 1.5]); for (let i = 0; i < 8; i++) { if (sd > 0 && i * 3.2 > 11) continue; B(1.4, .7, .05, col('#c8c4bc', '#4a4844'), [i * 3.2, sd * 3.2, .74]); B(.04, .6, .7, col('#2a2c32', '#0a0a0c'), [i * 3.2, sd * 3.2, .37]); } }
    B(.1, 3, 3, col('#4a5060', '#14161e'), [12.05, 3.05, 1.5]); B(4.5, .1, 3, col('#4a5060', '#14161e'), [24, 4.5, 1.5]); B(.1, 3, 3, col('#4a5060', '#14161e'), [21.9, 3.05, 1.5]);
    // reception, plants, art
    B(2.4, .7, 1.05, mat(rep(T.marble('#2a2c30', '#6a6e78', 93, 2), 2, 1), '#0a0a0c', { rim: .4 }), [1.5, -.85, .52]);
    const rmon = sign(.5, .3, texCanvas(256, 160, (c, w, h) => { c.fillStyle = '#0a1426'; c.fillRect(0, 0, w, h); helixLogo417(c, w / 2, h / 2, 34, '#5a8ac8'); }), V3(1.5, -.6, 1.3), V3(1, .3, 0), true);
    for (const x of [5, 13]) { const pot = B(.45, .45, .7, col('#2a2c30', '#0a0a0c', null, .5), [x, 1.25, .35]); for (let i = 0; i < 9; i++) { const lf = new THREE.Mesh(new THREE.ConeGeometry(.05, 1.1, 6), col('#3a5a3a', '#0e1a0e', null, .3)); lf.position.set(x + (r() - .5) * .2, 1.25 + (r() - .5) * .2, 1.1); lf.rotation.set((r() - .5) * .7, (r() - .5) * .7, 0); scene.add(lf); } }
    const art = texCanvas(512, 256, (c, w, h) => { c.fillStyle = '#e8e4dc'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8301e'; c.beginPath(); c.arc(w * .3, h * .5, 70, 0, 7); c.fill(); c.fillStyle = '#1a2236'; c.fillRect(w * .5, 40, 160, 160); c.strokeStyle = '#d8b040'; c.lineWidth = 10; c.beginPath(); c.moveTo(40, 220); c.lineTo(w - 40, 40); c.stroke(); });
    sign(2.4, 1.2, art, V3(-1.95, 0, 1.7), V3(1, 0, 0));
    B(.1, 3.2, 3, col('#d8dade', '#6a6e76'), [-2, 0, 1.5]);
    // side door (security) at x 9 on the left glass; the emergency exit at the far end x 26
    const sdG = new THREE.Group(); sdG.position.set(22.2, -1.58, 0); scene.add(sdG); root.userData.sideDoor = sdG;
    const sdp = new THREE.Mesh(new THREE.BoxGeometry(1.1, .06, 2.4), col('#5a6070', '#1a1e28', null, .5)); sdp.position.set(.55, 0, 1.2); sdG.add(sdp); sdp.add(new THREE.Mesh(sdp.geometry, inkMat(.006)));
    const secT = texCanvas(128, 64, (c) => { c.fillStyle = '#1a1e28'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#f0c040'; c.font = 'bold 22px sans-serif'; c.fillText('SECURITY', 6, 40); });
    const ss = new THREE.Mesh(new THREE.PlaneGeometry(.4, .2), new THREE.MeshBasicMaterial({ map: secT })); ss.position.set(.55, .035, 1.8); ss.rotation.x = Math.PI / 2; ss.rotation.set(-Math.PI / 2, Math.PI, 0); ss.rotation.set(Math.PI / 2, 0, 0); sdG.add(ss);
    B(.1, 3.2, 3, col('#3a3e48', '#101218'), [26, 0, 1.5]);
    const ex = new THREE.Group(); ex.position.set(25.94, -.55, 0); scene.add(ex); root.userData.exitDoor = ex;
    const exd = new THREE.Mesh(new THREE.BoxGeometry(.06, 1.1, 2.2), col('#5a6a5a', '#1a241a', null, .5)); exd.position.set(0, .55, 1.1); ex.add(exd); exd.add(new THREE.Mesh(exd.geometry, inkMat(.006)));
    const bar = new THREE.Mesh(new THREE.BoxGeometry(.08, .9, .06), col('#c8ccd4', '#4a4e56', null, .9)); bar.position.set(-.06, .55, 1.0); ex.add(bar);
    const exS = sign(.6, .22, texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#1a8a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 50px sans-serif'; c.fillText('EXIT', 70, 66); }), V3(25.92, 0, 2.55), V3(-1, 0, 0), true);
    // the Director's double door ajar at x 18.5 (right wall y = 1.6): two leaves, one open 12 degrees; a warm blade of light
    const dd = new THREE.Group(); dd.position.set(17.4, 1.6, 0); scene.add(dd); root.userData.dDoor = dd;
    const leafM = mat(rep(T.wood('#3a2418', 94, 1), 1, 2), '#120804', { rim: .5 });
    const leafA = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, 2.8), leafM); leafA.position.set(.6, 0, 1.4); dd.add(leafA); leafA.add(new THREE.Mesh(leafA.geometry, inkMat(.006)));
    root.userData.leafB = new THREE.Group(); root.userData.leafB.position.set(2.4, 0, 0); dd.add(root.userData.leafB);
    const leafB = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, 2.8), leafM); leafB.position.set(-.6, 0, 1.4); root.userData.leafB.add(leafB); leafB.add(new THREE.Mesh(leafB.geometry, inkMat(.006)));
    root.userData.leafB.rotation.z = -.9;
    for (const [x, gg] of [[1.12, dd], [-1.12, root.userData.leafB]]) { const h2 = new THREE.Mesh(new THREE.BoxGeometry(.04, .06, .5), col('#d8b860', '#6a5020', null, 1.2)); h2.position.set(gg === dd ? 1.12 : -1.12, -.08, 1.2); gg.add(h2); }
    B(.1, .3, 3, col('#c8ccd4', '#4a4e56'), [17.35, 1.6, 1.5]); B(.1, .3, 3, col('#c8ccd4', '#4a4e56'), [19.85, 1.6, 1.5]); B(2.6, .3, .2, col('#c8ccd4', '#4a4e56'), [18.6, 1.6, 2.9]);
    const blade = new THREE.Mesh(new THREE.PlaneGeometry(.3, 3.2), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending })); blade.position.set(19.3, 0, .006); blade.rotation.z = .25; scene.add(blade); root.userData.blade = blade;
    const warm = new THREE.SpotLight(0xffb060, 30, 8, .25, .5, 1.2); warm.position.set(19.4, 3.2, 1.6); warm.target.position.set(19.0, -1, 0); scene.add(warm, warm.target); root.userData.warm = warm;
    // the guard room monitor (IDENTIFIED) lives behind the side door; the scene paints it
    root.userData.monCanvas = document.createElement('canvas'); root.userData.monCanvas.width = 640; root.userData.monCanvas.height = 360; root.userData.monTex = new THREE.CanvasTexture(root.userData.monCanvas); root.userData.monTex.colorSpace = THREE.SRGBColorSpace;
    const gr = new THREE.Group(); gr.position.set(22.8, -3.4, 0); scene.add(gr); root.userData.guardRoom = gr;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const mon = new THREE.Mesh(new THREE.PlaneGeometry(.9, .52), new THREE.MeshBasicMaterial({ map: i === 1 && j === 0 ? root.userData.monTex : null, color: i === 1 && j === 0 ? 0x8a8a8a : 0x1a3a5a, toneMapped: false })); mon.position.set(-1 + i, -.8, 1.3 + j * .6); mon.rotation.x = -Math.PI / 2; mon.layers.enable(2); gr.add(mon);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(.96, .06, .58), col('#1a1c22', '#050608')); fr.position.set(-1 + i, -.84, 1.3 + j * .6); gr.add(fr); }
    root.userData.hemi = new THREE.HemisphereLight(0xe8f0ff, 0x6a6a74, .85); scene.add(root.userData.hemi);
    const key = new THREE.DirectionalLight(0xf2f6ff, .9); key.position.set(4, -6, 10); key.castShadow = true; key.shadow.mapSize.set(4096, 2048); Object.assign(key.shadow.camera, { left: -16, right: 16, top: 6, bottom: -6 }); key.target.position.set(12, 0, 0); scene.add(key, key.target);
    root.userData.alarm = new THREE.PointLight(0xff2a2a, 0, 14, 1.2); root.userData.alarm.position.set(14, 0, 2.6); scene.add(root.userData.alarm);
  });
}
function directorOfficeSet() {
  return SK.build('director_office', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(101);
    // room x -4..4, y 0..7; the doors at y = 0 (x 0..2.4 maps to the hall's door); the desk at y 4, the window wall at y = 7
    B(8, 7, .05, mat(rep(T.wood('#3a2a20', 102, 8), 3, 3), '#120a06', { rim: .3 }), [0, 3.5, -.025]); B(8, 7, .05, col('#2a2c30', '#0a0a0c'), [0, 3.5, 3.0]);
    const wallM = mat(rep(T.wood('#4a3428', 103, 2), 1, 1), '#160c06', { rim: .2 });
    B(.1, 7, 3, wallM, [-4, 3.5, 1.5]); B(.1, 7, 3, wallM, [4, 3.5, 1.5]); B(4, .1, 3, wallM, [-2, -.06, 1.5]); B(1.6, .1, 3, wallM, [3.2, -.06, 1.5]);   // front wall with the door gap x 0..2.4 (the hall's double door)
    const cityN = texCanvas(1024, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#060a16'); g2.addColorStop(1, '#1a2448'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { const x = (i * 71) % w, bw = 14 + (i * 13) % 30, bh = 40 + (i * 67) % 260; c.fillStyle = '#0a0e1c'; c.fillRect(x, h - bh, bw, bh); c.fillStyle = (i % 5) ? '#e8c070' : '#7ab8ff'; for (let k = 0; k < 16; k++) if ((k * 5 + i) % 3 === 0) c.fillRect(x + 2 + (k % 3) * 5, h - bh + 6 + Math.floor(k / 3) * 12, 2, 4); }
      c.fillStyle = 'rgba(120,160,255,.08)'; c.fillRect(0, h * .6, w, h * .4); });
    sign(8, 3.4, cityN, V3(0, 7.2, 1.7), V3(0, -1, 0), true);
    for (let i = 0; i < 5; i++) B(.08, .08, 3.4, col('#1a1c22', '#050608', null, .5), [-4 + i * 2, 7.0, 1.7], .003);
    // the glass desk on steel trestles, hologram well, lamp, the chair, the Broker's seat
    const glassTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, .03), new THREE.MeshBasicMaterial({ color: 0xa8d8e8, transparent: true, opacity: .35, depthWrite: false })); glassTop.position.set(0, 4, .76); scene.add(glassTop); root.userData.deskTop = glassTop;
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(glassTop.geometry), new THREE.LineBasicMaterial({ color: 0xd8f4ff })); glassTop.add(edge);
    const steel = col('#a8acb4', '#3a3e46', null, 1.0); for (const dx of [-1, 1]) { B(.06, .9, .06, steel, [dx * 1.0, 4, .72], .003); B(.06, .06, .72, steel, [dx * 1.0, 3.6, .36], .003); B(.06, .06, .72, steel, [dx * 1.0, 4.4, .36], .003); }
    const well = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .02, 32).rotateX(Math.PI / 2), SK.glowM('#3a9aa8', .6)); well.position.set(0, 4.05, .775); well.layers.enable(2); scene.add(well); root.userData.well = well;
    const lampG = new THREE.Group(); lampG.position.set(-.95, 4.3, .78); scene.add(lampG);
    const lb = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .03, 16).rotateX(Math.PI / 2), col('#c8a050', '#5a4010', null, 1)); lampG.add(lb);
    const ls = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .4, 8).rotateX(Math.PI / 2), col('#c8a050', '#5a4010', null, 1)); ls.position.z = .2; lampG.add(ls);
    const lsh = new THREE.Mesh(new THREE.CylinderGeometry(.1, .16, .16, 20, 1, true).rotateX(Math.PI / 2), SK.glowM('#ffe0a8', .95)); lsh.position.z = .45; lsh.material.side = THREE.DoubleSide; lsh.layers.enable(2); lampG.add(lsh);
    root.userData.lamp = new THREE.PointLight(0xffc880, 6, 4, 1.4); root.userData.lamp.position.set(-.95, 4.3, 1.2); scene.add(root.userData.lamp);
    const chair = new THREE.Group(); chair.position.set(0, 4.95, 0); scene.add(chair); root.userData.dChair = chair;
    const lth = col('#2a1a14', '#0a0402', '#1a0e08', .9);
    const seat = new THREE.Mesh(new RoundedBoxGeometry(.6, .6, .14, 4, .05), lth); seat.position.z = .48; chair.add(seat); seat.add(new THREE.Mesh(seat.geometry, inkMat(.005)));
    const back = new THREE.Mesh(new RoundedBoxGeometry(.62, .14, .85, 4, .06), lth); back.position.set(0, .3, .98); back.rotation.x = -.12; chair.add(back); back.add(new THREE.Mesh(back.geometry, inkMat(.005)));
    for (const sd of [-1, 1]) { const arm = new THREE.Mesh(new RoundedBoxGeometry(.08, .5, .08, 3, .03), lth); arm.position.set(sd * .32, .0, .7); chair.add(arm); }
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .4, 10).rotateX(Math.PI / 2), steel); base.position.z = .22; chair.add(base);
    const bseat = new THREE.Group(); bseat.position.set(1.2, 2.75, 0); scene.add(bseat); root.userData.bSeat = bseat;
    const bs = new THREE.Mesh(new RoundedBoxGeometry(.7, .7, .38, 4, .1), col('#5a5e6a', '#1a1c22', null, .6)); bs.position.z = .19; bseat.add(bs); bs.add(new THREE.Mesh(bs.geometry, inkMat(.005)));
    // bar cart, the logo sculpture, books
    const sculpt = new THREE.Group(); sculpt.position.set(-3.2, 6.2, 0); scene.add(sculpt);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, 1.0), col('#1a1a1e', '#050506', null, .5)); plinth.position.z = .5; sculpt.add(plinth);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 16), steel); orb.position.z = 1.3; sculpt.add(orb);
    for (const ph of [0, Math.PI]) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * Math.PI * 3 + ph; pts.push(V3((u - .5) * .7, Math.sin(a) * .22, 1.3 + Math.cos(a) * .22)); } const hx = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .012, 6), col('#d8b860', '#6a5020', null, 1.2)); sculpt.add(hx); }
    const cart = B(.8, .45, .05, col('#c8a050', '#5a4010', null, 1), [3.2, 5.8, .8]); B(.8, .45, .05, col('#c8a050', '#5a4010', null, 1), [3.2, 5.8, .3]);
    for (let i = 0; i < 4; i++) { const bt = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .28, 10).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: [0x6a3a1a, 0x2a4a2a, 0xc8a050, 0x8a1a1a][i], transparent: true, opacity: .8 })); bt.position.set(2.95 + i * .17, 5.8, .97); scene.add(bt); }
    for (let i = 0; i < 30; i++) B(.04 + r() * .03, .22, .28 + r() * .06, col(['#6a2a1a', '#1a2a4a', '#2a4a2a', '#8a7a5a'][i % 4], '#0a0a0a'), [-3.9 + .04 + (i % 15) * .06, 2.5 + Math.floor(i / 15) * .0, 1.0 + Math.floor(i / 15) * .5], .002);
    root.userData.hemi = new THREE.HemisphereLight(0x3a4a7a, 0x1a1008, .55); scene.add(root.userData.hemi);
    const key = new THREE.DirectionalLight(0xffd8a8, .7); key.position.set(-3, -2, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); key.target.position.set(0, 4, 0); scene.add(key, key.target);
    root.userData.holoLight = new THREE.PointLight(0x7ff3ff, 4, 4, 1.5); root.userData.holoLight.position.set(0, 4, 1.4); scene.add(root.userData.holoLight);
    const rimL = new THREE.DirectionalLight(0x6a9aff, .7); rimL.position.set(0, 10, 3); scene.add(rimL);
  });
}
