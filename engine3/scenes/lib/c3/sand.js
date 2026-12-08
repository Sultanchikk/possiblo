// c3: finger drawing on wet sand (sun, car, ice cream cone), revealed stroke by stroke. Dark grooves with a light lip.
import * as K from '/core/kit.js'; const { THREE } = K;
function circ(cx, cz, r, n = 18, a0 = 0, a1 = Math.PI * 2) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } return p; }
export function strokes() {
  const S = [];                                                                         // in metres, drawing local (x right, z down-screen)
  S.push(circ(-0.2, -0.05, 0.06)); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; S.push([[-0.2 + 0.085 * Math.cos(a), -0.05 + 0.085 * Math.sin(a)], [-0.2 + 0.13 * Math.cos(a), -0.05 + 0.13 * Math.sin(a)]]); }
  S.push([[-0.06, 0.12], [-0.06, 0.06], [0.0, 0.06], [0.03, 0.02], [0.1, 0.02], [0.13, 0.06], [0.17, 0.06], [0.17, 0.12], [-0.06, 0.12]]); S.push(circ(-0.01, 0.13, 0.025, 10)); S.push(circ(0.12, 0.13, 0.025, 10));
  S.push([[0.18, -0.12], [0.22, -0.0], [0.26, -0.12]]); S.push(circ(0.22, -0.15, 0.04, 12, Math.PI, Math.PI * 2 + 0.01));
  return S;
}
export function sandDrawing(scene, c, scale = 1) {
  const grp = new THREE.Group(); grp.position.set(c[0], c[1] + 0.004, c[2]); scene.add(grp);
  const dark = K.toon('#2a1e15', '#1a120c'), lip = K.toon('#6a553f', '#4a3a2a'); const segs = [];
  for (const st of strokes()) for (let i = 1; i < st.length; i++) {
    const a = st[i - 1], b = st[i], dx = (b[0] - a[0]) * scale, dz = (b[1] - a[1]) * scale, L = Math.hypot(dx, dz);
    const g = new THREE.Group(); g.position.set((a[0] + b[0]) / 2 * scale, 0, (a[1] + b[1]) / 2 * scale); g.rotation.y = -Math.atan2(dz, dx);
    const m = new THREE.Mesh(new THREE.BoxGeometry(L + 0.006, 0.002, 0.009), dark); const l = new THREE.Mesh(new THREE.BoxGeometry(L + 0.01, 0.001, 0.016), lip); l.position.y = -0.0008;
    g.add(m, l); grp.add(g); segs.push(g);
  }
  return { grp, segs, reveal(u) { const n = Math.round(segs.length * Math.max(0, Math.min(1, u))); segs.forEach((g, i) => g.visible = i < n); return segs[Math.max(0, n - 1)]; } };
}
