# HANDOFF — read this first in a new session (written 2026-12-09)

The project changed direction. This note says where things stand and what comes next. Read it after `CLAUDE.md`.

> **2026-12-18, current: animation is made on the Descent studio `engines/descent/studio/`** (user: "сделай этот движок основным"; read its `README.md`; hero = black stickman `createHero({tone:'black'})`, `body:'slim'` for the thin build; demo `scenes/demo_warehouse.js`). `proto/web3d/` below is the previous engine, reference only.
>
> **2026-12-10 (previous): animation was made on the 3D cel engine `proto/web3d/`** (read `proto/web3d/README.md` and the skill `skills/possiblo-animation-engine/SKILL.md`). The 2.5D Canvas direction below is history: keep it for context, do not build new chunks on it.

## 1. Style direction: 2.5D (decided with the user)
The film moves from full 3D toon to **2.5D**, like the reference channel:
- every character, prop and background is **flat vector art drawn in Canvas 2D**;
- 3D is used **only** for:
  - layer depth and parallax from a real camera move;
  - floors and walls as planes in perspective;
  - depth of field and distance haze;
  - additive glows and bloom, light beams, dust.

The user wants every detail drawn as realistically as possible, studied from **real-world references found on the internet**, not copied from the reference channel. The old 3D hook (`film/renders/hook_full.mp4`) will eventually have to be redone in 2.5D to match.

## 2. Current quality bar (approved direction)
- `~/Desktop/Possiblo 2.0/look_test/31_ulica_pohodki_zhesty.mp4`: old-town street at blue hour, with Kirito crossing and passers-by.
- Scene: `engine3/scenes/study_bluehour.js`. Drawing library: `engine3/scenes/lib/street_art.js`.
- Reference photos the street was studied from: `~/Desktop/Possiblo 2.0/refs_web/`. They are CC BY / CC BY-SA from Wikimedia Commons; never put them in the repo.

## 3. Characters (2D rig)
`engine3/scenes/lib/kirito2d_hoodie.js`: `drawKiritoHoodie(g, x, y, s, opts)` (head in `kirito2d.js`).

**Kirito's look is the user's approved design.** Do not change it without asking. See `docs/STYLE.md` and the memory note "kirito-2d-design".

`opts`:

| Group | Options |
|---|---|
| Pose | `relaxed`, `pocket`, `wave`, `walk`, `sit`, `sitRelax`, `talk`, `talk2`, `shrug`, `point`, `phone` |
| Turn and view | `turn` −1..1; `back: true` (back view, any turn) |
| Walk | `gait`: `normal`, `brisk`, `stroll`, `tired`, `bouncy`; `phase` 0..1 |
| Gesture | `gest` 0..1 (animates the gesture) |
| Other | `tilt`, `kid` |

**Passers-by** use the same stick-figure rig with these options:
- `noBolt: true`, `badge: false`, `eyeStyle: 'dot'`;
- `faceOver: {cut: 0.02, squint: 0.04, mouth: 'smirk'}`;
- `col: {...}` for clothes (see `jacket()` in `study_bluehour.js`).

**Walking speed:** `strideLen(sM, opts) * GAITS[gait].rate` metres per second, with `phase = distance / strideLen`. This keeps feet planted.

**Lit characters:** `person()` in `study_bluehour.js` handles this:
- it tints each figure by nearby warm lights;
- it adds a warm rim on the lit side (OffscreenCanvas mask trick).

**Placement:** check screen overlap with a small projection script before rendering. That is how the passers-by were timed.

## 4. Rendering speed: USE THE GPU
`node run.mjs <scene> <out> --frames a:b --gpu` is **8x faster** on the user's M1: 0.33 s per frame instead of 2.7 s. Output is the same (0.05% of pixels differ, all anti-aliasing).

The default is still software GL (swiftshader). Making `--gpu` the default in `run.mjs` was **proposed and is awaiting the user's OK**.

## 5. The pipeline: one session, one tool chain
**Status, 2026-12-09:** the script half is built and was proven on a full film: premise → script → lint → critic → TTS sheets → shot tables → build list. See the pipeline table in `CLAUDE.md` and the film status in `film/CURRENT.md`. The animation half (steps 3–5 below) is next.

The user found the many parallel sessions (c2–c8 and lead) chaotic. The proposal is **one** working session and an automated pipeline:
1. Script → shot table (narration line, location, characters, action, camera move).
2. TTS lines → shot durations (each film's voices live in its own folder, `film/<slug>/lines/`).
3. Shots built from a library: locations (one drawn set per place, reused), characters with motions, camera templates.
4. GPU batch render, then automatic QA (contact sheets, empty frames, character overlaps).
5. Assembly: picture, voice, SFX cue sheet, music, ducking → chapter mp4 → film.

Start by proving it on one chapter. **Ask the user before stopping or merging other sessions' work.** Never delete their files.

## 6. Repo state (not yet committed or pushed; ask before committing)
- **Modified:** `engine3/core/engine.js`, `engine3/core/kit.js` (LOOK finishing pass).
- **New files:**
  - libraries: `flat2d.js`, `kirito2d.js`, `kirito2d_hoodie.js`, `props.js`, `street_art.js`;
  - scenes: `sheet_kirito_*.js`, `sheet_passers.js`, `study_bluehour.js`, `study_street.js`, `study_kitchen.js`, `style_cave.js`.
- **Never commit** the `engine3/node_modules` symlink.
- Earlier blockers, still open:
  - git fetch of the 2.4 GB repo fails ("early EOF");
  - local docs commit 61f98d9 is unpushed;
  - the user REJECTED the partial-clone fetch, so don't use it without asking.

## 7. Working rules learned in this stretch
- **Fix every weak spot you can find BEFORE showing a render.** Report only what needs the user's decision. Loop: test frames → QA → fix → re-QA → full render → QA → show.
- Answer in Russian, briefly, result first.
- Outputs go to `~/Desktop/Possiblo 2.0/look_test/NN_name.mp4|png` on the Mac; in a cloud session, render inside the repo and show the user a link from `bash tools/share.sh`. The next free number is 62 (61 is the boxing fight with mocap and the frame critic; 36 is the hero-moment test, 35 the chunk-1 animatic; 32–34 are the style tests: acting, crisp rim light, push-ups and bike).
