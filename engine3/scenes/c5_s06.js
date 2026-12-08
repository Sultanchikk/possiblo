// c5 s06 (1.4 s insert, flashback): his fist, 85 mm, static. The open hand closes on nothing but water; bubbles squeeze out between
// the fingers and rise. Kirito: TEMPORARY (adult lib/kirito.js scaled 0.9).
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY, INK, addParticles } = E; MO.look(E); const r = K.rnd(6);
  Object.assign(SKY, { top: K.hex('#0c2a3e'), hor: K.hex('#1c5470'), deep: K.hex('#020a10') }); Object.assign(INK, { width: 2.2, near: 1, farD: 8 });
  const k = kirito(scene); k.root.scale.setScalar(0.9);
  k.set({ shR: [-2.95, 0, 0.1], elR: [-0.15, 0, 0], neck: [-0.35, 0, 0] }); k.root.position.set(0, -1.2, 0); k.root.rotation.set(-0.25, 0.3, 0); k.root.updateMatrixWorld(true);
  const NB = 70, B = addParticles(NB, { col: '#d8eef6', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([r() * 0.5, (r() - 0.5) * 0.06, (r() - 0.5) * 0.06, 0.004 + r() * 0.01]);
  const SP = DS.specks(E, { n: 400, r: 1.2, col: '#b9d8e0' });
  camera.fov = 18;
  return { frames: 42, update(f) {
    const t = f / FPS; G.uTime.value = t; const c = K.ease((f - 4) / 14); k.curl('R', 0.1 + 0.95 * c, 0.1 + 0.9 * c); k.vein(0.3 + 0.5 * c); k.root.updateMatrixWorld(true);
    const w = new THREE.Vector3(); k.J.wrR.getWorldPosition(w); const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < NB; i++) { const q = bq[i], age = t - 0.35 - q[0]; if (age < 0) { B.alpha[i] = 0; continue; }
      B.pos[i * 3] = w.x + q[1] + Math.sin(age * 9 + i) * 0.01; B.pos[i * 3 + 1] = w.y + 0.1 + age * 0.45; B.pos[i * 3 + 2] = w.z + q[2]; B.size[i] = q[3]; B.alpha[i] = 0.85; }
    B.commit();
    camera.position.set(w.x + 0.35, w.y - 0.05, w.z + 0.95); camera.lookAt(w.x, w.y + 0.08, w.z); camera.updateMatrixWorld(); SP.update(t, w);
  } };
}
