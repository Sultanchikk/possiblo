// Hook shot 25: medium. Both fall upside down; slow-mo 10 %, raindrops hang around him; then everything snaps back to 150 %. Wind, rotor whine.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { heli } from '/scenes/lib/heli.js'; const { THREE } = K;
export const SNAP = 24;
export async function build(E) {
  const { scene, camera, G, addParticles, RAIN, GLOW } = E; const W = world(E); const DY = W.R.deckY; const r = K.rnd(25); GLOW.amount = 0.8;
  const k = kirito(scene); k.set(Object.assign({}, POSES.stand, { shL: [-0.4, 0, 0.5], shR: [-0.3, 0, -0.6], elL: [-0.6, 0, 0], elR: [-0.9, 0, 0], hipL: [-0.3, 0, 0.1], knL: [0.6, 0, 0], head: [-0.3, 0, 0] }));
  k.curl('L', 1); k.curl('R', 1); k.face({ brow: 0.5, open: 1, lookY: 0.6 }); k.vein(1);
  const H = heli(scene);
  const X = -14, Z = 14, Y0 = DY + 40;
  const NR = 700, RD = addParticles(NR, { col: '#d6e2f2', stretch: 1 }), rd = []; for (let i = 0; i < NR; i++) rd.push([(r() - 0.5) * 7, (r() - 0.5) * 7, (r() - 0.5) * 5, 0.012 + r() * 0.018]);
  const tl = f => f < SNAP ? f * 0.1 : SNAP * 0.1 + (f - SNAP) * 1.5;
  camera.fov = 44;
  return { frames: 45, update(f) {
    const tt = tl(f) / FPS; G.uTime.value = 37 + tt; RAIN.speed = f < SNAP ? 0.12 : 3.0; H.spin(tt, 0.6);
    const y = Y0 - 9 * tt - 4.9 * tt * tt, vf = 9 + 9.8 * tt, vr = (vf - 9) * (f < SNAP ? 0.1 : 1.5);
    k.root.position.set(X, y, Z); k.root.rotation.set(0, 0.6, Math.PI - 0.15);
    H.root.position.set(X - 3.2, y + 3.2, Z - 4.5); H.root.rotation.set(0.3, 0.9, Math.PI + 0.2 + tt * 0.4);
    for (let i = 0; i < NR; i++) { const q = rd[i], yy = ((q[1] + 3.5 + vr * f * 0.03) % 7 + 7) % 7 - 3.5; RD.pos[i * 3] = X + q[0]; RD.pos[i * 3 + 1] = y - 0.6 + yy; RD.pos[i * 3 + 2] = Z + q[2];
      RD.size[i] = q[3]; RD.alpha[i] = 0.75; RD.vel[i * 3] = 0; RD.vel[i * 3 + 1] = f < SNAP ? 0.05 : 14; RD.vel[i * 3 + 2] = 0; }
    RD.commit();
    const sh = f >= SNAP && f < SNAP + 10 ? 0.08 * Math.exp(-(f - SNAP) / 3) : 0;
    camera.position.set(X + 4.6 + Math.sin(f * 9) * sh, y + 0.2 + Math.cos(f * 7) * sh, Z + 4.8); camera.lookAt(X - 0.8, y + 0.2, Z - 0.8); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
