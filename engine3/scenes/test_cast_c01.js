// CAST TEST (bx-cast): the chunk-1 cast together under the arena light. Not a film shot: a lineup to judge readability, scale and accents.
// Kirito (eyes shut, guard-less idle), the referee, Dex (fight), Nana behind the ropes at her corner, the crowd (two depths, cheering, flashes).
import * as K from '/core/kit.js'; import { card, vgrad, rgrad } from '/scenes/lib/flat2d.js'; import { crowdCard } from '/scenes/lib/crowd2d.js'; import { castCard, RIM } from '/scenes/lib/cast_card.js'; import { blinkAt } from '/scenes/lib/anim2d.js';
const { THREE } = K;
export async function build(E) {
  const { scene, camera, applyLook, addBeams, LOOK } = E;
  applyLook('night', { lift: '#000000', haze: 0, vig: 0.35, split: 0.06, hiTint: '#fff0dc', shdTint: '#5a60ff', bloomWide: 0.08, sat: 1.1, contrast: 1.15, grain: 0.015, soft: 0, dofAmt: 5, dofRange: 0.8 });
  E.GLOW.on = true;
  card(scene, 60, 30, (g, W, H) => { g.fillStyle = '#05040a'; g.fillRect(0, 0, W, H); }, { pos: [0, 6, -26], ppm: 8 });
  const far = crowdCard(scene, 34, 9, { mode: 'cheer', seed: 4, rows: 12, near: 15, far: 4, light: 0.3, dim: 0.85, pos: [0, 3.6, -16], ppm: 95 });
  const near = crowdCard(scene, 18, 3.2, { mode: 'cheer', seed: 11, rows: 4, near: 34, far: 22, light: 0.55, dim: 0.5, pos: [0, 1.0, -7.5], ppm: 150 });
  // ring canvas: a pale square lit hard from above, falling off to the edges
  card(scene, 7.5, 6, (g, W, H) => { g.fillStyle = '#d9d4dc'; g.fillRect(0, 0, W, H); g.fillStyle = rgrad(g, W / 2, H * 0.55, W * 0.6, 'rgba(255,250,240,0.0)', 'rgba(20,16,30,0.55)'); g.fillRect(0, 0, W, H); }, { pos: [0, 0.0, -1.0], rot: [-Math.PI / 2, 0, 0], ppm: 120 });
  addBeams([{ from: [0, 6, -1], to: [0, -0.5, -1], r0: 0.6, r1: 3.2 }], { col: '#fff3e2', intensity: 0.05 });
  const kir = castCard(E, { who: 'kirito', age: 18, pose: 'relaxed', turn: 0.55, face: 'closed, level, grim' }, { pos: [-1.25, -0.6] });
  const ref = castCard(E, { who: 'referee', pose: 'talk2', turn: 0.15, gest: 0.5, face: 'normal, level, grim' }, { pos: [0.05, -1.9] });
  const dex = castCard(E, { who: 'dex', outfit: 'fight', age: 18, pose: 'fist', turn: -0.55, face: 'normal, level, smirk' }, { pos: [1.3, -0.7] });
  const nana = castCard(E, { who: 'nana', pose: 'relaxed', turn: 0.6, face: 'normal, level, dash', hearingAids: true }, { pos: [-3.1, -2.6], rim: RIM.top, mul: 0.7 });
  // ropes in front of Nana (her corner)
  for (const [y, c] of [[0.55, '#c81e2a'], [0.95, '#f1ecf4'], [1.35, '#2a4fd0']]) card(scene, 3.2, 0.05, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0, 0, W, H * 0.3); }, { pos: [-3.2, y, -2.2], ppm: 200 });
  const hp = new THREE.Vector3();
  return { frames: 150, update(f) {
    const t = f / 30;
    far.update(t); near.update(t);
    kir.set({ dy: 0.03 * Math.sin(t * 2.2), faceOver: undefined });                                         // breathing
    dex.set({ dy: -Math.abs(Math.sin(t * 4.2)) * 0.12, turn: -0.55 + 0.05 * Math.sin(t * 2.1), face: t > 3 ? 'rage, frown, teeth' : 'normal, level, smirk' });   // bouncing on his toes
    ref.set({ gest: 0.5 + 0.5 * Math.sin(t * 2.5), face: blinkAt(t, 3) ? 'blink, level, grim' : 'normal, level, grim' });
    nana.set({ face: blinkAt(t, 7) ? 'blink, level, dash' : 'normal, level, dash', tilt: 0.04 * Math.sin(t * 0.9) });
    const u = t / 5; camera.fov = 34; camera.position.set(-0.6 + 1.2 * u, 0.55, 5.6 - 0.5 * u); camera.lookAt(0, 0.95, -1.2); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    hp.set(0.05, 0.75, -1.9); hp.project(camera); LOOK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
  } };
}
