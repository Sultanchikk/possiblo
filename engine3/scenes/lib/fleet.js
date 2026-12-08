// Helix fleet (owner: chunk 6; used by c6, c7, c8). Contract (docs/ASSETS.md):
//   flagship(scene, opts)  -> {root, slots, deckTop, rail, netZone}  deck dressing of the flagship = the hook platform (rig.js via
//                             hookworld world(E)); the hull itself is the rig. opts.grids = cage blocks [x0, z0, cols, rows]
//   speedboat(scene, opts) -> {root}                                rigid inflatable, ~9 m, bow +z, root at the waterline
//   cage(scene, opts)      -> {root, floor}                         opts {pos, yaw, w, h, d, door}; floor = inner floor centre
//   exosuit(scene, opts)   -> {root, J, set(pose), lamp}            3 m yellow hydraulic suit; EXO.idle, exoWalk(phase, amp)
//   guards: person(scene, 'guard') from human.js for close-ups; guard(scene) here = full-body guard with rifle for wides
// extras: net(scene, opts) electric net, escort(scene, opts) support ship silhouette, mats()
import * as K from '/core/kit.js'; import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;

const HAZ = `float haz(vec3 p){ return step(0.5, fract((p.x + p.y + p.z) * 2.2)); }`;
let _M = null; const MM = () => _M || (_M = mats());
export function mats() {
  return {
    yellow: K.toon('#e2b234', '#7d5a1c', { mid: '#b7892a', edge: 0.45 }),
    yellowD: K.toon('#b8892a', '#5a3f14', { edge: 0.45 }),
    hazard: K.toon('#e2b234', '#7d5a1c', { mid: '#b7892a', decl: HAZ, post: `if (haz(vWPos) > 0.5) col *= 0.12;` }),
    dark: K.toon('#3a3f48', '#15181d', { mid: '#262a31' }),
    chrome: K.toon('#c8d0da', '#4a5260', { mid: '#8a94a2', edge: 0.6 }),
    rubber: K.toon('#25272b', '#0c0d0f'),
    glass: K.toon('#33485a', '#0f1820', { mid: '#1d2b38', edge: 0.7 }),
    lamp: K.flat('#fff1c8'), red: K.flat('#ff3b2a'),
    bars: K.toon('#7d8794', '#2c323c', { mid: '#545d69', edge: 0.5 }),
    frame: K.toon('#5b6472', '#20252d', { mid: '#3c434e' }),
    tag: K.toon('#e8e2cf', '#8f8a7a'), lock: K.toon('#c9a640', '#6a5520'),
    boat: K.toon('#2b2f36', '#101216', { mid: '#1d2026' }), boatTube: K.toon('#4a4f58', '#1a1c21'), boatStripe: K.flat('#e2b234', { ink: false }),
  };
}

const mesh = (geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0]) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...pos); m.rotation.set(...rot); parent.add(m); return m; };
const G = (parent, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d), RB = (w, h, d, k = 0.22) => new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * k),   // RB: bevelled shell parts (exosuit)
  CYL = (r, h, r2, s = 16) => new THREE.CylinderGeometry(r2 ?? r, r, h, s);
// a piston between two groups: re-aimed every set()
function piston(parent, M, r = 0.05) {
  const g = G(parent), outer = mesh(CYL(r * 1.5, 1, null, 10), M.dark, g), inner = mesh(CYL(r, 1, null, 10), M.chrome, g);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  return { aim(A, B) { // A, B: Object3D anchors (world) -> local to parent
    parent.updateMatrixWorld(true); A.getWorldPosition(a); B.getWorldPosition(b); parent.worldToLocal(a); parent.worldToLocal(b);
    const d = b.clone().sub(a), L = d.length(); g.position.copy(a); g.quaternion.setFromUnitVectors(up, d.normalize());
    outer.scale.set(1, L * 0.55, 1); outer.position.y = L * 0.275; inner.scale.set(1, L * 0.55, 1); inner.position.y = L * 0.72; } };
}

