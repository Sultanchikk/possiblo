// Chunk 2 exterior: small white house on Guam with lawn, palms, a hedge, a driveway; sprinkler by day; rain, lit kitchen window and
// the men's car with headlights by night. House front faces +z; it stands at the origin (footprint x -4..4, z -3.5..3.5).
import * as K from '/core/kit.js'; const { THREE } = K;
const mesh = (geo, mat, parent, pos, rot, scl) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); if (scl) m.scale.set(...scl); parent.add(m); return m; };

function frondMesh(mat, L, seed) {
  const R = K.rnd(seed), pts = [[0, 0]], n = 16;
  for (let i = 1; i <= n; i++) { const u = i / n, x = u * L, w = 0.36 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 0.02; pts.push([x - 0.12, w * 0.35], [x, w]); }
  pts.push([L + 0.05, 0]); for (let i = n; i >= 1; i--) { const u = i / n, x = u * L, w = 0.36 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 0.02; pts.push([x, -w], [x - 0.12, -w * 0.35]); }
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))));
  g.rotateX(-Math.PI / 2); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, -0.12 * x * x + Math.abs(z) * 0.25); } g.computeVertexNormals();
  return K.tagMesh(new THREE.Mesh(g, mat));
}
export function palm(parent, M, [x, z], h = 7, lean = 0.25, seed = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); const R = K.rnd(seed); const fronds = [];
  let p = new THREE.Vector3(0, 0, 0); const n = 9; const dir = R() * 6.28;
  for (let i = 0; i < n; i++) { const t = (i + 1) / n, q = new THREE.Vector3(Math.cos(dir) * lean * h * t * t, h * t, Math.sin(dir) * lean * h * t * t);
    const mid = p.clone().add(q).multiplyScalar(0.5), L = p.distanceTo(q); const c = mesh(new THREE.CylinderGeometry(0.15 - 0.05 * t, 0.17 - 0.05 * t, L, 10), M.trunk, g, [mid.x, mid.y, mid.z]);
    c.lookAt(q.x + g.position.x, q.y, q.z + g.position.z); c.rotateX(Math.PI / 2); p = q; }
  const top = new THREE.Group(); top.position.copy(p); g.add(top);
  for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28 + R(), f = new THREE.Group(); f.rotation.y = a; top.add(f); const fr = new THREE.Group(); f.add(fr); fr.rotation.z = -0.25 - R() * 0.5;
    // frond = one feather-shaped leaf (sawtooth leaflets), drooping outwards
    const L = 2.6 + R() * 0.6; fr.add(frondMesh(M.leaf, L, seed * 31 + k));
    fronds.push(fr); }
  mesh(new THREE.SphereGeometry(0.32, 10, 8), M.trunk, top, [0, -0.1, 0]);
  return { g, top, fronds, sway(t) { fronds.forEach((f, i) => { f.rotation.x = Math.sin(t * 1.4 + i * 1.7) * 0.05; }); top.rotation.z = Math.sin(t * 0.8 + seed) * 0.02; } };
}

