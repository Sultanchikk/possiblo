// sets/tartarus/shop.js: corner_shop (tartarus c02 s005-s007; the price tag flips back to 0.99 in c10_s063).
// Clutter list: a narrow grocery aisle under buzzing fluorescent tubes (one flickers); gondola shelves with cereal boxes, coffee
// jars, tins, noodle packs, gaps where stock ran out; mechanical flip price tags on the shelf rails (white digits on black
// flaps); the empty bread shelf with one crumb and a "SOLD OUT" card; a TV on a ceiling bracket (news: "SHORTAGE DAY 312");
// a hand-written "LIMIT 1 PER PERSON" sign; a cooler with a misted glass door; worn vinyl floor tiles with scuffs; a checkout
// counter with a card reader; a security mirror in the corner. Live: tube flicker, the TV, the cooler hum mist.
// Plan (m): aisle along +Y; shelf A on x = -0.9 (facing +X), shelf B on x = +0.9 (facing -X); aisle floor x -0.6..0.6, y 0..6.
function shopSet() {
  return SK.build('corner_shop', root => {
    const { T, mat, col, B, sign, rep } = SK, r = rng(51);
    B(4, 8, .05, mat(rep(T.tiles('#d8d4c8', '#8a867a', 8, 52), 4, 8), '#6a665a', { rim: .1 }), [0, 3, -.025]);
    B(4, 8, .05, mat(rep(T.plaster('#d8dadc', 53), 2, 4), '#7a7e82'), [0, 3, 2.85]);
    B(.1, 8, 2.9, mat(rep(T.plaster('#c8c2b0', 54), 2, 1), '#6a6656'), [-2, 3, 1.45]); B(.1, 8, 2.9, mat(rep(T.plaster('#c8c2b0', 54), 2, 1), '#6a6656'), [2, 3, 1.45]); B(4, .1, 2.9, mat(T.plaster('#c8c2b0', 55), '#6a6656'), [0, 7, 1.45]);
    // fluorescent tubes
    root.userData.tubes = [];
    for (let i = 0; i < 4; i++) { const tb = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.3, .04), SK.glowM('#f4fbff', 1.3)); tb.position.set(0, .8 + i * 1.7, 2.8); tb.layers.enable(2); scene.add(tb); root.userData.tubes.push(tb);
      B(.2, 1.36, .05, col('#d8dade', '#8a8c90'), [0, .8 + i * 1.7, 2.83], .003); }
    root.userData.lights = [0, 1, 2].map(i => { const l = new THREE.PointLight(0xeef6ff, 5, 5, 1.3); l.position.set(0, 1 + i * 2.2, 2.5); scene.add(l); return l; });
    scene.add(new THREE.HemisphereLight(0xe8f0ff, 0x7a7466, .7));
    // product painters
    const brands = [['CRUNCH O\'S', '#e8b02a', '#c8301e'], ['OAT RINGS', '#3a7ac8', '#f0e8d0'], ['CORN STARS', '#e8d03a', '#2a5a2a'], ['FIBRE+', '#8a5a2a', '#f8f0e0'], ['CHOCO BITS', '#5a2a1a', '#f0c040']];
    const box2 = (w, h, d, i, pos, rot = 0) => { const [n, a, b] = brands[i % brands.length], tx = texCanvas(128, 192, (c, ww, hh) => { c.fillStyle = a; c.fillRect(0, 0, ww, hh); c.fillStyle = b; c.font = 'bold 22px sans-serif'; c.save(); c.translate(ww / 2, 40); c.textAlign = 'center'; c.fillText(n, 0, 0); c.restore();
      c.beginPath(); c.arc(64, 120, 34, 0, 7); c.fillStyle = '#f8f0dc'; c.fill(); c.fillStyle = a; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(50 + (k * 13) % 30, 106 + (k * 7) % 28, 6, 0, 7); c.fill(); } c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, hh - 16, ww, 16); });
      const m = B(w, d, h, cel417('#ffffff', '#6a6a6a', null, .2, tx), pos, .004); m.rotation.z = rot; return m; };
    const jar = (pos, k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .16, 16).rotateX(Math.PI / 2), col(['#5a3a22', '#3a2416'][k % 2], '#1a0e06', null, .4)); m.position.set(...pos); scene.add(m);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(.058, .058, .03, 16).rotateX(Math.PI / 2), col('#c83a2a', '#5a1010', null, .6)); lid.position.set(pos[0], pos[1], pos[2] + .095); scene.add(lid);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(.057, .057, .07, 16, 1, true).rotateX(Math.PI / 2), col('#f0e4c8', '#9a8a6a')); lab.position.set(...pos); scene.add(lab); };
    const tin = (pos, c2) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .11, 14).rotateX(Math.PI / 2), col(c2, '#2a2a2a', null, .7)); m.position.set(...pos); scene.add(m); };
    root.userData.tagCanvas = []; root.userData.tagTex = [];
    for (const sd of [-1, 1]) {
      const sx = sd * .95, shelfM = col('#e8e8ea', '#8a8c94', null, .3), back = col('#c8ccd4', '#6a7078');
      B(.04, 6, 1.9, back, [sx + sd * .25, 3, .95]);
      for (let lv = 0; lv < 5; lv++) { const z = .12 + lv * .42; B(.5, 6, .03, shelfM, [sx, 3, z], .003);
        const rail = B(.02, 6, .05, col('#2a2c32', '#0a0a0e'), [sx - sd * .25, 3, z + .01], .002);
        for (let y = .2; y < 5.9; y += .0) { const kind = (Math.floor(y * 3) + lv * 7 + (sd > 0 ? 3 : 0)) % 9; let wdt = .12;
          if (sd < 0 && lv === 2 && y > 1.6 && y < 3.2) { y += .2; continue; }                  // the gap: bread shelf zone handled below
          if (kind < 4) { box2(.2, .3, wdt, kind + lv, [sx + sd * .02, y, z + .17], 0); wdt = .14; }
          else if (kind < 6) { jar([sx, y, z + .1], kind); wdt = .13; }
          else if (kind < 8) { for (let q = 0; q < 2; q++) tin([sx - sd * .05 + q * sd * .1, y, z + .07], ['#c83a3a', '#3a8a3a', '#e8c83a', '#3a5ac8'][(kind + q + lv) % 4]); wdt = .1; }
          else { y += .25; continue; }                                                           // a gap: stock ran out
          y += wdt + .01 + r() * .02; }
      }
    }
    // the bread shelf: empty, one crumb, a SOLD OUT card (shelf A, level 2, y 1.6..3.2)
    const crumb = new THREE.Mesh(new THREE.DodecahedronGeometry(.012), col('#d8a860', '#7a4a18')); crumb.position.set(-.9, 2.4, .99); scene.add(crumb); root.userData.crumb = crumb;
    for (let i = 0; i < 5; i++) { const dot = new THREE.Mesh(new THREE.CircleGeometry(.004 + r() * .004, 6), col('#c89858', '#7a4a18')); dot.position.set(-.9 + (r() - .5) * .2, 2.2 + r() * .4, .978); scene.add(dot); }
    const sold = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#fff4d8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c8301e'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#c8301e'; c.font = 'bold 54px sans-serif'; c.textAlign = 'center'; c.fillText('SOLD OUT', w / 2, 70); c.font = '20px sans-serif'; c.fillStyle = '#333'; c.fillText('bread · rolls · buns', w / 2, 104); });
    root.userData.soldSign = sign(.36, .18, sold, V3(-.68, 2.4, 1.2), V3(1, 0, 0));
    // mechanical flip price tags: one hero tag at eye level on shelf B (x .7, y 2.0, z 1.4), others small
    root.userData.heroTag = (() => { const g2 = new THREE.Group(); g2.position.set(.69, 2.0, 1.41); scene.add(g2);
      const hous = new THREE.Mesh(new RoundedBoxGeometry(.03, .2, .08, 3, .008), col('#1a1a1e', '#050506', null, .6)); g2.add(hous); hous.add(new THREE.Mesh(hous.geometry, inkMat(.003)));
      const cv2 = document.createElement('canvas'); cv2.width = 512; cv2.height = 200; const tx = new THREE.CanvasTexture(cv2); tx.colorSpace = THREE.SRGBColorSpace;
      const face = new THREE.Mesh(new THREE.PlaneGeometry(.19, .074), new THREE.MeshBasicMaterial({ map: tx })); face.rotation.set(Math.PI / 2, -Math.PI / 2, 0, 'ZXY'); face.rotation.set(0, -Math.PI / 2, 0); face.up.set(0, 0, 1); face.position.set(-.016, 0, 0); g2.add(face); face.lookAt(V3(-1, 2.0, 1.41));
      return { g: g2, cv: cv2, tx }; })();
    for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, y = .4 + (i >> 1) * .8, z = .14 + (i % 3) * .42; const tg = texCanvas(128, 48, (c, w, h) => { c.fillStyle = '#16161a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0f0f0'; c.font = 'bold 34px monospace'; c.fillText((2 + (i * 7) % 9) + '.' + (10 + (i * 37) % 89), 6, 36); });
      sign(.08, .03, tg, V3(sd * .69, y, z + .01), V3(-sd, 0, 0)); }
    // the limit sign, cooler with mist, TV bracket (the scene sets the TV screen texture), security mirror, checkout
    const lim = texCanvas(256, 160, (c, w, h) => { c.fillStyle = '#fffbe8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; c.font = 'bold 40px "Comic Sans MS", cursive'; c.textAlign = 'center'; c.fillText('LIMIT 1', w / 2, 62); c.fillText('PER PERSON', w / 2, 112); c.strokeStyle = '#c83030'; c.lineWidth = 5; c.beginPath(); c.moveTo(30, 130); c.lineTo(226, 126); c.stroke(); });
    root.userData.limitSign = sign(.4, .25, lim, V3(.69, 3.3, 1.75), V3(-1, 0, 0));
    const cool = new THREE.Mesh(new THREE.BoxGeometry(1.4, .7, 2), col('#c8d4dc', '#5a6670', null, .4)); cool.position.set(0, 6.6, 1); scene.add(cool);
    const coolG = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshBasicMaterial({ color: 0xcfe6f4, transparent: true, opacity: .45 })); coolG.position.set(0, 6.24, 1.05); coolG.rotation.x = Math.PI / 2; scene.add(coolG);
    const coolL = new THREE.PointLight(0xbfe8ff, 2, 2, 1.5); coolL.position.set(0, 6.3, 1.4); scene.add(coolL);
    root.userData.tvCanvas = document.createElement('canvas'); root.userData.tvCanvas.width = 640; root.userData.tvCanvas.height = 360;
    root.userData.tvTex = new THREE.CanvasTexture(root.userData.tvCanvas); root.userData.tvTex.colorSpace = THREE.SRGBColorSpace;
    const tv = new THREE.Group(); tv.position.set(.6, 1.5, 2.3); scene.add(tv); root.userData.tv = tv;
    const tvb = new THREE.Mesh(new RoundedBoxGeometry(.12, .9, .54, 3, .02), col('#1a1a1e', '#050506', null, .6)); tv.add(tvb); tvb.add(new THREE.Mesh(tvb.geometry, inkMat(.004)));
    root.userData.tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(.84, .47), new THREE.MeshBasicMaterial({ map: root.userData.tvTex, toneMapped: false })); root.userData.tvScreen.position.set(-.062, 0, 0); root.userData.tvScreen.rotation.set(Math.PI / 2, 0, -Math.PI / 2, 'ZXY'); tv.add(root.userData.tvScreen);
    tv.rotation.z = -1.95;
    const arm = B(.05, .05, .5, col('#2a2a2e', '#0a0a0c'), [.62, 1.5, 2.65], .003);
    const smir = new THREE.Mesh(new THREE.SphereGeometry(.25, 20, 12, 0, Math.PI), col('#9aa4b0', '#2a3038', null, 1.2)); smir.position.set(1.9, 6.9, 2.5); smir.rotation.x = Math.PI / 2; scene.add(smir);
    B(1.2, .6, 1.0, mat(T.wood('#6a5040', 56, 3), '#2a1a10'), [-1.3, .3, .5]); B(.2, .14, .06, col('#2a2a30', '#0a0a0e', null, .6), [-1.2, .3, 1.03], .003);
  });
}
function shopTag(S, txt, flip = 0) {   // the hero price tag: txt like '6.49'; flip 0..1 = a flap mid-fall on the last digit
  const { cv: c2, tx } = S.root.userData.heroTag, c = c2.getContext('2d'), w = 512, h = 200; c.fillStyle = '#0c0c0e'; c.fillRect(0, 0, w, h);
  const ch = txt.split(''); let x = 24;
  for (const k of ch) { if (k === '.') { c.fillStyle = '#f2f2f2'; c.beginPath(); c.arc(x + 10, h - 34, 12, 0, 7); c.fill(); x += 34; continue; }
    c.fillStyle = '#1e1e22'; c.fillRect(x, 16, 100, h - 32); c.fillStyle = '#f4f4f4'; c.font = 'bold 150px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k, x + 50, h / 2 + 6);
    c.fillStyle = '#000'; c.fillRect(x, h / 2 - 2, 100, 4); x += 112; }
  if (flip > 0) { const fx = 24 + 112 * (ch.filter(k => k !== '.').length - 1) + 34, sq = Math.cos(flip * Math.PI); c.save(); c.translate(fx + 50, h / 2); c.scale(1, Math.abs(sq) * .5); c.fillStyle = '#2a2a30'; c.fillRect(-50, sq > 0 ? -84 : 0, 100, 84); c.restore(); }
  tx.needsUpdate = true;
}
