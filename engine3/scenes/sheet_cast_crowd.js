// Design sheet: the arena crowd (lib/crowd2d.js) in its modes + ringside fans as full figures. Frames 0..59 animate (2 s).
// node run.mjs sheet_cast_crowd out/sheet_crowd --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { stageBg } from '/scenes/lib/cast_sheet.js'; import { setCastLight } from '/scenes/lib/cast2d.js'; import { drawCrowd } from '/scenes/lib/crowd2d.js'; import { drawCast, groundY } from '/scenes/lib/cast2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const draw = t => (g, W, H) => { stageBg(g, W, H, 0, H, 7, 6); setCastLight(true);
    const panes = [['ликует (cheer)', 'cheer'], ['замерли (frozen)', 'frozen'], ['шок (shock)', 'shock'], ['встали (stand)', 'stand']];
    panes.forEach(([lab, mode], i) => { const x = (i % 2) * W / 2 + 8, y = Math.floor(i / 2) * H * 0.36 + 40, w = W / 2 - 16, h = H * 0.36 - 50;
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); drawCrowd(g, w, h, { t, mode, seed: 3 + i, rows: 7, near: h / 13 }); g.restore();
      g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `bold ${H * 0.022}px Helvetica`; g.fillText(lab, x, y - 8); });
    // ringside: full figures (who: 'fan') in front of a mass
    const y0 = H * 0.75, h = H * 0.25; g.save(); g.beginPath(); g.rect(0, y0, W, h); g.clip(); g.translate(0, y0); drawCrowd(g, W, h, { t, mode: 'cheer', seed: 9, rows: 4, near: h / 14, noBg: false }); g.restore();
    const s = H * 0.03; for (let k = 0; k < 9; k++) { const cx = W * (0.06 + k * 0.11), cy = H * 0.84; drawCast(g, cx, cy, s, { who: 'fan', seed: k + 1, pose: k % 3 === 0 ? 'phone' : k % 3 === 1 ? 'wave' : 'fist', turn: (k % 2 ? 0.3 : -0.3), face: k % 2 ? 'normal, raised, shout' : 'happy, level, smile' }); }
    g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `bold ${H * 0.022}px Helvetica`; g.fillText('у ринга: фанаты целиком (who: fan, seed)', 8, y0 - 8); };
  const c = card(scene, 16, HM, draw(0), { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 60, update(f) { c.userData.redraw(draw(f / 30)); } };
}
