// c7 s62: close on his face, calm, low. He pulls. Very slow push-in. Full theme.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/c7/sea.js'; import { deepWorld, reef, hauler, REEF } from '/scenes/lib/c7/shipF.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles, addBeams } = E, N = 60; deepWorld(E); const R = reef(E); const k = kirito(scene); const H = hauler(E, k); const r = K.rnd(55);
  addBeams([{ from: [REEF.x + 6, 0, REEF.z - 3], to: [REEF.x + 1, -40, REEF.z], r0: 2, r1: 7 }, { from: [REEF.x - 8, 0, REEF.z + 6], to: [REEF.x - 4, -40, REEF.z + 2], r0: 1.5, r1: 5 }], { col: '#7fd0c8', intensity: 0.25 });
  const NS = 700, SI = addParticles(NS, { col: '#8fbfb4', soft: 0.5 }), sq = []; for (let i = 0; i < NS; i++) sq.push([(r() - 0.5) * 24, r() * 12, (r() - 0.5) * 24, 0.01 + r() * 0.04, r() * 6]);
  return { frames: N, update(f) {
    const t = f / FPS; H.pose(0.9, 6.0); k.face({ brow: 0.4, open: 0.9, lookY: 0.15 }); k.vein(1); k.root.updateMatrixWorld(true);
    for (let i = 0; i < NS; i++) { const q = sq[i]; SI.pos.set([REEF.x + q[0] + Math.sin(t * 0.3 + q[4]) * 0.2, REEF.y + q[1], REEF.z + q[2]], i * 3); SI.size[i] = q[3]; SI.alpha[i] = 0.5; } SI.commit();
    const hm = k.J.head.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry'), fc = hm.getWorldPosition(new THREE.Vector3()), hq = k.J.head.getWorldQuaternion(new THREE.Quaternion()), HF = new THREE.Vector3(0, 0, 1).applyQuaternion(hq);
    const u = K.ease(f / (N - 1)); camera.fov = 30; camera.position.copy(fc).addScaledVector(HF, 1.3 - 0.2 * u).add(new THREE.Vector3(0, -0.35, 0.2)); camera.lookAt(fc.x, fc.y - 0.02, fc.z);
    camera.updateProjectionMatrix(); E.G.uTime.value = t;
  } };
}
