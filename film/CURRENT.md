# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If You Could Absorb Any Material You Touch? |
| **Folder** | `film/absorb_touch/` |
| **Genre** | action_saga (`skills/possiblo-script-style/genres/action_saga.md`) |
| **Started** | 2026-12-11 |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/absorb_touch/script.md` | the script: 13 chunks, 1,829 words, story v3 (forge, Vey, lava giant) | written; lint clean; two critic rounds (all criteria ≥ 4) |
| `film/absorb_touch/tts.md` | TTS sheets | ready |
| `film/absorb_touch/voices.yml`, `lines/` | ElevenLabs `eleven_v4`: narrator Brock (user's choice), Kirito Will, Lilia Jessica, Bram Alden, Vey Mark; 41 clips, `timing.json` (311 sentences, cuts refined by `tools/refine_cuts.py`) | done |
| `film/absorb_touch/shots/` | `BIBLE.md` + `c01.yml`…`c13.yml` | done: 266 shots, timed to the voice, 12:59, lint clean; 80 NEW items to build |
| `film/absorb_touch/TEAM_PLAN.md` | lead + 3 helper sessions: who builds what | ready |

## Next steps
1. Build the NEW items in parallel sessions (`TEAM_PLAN.md`), then chunk scenes on `proto/web3d/` starting with c01.
2. Channel devices in every film: `docs/SIGNATURES.md`. This film's special device: the touch count (`shots/BIBLE.md`).

## Next films (pre-production; production sessions ignore these)
| Title | Folder | Genre | State |
|---|---|---|---|
| What If You Were the Strongest but Pretended to Be the Weakest? | `film/hidden_strength/` | action_saga | pre-production: script and voices (started 2026-12-10) |

## Past films
| Title | Where | State |
|---|---|---|
| What If You Boxed Blindfolded for 5 Years? | `film/blindfold_boxing/` | closed (user 2026-12-11: a past film) |
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
