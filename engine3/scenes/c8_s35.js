// c8 s35 (66.4-67.6 s, 36 f): low on the deck under the rail, looking up and out, 24 mm. He jumps backwards off the rail: arms up,
// a back dive; the silhouette arcs out over the sunrise. The camera tilts up with him. Whoosh.
import * as K from '/core/kit.js'; import { railSet, railStand } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles } = E; const S = railSet(E); S.kai.root.visible = false; S.kn.visible = false; camera.fov = 66;
  const k = S.k; const D = addParticles(24, { col: '#ffe8c8', col2: '#c89a70', stretch: 0.02 }); const r = K.rnd(35); const dp = [];
  for (let i = 0; i < 24; i++) dp.push([(r() - 0.5) * 0.3, r() * 0.4, (r() - 0.5) * 0.4, r() * 0.15]);
  return { frames: 36, update(f) {
    const t = f / 30; G.uTime.value = 247.4 + t; S.M.update(t + 32, 1.5);
    const load = K.ease(Math.min(1, f / 8)), jf = Math.max(0, f - 8) / 30;            // crouch-load 8 f, then the flight
    if (jf <= 0) { railStand(S, 1 - 0.35 * load, 0, { shL: [-0.3 * load, 0, 0.1], shR: [-0.3 * load, 0, -0.1] }); }
    else { railStand(S, 1, 0, { shL: [-2.9, 0, 0.15], shR: [-2.9, 0, -0.15], elL: [0, 0, 0], elR: [0, 0, 0], spine: [-0.25, 0, 0], neck: [-0.4, 0, 0], head: [-0.3, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0] });
      // pivot about the hips: backward rotation + ballistic arc out to -z
      const hp = new THREE.Vector3(); k.J.hips.getWorldPosition(hp); const ang = -Math.PI * 0.75 * Math.min(1, jf * 1.1), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), ang);
      const off = k.root.position.clone().sub(hp).applyQuaternion(q); k.root.quaternion.premultiply(q);
      const tgt = new THREE.Vector3(hp.x, hp.y + 3.2 * jf - 5.0 * jf * jf, hp.z - 6.0 * jf); k.root.position.copy(tgt).add(off); k.root.updateMatrixWorld(true); }
    k.face({ brow: 0.04, open: 0.8 }); k.curl('L', 0.1); k.curl('R', 0.1);
    for (let i = 0; i < 24; i++) { const a = jf - dp[i][3]; const on = a > 0 && a < 0.5; D.pos[i * 3] = S.X + 3.5 + dp[i][0]; D.pos[i * 3 + 1] = S.Y + 0.1 + dp[i][1] * a * 4 - 4 * a * a; D.pos[i * 3 + 2] = S.Z + dp[i][2] - a * 1.5;
      D.vel.set([0, -2, -1.5], i * 3); D.size[i] = on ? 0.012 : 0; D.alpha[i] = on ? 0.8 : 0; }
    D.commit();
    const u = K.ease(f / 35); camera.position.set(S.X + 5.1, S.Y - 1.0, S.Z + 2.6); camera.lookAt(S.X + 3.1, S.Y + 0.9 - 1.3 * u, S.Z - 4 - 2 * u); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
