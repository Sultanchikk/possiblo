// A cast member as a lit card in the 3D scene (the arena / gym / any set): drawCast on an offscreen canvas, then crisp rim bands
// (STYLE: one hard key, a warm rim on the lit edge, a cool bounce on the shadow side), a contact shadow on the floor.
//   const P = castCard(E, { who: 'dex', outfit: 'fight', pose: 'fist', turn: -0.5 }, { sM: 0.235, ppm: 420, pos: [x, z], rim: RIM.top });
//   per frame: P.set({ ...opts changes }); P.place(x, z); (redraws only when called)
//   rim: [{dir: [dx, dy] screen direction TOWARD the light, col, a, w (head radii)}]; RIM presets below.
import * as K from '/core/kit.js'; import { card } from '/scenes/lib/flat2d.js'; import { drawCast, groundY } from '/scenes/lib/cast2d.js'; const { THREE } = K;
export const RIM = {
  top:   [{ dir: [0.15, -1], col: '#fff1dc', a: 0.95, w: 0.07 }, { dir: [-0.2, 1], col: '#8ea6ff', a: 0.5, w: 0.05 }],   // arena: hard white top light + cool canvas bounce
  left:  [{ dir: [-1, -0.3], col: '#ffd9a8', a: 0.9, w: 0.07 }],
  right: [{ dir: [1, -0.3], col: '#ffd9a8', a: 0.9, w: 0.07 }],
  none:  [],
};
export function castCard(E, opts, { sM = 0.235, ppm = 420, pos = [0, 0], rim = RIM.top, sh = 1.1, mul = 1 } = {}) {
  const { scene } = E, KW = 2.8, KH = 2.6, sP = sM * ppm, y0 = 1.6 * sP, soleY = groundY(y0, sP);
  const P = { opts: Object.assign({}, opts), rim }; let oc, tc;
  P.draw = (g, W, H) => { oc = oc || new OffscreenCanvas(W, H); tc = tc || new OffscreenCanvas(W, H); const og = oc.getContext('2d'), tg = tc.getContext('2d');
    og.clearRect(0, 0, W, H); drawCast(og, W / 2, y0, sP, Object.assign({ sM }, P.opts)); g.clearRect(0, 0, W, H); g.drawImage(oc, 0, 0);
    const ins = 0.075 * sP * 0.55;
    for (const { dir, col, a = 1, w = 0.06 } of P.rim) { const n = Math.hypot(...dir) || 1, lx = dir[0] / n, ly = dir[1] / n, bw = w * sP;
      tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H); tg.drawImage(oc, -lx * ins, -ly * ins);
      tg.globalCompositeOperation = 'destination-out'; tg.drawImage(oc, -lx * (ins + bw), -ly * (ins + bw));
      tg.globalCompositeOperation = 'destination-in'; tg.drawImage(oc, 0, 0);
      tg.globalCompositeOperation = 'source-in'; tg.fillStyle = col; tg.globalAlpha = a; tg.fillRect(0, 0, W, H); tg.globalAlpha = 1; g.drawImage(tc, 0, 0); } };
  P.card = card(scene, KW, KH, P.draw, { pos: [pos[0], KH / 2 - (KH - soleY / ppm), pos[1]], ppm, mul });
  P.shadow = card(scene, sh * sM / 0.235, 0.34 * sM / 0.235, (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.beginPath(); g.ellipse(W / 2, H / 2, W / 2 - 2, H / 2 - 2, 0, 0, 7); g.fill(); }, { pos: [pos[0], 0.012, pos[1]], rot: [-Math.PI / 2, 0, 0], ppm: 100 });
  P.set = (o = {}) => { Object.assign(P.opts, o); P.card.userData.redraw(P.draw); return P; };
  P.place = (x, z) => { P.card.position.x = x; P.card.position.z = z; P.shadow.position.x = x; P.shadow.position.z = z; return P; };
  P.toWorld = ([px, py]) => { const v = new THREE.Vector3(px / ppm - KW / 2, KH / 2 - py / ppm, 0); P.card.updateMatrixWorld(); return P.card.localToWorld(v).toArray(); };
  P.headPx = () => [KW * ppm / 2, y0];   // standard-adult head centre on the card canvas (use castHead for this character's real head)
  return P;
}
