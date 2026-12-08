// c4 s16 — WS from the shelf looking up, 24 mm, static. Tribe kids swim past upside down, laughing silently in bubbles.
// (kids = tribe stub 'pipi' age 6 as generic tribe children) Light: cold from above, kids silhouetted against the lighter water.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { tribe4 as tribesman } from '/scenes/lib/c4/cast4.js';
const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const H = W.HEAD;
  const swim = { spine: [-0.1, 0, 0], shL: [-2.6, 0, -0.3], shR: [-2.6, 0, 0.3], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], hipL: [0.2, 0, 0], hipR: [-0.3, 0, 0], knL: [0.4, 0, 0], knR: [0.2, 0, 0], anL: [0.7, 0, 0], anR: [0.7, 0, 0] };
  const kids = [[-1.2, 2.2, -0.8, 0], [0.2, 2.6, -1.6, 0.3], [-2.4, 2.9, -2.2, 0.6]].map(([x, y, z, ph], i) => { const t = tribesman(scene, 'crowdKid'); return { t, x, y, z, ph }; });
  const NB = 60, B = addParticles(NB, { col: '#d9f3f5', col2: '#6fb2bf', ring: true }); const r = K.rnd(4); const bq = []; for (let i = 0; i < NB; i++) bq.push([Math.floor(r() * 3), r() * 2.9, 0.006 + r() * 0.015, r()]);
  return { frames: 87, update(f) { const t = 3 + f / 30; W.update(60, { press: 0.6, t });
    kids.forEach(({ t: kd, x, y, z, ph }, i) => { const px = x + (f / 86) * 3.2 + ph; kd.root.position.set(px, y + 0.1 * Math.sin(t * 2 + i), z); kd.root.rotation.set(0, 0, Math.PI / 2 + 0.15 * Math.sin(t * 3 + i));   // head-first, upside down
      kd.set(Object.assign({}, swim, { knL: [0.4 + 0.4 * Math.sin(t * 7 + i), 0, 0], knR: [0.4 + 0.4 * Math.sin(t * 7 + i + 3), 0, 0] })); kd.face({ open: 0.6 + 0.4 * Math.abs(Math.sin(t * 9 + i)), brow: -0.2 }); });
    bq.forEach(([ki, f0, s, ph], i) => { const kd = kids[ki]; const a = ((t - 3 - f0 / 3) % 1.2 + 1.2) % 1.2; const hp = new THREE.Vector3(); kd.t.J.head.getWorldPosition(hp);
      B.pos[i * 3] = hp.x - a * 0.4; B.pos[i * 3 + 1] = hp.y + a * 0.35; B.pos[i * 3 + 2] = hp.z + Math.sin(ph * 6) * 0.05; B.size[i] = s; B.alpha[i] = 0.8; }); B.commit();
    camera.fov = 62; camera.position.set(H.x - 0.6, 0.25, H.z + 0.9); camera.lookAt(H.x - 0.9, 2.2, H.z - 1.2); camera.updateMatrixWorld(); } };
}
