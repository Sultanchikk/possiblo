// Chunk 3 the rescue (s20-s23): deep and black, a cyan glow (the light that leaks from the tribe's crack in the trench wall).
// Nalu swims in, cuts the chain with his stone knife and drags the boy sideways into the wall.
// rescueSet(E, opts) -> fallSet fields + {n (Nalu), knifeToHand(), place(bone, target), CY (cyan light pos)}
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; import { tribesman, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export const DEPTH = 92;
export function rescueSet(E, opts = {}) {
  const { scene, G } = E; const S = fallSet(E, { bubbles: opts.bubbles ?? 60 }); S.pose('limp'); S.emit(0.25);
  const n = tribesman(scene, 'nalu'); n.set(POSES.swim); n.face({ tense: 0.4, brow: -0.2 });
  const tmp = new THREE.Vector3();
  const R = Object.assign(S, { n,
    knifeToHand(L = 'R') { const k = n.knife; if (!k) return; k.parent.remove(k); n.J['wr' + L].add(k); k.position.set(0, -0.06, 0.02); k.rotation.set(Math.PI, 0, Math.PI * 0.55); k.scale.setScalar(1.9);
      const bl = K.toon('#cfd8e0', '#56616d', { mid: '#8e9aa6', emit: 0.3, emitCol: '#8fe6ee' }); k.children[0].material = bl; },
    /** move Nalu's root so that his bone `b` lands on target */
    place(b, target) { scene.updateMatrixWorld(true); n.J[b].getWorldPosition(tmp); n.root.position.add(new THREE.Vector3().subVectors(target, tmp)); scene.updateMatrixWorld(true); },
    cyan(p, r = 4, k = 1) { G.uPL.value[6].set(...p); G.uPLc.value[6].set(K.hex('#36d6e0').multiplyScalar(k)); G.uPLr.value[6] = r; },
  });
  return R;
}
