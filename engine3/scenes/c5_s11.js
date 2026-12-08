// c5 s11 (2.7 s): CU on the hull plating, 85 mm, tiny drift. A yellow welding tractor crawls along a seam between outer plates
// 30 cm thick (one plate is still missing, so its edges show the thickness); the arc flares, sparks pour, rain hisses to steam
// on the hot bead. The yard lamps glow far behind, beyond the curve of the hull.
import * as K from '/core/kit.js'; import * as Y from '/scenes/lib/c5/shipyard.js'; const { THREE } = K;
const FPS = 30, T = 0.3;                                    // plate thickness (m)
export async function build(E) {
  const { scene, camera, G, addHalos, addParticles } = E; const r = K.rnd(11);
  const M = Y.mats(); const S = Y.yard(M, { scaffold: false }); Y.look(E, S);
  const R0 = Y.HR, HY = Y.HY;
  // outer plating: annular sectors, angle step 0.14 rad, 3.2 m long; one plate missing
  const DA = 0.14, DZ = 3.2, gap = 0.05;
  const sector = (a0, a1, z0) => { const sh = new THREE.Shape(), n = 12;
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * (R0 + T), Math.sin(a) * (R0 + T)); }
    for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; sh.lineTo(Math.cos(a) * R0, Math.sin(a) * R0); }
    const g = new THREE.ExtrudeGeometry(sh, { depth: DZ - gap, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); K.add(g, M.hull, K.M4([0, HY, z0])); };
  for (let i = -3; i <= 3; i++) for (let j = -6; j <= 1; j++) { if (i === 1 && j === -2) continue; sector(i * DA + gap / R0, (i + 1) * DA - gap / R0, j * DZ); }
  // inner layer visible in the hole: frame rib + stud welds
  for (let k = 0; k < 6; k++) K.cyl([Math.cos(1.5 * DA) * (R0 + 0.02), HY + Math.sin(1.5 * DA) * (R0 + 0.02), -2 * DZ + 0.4 + k * 0.5], 0.04, 0.05, M.dark, [0, 0, Math.PI / 2], 8);
  // magnetic track for the tractor along the seam at angle a = DA (between plate rows 0 and 1)
  const AS = DA, seamP = z => new THREE.Vector3(Math.cos(AS) * (R0 + T), HY + Math.sin(AS) * (R0 + T), z), nrm = new THREE.Vector3(Math.cos(AS), Math.sin(AS), 0);
  const tang = new THREE.Vector3(-Math.sin(AS), Math.cos(AS), 0);
  { const a = seamP(-20).addScaledVector(nrm, 0.06).addScaledVector(tang, -0.55), b = seamP(4).addScaledVector(nrm, 0.06).addScaledVector(tang, -0.55); K.bar(a.toArray(), b.toArray(), 0.05, M.steel, 6); }
  // weld bead along the seam: hot (glowing) just behind the torch, cooling to dark grey
  const beadMat = K.toon('#5a5650', '#1e1c1a', { mid: '#3a3734', uniforms: { uZ: { value: 0 } }, decl: 'uniform float uZ;',
    post: `{ float d = uZ - vWPos.z; float h = d < 0.0 ? 0.0 : exp(-d * 0.9); col = mix(col, mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.85, 0.5), smoothstep(0.6, 1.0, h)), smoothstep(0.02, 0.4, h)); if (d < -0.02) col = vec3(0.05); }` });
  const bg = new THREE.CylinderGeometry(0.045, 0.045, 24, 8, 60); bg.rotateX(Math.PI / 2); const bead = K.tagMesh(new THREE.Mesh(bg, beadMat)); bead.position.copy(seamP(-8)).addScaledVector(nrm, -0.01); scene.add(bead);
  K.flush(scene);
  // the welding tractor: yellow carriage on the track, hazard stripes, arm + torch angled into the seam, hose loop
  const trac = new THREE.Group(); scene.add(trac);
  const yel = M.yellow, dk = M.dark, st = M.steel;
  const part = (geo, mat, p, rot) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...p); if (rot) m.rotation.set(...rot); trac.add(m); return m; };
  // local frame: x = along hull normal (out), y = tangent (around), z = along seam
  part(new THREE.BoxGeometry(0.34, 0.6, 0.7), yel, [0.22, -0.55, 0]);
  part(new THREE.BoxGeometry(0.02, 0.5, 0.12), dk, [0.4, -0.55, -0.2]); part(new THREE.BoxGeometry(0.02, 0.5, 0.12), dk, [0.4, -0.55, 0.05]);
  for (const z of [-0.3, 0.3]) for (const y of [-0.8, -0.3]) part(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 16), dk, [0.06, y, z], [0, 0, Math.PI / 2]);
  part(new THREE.BoxGeometry(0.08, 0.5, 0.08), st, [0.36, -0.25, 0.25], [0, 0, 0]);
  const torch = part(new THREE.CylinderGeometry(0.035, 0.05, 0.45, 12), dk, [0.22, 0.0, 0.42], [0.5, 0, 0.6]);
  part(new THREE.CylinderGeometry(0.02, 0.035, 0.1, 10), st, [0.08, 0.02, 0.56], [0.5, 0, 0.6]);
  { const c = new THREE.CatmullRomCurve3([[0.4, -0.55, -0.35], [0.9, -0.6, -0.9], [1.3, -0.2, -1.8], [1.0, 0.6, -3.5], [0.2, 1.2, -6]].map(p => new THREE.Vector3(...p)));
    part(new THREE.TubeGeometry(c, 40, 0.04, 8), dk, [0, 0, 0]); }
  const Bm = new THREE.Matrix4().makeBasis(nrm, tang, new THREE.Vector3(0, 0, 1)); trac.quaternion.setFromRotationMatrix(Bm);
  // arc light + sparks + steam
  const tipLocal = new THREE.Vector3(0.03, 0.0, 0.62);
  const arc = addHalos([[0, 0, 0]], { size: 0.25, minPx: 14, maxPx: 400, col: '#d8ecff', intensity: 2.0 });
  const SP = Y.sparks(E, [[0, 0, 0]], { n: 900, scale: 0.7, seed: 3 });
  const NS = 120, ST = addParticles(NS, { col: '#c8c4c0', soft: 0.8 }), stq = []; for (let i = 0; i < NS; i++) stq.push([r(), r() * 3, (r() - 0.5) * 0.3, 0.04 + r() * 0.08]);
  camera.fov = 16;
  return { frames: 81, update(f) {
    const t = f / FPS; G.uTime.value = t;
    const zt = -9.2 + t * 0.55; const base = seamP(zt).addScaledVector(nrm, 0.0); trac.position.copy(base); trac.position.z = zt - 0.62; trac.updateMatrixWorld(true);
    const tip = tipLocal.clone().applyMatrix4(trac.matrixWorld); beadMat.uniforms.uZ.value = tip.z;
    arc.geometry.attributes.position.setXYZ(0, tip.x + nrm.x * 0.05, tip.y + nrm.y * 0.05, tip.z); arc.geometry.attributes.position.needsUpdate = true;
    arc.material.uniforms.uI.value = 1.4 + 1.2 * Math.abs(Math.sin(f * 2.9) * Math.sin(f * 1.3 + 0.5));
    G.uPL.value[7].copy(tip).addScaledVector(nrm, 0.4); G.uPLc.value[7].set(K.hex('#bfe0ff')); G.uPLr.value[7] = 2.2 + 0.4 * Math.sin(f * 3.1); G.uNPL.value = 8;
    // camera: 6 m off the hull, slightly below the seam, looking up along it; tiny drift
    const c = seamP(-10.5).addScaledVector(nrm, 9.5).addScaledVector(tang, -2.4); c.z += 0.2 * K.ease(f / 80);
    camera.position.copy(c); camera.lookAt(seamP(-6.9 + 0.12 * K.ease(f / 80)).addScaledVector(tang, 0.35)); camera.updateMatrixWorld();
    SP.update(t, () => [tip.x, tip.y, tip.z]);
    for (let i = 0; i < NS; i++) { const q = stq[i], age = (t * 0.7 + q[0]) % 1, z = tip.z - q[1]; const p = seamP(z).addScaledVector(nrm, 0.05 + age * 1.2).addScaledVector(tang, q[2] + age * 0.6);
      ST.pos[i * 3] = p.x; ST.pos[i * 3 + 1] = p.y; ST.pos[i * 3 + 2] = p.z; ST.size[i] = q[3] * (1 + age * 2); ST.alpha[i] = 0.25 * Math.sin(age * Math.PI) * (z < tip.z ? 1 : 0); }
    ST.commit();
  } };
}
