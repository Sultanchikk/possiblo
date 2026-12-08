// c3 s06 (2.6 s): close on the guard, slightly high, long lens, static. He cannot look at the boy; eyes on the sea.
// G1 "Sorry, kid. Boss's orders." starts 0.2 s into the shot.
import * as K from '/core/kit.js'; import { guardSet } from '/scenes/lib/c3/guard.js'; import { DROP } from '/scenes/lib/c3/night.js'; import { LIPS } from '/scenes/lib/c3/lips.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const { W, g } = guardSet(E); const H = g.root.position;
  g.root.rotation.y = -Math.PI / 2; camera.fov = 12; camera.position.set(H.x - 2.75, H.y + 0.4, H.z - 0.45); const T = new THREE.Vector3(H.x + 0.0, H.y + 0.08, H.z + 0.06);
  const lip = LIPS.G1, off = 6;
  return { frames: 78, update(f) { const t = f / 30; G.uTime.value = t + 52;
    const i = f - off, o = i >= 0 && i < lip.length ? lip[i] : 0;
    g.face({ open: o * 0.75, brow: -0.25, tense: 0.35, look: [0.5, -0.3], blink: f > 44 && f < 48 ? 1 : 0 });
    g.head.rotation.set(0.1, 0.42 + Math.sin(t * 0.8) * 0.01, 0.02); g.root.position.y = DROP[1] + 1.52 + Math.sin(t * 2.1) * 0.004;
    camera.lookAt(T); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