/** 3 m exosuit. pose: {hip:[x,y,z] per side as hipL/hipR, knL/knR, shL/shR, elL/elR, waist, head, claw (0 open..1 closed), y} */
export function exosuit(scene, opts = {}) {
  const M = opts.M || MM();
  const root = new THREE.Group(); scene.add(root); const J = {}; const anchors = [];
  const pelvis = J.pelvis = G(root, [0, 1.75, 0]);
  mesh(RB(0.9, 0.35, 0.6), M.dark, pelvis);
  const waist = J.waist = G(pelvis, [0, 0.2, 0]);
  mesh(CYL(0.28, 0.3, 0.32, 14), M.dark, waist, [0, 0.12, 0]);
  const torso = J.torso = G(waist, [0, 0.3, 0]);
  // chest shell: wide yellow box with chamfer plates, hazard band, roll cage over an open cockpit, back pack with radiator
  mesh(RB(1.45, 0.9, 0.95), M.yellow, torso, [0, 0.5, -0.05]);
  mesh(RB(1.25, 0.18, 1.0), M.hazard, torso, [0, 0.02, -0.05]);
  mesh(RB(1.2, 0.5, 0.18, 0.3), M.yellowD, torso, [0, 0.42, 0.42], [-0.35, 0, 0]);   // sloped front plate under the cockpit
  mesh(RB(1.1, 0.55, 0.55), M.yellowD, torso, [0, 0.55, -0.72]);
  for (let i = 0; i < 6; i++) mesh(RB(0.9, 0.03, 0.05), M.dark, torso, [0, 0.35 + i * 0.07, -1.0]);
  for (const s of [-1, 1]) { mesh(RB(0.12, 0.7, 0.14), M.yellowD, torso, [s * 0.6, 0.55, 0.45], [0.25, 0, 0]);
    mesh(CYL(0.035, 0.6, null, 8), M.dark, torso, [s * 0.3, 1.12, 0.12], [0, 0, 0.5 * s]); }
  mesh(RB(0.75, 0.05, 0.05), M.dark, torso, [0, 1.3, 0.18]); mesh(RB(0.05, 0.05, 0.75), M.dark, torso, [0, 1.3, -0.15]);
  for (const s of [-1, 1]) mesh(CYL(0.03, 0.85, null, 8), M.dark, torso, [s * 0.36, 1.05, 0.42], [0.35, 0, 0]);
  // stencil: plain blocks spelling nothing, a serial plate
  mesh(RB(0.36, 0.14, 0.02), M.tag, torso, [0.38, 0.72, 0.435]);
  // pilot in the cockpit: helmet + visor (seen from the front)
  mesh(new THREE.SphereGeometry(0.15, 16, 12), M.dark, torso, [0, 1.12, 0.1]);
  mesh(new THREE.SphereGeometry(0.152, 16, 8, -1.0, 2.0, 1.1, 0.7), M.glass, torso, [0, 1.12, 0.1]);
  // mechanics: hydraulic hoses from the back pack over the shoulders, side vents, bolt heads on the chest shell, exhaust stubs
  for (const s of [-1, 1]) {
    const hose = new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.42, 0.72, -0.72), new THREE.Vector3(s * 0.62, 1.02, -0.45), new THREE.Vector3(s * 0.86, 0.98, -0.12), new THREE.Vector3(s * 0.95, 0.82, 0.05)]);
    mesh(new THREE.TubeGeometry(hose, 16, 0.035, 8), M.dark, torso);
    for (let i = 0; i < 4; i++) mesh(RB(0.04, 0.42, 0.16, 0.3), M.dark, torso, [s * 0.74, 0.42 + i * 0.0, 0.28 - i * 0.14]);              // vent fins
    for (const [x, y] of [[0.55, 0.88], [0.55, 0.22], [0.2, 0.88]]) mesh(CYL(0.025, 0.025, null, 8), M.chrome, torso, [s * x, y, 0.43], [Math.PI / 2, 0, 0]);   // bolts
    mesh(CYL(0.055, 0.22, 0.045, 10), M.dark, torso, [s * 0.38, 0.95, -0.88], [-0.3, 0, 0]);                                       // exhaust stubs
  }
  // head unit: sensor block + lamp + red tally
  const head = J.head = G(torso, [0, 1.0, 0.38]);
  mesh(RB(0.42, 0.22, 0.26), M.dark, head, [0, 0.0, 0.08]);
  const lamp = mesh(CYL(0.08, 0.06, null, 16), M.lamp, head, [0.1, 0.0, 0.22], [Math.PI / 2, 0, 0]); mesh(new THREE.SphereGeometry(0.03, 8, 6), M.red, head, [-0.12, 0.05, 0.2]);
  // arms
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) {
    const sh = J['sh' + L] = G(torso, [s * 0.92, 0.75, -0.05]);
    mesh(new THREE.SphereGeometry(0.3, 16, 12), M.yellow, sh); mesh(RB(0.5, 0.18, 0.62), M.yellowD, sh, [s * 0.05, 0.25, 0]);
    mesh(CYL(0.13, 0.75, 0.11, 12), M.dark, sh, [0, -0.45, 0]);
    const el = J['el' + L] = G(sh, [0, -0.85, 0]);
    mesh(new THREE.SphereGeometry(0.15, 12, 10), M.dark, el);
    mesh(RB(0.34, 0.85, 0.36), M.yellow, el, [0, -0.45, 0.02]); mesh(RB(0.36, 0.12, 0.38), M.hazard, el, [0, -0.12, 0.02]);
    const wr = J['wr' + L] = G(el, [0, -0.92, 0.02]);
    mesh(CYL(0.13, 0.14, null, 12), M.dark, wr);
    const claws = []; for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + 0.5; const c = G(wr, [Math.cos(a) * 0.1, -0.05, Math.sin(a) * 0.1]); c.rotation.y = -a + Math.PI / 2;
      mesh(RB(0.07, 0.32, 0.08), M.chrome, c, [0, -0.16, 0]); const c2 = G(c, [0, -0.32, 0]); mesh(RB(0.06, 0.22, 0.07), M.chrome, c2, [0, -0.1, 0]); claws.push([c, c2]); }
    J['claw' + L] = claws;
    const pa = G(sh, [0, -0.1, 0.18]), pb = G(el, [0, -0.35, 0.2]); anchors.push([piston(torso, M, 0.035), pa, pb]);
  }
  // legs (digitigrade-free, straight industrial legs with knee pistons)
  for (const [s, L] of [[-1, 'L'], [1, 'R']]) {
    const hip = J['hip' + L] = G(pelvis, [s * 0.42, -0.05, 0]);
    mesh(new THREE.SphereGeometry(0.2, 12, 10), M.dark, hip);
    mesh(RB(0.34, 0.75, 0.42), M.yellow, hip, [0, -0.42, 0]);
    const kn = J['kn' + L] = G(hip, [0, -0.82, 0]);
    mesh(new THREE.SphereGeometry(0.17, 12, 10), M.dark, kn); mesh(RB(0.3, 0.12, 0.2), M.yellowD, kn, [0, 0.0, 0.17]);
    mesh(RB(0.3, 0.72, 0.34), M.yellow, kn, [0, -0.38, -0.02]); mesh(RB(0.32, 0.1, 0.36), M.hazard, kn, [0, -0.7, -0.02]);
    const an = J['an' + L] = G(kn, [0, -0.78, 0]);
    mesh(RB(0.46, 0.16, 0.78), M.dark, an, [0, -0.06, 0.1]); mesh(RB(0.44, 0.06, 0.2), M.rubber, an, [0, -0.13, 0.42]);
    const pa = G(hip, [0, -0.15, -0.24]), pb = G(kn, [0, -0.45, -0.22]); anchors.push([piston(hip, M, 0.03), pa, pb]);
  }
  root.scale.setScalar(opts.scale || 1);
  const set = (p = {}) => {
    for (const n of ['hipL', 'hipR', 'knL', 'knR', 'anL', 'anR', 'shL', 'shR', 'elL', 'elR', 'wrL', 'wrR', 'waist', 'head', 'torso']) { const v = p[n] || [0, 0, 0]; J[n].rotation.set(v[0] || 0, v[1] || 0, v[2] || 0); }
    pelvis.position.y = 1.75 + (p.y || 0); const c = p.claw ?? 0.3;
    for (const L of ['L', 'R']) for (const [a, b] of J['claw' + L]) { a.rotation.x = 0.35 - c * 0.5; b.rotation.x = -0.2 - c * 0.9; }
    root.updateMatrixWorld(true); for (const [pi, a, b] of anchors) pi.aim(a, b);
  };
  set({});
  return { root, J, set, lamp };
}
export const EXO = {
  idle: { shL: [0.1, 0, -0.12], shR: [0.1, 0, 0.12], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0], knL: [0.15, 0, 0], knR: [0.15, 0, 0], hipL: [-0.12, 0, 0], hipR: [-0.12, 0, 0], anL: [-0.03, 0, 0], anR: [-0.03, 0, 0], y: -0.03 },
};
/** walk cycle pose for phase ph (radians) blended over idle */
export function exoWalk(ph, amp = 1) {
  const s = Math.sin(ph), c = Math.cos(ph), P = JSON.parse(JSON.stringify(EXO.idle));
  P.hipL = [-0.12 - 0.35 * s * amp, 0, 0]; P.hipR = [-0.12 + 0.35 * s * amp, 0, 0];
  P.knL = [0.15 + 0.45 * Math.max(0, c) * amp, 0, 0]; P.knR = [0.15 + 0.45 * Math.max(0, -c) * amp, 0, 0];
  P.shL = [0.1 + 0.18 * s * amp, 0, -0.12]; P.shR = [0.1 - 0.18 * s * amp, 0, 0.12]; P.waist = [0, 0.06 * s * amp, 0]; P.y = -0.03 - 0.05 * Math.abs(c) * amp; return P;
}

