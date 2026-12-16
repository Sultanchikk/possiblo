// patrol_ship (tartarus, BIBLE §4 space_tartarus: "forty patrol ships, MAX 2 G stencilled on the hull"; c09_s038-s040): a Tartarus patrol ship.
// Clutter list (a sleek armoured interceptor, factory-made where Nox's ship is scrap): a long flattened arrow hull of dark gunmetal armour in clean
// panel lines, a raised armoured spine, a glass bubble cockpit with a real room inside (floor, seat, a red console) for a pilot, swept wing blades
// with anhedral and armour plates, two canted tail fins, twin rear engines (red-white glow, plume), twin nose cannons, red running lights
// (wing tips, tail fins, a spine strip, the nose), white stencils "MAX 2 G" on both flanks and the unit number "P-17" on the wings, a red
// band on the nose. No Helix marks (station property only).
// Plan (ship-local metres, Z up, nose +X; origin = hull centre; 8.0 m long, wing span 8.0 m):
//   hull x -4.0..4.0, half width 1.35, z -.6..+.78; cockpit opening x .3..1.9, |y| < .5; bubble centre (1.1, 0, .55) radii (1.0, .56, .6), top z 1.15;
//   pilot seat top o.pilotLocal = (.8, 0, -.12), facing +X (a seated tartarus_guard fits: head near z .8); engines at y +-.72, nozzles at x -4.55.
// API: const P = patrolShip417({ scale = 1, ink = .014, seed, unit = 'P-17' }); P.root; P.update(t, { fold 0..1, freeze 0..1, engine 0..1 });
//      fold dents every vertex toward the hull axis in creases (a pure function of position, so plates and decals stay glued) and cracks the
//      "MAX 2 G" stencil; freeze = the honey shell (a pale lensing skin) + engines straining; P.pilot() world seat point; P.glass() world bubble centre.

