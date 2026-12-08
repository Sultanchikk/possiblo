// c6 s10: 50 m below the surface. Medium, from below him looking up (knee-height rule in water), wide lens, slow drift.
// He slows and hangs; wreckage drifts down past him: a broken stone knife, a torn net. Music drops out.
import * as K from '/core/kit.js'; import { underFleet } from '/scenes/lib/c6/under.js'; import { kirito } from '/scenes/lib/kirito.js'; import { RISE } from '/scenes/lib/c6/ascent.js'; import { knife, tornNet } from '/scenes/lib/c6/props.js'; import * as A from '/scenes/lib/c6/abyss.js'; const { THREE } = K;
const FPS = 30;
export const HANG = Object.assign({}, RISE, { shL: [0.2, 0, 0.5], shR: [0.2, 0, -0.5], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0], hipL: [-0.15, 0, -0.05], hipR: [0.1, 0, 0.05], knL: [0.4, 0, 0], knR: [0.2, 0, 0], head: [-0.35, 0, 0] });
export async function build(E) {
  const { scene, camera, G } = E; const U = underFleet(E); const D = U.W.R.D; const X = -6, Y = -14, Z = D / 2 + 40;
  const k = kirito(scene); k.vein(0.5); k.face({ brow: 0, open: 0.9, lookY: 1 }); const kn = knife(scene), nt = tornNet(scene);
  const mo = A.motes(E, 700, 5, 19); camera.fov = 48;
  return { frames: 75, update(f) {
    const t = f / FPS; G.uTime.value = 60 + t; const v = K.ease(f / 30);
    const P = {}; for (const n of new Set([...Object.keys(RISE), ...Object.keys(HANG)])) { const a = RISE[n] || [0, 0, 0], b = HANG[n] || [0, 0, 0]; P[n] = a.map((x, i) => K.lerp(x, b[i], v)); }
    k.set(P); k.curl('L', 1 - 0.6 * v); k.curl('R', 1 - 0.6 * v); k.root.position.set(X, Y - 3 * (1 - v) * (1 - v) + Math.sin(t * 1.5) * 0.05, Z); k.root.rotation.set(0, 0.6 + t * 0.05, 0);
    kn.root.position.set(X + 0.85, Y + 3.0 - t * 1.4, Z + 1.35); kn.root.rotation.set(t * 1.1, t * 0.6, 0.4 + t * 1.6); kn.root.scale.setScalar(2.4);   /* bigger and nearer the lens: reads as a knife */
    nt.root.position.set(X - 1.1, Y + 4.6 - t * 1.3, Z + 0.4); nt.root.rotation.set(1.2 + Math.sin(t) * 0.3, t * 0.3, 0.2); nt.root.scale.setScalar(3.6);
    const hp = new THREE.Vector3(); k.J.chest.getWorldPosition(hp);
    camera.position.set(X + 1.7 - 0.2 * t / 2.5, Y - 1.9, Z + 2.2); camera.lookAt(X, Y + 1.6, Z); camera.updateMatrixWorld(); U.W.sea.follow(camera);
    mo.update(t, [X, Y, Z], [0, 0, 0], 1);
  } };
}
