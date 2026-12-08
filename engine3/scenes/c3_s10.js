// c3 s10 (2.2 s): wide side-on at rail height, normal lens, static then whip down. He goes over; the anchor pulls him feet first.
// Time: 10 % slow-mo for the first 0.5 s, then a snap to 150 %. The camera whips down after him at the end.
import * as K from '/core/kit.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; import { guardMats, guard, kiritoKid, KP, anchor, chain } from '/scenes/lib/c3/props.js'; const { THREE } = K;
const simT = f => f < 15 ? f / 30 * 0.1 : 0.05 + (f - 15) / 30 * 1.5;
export async function build(E) {
  const { scene, camera, G } = E; const W = night(E); const M = guardMats(); const DY = DROP[1] + 0.5;
  const A = guard(scene, M), B = guard(scene, M); A.root.position.set(DROP[0] + 0.3, DY, DROP[2] - 0.7); B.root.position.set(DROP[0] + 1.6, DY, DROP[2] - 1.3);
  A.root.rotation.y = 0; B.root.rotation.y = -0.4; A.set({ armL: -1.4, armR: -1.3, elbL: -0.2, elbR: -0.2, lean: 0.15, headX: 0.35 }); B.set({ armL: 0.1, armR: 0.1, head: 0.2, headX: 0.3 });
  const k = kiritoKid(scene); const an = anchor(scene); const ch = chain(scene, 16); const ank = new THREE.Vector3();
  const P0 = new THREE.Vector3(DROP[0] + 0.3, DY + 1.25, DROP[2] + 0.55), V = new THREE.Vector3(0, 0.6, 1.4);
  camera.fov = 36; const C = new THREE.Vector3(DROP[0] + 5.2, DY + 1.4, DROP[2] + 5.6);
  return { frames: 66, update(f) { const s = simT(f); G.uTime.value = 60 + s;
    const p = P0.clone().addScaledVector(V, s); p.y -= 4.9 * s * s; k.root.position.copy(p);
    const up = Math.min(1, s / 0.55); k.root.rotation.set((Math.PI / 2 - 0.15) * (1 - K.ease(up)), 0, 0.2 * up);   // from carried (horizontal) to feet first
    const pose = {}; for (const n of new Set([...Object.keys(KP.carried), ...Object.keys(KP.fall)])) { const a = KP.carried[n] || [0, 0, 0], b = KP.fall[n] || [0, 0, 0]; pose[n] = a.map((v, i) => v + (b[i] - v) * K.ease(up)); }
    k.set(pose); k.face({ open: 1.0, wide: 0.8, lookY: 0.6 }); scene.updateMatrixWorld(true); k.J.anR.getWorldPosition(ank);
    const ap = new THREE.Vector3(ank.x + 0.05, ank.y - 1.0 - 0.15 * up, ank.z + 0.05); an.position.copy(ap); an.rotation.set(0.1, 0, 0.15 * (1 - up));
    ch.set([ank.x, ank.y, ank.z], [ap.x, ap.y, ap.z], 0.03);
    A.set({ armL: -1.4 + 0.4 * up, armR: -1.3 + 0.4 * up, elbL: -0.2, elbR: -0.2, lean: 0.15, headX: 0.35 + 0.3 * up });
    const w = K.ease(Math.max(0, Math.min(1, (f - 38) / 12)));                                              // whip down after him
    camera.position.copy(C); camera.lookAt(new THREE.Vector3(DROP[0] + 0.2, DY + 0.2, DROP[2] + 0.9).lerp(new THREE.Vector3(p.x, p.y - 0.5, p.z), w)); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
