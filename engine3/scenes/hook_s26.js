// Hook shot 26: wide on the deck. The wreck slams down (impact frames + flash in post), a shockwave ring through the rain,
// the deck bends into a crater, plates tear up, then fire catches. Crash, metal crunch, then only rain.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER } from '/scenes/lib/crater.js'; const { THREE } = K;
export const IMPACT = 5;
export async function build(E) {
  const { camera, G, addParticles, RAIN } = E; const { x: CX, z: CZ, hr } = CRATER; const W = world(E, { hole: [CX, CZ, hr] }); const DY = W.R.deckY; const r = K.rnd(260);
  const C = crater(E, W.M, DY, { u: 0 }); G.uPL.value[6].set(CX, DY + 1.5, CZ); G.uPLc.value[6].set(K.hex('#ff8a3a')); G.uPLr.value[6] = 0; G.uNPL.value = 7;
  const WR = C.wreck.root, wEnd = WR.position.clone(), qEnd = WR.quaternion.clone();
  const plates = C.plates.children.map(p => ({ p, y: p.position.y, q: p.quaternion.clone() }));
  // shockwave: a ring of spray/rain streaks racing out along the deck + a ring of dust
  const NR = 2200, RG = addParticles(NR, { col: '#c4d2e6', stretch: 1 }), rg = []; for (let i = 0; i < NR; i++) rg.push([r() * 6.283, r(), 0.05 + r() * 0.08, r() * 3]);
  const ND = 900, DU = addParticles(ND, { col: '#9aa2ad', soft: 0.85 }), du = []; for (let i = 0; i < ND; i++) du.push([r() * 6.283, r(), 0.6 + r() * 1.6, r() * 2]);
  const NB = 160, BR = addParticles(NB, { col: '#3a4046', stretch: 1 }), br = []; for (let i = 0; i < NB; i++) { const a = r() * 6.283; br.push([Math.cos(a) * (6 + r() * 14), 6 + r() * 14, Math.sin(a) * (6 + r() * 14), 0.08 + r() * 0.14]); }
  camera.fov = 46; const CAM = new THREE.Vector3(CX + 20, DY + 12, CZ + 27);
  return { frames: 36, update(f) {
    const t = f / FPS, a = f - IMPACT, ta = Math.max(0, a) / FPS; G.uTime.value = 38 + t;
    const u = a < 0 ? 0 : 1 - Math.exp(-a / 1.6); C.uU.value = u;
    if (a < 0) { const k = (IMPACT - f) / IMPACT; WR.position.set(wEnd.x - 3 * k, wEnd.y + 26 * k * k + 2 * k, wEnd.z + 2 * k); WR.quaternion.copy(qEnd); WR.rotateX(0.5 * k); } else { WR.position.copy(wEnd); WR.position.y -= 0.6 * Math.exp(-a / 2) * Math.cos(a * 1.4); WR.quaternion.copy(qEnd); }
    C.wreck.rotor.rotation.y = 0.4 + Math.max(0, 12 - t * 4) * t;
    for (const pl of plates) { pl.p.visible = u > 0.15; pl.p.position.y = pl.y - (1 - u) * 0.8; pl.p.quaternion.slerpQuaternions(new THREE.Quaternion(), pl.q, Math.min(1, u * 1.15)); }
    const fire = K.ease((a - 4) / 14); G.uPLr.value[6] = 14 * fire;
    for (let i = 0; i < NR; i++) { const q = rg[i], R = 2 + ta * (55 + q[3] * 10), h = q[1] * 4 * Math.exp(-ta * 2); RG.pos[i * 3] = CX + Math.cos(q[0]) * R; RG.pos[i * 3 + 1] = DY + 0.6 + h; RG.pos[i * 3 + 2] = CZ + Math.sin(q[0]) * R;
      RG.size[i] = a >= 0 && ta < 0.8 ? q[2] : 0; RG.alpha[i] = 0.8 * Math.max(0, 1 - ta * 1.3); RG.vel[i * 3] = Math.cos(q[0]) * 30; RG.vel[i * 3 + 1] = 0; RG.vel[i * 3 + 2] = Math.sin(q[0]) * 30; }
    RG.commit();
    for (let i = 0; i < ND; i++) { const q = du[i], R = 3 + 14 * (1 - Math.exp(-ta * 3)) * (0.6 + q[1] * 0.6); DU.pos[i * 3] = CX + Math.cos(q[0]) * R + ta * 3; DU.pos[i * 3 + 1] = DY + 0.8 + q[3] * Math.min(1, ta * 3); DU.pos[i * 3 + 2] = CZ + Math.sin(q[0]) * R;
      DU.size[i] = a >= 0 ? q[2] * (1 + ta * 2) : 0; DU.alpha[i] = 0.5 * Math.max(0, 1 - ta * 0.7); }
    DU.commit();
    for (let i = 0; i < NB; i++) { const q = br[i]; BR.pos[i * 3] = CX + q[0] * ta; BR.pos[i * 3 + 1] = Math.max(DY + 0.6, DY + 1 + q[1] * ta - 9.8 * ta * ta); BR.pos[i * 3 + 2] = CZ + q[2] * ta; BR.size[i] = a >= 0 ? q[3] : 0; BR.alpha[i] = 1;
      BR.vel[i * 3] = q[0] * 0.3; BR.vel[i * 3 + 1] = (q[1] - 19.6 * ta) * 0.3; BR.vel[i * 3 + 2] = q[2] * 0.3; }
    BR.commit();
    const sh = a >= 0 && a < 16 ? 0.5 * Math.exp(-a / 4) : 0; camera.position.copy(CAM).add(new THREE.Vector3(Math.sin(f * 6.1) * sh, Math.cos(f * 8.3) * sh, 0)); camera.lookAt(CX, DY + 1.5, CZ + 1);
    camera.updateMatrixWorld(); W.sea.follow(camera); C.update(t, fire, 6, camera);
  } };
}
