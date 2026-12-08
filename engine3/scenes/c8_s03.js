// c8 s03 (3.0-5.0 s, 60 f): wide, high angle (camera under the ceiling, 40° down) on the CEO, small among the consoles. He backs off behind
// the chart console, hands half up. CEO: "Okay. Okay." (ceo_05 starts at chunk 3.2 s = frame 6). Slow crane down.

import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { ceo8 as makeCeo } from '/scenes/lib/c8/ceo8.js';   // real CEO (lib/ceo.js) via neck-anchored adapter
import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); B.pivot.rotation.x = Math.PI / 2; B.dent.value = 0.19; B.hinges.forEach(h => h.visible = false); const r = K.rnd(83);
  const ceo = makeCeo(scene); ceo.root.rotation.y = Math.PI;
  const NM = 200, M = addParticles(NM, { col: '#c9cfe0', soft: 0.6 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 6, r() * 2.6, -2 + r() * 5, 0.005 + r() * 0.006, r() * 6]);
  camera.fov = 46;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 103 + t; B.update(t + 3);
    const u = K.ease(f / 40), up = K.ease(f / 14);
    ceo.arm.sh.rotation.set(-0.9 * up, 0, 0.25 * up); ceo.arm.el.rotation.set(-1.2 * up, 0, 0); ceo.torso.rotation.set(-0.08 * Math.sin(u * Math.PI), 0, 0);
    ceo.root.position.set(0.25, 1.47 + 0.02 * Math.sin(u * Math.PI * 2), K.lerp(1.55, 2.05, u));
    const L = LIPS8.ceo_05, i = f - 6; ceo.face({ open: i >= 0 && i < L.length ? Math.round(L[i] * 8) / 8 : 0, brow: 0.6, look: [0.1, 0.15], tense: 0.6, blink: f == 30 || f == 31 ? 1 : 0 });
    const c = K.ease(f / 59); camera.position.set(-1.4, 2.95 - 0.25 * c, -1.9 + 0.2 * c); camera.lookAt(0.2, 1.05, 1.5); camera.updateMatrixWorld();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = q[0] + Math.sin(t * 0.4 + q[4]) * 0.05; M.pos[i * 3 + 1] = q[1]; M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.3; }
    M.commit();
  } };
}
