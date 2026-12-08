// Chunk 3 outside the tribe's crack (s62-s84): open water at ~100 m in front of the trench wall. Deep blue, a cool fill,
// the crack's cyan glow behind, and (when it comes) the Helix drone's yellow headlight from above, the only warm light.
// outSet(E, {drone, toa, seed}) -> fallSet fields + {t (Toa), D (drone), Y, WX, tick(t, {yellow}), swimK(t, o), swimT(t, o), cam(p, tgt, fov)}
import * as K from '/core/kit.js'; import { fallSet, X, Z } from '/scenes/lib/c3/fall.js'; import { tribesman, POSES } from '/scenes/lib/tribe.js'; import { drone } from '/scenes/lib/drone.js'; const { THREE } = K;
export { X, Z }; export const Y = -100, WX = X - 6;
export const KSWIM = { shL: [-2.4, 0, -0.3], shR: [-2.4, 0, 0.3], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], neck: [-0.5, 0, 0], head: [-0.3, 0, 0], hipL: [0.1, 0, 0], hipR: [-0.1, 0, 0], knL: [0.3, 0, 0], knR: [0.3, 0, 0] };
export function outSet(E, o = {}) {
  const { scene, camera, G, SKY, addHalos } = E; const S = fallSet(E, { bubbles: o.bubbles ?? 120, seed: o.seed }); S.an.visible = false; S.ch.grp.visible = false; S.emit(0.25);
  const rock = K.toon('#3e5266', '#0a1220', { mid: '#22344a', decl: 'float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }',
    surface: `float st = hh(floor(vec2(vWPos.y * 1.6, vWPos.z * 0.15))); lit *= 0.75 + 0.4 * st; mid *= 0.75 + 0.4 * st; shd *= 0.8 + 0.3 * st;` });
  const r = K.rnd(62);
  for (let i = 0; i < 80; i++) { const y = Y - 14 + r() * 28, z = Z - 22 + r() * 44; if (Math.abs(z - Z) < 1.2 && Math.abs(y - Y) < 2.2) continue;
    K.box([WX - 0.6 - r() * 0.8, y, z], [1.4 + r() * 0.8, 0.6 + r() * 2.2, 1.5 + r() * 4], rock); }
  K.box([WX - 1.5, Y, Z - 12.6], [2, 40, 23], rock); K.box([WX - 1.5, Y, Z + 12.6], [2, 40, 23], rock); K.box([WX - 1.5, Y + 9.0, Z], [2, 18, 2.4], rock); K.box([WX - 1.5, Y - 11.0, Z], [2, 18, 2.4], rock);
  K.box([WX + 1.2, Y - 2.6, Z + 2.5], [4.5, 0.7, 3.2], rock);                              // the rock shelf he settles on (s72)
  K.box([WX - 4.0, Y, Z], [1, 4.2, 2.4], K.flat('#3fc4d0', { ink: false }));
  K.flush(scene); addHalos([[WX - 2.6, Y, Z]], { size: 3.5, minPx: 10, col: '#4fe3ec', intensity: 0.6 });
  if (o.toa !== false) { S.t = tribesman(scene, 'toa'); S.t.set(POSES.swim); S.t.face({ smile: 0.6 }); }
  if (o.drone) { S.D = drone(scene); S.D.root.position.set(X, Y + 30, Z); S.dHalo = addHalos([[X, Y + 30, Z]], { size: 4.0, minPx: 10, col: '#ffd76a', intensity: 2.0 }); }
  const base = S.update; const yv = new THREE.Vector3();
  S.tick = (t, q = {}) => {
    base(t + 40, 100, { vfall: 0.15, yaw: 0 });
    const gr = q.grey ?? 0; const mix = (a, b) => K.hex(a).lerp(K.hex(b), gr);
    G.uFogCol.value.copy(mix('#0b2c55', '#141c26')); G.uFogEnd.value = 28; SKY.top = mix('#1d548f', '#26313d'); SKY.deep = mix('#03102a', '#05080c'); SKY.hor = G.uFogCol.value.clone();
    G.uPL.value[6].set(camera.position.x, camera.position.y + 2, camera.position.z); G.uPLc.value[6].set(mix('#3f7bc4', '#4a5866').multiplyScalar(1.3)); G.uPLr.value[6] = 16;
    S.yel = q.yellow ?? 0; if (S.D) S.D.update(t); S.W.sea.follow(camera);
  };
  S.lights = () => { const yel = S.yel || 0;
    if (S.D) { S.D.root.updateMatrixWorld(true); const lp = S.D.lightPos(); G.uPL.value[7].copy(lp).add(new THREE.Vector3(0, -1.0, 0)); G.uPLc.value[7].set(K.hex('#ffcf55').multiplyScalar(2.4 * yel)); G.uPLr.value[7] = 7 + 4 * yel;
      const ha = S.dHalo.geometry.attributes.position; const lq = lp.clone().add(new THREE.Vector3(0, 0, 1).transformDirection(S.D.root.matrixWorld).multiplyScalar(0.25)); ha.setXYZ(0, lq.x, lq.y, lq.z); ha.needsUpdate = true; S.dHalo.visible = yel > 0.05; }
    else { G.uPLc.value[7].set(0, 0, 0); }
    G.uNPL.value = 8;
  };
  S.cam = (p, tgt, fov) => { camera.fov = fov; camera.position.set(...p); camera.lookAt(...tgt); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.W.sea.follow(camera); S.lights(); };
  /** a swimmer lying along `dir` (yaw), belly down; kick phase k */
  S.swim = (who, pos, yaw, pose, pitch = 0, roll = 0) => { who.root.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2 + pitch, yaw, roll, 'YXZ')); who.root.position.set(...pos); who.set(pose); };
  return S;
}
/** the abduction chain: drone nose-down at dpos, its claw on Toa's right ankle (Toa hangs head-down), Kirito below holding
 *  Toa's right hand by his own right hand. slip 0..1 slides the grip from the wrist to the fingertips; kid=false drops him. */
