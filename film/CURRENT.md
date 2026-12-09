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
| `film/blindfold_boxing/script.md` | the script: 13 chunks, about 15:40 of narration | approved idea and plan; two critic rounds done; lint clean |
| `film/blindfold_boxing/tts.md` | TTS sheets (13 narrator boxes, 8 characters) | ready; `--tts` lint clean |
| `film/blindfold_boxing/voices.yml` | ElevenLabs voice per speaker, model `eleven_v4` | chosen (narrator is the user's choice) |
| `film/blindfold_boxing/lines/` | voiced lines: 13 narrator boxes + 40 character lines; `timing.json` (301 sentences) | done |
| `film/blindfold_boxing/shots/` | shot tables `c01.yml`…`c13.yml` and `BIBLE.md` (sets, characters, verb names, look rules) | timed from the voices: 11:43 in total; every spoken shot has `audio`; lint 0 errors, 96 NEW assets |
| `film/blindfold_boxing/animatic/` | card animatics (not in git) | `c01.mp4` built 2026-12-09 (25 shots, 0:52) |

## Next steps
1. Watch the chunk 1 animatic for pace and story; fix the shot tables if needed, then build animatics for the other chunks.
2. Build what the shot tables need: run `shot_table.py lint script.md shots --library engine3/library.yml` and read its NEW list (96 items). Most used first:
   - sets: `gym_nana` (113 shots), `arena_ring` (62), `doctor_office` (17), `arena_corner` (17);
   - characters: `nana` (89), `dex` (68), `old_boxer` (26);
   - boxing verbs: `guard`, `right_hand`, `slip`, `jab`, `hook`.
3. Render one chunk at low resolution with real timing to prove the pipeline, then the full render and automatic QA.

## Past films
| Title | Where | State |
|---|---|---|
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | paused; the 3D hook is done (`film/renders/hook_full.mp4`) |
