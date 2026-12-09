// c7 s80: extreme close. Kirito's fingers rest on Toa's photo, then slide off slowly, fingertips last. Ship creaking, nothing else.
import * as K from '/core/kit.js'; import { lab, PHOTOY, PHOTOZ, WALLX } from '/scenes/lib/c7/lab.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { ZERO } from '/scenes/lib/c7/under.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 90; const L = lab(E), k = kirito(scene), say = ((E, mo = 0) => k.face(Object.assign({}, E, { mouth: mo }))); E.GLOW.thresh = 0.97;
  const pz = PHOTOZ[0], KP = new THREE.Vector3(WALLX + 0.62, 0, pz - 0.32);
  return { frames: N, update(f) {
    const t = f / 30 + 9, s = K.ease((f - 25) / 55); E.G.uTime.value = t; L.update(t); L.lift(0, 0.3 + 0.3 * Math.sin(t * 2.3));
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0.05, 0, 0.12], elL: [-0.15, 0, 0], neck: [0.15, 0, 0], head: [0.2, 0, 0] })); k.root.position.copy(KP); k.root.rotation.y = -Math.PI / 2 + 0.35; k.ground(0);
    say({ brow: 0.02, open: 0.7, lookX: 0, lookY: -0.2 }, 0); k.curl('R', 0.12 + 0.25 * s); k.curl('L', 0.4);
    const tgt = new THREE.Vector3(WALLX + 0.05 + 0.05 * s * s, PHOTOY + 0.02 - 0.2 * s, pz - 0.02 - 0.03 * s); k.root.updateMatrixWorld(true);
    ccd([k.J.shR, k.J.elR, k.J.wrR], k.J.idx2R || k.J.wrR, tgt, 14, 1);
    camera.fov = 30; camera.position.set(WALLX + 0.34, PHOTOY + 0.04, pz + 0.3); camera.lookAt(WALLX, PHOTOY - 0.03, pz - 0.03); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
