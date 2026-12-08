// PLACEHOLDER stub for lib/fleet.js (owner c6). Signatures exactly as in docs/ASSETS.md:
//   flagship(scene), speedboat(scene), cage(scene) -> {root, ...};  exosuit(scene) -> {root, J, set}
// Guards are person(scene, 'guard') from lib/human.js (not here).
// Made by c7. exosuit/speedboat wrap a snapshot of c6's work in progress (lib/c7/ext/fleet_c6.js); cage and flagship are rough stand-ins.
// Swap: import from '/scenes/lib/fleet.js' once the row in docs/ASSETS.md says ready.
import * as K from '/core/kit.js'; import * as F6 from '/scenes/lib/c7/ext/fleet_c6.js'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { THREE } = K;
let M = null; const mats = () => M || (M = F6.mats());

export function exosuit(scene) { const s = F6.exosuit(scene, mats()); return { root: s.root, J: s.J, set: s.set }; }
export function speedboat(scene) { return F6.speedboat(scene, mats()); }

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

// flagship: rough stand-in, about 110 m, bow +z, deck at y = 9 above the waterline. {root, bridge, props:[groups], deckY}
export function flagship(scene) {
  const m = mats(), root = new THREE.Group(); scene.add(root);
  const hullM = K.toon('#3b4350', '#141820', { mid: '#262c36' }), redM = K.toon('#8a2f25', '#3a120e'), whiteM = K.toon('#d9d6cf', '#7a7872', { mid: '#aaa79f' });
  const hs = new THREE.Shape(); hs.moveTo(-9, -55); hs.lineTo(9, -55); hs.lineTo(9, 30); hs.quadraticCurveTo(8, 48, 0, 58); hs.quadraticCurveTo(-8, 48, -9, 30); hs.lineTo(-9, -55);
  const hull = new THREE.ExtrudeGeometry(hs, { depth: 13, bevelEnabled: false }); hull.rotateX(-Math.PI / 2); hull.rotateY(Math.PI); hull.translate(0, -4, 0);
  root.add(K.tagMesh(new THREE.Mesh(hull, hullM)));
  const band = new THREE.ExtrudeGeometry(hs, { depth: 3.6, bevelEnabled: false }); band.rotateX(-Math.PI / 2); band.rotateY(Math.PI); band.translate(0, -4.2, 0); band.scale(1.01, 1, 1.002); root.add(K.tagMesh(new THREE.Mesh(band, redM)));
  const bridge = new THREE.Group(); bridge.position.set(0, 9, -30); root.add(bridge);
  bridge.add(K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(16, 9, 14), whiteM))); const br2 = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(18, 3.5, 8), whiteM)); br2.position.set(0, 6.2, 2); bridge.add(br2);
  const win = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(16.5, 1.4, 0.2), m.glass)); win.position.set(0, 6.6, 6.05); bridge.add(win);
  const props = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * 4, -3, -55.5); root.add(p); for (let i = 0; i < 4; i++) { const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.2, 0.15), m.chrome)); b.rotation.z = i * Math.PI / 2; b.position.y = 0; p.add(b); } props.push(p); }
  return { root, bridge, props, deckY: 9 };
}
