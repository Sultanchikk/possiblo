// TEST SCENE (bx-sets): set gym_exterior (lib/set_gym_exterior.js). 5 shots of 2 s; no orbits; look-down under 45 degrees (docs/STYLE.md).
// A: evening, tilt up from the glowing laundromat window to the NANA'S BOXING sign; two passers (c02_s001).
// B: crane up past the dryers to the gym window, where Kirito sweeps (c02_s003).
// C: from the gym window down to the landlord on the pavement beside his car, looking up at the sign (c02_s031).
// D: wide, static: the sign lamps flicker and die (c09_s032).
// E: morning, no car at the kerb; a courier leaves the gym door (c13_s003, c13_s022).
import * as K from '/core/kit.js'; import { gymExterior } from '/scenes/lib/set_gym_exterior.js'; import { focusOn, clipCheck } from '/scenes/lib/set_kit.js';
export const SHOTS = 5, SEG = 60;
const PASSER = c => ({ pose: 'relaxed', noBolt: true, badge: false, col: { h: c[0], hL: c[1], hS: c[2], hD: c[3], lining: c[3], accent: c[0], pants: '#2a2a34', pantsL: '#3a3a44', pantsS: '#1e1e26', pantsD: '#141418' } });

export async function build(E) {
  const { camera } = E, A = gymExterior(E, { time: 'evening' }), a = A.anchors;
  const kir = A.person({ opts: { pose: 'relaxed', turn: 0.5, kid: true, bottom: 'pants', face: 'level' }, pos: [a.sweep[0], a.sweep[2]], floorY: a.gymFloorY, sM: 0.2 });
  const p1 = A.person({ opts: PASSER(['#4a6a5a', '#5a7a6a', '#3a5a4a', '#2a4a3a']), pos: [-3, 1.4] });
  const p2 = A.person({ opts: PASSER(['#8a5a3a', '#9a6a4a', '#7a4a2a', '#5a3a1a']), pos: [3, 2.2] });
  const land = A.person({ opts: Object.assign(PASSER(['#3a3a44', '#4a4a54', '#2a2a34', '#1a1a22']), { pose: 'relaxed', back: true }), pos: [2.0, 3.0] });
  let cur = -1;
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    if (s !== cur) { cur = s; A.setTime(s === 4 ? 'morning' : 'evening'); A.car(s !== 4); A.sign({ lit: 1 }); }
    kir.card.visible = s === 1; land.card.visible = s === 2; if (land.shadow) land.shadow.visible = s === 2;
    const walk = (P, x0, x1, z) => { P.place(K.lerp(x0, x1, u), z); };
    walk(p1, -4.5, -1.5, 1.3); walk(p2, 4.2, 1.6, 2.2); if (s === 4) walk(p1, 2.7, 4.6, 0.9);
    let tgt = [0, 1.5, 0];
    if (s === 0) { camera.fov = 50; camera.position.set(-0.6, 1.5, 8.5); camera.lookAt(-1.2, K.lerp(1.5, 3.9, e), 0); tgt = [-1.2, 1.6, 0.5]; }
    else if (s === 1) { camera.fov = 42; camera.position.set(-1.6, K.lerp(1.2, 4.7, e), 5.2); camera.lookAt(-1.4, K.lerp(1.3, 4.6, e), 0); tgt = [a.sweep[0], 4.2, a.sweep[2]]; kir.place(a.sweep[0] + Math.sin(t * 3) * 0.08, a.sweep[2]); }
    else if (s === 2) { camera.fov = 45; camera.position.set(-1.25, 5.1, 0.25); camera.lookAt(K.lerp(2.2, 2.4, e), 1.0, 3.2); tgt = [2.0, 1.0, 3.0]; }
    else if (s === 3) { camera.fov = 55; camera.position.set(0.4, 2.2, 11.0); camera.lookAt(-0.2, 3.6, 0); tgt = a.sign; const L = u < 0.55 ? (Math.sin(f * 2.7) > -0.2 ? 1 : 0.15) : u < 0.7 ? (f % 4 < 2 ? 0.6 : 0) : 0; A.sign({ lit: L }); }
    else { camera.fov = 50; camera.position.set(K.lerp(2.2, 1.6, e), 1.6, K.lerp(8.5, 9.5, e)); camera.lookAt(0.8, 3.0, 0); tgt = [3.0, 1.2, 0.9]; }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    for (const P of [kir, p1, p2, land]) P.face(camera); A.update(t);
    clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: p1, name: 'p1' }, { P: p2, name: 'p2' }, { P: land, name: 'landlord' }], { label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
