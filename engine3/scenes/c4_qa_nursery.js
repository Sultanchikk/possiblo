import * as K from '/core/kit.js'; import { nursery, hold, MP, MOM } from '/scenes/lib/c4/nursery3.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = nursery(E); const { mom, kai, k, B } = W; kai.root.visible = false; k.root.visible = false;
  const VAR = [[0.7, 0.2], [-0.7, 0.2], [0.7, -0.2], [-0.7, -0.2]];
  return { frames: 4, update(f) { W.update(3, camera); const [y, z] = VAR[f];
    mom.set(Object.assign({}, MP.kneelCradle, { shL: [-0.5, y, z], shR: [-0.5, -y, -z], elL: [-1.7, 0, 0], elR: [-1.7, 0, 0] })); mom.root.position.copy(MOM); mom.root.rotation.y = 0; mom.ground(); mom.face({ smile: 0.6, look: [0, -0.6] });
    hold(B, mom, { head: 'L' }); camera.fov = 40; camera.position.set(MOM.x, 0.8, MOM.z + 1.8); camera.lookAt(MOM.x, 0.7, MOM.z); camera.updateMatrixWorld(); } };
}
