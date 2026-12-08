// c4 s25 — WS, side, 35 mm, static. On a rock, a tribe kid claps underwater. No sound. One bubble rises.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { tribe4 as tribesman } from '/scenes/lib/c4/cast4.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E; const W = riseWorld(E, { level: 0, keys: [[0, 'stand']], clear: [[1.6, -1.2, 0.9]] });
  const kd = tribesman(scene, 'pipi', { h: 0.7 }); const rock = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 2), K.toon('#55636a', '#1b2529', { mid: '#36444b' }))); rock.scale.set(1.2, 0.7, 1); rock.position.set(1.6, 0.15, -1.2); scene.add(rock);
  const B = addParticles(1, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }); const hp = new THREE.Vector3();
  return { frames: 42, update(f) { const t = 7 + f / 30; W.update(0, t); W.k.root.rotation.z = 0.02 * Math.sin(t * 4.3);
    const c = Math.abs(Math.sin(t * 9)); kd.set({ shL: [-0.7, 0, 0.6 * c - 0.15], shR: [-0.7, 0, 0.15 - 0.6 * c], elL: [-1.0, 0, 0], elR: [-1.0, 0, 0], neck: [0.1, 0, 0] });
    kd.root.position.set(1.6, 0, -1.2); kd.root.rotation.y = -0.45; kd.ground(0.45); kd.face({ open: 0.7, brow: -0.2 });
    kd.J.head.getWorldPosition(hp); const a = Math.max(0, (f - 10) / 30); B.pos[0] = hp.x; B.pos[1] = hp.y + 0.15 + a * 0.4; B.pos[2] = hp.z; B.size[0] = 0.02; B.alpha[0] = f > 10 ? 0.9 : 0; B.commit();
    camera.fov = 40; camera.position.set(-0.9, 0.6, 2.4); camera.lookAt(0.6, 0.75, -0.6); camera.updateMatrixWorld(); } };
}
