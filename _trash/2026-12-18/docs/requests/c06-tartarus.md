# Requests from c06-tartarus (2026-12-16)

## 1. Collision and boundary protection in every scene (user rule 5, CLAUDE.md)
New files (no core file edited):
- `proto/web3d/src/animation/CollisionConstraintSolver.js`: proxies (head/torso/pelvis/thighs/knees/hands/forearms/feet) from `a.W`,
  push-out along the surface normal, re-solve limbs with the core `ik()`, floor clamp, Box3/OBB + half-space world bounds,
  torso separation between characters, camera clamp, per-beat overrides (`allowCollisionPairs`, `grapple`, `disableWallClamp`, `disableFloorClamp`).
- `proto/web3d/src/scene/SceneCollision.js`: auto-registry of set bounds (OBB per solid mesh, floorZ), wraps `tkActor` (proxy colliders on spawn),
  `tkPose` / `ProceduralAnimeMotionPipeline.prototype.pose` (records posed actors + stepped ts) and `compose417` (validates at frame 0 / each shot,
  then solves before drawing). A shot overrides with `collision: { allowCollisionPairs, grapple, ignoreBounds }`.
Request: include both in every Tartarus chunk (c01..c11) right after the kits, or merge the include into the shared scene preamble.
Without the solver, c06 QA found 9 groups of hands/forearms inside the hand owner's own head (big-headed rigs); with it, NO PROBLEMS FOUND.
Known limit: EK.person characters (earthkit417: billionaire, broker, old woman) are not covered yet (no `a.J`); cloth hems are not proxies.
