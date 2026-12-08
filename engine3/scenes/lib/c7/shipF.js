// c7 scene F: the flagship tries to run; Kirito anchors it from a reef 40 m down.
// Flagship stub at SHIP (sea.js), rotated so its bow points +x. World facts used by every F shot:
//   BOW (hawse pipe), STERN, BRIDGE window, REEF (where he plants his feet), chainPts(pull) for the anchor chain.
//   bridgeSet(E) -> interior set for s51/s52/s59 (front wall with window, consoles, throttle, rail, coffee cup), placed where the ship's bridge is.
//   deepWorld(E) -> under-water look at reef depth (dim green-blue, light from above, silt).  reef(E) -> rock shelf mesh + crack decal group.
import * as K from '/core/kit.js'; import { SHIP } from '/scenes/lib/c7/sea.js'; import { waveHeight } from '/scenes/lib/ocean.js'; import { chain } from '/scenes/lib/c7/chain.js'; const { THREE } = K;
export const BOW = new THREE.Vector3(SHIP[0] + 50, 5.5, SHIP[2]);        // hawse pipe, starboard side of the bow
export const STERN = new THREE.Vector3(SHIP[0] - 55.5, -3, SHIP[2]);
export const REEF = new THREE.Vector3(SHIP[0] - 80, -40, SHIP[2] + 4);   // behind the stern: the ship ends up sliding back toward it
export const WIN = new THREE.Vector3(SHIP[0] - 30 + 6.05, 15.6, SHIP[2]);   // bridge window centre (faces +x)

/** the ship's x offset over the pull: + forward (first lurch), then backwards */
export const shipDX = s => s;

/** bridge interior set: floor at WIN.y - 2.0, window wall at x = WIN.x, room toward -x. returns {root, throttle, cup, rail, captainSpot, ceoSpot, wiper, glow(i)} */
export function bridgeSet(E) {
  const { scene, G } = E, root = new THREE.Group(); scene.add(root); root.position.copy(WIN);
  const white = K.toon('#d9d6cf', '#6f6c66', { mid: '#a8a59e' }), dark = K.toon('#2b3038', '#0c0e12'), steel = K.toon('#8b9198', '#3a3e44'), scr = K.toon('#7df0b0', '#2b8a60'), red = K.toon('#c83a2a', '#5a160e');
  const box = (w, h, d, m, x, y, z) => { const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); root.add(b); return b; };
  // front wall with a 12 x 1.6 m window opening (floor at -2.0, sill at -0.8, head at 0.8)
  box(0.3, 1.2, 16, white, 0, -1.4, 0); box(0.3, 2.2, 16, white, 0, 1.9, 0); for (const z of [-7.5, -4, 0, 4, 7.5]) box(0.32, 1.6, 0.18, dark, 0, 0, z);
  const inner = K.toon('#3a4046', '#101316'); box(9, 0.2, 16, dark, -4.5, -2.1, 0); box(0.2, 5, 16, inner, -9, 0.5, 0); box(9, 0.2, 16, inner, -4.5, 0.85, 0); box(9, 3, 0.2, inner, -4.5, -0.5, 8); box(9, 3, 0.2, inner, -4.5, -0.5, -8);
  // console under the window, screens, throttle lever (pivot at the console top), a rail along it
  box(1.2, 1.1, 10, dark, -0.9, -1.45, 0); for (const z of [-3.6, -1.8, 1.8, 3.6]) { const s = box(0.05, 0.3, 0.8, scr, -1.1, -0.68, z); s.rotation.z = 0.5; }
  const throttle = new THREE.Group(); throttle.position.set(-1.0, -0.88, 0.6); root.add(throttle); const lv = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 8), steel)); lv.position.y = 0.21; throttle.add(lv);
  const kn = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), red)); kn.position.y = 0.44; throttle.add(kn); throttle.rotation.z = 0.7;   // back = idle
  const quad = box(0.5, 0.06, 0.4, steel, -1.0, -0.88, 0.6);
  const rail = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 9.5, 8), steel)); rail.rotation.x = Math.PI / 2; rail.position.set(-1.65, -1.0, 0); root.add(rail);
  const cup = new THREE.Group(); cup.position.set(-1.05, -0.9, -2.4); root.add(cup); const c1 = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 14), white)); c1.position.y = 0.05; cup.add(c1);
  const cof = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 14), K.toon('#3a2214', '#1a0e08'))); cof.position.y = 0.095; cup.add(cof);
  // wipers on the outside of the glass line
  const wiper = new THREE.Group(); wiper.position.set(0.2, -0.75, -2); root.add(wiper); const wb = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.3, 0.04), dark)); wb.position.y = 0.65; wiper.add(wb);
  // green-white console glow (point light slot 7)
  G.uNPL.value = Math.max(G.uNPL.value, 8); G.uPL.value[7].set(WIN.x - 1.2, WIN.y - 0.4, WIN.z); G.uPLc.value[7].set(K.hex('#b8ffd8')).multiplyScalar(0.7); G.uPLr.value[7] = 6;
  return { root, throttle, cup, rail, wiper, captainSpot: new THREE.Vector3(WIN.x - 2.1, WIN.y - 2.0, WIN.z + 0.6), ceoSpot: new THREE.Vector3(WIN.x - 2.2, WIN.y - 2.0, WIN.z - 2.6) };
}

