// c8 s02 (1.8-3.0 s, 36 f): medium-wide, camera low (0.3 m) looking up into the doorway. Kirito steps over the fallen door onto the bridge,
// backlit by the red corridor, dust settling round his feet. Slow push-in.
import * as K from '/core/kit.js'; import { bridge, BR } from '/scenes/lib/c8/bridge.js'; import { kirito } from '/scenes/lib/kirito.js'; import { walk } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const B = bridge(E); const r = K.rnd(82);
  B.pivot.rotation.x = Math.PI / 2; B.dent.value = 0.19; B.hinges.forEach(h => h.visible = false);
  const k = kirito(scene);
  const NM = 320, M = addParticles(NM, { col: '#b9b4c6', col2: '#7c7690', soft: 0.8 }), mp = []; for (let i = 0; i < NM; i++) mp.push([(r() - 0.5) * 3, r() * r() * 1.4, BR.doorZ - 0.5 + r() * 3, 0.01 + r() * 0.03, r() * 6]);
  camera.fov = 60;
  return { frames: 36, update(f) {
    const t = f / 30; G.uTime.value = 102 + t; B.update(t + 1.8);
    const z = BR.doorZ - 0.55 + t * 0.95, ph = t * 5.2 + 0.4;                 // slow heavy steps
    k.set(walk(ph, 0.9)); k.root.position.set(0.05, 0, z); k.ground(z > BR.doorZ ? 0.14 : 0); k.root.position.y += Math.abs(Math.sin(ph)) * 0.02;   // on the door slab
    k.curl('L', 0.55); k.curl('R', 0.55); k.face({ brow: 0.08, open: 1.0, lookY: -0.2 });
    const u = K.ease(f / 35); camera.position.set(0.45 - 0.1 * u, 0.3, -0.4 - 0.35 * u); camera.lookAt(0.05, 1.35, z); camera.updateMatrixWorld();
    for (let i = 0; i < NM; i++) { const q = mp[i]; M.pos[i * 3] = q[0] + Math.sin(t * 0.5 + q[4]) * 0.06; M.pos[i * 3 + 1] = Math.max(0.02, q[1] - t * 0.08); M.pos[i * 3 + 2] = q[2]; M.size[i] = q[3]; M.alpha[i] = 0.35 * (1 - t * 0.4); }
    M.commit();
  } };
}
