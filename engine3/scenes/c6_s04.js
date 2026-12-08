// c6 s04: close side profile, camera at chest height, slightly low, long lens, static. 10 frames of total stillness
// (silt hangs), then his eyes lift toward the surface. Sound: one heartbeat.
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { BEND } from '/scenes/c6_s01.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; A.setup(E); const M = A.mats(); const L = A.ledge(scene, M); K.flush(scene); L.crack([0.1, 0.7], [0.45, 1], 1.6, 1);
  const k = kirito(scene); k.root.position.set(0, 0, 0.9); k.set(BEND); k.ground(0); k.curl('L', 0.9); k.curl('R', 0.9); k.vein(0.5);
  const mo = A.motes(E, 500, 2.0, 14); const hp = new THREE.Vector3(); k.J.head.getWorldPosition(hp);
  camera.fov = 26;
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = 5; const u = K.ease((f - 12) / 16);
    k.face({ brow: 0.08, open: 0.85, lookY: K.lerp(-0.2, 1, u), lookX: 0.3 }); k.J.head.rotation.x = BEND.head[0] - 0.35 * u; k.J.neck.rotation.x = BEND.neck[0] - 0.15 * u;
    camera.position.set(hp.x + 2.4, hp.y - 0.35, hp.z + 0.35); camera.lookAt(hp.x, hp.y - 0.12, hp.z + 0.15); camera.updateMatrixWorld();
    mo.update(f < 10 ? 0 : (f - 10) / FPS * 0.3, [hp.x + 1, hp.y, hp.z], [0, 0, 0], 0.3);
  } };
}
