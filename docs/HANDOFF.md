# HANDOFF — read this first in a new session (rewritten 2026-12-18)

Where the engine and the pipeline stand. Read it after `CLAUDE.md` and `film/CURRENT.md`.

## 1. Engine: the Descent studio
All animation is made on **`engines/descent/studio/`** (user 2026-12-18: "сделай этот движок основным"). Read its `README.md`. Older engines and their notes were removed from the branch on 2026-12-18; they stay in git history (commit 04663b1, folder `_trash/2026-12-18/`). Never build on them.

What the studio has (2026-12-18):
- **Look:** toon cel shading in two tones from a world key light, a scene-coloured rim, ink outlines of constant pixel width, depth ink, thin-lens depth of field, glow, vignette, grain, flash frames.
- **Collision world** (`world.js`): boxes, cylinders and meshes; limbs pushed out of solids; knee and elbow swing; sole contact on the floor; walk paths checked and detoured around furniture; the camera swings around the subject or pulls in instead of entering a wall or a body; declared contact with `world.allow`. QA sweep: `BODY_IN_SOLID`, `BODY_IN_BODY`, `FLOOR`, `CAM`.
- **Camera rig** (`camera.js`): shots with lens in mm, Catmull-Rom keys or functions, drift, impact shake, focus and aperture.
- **Gait** (`cast/gait.js`): planted feet by distance, pelvis limited by leg reach, arm swing.
- **Sets** (`sets/rooms.js`): furnished apartment and warehouse with every solid registered, anchors and walkable areas.
- **FX** (`fx/toonfx.js`): smoke puffs and columns, fire with light, dust bursts, motes, sparks, light shafts.
- **Demo:** `scenes/demo_warehouse.js` (10 s): the hero walks through the warehouse around a pallet, fire and smoke, a golden superhero lands. QA clean.

## 2. The hero
Black stickman (user 2026-12-18): `createHero(scene,{tone:'black'})`: sphere head with the original Descent face in white lines, bolt mark, 417 T-shirt, shorts, white shoes. `body:'slim'` is the thin build the user asked for. Identity variants (hair, hoodie, scarf, jumpsuit, hood) were rejected ("это ужас"). Do not change his look without asking. The golden superhero (`cast/goldhero.js`) is a real 3D sculpted head with ink strokes on it, not a sticker face.

## 3. Pipeline
Script → TTS sheets → voices → shot tables → timing → sync data (`tools/audio_sync.py` writes `studio/scenes/data/sync_<slug>_cNN.js`, already made for every chunk of the current film) → one studio scene per chunk → QA → render → sound (`tools/cues_from_scene.mjs`, `tools/mix_chunk.py`, `tools/mix_film.py`, −14 LUFS) → assembly. See the table in `CLAUDE.md`.

## 4. Rendering
- Cloud: `node studio/render.cjs <scene> --video out.mp4` (software GL, parallel workers, about 0.3–1 s per frame).
- Mac: add `--gpu`.
- `bash tools/smoke.sh` renders one test frame and checks it.

## 5. Working rules learned
- **Fix every weak spot you can find BEFORE showing a render.** Report only what needs the user's decision. Loop: test frames → QA → fix → full render → QA → show.
- Answer in Russian, briefly, result first.
- Outputs go to `~/Desktop/Possiblo 2.0/look_test/NN_name.mp4|png` on the Mac; in a cloud session, show the user a link from `bash tools/share.sh` (if it fails, send the file). The next free number is 62.
- Ask before committing; never delete the user's files (move them to `_trash/`).
