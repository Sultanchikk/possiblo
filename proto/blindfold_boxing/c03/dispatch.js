// ---------------------------------------------------------------- dispatcher + QA hook
function shotAt(t) { const f = Math.round(t * 30); for (const s of SHOTS) { const a = Math.round(s.T0 * 30); if (f >= a && f < a + s.n) return [s, (f - a) / 30]; } const s = SHOTS.at(-1); return [s, (s.n - 1) / 30]; }
function chapterFrame(t) {
  const [s, tl] = shotAt(t); LIT.on = true;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const fn = SHOT[s.id]; if (fn) fn(tl, s, t); else { g.fillStyle = '#300'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = '40px sans-serif'; g.fillText(s.id, 60, 120); }
}
function QA_FIGS(t) { QA_MODE = true; QA_REG = []; try { const [s, tl] = shotAt(t); const fn = SHOT[s.id]; if (fn) fn(tl, s, t); } finally { QA_MODE = false; } return QA_REG; }
