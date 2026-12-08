// c3 s107 (2.4 s): low wide, floor level, wide lens, static. Nalu stands and lifts a stone the size of a melon. Sound: stone scrape.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's107'); const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15, 1), K.toon('#7a6858', '#1e1713', { mid: '#4a3d33' })); st.scale.set(1.1, 0.85, 1); E.scene.add(st);
  const R0 = [NP[0] + 0.55, 0.12, NP[2] - 0.6]; const N0 = S.n.root.position.clone(); const v = new THREE.Vector3(), w = new THREE.Vector3();
  return { frames: 72, update(f) { const t = f / 30;
    const up = K.ease(Math.min(1, t / 1.0)), lift = K.ease(Math.min(1, Math.max(0, (t - 1.0) / 1.0)));
    S.n.set(Object.assign({}, POSES.stand, { spine: [0.9 * (1 - lift) * up + 0.6 * (1 - up), 0, 0], hipL: [-1.5 * (1 - up) - 0.8 * up * (1 - lift), 0, 0.05], hipR: [-1.5 * (1 - up) - 0.8 * up * (1 - lift), 0, -0.05],
      knL: [1.45 * (1 - up) + 0.9 * up * (1 - lift), 0, 0], knR: [1.45 * (1 - up) + 0.9 * up * (1 - lift), 0, 0], shL: [-1.0 - 0.3 * lift, 0, 0.35], shR: [-1.0 - 0.3 * lift, 0, -0.35], elL: [-0.6, 0, 0], elR: [-0.6, 0, 0] }));
    S.n.root.position.set(N0.x + 0.4 * up, 0, N0.z - 0.5 * up); S.n.root.rotation.y = -0.6 * up; S.n.ground(0); E.scene.updateMatrixWorld(true);
    S.n.J.wrL.getWorldPosition(v); S.n.J.wrR.getWorldPosition(w); const m = v.add(w).multiplyScalar(0.5);
    if (up >= 1) st.position.set(m.x, Math.max(0.12, m.y - 0.12), m.z); else st.position.set(...R0); S.update(f, { k: { open: 0.8, lookX: 0.5, lookY: 0.4 } });
    S.cam([NP[0] - 0.1, 0.12, NP[2] + 1.9], [NP[0] + 0.35, 0.8, NP[2] - 0.4], 60);
  } };
}
