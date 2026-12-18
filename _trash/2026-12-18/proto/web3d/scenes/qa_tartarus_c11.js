// Motion + collision QA for tartarus_c11: node render3d.mjs qa_tartarus_c11 --stills <dir> 0  -> prints the problems (merged ranges)
//#include scenes/tartarus_c11.js
{ const R0F = window.renderFrame; window.renderFrame = t => {
  const ev = window.QA(0, 62.47, 15, globalThis.QA_ONLY || null), groups = {};
  for (const [t2, id, type, who, part, v] of ev) { const k = id + ' ' + type + ' ' + who + ' ' + part; const G = groups[k] || (groups[k] = { from: t2, to: t2, n: 0, max: 0 }); G.to = t2; G.n++; G.max = Math.max(G.max, v); }
  const keys = Object.keys(groups); console.log('QA ' + (keys.length ? keys.length + ' problem groups' : 'NO PROBLEMS FOUND'));
  for (const k of keys) { const G = groups[k]; console.log('QA', k, G.from.toFixed(2) + '-' + G.to.toFixed(2), 'n=' + G.n, 'max=' + G.max.toFixed(3)); }
  R0F(t);
}; }
