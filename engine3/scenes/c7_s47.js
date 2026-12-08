// c7 s47: insert. His hand closes on a chain link; the steel bends under his fingers. Static. Metal creak.
import * as K from '/core/kit.js'; import { deck, FPS } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { ccd } from '/scenes/lib/c7/ik.js';
import { chain } from '/scenes/lib/c7/chain.js'; import { ZERO } from '/scenes/lib/c7/under.js'; import { CA, CB } from '/scenes/c7_s46.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 30; const D = deck(E, { nalu: false, net: false }); const C = chain(scene, CA, CB, { sag: 2.5 }); const k = kirito(scene);
  const s = 0.6, P = C.at(s), d = C.dir(s).negate(); let li = 0, best = 1e9; C.links.forEach((l, i) => { const dd = l.position.distanceTo(P); if (dd < best) { best = dd; li = i; } }); const L = C.links[li];
  k.set(Object.assign({}, ZERO, POSES.stand)); k.root.position.copy(P).add(new THREE.Vector3(0, -1.5, 0)); k.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d.x * 0.5, 1, d.z * 0.5).normalize()); k.root.rotateY(Math.PI);
  const t0 = L.children[0].scale.clone();
  return { frames: N, update(f) {
    const t = f / FPS, g = K.ease((f - 4) / 6), bend = K.ease((f - 10) / 10);
    k.root.updateMatrixWorld(true); ccd([k.J.shR, k.J.elR], k.J.wrR, L.position.clone().add(new THREE.Vector3(0.0, -0.12, 0.05)), 10); k.curl('R', 0.35 + 0.75 * g, 0.4 + 0.6 * g);
    L.children[0].scale.set(t0.x * (1 + 0.25 * bend), t0.y * (1 - 0.3 * bend), t0.z); L.children[1].scale.set(1, 1 - 0.4 * bend, 1); L.children[1].rotation.x = 0.5 * bend;
    const sh = f >= 10 && f < 22 ? (K.rnd(f)() - 0.5) * 0.004 : 0;
    camera.fov = 26; camera.position.copy(L.position).add(new THREE.Vector3(0.75 + sh, -0.18, 0.45)); camera.lookAt(L.position.x, L.position.y - 0.05, L.position.z); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
