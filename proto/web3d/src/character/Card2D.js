// src/character/Card2D.js: a hand-drawn 2D character standing in the 3D world (user 2026-12-18: "draw our Kirito in 2D, like the
// reference: the hero is really drawn in 2D, yet he lives in the 3D set, and when a hand grabs his neck it grabs the drawing, naturally").
// Reference (docs/REF_100G_BREAKDOWN.md §4, v1 6.5-8.5 s): the hero is a flat drawing (thick ink, two tones, face decal) composited
// into a 3D set at the right depth; a grab on his neck is a hand drawn OVER the neck whose fingers end on the neck's contour, the thumb
// hidden behind, a shadow of the hand on the neck, strain lines on the hand.
// Plan (docs/MODULE_RULES.md):
//  a) card2d(draw, o): root (feet on the floor, yaw = facing) + an upright plane that turns to the camera about the vertical axis and
//     leans back by o.tilt x the camera pitch around the feet (no squash from high angles; tilt 0 for grabs so the neck stays put);
//  b) the drawing is redrawn every frame in canvas PIXELS at the screen's density (the rigs' fabric textures are pixel patterns):
//     info.toPx(u, v) maps card metres to px, info.ppm = px per metre, so a rig is called with s = (metres per head radius) x ppm. Only the part of the card that is on screen is drawn, at the screen's
//     own pixel density (x1.25, max 2048 px): crisp in a wide and in an extreme close-up on the neck;
//  c) view angle -> drawing: theta = angle between his facing and the direction to the camera; |theta| <= 112 deg gives turn = theta/90
//     (front, three-quarter, profile; the rig slides the face decal), beyond that the back view;
//  d) scene light on the drawing: a rim crescent in the scene's rim colour on the edge toward the key light and a multiply crescent on
//     the far edge (offset-mask compositing of the drawing's own alpha), so the same drawing sits in a cold corridor or by a fire;
//  e) depth: the plane writes depth (alphaTest), so 3D props in front hide him and he hides what is behind; a soft contact shadow on
//     the floor; the card is not a collider for the set solver (userData.noCollide);
//  f) contact proxies: invisible meshes in the card plane (neck cylinder, head sphere) for ContactGrip.fit / ContactAudit, so a 3D hand
//     wraps the neck by measurement; the finger parts that pass behind the plane are hidden by the drawn neck itself (depth test), the
//     parts in front stay: the wrap reads as in the reference. anchor(u, v) gives any card point in the world.
//  g) no core edits; deterministic (a function of the frame); one canvas per card.
function card2d(draw, o = {}) {
  const H = o.height || 2.05, W = o.width || 1.9, MAXPX = o.maxPx || 2048;
  const root = new THREE.Group(); root.userData.noCollide = true; scene.add(root);
  const cv2 = document.createElement('canvas'); cv2.width = cv2.height = 16; const g = cv2.getContext('2d');
  const tmp = document.createElement('canvas'), tg = tmp.getContext('2d');
  const tex = new THREE.CanvasTexture(cv2); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide, fog: true, toneMapped: false });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); scene.add(plane); plane.userData.noCollide = true; plane.frustumCulled = false;
  // contact shadow: a soft dark ellipse on the floor under him
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; { const c = sc.getContext('2d'), gr = c.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.6, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, fog: true }));
  shadow.userData.noCollide = true; root.add(shadow); shadow.position.z = .004; shadow.scale.set(.75, .42, 1);
  // f) proxies (card-plane metres; updated in update())
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(o.neckR || .048, o.neckR || .048, o.neckLen || .14, 24).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial()); neck.visible = false; scene.add(neck); neck.userData.noCollide = true; neck.name = 'neck (2D card)';
  const C = { root, plane, neck, canvas: cv2, yaw: 0, tilt: o.tilt ?? .6, r: V3(1, 0, 0), up: V3(0, 0, 1), n: V3(0, -1, 0), crop: null, ppm: 0, info: {}, light: o.light || { dir: V3(-.4, -.6, .7), rim: '#9fc4ff', shade: 'rgba(40,40,90,.45)' } };
  C.anchor = (u, v) => root.position.clone().addScaledVector(C.r, u).addScaledVector(C.up, v);
  C.toCard = p => { const d = p.clone().sub(root.position); return [d.dot(C.r), d.dot(C.up)]; };   // world point -> card metres (projected on the plane)
  C.neckAt = o.neckAt || [0, 1.215];
  C.update = (T, opts = {}) => {
    root.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    // a) basis facing the camera, leaned back around the feet
    const toC = cam.position.clone().sub(root.position); const nh = V3(toC.x, toC.y, 0); if (nh.lengthSq() < 1e-8) nh.set(0, -1, 0); nh.normalize();
    const pitch = Math.atan2(toC.z - 1.0, Math.hypot(toC.x, toC.y)), a = C.tilt * Math.max(0, pitch);
    C.n.copy(nh); C.r.set(-nh.y, nh.x, 0); C.up.set(0, 0, 1).multiplyScalar(Math.cos(a)).addScaledVector(nh, -Math.sin(a)).normalize();
    neck.position.copy(C.anchor(C.neckAt[0], C.neckAt[1])); neck.quaternion.setFromUnitVectors(V3(0, 0, 1), C.up); neck.updateMatrixWorld(true);   // f) proxies
    if (opts.placeOnly) return C;   // contacts and staging need the proxies, not the drawing
    // c) view angle -> turn / back
    const f = V3(Math.cos(C.yaw), Math.sin(C.yaw), 0), th = Math.atan2(f.dot(C.r), f.dot(nh)), at = Math.abs(th);
    const back = at > 1.95, turn = back ? Math.sign(th) * (Math.PI - at) / (Math.PI / 2) * -1 : th / (Math.PI / 2);
    // b) the crop on screen: intersect the camera frustum rays with the card plane
    const N = C.r.clone().cross(C.up).normalize(), O = root.position, cards = [];
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0], [0, -1], [0, 1], [-1, 0], [1, 0]]) {
      const p = V3(x * 1.08, y * 1.08, .5).unproject(cam), d = p.sub(cam.position).normalize(), den = d.dot(N);
      if (Math.abs(den) < 1e-5) continue; const t = O.clone().sub(cam.position).dot(N) / den; if (t <= 0) continue;
      cards.push(C.toCard(cam.position.clone().addScaledVector(d, t))); }
    let u0 = -W / 2, u1 = W / 2, v0 = -.05, v1 = H;
    if (cards.length >= 4) { const us = cards.map(q => q[0]), vs = cards.map(q => q[1]); u0 = Math.max(u0, Math.min(...us)); u1 = Math.min(u1, Math.max(...us)); v0 = Math.max(v0, Math.min(...vs)); v1 = Math.min(v1, Math.max(...vs)); }
    if (u1 <= u0 || v1 <= v0) { plane.visible = false; return C; } plane.visible = true;
    // pixel density: the screen size of one metre at the card's distance
    const dist = cam.position.distanceTo(C.anchor((u0 + u1) / 2, (v0 + v1) / 2)), pxm = (cv.height / 2) / (Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * dist);
    let ppm = pxm * 1.25; const big = Math.max(u1 - u0, v1 - v0) * ppm; if (big > MAXPX) ppm *= MAXPX / big;
    const PW = Math.max(16, Math.ceil((u1 - u0) * ppm)), PH = Math.max(16, Math.ceil((v1 - v0) * ppm));
    if (cv2.width !== PW || cv2.height !== PH) { cv2.width = PW; cv2.height = PH; tex.dispose(); tmp.width = PW; tmp.height = PH; }
    C.crop = [u0, u1, v0, v1]; C.ppm = ppm;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, PW, PH);
    C.info = { T, turn, back, theta: th, ppm, g, toPx: (u, v) => [(u - u0) * ppm, (v1 - v) * ppm], toM: (x, y) => [u0 + x / ppm, v1 - y / ppm] };
    g.save(); draw(g, C.info, opts); g.restore();
    lightPass(PW, PH);
    if (opts.after) { g.save(); opts.after(g, C.info); g.restore(); }
    tex.needsUpdate = true;
    // place the plane on the crop
    const cu = (u0 + u1) / 2, cvv = (v0 + v1) / 2; plane.position.copy(C.anchor(cu, cvv));
    plane.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(C.r, C.up, N)); plane.scale.set(u1 - u0, v1 - v0, 1); plane.updateMatrixWorld(true);
    shadow.rotation.z = Math.atan2(C.n.y, C.n.x) + Math.PI / 2;
    return C;
  };
  // d) light on the drawing: rim toward the key, multiply crescent away from it
  function lightPass(PW, PH) {
    const L = C.light; if (!L) return; const lu = L.dir.dot(C.r), lv = L.dir.dot(C.up), l = Math.hypot(lu, lv) || 1, dx = lu / l, dy = -lv / l;
    const rimW = Math.max(1.5, .011 * C.ppm), shW = Math.max(3, .05 * C.ppm);
    const crescent = (col, wpx, sx, comp) => { tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, PW, PH);
      tg.drawImage(cv2, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.fillRect(0, 0, PW, PH);
      tg.globalCompositeOperation = 'destination-out'; tg.drawImage(cv2, -sx * dx * wpx, -sx * dy * wpx); tg.globalCompositeOperation = 'source-over';
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = comp; g.drawImage(tmp, 0, 0); g.restore(); };
    crescent(L.shade, shW, -1, 'source-atop');   // shadow on the edge away from the light
    crescent(L.rim, rimW, 1, 'source-atop');     // rim on the edge toward the light
  }
  return C;
}
