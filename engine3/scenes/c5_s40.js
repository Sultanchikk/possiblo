// c5 s40 (2.2 s): MS, slow track along a line of warriors, 35 mm. They tie stone knives to their forearms; many more behind them. [SILENT]
import * as K from '/core/kit.js'; import * as W from '/scenes/lib/c5/warriors.js'; import { caveShot } from '/scenes/lib/c5/stage.js';
let men;
export const build = caveShot(66, { crowd: false, caveOpts: { lampR: 4.8 }, focus: [-2, 0.5, -2.5], halo: 0.7,
  setup(E) { const r = K.rnd(40); men = W.warriors(E.scene, 30, i => { const row = Math.floor(i / 10), k = i % 10; return { pos: [-7 + k * 1.3 + (row % 2) * 0.6 + (r() - 0.5) * 0.3, 0, -1.2 - row * 1.4 + (r() - 0.5) * 0.3], yaw: 0.15 + (r() - 0.5) * 0.4 }; }); },
  update(t) { men.forEach(P => { P.set(W.TIE(t, P.ph)); }); },
  cam(c, t) { const p = K.ease(t / 2.2); c.fov = 38; c.position.set(-6.0 + 3.2 * p, 1.35, 2.4); c.lookAt(-5.2 + 3.2 * p, 1.05, -1.5); } });
