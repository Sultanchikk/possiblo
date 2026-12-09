// STYLE TEST (animation, not for the film): the reference's acting rules on our rig, on the blue-hour street.
// Walk in -> the face reacts first -> body stops and turns -> a line with lip-sync and face swaps per phrase ->
// anticipation dip -> fist with overshoot -> ring ripple + sparkles -> alive hold (blinks, eye shifts, camera drift).
// Voice: film/lines/kirito_03.mp3 ("Now? They could be here any day.") placed at T_LINE.
import * as K from '/core/kit.js'; import { street } from '/scenes/lib/set_bluehour.js';
import { FACES } from '/scenes/lib/kirito2d.js'; import { GAITS, strideLen } from '/scenes/lib/kirito2d_hoodie.js';
import { num, step, poseAt, blinkAt, lipsAt, loadLips, decelDist } from '/scenes/lib/anim2d.js'; import { ring, sparkles } from '/scenes/lib/fx2d.js';
const { THREE } = K;

// crisp back light: warm from the street lamps behind-left, cool sky from behind-right
export const RIM = [{ dir: [-1, -0.45], col: '#ffd9a6', a: 0.95, w: 0.075 }, { dir: [1, -0.35], col: '#a8c6ff', a: 0.75, w: 0.05 }];
export const T_LINE = 4.4;          // voice clip start (s); the mixer reads this too
const FR = 300, KZ = 0.2, SM = 0.235, X0 = -2.4;   // X0: start clear of the café furniture in the foreground

export async function build(E) {
  const { camera, overlay } = E, ST = street(E, { skipWalkers: [0] }), lips = await loadLips('kirito_03');
  const base = { bottom: 'pants', gait: 'brisk' };
  const kir = ST.person({ sM: SM, ppm: 800, opts: { ...base, pose: 'walk', turn: 1 }, pos: [X0, KZ], rim: RIM });
  const st = strideLen(SM, base), v = st * GAITS.brisk.rate, T_STOP = 2.55, D_STOP = 0.5;
  const xAt = t => X0 + v * Math.min(t, T_STOP) + (t > T_STOP ? decelDist(v, D_STOP, t - T_STOP) : 0);
  const X_END = xAt(99);

  // ---- body: key poses (t, pose, dur, ease)
  const POSES = [[0, 'walk'], [T_STOP, 'relaxed', D_STOP, 'out'], [4.25, 'shrug', 0.3, 'back'], [4.95, 'relaxed', 0.3], [5.1, 'present', 0.4, 'back'],
    [6.8, 'fist', 0.3, 'back'], [8.9, 'pocket', 0.6]];
  const TURN = [[0, 1], [T_STOP + 0.25, 1], [T_STOP + 0.65, 0.3, 'back'], [8.9, 0.3], [9.5, 0.15]];
  const LEAN = [[0, 0], [2.9, 0], [3.05, -0.07, 'out'], [3.45, 0], [6.6, 0], [6.8, 0.05, 'out'], [6.98, -0.03, 'out'], [7.3, 0]];   // surprise recoil, then lean into the fist
  const DY = [[0, 0], [6.6, 0], [6.85, 0.07, 'out'], [7.0, -0.03, 'out'], [7.35, 0]];   // anticipation dip before the fist, small rise on it
  const TILT = [[0, 0], [2.9, 0], [3.15, 0.08, 'out'], [3.6, 0.03], [4.35, -0.07, 'back'], [4.9, 0], [5.15, 0.04], [6.6, 0], [8.3, 0], [8.6, -0.05], [9.6, -0.02]];
  const GEST = [[0, 0], [4.3, 0], [4.75, 1, 'out'], [5.1, 0.2], [5.45, 1, 'back'], [5.8, 0.3], [6.15, 0.9, 'back'], [6.5, 0.5]];   // beats on the stressed words
  // ---- face: instant swaps; it LEADS the body (the reaction lands ~0.15 s before the stop)
  const FACE = [[0, ['level', {}]], [2.42, ['shock', { mouth: 'grim', mouthStyle: 'wide' }]], [3.35, ['level', { cut: 0.05 }]],
    [4.3, ['shock', { mouth: 'grim', mouthStyle: 'wide', big: 1.1 }]], [5.0, ['determined', {}]], [7.6, ['smile', { cut: 0.15 }]], [8.6, ['level', {}]]];
  const LOOK = [[0, 0.5], [2.42, 0.9], [3.35, 0.2], [4.0, -0.4], [4.3, 0], [7.8, 0.3], [9.0, -0.3]];
  const BLINKS = [2.42 - 0.12, T_STOP + 0.3, 5.0 - 0.1, 8.55];   // blink on the turn and on the emotion changes

  // ---- effects at the fist (world point measured from the rig at the fist pose)
  const FX_T = 7.0, out = {};
  const R1 = ring(overlay, camera, [0, 0, 0], { t0: FX_T, dur: 0.42, r1: 0.3 }), SP = sparkles(overlay, camera, [0, 0, 0], { t0: FX_T + 0.05, dur: 0.7, size: 0.45 });
  let fxPos = null;   // locked to the fist on the frame the effect starts

  const LK = E.LOOK, hp = new THREE.Vector3();
  return { frames: FR, update(f) {
    const t = f / 30, x = xAt(t);
    // body
    const P = poseAt(POSES, t), walkPhase = (x + 3.2) / st;
    const [fname, fo] = step(FACE, t), lip = lipsAt(lips, T_LINE, t);
    const F = Object.assign({}, FACES[fname], fo, lip || {}, blinkAt(t, 5, BLINKS) ? { blink: true } : {});
    kir.opts = { ...base, pose: P.pose, pose2: P.pose2, mix: P.mix, phase: walkPhase % 1, turn: num(TURN, t), lean: num(LEAN, t), dy: num(DY, t), tilt: num(TILT, t),
      gest: num(GEST, t), lookX: step(LOOK, t), face: 'level', faceOver: F, out };
    kir.place(x, KZ);
    { const side = out[-1] ? -1 : 1, w = out[side] && kir.toWorld(out[side]); if (w && t >= FX_T - 0.05 && !fxPos) fxPos = [w[0], w[1], w[2] + 0.08];
      const p = fxPos || [0, -50, 0]; R1.card.position.set(...p); SP.card.position.set(p[0] + 0.04, p[1] + 0.08, p[2]); }
    ST.update(t);
    // camera: tracks the walk at waist height, then a slow eased push-in (reference: ~4%/s), slight drift never stops
    const track = Math.min(x, X_END), close = num([[0, 0], [2.6, 0], [4.2, 1, 'io']], t), push = num([[0, 0], [4.2, 0], [10, 1, 'io']], t);   // walk wide -> medium on the stop -> slow push
    camera.fov = 30; camera.updateProjectionMatrix();
    camera.position.set(track + 0.3 + 0.04 * Math.sin(t * 0.4), K.lerp(0.95, 1.2, close) + 0.012 * Math.sin(t * 0.7), KZ + K.lerp(4.3, 2.75, close) - 0.3 * push);
    camera.lookAt(track + 0.12, K.lerp(0.95, 1.33, close), KZ); camera.updateMatrixWorld();
    hp.set(x, 1.3, KZ).project(camera); LK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
    R1.update(t); SP.update(t);
  } };
}
