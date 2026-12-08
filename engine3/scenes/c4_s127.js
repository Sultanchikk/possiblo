// c4 s127 — WS, high, 35 mm, slow drift. His footprints in the black sand, the only ones ever. M17.
import * as K from '/core/kit.js'; import { bottom, prints } from '/scenes/lib/c4/bottom5.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const walkPose = ph => Object.assign({}, UP.stand, { hipL: [-0.4 * Math.sin(ph), 0, -0.08], hipR: [0.4 * Math.sin(ph), 0, 0.08], knL: [0.1 + 0.5 * Math.max(0, Math.cos(ph)), 0, 0], knR: [0.1 + 0.5 * Math.max(0, -Math.cos(ph)), 0, 0], shL: [0.3 * Math.sin(ph), 0, -0.12], shR: [-0.3 * Math.sin(ph), 0, 0.12] });
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const B = bottom(E, { rim: [-4, 1.5, -12] }); const k = B.k;
  const pts = []; for (let i = 0; i < 26; i++) { const z = 6 - i * 0.42; pts.push([0.15 * Math.sin(i * 0.25) + (i % 2 ? 0.13 : -0.13), z, 0.1 * Math.cos(i * 0.25)]); } prints(E, pts);
  return { frames: 105, update(f) { const t = 55 + f / 30, u = f / 104; B.update(t); const z = 6 - 26 * 0.42 - 0.3 - u * 1.3;
    k.set(walkPose(t * 4.5)); k.root.position.set(0, 0, z); k.root.rotation.set(0, Math.PI, 0); k.ground(0);
    camera.fov = FOV(35); camera.position.set(3.2 + u * 0.8, 5.2, z + 8.5 - u * 0.5); camera.lookAt(0, 0, z + 3.2); camera.updateMatrixWorld(); } }; }
