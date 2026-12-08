// c8 s19 (30.4-32.4 s, 60 f): medium on the CEO, high angle, 50 mm. A police officer's hand closes a cuff on his wrist (click at f 20).
// Chalk in post: "300 YEARS" crossed out -> "A FEW MONTHS". N6: "…without their blood, he has a few months."
import * as K from '/core/kit.js'; import { bridge } from '/scenes/lib/c8/bridge.js'; import { ceo8 as makeCeo } from '/scenes/lib/c8/ceo8.js';   // real CEO (lib/ceo.js) via neck-anchored adapter
import { cop, cuff } from '/scenes/lib/c8/cop.js'; import { track } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.setLid(1.85);
  const c = makeCeo(scene); c.root.position.set(0.3, 1.47, 1.9); c.root.rotation.y = Math.PI;
  const o = cop(scene); o.root.position.set(-0.35, 1.5, 1.75); o.root.rotation.y = Math.PI * 0.62;
  const wr = new THREE.Group(); c.J.wrR.add(wr); wr.position.set(0, 0.03, 0.0); const cf = cuff(wr); cf.g.rotation.set(Math.PI / 2, 0, 0);
  G.uFogStart.value = 1.5; G.uFogEnd.value = 7; G.uFogMax.value = 0.55; camera.fov = 34;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 130 + t; B.update(t);
    c.arm.sh.rotation.set(-0.3, 0, 0.12); c.arm.el.rotation.set(-1.15, 0, 0); c.head.rotation.set(0.3, -0.15, 0); c.torso.rotation.set(0.08, 0, 0);
    c.face({ open: 0, brow: -0.2, look: [0.3, -0.6], tense: 0.6, blink: f == 24 || f == 25 ? 1 : 0 });
    o.arm.sh.rotation.set(-1.0, 0, 0.1); o.arm.el.rotation.set(-0.5, 0, 0); o.face({ open: 0, brow: -0.1, look: [0, -0.5] });
    const cl = f < 14 ? 1 : f < 20 ? 1 - K.ease((f - 14) / 6) : 0; cf.set(cl);
    const hp = new THREE.Vector3(); c.head.getWorldPosition(hp); const sh = f >= 20 && f < 22 ? 0.01 : 0;
    camera.position.set(hp.x + 0.25, hp.y + 0.7 + sh, hp.z - 1.2); camera.lookAt(hp.x + 0.12, hp.y - 0.42, hp.z); camera.updateMatrixWorld(); track('head', f, hp.clone().add(new THREE.Vector3(0, 0.25, 0)), camera);
  } };
}
