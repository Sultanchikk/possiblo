// c7 s37: underwater, close, low. Two fingers in his mouth, he whistles; a stream of bubbles and a pressure ring leave his lips.
// Chalk (post): "AIR 343 m/s" short arrow, "WATER 1,480 m/s" long arrow. Slow push-in. Whistle, deep ring. N9 at f10.
import * as K from '/core/kit.js'; import { under, floatPose, FPS } from '/scenes/lib/c7/under.js'; import { ccd } from '/scenes/lib/c7/ik.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 110; const U = under(E, { depth: 3.0 }), k = U.k; camera.fov = 34; k.root.rotation.set(-0.35, Math.PI + 0.2, 0);   // more upright: treading water
  const hm = k.J.head.children.find(o => o.isMesh && o.geometry.type === 'SphereGeometry'), HR0 = hm.geometry.parameters.radius;
  const ring = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(1, 0.008, 6, 48), K.toon('#cfeaf4', '#7fb0c4'))); scene.add(ring); ring.visible = false;
  const BL = 30;                                                                                // the whistle starts
  return { frames: N, update(f) {
    const t = f / FPS; floatPose(k, t * 0.5, { hipL: [-0.5, 0, 0.1], knL: [0.9, 0, 0], hipR: [0.2, 0, -0.1], knR: [0.5, 0, 0], shL: [0.1, 0, 0.6], elL: [-0.3, 0, 0] });
    k.root.updateMatrixWorld(true); const s = new THREE.Vector3(); hm.getWorldScale(s); const R = HR0 * s.x;
    const fc = hm.getWorldPosition(new THREE.Vector3()), hq = k.J.head.getWorldQuaternion(new THREE.Quaternion()), HF = new THREE.Vector3(0, 0, 1).applyQuaternion(hq), HU = new THREE.Vector3(0, 1, 0).applyQuaternion(hq);
    const mouth = fc.clone().addScaledVector(HF, R * 0.98).addScaledVector(HU, -R * 0.62); const up = K.ease((f - 4) / 18);
    k.curl('R', 0.0, 0.9); for (const n of ['rng0R', 'rng1R', 'pnk0R', 'pnk1R']) k.J[n].rotation.set(0, 0, -1.3);
    ccd([k.J.shR, k.J.elR, k.J.wrR], k.J.idx2R, mouth.clone().addScaledVector(HF, 0.02 + 0.25 * (1 - up)).addScaledVector(HU, -0.2 * (1 - up)), 14, 1);
    k.face({ brow: 0.45, open: 0.95, lookX: 0, lookY: -0.2 });
    if (f >= BL) { if (f % 2 === 0) U.emit(mouth.clone().addScaledVector(HF, 0.04), 3, 0.012, 0.03); const a = ((f - BL) % 26) / 26; ring.visible = true; ring.scale.setScalar(0.1 + a * 2.4);
      ring.position.copy(mouth).addScaledVector(HF, 0.1 + a * 1.4); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), HF); ring.material.opacity = 1; }
    const u = K.ease(f / (N - 1)); const side = new THREE.Vector3(1, 0, 0).applyQuaternion(hq);
    camera.position.copy(fc).addScaledVector(HF, 1.5 - 0.35 * u).addScaledVector(side, 0.55).addScaledVector(HU, -0.55); camera.up.set(0, 1, 0); camera.lookAt(fc.clone().addScaledVector(HU, -0.1).addScaledVector(HF, 0.25));
    U.update(t, camera);
  } };
}
