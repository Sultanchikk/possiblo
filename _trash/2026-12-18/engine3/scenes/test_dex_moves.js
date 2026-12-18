import { card } from '/scenes/lib/flat2d.js'; import { drawCast } from '/scenes/lib/cast2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { act } from '/scenes/lib/moves2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const D = act([[0, 'guard'], [0.5, 'right_hand', { stay: true }]]), Kk = act([[0, 'guard'], [0.5, 'slip', { stay: true }]]);
  const draw = (g, W, H) => { g.fillStyle = '#cfc6dc'; g.fillRect(0, 0, W, H); const s = H * 0.06, foot = 1 + 5.55 * 0.95;
    [0, 0.3, 0.6, 1.2].forEach((t, i) => { const cx = W * (0.13 + i * 0.25), gy = H * 0.92;
      drawKiritoHoodie(g, cx - 1.6 * s, gy - foot * s, s, { bottom: 'pants', glove: '#3a2466', ...Kk.at(t), turn: 0.9, face: 'level', faceOver: { blink: true } });
      drawCast(g, cx + 1.9 * s, gy - foot * s, s, { who: 'dex', outfit: 'fight', face: 'rage, frown, teeth', ...D.at(t), turn: -0.9 + D.at(t).turn }); }); };
  card(scene, 16, HM, draw, { pos: [0, 0, 0], ppm: 120 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
