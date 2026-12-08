// c7 s52: close on the throttle. The captain's hand slams it all the way forward. Static, shake. N12b at f2, engine roar.
import * as K from '/core/kit.js'; import { sea, FPS } from '/scenes/lib/c7/sea.js'; import { bridgeSet, WIN } from '/scenes/lib/c7/shipF.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js';
import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 36; const S = sea(E, { amp: 0.8 }); S.ship.bridge.visible = false; const B = bridgeSet(E); E.RAIN.on = false;
  const cap = adult(scene, 'man1'); cap.set(Object.assign({}, ADULT_POSES.stand, { shL: [-0.4, 0, -0.1], elL: [-0.8, 0, 0] })); cap.root.position.copy(B.captainSpot); cap.root.rotation.y = Math.PI / 2; cap.ground(B.captainSpot.y);
  const knob = new THREE.Vector3(); cap.root.visible = false;
  // insert cheat: the captain's sleeve and fist as simple shapes locked to the lever knob
  const arm = new THREE.Group(); scene.add(arm); const sl = K.toon('#2a2f36', '#0c0e12'), skin = K.toon('#d9a888', '#8a5a48', { mid: '#b88468' });
  const sleeve = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.6, 12), sl)); sleeve.rotation.z = Math.PI / 2; sleeve.position.x = -0.38; arm.add(sleeve);
  const cuff = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.04, 12), K.toon('#d9d6cf', '#6f6c66'))); cuff.rotation.z = Math.PI / 2; cuff.position.x = -0.09; arm.add(cuff);
  const fist = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 12), skin)); fist.scale.set(1.15, 0.9, 1.0); arm.add(fist);
  for (let i = 0; i < 4; i++) { const k = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), skin)); k.position.set(0.035, 0.035, -0.045 + i * 0.03); arm.add(k); }
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); const sl = K.ease((f - 2) / 3); B.throttle.rotation.z = K.lerp(0.7, -0.75, sl); B.root.updateMatrixWorld(true);
    B.throttle.children[1].getWorldPosition(knob); arm.position.copy(knob).add(new THREE.Vector3(0, 0.02, 0)); arm.rotation.set(0, 0.25, -0.25 + 0.35 * sl);
    const sh = f >= 5 && f < 20 ? (K.rnd(f)() - 0.5) * 0.02 * (1 - (f - 5) / 15) : 0; const base = B.throttle.getWorldPosition(new THREE.Vector3());
    camera.fov = 34; camera.position.set(base.x + 0.15 + sh, base.y + 0.5 + sh, base.z + 1.0); camera.lookAt(base.x - 0.2, base.y + 0.2, base.z);
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
