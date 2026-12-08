// c3 s94 (1.4 s): insert, long lens, static. Nalu taps Kirito's chest twice with one finger. Sound: two soft taps.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's94'); const tgt = S.k.J.chest.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0.0, 0.03, 0.1)); const v = new THREE.Vector3();
  return { frames: 42, update(f) { const t = f / 30;
    const tap = Math.max(0, Math.sin(Math.min(1, t / 1.1) * Math.PI * 2 * 2)) ; S.n.set(Object.assign({}, POSES.sitEdge, { shR: [-1.3, 0, -0.9], elR: [-0.4, 0, 0] })); seatAt(S.n, 0.0); S.n.curl('R', 0.7);
    E.scene.updateMatrixWorld(true); S.n.J.wrR.getWorldPosition(v); const want = tgt.clone().add(new THREE.Vector3(0.05, 0, 0.06 + 0.05 * tap));
    S.n.J.shR.rotation.y += 0; S.n.root.position.add(want.sub(v).multiplyScalar(1)); S.update(f, { k: { open: 0.5, sad: 0.6, lookY: -0.4 } });
    S.cam([tgt.x - 0.2, tgt.y + 0.05, tgt.z + 0.9], [tgt.x + 0.03, tgt.y, tgt.z], 20, [tgt.x, 0, tgt.z]);
  } };
}
