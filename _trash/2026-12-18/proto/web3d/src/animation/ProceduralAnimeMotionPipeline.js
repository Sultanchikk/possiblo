// src/animation/ProceduralAnimeMotionPipeline.js: universal procedural anime motion for every rigged actor (idle, talk, turn, walk, act, fight).
// Plain includable JS. Include after core/engine.js, characters/tartarus417_kit.js and lib/tartarusVFX417.js (for the smear ribbons).
//
//   const MOTION = new ProceduralAnimeMotionPipeline();
//   per frame: MOTION.begin(); ... for each visible actor: MOTION.pose(actor, T)   (replaces tkPose(actor, T); same world-joint result in actor.W)
//   per actor overrides: a.cadence = 2 | 3 (else adaptive), a.motion = false (raw rig, e.g. ragdoll flights), a.smear = false.
//
// Plan (docs/MODULE_RULES.md, module CharacterAnimation; the rig, bone names, keys and shaders are untouched):
//  a) cadence: poses sample ts = floor(T*30/n)*n/30, n = 2 while hands/head move > .25 m/s, else 3 (holds, reactions); camera and VFX stay at 30 fps.
//     chain: chest, head and each arm are re-expressed in their parent's frame (pelvis -> chest -> head/arms) as two basis axes + an offset vector;
//     each segment's target is sampled 1/2/3 frames late (chest/head/arm) and chased by a spring x'' = w^2 (g - x) - 2 z w x', z .6 (8-10 % overshoot),
//     w 24/18/16 rad/s (settles in 4-6 frames), integrated over the last 0.4 s at 1/30 s (2 sub-steps): pure function of t, seekable, parallel-safe.
//  b) anticipation: g = target - a * gate * (target(t + 4f) - target(t)), a .3, gate = smoothstep of future change vs past change (only before a move).
//     alive layer on every pose: chest breath pitch .012 rad at .27 Hz + shoulder rise, head micro yaw/pitch noise: bone velocity never hits zero.
//  c) contacts stay exact: legs, pelvis and any arm with a world target (wL/wR weight > 0) are not delayed or sprung (no foot slide, no slipping grips);
//     sprung wrists are clamped to arm reach and the elbow is re-solved with the rig's own ik(); smears: an extremity faster than 3.2 m/s gets a
//     tapered ribbon (vfxSlash) along its last 0.12 s of travel.
class ProceduralAnimeMotionPipeline {
  constructor(o = {}) {
    this.o = Object.assign({ fps: 30, hist: .4, sub: 2, zeta: .6, w: { chest: 24, head: 18, arm: 16 }, delay: { chest: 1, head: 2, arm: 3 },
      antic: .3, look: 4, fastV: .25, smearV: 3.2, smearPool: 8 }, o);
    this.pool = []; this.used = 0;
  }
  begin() { for (const s of this.pool) s.hide(); this.used = 0; }
  _slash() { if (this.used >= this.o.smearPool || typeof vfxSlash !== 'function') return null; if (!this.pool[this.used]) this.pool[this.used] = vfxSlash(); return this.pool[this.used++]; }
  // relative description of a rig pose: [chestX, chestZ, neck, headX, headZ, hc, shL, elL, wrL, shR, elR, wrR] (vectors in the parent's frame)
  _rel(J) {
    const iP = J.Mp.clone().invert(), iC = J.Mc.clone().invert(), col = (M, i) => V3().setFromMatrixColumn(M, i), loc = (inv, v) => v.clone().applyMatrix4(inv);
    const C = J.Mc.clone().premultiply(iP), H = J.Mh.clone().premultiply(iC);
    const r = [col(C, 0), col(C, 2), loc(iP, J.neck.clone().sub(J.hip)), col(H, 0), col(H, 2), loc(iC, J.hc.clone().sub(J.neck))];
    for (const s of ['L', 'R']) r.push(loc(iC, J['sh' + s].clone().sub(J.neck)), loc(iC, J['el' + s].clone().sub(J['sh' + s])), loc(iC, J['wr' + s].clone().sub(J['sh' + s])));
    return r;
  }
  _speed(id, t) { const dt = 1 / this.o.fps, a = rig(id, t), b = rig(id, Math.max(0, t - dt)); let v = 0;
    for (const k of ['wrL', 'wrR', 'hc']) v = Math.max(v, a[k].distanceTo(b[k]) / dt); return v; }
  cadence(a, T) { if (a.cadence) return a.cadence; return this._speed(a.id, T) > this.o.fastV ? 2 : 3; }
  // evaluate the processed joints of actor id at (stepped) time t
  evaluate(id, t) {
    const O = this.o, dt = 1 / O.fps, base = rig(id, t), p = base.p;
    const segOf = i => i < 3 ? 'chest' : i < 6 ? 'head' : 'arm', N = 12;
    const contact = s => { const w = p['w' + s]; return !!(w && w[3] > 0); };
    const memo = new Map(), relAt = tq => { const k = tq.toFixed(5); let r = memo.get(k); if (!r) { r = this._rel(rig(id, tq)); memo.set(k, r); } return r; };
    const target = tk => {   // delayed + anticipated target for every component
      const out = [];
      for (const seg of ['chest', 'head', 'arm']) { const d = O.delay[seg] * dt, t0 = Math.max(0, tk - d), L = O.look * dt;
        const r0 = relAt(t0), rF = relAt(t0 + L), rP = relAt(Math.max(0, t0 - L));
        for (let i = 0; i < N; i++) { if (segOf(i) !== seg) continue; const fut = rF[i].clone().sub(r0[i]), past = r0[i].clone().sub(rP[i]);
          const gate = clamp((fut.length() - 1.5 * past.length()) / (fut.length() + 1e-4), 0, 1); out[i] = r0[i].clone().addScaledVector(fut, -O.antic * gate * gate); } }
      return out;
    };
    // spring integration over the recent history (deterministic: starts at rest on the target 0.4 s ago)
    const steps = Math.round(O.hist / dt), h = dt / O.sub;
    let tk = Math.max(0, t - steps * dt), x = target(tk), v = x.map(() => V3());
    for (let k = 0; k < steps; k++) { tk += dt; const g2 = target(tk);
      for (let s = 0; s < O.sub; s++) for (let i = 0; i < N; i++) { const w = O.w[segOf(i)], a = g2[i].clone().sub(x[i]).multiplyScalar(w * w).addScaledVector(v[i], -2 * O.zeta * w);
        v[i].addScaledVector(a, h); x[i].addScaledVector(v[i], h); } }
    // alive layer: breath and micro head motion, always on
    const br = .012 * Math.sin(t * 2 * Math.PI * .27), nz = (f, s) => Math.sin(t * f + s) * .6 + Math.sin(t * f * 2.3 + s * 1.7) * .4;
    // compose: pelvis and legs from the rig; chest, head, arms from the springs
    const basis = (X, Z) => { const x0 = X.clone().normalize(), z0 = Z.clone().addScaledVector(x0, -Z.dot(x0)).normalize(), y0 = z0.clone().cross(x0); return new THREE.Matrix4().makeBasis(x0, y0, z0); };
    const J = Object.assign({}, base);
    J.Mc = base.Mp.clone().multiply(basis(x[0], x[1])).multiply(Ry(br));
    J.neck = base.hip.clone().add(x[2].clone().applyMatrix4(base.Mp));
    J.Mh = J.Mc.clone().multiply(basis(x[3], x[4])).multiply(Rz(.012 * nz(1.3, 1))).multiply(Ry(.008 * nz(1.7, 2)));
    J.hc = J.neck.clone().add(x[5].clone().applyMatrix4(J.Mc));
    const reach = (DIM.ua + DIM.fa) * .995;
    ['L', 'R'].forEach((s, k) => { const o0 = 6 + k * 3, rise = .006 * Math.max(0, Math.sin(t * 2 * Math.PI * .27));
      const sh = J.neck.clone().add(x[o0].clone().applyMatrix4(J.Mc)).add(ap(J.Mc, 0, 0, rise));
      let wr = contact(s) ? base['wr' + s].clone() : sh.clone().add(x[o0 + 2].clone().applyMatrix4(J.Mc));
      const d = wr.clone().sub(sh); if (d.length() > reach) wr = sh.clone().addScaledVector(d.normalize(), reach);
      const pole = x[o0 + 1].clone().applyMatrix4(J.Mc).sub(d.clone().multiplyScalar(.5));
      const [el, w2] = ik(sh, wr, DIM.ua, DIM.fa, pole.lengthSq() > 1e-8 ? pole.normalize() : ap(J.Mc, ...(p['pole' + s] || [-1, 0, 0])));
      J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = w2; });
    return J;
  }
  // pose an actor (tkActor contract): stepped time, processed joints, world joints in a.W, speed smears
  pose(a, T) {
    if (a.motion === false) return tkPose(a, T);
    const n = this.cadence(a, T), ts = Math.floor(T * this.o.fps / n + 1e-6) * n / this.o.fps;
    const J = this.evaluate(a.id, ts); a.poseVisual(J, ts); a.J = J; a.root.updateMatrixWorld(true);
    const W = {}; for (const k in J) W[k] = J[k] && J[k].isVector3 ? a.root.localToWorld(J[k].clone()) : J[k]; a.W = W;
    if (a.smear !== false) this._smears(a, T);
    return W;
  }
  _smears(a, T) {
    const dt = 1 / this.o.fps, s = a.root.scale.x || 1;
    for (const k of ['wrL', 'wrR', 'anL', 'anR', 'hc']) {
      const p0 = a.root.localToWorld(rig(a.id, T)[k].clone()), p1 = a.root.localToWorld(rig(a.id, Math.max(0, T - dt))[k].clone());
      const v = p0.distanceTo(p1) / dt; if (v < this.o.smearV) continue;
      const sl = this._slash(); if (!sl) return;
      const pts = []; for (let i = 8; i >= 0; i--) pts.push(a.root.localToWorld(rig(a.id, Math.max(0, T - i * .015))[k].clone()));
      sl.draw(pts, (k === 'hc' ? .12 : .07) * s, clamp((v - this.o.smearV) / 3, .25, .8));
    }
  }
}
if (typeof module !== 'undefined') module.exports = { ProceduralAnimeMotionPipeline };
