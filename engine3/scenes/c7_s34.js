// c7 s34: wide, from below him, looking up. He hangs in the blue; the boats' hulls and searchlights cut the surface above. Slow drift. N7 at f4.
import * as K from '/core/kit.js'; import { under, floatPose, FPS } from '/scenes/lib/c7/under.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 80; const U = under(E, { depth: 4.5 }), k = U.k; camera.fov = 60;
  return { frames: N, update(f) {
    const t = f / FPS, u = K.ease(f / (N - 1)); floatPose(k, 2 + t * 0.5); k.face({ brow: 0.35, open: 0.9, lookY: 0.8 });
    if (f % 14 === 3) U.emit(U.C.clone().add(new THREE.Vector3(0, 0.75, 0.15)), 3, 0.012, 0.03);
    for (const [i, b] of U.boats.entries()) b.root.position.x += 0.004 * (i - 1);
    camera.position.set(U.C.x + 3.2 - 0.6 * u, U.C.y - 6.5 + 0.4 * u, U.C.z - 3.5); camera.lookAt(U.C.x + 0.5, U.C.y + 2.5, U.C.z + 4);
    U.update(t, camera);
  } };
}