/** cage geometry into the batch (world coords) */
function cageGeo(M, { pos = [0, 0, 0], yaw = 0, n = 1, w = 2.2, h = 2.1, d = 2.2, door = true } = {}) {
  const c = Math.cos(yaw), s = Math.sin(yaw), T = (x, y, z) => [pos[0] + x * c + z * s, pos[1] + y, pos[2] - x * s + z * c];
  const hw = w / 2, hd = d / 2;
  K.box(T(0, 0.06, 0), [w + 0.1, 0.12, d + 0.1], M.frame, [0, yaw, 0]); K.box(T(0, h, 0), [w + 0.1, 0.1, d + 0.1], M.frame, [0, yaw, 0]);
  for (const [x, z] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) K.bar(T(x, 0, z), T(x, h, z), 0.06, M.frame, 8);
  const N = Math.round(w / 0.16);
  for (let i = 1; i < N; i++) { const x = -hw + i * w / N; for (const z of [-hd, hd]) K.bar(T(x, 0.12, z), T(x, h, z), 0.018, M.bars, 6); }
  const Nd = Math.round(d / 0.16);
  for (let i = 1; i < Nd; i++) { const z = -hd + i * d / Nd; for (const x of [-hw, hw]) K.bar(T(x, 0.12, z), T(x, h, z), 0.018, M.bars, 6); }
  for (const y of [0.9, 1.5]) { K.bar(T(-hw, y, hd), T(hw, y, hd), 0.025, M.frame, 6); K.bar(T(-hw, y, -hd), T(hw, y, -hd), 0.025, M.frame, 6); K.bar(T(-hw, y, -hd), T(-hw, y, hd), 0.025, M.frame, 6); K.bar(T(hw, y, -hd), T(hw, y, hd), 0.025, M.frame, 6); }
  if (door) { K.box(T(0.35, 1.2, hd + 0.04), [0.08, 0.14, 0.05], M.lock, [0, yaw, 0]); K.box(T(0.35, 1.08, hd + 0.05), [0.12, 0.14, 0.06], M.lock, [0, yaw, 0]);
    K.bar(T(0.45, 0.12, hd + 0.02), T(0.45, h, hd + 0.02), 0.03, M.frame, 6); }
  K.box(T(-0.5, 1.75, hd + 0.03), [0.42, 0.22, 0.02], M.tag, [0, yaw, 0]);                   // number tag (blank plate, numbers drawn in close-ups)
  for (const x of [-hw + 0.25, hw - 0.25]) K.box(T(x, h + 0.12, 0), [0.12, 0.14, 0.4], M.lock, [0, yaw, 0]);      // lifting eyes
  return T(0, 0.12, 0);
}

