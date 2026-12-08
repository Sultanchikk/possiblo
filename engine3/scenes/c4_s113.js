// c4 s113 — MS, low on Kirito, 35 mm, static. He looks at his fist. M11 "You just hit all of them at once."
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { HERO_YAW } from '/scenes/lib/c4/duel4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { shark: false }); const k = A.k; const H = new THREE.Vector3();
  return { frames: 63, update(f) { const t = 224 + f / 30, u = K.ease(Math.min(1, f / 18)); A.update(t);
    k.set(Object.assign({}, UP.stand, { shR: [-1.2 * u, 0, 0.1 + 0.5 * u], elR: [-1.9 * u, 0, 0], neck: [0.25 * u, 0, 0], head: [0.15 * u, -0.2 * u, 0] })); k.root.position.set(-0.25, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.45, 0); k.ground(0); k.curl('R', 0.95 - 0.15 * Math.max(0, (f - 40) / 22));
    k.face({ open: 1, lookX: -0.3, lookY: -0.4 });
    k.root.updateMatrixWorld(true); k.head.getWorldPosition(H); camera.fov = FOV(35); camera.position.set(H.x + 0.9, H.y - 0.75, H.z - 1.5); camera.lookAt(H.x + 0.1, H.y - 0.3, H.z); camera.updateMatrixWorld(); } };
}
