// Build comparison: earlier bulky vs slim.
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.textAlign = 'center'; g.font = `bold ${H * 0.032}px Helvetica, Arial, sans-serif`; const s = H * 0.085;
    [[0.13, { build: 'regular' }, 'было'], [0.32, {}, 'стройнее'], [0.55, { turn: 0.5 }, 'стройнее, 3/4'], [0.74, { turn: 1 }, 'стройнее, профиль'], [0.9, { pose: 'pocket', turn: -0.45, face: 'smile' }, '']].forEach(([fx, o, l]) => {
      const cx = W * fx, top = H * 0.2; g.fillStyle = '#2a2236'; g.fillText(l, cx, H * 0.08);
      g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, top + s * (1 + 5.55 * 0.95 + 0.06), s * 1.1, s * 0.16, 0, 0, 7); g.fill();
      drawKiritoHoodie(g, cx, top, s, Object.assign({ bottom: 'pants' }, o)); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