export const TOAHANG = { shL: [-2.7, 0, 0.35], shR: [-3.0, 0, -0.1], elL: [-0.3, 0, 0], elR: [0, 0, 0], hipL: [0.15, 0, 0.1], hipR: [0, 0, 0], knL: [0.9, 0, 0], knR: [0.05, 0, 0], neck: [0.3, 0, 0] };
export const KIDHANG = { shR: [-3.0, 0, 0.1], shL: [-1.2, 0, -0.5], elR: [0, 0, 0], elL: [-0.5, 0, 0], neck: [-0.5, 0, 0], head: [-0.3, 0, 0], hipL: [-0.4, 0, 0], hipR: [0.3, 0, 0], knL: [0.6, 0, 0], knR: [0.2, 0, 0] };
export function abduct(S, dpos, o = {}) {
  const { THREE: T } = K; const D = S.D, v = new T.Vector3(), w = new T.Vector3();
  D.root.position.set(...dpos); D.root.rotation.set(Math.PI / 2 - 0.25, o.dyaw ?? 0.4, 0); D.reach(o.reach ?? 0.2); D.claw(o.claw ?? 0.1); D.root.updateMatrixWorld(true);
  D.wrist.getWorldPosition(v); const dn = new T.Vector3(0, 0, 1).transformDirection(D.wrist.matrixWorld); const claw = v.clone().addScaledVector(dn, 0.2);
  S.t.root.quaternion.setFromEuler(new T.Euler(Math.PI + (o.tp ?? 0.05), o.tyaw ?? 0.6, o.troll ?? 0, 'YXZ')); S.t.root.position.set(0, 0, 0); S.t.set(Object.assign({}, TOAHANG, o.tpose || {})); S.t.curl('R', o.tcurl ?? 0.6);
  S.t.root.updateMatrixWorld(true); S.t.J.anR.getWorldPosition(w); S.t.root.position.copy(claw.clone().sub(w)); S.t.root.updateMatrixWorld(true);
  const tw = S.t.J.wrR.getWorldPosition(new T.Vector3()); const tdir = tw.clone().sub(S.t.J.elR.getWorldPosition(new T.Vector3())).normalize();
  const grip = tw.clone().addScaledVector(tdir, 0.05 + 0.12 * (o.slip ?? 0));
  if (o.kid !== false) { S.k.root.quaternion.setFromEuler(new T.Euler(o.kp ?? 0.1, o.kyaw ?? 0.6, 0, 'YXZ')); S.k.root.position.set(0, 0, 0); S.k.set(Object.assign({}, KIDHANG, o.kpose || {})); S.k.root.updateMatrixWorld(true);
    const kw = S.k.J.wrR.getWorldPosition(new T.Vector3()); S.k.root.position.copy(grip.clone().sub(kw)); S.k.root.updateMatrixWorld(true); }
  return { claw, grip, tw };
}
/** Kirito alone on the rock shelf (s72-s84): sitting, facing +z; returns head, hand helpers */
export const SHELF = [WX + 1.2, Y - 2.25, Z + 2.5];
export const KSIT = { spine: [0.25, 0, 0], neck: [0.35, 0, 0], head: [0.1, 0, 0], hipL: [-1.35, 0, -0.25], hipR: [-1.35, 0, 0.25], knL: [1.2, 0, 0], knR: [1.2, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0],
  shL: [-0.25, 0, -0.1], shR: [-0.9, 0, 0.15], elL: [-0.6, 0, 0], elR: [-1.25, 0, 0] };                      // right hand held up in front of his face
