// Hook shot 21: low angle from the helipad edge. Kirito shoots past, side view, body tight like a bullet, water streaming off him. Rushing air.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const BULLET = Object.assign({}, POSES.stand, { shL: [0, 0, 0.2], shR: [0, 0, -0.2], elL: [0, 0, 0], elR: [0, 0, 0], hipL: [0, 0, 0.03], hipR: [0, 0, -0.03], anL: [0.9, 0, 0], anR: [0.9, 0, 0], head: [0.15, 0, 0] });
export async function build(E) {
  const { scene, camera, G, addParticles, addFluid, FLUID, GLOW } = E; const W = world(E); const [hx, hy, hz] = W.R.helipad; const r = K.rnd(21);
  const k = kirito(scene); k.set(BULLET); k.curl('L', 1); k.curl('R', 1); k.face({ brow: 0.5, open: 1, lookY: 1 });
  const PX = hx + 15.5, PZ = hz - 4;                                                   // his path: a vertical line just off the pad edge
  const yOf = f => hy - 2 + f * 0.85 + Math.max(0, f - 18) * 0.3;
  // water: a fluid sheet trailing under him + drops + streaks
  const NJ = 10, PJ = 16, NF = NJ * PJ, FL = addFluid(NF), FD = [];
  for (let j = 0; j < NJ; j++) { const a = Math.PI + (r() - 0.5) * 2.2, rr = 0.25 + r() * 0.15; for (let kk = 0; kk < PJ; kk++) FD.push([Math.sin(a) * rr, Math.cos(a) * rr - 0.2, kk / PJ, 0.06 + r() * 0.05, r() - 0.5]); }
  Object.assign(FLUID, { col: K.hex('#c9d6e6'), shd: K.hex('#4f6684'), deep: K.hex('#2f4566'), rim: K.hex('#e4eefa'), absorb: 6.0, blur: 6, tblur: 10, thresh: 0.22 });
  const ND = 260, DR = addParticles(ND, { col: '#d4e2f2', stretch: 1 }), dr = []; for (let i = 0; i < ND; i++) dr.push([(r() - 0.5) * 2.2, r() * 10, -0.3 - r() * 1.5, 0.012 + r() * 0.018, r()]);
  camera.fov = 50; GLOW.amount = 0.6;
  // rain streaks rushing down past the lens while we fly up with him (speed lines)
  const NS = 500, SL = addParticles(NS, { col: '#c9d6ea', stretch: 1 }), sl = []; for (let i = 0; i < NS; i++) sl.push([(r() - 0.5) * 8, r() * 20, -1 - r() * 6, 0.006 + r() * 0.01]);
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = 33 + t; const y = yOf(f);
    k.root.position.set(PX, y, PZ); k.root.rotation.set(0, -Math.PI / 2 + 0.25, 0);
    for (let i = 0; i < NF; i++) { const q = FD[i], d = q[2] * 3.5; FL.pos[i * 3] = PX + q[0] * (1 + d * 0.4) + q[4] * d * 0.3; FL.pos[i * 3 + 1] = y - 0.2 - d; FL.pos[i * 3 + 2] = PZ + q[1] * (1 + d * 0.4); FL.size[i] = q[3] * (1 - q[2] * 0.6); }
    FL.commit();
    for (let i = 0; i < ND; i++) { const q = dr[i]; DR.pos[i * 3] = PX + q[0] * (1 + q[1] * 0.15); DR.pos[i * 3 + 1] = y - q[1]; DR.pos[i * 3 + 2] = PZ + q[2]; DR.size[i] = q[3]; DR.alpha[i] = 0.55 * (1 - q[1] / 10);
      DR.vel[i * 3] = 0; DR.vel[i * 3 + 1] = 25; DR.vel[i * 3 + 2] = 0; }
    DR.commit();
    // camera flies up beside him (he slowly outpaces it), side view; the pad edge whips down through frame
    const cy = hy - 2 + f * 0.78 + 1.0;
    camera.position.set(PX + 0.3, cy, PZ + 3.4); camera.lookAt(PX, cy + 0.15 + (y - (hy - 2 + f * 0.78)) * 0.5, PZ); camera.updateMatrixWorld(); W.sea.follow(camera);
    const cp = camera.position;
    for (let i = 0; i < NS; i++) { const q = sl[i], yy = ((q[1] - f * 1.6) % 20 + 20) % 20 - 10; SL.pos[i * 3] = cp.x + q[0]; SL.pos[i * 3 + 1] = cp.y + yy; SL.pos[i * 3 + 2] = cp.z + q[2];
      SL.size[i] = q[3]; SL.alpha[i] = 0.45; SL.vel[i * 3] = 0; SL.vel[i * 3 + 1] = -60; SL.vel[i * 3 + 2] = 0; }
    SL.commit();
  } };
}
