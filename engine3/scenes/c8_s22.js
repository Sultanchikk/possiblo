// c8 s22 (37.6-39.4 s, 54 f): close insert, 85 mm, the sea far below out of focus: Nalu's stone knife in Kirito's hands, thumb on the blade,
// wet knuckles, a drip falls from a knuckle. Slow push-in. Water lapping.
import * as K from '/core/kit.js'; import { railSet } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = railSet(E); const k = S.k; S.kai.root.visible = false;
  const D = addParticles(3, { col: '#e6f0ff', col2: '#9fb6d8', stretch: 0.02 });
  camera.fov = 26;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 210 + t; S.M.update(t + 8); S.sitK(); k.face({ brow: 0.08, open: 0.8, lookY: -1 });
    k.J.th0R.rotation.z += 0.1 * Math.sin(t * 1.5);                                 // thumb strokes the blade
    const kp = new THREE.Vector3(); S.kn.getWorldPosition(kp); const u = K.ease(f / 53);
    camera.position.set(kp.x - 0.5, kp.y + 0.12 - 0.03 * u, kp.z - K.lerp(0.42, 0.34, u)); camera.lookAt(kp.x, kp.y - 0.02, kp.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
    const kk = new THREE.Vector3(); k.J.mid1R.getWorldPosition(kk); const a = ((t * 0.9) % 1); D.pos.set([kk.x, kk.y - 0.02 - a * a * 0.5, kk.z]); D.vel.set([0, -2 * a - 0.2, 0]); D.size[0] = 0.005; D.alpha[0] = a < 0.1 ? 0 : 0.8; D.commit();
  } };
}
