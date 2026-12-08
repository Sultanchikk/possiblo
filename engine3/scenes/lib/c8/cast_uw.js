// c8 underwater cast: Kirito, Pipi (lib/tribe.js 'pipi') and Biscuit (megalodon, c4) around the dive spot P0, below the sunrise rail.
import * as K from '/core/kit.js'; import { uw, UW } from '/scenes/lib/c8/uw.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { tribesman } from '/scenes/lib/tribe.js';
import { megalodon } from '/scenes/lib/stubs/creatures.js';   // PLACEHOLDER: c4's ready file, switch to /scenes/lib/creatures.js after merge
const { THREE } = K;
export const P0 = new THREE.Vector3(UW.x + 3.5, -5.5, UW.z - 6);   // clear of the platform's underwater braces
export function castUW(E, opts = {}) {
  const { scene } = E; const U = uw(E, opts); const k = kirito(scene); const p = tribesman(scene, 'pipi'); p.wet(1);
  const b = megalodon(scene, { len: opts.biscuitLen || 14 });
  // a seat on Biscuit's back, just ahead of the dorsal fin (bone 2), counter-scaled out of the creature's unit frame
  const seat = new THREE.Group(); b.bones[2].add(seat); seat.position.set(-0.02, 0.098, 0); seat.scale.setScalar(1 / b.len); seat.rotation.y = Math.PI / 2;
  p.root.position.set(0, 0, 0); p.set(RIDE(0)); p.root.updateMatrixWorld(true); const hp = new THREE.Vector3(); p.J.hips.getWorldPosition(hp); const ry = p.root.position.y - hp.y + 0.06;   // root offset that seats the hips
  // warm fill from above-front for the faces (cel highlight), replaces the deck floodlights under water
  const fill = (P, r = 4.5, col = '#ffe0b8') => { const G = E.G; G.uPL.value[0].copy(P); G.uPLc.value[0].set(K.hex(col)); G.uPLr.value[0] = r; G.uNPL.value = 1; };
  return { U, k, p, b, seat, ry, fill };
}
/** Pipi astride Biscuit (parented to the seat while riding); wave = 0..1 waving her right arm */
export const RIDE = (t, wave = 0) => ({ hipL: [-1.1, 0, -0.85], hipR: [-1.1, 0, 0.85], knL: [1.5, 0, 0], knR: [1.5, 0, 0], spine: [0.25, 0, 0], neck: [-0.35, 0, 0],
  shL: [-0.9, 0, 0.1], elL: [-0.6, 0, 0], shR: [-0.9 - 1.9 * wave, 0, -0.1 - 0.5 * wave], elR: [-0.4 - 0.5 * wave * (0.5 + 0.5 * Math.sin(t * 9)), 0, 0] });
/** put a person's hips at world point P (root re-centred) */
export function hipsAt(c, P) { c.root.updateMatrixWorld(true); const h = new THREE.Vector3(); c.J.hips.getWorldPosition(h); c.root.position.add(P.clone().sub(h)); c.root.updateMatrixWorld(true); }
/** a rock shelf below P0: a few lumpy boulders and a flat shelf top (Pipi punches one in s39) */
export function shelf(scene, c = P0) {
  const rock = K.toon('#5a6a6c', '#1e2a2e', { mid: '#3c4a4e', edge: 0.6 }), moss = K.toon('#4f7058', '#1d2e24');
  const g = new THREE.Group(); scene.add(g); const r = K.rnd(39), list = [];
  const add = (p, s, m = rock) => { const geo = new THREE.IcosahedronGeometry(1, 5); const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(P, i); v.multiplyScalar(0.85 + 0.3 * Math.sin(v.x * 3.1 + v.y * 2.3 + p[0]) * Math.cos(v.z * 2.7)); P.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals(); const o = K.tagMesh(new THREE.Mesh(geo, m)); o.position.set(...p); o.scale.set(...s); g.add(o); list.push(o); return o; };
  add([c.x - 0.6, c.y - 3.2, c.z - 1.2], [3.2, 2.0, 2.4]); add([c.x + 3.6, c.y - 4.3, c.z - 2.2], [2.4, 2.2, 2.0]); add([c.x - 3.8, c.y - 3.4, c.z + 0.8], [2.4, 2.2, 2.0]);
  add([c.x + 0.9, c.y - 1.75, c.z - 0.9], [0.75, 0.6, 0.65]);                                       // Pipi's rock (top of the shelf)
  add([c.x - 1.3, c.y - 1.5, c.z - 1.6], [0.25, 0.4, 0.25], moss); add([c.x + 2.0, c.y - 1.4, c.z - 1.0], [0.2, 0.5, 0.2], moss);
  for (let i = 0; i < 6; i++) add([c.x + (r() - 0.5) * 12, c.y - 4.5 - r() * 2, c.z - 4 - r() * 8], [1.5 + r() * 2, 1.5 + r(), 1.5 + r() * 2]);
  return { g, list, target: list[3] };
}
