// c4 s73 — CU, Kirito's fist, 85 mm, push-in. He looks at his fist (raised, turning it). CHALK line claw -> fist in post.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k; const C = new THREE.Vector3();
  const Fp = new THREE.Vector3(); const fist = () => { k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(Fp); return Fp; };
  return { frames: 69, update(f) { const t = 9 + f / 30; W.update(t); W.pose(Object.assign({}, UP.stand, { shR: [-1.45, 0.5, 0.45], elR: [-1.25, 0, 0], wrR: [0, 0.4 * Math.sin(t * 1.3), 0], neck: [0.35, 0.25, 0], head: [0.15, 0.15, 0] }), { yaw: Math.PI - 0.6 }); k.face({ open: 0.05, lookX: -0.3, lookY: -0.5 });
    const p = fist(); k.head.getWorldPosition(C); const m = p.clone().lerp(C, 0.4); const u = K.ease(f / 68);
    camera.fov = FOV(85); camera.position.set(m.x - 1.5 + 0.3 * u, m.y + 0.05, m.z - 1.2 + 0.25 * u); camera.lookAt(m); camera.updateMatrixWorld(); } };
}
