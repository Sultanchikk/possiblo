// c02 gym shots (s004..s018): see shots.js for the shared helpers
// probe
const sgAt = (x, z, ring) => gymInPlace(x, z, ring);
function sgFig(who, x, z, q, o = {}, ring = false) { const p = sgAt(x, z, ring); const F = townFig(who, p.x, p.y, SA * p.k, q, o); F.par = p.par; return F; }
SHOT.c02_s004 = (tl, sh, T) => {
  const mood = 'evening'; gymInLight({ mood });
  camTo({ x: 960, y: 560, z: 1 });
  const K = sgFig('kirito13', 780, 350, {}); const N = nanaFig(0, 0, 1, { back: true }); const p = sgAt(1070, 0); Object.assign(N, { x: p.x, y: p.y, s: SA * 0.76 * p.k, par: p.par });
  const O = OLD.map((w, i) => sgFig(w, -250 + i * 200, 150 + i * 60, {}));
  if (reg('s004', [])) return;
  gymInBG(g, T, { mood }); drawFigs(g, [...O, K, N], T); gymInFG(g, T, { mood }); finish(tl, T);
};
