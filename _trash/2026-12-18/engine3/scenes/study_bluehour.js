// TEST SCENE (approved look, look_test/31): the blue-hour street set (lib/set_bluehour.js) with Kirito crossing in front of the café.
import * as K from '/core/kit.js'; import { street } from '/scenes/lib/set_bluehour.js'; const { THREE } = K;

export async function build(E) {
  const { camera } = E, ST = street(E);
  const KZ = 0.2, kir = ST.person({ opts: { pose: 'walk', turn: 1, bottom: 'pants', face: 'level' }, pos: [0, KZ] });
  const LK = E.LOOK, hp = new THREE.Vector3(), FR = 150, speed = 4.5 * 0.235;
  return { frames: FR, update(f) {
    const t = f / 30, e = K.ease(f / (FR - 1)), phase = t % 1;
    const kx = -2.9 + speed * t; kir.phase = phase; kir.place(kx, KZ);
    ST.update(t);
    camera.fov = K.lerp(40, 37, e); camera.updateProjectionMatrix();
    camera.position.set(K.lerp(0.9, 0.5, e), K.lerp(1.6, 1.45, e), K.lerp(9.2, 7.6, e)); camera.lookAt(kx * 0.35, 1.9, -12); camera.updateMatrixWorld();
    hp.set(kx, 1.3, KZ).project(camera); LK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
  } };
}
