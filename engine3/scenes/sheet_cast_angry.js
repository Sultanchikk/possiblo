// QA: angry mouths on the cast heads. node run.mjs sheet_cast_angry out/sheet_angry --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { stageBg } from '/scenes/lib/cast_sheet.js'; import { setCastLight } from '/scenes/lib/cast2d.js'; import { drawCast, castHead } from '/scenes/lib/cast2d.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => { stageBg(g, W, H, 0, H, 7, 6); setCastLight(true);
    const mouths = ['rage, frown, teeth', 'normal, frown, snarl', 'rage, frown, grim', 'rage, raised, shout', 'normal, frown, grim'], who = [['kirito', {}], ['dex', { outfit: 'street' }]];
    who.forEach(([w, ex], r) => mouths.forEach((m, i) => { const O = Object.assign({ who: w, turn: 0.15, face: m }, ex), cx = W * (0.1 + i * 0.2), cy = H * (0.28 + r * 0.45), s = H * 0.13;
      const hd = castHead(cx, cy, s, O), k = s / hd.r; g.save(); g.beginPath(); g.rect(cx - W * 0.095, cy - s * 1.6, W * 0.19, s * 2.75); g.clip(); drawCast(g, cx, cy + (cy - hd.y) * k, s * k, O); g.restore();
      g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `bold ${H * 0.024}px Helvetica`; g.textAlign = 'center'; g.fillText(m, cx, cy + s * 1.5); }));
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
