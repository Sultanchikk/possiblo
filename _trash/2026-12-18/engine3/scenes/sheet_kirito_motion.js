// Walk cycle + sitting poses for 2D hoodie Kirito.  frames: 1 -> sheet; with --frames 0:47 the right panel animates a walk loop.
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js';
const BG = (g, W, H) => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H); };
const shadow = (g, cx, gy, w) => { g.save(); g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, gy, w, w * 0.14, 0, 0, 7); g.fill(); g.restore(); };
const box = (g, x0, y0, w, h) => { g.save(); g.fillStyle = '#8a7a9e'; g.strokeStyle = '#0d0814'; g.lineWidth = h * 0.04; g.beginPath(); g.roundRect(x0, y0, w, h, h * 0.06); g.fill(); g.stroke();
  g.fillStyle = '#a796bb'; g.fillRect(x0 + g.lineWidth, y0 + g.lineWidth, w - 2 * g.lineWidth, h * 0.14); g.restore(); };
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const drawAll = t => (g, W, H) => { BG(g, W, H); g.fillStyle = '#2a2236'; g.textAlign = 'center'; g.font = `bold ${H * 0.028}px Helvetica, Arial, sans-serif`;
    const s = H * 0.045, gy = H * 0.47, b = 0.95, foot = 1 + 5.55 * b;  // standing: feet at y + s*foot
    g.fillText('походка: цикл из 6 фаз (профиль)', W * 0.3, H * 0.05);
    for (let i = 0; i < 6; i++) { const cx = W * (0.07 + i * 0.09); shadow(g, cx, gy, s * 1.1); drawKiritoHoodie(g, cx, gy - foot * s, s, { pose: 'walk', phase: i / 6, turn: 1, bottom: 'pants' }); }
    g.fillText('шаг в 3/4', W * 0.72, H * 0.05);
    { const cx = W * 0.72; shadow(g, cx, gy, s * 1.3); drawKiritoHoodie(g, cx, gy - foot * s, s, { pose: 'walk', phase: 0.25, turn: 0.55, bottom: 'pants' }); }
    g.fillText('шаг спереди', W * 0.88, H * 0.05);
    { const cx = W * 0.88; shadow(g, cx, gy, s * 1.3); drawKiritoHoodie(g, cx, gy - foot * s, s, { pose: 'walk', phase: 0.25, turn: 0, bottom: 'pants' }); }
    // sitting row: seat top at hip height
    const s2 = H * 0.06, gy2 = H * 0.95; g.fillText('сидит (профиль)', W * 0.17, H * 0.55); g.fillText('сидит (3/4)', W * 0.45, H * 0.55); g.fillText('сидит расслабленно', W * 0.7, H * 0.55);
    const sit = (cx, o, sc) => { const bb = o.kid ? 0.66 : 0.95, hip = 1 + 2.2 * bb, LS = 1.25 * bb, sole = (o.kid ? 0.35 : 0.45) * bb, LT = 1.65 * bb;
      const yTop = gy2 - (hip + Math.cos(1.48) * LT + LS + sole) * sc; const seatY = yTop + (hip + 0.3) * sc;
      box(g, cx - sc * 1.0 - (o.turn > 0 ? sc * 0.4 : 0), seatY, sc * 1.9, gy2 - seatY); shadow(g, cx + sc * 0.6, gy2, sc * 1.6);
      drawKiritoHoodie(g, cx, yTop, sc, Object.assign({ pose: 'sit', bottom: 'pants' }, o)); };
    sit(W * 0.17, { turn: 1, face: 'level' }, s2); sit(W * 0.45, { turn: 0.5, face: 'smile' }, s2); sit(W * 0.7, { turn: 0.7, pose: 'sitRelax', face: 'level' }, s2);
    // animated walk loop panel
    g.fillText('цикл (видео)', W * 0.89, H * 0.55); { const cx = W * 0.89; shadow(g, cx, gy2, s2 * 1.1); drawKiritoHoodie(g, cx, gy2 - foot * s2 * 0.85, s2 * 0.85, { pose: 'walk', phase: (t % 24) / 24, turn: 1, bottom: 'pants' }); }
  };
  const C = card(scene, 16, HM, drawAll(0), { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 48, update(f) { C.userData.redraw(drawAll(f)); } };
}
