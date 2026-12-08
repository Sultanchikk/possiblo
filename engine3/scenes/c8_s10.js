// c8 s10 (14.8-16.6 s, 54 f): wide, outside, low on the flagship's mast against the dawn, 35 mm. A satellite radome on the mast.
// Chalk in post: a dashed line draws from the dome up into the sky, "SAT LINK". Slow tilt up. Gulls drift. N2: "The ship has a satellite link."
import * as K from '/core/kit.js'; import { dawn, MAST } from '/scenes/lib/c8/dawn.js'; import { track } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const W = dawn(E); const y0 = W.R.deckY + 15.7; const r = K.rnd(810);
  const NG = 5, Gl = addParticles(NG, { col: '#2b1830', stretch: 0.15 }), gp = []; for (let i = 0; i < NG; i++) gp.push([-40 + r() * 30, y0 + 12 + r() * 10, z0() + r() * 10, 0.5 + r() * 0.4, r() * 6]);
  function z0() { return MAST.z - 20; }
  camera.fov = 48;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 30 + t; const u = K.ease(f / 53);
    camera.position.set(MAST.x + 9, y0 + 1.2, MAST.z + 13); camera.lookAt(MAST.x, y0 + K.lerp(5.5, 9.5, u), MAST.z); camera.updateMatrixWorld(); W.sea.follow(camera); track('dome', f, new THREE.Vector3(MAST.x, y0 + 8.7, MAST.z), camera);
    for (let i = 0; i < NG; i++) { const q = gp[i]; Gl.pos[i * 3] = q[0] + t * 3; Gl.pos[i * 3 + 1] = q[1] + Math.sin(t * 2 + q[4]) * 0.4; Gl.pos[i * 3 + 2] = q[2]; Gl.vel[i * 3] = Math.sin(t * 9 + q[4]) > 0 ? 3 : -3; Gl.vel[i * 3 + 1] = 2; Gl.size[i] = 0.12; Gl.alpha[i] = 0.9; }
    Gl.commit();
  } };
}
