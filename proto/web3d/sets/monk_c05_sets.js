// sets/monk_c05_sets.js: the three small sets of the white-bear montage (monk_crush c05): kirito_room, bus_interior, library. Lead, 2026-12-17.
// Include sets/tartarus/kit.js first. Each builder has the SK.build contract: { root, show(v), env(), live(t), anchors, cams, ... }.
//
// kirito_room clutter list (a nineteen-year-old's rented room, tidy to the point of comedy): pale blue wallpaper with a faint check, a single bed
//   squared like a soldier's (hospital corners), a desk under the window (a rice bowl, chopsticks, a lamp, three textbooks squared to the edge,
//   a ruler, a phone face down), the wall CALENDAR (a month grid, every day struck, Sunday circled in red), the CORKBOARD (a work rota, a bus
//   map, a cat-doodle postcard pinned face down, THE sticky note "GRANDPA · 04-2271-0386" faded in the middle), a coat hook with the purple
//   hoodie's twin, a small shelf with a bonsai cutting in a cup, a night window with rain and a street lamp. Live: rain, lamp hum flicker.
// bus_interior clutter list: two rows of blue-patterned seats with grab handles, yellow poles, hanging straps that sway, advertising frames
//   (invented posters), fogged windows with drips, city lights sliding past outside (a scrolling painted plate), the ceiling light strips,
//   a stop-request button, the floor with ribbed rubber. Live: the bus sways, straps swing, lights slide past, the fog face draws itself.
// library clutter list: tall dark wood shelves packed with books of many colours (worn spines, a gap, a fallen book), a long reading table
//   with green banker's lamps, chairs, a cart of returns, a "QUIET" sign (invented), tall windows with afternoon light, dust in the beams.
//   Live: dust motes, a page turning.
function buildKiritoRoom() {
  const PI = Math.PI, R = rng(5501), S = { cal: 1, note: 1 };
  const api = SK.build('kirito_room', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 3.4, Y = 3.0, H = 2.45;
    const wp = texCanvas(512, 512, (c, w, h) => { const r = rng(5502); c.fillStyle = '#c8d6e2'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(80,100,130,.12)'; c.lineWidth = 2;
      for (let i = 0; i <= w; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } SK.noise(c, w, h, 3000, .04, r); });
    const wallM = mat(rep(wp, 3, 1.5), '#56687a', { mid: '#8a9cae' }), floorM = mat(rep(T.wood('#9a7a58', 5503, 8), 2, 2), '#3e2a18', { rim: .2 }), wood = mat(rep(T.wood('#7a5a3a', 5504, 3), 1, 1), '#2a1a0a', { rim: .3 });
    B(X, Y, .05, floorM, [X / 2, Y / 2, -.025]); B(X, Y, .05, mat(T.plaster('#e0e4e8', 5505), '#7a8088'), [X / 2, Y / 2, H + .025]);
    B(.12, Y, H, wallM, [-.06, Y / 2, H / 2]); B(.12, Y, H, wallM, [X + .06, Y / 2, H / 2]); B(X, .12, H, wallM, [X / 2, -.06, H / 2]);
    B(1.0, .12, H, wallM, [.5, Y + .06, H / 2]); B(1.2, .12, .8, wallM, [1.6, Y + .06, .4]); B(1.2, .12, H - 2.0, wallM, [1.6, Y + .06, (H + 2.0) / 2]); B(1.2, .12, H, wallM, [2.8, Y + .06, H / 2]);
    const nightT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#10182c'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd880'; c.beginPath(); c.arc(190, 70, 10, 0, 7); c.fill(); const g2 = c.createRadialGradient(190, 70, 4, 190, 70, 60); g2.addColorStop(0, 'rgba(255,220,140,.4)'); g2.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#1e2638'; c.fillRect(0, 180, w, 76); });
    sign(1.4, 1.4, nightT, V3(1.6, Y + .6, 1.4), V3(0, -1, 0), true);
    for (const [w, h, x, z] of [[.06, 1.26, 1.0, 1.4], [.06, 1.26, 2.2, 1.4], [1.26, .06, 1.6, .8], [1.26, .06, 1.6, 2.0], [.04, 1.2, 1.6, 1.4]]) B(w, .08, h, wood, [x, Y, z], .003);
    // desk with the bowl, chopsticks, lamp, squared books, ruler, phone
    B(1.2, .6, .04, wood, [1.6, Y - .35, .74]); for (const [x, y] of [[1.04, Y - .6], [2.16, Y - .6], [1.04, Y - .1], [2.16, Y - .1]]) B(.04, .04, .72, wood, [x, y, .36], .003);
    const bowl = M(new THREE.CylinderGeometry(.075, .045, .065, 20, 1, true).rotateX(PI / 2), col('#f4f0e6', '#9a948a', null, .5), .004); bowl.material.side = THREE.DoubleSide; bowl.position.set(1.45, Y - .45, .8);
    const rice = M(geo(...ellipGeo(.068, .068, .03, 16, 8)), col('#fbfaf6', '#c8c4bc', null, .2), .002); rice.position.set(1.45, Y - .45, .825);
    for (let i = 0; i < 3; i++) B(.2, .28, .035, col(['#3a6a9a', '#9a3a3a', '#3a8a5a'][i], '#141414'), [2.0, Y - .3, .78 + i * .036], .002);
    B(.3, .03, .006, col('#d8d8d0', '#7a7a70'), [1.2, Y - .2, .765], .001);
    const phone = M(new RoundedBoxGeometry(.075, .15, .01, 2, .006), col('#1a1a20', '#050508', null, .8), .002); phone.position.set(1.85, Y - .5, .765);
    const lampArm = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(2.1, Y - .15, .76), V3(2.1, Y - .15, 1.1), V3(1.9, Y - .3, 1.15)]), 12, .01, 6), col('#2a2a30', '#0a0a0c', null, .6), .002);
    const shade = M(new THREE.ConeGeometry(.08, .1, 16, 1, true).rotateX(-PI / 2), col('#e8c040', '#6a5010', null, .6), .003); shade.material.side = THREE.DoubleSide; shade.position.set(1.9, Y - .3, 1.12);
    const deskL = new THREE.PointLight(0xffd090, 3, 2.5, 1.6); deskL.position.set(1.9, Y - .32, 1.05); scene.add(deskL);
    const chair = new THREE.Group(); chair.position.set(1.55, Y - 1.0, 0); scene.add(chair); const seat = M(new THREE.BoxGeometry(.42, .42, .04), wood, .003); seat.position.z = .46; chair.add(seat); for (const [a, b] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) { const l = M(new THREE.BoxGeometry(.035, .035, .45), wood, .002); l.position.set(a, b, .22); chair.add(l); }
    // the bed squared like a soldier's
    B(.95, 2.0, .3, wood, [X - .5, 1.0, .15]); B(.92, 1.96, .16, col('#e8eaee', '#8a909c'), [X - .5, 1.0, .38]); B(.92, 1.2, .05, col('#4a5a8a', '#141a30'), [X - .5, .7, .48]);
    const pillow = M(new RoundedBoxGeometry(.6, .32, .12, 3, .05), col('#f4f4f6', '#9aa0b0'), .003); pillow.position.set(X - .5, 1.75, .5);
    // the wall calendar (left wall): month grid, struck days, Sunday circled (canvas, live: S.cal how many struck)
    const calC = document.createElement('canvas'); calC.width = 256; calC.height = 320; const calT = new THREE.CanvasTexture(calC);
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(.42, .52), cel417('#ffffff', '#9a9a9a', null, 0, calT)); cal.position.set(.012, 1.2, 1.55); cal.rotation.set(PI / 2, PI / 2, 0); scene.add(cal);
    // the corkboard (back wall, right of the window) with pins, the rota, the bus map, THE sticky note (faded)
    const corkT = texCanvas(512, 384, (c, w, h) => { const r = rng(5506); c.fillStyle = '#b8864e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${r() < .5 ? '60,30,10' : '240,200,140'},${r() * .25})`; c.fillRect(r() * w, r() * h, 2, 2); }
      c.fillStyle = '#7a4a20'; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14); c.fillRect(0, 0, 14, h); c.fillRect(w - 14, 0, 14, h);
      c.fillStyle = '#f4f2ea'; c.fillRect(40, 40, 140, 180); c.fillStyle = '#3a3a3a'; for (let i = 0; i < 9; i++) c.fillRect(52, 60 + i * 17, 110, 3);
      c.fillStyle = '#e8f0f4'; c.fillRect(330, 50, 150, 110); c.strokeStyle = '#d04030'; c.lineWidth = 4; c.beginPath(); c.moveTo(340, 140); c.lineTo(380, 90); c.lineTo(430, 120); c.lineTo(470, 70); c.stroke();
      c.fillStyle = '#e8d8b8'; c.fillRect(320, 220, 130, 90); });
    sign(.85, .64, corkT, V3(2.82, Y - .012, 1.55), V3(0, -1, 0));
    const noteT = texCanvas(128, 96, (c, w, h) => { c.fillStyle = '#f2e08a'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a3a5a'; c.font = 'bold 15px sans-serif'; c.save(); c.translate(8, 40); c.rotate(-.05); c.fillText('GRANDPA', 0, 0); c.fillText('04-2271-0386', 0, 26); c.restore(); });
    const note = new THREE.Mesh(new THREE.PlaneGeometry(.1, .075), cel417('#ffffff', '#9a9a60', null, 0, noteT)); note.position.set(2.82, Y - .02, 1.52); note.rotation.set(PI / 2, 0, -.06); scene.add(note);
    const pin = M(geo(...ellipGeo(.008, .008, .008, 8, 6)), col('#d03030', '#600a0a', null, .8), .002); pin.position.set(2.82, Y - .03, 1.565);
    const hook = M(geo(...capsuleGeo(.08, .012, .01)), col('#c8c8c0', '#5a5a50', null, .6), .002); hook.position.set(.03, 2.4, 1.7); hook.rotation.y = PI / 2 - .4;
    const hood2 = new THREE.Mesh(new RoundedBoxGeometry(.1, .4, .6, 3, .05), col('#7448b0', '#2f1b52', null, .5)); hood2.position.set(.08, 2.4, 1.35); scene.add(hood2); hood2.add(new THREE.Mesh(hood2.geometry, inkMat(.004)));
    const ceilL = new THREE.PointLight(0xfff0d8, 4, 6, 1.4); ceilL.position.set(1.7, 1.5, 2.3); ceilL.castShadow = true; ceilL.shadow.mapSize.set(1024, 1024); scene.add(ceilL);
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x5a4a3a, .45));
    return { calC, calT, note, phone };
  });
  function drawCal() { const c = api.calC.getContext('2d'); c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, 256, 320); c.fillStyle = '#2a5aa0'; c.fillRect(0, 0, 256, 50); c.fillStyle = '#fff'; c.font = 'bold 26px sans-serif'; c.textAlign = 'center'; c.fillText('OCTOBER', 128, 34);
    for (let i = 0; i < 35; i++) { const x = 10 + (i % 7) * 34, y = 64 + Math.floor(i / 7) * 48; c.strokeStyle = '#c8c8c0'; c.lineWidth = 1; c.strokeRect(x, y, 34, 48); c.fillStyle = i % 7 === 6 ? '#c02020' : '#3a3a3a'; c.font = '14px sans-serif'; c.fillText(String(i + 1), x + 17, y + 18);
      if (i < 14 + 7 * S.cal) { c.strokeStyle = 'rgba(20,20,20,.7)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + 4, y + 44); c.lineTo(x + 30, y + 6); c.stroke(); } }
    c.strokeStyle = '#d01818'; c.lineWidth = 4; c.beginPath(); c.ellipse(10 + 6 * 34 + 17, 64 + 2 * 48 + 24, 20, 26, 0, 0, 7); c.stroke(); api.calT.needsUpdate = true; }
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#0a0e18'); scene.fog = new THREE.Fog(hex('#0a0e18'), 8, 20); }, live(t) { drawCal(); },
    note: api.note, phone: api.phone,
    anchors: { desk: V3(1.6, 2.65, .76), chair: V3(1.55, 2.0, 0), bowl: V3(1.45, 2.55, .8), calendar: V3(.02, 1.2, 1.55), cork: V3(2.82, 2.98, 1.55), note: V3(2.82, 2.98, 1.52) },
    cams: { desk: [V3(1.2, 1.2, 1.3), V3(1.5, 2.6, .95), 32], cal: [V3(1.6, 1.25, 1.45), V3(0, 1.2, 1.5), 32], cork: [V3(2.7, 2.35, 1.55), V3(2.82, 3.0, 1.52), 40] } };
}
function buildBusInterior() {
  const PI = Math.PI, R = rng(5601), S = { fog: 0, sway: 1 };
  const api = SK.build('bus_interior', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const L = 9, Wd = 2.4, H = 2.3;   // the bus runs along +X; aisle y 0; windows on both sides (y +-1.2)
    const floorM = mat(rep(texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#3a3e44'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; for (let y = 0; y < h; y += 8) c.fillRect(0, y, w, 3); }), 4, 2), '#16181c');
    B(L, Wd, .05, floorM, [L / 2, 0, -.025]); B(L, Wd, .05, col('#d8dce0', '#7a8088'), [L / 2, 0, H + .025]);
    const shell = col('#c8ccd2', '#5a6068', '#9aa0a8', .3);
    for (const sd of [-1, 1]) { B(L, .06, .8, shell, [L / 2, sd * Wd / 2, .4]); B(L, .06, .3, shell, [L / 2, sd * Wd / 2, H - .15]); for (let i = 0; i <= 6; i++) B(.08, .06, H - 1.1, shell, [i * 1.5, sd * Wd / 2, 1.35], .003); }
    // seats: blue patterned, two per row each side, facing +X
    const seatT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#2a4a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c040'; for (let i = 0; i < 40; i++) { c.fillRect((i * 37) % w, (i * 53) % h, 6, 3); } c.fillStyle = '#c03a5a'; for (let i = 0; i < 30; i++) c.fillRect((i * 71) % w, (i * 29) % h, 3, 6); });
    const seatM = cel417('#ffffff', '#2a3a5a', null, .2, rep(seatT, 2, 2));
    for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) for (const k of [0, 1]) { const y = sd * (.35 + k * .45), x = .8 + i * 1.3;
      B(.45, .42, .1, seatM, [x, y, .45], .003); B(.1, .42, .55, seatM, [x - .2, y, .75], .003); B(.3, .04, .04, col('#d8d8e0', '#6a6a70', null, .8), [x - .26, y, 1.04], .002); }
    const pole = col('#f0c020', '#7a5a08', null, .8); for (let i = 0; i < 6; i++) B(.04, .04, H, pole, [1.45 + i * 1.3, .1, H / 2], .002);
    B(L, .04, .04, pole, [L / 2, .45, H - .2], .002); B(L, .04, .04, pole, [L / 2, -.45, H - .2], .002);
    const straps = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); g.position.set(.6 + i * .7, (i % 2 ? .45 : -.45), H - .2); scene.add(g); const s2 = M(new THREE.BoxGeometry(.02, .025, .3), col('#2a2a2e', '#0a0a0c'), .002); s2.position.z = -.15; g.add(s2);
      const ring = M(new THREE.TorusGeometry(.06, .012, 6, 16), col('#e8e8ea', '#8a8a90', null, .6), .002); ring.position.z = -.34; ring.rotation.x = PI / 2; g.add(ring); straps.push(g); }
    for (let i = 0; i < 5; i++) { const ad = texCanvas(256, 96, (c, w, h) => { c.fillStyle = ['#e85a3a', '#3a8ad8', '#2aa878', '#f0c030', '#8a4ad0'][i]; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif'; c.fillText(['NOODLE KING', 'SKY BANK', 'GREEN TEA', 'MATH CLUB', 'DREAM BED'][i], 12, 60); });
      for (const sd of [-1, 1]) sign(.9, .32, ad, V3(1.0 + i * 1.6, sd * (Wd / 2 - .04), H - .45), V3(0, -sd, 0)); }
    // windows: a scrolling night city plate behind fogged glass (canvas: fog + drips + the face drawn in the fog)
    const cityT = texCanvas(1024, 256, (c, w, h) => { const r = rng(5602); c.fillStyle = '#121a30'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { const x = i * 26, bh = 60 + r() * 160; c.fillStyle = '#1e2640'; c.fillRect(x, h - bh, 24, bh); for (let y = h - bh + 6; y < h - 6; y += 12) for (let xx = x + 3; xx < x + 22; xx += 7) if (r() < .45) { c.fillStyle = r() < .6 ? '#ffd27a' : '#ff6a9a'; c.fillRect(xx, y, 4, 5); } } });
    cityT.wrapS = THREE.RepeatWrapping; const cityM = new THREE.MeshBasicMaterial({ map: cityT }); cityM.map.repeat.set(2, 1);
    const plates = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.1), cityM); m.position.set(L / 2, sd * (Wd / 2 + .6), 1.35); m.rotation.set(PI / 2, sd > 0 ? PI : 0, 0); scene.add(m); return m; });
    const fogC = document.createElement('canvas'); fogC.width = 256; fogC.height = 256; const fogT = new THREE.CanvasTexture(fogC);
    const fogPane = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), new THREE.MeshBasicMaterial({ map: fogT, transparent: true, depthWrite: false })); fogPane.position.set(4.7, -(Wd / 2 - .04), 1.35); fogPane.rotation.set(PI / 2, 0, 0); scene.add(fogPane);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(L, .1, .02), SK.glowM('#f4f8ff', 1.2)); strip.position.set(L / 2, 0, H - .02); scene.add(strip); strip.layers.enable(2);
    const lightA = new THREE.PointLight(0xe8f0ff, 5, 7, 1.2); lightA.position.set(3, 0, 2.1); scene.add(lightA); const lightB = new THREE.PointLight(0xe8f0ff, 5, 7, 1.2); lightB.position.set(6.5, 0, 2.1); scene.add(lightB);
    scene.add(new THREE.HemisphereLight(0xc8d8ff, 0x303440, .5));
    return { straps, plates, fogC, fogT, cityT };
  });
  function live(t) { const A = api; A.cityT.offset.x = (t * .25) % 1; A.straps.forEach((g, i) => { g.rotation.y = .12 * Math.sin(t * 2.2 + i * .4) * S.sway; }); api.root.rotation.x = .004 * Math.sin(t * 3.1) * S.sway;
    const c = A.fogC.getContext('2d'); c.clearRect(0, 0, 256, 256); c.fillStyle = 'rgba(220,228,240,.55)'; c.fillRect(0, 0, 256, 256);
    const k = S.fog; if (k > 0) { c.globalCompositeOperation = 'destination-out'; c.lineWidth = 7; c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,1)';
      const path = (pts, a, b) => { c.beginPath(); pts.slice(0, Math.max(2, Math.floor(pts.length * clamp((k - a) / (b - a), 0, 1)))).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); };
      path(Array.from({ length: 40 }, (_, i) => { const a = i / 39 * PI * 2; return [128 + 62 * Math.cos(a), 120 + 70 * Math.sin(a)]; }), 0, .35);   // her face outline
      path([[60, 70], [90, 30], [130, 22], [170, 30], [200, 70], [216, 120], [222, 30], [236, 10]], .2, .5);                                         // bangs + the ponytail
      for (const sd of [-1, 1]) path(Array.from({ length: 10 }, (_, i) => [128 + sd * 26 + (i - 4.5) * 2.4, 112 + Math.abs(i - 4.5) * .6]), .45, .6);   // closed happy eyes
      path(Array.from({ length: 12 }, (_, i) => [108 + i * 3.6, 150 + Math.sin(i / 11 * PI) * 10]), .6, .8);                                          // the smile
      c.globalCompositeOperation = 'source-over'; }
    c.fillStyle = 'rgba(255,255,255,.25)'; const r = rng(3); for (let i = 0; i < 26; i++) c.fillRect(r() * 256, (r() * 256 + t * 10) % 256, 2, 8);
    A.fogT.needsUpdate = true; }
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#0a0e1a'); scene.fog = new THREE.Fog(hex('#0a0e1a'), 10, 22); }, live,
    fog(k) { S.fog = k; }, anchors: { seat: V3(4.7, -.8, .5), window: V3(4.7, -1.16, 1.35) }, cams: { close: [V3(4.1, -.1, 1.3), V3(4.8, -1.0, 1.15), 34], wide: [V3(8.6, 0, 1.6), V3(2.0, 0, 1.0), 24] } };
}
function buildLibrary() {
  const PI = Math.PI, R = rng(5701);
  const api = SK.build('library', root => {
    const { T, rep, mat, col, B, sign } = SK;
    const X = 7, Y = 6, H = 4.2;
    B(X, Y, .05, mat(rep(T.wood('#6a4a2c', 5702, 10), 3, 3), '#2a1a0a', { rim: .3 }), [X / 2, Y / 2, -.025]);
    const wallM = mat(rep(T.plaster('#d8ccb0', 5703), 2, 2), '#6a5e48'); B(.12, Y, H, wallM, [-.06, Y / 2, H / 2]); B(X, .12, H, wallM, [X / 2, Y + .06, H / 2]); B(.12, Y, H, wallM, [X + .06, Y / 2, H / 2]);
    const shelfM = mat(rep(T.wood('#4a2e18', 5704, 2), 1, 2), '#180c04', { rim: .3 });
    const spineCols = ['#8a2a2a', '#2a4a7a', '#2a6a3a', '#c8a040', '#5a2a6a', '#3a3a3a', '#a85a2a', '#e8e0c8', '#2a6a7a'];
    for (const [x0, y0, yaw] of [[.4, Y - .3, 0], [3.4, Y - .3, 0], [X - .3, 2.0, PI / 2], [X - .3, 4.0, PI / 2]]) {
      const g = new THREE.Group(); g.position.set(x0, y0, 0); g.rotation.z = yaw; scene.add(g);
      const back = M(new THREE.BoxGeometry(2.6, .05, 3.4), shelfM, .003); back.position.set(1.3, .15, 1.7); g.add(back);
      for (let s = 0; s < 7; s++) { const sh = M(new THREE.BoxGeometry(2.6, .32, .04), shelfM, .002); sh.position.set(1.3, 0, .1 + s * .48); g.add(sh);
        let x = .05; while (x < 2.5) { const bw = .03 + R() * .045, bh = .26 + R() * .14; if (R() < .05) { x += .08; continue; }
          const b = new THREE.Mesh(new THREE.BoxGeometry(bw, .22, bh), col(spineCols[Math.floor(R() * spineCols.length)], '#100808', null, .2)); b.position.set(x + bw / 2, -.02, .12 + s * .48 + bh / 2); b.rotation.y = R() < .08 ? .25 : 0; g.add(b); x += bw + .004; } }
      for (const xx of [0, 2.6]) { const sd2 = M(new THREE.BoxGeometry(.05, .34, 3.4), shelfM, .002); sd2.position.set(xx, 0, 1.7); g.add(sd2); } }
    B(3.2, 1.0, .05, mat(rep(T.wood('#7a5432', 5705, 4), 1, 1), '#2a160a', { rim: .35 }), [3.0, 2.6, .76]);
    for (const [x, y] of [[1.5, 2.15], [4.5, 2.15], [1.5, 3.05], [4.5, 3.05]]) B(.06, .06, .74, shelfM, [x, y, .37], .003);
    for (const x of [2.0, 4.0]) { const lb = M(new THREE.CylinderGeometry(.02, .05, .3, 10).rotateX(PI / 2), col('#c8a040', '#5a4010', null, 1), .002); lb.position.set(x, 2.6, .93);
      const sh2 = M(new THREE.CylinderGeometry(.08, .12, .1, 16, 1, true).rotateX(PI / 2).rotateZ(PI / 2), col('#2a7a4a', '#0a2a14', null, .9), .003); sh2.material.side = THREE.DoubleSide; sh2.position.set(x, 2.6, 1.1);
      const ll = new THREE.PointLight(0xfff0c0, 2.2, 2.2, 1.5); ll.position.set(x, 2.6, 1.0); scene.add(ll); }
    for (const [x, y, yaw] of [[2.2, 2.0, PI / 2], [3.8, 2.0, PI / 2], [2.6, 3.2, -PI / 2], [3.4, 3.2, -PI / 2]]) { const ch = new THREE.Group(); ch.position.set(x, y, 0); ch.rotation.z = yaw; scene.add(ch); const st2 = M(new THREE.BoxGeometry(.42, .42, .04), shelfM, .002); st2.position.z = .46; ch.add(st2); const bk = M(new THREE.BoxGeometry(.04, .42, .5), shelfM, .002); bk.position.set(-.2, 0, .72); ch.add(bk); }
    const quiet = texCanvas(256, 96, (c, w, h) => { c.fillStyle = '#1e3a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0e8d0'; c.font = 'bold 54px serif'; c.textAlign = 'center'; c.fillText('QUIET', w / 2, 66); });
    sign(.6, .22, quiet, V3(.02, 3.0, 2.6), V3(1, 0, 0));
    const winT = texCanvas(128, 256, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#f0e8c8'); g2.addColorStop(1, '#d8c8a0'); c.fillStyle = g2; c.fillRect(0, 0, w, h); c.fillStyle = '#4a3020'; c.fillRect(w / 2 - 3, 0, 6, h); c.fillRect(0, h / 2 - 3, w, 6); });
    sign(1.0, 2.0, winT, V3(.02, 1.0, 2.2), V3(1, 0, 0), true);
    const sun = new THREE.DirectionalLight(0xfff0c8, 1.2); sun.position.set(-4, 1, 5); sun.target.position.set(3, 2.6, 0); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); scene.add(sun, sun.target);
    scene.add(new THREE.HemisphereLight(0xfff0d8, 0x4a3420, .55));
    const book = M(new THREE.BoxGeometry(.3, .22, .02), col('#f4efe2', '#9a9282', null, .2), .002); book.position.set(2.2, 2.35, .79); book.rotation.z = PI / 2;
    return { book };
  });
  return { root: api.root, show(v) { api.root.visible = v; }, env() { scene.background = hex('#1a1208'); scene.fog = new THREE.Fog(hex('#1a1208'), 8, 20); }, live(t) {},
    anchors: { seat: V3(2.2, 2.0, 0), book: V3(2.2, 2.35, .8) }, cams: { medium: [V3(3.3, .9, 1.35), V3(2.3, 2.3, .95), 30] } };
}
