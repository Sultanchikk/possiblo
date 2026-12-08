// c5 s05 (3.0 s, flashback): CU on Kirito at 14, camera below him looking up, 50 mm, slow push-in. He kicks after them, too slow;
// his hand reaches up into frame toward the shrinking light far above. Kirito: TEMPORARY (adult lib/kirito.js scaled 0.9).
import * as K from '/core/kit.js'; import * as MO from '/scenes/lib/c5/mouth.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY, addHalos, addParticles } = E; MO.look(E); const r = K.rnd(5);
  Object.assign(SKY, { top: K.hex('#0c2a3e'), hor: K.hex('#1c5470'), deep: K.hex('#020a10') });
  const k = kirito(scene); k.root.scale.setScalar(0.9); k.face({ brow: 0, open: 1.1, lookY: 1 }); k.curl('L', 0.3); k.curl('R', 0.15, 0.2);
  const halo = addHalos([[0, 0, 0]], { size: 0.8, minPx: 6, col: '#ffe27a', intensity: 1.3 });
  const NB = 260, B = addParticles(NB, { col: '#cfe6ee', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([r(), (r() - 0.5) * 0.5, (r() - 0.5) * 0.5, 0.008 + r() * 0.022]);
  const SP = DS.specks(E, { n: 900, r: 5, col: '#b9d8e0' });
  camera.fov = 36;
  return { frames: 90, update(f) {
    const t = f / FPS; G.uTime.value = t; const kk = Math.sin(t * 2.2 * 6.283);
    k.set({ spine: [-0.1, 0, 0], neck: [-0.35, 0, 0], head: [-0.35, 0, 0], shR: [-2.95, 0, 0.1], elR: [-0.15 - 0.1 * Math.sin(t * 3), 0, 0], shL: [-0.6, 0, -0.5], elL: [-0.8, 0, 0],
      hipL: [0.2 + 0.4 * kk, 0, -0.05], hipR: [0.2 - 0.4 * kk, 0, 0.05], knL: [0.4 + 0.3 * Math.max(0, -kk), 0, 0], knR: [0.4 + 0.3 * Math.max(0, kk), 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
    k.root.position.set(0, -1.2 + t * 0.35, 0); k.root.rotation.set(-0.25, 0.3, 0); k.root.updateMatrixWorld(true);
    const L = new THREE.Vector3(0.8, 14 + t * 6, -3); halo.geometry.attributes.position.setXYZ(0, L.x, L.y, L.z); halo.geometry.attributes.position.needsUpdate = true; halo.material.uniforms.uI.value = 1.3 * (1 - t / 4);
    const hd = new THREE.Vector3(); k.J.head.getWorldPosition(hd);
    for (let i = 0; i < NB; i++) { const q = bq[i], age = (q[0] + t * 0.8) % 1; B.pos[i * 3] = hd.x + q[1] * (1 + age); B.pos[i * 3 + 1] = hd.y + 0.2 + age * 2.0; B.pos[i * 3 + 2] = hd.z + 0.2 + q[2]; B.size[i] = q[3]; B.alpha[i] = 0.8 * (1 - age); }
    B.commit();
    const p = K.ease(t / 3); camera.position.set(0.75 - 0.15 * p, -1.55 + 0.25 * p + t * 0.35, 1.9 - 0.3 * p); camera.lookAt(0.05, 0.55 + t * 0.35, -0.2); camera.updateMatrixWorld(); SP.update(t, camera.position);
  } };
}
