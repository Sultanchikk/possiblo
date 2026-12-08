// c5 s41 (1.0 s): insert, 85 mm, static. A cord pulled tight around a forearm, the stone blade along it. [SILENT]
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import * as W from '/scenes/lib/c5/warriors.js'; import { caveShot } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
let B;
export const build = caveShot(30, { crowd: false, caveOpts: { lampR: 4.8 }, halo: 0.3, key: { at: [-2.2, 1.6, 1.2], r: 2.5 },
  cast: { man: { kind: 'crowdM', at: [-2.5, 0, 0], yaw: 0.3, pose: t => W.TIE(t * 0.5, 0) } },
  setup(E, A) { B = W.blade(A.man); },
  update(t) { const k = K.ease(Math.min(1, t / 0.5)); B.cords.forEach((c, i) => { const s = 1.25 - 0.25 * k; c.scale.set(s, s, 1); }); },
  cam(c, t, A) { const w = new THREE.Vector3(), e = new THREE.Vector3(); A.man.J.wrR.getWorldPosition(w); A.man.J.elR.getWorldPosition(e); const m = w.clone().add(e).multiplyScalar(0.5);
    const d = w.clone().sub(e); const sdv = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(); if (sdv.z < 0) sdv.negate();
    c.fov = 16; c.position.copy(m).addScaledVector(sdv, 1.5).add(new THREE.Vector3(0, 0.45, 0)); c.lookAt(m); } });
