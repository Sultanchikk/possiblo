// sets/temple_dining.js: temple_dining (the temple kitchen + dining room) and temple_corridor (the long wooden corridor of rooms) for monk_crush
// c08 onward (BIBLE §4). Lead, 2026-12-17. Include sets/tartarus/kit.js first. Generic, no real script: signs carry abstract strokes or English.
//
// temple_dining clutter list: dark plank floor with straw mats along the table; a LONG LOW TABLE (x 1..7 at y 2.4) with flat floor cushions
//   both sides (6 + 6), bowls, chopstick rests, a teapot, a pickle dish; at the back (y 4.6) Grandma Mori's serving counter with a giant pot
//   on a gas ring (steam), the RICE COOKER (lid opens, steam burst), a ladle rack, and behind her spot the SHELF OF FORTY BOWLS (8 x 5, white
//   with a blue rim, gleaming); a serving HATCH in the right wall that looks onto the courtyard (gravel, the maple); paper lanterns over the
//   table; a side table with an OLD LAPTOP (the website: canvas screen, header photo, SUBSCRIBE button + bell, cursor); a calendar; a
//   wall clock; brooms; a water jar; posts and beams, plaster panels with stains, a high window with a sun shaft.
//   Live: steam from pot and cooker, lantern sway, the hatch view's maple leaves, the laptop screen.
// temple_corridor clutter list: a long polished corridor along X (0..12, y 0..2); on +Y a row of sliding paper doors with room numbers
//   (1-8, wooden plaques), one door half open on Yuna's room (futon, a rubber duck on the shelf); on -Y the open veranda: wooden rail, a
//   garden (moss, stones, a stone lantern, bamboo), the morning light raking in; hanging lanterns; shoes on a step; a broom; a bell cord.
//   Live: light shafts with dust, the bamboo sways.
function buildTempleDining() {
  const PI = Math.PI, R = rng(8101), S = { lid: 0, screen: 'blank', click: 0, cursor: [0, 0], photo: null };
  const api = SK.build('temple_dining', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 8, Y = 5, H = 3.0;
    const floorM = mat(rep(T.wood('#5a3a22', 8102, 10), 3, 2), '#1e1006', { rim: .3 });
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X, Y, .05, mat(rep(T.wood('#3a2614', 8103, 6), 2, 2), '#120a04'), [X / 2, Y / 2, H + .025]);
    const plaster = mat(rep(T.plaster('#e0d4bc', 8104), 2, 1), '#7a6a50', { mid: '#b0a080' }), post = mat(rep(T.wood('#3a2414', 8105, 2), 1, 2), '#100804', { rim: .3 });
    B(.12, Y, H, plaster, [-.06, Y / 2, H / 2]); B(X, .12, H, plaster, [X / 2, Y + .06, H / 2]);
    B(.12, 1.6, H, plaster, [X + .06, .8, H / 2]); B(.12, 1.6, H, plaster, [X + .06, 4.2, H / 2]); B(.12, 1.8, 1.0, plaster, [X + .06, 2.5, .5]); B(.12, 1.8, .9, plaster, [X + .06, 2.5, 2.55]);   // the hatch opening y 1.6..3.4, z 1.0..2.1
    B(.06, 1.9, .06, post, [X - .02, 2.5, 1.0], .004); B(.08, 1.9, .06, post, [X - .02, 2.5, 2.1], .004);
    for (const x of [0, 2, 4, 6, 8]) B(.14, .14, H, post, [x, Y - .05, H / 2], .005);   // open front (film set): no posts on y 0
    B(X, .16, .16, post, [X / 2, Y - .05, H - .1], .005); B(.16, Y, .16, post, [4, Y / 2, H - .08], .005);
    // straw mats along the table and the long low table with cushions both sides
    const matT = texCanvas(256, 512, (c, w, h) => { const r = rng(8106); c.fillStyle = '#c8b47a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(90,70,30,${.06 + r() * .08})`; c.fillRect(0, y, w, 1.5); } c.fillStyle = '#1e1e1a'; c.fillRect(0, 0, 10, h); c.fillRect(w - 10, 0, 10, h); });
    for (let i = 0; i < 6; i++) B(.9, 1.8, .03, mat(matT, '#6a5a30'), [1.45 + i * .95, 2.4, .015], .003);
    const tableM = mat(rep(T.wood('#7a4a26', 8107, 3), 2, 1), '#2a1406', { rim: .5 });
    B(6.2, .72, .05, tableM, [4.0, 2.4, .34], .006); for (const x of [1.05, 6.95]) for (const y of [2.1, 2.7]) B(.07, .07, .32, post, [x, y, .16], .004);
    const cush = [col('#4a5a8a', '#141a34', '#2e3a62', .3), col('#7a3a3a', '#2a0e0e', '#542424', .3)];
    for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const c = M(new RoundedBoxGeometry(.48, .48, .07, 3, .03), cush[(i + (sd > 0 ? 1 : 0)) % 2], .004); c.position.set(1.5 + i * 1.0, 2.4 + sd * .68, .05); }
    // table setting: bowls, chopstick rests, a teapot and a pickle dish
    const bowlM = col('#f4f0e6', '#9a948a', null, .5), rimM = col('#3a6ac0', '#10204a');
    const mkBowl = (x, y, z, s = 1) => { const b = M(new THREE.CylinderGeometry(.065 * s, .04 * s, .055 * s, 18, 1, true).rotateX(PI / 2), bowlM, .003); b.material.side = THREE.DoubleSide; b.position.set(x, y, z + .028 * s);
      const rr = M(new THREE.TorusGeometry(.065 * s, .004, 6, 20), rimM, .001); rr.position.set(x, y, z + .055 * s); return b; };
    for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) if (!(i === 2 || i === 3)) { mkBowl(1.5 + i * 1.0, 2.4 + sd * .22, .365); B(.2, .01, .01, col('#c8a070', '#5a3a14'), [1.5 + i * 1.0 + .12, 2.4 + sd * .3, .37], .001); }
    const pot = M(geo(...ellipGeo(.07, .07, .06, 18, 10)), col('#2a3a2a', '#0a140a', null, .6), .004); pot.position.set(2.4, 2.4, .42);
    const pickle = M(new THREE.CylinderGeometry(.06, .05, .02, 16), col('#c84a3a', '#5a140a'), .002); pickle.rotation.x = PI / 2; pickle.position.set(5.6, 2.4, .375);
    // the serving counter at the back with the giant pot, gas ring, rice cooker; the ladle rack
    B(3.2, .6, .9, mat(rep(T.wood('#6a4428', 8108, 3), 2, 1), '#24140a', { rim: .3 }), [4.3, 4.6, .45], .006);
    const bigPot = M(new THREE.CylinderGeometry(.28, .26, .38, 24), col('#7a7e86', '#2a2e36', '#555a62', 1.0), .006); bigPot.rotation.x = PI / 2; bigPot.position.set(3.4, 4.55, 1.09);
    const ring = M(new THREE.TorusGeometry(.2, .02, 6, 20), col('#2a2a2e', '#0a0a0c'), .002); ring.position.set(3.4, 4.55, .905);
    const flame = new THREE.PointLight(0x5a8aff, 1.4, 2, 1.6); flame.position.set(3.4, 4.4, .95); scene.add(flame);
    const cooker = M(new RoundedBoxGeometry(.34, .32, .28, 4, .08), col('#f2efe8', '#9a968c', '#d0ccc2', .6), .005); cooker.position.set(4.7, 4.55, 1.04);
    const lid = new THREE.Group(); lid.position.set(4.7, 4.71, 1.18); scene.add(lid); const lidM = M(new THREE.CylinderGeometry(.15, .16, .04, 20).rotateX(PI / 2), col('#e8e4da', '#8a867c'), .004); lidM.position.set(0, -.16, .02); lid.add(lidM);
    for (let i = 0; i < 4; i++) { const l = M(new THREE.CylinderGeometry(.008, .008, .3, 6), col('#c8ccd4', '#5a606c', null, 1.2), .002); l.position.set(2.5 + i * .12, 4.95, 1.65); }
    // the SHELF OF FORTY BOWLS behind her serving spot (x 5.2..6.6 on the back wall): 8 columns x 5 stacks, gleaming
    const shelfM = mat(rep(T.wood('#5a3a20', 8109, 2), 1, 1), '#1a0e04', { rim: .3 });
    for (let r2 = 0; r2 < 5; r2++) B(1.5, .32, .03, shelfM, [5.95, 4.84, 1.05 + r2 * .26], .003);
    for (const x of [5.2, 6.7]) B(.03, .32, 1.35, shelfM, [x, 4.84, 1.7], .003);
    for (let r2 = 0; r2 < 5; r2++) for (let c = 0; c < 8; c++) mkBowl(5.3 + c * .18, 4.8, 1.065 + r2 * .26, .9);
    // hanging paper lanterns over the table, a side table with the OLD LAPTOP, a wall clock, a calendar, a water jar, brooms
    const lanterns = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.position.set(2 + i * 2, 2.4, H - .05); scene.add(g); const cord = M(new THREE.CylinderGeometry(.004, .004, .5, 4).rotateX(PI / 2), col('#2a2a2a', '#0a0a0a'), 0); cord.position.z = -.25; g.add(cord);
      const lb = new THREE.Mesh(geo(...ellipGeo(.16, .16, .22, 20, 12)), SK.glowM('#ffd9a0', 1.0)); lb.position.z = -.68; lb.layers.enable(2); g.add(lb); const ll = new THREE.PointLight(0xffc880, 3.2, 4.5, 1.6); ll.position.z = -.75; g.add(ll); lanterns.push(g); }
    B(.6, .4, .5, shelfM, [.5, 4.5, .25], .004);
    const laptop = new THREE.Group(); laptop.position.set(.5, 4.45, .5); scene.add(laptop); const base = M(new THREE.BoxGeometry(.34, .24, .02), col('#3a3c42', '#101114', null, .5), .003); base.position.z = .01; laptop.add(base);
    const scrC = document.createElement('canvas'); scrC.width = 512; scrC.height = 320; const scrT = new THREE.CanvasTexture(scrC);
    const lidL = new THREE.Group(); lidL.position.set(0, .12, .02); lidL.rotation.x = .25; laptop.add(lidL); const back = M(new THREE.BoxGeometry(.34, .015, .22), col('#3a3c42', '#101114', null, .5), .003); back.position.set(0, 0, .11); lidL.add(back);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.31, .19), new THREE.MeshBasicMaterial({ map: scrT, color: 0xb8b8b8 })); scr.position.set(0, -.009, .11); scr.rotation.x = PI / 2; lidL.add(scr);
    const clockT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 24); c.moveTo(64, 64); c.lineTo(94, 70); c.stroke(); });
    sign(.3, .3, clockT, V3(2.0, Y - .01, 2.3), V3(0, -1, 0));
    const jar = M(new THREE.CylinderGeometry(.18, .14, .5, 20).rotateX(PI / 2), col('#6a4a3a', '#2a160e', null, .5), .004); jar.position.set(7.5, 4.5, .25);
    for (let i = 0; i < 2; i++) { const br = M(new THREE.CylinderGeometry(.015, .015, 1.3, 6).rotateX(PI / 2), col('#c8a060', '#5a3a14'), .002); br.position.set(.2 + i * .1, .25, .65); br.rotation.y = .15; }
    // the hatch view: the courtyard plate behind the right wall (gravel, maple, the far wall), lit
    const yardT = texCanvas(512, 384, (c, w, h) => { const r = rng(8110); const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#b8d4ec'); g2.addColorStop(1, '#f0e6cc'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8a7a64'; c.fillRect(0, h * .45, w, h * .2); c.fillStyle = '#d8d0bc'; c.fillRect(0, h * .65, w, h * .35); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,110,90,${r() * .3})`; c.fillRect(r() * w, h * .65 + r() * h * .35, 2, 1); }
      c.fillStyle = '#5a3a20'; c.fillRect(w * .62, h * .2, 14, h * .5); for (let i = 0; i < 120; i++) { c.fillStyle = ['#d8402a', '#e86a30', '#b82a1a'][i % 3]; c.beginPath(); c.arc(w * .63 + (r() - .5) * 220, h * .2 + (r() - .5) * 120, 8 + r() * 10, 0, 7); c.fill(); } });
    sign(3.4, 2.4, yardT, V3(X + 1.6, 2.5, 1.6), V3(-1, 0, 0), true);
    const sun = new THREE.DirectionalLight(0xfff0d0, 1.0); sun.position.set(12, 1, 5); sun.target.position.set(4, 2.4, 0); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); scene.add(sun, sun.target);
    scene.add(new THREE.HemisphereLight(0xfff0d8, 0x4a3420, .5));
    const steam = []; for (let i = 0; i < 10; i++) { const s2 = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: SK.T.plaster ? texCanvas(64, 64, (c, w, h) => { const g2 = c.createRadialGradient(32, 32, 2, 32, 32, 30); g2.addColorStop(0, 'rgba(255,255,255,.5)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }) : null, transparent: true, depthWrite: false })); scene.add(s2); steam.push(s2); }
    return { lid, lanterns, scrC, scrT, steam, laptop };
  });
  function drawScreen(t) {
    const c = api.scrC.getContext('2d'); c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 512, 320); c.fillStyle = '#7a2a1a'; c.fillRect(0, 0, 512, 30); c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.fillText('TEMPLE OF THE THOUSAND STEPS', 14, 21);
    if (S.photo) { c.drawImage(S.photo, 20, 42, 472, 180); } else { c.fillStyle = '#c8d8e8'; c.fillRect(20, 42, 472, 180); c.fillStyle = '#5a6a7a'; c.font = '16px sans-serif'; c.fillText('photo', 230, 135); }
    const bx = 196, by = 244, k = 1 - .12 * Math.sin(Math.min(1, S.click) * PI); c.save(); c.translate(bx + 60, by + 20); c.scale(k, k); c.fillStyle = S.click > 0 ? '#a8100c' : '#e0201a'; c.beginPath(); c.roundRect(-60, -20, 120, 40, 8); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.fillText('SUBSCRIBE', 0, 6); c.restore();
    c.fillStyle = '#e0b030'; c.beginPath(); c.moveTo(338, 256); c.quadraticCurveTo(338, 240, 350, 240); c.quadraticCurveTo(362, 240, 362, 256); c.lineTo(366, 262); c.lineTo(334, 262); c.closePath(); c.fill();
    const [cx, cy] = S.cursor; c.fillStyle = '#111'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy + 22); c.lineTo(cx + 6, cy + 16); c.lineTo(cx + 14, cy + 16); c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
    api.scrT.needsUpdate = true; }
  function live(t) {
    api.lanterns.forEach((g, i) => { g.rotation.x = .02 * Math.sin(t * 1.1 + i); g.rotation.y = .02 * Math.sin(t * .9 + i * 2); });
    api.lid.rotation.x = -S.lid * 1.4;
    api.steam.forEach((s2, i) => { const src = i < 6 ? V3(3.4, 4.55, 1.3) : V3(4.7, 4.55, 1.2), ph = ((t * .35 + i * .17) % 1), burst = i >= 6 ? .3 + S.lid : 1; s2.position.copy(src).add(V3(.08 * Math.sin(i * 2.1 + t), .05 * Math.cos(i), ph * .9 * burst));
      s2.scale.setScalar(.6 + ph * 1.4); s2.material.opacity = Math.sin(ph * PI) * .55 * (i >= 6 ? Math.min(1, .2 + S.lid * 1.5) : 1); s2.quaternion.copy(cam.quaternion); });
    drawScreen(t); }
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#120c06'); scene.fog = new THREE.Fog(hex('#120c06'), 10, 26); }, live,
    lidOpen(k) { S.lid = k; }, screen(o) { Object.assign(S, o); },
    anchors: { table: V3(4, 2.4, .37), seatN: i => V3(1.5 + i * 1.0, 3.08, .085), seatS: i => V3(1.5 + i * 1.0, 1.72, .085), serve: V3(5.95, 4.15, 0), pot: V3(3.4, 4.55, 1.28), cooker: V3(4.7, 4.55, 1.2), shelf: V3(5.95, 4.8, 1.6), hatch: V3(8, 2.5, 1.5), laptop: V3(.5, 4.45, .62) },
    cams: { wide: [V3(4, -.4, 1.7), V3(4, 3.0, .6), 26], shelf: [V3(5.95, 3.2, 1.5), V3(5.95, 4.8, 1.55), 40] } };
}
function buildTempleCorridor() {
  const PI = Math.PI, R = rng(8201);
  const api = SK.build('temple_corridor', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const L = 12, W = 2, H = 2.7;
    B(L, W, .05, mat(rep(T.wood('#6a4424', 8202, 8), 6, 1), '#1e1006', { rim: .7 }), [L / 2, W / 2, -.025]);
    B(L, W + 1.2, .05, mat(rep(T.wood('#3a2614', 8203, 6), 4, 1), '#120a04'), [L / 2, W / 2 - .6, H + .025]);
    const post = mat(rep(T.wood('#3a2414', 8204, 2), 1, 2), '#100804', { rim: .3 }), plaster = mat(rep(T.plaster('#e4d8c0', 8205), 3, 1), '#7a6a50');
    B(L, .1, .5, plaster, [L / 2, W + .05, H - .25]);
    // the sliding paper doors with numbered plaques along +Y; door 5 (Yuna's) half open on her room
    const shojiT = texCanvas(256, 512, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a3020'; c.lineWidth = 6; for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } });
    const shojiM = cel417('#ffffff', '#b0a080', null, .1, shojiT);
    const doors = [];
    for (let i = 0; i < 8; i++) { const x0 = .3 + i * 1.45;
      for (const k of [0, 1]) { const d = M(new THREE.BoxGeometry(.7, .03, 2.15), shojiM, .004); d.position.set(x0 + .35 + k * .7, W + .02 - k * .03, 1.075); doors.push(d); }
      B(.1, .1, H, post, [x0, W, H / 2], .005);
      const pq = texCanvas(64, 96, (c, w, h) => { c.fillStyle = '#c8a060'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2410'; c.lineWidth = 4; c.strokeRect(3, 3, w - 6, h - 6); c.fillStyle = '#2a1408'; c.font = 'bold 48px serif'; c.textAlign = 'center'; c.fillText(String(i + 1), w / 2, 66); });
      sign(.1, .15, pq, V3(x0 + .72, W - .01, 2.3), V3(0, -1, 0)); }
    B(.1, .1, H, post, [L, W, H / 2], .005);
    // the room behind door 5 (Yuna's): a futon, a shelf with a rubber duck
    B(1.4, 1.6, .05, mat(rep(T.wood('#c8b47a', 8206, 4), 1, 1), '#6a5a30'), [6.8, W + .85, .02]);
    B(.9, 1.2, .08, col('#e8dcd0', '#8a8070', null, .3), [6.8, W + .9, .07], .004); B(.9, .5, .1, col('#d08aa0', '#6a2a3a', null, .3), [6.8, W + .5, .12], .004);
    B(.6, .2, .03, post, [7.2, W + 1.6, 1.2], .002); const duck = M(geo(...ellipGeo(.05, .045, .04, 14, 10)), col('#ffd23a', '#a07010', null, .4), .004); duck.position.set(7.2, W + 1.6, 1.26);
    const dh = M(geo(...ellipGeo(.03, .03, .03, 12, 8)), col('#ffd23a', '#a07010', null, .4), .003); dh.position.set(7.24, W + 1.6, 1.32);
    B(.12, 1.6, H, plaster, [7.55, W + .8, H / 2]); B(.12, 1.6, H, plaster, [6.05, W + .8, H / 2]); B(1.5, .1, H, plaster, [6.8, W + 1.65, H / 2]);
    const roomL = new THREE.PointLight(0xffd8a8, 1.2, 2.5, 1.6); roomL.position.set(6.8, W + .9, 1.8); scene.add(roomL);
    // the veranda on -Y: rail, posts, the garden plate (moss, stones, a stone lantern, bamboo)
    for (let i = 0; i <= 8; i++) B(.1, .1, H, post, [i * 1.5, -.05, H / 2], .005);
    B(L, .06, .06, post, [L / 2, -.05, .75], .003); B(L, .04, .04, post, [L / 2, -.05, .4], .003);
    const gardenT = texCanvas(1024, 384, (c, w, h) => { const r = rng(8207); const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#cfe4d0'); g2.addColorStop(1, '#5a7a4a'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${40 + r() * 40},${90 + r() * 60},${40 + r() * 30},.9)`; const x = r() * w; c.fillRect(x, 0, 6, h * .75); for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(x + 10, r() * h * .7, 18, 4, -.4, 0, 7); c.fill(); } }
      c.fillStyle = '#4a6a3a'; c.fillRect(0, h * .72, w, h * .28); for (let i = 0; i < 9; i++) { c.fillStyle = '#8a8a82'; c.beginPath(); c.ellipse(r() * w, h * .82 + r() * 30, 30 + r() * 30, 14, 0, 0, 7); c.fill(); }
      c.fillStyle = '#9a968a'; c.fillRect(w * .4, h * .45, 30, 90); c.fillRect(w * .4 - 25, h * .42, 80, 20); c.fillStyle = '#ffd890'; c.fillRect(w * .4 + 5, h * .48, 20, 18); });
    sign(L, 2.6, gardenT, V3(L / 2, -2.2, 1.2), V3(0, 1, 0), true);
    const lantern = []; for (let i = 0; i < 4; i++) { const lb = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .3, 16).rotateX(PI / 2), SK.glowM('#ffd9a0', .9)); lb.position.set(1.5 + i * 3, 1.0, H - .35); scene.add(lb); lb.layers.enable(2); lantern.push(lb);
      const ll = new THREE.PointLight(0xffc880, 1.6, 3.5, 1.6); ll.position.set(1.5 + i * 3, 1.0, H - .5); scene.add(ll); }
    const sun = new THREE.DirectionalLight(0xfff0d0, 1.3); sun.position.set(3, -6, 4); sun.target.position.set(6, 1, 0); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(sun, sun.target);
    scene.add(new THREE.HemisphereLight(0xe8f0ff, 0x4a3420, .5));
    for (let i = 0; i < 5; i++) { const sh = M(new RoundedBoxGeometry(.11, .26, .06, 2, .02), col(['#2a2a30', '#6a3a2a', '#c8c0b0'][i % 3], '#0a0a0c'), .003); sh.position.set(.4 + i * .16, .25, .03); }
    return { doors };
  });
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#cfe4d0'); scene.fog = new THREE.Fog(hex('#cfe4d0'), 12, 30); }, live(t) {},
    anchors: { door: i => V3(.65 + i * 1.45, 1.75, 0), yunaRoom: V3(6.8, 2.6, 0) }, cams: { long: [V3(.4, .5, 1.5), V3(11, 1.3, 1.0), 26] } };
}
// temple_abbot_room (c11): the abbot's small night room. Clutter list: tatami floor (6 mats with black binding), plaster walls with a dark
//   wainscot, an alcove (tokonoma) with a hanging scroll of abstract strokes and a small vase with one branch, a low writing desk with an
//   inkstone, a brush stand, a water dropper, the red seal on a little dish, a stack of scrolls; a paper floor lamp (andon) whose colour the
//   scene can tint (the blush turns it pink); two flat cushions; an open sliding door on +X onto the dark corridor (lantern far away); a
//   moon window with a pine silhouette. Live: the lamp flame flickers.
// Plan: room x 0..3.6, y 0..3.6; the abbot kneels at (1.2, 1.8) facing +X; Kirito kneels at (2.3, 1.8) facing -X; the door at x 3.6,
//   y 1.3..2.3 (the scroll unrolls out of it along +X into the corridor floor that continues to x 9).
function buildAbbotRoom() {
  const PI = Math.PI, S = { tint: 0 };
  const api = SK.build('temple_abbot_room', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 3.6, Y = 3.6, H = 2.5;
    const matT = texCanvas(256, 512, (c, w, h) => { const r = rng(8301); c.fillStyle = '#c8b47a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(90,70,30,${.06 + r() * .08})`; c.fillRect(0, y, w, 1.5); } c.fillStyle = '#1e1e1a'; c.fillRect(0, 0, 10, h); c.fillRect(w - 10, 0, 10, h); });
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) B(1.8, 1.2, .04, mat(matT, '#6a5a30'), [.9 + i * 1.8, .6 + j * 1.2, .02], .003);
    B(6, 1.0, .04, mat(rep(T.wood('#5a3a20', 8302, 6), 4, 1), '#1e1006', { rim: .5 }), [X + 3, 1.8, .02]);   // the corridor floor beyond the door
    const plaster = mat(rep(T.plaster('#d8ccb0', 8303), 2, 1), '#6a5a40', { mid: '#a89878' }), post = mat(rep(T.wood('#3a2414', 8304, 2), 1, 2), '#100804', { rim: .3 });
    B(.1, Y, H, plaster, [-.05, Y / 2, H / 2]); B(X, .1, H, plaster, [X / 2, -.05, H / 2]); B(X, .1, H, plaster, [X / 2, Y + .05, H / 2]);
    B(.1, 1.3, H, plaster, [X + .05, .65, H / 2]); B(.1, 1.3, H, plaster, [X + .05, Y - .65, H / 2]); B(.1, 1.0, .5, plaster, [X + .05, 1.8, H - .25]);
    for (const [x, y] of [[0, 0], [0, Y], [X, 0], [X, Y], [X, 1.3], [X, 2.3]]) B(.12, .12, H, post, [x, y, H / 2], .004);
    B(X, Y, .05, mat(rep(T.wood('#3a2614', 8305, 6), 2, 2), '#120a04'), [X / 2, Y / 2, H + .025]);
    for (const wall of [[X / 2, .02, 0], [X / 2, Y - .02, PI]]) B(X, .02, .5, post, [wall[0], wall[1], .25], .003);
    // the alcove on -X with a hanging scroll and a vase with one branch
    B(.5, 1.4, .1, mat(rep(T.wood('#6a4428', 8306, 2), 1, 1), '#24140a'), [.3, 1.8, .05]);
    const hang = texCanvas(128, 384, (c, w, h) => { c.fillStyle = '#efe4c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a4a30'; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 16, w, 16); c.strokeStyle = '#1a1210'; c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(64, 50); c.quadraticCurveTo(80, 150, 54, 240); c.stroke(); c.beginPath(); c.moveTo(40, 120); c.lineTo(90, 130); c.stroke(); c.beginPath(); c.arc(64, 300, 24, 0, 6); c.stroke(); });
    sign(.4, 1.2, hang, V3(.02, 1.8, 1.35), V3(1, 0, 0));
    const vase = M(new THREE.CylinderGeometry(.05, .07, .22, 14).rotateX(PI / 2), col('#3a5a6a', '#0a1a24', null, .8), .003); vase.position.set(.3, 2.3, .21);
    const br = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.3, 2.3, .3), V3(.32, 2.28, .55), V3(.42, 2.2, .72)]), 10, .006, 5), col('#3a2414', '#100804'), .002);
    // the low desk, inkstone, brushes, seal, scrolls
    B(.5, .9, .04, mat(rep(T.wood('#6a3a1e', 8307, 2), 1, 1), '#200c04', { rim: .5 }), [.75, 1.8, .3], .004); for (const [x, y] of [[.55, 1.4], [.95, 1.4], [.55, 2.2], [.95, 2.2]]) B(.04, .04, .28, post, [x, y, .14], .002);
    B(.12, .2, .03, col('#1a1a1e', '#050506'), [.75, 2.05, .335], .002);
    for (let i = 0; i < 3; i++) { const bb = M(new THREE.CylinderGeometry(.006, .006, .22, 6), col('#c8a060', '#5a3a14'), .001); bb.position.set(.62 + i * .03, 1.45, .45); }
    const seal = M(new THREE.CylinderGeometry(.03, .03, .05, 12).rotateX(PI / 2), col('#b02020', '#400808'), .002); seal.position.set(.9, 2.1, .345);
    for (let i = 0; i < 4; i++) { const sc = M(new THREE.CylinderGeometry(.03, .03, .35, 10).rotateZ(PI / 2), col('#efe4c8', '#8a7a5a'), .002); sc.position.set(.3, .5 + i * .07, .05 + (i % 2) * .05); }
    for (const [x, c2] of [[1.2, '#5a3a5a'], [2.3, '#3a4a6a']]) { const cu = M(new RoundedBoxGeometry(.5, .5, .06, 3, .025), col(c2, '#100a14', null, .3), .003); cu.position.set(x, 1.8, .05); }
    // the paper floor lamp (andon): its paper and light can be tinted pink
    const lampM = new THREE.MeshBasicMaterial({ color: 0xffe2b0 }); const lamp = new THREE.Mesh(new THREE.BoxGeometry(.22, .22, .5), lampM); lamp.position.set(1.75, 2.95, .3); scene.add(lamp); lamp.layers.enable(2);
    for (const [dx, dy] of [[-.11, -.11], [.11, -.11], [-.11, .11], [.11, .11]]) B(.02, .02, .56, post, [1.75 + dx, 2.95 + dy, .28], .002);
    const lampL = new THREE.PointLight(0xffc888, 5, 5, 1.4); lampL.position.set(1.75, 2.95, .45); lampL.castShadow = true; scene.add(lampL);
    const moonT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#0e1630'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4ecc8'; c.beginPath(); c.arc(170, 80, 30, 0, 7); c.fill(); c.strokeStyle = '#05070e'; c.lineWidth = 9; c.beginPath(); c.moveTo(20, 230); c.quadraticCurveTo(90, 150, 200, 140); c.stroke(); for (let i = 0; i < 6; i++) { c.fillStyle = '#05070e'; c.beginPath(); c.ellipse(60 + i * 26, 175 - i * 6, 22, 8, -.3, 0, 7); c.fill(); } });
    const moon = new THREE.Mesh(new THREE.CircleGeometry(.4, 32), new THREE.MeshBasicMaterial({ map: moonT })); moon.position.set(1.8, Y - .01, 1.45); moon.rotation.set(PI / 2, PI, 0); scene.add(moon);
    const far = new THREE.PointLight(0xffc070, 1.2, 6, 1.6); far.position.set(7.5, 1.8, 1.6); scene.add(far);
    scene.add(new THREE.HemisphereLight(0x8a90b0, 0x2a1a10, .35));
    return { lampM, lampL };
  });
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#06070c'); scene.fog = new THREE.Fog(hex('#06070c'), 7, 16); },
    live(t) { const k = S.tint, f = 1 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 7.3); api.lampM.color.setRGB(1, lerp(.89, .55, k), lerp(.69, .72, k)); api.lampL.color.setRGB(1, lerp(.78, .45, k), lerp(.53, .62, k)); api.lampL.intensity = 5 * f * (1 + .4 * k); },
    tint(k) { S.tint = k; }, anchors: { abbot: V3(1.2, 1.8, 0), kirito: V3(2.3, 1.8, 0), door: V3(3.6, 1.8, 0), lamp: V3(1.75, 2.95, .3), desk: V3(.75, 1.8, .32) } };
}
