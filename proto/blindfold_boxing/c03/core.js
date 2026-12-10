// =================== c03 core: shot helpers (copied from c02/shots.js infra) ===================
// Chunk 3, 'Five years': the hospital, the landlord's letter at the gym, home at night, school, the gym after closing.
// Still the flashback (13 years old): the same warm, slightly faded grade as c02 unless a shot says otherwise.

let QA_MODE = false, QA_REG = [];
function reg(shot, list, o = {}) { if (!QA_MODE) return false; for (const [who, F] of list) QA_REG.push(Object.assign({ who, shot, X: F.x, Y: F.y, S: F.s }, F, typeof o === 'function' ? o(who) : o)); return true; }
const camTo = c => Object.assign(CAM, { x: 960, y: 540, z: 1, rot: 0, sx: 0, sy: 0 }, c);
const camLerp = (a, b, u) => camTo({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), rot: lerp(a.rot || 0, b.rot || 0, u) });
function handheld(tl, amt, seed = 3) { CAM.sx += (Math.sin(tl * 2.3 + seed) + 0.5 * Math.sin(tl * 5.1 + seed * 2)) * amt; CAM.sy += (Math.cos(tl * 1.9 + seed) + 0.5 * Math.sin(tl * 4.3)) * amt * 0.7; }
function drawFigs(ctx, figs, st, o = {}) {
  return litFigures(ctx, figs.map(F => ({
    draw: c => { if (F.screen) c.setTransform(1, 0, 0, 1, 0, 0); else camSet(c, F.par ?? 1); drawFig(c, F, F.st ?? st); if (F.after) F.after(c); },
    z: (F.screen ? 1 : CAM.z) * F.s / 400, foot: (F.noFoot || F.screen) ? null : worldToScreen(F.x, F.y, F.par ?? 1),
    blur: F.blur, k: F.lk, alpha: F.alpha, shadow: F.shadow, ao: F.ao })), o);
}
const W2S = (p, f = 1) => worldToScreen(p.x, p.y, f);
// flashback grade: warm, a touch faded, soft vignette (five years earlier)
function finish(tl, T, o = {}) { grade(g, T);
  if (o.flash !== false) { g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,196,140,.22)'; g.fillRect(0, 0, W, H); g.restore(); }
  letterbox(); }

const SHOT = {};
