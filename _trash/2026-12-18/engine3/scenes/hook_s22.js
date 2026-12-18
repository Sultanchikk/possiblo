// Hook shot 22: pilot's POV through the windshield. The helicopter rises; a figure appears in the rain right in front of the glass. Rotor roar, pilot gasps.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito } from '/scenes/lib/kirito.js'; import { BULLET } from '/scenes/hook_s21.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, addParticles, GLOW } = E; const W = world(E); const [hx, hy, hz] = W.R.helipad; const r = K.rnd(22); GLOW.amount = 0.7;
  // cockpit shell rigidly attached to the camera: pillars, frame, dash with glowing instruments
  const cock = new THREE.Group(); scene.add(cock); const dark = K.toon('#23262e', '#0c0d11'), dash = K.toon('#2d3038', '#121318');
  const add = (geo, mat, p, rot) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...p); if (rot) m.rotation.set(...rot); cock.add(m); return m; };
  add(new THREE.BoxGeometry(0.08, 1.6, 0.08), dark, [-0.62, 0.1, -0.85], [0, 0, -0.32]); add(new THREE.BoxGeometry(0.08, 1.6, 0.08), dark, [0.62, 0.1, -0.85], [0, 0, 0.32]);
  add(new THREE.BoxGeometry(0.05, 1.2, 0.05), dark, [0, 0.2, -0.95]); add(new THREE.BoxGeometry(2.2, 0.1, 0.12), dark, [0, 0.62, -0.9]);
  add(new THREE.BoxGeometry(2.0, 0.42, 0.7), dash, [0, -0.55, -0.75], [-0.25, 0, 0]);
  const gm = K.flat('#7dffc4', { ink: false }), om = K.flat('#ffb347', { ink: false });
  for (let i = 0; i < 6; i++) { const g = add(new THREE.CircleGeometry(0.055, 18), i % 3 ? gm : om, [-0.55 + i * 0.22, -0.36, -0.52], [-0.35, 0, 0]); g.scale.setScalar(i % 2 ? 1 : 0.8); }
  // raindrops beaded on the glass + streaks running
  const NG = 220, GD = addParticles(NG, { col: '#cbd8ea', ring: true }), gd = []; for (let i = 0; i < NG; i++) gd.push([(r() - 0.5) * 1.9, (r() - 0.3) * 1.2, 0.006 + r() * 0.012, r()]);
  const k = kirito(scene); k.set(BULLET); k.curl('L', 1); k.curl('R', 1);
  camera.fov = 62; const C0 = new THREE.Vector3(hx + 1.5, hy + 3.2, hz + 3.5); const APPEAR = 13;
  return { frames: 32, update(f) {
    const t = f / FPS; G.uTime.value = 34 + t;
    const rise = 0.9 * t * t + 1.2 * t, sh = 0.012 + (f >= APPEAR && f < APPEAR + 8 ? 0.04 * Math.exp(-(f - APPEAR) / 3) : 0);
    camera.position.set(C0.x + Math.sin(f * 11) * sh, C0.y + rise + Math.cos(f * 13) * sh, C0.z + 0.3 * t); camera.rotation.set(-0.12 + (f >= APPEAR ? 0.08 * K.ease((f - APPEAR) / 5) : 0), 0.9, Math.sin(t * 2) * 0.015, 'YXZ');
    camera.updateMatrixWorld(); cock.position.copy(camera.position); cock.quaternion.copy(camera.quaternion); W.sea.follow(camera);
    // the figure rises into view just beyond the glass, hangs at the top of its arc (facing us), then the shot cuts
    const fw = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const a = K.ease((f - APPEAR + 6) / 9), base = camera.position.clone().addScaledVector(fw, 2.7).addScaledVector(rt, 0.65);
    k.root.position.set(base.x, base.y - 7 + 5.75 * a, base.z); k.root.rotation.set(0, Math.atan2(camera.position.x - base.x, camera.position.z - base.z), 0); k.root.visible = f > APPEAR - 7;
    k.face({ brow: 0.5, open: 1, lookX: 0, lookY: 0.1 });
    for (let i = 0; i < NG; i++) { const q = gd[i], run = (q[3] > 0.7 ? ((t * 0.8 + q[3]) % 1) * 0.6 : 0); const p = new THREE.Vector3(q[0], q[1] - run, -0.82).applyMatrix4(camera.matrixWorld);
      GD.pos[i * 3] = p.x; GD.pos[i * 3 + 1] = p.y; GD.pos[i * 3 + 2] = p.z; GD.size[i] = q[2]; GD.alpha[i] = 0.55; }
    GD.commit();
  } };
}
