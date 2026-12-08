// c6 s34 (replay E): insert on the bridge wing: the CEO's hand and his coffee mug. The impact shakes the bridge at f8; coffee jumps
// out of the mug and runs over his hand. The fire on the deck below is soft in the background (hook s27 crater).
import * as K from '/core/kit.js'; import * as HS from '/scenes/hook_s27.js'; import { replay, bridge } from '/scenes/lib/c6/replay.js'; const { THREE } = K;
export const HIT = 8;
export async function build(E) {
  const { camera, addParticles } = E; const R = await replay(E, HS); const B = bridge(E); const r = K.rnd(34);
  E.GLOW.amount = 0.25; const NC = 450, CP = addParticles(NC, { col: '#5a3420' }), cq = Array.from({ length: NC }, () => [r() * 6.283, Math.pow(r(), 0.5), 0.5 + r() * 1.2, r(), 0.0025 + r() * 0.005]);
  const mp = new THREE.Vector3(), hp = new THREE.Vector3(), cam0 = new THREE.Vector3();
  B.c.root.updateMatrixWorld(true); B.mug.getWorldPosition(cam0); cam0.add(new THREE.Vector3(-0.5, 0.06, 0.12));   // fixed: from his left, along the facade toward the crater fire (soft)
  // coffee film: a thin dark sheet that spreads over the back of his hand and runs toward the knuckles, plus two drips off the edge
  const film = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), B.M.coffee)); E.scene.add(film); film.visible = false;
  const drips = [0, 1].map(() => { const d = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), B.M.coffee)); E.scene.add(d); d.visible = false; return d; });
  return { frames: 36, update(f) {
    R.H.update(2 + f * 0.5);
    const s = f >= HIT ? Math.exp(-(f - HIT) / 5) : 0, j = K.rnd(700 + f);
    B.c.J.wrR.rotation.set(0.25 * s * Math.sin(f * 3.1), 0, 0.35 * s * Math.sin(f * 2.3)); B.c.root.updateMatrixWorld(true);
    B.mug.getWorldPosition(mp); B.c.J.wrR.getWorldPosition(hp); B.cof.visible = f < HIT + 3;
    const tb = (f - HIT) / 30, fs = K.ease((f - HIT - 3) / 12);
    // the film sits on the back of the hand (between the wrist and the mug), facing the camera, and grows; drips fall off its lower edge
    const hc = hp.clone().lerp(mp, 0.55), toCam = cam0.clone().sub(hc).normalize(); hc.addScaledVector(toCam, 0.035);
    film.visible = fs > 0; film.position.copy(hc).add(new THREE.Vector3(0, -0.012 * fs, 0)); film.lookAt(cam0); film.scale.set(0.01 + 0.028 * fs, 0.012 + 0.04 * fs, 0.002);
    drips.forEach((d, i) => { const u = (f - HIT - 10 - i * 6) / 10; d.visible = u > 0 && u < 1.4; d.position.copy(hc).add(new THREE.Vector3(-0.012 + i * 0.022, -0.05 - 0.14 * u * u, 0)); d.scale.set(1, 1 + u, 1); });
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
