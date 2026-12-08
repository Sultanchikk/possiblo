// c3 s08 (2.4 s): close on the guard, reverse, long lens, static, from low at the boy under his arm. He finally looks down
// at him, then away to the sea. G2 "I know. That's why you're here." starts 0.2 s in.
import * as K from '/core/kit.js'; import { guardSet } from '/scenes/lib/c3/guard.js'; import { DROP } from '/scenes/lib/c3/night.js'; import { LIPS } from '/scenes/lib/c3/lips.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const { W, g } = guardSet(E); const H = g.root.position; g.root.rotation.y = -Math.PI / 2;
  camera.fov = 14; camera.position.set(H.x - 2.2, H.y - 0.6, H.z - 1.05); const T = new THREE.Vector3(H.x, H.y + 0.17, H.z - 0.02);
  const lip = LIPS.G2, off = 6;
  return { frames: 72, update(f) { const t = f / 30; G.uTime.value = t + 55;
    const i = f - off, o = i >= 0 && i < lip.length ? lip[i] : 0, away = K.ease(Math.max(0, Math.min(1, (f - 50) / 12)));
    g.face({ open: o * 0.75, brow: -0.1 - 0.3 * away, tense: 0.25, look: [-0.45 + 1.0 * away, -0.55 + 0.35 * away], blink: f > 47 && f < 51 ? 1 : 0 });
    g.head.rotation.set(0.32 - 0.25 * away, -0.45 + 0.85 * away, 0.0); g.root.position.y = DROP[1] + 1.52 + Math.sin(t * 2.1) * 0.004;
    camera.lookAt(T); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
