// c01_s008 (0.7 s) flash insert, this morning: a penlight clicks on, the beam blows the office to white, Kirito's eye open for the
// first time (the pupil snaps small), the eye chart soft behind. Last 0.3 s: hard cut back to his shut eyes in the ring.
import { stage, K } from '/scenes/c01/_c01.js';
import { rgrad, vgrad } from '/scenes/lib/flat2d.js';
export const SFX = [[0.0, "penlight_click", 0]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0);
  return { frames: 21, update(f) { const t = f / 30, office = t < 0.4;
    S.insert.show(office);
    if (office) S.insert.paint((g, W, H) => { const on = t >= 0.03, k = Math.min(1, t / 0.2);
      g.fillStyle = vgrad(g, 0, H, '#e9eef0', '#cfd8d6'); g.fillRect(0, 0, W, H);
      // eye chart, soft (out of focus) on the wall behind
      g.save(); g.filter = 'blur(10px)'; g.fillStyle = '#f7f7f2'; g.fillRect(W * 0.62, H * 0.06, W * 0.22, H * 0.62); g.fillStyle = '#222';
      const rows = ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D', 'E D F C Z P']; rows.forEach((r, i) => { g.font = `700 ${H * (0.11 - i * 0.015)}px sans-serif`; g.textAlign = 'center'; g.fillText(r, W * 0.73, H * (0.16 + i * 0.09)); });
      g.fillStyle = '#4a8a5a'; g.beginPath(); g.ellipse(W * 0.12, H * 0.78, W * 0.07, H * 0.2, 0, 0, 7); g.fill(); g.restore();   // the plant
      // Kirito's face, extreme close: dark skin of the rig, one eye open, the pupil snapping small in the beam
      const cx = W * 0.4, cy = H * 0.55; g.fillStyle = '#120d1c'; g.beginPath(); g.ellipse(cx - W * 0.1, cy + H * 0.1, W * 0.42, H * 0.8, 0, 0, 7); g.fill();
      g.fillStyle = '#f4f0fa'; g.beginPath(); g.ellipse(cx, cy, W * 0.11, H * 0.12 * (0.4 + 0.6 * Math.min(1, t / 0.08)), 0, 0, 7); g.fill();
      const pr = H * (0.07 - 0.04 * (on ? k : 0)); g.fillStyle = '#0a0612'; g.beginPath(); g.arc(cx + W * 0.012, cy, pr, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx - W * 0.015, cy - H * 0.03, H * 0.018, 0, 7); g.fill();
      g.strokeStyle = '#f4f0fa'; g.lineWidth = H * 0.018; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - W * 0.1, cy - H * 0.2); g.lineTo(cx + W * 0.1, cy - H * 0.24); g.stroke();   // brow raised
      // the doctor's gloved hand and penlight from the right, the beam
      g.save(); g.translate(W * 0.86, H * 0.6); g.rotate(-0.25); g.fillStyle = '#cfe0ea'; g.beginPath(); g.roundRect(-W * 0.02, -H * 0.12, W * 0.2, H * 0.24, H * 0.08); g.fill();
      g.fillStyle = '#2a2e3a'; g.fillRect(-W * 0.16, -H * 0.025, W * 0.17, H * 0.05); g.fillStyle = '#c9ced8'; g.fillRect(-W * 0.17, -H * 0.03, W * 0.02, H * 0.06); g.restore();
      if (on) { g.globalCompositeOperation = 'lighter'; g.fillStyle = rgrad(g, cx, cy, W * 0.45, `rgba(255,255,245,${0.9 * k})`, 'rgba(255,255,245,0)'); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
    });
    const eye = S.headPt('kirC', 0.52, -0.02);
    if (office) S.cam([0, 1.2, 3], [0, 1.2, 0], 40); else { S.cam([eye[0] - 0.02, eye[1] - 0.06, 0.5], [eye[0] - 0.01, eye[1], 0], 20); S.focus(eye); }
    S.screen.flash(office && t >= 0.03 && t < 0.1 ? 0.6 : !office && t < 0.44 ? 0.5 : 0);
    S.update(t);
  } };
}
