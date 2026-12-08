// Chunk 4 hero helpers: Kirito per age, and the poses this chunk repeats (prone landing, push-up, stand).
// Owner: c4.
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;

// PLACEHOLDER until lib/kirito_kid.js lands (owner c2): the adult rig scaled down, level brows.
export function kidKirito(scene, { D = 0.33 } = {}) {
  const k = kirito(scene, { D }); k.face({ brow: 0.0 }); k.age = 'kid'; return k;
}
export function adultKirito(scene) { const k = kirito(scene); k.face({ brow: 0.0 }); k.age = 'adult'; return k; }

const box3 = new THREE.Box3(), tmp = new THREE.Box3();
/** lowest world y of the hero's skin right now */
export function lowY(k) {
  k.root.updateMatrixWorld(true); box3.makeEmpty();
  for (const m of k.meshes) { if (m.isSkinnedMesh) { m.computeBoundingBox(); tmp.copy(m.boundingBox).applyMatrix4(m.matrixWorld); } else tmp.setFromObject(m); box3.union(tmp); }
  return box3.min.y;
}

/** face-down pose on the ground. The body lies along the group's local +x after yaw.
 *  place(drop, press, t): drop = metres above the rest height; press 0..1 = cheek squashed + fingers dig in; t = seconds (strain tremor) */
export function prone(k, { yaw = 0, x = 0, z = 0, gy = 0, arm = {} } = {}) {
  const A = Object.assign({ ab: 0.95, fx: 0.0, el: 0.35, wr: 0.0, curl: 0.15, nk: 0.0, hx: 0.0, hy: -1.4, hz: 0.0 }, arm);
  const g = new THREE.Group(); k.root.parent.add(g); g.add(k.root);
  k.root.rotation.set(Math.PI / 2, 0, 0);              // front (+z) faces down, head (+y) goes to +z
  const pose = (tr = 0) => k.set({
    hips: [0, 0, 0], spine: [-0.05, 0, 0], chest: [-0.05, 0, 0], neck: [A.nk, 0, 0], head: [A.hx, A.hy, A.hz],     // cheek on the stone, face toward camera
    shL: [A.fx, 0, -A.ab - tr], shR: [A.fx, 0, A.ab + tr], elL: [0, 0, -A.el], elR: [0, 0, A.el], wrL: [A.wr, 0, 0], wrR: [A.wr, 0, 0],   // arms spread out flat
    hipL: [0, 0, -0.12], hipR: [0, 0, 0.12], knL: [0.05, 0, 0], knR: [0.0, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0], toeL: [0.2, 0, 0], toeR: [0.2, 0, 0] });
  pose(0); k.curl('L', A.curl); k.curl('R', A.curl);
  g.rotation.y = yaw; g.position.set(x, 0, z);
  const rest = gy - lowY(k) - 0.01;                    // computed once in the final pose: the skin just touches the sand
  return { g, rest,
    place(drop = 0, press = 0, t = 0) {
      const tr = press * 0.015 * Math.sin(t * 37);       // shaking strain
      pose(tr); k.curl('L', A.curl + press * 0.5); k.curl('R', A.curl + press * 0.5); k.vein(press * 0.8);
      g.position.y = rest + drop; g.updateMatrixWorld(true);
    } };
}
