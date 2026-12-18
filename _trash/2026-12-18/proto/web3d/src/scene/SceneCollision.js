// src/scene/SceneCollision.js: automatic collision and boundary protection for every scene that includes it (user 2026-12-16).
// Include right after the engine kits and src/animation/CollisionConstraintSolver.js (and after ProceduralAnimeMotionPipeline.js if used):
//   //#include src/animation/CollisionConstraintSolver.js
//   //#include src/scene/SceneCollision.js
// Nothing else is required: the module wraps the scene-building entry points (no core file is edited, signatures unchanged):
//   tkActor  -> every spawned character is registered and gets a.colliders() (head, torso, pelvis, thighs, knees, hands, forearms, feet);
//   MOTION.pose / tkPose -> the posed actors of this frame and their stepped time are recorded;
//   compose417 -> before the frame is drawn: SceneBoundsRegistry refresh, shot-start validation, CollisionConstraintSolver.solve, camera clamp.
// Plan (docs/MODULE_RULES.md):
//  1) SceneBoundsRegistry: scans every non-actor root under `scene`; each solid mesh (opaque, not bloom layer 2, not an ink hull, > 6 cm)
//     gives a world Box3; a thin horizontal mesh at the bottom of a set gives floorZ; boxes are live only while their root is visible.
//  2) characters: tkActor wrapper adds a to SceneCollision.actors and a.colliders = () => solver.proxies(a).
//  3) validation at frame 0 and at every new shot (camera cut detected by a jump of the camera > 1 m or of the shot id): a root standing
//     inside a box taller than its pelvis is pushed out in XY with 5 cm clearance (a crate under a sitting pelvis is a seat, not a clip);
//     feet are clamped to floorZ; hands are pushed out of heads and torsos; every fix is logged in SceneCollision.log for the QA.
//  4) per frame: solve() + clampCamera() before drawing, unless the scene already called SceneCollision.enforce(T) itself this frame.
//  6) (2026-12-18, the props of a small group were never registered: refresh needed > 3 children) a visible top-level Group with 1..3
//     children (or any root with userData.collide) is registered too, for bodies only (bodyOnly: the camera clamp ignores it, so the
//     framing of existing shots does not change); top-level single meshes (FX cards, hulls) stay out unless marked; a box keeps its mesh (b.mesh) and a prop held in a hand (userData.held) is not an obstacle;
//  7) plan(shots, poseFn): the authoring pass the user asked for ("when I set a coordinate into an object the engine says no, or moves it
//     a little further"). Every frame of every shot is posed with collision off; where the keys lead the head, torso, pelvis, knees or feet
//     into a prop, a sideways detour is computed (perpendicular to the walk, the side with the smaller total), dilated by .4 s and
//     smoothed with a raised-cosine kernel of the same radius (so it eases in before the obstacle and never undercuts the need), and
//     applied as a root offset by enforce(); each case is printed: "KEY_INTO_PROP s1 1.10-1.70 s: K torso into pipe 31 cm -> detour 34 cm left".
//  5) per-beat overrides: SceneCollision.beat = { allowCollisionPairs, grapple, ignoreBounds, disableFloorClamp, disableSeparation, off }.
const SceneCollision = (() => {
  const solver = new CollisionConstraintSolver({ margin: .015 });
  const SC = { solver, actors: [], posed: new Set(), beat: {}, log: [], frame: -1, enforced: -1, shot: null, lastCam: null, enabled: true };
  // ---------------------------------------------------------------- 1) bounds registry
  const reg = { roots: new Map(), stamp: 0 };
  const isActorRoot = r => SC.actors.some(a => a.root === r);
  function scanRoot(root) {
    const boxes = [], floors = [];
    root.updateMatrixWorld(true);
    root.traverse(m => {
      if (!m.isMesh || !m.geometry || !m.material) return;
      const mat = Array.isArray(m.material) ? m.material[0] : m.material;
      if (mat.transparent || mat.side === THREE.BackSide || mat.depthWrite === false || m.layers.isEnabled(2) || m.isInstancedMesh) return;
      let p = m; while (p) { if (p.userData && p.userData.noCollide) return; p = p.parent; }
      const b = new THREE.Box3().setFromObject(m), sz = b.getSize(V3()); b.mesh = m;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); b.obb = { lb: m.geometry.boundingBox.clone(), M: m.matrixWorld.clone(), inv: m.matrixWorld.clone().invert() };   // oriented box: rotated props are not inflated
      if (Math.max(sz.x, sz.y, sz.z) < .06 || !isFinite(sz.x + sz.y + sz.z)) return;
      if (sz.z < .03 && Math.min(sz.x, sz.y) > 1.5) { floors.push(b.max.z); return; }   // floor slab or ceiling: floor only if it is low
      if (Math.max(sz.x, sz.y, sz.z) > 30) return;   // sky domes, far backdrops
      boxes.push(b);
    });
    const low = floors.filter(z => z < 1.0);
    return { root, boxes, floorZ: low.length ? Math.max(...low) : 0 };
  }
  SC.register = (root, o = {}) => { const e = scanRoot(root); Object.assign(e, o); reg.roots.set(root, e); return e; };
  SC.refresh = () => { for (const r of scene.children) { if (isActorRoot(r) || reg.roots.has(r)) continue;
      if (r.isGroup && r.children.length > 3) SC.register(r);                                                     // a set
      else if ((r.isGroup && r.children.length && r.visible) || (r.userData && r.userData.collide)) { const e = SC.register(r); e.boxes.forEach(b => { b.bodyOnly = true; }); } } };   // a small prop group (or a mesh marked collide): bodies only, the camera keeps its framing
  const liveRoots = () => [...reg.roots.values()].filter(e => e.root.visible);
  const heldUp = m => { for (let p = m; p; p = p.parent) if (p.userData && p.userData.held) return true; return false; };
  SC.boxes = () => liveRoots().flatMap(e => e.boxes).filter(b => !b.mesh || (b.mesh.visible && !heldUp(b.mesh)));
  SC.floorZ = () => { const L = liveRoots(); return L.length ? Math.max(...L.map(e => e.floorZ)) : 0; };
  solver.setWorld({ boxes: () => SC.boxes() });
  // ---------------------------------------------------------------- 2) characters: wrap tkActor
  if (typeof tkActor === 'function' && !tkActor._sc) { const orig = tkActor; tkActor = function (build, opt) { const a = orig(build, opt); SC.actors.push(a); a.colliders = () => solver.proxies(a); return a; }; tkActor._sc = true; }
  if (typeof tkPose === 'function' && !tkPose._sc) { const orig = tkPose; tkPose = function (a, t) { const W = orig(a, t); a._ts = t; SC.posed.add(a); return W; }; tkPose._sc = true; }
  if (typeof ProceduralAnimeMotionPipeline === 'function' && !ProceduralAnimeMotionPipeline.prototype._sc) {
    const P = ProceduralAnimeMotionPipeline.prototype, orig = P.pose;
    P.pose = function (a, T) { if (a.motion !== false) { const n = this.cadence(a, T); a._ts = Math.floor(T * this.o.fps / n + 1e-6) * n / this.o.fps; } const r = orig.call(this, a, T); SC.posed.add(a); return r; };
    P._sc = true;
  }
  // ---------------------------------------------------------------- 3) validation at frame 0 and at each new shot
  // a root fix found at the start of a shot is kept for the whole shot (a one-frame jump would read as a slide)
  SC.rootFix = new Map();
  function validate(T, shot) {
    const fz = SC.floorZ(), boxes = SC.boxes(), clear = .05;
    for (const a of SC.actors) { if (!a.root.visible || !a.W || a.noCollide) continue;
      const hipZ = a.W.hip.z, p = a.root.position, p0 = p.clone();
      for (const b of boxes) { if (b.max.z <= hipZ + .03 || b.min.z > hipZ) continue;   // a seat or a low prop under the pelvis is fine
        const e = b.clone().expandByScalar(.16 * a.scale); if (p.x < e.min.x || p.x > e.max.x || p.y < e.min.y || p.y > e.max.y) continue;
        const c = [[p.x - e.min.x, -1, 0], [e.max.x - p.x, 1, 0], [p.y - e.min.y, 0, -1], [e.max.y - p.y, 0, 1]].sort((u, v) => u[0] - v[0])[0];
        p.x += c[1] * (c[0] + clear); p.y += c[2] * (c[0] + clear); SC.log.push([T, 'ROOT_IN_PROP', a.id, c[0] + clear]); }
      if (p.distanceToSquared(p0) > 1e-8) { SC.rootFix.set(a.id, { shot, off: p.clone().sub(p0) }); solver._rebuild(a, a._ts ?? T); }
      if (Math.min(a.W.anL.z, a.W.anR.z) < fz - .01) SC.log.push([T, 'FOOT_BELOW_FLOOR', a.id, fz - Math.min(a.W.anL.z, a.W.anR.z)]);
    }
  }
  // ---------------------------------------------------------------- 4) enforcement
  SC.enforce = (T, beat = SC.beat) => {
    if (!SC.enabled || beat.off) { SC.enforced = T; return; }
    if (reg.roots.size === 0 || SC.frame < 0) SC.refresh();
    const cutByCam = SC.lastCam && cam.position.distanceTo(SC.lastCam) > 1.0;
    const newShot = SC.frame < 0 || cutByCam || (beat.shot && beat.shot !== SC.shot);
    if (newShot) { SC.rootFix.clear(); validate(T, beat.shot); SC.shot = beat.shot || SC.shot; }
    else for (const a of SC.actors) { const f = SC.rootFix.get(a.id); if (f && a.root.visible && a.W) { a.root.position.add(f.off); solver._rebuild(a, a._ts ?? T); } }
    if (beat.shot) for (const a of SC.actors) { const o = a.root.visible && a.W && detourAt(beat.shot, a, T); if (o && o.lengthSq() > 1e-8) { a.root.position.add(o); solver._rebuild(a, a._ts ?? T); } }
    const opts = { allowCollisionPairs: beat.allowCollisionPairs || [], grapple: beat.grapple || [], disableWallClamp: !!(beat.ignoreBounds || beat.disableWallClamp), disableFloorClamp: !!beat.disableFloorClamp, disableSeparation: !!beat.disableSeparation, floorZ: SC.floorZ() };
    const posed = [...SC.posed].filter(a => a.root.visible);
    solver.solve(posed, opts, a => a._ts ?? T);
    if (!opts.disableWallClamp) solver.clampCamera(cam, opts);
    SC.lastCam = cam.position.clone(); SC.enforced = T; SC.frame++;
  };
  // ---------------------------------------------------------------- 7) plan: detours for keys that lead into props
  SC.detour = new Map();   // shot id -> Map(actor id -> { f0, fps, n, s: Float32Array })
  SC.plan = (shots, poseFn, fps = 30) => {
    const was = SC.enabled; SC.enabled = false; SC.refresh(); const lines = [];
    const parts = a => { const W = a.W, s = a.scale || 1; return [['head', W.hc, .12 * s], ['torso', W.hip.clone().lerp(W.neck, .5), .16 * s], ['torso', W.neck, .13 * s], ['pelvis', W.hip, .14 * s],
      ['kneeL', W.knL, .06 * s], ['kneeR', W.knR, .06 * s], ['footL', W.anL, .06 * s], ['footR', W.anR, .06 * s],
      ['elbowL', W.elL, .06 * s], ['elbowR', W.elR, .06 * s], ['handL', W.wrL, .07 * s], ['handR', W.wrR, .07 * s]]; };
    const hits = (a, off, boxes) => { let w = null; for (const [part, p0, r] of parts(a)) { const p = p0.clone().add(off);
        for (const b of boxes) { if (p.z - r > b.max.z || p.z + r < b.min.z) continue; const d = solver.constructor.lateralPush(b, p, r + .03); if (d && d.length() > .002 && (!w || d.length() > w.d)) w = { d: d.length(), part, b }; } } return w; };
    for (const [id, t0, t1] of shots) {
      const f0 = Math.round(t0 * fps), f1 = Math.round(t1 * fps), per = new Map();
      for (let f = f0; f < f1; f++) { poseFn(f / fps); const boxes = SC.boxes();
        for (const a of SC.actors) { if (!a.root.visible || !a.W || a.noCollide) continue; let e = per.get(a); if (!e) per.set(a, e = []); e.push({ hip: a.W.hip.clone(), a, boxes, info: null, snap: parts(a).map(([n, p, r]) => [n, p.clone(), r]) }); } }
      for (const [a, fr] of per) {
        const mv = fr[fr.length - 1].hip.clone().sub(fr[0].hip); mv.z = 0; if (mv.length() < .3) continue;   // standing: validate() handles it
        const n = V3(-mv.y, mv.x, 0).normalize();
        const need = side => fr.map(F => { const W0 = a.W; a.W = { hc: F.snap[0][1], hip: F.snap[3][1], neck: F.snap[2][1], knL: F.snap[4][1], knR: F.snap[5][1], anL: F.snap[6][1], anR: F.snap[7][1], elL: F.snap[8][1], elR: F.snap[9][1], wrL: F.snap[10][1], wrR: F.snap[11][1] };
          let s = 0, h = hits(a, V3(), F.boxes); if (h) F.info = h; while (h && s < .9) { s += .01; h = hits(a, n.clone().multiplyScalar(side * s), F.boxes); } a.W = W0; return h ? .9 : s; });
        const L = need(1), R = need(-1); const sum = v => v.reduce((x, y) => x + y, 0); if (sum(L) === 0) continue;
        const side = sum(L) <= sum(R) ? 1 : -1, raw = side > 0 ? L : R, w = Math.round(.4 * fps), N = raw.length;
        const dil = raw.map((_, i) => { let m = 0; for (let j = Math.max(0, i - w); j <= Math.min(N - 1, i + w); j++) m = Math.max(m, raw[j]); return m; });
        const sm = new Float32Array(N); for (let i = 0; i < N; i++) { let acc = 0, ws = 0; for (let j = -w; j <= w; j++) { const k = Math.min(N - 1, Math.max(0, i + j)), wt = .5 + .5 * Math.cos(Math.PI * j / (w + 1)); acc += wt * dil[k]; ws += wt; } sm[i] = Math.max(raw[i], acc / ws); }
        if (!SC.detour.has(id)) SC.detour.set(id, new Map()); SC.detour.get(id).set(a.id, { f0, fps, n: n.multiplyScalar(side), s: sm });
        const hit = raw.map((v, i) => [v, i]).filter(x => x[0] > 0), i0 = hit[0][1], i1 = hit[hit.length - 1][1], info = fr.find(F => F.info)?.info;
        const nm = info && info.b.mesh ? (info.b.mesh.name || info.b.mesh.userData.label || 'prop') : 'prop';
        const line = `KEY_INTO_PROP ${id} ${((f0 + i0) / fps).toFixed(2)}-${((f0 + i1) / fps).toFixed(2)} s: ${a.id} ${info ? info.part : 'body'} into ${nm} -> detour ${Math.round(Math.max(...sm) * 100)} cm ${side > 0 ? 'left' : 'right'}`;
        lines.push(line); SC.log.push(['KEY_INTO_PROP', id, a.id, Math.max(...raw)]); console.warn(line);
      }
    }
    SC.enabled = was; return lines;
  };
  const detourAt = (shot, a, T) => { const m = SC.detour.get(shot); const d = m && m.get(a.id); if (!d) return null; const i = Math.min(d.s.length - 1, Math.max(0, Math.round(T * d.fps) - d.f0)); return d.n.clone().multiplyScalar(d.s[i]); };
  SC.report = (beat = SC.beat) => solver.report([...SC.posed].filter(a => a.root.visible), { allowCollisionPairs: beat.allowCollisionPairs || [] });
  SC.beginFrame = () => { SC.posed.clear(); SC.beat = {}; };
  // wrap the frame composer: the solver runs before drawing in every scene, even one that never calls SC.enforce
  if (typeof compose417 === 'function' && !compose417._sc) { const orig = compose417; compose417 = function (...args) { const grade = orig(...args);
      let lastT = null; return function (T, ...rest) { if (SC.enforced !== T) SC.enforce(T); const r = grade(T, ...rest); SC.posed.clear(); lastT = T; return r; }; }; compose417._sc = true; }
  return SC;
})();
