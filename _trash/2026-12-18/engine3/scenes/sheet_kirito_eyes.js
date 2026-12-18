// Eye style options: each row = one style, columns = calm front / determined / 3-4 view / profile / rage(D).
import { card } from '/scenes/lib/flat2d.js'; import { drawHead, FACES } from '/scenes/lib/kirito2d.js';
const STYLES = [['blade', 'A  сейчас (клинок)'], ['visor', 'B  визор (одна полоса)'], ['slit', 'C  щёлки'], ['round', 'D  круглые со срезом'], ['dot', 'E  точки со срезом']];
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c9c0d6'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.font = `bold ${H * 0.026}px Helvetica, Arial, sans-serif`; g.fillStyle = '#2a2236'; g.textAlign = 'center';
    const cols = [['спокоен', 'level', 0], ['решимость', 'determined', 0], ['3/4', 'level', 0.5], ['профиль', 'level', 1], ['ярость', 'angry', 0]];
    cols.forEach(([l], j) => g.fillText(l, W * (0.32 + j * 0.15), H * 0.05));
    const r = H * 0.072;
    STYLES.forEach(([st, label], i) => { const cy = H * (0.15 + i * 0.185); g.textAlign = 'left'; g.fillStyle = '#2a2236'; g.fillText(label, W * 0.02, cy + H * 0.01);
      cols.forEach(([, f, t], j) => drawHead(g, W * (0.32 + j * 0.15), cy, r, Object.assign({}, FACES[f], { style: st }), { turn: t })); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
