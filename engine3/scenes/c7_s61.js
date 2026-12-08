// c7 s61: close on his feet. The rock under his heels gives: his feet sink in, cracks race out across the shelf, silt bursts up. Rock crunch.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/c7/sea.js'; import { deepWorld, reef, hauler, REEF } from '/scenes/lib/c7/shipF.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles, addBeams } = E, N = 45; deepWorld(E); const R = reef(E); const k = kirito(scene); const H = hauler(E, k); const r = K.rnd(55);
  addBeams([{ from: [REEF.x + 6, 0, REEF.z - 3], to: [REEF.x + 1, -40, REEF.z], r0: 2, r1: 7 }, { from: [REEF.x - 8, 0, REEF.z + 6], to: [REEF.x - 4, -40, REEF.z + 2], r0: 1.5, r1: 5 }], { col: '#7fd0c8', intensity: 0.25 });
  const NS = 700, SI = addParticles(NS, { col: '#8fbfb4', soft: 0.5 }), sq = []; for (let i = 0; i < NS; i++) sq.push([(r() - 0.5) * 24, r() * 12, (r() - 0.5) * 24, 0.01 + r() * 0.04, r() * 6]);
  return { frames: N, update(f) {
    const t = f / FPS, sink = K.ease((f - 6) / 14); H.pose(0.9, 5.0); k.root.position.y -= 0.12 * sink; k.root.updateMatrixWorld(true); R.grow(sink * 1.05);
    for (let i = 0; i < NS; i++) { const q = sq[i]; SI.pos.set([REEF.x + q[0] + Math.sin(t * 0.3 + q[4]) * 0.2, REEF.y + q[1], REEF.z + q[2]], i * 3); SI.size[i] = q[3]; SI.alpha[i] = 0.5; } SI.commit();
    const a = k.J.anL.getWorldPosition(new THREE.Vector3()), sh = f >= 6 && f < 16 ? (K.rnd(f)() - 0.5) * 0.05 : 0;
    camera.fov = 34; camera.position.set(a.x + 0.6 + sh, REEF.y + 0.35, a.z + 1.7); camera.lookAt(a.x - 0.2, REEF.y + 0.05, a.z);
    camera.updateProjectionMatrix(); E.G.uTime.value = t;
  } };
}
