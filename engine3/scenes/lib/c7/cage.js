// c7: cage with a hinged door (c6's cage() in lib/fleet.js has no door; s48/s49 rip the doors off). Same look as c6's cage materials.
//   cage(scene) -> {root, door}; door hinge at local x = -1.1 on the +z face; root.userData.door
import * as K from '/core/kit.js'; import { mats as fleetMats } from '/scenes/lib/fleet.js'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { THREE } = K;
let M = null; const mats = () => M || (M = fleetMats());

// cage 2.2 x 2.1 x 2.2 m, floor centre at root, door on the +z face (root.userData.door: a separate group, hinge at x = -1.1)
let CG = null;
function cageGeo() {
  if (CG) return CG; const B = {}, put = (k, g, m4) => { g = g.toNonIndexed(); g.applyMatrix4(m4); for (const a of Object.keys(g.attributes)) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a); (B[k] = B[k] || []).push(g); };
  const bar = (k, a, b, r) => { const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), L = d.length();
    const m4 = new THREE.Matrix4().compose(A.clone().add(Bv).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)); put(k, new THREE.CylinderGeometry(r, r, L, 6), m4); };
  const box = (k, c, s) => put(k, new THREE.BoxGeometry(...s), new THREE.Matrix4().makeTranslation(...c));
  const w = 2.2, h = 2.1, d = 2.2, hw = w / 2, hd = d / 2;
  box('frame', [0, 0.06, 0], [w + 0.1, 0.12, d + 0.1]); box('frame', [0, h, 0], [w + 0.1, 0.1, d + 0.1]);
  for (const [x, z] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) bar('frame', [x, 0, z], [x, h, z], 0.06);
  const N = 14; for (let i = 1; i < N; i++) { const t = -hw + i * w / N; bar('bars', [t, 0.12, -hd], [t, h, -hd], 0.018); bar('bars', [-hw, 0.12, t], [-hw, h, t], 0.018); bar('bars', [hw, 0.12, t], [hw, h, t], 0.018); }
  for (const y of [0.9, 1.5]) { bar('frame', [-hw, y, -hd], [hw, y, -hd], 0.025); bar('frame', [-hw, y, -hd], [-hw, y, hd], 0.025); bar('frame', [hw, y, -hd], [hw, y, hd], 0.025); }
  box('lock', [-hw + 0.25, h + 0.12, 0], [0.12, 0.14, 0.4]); box('lock', [hw - 0.25, h + 0.12, 0], [0.12, 0.14, 0.4]);
  const D = {}; const putD = (k, g, m4) => { g = g.toNonIndexed(); g.applyMatrix4(m4); for (const a of Object.keys(g.attributes)) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a); (D[k] = D[k] || []).push(g); };
  // door: hinge at local x = 0 (placed at -hw), extends +x
  for (let i = 1; i < N; i++) { const x = i * w / N; const A = new THREE.Vector3(x, 0.14, 0), Bv = new THREE.Vector3(x, h - 0.06, 0);
    putD('bars', new THREE.CylinderGeometry(0.018, 0.018, Bv.y - A.y, 6), new THREE.Matrix4().makeTranslation(x, (A.y + Bv.y) / 2, 0)); }
  for (const y of [0.16, 0.9, 1.5, h - 0.08]) putD('frame', new THREE.BoxGeometry(w, 0.05, 0.05), new THREE.Matrix4().makeTranslation(w / 2, y, 0));
  putD('lock', new THREE.BoxGeometry(0.12, 0.16, 0.07), new THREE.Matrix4().makeTranslation(w - 0.35, 1.1, 0.05)); putD('tag', new THREE.BoxGeometry(0.42, 0.22, 0.02), new THREE.Matrix4().makeTranslation(0.6, 1.75, 0.03));
  const merge = o => Object.fromEntries(Object.entries(o).map(([k, gs]) => [k, mergeGeometries(gs)]));
  return (CG = { body: merge(B), door: merge(D), hw, hd });
}
export function cage(scene) {
  const G = cageGeo(), m = mats(), root = new THREE.Group(); scene.add(root);
  for (const [k, g] of Object.entries(G.body)) root.add(K.tagMesh(new THREE.Mesh(g, m[k])));
  const door = new THREE.Group(); door.position.set(-G.hw, 0, G.hd); root.add(door);
  for (const [k, g] of Object.entries(G.door)) door.add(K.tagMesh(new THREE.Mesh(g, m[k])));
  root.userData.door = door; return { root, door };
}
