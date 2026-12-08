// c6 flagship deck = the hook platform (rig.js via hookworld) + fleet.js dressing: cage rows with prisoners, exosuits, guards,
// escort ships on the horizon, the net zone by the +z rail at x = -6.
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import * as F from '/scenes/lib/fleet.js'; import { crowd, POSES as TP } from '/scenes/lib/tribe.js'; import { SHIPS } from '/scenes/lib/c6/under.js'; const { THREE } = K;
export function deck(E, opts = {}) {
  const { scene } = E; let lamps = [];
  const W = world(E, opts); const dress = F.flagship(scene, opts.cages || {}); for (const [x, z, y, l] of SHIPS) lamps = lamps.concat(F.escort(scene, { pos: [x, 0, z], yaw: y, len: l }).lamps);
  E.addHalos(lamps, { size: 3, minPx: 5, col: '#ffd59a', intensity: 0.7 });
  const DY = dress.deckTop, r = K.rnd(66);
  // prisoners in the cages (lib/tribe.js crowd): 1-3 each; one grips the bars with a raised arm, one sits, the rest stand
  const spots = []; if (opts.prisoners !== false) dress.slots.forEach((s, i) => { if ((opts.skip || []).includes(i)) return; const n = 1 + (i % 3 === 0 ? 2 : i % 2);
    for (let j = 0; j < n; j++) spots.push({ pos: [s[0] - 0.6 + j * 0.6, s[1], s[2] + (r() - 0.5) * 0.8], yaw: (r() - 0.5) * 1.2,
      pose: j === 1 ? TP.sitCross : Object.assign({}, TP.stand, { shL: [-2.5 + r() * 0.4, 0, 0.2], elL: [-0.3, 0, 0], head: [-0.1, 0, 0] }) }); });
  const pris = crowd(scene, spots.length, i => spots[i]);
  const exos = (opts.exos || [[12, -27, 0.3], [15, -18, -0.6], [-4, 16, 2.6]]).map(([x, z, yaw]) => { const e = F.exosuit(scene); e.root.position.set(x, DY, z); e.root.rotation.y = yaw; e.set(F.EXO.idle); return e; });
  const guards = (opts.guards || [[11, -23, -1.4], [19, -24, 1.2], [10.5, -15, -1.8], [-2, 27, 2.8], [-10, 28, 3.4]]).map(([x, z, yaw]) => { const g = F.guard(scene); g.root.position.set(x, DY, z); g.root.rotation.y = yaw; g.set({ armL: -0.9, armR: -0.6, elbL: -1.3, elbR: -1.4 }); return g; });
  return { W, dress, DY, exos, guards, pris, rail: dress.rail };
}
