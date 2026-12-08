// c5 s10 (2.6 s): EWS of the Helix shipyard at night, high from a floodlight gantry corner, 24 mm, slow push-in.
// The deep-diving hull on its cradle under the gantry crane, scaffolding, rain in the floods, welding sparks on the flank.
import * as K from '/core/kit.js'; import * as Y from '/scenes/lib/c5/shipyard.js'; const { THREE } = K;
export const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addBeams, addHalos } = E;
  const M = Y.mats(); const S = Y.yard(M); K.flush(scene); Y.look(E, S);
  addBeams(S.floods.map(p => ({ from: p, to: [p[0] * 0.3, 0, p[2] * 0.6], r0: 0.8, r1: 14 })), { col: '#ffcf8a', intensity: 0.12 });
  const welds = [[Y.HR + 0.2, Y.HY + 3, -22], [Y.HR + 0.3, Y.HY - 2, 8], [Y.HR + 0.2, Y.HY + 5, 30], [Y.HR - 2, Y.HY + Y.HR - 2.5, 18], [Y.HR + 0.3, Y.HY - 5, -40]];
  const arc = addHalos(welds, { size: 3.5, minPx: 10, col: '#cfe6ff', intensity: 1.6 });
  const SP = Y.sparks(E, welds, { n: 1200, scale: 6 });
  camera.fov = 44;
  return { frames: 78, update(f) {
    const t = f / FPS; G.uTime.value = t; const p = K.ease(f / 77);
    arc.material.uniforms.uI.value = 0.9 + 0.8 * Math.abs(Math.sin(f * 2.3) * Math.sin(f * 0.7 + 1));
    camera.position.set(110 - 8 * p, 48 - 3 * p, -110 + 9 * p); camera.lookAt(-4, 12, 4); camera.updateMatrixWorld();
    SP.update(t);
  } };
}
