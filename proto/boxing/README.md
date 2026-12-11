# Boxing prototype (approved motion reference, 2026-12-09)

The blindfolded-boxer fight, 10.5 s: `look_test/59_boks_arena_real.mp4` (light: `light3d.js`, set: `arena2.js`). It is the working example of `docs/MOTION_RULES.md`: pose-to-pose keys, 2-frame strikes, holds, inserts, a body that flies like a plank, and the automatic motion QA.

- Build: `python3 build_box.py` (scene.html + box.js -> box.html; patches the rig: gloves, blindfold, arm draw order).
- QA (must print `NO PROBLEMS FOUND` before any render): `node qa_box.mjs`.
- Stills: `PAGE=box.html node render.mjs --stills out/ 1.0 3.6 5.62`.
- Video, two halves in parallel: `PAGE=box.html node render.mjs a.mp4 0 158` and `... b.mp4 158 315`, then concat.
- Motion capture (`docs/MOTION_RULES.md` §2b): `mocap_drive.js` drives Dex's bounce and double jab (CMU 14_02) and Kirito's live guard (CMU 14_01) from `mocap/*.json`, blended into the hand keys; `build_box.py` also injects `../lib/retarget.js`. Hand keys live in `poseKkeys`/`poseDkeys`/`dexXformKeys`.
- Frame critic before showing: `docs/CRITIC.md`. Current version `look_test/61_boks_mokap_kritik.mp4`.
- Choreography is the last section of `box.js` (from `choreography v2`: keys `K_KEYS`, `D_KEYS`, `dexXform`, shots in `camAt`, inserts `insertGlove`, `insertFace`). Edit `box.js`, then `python3 build_box.py`.
