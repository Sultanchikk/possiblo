# Anime Motion • Possiblo / Breakout 417

## Run the standalone subset

Install Node 20+, FFmpeg and Python 3. Start in the extracted folder.

```sh
cd engine3
npm ci
npx playwright install chromium
cd ../proto/web3d
mkdir -p out
node render3d.mjs plasticProof --stills out/check 1.3 1.4 1.47 8.47 12.86
node render3d.mjs cloth417 out/cloth.mp4
node render3d.mjs gait417 out/walk-run.mp4
node render3d.mjs plastic417 out/plastic.mp4
python3 mix417.py out/plastic.mp4 /path/to/34481.mp4 out/with_audio.mp4
```

The audio step is optional and needs the original reference video, which is not bundled. Use plasticPreview for 960×540, plastic417 for 1280×720, or breakout417 for the previous timing at 1280×720. All have 450 output frames at 30 fps.

## Integrate into a checkout

Use exactly one patch. For Locomotion-417.zip use Garment.patch. For the previous AnimeMotion-417-Source.zip use Locomotion.patch. For the original GitHub core use 417.patch. For a project with the preceding Breakout-417-Source.zip already applied use AnimeMotion.patch. Run git apply --check followed by git apply from the project root with the selected patch path. The standalone folder is already patched.

## Audit and data flow

The engine builds modules in memory through render3d.mjs and //#include. It has no TypeScript compilation step, AnimationMixer, imported skinned skeleton or simulation tick. The existing rig caches poses from keyed(), POSE_LIFE, IK and the action keys. poseChar() calls poseVisual() on the custom actors. The controller calls the actor poseVisual hook directly with the modified visual pose. No changes to IK, collision targets, script events, global clock or the engine renderer are required on top of Breakout.

The opt-in entry sets usePlastic417. Each frame the scene asks SteppedMixer for an exposure time per actor. The pose is evaluated at that time, then the visual root matrix and the clothing uniforms are updated. Hand and head anchors are copied through the same matrix for the grip. Camera, dust and overlay still follow scene time. Eye blinks and trails follow pose time. Multi-character contacts share authored event times. Body transforms can hold while camera shake and effects advance.

## Walk and run

Open scenes/gait417.js to inspect the hero at full height in a continuous walk followed by a run. It uses the same gait solver as plastic417, with separate routes and no combat effects. The first 3.36 seconds cover four walking cycles, followed by six running cycles. This inspection scene is silent.

The locomotion layer in src/animation/Locomotion.js is active for the lead only during the authored routes. The time sampler remains stepped for combat. During gait, the solver evaluates every display frame. A stance mark stays in world coordinates until toe-off. Leg IK solves against the mark, with separate recovery and foot pitch during swing. Entry and exit blends retain the authored foot targets. The torso and pelvis rotate in opposite directions, while the head absorbs most of the twist. Forearm direction follows upper-arm direction with a phase lag. Low resting arms hang from the shoulder. Authored high hand targets still control contacts.

The hero uses one variable-radius tube per arm in src/animation/FlexibleArm.js. Its rings follow the upper arm and forearm through a quadratic bend at the elbow. The outline and skin share a position buffer. Original arm meshes remain hidden for compatibility. Fingers retain the original procedural pose system. The original core and the hero face are unchanged from the last release.

| gait417 parameter | Walk | Run | Meaning |
|---|---:|---:|---|
| period | .84 | .456 | Seconds for a left-right cycle |
| stance | .585 | .345 | Fraction of the cycle on the floor |
| arm | .349 | .85 | Upper-arm swing amplitude in radians |
| twist | .138 | .256 | Torso yaw amplitude in radians |
| lift | .083 | .315 | Swing clearance in scene units |
| lag | .29 | .36 | Forearm phase delay in radians |

Change routes417 for world motion. The solver assumes a flat floor, +X travel and Z up. Retiming a route also requires updating its footstep timestamps in mix417.py.

## Tune

Edit src/animation/AnimeMotionConfig.js before loading. The override order is global, state, actor, then actor state. Action start frames are in src/animation/AnimeMotion.js. Contact times in seconds refer to the hits array in scenes/breakout417.js. The settings are resolved for each sample.

