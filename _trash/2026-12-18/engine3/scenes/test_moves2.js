// Motion test for the chunk 2-5 verbs and hand props (broom, rope, cane, envelope, coin).
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { act } from '/scenes/lib/moves2d.js'; import * as PR from '/scenes/lib/props2d.js';
const CASES = [['sweep', PR.broom(), { kid: true }], ['skip_rope', PR.rope(), {}], ['hold_pads', null, {}], ['hit_bag', null, { glove: '#b3121c' }], ['wind_wrap_hand', null, {}], ['tie_wrap', null, {}],
  ['drop_coin', null, {}], ['throw_powder', null, {}], ['cry', null, { kid: true }], ['laugh', null, {}], ['walk_cane', PR.cane(), {}], ['hold_envelope', PR.envelope(), {}], ['run_away', null, {}], ['nod', null, {}]];
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  const acts = CASES.map(([v]) => act([[0, v, { dur: 4 }]]));
  const draw = t => (g, W, H) => { g.fillStyle = '#cfc6dc'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.022}px Helvetica`; g.textAlign = 'center';
    CASES.forEach(([v, prop, o], i) => { const col = i % 7, row = Math.floor(i / 7), cx = W * (0.07 + col * 0.143), gy = H * (0.46 + row * 0.5), s = H * 0.04, foot = 1 + 5.55 * 0.95;
      const A = acts[i].at(t), st = 1.6 * t; g.fillText(v, cx, gy - 8.2 * s); g.fillStyle = 'rgba(40,20,60,0.25)'; g.fillRect(cx - 2.5 * s, gy, 5 * s, 2); g.fillStyle = '#2a2236';
      const walking = A.pose === 'walk' || A.pose2 === 'walk';
      drawKiritoHoodie(g, cx, gy - foot * s, s, { bottom: 'pants', face: 'level', ...o, ...A, turn: 0.75 + A.turn, phase: v === 'skip_rope' ? (t * 1.6) % 1 : walking ? (t * (A.gait === 'run' ? 2.1 : 0.8)) % 1 : 0, over: prop }); }); };
  const C = card(scene, 16, HM, draw(0), { pos: [0, 0, 0], ppm: 120 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 120, update(f) { C.userData.redraw(draw(f / 30)); } };
}
