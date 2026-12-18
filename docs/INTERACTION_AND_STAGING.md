# Interaction and staging system: design (2026-12-18, proposal, not built yet)

Problem (user, 2026-12-18): hands miss what they hold (a glass passes through the palm), a grab on a neck is not a real grab,
characters walk through props, shots are flat and uninteresting. The user fixes these by hand every time.
Root cause: scenes are written as **blind coordinates** (hand at [x, y, z], camera at [x, y, z]). Nothing knows where a neck,
a glass handle or a chair seat is, so every contact is a guess and every shot is a guess.

Fix: the scene states **intent**, and the engine computes the coordinates from the geometry:
`grab(K.handR, guard.neck)`, `kick(K.footR, ball)`, `sit(K, chair)`, `shot('OTS', from: K, on: guard)`.

What already exists and is reused: `BodyContacts.js` (hand and foot world targets, root pulled into reach), `InteractionTrack.js`
(reach / lift / grip curves), `CK.hold` and `ch.held` (tool held in the hand, `lib/Kirito.js`), the finger curls `CURL`,
`CollisionConstraintSolver.js` (nothing passes through anything), `AnimeCameraRig.ts` (8 shot types), `SceneSequencer.ts`.

## 1. Sockets: every prop and every body has named contact points
- A **socket** is a marker on an object: position, normal (the side you touch from), axis (the handle direction), size (radius or width).
- Props get sockets when they are built: `glass.grip` (axis up, r 3.5 cm), `ball.surface` (sphere r 11 cm), `chair.seat`, `chair.back`,
  `table.edge`, `door.handle`, `rail.bar`, `phone.grip`, `bag.strap`.
- Every character gets body sockets from its rig, so they follow the pose: `neck`, `nape`, `wristL/R`, `shoulderL/R`, `collar`,
  `waist`, `head.top`, `chest`, `back`, `ankleL/R`. Size comes from the character's own mesh (a thick neck is a bigger grip).
- **Exact surface:** for any point not covered by a socket (a punch on a cheek, a hand on a wall) the engine finds the closest
  point and normal on the real mesh with **three-mesh-bvh** (npm `three-mesh-bvh` 0.10.1, the standard three.js library for
  fast closest-point and ray queries). No guessed coordinates.

## 2. Interaction verbs (one library for every film)
Each verb takes an actor, a body part, a socket and a time, and plans the whole move:

| Verb | What the engine computes |
|---|---|
| `grab(actor, hand, socket)` | where to stand (arm length, facing the socket), reach with anticipation, palm turned to the socket normal, fingers wrapped to the socket size, then the object is **parented to the palm** while held, so it cannot slip or pass through |
| `release / place / throw` | the object goes back to the world: placed on a socket (`table.top`), or thrown with a ballistic path and bounces |
| `kick(actor, foot, ball)` | plant foot beside the ball, backswing, contact on the exact frame the foot sphere touches the ball surface, the ball gets the foot's velocity, then rolls and bounces |
| `sit / stand(actor, chair)` | walk to the front of the seat, turn, pelvis onto `chair.seat`, hands on the armrests if any |
| `lean(actor, table)`, `push(actor, door)`, `carry`, `pick up`, `hand over(A, B, object)` | same pattern: stand position, reach, contact, hold or release |
| `grab(A.hand, B.neck)`, `hold wrist`, `shove`, `punch(A.fist, B.face)` | between two characters: B's socket moves with B's pose; for a grab the pair is declared a grapple, B reacts (head and shoulders follow the hand) |

Rules inside every verb (from `docs/MOTION_RULES.md`): anticipation, two-frame strikes, holds with breathing, no linear in-betweens.

## 3. Contact QA (automatic, before every render)
- `CONTACT_GAP`: a declared contact is more than 5 mm away from the surface.
- `CONTACT_DEEP`: a hand or foot is inside a surface (more than 5 mm).
- `GRIP_SLIP`: a held object moved against the palm.
- `NO_REACH`: the stand position cannot reach the socket (the verb moves the actor instead).
- With `BODY_THROUGH` and `SET_THROUGH` from the collision solver, nothing is rendered with any of these.

## 4. Shot builder: shots from intent, not from camera coordinates
A shot states **who, size, angle, framing**:
`shot({ type: 'OTS', over: K, on: guard, size: 'MCU', angle: 'low', thirds: 'right', foreground: 'K.shoulder' })`.
The engine computes the camera from the characters' real positions:
- size from the subject's height in frame (wide: whole body + room, medium: from the waist, close-up: face 50–70 % of the frame height,
  insert: the socket of the action);
- the subject's eyes on a third, looking room on the side they look to;
- angle: high wide (camera ~3 m, 25–35° down), low hero, top-down, Dutch tilt by name;
- a foreground object between the camera and the subject (blurred), depth of field on;
- the camera never inside a wall (collision solver), never crosses the 180° line between two speakers;
- a slow drift or push-in on every hold.

## 5. Shot list lint (from the reference, `docs/REF_100G_BREAKDOWN.md` §8)
`shot_table.py lint` checks every chunk:
- each new location opens with an establishing wide;
- no two shots in a row with the same size and angle;
- event → result → reaction (an action shot is followed by its result and a face);
- an insert at least every 5 shots, and every contact verb gets a close-up or an insert;
- conversations as shot / reverse shot on one side of the 180° line;
- the master wide of a location comes back at least once.

## 6. Build order (one module per task, `docs/MODULE_RULES.md`)
1. Sockets + `grab` / `release` with three-mesh-bvh, test scene: Kirito grabs a glass and a guard grabs Kirito by the neck; contact QA.
2. `kick`, `sit`, `lean`, `push`, `hand over`, `punch` on the same sockets.
3. Shot builder (on top of `AnimeCameraRig.ts`).
4. Shot list lint in `shot_table.py`.
5. Then re-stage one chunk with all of it and compare with the reference side by side.
