// c6 s24: low on the deck (ground), close, static. He sways once, then tips forward and falls flat (accelerating, no ease-in
// float), face down toward us, one arm still reaching toward the rail; the body settles; rain splashes up around him; then
// nothing moves but the rain. Heavy thud on steel at THUD, then only rain.   (T 18-21)
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export const THUD = 50; const HY = 0.7;
export async function build(E) {
  const { camera, G, addParticles } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 44;
  const r = K.rnd(244), N = 260, SP = addParticles(N, { col: '#dbe6f2' }), sp = Array.from({ length: N }, () => { const a = r() * Math.PI * 2, d = 0.2 + r() * 0.9;
    return [Math.cos(a) * d, Math.sin(a) * d * 1.6, 0.6 + r() * 1.4, 0.6 + r() * 0.9, 0.005 + r() * 0.008]; });
  const B = new THREE.Vector3(), HL = new THREE.Vector3(), BL = new THREE.Vector3(), H0 = new THREE.Vector3(), hp = new THREE.Vector3(), tg = new THREE.Vector3();
  NS.state(18, 0, { fall: 1 }); NS.nalu.J.head.getWorldPosition(HL); NS.nalu.J.spine.getWorldPosition(BL);           /* where his face lands */
  NS.state(18, 0, { fall: 0 }); NS.nalu.J.head.getWorldPosition(H0);
  const d = new THREE.Vector3(HL.x - BL.x, 0, HL.z - BL.z).normalize(), side = new THREE.Vector3(-d.z, 0, d.x);
  const C0 = new THREE.Vector3().copy(HL).addScaledVector(d, 1.0).addScaledVector(side, -0.95); C0.y = DY + 0.2;
  return { frames: 96, update(f) {
    const t = f / FPS; G.uTime.value = 120 + t;
    const p = Math.max(0, (f - 18) / (THUD - 18)), fall = p < 1 ? Math.pow(p, 2.3) : 1 - 0.035 * Math.sin((f - THUD) / 6 * Math.PI) * Math.exp(-(f - THUD) / 5);
    const sway = f < 18 ? 0.04 * Math.sin(f / 18 * Math.PI) : 0;
    NS.state(18 + Math.min(t, 0.9), f, { fall: Math.max(0, fall) }); NS.nalu.root.rotation.x += sway; NS.nalu.J.head.rotation.y += HY * Math.min(1, Math.max(0, fall)); NS.nalu.J.head.rotation.x += 0.25 * Math.min(1, Math.max(0, fall)); NS.nalu.root.updateMatrixWorld(true);  /* face turned to us on the plate */
    NS.nalu.face({ open: 0, brow: 0, look: [0.1, -0.5], blink: f < THUD ? 0.8 : 0.92, tense: 0, smile: f < THUD ? 0.25 : 0.15 });
    NS.nalu.J.spine.getWorldPosition(B);
    for (let i = 0; i < N; i++) { const q = sp[i], a = (f - THUD) / FPS; const on = a > 0 && a < q[3] * 0.35;
      SP.pos[i * 3] = B.x + q[0] * (0.6 + a * q[2]); SP.pos[i * 3 + 1] = DY + 0.02 + Math.max(0, a * q[2] * 1.4 - 4.9 * a * a); SP.pos[i * 3 + 2] = B.z + q[1] * (0.4 + a * q[2] * 0.5);
      SP.size[i] = q[4]; SP.alpha[i] = on ? 0.75 * (1 - a / (q[3] * 0.35)) : 0; }
    SP.commit();
    const k = f >= THUD && f < THUD + 8 ? (1 - (f - THUD) / 8) * 0.025 : 0, sh = k * Math.sin(f * 2.7);
    NS.nalu.J.head.getWorldPosition(hp); tg.copy(hp).lerp(H0, 0.25 * (1 - Math.min(1, fall))); tg.y = Math.max(tg.y - 0.05, DY + 0.12);   /* the camera follows him down */
    camera.position.set(C0.x + sh, C0.y + k * Math.cos(f * 3.1), C0.z); camera.lookAt(tg); camera.updateMatrixWorld(); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
