// c5 s16 (1.6 s): MWS, low, 35 mm, static. Kai crawls out of the pool onto the wet sand and kneels, water running off him.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const C = C5.cave(E); const r = K.rnd(16);
  C5.people(scene); const kai = C5.tribesman(scene, 'kai'); kai.root.rotation.y = Math.PI;
  const D = 160, DR = addParticles(D, { col: '#a8d4e0', stretch: 3, soft: 0.5 }), dq = []; for (let i = 0; i < D; i++) dq.push([r(), r(), r(), r()]);
  const CRAWL = { spine: [1.1, 0, 0], chest: [0.25, 0, 0], neck: [-0.7, 0, 0], head: [-0.4, 0, 0], shL: [-1.35, 0, 0.15], shR: [-1.35, 0, -0.15], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0], hipL: [-1.3, 0, 0.1], hipR: [-1.3, 0, -0.1], knL: [1.9, 0, 0], knR: [1.9, 0, 0] };
  camera.fov = 38; camera.position.set(-0.2, 0.42, 0.2); camera.lookAt(1.6, 0.55, 3.1); camera.updateMatrixWorld();
  return { frames: 48, update(f) {
    const t = f / FPS; G.uTime.value = t; C.update(t);
    const k = K.ease(Math.min(1, Math.max(0, (t - 0.5) / 0.8))), w = Math.sin(t * 7) * (1 - k);
    const pose = {}; for (const n in CRAWL) pose[n] = CRAWL[n].map((v, j) => v + ((C5.KNEEL[n] || [0, 0, 0])[j] - v) * k);
    pose.shL = [pose.shL[0] + 0.3 * w, pose.shL[1], pose.shL[2]]; pose.shR = [pose.shR[0] - 0.3 * w, pose.shR[1], pose.shR[2]];
    kai.set(pose); kai.root.position.set(C5.KAI[0], 0, C5.KAI[2] + 0.9 * (1 - K.ease(Math.min(1, t / 0.9)))); kai.ground(0);
    kai.face({ open: 0.4 + 0.2 * Math.sin(t * 5) });
    kai.root.updateMatrixWorld(true); const h = new THREE.Vector3(); kai.J.chest.getWorldPosition(h);
    for (let i = 0; i < D; i++) { const q = dq[i], a = (t * 1.6 + q[0]) % 1; DR.pos[i * 3] = h.x + (q[1] - 0.5) * 0.5; DR.pos[i * 3 + 1] = h.y + 0.2 - a * (h.y + 0.2); DR.pos[i * 3 + 2] = h.z + (q[2] - 0.5) * 0.4;
      DR.size[i] = 0.008 + q[3] * 0.008; DR.alpha[i] = 0.6 * (1 - a) * (1 - 0.6 * k); DR.vel[i * 3] = 0; DR.vel[i * 3 + 1] = -1; DR.vel[i * 3 + 2] = 0; }
    DR.commit();
  } };
}