/** under-water look at reef depth: dim green-blue, light from above */
export function deepWorld(E, opts = {}) {
  const { SKY, G, INK, GLOW, RAIN } = E;
  Object.assign(SKY, { under: true, top: K.hex('#2a6a74'), deep: K.hex('#03141a'), hor: K.hex('#0d3640'), glowA: 0, cover: 0 }); RAIN.on = false; GLOW.amount = 0.3; GLOW.thresh = 0.9;
  G.uSunL.value.set(0.2, 1, 0.15).normalize(); G.uSunI.value = opts.sun ?? 0.75; G.uAmb.value = 0.05; G.uNPL.value = 0;
  G.uFogCol.value = K.hex('#0a2d36'); G.uFogStart.value = 2; G.uFogEnd.value = opts.fog ?? 45; G.uFogMax.value = 0.95; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#03090b'), far: K.hex('#0a2d36'), near: 6, farD: 60, width: 1.6 });
}

/** a rock shelf around REEF: lumpy rocks + a flat top where he stands; cracks(n) returns a group of dark crack lines that grow with u */
export function reef(E) {
  const { scene } = E, r = K.rnd(61), root = new THREE.Group(); scene.add(root); root.position.copy(REEF);
  const rock = K.toon('#5e6a5c', '#1c241e', { mid: '#3c4a40' }), rock2 = K.toon('#6f5e52', '#241c18', { mid: '#4a3e36' });
  const top = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(4.5, 6.5, 3, 9), rock)); top.position.y = -1.5; root.add(top);
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 3 + r() * 14, s = 1 + r() * 3.5; const m = K.tagMesh(new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), r() < 0.5 ? rock : rock2));
    m.position.set(Math.cos(a) * d, -2.5 + r() * 1.5 - d * 0.15, Math.sin(a) * d); m.rotation.set(r() * 3, r() * 3, r() * 3); m.scale.y = 0.6; root.add(m); }
  const floor = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(200, 200), rock)); floor.rotation.x = -Math.PI / 2; floor.position.y = -6; root.add(floor);
  const cracks = new THREE.Group(); root.add(cracks); const cm = K.toon('#0b0f0c', '#000000'); const segs = [];
  for (let j = 0; j < 7; j++) { let p = new THREE.Vector3((r() - 0.5) * 0.5, 0.01, (r() - 0.5) * 0.4); const a0 = j / 7 * 6.28; for (let i = 0; i < 6; i++) { const a = a0 + (r() - 0.5) * 0.8, l = 0.25 + r() * 0.35;
    const q = p.clone().add(new THREE.Vector3(Math.cos(a) * l, 0, Math.sin(a) * l)); const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(l, 0.02, 0.03 * (1 - i / 7)), cm));
    b.position.copy(p).add(q).multiplyScalar(0.5); b.rotation.y = -a; cracks.add(b); segs.push({ b, k: i / 6 }); p = q; } }
  const grow = u => { for (const s of segs) s.b.visible = u > s.k; };
  grow(0); return { root, grow, top };
}

