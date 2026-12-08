// c5 s08 (0.8 s, montage): WS, side, rock level, 35 mm, tracking. Kirito runs along the seabed with a boulder on his shoulders;
// silt kicks up behind each footfall. Chalk YEAR 6 in post. Kirito: TEMPORARY (adult model).
import * as K from '/core/kit.js'; import * as DS from '/scenes/lib/c5/deepsea.js'; import * as D from '/scenes/lib/deep.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; DS.look(E, { fog: 18 }); const M = DS.seabed(scene, { rocks: 70, seed: 8, flat: true }); const r = K.rnd(81);
  const k = kirito(scene); k.curl('L', 0.9); k.curl('R', 0.9); k.face({ brow: 0, open: 0.8 });
  const bg = new THREE.SphereGeometry(0.5, 32, 20); const P = bg.attributes.position; for (let i = 0; i < P.count; i++) { const v = new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)); v.multiplyScalar(1 + 0.12 * Math.sin(v.x * 9 + 1) * Math.sin(v.y * 7) + 0.08 * Math.sin(v.z * 11)); P.setXYZ(i, v.x * 1.15, v.y * 0.85, v.z); }
  bg.computeVertexNormals(); const rock = K.tagMesh(new THREE.Mesh(bg, K.toon('#59636c', '#161c22', { mid: '#38424b' }))); scene.add(rock);
  const NS = 300, SI = addParticles(NS, { col: '#5f7480', soft: 0.7 }), sq = []; for (let i = 0; i < NS; i++) sq.push([r() * 0.4, (r() - 0.5) * 0.6, r(), 0.04 + r() * 0.08, (r() - 0.5) * 0.5]);
  const SP = DS.specks(E, { n: 600 });
  camera.fov = 38; const V = 3.2;    // m/s
  return { frames: 24, update(f) {
    const t = f / FPS; G.uTime.value = t; const ph = t * 2 * Math.PI * 1.9, s = Math.sin(ph), c = Math.cos(ph);
    k.set({ spine: [0.25, 0, 0], chest: [0.05, 0, 0], neck: [-0.2, 0, 0], head: [-0.15, 0, 0],
      shL: [-2.75, 0, -0.35], elL: [-0.9, 0, 0], shR: [-2.75, 0, 0.35], elR: [-0.9, 0, 0],
      hipL: [-0.2 - 0.75 * s, 0, -0.05], knL: [0.35 + 0.8 * Math.max(0, c), 0, 0], anL: [0.1, 0, 0],
      hipR: [-0.2 + 0.75 * s, 0, 0.05], knR: [0.35 + 0.8 * Math.max(0, -c), 0, 0], anR: [0.1, 0, 0] });
    k.root.position.set(0, 0, 0); k.root.rotation.y = Math.PI / 2; k.ground(-2.45 + 0.05 * Math.abs(c)); k.root.position.x = -3 + V * t; k.root.updateMatrixWorld(true);
    const wa = new THREE.Vector3(), wb = new THREE.Vector3(); k.J.wrL.getWorldPosition(wa); k.J.wrR.getWorldPosition(wb); wa.add(wb).multiplyScalar(0.5); rock.position.set(wa.x - 0.12, wa.y + 0.38, wa.z); rock.rotation.set(0.2, 0.3, t * 0.2);
    const kx = k.root.position.x;
    for (let i = 0; i < NS; i++) { const q = sq[i], age = (t + q[2] * 0.8) % 0.8, x0 = kx - age * V * 0.6 - q[0];
      SI.pos[i * 3] = x0 - age * 0.3; SI.pos[i * 3 + 1] = -2.45 + age * 0.9 * (0.5 + q[2]); SI.pos[i * 3 + 2] = q[1] + q[4] * age; SI.size[i] = q[3] * (1 + age * 3); SI.alpha[i] = 0.4 * (1 - age / 0.8); }
    SI.commit();
    camera.position.set(kx + 0.6, -2.25, 3.6); camera.lookAt(kx + 0.2, -1.25, 0); camera.updateMatrixWorld(); SP.update(t, camera.position);
  } };
}
