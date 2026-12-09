// TEST SCENE (bx-sets): set arena_ring (lib/set_arena.js). Four shots the film needs, 2.5 s each, with stand-ins for scale
// (Kirito, approved rig, guard-ish fists; a red stand-in where Dex will be: the cast session replaces it).
// A: knee height, low, Kirito in the centre against the lights (the bible: Kirito from below).
// B: canvas-level sideways track past the pair (no orbit: docs/STYLE.md), crowd and phone flashes behind (c01_s016, c12_s001).
// C: under the bottom rope from outside the ring, looking in (c01_s001 lens position).
// D: Dex shot level, from slightly above, the stands behind (c01_s004, c11_s004).
// E: straight down onto the canvas (c11_s014): top-view drawings replace the standing cards (topview2d.js). F: from the apron edge, down onto the ringside rows (c01_s021).
import * as K from '/core/kit.js'; import { arenaRing } from '/scenes/lib/set_arena.js'; import { clipCheck, focusOn, topView } from '/scenes/lib/set_kit.js';
export const SHOTS = 6, SEG = 75;
const stand = (h, pants = '#22222a') => { const sh = (c, f) => { const n = parseInt(c.slice(1), 16), k = v => Math.max(0, Math.min(255, Math.round(v * f))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => k(v).toString(16).padStart(2, '0')).join(''); };
  return { h, hL: sh(h, 1.3), hS: sh(h, 0.75), hD: sh(h, 0.55), lining: sh(h, 0.4), accent: h, fold: 'rgba(20,10,30,0.4)', rib: 'rgba(20,10,30,0.35)', pants, pantsL: sh(pants, 1.3), pantsS: sh(pants, 0.75), pantsD: sh(pants, 0.55) }; };

export async function build(E) {
  const { camera } = E, A = arenaRing(E, { flashRate: 4 });
  const kir = A.person({ opts: { pose: 'fist', turn: 0.55, bottom: 'pants', face: 'level', faceOver: { blink: true, mouth: 'grim' } }, pos: [-0.55, 0.15] });
  const dex = A.person({ opts: { pose: 'fist', turn: -0.55, bottom: 'shorts', noBolt: true, badge: false, eyeStyle: 'dot', col: stand('#8a1018', '#5a0a10') }, pos: [0.6, -0.2], sM: 0.245 });
  const kT = topView(E, { opts: { pose: 'guard', heading: -0.35, light: 1 }, pos: [-0.55, 0.15] });
  const dT = topView(E, { sM: 0.245, opts: { pose: 'guard', heading: Math.PI - 0.35, glove: '#b3121c', col: { h: '#8a1018', hL: '#b0202a', hS: '#6a0c12', hD: '#4a080c', pants: '#5a0a10', pantsS: '#40060a' } }, pos: [0.6, -0.2] });
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    let tgt = [-0.55, 1.0, 0.15];
    if (s === 0) { camera.fov = 38; camera.position.set(K.lerp(-1.9, -1.6, e), 0.28, K.lerp(3.2, 2.7, e)); camera.lookAt(-0.4, 1.35, -0.4); }
    else if (s === 1) { camera.fov = 42; camera.position.set(K.lerp(1.4, 0.4, e), 0.18, 3.3); camera.lookAt(K.lerp(0.5, -0.1, e), 0.85, 0); tgt = [0, 0.9, 0]; }
    else if (s === 2) { camera.fov = 36; camera.position.set(-0.2 + 0.05 * u, 0.2, 3.9 - 0.25 * e); camera.lookAt(-0.3, 0.75, 0); }
    else if (s === 3) { camera.fov = 34; camera.position.set(K.lerp(-2.2, -2.0, e), 1.55, K.lerp(1.6, 1.4, e)); camera.lookAt(0.6, 1.05, -0.2); tgt = [0.6, 1.1, -0.2]; }
    else if (s === 4) { camera.fov = 40; camera.position.set(0.02, K.lerp(3.4, 3.0, e), 0.0); camera.up.set(0, 0, -1); camera.lookAt(0.02, 0, -0.01); tgt = [0, 0, 0]; }
    else { camera.fov = 38; camera.position.set(1.0 + 0.3 * u, 0.9, 2.9); camera.lookAt(1.4 + 0.3 * u, -0.6, 7.5); tgt = [1.5, -0.3, 6.2]; }
    if (s !== 4) camera.up.set(0, 1, 0);
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kT.show(camera, kir); dT.show(camera, dex); kir.face(camera); dex.face(camera); A.update(t); clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: typeof dex !== 'undefined' ? dex : nana, name: 'other' }], { label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
