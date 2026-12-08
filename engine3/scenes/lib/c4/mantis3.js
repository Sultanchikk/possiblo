// Chunk 4 fact cutaway s70-s72: a mantis shrimp at its burrow (macro). Coral-rubble sand, a snail as the target,
// the cavitation bubble behind the club (particle shell + soft core) and its collapse flash (halo burst + spark).
// Scale is real: the shrimp is 16 cm long, the camera sits 20-40 cm away.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { mantis } from '/scenes/lib/c4/fauna.js'; const { THREE } = K;
export function burrow(E) {
  const { scene, addParticles, addHalos } = E; const L = D4.look(E, 1); E.G.uFogEnd.value = 4; E.INK.width = 1.2; const r = K.rnd(70);
  const sand = K.toon('#c9b58c', '#4a3f2c', { mid: '#8a7a5a', post: `{ vec2 q = vWPos.xz * 90.0; float n = sin(q.x * 1.7 + sin(q.y * 1.3)) * sin(q.y * 2.1 + sin(q.x * 0.7)); col *= 0.93 + 0.08 * n; }` });
  const g = new THREE.PlaneGeometry(3, 3, 140, 140); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x + 0.06, z); let y = 0.004 * Math.sin(x * 40 + z * 13) + 0.003 * Math.sin(z * 55 - x * 9);
    y += 0.022 * Math.exp(-((d - 0.05) ** 2) / 0.0006) - 0.05 * Math.max(0, 1 - d / 0.035); p.setY(i, y); }   // rim mound round the burrow, the hole itself
  g.computeVertexNormals(); scene.add(K.tagMesh(new THREE.Mesh(g, sand)));
  const hole = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.03, 24).rotateX(-Math.PI / 2), K.flat('#050403'))); hole.position.set(-0.06, -0.012, 0); scene.add(hole);
  // rubble and shell bits
  const rub = [K.toon('#d9cdb6', '#6a5f4c'), K.toon('#b59a86', '#4d3d33'), K.toon('#e8a49a', '#7a4038')];
  for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = 0.08 + r() * 0.5, s = 0.003 + r() * r() * 0.012; const m = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), rub[i % 3])); m.position.set(-0.06 + Math.cos(a) * d, s * 0.4, Math.sin(a) * d); m.rotation.set(r() * 3, r() * 3, r() * 3); scene.add(m); }
  // the snail (target): a cone shell with a spiral band
  const shm = K.toon('#e9d7b0', '#6e5a3a', { mid: '#b49a6c', post: `{ float b = step(0.5, fract(atan(vWPos.z - 0.0, vWPos.x - 0.09) * 0.95 + vWPos.y * 260.0)); col *= 0.8 + 0.25 * b; }` });
  const snail = new THREE.Group(); snail.position.set(0.1, 0.008, 0.004); scene.add(snail);
  const sh = K.tagMesh(new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.026, 18), shm)); sh.rotation.z = 1.2; sh.position.y = 0.006; snail.add(sh);
  const sb = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.011, 16, 10), shm)); sb.scale.set(1, 0.8, 1); sb.position.set(-0.006, 0.004, 0); snail.add(sb);
  // the shrimp, head out of the burrow, tail down the hole
  const M = mantis(scene, { len: 0.16 }); M.g.position.set(-0.02, 0.004, 0); M.g.rotation.z = 0.22;
  D4.lights(E, [[[0.15, 0.25, 0.2], '#fff1d6', 0.9], [[-0.2, 0.12, -0.15], L.glow, 0.7], [[0.05, 0.05, 0.12], '#9fe6ff', 0.35]]);
  const sn = D4.snow(E, { c: [0, 0.15, 0], size: [0.8, 0.3, 0.8], col: L.snow, s0: 0.0006, s1: 0.0018, n: 500 });
  // bubble: a ring of points on the silhouette + a faint core; flash: halo burst
  const NB = 3, BP = addParticles(NB, { col: '#effcff', ring: true, soft: 0.05 }); const core = addParticles(1, { col: '#cff6ff', soft: 0.95 });
  const fl = addHalos([[0, 0, 0]], { size: 0.02, minPx: 0, col: '#fff3c8', intensity: 0 });
  const B = { c: new THREE.Vector3(), r: 0 };
  return { L, M, snail, sn, B,
    /** bubble at centre c (world), radius r; flash 0..1 */
    bubble(c, r, flash, cam) { B.c.copy(c); B.r = r; const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      const off = [[0, 0, 1, 1], [-0.25, 0.3, 0.22, 0.9], [0.0, 0.0, 0.82, 0.25]];   // shell, highlight fleck, inner ring
      off.forEach(([ox, oy, k, al], i) => { const q = c.clone().addScaledVector(right, ox * r).addScaledVector(up, oy * r); BP.pos[i * 3] = q.x; BP.pos[i * 3 + 1] = q.y; BP.pos[i * 3 + 2] = q.z; BP.size[i] = 2 * r * k; BP.alpha[i] = r > 0.0005 ? al : 0; });
      BP.commit(); core.pos[0] = c.x; core.pos[1] = c.y; core.pos[2] = c.z; core.size[0] = r * 1.9; core.alpha[0] = r > 0.0005 ? 0.18 : 0; core.commit();
      fl.geometry.attributes.position.setXYZ(0, c.x, c.y, c.z); fl.geometry.attributes.position.needsUpdate = true; fl.material.uniforms.uI.value = flash * 3; fl.material.uniforms.uSize.value = 0.01 + 0.06 * flash; },
    update(t, look = 1) { E.G.uTime.value = t; M.update(t, look); sn.update(t); } };
}
/** world position of the front tip of the near club */
export function clubTip(M) { const c = M.clubs[1].el; c.updateMatrixWorld(true); return new THREE.Vector3(0, 0.016, 0).applyMatrix4(c.matrixWorld); }
