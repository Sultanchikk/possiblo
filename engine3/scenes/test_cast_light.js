// QA: the light pass (rig_detail.lit) on the cast: off vs on, on a dark lit stage. node run.mjs test_cast_light out/test_light --frames 0:0
import { card } from '/scenes/lib/flat2d.js'; import { drawCast, groundY } from '/scenes/lib/cast2d.js'; import * as DET from '/scenes/lib/rig_detail.js';
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9;
  card(scene, 16, HM, (g, W, H) => {
    g.fillStyle = '#c8c4cc'; g.fillRect(0, 0, W, H);
    const pool = g.createRadialGradient(W * 0.5, H * 0.2, 0, W * 0.5, H * 0.5, W * 0.6); pool.addColorStop(0, '#3a2c2a'); pool.addColorStop(1, '#0b0912'); g.fillStyle = pool; g.fillRect(0, 0, W, H);
    const sc = H * 0.06, y = H * 0.3, gy = groundY(y, sc);
    const ppl = [{ who: 'dex', outfit: 'fight', age: 18, pose: 'fist', turn: -0.55, sM: 0.235 }, { who: 'kirito', age: 18, pose: 'fist', turn: 0.4, gloves: true }, { who: 'dex', outfit: 'fight', pose: 'fist', turn: -0.4 }, { who: 'referee', pose: 'relaxed', turn: 0.3 }, { who: 'nana', pose: 'relaxed', turn: -0.3 }];
    ppl.forEach((o, i) => { for (const on of [0, 1]) { const cx = W * (0.05 + i * 0.19 + on * 0.08); DET.contact(g, cx, gy, sc * 1.5, sc * 0.25); drawCast(g, cx, y, sc, Object.assign({ light: !!on }, o)); } });
  }, { pos: [0, 0, 0], ppm: 2560 / 16 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 1, update() {} };
}
