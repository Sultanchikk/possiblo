// c8 prop: a coast-guard / police patrol boat (invented markings "MARINE POLICE"), white hull with a blue band, cabin, blue light bar.
import * as K from '/core/kit.js'; const { THREE } = K;
export function policeBoat(scene) {
  const root = new THREE.Group(); scene.add(root);
  const white = K.toon('#eef0f4', '#8a8ea8', { mid: '#c4c8d8' }), blue = K.toon('#2a4aa0', '#14224a'), dark = K.toon('#20242e', '#0c0e14'), glass = K.toon('#3a4a66', '#141c2a');
  const m = (geo, mat, p, r) => { const o = K.tagMesh(new THREE.Mesh(geo, mat)); o.position.set(...p); if (r) o.rotation.set(...r); root.add(o); return o; };
  const hull = new THREE.Shape([[-6, 1.6], [5, 1.6], [7.5, 2.2], [6, 0.3], [-6, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 4, bevelEnabled: false }); hg.translate(0, -0.6, -2); m(hg, white, [0, 0, 0]);
  m(new THREE.BoxGeometry(12.2, 0.35, 4.05), blue, [0.3, 0.5, 0]);
  m(new THREE.BoxGeometry(4.5, 2.0, 3.0), white, [-1.2, 2.0, 0]); m(new THREE.BoxGeometry(0.1, 0.8, 2.8), glass, [1.06, 2.4, 0], [0, 0, -0.3]);
  m(new THREE.BoxGeometry(1.6, 0.25, 0.5), dark, [-1.2, 3.15, 0]); const L = m(new THREE.BoxGeometry(0.6, 0.25, 0.4), K.flat('#4a8aff'), [-1.6, 3.35, 0]), Rr = m(new THREE.BoxGeometry(0.6, 0.25, 0.4), K.flat('#e8f0ff'), [-0.8, 3.35, 0]);
  m(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 6), dark, [-2.5, 4.2, 0]);
  return { root, lights: [L, Rr], blink(t) { const on = Math.floor(t * 4) % 2; L.material = on ? L.userData.on || (L.userData.on = K.flat('#4a8aff')) : (L.userData.off || (L.userData.off = K.flat('#1a2a5a'))); } };
}
