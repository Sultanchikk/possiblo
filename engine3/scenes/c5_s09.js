// c5 s09 (1.2 s, montage): MS vertical, the camera falls with him, slightly below, 28 mm, track down. A deeper dive: he sinks
// head-down into black, bubbles stream up past the lens, the last blue fades. Chalk YEAR 7 in post. Kirito: TEMPORARY.
import * as K from '/core/kit.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, SKY, addParticles } = E; DS.look(E, { fog: 30 }); const r = K.rnd(91);
  const k = kirito(scene); k.curl('L', 0.4); k.curl('R', 0.4); k.face({ brow: 0, open: 1, lookY: -1 });
  k.set({ spine: [0.15, 0, 0], shL: [-0.4, 0, -0.25], shR: [-0.4, 0, 0.25], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], hipL: [0.2, 0, -0.06], hipR: [-0.15, 0, 0.06], knL: [0.3, 0, 0], knR: [0.5, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0] });
  const NB = 500, B = addParticles(NB, { col: '#bfe6f4', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([(r() - 0.5) * 0.5, (r() - 0.5) * 0.5, r() * 6, 0.01 + r() * r() * 0.04]);
  const SP = DS.specks(E, { n: 900, r: 8 });
  const top = K.hex('#123049'), deep = K.hex('#02070c'); camera.fov = 50;
  return { frames: 36, update(f) {
    const t = f / FPS; G.uTime.value = t; const y = -t * 4.5 - 0.6 * t * t;
    k.root.position.set(0, y, 0); k.root.rotation.set(Math.PI * 0.92, 0.3 + t * 0.4, 0); k.root.updateMatrixWorld(true);
    const dim = K.ease(t / 1.2); SKY.top = top.clone().lerp(deep, dim * 0.85); SKY.hor = K.hex('#1b4a63').lerp(deep, dim); G.uSunI.value = 0.85 - 0.45 * dim;
    for (let i = 0; i < NB; i++) { const q = bq[i], age = (t * 1.3 + q[2] / 6) % 1; B.pos[i * 3] = q[0] * (1 + age * 2); B.pos[i * 3 + 1] = y - 0.5 + age * 3.5 + q[2] * 0.1; B.pos[i * 3 + 2] = q[1] * (1 + age * 2); B.size[i] = q[3]; B.alpha[i] = 0.8 * (1 - age); }
    B.commit();
    camera.position.set(1.6, y - 2.6, 2.0); camera.lookAt(0, y - 0.6, 0); camera.updateMatrixWorld(); SP.update(t * 3, camera.position);
  } };
}
