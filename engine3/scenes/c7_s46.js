// c7 s46: low angle up the platform's mooring chain from the waterline. Kirito climbs it hand over hand toward the deck, water streaming off.
// Slow tilt up. Chain clank.
import * as K from '/core/kit.js'; import { deck, FPS } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { ccd } from '/scenes/lib/c7/ik.js';
import { chain } from '/scenes/lib/c7/chain.js'; import { ZERO } from '/scenes/lib/c7/under.js'; const { THREE } = K;
export const CA = new THREE.Vector3(-14.5, 31.2, 33.6), CB = new THREE.Vector3(-14.5, -3, 58);
export async function build(E) {
  const { camera, scene, addParticles } = E, N = 60; const D = deck(E, { nalu: false, net: false }); const C = chain(scene, CA, CB, { sag: 2.5 }); const k = kirito(scene);
  const r = K.rnd(46), ND = 160, DR = addParticles(ND, { col: '#bcd0e0', stretch: 0.6 }), dq = []; for (let i = 0; i < ND; i++) dq.push([r(), r() - 0.5, r() - 0.5]);
  return { frames: N, update(f) {
    const t = f / FPS, s = 0.62 - t * 0.075;                                                        // chain parameter of his chest (1 = water)
    const P = C.at(s), d = C.dir(s).negate();                                                       // d points up the chain
    k.set(Object.assign({}, ZERO, POSES.stand, { hipL: [-0.5, 0, 0.1], hipR: [-0.2 - 0.3 * Math.sin(t * 6), 0, -0.1], knL: [0.9, 0, 0], knR: [0.5, 0, 0], head: [-0.35, 0, 0], neck: [-0.2, 0, 0] }));
    k.root.position.copy(P).add(new THREE.Vector3(0, -1.55, 0)); k.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d.x * 0.5, 1, d.z * 0.5).normalize()); k.root.rotateY(Math.PI);
    k.root.updateMatrixWorld(true);
    const ph = t * 3.0, aL = Math.max(0, Math.sin(ph)), aR = Math.max(0, -Math.sin(ph));                    // alternate: one hand reaches while the other pulls
    ccd([k.J.shL, k.J.elL], k.J.wrL, C.at(s - 0.03 - 0.035 * aL), 8); ccd([k.J.shR, k.J.elR], k.J.wrR, C.at(s - 0.015 - 0.035 * aR), 8); k.curl('L', 0.95); k.curl('R', 0.95);
    k.face({ brow: 0.42, open: 0.85, lookY: 0.8 }); k.vein(0.5);
    for (let i = 0; i < ND; i++) { const [a, x, z] = dq[i], ph2 = (t * 1.3 + a) % 1; const p = P.clone().add(new THREE.Vector3(x * 0.6, -0.4 - ph2 * 5, z * 0.6)); DR.pos.set([p.x, p.y, p.z], i * 3); DR.vel.set([0, -4, 0], i * 3); DR.size[i] = 0; DR.alpha[i] = 0.6; }
    DR.commit();
    const u = K.ease(f / (N - 1)); camera.fov = 46; camera.position.set(P.x + 3.2, P.y - 4.2 + 0.6 * u, P.z + 2.6); camera.lookAt(P.x, P.y + 0.4 + 1.5 * u, P.z - 0.8); camera.updateProjectionMatrix();
    D.update(t, camera);
  } };
}
