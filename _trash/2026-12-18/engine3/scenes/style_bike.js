// STYLE TEST 2 (animation, not for the film): push-ups -> gets on a bike -> rides off. Side views down the blue-hour street.
// Shot 1 (0-4.0 s): push-ups on the cobbles, low camera, rep counter pops. Shot 2 (4.0-6.6 s): straddling the bike, hands to the grips,
// anticipation dip, up onto the saddle, push off. Shot 3 (6.6-11 s): tracking alongside at speed, then the camera lets him go.
// Camera looks along -x at the left facades; Kirito moves along -z (screen right). Crisp two-tone back light (RIM).
import * as K from '/core/kit.js'; import { street } from '/scenes/lib/set_bluehour.js';
import { FACES } from '/scenes/lib/kirito2d.js'; import { drawBike, BIKE } from '/scenes/lib/bike2d.js';
import { num, step, poseAt, blinkAt } from '/scenes/lib/anim2d.js'; import { popText } from '/scenes/lib/fx2d.js';
const { THREE } = K;

export const RIM = [{ dir: [-1, -0.45], col: '#ffd9a6', a: 0.95, w: 0.06 }, { dir: [1, -0.35], col: '#a8c6ff', a: 0.75, w: 0.045 }];
export const CUTS = [4.0, 6.6];                    // shot boundaries (s); the mixer reads these
export const REPS = [0.25, 1.3, 2.35];             // push-up rep starts (s)
export const T_GO = 5.25;                          // the bike starts rolling
const FR = 312, XK = -1.0, Z0 = 3.0, SM = 0.235;

