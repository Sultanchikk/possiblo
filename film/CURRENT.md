# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If You Boxed Blindfolded for 5 Years? |
| **Folder** | `film/blindfold_boxing/` |
| **Genre** | action_saga (`skills/possiblo-script-style/genres/action_saga.md`) |
| **Started** | 2026-12-09 |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/blindfold_boxing/script.md` | the script: 13 chunks, 1,804 words | approved; two critic rounds; lint clean |
| `film/blindfold_boxing/tts.md` | TTS sheets | ready |
| `film/blindfold_boxing/voices.yml` | ElevenLabs voice per speaker, model `eleven_v4` | done (narrator: Chase, the user's choice) |
| `film/blindfold_boxing/lines/` | 53 voiced clips, `timing.json` (start and end of all 301 sentences) | done; checked with `tools/voice_check.py` |
| `film/blindfold_boxing/shots/` | shot tables `c01.yml`…`c13.yml` and `BIBLE.md` | done; timed to the real voice at the reference pace: 283 shots, 11:43; lint clean |
| `film/blindfold_boxing/animatic/` | card animatics (not in git: rebuild with `tools/animatic.py`) | chunk 1 approved for pace |

## Next steps
The script and voice half is finished. Chunk 1 was built in `engine3` (`engine3/scenes/c01/`, 23 shots); the user rejected that look. **The film is now made on the `proto/boxing/` engine at the quality bar in `CLAUDE.md`.** The approved fight test is `proto/boxing/` (`look_test/59`).
0. **Chunk 1 is rebuilt** on the shared engine `proto/lib/` (README there): page `proto/blindfold_boxing/c01/` (25 shots incl. merged ones, 52 s), motion QA clean, mixed with `proto/lib/mix.py`. **Approved by the user on 2026-12-10 (v5: overhand, smirk, sonar, two critic passes).** Open: the s017 fact device variant and Dex's nose wait for the user's choice. Next: chunk 2 (`proto/blindfold_boxing/c02/`).
1. (done for c01) Rebuild chunk 1 on `proto/boxing/`: one page per chunk (`proto/<slug>/cNN/`), sets from the shot table at the realism of `arena2.js`, cast from `BIBLE.md` (Dex = `DEX_PAL`, others as palettes + accessories), timed to `lines/timing.json`, cut to `shots/c01.yml`. Motion QA clean, full-size frames checked, render in parallel parts (`nproc`), mix (voice, SFX, music, ducking, −14 LUFS), share a link (`tools/share.sh`), wait for the user's notes.
2. Chunks 2–13 the same way, reusing every set, character and move already built (put shared code in `proto/lib/`).
3. Assemble the film.
**Signature device of this film (user choice 2026-12-10): the sonar** (`docs/INNER_VIEW.md`): every time Kirito reads a punch, the world goes black and purple sound rings reveal it; it grows from blurry and short (early chunks, he still gets hit) to sharp and arena-wide (finale). Plan the sonar beats and their growth in the shot tables before animating. **Explanations of reflexes and the brain: the control room in Kirito's head.** Blueprint, thermal and paper flap only once or twice each.
   Sonar curve: c01 s022 = first use, grow 0 (two short blurry rings, the referee is missed, one label: BREATH). Raise `grow` chunk by chunk toward 1 in the finale.
The number-stamp variant for facts is still open (`docs/FACT_DEVICE.md`): ask the user before the first fact shot.

## Past films
| Title | Where | State |
|---|---|---|
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
