// c2 s03 (4.6-6.2 s, 48 f): close on Kirito (10), table height, looking slightly up, long lens. The spoon hangs frozen over the cereal;
// his eyes slide to the parents and back down to the bowl. Background soft (DOF in post). Small motion: a milk drop falls from the spoon, a blink.
import * as K from '/core/kit.js'; import { breakfast } from '/scenes/lib/c2/breakfast.js'; import { matte } from '/scenes/lib/c2/matte.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles } = E;
  const S = breakfast(E); const { tx, ty, tz } = S; const kid = S.kid;
  kid.set({ shR: [-0.95, 0, -0.18], elR: [-0.95, 0, 0] }); kid.root.updateMatrixWorld(true);
  const drop = addParticles(3, { col: '#ffffff', col2: '#d8dce6' });
  const isM = matte(E, [kid.root, S.bowl, S.milk, S.spoon, ...S.flakes], [drop]);
  const head = new THREE.Vector3(); kid.J.head.getWorldPosition(head); head.y += 0.08;
  camera.fov = 32; const C0 = new THREE.Vector3(tx - 0.12, ty + 0.12, tz - 0.85), C1 = new THREE.Vector3(tx - 0.16, ty + 0.13, tz - 0.78);
  const sb = new THREE.Vector3();
  return { frames: 48, update(f) {
    const t = f / 30; G.uTime.value = t; S.H.update(t + 2.2); S.lt.scr.update(t + 2.2);
    camera.position.lerpVectors(C0, C1, K.ease(f / 47)); camera.lookAt(head.x + 0.02, 1.0, head.z); camera.updateMatrixWorld();
    const side = K.ease((f - 10) / 8) - K.ease((f - 34) / 8);                       // eyes: bowl -> parents -> bowl
    kid.face({ lookX: -0.85 * side, lookY: -0.7 + 0.75 * side, blink: f >= 26 && f <= 28 ? 1 : 0, sad: 0.25 });
    S.mom.face({ open: Math.max(0, Math.sin(t * 9)) * 0.3, look: [-0.6, -0.5] }); S.dad.face({ look: [0.1, -0.6] });
    if (!isM) { S.spoon.children[1].getWorldPosition(sb); const ph = (f % 22) / 22, fall = ph * ph * 0.11;
      drop.pos[0] = sb.x; drop.pos[1] = sb.y - 0.015 - fall; drop.pos[2] = sb.z; drop.size[0] = 0.007; drop.alpha[0] = ph < 0.95 ? 1 : 0;
      drop.size[1] = 0; drop.size[2] = 0; drop.commit(); }
  } };
}
