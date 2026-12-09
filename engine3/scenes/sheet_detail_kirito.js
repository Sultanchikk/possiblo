// QA: Kirito's finish at close-up size (detail layer). node run.mjs sheet_detail_kirito out/sheet_detail_kirito --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { stageBg } from '/scenes/lib/cast_sheet.js'; import { setCastLight } from '/scenes/lib/cast2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => { stageBg(g, W, H, 0, H, 7, 6); setCastLight(true); const s = H * 0.125;
    [[0, false], [0.5, false], [0.5, true], [-0.6, false]].forEach(([t, nod], i) => drawKiritoHoodie(g, W * (0.13 + i * 0.25), H * 0.12, s, { turn: t, bottom: 'pants', detail: !nod, pose: i === 3 ? 'pocket' : 'relaxed' }));
    g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `bold ${H * 0.025}px Helvetica`; g.textAlign = 'center'; ['детали', 'детали 3/4', 'без деталей (было)', 'карман'].forEach((t, i) => g.fillText(t, W * (0.13 + i * 0.25), H * 0.99));
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
