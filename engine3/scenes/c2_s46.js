// c2 s46 (110.2-112.4 s, 66 f): extreme close, his eye at the gap of the door: through the gap, two men's faces lit by the laptop turn toward the hallway. Static, a tremble.
// (POV through the slit between the door leaf and the jamb; the slit is two dark planes just in front of the lens.)
import * as K from '/core/kit.js'; import { nightKitchen, nightExt, KID_FRAME, KID_DOOR, zeroPose, drawUpload, decal, manShape, twoMen, PLAN } from '/scenes/lib/c2/night.js'; import { lip, blinkAt, camMove, walk, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K; import { silent } from '/scenes/lib/c2/night.js';
export async function build(E) {
  const { camera, G, scene } = E; const S = silent(E); const k = S.kid; zeroPose(k, { ...KID_POSES.stand, neck: [0.05, 0, 0] }); k.root.position.set(1.9, 0, -2.36); k.root.rotation.y = -Math.PI / 2; k.ground(0);
  k.root.updateMatrixWorld(true); const hp = new THREE.Vector3(); k.head.getWorldPosition(hp); S.H.lamp.visible = false; S.lt.setOpen(1.9); G.uPLc.value[0].multiplyScalar(0.25); G.uPLc.value[1].set(0.7, 0.95, 1.4); G.uPLr.value[1] = 1.6;
  const [a, b] = twoMen(E); const [tx, ty, tz] = PLAN.table;
  for (const [m, x, z] of [[a, tx - 0.5, tz + 0.72], [b, tx + 0.3, tz + 0.75]]) { m.root.position.set(x, 0, z); m.root.rotation.y = Math.PI; m.ground(0); }
  const dm = K.flat('#0a0708', { ink: false }); const sl = []; for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.6), dm); camera.add(p); p.position.set(s * (0.15 + 0.03), 0, -0.16); sl.push(p); } scene.add(camera);
  return { frames: 66, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t + 9); const tr = Math.sin(t * 31) * 0.0012 + Math.sin(t * 17) * 0.0008;
    const ecu = f < 24; k.root.visible = ecu; sl.forEach(p => p.visible = !ecu);
    if (ecu) { camera.fov = 50; camera.updateProjectionMatrix(); camera.position.set(hp.x - 0.215 + tr * 2, hp.y + 0.0, hp.z + 0.035); camera.lookAt(hp.x, hp.y - 0.012, hp.z + 0.045); camera.updateMatrixWorld();
      k.face({ lookX: Math.sin(t * 23) * 0.06, lookY: Math.sin(t * 17) * 0.04, wide: 0.9, blink: 0 }); } else
    camMove(camera, [[1.58 + tr, 1.5, -2.34], [tx - 0.12, 1.5, tz + 0.7]], [[1.58 + tr, 1.5, -2.34], [tx - 0.12, 1.5, tz + 0.7]], 0, 24);
    const u = K.ease(Math.min(1, Math.max(0, (f - 34) / 14))), v = K.ease(Math.min(1, Math.max(0, (f - 40) / 14)));
    a.root.rotation.y = Math.PI - 0.45 * u; b.root.rotation.y = Math.PI - 0.5 * v; a.set({ ...ADULT_POSES.stand, neck: [0.45 * (1 - u) - 0.05 * u, -0.35 * u, 0], spine: [0.15 * (1 - u), 0, 0] }); b.set({ ...ADULT_POSES.stand, neck: [0.45 * (1 - v) - 0.05 * v, -0.45 * v, 0], spine: [0.15 * (1 - v), 0, 0] });
    a.face({ look: [-0.4 * u, -0.6 * (1 - u)], brow: -0.3, blink: 0 }); b.face({ look: [-0.5 * v, -0.6 * (1 - v)], brow: -0.4, blink: blinkAt(f, [28]) }); } };
}
