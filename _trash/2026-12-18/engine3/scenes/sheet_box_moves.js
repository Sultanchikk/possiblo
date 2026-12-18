// Boxing poses on the 2D rig (check sheet): guard, jab, cross, hook, cover, crouch; profile and 3/4; gloves.
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const draw = (g, W, H) => { g.fillStyle = '#cfc6dc'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2236'; g.textAlign = 'center'; g.font = `bold ${H * 0.026}px Helvetica`;
    const s = H * 0.045, foot = 1 + 5.55 * 0.95;
    const row = (gy, turn, lab) => [['guard', {}], ['jab', {}], ['cross', {}], ['hook', {}], ['cover', {}], ['guard', { crouch: 0.8, lean: 0.25 }], ['relaxed', {}]].forEach(([p, o], i) => {
      const cx = W * (0.08 + i * 0.135); g.fillText(p + (o.crouch ? '+crouch' : '') + ' ' + lab, cx, gy - foot * s - 1.6 * s);
      g.fillStyle = 'rgba(40,20,60,0.25)'; g.fillRect(cx - 2 * s, gy, 4 * s, 2); g.fillStyle = '#2a2236';
      drawKiritoHoodie(g, cx, gy - foot * s, s, { pose: p, turn, bottom: 'pants', glove: '#3a2466', face: 'level', ...o }); });
    row(H * 0.46, 1, 'profile'); row(H * 0.95, 0.55, '3/4'); };
  card(scene, 16, HM, draw, { pos: [0, 0, 0], ppm: 160 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
