// c3 asset test: the cave set (wide, wall corner, pool edge) with a few tribe members. Not a film shot.
import * as K from '/core/kit.js'; import { cave, SPOTS } from '/scenes/lib/cave.js'; import { person, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const C = cave(E);
  const N = person(E.scene, 'nalu'); N.root.position.set(...SPOTS.nalu); N.root.rotation.y = -Math.PI / 2; N.set(POSES.sitCross); N.ground(0);
  const T = person(E.scene, 'toa'); T.root.position.set(...SPOTS.edge); T.set(POSES.sitEdge); T.root.position.y = 0.05;
  const crowd = []; for (let i = 0; i < 6; i++) { const p = person(E.scene, ['crowdM', 'crowdF', 'crowdKid'][i % 3], { lod: true }); p.root.position.set(-4 + i * 1.6, 0, -4.5 + (i % 2) * 0.8); p.root.rotation.y = (i - 3) * 0.1; p.set(POSES.stand); p.ground(0); crowd.push(p); }
  const shots = [
    { p: [2, 2.6, 9.5], t: [-1, 1.2, -4], fov: 50, foc: [0, 0.5, -4] },
    { p: [-9.3, 0.6, 3.6], t: [-12.3, 0.8, 2.2], fov: 40, foc: SPOTS.wake },
    { p: [1.5, 1.0, -0.8], t: [1.5, 0.3, 5.5], fov: 45, foc: SPOTS.edge } ];
  return { frames: 3, update(f) { const s = shots[f]; camera.fov = s.fov; camera.position.set(...s.p); camera.lookAt(...s.t); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    C.focus(s.foc); C.update(f * 0.4, camera); } };
}
