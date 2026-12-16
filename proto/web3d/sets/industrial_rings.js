// industrial_rings (tartarus, BIBLE §4), area work_line (c04_s024-s034). Built once; other areas (dark_corridor, carry route) extend it later.
// Clutter list: a steel work deck on the inner edge of a vast factory ring (grating sections, oil stains, hazard edges, tie-down rings, chalk marks),
// the railing over the drop with the glowing core far below (red-orange, heat haze rising), the next rings below as dark arcs with their own lamps;
// cargo chains in heaps and hanging from a gantry crane (hook block, cable), crates (stencilled, strapped), drums, a hand cart; the file table with
// a lit screen (the guard's station: stamp, stylus, a lamp); a wall of riveted panels behind the line (one panel dents: the collar slam), pipes,
// valves, a pressure gauge, warning signs "2G · LIFT WITH THE LEGS"; sodium lamps on posts; sparks from a grinder far off; prisoners in the line.
// Plan in metres (Z up): the deck runs along X (x -12..12), y -3..4; the panel wall at y 4 (faces -Y); the railing and drop at y -3 (the core below
//   at (0, -40, -60)). The file table at (-2.5, 1.6) along X; Kirito's place in the line at (1.2, .8) with his chain heap; Kael's place (-1.2, .9).
//   The dentable panel at x 2.2 on the wall (y 3.95).
// API: const IRG = industrialRings(); IRG.light(t, o); IRG.screen(text, glow); IRG.dent(u); IRG.panel (world centre of the dent panel); IRG.chain (heap group).

