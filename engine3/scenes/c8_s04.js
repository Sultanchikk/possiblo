// c8 s04 (5.0-7.8 s, 84 f): medium-close, slightly high, on the CEO; the bridge falls off into fog/dark. Forced smile, sweat on the temple,
// he spreads his hands: "Everyone has a price. Just name it." (ceo_05 from 1.8 s into the clip). Slow push-in.
// PLACEHOLDER until lib/ceo.js lands (copy of c2's people.js).
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { adult, ADULT_POSES } from '/scenes/lib/c8/tmp_c2/people.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; import { mix } from '/scenes/lib/c8/anim.js'; import { CEO_UP } from '/scenes/c8_s03.js'; const { THREE } = K;
const SPREAD = { shL: [-0.35, 0.1, -0.22], shR: [-0.35, -0.1, 0.22], elL: [-1.2, 1.0, 0], elR: [-1.2, -1.0, 0], spine: [0.08, 0, 0], neck: [0.05, 0, 0] };
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.hinges.forEach(h => h.visible = false); const r = K.rnd(84);
  const ceo = adult(scene, 'ceo'); ceo.root.rotation.y = Math.PI; ceo.root.position.set(0.25, 0, 2.05);
  const sw = addParticles(1, { col: '#eef4ff', col2: '#a9c0e0' });                // one sweat drop on the temple
  const NM = 160, M = addParticles(NM, { col: '#c9cfe0', soft: 0.6 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 3, 0.8 + r() * 1.5, r() * 2, 0.003 + r() * 0.004, r() * 6]);
  G.uFogStart.value = 1.5; G.uFogEnd.value = 7; G.uFogMax.value = 0.55;           // background falls off
  camera.fov = 30;
  return { frames: 84, update(f) {
    const t = f / 30; G.uTime.value = 105 + t; B.update(t + 5);
    const sp = K.ease((f - 20) / 18); ceo.set(mix(CEO_UP, SPREAD, sp)); ceo.ground(0); ceo.J.neck.rotation.set(0.1, 0.08 * Math.sin(t * 1.3), 0.05 * sp);
    const L = LIPS8.ceo_05, i = f + 54; ceo.face({ open: i >= 0 && i < L.length ? Math.round(L[i] * 8) / 8 : 0, brow: 0.45, look: [0.05, 0.1], tense: 0.3, blink: f == 46 || f == 47 ? 1 : 0 });
    const hp = new THREE.Vector3(); ceo.head.getWorldPosition(hp);
    const u = K.ease(f / 83); camera.position.set(K.lerp(0.75, 0.66, u), hp.y + 0.35, K.lerp(0.15, 0.4, u)); camera.lookAt(hp.x, hp.y - 0.12, hp.z); camera.updateMatrixWorld();
    // sweat: slides down the temple
    const temple = new THREE.Vector3(-0.075, 0.07 - Math.min(0.06, t * 0.02), 0.06); ceo.head.localToWorld(temple); sw.pos.set([temple.x, temple.y, temple.z]); sw.size[0] = 0.008; sw.alpha[0] = 0.9; sw.commit();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = q[0] + Math.sin(t * 0.4 + q[4]) * 0.05; M.pos[i * 3 + 1] = q[1]; M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.3; }
    M.commit();
  } };
}
