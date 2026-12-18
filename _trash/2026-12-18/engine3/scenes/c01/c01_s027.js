// c01_s027 (1.72 s) "She hasn't dropped the coin yet." Insert, hands only: the coin trembles a hair between thumb and finger;
// tilt down to the two coins on the cold steel step.
import { stage, ease, K } from '/scenes/c01/_c01.js';
import { drawCoin } from '/scenes/lib/set_arena.js'; import { rgrad, vgrad } from '/scenes/lib/flat2d.js';
export const SFX = [[0.0, "low_drone", -8]];
function plate(g, x, y, w, h) { g.fillStyle = vgrad(g, y, y + h, '#9aa0ad', '#4a4e5a'); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3;
  for (let i = 0; i * 46 < w; i++) for (let j = 0; j * 46 < h; j++) { const cx = x + i * 46 + (j % 2) * 23, cy = y + j * 46; g.beginPath(); g.moveTo(cx - 10, cy - 6); g.lineTo(cx + 10, cy + 6); g.stroke(); } }
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false });
  return { frames: 52, update(f) { const t = f / 30, u = ease(Math.max(0, Math.min(1, (t - 0.55) / 0.9)));
    S.insert.show(true); S.cam([0, 1.2, 3], [0, 1.2, 0], 40);
    S.insert.paint((g, W, H) => { const off = -u * H * 0.95; g.fillStyle = '#060509'; g.fillRect(0, 0, W, H); g.save(); g.translate(0, off);
      g.fillStyle = rgrad(g, W * 0.5, 0, H, 'rgba(255,248,235,0.18)', 'rgba(0,0,0,0)'); g.fillRect(0, 0, W, H);
      // the hand: small, dark, wrinkled, the coin between thumb and finger, trembling a hair
      const tr = Math.sin(t * 47) * H * 0.003, hx = W * 0.5, hy = H * 0.45;
      g.fillStyle = '#2a2338'; g.strokeStyle = 'rgba(235,230,245,0.85)'; g.beginPath(); g.ellipse(hx - W * 0.06, hy - H * 0.14, W * 0.12, H * 0.16, -0.3, 0, 7); g.fill(); g.lineWidth = H * 0.006; g.stroke();
      g.beginPath(); g.ellipse(hx + W * 0.025, hy + H * 0.02, W * 0.03, H * 0.075, 0.5, 0, 7); g.fillStyle = '#2a2338'; g.fill(); g.stroke();
      g.beginPath(); g.ellipse(hx - W * 0.03, hy + H * 0.05, W * 0.025, H * 0.07, -0.4, 0, 7); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(230,225,240,0.6)'; g.lineWidth = H * 0.004; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(hx - W * 0.07, hy - H * (0.2 - k * 0.025), W * 0.03, 3.5, 5.7); g.stroke(); }
      g.fillStyle = '#0a090d'; g.fillRect(hx - W * 0.2, hy - H * 0.45, W * 0.12, H * 0.2);   // the black wrap at the wrist
      drawCoin(g, hx + tr, hy + H * 0.1, H * 0.065, 1, 0.2); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.arc(hx + tr - H * 0.03, hy + H * 0.07, H * 0.008 * (1 + Math.sin(t * 6)), 0, 7); g.fill();
      // the step below: diamond plate, two coins lying
      plate(g, 0, H * 1.25, W, H * 0.8); drawCoin(g, W * 0.42, H * 1.55, H * 0.07, 2, 0.4); drawCoin(g, W * 0.58, H * 1.62, H * 0.07, 3, 1.3);
      g.restore(); });
    S.update(t);
  } };
}
