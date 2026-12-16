# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If You Escaped the Most Dangerous Prison in the Galaxy? |
| **Folder** | `film/tartarus/` |
| **Genre** | action_saga (`skills/possiblo-script-style/genres/action_saga.md`) |
| **Started** | 2026-12-16 |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/tartarus/source/` | the user's full shot-by-shot breakdown (2026-12-15): `tartarus_breakdown_full.docx`, `breakdown.md` (pandoc copy), `vo_lines.md` (all narration and dialogue per beat) | received 2026-12-16; 11 parts, 441 beats, 26:26, about 3,160 spoken words, 17,100 TTS characters |
| `film/tartarus/script.md` | the script | to be built from `source/` (narration and dialogue are verbatim and already written by the user: premise and outline steps are done) |
| `film/tartarus/tts.md` | TTS sheets | not started |
| `film/tartarus/shots/` | shot tables and BIBLE.md | not started |

## Next steps
1. Turn `source/vo_lines.md` into `script.md` in the channel format, lint, then TTS sheets and voices (ask the user about the voice cast first).
2. Cast designs: every role gets a hero-quality build (`proto/web3d/STUDIO417.md`). Hero: Kirito, clothes by place (user 2026-12-16, `docs/STYLE.md`): prison = grey jumpsuit "417" with the bracelet-timer and broken chain; Helix office (Part 2) = work clothes; home = purple hoodie; other places as the story needs.

## Next films (pre-production; production sessions ignore these)
| Title | Folder | Genre | State |
|---|---|---|---|
| What If You Were the Strongest but Pretended to Be the Weakest? | `film/hidden_strength/` | action_saga | pre-production: script and voices (started 2026-12-10) |

## Past films
| Title | Where | State |
|---|---|---|
| What If Everyone Had a Visible Loyalty Meter? | `film/loyalty_meter/` | paused |
| What If You Could Absorb Any Material You Touch? | `film/absorb_touch/` | finished 2026-12-11: all 13 chunks rendered, full film assembled |
| What If You Boxed Blindfolded for 5 Years? | `film/blindfold_boxing/` | closed (user 2026-12-11: a past film) |
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
