// c8 s07 (10.8-12.6 s, 54 f): close, over Kirito's shoulder, 50 mm. His big dark-violet hand lifts the lid; the screen wakes (34%, paused).
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { placeBone } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false);
  const k = kirito(scene); const lp = new THREE.Vector3(); B.lap.getWorldPosition(lp);
  G.uFogStart.value = 1.5; G.uFogEnd.value = 6; G.uFogMax.value = 0.55;
  camera.fov = 36;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 111 + t; B.update(t + 10.8);
    const a = 1.85 * K.ease((f - 10) / 30); B.setLid(a);
    const wake = K.ease((f - 30) / 8); B.upload.update({ pct: 34, mode: 'paused', t }); B.glass.material.uniforms.uGain.value = 0.05 + 0.95 * wake; G.uPLr.value[3] = 0.1 + 1.6 * wake;
    const lift = K.ease((f - 6) / 34), off = K.ease((f - 40) / 12);
    k.set(Object.assign({}, POSES.stand, { spine: [0.25, 0, 0], chest: [0.1, 0, 0], neck: [0.25, 0, 0], head: [0.15, 0, 0],
      shR: [-0.95 - 0.45 * lift + 0.4 * off, 0.0, 0.25], elR: [-0.75 + 0.25 * lift, 0, 0], wrR: [0.0, 0, -0.2], shL: [0.05, 0, 0.12], elL: [-0.3, 0, 0] }));
    k.curl('R', 0.25 + 0.1 * lift, 0.2); k.curl('L', 0.6); k.face({ brow: 0.08, open: 1, lookY: -0.6 });
    k.root.rotation.y = 0.12; k.root.position.set(lp.x - 0.15, 0, lp.z - 0.55); k.ground(0);
    if (off < 1) { const tip = new THREE.Vector3(); B.lidTip.getWorldPosition(tip); const w = new THREE.Vector3(); k.J.mid1R.getWorldPosition(w); const P = k.root.position.clone(); placeBone(k, 'idxTR', tip.clone().add(new THREE.Vector3(0, 0.004, -0.006)));
      k.root.position.lerp(P, off); k.root.position.y = Math.min(k.root.position.y, P.y + 0.05); }
    const hp = new THREE.Vector3(); k.J.shL.getWorldPosition(hp);
    camera.position.set(lp.x + 0.62, lp.y + 0.32, lp.z - 0.32); camera.lookAt(lp.x - 0.02, lp.y + 0.1, lp.z - 0.02); camera.updateMatrixWorld();
  } };
}
