// c7 s28: high angle from behind the firing line, wide lens, slow push-in. 25 rifles rise; Kirito small on the deck below, back to the rail.
// Rifles cocking. N5 at f8 ("Twenty-five rifles open fire.")
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { riflemen, AIM } from '/scenes/lib/c7/riflemen.js'; import { FPS } from '/scenes/lib/c7/deck.js';
const { THREE } = K;
export function line(B) { const out = [], c = B.K0; for (let i = 0; i < 25; i++) { const a = -1.0 + 2.0 * i / 24, r = 7.5 + (i % 2) * 1.4; const x = c.x + Math.sin(a) * r, z = c.z - Math.cos(a) * r; out.push([x, z, Math.atan2(c.x - x, c.z - z)]); } return out; }
export async function build(E) {
  const B = sceneB(E, { others: false }), { camera } = E, N = 75; B.K0.addScaledVector(B.fw, -0.45); const R = riflemen(E, line(B), B.DY);
  B.suit({ punch: 0.85, broken: 1 }); B.S.root.rotation.x = -1.25; B.S.root.position.addScaledVector(B.fw, -0.6); camera.fov = 48;
  return { frames: N, update(f) {
    const t = f / FPS + 20, u = K.ease(f / 30);
    B.kStand({ yaw: B.yaw + Math.PI }); B.k.curl('R', 0.9); B.k.curl('L', 0.9); B.say({ brow: 0.32, open: 0.7 }, 0);
    R.men.forEach((m, i) => { const d = K.ease((f - i * 0.6) / 16); m.w.set({ armL: K.lerp(-0.3, AIM.armL, d), armR: K.lerp(-0.2, AIM.armR, d), elbL: AIM.elbL * d, elbR: AIM.elbR * d, lean: 0.08, headX: 0.1 }); m.rifle.rotation.x = K.lerp(0.9, 0, d); });
    R.flash(t, 0);
    const c = B.K0; const uu = K.ease(f / (N - 1)); camera.position.set(c.x + 7 - 1.5 * uu, B.DY + 6.5 - 0.6 * uu, c.z - 10.5 + 1.0 * uu); camera.lookAt(c.x - 0.3, B.DY + 0.6, c.z - 1);
    B.D.update(t, camera);
  } };
}