/** guard: dark tactical kit + helmet + rifle held across the chest. returns worker API + rifle group */
export function guard(scene, opts = {}) {
  const GM = P.crewMats(); GM.slicker = K.toon('#3a4150', '#171b23', { mid: '#272d38', edge: 0.5 }); GM.helmet = K.toon('#2a2d33', '#0e0f12'); GM.reflect = K.toon('#59606e', '#2a2f38');
  const w = P.worker(GM, opts); scene.add(w.root);
  const rm = K.toon('#2a2c30', '#0c0d0f'), rifle = new THREE.Group();
  mesh(BOX(0.06, 0.1, 0.75), rm, rifle, [0, 0, 0.1]); mesh(BOX(0.05, 0.16, 0.05), rm, rifle, [0, -0.1, 0.05]); mesh(BOX(0.05, 0.12, 0.2), rm, rifle, [0, -0.02, -0.33]);
  mesh(CYL(0.012, 0.25, null, 6), rm, rifle, [0, 0.02, 0.58], [Math.PI / 2, 0, 0]); mesh(BOX(0.04, 0.05, 0.14), rm, rifle, [0, 0.07, 0.12]);
  rifle.position.set(0.05, 1.45, 0.3); rifle.rotation.set(0.15, -0.5, 0.2); w.root.add(rifle);
  return Object.assign(w, { rifle });
}

