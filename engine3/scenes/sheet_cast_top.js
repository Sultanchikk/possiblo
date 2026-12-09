// QA sheet: top views (overhead shots). node run.mjs sheet_cast_top out/sheet_top --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { stageBg } from '/scenes/lib/cast_sheet.js'; import { setCastLight } from '/scenes/lib/cast2d.js'; import { drawCastTop } from '/scenes/lib/cast_top.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => { stageBg(g, W, H, 0, H, 7, 6); setCastLight(true); const s = H * 0.035; g.fillStyle = 'rgba(236,228,244,0.9)'; g.font = `bold ${H * 0.022}px Helvetica`; g.textAlign = 'center';
    const items = [['Кирито стоит', { who: 'kirito', pose: 'stand', rot: 0 }], ['Кирито в стойке', { who: 'kirito', pose: 'guard', rot: 0.3, gloves: true }], ['Декс в стойке', { who: 'dex', outfit: 'fight', pose: 'guard', rot: Math.PI }], ['Декс бьёт', { who: 'dex', outfit: 'fight', pose: 'punch', rot: Math.PI - 0.2 }],
      ['Декс идёт', { who: 'dex', outfit: 'fight', pose: 'walk', rot: -1.2, phase: 0.25 }], ['судья', { who: 'referee', pose: 'stand', rot: 1.4 }], ['Нана', { who: 'nana', pose: 'stand', rot: -1.6 }]];
    items.forEach(([l, o], i) => { const cx = W * (0.07 + i * 0.143), cy = H * 0.25; drawCastTop(g, cx, cy, s, o); g.fillStyle = 'rgba(236,228,244,0.9)'; g.fillText(l, cx, H * 0.42); });
    const lie = [['Кирито на спине (c11_s014)', { who: 'kirito', pose: 'lie_back', rot: -Math.PI / 2 - 0.3, face: 'normal, sad, o', gloves: true }], ['Кирито лицом вниз (c11_s015)', { who: 'kirito', pose: 'lie_front', rot: -Math.PI / 2 + 0.4 }],
      ['Декс в нокауте (c12_s026f)', { who: 'dex', outfit: 'fight', pose: 'lie_back', rot: -Math.PI / 2 + 0.25, face: 'closed, level, o' }], ['Декс лицом вниз', { who: 'dex', outfit: 'fight', pose: 'lie_front', rot: Math.PI / 2 }]];
    lie.forEach(([l, o], i) => { const cx = W * (0.13 + i * 0.25), cy = H * 0.72; drawCastTop(g, cx, cy, s * 0.9, o); g.fillStyle = 'rgba(236,228,244,0.9)'; g.fillText(l, cx, H * 0.97); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
