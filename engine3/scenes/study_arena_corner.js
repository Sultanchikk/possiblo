// TEST SCENE (bx-sets): set arena_corner (lib/set_arena.js, focus 'corner'). Kirito's blue corner, 4 shots of 2.5 s:
// A: from behind Nana (a small stand-in on the steel step) low over the apron; Kirito on his stool beyond (c01_s014, c11_s023).
// B: insert on the top tread of the steel steps: two coins on the diamond plate, slow push (c01_s027, c12_s028).
// C: camera on the canvas at the corner: Kirito on the stool, the blue pad, bucket and towel, the lights above (c11_s022).
// D: step level looking up the steps into the corner and the lighting truss (c11_s010).
import * as K from '/core/kit.js'; import { arenaCorner } from '/scenes/lib/set_arena.js'; import { clipCheck, focusOn } from '/scenes/lib/set_kit.js';
export const SHOTS = 4, SEG = 75;

export async function build(E) {
  const { camera } = E, A = arenaCorner(E, { flashRate: 3, coins: 2 }), st = A.anchors.stool, nn = A.anchors.nana, cs = A.anchors.coinStep;
  const kir = A.person({ opts: { pose: 'sit', turn: 0.35, bottom: 'pants', face: 'level', faceOver: { blink: true, mouth: 'grim' } }, pos: [st[0] + 0.05, st[2] + 0.02] });
  const nana = A.person({ opts: { pose: 'relaxed', back: true, kid: true, noBolt: true, badge: false, col: { h: '#7a6a5a', hL: '#9a8a78', hS: '#5a4a3e', hD: '#40352c', lining: '#30261f', accent: '#7a6a5a', pants: '#3a3440', pantsL: '#4a4450', pantsS: '#2a2430', pantsD: '#1c1820' } },
    pos: [nn[0], nn[2]], floorY: nn[1], sM: 0.2 });
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    let tgt = [st[0], 0.9, st[2]];
    if (s === 0) { camera.fov = 40; camera.position.set(nn[0] + 0.45, nn[1] + 1.05, nn[2] + 1.1 - 0.15 * e); camera.lookAt(st[0] + 0.4, 0.7, st[2] - 0.6); }
    else if (s === 1) { camera.fov = 30; camera.position.set(cs[0] + 0.05 + 0.03 * u, cs[1] + 0.22 - 0.05 * e, cs[2] + 0.34 - 0.08 * e); camera.lookAt(cs[0] - 0.02, cs[1], cs[2] - 0.02); tgt = [cs[0] - 0.02, cs[1], cs[2]]; }
    else if (s === 2) { camera.fov = 42; camera.position.set(st[0] + 1.9 - 0.2 * e, 0.12, st[2] - 1.5 + 0.1 * e); camera.lookAt(st[0], 0.75, st[2]); }
    else { camera.fov = 44; camera.position.set(cs[0] + 0.25, cs[1] - 0.6, cs[2] + 1.6 - 0.2 * e); camera.lookAt(st[0] + 0.3, 1.4, st[2] - 0.5); tgt = [cs[0], 0, cs[2] - 0.6]; }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kir.face(camera); nana.face(camera); A.update(t); clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: typeof dex !== 'undefined' ? dex : nana, name: 'other' }], { label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
