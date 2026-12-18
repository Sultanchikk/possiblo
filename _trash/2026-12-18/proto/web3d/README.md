# web3d: the 3D cel engine (three.js in a browser page)

The user's choice for new animation (2026-12-10, "мне все нравится"): real 3D sets and characters drawn as cel animation with ink outlines, wet reflections, light shafts and a 2D grade. Approved tests: `look_test/66` (fight), `67` (blindfolded bag training), `69`/`70` (rainy street), `71`/`72` (abandoned metro, built with no reference).

## Layout
| Path | What | Who writes |
|---|---|---|
| `core/engine.js` | renderer, cel material `toon()`, ink hulls `M()`, geometry (`capsuleGeo`, `ellipGeo`, `tubeGeo`), characters `makeChar('K'/'C'/'R'/'D')`, IK, pose keys `P/keyed/EASE`, `rig`, faces (`EMO`, `eye`, `brow`, `mouth`, `plaster`), `poseChar`, set helpers (`texCanvas`, `box`, `cyl`, `plane`, `tmat`), camera `look`, bloom/grain canvases | **lead only** (other sessions write requests to `docs/requests/<branch>.md`) |
| `scenes/<name>.js` | one scene: background and fog, Kirito's face mode, `HOME`/`KEYS`, the set, lights, `grade`, `renderFrame(t)` | the session that owns the scene or chunk |
| `legacy/` | the first standalone pages (`fight.html`, `gym.html`), still renderable | nobody: port to `scenes/` before reuse |
| `render3d.mjs`, `render_par.sh` | renderer and parallel video render | lead |

A page is built in memory: `core/engine.js` + `scenes/<name>.js`. A scene **assigns** the core defaults and never redeclares them:
`story`, `bagSurface`, `T_BIG/T_CATCH/T_PUSH`, `KEYS`, `K_BLIND` (true = blindfold, the film default), `K_FACE` (`[[t, emotion, blend]...], [blink times], [[t, lx, ly] eye darts]`), `HOME.K`.
Every scene ends with `window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;`.

## ink2: the Tartarus 2D look (user, 2026-12-16)
Every Tartarus chunk turns on the five ink2 modules and the motion pipeline: see `docs/INK2.md` (what to add to a scene, what each module does).

## Getting better
`LESSONS.md` is the engine's memory: read it first, add a line for every user note. Core changes are checked with `bash check_core.sh` against the golden stills in `golden/`.

## Render
```
node render3d.mjs metro --stills out/m 0 1 2      # PNG stills at t = 0, 1, 2 s
node render3d.mjs metro out/m.mp4 0 300           # video, frames 0..299 at 30 fps
bash render_par.sh metro out/m.mp4 8              # video in 8 parallel parts (cloud)
node render3d.mjs legacy/gym.html out/g.mp4       # a standalone page
```
Mac: Metal, about 0.1–0.5 s per frame. Cloud (or `GL=soft` on a Mac): software GL, about 4 s per frame, same image (mean difference 0.1 of 255). A 10 s clip in the cloud: use `render_par.sh` with `nproc` jobs. Renders never go into git; show them with `bash tools/share.sh <file>`.

## Making a new scene (what worked, in order)
1. **Clutter list first:** architecture, wet/reflective surfaces, light sources (practical lamps, one motivated key such as a light shaft or a shop window), props with wear (rust, cracks, graffiti, moss, papers), something moving (rain, dust, drips, ripples).
2. **Plan in metres** (Z up): walls, floor heights, where Kirito stands, where each camera stands.
3. **Paint textures in code** with `texCanvas` (tiles, posters, signs, train livery). Only invented names and logos.
4. **Light without AmbientLight** (it lights everything flat): spots and point lights; the cel shader turns them into hard light and shade.
5. **Wet floors:** a `Reflector` just under a see-through `toon` layer with an `alphaMap` (puddles show more mirror).
6. **Render stills, look at them full size, fix, repeat** (3–5 rounds). Measure colour against a reference by region (hue / saturation / value of top, middle, bottom thirds) instead of judging by eye.

