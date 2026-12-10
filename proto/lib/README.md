# proto/lib: shared engine for chapter pages

Every chapter of a film is one page: the lib files below + the chapter's own JS files, concatenated by `build.py`.
The look, rig and light are the approved `proto/boxing/` engine (`look_test/59`), split into reusable parts.

| File | What |
|---|---|
| `rig.js` | stickman rig from `proto/boxing/scene.html`: `hero()`, faces (`faceRubber`, mouths incl. `zigzag`, `scream`, `grim`; shut eyes), hoodie body. Hooks: `headFx`, `headUnder`, `bodyFx`, `neckFx`, `handFx`, `noHood`, `noPocket`, `blindfold`, draw order `armFOver` / `armBOver`. `window.NO_EMO_DECOR = true` turns off the anger steam dashes |
| `cast.js` | gloves (Dex tally tape via `CAST.tally`), `blindfold`, palettes (`DEX_PAL`, `NANA_PAL`, `REF_PAL`, `DOC_PAL`), Kirito hairs, mouthguard face, Nana (`nanaHead`: front or `back` view, glasses, hearing aid), referee, wrist wrap, extra emotions, pose helpers (`keyed`, `mixQ`, `toPose`, `rigHead`, `realHand`, `figWorld`, `figLocal`) |
| `light3d.js` | `LIT` config, `camSet`, `litFigures()` (light inside the outline, form light, rims, back lights, contact AO, shadows, god rays) |
| `arena.js` | the arena set from `arena2.js` (`ARENA` state: clock, round, crowd stand, phones, flashes, DOF) |
| `fx.js` | swoosh, speed lines, streaks, impact FX and impact frame, flashes, letterbox, chalk lines and text, pulse rings, sweat drops, bokeh, title card |
| `build.py` | `python3 proto/lib/build.py <chapter dir>`: reads `build.json`, injects `SHOTS` (frame-exact from `shots/cNN.yml`), lip RMS per speaker, writes `<chapter>.html` |
| `render.mjs` | `node render.mjs page.html outdir --frames a:b` or `--stills t1 t2 ...` |
| `render_par.py` | full render over all cores: `python3 render_par.py page.html outdir --jobs 4 --mp4 pic.mp4` |
| `qa.mjs` | motion QA over the page's `QA_FIGS(t)`: HIDDEN_HAND, OVERREACH, FOOT_SLIDE, HEAD_CLASH, SELF_PUNCH. Render nothing with errors |
| `mix.py` | sound: `python3 mix.py <chapter dir> --picture pic.mp4 --out c01.mp4` (voice, SFX from `const SFX` in `shots.js`, music from the yml, ducking, −14 LUFS) |

Chapter dir (`proto/<film>/cNN/`): `build.json`, `stage.js` (figures and keys), `sets.js` (sets with clutter list in the header), `shots.js` (`SHOT[id](tl, sh, T)`, `SFX`). The built `.html` is not committed.

Cloud speed (software GL, 4 cores): about 0.7 s per calm frame and 1.4 s per hit frame per core.

## sonar.js: the sense view (docs/INNER_VIEW.md)
`sonarView(ctx, tl, { ear, figs, threat: { at, r, label }, lines, grow })`. Each figure is drawn alone, turned into an outline of its own silhouette and revealed only where a ring from the ear passes. `grow` follows the film's curve: 0 for early chapters (two short, blurry rings that miss things), 1 for the finale (three sharp rings across the whole arena). Pair it with the `sonar_ping` SFX cue (mix.py). Used first in c01 s022 ("you hear one breath").
