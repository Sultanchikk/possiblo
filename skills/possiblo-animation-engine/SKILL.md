---
name: "possiblo-animation-engine"
description: "Animate a Possiblo film chunk, scene or test with the Descent studio engine engines/descent/studio (three.js: toon cel, ink, collision world, camera rig, gait, sets, dust/smoke/fire FX): build the scene file, render stills and video, QA, sound, share. Use for any new animation chunk, scene, test or fix."
---

# Possiblo animation = the Descent studio `engines/descent/studio/` (user decision 2026-12-18)

Every chunk, scene and test is animated on the studio. Speak Russian to the user, keep code and docs in English.

## Before the first frame
1. `CLAUDE.md`, `film/CURRENT.md` (film, chunk status), `docs/TEAM.md` if you have a role (`cNN` or `lead`).
2. **`engines/descent/studio/README.md`**: modules, how a scene is built, render and QA commands, the hero, the no-clipping rules.
3. Read the template `scenes/_template.js` and the full example `scenes/demo_warehouse.js` (furnished set, walk with detour, FX, five shots, a landing with flash and shake, QA).
4. For a chunk: `film/<slug>/shots/cNN.yml` (shots, `dur`, `audio`), `shots/BIBLE.md` (sets, cast, verbs), the sync data `studio/scenes/data/sync_<slug>_cNN.js` (`tools/audio_sync.py`: shots, sentences, words, loudness per speaker). Motion rules and QA: `docs/MOTION_RULES.md`; frame critic: `docs/CRITIC.md`.

## Chunk workflow
1. **One file per chunk: `engines/descent/studio/scenes/<slug>_cNN.js`.** `build(canvas)` returns `{duration, fps, draw(t), qa(), cues}`; `draw(t)` is a pure function of `t`. Cut on the shots of the sync data, the camera always drifting or pushing in (`camera.js` rig), poses pose-to-pose with eased holds, breathing and blinks, faces from the shot table words, lip-sync from the speaker loudness (face `talk`).
2. **Cast:** `createHero(scene,{tone:'black'})` is the hero (black stickman; `body:'slim'` for the thin build; clothes follow the place). His look is the user's design: never change it without asking. Every other role gets its own geometry, face and movement on the same rig, built to the hero's finish (`cast/`).
3. **Sets** at the level of `sets/rooms.js`: clutter list first, every solid registered in the `World`, practical lights plus one motivated key, shadows, wear, something moving, FX from `fx/toonfx.js` (dust, smoke, fire, sparks, motes, light shafts). Invented names and logos only.
4. **No clipping:** walk paths through `world.checkPath`/`detour`, poses through `hero.pose(P,world)`, camera through the rig (`clampCamera`); declared contact only with `world.allow`. `node studio/render.cjs <scene> --qa` must show no `BODY_IN_SOLID`, `BODY_IN_BODY`, `FLOOR`.
5. **Check before showing:** stills of every shot at full size (`node studio/render.cjs <scene> --stills <dir> t1 t2 …`), fix everything in one pass, then the video (`node studio/render.cjs <scene> --video <out.mp4>`; `--gpu` on the Mac) and a 3 fps strip. Any `PAGE ERROR` in the log means the page did not run.
6. **Sound:** `cues` from the scene → `node tools/cues_from_scene.mjs film/<slug> N`; mix with `tools/mix_chunk.py` (voice, SFX from `sfx_library/`, music with ducking, −14 LUFS).
7. **Show:** `bash tools/share.sh <file.mp4>` and give the link (if it fails, send the file); renders never go into git (`studio/out/` is ignored). Report the time taken and the weak spots honestly.
8. **Save:** commit your own files on your branch (`cNN: <what>`) and push, as `docs/TEAM.md` says.

## Self-improvement loop (the engine gets better with every chunk)
- Every user note → fix it, then add the rule to `engines/descent/studio/README.md` (problem → rule → where it lives). Measure instead of adjectives.
- A fix that helps every scene (a pose, ease, material, prop, face, light, FX) goes into the shared studio module, one module per task, with `npm test` and `bash tools/smoke.sh` passing.
- End of every chunk: self-review against `docs/CRITIC.md` and the reference; name the 3 biggest unfixed weak spots.
