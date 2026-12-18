// Check sheet: characters seen from straight above (lib/topview2d.js) on a ring canvas under a hard top light.
import { card } from '/scenes/lib/flat2d.js'; import { drawTop } from '/scenes/lib/topview2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const draw = (g, W, H) => { g.fillStyle = '#d8d3dc'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.03}px Helvetica`; g.textAlign = 'center';
    const s = H * 0.05; const items = [['relaxed', {}], ['guard', {}], ['jab', {}], ['cross', {}], ['walk', { phase: 0.25 }], ['sweep', {}], ['skip', {}]];
    items.forEach(([p, o], i) => { const cx = W * (0.08 + i * 0.135), cy = H * 0.3; g.fillText(p, cx, H * 0.1); drawTop(g, cx, cy, s, { pose: p, heading: -Math.PI / 2, glove: i > 0 && i < 4 ? '#b3121c' : null, ...o }); });
    g.fillText('lie (back)', W * 0.3, H * 0.6); drawTop(g, W * 0.42, H * 0.75, s, { pose: 'lie', heading: 0, glove: '#3a2466' });
    g.fillText('lie_down (face down)', W * 0.72, H * 0.6); drawTop(g, W * 0.86, H * 0.75, s, { pose: 'lie_down', heading: 0, glove: '#3a2466', armsOut: true }); };
  card(scene, 16, HM, draw, { pos: [0, 0, 0], ppm: 120 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
