// c5 s24 (1.6 s): MS, 50 mm, static. A mother pulls her child into her lap (the faces start turning toward Kirito).
// Mother sits cross-legged facing Kirito; the child steps in from her left and sits down in her lap, back to her chest;
// her arms close around his waist (CCD IK). Then both faces turn to Kirito.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, SPOT, KSIT, KYAW, mix, yawTo, reach } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
const M = [-4.5, 0, -4.4], MY = yawTo(M, SPOT.kirito), F = [Math.sin(MY), Math.cos(MY)], S = [Math.cos(MY), -Math.sin(MY)];
const LAP = [M[0] + F[0] * 0.2, 0, M[2] + F[1] * 0.2], KID0 = [M[0] - S[0] * 0.75 + F[0] * 0.15, 0, M[2] - S[1] * 0.75 + F[1] * 0.15];
const KIDSTAND = { hipL: [0, 0, 0], hipR: [0, 0, 0], knL: [0, 0, 0], knR: [0, 0, 0], shL: [0.4, 0, 0.1], shR: [0, 0, -0.1], elL: [-0.6, 0, 0] };
const kk = t => K.ease(Math.min(1, Math.max(0, (t - 0.05) / 0.75)));           // the pull: 0.05 to 0.8 s
const tk = t => K.ease(Math.min(1, Math.max(0, (t - 0.85) / 0.6)));           // the turn toward Kirito
const KH = [SPOT.kirito[0], 1.0, SPOT.kirito[2]];
export const build = caveShot(48, { skip: [1, 2], crowdLook: (t, i) => [KH, K.ease(Math.min(1, t / 1.4))],
  cast: { kirito: { kind: 'kirito', at: SPOT.kirito, yaw: KYAW, pose: () => KSIT },
    mom: { kind: 'mother', at: M, yaw: MY, pose: () => Object.assign({}, C5.SIT, { spine: [0.05, 0, 0] }),
      face: t => ({ look: [-0.9 + 0.9 * tk(t), -0.5 + 0.5 * tk(t)], brow: 0.3 * tk(t) }) },
    kid: { kind: 'crowdKid', at: t => { const k = kk(t); return [KID0[0] + (LAP[0] - KID0[0]) * k, 0, KID0[2] + (LAP[2] - KID0[2]) * k]; },
      yaw: t => MY - 1.4 * (1 - kk(t)), pose: t => mix(KIDSTAND, C5.SIT, K.ease(Math.min(1, Math.max(0, (t - 0.35) / 0.45)))),
      face: t => ({ look: [0.8 - 0.8 * tk(t), 0.2], open: 0.2 * tk(t) }) } },
  setup(E, A) { // a cloth wrap draped over her crossed knees (c3's dress is a rigid tube, the knees would poke through it)
    const g = new THREE.SphereGeometry(1, 20, 12); const m = K.tagMesh(new THREE.Mesh(g, K.toon('#7a6450', '#3a2e23', { mid: '#5a4a3a' })));
    m.scale.set(0.27, 0.11, 0.2); m.position.set(0, 0.14, 0.12); A.mom.root.add(m); },
  update(t, A) { const k = kk(t), sitk = K.ease(Math.min(1, Math.max(0, (t - 0.35) / 0.45)));
    A.kid.root.position.y += 0.13 * sitk;                                      // up onto her crossed legs
    const w = new THREE.Vector3(); A.kid.J.spine.getWorldPosition(w); const b = new THREE.Vector3(...[0, 0, 0]);
    for (const L of ['L', 'R']) { const h0 = new THREE.Vector3(); A.mom.J['wr' + L].getWorldPosition(h0);
      const side = L === 'R' ? 1 : -1, tgt = w.clone().add(new THREE.Vector3(S[0] * 0.12 * side + F[0] * 0.08, -0.05, S[1] * 0.12 * side + F[1] * 0.08));
      reach(A.mom, ['sh' + L, 'el' + L], 'wr' + L, h0.lerp(tgt, Math.min(1, 0.35 + 0.65 * k))); A.mom.curl(L, 0.5 * k); } },
  cam(c, t) { const d = 2.6; c.fov = 27; c.position.set(M[0] + F[0] * d + S[0] * 0.9, 0.75, M[2] + F[1] * d + S[1] * 0.9); c.lookAt(M[0] + F[0] * 0.1, 0.48, M[2] + F[1] * 0.1); } });
