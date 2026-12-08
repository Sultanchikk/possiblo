// c6 s34 (replay E): insert on the bridge wing: the CEO's hand and his coffee mug. The impact shakes the bridge at f8; coffee jumps
// out of the mug and runs over his hand. The fire on the deck below is soft in the background (hook s27 crater).
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s27.js'; import { replay, bridge } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export const HIT = 8;
export async function build(E) {
  const { camera, addParticles } = E; const R = await replay(E, HS); const B = bridge(E); const r = K.rnd(34);
  E.GLOW.amount = 0.25; const NC = 700, CP = addParticles(NC, { col: '#5a3420' }), cq = Array.from({ length: NC }, () => [r() * 6.283, Math.pow(r(), 0.5), 0.5 + r() * 1.2, r(), 0.0025 + r() * 0.005]);
  const mp = new THREE.Vector3(), hp = new THREE.Vector3(), cam0 = new THREE.Vector3();
  B.c.root.updateMatrixWorld(true); B.mug.getWorldPosition(cam0); cam0.add(new THREE.Vector3(-0.5, 0.06, 0.12));   // fixed: from his left, along the facade toward the crater fire (soft)
  return { frames: 36, update(f) {
    R.H.update(2 + f * 0.5);
    const s = f >= HIT ? Math.exp(-(f - HIT) / 5) : 0, j = K.rnd(700 + f);
    B.c.J.wrR.rotation.set(0.25 * s * Math.sin(f * 3.1), 0, 0.35 * s * Math.sin(f * 2.3)); B.c.root.updateMatrixWorld(true);
    B.mug.getWorldPosition(mp); B.c.J.wrR.getWorldPosition(hp); B.cof.visible = f < HIT + 3;
    const tb = (f - HIT) / 30;
    for (let i = 0; i < NC; i++) { const q = cq[i], tt = Math.max(0, tb - q[3] * 0.12); const live = f >= HIT && tt > 0;
      const out = q[1] * 0.04, up = q[2] * 0.9; // a crown of coffee out of the mug, falling onto the hand
      CP.pos[i * 3] = mp.x + Math.cos(q[0]) * (0.03 + out * tt * 8); CP.pos[i * 3 + 1] = mp.y + 0.04 + up * tt - 4.9 * tt * tt; CP.pos[i * 3 + 2] = mp.z + Math.sin(q[0]) * (0.03 + out * tt * 8);
      if (CP.pos[i * 3 + 1] < hp.y - 0.02) CP.pos[i * 3 + 1] = hp.y - 0.02 - (tt - 0.25) * 0.1;          // runs down over the knuckles
      CP.size[i] = live ? q[4] : 0; CP.alpha[i] = live ? 0.95 : 0; }
    CP.commit();
    camera.fov = 30; camera.updateProjectionMatrix();
    camera.position.copy(cam0).add(new THREE.Vector3((j() - 0.5) * 0.03 * s, (j() - 0.5) * 0.03 * s, 0)); camera.lookAt(mp.x, mp.y - 0.03, mp.z); camera.updateMatrixWorld(); R.follow(camera);
  } };
}
