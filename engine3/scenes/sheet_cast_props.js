// QA / design sheet: the film's hand props (lib/cast_props.js) lit like the reference (hero_one_inch: one warm key from the upper left, a cool bounce,
// a hard rim), laid on a dark ring canvas with contact shadows; below, the cast holding them under the same light.
// node run.mjs sheet_cast_props out/sheet_props --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { drawCast, groundY } from '/scenes/lib/cast2d.js'; import { drawProp, skipRope, skipRopeFront } from '/scenes/lib/cast_props.js';
import * as DET from '/scenes/lib/rig_detail.js'; import { stageBg } from '/scenes/lib/cast_sheet.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    stageBg(g, W, H, 0, H * 0.5, 7); stageBg(g, W, H, H * 0.5, H, 11);
    g.fillStyle = '#e8e0f0'; g.font = `bold ${H * 0.028}px Helvetica`; g.textAlign = 'left'; g.fillText('Предметы', W * 0.015, H * 0.035);
    const cap = (t, x, y) => { g.textAlign = 'center'; g.fillStyle = 'rgba(230,222,240,0.85)'; g.font = `${H * 0.015}px Helvetica`; g.fillText(t, x, y); };
    const s = H * 0.085;
    // [caption, prop, opts, half-height below the centre in s (so it sits on the base line), shadow half-width in s]
    const row1 = [['монета', 'coin', { size: 3.4 }, 0.41, 0.4], ['монета, реверс', 'coin', { size: 3.4, tails: true, glint: 0.5 }, 0.41, 0.4], ['монета наклон', 'coin', { size: 3.4, view: 'tilt', tilt: 0.65, spin: 0.6 }, 0.2, 0.45], ['монета ребро', 'coin', { size: 3.4, view: 'edge', glint: 0.4 }, 0.06, 0.45],
      ['бинт-повязка', 'wrap', { len: 1.6, sway: 0.08 }, 1.62, 0.2], ['бинт рулон', 'wrap', { form: 'roll' }, 0.2, 0.4], ['пояс', 'belt', { w: 2.0 }, 0.28, 1.1], ['радио', 'radio', { on: true }, 0.5, 0.85], ['конверт', 'envelope', {}, 0.35, 0.6], ['письмо', 'envelope', { open: true }, 0.35, 0.6]];
    const xs1 = [0.05, 0.13, 0.21, 0.29, 0.37, 0.45, 0.56, 0.7, 0.82, 0.93], b1 = H * 0.235;
    row1.forEach(([t, n, o, hh, sw], i) => { const x = W * xs1[i]; DET.contact(g, x, b1, s * sw * 1.3, s * 0.08, 0.8); drawProp(g, n, x, b1 - hh * s, s, o); cap(t, x, H * 0.27); });
    const row2 = [['фонарик', 'penlight', { on: true, beam: false, rot: -0.2 }, 0.04, 0.4, 1], ['планшет врача', 'clipboard', {}, 0.63, 0.5, 1], ['допуск 20/40', 'clipboard', { form: true }, 0.63, 0.5, 1], ['канифоль', 'rosin_box', { dust: 0.5 }, 0.25, 0.9, 1], ['пакет извести', 'powder_packet', { pour: 0.5, rot: 0.6 }, 0.4, 0.3, 1],
      ['капа', 'mouthguard', {}, 0.0, 0.45, 1.8], ['бинт мед.', 'bandage_roll', { len: 0.9 }, 0.9, 0.3, 1], ['наушник', 'earbud', { len: 0.9 }, 0.9, 0.15, 1.6], ['лапа', 'pad', {}, 0.7, 0.55, 1], ['ручка скакалки', 'rope_handle', { rot: 1.35 }, 0.1, 0.4, 1.8], ['трость', 'cane', { len: 1.5, rot: 0 }, 1.6, 0.25, 0.8]];
    const b2 = H * 0.455;
    row2.forEach(([t, n, o, hh, sw, k], i) => { const x = W * (0.045 + i * 0.0905); DET.contact(g, x, b2, s * sw * 1.3 * k, s * 0.08, 0.8); drawProp(g, n, x, b2 - hh * s * k, s * k, o); cap(t, x, H * 0.485); });
    // the cast holding them, same light
    g.fillStyle = 'rgba(230,222,240,0.85)'; g.textAlign = 'left'; g.font = `${H * 0.017}px Helvetica`; g.fillText('в руках (opts.hold / pads / gloves), свет light: true', W * 0.015, H * 0.53);
    const sc = H * 0.046, y = H * 0.61, gy = groundY(y, sc);
    const people = [
      ['Кирито: монета', { who: 'kirito', age: 18, pose: 'present', turn: 0.3, hold: { R: ['coin', { scale: 1.4, at: [0.1, 0.55] }] } }],
      ['Кирито: перчатки', { who: 'kirito', age: 18, pose: 'fist', turn: 0.5, gloves: true, face: 'normal, frown, flat, wrap' }],
      ['Кирито 13: метла', { who: 'kirito', age: 13, pose: 'relaxed', turn: -0.4, hold: { R: ['broom', { len: 3.4, at: [0, -1.2] }] } }],
      ['Кирито: бинт', { who: 'kirito', age: 15, pose: 'relaxed', turn: 0.4, hold: { R: ['wrap', { len: 1.4, sway: 0.4 }] }, face: 'bandaged' }],
      ['Нана: лапы', { who: 'nana', pose: 'fist', turn: 0.4, pads: true }],
      ['угловой: лапы', { who: 'cornerman', pose: 'fist', turn: -0.4, pads: true }],
      ['врач: фонарик', { who: 'doctor', pose: 'point', turn: -0.4, hold: { R: ['penlight', { on: true, rot: Math.PI }] } }],
      ['арендодатель: письмо', { who: 'dex_father', pose: 'present', turn: -0.4, phoneHand: false, hold: { R: ['envelope', { open: true }] } }],
      ['старик: трость', { who: 'old_boxer', n: 2, pose: 'relaxed', turn: 0.4, hold: { R: ['cane', { len: 2.5, at: [0.05, 0.2] }] } }],
    ];
    people.forEach(([t, o], i) => { const cx = W * (0.045 + i * 0.079); DET.contact(g, cx, gy, sc * 1.5, sc * 0.22, 0.75); drawCast(g, cx, y, sc, Object.assign({ light: true }, o)); cap(t, cx, gy + H * 0.03); });
    for (let i = 0; i < 3; i++) { const cx = W * (0.045 + (9 + i) * 0.079), yy = y, s2 = sc, g2 = groundY(yy, s2), ph = [0.5, 0.12, 0][i];
      DET.contact(g, cx, g2, s2 * 1.5, s2 * 0.22, 0.75);
      const lift = i === 2 ? s2 * 0.55 : 0, hy = yy - lift + s2 * 3.7, A = [cx - s2 * 0.95, hy], B = [cx + s2 * 0.95, hy], ro = {}, front = skipRopeFront(ph);
      if (!front) skipRope(g, A, B, ph, s2, ro);
      drawCast(g, cx, yy - lift, s2, { light: true, who: 'old_boxer', n: 1 + i, pose: 'relaxed', turn: 0, hold: { L: ['rope_handle', { at: [0, 0.3] }], R: ['rope_handle', { at: [0, 0.3] }] } });
      if (front) skipRope(g, A, B, ph, s2, ro);
      cap('скакалка ' + ['вверх', 'вперёд', 'прыжок'][i], cx, g2 + H * 0.03); }
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
