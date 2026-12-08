// c3 s40 (1.6 s): close on Nalu's hand, long lens, static. He holds out a fish, without a word.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export function fishMesh() { const g = new THREE.Group(), m = K.toon('#9aa6a8', '#3d474c', { mid: '#6a777b' }), d = K.toon('#d8dccc', '#7a8070');
  const b = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), m)); b.scale.set(3.2, 1, 0.45); g.add(b);
  const t = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 3), m)); t.rotation.z = Math.PI / 2; t.position.x = 0.19; t.scale.set(1, 1, 0.3); g.add(t);
  const e = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), d)); e.position.set(-0.12, 0.012, 0.02); g.add(e); return g; }
export async function build(E) {
  const S = caveSet(E, 's40', { kid: 'wall', nalu: 'sit' }); const fish = fishMesh(); E.scene.add(fish);
  return { frames: 48, update(f) {
    const a = K.ease(Math.min(1, f / 24)); S.n.set(Object.assign({}, POSES.sitCross, { shR: [-1.0 * a + 0.35 * (1 - a), 0, -0.1], elR: [-0.4 - 0.7 * (1 - a), 0, 0] })); E.scene.updateMatrixWorld(true);
    const W = S.n.J.wrR.getWorldPosition(new THREE.Vector3()); fish.position.copy(W).add(new THREE.Vector3(-0.1, -0.02, 0)); fish.rotation.set(0, 1.4, 0);
    S.k.root.visible = false; S.update(f); const KH = S.head(S.k, 0); S.cam([KH.x + 0.1, KH.y - 0.05, KH.z + 0.15], [W.x - 0.1, W.y, W.z], 26, [W.x, 0.5, W.z]);
  } };
}
