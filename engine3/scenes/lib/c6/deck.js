// c6 flagship deck = the hook platform (rig.js via hookworld) + fleet.js dressing: cage rows with prisoners, exosuits, guards,
// escort ships on the horizon, the net zone by the +z rail at x = -6.
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import * as F from '/scenes/lib/fleet.js'; import * as P from '/scenes/lib/people.js'; import { SHIPS } from '/scenes/lib/c6/under.js'; const { THREE } = K;
// background prisoner: people.js worker with bare brown skin and no hard hat (PLACEHOLDER until lib/tribe.js lands)
export function prisoner(scene, seed = 1) {
  const r = K.rnd(seed); const sk = ['#835a40', '#7a523a', '#8e6246'][Math.floor(r() * 3)];
  const M = P.crewMats(); M.slicker = K.toon(sk, '#3d251b', { mid: '#5e3f2e', edge: 0.5 }); M.trousers = K.toon('#5a4632', '#2a2018'); M.boots = K.toon(sk, '#3d251b'); M.face = K.toon(sk, '#3d251b'); M.helmet = K.toon('#1c1512', '#0a0706'); M.reflect = M.slicker;
  const w = P.worker(M); scene.add(w.root); w.root.traverse(o => { if (o.isMesh && o.geometry.type === 'CylinderGeometry' && o.geometry.parameters.height < 0.03) o.visible = false; }); return w;
}
export function deck(E, opts = {}) {
  const { scene } = E; const FM = F.mats(); let dress = null, lamps = [];
  const W = world(E, { ...opts, extra: (M, R) => { dress = F.deckDressing({ R }, FM, opts.cages || {}); for (const [x, z, y, l] of SHIPS) lamps = lamps.concat(F.ship(FM, { pos: [x, 0, z], yaw: y, len: l })); } });
  E.addHalos(lamps, { size: 3, minPx: 5, col: '#ffd59a', intensity: 0.7 });
  const DY = dress.deckTop, r = K.rnd(66);
  // prisoners in the cages: 1-3 each, sitting/standing, some gripping bars
  const pris = []; if (opts.prisoners !== false) dress.slots.forEach((s, i) => { if ((opts.skip || []).includes(i)) return; const n = 1 + (i % 3 === 0 ? 2 : i % 2); for (let j = 0; j < n; j++) { const w = prisoner(scene, 100 + i * 5 + j); w.root.position.set(s[0] - 0.6 + j * 0.6, s[1] + (j === 1 ? -0.35 : 0), s[2] + (r() - 0.5) * 0.8); w.root.rotation.y = (r() - 0.5) * 1.2;
    w.set(j === 1 ? { lean: 0.5, legL: -1.4, legR: -1.3, armL: -0.6, armR: -0.6, elbL: -1.2, elbR: -1.2, headX: 0.4 } : { armL: -2.6 + r() * 0.4, armR: -0.3, elbL: -0.3, elbR: -0.4, headX: -0.1 }); pris.push(w); } });
  const exos = (opts.exos || [[12, -27, 0.3], [15, -18, -0.6], [-4, 16, 2.6]]).map(([x, z, yaw]) => { const e = F.exosuit(scene, FM); e.root.position.set(x, DY, z); e.root.rotation.y = yaw; e.set(F.EXO.idle); return e; });
  const guards = (opts.guards || [[11, -23, -1.4], [19, -24, 1.2], [10.5, -15, -1.8], [-2, 27, 2.8], [-10, 28, 3.4]]).map(([x, z, yaw]) => { const g = F.guard(scene); g.root.position.set(x, DY, z); g.root.rotation.y = yaw; g.set({ armL: -0.9, armR: -0.6, elbL: -1.3, elbR: -1.4 }); return g; });
  return { W, FM, dress, DY, exos, guards, pris, rail: dress.rail };
}
