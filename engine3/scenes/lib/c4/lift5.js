// Chunk 4 level 5, s128-s134: the trawler lift. Trawler at the origin (bow +x); Kirito on its +z side facing -z.
import * as K from '/core/kit.js'; import { bottom, trawler } from '/scenes/lib/c4/bottom5.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const KP = new THREE.Vector3(0.2, 0, 1.45);
export const GRIP = Object.assign({}, UP.squat, { spine: [0.6, 0, 0], chest: [0.2, 0, 0], neck: [-0.5, 0, 0], head: [-0.25, 0, 0], shL: [-1.1, 0, -0.35], shR: [-1.1, 0, 0.35], elL: [-0.25, 0, 0], elR: [-0.25, 0, 0] });
export const PRESS = Object.assign({}, UP.stand, { spine: [-0.05, 0, 0], neck: [0.15, 0, 0], head: [0.1, 0, 0], shL: [-2.95, 0, -0.35], shR: [-2.95, 0, 0.35], elL: [-0.35, 0, 0], elR: [-0.35, 0, 0],
  hipL: [-0.05, 0, -0.16], hipR: [-0.05, 0, 0.16] });
export const MID = blendPose(GRIP, Object.assign({}, UP.stand, { shL: [-1.6, 0, -0.35], shR: [-1.6, 0, 0.35], elL: [-1.9, 0, 0], elR: [-1.9, 0, 0] }), 0.7);
/** lift(E) : the world + trawler; pose(u) 0 grip -> 1 overhead ; boatY(u) */
export function liftWorld(E, o = {}) { const B = bottom(E, Object.assign({ rim: [-8, 2.5, -10] }, o)); const T = trawler(E); const k = B.k; const W = new THREE.Vector3(), W2 = new THREE.Vector3();
  T.root.rotation.set(0.12, 0.25, 0.0); T.root.position.set(0, -0.15, 0);
  const sand = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), B.M.sand)); sand.rotation.x = -Math.PI / 2; sand.scale.set(1.2, 0.6, 1); sand.position.set(0, 0.14, 0); E.scene.add(sand);   // half-buried mound
  return { B, T, k, sand, W,
    pose(u) { return u < 0.5 ? blendPose(GRIP, MID, K.ease(u * 2)) : blendPose(MID, PRESS, K.ease(u * 2 - 1)); },
    place(P, { yaw = Math.PI, boat = 'ground', lift = 0 } = {}) { k.set(P); k.root.position.copy(KP); k.root.rotation.set(0, yaw, 0); k.ground(0); k.root.updateMatrixWorld(true);
      if (boat === 'hands') { k.J.wrL.getWorldPosition(W); k.J.wrR.getWorldPosition(W2); W.add(W2).multiplyScalar(0.5); T.root.position.set(W.x - 0.2, W.y + 0.05 - 0.2, W.z - 0.15 * (1 - lift)); T.root.rotation.set(0.12 * (1 - lift), 0.25 * (1 - lift), 0); }
      else { T.root.position.set(0, -0.15, 0); T.root.rotation.set(0.12, 0.25, 0); } } };
}
/** glowing fish pouring out of the hold: n sparks; update(f, f0, src(Vector3)) */
export function sparks(E, n = 110, seed = 9) { const P = E.addParticles(n, { col: '#9fffe8', col2: '#3fd0ff', soft: 0.3, additive: true }); const r = K.rnd(seed), q = [];
  for (let i = 0; i < n; i++) q.push([r() * 6.28, 0.6 + r() * 1.8, r() * 12, (r() - 0.5) * 6, 0.03 + r() * 0.04, r() * 6]);
  return { update(f, f0, src) { for (let i = 0; i < n; i++) { const [a, sp, d0, xo, s, ph] = q[i]; const tt = (f - f0 - d0) / 30; const on = tt > 0;
      const x = src.x + xo * 0.45 + Math.cos(a) * sp * tt * 1.5, y = src.y - 0.4 - 1.6 * tt + 0.9 * tt * tt * 0.5 + 0.1 * Math.sin(tt * 6 + ph), z = src.z + Math.sin(a) * sp * tt * 1.5;
      P.pos[i * 3] = x; P.pos[i * 3 + 1] = Math.max(0.1, y); P.pos[i * 3 + 2] = z; P.size[i] = s; P.alpha[i] = on ? Math.min(1, tt * 4) * (0.6 + 0.4 * Math.sin(tt * 9 + ph)) : 0; } P.commit(); } };
}
