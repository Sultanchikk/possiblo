// c7 s57: medium on the chain. Anticipation: 8 frames everything hangs, then the chain snaps tight: impact frames (post, f8-9), silt jumps off the links. Shake.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/c7/sea.js'; import { deepWorld, reef, hauler, REEF } from '/scenes/lib/c7/shipF.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles, addBeams } = E, N = 30; deepWorld(E); const R = reef(E); const k = kirito(scene); const H = hauler(E, k); const r = K.rnd(55);
  addBeams([{ from: [REEF.x + 6, 0, REEF.z - 3], to: [REEF.x + 1, -40, REEF.z], r0: 2, r1: 7 }, { from: [REEF.x - 8, 0, REEF.z + 6], to: [REEF.x - 4, -40, REEF.z + 2], r0: 1.5, r1: 5 }], { col: '#7fd0c8', intensity: 0.25 });
  const NS = 700, SI = addParticles(NS, { col: '#8fbfb4', soft: 0.5 }), sq = []; for (let i = 0; i < NS; i++) sq.push([(r() - 0.5) * 24, r() * 12, (r() - 0.5) * 24, 0.01 + r() * 0.04, r() * 6]);
  return { frames: N, update(f) {
    const t = f / FPS, snap = f >= 8 ? 1 : 0; H.pose(0.85, 4.0); k.face({ brow: 0.45, open: 0.8 }); k.vein(1);
    for (let i = 0; i < NS; i++) { const q = sq[i]; SI.pos.set([REEF.x + q[0] + Math.sin(t * 0.3 + q[4]) * 0.2, REEF.y + q[1], REEF.z + q[2]], i * 3); SI.size[i] = q[3]; SI.alpha[i] = 0.5; } SI.commit();
    const C = H.C, mid = C.at(0.03), sh = f >= 8 && f < 22 ? (K.rnd(f)() - 0.5) * 0.25 * Math.exp(-(f - 8) * 0.15) : 0;
    camera.fov = 38; camera.position.set(mid.x - 0.5 + sh, mid.y + 0.2 + sh, mid.z + 3.6); camera.lookAt(mid.x + 1.2, mid.y + 0.9, mid.z);
    camera.updateProjectionMatrix(); E.G.uTime.value = t;
  } };
}
