// Helix underwater drone with claws (owner: c3; used by c3, c5). An invented company's ROV: white and orange hull in the
// Helix livery (same palette as the research sub in deep.js), a yellow headlight, four thrusters, and a three-jaw claw
// on a short arm under the nose. Local frame: nose along +Z, up +Y, about 1.6 m long.
//   const D = drone(E.scene); D.root.position...; D.claw(open 0..1); D.update(t, camera)
//   D.lightPos() -> world position of the headlight (for halos, beams, point lights)
import * as K from '/core/kit.js'; const { THREE } = K;
function logoTex() {                                        // invented Helix mark: a double helix in a circle + wordmark
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d');
  g.fillStyle = '#e9e5dc'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#1f5aa6'; g.lineWidth = 14; g.beginPath(); g.arc(110, 128, 80, 0, 7); g.stroke();
  g.lineWidth = 9; for (const s of [-1, 1]) { g.beginPath(); for (let y = -60; y <= 60; y += 4) { const x = 110 + s * Math.sin(y / 60 * Math.PI) * 38; y === -60 ? g.moveTo(x, 128 + y) : g.lineTo(x, 128 + y); } g.stroke(); }
  g.fillStyle = '#1f5aa6'; g.font = 'bold 92px sans-serif'; g.fillText('HELIX', 210, 160);
  g.font = 'bold 30px monospace'; g.fillStyle = '#2b2f36'; g.font = 'bold 24px monospace'; g.fillText('ROV-7  DEEP SURVEY', 214, 205);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function drone(scene, opts = {}) {
  const root = new THREE.Group(); scene.add(root);
  const M = { white: K.toon('#ece8de', '#7f8894', { mid: '#b6b8b8' }), orange: K.toon('#f08a24', '#8a3e12', { mid: '#c0601a' }), dark: K.toon('#33383f', '#121418', { mid: '#22262c' }),
    metal: K.toon('#b4bcc4', '#4d555e', { mid: '#7f8891' }), glass: K.toon('#5e8fb0', '#16324a', { mid: '#2b5878' }), lamp: K.flat('#fff2b8', { ink: false }), lampRim: K.toon('#2a2d33', '#0d0e10'),
    decal: K.toon('#ffffff', '#888888', { uniforms: { uTex: { value: logoTex() } }, decl: 'uniform sampler2D uTex;', post: 'col *= texture(uTex, vUv).rgb;' }),
    warn: K.toon('#f2c21b', '#7a5d08', { post: `{ float s = fract((vWPos.x + vWPos.y + vWPos.z) * 9.0); if (s < 0.5) col = mix(col, vec3(0.06), 0.85); }` }) };
  const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0], parent = root) => { const o = K.tagMesh(new THREE.Mesh(g, m)); o.position.set(...p); o.rotation.set(...r); parent.add(o); return o; };
  // hull: rounded box body, orange top fairing, white floats, dark frame
  const body = new THREE.BoxGeometry(0.9, 0.5, 1.45, 4, 3, 6); { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 - 0.18 * Math.pow(Math.abs(z) / 0.725, 4); p.setX(i, x * k); p.setY(i, y * (1 - 0.15 * Math.pow(Math.abs(z) / 0.725, 3))); } body.computeVertexNormals(); }
  mesh(body, M.white, [0, 0, 0]);
  mesh(new THREE.BoxGeometry(0.92, 0.16, 1.2), M.orange, [0, 0.31, -0.05]);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.06, 0.06, 1.5), M.dark, [s * 0.48, -0.27, 0]); mesh(new THREE.BoxGeometry(0.06, 0.38, 0.06), M.dark, [s * 0.48, -0.1, 0.62]); mesh(new THREE.BoxGeometry(0.06, 0.38, 0.06), M.dark, [s * 0.48, -0.1, -0.62]);
    const pl = mesh(new THREE.PlaneGeometry(0.55, 0.27), M.decal, [s * 0.456, 0.04, -0.1], [0, s * Math.PI / 2, 0]); if (s < 0) pl.scale.x = -1; }
  mesh(new THREE.BoxGeometry(0.98, 0.04, 0.05), M.warn, [0, -0.3, 0.74]);                                                   // hazard stripe bumper
  // screws along the fairing seam
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 8), M.metal, [s * 0.44, 0.255, -0.55 + i * 0.2], [0, 0, Math.PI / 2]);
  // thrusters: 2 aft horizontal, 2 vertical; ducts with props that spin
  const props = [];
  const thr = (p, r) => { const g = new THREE.Group(); g.position.set(...p); g.rotation.set(...r); root.add(g);
    mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 24, 1, true), M.dark, [0, 0, 0], [0, 0, 0], g); mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 24), M.orange, [0, 0.08, 0], [Math.PI / 2, 0, 0], g);
    const pr = new THREE.Group(); g.add(pr); for (let k = 0; k < 3; k++) mesh(new THREE.BoxGeometry(0.2, 0.01, 0.05), M.metal, [0, 0, 0], [0.3, k * 2.09, 0], pr);
    mesh(new THREE.SphereGeometry(0.035, 10, 6), M.metal, [0, 0, 0], [0, 0, 0], pr); props.push(pr); return g; };
  thr([-0.36, 0.0, -0.82], [Math.PI / 2, 0, 0]); thr([0.36, 0.0, -0.82], [Math.PI / 2, 0, 0]); thr([-0.3, 0.38, 0.35], [0, 0, 0]); thr([0.3, 0.38, 0.35], [0, 0, 0]);
  // nose: camera dome + the yellow headlight pair
  mesh(new THREE.SphereGeometry(0.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.glass, [0, 0.02, 0.73], [Math.PI / 2, 0, 0]);
  mesh(new THREE.TorusGeometry(0.155, 0.02, 8, 24), M.metal, [0, 0.02, 0.73]);
  const LAMPS = [[-0.3, 0.12, 0.74], [0.3, 0.12, 0.74]];
  for (const l of LAMPS) { mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.1, 20), M.lampRim, l, [Math.PI / 2, 0, 0]); mesh(new THREE.CircleGeometry(0.075, 20), M.lamp, [l[0], l[1], l[2] + 0.052]); }
  // claw arm: shoulder under the nose, forearm, wrist, three jaws with two segments each
  const arm = new THREE.Group(); arm.position.set(0, -0.3, 0.5); root.add(arm);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 14), M.dark, [0, 0, 0], [0, 0, Math.PI / 2], arm);
  const fore = new THREE.Group(); arm.add(fore); mesh(new THREE.BoxGeometry(0.08, 0.08, 0.42), M.orange, [0, 0, 0.21], [0, 0, 0], fore);
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.38, 8), M.metal, [s * 0.055, 0.03, 0.2], [Math.PI / 2, 0, 0], fore);   // hydraulic rams
  const wrist = new THREE.Group(); wrist.position.z = 0.44; fore.add(wrist); mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 18), M.dark, [0, 0, 0.03], [Math.PI / 2, 0, 0], wrist);
  const jaws = [];
  for (let k = 0; k < 3; k++) { const base = new THREE.Group(); base.rotation.z = k * Math.PI * 2 / 3; wrist.add(base); const j = new THREE.Group(); j.position.set(0, 0.055, 0.08); base.add(j);
    mesh(new THREE.BoxGeometry(0.035, 0.03, 0.17), M.metal, [0, 0, 0.085], [0, 0, 0], j); const tip = new THREE.Group(); tip.position.z = 0.17; j.add(tip);
    mesh(new THREE.BoxGeometry(0.03, 0.026, 0.12), M.metal, [0, -0.012, 0.06], [0.0, 0, 0], tip); mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), M.dark, [0, -0.03, 0.115], [0, 0, 0], tip);   // rubber pad
    jaws.push({ j, tip }); }
  const lamp = new THREE.Object3D(); lamp.position.set((LAMPS[0][0] + LAMPS[1][0]) / 2, (LAMPS[0][1] + LAMPS[1][1]) / 2, (LAMPS[0][2] + LAMPS[1][2]) / 2 + 0.1); root.add(lamp);   // ASSETS.md: Object3D at the headlights
  const D = { root, lamp, M, arm, fore, wrist, jaws, LAMPS,
    claw(open = 1) { for (const { j, tip } of jaws) { j.rotation.x = -0.15 - 0.75 * open; tip.rotation.x = 0.55 + 0.6 * (1 - open) * 0.6 - 0.2 * open; } },
    reach(a = 0) { arm.rotation.x = 0.35 - a * 0.9; },                                    // 0 = folded under the nose, 1 = reaching forward and down
    lightPos(i = -1) { root.updateMatrixWorld(true); const pts = LAMPS.map(l => new THREE.Vector3(l[0], l[1], l[2] + 0.1).applyMatrix4(root.matrixWorld));
      return i < 0 ? pts[0].clone().add(pts[1]).multiplyScalar(0.5) : pts[i]; },
    claws(open = 1) { D.claw(open); },                                                   // ASSETS.md name
    update(t) { props.forEach((p, i) => p.rotation.y = t * 40 + i); },
  };
  D.claw(1); D.reach(0.5); if (opts.scale) root.scale.setScalar(opts.scale);
  return D;
}
