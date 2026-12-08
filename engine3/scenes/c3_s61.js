// c3 s61 (2.2 s): medium, knee height, static. Toa's mother lays a sealskin over both of them. M6b "Toa snores. You don't mind."
import * as K from '/core/kit.js'; import { sleepSet, MAT } from '/scenes/lib/c3/sleep.js'; import { POSES } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = sleepSet(E, 's61', { mother: true });
  S.m.root.position.set(MAT[0] + 0.15, 0, MAT[2] - 1.0); S.m.root.rotation.y = 0; S.m.ground(0);
  const g = new THREE.SphereGeometry(1, 24, 12); g.scale(0.62, 0.05, 0.48); const skin = new THREE.Mesh(g, K.toon('#6a625a', '#24201c', { mid: '#423c36' })); E.scene.add(skin);
  return { frames: 66, update(f) {
    const a = K.ease(Math.min(1, f / 44));
    S.m.set(Object.assign({}, POSES.stand, { spine: [0.75 * a + 0.2, 0, 0], neck: [0.3, 0, 0], shL: [-1.1 + 0.3 * a, 0, 0.15], shR: [-1.1 + 0.3 * a, 0, -0.15], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0], hipL: [-0.5 * a, 0, 0], hipR: [-0.5 * a, 0, 0], knL: [0.7 * a, 0, 0], knR: [0.7 * a, 0, 0] })); S.m.ground(0);
    skin.position.set(MAT[0] + 0.03, 0.95 - 0.78 * a, MAT[2] - 0.35 * (1 - a) + 0.15); skin.rotation.x = 0.5 * (1 - a); skin.scale.set(1, 1 + 2 * (1 - a), 1);
    S.update(f, Object.assign(S.zz(f), { m: { look: [0, -0.6], smile: 0.3 } }));
    S.cam([MAT[0] - 1.5, 0.5, MAT[2] + 1.7], [MAT[0], 0.35, MAT[2] - 0.2], 34, MAT);
  } };
}
