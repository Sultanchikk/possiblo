// Chunk 7, scene A/B/C: the Helix platform deck after the hook (crater, fire, rain), the net zone by the +z rail where Nalu lies,
// cages and exosuits from the fleet. Every deck shot of c7 builds this and drives its own camera.
//   const D = deck(E, opts) -> {W, C, DY (deck top), nalu, net, suits[], cages[], rail, NZ:[x,z], update(t, camera)}
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER, FLAMES_BACK } from '/scenes/lib/crater.js';
import { exosuit } from '/scenes/lib/fleet.js'; import { cage } from '/scenes/lib/stubs/fleet.js';   // cage stays mine: c6's cage has no hinged door (s48/s49 rip doors off)
import { tribesman } from '/scenes/lib/tribe.js';
import { net as makeNet } from '/scenes/lib/c7/net.js'; import { EXO } from '/scenes/lib/c7/poses.js';
const { THREE } = K;
export { FPS, CRATER };

// Nalu's spot by the +z rail (fleet.js netZone is x = -6, z = D/2 - 2.5)
export const NZ = [-6, 29.0];

/** opts: {nalu: 'face'|'back'|false, net: 'on'|'off'|false, suits: [[x, z, yaw], ...], cages: bool, crater: bool} */
export function deck(E, opts = {}) {
  const { scene, G, GLOW } = E; const { x: CX, z: CZ, hr } = CRATER;
  const W = world(E, { hole: [CX, CZ, hr] });
  const DY = W.R.deckY + 0.5, rail = W.R.D / 2 + 0.8;
  const C = opts.crater === false ? null : crater(E, W.M, W.R.deckY, { flames: FLAMES_BACK });
  if (C) { G.uPL.value[6].set(CX, W.R.deckY + 1.5, CZ); G.uPLc.value[6].set(K.hex('#ff8a3a')); G.uPLr.value[6] = 14; G.uNPL.value = 7; }
  GLOW.amount = 0.8;
  // Nalu: lying face down, head toward the rail, the right arm reaching for it
  let nalu = null;
  if (opts.nalu !== false) {
    nalu = tribesman(scene, 'nalu'); nalu.wet && nalu.wet(1);
    const down = opts.nalu !== 'back';
    nalu.set(down ? NALU.faceDown : NALU.onBack); nalu.root.rotation.set(down ? Math.PI / 2 : -Math.PI / 2, 0, down ? 0 : Math.PI);
    nalu.root.position.set(NZ[0], DY + (down ? 0.13 : 0.12), NZ[1] - (down ? 0.85 : -0.85));
    nalu.face(down ? { open: 0.0, blink: 1 } : { open: 0.05, blink: 0.2, look: [0, 0.3] });
  }
  // the net: on (over Nalu, sagging over his back) or off (thrown away)
  let net = null;
  if (opts.net === 'on') {
    net = makeNet(scene, { w: 3.2, d: 4.2, seg: 56 });
    net.base = (u, v, x, z) => { const dx = x, dz = z; const body = Math.exp(-((dx * dx) / 0.09 + ((dz - 1.75) ** 2) / 0.5)) ** 0.6; return [NZ[0] + x, DY + 0.02 + 0.3 * body + 0.02 * Math.sin(x * 9 + z * 7), NZ[1] - 1.9 + z]; };
    net.setShape((u, v, x, z) => { const dx = x, dz = z; const body = Math.exp(-((dx * dx) / 0.09 + ((dz - 1.75) ** 2) / 0.5)) ** 0.6; return [NZ[0] + x, DY + 0.02 + 0.3 * body + 0.02 * Math.sin(x * 9 + z * 7), NZ[1] - 1.9 + z]; });
  }
  // exosuits
  const suits = (opts.suits || []).map(([x, z, yaw]) => { const s = exosuit(scene); s.root.position.set(x, DY, z); s.root.rotation.y = yaw; s.set(EXO.idle); return s; });
  // cage rows on the -z half of the deck, away from the crater (same layout c6 proposed)
  const cages = []; if (opts.cages !== false) { for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { const c = cage(scene); c.root.position.set(6 + i * 3.0, DY, -20 + j * 3.4); cages.push(c); }
    for (let i = 0; i < 4; i++) { const c = cage(scene); c.root.position.set(i * 3.0, DY, -10.2); c.root.rotation.y = Math.PI; cages.push(c); } }
  const update = (t, camera) => { G.uTime.value = 50 + t; camera.updateMatrixWorld(); W.sea.follow(camera); if (C) C.update(t + 9, 1, 6, camera); };
  return { W, C, DY, nalu, net, suits, cages, rail, NZ, update };
}