function industrialRings() {
  const R = rng(7417), root = new THREE.Group(); scene.add(root); const S = { root };
  const add = (m, p = root) => { p.add(m); return m; };
  const deckT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(701); c.fillStyle = '#c9c4bb'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 256, y = j * 256; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 4; c.strokeRect(x + 2, y + 2, 252, 252);
      if ((i + j) % 3 === 0) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; for (let k = 12; k < 252; k += 16) { c.beginPath(); c.moveTo(x + k, y + 6); c.lineTo(x + k, y + 250); c.stroke(); } }   // grating sections
      for (const [bx, by] of [[14, 14], [242, 14], [14, 242], [242, 242]]) { c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.arc(x + bx, y + by, 6, 0, 7); c.fill(); } }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 110; const g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(25,15,8,.4)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }   // oil
    c.strokeStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 120; i++) { c.lineWidth = 1 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 120, y + (r() - .5) * 20); c.stroke(); } });   // chain drag scuffs
  deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(8, 2.4);
  const deck = cel417('#8f877a', '#2c261f', '#5c5448', 0, deckT);
  const panelT = tkPlate('#7a6f62', 702, { chips: 140, rivets: [[.06, .06], [.94, .06], [.06, .94], [.94, .94], [.5, .06], [.5, .94]] }); panelT.wrapS = panelT.wrapT = THREE.RepeatWrapping; panelT.repeat.set(1, 1);
  const panelM = cel417('#8c8174', '#2b241d', '#5a5046', .4, panelT), steel = cel417('#878a8e', '#26282c', '#55585d', .5), dark = cel417('#383a3f', '#0b0b0d', '#202226', .3), rust = cel417('#8f5f43', '#2c1a10', '#5c3a26', .3);
  const hazT = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); } }); hazT.wrapS = THREE.RepeatWrapping; hazT.repeat.set(12, 1);
  // deck slab with a hazard edge over the drop
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(24, 7), deck)); S.floor.position.set(0, .5, 0); S.floor.receiveShadow = true;
  const slabEdge = add(M(new THREE.BoxGeometry(24, .3, .8).translate(0, 0, -.4), steel, .01)); slabEdge.position.set(0, -3.15, 0);
  const haz = add(new THREE.Mesh(new THREE.PlaneGeometry(24, .25), cel417('#ffffff', '#6b5a20', null, 0, hazT))); haz.position.set(0, -2.85, .004);
  // the panel wall (y 4): a row of riveted panels 1.2 m wide, pipes and valves above
  S.panels = [];
  for (let x = -12; x < 12; x += 1.2) { const p = add(M(new THREE.BoxGeometry(1.18, .1, 2.8).translate(0, 0, 1.4), panelM, .006)); p.position.set(x + .6, 4.05, 0); S.panels.push(p); }
  const wallUp = add(new THREE.Mesh(new THREE.PlaneGeometry(24, 6), dark)); wallUp.position.set(0, 4.1, 5.8); wallUp.rotation.set(Math.PI / 2, 0, 0);
  for (const z of [3.1, 3.4, 3.7]) { const pp = add(M(new THREE.CylinderGeometry(.1, .1, 24, 10).rotateZ(Math.PI / 2), z === 3.4 ? rust : steel, .006)); pp.position.set(0, 3.85, z); }
  for (const x of [-7.5, -.4, 6.1]) { const v = add(M(new THREE.TorusGeometry(.13, .025, 6, 16), cel417('#b8343a', '#4a1013', null, .3), .004)); v.position.set(x, 3.7, 3.4); v.rotation.x = Math.PI / 2; }
  const gauge = add(M(new THREE.CylinderGeometry(.18, .18, .06, 20).rotateX(Math.PI / 2), steel, .004)); gauge.position.set(-5.2, 3.95, 2.2); gauge.rotation.x = 0;
  const signT = texCanvas(512, 256, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; c.fillRect(10, 10, w - 20, h - 20); c.fillStyle = '#d9a31c'; c.font = '900 64px "DejaVu Sans Mono", monospace'; c.fillText('2G', 30, 90); c.font = '700 38px "DejaVu Sans Mono", monospace'; c.fillText('LIFT WITH', 30, 160); c.fillText('THE LEGS', 30, 210); });
  for (const x of [-8.6, 7.4]) { const s = add(new THREE.Mesh(new THREE.PlaneGeometry(1, .5), cel417('#ffffff', '#5a5a5a', null, 0, signT))); s.position.set(x, 3.98, 2.0); s.rotation.set(Math.PI / 2, 0, 0); }
  // the dent panel (x 2.2): a decal with a crushed centre + radial cracks; S.dent(u) shows it (u 0..1 grows)
  const dentT = texCanvas(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const g2 = c.createRadialGradient(128, 128, 10, 128, 128, 124); g2.addColorStop(0, 'rgba(8,8,10,.8)'); g2.addColorStop(.55, 'rgba(8,8,10,.4)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(245,240,230,.75)'; c.lineWidth = 3; c.beginPath(); c.arc(128, 128, 76, -2.4, -.5); c.stroke(); c.strokeStyle = 'rgba(8,8,10,.9)'; c.lineWidth = 4; for (let k = 0; k < 9; k++) { const a = k / 9 * 7; c.beginPath(); c.moveTo(128 + Math.cos(a) * 26, 128 + Math.sin(a) * 26); c.lineTo(128 + Math.cos(a + .15) * 110, 128 + Math.sin(a + .15) * 110); c.stroke(); } });
  S.dentDecal = add(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ map: dentT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }))); S.dentDecal.position.set(2.2, 3.99, 1.75); S.dentDecal.rotation.set(Math.PI / 2, 0, 0); S.dentDecal.visible = false;
  S.panel = V3(2.2, 3.99, 1.75);
  const dentP = S.panels.find(p => Math.abs(p.position.x - 2.4) < .7);
  S.dent = u => { S.dentDecal.visible = u > 0; S.dentDecal.scale.setScalar(.4 + .6 * clamp(u, 0, 1)); if (dentP) dentP.position.y = 4.05 + .06 * clamp(u, 0, 1); };
  // railing over the drop + posts with sodium lamps
  const railM = cel417('#c8a24a', '#4a3a12', '#8a6e2a', .5);
  const r1 = add(M(new THREE.CylinderGeometry(.04, .04, 24, 8).rotateZ(Math.PI / 2), railM, .004)); r1.position.set(0, -2.95, 1.05); const r2 = add(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 24, 6).rotateZ(Math.PI / 2), railM)); r2.position.set(0, -2.95, .55);
  for (let x = -11.5; x < 12; x += 1.5) { const p = add(M(new THREE.CylinderGeometry(.035, .035, 1.05, 6).rotateX(Math.PI / 2).translate(0, 0, .525), railM, .003)); p.position.set(x, -2.95, 0); }
  S.lamps = [];
  for (const x of [-9, -3, 3, 9]) { const post = add(M(new THREE.BoxGeometry(.15, .15, 3.4).translate(0, 0, 1.7), steel, .004)); post.position.set(x, 3.6, 0); const arm = add(M(new THREE.BoxGeometry(.8, .1, .1), steel, .003)); arm.position.set(x, 3.25, 3.35); arm.rotation.z = Math.PI / 2;
    const bulb = add(new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), flatM('#ffc060', 2.2))); bulb.position.set(x, 2.9, 3.25); bulb.layers.enable(2); const l = add(new THREE.PointLight(hex('#ffb050'), 6, 9, 1.5)); l.position.set(x, 2.8, 3.0); S.lamps.push(l); }
  // the core far below (glow disc + haze plume) and the next rings down (dark arcs with lamps)
  const core = add(new THREE.Mesh(new THREE.SphereGeometry(14, 32, 16), new THREE.MeshBasicMaterial({ color: hex('#ff5a20').multiplyScalar(1.6), toneMapped: false }))); core.position.set(0, -46, -60); core.layers.enable(2);
  for (let i = 1; i <= 4; i++) { const rr = add(new THREE.Mesh(new THREE.TorusGeometry(30 + i * 6, .8, 6, 64, Math.PI * .7), cel417('#3a2c28', '#0a0605', null, 0))); rr.position.set(0, -6 - 30 - i * 6, -i * 9); rr.rotation.set(0, 0, Math.PI * .15);
    for (let k = 0; k < 10; k++) { const an = Math.PI * .15 + k / 10 * Math.PI * .7, b = add(new THREE.Mesh(new THREE.SphereGeometry(.25, 6, 4), flatM('#ff8a3a', 2))); b.position.set(Math.cos(an) * (30 + i * 6), -6 - 30 - i * 6 + Math.sin(an) * (30 + i * 6), -i * 9 + 1); b.layers.enable(2); } }
  const hazeT = texCanvas(256, 256, (c, w, h) => { const g2 = c.createRadialGradient(128, 128, 0, 128, 128, 128); g2.addColorStop(0, 'rgba(255,120,60,.5)'); g2.addColorStop(1, 'rgba(255,90,40,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  S.haze = add(new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: hazeT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }))); S.haze.position.set(0, -14, -6); S.haze.rotation.x = Math.PI / 2; S.haze.layers.enable(2);
  // gantry crane over the line: beam, trolley, cable, hook block with a hanging chain
  const beam = add(M(new THREE.BoxGeometry(24, .4, .5), cel417('#c8a24a', '#4a3a12', '#8a6e2a', .5), .01)); beam.position.set(0, .4, 5.6);
  const trol = add(M(new THREE.BoxGeometry(.8, .7, .4), dark, .006)); trol.position.set(-5.5, .4, 5.2);
  const cab = add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 3, 4).rotateX(Math.PI / 2), dark)); cab.position.set(-5.5, .4, 3.6);
  const hook = add(M(new THREE.BoxGeometry(.4, .3, .5), cel417('#d9a31c', '#5a4410', null, .3), .006)); hook.position.set(-5.5, .4, 2.0);
  // chain geometry: a link chain as instanced tori along a path
  const linkG = new THREE.TorusGeometry(.055, .016, 6, 12); linkG.scale(1, 1.5, 1);
  const chainM = cel417('#9a9ea4', '#2c2e33', '#64686e', .8);
  S.mkChain = (pts, n) => { const cv2 = new THREE.CatmullRomCurve3(pts), im = new THREE.InstancedMesh(linkG, chainM, n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
    for (let i = 0; i < n; i++) { const u = i / (n - 1), p = cv2.getPointAt(u), tg = cv2.getTangentAt(u); q.setFromUnitVectors(V3(0, 1, 0), tg); if (i % 2) q.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), Math.PI / 2)); m4.compose(p, q, V3(1, 1, 1)); im.setMatrixAt(i, m4); }
    im.castShadow = true; add(im); return im; };
  S.mkChain([V3(-5.5, .4, 1.8), V3(-5.45, .42, 1.0), V3(-5.5, .4, .3)], 16);
  // heaps of chain on the deck (the cargo the line hauls), crates, drums, a cart
  const heap = (x, y, seed) => { const r = rng(seed), pts = []; for (let k = 0; k < 9; k++) { const a = k * 1.9, rr = .5 - k * .04; pts.push(V3(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .7, .06 + k * .045)); } return S.mkChain(pts, 70); };
  S.heaps = [heap(4.5, 1.0, 1), heap(7.2, 1.3, 2), heap(-6.5, 1.5, 3), heap(9.4, 2.4, 4)];
  const crateT = (txt, seed) => texCanvas(256, 256, (c, w, h) => { const r = rng(seed); c.fillStyle = '#8a7a5a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.beginPath(); c.moveTo(6, 6); c.lineTo(w - 6, h - 6); c.stroke();
    c.fillStyle = 'rgba(240,236,226,.9)'; c.font = '900 40px "DejaVu Sans Mono", monospace'; c.fillText(txt, 24, 140); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .2})`; c.fillRect(r() * w, r() * h, 3 + r() * 10, 1 + r() * 3); } });
  [[-9.5, 2.8, 1.1, 'R-7 ORE'], [-8.3, 2.9, .9, 'CORE 3'], [-9.0, 2.9, .9, 'R-7 ORE'], [10.2, 2.7, 1.2, 'SLAG']].forEach(([x, y, s, t], i) => { const b = add(M(new THREE.BoxGeometry(s, s, s).translate(0, 0, s / 2), cel417('#ffffff', '#4a4030', null, .2, crateT(t, 710 + i)), .008)); b.position.set(x, y, i === 2 ? 1.1 : 0); b.rotation.z = (i - 1.5) * .1; });
  for (const [x, y] of [[-10.8, -1.6], [-10.2, -2.1], [11, -1.8]]) { const d = add(M(new THREE.CylinderGeometry(.3, .3, .9, 14).rotateX(Math.PI / 2).translate(0, 0, .45), rust, .006)); d.position.set(x, y, 0); }
  // the file table (guard's station): table, screen, stamp, stylus, lamp
  const ft = new THREE.Group(); add(ft); ft.position.set(-2.6, 1.9, 0); S.fileTable = ft;
  const ftop = add(M(new THREE.BoxGeometry(1.8, .8, .06).translate(0, 0, .95), steel, .006), ft); for (const sx of [-.8, .8]) for (const sy of [-.3, .3]) { const lg = add(M(new THREE.BoxGeometry(.06, .06, .95).translate(0, 0, .475), dark, .003), ft); lg.position.set(sx, sy, 0); }
  const sc = document.createElement('canvas'); sc.width = 768; sc.height = 432; const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace;
  S.fileMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(.5, .3), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })), ft); S.fileMesh.position.set(.1, -.05, .99); S.fileMesh.layers.enable(2);
  S.fileBack = add(M(new THREE.BoxGeometry(.54, .34, .015), dark, .003), ft); S.fileBack.position.set(.1, -.05, .98);
  S.fileGlow = add(new THREE.PointLight(hex('#7fd8ff'), 0, 2.2, 2), ft); S.fileGlow.position.set(.1, -.2, 1.25);
  S.screen = (lines, on = 1) => { const c = sc.getContext('2d'); c.fillStyle = on ? '#0a1820' : '#05070a'; c.fillRect(0, 0, 768, 432); if (!on) { st.needsUpdate = true; return; }
    c.fillStyle = '#123040'; c.fillRect(0, 0, 768, 60); c.font = '700 32px "DejaVu Sans Mono", monospace'; c.fillStyle = '#9fe0ff'; c.fillText('INMATE FILE', 20, 42);
    c.save(); c.translate(700, 30); c.scale(.4, .4); helixLogo(c, 0, 0, 40, '#9fe0ff'); c.restore();   // Helix logo in the file corner (anchor 3)
    lines.forEach((L, i) => { c.font = `700 ${L.s || 46}px "DejaVu Sans Mono", monospace`; c.fillStyle = L.col || '#d8f4ff'; c.fillText(L.t, 26, 130 + i * 70); }); st.needsUpdate = true; };
  S.screen([], 0);
  const lamp = add(M(new THREE.CylinderGeometry(.02, .02, .4, 6).rotateX(Math.PI / 2).translate(0, 0, .2), dark, .003), ft); lamp.position.set(-.7, .25, .98);
  const stamp = add(M(new THREE.CylinderGeometry(.04, .05, .12, 10).rotateX(Math.PI / 2), cel417('#b8343a', '#4a1013', null, .3), .003), ft); stamp.position.set(-.45, -.15, 1.04);
  // lights: sodium amber key + red core glow from below
  S.hemi = add(new THREE.HemisphereLight(0xffe0b0, 0x6a2a1a, .7));
  S.key = add(new THREE.DirectionalLight(0xffd8a0, 1.7)); S.key.position.set(-6, -8, 12); S.key.target.position.set(0, 1, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -13, right: 13, top: 8, bottom: -8, near: 1, far: 40 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0005;
  S.coreL = add(new THREE.DirectionalLight(0xff5a2a, .6)); S.coreL.position.set(0, -10, -8); S.coreL.target.position.set(0, 1, 1); add(S.coreL.target);
  S.light = (t, o = {}) => {
    scene.background = hex('#3a1a12'); scene.fog = scene.fog && scene.fog.isFogExp2 ? scene.fog : new THREE.FogExp2(hex('#8a4a32'), .02); scene.fog.color.set('#a0583a'); scene.fog.density = o.fog ?? .014;
    S.haze.material.opacity = .6 + .2 * Math.sin(t * 1.3); S.lamps.forEach((l, i) => l.intensity = 6 * (1 - .08 * Math.max(0, Math.sin(t * 7 + i * 2))));
    S.fileGlow.intensity = o.file ?? 0;
    tkLook(o.base || '#fff0dc', o.shade || [.56, .5, .58], .15);
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
