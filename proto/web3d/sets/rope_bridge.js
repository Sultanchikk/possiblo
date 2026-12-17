// sets/rope_bridge.js: rope_bridge + storm (monk_crush c10 s048-s067): the old rope bridge over a 200 m gorge in a mountain thunderstorm, the
// herb path on the near cliff, the little wooden shelter on the far cliff. Helper 2 (claude/monk-c01-sets-fx). Include sets/tartarus/kit.js first.
// Generic mountain place: no real location, no script (the shelter plaque carries abstract strokes).
//
// Clutter list (written first): NEAR CLIFF: a ledge of wet dark rock with moss and tufts, a worn path and stone steps down to it, two thick
//   anchor posts wrapped in rope with frayed ends, a stone marker, a herb-basket hook, puddles, a bent pine clinging to the edge; THE BRIDGE: 30 m
//   of plank deck sagging in a catenary, lashed planks (several missing, one rotten that SNAPS), two foot cables under the deck edges, two
//   handrail ropes at hip height, vertical suspenders every metre, frayed knots; THE GORGE: rough rock walls dropping into layered mist, a white
//   river thread 200 m below, a thin waterfall on the far wall; FAR CLIFF: the same rock, anchor posts, the shelter (four posts, a bark roof
//   dripping, a plank floor, a bench along the back, a lantern, a plaque of strokes, a stack of herb baskets); BEYOND: ridge silhouettes in rain
//   and, far up the other mountain, the zigzag of the thousand steps (shown by the lightning, c10_s066); SKY: low storm clouds, lightning.
// Live (deterministic in t): the bridge sways and bounces (catenary + side sway), rain streaks around the camera, mist drifts, the river
//   shimmers, lightning (flash(t) list: sky + key light spike, a jagged bolt), drips from the shelter roof, the plank snap and fall.
// Depth layers (from the near cliff): 1 near anchor posts + pine, 2 the bridge and the two on it, 3 gorge mist, 4 far cliff + shelter,
//   5 far ridges + the steps mountain, 6 the storm sky.
//
// Plan (Z up, metres): the bridge runs along +X from the near anchors (x 0) to the far anchors (x 30); deck top z 0 at both ends, sag 1.6 m
//   in the middle; width 1.0 (y -.5..+.5); handrails at deck + 1.0. Near cliff x < 0 (top z 0), far cliff x > 30 (top z 0). Gorge floor z -200.
//   The shelter on the far cliff at x 33..36, y -1.6..1.6, its bench along the back (x 35.6), sitters face -X (back across the gorge).
// API: const RB = buildRopeBridge(); RB.group; RB.show(v); RB.env(); RB.live(t);
//   RB.deck(x, t) -> world point on the deck centre line at bridge x (sag + sway); RB.rail(x, side, t) -> handrail point (side +1 / -1);
//   RB.snap(i, t0) the plank index that breaks at t0 (falls after); RB.gap(x) true where a plank is missing; RB.flash(t) -> 0..1 lightning;
//   RB.rainAt(v) centre of the rain box (follow the camera); RB.anchors { abbot, nearEnd, farEnd, bench, catSeat, stepsMtn }; RB.cams.
function buildRopeBridge() {
  const PI = Math.PI, R = rng(1010), L = 30, SAG = 1.6, W = .5, S = { rainC: V3(), snapI: -1, snapT: 1e9 };
  const FLASH = [78.95, 80.4, 82.35, 82.9, 86.2, 91.0, 97.6, 104.0, 116.0, 116.35];   // chunk times of the lightning strikes (c10)
  const flash = t => { let k = 0; for (const f of FLASH) { const a = t - f; if (a >= 0 && a < .5) k = Math.max(k, (a < .06 ? 1 : a < .12 ? .35 : a < .18 ? .9 : Math.exp(-(a - .18) * 9) * .8)); } return k; };
  const sway = t => .22 * Math.sin(t * 1.15) + .08 * Math.sin(t * 2.7 + 1), bounce = t => .05 * Math.sin(t * 3.1);
  const deck = (x, t = 0) => { const u = clamp(x / L, 0, 1), b = 4 * u * (1 - u); return V3(x, sway(t) * b, -SAG * b + bounce(t) * b); };
  const rail = (x, side, t = 0) => deck(x, t).add(V3(0, side * (W + .05), 1.0 - .12 * Math.sin(PI * clamp(x / L, 0, 1))));
  const NP = 90, MISSING = new Set([14, 15, 31, 47, 48, 49, 63, 77]), plankX = i => .2 + i * (L - .4) / (NP - 1);
  const api = SK.build('rope_bridge', root => {
    const { T, rep, mat, B } = SK, C = SK.col;
    const NC = m => { m.traverse(x => { x.userData.noCollide = true; }); return m; };
    const rockT = texCanvas(512, 512, (c, w, h) => { const r = rng(1011); c.fillStyle = '#5a5e66'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r() < .5 ? '20,22,28' : '140,146,156'},${.08 + r() * .15})`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 40, 4 + r() * 16, r() * 3, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(15,16,20,.45)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - .5) * 60; y += r() * 40; c.lineTo(x, y); } c.stroke(); }
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(70,110,60,${.25 + r() * .3})`; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 20, 3 + r() * 8, 0, 0, 7); c.fill(); }
      SK.noise(c, w, h, 3000, .08, r); });
    const rock = mat(rep(rockT, 3, 3), '#1c1e24', { mid: '#3c4048', rim: .4 }), rockFace = mat(rep(rockT, 6, 20), '#16181e', { mid: '#34383f', rim: .3 });
    const wood = mat(rep(T.wood('#6a5038', 1012, 3), 1, 1), '#20160c', { mid: '#45321f', rim: .5 }), woodDk = mat(rep(T.wood('#4a3624', 1013, 3), 1, 1), '#140c06', { rim: .4 });
    const ropeM = C('#a88a58', '#4a3a20', '#7a6440', .6), moss = C('#4a6a3a', '#1a2a14', '#30482a', .3), wet = C('#2a2e36', '#0c0e12', null, 1.2);
    // cliffs: displaced blocks (top z 0), faces dropping into the gorge
    const cliff = (x0, x1, faceX, dir) => { const sx = Math.abs(x1 - x0), g = new THREE.BoxGeometry(sx, 400, 220, 12, 120, 40), p = g.attributes.position, r = rng(1014 + x0);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), face = Math.abs(x - dir * sx / 2) < .01; const n = Math.sin(y * .7 + z * .3) * .8 + Math.sin(y * 2.3 - z * 1.1) * .35 + Math.sin(y * .09) * 3 + (r() - .5) * .4;
        if (face) p.setX(i, x + dir * n * (z > 105 ? .2 : 1)); if (z > 109.9) p.setZ(i, z + (face ? 0 : (r() - .5) * .08)); }
      g.computeVertexNormals(); const m = M(g, [rockFace, rockFace, rockFace, rockFace, rock, rockFace], .01); m.position.set((x0 + x1) / 2, 0, -110); NC(m); return m; };
    cliff(-40, 0, 0, 1); cliff(L, L + 40, L, -1);
    // gorge side walls far off (so the gorge reads as a slot), mist layers, the river thread, a thin waterfall on the far wall
    const mistT = texCanvas(512, 512, (c, w, h) => { const r = rng(1015); for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * h, rad = 40 + r() * 140, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(255,255,255,${.25 + r() * .3})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
    S.mist = [[-14, .55], [-40, .7], [-90, .85], [-150, .95]].map(([z, op]) => { const tx = mistT.clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 3); tx.needsUpdate = true;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(L + 8, 400), new THREE.MeshBasicMaterial({ map: tx, color: hex('#6e788c'), transparent: true, opacity: op * .8, depthWrite: false })); tx.repeat.set(2, 10); m.position.set(L / 2, 0, z); NC(m); scene.add(m); return m; });
    { const g = new THREE.PlaneGeometry(3, 140, 1, 40); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + Math.sin(p.getY(i) * .08) * 4); const rv = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: hex('#e8eef4') })); rv.position.set(L / 2, 0, -199); NC(rv); scene.add(rv); S.river = rv; }
    { const wf = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 120), new THREE.MeshBasicMaterial({ color: hex('#d8e0ea'), transparent: true, opacity: .6, depthWrite: false })); wf.position.set(L - .3, 18, -70); wf.rotation.set(PI / 2, -PI / 2, 0); NC(wf); scene.add(wf); }
    // near cliff top: the ledge, path stones, moss, tufts, a stone marker, the bent pine, puddles
    for (let i = 0; i < 14; i++) { const st = M(new THREE.CylinderGeometry(.35 + R() * .2, .4 + R() * .2, .12, 7), rock, .006); st.position.set(-1.6 - i * .75, (R() - .5) * .5 + Math.sin(i * .5) * .6, .02); st.rotation.z = R() * 3; NC(st); }
    for (let i = 0; i < 40; i++) { const tf = M(new THREE.ConeGeometry(.08 + R() * .06, .25 + R() * .2, 5).rotateX(PI / 2), moss, 0, false); const s = R() < .5 ? -1 : 1; tf.position.set(-R() * 12, s * (1.2 + R() * 4), .1); NC(tf); }
    for (let i = 0; i < 18; i++) { const bd = M(new THREE.DodecahedronGeometry(.25 + R() * .5, 0), rock, .01); const s = R() < .5 ? -1 : 1; bd.position.set(-R() * 14 + 1, s * (1.6 + R() * 6), .1); bd.scale.z = .6; NC(bd); }
    { const mk = M(new RoundedBoxGeometry(.3, .2, .9, 2, .05), rock, .008); mk.position.set(-1.0, -1.5, .45); NC(mk); }
    { const pine = new THREE.Group(); pine.position.set(-.8, 2.6, 0); const tr = M(new THREE.CylinderGeometry(.08, .16, 4.5, 7), woodDk, .008); tr.rotation.set(-.35, .2, 0); tr.position.set(.3, -.6, 2.1); pine.add(tr);
      const pm = C('#2e4a38', '#0e1a14', '#1e3228'); for (let k = 0; k < 6; k++) { const pd = M(new THREE.SphereGeometry(.9 - k * .08, 8, 6), pm, .01); pd.scale.set(1.4, 1.2, .45); pd.position.set(.4 + k * .12, -.6 - k * .35, 2.2 + k * .5); pine.add(pd); } NC(pine); scene.add(pine); S.pine = pine; }
    for (let i = 0; i < 6; i++) { const pu = new THREE.Mesh(new THREE.CircleGeometry(.25 + R() * .3, 16), new THREE.MeshBasicMaterial({ color: hex('#7a8494'), transparent: true, opacity: .55 })); pu.position.set(-1.5 - R() * 6, (R() - .5) * 1.2, .012); NC(pu); scene.add(pu); }
    // anchor posts (both ends) wrapped in rope
    const anchorPost = (x, y) => { const p = M(new THREE.CylinderGeometry(.13, .16, 1.9, 10), woodDk, .008); p.rotation.x = PI / 2; p.position.set(x, y, .75); NC(p);
      for (let k = 0; k < 6; k++) { const wr = M(new THREE.TorusGeometry(.16, .025, 6, 14), ropeM, .002); wr.position.set(x, y, .55 + k * .07); NC(wr); }
      const cap = M(new THREE.ConeGeometry(.17, .14, 10).rotateX(PI / 2), woodDk, .005); cap.position.set(x, y, 1.77); NC(cap); };
    for (const x of [-.35, L + .35]) for (const sd of [-1, 1]) anchorPost(x, sd * .75);
    // far cliff: the shelter (posts, bark roof, floor, bench, lantern, plaque, baskets)
    { const sx = 33, ex = 36.2; B(ex - sx, 3.2, .12, wood, [(sx + ex) / 2, 0, .06], .006);
      for (const x of [sx, ex]) for (const y of [-1.5, 1.5]) B(.16, .16, 2.4, woodDk, [x, y, 1.2], .006);
      const roofM = mat(rep(T.wood('#3a2a1c', 1016, 6), 2, 1), '#100a06', { rim: .3 });
      for (const sd of [-1, 1]) { const rf = M(new THREE.BoxGeometry(ex - sx + 1.0, 2.0, .1), roofM, .01); rf.position.set((sx + ex) / 2, sd * .85, 2.75); rf.rotation.x = -sd * .42; NC(rf); }
      B(ex - sx + 1.0, .12, .12, woodDk, [(sx + ex) / 2, 0, 3.15], .005);
      B(.45, 2.6, .08, wood, [35.6, 0, .5], .005); for (const y of [-1.1, 0, 1.1]) B(.08, .08, .44, woodDk, [35.6, y, .24], .003); B(.06, 2.6, .5, wood, [35.88, 0, .85], .004);
      const lant = M(new THREE.CylinderGeometry(.1, .1, .22, 8).rotateX(PI / 2), C('#f0d8a0', '#8a6a30'), .004); lant.position.set(34.6, 1.3, 2.1); NC(lant);
      const lg = new THREE.PointLight(0xffc070, 1.2, 6, 1.5); lg.position.set(34.6, 1.3, 2.0); scene.add(lg); S.lamp = lg;
      const plq = SK.sign(.5, .7, texCanvas(128, 180, (c, w, h) => { c.fillStyle = '#5a3a20'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8d8b0'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(30 + i * 34, 30); c.quadraticCurveTo(44 + i * 34, 90, 28 + i * 34, 150); c.stroke(); } }), V3(33.08, 0, 2.0), V3(-1, 0, 0)); void plq;
      for (let k = 0; k < 3; k++) { const bk = M(new THREE.CylinderGeometry(.22, .17, .3, 10, 1, true).rotateX(PI / 2), C('#b89860', '#5a4420'), .005); bk.material.side = THREE.DoubleSide; bk.position.set(35.3, -1.25, .2 + k * .28); NC(bk); }
      S.drips = Array.from({ length: 24 }, (_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(.018, 5, 4), new THREE.MeshBasicMaterial({ color: hex('#c8d4e4') })); d.userData.s = [R(), R()]; NC(d); scene.add(d); return d; }); }
    // far side rocks and pines
    for (let i = 0; i < 16; i++) { const bd = M(new THREE.DodecahedronGeometry(.3 + R() * .6, 0), rock, .01); const s = R() < .5 ? -1 : 1; bd.position.set(L + 1 + R() * 12, s * (2 + R() * 6), .15); bd.scale.z = .6; NC(bd); }
    for (let i = 0; i < 9; i++) { const g = new THREE.Group(); const s = R() < .5 ? -1 : 1; g.position.set(L + 4 + R() * 10, s * (3 + R() * 7), 0); const pm = C('#2e4a38', '#0e1a14', '#1e3228');
      for (let k = 0; k < 4; k++) { const pd = M(new THREE.ConeGeometry(1.1 - k * .2, 1.6, 8).rotateX(PI / 2), pm, .01); pd.position.z = 1.2 + k * 1.0; g.add(pd); } const tr = M(new THREE.CylinderGeometry(.08, .12, 2, 6).rotateX(PI / 2), woodDk, .005); tr.position.z = .8; g.add(tr); NC(g); scene.add(g); }
    // beyond: ridges in rain and the steps mountain with its zigzag stair (pale stone, lit by the lightning)
    const ridge = C('#3a4254', '#1a2030'), ridge2 = C('#2c3444', '#141824');
    for (const [x, y, r0, hh, m] of [[140, -60, 70, 90, ridge], [180, 40, 90, 120, ridge], [260, -20, 120, 160, ridge2], [120, 90, 60, 70, ridge2]]) { const pk = M(new THREE.ConeGeometry(r0, hh, 10, 3).rotateX(PI / 2), m, 0, false); pk.position.set(x, y, hh / 2 - 60); NC(pk); }
    { const mx = 220, my = 70, mtn = M(new THREE.ConeGeometry(110, 180, 12, 3).rotateX(PI / 2), ridge2, 0, false); mtn.position.set(mx, my, 30); NC(mtn); S.stepsMtn = V3(mx - 60, my, 50);
      const stM = new THREE.MeshBasicMaterial({ color: hex('#9aa2b2') }); S.stepsM = stM; const surf = d => 120 - d / 110 * 180;   // the cone face toward the gorge (-X): z at distance d from the axis
      for (let k = 0; k < 8; k++) { const d0 = 100 - k * 11, d1 = d0 - 11, y0 = (k % 2 ? 1 : -1) * 22, y1 = -y0;
        for (let j = 0; j < 22; j++) { const u = j / 22, d = lerp(d0, d1, u), yy = lerp(y0, y1, u), st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, .9), stM);
          st.position.set(mx - Math.sqrt(Math.max(1, d * d - yy * yy)), my + yy, surf(d) + .6); st.rotation.z = Math.atan2(y1 - y0, -(d1 - d0)); NC(st); scene.add(st); } } }
    // sky dome (storm) and cloud layers
    { const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { fl: { value: 0 } },
        vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform float fl; varying vec3 vD; void main(){ float up = clamp(vD.z, -.2, 1.0); vec3 c = mix(vec3(.30,.33,.40), vec3(.13,.15,.20), pow(clamp(up * 1.6, 0.0, 1.0), .6)); c = mix(c, vec3(.82,.86,1.0), fl * .75); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}' }));
      NC(sky); scene.add(sky); S.sky = sky; }
    const cloudT = texCanvas(512, 256, (c, w, h) => { const r = rng(1017); for (let i = 0; i < 70; i++) { const x = r() * w, y = h * .3 + r() * h * .5, rad = 30 + r() * 90, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, `rgba(${60 + r() * 30},${66 + r() * 30},${80 + r() * 30},.7)`); gg.addColorStop(1, 'rgba(60,66,80,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
    S.clouds = [0, 1, 2, 3, 4, 5].map(k => { const m = new THREE.Mesh(new THREE.PlaneGeometry(300, 120), new THREE.MeshBasicMaterial({ map: cloudT, transparent: true, depthWrite: false, opacity: .85 })); const a = k * 1.05; m.position.set(L / 2 + Math.cos(a) * 260, Math.sin(a) * 260, 70 + (k % 3) * 25); m.lookAt(V3(L / 2, 0, 40)); NC(m); scene.add(m); return m; });
    // the bolt: a jagged ribbon in the sky, shown at each flash
    { const pts = []; let x = 0, z = 0; for (let k = 0; k < 14; k++) { pts.push(V3(x, 0, z)); x += (R() - .5) * 9; z -= 7 + R() * 5; } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .7, 4); const bolt = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: hex('#eef4ff') })); bolt.visible = false; NC(bolt); scene.add(bolt); S.bolt = bolt; }
    // the bridge: planks, foot cables, handrails, suspenders (rebuilt each frame from deck())
    S.planks = Array.from({ length: NP }, (_, i) => { const pk = M(new RoundedBoxGeometry(.26, 1.02 + (R() - .5) * .06, .05, 1, .01), i === 31 ? C('#4a4036', '#1a140e') : wood, .004); pk.userData.tilt = (R() - .5) * .08; pk.userData.dz = (R() - .5) * .012; pk.visible = !MISSING.has(i); NC(pk); scene.add(pk); return pk; });
    S.ropes = [[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([sd, up]) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), ropeM); m.frustumCulled = false; NC(m); scene.add(m); return { m, sd, up }; });
    S.susp = Array.from({ length: 2 * 29 }, () => { const m = M(new THREE.CylinderGeometry(.012, .012, 1, 4), ropeM, .002); NC(m); scene.add(m); return m; });
    S.knots = Array.from({ length: 2 * 29 }, () => { const m = M(new THREE.SphereGeometry(.03, 6, 4), ropeM, .002); NC(m); scene.add(m); return m; });
    // rain streaks (box around S.rainC), splashes on the planks
    { const N = 3200; S.rain = []; const pos = new Float32Array(N * 6); for (let i = 0; i < N; i++) S.rain.push([R() * 30 - 15, R() * 30 - 15, R() * 16 - 4, .8 + R() * .5]);
      const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.BufferAttribute(pos, 3)); S.rainL = new THREE.LineSegments(g0, new THREE.LineBasicMaterial({ color: 0xc8d4e8, transparent: true, opacity: .5, depthWrite: false })); S.rainL.frustumCulled = false; NC(S.rainL); scene.add(S.rainL); }
    // light: dim storm key from the far side (cold), hemisphere fill, the flash light
    const key = new THREE.DirectionalLight(0x9fb0d0, 1.1); key.position.set(60, -30, 60); key.target.position.set(L / 2, 0, 0); scene.add(key.target); key.castShadow = true;
    Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 5, far: 200 }); key.shadow.camera.updateProjectionMatrix(); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .05; scene.add(key);
    const hemi = new THREE.HemisphereLight(0x7a88a8, 0x2a2622, .7); scene.add(hemi);
    const fl = new THREE.DirectionalLight(0xe8f0ff, 0); fl.position.set(L / 2 + 40, 30, 80); fl.target.position.set(L / 2, 0, 0); scene.add(fl.target); scene.add(fl);
    S.lights = { key, hemi, fl };
    return {};
  });
  const tube = (pts, r) => { const c = new THREE.CatmullRomCurve3(pts); return new THREE.TubeGeometry(c, pts.length * 2, r, 5); };
  const T = { group: api.root, deck, rail, flash, plankX, L };
  T.anchors = { abbot: V3(-1.6, 1.05, 0), nearEnd: V3(.4, 0, 0), farEnd: V3(L - .4, 0, 0), bench: V3(35.35, 0, .54), catSeat: V3(35.35, 0, .54), stepsMtn: S.stepsMtn, shelter: V3(34.6, 0, 0) };
  T.cams = { gorge: [V3(-9, -14, 6), V3(12, 0, -1), 22], near: [V3(-4.5, -2.2, 1.6), V3(4, 0, .3), 30], side: [V3(10, -9, 1.0), V3(10, 0, -.6), 28], shelter: [V3(32.2, -1.2, 1.2), V3(35.4, 0, .8), 30] };
  T.show = v => { api.root.visible = v; };
  T.env = () => { scene.background = hex('#2a3040'); scene.fog = new THREE.FogExp2(hex('#3a4252'), .006); };
  T.rainAt = v => { S.rainC.copy(v); };
  T.snap = (i, t0) => { S.snapI = i; S.snapT = t0; };
  T.gap = x => { const i = Math.round((x - .2) / ((L - .4) / (NP - 1))); return MISSING.has(i) || (i === S.snapI && S.t > S.snapT); };
  T.live = t => {
    S.t = t; const fk = flash(t);
    // planks on the catenary; the snapped plank tumbles into the gorge
    S.planks.forEach((pk, i) => { const x = plankX(i), p = deck(x, t), p2 = deck(x + .1, t), tilt = Math.atan2(p2.z - p.z, .1);
      if (i === S.snapI && t > S.snapT) { const a = t - S.snapT; pk.position.copy(deck(x, S.snapT)).add(V3(.2 * a, .3 * a, -4.9 * a * a - .5 * a)); pk.rotation.set(a * 5, a * 3, a * 2); pk.visible = a < 4; return; }
      pk.visible = !MISSING.has(i); pk.position.copy(p).add(V3(0, 0, -.025 + pk.userData.dz)); pk.rotation.set(sway(t) * .15 * Math.sin(PI * x / L) + pk.userData.tilt, -tilt, 0); });
    // ropes
    for (const r of S.ropes) { const pts = []; for (let k = 0; k <= 30; k++) { const x = -.35 + k * (L + .7) / 30; pts.push(r.up ? rail(x, r.sd, t) : deck(x, t).add(V3(0, r.sd * (W + .03), -.06))); }
      pts[0].copy(V3(-.35, r.sd * .75, r.up ? 1.6 : .7)); pts[pts.length - 1].copy(V3(L + .35, r.sd * .75, r.up ? 1.6 : .7)); r.m.geometry.dispose(); r.m.geometry = tube(pts, r.up ? .03 : .036); }
    S.susp.forEach((m, k) => { const sd = k % 2 ? 1 : -1, x = 1 + Math.floor(k / 2); const a = rail(x, sd, t), b = deck(x, t).add(V3(0, sd * (W + .03), -.06)), mid = a.clone().add(b).multiplyScalar(.5);
      m.position.copy(mid); m.scale.set(1, a.distanceTo(b), 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), a.clone().sub(b).normalize()); S.knots[k].position.copy(a); });
    // mist drift, river shimmer, clouds, the sky flash, the bolt, the flash light, the steps glow, rain, drips
    S.mist.forEach((m, i) => { m.material.map.offset.set(t * .006 * (i + 1), t * .01); });
    S.sky.material.uniforms.fl.value = fk; S.lights.fl.intensity = 4.5 * fk; S.lights.hemi.intensity = .7 + 1.2 * fk; S.stepsM.color.set(fk > .2 ? '#e8ecf4' : '#5a6272');
    S.bolt.visible = fk > .5; if (S.bolt.visible) { const seed = FLASH.findIndex(f => t - f >= 0 && t - f < .5); S.bolt.position.set(90 + 30 * Math.sin(seed * 2.1), -60 + 70 * Math.cos(seed * 1.3), 160); S.bolt.rotation.z = seed; }
    S.clouds.forEach((m, k) => { m.position.z = 70 + (k % 3) * 25 + 3 * Math.sin(t * .2 + k); });
    const P = S.rainL.geometry.attributes.position, c = S.rainC; S.rain.forEach(([x, y, z0, k], i) => { const z = ((z0 - t * 11 * k) % 16 + 16) % 16 - 4, X = c.x + x + z * .12, Y = c.y + y + z * .05; P.setXYZ(i * 2, X, Y, c.z + z); P.setXYZ(i * 2 + 1, X - .06, Y - .025, c.z + z + .5 * k); }); P.needsUpdate = true;
    S.drips.forEach((d, i) => { const [a, b] = d.userData.s, ph = ((t * 1.3 + a) % 1 + 1) % 1, side = i % 2 ? 1 : -1; d.position.set(33 + b * 3.2, side * 1.72, 2.25 - 2.2 * ph * ph); });
    S.lamp.intensity = 1.2 + .15 * Math.sin(t * 7) * Math.sin(t * 3.3);
  };
  T.live(78);
  return T;
}
