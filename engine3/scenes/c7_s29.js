// c7 s29: from above, slow-mo. 25 muzzle flashes light the rain orange. He lets himself tip backwards over the rail, arms loose,
// and falls down the side of the platform, tracers streaking past him. Tilt down with him. Gunfire.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { riflemen, AIM } from '/scenes/lib/c7/riflemen.js'; import { FPS } from '/scenes/lib/c7/deck.js';
import { line } from '/scenes/c7_s28.js'; import { ZERO } from '/scenes/lib/c7/under.js'; import { POSES } from '/scenes/lib/kirito.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E, { others: false }), { camera, G, RAIN, scene } = E, N = 60; B.K0.addScaledVector(B.fw, -0.45);
  const R = riflemen(E, line(B), B.DY); R.men.forEach(m => m.w.set(AIM));
  B.suit({ punch: 0.85, broken: 1 }); B.S.root.rotation.x = -1.25; B.S.root.position.addScaledVector(B.fw, -0.6);
  const k = B.k, piv = new THREE.Group(), tilt = new THREE.Group(); scene.add(piv); piv.add(tilt); tilt.add(k.root);
  const PV = new THREE.Vector3(-6.05, B.DY + 1.02, 32.55); piv.position.copy(PV); piv.rotation.y = Math.PI;
  const pose = Object.assign({}, ZERO, POSES.stand, { shL: [-0.35, 0, 0.55], shR: [-0.3, 0, -0.5], elL: [-0.35, 0, 0], elR: [-0.4, 0, 0], neck: [0.1, 0, 0], head: [-0.1, 0, 0] });
  k.set(pose); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0, 0); k.ground(B.DY); const ry = k.root.position.y;
  G.uNPL.value = 8; const FL = new THREE.Vector3(B.K0.x, B.DY + 1.6, B.K0.z - 8); G.uPL.value[7].copy(FL); G.uPLr.value[7] = 26;
  RAIN.speed = 0.45; RAIN.len = 0.12; const rain0 = RAIN.col.clone(), orange = K.hex('#ffb060'); camera.fov = 50;
  const chest = new THREE.Vector3();
  return { frames: N, update(f) {
    const t = f / FPS * 0.35 + 20.7;                                                   // 35 % slow-mo
    const a = K.ease(f / 26) * 1.35 + Math.max(0, f - 26) * 0.012, drop = Math.max(0, f - 14) ** 2 * 0.003;
    tilt.rotation.x = -a; piv.position.set(PV.x, PV.y - drop, PV.z + Math.min(0.8, Math.max(0, f - 10) * 0.025));
    k.set(Object.assign({}, pose, { shL: [-0.35 - 0.5 * K.ease(f / 40), 0, 0.55 + 0.5 * K.ease(f / 40)], shR: [-0.3 - 0.5 * K.ease(f / 40), 0, -0.5 - 0.5 * K.ease(f / 40)], hipL: [-0.4 * K.ease(f / 30), 0, 0], knL: [0.5 * K.ease(f / 30), 0, 0] }));
    k.root.position.set(0, ry, 0); k.root.updateMatrixWorld(true); k.J.chest.getWorldPosition(chest);
    k.face({ brow: 0.38, open: 0.85, lookY: 0.4 });
    const fl = R.flash(t, 1), fi = 0.55 + 0.45 * Math.abs(Math.sin(f * 2.7)) * (K.rnd(f)() > 0.3 ? 1 : 0.2);
    G.uPLc.value[7].copy(orange).multiplyScalar(2.2 * fi); RAIN.col.copy(rain0).lerp(orange, 0.55 * fi);
    R.tracers(t, chest.clone().add(new THREE.Vector3(0, 1.2, 6)), 1, 3.5);
    // camera: above the rail, looking down the platform's side; tilts down with him
    const cy = B.DY + 5.5 - drop * 0.3; camera.position.set(PV.x + 2.5, cy, PV.z + 4.5); camera.lookAt(chest.x - 0.4, chest.y - 0.8 - drop * 0.15, chest.z - 1.2);
    B.D.update(t, camera);
  } };
}
