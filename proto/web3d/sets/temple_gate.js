// sets/temple_gate.js: temple_gate + temple_courtyard (monk_crush c07, later c09-c12; BIBLE §4): the great gate at the head of the thousand
// steps and the raked courtyard behind it, built as one place so every cut between them keeps its geography. Include sets/tartarus/kit.js
// first. Generic temple, no real deity or script: every plaque and board carries abstract brush strokes (BIBLE §8).
//
// Clutter list (written first): OUTSIDE: the last thirty stone steps out of the mist (moss, worn treads, carved white numbers on every tenth
//   riser and a big "1000" carved into the top tread), stone lanterns, two pines leaning over the stair, the white wall with a tile cap running
//   off both sides; THE GATE: two massive lacquered posts on stone bases, heavy double doors (planks, iron straps and studs, carved cloud-and-
//   dragon relief panels, two big iron rings that swing and clink), a threshold beam, a two-tier roof with upturned eaves and gold rims, a
//   plaque of abstract strokes, a crow on the roof ridge; INSIDE: raked gravel in lines and rings, a flagstone path, the great bronze bell in a
//   wooden frame with a striker log on ropes, a maple dropping red leaves, stone lanterns, a water basin, the laundry line (white cloths), a
//   cloister on the south side, the dining hall with a veranda on the north side, the main hall with steps at the far end, bamboo brooms,
//   buckets, a woodpile; beyond: mist, far ridges, a dawn sky.
// Live (deterministic in t): leaves fall and drift, mist moves, the rings swing after a door moves, laundry flutters, incense haze through the
//   door, the crow (crow(state, t)).
// Depth layers (view from the stair up at the gate): 1 steps + lanterns, 2 the gate, 3 walls and pines, 4 the courtyard roofs behind, 5 far
//   ridges in mist, 6 sky. From inside: 1 gravel and bell, 2 maple + abbot, 3 the gate, 4 the stair falling away, 5 mist sea and ridges.
//
// Plan (Z up, metres): the gate centre (0, 0), its doors face -X (the stair side); threshold top z 0; courtyard x .8..40, y -18..18 at z 0.
//   Step 1000's tread: x -1.03..-.59, top z 0, a stone landing to the door line (-.33); "1000" is carved on its riser (x -1.03, z -.22..0);
//   step n: top z = -(1000 - n) * .22, front x = -1.03 - (1000 - n) * .42 (straight here).
//   Doors: two leaves 1.95 wide, 4.2 tall, hinges at y +-1.97 on x -.35, open OUTWARD toward the stair: door(u0, u1) 0 closed .. 1 open
//   (100 deg); leaf 0 is the -Y leaf. Pull rings: centre z 1.46, bottom 1.32, y +-.42.
//   Dawn sun low from +X (behind the gate seen from the stair): light pours through the open doors onto the climber.
// API: const TG = buildTempleGate(); TG.group; TG.show(v); TG.env(); TG.live(t); TG.door(uL, uR) (0..1 each; the rings swing from the last
//   change); TG.crow(state, t, pos?) state 'roof' | 'tilt' | 'fall' (t = time since the fall; pos = the perch for roof/tilt/fall, default the top ridge) | 'head' (pos = world point on a head) | 'hide';
//   TG.stepPoint(n) {pos, heading}; TG.anchors; TG.cams.
function buildTempleGate() {
  const PI = Math.PI, R = rng(7070), S = { door: [0, 0], doorT: [-9, -9], doorPrev: [0, 0] };
  const SUN = V3(.92, -.25, .2).normalize();
  const stepPoint = n => { const k = 1000 - n; return { pos: V3(-.6 - k * .42, 0, -k * .22), heading: 0 }; };
  const api = SK.build('temple_gate', root => {
    const { rep, B } = SK, C = SK.col, Mt = SK.mat;
    const NC = m => { m.traverse(o => { o.userData.noCollide = true; }); return m; };
    const dbl = m0 => { const m = m0.clone(); m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.side = THREE.DoubleSide; return m; };
    // ---------------------------------------------------------------- textures
    const stoneT = texCanvas(512, 512, (c, w, h) => { const r = rng(7071); c.fillStyle = '#d8d2c4'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 16000, .13, r);
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < .5 ? '70,95,50' : '60,58,52'},${.08 + r() * .16})`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 40, 4 + r() * 18, r() * 3, 0, 7); c.fill(); }
      for (let k = 0; k < 8; k++) { c.strokeStyle = 'rgba(40,38,34,.35)'; c.lineWidth = 1.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); } });
    const gravelT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(7072); c.fillStyle = '#d6cfbf'; c.fillRect(0, 0, w, h); SK.noise(c, w, h, 50000, .12, r);
      c.strokeStyle = 'rgba(120,110,95,.5)'; c.lineWidth = 2.5; for (let y = 6; y < h; y += 14) { c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x * .008 + y * .01) * 1.5); c.stroke(); } });
    const woodT = SK.T.wood('#6a3a22', 7073, 6), plasterT = SK.T.plaster('#ece4d0', 7074);
    const tileT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#6a7486'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { const gg = c.createLinearGradient(x, 0, x + 16, 0); gg.addColorStop(0, 'rgba(255,255,255,.18)'); gg.addColorStop(.5, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = gg; c.fillRect(x, 0, 16, h); } for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, y, w, 3); } });
    // the door leaf: vertical planks, iron straps with studs, a carved cloud-and-dragon relief panel (generic, painted light/dark relief)
    const doorT = texCanvas(512, 1024, (c, w, h) => { const r = rng(7075); c.fillStyle = '#5a2418'; c.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 64) { c.fillStyle = `rgba(0,0,0,${.12 + r() * .12})`; c.fillRect(x, 0, 3, h); for (let i = 0; i < 14; i++) { c.strokeStyle = `rgba(30,8,4,${.1 + r() * .15})`; c.lineWidth = 1 + r(); c.beginPath(); const xx = x + r() * 64; c.moveTo(xx, 0); c.bezierCurveTo(xx + (r() - .5) * 8, h * .3, xx + (r() - .5) * 8, h * .7, xx + (r() - .5) * 6, h); c.stroke(); } }
      const px = 70, py = 180, pw = w - 140, ph = 380; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(px - 8, py - 8, pw + 16, ph + 16); c.fillStyle = '#6a2c1c'; c.fillRect(px, py, pw, ph);
      const relief = (draw) => { c.save(); c.translate(3, 3); c.strokeStyle = 'rgba(0,0,0,.55)'; draw(); c.restore(); c.save(); c.translate(-2, -2); c.strokeStyle = 'rgba(230,160,110,.55)'; draw(); c.restore(); c.strokeStyle = '#8a3a24'; draw(); };
      c.lineCap = 'round'; c.lineWidth = 10;
      relief(() => { c.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, x = px + pw * (.15 + .7 * u), y = py + ph * (.5 + .3 * Math.sin(u * PI * 2.4)); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });   // the dragon's body
      c.lineWidth = 6; relief(() => { for (let k = 1; k < 10; k++) { const u = k / 10, x = px + pw * (.15 + .7 * u), y = py + ph * (.5 + .3 * Math.sin(u * PI * 2.4)); c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 10, y - 24); c.stroke(); } });   // spines
      c.lineWidth = 8; relief(() => { c.beginPath(); c.arc(px + pw * .82, py + ph * .4, 26, 0, PI * 1.7); c.stroke(); c.beginPath(); c.moveTo(px + pw * .9, py + ph * .35); c.quadraticCurveTo(px + pw * .97, py + ph * .2, px + pw * .88, py + ph * .14); c.stroke(); });   // head and horn
      c.lineWidth = 6; for (const [cx, cy] of [[.25, .2], [.55, .15], [.35, .85], [.7, .82]]) relief(() => { c.beginPath(); c.arc(px + pw * cx, py + ph * cy, 22, PI * .2, PI * 1.6); c.arc(px + pw * cx + 30, py + ph * cy, 14, PI * 1.2, PI * 2.4); c.stroke(); });   // clouds
      c.fillStyle = '#26262c'; for (const y of [90, 640, 940]) { c.fillRect(0, y, w, 26); for (let x = 20; x < w; x += 46) { c.fillStyle = '#4a4a52'; c.beginPath(); c.arc(x, y + 13, 7, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(x - 2, y + 11, 2.5, 0, 7); c.fill(); c.fillStyle = '#26262c'; } }
      SK.noise(c, w, h, 6000, .08, r); });
    const strokesT = (wpx, hpx, bg, ink, seed) => texCanvas(wpx, hpx, (c, w, h) => { const r = rng(seed); c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round';
      c.lineWidth = h * .1; c.beginPath(); c.arc(w * .3, h * .5, h * .28, r() * 2, r() * 2 + PI * 1.7); c.stroke(); c.lineWidth = h * .06; c.beginPath(); c.moveTo(w * .5, h * .75); c.bezierCurveTo(w * .6, h * .1, w * .8, h * .9, w * .92, h * .3); c.stroke();
      for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(w * (.45 + r() * .5), h * (.2 + r() * .6), h * .03, 0, 7); c.fill(); } });
    // ---------------------------------------------------------------- materials
    const stone = Mt(rep(stoneT, 1, 1), '#6e6e7a', { mid: '#9a9a9e' }), gravel = Mt(rep(gravelT, 10, 10), '#7a766e', { mid: '#aaa498' });
    const wood = Mt(rep(woodT, 1, 1), '#3a2420', { mid: '#5a3428' }), lacq = C('#9a2c1c', '#30100a', '#661c12', .3), iron = C('#3a3a42', '#0e0e12', '#24242a', .5);
    const plaster = Mt(plasterT, '#8a8478', { mid: '#bab2a2' }), tile = Mt(rep(tileT, 4, 2), '#3a4256', { mid: '#5a6478' }), gold = C('#ffd36a', '#8a5a1a', '#c8902a', .6);
    const bronze = C('#8a7a46', '#2a2418', '#5a4a2a', .5), pineM = C('#3e6a48', '#142a24', '#24443a'), trunkM = C('#5a3a2a', '#1e140e'), doorM = Mt(doorT, '#3a1a14', { mid: '#5a2a1c' });
    // ---------------------------------------------------------------- the stair: last thirty steps, numbered risers, "1000" carved in the top tread
    for (let n = 1000; n >= 970; n--) { const sp = stepPoint(n); const st = B(.44, 3.4, 1.4, stone, [sp.pos.x - .21, 0, sp.pos.z - .7], .008); NC(st); }
    for (const sd of [-1, 1]) { const cb = B(14.2, .35, .6, C('#bcb8aa', '#4a4c56', '#7a7a80'), [-6.9, sd * 1.88, -3.1], .008); cb.rotation.y = -Math.atan2(.22, .42); NC(cb); }
    const numT = n => texCanvas(256, 96, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '900 72px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,36,30,.5)'; c.fillText(String(n), w / 2 + 3, h / 2 + 4); c.fillStyle = '#f6f3ea'; c.fillText(String(n), w / 2, h / 2); });
    for (let n = 990; n >= 970; n -= 10) { const sp = stepPoint(n); const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .2), new THREE.MeshBasicMaterial({ map: numT(n), transparent: true, depthWrite: false })); pl.position.set(sp.pos.x - .425, 0, sp.pos.z - .11); pl.up.set(0, 0, 1); pl.lookAt(pl.position.clone().add(V3(-1, 0, 0))); NC(pl); scene.add(pl); }
    { const sp = stepPoint(1000), t1000 = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .21), new THREE.MeshBasicMaterial({ map: numT(1000), transparent: true, depthWrite: false })); t1000.position.set(sp.pos.x - .434, 0, -.11); t1000.up.set(0, 0, 1); t1000.lookAt(t1000.position.clone().add(V3(-1, 0, 0))); NC(t1000); scene.add(t1000); S.t1000 = t1000.position.clone();   // carved big on the top riser
      NC(B(.27, 3.4, .3, stone, [-.465, 0, -.15], .006)); }   // the landing between the top tread and the door line   // on the tread, reads from the stair side
    for (const n of [1000, 980]) for (const sd of [-1, 1]) { const sp = stepPoint(n), b = V3(sp.pos.x - .2, sd * 2.2, sp.pos.z); B(.5, .5, .25, stone, [b.x, b.y, b.z + .12]); B(.18, .18, .8, stone, [b.x, b.y, b.z + .6]); B(.5, .5, .34, stone, [b.x, b.y, b.z + 1.15]);
      const cap = M(new THREE.ConeGeometry(.46, .3, 4).rotateX(PI / 2), stone, .006); cap.position.set(b.x, b.y, b.z + 1.47); cap.rotation.z = PI / 4; }
    // pines leaning over the stair
    for (const [x, y, k, lean] of [[-4.5, 3.6, 1.2, -.25], [-8, -3.8, 1.4, .3], [-2.2, -4.2, 1.0, .2]]) { const g0 = new THREE.Group(); g0.position.set(x, y, stepPoint(1000 + Math.round(x / .42)).pos.z - .5); g0.rotation.x = lean; g0.scale.setScalar(k);
      const tr = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(.3, 0, 2), V3(-.2, .2, 4), V3(.4, -.1, 6)]), 12, .2, 7), trunkM, .01); g0.add(tr);
      for (let i = 0; i < 6; i++) { const pd = M(new THREE.IcosahedronGeometry(1, 1), pineM, .02); pd.scale.set(1.4 - i * .12, 1.2 - i * .1, .45); pd.position.set(Math.cos(i * 2.1) * .7, Math.sin(i * 2.1) * .7, 2.2 + i * .75); g0.add(pd); } scene.add(g0); NC(g0); }
    // ---------------------------------------------------------------- the gate
    for (const sd of [-1, 1]) { B(1.0, 1.0, 7.2, lacq, [0, sd * 2.45, 3.6], .02); B(1.6, 1.6, .5, stone, [0, sd * 2.45, .25], .01);
      B(.8, .8, 6.0, lacq, [0, sd * 5.2, 3.0], .02); B(1.3, 1.3, .45, stone, [0, sd * 5.2, .22], .01);
      for (let k = 0; k < 3; k++) B(1.04, 1.04, .12, iron, [0, sd * 2.45, 1.2 + k * 2.2], .004); }
    B(1.3, 12, 1.0, lacq, [0, 0, 7.6], .02); B(1.1, 11.4, .55, wood, [0, 0, 5.0], .02); B(.18, 4.0, .12, wood, [-.15, 0, .06], .01);   // tie beams, the threshold (just inside the door line: the leaves swing out over the tread)
    { const pl = SK.sign(2.6, 1.0, strokesT(520, 200, '#1e140e', '#e8c060', 7076), V3(-.62, 0, 6.2), V3(-1, 0, 0)); NC(pl); B(.1, 2.8, 1.2, C('#1e140e', '#080604'), [-.58, 0, 6.2], .006); }
    const carveT = texCanvas(1024, 128, (c, w, h) => { c.fillStyle = '#7a2218'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8b84a'; c.lineWidth = 5; for (let x = 30; x < w; x += 90) { c.beginPath(); for (let k = 0; k < 3; k++) c.arc(x + k * 4, h / 2, 34 - k * 10, PI * .2, PI * 1.9); c.stroke(); } c.fillStyle = '#e8b84a'; c.fillRect(0, 6, w, 5); c.fillRect(0, h - 11, w, 5); });
    NC(SK.sign(12, .9, carveT, V3(-.66, 0, 7.6), V3(-1, 0, 0)));
    // roof: two tiers (hip roof generator from thousand_steps, gold rims, ridge fins)
    const roofGeo = (w, d, h, ov) => { const s0 = [w / 2 + ov, d / 2 + ov], s1 = [w / 2 - .1, d / 2 - .1], s2 = [Math.max(.2, w / 2 - d / 2 + .4), .25], z1 = h * .32;
      const ring = (s, z) => [[-s[0], -s[1], z], [s[0], -s[1], z], [s[0], s[1], z], [-s[0], s[1], z]];
      const r0 = ring(s0, 0).map(p => [p[0], p[1], p[2] + .55]), r0m = [[0, -s0[1], 0], [s0[0], 0, 0], [0, s0[1], 0], [-s0[0], 0, 0]], r1 = ring(s1, z1), r2 = ring(s2, h);
      const pos = [], tri = (a, b, c) => pos.push(...a, ...b, ...c);
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tri(r0[i], r0m[i], r1[i]); tri(r0m[i], r1[j], r1[i]); tri(r0m[i], r0[j], r1[j]); tri(r1[i], r1[j], r2[j]); tri(r1[i], r2[j], r2[i]); }
      tri(r2[0], r2[1], r2[2]); tri(r2[0], r2[2], r2[3]); const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g2.computeVertexNormals(); return { g2, r0, r0m, r2 }; };
    const roof = (cx, cy, cz, w, d, h, ov, rot = 0) => { const { g2, r0, r0m, r2 } = roofGeo(w, d, h, ov), grp = new THREE.Group(); grp.position.set(cx, cy, cz); grp.rotation.z = rot;
      const rm = M(g2, tile, .03); rm.material = dbl(tile); grp.add(rm); const edge = []; for (let i = 0; i < 4; i++) edge.push(r0[i], r0m[i]); edge.push(r0[0]);
      grp.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge.map(p => V3(...p)), true, 'catmullrom', .2), 80, .12, 6, true), gold, .01));
      grp.add(M(new THREE.TubeGeometry(new THREE.LineCurve3(V3(r2[0][0], 0, r2[0][2] + .15), V3(r2[1][0], 0, r2[1][2] + .15)), 4, .18, 6), gold, .01));
      for (const e of [r2[0], r2[1]]) { const fin = M(new THREE.ConeGeometry(.3, 1.2, 6).rotateX(PI / 2), gold, .01); fin.position.set(e[0], 0, e[2] + .6); fin.rotation.y = Math.sign(e[0]) * .5; grp.add(fin); }
      scene.add(grp); NC(grp); return grp; };
    roof(0, 0, 8.1, 13, 3.4, 2.8, 1.8, PI / 2); roof(0, 0, 11.0, 8.5, 2.6, 2.2, 1.3, PI / 2);
    // the door leaves (pivot groups at the hinges) with iron rings that swing
    S.leaves = [-1, 1].map(sd => { const hinge = new THREE.Group(); hinge.position.set(-.35, sd * 1.97, 0); scene.add(hinge);
      const leaf = M(new RoundedBoxGeometry(.18, 1.95, 4.2, 2, .02), [wood, wood, wood, wood, wood, wood], .015); leaf.position.set(0, -sd * .975, 2.1); hinge.add(leaf);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 4.1), doorM); face.position.set(-.092, -sd * .975, 2.1); face.rotation.set(PI / 2, -PI / 2, 0); hinge.add(face); const back = face.clone(); back.position.x = .092; back.rotation.set(PI / 2, PI / 2, 0); hinge.add(back);
      const pivot = new THREE.Group(); pivot.position.set(-.12, -sd * 1.55, 1.6); hinge.add(pivot); const boss = M(new THREE.SphereGeometry(.07, 12, 8), iron, .004); pivot.add(boss);
      const ring = M(new THREE.TorusGeometry(.14, .026, 10, 28), iron, .005); ring.position.set(-.04, 0, -.14); ring.rotation.set(0, PI / 2, 0); pivot.add(ring);
      const edge = new THREE.Object3D(); edge.position.set(-.1, -sd * 1.9, 1.25); hinge.add(edge); NC(hinge); return { hinge, pivot, sd, ring, edge }; });
    // walls from the gate along Y, tile caps
    for (const sd of [-1, 1]) { NC(B(1.0, 12.5, 3.2, plaster, [0, sd * 12, 1.6], .01)); NC(B(1.5, 12.8, .35, tile, [0, sd * 12, 3.3], .008)); NC(B(1.2, 12.6, .4, stone, [0, sd * 12, .2], .006));
      NC(B(40, .9, 3.0, plaster, [20, sd * 18.2, 1.5], .01)); NC(B(40.4, 1.3, .35, tile, [20, sd * 18.2, 3.1], .008)); }
    // ---------------------------------------------------------------- the courtyard
    { const yard = new THREE.Mesh(new THREE.PlaneGeometry(40, 36), gravel); yard.position.set(20.5, 0, 0); yard.receiveShadow = true; scene.add(yard);
      const ringM = new THREE.MeshBasicMaterial({ color: hex('#8a8476'), transparent: true, opacity: .55, depthWrite: false });
      for (const [x, y, r0] of [[8, 8, 1.6], [16, -9, 1.2], [26, 6, 1.4]]) for (let i = 0; i < 5; i++) { const rg = new THREE.Mesh(new THREE.RingGeometry(r0 + i * .42, r0 + i * .42 + .06, 48), ringM); rg.position.set(x, y, .004); NC(rg); scene.add(rg); }
      for (let x = .9; x < 30; x += 1.15) NC(B(1.05, 2.2, .07, stone, [x, 0, .035], .004)); }
    // rocks in the ring gardens
    for (const [x, y, k] of [[8, 8, 1.1], [16, -9, .8], [26, 6, .95]]) { const G = new THREE.IcosahedronGeometry(1, 2), P0 = G.attributes.position, r = rng(x * 7); for (let i = 0; i < P0.count; i++) { const v = V3(P0.getX(i), P0.getY(i), P0.getZ(i)), kk = 1 + .15 * Math.sin(v.x * 4 + v.y * 3) + (r() - .5) * .08; P0.setXYZ(i, v.x * kk, v.y * kk * .8, v.z * kk * .6); } G.computeVertexNormals();
      const rk = M(G, C('#8a8478', '#34343c', '#5a5a60'), .012); rk.scale.setScalar(k); rk.position.set(x, y, .2 * k); NC(rk); }
    // the great bronze bell in its frame, the striker log on ropes
    { const bx = 11, by = -6; for (const [dx, dy] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) NC(B(.35, .35, 4.6, lacq, [bx + dx, by + dy, 2.3], .01)); for (const dy of [-1.6, 1.6]) NC(B(3.8, .4, .4, wood, [bx, by + dy, 4.4], .01)); NC(B(.45, 3.8, .45, wood, [bx, by, 4.65], .01));
      roof(bx, by, 4.9, 3.6, 3.6, 1.6, .9);
      const prof = [[0, 0], [1.0, 0], [1.05, .15], [.92, .6], [.86, 1.6], [.8, 2.2], [.6, 2.45], [.2, 2.55], [0, 2.56]].map(([r, z]) => new THREE.Vector2(r * .62, z * .62));
      const bell = M(new THREE.LatheGeometry(prof, 32).rotateX(PI / 2), bronze, .015); bell.material = dbl(bronze); bell.position.set(bx, by, 2.75); NC(bell); S.bell = bell;
      const bandT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#7a6a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a3e1e'; for (let x = 8; x < w; x += 20) for (let y = 10; y < h - 8; y += 16) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } });   // knob rows
      const bnd = M(new THREE.CylinderGeometry(.6, .6, .4, 32, 1, true).rotateX(PI / 2), Mt(rep(bandT, 1, 1), '#2a2418', { mid: '#5a4a2a' }), .006); bnd.material = dbl(bnd.material); bnd.position.set(bx, by, 3.9); NC(bnd);
      const log = M(new THREE.CylinderGeometry(.16, .16, 2.6, 12), wood, .01); log.rotation.z = PI / 2; log.position.set(bx - 1.9, by, 3.0); NC(log); S.striker = log;
      for (const dx of [-.9, .9]) { const rp = M(new THREE.CylinderGeometry(.015, .015, 1.4, 5).rotateX(PI / 2), C('#c8b06a', '#5a4a24'), 0, false); rp.position.set(bx - 1.9 + dx * .5, by, 3.7); NC(rp); } }
    // the maple (its leaves fall in live) and stone lanterns, the water basin
    { const tr = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(5, 9, 0), V3(5.4, 9.2, 2), V3(4.8, 8.8, 3.6), V3(5.6, 9.4, 4.6)]), 10, .28, 8), trunkM, .012); NC(tr);
      for (let k = 0; k < 10; k++) { const b = M(new THREE.IcosahedronGeometry(1.4 + R() * .8, 1), C('#d8462a', '#5a1410', '#9a2a1a'), .02); b.position.set(5 + (R() - .5) * 4.5, 9 + (R() - .5) * 4.5, 4.2 + R() * 2.4); b.scale.z = .7; NC(b); } S.maple = V3(5, 9, 5.2); }
    for (const [x, y] of [[3.5, -2.2], [3.5, 2.2], [18, -2.2], [18, 2.2]]) { NC(B(.6, .6, .3, stone, [x, y, .15])); NC(B(.22, .22, 1.1, stone, [x, y, .85])); NC(B(.62, .62, .5, stone, [x, y, 1.65])); const cap = M(new THREE.ConeGeometry(.6, .4, 4).rotateX(PI / 2), stone, .008); cap.position.set(x, y, 2.1); cap.rotation.z = PI / 4; NC(cap);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(.3, .26), flatM('#ffc070', .9)); win.position.set(x - .32, y, 1.65); win.rotation.set(PI / 2, -PI / 2, 0); NC(win); scene.add(win); }
    { const bs = M(new THREE.CylinderGeometry(.7, .8, .7, 16).rotateX(PI / 2), stone, .01); bs.position.set(2.6, -6, .35); NC(bs); const wt = new THREE.Mesh(new THREE.CircleGeometry(.6, 20), C('#5a7a90', '#1a2a3a')); wt.position.set(2.6, -6, .71); NC(wt); scene.add(wt);
      for (let k = 0; k < 2; k++) { const ld = M(new THREE.CylinderGeometry(.02, .02, 1.0, 6).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .003); ld.position.set(2.4 + k * .3, -5.4, .8); ld.rotation.x = 1.2; NC(ld); } }
    // laundry line (north side), brooms, buckets, woodpile
    { for (const x of [12, 18]) NC(B(.15, .15, 2.4, wood, [x, 15.5, 1.2], .006)); const ln = M(new THREE.CylinderGeometry(.01, .01, 6, 4).rotateZ(PI / 2), C('#d8d0c0', '#6a6458'), 0, false); ln.position.set(15, 15.5, 2.3); NC(ln);
      S.cloths = []; for (let k = 0; k < 4; k++) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.1, 4, 6), C(k % 2 ? '#f2eee4' : '#9aa0a8', '#6a6a70', '#c0bcb4')); cl.material.side = THREE.DoubleSide; cl.position.set(13 + k * 1.3, 15.5, 1.75); cl.rotation.x = PI / 2; NC(cl); scene.add(cl); S.cloths.push(cl); }
      for (let k = 0; k < 2; k++) { const st = M(new THREE.CylinderGeometry(.025, .025, 1.6, 6).rotateX(PI / 2), C('#c8b46a', '#5a4a24'), .004); st.position.set(.9, 3.2 + k * .5, .8); st.rotation.y = .2; NC(st); const hd = M(new THREE.ConeGeometry(.22, .5, 10).rotateX(-PI / 2), C('#a88a4a', '#4a3a1c'), .004); hd.position.set(.75, 3.2 + k * .5, .2); NC(hd); }
      for (let k = 0; k < 2; k++) { const bk = M(new THREE.CylinderGeometry(.18, .15, .3, 14, 1, true).rotateX(PI / 2), wood, .004); bk.material = dbl(wood); bk.position.set(1.4 + k * .45, -3.4, .15); NC(bk); }
      for (let k = 0; k < 15; k++) { const lg = M(new THREE.CylinderGeometry(.09, .09, 1.0, 8).rotateZ(PI / 2), C('#8a5a3a', '#3a2216', '#6a4228'), .004); lg.position.set(22 + (k % 5) * .02, -16.6 + (k % 5) * .2, .1 + Math.floor(k / 5) * .17); lg.rotation.z = PI / 2; NC(lg); } }
    // buildings: cloister (south), dining hall with veranda (north), the main hall at the far end
    const hall = (x0, x1, y0, y1, hW, face) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, d = y1 - y0; NC(B(w, d, .7, stone, [cx, cy, .35], .01));
      for (let x = x0; x <= x1 + .01; x += 2.4) for (const y of [y0, y1]) NC(B(.35, .35, hW, lacq, [x, y, .7 + hW / 2], .008));
      const shojiT = texCanvas(256, 256, (c, ww, hh) => { c.fillStyle = '#f3ecdc'; c.fillRect(0, 0, ww, hh); c.fillStyle = '#4a3020'; for (let i = 0; i <= 4; i++) c.fillRect(i * (ww - 8) / 4, 0, 8, hh); for (let j = 0; j <= 6; j++) c.fillRect(0, j * (hh - 8) / 6, ww, 8); });
      const fy = face === '-y' ? y0 : face === '+y' ? y1 : cy, fx = face === '-x' ? x0 : cx, n = face === '-y' ? V3(0, -1, 0) : face === '+y' ? V3(0, 1, 0) : V3(-1, 0, 0), span = face === '-x' ? d : w;
      const sh = SK.sign(span - .4, hW - .3, rep(shojiT, Math.round(span / 2), 1), V3(fx, fy, .7 + (hW - .3) / 2).addScaledVector(n, .03), n); NC(sh);
      NC(B(face === '-x' ? 1.2 : w, face === '-x' ? d : 1.2, .15, wood, [fx + n.x * .7, fy + n.y * .7, .62], .006));   // veranda boards
      roof(cx, cy, .7 + hW, face === '-x' ? d : w, face === '-x' ? w : d, Math.min(5, d * .45), 1.6, face === '-x' ? PI / 2 : 0); };
    hall(9, 25, 12.5, 17.5, 3.2, '-y'); hall(4, 30, -17.5, -13.5, 2.8, '+y'); hall(31, 39, -8, 8, 4.5, '-x');
    // falling leaves (instanced) and the incense haze through the door
    { const lf = new THREE.InstancedMesh(new THREE.CircleGeometry(.06, 5), new THREE.MeshBasicMaterial({ color: hex('#d8462a'), side: THREE.DoubleSide }), 60); S.leaves2 = lf; S.leafSeed = Array.from({ length: 60 }, () => [R(), R(), R(), R()]); NC(lf); scene.add(lf); }
    // far ridges and mist below the stair (west)
    { const mistT = texCanvas(512, 512, (c, w, h) => { const r = rng(7080); for (let i = 0; i < 120; i++) { const x = r() * w, y = r() * h, rad = 40 + r() * 120, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(255,255,255,${.3 + r() * .3})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
      mistT.wrapS = mistT.wrapT = THREE.RepeatWrapping; mistT.repeat.set(3, 3); S.mist = [];
      for (const [z, op] of [[-9, .9], [-6, .6], [-3.5, .35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({ map: mistT.clone(), color: hex('#e8e2ea'), transparent: true, opacity: op, depthWrite: false })); m.material.map.wrapS = m.material.map.wrapT = THREE.RepeatWrapping; m.material.map.repeat.set(3, 3); m.position.set(-150, 0, z); NC(m); scene.add(m); S.mist.push(m); }
      for (const [x, y, r0, hh] of [[-260, 90, 120, 120], [-320, -70, 150, 150], [-400, 20, 200, 170]]) { const pk = M(new THREE.ConeGeometry(r0, hh, 16, 3).rotateX(PI / 2), C('#a8b0c4', '#8a94aa'), 0, false); pk.position.set(x, y, hh / 2 - 20); NC(pk); } }
    { const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN } },
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform vec3 sun; varying vec3 vD; void main(){ float up = clamp(vD.z, -.1, 1.0), s = max(dot(vD, sun), 0.0); vec3 c = mix(vec3(.96, .84, .7), vec3(.44, .6, .84), pow(clamp(up * 1.8, 0.0, 1.0), .7)); c = mix(c, vec3(1.0, .82, .5), pow(s, 4.0) * .7); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}` }));
      NC(sky); scene.add(sky); }
    // ---------------------------------------------------------------- the crow (roof ridge; tilt; falls off backwards; sits on a head)
    { const cm = C('#1c1c24', '#08080c', '#121218', .4), g0 = new THREE.Group(), body = M(new THREE.SphereGeometry(.13, 14, 10), cm, .008); body.scale.set(1.5, .85, .9); g0.add(body);
      const head = new THREE.Group(); head.position.set(.17, 0, .1); g0.add(head); const hd = M(new THREE.SphereGeometry(.075, 12, 10), cm, .006); head.add(hd); const bk = M(new THREE.ConeGeometry(.025, .09, 8).rotateZ(-PI / 2), C('#2a2a30', '#0a0a0e'), .004); bk.position.set(.09, 0, -.01); head.add(bk);
      for (const sd of [-1, 1]) { const ey = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), flatM('#e8e0c8')); ey.position.set(.045, sd * .055, .02); head.add(ey); const pu = new THREE.Mesh(new THREE.SphereGeometry(.006, 6, 5), flatM('#000')); pu.position.set(.054, sd * .062, .02); head.add(pu); }
      const tail = M(new THREE.ConeGeometry(.06, .22, 4).rotateZ(PI / 2), cm, .006); tail.position.set(-.27, 0, -.02); g0.add(tail);
      const wingG = new THREE.BufferGeometry(); wingG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.25, .05, 0, -.1, .3, 0, 0, 0, 0, .05, .26, 0, -.1, .3, 0], 3)); wingG.computeVertexNormals(); const wm = dbl(cm);
      const wl = new THREE.Mesh(wingG, wm), wr = new THREE.Mesh(wingG, wm); wl.position.set(0, .06, .05); wr.position.set(0, -.06, .05); wr.scale.y = -1; g0.add(wl, wr);
      for (const sd of [-1, 1]) { const lg = M(new THREE.CylinderGeometry(.008, .008, .12, 5).rotateX(PI / 2), C('#2a2a30', '#0a0a0e'), 0, false); lg.position.set(0, sd * .04, -.14); g0.add(lg); }
      scene.add(g0); NC(g0); S.crow = { g0, head, wl, wr }; }
    // ---------------------------------------------------------------- light: dawn sun low from +X (through the gate toward the stair), cool sky fill
    const sun = new THREE.DirectionalLight(0xffc878, 3.0); sun.position.copy(V3(5, 0, 2).addScaledVector(SUN, 60)); sun.target.position.set(5, 0, 2); scene.add(sun.target); sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 26, bottom: -26, near: 5, far: 150 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .05; scene.add(sun);
    scene.add(new THREE.HemisphereLight(0xa8bcd8, 0x5a4a3a, .45)); const fill = new THREE.DirectionalLight(0x9fb4d0, .45); fill.position.set(-30, 10, 15); scene.add(fill);
    const doorGlow = new THREE.PointLight(0xffc070, 0, 8, 1.4); doorGlow.position.set(-.8, 0, 2); scene.add(doorGlow); S.doorGlow = doorGlow;
    S.lights = { sun, fill };
    return {};
  });
  const T = { group: api.root, stepPoint, lights: S.lights, sun: SUN.clone() };
  T.anchors = { threshold: V3(-.3, 0, 0), step1000: S.t1000.clone(), ringL: V3(-.51, .42, 1.46), ringR: V3(-.51, -.42, 1.46), roofRidge: V3(0, 0, 13.4), bell: S.bell.position.clone(), striker: S.striker.position.clone(), maple: S.maple, abbot: V3(2.2, .8, 0), sweep: V3(5.5, -2, 0), yardView: V3(9, 2, 1.5) };
  T.cams = { stairUp: [V3(-6, -1.2, -1.2), V3(0, 0, 3.2), 28], doorFace: [V3(-2.6, -.4, 1.6), V3(0, 0, 1.6), 40], inside: [V3(7, 1.5, 1.6), V3(-1, 0, 1.4), 32], tiny: [V3(-14, -3, -3), V3(0, 0, 3), 30], yard: [V3(2.2, -11, 2.6), V3(16, 4, 1.0), 26], step: [V3(-1.1, -.55, 1.1), V3(-.45, 0, 0), 40] };
  T.show = v => { api.root.visible = v; };
  T.env = () => { scene.background = hex('#e8dccc'); scene.fog = new THREE.FogExp2(hex('#e6dcd0'), .006); };
  // leaf 0 = the -Y leaf (its ring is anchors.ringR), leaf 1 = the +Y leaf; T.ring(i) / T.edge(i): world grip points after the last live(t)
  T.ring = i => S.leaves[i].ring.getWorldPosition(V3()).add(V3(0, 0, -.14)); T.edge = i => S.leaves[i].edge.getWorldPosition(V3());
  T.door = (uL, uR) => { [uL, uR].forEach((u, i) => { S.door[i] = u; }); };
  let crowSt = { state: 'roof', t: 0, pos: null };
  T.crow = (state, t = 0, pos = null) => { crowSt = { state, t, pos }; };
  T.live = t => {
    // door angles (the rings swing after the motion: damped pendulum keyed on the door's angular speed)
    S.leaves.forEach((L, i) => { const u = S.door[i], ang = -L.sd * u * 100 * PI / 180; L.hinge.rotation.z = ang;
      const sw = Math.sin(t * 6.5 + i) * .35 * Math.exp(-((t * .7) % 3)) * (u > .01 && u < .99 ? 1 : .4); L.pivot.rotation.y = sw; });
    S.doorGlow.intensity = 2.4 * Math.max(S.door[0], S.door[1]);
    // leaves fall from the maple, drift, land and stay a while (deterministic cycles)
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(); S.leafSeed.forEach(([a, b, c, d], i) => { const life = 6 + c * 4, ph = ((t / life + d) % 1 + 1) % 1, z = Math.max(.01, 5.5 - ph * 7), x = S.maple.x + (a - .5) * 5 + Math.sin(ph * 9 + i) * .6 + ph * 2, y = S.maple.y + (b - .5) * 5 + Math.cos(ph * 7 + i) * .5 - ph * 1.5;
      q.setFromEuler(new THREE.Euler(ph * 20 + i, ph * 13, ph * 8)); if (z <= .011) q.setFromEuler(new THREE.Euler(0, 0, i)); m4.compose(V3(x, y, z), q, V3(1, 1, 1)); S.leaves2.setMatrixAt(i, m4); }); S.leaves2.instanceMatrix.needsUpdate = true;
    S.mist.forEach((m, i) => { m.material.map.offset.set(t * .004 * (i + 1), t * .002); });
    S.cloths.forEach((cl, k) => { cl.rotation.y = .08 * Math.sin(t * 2.1 + k); });
    // crow
    const cw = S.crow, st = crowSt; cw.g0.visible = st.state !== 'hide';
    const perch = st.pos || V3(-.2, .6, 13.45);
    if (st.state === 'roof' || st.state === 'tilt') { cw.g0.position.copy(perch); cw.g0.rotation.set(0, 0, PI); cw.head.rotation.set(st.state === 'tilt' ? .5 : .1 * Math.sin(t * 1.3), 0, st.state === 'tilt' ? 0 : .3 * Math.sin(t * .7)); cw.wl.rotation.x = .1; cw.wr.rotation.x = -.1; }
    else if (st.state === 'fall') { const a = st.t; cw.g0.position.set(perch.x - .5 * a, perch.y, perch.z + 1.2 * a - 4.9 * a * a); cw.g0.rotation.set(0, -a * 6, PI); /* tips over backwards, off the edge */ const fl = Math.sin(a * 30); cw.wl.rotation.x = .9 * fl; cw.wr.rotation.x = -.9 * fl; }
    else if (st.state === 'head' && st.pos) { cw.g0.position.copy(st.pos).add(V3(0, 0, .12)); cw.g0.rotation.set(0, 0, PI * .1 + .1 * Math.sin(t)); cw.head.rotation.set(.2 * Math.sin(t * 1.7), 0, .4 * Math.sin(t * .9)); cw.wl.rotation.x = .1; cw.wr.rotation.x = -.1; }
  };
  T.live(0);
  return T;
}