export async function build(E) {
  const { camera, overlay } = E, ST = street(E, { skipWalkers: [3, 4], billboardGlows: true });
  const base = { bottom: 'pants', turn: 1 };
  const pu = ST.person({ sM: SM, ppm: 700, opts: { ...base, pose: 'plank' }, pos: [XK, Z0], rim: RIM, rotY: Math.PI / 2, offX: -2.6 });
  const bk = ST.person({ sM: SM, ppm: 700, opts: { ...base, pose: 'relaxed' }, pos: [XK, Z0], rim: RIM, rotY: Math.PI / 2, top: 1.2, sh: 2.6 });
  pu.shadow.scale.x = 2.0;

  // ---- push-ups: body angle above the floor (rad); top 0.42 (arms nearly straight), bottom 0.2. Down 0.45 s, up 0.38 s with a tiny overshoot.
  const TH = [[0, 0.42]]; for (const r of REPS) TH.push([r, 0.42], [r + 0.45, 0.2, 'io'], [r + 0.55, 0.2], [r + 0.93, 0.43, 'out'], [r + 1.0, 0.42]);
  const PU_FACE = [[0, ['determined', {}]]]; for (const r of REPS) PU_FACE.push([r + 0.3, ['determined', { mouth: 'teeth', squint: 0.35 }]], [r + 0.85, ['determined', {}]]);
  PU_FACE.push([3.45, ['smile', { cut: 0.12 }]]);
  const counters = REPS.map((r, i) => popText(overlay, camera, [XK, 0.78, Z0 - 1.55], String(i + 1), { t0: r + 0.9, dur: 0.75, size: 0.3 }));

  // ---- bike: speed ramps from T_GO to 5.2 m/s over 1.6 s; wheel + crank angles follow the distance (gear 2.4)
  const VMAX = 5.2, RAMP = 1.6;
  const dist = t => { const u = t - T_GO; if (u <= 0) return 0; if (u < RAMP) return VMAX * u * u / (2 * RAMP); return VMAX * RAMP / 2 + VMAX * (u - RAMP); };
  const speed = t => { const u = t - T_GO; return u <= 0 ? 0 : Math.min(VMAX, VMAX * u / RAMP); };
  const BP = [[0, 'relaxed'], [4.3, 'grip', 0.4, 'io'], [5.0, 'ride', 0.42, 'back']];
  const BDY = [[0, 0], [4.75, 0], [4.95, 0.09, 'out'], [5.1, 0, 'out']];
  const BFACE = [[0, ['level', {}]], [4.25, ['determined', { cut: 0.1 }]], [5.0, ['smile', {}]], [7.4, ['smile', { cut: 0.05, mouth: 'smile', mouthStyle: 'open' }]], [9.3, ['smile', {}]]];
  const BLOOK = [[0, 0.3], [4.1, 0.9], [4.25, 0.5]];
  const CR0 = -0.55;   // near pedal forward-up at the push off
  let bikeState = { wheel: 0, crank: CR0, speed: 0 };
  bk.opts.under = (g, c) => drawBike(g, c.bbx, c.gy, c.ppm, c.dir, bikeState, 'far');
  bk.opts.mid = (g, c) => drawBike(g, c.bbx, c.gy, c.ppm, c.dir, bikeState, 'main');

  const LK = E.LOOK, hp = new THREE.Vector3();
  return { frames: FR, update(f) {
    const t = f / 30, shot = t < CUTS[0] ? 1 : t < CUTS[1] ? 2 : 3;
    ST.update(t);
    pu.card.visible = pu.shadow.visible = shot === 1; bk.card.visible = bk.shadow.visible = shot > 1;
    let fz = Z0;
    if (shot === 1) {
      const th = num(TH, t), [fn, fo] = step(PU_FACE, t);
      pu.opts = { ...base, pose: 'plank', bodyRot: Math.PI / 2 - th, bodyRef: Math.PI / 2 - 0.42, tilt: -(Math.PI / 2 - th) + 0.32,   /* head stays near upright, eyes on the floor ahead */ face: 'level', faceOver: Object.assign({}, FACES[fn], fo, blinkAt(t, 9) ? { blink: true } : {}), lookX: 0.6, out: undefined,
        under: undefined, mid: undefined };
      pu.place(XK, Z0);
      const push = num([[0, 0], [4, 1, 'io']], t);
      camera.fov = K.lerp(34, 31, push); camera.updateProjectionMatrix();
      camera.position.set(XK + 2.6 - 0.25 * push, 0.32, Z0 - 0.55); camera.lookAt(XK, 0.42, Z0 - 0.55); camera.updateMatrixWorld();
      fz = Z0 - 0.6; hp.set(XK, 0.4, fz);
    } else {
      const d = dist(t), z = Z0 - d; fz = z;
      bikeState = { wheel: d / BIKE.R, crank: CR0 + d / BIKE.R / 2.4, speed: speed(t), col: '#f07a35' };
      const P = poseAt(BP, t), [fn, fo] = step(BFACE, t);
      Object.assign(bk.opts, { ...base, pose: P.pose, pose2: P.pose2, mix: P.mix, crank: bikeState.crank, dy: num(BDY, t), lookX: step(BLOOK, t), tilt: shot === 3 ? -0.04 + 0.02 * Math.sin(t * 9) : 0,
        face: 'level', faceOver: Object.assign({}, FACES[fn], fo, blinkAt(t, 4, [4.22]) ? { blink: true } : {}) });
      bk.place(XK, z);
      if (shot === 2) {   // medium side, low; pans to follow as he pushes off
        const follow = num([[0, Z0], [T_GO, Z0], [6.6, Z0 - dist(6.6) * 0.55, 'in']], t);
        camera.fov = 32; camera.updateProjectionMatrix();
        camera.position.set(XK + 3.5, 0.75, Z0 - 0.2); camera.lookAt(XK, 0.95, follow - 0.2); camera.updateMatrixWorld();
      } else {            // tracking alongside, low and a bit wider; at 9.4 s the camera brakes and lets him ride out of frame
        const camZ = t < 9.4 ? z - 0.15 : Z0 - dist(9.4) - 0.15 - VMAX * 0.35 * (1 - Math.exp(-(t - 9.4) / 0.35));
        camera.fov = 36; camera.updateProjectionMatrix();
        camera.position.set(XK + 3.2, 0.62 + 0.02 * Math.sin(t * 11), camZ); camera.lookAt(XK, 0.9, camZ - 0.05); camera.updateMatrixWorld();
      }
      hp.set(XK, 1.0, fz);
    }
    hp.project(camera); LK.focusUV = [hp.x * 0.5 + 0.5, hp.y * 0.5 + 0.5];
    for (const c of counters) c.update(shot === 1 ? t : -1);
  } };
}
