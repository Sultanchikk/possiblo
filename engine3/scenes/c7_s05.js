// c7 s05: close two-shot, low (deck level), long lens, slow push-in. Nalu on his back now; Kirito kneels at his head and holds it
// off the wet deck. Nalu's chest moves, barely. Sound: rain, one shallow breath.
import * as K from '/core/kit.js'; import { deck, kKneel, NZ, NALU, FPS } from '/scenes/lib/c7/deck.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera } = E;
  const D = deck(E, { nalu: 'back', net: false }); const DY = D.DY, n = D.nalu;
  n.root.updateMatrixWorld(true); const HP = new THREE.Vector3(); n.J.head.getWorldPosition(HP);
  const k = kirito(scene); const KX = HP.x - 0.62, KZ = HP.z + 0.05; k.root.position.set(KX, 0, KZ); k.root.rotation.y = Math.PI / 2 + 0.25;
  const N = 48; camera.fov = 36;
  return { frames: N, update(f) {
    const t = f / FPS, br = 0.5 + 0.5 * Math.sin(t * 2.2);
    const P = Object.assign({}, NALU.onBack, { neck: [-0.3, -0.3, 0], head: [-0.1, -0.6, 0], chest: [-0.02 * br, 0, 0] }); n.set(P);
    n.face({ open: 0.08 + 0.04 * br, blink: f > 30 && f < 34 ? 1 : 0.45, look: [-0.5, 0.2] });
    const KP = kKneel(1, 0.8); KP.shR = [-0.55, 0, 0.2]; KP.elR = [-0.35, 0, 0]; KP.spine = [0.45, 0, 0]; KP.head = [0.45, 0, 0];
    k.set(KP); k.curl('L', 0.5); k.curl('R', 0.3); k.root.position.set(KX, 0, KZ); k.ground(DY); k.root.updateMatrixWorld(true); { const w = new THREE.Vector3(); k.J.wrR.getWorldPosition(w); k.root.position.x += HP.x - w.x - 0.05; k.root.position.z += HP.z - w.z + 0.02; k.ground(DY); } k.face({ brow: 0.03, open: 0.8, lookY: -0.7, lookX: 0.2 }); k.vein(0.2);
    const pz = K.ease(f / (N - 1)) * 0.25;
    camera.position.set(HP.x + 2.3 - pz, DY + 0.26, HP.z - 0.7 + pz * 0.3); camera.lookAt(HP.x - 0.3, DY + 0.8, HP.z + 0.05);
    D.update(t, camera);
  } };
}
