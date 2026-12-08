// c7 s27: wide, static, silence beat (1 s). The empty suit topples over backwards, slowly. Rain only.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { FPS } from '/scenes/lib/c7/deck.js';
export async function build(E) {
  const B = sceneB(E), { camera } = E, N = 30; const back = B.fw.clone().negate(); B.K0.addScaledVector(back, 0.45); camera.fov = 40;
  return { frames: N, update(f) {
    const t = f / FPS + 18, u = Math.pow(f / (N - 1), 1.8);
    B.kStand({ yaw: B.yaw + Math.PI }); B.k.curl('R', 0.9); B.say({ brow: 0.32, open: 0.7 }, 0);
    B.suit({ punch: 0.85, broken: 1, lean: 0.1 }); B.S.root.rotation.x = -0.05 - 1.2 * u;
    camera.position.copy(B.K0).addScaledVector(B.side, -6).addScaledVector(B.fw, 2.0); camera.position.y = B.DY + 1.6; camera.lookAt(B.K0.x + back.x * 1.5, B.DY + 1.4, B.K0.z + back.z * 1.5);
    B.D.update(t, camera);
  } };
}
