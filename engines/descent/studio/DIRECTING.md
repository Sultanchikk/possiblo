# Directing a scene

Start in engines/descent. Read the current film brief in the repository. Keep the story, action and location specific to that brief. Use the benchmark for finish and timing judgment. Never deliver the unchanged scaffold as a new scene.

## Working loop

1. Install with npm ci and npx playwright install chromium. Alternatively set CHROME to a compatible Chromium binary. Use FFmpeg on PATH. Run npm test. Run node studio/new.mjs scene_id once to start with the complete example. This command refuses to overwrite an existing file.
2. Replace cards and staging. Write each beat as a verb, a visible cause, a reaction, and the detail the viewer needs. Choose the fewest cuts that communicate it. Match direction of gaze and travel across cuts. Show geography before a confusing reversal. Cross the action axis on a readable move or a neutral angle. Let an impact read for several frames before moving to debris.
3. Run node studio/render.cjs scene_id --qa. Resolve every failure at its source. For a legacy scene use --stills or --draft while adding the full audit. The production entry point is studio/render.cjs. Standalone Remotion, browser captures and root legacy scripts bypass this gate.
4. Run node studio/render.cjs scene_id --review. Open studio/out/scene_id-review/board.jpg and audit.json. Each row is one shot, in order, showing first, middle and last. Open the full-size JPGs, inspect phone width, then render extra stills around every contact. Check the animated passage at normal and half speed. Use --video preview.mp4 --draft for rough playback. A sharp histogram cannot detect wrong acting, a missing finger or a broken story.
5. Compare the board with the supplied boards in the release archive. Reject empty floors, missing window interiors, unmotivated light, stock props, stiff limbs, fingers passing through objects, drifting feet or an unreadable focal point. Check silhouettes without VFX, then with VFX. Resolve weak shots individually. Re-run the review after changes. Select reference.json from a visually verified review and copy it to studio/director/references/scene_id.json. Preserve older versions in Git. Do not silently refresh a reference after a failure. Review an intentional change side by side first.
6. Run node studio/render.cjs scene_id --video scene_id.mp4 --workers 2. The video path is silent. Mix sound separately. For the supplied five-second camera study only, use bash studio/director/preview.sh scene_id.mp4 scored.mp4. Recheck the delivered video, audio sync, exact frame count and final pose.

## Camera and motion

The coverage scene is a complete example. The lance scene demonstrates how to audit an authored camera. Both draw at integer frames. Shot end is exclusive. No random state may depend on the previous seek.

- Choose wide for geography, medium for posture, portrait for eyes, insert for hand or prop, action for motion and reaction for the consequence. Choose the subject before choosing the lens. Measure a real feature in metres. Use skull.getWorldPosition or a hand socket, never the camera aim as a fake subject. For a full body track a bound that includes hair, boots and the intended pose. Use whole for vertical safety and add extra anchor checks for long props.
- direct(cam,cards,count,track) expects a pure track(frame,card) returning {at,height,depth,blockers,pairs}. depth is the offset from subject centre toward the surface in focus. compose uses a 24 mm vertical gate. Set az and el in degrees, fill as a fraction of frame height, x and y in normalized screen coordinates from the upper left. A two-value array gives eased endpoints. The principal point preserves gaze room. Use world-up for horizon checks. Respect the projection matrix after compose. Avoid resetting it before rendering.
- Blockers are {id,box} with a world-space THREE.Box3. Register all relevant walls, parked cars, furniture and foreground props. Use options to constrain alternative azimuth offsets to the intended side. The selected offset must be valid for the entire shot. The example registers the two building rows. Transparent surfaces, moving occluders and screen-space sprites need separate checks. This system does not infer solidity from arbitrary triangles.
- For collision and contact tests pass pairs such as {id:'left hand against cheek',a:handWorld,b:headWorld,r:handRadius+headRadius,touch:false}. Use stable IDs. Set touch only when the two surfaces must meet. Proxy centres sweep linearly between adjacent frames within one shot. Verify contacts spanning cuts in a separate continuous world simulation. Use world.js for solid obstacles, character sweeps and planted feet. Keep the original scene QA alongside audit. For a new articulated actor map its local axes in lance/humanoid.mjs. The animator owns root motion, force, contact times and the drawing on damaged materials.
- audit(cam,cards,count,pose) calls pose(frame) on every frame. Return the actual subject after camera transforms and shake. Provide focal bounds and speed, turn and zoom limits for intentional moves. Keep warning frames in the report. Explicitly stage whip pans, hold frames and flash frames. Never fix a failure by reducing output resolution, deleting the tested prop or disabling checks.

