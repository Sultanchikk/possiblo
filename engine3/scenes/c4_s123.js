// c4 s123 — THE LANDING FRAME (same as s05). WIN 5: he lands on both feet without bending his knees; the floor dents in a ring round his feet.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { landing4, landingCam } from '/scenes/lib/c4/landing4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const HIT = 6; const AT = [-0.7, 0, -0.35];
export async function build(E) {
  const { scene } = E; const W = landing4(E, { level: 4, at: AT, yaw: 1.35 });
  const ring = K.tagMesh(new THREE.Mesh(new THREE.RingGeometry(0.35, 0.62, 48), K.flat('#030304'))); ring.rotation.x = -Math.PI / 2; ring.position.set(AT[0], 0.015, AT[2]); scene.add(ring);
  const lip = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.05, 8, 48), W.M.sand)); lip.rotation.x = -Math.PI / 2; lip.scale.set(1, 1, 0.5); lip.position.set(AT[0], 0.0, AT[2]); scene.add(lip);
  const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([AT[0] + 0.6 * Math.cos(a), 0.05, AT[2] + 0.6 * Math.sin(a)]); }
  const pf = D4.puff(E, pts, { f0: HIT, spread: 0.9, up: 0.08, n: 1800, col: '#5a5a62', col2: '#202026', seed: 81, haze: 90 });
  return { frames: 60, update(f) { const t = 41 + f / 30; W.update(t); const u = Math.min(1, f / HIT), drop = f < HIT ? 2.2 * (1 - u * u) : 0;
    W.place(Object.assign({}, UP.stand, { shL: [0, 0, -0.2], shR: [0, 0, 0.2] }), drop); W.k.face({ open: 1, lookY: 0 }); W.k.curl('L', 0.7); W.k.curl('R', 0.7);
    const d = f < HIT ? 0 : Math.min(1, (f - HIT + 1) / 2); ring.visible = lip.visible = f >= HIT; ring.scale.setScalar(0.6 + 0.4 * d); lip.scale.set(0.6 + 0.4 * d, 0.6 + 0.4 * d, 0.5); lip.position.y = 0.02 * d;
    pf.update(f); landingCam(E.camera, f >= HIT && f < HIT + 6 ? (HIT + 6 - f) * 0.01 : 0, f); } };
}
