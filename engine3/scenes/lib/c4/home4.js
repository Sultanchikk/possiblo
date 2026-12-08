// Chunk 4 level 4 cave scenes (s101-s103, also used by s136-s142): the tribe cave by the mat lamp; adult Kirito sitting wrapped in
// sealskin; Pipi (4) with the carved bone shark. carvedShark() is a little bone-white shark (nose along +x), ~12 cm.
import * as K from '/core/kit.js'; import { cave, SPOTS } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const SEAT = new THREE.Vector3(SPOTS.mat[0] - 0.3, 0, SPOTS.mat[2] + 0.9);
export const SIT = { spine: [0.4, 0, 0], chest: [0.2, 0, 0], neck: [-0.2, 0, 0], head: [-0.1, 0, 0], shL: [-1.0, 0, -0.35], shR: [-1.0, 0, 0.35], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
  hipL: [-1.55, 0, -0.06], hipR: [-1.55, 0, 0.06], knL: [1.5, 0, 0], knR: [1.5, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0], toeL: [0, 0, 0], toeR: [0, 0, 0] };
export function carvedShark(s = 1) { const g = new THREE.Group(); const m = K.toon('#efe6cf', '#8a7d62', { mid: '#c9bc9c' });
  const b = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 12), m)); b.scale.set(1, 0.32, 0.3); g.add(b);
  const fin = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.035, 3), m)); fin.position.set(0.0, 0.025, 0); fin.rotation.z = -0.4; g.add(fin);
  const tl = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.04, 3), m)); tl.position.set(-0.07, 0.008, 0); tl.rotation.z = 0.9; g.add(tl);
  const tl2 = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.03, 3), m)); tl2.position.set(-0.066, -0.01, 0); tl2.rotation.z = 2.4; g.add(tl2);
  for (const z of [-1, 1]) { const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.0045, 8, 6), K.flat('#2a2016'))); e.position.set(0.04, 0.006, z * 0.015); g.add(e); }
  for (let i = 0; i < 3; i++) { const gl = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.012, 0.002), K.flat('#7a6a50'))); gl.position.set(0.018 - i * 0.007, -0.002, 0.018); g.add(gl); }
  g.scale.setScalar(s); return g; }
export function home(E, { pipi = true, cloak = true } = {}) {
  const { scene } = E; const C = cave(E); C.focus([SEAT.x, 1, SEAT.z]);
  const k = adultKirito(scene); const p = pipi ? tribe4(scene, 'pipi') : null; if (p) p.root.scale.setScalar(0.78);
  let wrap = null; if (cloak) { const sm = K.toon('#b3ab9b', '#3a342d', { mid: '#7b7366', side: THREE.DoubleSide });
    wrap = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.42, 0.78, 30, 4, true), sm)); wrap.scale.set(1, 1, 0.78); wrap.position.set(0, -0.2, 0.0); k.J.chest.add(wrap);
    const col = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 22), sm)); col.rotation.x = Math.PI / 2; col.scale.set(1, 0.8, 1); col.position.set(0, 0.2, -0.01); k.J.chest.add(col); }
  // seat stone under him; place() puts the hero on it (feet on the floor)
  const seat = K.tagMesh(new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 1), K.toon('#6d6257', '#2a241f', { mid: '#4d443b' }))); seat.scale.set(1.1, 0.8, 0.9); scene.add(seat); const HP = new THREE.Vector3();
  function place(yaw = 0.6) { k.root.position.copy(SEAT); k.root.rotation.set(0, yaw, 0); k.ground(0); k.root.updateMatrixWorld(true); k.J.hips.getWorldPosition(HP); seat.position.set(HP.x, HP.y - 0.3 - 0.06, HP.z); }
  return { C, k, p, wrap, seat, place, update(t, cam) { C.update(t, cam); } };
}
