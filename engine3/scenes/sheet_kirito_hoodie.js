// Design sheet v2: Kirito in the purple hoodie at finish quality (poses, kid, close-up).
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { drawHead, FACES } from '/scenes/lib/kirito2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.032}px Helvetica, Arial, sans-serif`; g.textAlign = 'center';
    const s = H * 0.074;
    const items = [[0.075, { pose: 'relaxed', face: 'level' }, 'спереди'], [0.225, { pose: 'relaxed', turn: 0.5, face: 'level' }, 'три четверти'], [0.37, { pose: 'relaxed', turn: 1, face: 'level' }, 'профиль'],
      [0.52, { pose: 'pocket', turn: -0.45, face: 'smile' }, 'руки в кармане'], [0.68, { pose: 'wave', face: 'smile' }, 'машет'], [0.87, { pose: 'relaxed', kid: true, turn: 0.5, face: 'smile' }, '10 лет']];
    for (const [fx, o, l] of items) { const cx = W * fx, top = H * 0.215 + (o.kid ? s * 2.05 : 0); g.fillStyle = '#2a2236'; g.fillText(l, cx, H * 0.08);
      g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, top + s * (o.kid ? 1 + 5.45 * 0.66 : 1 + 5.55 * 0.95 + 0.06), s * (o.kid ? 0.9 : 1.2), s * 0.16, 0, 0, 7); g.fill();
      drawKiritoHoodie(g, cx, top, s, Object.assign({ bottom: 'pants' }, o)); }
    const em = [['level', 'спокоен'], ['smile', 'улыбка'], ['determined', 'решимость'], ['sad', 'грусть'], ['shock', 'шок'], ['angry', 'ярость']];
    g.font = `${H * 0.024}px Helvetica, Arial, sans-serif`;
    em.forEach(([f, l], i) => { const cx = W * (0.1 + i * 0.16), cy = H * 0.82; drawHead(g, cx, cy, H * 0.06, FACES[f]); g.fillStyle = '#2a2236'; g.textAlign = "center"; g.fillText(l, cx, cy + H * 0.1); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
