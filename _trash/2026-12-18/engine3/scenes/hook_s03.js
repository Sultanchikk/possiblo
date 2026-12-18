// Hook shot 3 (0:04-0:06): high angle over the rail, camera climbs above the deck. Crew in orange slickers lean into the wind; a flag cracks.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; const W = world(E); const DY = W.R.deckY, D = W.R.D, L = W.R.L;
  const CM = P.crewMats(); const crew = []; const r = K.rnd(5);
  const spots = [[-14, D / 2 - 3.2, 1.3], [-11.5, D / 2 - 4.5, 1.7], [-6, D / 2 - 2.6, 1.5], [-1.5, D / 2 - 6.5, 1.9], [3, D / 2 - 3.5, 1.2], [-19, D / 2 - 8, 1.6]];
  for (const [x, z, yaw] of spots) { const w = P.worker(CM); w.root.position.set(x, DY + 0.5, z); w.root.rotation.y = yaw; scene.add(w.root); crew.push({ w, ph: r() * 6, yaw }); }
  // flag on a pole at the rail corner, wind blows toward -x
  const pole = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 8, 8), W.M.white)); pole.position.set(-12, DY + 4.5, D / 2 + 0.6); scene.add(pole);
  const flagMat = K.toon('#1f6fb5', '#0f3a63', { side: THREE.DoubleSide, surface: `
      vec2 q = vUv - 0.5; q.x *= 1.6; float m = step(abs(length(q) - 0.3), 0.035);
      if (abs(q.x) < 0.22) { float s = 0.11 * sin(q.x * 15.0); m = max(m, step(abs(q.y - s), 0.03)); m = max(m, step(abs(q.y + s), 0.03)); }
      if (m > 0.5) { lit = vec3(0.86, 0.9, 0.95); shd = vec3(0.45, 0.5, 0.6); }`, displace: `
      float u = uv.x; wp.z += sin(u * 9.0 - uTime * 16.0) * 0.28 * u + sin(u * 4.0 - uTime * 9.0 + uv.y * 2.0) * 0.18 * u;
      wp.y += sin(u * 6.0 - uTime * 12.0) * 0.08 * u - u * 0.25;
      float dz = cos(u * 9.0 - uTime * 16.0) * 9.0 * 0.28 * u * 0.33; wn = normalize(vec3(-dz * 0.4, 0.15, 1.0)) * sign(wn.z + 1e-4);` });
  const fg = new THREE.PlaneGeometry(5.0, 3.1, 36, 12); fg.translate(-2.5, 0, 0); { const uv = fg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); }
  const flag = K.tagMesh(new THREE.Mesh(fg, flagMat)); flag.position.set(-12, DY + 6.9, D / 2 + 0.6); scene.add(flag);
  // white Helix mark on the flag
  // rain splashes bouncing on the deck
  const NS = 900, SP = addParticles(NS, { col: '#b8c6da', ring: true }); const sp = []; for (let i = 0; i < NS; i++) sp.push([-L / 2 + r() * L * 0.7, D / 2 - r() * 22, r()]);
  const P0 = new THREE.Vector3(-4, DY + 6.5, D / 2 + 9), P1 = new THREE.Vector3(-2, DY + 17, D / 2 + 15); camera.fov = 50;
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = t + 14.0; const e = K.ease(f / 59);
    camera.position.lerpVectors(P0, P1, e); camera.lookAt(new THREE.Vector3(-8, DY + 0.5, D / 2 - 6)); W.sea.follow(camera);
    for (const c of crew) { const g = Math.sin(t * 2.2 + c.ph); c.w.set({ lean: 0.3 + 0.05 * g, sway: 0.04 * g, armL: 0.6 + 0.1 * g, armR: -0.2, elbL: -1.2, elbR: -0.3, head: -0.3, headX: 0.35 }); }
    for (let i = 0; i < NS; i++) { const ph = (t * 3.0 + sp[i][2]) % 1; SP.pos[i * 3] = sp[i][0]; SP.pos[i * 3 + 1] = DY + 0.55; SP.pos[i * 3 + 2] = sp[i][1]; SP.size[i] = 0.08 + ph * 0.25; SP.alpha[i] = (1 - ph) * 0.6; }
    SP.commit();
  } };
}
