---
name: "possiblo-animation-engine"
description: "Animate a Possiblo film chunk, scene or test with the Descent studio engine engines/descent/studio (three.js: toon cel, ink, collision world, camera rig, gait, sets, dust/smoke/fire FX): build the scene file, render stills and video, QA, sound, share. Use for any new animation chunk, scene, test or fix."
---

# Possiblo animation = the Descent studio `engines/descent/studio/` (user decision 2026-12-18)

**Read `engines/descent/studio/README.md` first and build every new scene there.** The sections below describe the previous engine `proto/web3d/` (2026-12-10 to 2026-12-18): keep their workflow rules (shot tables, motion rules, QA, critic, sound), not their file paths.

## Previous engine notes (`proto/web3d/`)

Every chunk, scene and test is animated on **`proto/web3d/`**. Do not use `engine3`, `proto/boxing` or the old Canvas2D engines for new work (`proto/boxing/` stays the quality reference; the old Engine 8 notes are in `OLD_engine8_canvas.md`, history only). Speak Russian to the user, keep code and docs in English.

## Before the first frame
0. **`proto/web3d/LESSONS.md`**: what earlier sessions learned. You add to it (see the loop below).
1. `CLAUDE.md`, `film/CURRENT.md` (film, chunk status), `docs/TEAM.md` if you have a role (`cNN` or `lead`).
2. **`proto/web3d/README.md`**: layout, how a page is built (`core/engine.js` + `scenes/<name>.js`), render commands, how to make a scene, gotchas.
3. Read two finished scenes as templates: `proto/web3d/scenes/metro.js` (built from scratch: textures in code, light shaft, flooded track, three cameras) and `scenes/street.js` (rainy neon street, car, umbrella, colour matched to a reference).
4. For a chunk: `film/<slug>/shots/cNN.yml` (shots, `dur`, `audio`), `shots/BIBLE.md` (sets, cast, verbs), `lines/timing.json` (sentence times). Motion rules and QA: `docs/MOTION_RULES.md`; frame critic: `docs/CRITIC.md`.

## Chunk workflow
1. **One file per chunk: `proto/web3d/scenes/cNN.js`.** Its `renderFrame(t)` picks the shot by time from the shot table (cut on every narrator phrase, camera always drifting or pushing in), poses the cast with `KEYS` (pose-to-pose: `P({...})` keys, eases from `EASE`, holds with breathing and blinks), sets faces with `K_FACE`, and calls the scene's `grade`.
2. **Cast:** `makeChar('K')` is Kirito (black stickman, purple hoodie, star plaster, white gloves; his look is the user's design, never change it). Blindfold: `K_BLIND` (true by default; false only when the user asks for his eyes). Other builds in the core: `'C'` coach, `'R'` referee, `'D'` Dex. New characters and shared props go into `core/engine.js` through the lead (requests in `docs/requests/<branch>.md`).
3. **Sets** at the level of the metro and street scenes: clutter list first, then textures painted in code, practical lights plus one motivated key, wet reflections, wear, something moving. Invented names and logos only.
4. **Check before showing:** stills of every shot at full size (`node render3d.mjs cNN --stills out/cNN t1 t2 …`), fix, repeat; then the video (`bash render_par.sh cNN out/cNN.mp4` in the cloud, `node render3d.mjs cNN out/cNN.mp4` on the Mac) and a 3 fps strip. Any `[pageerror]` in the log means the page did not run.
5. **Sound:** voice lines from `film/<slug>/lines/`, SFX from `sfx_library/` placed on the motion events, music under the narrator with ducking, ffmpeg `amix` + `alimiter` + `loudnorm I=-14` (tools in `engine3/post/`, e.g. `chapter.py`).
6. **Show:** `bash tools/share.sh <file.mp4>` and give the link; renders never go into git (`proto/web3d/out/` is ignored). Report the time taken and the weak spots honestly.
7. **Save:** commit your own files on your branch (`cNN: <what>`) and push, as `docs/TEAM.md` says.

## Self-improvement loop (user, 2026-12-10: the engine must get better with every chunk)
- Every user note → fix it, then one line in `proto/web3d/LESSONS.md` (problem → rule → where it lives). Measure instead of adjectives.
- A fix that helps every scene (a better pose, ease, material, prop, face, light) → request with code in `docs/requests/<branch>.md`; the lead moves it into `core/engine.js`.
- End of every chunk: self-review against `docs/CRITIC.md` and the reference; the 3 biggest unfixed weak spots → lessons + requests.
- Lead, after every core change: `bash proto/web3d/check_core.sh` (re-renders the golden stills of all scenes). A `CHANGED` result is shown to the user as before/after; only after a yes, `--update`. Add golden stills for every newly approved scene to `golden/LIST.txt`.
