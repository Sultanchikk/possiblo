// c8 s20 (32.4-34.6 s, 66 f): wide, high (camera under the ceiling), 28 mm. The CEO, still in his silver suit, led off the bridge by two
// officers, past the fallen door. Small in frame. Slow pull-out. N6 ends: "…He'll spend them in a cell."
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { ceo8 as makeCeo } from '/scenes/lib/c8/ceo8.js';   // real CEO (lib/ceo.js) via neck-anchored adapter
import { cop } from '/scenes/lib/c8/cop.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.dent.value = 0.19; B.hinges.forEach(h => h.visible = false); B.setLid(1.85);
  const c = makeCeo(scene); c.root.rotation.y = Math.PI; const o1 = cop(scene), o2 = cop(scene, { skin: '#8a5a44', skinS: '#5e3a30', skinM: '#734a3a' }); o1.root.rotation.y = o2.root.rotation.y = Math.PI;
  camera.fov = 66;
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 133 + t; B.update(t); const z = K.lerp(-0.2, -2.6, t / 2.2), ph = t * 6.5, bob = Math.abs(Math.sin(ph)) * 0.02;
    c.root.position.set(0.0, 1.47 + bob + (z < BR.doorZ + 2.2 ? 0.14 : 0), z); c.head.rotation.set(0.3, 0, 0); c.arm.sh.rotation.set(0.1, 0, -0.1); c.face({ brow: -0.2, look: [0, -0.6], tense: 0.5 });
    const sw = Math.sin(ph); c.J.hipL.rotation.set(-0.35 * sw, 0, 0); c.J.hipR.rotation.set(0.35 * sw, 0, 0); c.J.knL.rotation.set(0.5 * Math.max(0, sw), 0, 0); c.J.knR.rotation.set(0.5 * Math.max(0, -sw), 0, 0);
    o1.root.position.set(-0.45, 1.5 + bob, z + 0.3); o2.root.position.set(0.45, 1.5 + bob, z + 0.35); o1.walk(ph); o2.walk(ph + 0.4);
    for (const o of [o1, o2]) { o.arm.sh.rotation.set(-0.5, 0, o === o1 ? 0.3 : -0.3); o.arm.el.rotation.set(-0.4, 0, 0); o.face({ brow: 0, look: [0, 0] }); }
    const u = K.ease(f / 65); camera.position.set(1.8 + 0.4 * u, 2.95, 2.3 + 0.4 * u); camera.lookAt(-0.2, 0.6, -1.6); camera.updateMatrixWorld();
  } };
}
