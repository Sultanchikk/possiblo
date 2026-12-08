// c5 s07 (0.8 s, montage on the drum): MS, low, 28 mm. Kirito punches the water; a ring of bubbles bursts out of the fist.
// Shake on the hit. Chalk YEAR 5 is added in post. Kirito: TEMPORARY (adult lib/kirito.js, level brows) by the user's OK.
import * as K from '/core/kit.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
const FPS = 30;
export const GUARD = { spine: [0.05, 0.25, 0], chest: [0, 0.2, 0], head: [0, -0.35, 0], shL: [-0.85, 0.3, 0.05], elL: [-2.2, 0, 0], shR: [-0.55, -0.2, -0.05], elR: [-2.3, 0, 0],
  hipL: [-0.45, 0, -0.12], knL: [0.55, 0, 0], anL: [-0.1, 0, 0], hipR: [0.3, 0, 0.12], knR: [0.35, 0, 0] };
export const PUNCH = { spine: [0.08, -0.15, 0], chest: [0, -0.12, 0], head: [0, 0.4, 0], shL: [-0.7, 0, -0.45], elL: [-2.1, 0, 0], shR: [-1.55, 0, 0.12], elR: [-0.05, 0, 0],
  hipL: [-0.55, 0, -0.12], knL: [0.5, 0, 0], anL: [-0.05, 0, 0], hipR: [0.4, 0, 0.12], knR: [0.2, 0, 0] };
export const mix = (A, B, t) => { const o = {}; for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[k] || [0, 0, 0], b = B[k] || [0, 0, 0]; o[k] = a.map((v, i) => v + (b[i] - v) * t); } return o; };
export async function build(E) {
  const { scene, camera, G } = E; DS.look(E, { fog: 16 }); DS.seabed(scene, { rocks: 40 });
  const k = kirito(scene); k.curl('L', 1); k.curl('R', 1); k.face({ brow: 0, open: 1 });
  k.set(GUARD); k.ground(-2.5); const y0 = k.root.position.y; k.root.rotation.y = 0.5;
  const SP = DS.specks(E, { n: 900 }), RING = DS.bubbleRing(E, { n: 500 }); const BUB = DS.bubbleRing(E, { n: 120, seed: 7 });
  camera.fov = 46; const HIT = 9;
  return { frames: 24, update(f) {
    const t = f / FPS; G.uTime.value = t;
    const p = f < HIT ? K.ease((f - 3) / (HIT - 3)) : 1; k.set(mix(GUARD, PUNCH, Math.max(0, p))); k.root.position.y = y0; k.root.updateMatrixWorld(true);
    k.vein(f >= HIT ? 1 : 0.3);
    const fist = new THREE.Vector3(); k.J.wrR.getWorldPosition(fist); const el = new THREE.Vector3(); k.J.elR.getWorldPosition(el); const ax = fist.clone().sub(el).normalize();
    RING.update((f - HIT) / FPS, fist.clone().addScaledVector(ax, 0.15).toArray(), ax.toArray()); BUB.update((f - HIT) / FPS * 0.6, fist.toArray(), [0, 1, 0]);
    const sh = f >= HIT && f < HIT + 5 ? (HIT + 5 - f) * 0.012 : 0;
    camera.position.set(2.75 + Math.sin(f * 7) * sh, -2.05 + Math.cos(f * 9) * sh, 0.1 + 0.08 * t); camera.lookAt(0.35, -1.25, 0.55); camera.updateMatrixWorld();
    SP.update(t, camera.position);
  } };
}