## Quality controls

Production checks shot coverage, scene QA, 1920×1080 minimum at 16:9, low contrast and flat frames. Three captures per shot compare local contrast, edges and a coarse luminance map with the selected reference. A changed edit or an unreviewed scene stops final export. --review writes candidates only. Compare images on the same render backend. Different GPUs can require a deliberate review. The tests in director/test.mjs include bad framing, an intervening post, a fast crossing between endpoints, a missing contact, a low-resolution render, lost edges and a missing audit. These are measurable safeguards. Visual storytelling, nuanced lighting and all unregistered surfaces remain a review responsibility.

## Studio 2 • physical interaction

Read dynamics/test.mjs for executable examples. For a new actor start with humanoid(scale), match its nodes and links to the bind pose, and bake once for all frames. Units are metres, seconds, kg and N·s, with Y up. Sample clip.at(integerFrame) and drive each bone toward its child in parent-local space. Keep twist, bend limits and the prop sockets specific to the actor. Use motion(nodes,kind,t,scale) for in-place walk, run, jump, reach, punch, brace or fall targets. Translate the targets along the root path, add pole targets and pin planted feet or the hand while gripping. Set drive low where the impact takes control. Avoid pinning through a solid.

Use Box3 in world space for static obstacles. The dynamics solver sweeps registered spheres against expanded boxes and separates nonadjacent nodes. Add proxies along long limbs and fingers. It does not infer them from a mesh. The clip is a positional simulation, with no angular inertia tensor or automatic skinning. Call clip.audit() and append failures to the scene audit before export. Try moving the stance, then adjusting the approach, then changing the grip. Reject impossible poses rather than relaxing the tolerance. Use the existing World for oriented and moving set geometry. Check between cuts as well as within them.

The pressure scene is a runnable lab example. lab(scene,{bays,frames}) builds lit cabinets, pipework, shadows and a pinned wind-driven cloth. Feed its boxes into camera planning. breakable takes a contact time, surface, material (glass, wood, plaster, metal), incoming mass and velocity. Its art-directed energy thresholds generate fragments, a brief light and material-dependent dust. It uses a flat floor and does not compute secondary collisions with furniture. Only trigger this effect at a verified contact. smear samples the actual travelled path. Use it for quick motion and release the silhouette after contact.

    node studio/render.cjs pressure --qa
    node studio/render.cjs pressure --review
    node studio/render.cjs pressure --stills out 0.88 1 1.0333 1.4

## Pose-to-surface workflow

Start with scenes/strike.js for a rigged actor in the lab. Use the strike scene as a reference for the order of operations. It maps the simulated chest displacement to a procedural rig, measures the posed hand geometry against the glass plane, and checks the complete recovery before choosing a stance. The glass remains visible on frame 48. The timing of the fracture and impulse is authored. It does not infer arbitrary materials or contact times.

1. Build the room, rig and fixed-step clip once. Define contact frames and candidate positions in order of preference. Keep the stance fixed across cuts.
2. Solve the pose, then read solved proxies. The hand proxy position is the reached wrist. Its miss field is the distance from the requested target in metres. Use support(hand, normal) on the actual mesh for the extreme knuckle, then check both signed gap and finite panel bounds.
3. Use selectStance with validateActor over the entire clip. Register explicit self-collision pairs and required touch gaps. Emit the first failing frames for each rejected candidate. A missed reach, crossed pair or failed clip audit must appear in the scene QA. Never change the tolerances to rescue a bad pose.
4. Inspect the contact and both adjacent frames in the actual camera. The example uses explicit proxy sweeps and vertex checks, not a general triangle collision solver. Check new props, forearms, fingers and cloth separately.

    node studio/render.cjs strike --review
    node studio/render.cjs strike --stills out 0.78333 0.8 0.81667
    node studio/render.cjs strike --video contact.mp4 --from 0.75 --to 0.90 --workers 1