/** white propeller churn behind the stern (and a bow wave): step(t, power 0..1, dx ship offset, reverse) */
export function churn(E, n = 1500) {
  const P = E.addParticles(n, { col: '#eef4f8' }), r = K.rnd(53), q = []; for (let i = 0; i < n; i++) q.push([r(), (r() - 0.5) * 2, r(), r()]);
  return (t, pw, dx = 0, rev = 0) => { for (let i = 0; i < n; i++) { const [a, l, c, ph] = q[i], age = (t * 0.6 + ph) % 1, back = (rev ? -1 : 1) * (2 + age * 18 * (0.4 + pw));
    const x = STERN.x + dx - back, z = STERN.z + l * (2 + age * 9); P.pos.set([x, Math.max(0, waveHeight(x, z, 50 + t, E.seaAmp ?? 0.8)) + 0.3 + c * 0.9 * pw, z], i * 3); P.size[i] = pw > 0.02 ? (0.5 + c * 0.8) * (1 - age * 0.4) : 0; P.alpha[i] = 0.55 * (1 - age) * Math.min(1, pw * 2); }
    P.commit(); };
}
/** crew on the flagship deck: workers in dark kit (riflemen without rifles). places in ship-local [x, z] (x across, z along, bow +z) */
export function shipCrew(E, ship, places) {
  const out = []; return import('/scenes/lib/c7/riflemen.js').then(({ riflemen }) => { const R = riflemen(E, places.map(([x, z]) => [0, 0, 0]), 0); R.men.forEach((m, i) => { ship.root.add(m.w.root); m.w.root.position.set(places[i][0], 9, places[i][1]); m.w.root.rotation.y = places[i][2] ?? 0; m.rifle.visible = false; out.push(m.w); }); return out; });
}

/** Kirito on the reef, facing -x (away from the ship), the chain over his right shoulder running up and back toward the ship (+x).
 *  rig(E, k) -> {C chain, pose(lean 0..1, t), shoulder()} ; lean = how hard he hauls (body angle) */
export function hauler(E, k) {
  const { scene } = E; const base = REEF.clone().add(new THREE.Vector3(0, 0.0, 0)); let C = null;
  const pose = (lean = 0, t = 0, extra = {}) => {
    k.set(Object.assign({ hips: [0, 0, 0], spine: [0.25 + 0.25 * lean, 0, 0], chest: [0.1, 0, 0], neck: [-0.2 - 0.15 * lean, 0, 0], head: [-0.15 - 0.2 * lean, 0, 0],
      shR: [-2.4, 0, -0.35], elR: [-1.6, 0, 0], wrR: [0, 0, 0], shL: [-1.1, 0, 0.5], elL: [-1.4, 0, 0], wrL: [0, 0, 0],
      hipL: [-0.75 - 0.3 * lean, 0, 0.12], knL: [0.6 + 0.25 * lean, 0, 0], anL: [0.25, 0, 0], hipR: [0.25 + 0.15 * lean, 0, -0.08], knR: [0.15, 0, 0], anR: [-0.25, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] }, extra));
    k.root.position.copy(base); k.root.rotation.set(0, -Math.PI / 2, 0); k.ground(base.y); k.curl('L', 0.95); k.curl('R', 0.95);
    k.root.updateMatrixWorld(true); const hR = k.J.wrR.getWorldPosition(new THREE.Vector3()), hL = k.J.wrL.getWorldPosition(new THREE.Vector3());
    if (C) scene.remove(C.root); const top = hR.clone().add(new THREE.Vector3(60, 40, -4));
    C = chain(scene, hL, top, { sag: 0.6 * (1 - lean), link: 0.5 }); return { hR, hL, C };
  };
  return { pose, get C() { return C; } };
}
