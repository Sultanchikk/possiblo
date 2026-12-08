// Chunk 4, year four: the cave by Kai's family lamp. Baby Pipi swaddled in sealskin, his mother, Kai, the teen Kirito.
// baby(scene) = the tribe 'pipi' asset scaled to a newborn, curled, wrapped in a sealskin bundle (head and one hand out).
// hold(B, who, opts) places the bundle between the holder's wrists each frame.
import * as K from '/core/kit.js'; import { cave, SPOTS } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { teenKirito, UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const MOM = new THREE.Vector3(SPOTS.mother[0] - 0.2, 0, SPOTS.mother[2] + 0.2);   // her lamp is just behind her right shoulder
export const KAI = new THREE.Vector3(MOM.x - 0.55, 0, MOM.z + 0.55), KIR = new THREE.Vector3(MOM.x - 1.25, 0, MOM.z + 0.95);
const V = new THREE.Vector3(), V2 = new THREE.Vector3();
export function baby(scene, { s = 0.4 } = {}) {
  const b = tribe4(scene, 'pipi'); const g = new THREE.Group(); scene.add(g); g.add(b.root); b.root.scale.setScalar(s);
  const curl = { hipL: [0, 0, 0.03], hipR: [0, 0, -0.03], knL: [0.1, 0, 0], knR: [0.1, 0, 0], shL: [-0.2, 0, -0.1], shR: [-0.5, 0, 0.25], elL: [-2.0, 0, 0], elR: [-2.3, 0, 0], neck: [0.1, 0, 0], head: [-0.15, 0, 0] };
  b.set(curl); b.curl('L', 0.8); b.curl('R', 0.6);
  // sealskin: grey-brown, darker spots; a soft bundle round the body below the chin
  const sm = K.toon('#b3ab9b', '#3a342d', { mid: '#7b7366', post: `{ float n = fract(sin(dot(floor(vWPos.xz * 60.0 + vWPos.y * 40.0), vec2(12.9, 78.2))) * 43758.5); col *= 0.86 + 0.18 * n; }` });
  const wrap = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), sm)); b.J.hips.add(wrap);
  const fold = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(1, 0.22, 8, 24), sm)); b.J.chest.add(fold);
  const B = { b, g, wrap, fold, curl, place(p, headDir, faceUp = 1) {   // p = bundle centre (world), headDir = world direction of the head (horizontal)
      g.position.copy(p); const yaw = Math.atan2(-headDir.x, -headDir.z); g.rotation.set(-Math.PI / 2 * faceUp, yaw, 0, 'YXZ'); g.updateMatrixWorld(true); },
    fit() { b.root.updateMatrixWorld(true); const hp = b.J.hips.getWorldPosition(new THREE.Vector3()), ch = b.J.neck.getWorldPosition(new THREE.Vector3()); return { hp, ch }; } };
  return B;
}
/** size the bundle in bone-local units once the rig is built (bone space carries the root scale) */
export function sizeWrap(B) {
  const ws = B.b.root.scale.x; const r = 0.62 / 1;   // pipi stands ~1 m tall at scale 1
  B.wrap.scale.set(0.2, 0.44, 0.16); B.wrap.position.set(0, -0.07, 0.01);
  B.fold.scale.set(0.16, 0.16, 0.13); B.fold.rotation.x = Math.PI / 2; B.fold.position.set(0, 0.08, 0.01);
}
/** the bundle in someone's arms: centre between the wrists, raised a little, head toward the holder's left (or right) */
export function hold(B, who, { up = 0.05, out = 0.04, head = 'L', faceUp = 0.75, along = -0.17 } = {}) {
  who.root.updateMatrixWorld(true); who.J.wrL.getWorldPosition(V); who.J.wrR.getWorldPosition(V2); const c = V.clone().add(V2).multiplyScalar(0.5);
  const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(who.root.getWorldQuaternion(new THREE.Quaternion())); fwd.y = 0; fwd.normalize();
  const dir = new THREE.Vector3(fwd.z, 0, -fwd.x).multiplyScalar(head === 'L' ? 1 : -1);   // the holder's left (+x of a figure facing +z)
  c.y += up; c.addScaledVector(fwd, out); const g = c.clone().addScaledVector(dir, along); B.place(g, dir, faceUp); return c;
}
export function nursery(E, { hero = teenKirito } = {}) {
  const { scene } = E; const C = cave(E); C.focus([MOM.x, 1, MOM.z]);
  const mom = tribe4(scene, 'mother'), kai = tribe4(scene, 'kai'), k = hero(scene), B = baby(scene); sizeWrap(B);
  return { C, mom, kai, k, B, update(t, cam) { C.update(t, cam); } };
}
// poses in Kirito's convention (tribe4 corrects the A-pose bind)
export const MP = {
  kneelCradle: { y: 0.42, spine: [0.22, 0, 0], chest: [0.08, 0, 0], neck: [0.35, 0, 0], head: [0.15, 0, 0], shL: [-0.5, 0.7, 0.2], shR: [-0.5, -0.7, -0.2], elL: [-1.8, 0, 0], elR: [-1.8, 0, 0], wrL: [0, 0, 0], wrR: [0, 0, 0],
    hipL: [-0.3, 0, 0], hipR: [-0.3, 0, 0], knL: [2.5, 0, 0], knR: [2.5, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] },
  standOffer: { spine: [0.1, 0, 0], neck: [0.25, 0, 0], shL: [-1.05, 0, -0.08], shR: [-1.05, 0, 0.08], elL: [-0.55, 0.3, 0], elR: [-0.55, -0.3, 0] },
  bomb: Object.assign({}, UP.stand, { spine: [-0.08, 0, 0], neck: [-0.1, 0, 0], shL: [-1.2, 0, -0.12], shR: [-1.2, 0, 0.12], elL: [-0.12, 0, 0], elR: [-0.12, 0, 0] }),
};
