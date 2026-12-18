// TEST SCENE (bx-sets): set arena_wide (lib/set_arena.js, focus 'wide'). 6 shots of 3 s:
// A: crane down from the roof rigging toward the ring, the ring a white island, phones as cold dots (c01_s020, c11_s001, c12_s023).
// B: straight down from the rafters: the pair small in the light as top-view drawings (c11_s015; docs/STYLE.md).
// C: Kirito's eyeline from the ring, low: pan across the stands as the flashes cascade (c11_s019).
// D: insert on the timekeeper's brass bell (c11_s009f). E: the centre-hung screen (c11_s006). F: Dex's corner and the rosin box (c11_s021).
import * as K from '/core/kit.js'; import { arenaWide } from '/scenes/lib/set_arena.js'; import { clipCheck, focusOn, topView } from '/scenes/lib/set_kit.js';
export const SHOTS = 6, SEG = 90;

export async function build(E) {
  const { camera, LOOK } = E, A = arenaWide(E, { flashRate: 6 });
  const kir = A.person({ opts: { pose: 'fist', turn: 0.5, bottom: 'pants', face: 'level' }, pos: [-0.5, 0.1], ppm: 260 });
  const dex = A.person({ opts: { pose: 'fist', turn: -0.5, bottom: 'shorts', noBolt: true, badge: false, col: { h: '#8a1018', hL: '#b0202a', hS: '#6a0c12', hD: '#4a080c', lining: '#300508', accent: '#8a1018', pants: '#5a0a10', pantsL: '#7a1018', pantsS: '#40060a', pantsD: '#2a0406' } }, pos: [0.55, -0.15], ppm: 260, sM: 0.245 });
  const kT = topView(E, { opts: { pose: 'guard', heading: -0.3 }, pos: [-0.5, 0.1], ppm: 300 });
  const dT = topView(E, { sM: 0.245, opts: { pose: 'guard', heading: Math.PI - 0.3, glove: '#b3121c', col: { h: '#8a1018', hL: '#b0202a', hS: '#6a0c12', hD: '#4a080c', pants: '#5a0a10', pantsS: '#40060a' } }, pos: [0.55, -0.15], ppm: 300 });
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    let tgt = [0, 0.5, 0];
    if (s === 0) { camera.fov = 50; camera.position.set(K.lerp(9, 6, e), K.lerp(19, 14, e), K.lerp(24, 18, e)); camera.lookAt(0, 0, 0); LOOK.dofAmt = 2; }
    else if (s === 1) { camera.fov = 40; camera.position.set(K.lerp(6.0, 5.2, e), K.lerp(15.5, 13.5, e), K.lerp(1.4, 1.0, e)); camera.lookAt(0, 0, 0); LOOK.dofAmt = 2; }
    else if (s === 3) { const b = A.anchors.bell; camera.fov = 30; camera.position.set(b[0] + 0.55, b[1] + 0.28, b[2] + 0.35 - 0.1 * e); camera.lookAt(b[0], b[1] + 0.2, b[2]); tgt = [b[0], b[1] + 0.2, b[2]]; LOOK.dofAmt = 7; }
    else if (s === 4) { const sc = A.anchors.screen; camera.fov = 34; camera.position.set(0.6, 1.2, 4.5); camera.lookAt(0, sc[1] - 0.2, 2.1); tgt = [0, sc[1], 2.1]; LOOK.dofAmt = 3; }
    else if (s === 5) { const rz = A.anchors.rosin; camera.fov = 36; camera.position.set(rz[0] + 1.0, rz[1] + 1.4, rz[2] - 1.2 + 0.2 * e); camera.lookAt(rz[0], rz[1], rz[2]); tgt = rz; LOOK.dofAmt = 6; }
    else { camera.fov = 52; const a = K.lerp(-0.7, 0.5, e); camera.position.set(-0.3, 1.4, 0.4); camera.lookAt(-0.3 + Math.sin(a) * 10, 4.2, 0.4 + Math.cos(a) * 10); tgt = [Math.sin(a) * 16, 4, Math.cos(a) * 16]; LOOK.dofAmt = 4; }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kT.show(camera, kir); dT.show(camera, dex); kir.face(camera); dex.face(camera); A.update(t); clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: typeof dex !== 'undefined' ? dex : nana, name: 'other' }], { label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
