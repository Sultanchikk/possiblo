// Mouth style options: rows = style, columns = emotions (+ 3/4).
import { card } from '/scenes/lib/flat2d.js'; import { drawHead, FACES } from '/scenes/lib/kirito2d.js';
const STY = [['line', 'A  сейчас (тонкая черта)'], ['wide', 'B  широкая черта'], ['chin', 'C  широкая + подбородок'], ['lens', 'D  белые формы'], ['open', 'E  открытый рот']];
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.font = `bold ${H * 0.024}px Helvetica, Arial, sans-serif`; g.fillStyle = '#2a2236';
    const cols = [['спокоен', 'level', {}, 0], ['ухмылка', 'smile', {}, 0], ['улыбка', 'smile', { mouth: 'smile', cut: -0.02 }, 0], ['грусть', 'sad', {}, 0], ['шок', 'shock', {}, 0], ['ярость', 'angry', {}, 0], ['3/4', 'level', {}, 0.5]];
    g.textAlign = 'center'; cols.forEach(([l], j) => g.fillText(l, W * (0.27 + j * 0.108), H * 0.05));
    const r = H * 0.068;
    STY.forEach(([ms, label], i) => { const cy = H * (0.15 + i * 0.185); g.textAlign = 'left'; g.fillStyle = '#2a2236'; g.fillText(label, W * 0.015, cy + H * 0.01);
      cols.forEach(([, f, o, t], j) => drawHead(g, W * (0.27 + j * 0.108), cy, r, Object.assign({}, FACES[f], o, { mouthStyle: ms }), { turn: t })); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
