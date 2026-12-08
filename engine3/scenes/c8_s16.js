// c8 s16 (24.8-26.6 s, 54 f): close on a newsroom monitor, 50 mm: HLX; the red line falls off a cliff. Slow push-in. N5 starts.
import * as K from '/core/kit.js'; import { newsroom } from '/scenes/lib/c8/news.js'; import { screenMat } from '/scenes/lib/human.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const N = newsroom(E);
  const m = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), screenMat(N.stk.tex, 1))); m.position.set(0.2, 1.05, 0.9); scene.add(m);
  const bez = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.54, 0.03), K.toon('#2a2d36', '#121318'))); bez.position.set(0.2, 1.05, 0.884); scene.add(bez);
  camera.fov = 34;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 70 + t; N.update(t, 11); N.stk.update(t, K.ease((f - 6) / 34) * 0.97 + 0.02);
    const u = K.ease(f / 53); camera.position.set(0.32, 1.12, K.lerp(1.95, 1.75, u)); camera.lookAt(0.2, 1.04, 0.9); camera.updateMatrixWorld();
  } };
}
