// c01_s018 (1.4 s) ringside behind the ropes, close on a tiny wrinkled hand on the bottom rope, a frayed black wrap tied around the
// wrist; the crowd far away as if through water. Focus racks from the hand to Kirito's feet in the ring beyond.
import { stage, ease, K } from '/scenes/c01/_c01.js';
import { card, vgrad } from '/scenes/lib/flat2d.js';
export const SFX = [[0.0, "crowd_through_water", -6]];
function hand(g, W, H, t) { const m = W, r = K.rnd(3); g.clearRect(0, 0, W, H);
  g.save(); g.translate(W * 0.5, H * 0.58);
  // forearm and the black wrap (frayed threads), then the small hand curled over the rope from above
  g.fillStyle = '#16121e'; g.beginPath(); g.moveTo(-m * 0.5, -m * 0.12); g.quadraticCurveTo(-m * 0.25, -m * 0.2, -m * 0.08, -m * 0.12); g.lineTo(-m * 0.08, m * 0.02); g.quadraticCurveTo(-m * 0.3, m * 0.0, -m * 0.5, m * 0.06); g.fill();
  g.fillStyle = '#0a090d'; g.beginPath(); g.roundRect(-m * 0.27, -m * 0.17, m * 0.13, m * 0.19, m * 0.02); g.fill(); g.strokeStyle = 'rgba(150,150,170,0.5)'; g.lineWidth = m * 0.004;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-m * 0.26 + i * m * 0.025, -m * 0.16); g.lineTo(-m * 0.255 + i * m * 0.026, m * 0.01); g.stroke(); }
  g.strokeStyle = '#0a090d'; g.lineWidth = m * 0.006; for (let i = 0; i < 6; i++) { const x = -m * 0.2 + r() * m * 0.06, y = m * 0.02; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * m * 0.04, y + m * 0.03, x + (r() - 0.5) * m * 0.05, y + m * (0.04 + r() * 0.03) + Math.sin(t * 3 + i) * m * 0.003); g.stroke(); }
  g.fillStyle = '#1c1726'; g.beginPath(); g.moveTo(-m * 0.1, -m * 0.13); g.quadraticCurveTo(m * 0.06, -m * 0.17, m * 0.12, -m * 0.06); g.quadraticCurveTo(m * 0.14, m * 0.06, m * 0.06, m * 0.08); g.lineTo(-m * 0.1, m * 0.03); g.closePath(); g.fill();
  g.strokeStyle = '#05040a'; g.lineWidth = m * 0.008; g.stroke();
  g.strokeStyle = 'rgba(230,225,240,0.75)'; g.lineWidth = m * 0.004; g.lineCap = 'round';   // knuckle wrinkles, finger lines, a rim of top light
  for (const [x, y] of [[0.0, -0.1], [0.04, -0.08], [0.08, -0.05]]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(m * x, m * (y + k * 0.008), m * 0.012, 3.6, 5.6); g.stroke(); }
  for (const x of [0.03, 0.065, 0.095]) { g.beginPath(); g.moveTo(m * x, -m * 0.02); g.lineTo(m * (x + 0.005), m * 0.07); g.stroke(); }
  g.strokeStyle = 'rgba(255,250,240,0.9)'; g.lineWidth = m * 0.006; g.beginPath(); g.moveTo(-m * 0.08, -m * 0.135); g.quadraticCurveTo(m * 0.06, -m * 0.17, m * 0.115, -m * 0.07); g.stroke();
  g.restore(); }
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false, nana: true }); S.phase(1.85, {}, { dx: -0.25 }); S.hair = 1; S.kir.set({}, true); S.drops.at(0.3);
  const HP = [-1.32, 0.47, 2.86], h = card(E.scene, 0.26, 0.2, (g, W, H) => hand(g, W, H, 0), { pos: HP, ppm: 2400 });
  return { frames: 42, update(f) { const t = f / 30, cam = [-1.5 + 0.015 * t, 0.56, 3.36];
    S.cam(cam, [-0.75, 0.25, 1.6], 32); h.quaternion.copy(E.camera.quaternion); h.userData.redraw((g, W, H) => hand(g, W, H, t));
    const r = ease(Math.max(0, Math.min(1, (t - 0.55) / 0.45))); S.focus(r < 0.5 ? HP : [-0.35, 0.15, 0]);
    S.update(t);
  } };
}
