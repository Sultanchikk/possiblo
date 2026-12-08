// c8 s13 (19.4-21.8 s, 72 f): close on the CEO, eye level, 85 mm, console lights out of focus. He closes his eyes (f 18-30).
// The laptop light turns warm-white on his face. Very slow push-in. N3: "Ten years late, the upload finishes."
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { ceo8 as makeCeo } from '/scenes/lib/c8/ceo8.js';   // real CEO (lib/ceo.js) via neck-anchored adapter
const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false); B.setLid(1.85);
  const c = makeCeo(scene); c.root.rotation.y = Math.PI; c.root.position.set(0.3, 1.47, 1.75); c.arm.sh.rotation.set(-0.2, 0, 0.1); c.arm.el.rotation.set(-0.6, 0, 0);
  G.uFogStart.value = 0.8; G.uFogEnd.value = 4; G.uFogMax.value = 0.75; G.uPL.value[3].set(0.25, 1.2, 1.2); G.uPLc.value[3].set(K.hex('#fff0d0')); G.uPLr.value[3] = 1.4;
  camera.fov = 22;
  return { frames: 72, update(f) {
    const t = f / 30; G.uTime.value = 119 + t; B.update(t); B.upload.update({ pct: 100, mode: 'done', t });
    const cl = K.ease((f - 18) / 12); c.head.rotation.set(0.12 * cl - 0.03, 0.05, 0.03 * cl);
    c.face({ open: 0, brow: 0.2 - 0.5 * cl, look: [0, -0.2 * cl], blink: cl > 0.5 ? 1 : cl, tense: 0.2 + 0.3 * cl });
    const hp = new THREE.Vector3(); c.head.getWorldPosition(hp); const u = K.ease(f / 71);
    camera.position.set(hp.x - 0.12, hp.y + 0.06, hp.z - K.lerp(1.05, 0.9, u)); camera.lookAt(hp.x, hp.y + 0.05, hp.z); camera.updateMatrixWorld();
  } };
}
