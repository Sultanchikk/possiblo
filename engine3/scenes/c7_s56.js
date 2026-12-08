// c7 s56: medium, low, from behind his shoulder. He leans into the chain, every muscle of the back working. Chalk (post): an anchor drawn on his
// back and "3 YEARS". Slow push-in. N14 at f6.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/c7/sea.js'; import { deepWorld, reef, hauler, REEF } from '/scenes/lib/c7/shipF.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles, addBeams } = E, N = 150; deepWorld(E); const R = reef(E); const k = kirito(scene); const H = hauler(E, k); const r = K.rnd(55);
  addBeams([{ from: [REEF.x + 6, 0, REEF.z - 3], to: [REEF.x + 1, -40, REEF.z], r0: 2, r1: 7 }, { from: [REEF.x - 8, 0, REEF.z + 6], to: [REEF.x - 4, -40, REEF.z + 2], r0: 1.5, r1: 5 }], { col: '#7fd0c8', intensity: 0.25 });
  const NS = 700, SI = addParticles(NS, { col: '#8fbfb4', soft: 0.5 }), sq = []; for (let i = 0; i < NS; i++) sq.push([(r() - 0.5) * 24, r() * 12, (r() - 0.5) * 24, 0.01 + r() * 0.04, r() * 6]);
  return { frames: N, update(f) {
    const t = f / FPS, lean = 0.6 + 0.25 * K.ease(f / 120); H.pose(lean, t); k.face({ brow: 0.45, open: 0.8 }); k.vein(0.9);
    for (let i = 0; i < NS; i++) { const q = sq[i]; SI.pos.set([REEF.x + q[0] + Math.sin(t * 0.3 + q[4]) * 0.2, REEF.y + q[1], REEF.z + q[2]], i * 3); SI.size[i] = q[3]; SI.alpha[i] = 0.5; } SI.commit();
    const u = K.ease(f / (N - 1)); k.root.updateMatrixWorld(true); const c = k.J.chest.getWorldPosition(new THREE.Vector3());
    camera.fov = 40; camera.position.set(c.x + 2.8 - 0.6 * u, REEF.y + 0.5, c.z - 1.6 + 0.3 * u); camera.lookAt(c.x - 0.3, c.y + 0.1, c.z);
    camera.updateProjectionMatrix(); E.G.uTime.value = t;
  } };
}