export const NALU = {
  // lying flat on the chest, right arm stretched overhead toward the rail, left arm along the body, head turned to his left
  faceDown: { neck: [0, 0.0, 0], head: [0.1, 0.9, 0], shR: [-2.9, 0, -0.15], elR: [-0.1, 0, 0], shL: [0.15, 0, 0.35], elL: [-0.3, 0, 0], hipL: [0.05, 0, 0.06], hipR: [0, 0, -0.08], knL: [0.15, 0, 0], anL: [0.9, 0, 0], anR: [0.9, 0, 0] },
  onBack: { head: [0.15, 0.25, 0], shR: [0.2, 0, -0.35], elR: [-0.3, 0, 0], shL: [0.1, 0, 0.3], elL: [-0.2, 0, 0], knL: [0.2, 0, 0], hipL: [-0.15, 0, 0.05], anL: [-0.6, 0, 0], anR: [-0.6, 0, 0] },
};

/** Kirito kneeling on the right knee beside something at +z (local), u = 0 standing .. 1 down; reach = 0..1 right hand down to the deck */
export function kKneel(u, reach = 0) {
  const L = (a, b) => a + (b - a) * u, R = (a, b) => a + (b - a) * reach;
  return { hipL: [L(0, -1.45), 0, L(0, -0.1)], knL: [L(0.12, 1.55), 0, 0], anL: [L(0, -0.1), 0, 0],
    hipR: [L(0, -0.05), 0, L(0, 0.08)], knR: [L(0.12, 1.75), 0, 0], anR: [L(0, 0.75), 0, 0], toeR: [L(0, -0.6), 0, 0],
    spine: [L(0, 0.25) + R(0, 0.2), 0, 0], chest: [L(0, 0.1), 0, 0], neck: [L(0, 0.1), 0, 0], head: [L(0, 0.25), 0, 0],
    shL: [L(0, -0.35), 0, 0.12], elL: [L(0.12, -0.9), 0, 0],
    shR: [L(0, -0.2) + R(0, -0.55), 0, R(0, 0.15)], elR: [L(0.12, -0.2) + R(0, 0.0), 0, 0], wrR: [R(0, 0.3), 0, 0] };
}

/** Kirito walk cycle (phase ph radians, amp 0..1) on top of a base pose. Calm, heavy, unhurried. */
export function kWalk(base, ph, amp = 1) {
  const s = Math.sin(ph), c = Math.cos(ph), P = Object.assign({}, base);
  P.hipL = [-0.42 * s * amp, 0, -0.03]; P.hipR = [0.42 * s * amp, 0, 0.03];
  P.knL = [0.1 + 0.75 * Math.max(0, c) * amp, 0, 0]; P.knR = [0.1 + 0.75 * Math.max(0, -c) * amp, 0, 0];
  P.anL = [-0.15 * s * amp, 0, 0]; P.anR = [0.15 * s * amp, 0, 0];
  P.shL = [0.28 * s * amp, 0, 0.08]; P.shR = [-0.28 * s * amp, 0, -0.08]; P.elL = [-0.25, 0, 0]; P.elR = [-0.25, 0, 0];
  P.spine = [0.04, 0.06 * s * amp, 0]; P.chest = [0, -0.05 * s * amp, 0];
  return P;
}

/** near-lens rain streaks (from hook_s28): returns step(t, camera) */
export function lensRain(E, n = 70, seed = 7) {
  const r = K.rnd(seed), RN = E.addParticles(n, { col: '#c9d6ea', stretch: 1 }), rn = [];
  for (let i = 0; i < n; i++) rn.push([(r() < 0.5 ? -1 : 1) * (0.5 + r() * 1.2), r() * 3, r() * 1.0, r(), 0.003 + r() * 0.004]);
  const fw = new THREE.Vector3();
  return (t, camera) => { const cp = camera.position; camera.getWorldDirection(fw);
    for (let i = 0; i < n; i++) { const q = rn[i], a = (t * 2.5 + q[3]) % 1; RN.pos[i * 3] = cp.x + fw.x * (0.6 + q[2]) + q[0]; RN.pos[i * 3 + 1] = cp.y + 1.5 - a * 3; RN.pos[i * 3 + 2] = cp.z + fw.z * (0.6 + q[2]) + q[0] * 0.3;
      RN.size[i] = q[4]; RN.alpha[i] = 0.35; RN.vel[i * 3] = -2; RN.vel[i * 3 + 1] = -14; RN.vel[i * 3 + 2] = 0; }
    RN.commit(); };
}
