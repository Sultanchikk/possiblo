// c6 s08: close tracking beside his face and shoulder, slightly low, long lens, tracks with him. Water peels off his skin in
// streams, eyes narrowed against the flow. Roar, heartbeat under it.
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { riser } from '/scenes/lib/c6/ascent.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; A.setup(E); A.tone(E, 0.8); G.uSunL.value.set(0.2, 1, 0.4).normalize();
  const R = riser(E, { seed: 73, nb: 1200, np: 1200 }); R.k.face({ brow: 0, open: 0.3, lookY: 1, lookX: -0.4 }); const r = K.rnd(81);
  const NS = 700, ST = addParticles(NS, { col: '#e2f3fb', stretch: 1 }), st = Array.from({ length: NS }, () => [r(), r() * 6.283, r(), 0.003 + r() * 0.006, Math.floor(r() * 3)]);
  camera.fov = 30; const p = new THREE.Vector3(), hp = new THREE.Vector3(), sp = new THREE.Vector3();
  return { frames: 36, update(f) {
    const t = f / FPS; G.uTime.value = 40 + t; const y = t * 46; p.set(0, y, 0); R.k.root.rotation.set(0, 0.6, 0); R.update(t, p, 46, 8);
    R.k.J.head.getWorldPosition(hp); R.k.J.shR.getWorldPosition(sp);
    // streams peeling off: from the head crown, shoulder and brow, flowing down and back
    for (let i = 0; i < NS; i++) { const q = st[i]; const src = q[4] === 0 ? hp : sp; const a = (t * 3 + q[0]) % 1, rad = q[4] === 0 ? 0.21 : 0.1;
      ST.pos[i * 3] = src.x + Math.cos(q[1]) * rad * (1 + a * 0.6); ST.pos[i * 3 + 1] = src.y + (q[4] === 0 ? 0.1 : 0.05) - a * 1.4; ST.pos[i * 3 + 2] = src.z + Math.sin(q[1]) * rad * (1 + a * 0.6);
      ST.size[i] = q[3]; ST.alpha[i] = 0.6 * (1 - a); ST.vel[i * 3] = 0; ST.vel[i * 3 + 1] = 1.2; ST.vel[i * 3 + 2] = 0; }
    ST.commit();
    const j = K.rnd(500 + f); camera.position.set(hp.x + 1.35 + (j() - 0.5) * 0.02, hp.y - 0.4 + (j() - 0.5) * 0.02, hp.z + 0.45); camera.lookAt(hp.x, hp.y - 0.02, hp.z); camera.updateMatrixWorld();
  } };
}
