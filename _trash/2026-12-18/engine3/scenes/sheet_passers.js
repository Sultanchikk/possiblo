// QA sheet: passer-by stick figures — gaits, gestures, phone, back views.
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const col = { h: '#2f7a6a', hL: '#4a9a88', hS: '#1f5a4c', hD: '#143e34', lining: '#0c2a22', accent: '#2f7a6a', cel: 'rgba(20,12,30,0.32)' };
  card(scene, 16, HM, (g, W, H) => {
    g.fillStyle = '#d6cfe0'; g.fillRect(0, 0, W, H); const s = H * 0.042, pb = { noBolt: true, badge: false, bottom: 'pants', eyeStyle: 'dot', faceOver: { cut: 0.02, squint: 0.04, mouth: 'smirk' }, col };
    g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.025}px Helvetica`; g.textAlign = 'center';
    const row1 = [['normal', 0.2], ['brisk', 0.2], ['stroll', 0.2], ['tired', 0.2], ['bouncy', 0.2], ['bouncy', 0.45], ['kid bouncy', 0.2]];
    row1.forEach(([gt, ph], i) => { const cx = W * (0.07 + i * 0.135); g.fillText(gt, cx, H * 0.05); drawKiritoHoodie(g, cx, H * 0.11, s, Object.assign({}, pb, { pose: 'walk', turn: 1, gait: gt.replace('kid ', ''), phase: ph, kid: gt.startsWith('kid') })); });
    const row2 = [['talk', { pose: 'talk', turn: 0.55, gest: 1 }], ['talk2', { pose: 'talk2', turn: -0.5, gest: 0.3 }], ['shrug', { pose: 'shrug', turn: 0.3, gest: 1 }], ['point', { pose: 'point', turn: 0.6 }], ['phone', { pose: 'phone', turn: -0.55 }],
      ['back 3/4', { pose: 'walk', back: true, turn: 0.5, phase: 0.2 }], ['back 3/4', { pose: 'relaxed', back: true, turn: -0.5 }]];
    row2.forEach(([l, o], i) => { const cx = W * (0.07 + i * 0.135); g.fillStyle = '#2a2236'; g.fillText(l, cx, H * 0.53); drawKiritoHoodie(g, cx, H * 0.59, s, Object.assign({}, pb, o)); });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
