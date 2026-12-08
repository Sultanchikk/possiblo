// c7 s11: insert, long lens, static. Nalu's finger on Kirito's chest: two taps with one finger, like that night in the cave. Sound: two soft taps.
import * as K from '/core/kit.js'; import { sceneA, POINT_R } from '/scenes/lib/c7/sceneA.js'; import { ccd } from '/scenes/lib/c7/ik.js'; import { lensRain, FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export async function build(E) {
  const A = sceneA(E), { camera } = E; A.kPose({ spine: [0.6, 0, 0], head: [0.5, 0, 0] }); const rain = lensRain(E, 30, 9); const N = 50, n = A.n;
  const _k = 0; const ry = A.k.root.rotation.y, fw = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), C = A.wp(A.k, 'chest').addScaledVector(fw, 0.17); C.y -= 0.02;
  // insert cheat: Kirito shifts in so his chest is within Nalu's reach (the two-shot geometry is not readable in this framing)
  A.nPose({ spine: [0.55, 0, 0], chest: [0.4, 0, 0] }); { const sh = A.wp(n, 'shR'), R = sh.clone().add(new THREE.Vector3(-0.25, 0.4, 0.05)), d = R.clone().sub(C); A.k.root.position.add(d); A.k.root.updateMatrixWorld(true); C.add(d); }
  camera.fov = 20;
  return { frames: N, update(f) {
    const t = f / FPS; A.nPose(Object.assign({ spine: [0.55, 0, 0], chest: [0.4, 0, 0], neck: [0.1, -0.3, 0], head: [-0.1, -0.5, 0], shR: [-1.2, 0, -0.3], elR: [-0.4, 0, 0] }, POINT_R)); A.n.face({ open: 0.05, blink: 0.3, look: [-0.35, 0.45], smile: 0.3 });
    const tap = Math.max(0, Math.sin(Math.max(0, f - 10) / 10 * Math.PI)) * (f > 10 && f < 30 ? 1 : 0);
    const T = C.clone().addScaledVector(fw, 0.035 * tap); ccd([n.J.shR, n.J.elR], n.J.idx2R, T, 10);
    A.say({ brow: 0.02, open: 0.8, lookY: -0.7 }, 0);
    const side = new THREE.Vector3(-fw.z, 0, fw.x); camera.position.copy(C).addScaledVector(side, 0.95).addScaledVector(fw, 0.55); camera.position.y -= 0.12; camera.lookAt(C.x, C.y - 0.04, C.z);
    A.D.update(t, camera); rain(t, camera);
  } };
}
