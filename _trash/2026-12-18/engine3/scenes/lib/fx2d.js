// Small meaning-carrying effects from the reference (docs/ANIMATION_STYLE.md §4), drawn on additive overlay cards that face the camera.
import { card } from '/scenes/lib/flat2d.js';

/** expanding thin ring (ripple) at a world point: call update(t) every frame; the ring lives from t0 for `dur` seconds */
export function ring(overlay, camera, pos, { t0 = 0, dur = 0.45, r1 = 1.2, col = '255,240,210', width = 0.022, rings = 2 } = {}) {
  const S = r1 * 2.3, c = card(overlay, S, S, () => {}, { pos, ppm: 420, overlay: true, opacity: 1 });
  const draw = u => (g, W, H) => { g.clearRect(0, 0, W, H); if (u <= 0 || u >= 1) return;
    for (let k = 0; k < rings; k++) { const v = u - k * 0.18; if (v <= 0) continue; const e = 1 - Math.pow(1 - v, 3), R = e * W * 0.43, a = (1 - v) * (k ? 0.5 : 0.95);
      g.strokeStyle = `rgba(${col},${a})`; g.lineWidth = Math.max(1.5, width * W * (1 - 0.6 * v)); g.beginPath(); g.arc(W / 2, H / 2, R, 0, 7); g.stroke(); } };
  return { card: c, update(t) { c.quaternion.copy(camera.quaternion); c.userData.redraw(draw((t - t0) / dur)); } };
}

/** sparkles (4-point stars) popping around a point for `dur` seconds */
export function sparkles(overlay, camera, pos, { t0 = 0, dur = 0.8, size = 0.9, n = 5, seed = 3 } = {}) {
  const c = card(overlay, size * 2, size * 2, () => {}, { pos, ppm: 300, overlay: true, opacity: 1 });
  const r = i => { const x = Math.sin(i * 91.7 + seed * 13.1) * 43758.5; return x - Math.floor(x); };
  const draw = u => (g, W, H) => { g.clearRect(0, 0, W, H); if (u <= 0 || u >= 1) return;
    for (let i = 0; i < n; i++) { const d = r(i) * 0.3, v = (u - d) / 0.6; if (v <= 0 || v >= 1) continue; const x = W * (0.15 + 0.7 * r(i + 10)), y = H * (0.15 + 0.7 * r(i + 20)), s = W * 0.06 * Math.sin(v * Math.PI);
      g.fillStyle = `rgba(255,246,220,${Math.sin(v * Math.PI)})`; g.beginPath(); g.moveTo(x, y - s * 1.6); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s * 1.6); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s * 1.6); g.fill(); } };
  return { card: c, update(t) { c.quaternion.copy(camera.quaternion); c.userData.redraw(draw((t - t0) / dur)); } };
}

/** text that pops in with an overshoot and fades (rep counters, small labels): call update(t) */
export function popText(overlay, camera, pos, text, { t0 = 0, dur = 0.7, size = 0.35, col = '255,248,232' } = {}) {
  const c = card(overlay, size * 2, size * 2, () => {}, { pos, ppm: 400, overlay: true, opacity: 1 });
  const draw = u => (g, W, H) => { g.clearRect(0, 0, W, H); if (u <= 0 || u >= 1) return; const k = Math.min(1, u / 0.25), sc = 0.6 + 0.55 * k - 0.15 * Math.max(0, (u - 0.25) / 0.2) * (u < 0.45 ? 1 : 0) - (u >= 0.45 ? 0.15 : 0);
    const a = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3; g.save(); g.translate(W / 2, H / 2 - u * H * 0.12); g.scale(sc, sc); g.font = `900 ${W * 0.55}px Helvetica, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = W * 0.05; g.strokeStyle = `rgba(20,12,30,${a * 0.9})`; g.strokeText(text, 0, 0); g.fillStyle = `rgba(${col},${a})`; g.fillText(text, 0, 0); g.restore(); };
  return { card: c, update(t) { c.quaternion.copy(camera.quaternion); c.userData.redraw(draw((t - t0) / dur)); } };
}
