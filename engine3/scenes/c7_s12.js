// c7 s12: insert, same framing as s11, slight tilt down with the hand. The hand stays on his chest, then slides down out of frame.
// Sound: one long breath out, then nothing.
import * as K from '/core/kit.js'; import { sceneA, POINT_R } from '/scenes/lib/c7/sceneA.js'; import { ccd } from '/scenes/lib/c7/ik.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera } = E; A.kPose({ spine: [0.6, 0, 0], head: [0.5, 0, 0] }); const rain = lensRain(E, 30, 11); const N = 50, n = A.n;
  const _k = 0; const ry = A.k.root.rotation.y, fw = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), C = A.wp(A.k, 'chest').addScaledVector(fw, 0.17); C.y -= 0.02;
  // insert cheat: Kirito shifts in so his chest is within Nalu's reach (the two-shot geometry is not readable in this framing)
  A.nPose({ spine: [0.55, 0, 0], chest: [0.4, 0, 0] }); { const sh = A.wp(n, 'shR'), R = sh.clone().add(new THREE.Vector3(-0.25, 0.4, 0.05)), d = R.clone().sub(C); A.k.root.position.add(d); A.k.root.updateMatrixWorld(true); C.add(d); }
  camera.fov = 20; const side = new THREE.Vector3(-fw.z, 0, fw.x);
  return { frames: N, update(f) {
    const t = f / FPS, s = K.ease((f - 16) / 30);
    A.nPose(Object.assign({ spine: [0.55, 0, 0], chest: [0.4, 0, 0], neck: [0.1, -0.3, 0], head: [-0.1, -0.5, 0], shR: [-1.2, 0, -0.3], elR: [-0.4, 0, 0] }, POINT_R)); A.n.face({ open: 0.05, blink: 0.3, look: [-0.35, 0.45], smile: 0.3 * (1 - s) });
    const T = C.clone(); T.y -= 0.32 * s; T.addScaledVector(fw, 0.12 * s * s); ccd([n.J.shR, n.J.elR], n.J.idx2R, T, 10, 1 - 0.6 * Math.max(0, s - 0.5) * 2);
    A.say({ brow: 0.02, open: 0.8, lookY: -0.75 }, 0);
    camera.position.copy(C).addScaledVector(side, 0.95).addScaledVector(fw, 0.55); camera.position.y -= 0.12 + 0.05 * s; camera.lookAt(C.x, C.y - 0.04 - 0.1 * s, C.z);
    A.D.update(t, camera); rain(t, camera);
  } };
}
