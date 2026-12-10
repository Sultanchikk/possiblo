// =================== c04 stage: the gym at night (lead's gym_nana set), Kirito (13, gauze) and Nana sit on the front apron edge ===================
// Kirito 13 = 0.82 of the adult 400-px figure (as townFig 'kirito13'); Nana = nanaFig (0.76). Seats: front apron edge, z -185.
const KSIT = Object.assign({}, SITQ, { lean: 0.14, hFx: 0.13, hFy: -0.06, hBx: 0.17, hBy: -0.055, tilt: 0.02 });
const NSIT = Object.assign({}, SITQ, { lean: 0.05, hFx: 0.05, hFy: -0.08, hBx: 0.08, hBy: -0.075, tilt: 0.08, fFx: 0.22, fFy: 0.3, fBx: 0.25, fBy: 0.31 });
function kirSit(o = {}) { const q = Object.assign({}, KSIT, o.q || {}); const F = { kScale: 0.82, mir: false, pose: kidPose(q, o.p || {}) }; return Object.assign(placeFig(F, G4.KSEAT, G4.SEAT_Z, 810), o.F || {}); }
function nanaSit(o = {}) { const q = Object.assign({}, NSIT, o.q || {}); const p = spot(G4.NSEAT, G4.SEAT_Z, 810);
  return Object.assign(nanaF(p.x, p.y, 400 * p.k, Object.assign({ mir: true, emo: 'nanaShut' }, o, { q })), { par: p.par, footY: p.y }, o.F || {}); }
