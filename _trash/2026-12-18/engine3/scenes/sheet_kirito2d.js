// Design sheet: 2D Kirito variants + expressions (for the user to choose).
import * as K from '/core/kit.js'; import { card } from '/scenes/lib/flat2d.js'; import { drawHoodieKirito, drawHead, FACES } from '/scenes/lib/kirito2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false;
  const WM = 16, HM = 9;
  card(scene, WM, HM, (g, W, H) => {
    g.fillStyle = '#d6d2da'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.034}px Helvetica, Arial, sans-serif`;
    const s = H * 0.078, cols = [[{ bottom: 'shorts' }, 'A  худи + шорты, босой'], [{ bottom: 'pants' }, 'B  худи + штаны, кеды'], [{ bottom: 'shorts', badge: false }, 'C  без кольца на груди'], [{ bottom: 'shorts', kid: true, face: 'smile' }, 'D  10 лет']];
    cols.forEach(([o, label], i) => { const cx = W * (0.125 + i * 0.25); g.textAlign = 'center'; g.fillText(label, cx, H * 0.06);
      drawHoodieKirito(g, cx, H * 0.17 + (o.kid ? s * 1.9 : 0), s, Object.assign({ face: 'level' }, o)); });
    g.fillStyle = 'rgba(42,34,54,0.12)'; g.fillRect(0, H * 0.73, W, 2);
    g.fillStyle = '#2a2236'; g.textAlign = 'left'; g.fillText('Эмоции:', W * 0.02, H * 0.775);
    const faces = [['level', 'спокоен'], ['smile', 'улыбка'], ['determined', 'решимость'], ['sad', 'грусть'], ['shock', 'шок'], ['angry', 'ярость (только хук)']];
    faces.forEach(([f, l], i) => { const cx = W * (0.1 + i * 0.16), cy = H * 0.86, r = H * 0.06; g.save(); g.beginPath(); g.rect(cx - r * 1.6, cy - r * 1.3, r * 3.2, r * 2.45); g.clip();
      drawHead(g, cx, cy, r, FACES[f]); g.restore(); g.textAlign = 'center'; g.font = `${H * 0.024}px Helvetica, Arial, sans-serif`; g.fillText(l, cx, H * 0.985); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
