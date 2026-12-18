// QA / design sheet: the film's hand props (lib/cast_props.js) and the cast holding them (drawCast opts.hold / pads / gloves).
// node run.mjs sheet_cast_props out/sheet_props --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { drawCast, groundY } from '/scenes/lib/cast2d.js'; import { drawProp, skipRope, skipRopeFront } from '/scenes/lib/cast_props.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#ddd6e6'); bg.addColorStop(1, '#c6bdd3'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.03}px Helvetica`; g.textAlign = 'left'; g.fillText('Предметы', W * 0.015, H * 0.04);
    const cap = (t, x, y) => { g.textAlign = 'center'; g.fillStyle = '#2a2236'; g.font = `${H * 0.016}px Helvetica`; g.fillText(t, x, y); };
    const s = H * 0.06, r1 = H * 0.15, r2 = H * 0.33;
    const row1 = [['монета', 'coin', {}], ['монета наклон', 'coin', { view: 'tilt', tilt: 0.6, spin: 0.6 }], ['монета ребро', 'coin', { view: 'edge', glint: 0.3 }], ['бинт-повязка', 'wrap', { len: 1.6, sway: 0.3 }], ['бинт рулон', 'wrap', { form: 'roll' }],
      ['пояс', 'belt', { w: 2.6 }], ['радио', 'radio', { on: true }], ['конверт', 'envelope', {}], ['письмо', 'envelope', { open: true }]];
    const big = { coin: 3, wrap: 1 };
    row1.forEach(([t, n, o], i) => { const x = W * (0.06 + i * 0.11), y = n === 'wrap' && !o.form ? r1 - s * 1.0 : r1; drawProp(g, n, x, y, s * (big[n] || 1), o); cap(t, x, H * 0.26); });
    const row2 = [['фонарик', 'penlight', { on: true }], ['планшет врача', 'clipboard', {}], ['допуск 20/40', 'clipboard', { form: true }], ['канифоль', 'rosin_box', { dust: 0.7 }], ['пакет извести', 'powder_packet', { pour: 0.8, rot: 0.6 }],
      ['капа', 'mouthguard', {}], ['бинт-рулон мед.', 'bandage_roll', { len: 1.2 }], ['наушник', 'earbud', { len: 1.0 }], ['лапа', 'pad', {}], ['ручка скакалки', 'rope_handle', { rot: 0.3 }]];
    row2.forEach(([t, n, o], i) => { const x = W * (0.05 + i * 0.1), k = n === 'mouthguard' || n === 'earbud' || n === 'rope_handle' ? 2 : 1; drawProp(g, n, x, r2 - (n === 'bandage_roll' || n === 'earbud' ? s * 0.6 : 0), s * k, o); cap(t, x, H * 0.43); });
    // long props + the cast holding them
    g.fillStyle = '#4a4058'; g.textAlign = 'left'; g.font = `${H * 0.018}px Helvetica`; g.fillText('в руках (opts.hold / pads / gloves)', W * 0.015, H * 0.48);
    const sc = H * 0.046, y = H * 0.6, gy = groundY(y, sc);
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
    people.forEach(([t, o], i) => { const cx = W * (0.045 + i * 0.079); g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, gy, sc * 1.3, sc * 0.18, 0, 0, 7); g.fill(); drawCast(g, cx, y, sc, o); cap(t, cx, gy + H * 0.03); });
    // skip rope on an old boxer, 3 phases
    for (let i = 0; i < 3; i++) { const cx = W * (0.045 + (9 + i) * 0.079), yy = y, s2 = sc, g2 = groundY(yy, s2), ph = [0.5, 0.12, 0][i];
      g.fillStyle = 'rgba(40,20,60,0.18)'; g.beginPath(); g.ellipse(cx, g2, s2 * 1.3, s2 * 0.18, 0, 0, 7); g.fill();
      const lift = i === 2 ? s2 * 0.55 : 0, hy = yy - lift + s2 * 3.7, A = [cx - s2 * 0.95, hy], B = [cx + s2 * 0.95, hy], ro = {}, front = skipRopeFront(ph);
      if (!front) skipRope(g, A, B, ph, s2, ro);
      drawCast(g, cx, yy - lift, s2, { who: 'old_boxer', n: 1 + i, pose: 'relaxed', turn: 0, hold: { L: ['rope_handle', { at: [0, 0.3] }], R: ['rope_handle', { at: [0, 0.3] }] } });
      if (front) skipRope(g, A, B, ph, s2, ro);
      cap('скакалка ' + ['вверх', 'вперёд', 'прыжок'][i], cx, g2 + H * 0.03); }
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
