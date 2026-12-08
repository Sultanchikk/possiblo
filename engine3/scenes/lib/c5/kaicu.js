// c5 only: Kai kneeling by the sand drawing (year 10), for the close-ups s18, s20, s22 and the over-shoulder s23.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { lip } from '/scenes/lib/c5/lips.js'; const { THREE } = K;
export function kaiShot(frames, { line = null, lineAt = 0.1, cam, shake = 0, crowd = true, lamp = true, sandStage = 0, sandP = 0.36, lookUp = 1, halo = 1 }) {
  return async function build(E) {
    const { scene, camera, G } = E; const C = C5.cave(E); const r = K.rnd(frames);
    const ppl = crowd ? C5.people(scene) : []; const S = C5.sand(scene); S.draw(sandStage, sandP);
    const kai = C5.tribesman(scene, 'kai'); kai.root.rotation.y = Math.PI; kai.root.position.set(C5.KAI[0], 0, C5.KAI[2]);
    if (lamp) { G.uPL.value[6].set(C5.KAI[0] + 0.7, 0.35, C5.KAI[2] - 0.5); G.uPLc.value[6].set(K.hex('#ffb35a')); G.uPLr.value[6] = 2.6; }
    const H0 = []; { const probe = E.addHalos([[0, -999, 0]], { intensity: 0 }); probe.parent.traverse(o => { const u = o.material && o.material.uniforms; if (u && u.uI && o.isPoints) H0.push([u.uI, u.uI.value]); }); }   // the cave's lamp halos live in the engine's halo scene
    return { frames, update(f) {
      const t = f / 30; G.uTime.value = t; C.update(t); if (halo !== 1) H0.forEach(([u, v]) => { u.value *= halo; });
      const br = Math.sin(t * 5.5), tr = shake * (Math.sin(t * 41) + 0.6 * Math.sin(t * 67 + 1));
      kai.set({ ...C5.KNEEL, spine: [0.3 + 0.03 * br, 0, 0], chest: [0.05 + 0.02 * br, 0, 0], neck: [-0.15 * lookUp, 0, 0], head: [-0.25 * lookUp, 0, 0],
        shL: [-0.45, 0, 0.12], shR: [-0.5, 0, -0.12], elL: [-0.7 + tr, 0, 0], elR: [-0.75 - tr, 0, 0], wrL: [tr * 0.8, 0, 0], wrR: [-tr * 0.8, 0, 0] });
      kai.root.position.set(C5.KAI[0], 0, C5.KAI[2]); kai.ground(0);
      const o = line ? lip(line, t - lineAt) : 0; kai.face({ open: Math.max(0.12 + 0.08 * br, o * 0.9), blink: (t % 2.3) > 2.2 });
      ppl.forEach(P => C5.lookAt(P, [C5.KAI[0], 1, C5.KAI[2]], 1));
      kai.root.updateMatrixWorld(true); const hd = new THREE.Vector3(); kai.J.head.getWorldPosition(hd);
      cam(camera, t, hd, frames / 30); camera.updateMatrixWorld();
    } };
  };
}
