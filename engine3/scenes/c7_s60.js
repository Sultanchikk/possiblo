// c7 s60: underwater, looking up at the stern. Both propellers scream at full ahead and churn the water white, but the hull above is not moving forward.
// Bubbles. Propellers screaming, muffled.
import * as K from '/core/kit.js'; import { sea, FPS, SHIP } from '/scenes/lib/c7/sea.js'; import { STERN } from '/scenes/lib/c7/shipF.js'; const { THREE } = K;
export async function build(E) {
  const { camera, addParticles, addBeams } = E, N = 40; const S = sea(E, { amp: 0.6 }); S.W.water(); S.ship.root.position.x = SHIP[0] + 5.4; E.GLOW.amount = 0.3;
  S.ship.props.forEach(p => p.scale.setScalar(2.0)); const r = K.rnd(60), NB = 1600, BB = addParticles(NB, { col: '#dff2f6', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([r(), r() * 6.28, r(), r()]);
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); S.ship.props.forEach((p, i) => p.rotation.z = (i ? 1 : -1) * t * 18);
    for (let i = 0; i < NB; i++) { const [a, ang, c, ph] = bq[i], age = (t * 1.6 + a) % 1, p = S.ship.props[i % 2].getWorldPosition(new THREE.Vector3()), rr = 0.5 + age * 3 + c;
      BB.pos.set([p.x - age * 14, p.y + Math.sin(ang) * rr * 0.6 + age * 1.5, p.z + Math.cos(ang) * rr], i * 3); BB.size[i] = 0.05 + c * 0.12; BB.alpha[i] = 0.8 * (1 - age); } BB.commit();
    const sx = STERN.x + 5.4; camera.fov = 58; camera.position.set(sx - 14, -14, STERN.z + 9); camera.lookAt(sx + 4, -3, STERN.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
