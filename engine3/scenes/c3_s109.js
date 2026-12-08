// c3 s109 (2.8 s): low wide, Kirito's height, Nalu over him, slow push-in. He looks down at the boy. L8 "First, you learn to stand."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's109'); S.n.set(POSES.stand); S.n.root.position.set(NP[0] - 0.2, 0, NP[2] - 0.7); S.n.root.rotation.y = -0.4; S.n.ground(0);
  const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 1), K.toon('#7a6858', '#1e1713', { mid: '#4a3d33' })); st.position.set(NP[0] + 0.15, 0.12, NP[2] - 0.45); E.scene.add(st); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 84, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.k.J.head.rotation.x = -0.35; S.update(f, { n: { look: [-0.3, -0.7] }, k: { lookY: 0.8, open: 0.85, sad: -0.3 } }); const h = kh(), n = nh(), z = 1 - 0.25 * K.ease(t / 2.8);
    S.cam([h.x - 0.9 * z, h.y - 0.05, h.z + 1.6 * z], [(h.x + n.x) / 2, (h.y + n.y) / 2 + 0.1, (h.z + n.z) / 2], 40, [h.x, 0, h.z]);
  } };
}
