// c3 s61 (2.2 s): medium, knee height, static. Toa's mother lays a sealskin over both of them. M6b "Toa snores. You don't mind."
import * as K from '/core/kit.js'; import { sleepSet, MAT } from '/scenes/lib/c3/sleep.js'; import { POSES } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = sleepSet(E, 's61', { mother: true });
  S.m.root.position.set(MAT[0] + 0.15, 0, MAT[2] - 1.0); S.m.root.rotation.y = 0; S.m.ground(0);
  // the sealskin: a cloth grid that falls from her hands and settles over a height field made from both boys' bones (heads stay out)
  E.scene.updateMatrixWorld(true); const pts = [];
  for (const p of [S.k, S.t]) for (const b of ['hips', 'spine', 'chest', 'hipL', 'hipR', 'knL', 'knR', 'anL', 'anR', 'shL', 'shR', 'elL', 'elR']) if (p.J[b]) { const v = p.J[b].getWorldPosition(new THREE.Vector3()); pts.push([v.x, v.y + 0.08, v.z]); }
  const C0 = new THREE.Vector3(MAT[0] + 0.03, 0, MAT[2] + 0.35);
  const g = new THREE.PlaneGeometry(1.25, 1.0, 40, 32); g.rotateX(-Math.PI / 2); g.rotateY(0.15); const P0 = g.attributes.position.array.slice(); const pos = g.attributes.position;
  const H = []; for (let i = 0; i < pos.count; i++) { const x = P0[i * 3] + C0.x, z = P0[i * 3 + 2] + C0.z; let h = 0.035;
    for (const q of pts) { const d2 = ((x - q[0]) ** 2 + (z - q[2]) ** 2) / (0.22 * 0.22); h = Math.max(h, 0.035 + (q[1] - 0.035) * Math.exp(-d2)); }
    const e = Math.max(Math.abs(P0[i * 3]) / 0.62, Math.abs(P0[i * 3 + 2]) / 0.5); H.push(h - 0.02 * Math.max(0, e - 0.8) * 5); }
  for (let it = 0; it < 6; it++) { const H2 = H.slice(); for (let r = 0; r <= 32; r++) for (let c = 0; c <= 40; c++) { let sm = 0, n = 0;     // smooth the drape: soft folds, not peaks
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const rr = r + dr, cc = c + dc; if (rr < 0 || rr > 32 || cc < 0 || cc > 40) continue; sm += H[rr * 41 + cc]; n++; }
      H2[r * 41 + c] = sm / n; } H.splice(0, H.length, ...H2); }
  for (let i = 0; i < H.length; i++) H[i] += 0.025;
  const skin = new THREE.Mesh(g, K.toon('#6a625a', '#24201c', { mid: '#423c36' })); skin.material.side = THREE.DoubleSide; skin.position.copy(C0); E.scene.add(skin);
  return { frames: 66, update(f) {
    const a = K.ease(Math.min(1, f / 44));
    S.m.set(Object.assign({}, POSES.stand, { spine: [0.75 * a + 0.2, 0, 0], neck: [0.3, 0, 0], shL: [-1.1 + 0.3 * a, 0, 0.15], shR: [-1.1 + 0.3 * a, 0, -0.15], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0], hipL: [-0.5 * a, 0, 0], hipR: [-0.5 * a, 0, 0], knL: [0.7 * a, 0, 0], knR: [0.7 * a, 0, 0] })); S.m.ground(0);
    for (let i = 0; i < pos.count; i++) { const x = P0[i * 3], z = P0[i * 3 + 2]; const hang = 0.9 - 0.5 * Math.max(0, -z - 0.1) - 0.6 * x * x;   // held up by its far edge
      const w = Math.sin(f * 0.25 + x * 6) * 0.02 * (1 - a); pos.setXYZ(i, x, hang * (1 - a) + H[i] * a + w, z - 0.25 * (1 - a) * (z + 0.5)); }
    pos.needsUpdate = true; g.computeVertexNormals();
    S.update(f, Object.assign(S.zz(f), { m: { look: [0, -0.6], smile: 0.3 } })); S.fill(0.6);
    S.cam([MAT[0] - 1.5, 0.5, MAT[2] + 1.7], [MAT[0], 0.35, MAT[2] - 0.2], 34, MAT);
  } };
}
