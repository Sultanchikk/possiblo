// c3 s23 (2.0 s): wide on the trench wall, normal lens, pan with them. A dark figure drags the boy sideways into a crack in the
// wall; cyan light leaks out of it (the tribe's lamps far inside). Sound: water rush.
import * as K from '/core/kit.js'; import { rescueSet, DEPTH } from '/scenes/lib/c3/rescue.js'; import { X, Z } from '/scenes/lib/c3/fall.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addHalos } = E; const S = rescueSet(E, { bubbles: 200 }); S.an.visible = false; S.ch.grp.visible = false; const Y = -DEPTH;
  const WX = X - 6;                                                                       // the wall: a plane facing +x
  const rock = K.toon('#46505a', '#10151b', { mid: '#283039', decl: 'float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }',
    surface: `float st = hh(floor(vec2(vWPos.y * 1.6, vWPos.z * 0.15))); lit *= 0.75 + 0.4 * st; mid *= 0.75 + 0.4 * st; shd *= 0.8 + 0.3 * st;` });
  const r = K.rnd(23);
  for (let i = 0; i < 70; i++) { const y = Y - 14 + r() * 28, z = Z - 22 + r() * 44; if (Math.abs(z - Z) < 1.2 && Math.abs(y - Y) < 2.2) continue;
    K.box([WX - 0.6 - r() * 0.8, y, z], [1.4 + r() * 0.8, 0.6 + r() * 2.2, 1.5 + r() * 4], rock); }                     // ledges and blocks on the face
  K.box([WX - 1.5, Y, Z - 12.6], [2, 40, 23], rock); K.box([WX - 1.5, Y, Z + 12.6], [2, 40, 23], rock);                       // the face, split by the crack
  K.box([WX - 1.5, Y + 9.0, Z], [2, 18, 2.4], rock); K.box([WX - 1.5, Y - 11.0, Z], [2, 18, 2.4], rock);
  K.box([WX - 4.0, Y, Z], [1, 4.2, 2.4], K.flat('#3fc4d0', { ink: false }));                                              // glow at the back of the crack
  K.flush(scene); const halo = addHalos([[WX - 2.6, Y, Z]], { size: 3.5, minPx: 10, col: '#4fe3ec', intensity: 0.8 });
  camera.fov = 40;
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = 96 + t; S.update(34, DEPTH, { vfall: 0.3, yaw: -1.4 });
    const a = K.ease(Math.min(1, t / 1.9)), nx = X + 0.5 - (X + 0.5 - (WX - 1.6)) * a;
    S.n.set(Object.assign({}, POSES.swim, { shL: [-2.6, 0, 0.3], shR: [-0.6 + Math.sin(t * 6) * 0.4, 0, -0.2], knL: [0.3 + 0.4 * Math.sin(t * 8), 0, 0], knR: [0.3 - 0.4 * Math.sin(t * 8), 0, 0] }));
    S.n.root.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2, -Math.PI / 2, 0, 'YXZ')); S.n.root.position.set(nx, Y + 0.3, Z); scene.updateMatrixWorld(true);
    const hand = S.n.J.wrR.getWorldPosition(new THREE.Vector3());                          // the boy trails from Nalu's hand by his wrist
    S.k.root.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.3, -Math.PI / 2, 0, 'YXZ')); S.k.root.position.set(hand.x + 1.05, hand.y - 0.35, hand.z + 0.1);
    S.cyan([WX + 6.0, Y + 2, Z + 3], 30, 0.9); G.uFogEnd.value = 34; G.uFogCol.value.set(K.hex('#04121a'));
    camera.position.set(X + 5.5 - 2.5 * a, Y + 1.8, Z + 9.0); camera.lookAt(nx - 0.4, Y, Z); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
