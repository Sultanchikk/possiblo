// c3 s27 (1.4 s): close, knee height, normal lens, static. A child hides behind her mother's leg and peeks at him.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's27', { kid: 'wall', nalu: 'sit', mother: true }); const P = (await import('/scenes/lib/tribe.js')).tribesman(E.scene, 'pipi');
  const MP = [WALLX + 4.6, 0, 3.2]; S.m.root.position.set(...MP); S.m.root.rotation.y = -Math.PI / 2 - 0.2; S.m.set(POSES.stand); S.m.ground(0);
  P.root.position.set(MP[0] + 0.3, 0, MP[2] + 0.36); P.root.rotation.y = -Math.PI / 2 - 0.4; P.set(Object.assign({}, POSES.stand, { shR: [-0.9, 0, -0.3], elR: [-0.6, 0, 0], spine: [0.05, 0, 0.15] })); P.ground(0);
  return { frames: 42, update(f) {
    const peek = K.ease(Math.max(0, Math.min(1, (f - 8) / 14))); P.J.neck.rotation.set(0, 0, 0.3 * peek); P.face({ look: [-0.6, 0.1], blink: f > 30 && f < 33 ? 1 : 0 });
    S.update(f, { m: { look: [-0.5, -0.1] } }); S.cam([MP[0] - 1.7, 0.7, MP[2] - 0.15], [MP[0] + 0.2, 0.72, MP[2] + 0.12], 34, MP);
  } };
}
