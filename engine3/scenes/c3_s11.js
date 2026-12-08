// c3 s11 (1.8 s): from under the water looking up, wide lens, static, shake on entry. Impact: a white crater of bubbles,
// the deck lamps wobble through it. Sound: splash, then the muffled roar.
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const S = fallSet(E); const r = K.rnd(11);
  const NC = 1400, C = addParticles(NC, { col: '#eaf6fb', ring: true }), cc = []; for (let i = 0; i < NC; i++) { const a = r() * 6.283, rr = Math.pow(r(), 0.6); cc.push([Math.cos(a) * rr, Math.sin(a) * rr, r(), 0.01 + r() * r() * 0.09, r()]); }
  camera.fov = 64; const CP = new THREE.Vector3(X + 1.0, -6.2, Z + 3.0); camera.up.set(0, 0, -1);
  return { frames: 54, update(f) { const t = f / 30; G.uTime.value = 62 + t; const te = Math.max(0, t - 0.25);   // enters at 0.25 s
    const d = te > 0 ? Math.min(5, te * 5.5 - te * te * 1.5) : -3 + t * 12; S.update(t, Math.max(0.5, d), { vfall: 4 }); S.emit(te > 0 ? 1 : 0);
    if (te <= 0) S.k.root.position.y = -d;
    for (let i = 0; i < NC; i++) { const q = cc[i], a = te > 0 ? Math.min(1, te * (1.4 + q[4])) : 0;   // crater: a column of white bubbles behind him, spreading
      const y = -q[2] * Math.min(d, 5) * 0.95 - 0.1, rad = (0.2 + 0.9 * a) * (0.4 + 0.6 * (1 - q[2]));
      C.pos[i * 3] = X + q[0] * rad; C.pos[i * 3 + 1] = y + a * 0.6 * q[4]; C.pos[i * 3 + 2] = Z + q[1] * rad; C.size[i] = q[3] * (1 + a); C.alpha[i] = te > 0 ? 0.9 * (1 - 0.6 * Math.max(0, te - 0.8)) : 0; }
    C.commit();
    const sh = te > 0 && te < 0.4 ? (0.4 - te) * 0.25 : 0;
    camera.position.copy(CP).add(new THREE.Vector3(Math.sin(f * 7.1) * sh, Math.sin(f * 5.3) * sh, 0)); camera.lookAt(X, 0, Z + 0.4); camera.updateMatrixWorld(); S.W.sea.follow(camera); } };
}
