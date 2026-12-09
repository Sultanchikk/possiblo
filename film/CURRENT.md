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
The script and voice half is finished. **Nothing of this film is drawn yet: the engine lacks its sets, characters and verbs. That is expected; building them is the next step.**
1. Build what chunk 1 needs. `python3 skills/possiblo-script-style/scripts/shot_table.py lint film/blindfold_boxing/script.md film/blindfold_boxing/shots` lists every NEW item with the first shot that uses it (96 for the film). For chunk 1:
   - sets: `arena_ring`, `arena_corner`, `arena_wide` (and a `doctor_office` insert);
   - characters: `dex`, `nana`, `referee`, `crowd`;
   - verbs on the Kirito rig: guard, slip, right hand, breathe in; fx: slow motion, freeze.
   Match the approved 2.5D look: `kirito2d_hoodie.js`, `set_bluehour.js`, `docs/ANIMATION_STYLE.md`. Add each new item to `engine3/library.yml`.
   This work can run in parallel sessions on branches `bx-sets`, `bx-cast`, `bx-moves`; a `lead` session merges them (see `docs/TEAM.md`).
2. Render chunk 1 from `shots/c01.yml` with the voice from `lines/`, QA, mix at −14 LUFS, show the user a link (`tools/share.sh`).
3. Then chunks 2–13 the same way; then assemble the film.

## Past films
| Title | Where | State |
|---|---|---|
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
