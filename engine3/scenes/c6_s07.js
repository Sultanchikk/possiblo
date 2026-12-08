// c6 s07: side, wide, static camera. He crosses the frame bottom to top in ~6 frames; a jellyfish in the foreground spins in his wake.
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { riser } from '/scenes/lib/c6/ascent.js'; import { jelly } from '/scenes/lib/c6/props.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; A.setup(E); A.tone(E, 0.55); G.uSunL.value.set(0.3, 1, 0.5).normalize();
  const R = riser(E, { seed: 72, np: 300, streak: 0 }); const J = jelly(scene); const JP = new THREE.Vector3(0.9, 0, 2.2); J.root.position.copy(JP);
  const mo = A.motes(E, 600, 5, 17); camera.fov = 40; const p = new THREE.Vector3(); const PASS = 9;
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = 30 + t; const y = (f - PASS) * 1.55; p.set(-0.6, y - 1.0, 0.2); R.k.root.rotation.set(0, 0.8, 0); R.update(t, p, 46, 12);
    const w = K.ease((f - PASS) / 4) * Math.exp(-Math.max(0, f - PASS - 4) / 12);               // wake: jelly spins and is dragged up
    J.root.rotation.set(0.3 + w * 2.5 * Math.min(1, (f - PASS) / 20), w * 6 * Math.max(0, (f - PASS)) / 20, 0.2 + w * 1.5); J.root.position.set(JP.x - w * 0.3, JP.y + K.ease((f - PASS) / 18) * 0.9, JP.z);
    J.tents.forEach((g, i) => { g.rotation.set(Math.sin(t * 3 + i) * 0.2 + w * 1.2, 0, Math.cos(t * 2 + i) * 0.2); });
    camera.position.set(1.6, 0.1, 6.2); camera.lookAt(0, 0.2, 0); camera.updateMatrixWorld();
    mo.update(t, [0, 0, 2], [0, 0, 0], 1);
  } };
}