/** electric net: a grid mesh (w x d metres, cell size) drawn as wires by the shader; shape(x, z) -> world point, set per frame.
 *  arcs(t, I): crawling blue-white arc paths along random wire runs, intensity I 0..1 */
export function net(scene, { w = 6, d = 5, cell = 0.18, seg = 60, seed = 3 } = {}) {
  const geo = new THREE.PlaneGeometry(w, d, seg, Math.round(seg * d / w)); geo.rotateX(-Math.PI / 2);
  const base = geo.attributes.position.array.slice();
  const mat = K.toon('#9aa4b0', '#2f353e', { mid: '#69727e', edge: 0.4, side: THREE.DoubleSide, uniforms: { uCell: { value: cell }, uW: { value: new THREE.Vector2(w, d) }, uHot: { value: 0 } },
    decl: 'uniform float uCell, uHot; uniform vec2 uW;',
    post: `{ vec2 q = vUv * uW / uCell; vec2 g = abs(fract(q) - 0.5); float wire = max(step(0.42, g.x), step(0.42, g.y)); float knot = step(0.36, g.x) * step(0.36, g.y);
      if (wire < 0.5) discard; if (knot > 0.5) col *= 0.7; col = mix(col, vec3(0.75, 0.9, 1.0), uHot * 0.6); }` });
  const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.frustumCulled = false; scene.add(m);
  const nx = seg + 1, nz = Math.round(seg * d / w) + 1;
  const arcM = K.flat('#e8f6ff', { fog: false }), arcG = new THREE.Group(); scene.add(arcG); const r = K.rnd(seed); const arcMeshes = [];
  for (let i = 0; i < 10; i++) { const a = K.tagMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(0, 0, 0.1)]), 8, 0.012, 4), arcM)); arcG.add(a); arcMeshes.push(a); }
  const api = { mesh: m, mat, arcG, nx, nz,
    /** fn(u, v, bx, bz) -> [x,y,z] world; u,v in 0..1 across the net, bx/bz = flat local coords */
    setShape(fn) { const p = geo.attributes.position; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, bx = base[k * 3], bz = base[k * 3 + 2]; const q = fn(i / (nx - 1), j / (nz - 1), bx, bz); p.setXYZ(k, q[0], q[1], q[2]); }
      p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); },
    point(u, v) { const p = geo.attributes.position, i = Math.round(u * (nx - 1)), j = Math.round(v * (nz - 1)), k = j * nx + i; return new THREE.Vector3(p.getX(k), p.getY(k), p.getZ(k)); },
    arcs(t, I = 1, nArc = 8) { // jagged arcs that crawl along wires; regenerated every 2 frames
      const fr = Math.floor(t * 15); const rr = K.rnd(1000 + fr * 7 + seed);
      arcMeshes.forEach((a, i) => { a.visible = i < nArc && I > 0.05 && rr() < 0.4 + 0.6 * I; if (!a.visible) return;
        let u = rr(), v = rr(); const pts = []; const horiz = rr() < 0.5, n = 5 + Math.floor(rr() * 6);
        for (let k = 0; k < n; k++) { const q = api.point(Math.min(1, Math.max(0, u)), Math.min(1, Math.max(0, v))); q.y += 0.03 + rr() * 0.05; q.x += (rr() - 0.5) * 0.06; q.z += (rr() - 0.5) * 0.06; pts.push(q);
          if (horiz) u += (0.02 + rr() * 0.03) * (rr() < 0.8 ? 1 : -1); else v += (0.02 + rr() * 0.03) * (rr() < 0.8 ? 1 : -1); }
        a.geometry.dispose(); a.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.0), n * 3, 0.008 + 0.012 * I * rr(), 4); });
      mat.uniforms.uHot.value = I * (0.4 + 0.6 * rr()); }
  };
  api.setShape((u, v, x, z) => [x, 0, z]);
  return api;
}

