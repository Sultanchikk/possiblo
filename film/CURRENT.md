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
| `film/blindfold_boxing/tts.md` | TTS sheets (13 narrator boxes, 8 characters) | ready |
| `film/blindfold_boxing/voices.yml` | ElevenLabs voice per speaker | voice ids not chosen yet |
| `film/blindfold_boxing/shots/` | shot tables `c01.yml`…`c13.yml` and `BIBLE.md` (sets, characters, verb names, look rules) | done; about 17:38 when shots play one after another; lint clean |

## Next steps
1. Voices: pick an ElevenLabs voice per speaker in `film/blindfold_boxing/voices.yml`, put the API key in `~/.config/possiblo/elevenlabs_key`, then run `python3 tools/voice_gen.py film/blindfold_boxing` (about 9,500 characters). Then time the shots from `lines/timing.json`.
2. Build what the shot tables need: run `shot_table.py lint` and read its NEW list. In order of use:
   - sets: `gym_nana`, `arena_ring`, `arena_corner`;
   - characters: `nana`, `dex`;
   - boxing verbs: `guard`, `right_hand`, `slip`, `jab`, `hook`.
3. Make an animatic of one chunk, at low resolution with real timing, to prove the pipeline. Then render on the GPU and run automatic QA.

## Past films
| Title | Where | State |
|---|---|---|
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | paused; the 3D hook is done (`film/renders/hook_full.mp4`) |