## Gotchas found the hard way
- `plane(w, h, mat, centre, normal)` uses `lookAt`: text on it reads correctly from the front. Check signs **head-on** with a test camera; at a steep angle they look mirrored when they are not.
- `toon()` is single-sided: a plane facing away is invisible. Vaults and tunnels from the inside: `mat.side = THREE.BackSide`.
- Hands are placed relative to `home.z`: a character on a raised platform needs `HOME.K = [V3(x, y, platformZ), yaw]`.
- Additive light shafts: use the fresnel shader of `scenes/metro.js` (soft edges); a plain additive cone washes out a low camera.
- `const` reassignment inside a texture painter stops the whole page: watch for `[pageerror]` in the render log.
- Yaw: Kirito faces `(cos yaw, sin yaw)`. Pick the yaw so that the main camera sees him 3/4 front.

## Kirito's hands and pose fields (added 2026-12-11, absorb_touch)
- Real hands under the white gloves: `setBare(ch, 'L'|'R', bool)`; parts `gl`, `th`, `th2`, `f<i>a/b`, `nl<i>`, `gcf` in `ch.o`; state in `ch.o.glL.userData.bare`.
- Pose fields per side: `cL/cR` curl (a tight curl > 0.65 tucks the thumb), `ixL/ixR` index straight, `prL/prR` pronation, `wfL/wfR` wrist flex, `puL/puR` palm up (0..1), `wL/wR` world hand target `[x, y, z, weight]`, `LFz/RFz` foot height, `stepH`.
- Globals a scene may set: `DUR`, `CALM = 1` (no fighter bounce), `K_BAND = false` (no head band), `SMEAR_MIN` (fast-hand smear threshold, 9 for scenes without strikes).
- `kirVisible(ch, v)` shows/hides a whole character and keeps the bare/glove state, band and smear right.
- Mouths: `'zigzag'` (EMO.angry) besides the others.

### Neutral mouths
`mouth: 'line'` has a slight smile (it can read as smug). For a neutral face use `mouth: 'flat'` (level line); for sad or worried, `mouth: 'down'` (slight frown). Set it in a chunk's own EMO presets, e.g. `EMO.sadK = {..., mouth: 'down'}`.

## Audio sync (voice-driven animation, 2026-12-16)
1. `python3 tools/audio_sync.py film/<slug> <chunk>` writes `scenes/data/sync_<slug>_cNN.js` (`SYNC_<SLUG>_CNN`): shots, sentences, words with times on the chunk clock, per-speaker loudness per frame. Schema in the tool's docstring. Needs the timed shot table and `lines/cuts.json` (from `tools/tighten_narration.py`).
2. In the scene: `//#include` the data, `src/audio/AudioSyncDirector.js` and `src/animation/AnimeLipSyncController.js`.
   - `AS = new AudioSyncDirector(SYNC, {wordTriggers:[{match:'fourteen thousand', fire:'counter'}, {match:'NUMBER', fire:'odometer', all:true}]})`
   - `AS.beatAt(t)`: a camera/action beat every 1.5–4.0 s, never across a cut. `AS.fired(t)`: word cues live now (fire at `word.start + offset`).
   - `AS.acting(who,t)`: `antic`/`inhale`/`headTurn`/`brow` in the 0.2 s before a dialogue line, `accent` on its stressed word (or `stress:{shotId:'word'}`).
   - `AS.idleAt(t)`: handheld drift, breath and blinks; `amount` = 1 in narration gaps over 0.5 s.
   - `KL = new AnimeLipSyncController(SYNC, 'kirito', {director:AS})`: CLOSED / HALF_OPEN / OPEN_WIDE / EMOTION_ALT on twos, shut in gaps over 120 ms. Use `K_LIPS = KL.engineMouth()` (core faces; mouths `half`, `wide`), `ch.lips = KL.lipsTrack()` (cast faces), or `face417(mesh,{state, open, mouth: KL.paramsAt(t)})` (417 faces).
3. Check: `node tests/audioSync.mjs [scenes/data/sync_<slug>_cNN.js]`, `node render3d.mjs lipCheck417 --stills dir 0 1 2 3` (the four mouth shapes).