/** opts: {night}. returns {grp, M, palms, kitchenWin, car, update(t)} */
export function exterior(E, { night = false } = {}) {
  const { scene } = E, grp = new THREE.Group(); scene.add(grp);
  const M = {
    lawn: K.toon(night ? '#2f4a3a' : '#6aa24a', night ? '#0f1c18' : '#345a2a', { mid: night ? '#22372c' : '#538a3a', edge: 0.3, surface: night ? '' : `{ if (fract(vWPos.x * 0.25) < 0.5) { lit *= 1.07; mid *= 1.07; } }` }),
    wall: K.toon(night ? '#8d93a8' : '#f4efe6', night ? '#2a2e40' : '#a9a3ac', { mid: night ? '#565c74' : '#d6cfcb', edge: 0.4 }),
    roof: K.toon(night ? '#3e3a48' : '#b5553c', night ? '#151320' : '#5e2a24', { mid: night ? '#2a2634' : '#8a3c2e', surface: `{ if (fract(vWPos.y * 5.0) < 0.08) { lit *= 0.8; mid *= 0.85; } }` }),
    trim: K.toon(night ? '#b9bdcc' : '#ffffff', night ? '#3a3e50' : '#b7b2bc'), glass: K.toon(night ? '#1a2234' : '#7fa9c8', night ? '#0a0f1a' : '#3d5a78', { mid: night ? '#121828' : '#5d84a8' }),
    lit: K.flat('#ffcf7a'), door: K.toon(night ? '#4a3a40' : '#4f7f8c', night ? '#1a1218' : '#24424a'),
    trunk: K.toon(night ? '#5a5060' : '#9a7a58', night ? '#201a24' : '#5a4230', { surface: `{ if (fract(vWPos.y * 4.0) < 0.15) { lit *= 0.8; mid *= 0.8; } }` }),
    leaf: K.toon(night ? '#2a4a3c' : '#4f9a3c', night ? '#0c1a14' : '#24501e', { mid: night ? '#1a3328' : '#3a7a2e', side: THREE.DoubleSide }),
    hedge: K.toon(night ? '#24402e' : '#3f7a34', night ? '#0a160e' : '#1d3d1a', { mid: night ? '#183022' : '#2f5e28' }),
    drive: K.toon(night ? '#3a3e48' : '#b9b3a8', night ? '#151820' : '#7a7470', { surface: night ? `{ lit = mix(lit, vec3(0.55, 0.62, 0.75), 0.15); }` : '' }),
    path: K.toon(night ? '#4a4c58' : '#d8cfbf', night ? '#1a1c24' : '#8e8576'),
  };
  // ground: lawn, driveway on the right, stepping-stone path to the door
  mesh(new THREE.BoxGeometry(80, 0.1, 80), M.lawn, grp, [0, -0.05, 10]);
  mesh(new THREE.BoxGeometry(3.2, 0.03, 18), M.drive, grp, [6.2, 0.015, 12]);
  for (let k = 0; k < 6; k++) mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 16), M.path, grp, [-1.0 + Math.sin(k) * 0.15, 0.02, 4.4 + k * 0.9]);
  // house: body, hip roof, porch, windows, door
  mesh(new THREE.BoxGeometry(8, 3.0, 7), M.wall, grp, [0, 1.5, 0]); mesh(new THREE.BoxGeometry(8.2, 0.25, 7.2), M.trim, grp, [0, 0.12, 0]);
  const roof = mesh(new THREE.ConeGeometry(6.2, 2.0, 4, 1), M.roof, grp, [0, 4.0, 0], [0, Math.PI / 4, 0], [1.0, 1, 0.8]);
  mesh(new THREE.BoxGeometry(8.8, 0.12, 7.8), M.roof, grp, [0, 3.0, 0]);
  mesh(new THREE.BoxGeometry(3.0, 0.15, 1.6), M.trim, grp, [-1.0, 0.07, 4.2]); for (const x of [-2.3, 0.3]) mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 10), M.trim, grp, [x, 1.3, 4.85]);
  mesh(new THREE.BoxGeometry(3.2, 0.12, 1.8), M.roof, grp, [-1.0, 2.65, 4.2], [0.12, 0, 0]);
  mesh(new THREE.BoxGeometry(1.0, 2.1, 0.08), M.door, grp, [-1.0, 1.05, 3.53]);
  const wins = []; const win = (x, y, w, h, lit) => { mesh(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.06), M.trim, grp, [x, y, 3.52]); const m = mesh(new THREE.PlaneGeometry(w, h), lit ? M.lit : M.glass, grp, [x, y, 3.56]);
    mesh(new THREE.BoxGeometry(0.05, h, 0.04), M.trim, grp, [x, y, 3.58]); mesh(new THREE.BoxGeometry(w, 0.05, 0.04), M.trim, grp, [x, y, 3.58]); wins.push(m); return m; };
  win(-3.0, 1.6, 1.2, 1.1, false); const kitchenWin = win(2.2, 1.6, 1.8, 1.1, night); win(1.8, 1.6, 0.01, 0.01, false);
  // side window on the right wall (kitchen) lit too at night
  const sw = mesh(new THREE.PlaneGeometry(1.4, 1.0), night ? M.lit : M.glass, grp, [4.03, 1.6, 0.5], [0, Math.PI / 2, 0]);
  // hedges, palms, a mailbox
  for (let k = 0; k < 7; k++) mesh(new THREE.SphereGeometry(0.6, 12, 8), M.hedge, grp, [-4.0 + k * 0.55, 0.45, 3.9], null, [1, 0.8, 0.9]);
  const palms = [palm(grp, M, [-6.5, 5.5], 7.5, 0.22, 3), palm(grp, M, [-9.0, 1.5], 9, 0.18, 7), palm(grp, M, [9.5, 3.5], 8, 0.25, 11), palm(grp, M, [11.5, -2], 9.5, 0.15, 5)];
  mesh(new THREE.BoxGeometry(0.1, 1.1, 0.1), M.trunk, grp, [4.4, 0.55, 9]); mesh(new THREE.BoxGeometry(0.3, 0.25, 0.45), M.door, grp, [4.4, 1.2, 9]);
  // distant tree line and hills
  for (let k = 0; k < 18; k++) mesh(new THREE.SphereGeometry(2.5 + (k % 3), 10, 8), M.hedge, grp, [-40 + k * 5, 1.0, -22 - (k % 4) * 3], null, [1, 1.3, 1]);
  let car = null;
  if (night) { car = new THREE.Group(); car.position.set(6.2, 0, 10.5); car.rotation.y = Math.PI; grp.add(car);
    const cm = K.toon('#2a2e36', '#0c0e12', { mid: '#1a1d22' }); mesh(new THREE.BoxGeometry(1.8, 0.7, 4.4), cm, car, [0, 0.6, 0]); mesh(new THREE.BoxGeometry(1.6, 0.55, 2.2), cm, car, [0, 1.2, 0.2]);
    mesh(new THREE.BoxGeometry(1.5, 0.45, 2.0), M.glass, car, [0, 1.22, 0.2]);
    for (const x of [-0.8, 0.8]) for (const z of [-1.4, 1.4]) mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 16), K.toon('#151515', '#050505'), car, [x, 0.34, z], [0, 0, Math.PI / 2]);
    for (const x of [-0.6, 0.6]) mesh(new THREE.BoxGeometry(0.35, 0.14, 0.05), K.flat('#fff6dc'), car, [x, 0.72, -2.22]); }
  return { grp, M, palms, kitchenWin, car, update(t) { palms.forEach(p => p.sway(t)); } };
}