/** rigid inflatable speedboat (about 9 m). root at waterline centre, bow +z */
export function speedboat(scene, opts = {}) {
  const M = opts.M || MM();
  const root = new THREE.Group(); scene.add(root);
  const hull = new THREE.Shape(); hull.moveTo(-1.3, 0); hull.lineTo(1.3, 0); hull.lineTo(1.3, 3.2); hull.quadraticCurveTo(1.1, 4.6, 0, 5.2); hull.quadraticCurveTo(-1.1, 4.6, -1.3, 3.2); hull.lineTo(-1.3, 0);
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 0.9, bevelEnabled: false }); hg.rotateX(-Math.PI / 2); hg.translate(0, -0.5, -4.0);
  mesh(hg, M.boat, root);
  for (const s of [-1, 1]) { const tube = mesh(CYL(0.32, 7.6, null, 14), M.boatTube, root, [s * 1.35, 0.35, -0.3], [Math.PI / 2, 0, 0]); mesh(BOX(0.05, 0.08, 6.5), M.boatStripe, root, [s * 1.67, 0.42, -0.5]); }
  mesh(BOX(1.1, 0.9, 0.8), M.dark, root, [0, 0.85, 0.2]); mesh(BOX(1.0, 0.5, 0.05), M.glass, root, [0, 1.5, 0.55], [-0.4, 0, 0]);
  mesh(BOX(0.6, 1.0, 0.7), M.dark, root, [0, 0.7, -4.2]); mesh(BOX(0.25, 0.6, 0.3), M.rubber, root, [0, 0.05, -4.3]);
  mesh(CYL(0.03, 1.6, null, 6), M.dark, root, [0, 2.1, -0.3]); mesh(new THREE.SphereGeometry(0.08, 8, 6), M.lamp, root, [0, 2.95, -0.3]);
  root.scale.setScalar(opts.scale || 1); return { root };
}

