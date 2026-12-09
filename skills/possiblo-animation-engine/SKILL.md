---
name: "possiblo-animation-engine"
description: "Animate a Possiblo/Vozmozhno video chunk with our Canvas2D 2.5D stickman engine: camera, rig rules, render, QA, mix and encode. Use for any new animation chunk or fix."
---

# Possiblo animation engine (Engine 8 + Motion layer, Dec 3 2026)

The user writes in Russian; answer in Russian. Every film is animated chunk by chunk (~1 min each, one narration file per chunk) at 1920x1080, **30 fps** (user rule Dec 2 2026), highest quality. Goal: a style indistinguishable from the reference videos. Accuracy = measurement, never impression.

## 1. CURRENT ENGINE = ENGINE 8 + MOTION LAYER — start of every animation session
Never ask the user to attach an engine zip. Old engines 2–7, kit/hypno, kit/reborn and kit/twin are gone (deleted Dec 3 2026).
1. `project_read` **kit/engine8/00_README.md** and follow its "NEW SESSION? Start here" box and Unpack section exactly: packs 01–16 (+ patch scripts) → `17_turn3d_dec3`, `18_turn3d_tests_dec3`, `19a_sets_v2_dec2`, `19b_sets_v2_dec2` + `python3 tools/patch_turn_dec2.py` → `20_animepower_a..g` + `21_animepower_c2` → **motion layer `23_motion_a` … `23_motion_i`** (use the README's unpacker; it handles `FILE+` append headers).
2. `project_read` **kit/engine8/23_motion_README.md** — this is how every character is animated now (Actor API, everyday verbs, cameras, crowd, Foley, music, QA, leak rule).
3. Check: `node tests/qa_run.mjs m7` → `NO PROBLEMS FOUND`.
4. **Automatic frame checks (MANDATORY, Dec 4 2026):** unpack `kit/engine8/24_qa_auto.txt`, read `kit/style/qa_auto_checks.md`, check `node test/selftest.mjs` → `[QA] 4 error(s), 1 warning(s)`. Wire it into the renderer before any chunk work: `qaInstall({strict:true})` once, `qaFrame(g, t, tag)` after every frame, `qaSummary('cN/qa_auto.json')` at the end, `qaHead(id, x, y, r)` for every figureT head. It catches EMPTY frames (camera inside an object / no set), BARE light voids, captions cut by the edge or with merged letters, low-contrast captions, heads that are not black.
5. Read `kit/style/qa_lessons_*.md` before chunks.
6. **Lighting v2 = the graphics standard (MANDATORY, Dec 4 2026):** unpack `27_lighting_v2_a…e` + run the four patch scripts in the README order, then `27_lighting_v2_f` (`e8/light2.mjs`, the reusable light module), `27_lighting_v2_h` + `27_lighting_v2_j` (`e8/kit3d.mjs`, the prop/room constructor; j is a FILE+ append), `27_lighting_v2_g` (`sets2/bedroom.mjs`, `sets2/cafe.mjs`, template sets), `27_lighting_v2_i` (`qa/setcheck.py`, `tools/propturn.mjs`, `tests/rend_l2.mjs`). Read `kit/style/lighting_v2.md`, **`kit/style/new_set_recipe.md`** and `kit/style/asuna_hair_updo.md`. EVERY set of a new film is built on `e8/light2.mjs` (`setup` → set with face/boxA/cyl/fn → `actorOpts` → `render`): window sun or lamps with real shadows, AO, volumetric beam + dust, characters relit by the scene light, heads kept black, SS 1.5 animation / 2 stills, DOF only on close-ups, a front wall for reverse shots. Never build a set the old flat way. Check: `SS=1 T=1.5 node sets2/cafe.mjs out/x.jpg` renders a lit café.
7. **Every set and object reaches the benchmark level (kitchen / bedroom / café), including ones NOT in the library (user rule Dec 4 2026):** clutter list first → `setup()` light → `K.room()` + props from `e8/kit3d.mjs`; a missing object type is ADDED to kit3d as a function (real silhouette, 3 tones + accent, ≥ 4 details as lines/polys, registered with boxA/cyl for AO + sun) and checked with `node tools/propturn.mjs <prop> out.jpg` (8 views, full size); the set-only frame (`NOACT=1`) must PASS `python3 qa/setcheck.py`; Lighting-v2 scenes render with `node tests/rend_l2.mjs <scene> <out.mp4> <f0> <f1>` (heads + set richness checked, nothing encoded on ERROR). Never "simplify for now".

## 2. How to animate (motion layer)
- Every person in frame — heroes, girls AND every extra — is a new-style `figureT` driven by an `Actor` (motion/actor.mjs + motion/lib.mjs). Hero is always Kirito (bald, purple hoodie, key `hero`); crush is always Asuna (`girlLong`). No old-rig people anywhere.
- Script actions with verbs, not hand-keyed params: `walk/run/runTo`, `face/look`, `sitOn/startSeated/standUp`, `reach/hold/pickUp/give/putDown/drink`, `openDoor/closeDoor` (`makeDoor`), `knock`, `usePhone({call})`, `stumble`, `lookAround`, `lieDown`, `nod/shake/shrug/wave/pointAt/tapShoulder/crossArms/handsInPockets/hug`, `say(env)` + `talkGestures` with `envFromAudio('vo/x.wav',{from,to})`, `expr`.
- Bake with `bakeAll(actors, DUR)`; draw with `actor.draw(items, g, t)` + `drawScene(items)`; furniture as `obstacle()` boxes + `furn(item, footprint)` per part.
- Cameras (motion/camera.mjs): `autoCoverage` + `shoot` for dialogue (180° rule), `walkCoverage` + `shootWalk({bounds})` / `follow` for walks, `whipCam` + `whipBlur` for whip pans; slow push-in or drift in every shot.
- Crowds (motion/crowd.mjs): `walkers` + `schedule`, `chatGroup`, `react`. Export `MAIN = [leads]`.
- Sound: `node motion/sfx_events.mjs cN` → `python3 audio/autofx.py cN vo.wav` → `python3 audio/automix.py cN vo.wav` (Foley from the motion, music by mood, everything ducks under the narrator, extras' steps quiet and sparse). Real files go to `music/<mood>/` and `sfx/lib/<type>/`.
- **Memory leak rule (napi canvas 0.1.100):** never per-frame canvas→canvas `drawImage`, `getImageData` or `putImageData` — use `canvas.data()`.
- Postponed by the user: anime action-move library and porting the Anime Power effects (dutch tilt, impact frames, speed lines, DOF) to the leak-free method.

## 3. House style (fixed)
Lighting v2 on every set (`e8/light2.mjs` + `e8/kit3d.mjs`, see §1.6–7). Heroine (`girlLong`) wears the neat updo by default. Grade №11 Sunny high key (`sunny(g)`, blacks kept black); characters get cel light/shade, gloss and the warm orange rim only — NO purple outline and NO gray second back-light on anyone (`kit/style/outline_rule.md`); no outlines on objects. Kirito's `heroSmirk` only at power moments and punchlines (`kit/style/hero_smirk_admin.md`).

## 4. User rules (always)
7. **Shot list first (Dec 1 2026):** before writing `shots.mjs`, take the script's shot list (method in `kit/style/shot_planning.md`) or write one: a row per narrator sentence / line / silent beat with camera, who is in frame, exactly what each person does (verbs + durations), the face per person, props and SFX. Animate it literally: every action and emotion the narrator names is visible while it is said ("they cry" → cry faces, tears, shaking shoulders, sniff SFX); every person in frame acts, background included; silent scenes are fully acted so they read without words. QA: replay each chunk against the shot list and tick every row.

8. **Body mechanics (Dec 2 2026) — read `kit/style/body_mechanics.md` before the first frame and check every test frame against it:** hoodie-sleeve arms with a ribbed cuff and a dark rounded fist; real crossed arms; a bending arm's elbow goes BACK and down, never out to the side; legs hip-width, knees over feet, never bowed; proper sitting (hips on seat, knees ~90°, feet on the floor, shadow); every action really happens with contact and result — no miming into the air; real physics, weight and timing. Every new rule the user gives goes into that doc (or the matching kit/style doc) at once.

9. **Motion precision (Dec 2 2026, `kit/style/ifnation_motion_study.md`):** pose in 3D, draw in 2D; contact first (every action names a target point, IK to it, feet pinned while planted, pelvis pinned when sitting); props are children of the hand; pose-to-pose timing (0.3–0.6 s moves with ease and overshoot/settle, then 1–2 s holds with breathing, blinks, expression swaps); camera never fully still; per-frame QA (hand-to-target ≈ 0, zero foot slip, prop stays in the hand, head faces the target); copy timing for a new action from a reference video (10 fps frame strip).

11. **Set dressing (Dec 2 2026) — read `kit/style/set_dressing.md` before building any set:** sets from the constructor `e8/kit3d.mjs` on `e8/light2.mjs` (recipe: `kit/style/new_set_recipe.md`); a new object type is added to kit3d as a reusable function; every object has a real silhouette, three tones plus an accent, ≥ 4 secondary details, a soft contact shadow, visible depth, no identical neighbours, something moving; write each location's clutter list first; render one wide test frame of every set with grade №11 and compare it with the benchmark street (`node stylelab/inset.mjs road`); turntable each new object type.

## 5. Camera and editing style
- When a character speaks, push in close on the speaker; pull back for action and narration; OTS with the listener in the foreground.
- Cut on every narrator phrase (median shot 2.3–3.7 s); every phrase gets something new: a move, a reveal, an insert, a different angle. A static shot over 5 s only on purpose.
- Inside a shot the camera gently drifts or pushes in, with an occasional whip, snap-zoom or shake on big beats.

## 6. Error-prevention rules (from frames the user flagged) — full lists in `kit/style/qa_lessons*.md`
- Turntable every new 3D asset (8 angles) and look at each view full size before using it.
- Layer by depth, never by habit; draw anything farther than a person before the person.
- Glass/reflection FX cross a face only when the glass is between the camera and the face. No pillar or frame crosses a face.
- Props rest on a visible support with a contact shadow and behave physically. Text is never mirrored.
- Inspect at full size: one full-size frame per shot, walk every intersection; contact sheets show rhythm only.
- Characters gesture on every line; no static close-ups.

## 7. Workflow per chunk
1. Shot list → `cN/shots.mjs` (templates in the motion packs: `tests/m5` dialogue, `tests/m6` crowd, `tests/m7` actions + walking camera).
2. `node tests/qa_run.mjs cN` until `NO PROBLEMS FOUND`; `node tests/preview.mjs tests/cN` (QA burned in, report in `qa.txt`) with the pack-24 checks on — fix every ERROR in `cN/qa_auto.json` and look at every WARN; look at full-size frames of every shot.
3. Send the preview → user timecodes → fix the same mistake in every chunk and add the rule to the matching kit/style doc.
4. Final: `node tests/rend.mjs` in two parallel halves while the turn is alive, with the pack-24 checks on (strict: a chunk with an ERROR is not encoded or sent), concat, mux `mix.wav`, crf 16–18, then `node qa/check_video.mjs final/cN.mp4 2` on the encoded chunk. Send each finished chunk at once; with every finished film send a YouTube title, a description with chapters, and tags. Upload limit 500 MB: split at chunk boundaries with `ffmpeg -c copy`.

## 8. Save
New props and sets made during a film go into `e8/kit3d.mjs` / `sets2/` and are re-packed (27h/27j/27g) at once, tested by unpacking on a fresh copy and comparing files. When libs change, re-pack the changed files (`//===== FILE: path =====`, each pack ≤ ~30 KB so it can be read whole), `project_write` them to `kit/engine8/` (read each pack in full first), and update `kit/engine8/23_motion_README.md` / `00_README.md`.