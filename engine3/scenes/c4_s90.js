// c4 s90 — CU, inside the crack, 35 mm, static. MONTAGE: he clutches an empty fish net; a sandal floats away.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z, CRACK_X } from '/scenes/lib/c4/abyss4.js'; import { SQUEEZE } from '/scenes/c4_s88.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export function netMesh() { const g = new THREE.Group(); const rope = K.toon('#a89870', '#4a3f2a');
  const ring = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 6, 28), rope)); g.add(ring);
  const bag = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 20, 6, true), K.toon('#8c7d5c', '#3a3222', { side: THREE.DoubleSide, post: `{ vec2 q = vUv * vec2(28.0, 12.0); vec2 f = abs(fract(q) - 0.5); if (min(f.x, f.y) > 0.1) discard; }` })));
  bag.rotation.x = Math.PI / 2; bag.position.z = -0.16; g.add(bag); return g; }
export function sandal() { const g = new THREE.Group(); const m = K.toon('#7a5a3a', '#30200f', { mid: '#55402a' });
  g.add(K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.26), m))); const s = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 6, 14, Math.PI), m)); s.rotation.y = Math.PI / 2; s.position.z = 0.03; g.add(s); return g; }
export async function build(E) {
  const { camera, scene } = E; const A = abyss(E, { cliff: true, shark: false }); const k = A.k; const N = netMesh(); scene.add(N); const S = sandal(); scene.add(S); const W = new THREE.Vector3(), H = new THREE.Vector3();
  E.GLOW.thresh = 0.9; E.GLOW.amount = 0.4;
  return { frames: 42, update(f) { const t = 106 + f / 30; A.update(t);
    k.set(Object.assign({}, SQUEEZE, { elR: [-1.7, 0, 0], shR: [-0.5, 0, -0.9] })); k.root.position.set(CRACK_X, 0, CLIFF_Z - 0.45); k.root.rotation.set(0, Math.PI / 2, 0); k.ground(0); k.face({ open: 1, mouth: 0.25, lookX: 0.5 }); k.curl('R', 0.9);
    k.root.updateMatrixWorld(true); k.J.head.getWorldPosition(W); N.position.copy(W).add(new THREE.Vector3(0.1, -0.42, 0.42)); N.rotation.set(0.15 + 0.05 * Math.sin(t * 2), 0.0, 0);
    const a = f / 30; S.position.set(CRACK_X + 0.35 + a * 0.25, 0.35 + a * 0.35 + 0.03 * Math.sin(t * 3), CLIFF_Z + 0.25 + a * 0.5); S.rotation.set(0.4 + a * 1.2, a * 0.8, 0.3 * Math.sin(t * 2));
    k.head.getWorldPosition(H); camera.fov = FOV(35); camera.position.set(H.x + 0.3, H.y - 0.1, H.z + 1.3); camera.lookAt(H.x + 0.1, H.y - 0.29, H.z); camera.updateMatrixWorld(); } };
}