/** static cage: {root, floor}. Builds its own merged meshes (flushes the batch: call after world(E) has flushed). */
export function cage(scene, opts = {}) { const root = new THREE.Group(); scene.add(root); const floor = cageGeo(opts.M || MM(), opts); K.flush(root); return { root, floor }; }

/** flagship deck dressing on the hook platform (rig.js, deck top 32.5 m, D 64). Cage blocks in the deck areas the rig's containers
 *  leave free (-z half); the net zone is by the +z rail at x = -6. */
export function flagship(scene, { grids = [[2, -29.5, 3, 5], [22, -28.5, 3, 3]], deckY = 32, D = 64 } = {}) {
  const root = new THREE.Group(); scene.add(root); const M = MM(); const DY = deckY + 0.5, slots = [];
  for (const [x0, z0, nc, nr] of grids) for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) slots.push(cageGeo(M, { pos: [x0 + i * 3.0, DY, z0 + j * 3.4], yaw: 0 }));
  K.flush(root); return { root, slots, netZone: [-6, DY, D / 2 - 2.5], rail: D / 2 + 0.8, deckTop: DY };
}

function shipGeo(M, { pos = [0, 0, 0], yaw = 0, len = 70 } = {}) {
  const c = Math.cos(yaw), s = Math.sin(yaw), T = (x, y, z) => [pos[0] + x * c + z * s, pos[1] + y, pos[2] - x * s + z * c], W = len * 0.17, lamps = [];
  const hull = [[-len / 2, -W / 2], [len * 0.32, -W / 2], [len / 2, 0], [len * 0.32, W / 2], [-len / 2, W / 2]];
  K.extrude(hull, 9, M.boat, T(0, -5, 0), [Math.PI / 2, -yaw, 0]);
  K.box(T(0, 4.1, 0), [len * 0.98, 0.4, W * 0.98], M.yellowD, [0, yaw, 0]);                    // yellow sheer line
  K.box(T(-len * 0.15, 8, 0), [len * 0.28, 7, W * 0.8], M.frame, [0, yaw, 0]); K.box(T(-len * 0.12, 13, 0), [len * 0.16, 3.5, W * 0.7], M.frame, [0, yaw, 0]);
  K.bar(T(-len * 0.12, 14, 0), T(-len * 0.12, 26, 0), 0.4, M.dark); K.bar(T(-len * 0.12, 22, -3), T(-len * 0.12, 22, 3), 0.25, M.dark);
  K.cyl(T(len * 0.12, 6, 0), 2.2, 4, M.yellow); K.bar(T(len * 0.12, 8, 0), T(len * 0.4, 18, 0), 0.4, M.yellow);          // deck crane
  for (let i = 0; i < 5; i++) { const p = T(-len * 0.3 + i * len * 0.15, 5.2, W / 2); K.box(p, [0.8, 0.5, 0.5], M.lamp); lamps.push(p); }
  const top = T(-len * 0.12, 26.5, 0); K.box(top, [0.6, 0.6, 0.6], M.lamp); lamps.push(top);
  return lamps;
}

/** escort ship (generic Helix support vessel, 60-90 m): {root, lamps} */
export function escort(scene, opts = {}) { const root = new THREE.Group(); scene.add(root); const lamps = shipGeo(opts.M || MM(), opts); K.flush(root); return { root, lamps }; }
