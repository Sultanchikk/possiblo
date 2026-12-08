// c7 s26: wide, snap back to 150%, pan with the arc. The pilot pops out of the suit's back hatch like toast and flies in a long arc
// over the pipe-rack rail toward the sea. Pop, a distant splash.
import * as K from '/core/kit.js'; import { sceneB } from '/scenes/lib/c7/sceneB.js'; import { FPS, lensRain } from '/scenes/lib/c7/deck.js'; import * as P from '/scenes/lib/people.js';
const { THREE } = K;
export async function build(E) {
  const B = sceneB(E), { camera } = E, N = 60, rain = lensRain(E, 40, 27); const back = B.fw.clone().negate(); B.K0.addScaledVector(back, 0.45);
  B.suit({ punch: 0.85, broken: 1, lean: 0.35 }); const P0 = B.wp(B.S, 'torso').addScaledVector(back, 0.7); P0.y += 1.0;
  const pilot = P.worker(P.crewMats()); E.scene.add(pilot.root); pilot.root.scale.setScalar(0.95);
  camera.fov = 44;
  return { frames: N, update(f) {
    const t = f / FPS * 1.5, s = f / FPS * 1.5;         // 150%
    B.kStand({ yaw: B.yaw + Math.PI, shR: [-1.3, 0, 0.1], elR: [-0.6, 0, 0] }); B.suit({ punch: 0.85, broken: 1, lean: 0.35 - 0.2 * Math.min(1, s) }); B.S.root.rotation.x = -0.05;
    B.say({ brow: 0.32, open: 0.7 }, 0);
    const p = P0.clone().addScaledVector(back, 11 * s); p.y += 9 * s - 4.9 * s * s + 0 ; pilot.root.position.copy(p); pilot.root.rotation.set(-s * 5, 0.3, s * 2.0);
    pilot.set({ armL: -2.5, armR: -2.2, lean: 0.3, legL: 0.6 * Math.sin(s * 14), legR: -0.6 * Math.sin(s * 14) });
    const c = B.K0.clone().addScaledVector(back, 4 + 6 * Math.min(1, s)); camera.position.copy(B.K0).addScaledVector(B.side, 11).addScaledVector(B.fw, 2.5); camera.position.y = B.DY + 2.0;
    camera.lookAt(c.x, B.DY + 2.5 + 2 * Math.min(1, s), c.z);
    B.D.update(t + 16, camera); rain(t, camera);
  } };
}
