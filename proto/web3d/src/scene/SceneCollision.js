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
      const b = new THREE.Box3().setFromObject(m), sz = b.getSize(V3());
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
  SC.refresh = () => { for (const r of scene.children) if (r.isGroup && !isActorRoot(r) && !reg.roots.has(r) && r.children.length > 3) SC.register(r); };
  const liveRoots = () => [...reg.roots.values()].filter(e => e.root.visible);
  SC.boxes = () => liveRoots().flatMap(e => e.boxes);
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
    const opts = { allowCollisionPairs: beat.allowCollisionPairs || [], grapple: beat.grapple || [], disableWallClamp: !!(beat.ignoreBounds || beat.disableWallClamp), disableFloorClamp: !!beat.disableFloorClamp, disableSeparation: !!beat.disableSeparation, floorZ: SC.floorZ() };
    const posed = [...SC.posed].filter(a => a.root.visible);
    solver.solve(posed, opts, a => a._ts ?? T);
    if (!opts.disableWallClamp) solver.clampCamera(cam, opts);
    SC.lastCam = cam.position.clone(); SC.enforced = T; SC.frame++;
  };
  SC.report = (beat = SC.beat) => solver.report([...SC.posed].filter(a => a.root.visible), { allowCollisionPairs: beat.allowCollisionPairs || [] });
  SC.beginFrame = () => { SC.posed.clear(); SC.beat = {}; };
  // wrap the frame composer: the solver runs before drawing in every scene, even one that never calls SC.enforce
  if (typeof compose417 === 'function' && !compose417._sc) { const orig = compose417; compose417 = function (...args) { const grade = orig(...args);
      let lastT = null; return function (T, ...rest) { if (SC.enforced !== T) SC.enforce(T); const r = grade(T, ...rest); SC.posed.clear(); lastT = T; return r; }; }; compose417._sc = true; }
  return SC;
})();