function patrolShip417(opt = {}) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); scene.add(root);
  const o = { body }, ol = opt.ink ?? .014, P = { root, o, len: 8 };
  const add = (m, p = body) => { p.add(m); return m; };
  const invGeo = G => { const I = G.index.array; for (let i = 0; i < I.length; i += 3) { const t2 = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t2; } const Nn = G.attributes.normal.array; for (let i = 0; i < Nn.length; i++) Nn[i] *= -1; return G; };   // a room seen from inside, front faces (BackSide drops out of the ink + bloom passes)

  const mk = (g, m, w = ol, p = body) => add(M(g, m, w), p);
  const panelTex = (seed, o2 = {}) => texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#e2e4e8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(255,255,255,${r() * .05})`; c.fillRect(r() * w, r() * h, 20 + r() * 60, 1); }
    c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 3; const g = o2.grid || 4;
    for (let k = 0; k <= g; k++) { c.beginPath(); c.moveTo(k * w / g, 0); c.lineTo(k * w / g, h); c.stroke(); }
    for (let k = 0; k <= g; k++) { c.beginPath(); c.moveTo(0, k * h / g + (k % 2) * 30); c.lineTo(w, k * h / g + (k % 2) * 30); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.4)'; for (let k = 0; k < 60; k++) { c.beginPath(); c.arc(r() * w, r() * h, 2.5, 0, 7); c.fill(); }
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,255,255,${.3 + r() * .4})`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 1 + r() * 3); } });
  const armT = panelTex(41); armT.wrapS = armT.wrapT = THREE.RepeatWrapping; armT.repeat.set(3, 2);
  const armour = cel417('#4a505a', '#14161b', '#2c3037', .6, armT), plateM = cel417('#5c636e', '#191c22', '#363b43', .6, panelTex(42, { grid: 2 }));
  const dark = cel417('#25282e', '#08090b', '#16181c', .3), redM = cel417('#a8282a', '#3a0808', null, .4), steel = cel417('#8a9098', '#26282c', null, .5);
  const glassM = cel417('#7aa0c0', '#203040', '#40607a', .9); glassM.transparent = true; glassM.opacity = .38; glassM.depthWrite = false;
  // ---------------------------------------------------------------- hull loft (superellipse sections), cockpit opening cut out of the top
  const SEC = [{ x: -4.0, w: 2.0, ht: .5, hb: .45, z: 0, n: 2.6 }, { x: -3.2, w: 2.7, ht: .7, hb: .55, z: 0, n: 3.2 }, { x: -1.5, w: 2.6, ht: .8, hb: .6, z: 0, n: 3.2 },
    { x: .5, w: 2.15, ht: .78, hb: .58, z: 0, n: 3 }, { x: 2.0, w: 1.45, ht: .56, hb: .45, z: -.05, n: 2.6 }, { x: 3.2, w: .72, ht: .3, hb: .26, z: -.1, n: 2.3 }, { x: 4.0, w: .1, ht: .05, hb: .05, z: -.14, n: 2 }];
  const secAt = x => { let i = 0; while (i < SEC.length - 2 && x > SEC[i + 1].x) i++; const a = SEC[i], b = SEC[i + 1], u = clamp((x - a.x) / (b.x - a.x), 0, 1), A = SEC[Math.max(0, i - 1)], B = SEC[Math.min(SEC.length - 1, i + 2)], o2 = { x };
    for (const k of ['w', 'ht', 'hb', 'z', 'n']) { const p0 = A[k], p1 = a[k], p2 = b[k], p3 = B[k]; o2[k] = .5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u); } return o2; };
  const ptS = (s, a, off = 0) => { const c = Math.cos(a), sn = Math.sin(a), e = 2 / s.n; return V3(s.x, Math.sign(c) * Math.abs(c) ** e * (s.w / 2 + off), s.z + Math.sign(sn) * Math.abs(sn) ** e * ((sn > 0 ? s.ht : s.hb) + off)); };
  const surf = (x, a) => ptS(secAt(x), a);
  const nrm = (x, a) => { const e = .01, tx = surf(x + e, a).sub(surf(x - e, a)), ta = surf(x, a + e).sub(surf(x, a - e)); return ta.cross(tx).normalize(); };
  { const NA = 72, xs = []; for (let x = -4.0; x < 4.0 - 1e-6; x += .1) xs.push(x); xs.push(4.0);
    const pos = [], uv = [], idx = [];
    xs.forEach(x => { const s = secAt(x); for (let j = 0; j < NA; j++) { const p = ptS(s, j / NA * Math.PI * 2); pos.push(p.x, p.y, p.z); uv.push((x + 4) / 8, j / NA); } });
    const c0 = pos.length / 3; pos.push(-4.0, 0, 0, 4.0, 0, -.14); uv.push(0, .5, 1, .5);
    const Pi = (i, j) => i * NA + (j % NA);
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < NA; j++) { const A = Pi(i, j), B = Pi(i, j + 1), C = Pi(i + 1, j + 1), D = Pi(i + 1, j);
      const mx = (pos[A * 3] + pos[C * 3]) / 2, my = (pos[A * 3 + 1] + pos[C * 3 + 1]) / 2, mz = (pos[A * 3 + 2] + pos[C * 3 + 2]) / 2;
      if (mz > .1 && mx > .3 && mx < 1.9 && Math.abs(my) < .5) continue; idx.push(A, B, C, A, C, D); }
    for (let j = 0; j < NA; j++) { idx.push(c0, Pi(0, j + 1), Pi(0, j)); idx.push(c0 + 1, Pi(xs.length - 1, j), Pi(xs.length - 1, j + 1)); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals();
    o.hull = mk(G, armour, ol * 1.2); }
  // armour plates riding the hull (curved patches)
  const patch = (x0, x1, a0, a1, mat, off = .02, nx = 10, na = 6) => { const pos = [], uv = [], idx = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= na; j++) { const x = x0 + (x1 - x0) * i / nx, a = a0 + (a1 - a0) * j / na, p = surf(x, a).addScaledVector(nrm(x, a), off); pos.push(p.x, p.y, p.z); uv.push(i / nx, j / na); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < na; j++) { const A = i * (na + 1) + j, B = A + 1, D = A + na + 1, C = D + 1; idx.push(A, B, C, A, C, D); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); return mk(G, mat, 0); };
  const D2R = Math.PI / 180;
  for (const [x0, x1, a0, a1, m] of [[-3.6, -.4, -25, 25, plateM], [-3.6, -.4, 155, 205, plateM], [-3.4, -.2, 70, 110, plateM], [1.95, 3.4, 60, 120, plateM], [2.0, 3.6, -20, 20, redM], [2.0, 3.6, 160, 200, redM],
    [-3.8, -2.2, 230, 310, plateM], [-1.8, .4, 240, 300, plateM]]) patch(x0, x1, a0 * D2R, a1 * D2R, m);
  // the raised spine behind the cockpit + the red spine light strip
  mk(new THREE.BoxGeometry(2.6, .34, .2).translate(-1.6, 0, .84), plateM, ol * .7);
  o.spine = []; for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.18, .1, .04), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); b.position.set(-2.6 + i * .45, 0, .955); b.layers.enable(2); add(b); o.spine.push(b); }
  // ---------------------------------------------------------------- cockpit: bubble glass, a room inside (floor, seat, console), a frame ring
  { const room = new THREE.Mesh(invGeo(new THREE.BoxGeometry(1.7, 1.06, 1.25)), cel417('#3a3e46', '#101216', '#24272d', 0, panelTex(43, { grid: 3 }))); room.position.set(1.1, 0, .1); add(room); room.userData.noCollide = true;
    mk(new THREE.BoxGeometry(.5, .5, .08).translate(.8, 0, -.18), dark, 0); mk(new THREE.BoxGeometry(.1, .5, .8).translate(.5, 0, .18), dark, 0);   // seat pan + back
    mk(new THREE.BoxGeometry(.3, .9, .35).translate(1.75, 0, .05), dark, 0);   // console
    o.console = add(new THREE.Mesh(new THREE.PlaneGeometry(.5, .16), new THREE.MeshBasicMaterial({ color: 0xff3a20, toneMapped: false }))); o.console.position.set(1.595, 0, .2); o.console.rotation.set(Math.PI / 2, -Math.PI / 2, 0); o.console.layers.enable(2);
    o.cabL = add(new THREE.PointLight(hex('#ff3a24'), 3, 2.2, 1.6)); o.cabL.position.set(1.3, 0, .4);
    o.glass = mk(new THREE.SphereGeometry(1, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1.0, .56, .62).translate(1.1, 0, .53), glassM, ol * .6);
    const onC = (u, v) => V3(1.1 + Math.cos(u) * Math.cos(v) * 1.02, Math.sin(u) * Math.cos(v) * .575, .53 + Math.sin(v) * .635);
    mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => onC(i / 48 * Math.PI * 2, .02)), true), 60, .05, 6, true), plateM, ol * .5);
    mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => onC(Math.PI / 2, i / 12 * Math.PI))), 30, .04, 6), plateM, ol * .4); }
  o.pilotLocal = V3(.8, 0, -.12);
  // ---------------------------------------------------------------- wings, fins, engines, cannons
  const unitT = tkStencil(opt.unit || 'P-17', { w: 512, h: 192, seed: 17 });
  for (const sd of [1, -1]) {
    const sh = new THREE.Shape([[.4, 0], [-2.4, 0], [-3.7, 2.9], [-3.1, 3.0], [-.6, .9]].map(([x, y]) => new THREE.Vector2(x, y * sd)));
    const wing = mk(new THREE.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: true, bevelThickness: .03, bevelSize: .04, bevelSegments: 1 }).translate(0, 0, -.06), armour, ol * .8);
    wing.position.set(0, sd * 1.0, -.15); wing.rotation.x = sd * -.2;
    const st = new THREE.Mesh(new THREE.BoxGeometry(.9, .12, .02), new THREE.MeshBasicMaterial({ color: 0xc02a26 })); st.position.set(-3.0, sd * 2.4, .1); st.rotation.z = sd * -1.1; wing.add(st);
    const ud = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .4, 4, 2), new THREE.MeshBasicMaterial({ map: unitT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); ud.position.set(-1.7, sd * 1.05, .1); wing.add(ud);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); tip.position.set(-3.4, sd * 2.95, .05); tip.layers.enable(2); wing.add(tip); (o.tips = o.tips || []).push(tip);
    const fsh = new THREE.Shape([[0, 0], [1.2, 0], [.3, 1.0], [-.15, 1.05]].map(([x, y]) => new THREE.Vector2(x, y)));
    const fin = mk(new THREE.ExtrudeGeometry(fsh, { depth: .08, bevelEnabled: false }).translate(0, 0, -.04).rotateX(Math.PI / 2), armour, ol * .7); fin.position.set(-3.9, sd * .75, .45); fin.rotation.x = sd * -.35;
    const ftip = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); ftip.position.set(-.1, 0, 1.03); ftip.layers.enable(2); fin.add(ftip); o.tips.push(ftip);
    const eng = new THREE.Group(); add(eng); eng.position.set(-3.9, sd * .72, -.05);
    mk(new THREE.CylinderGeometry(.38, .44, 1.3, 20).rotateZ(Math.PI / 2), plateM, ol * .7, eng);
    mk(new THREE.TorusGeometry(.4, .06, 8, 24).rotateY(Math.PI / 2), dark, ol * .4, eng).position.x = -.65;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(.36, 24).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff8a60, toneMapped: false })); disc.position.x = -.62; disc.layers.enable(2); eng.add(disc);
    const plume = new THREE.Mesh(new THREE.CylinderGeometry(.05, .3, 1, 16, 1, true).rotateZ(Math.PI / 2).translate(-.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0xff6a40, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    plume.position.x = -.65; plume.layers.enable(2); eng.add(plume); (o.engines = o.engines || []).push({ eng, disc, plume });
    const gun = mk(new THREE.CylinderGeometry(.04, .05, 1.6, 8).rotateZ(Math.PI / 2), dark, ol * .4); gun.position.set(2.6, sd * .42, -.32);
    mk(new THREE.BoxGeometry(.6, .16, .16), plateM, ol * .4).position.set(1.8, sd * .45, -.32); }
  o.nose = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); o.nose.position.set(3.98, 0, -.12); o.nose.layers.enable(2); add(o.nose);
  // ---------------------------------------------------------------- stencils: "MAX 2 G" on both flanks (cracks with fold), the unit number on the wings
  const sc = document.createElement('canvas'); sc.width = 1024; sc.height = 384; const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
  const cr = rng(222), cracks = Array.from({ length: 7 }, (_, k) => { const p = [[300 + cr() * 420, 120 + cr() * 140]], d = cr() * 7; for (let i = 0; i < 9; i++) { const l = p.at(-1), a = d + (cr() - .5) * 1.3; p.push([l[0] + Math.cos(a) * 60, l[1] + Math.sin(a) * 40]); } return p; });
  let lastCrack = -1;
  const drawSten = f => { const c = sc.getContext('2d'), w = 1024, h = 384, r = rng(31); c.clearRect(0, 0, w, h);
    c.font = '900 170px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(240,240,236,.95)'; c.fillText('MAX 2 G', w / 2, h / 2 + 6);
    c.fillStyle = 'rgba(240,240,236,.9)'; c.fillRect(80, h / 2 + 100, w - 160, 10);
    c.globalCompositeOperation = 'destination-out'; for (let x = 0; x < w; x += 102) c.fillRect(x + 20, h / 2 - 6, 7, 14); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); }
    c.globalCompositeOperation = 'source-over';
    if (f > .02) { const L = Math.min(1, f * 1.6); c.lineCap = 'round'; c.lineJoin = 'round';
      for (const p of cracks) { const n = Math.max(1, Math.round((p.length - 1) * L)); c.strokeStyle = 'rgba(8,8,10,.95)'; c.lineWidth = 16; c.beginPath(); p.slice(0, n + 1).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
        c.strokeStyle = 'rgba(255,190,150,.7)'; c.lineWidth = 3; c.stroke(); }
      c.globalCompositeOperation = 'destination-out'; for (const p of cracks) for (let i = 1; i < Math.round((p.length - 1) * L); i += 2) { c.beginPath(); c.arc(p[i][0] + 14, p[i][1] - 10, 10 + 14 * f, 0, 7); c.fill(); }   // flaked paint along the cracks
      c.globalCompositeOperation = 'source-over'; }
    sTex.needsUpdate = true; };
  drawSten(0);
  const decal = (tex, w, h, pos, rot, segX = 16, segY = 6) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, segX, segY), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    m.rotation.set(...rot, 'ZXY'); m.position.set(...pos); add(m); return m; };
  const flankY = x => secAt(x).w / 2 * 1.0 + .03;
  o.sten = [decal(sTex, 1.9, .7, [-1.8, -flankY(-1.8), .2], [Math.PI / 2, 0, 0]), decal(sTex, 1.9, .7, [-1.8, flankY(-1.8), .2], [Math.PI / 2, 0, Math.PI])];
  // the flank decals follow the hull curve: push each vertex onto the hull surface (+3 cm)
  for (const m of o.sten) { m.updateMatrixWorld(true); const G = m.geometry, Pp = G.attributes.position, inv = m.matrix.clone().invert();
    for (let i = 0; i < Pp.count; i++) { const v = V3(Pp.getX(i), Pp.getY(i), Pp.getZ(i)).applyMatrix4(m.matrix), s = secAt(v.x), sy = Math.sign(v.y), zz = clamp((v.z - s.z) / (v.z > s.z ? s.ht : s.hb), -.999, .999);
      const a = Math.asin(Math.sign(zz) * Math.abs(zz) ** (s.n / 2)), p = ptS(s, sy > 0 ? a : Math.PI - a, .03); v.y = p.y; Pp.setXYZ(i, ...v.applyMatrix4(inv).toArray()); }
    Pp.needsUpdate = true; G.computeVertexNormals(); }
  // ---------------------------------------------------------------- the honey shell (freeze): the hull geometry again, a fresnel skin, slightly larger
  o.shell = new THREE.Mesh(o.hull.geometry, new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, t: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: 'uniform float t; varying vec3 vN; varying vec3 vV; void main(){ vec3 p = position * 1.07 + normal * .05 * sin(position.x * 6. + t * 3.); vec4 mv = modelViewMatrix * vec4(p,1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float k; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1. - abs(dot(vN, vV)), 3.5); gl_FragColor = vec4(vec3(1., .86, .6) * f * k, 1.); }' }));
  o.shell.layers.enable(2); o.shell.visible = false; add(o.shell);
  // ---------------------------------------------------------------- fold: dent every vertex toward the hull axis in creases (welded: a pure function of position)
  body.updateMatrixWorld(true); const invB = body.matrixWorld.clone().invert(), deform = [];
  body.traverse(m => { if (!m.isMesh || m === o.shell || (m.material.isShaderMaterial && m.material.uniforms.ink)) return; const Mrel = invB.clone().multiply(m.matrixWorld), P0 = m.geometry.attributes.position.array.slice();
    deform.push({ m, Mrel, inv: Mrel.clone().invert(), P0 }); });
  const dent = (v, f) => { const x = v.x, r = Math.hypot(v.y, v.z), ang = Math.atan2(v.z, v.y);
    const cr2 = .1 + .24 * Math.abs(Math.sin(x * 1.9 + ang * 1.3 + .5)) + .14 * Math.abs(Math.sin(ang * 3 + x * .7));   // sharp V creases where the sines cross zero
    const k = clamp(f * cr2 * (1 - .35 * Math.abs(x) / 4.2), 0, .45), sq = 1 - k * clamp(1 - .15 / Math.max(r, .15), 0, 1);
    v.set(x * (1 - .1 * f), v.y * sq, v.z * sq - f * .08 * Math.sin(x * .8)); return v; };
  let lastF = -1; const tv = V3();
  P.update = (t, s = {}) => {
    const f = clamp(s.fold ?? 0, 0, 1), fr = clamp(s.freeze ?? 0, 0, 1), eng = clamp(s.engine ?? 1, 0, 1), fq = Math.round(f * 100) / 100;
    if (fq !== lastF) { lastF = fq; for (const D of deform) { const Pp = D.m.geometry.attributes.position; for (let i = 0; i < Pp.count; i++) { tv.set(D.P0[i * 3], D.P0[i * 3 + 1], D.P0[i * 3 + 2]).applyMatrix4(D.Mrel); dent(tv, fq).applyMatrix4(D.inv); Pp.setXYZ(i, tv.x, tv.y, tv.z); }
      Pp.needsUpdate = true; if (!D.m.material.isMeshBasicMaterial || D.m.material.transparent === false) D.m.geometry.computeVertexNormals(); D.m.geometry.computeBoundingSphere(); }
      const cq = Math.round(f * 20) / 20; if (cq !== lastCrack) { lastCrack = cq; drawSten(cq); } }
    const strain = fr > 0 ? 1 + .25 * Math.sin(t * 53) * Math.sin(t * 7) : 1;
    for (const E of o.engines) { E.disc.material.color.set('#ff8a60').multiplyScalar((.3 + 1.6 * eng) * strain); E.plume.scale.set((.2 + 1.5 * eng) * (fr ? .5 + .2 * strain : 1 + .1 * Math.sin(t * 31)), 1 + fr * .15 * Math.sin(t * 40), 1); E.plume.visible = eng > .03; }
    const blink = ((t * 1.2) % 1) < .4 ? 1.8 : .3; for (const b of o.tips) b.material.color.set('#ff2010').multiplyScalar(blink); o.nose.material.color.set('#ff2010').multiplyScalar(blink);
    o.spine.forEach((b, i) => b.material.color.set('#ff2010').multiplyScalar(((t * 2.4 - i * .2) % 1 + 1) % 1 < .3 ? 1.8 : .25));
    o.console.material.color.set('#ff3a20').multiplyScalar(1 + .3 * Math.sin(t * 9));
    o.shell.visible = fr > .01; o.shell.material.uniforms.k.value = fr * .35; o.shell.material.uniforms.t.value = fr ? 0 : t;
  };
  P.pilot = () => { body.updateMatrixWorld(true); return body.localToWorld(o.pilotLocal.clone()); };
  P.glass = () => { body.updateMatrixWorld(true); return body.localToWorld(V3(1.1, 0, .6)); };
  root.scale.setScalar(opt.scale || 1);
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !m.material.isShaderMaterial && !m.layers.isEnabled(2)) m.layers.enable(1); });
  P.update(0, {});
  return P;
}