```js
AnimeMotionConfig.actors.K.states.run = {stepRate: 3, stretchFactor: .14};
AnimeMotionConfig.actors.K.states.walk = {enabled: false};
AnimeMotionConfig.actors.K.states.throw = {
  intensity: 1.1, hitStopFrames: 2, springStiffness: 190, springDamping: 19
};
```

| Field | Use |
| --- | --- |
| enabled | false bypasses sampling and elastic effects on the selected track |
| stepRate | 1 smooth, 2 twos, 3 threes outside the snap and release windows |
| intensity | Multiplies anticipation, delay, acceleration and deformation. Zero skips impact retiming |
| anticipationFrames, snapPower | Lead time in frames and exponent for the accelerated wind-up |
| hitStopFrames, recoveryFrames | Hold scales with intensity and rounds to 2 or 3 exposures. Recovery rejoins original time |
| stretchFactor, velocityThreshold | Peak axial change and onset speed in rig units/second |
| resetFrames | Finite pulse length, 3–5 frames. Sustained speed can trigger additional pulses |
| springStiffness, springDamping | Unit-mass Hooke coefficient and damping rate per second |
| springGain, springLimit | Parent movement transferred to the spring and maximum lag distance |
| force, impactCenter | Force direction and point in chest-local space |
| deformStrength, radius, falloff | Normal displacement amplitude, radius and radial envelope exponent |

## Implementation notes

- The procedural rig uses independent meshes. SquashStretchModifier applies one affine transform around the ground pivot or airborne hip. Its principal scales are s, 1/sqrt(s), 1/sqrt(s). This preserves volume for the root transformation, not for the local cloth displacement.
- SpringController reconstructs up to 32 frame intervals using substepped integration. It samples authored parent motion so seeking does not depend on previous frames. This costs extra IK evaluations. Cuffs and tunic hems use the springs. The approved bald design has no hair. For an extra keyed accessory bind attach(child, localAxis, length) once and feed its callback a parent-local lag.
- AnimeDeformVertex.glsl is expanded by the existing include loader. The main material hook runs after skinning. The ink and directional depth materials are patched for the procedural tunic. Shared shirt materials are isolated per actor. Imported skinned assets and their custom hulls have not been tested.
- The render helper does not fail the process for every browser exception. Check the page logs for the PASS marker and shader errors.

## Checks

```sh
node tests/motion.mjs
node render3d.mjs motionCheck --stills out/test 1.4 8.51 12.88
bash check_core.sh
```

motionCheck checks 2,700 timing samples plus held geometry, shader uniforms and random seeks. check_core.sh covers the five original metro and street reference stills.

## Wardrobe

The updated lead uses src/animation/Garment417.js in the plastic scenes and gait studies. The original breakout417 entry and enemy uniforms keep their previous geometry. No changes to face, joint placements, timing, or audio are required. The vertex deformation is procedural and pose-dependent. There is no iterative cloth collision solver. For substantially different proportions or extreme new poses, recheck the armpits and hip clearance.

The shirt has a collar opening, a rolled hem and tapered crease lines. Each sleeve has its own shoulder cap and loose opening. A continuous surface follows the leg from the hip to a gathered calf opening. Joint and velocity sampling drives wrinkles, including front fabric lift when a knee comes up. The number patch is resampled on the back. Ink hulls share the garment geometry. Spring history is evaluated from absolute time, with no simulation warm-up.

Tune cloth417 at the top of Garment417.js. The coefficients below refer to the existing model scale.

| Field | Default | Meaning |
|---|---:|---|
| flare | .042 | Extra shirt depth toward the hem |
| folds | 1 | Main geometric crease amplitude |
| wind | .065 | Rearward displacement at running speed |
| flutter | .019 | Vertical ripple near the edge |
| sleeveLag | .26 | Elbow lag transferred to the cuff |
| cuffLag | .19 | Ankle lag transferred to the pant opening |
| kneeGather | .011 | Compression folds near bent knees |

Run the full diagnostic from proto/web3d with the following command.

```sh
node render3d.mjs clothCheck --stills out/check .05 2.45 8.7 12.46
```

Look for the PASS message for 450 samples. The check validates finite positions and normals, shared ink hulls, visible motion of each garment surface and deterministic frame seeking. It includes the earlier motion checks.