export const KHUG = { spine: [0.45, 0, 0], chest: [0.15, 0, 0], neck: [0.4, 0, 0], hipL: [-1.9, 0, -0.12], hipR: [-1.9, 0, 0.12], knL: [2.3, 0, 0], knR: [2.3, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0], shL: [-1.1, 0, 0.35], shR: [-1.1, 0, -0.35], elL: [-1.4, 0, 0], elR: [-1.4, 0, 0] };
export function onShelf(S, pose, o = {}) {
  const k = S.k; k.root.quaternion.setFromEuler(new K.THREE.Euler(0, o.yaw ?? 0, 0)); k.root.position.set(SHELF[0] + (o.dx ?? 0), SHELF[1] + 0.5, SHELF[2]); k.set(pose);
  k.root.updateMatrixWorld(true); const v = new K.THREE.Vector3(); let lo = 1e9; for (const b of ['hips', 'anL', 'anR']) { k.J[b].getWorldPosition(v); lo = Math.min(lo, v.y - (b === 'hips' ? 0.09 : 0.05)); }
  k.root.position.y += SHELF[1] - lo + (o.dy ?? 0); k.root.updateMatrixWorld(true);
  return { head: k.J.head.getWorldPosition(new K.THREE.Vector3()), hand: k.J.wrR.getWorldPosition(new K.THREE.Vector3()) };
}
/** big sob bubbles rising from his mouth: call S2.update(t, headPos, rate) every frame */
export function sobBubbles(E, n = 60, seed = 7) {
  const P = E.addParticles(n, { col: '#d4eef8', ring: true }), r = K.rnd(seed), q = []; for (let i = 0; i < n; i++) q.push([r() * 3, (r() - 0.5) * 0.12, (r() - 0.5) * 0.12, 0.012 + r() * 0.035, r() * 6]);
  return { update(t, h, pulse = 1) { for (let i = 0; i < n; i++) { const b = q[i], a = (t * 0.7 + b[0]) % 3;
    P.pos[i * 3] = h.x + b[1] * (1 + a) + 0.04 * Math.sin(a * 4 + b[4]); P.pos[i * 3 + 1] = h.y - 0.08 + a * 0.9; P.pos[i * 3 + 2] = h.z + 0.12 + b[2] * (1 + a);
    P.size[i] = b[3] * (1 + 0.3 * a); P.alpha[i] = pulse * 0.9 * Math.max(0, 1 - a / 3); } P.commit(); } };
}
