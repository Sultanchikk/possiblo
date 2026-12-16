# Module rules: changing engine code (user, 2026-12-16)

Every session reads this before animating, and follows it whenever it changes a module of the 3D cel engine `proto/web3d/`:
the camera rig, character animation, VFX, audio sync (`src/audio/AudioSyncDirector.js`, `src/animation/AnimeLipSyncController.js`) or toon shaders.
These four rules apply on top of `docs/MOTION_RULES.md` and `proto/web3d/STUDIO417.md`.

## 1. Strict module isolation
- Change only the one target module of the task (`CameraRig`, `CharacterAnimation`, `VFXSystem`, `AudioSyncDirector` or `ToonShaders`; in this repo, the file that holds it).
- Do not touch, rename or refactor bone bindings, rig hierarchies, shader uniforms or timing constants outside that module.

## 2. Plan before code, in the same turn
- Before the code, write a short technical plan of about 5 lines:
  a) the exact formulas and curves you will use;
  b) the exact bones, meshes or uniforms that will change;
  c) how you prevent foot sliding, mesh clipping and interpolation artifacts.
- Then write the code in the same turn, without waiting for confirmation.

## 3. No linear "mush" interpolation
- Never use flat linear transitions for action beats, and never freeze at zero velocity on a hold.
- Use anime timing: stepped, snappy poses on twos or threes, or sharp anticipation plus an ease-out with spring overshoot for strikes. On idle holds, keep a subtle continuous chest breath or a spring settle.

## 4. Anchor to the working code
- Build the change into the working code of the module as it is. Keep its function signatures, coordinate conventions (Z up, metres, 30 fps frames, seconds on the chunk clock) and timing structure.
- After the change, run the module's tests (`proto/web3d/tests/*.mjs`); after a change to `core/engine.js`, also run `check_core.sh`.

## Task template (the user's form; fill in one task per request)
```
### TARGET MODULE & TASK:
<one concrete task, e.g. "Fix the sprint-to-skid transition in CharacterAnimation">

### WORKING REFERENCE CODE (DO NOT BREAK):
<the working piece of the current module>
```
