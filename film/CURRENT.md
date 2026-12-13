# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If Everyone Had a Visible Loyalty Meter? |
| **Folder** | `film/loyalty_meter/` |
| **Genre** | social_comedy (`skills/possiblo-script-style/genres/social_comedy.md`) |
| **Started** | 2026-12-11 |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/loyalty_meter/script.md` | the script: 11 chunks, 1,404 words, about 12:15, psychological drama tone (user 2026-12-11) | written; lint clean; critic rounds 2/2 (all criteria ≥ 4) + 1 self-check pass (user: max 1 check, fix all at once) |
| `film/loyalty_meter/tts.md` | TTS sheets | ready, lint clean |
| `film/loyalty_meter/voices.yml`, `lines/` | ElevenLabs `eleven_v4`: narrator Grant (user's choice), Kirito Will, Mira Siren, Bram Mark, Dax Callum, Mom Cathy, crowd Liam; 39 clips, 7,559 characters, `timing.json` (258 sentences, 7.7 min of speech) | done; not yet listened to by the user |
| `film/loyalty_meter/shots/` | shot tables | skipped (user 2026-12-11: animate straight from the script) |
| `proto/web3d/scenes/lm01.js` … `lm11.js` | one scene per chunk (3D cel engine), shared kit `proto/web3d/lib/lmkit.js`, set `sets/gym.js`; sound `film/loyalty_meter/post/` (`timeline.py`, `mix_chunk.py`, `sfx_lmNN.json`, `queue.sh`) | all 11 chunks animated; critic rounds per chunk: 1/1 each (lm01–lm11), every listed blocker fixed in one pass; renders + mixes in `proto/web3d/out/lmNN/lmNN_mix.mp4` (not in git) |

## Next steps
Film state (2026-12-12): all 11 chunks animated, acted (every phrase acted on the words, listener reactions, lip-sync from the audio, shoulders, blush/tears) and rendered; the user says the film is fine ("фильм текущий норм"). Full film: `proto/web3d/out/film/loyalty_meter_full.mp4` + `loyalty_meter_partN.mp4` (not in git; rebuild with `bash film/loyalty_meter/post/queue.sh 1..11` then `bash film/loyalty_meter/post/assemble.sh`). Loudness −15.8 LUFS (target −14).
1. **Next session: art-style tests (user 2026-12-12: "доработать стиль рисовки … потестить со стилем рисовки").** Test the drawing style of the 3D cel engine (`proto/web3d/`: toon shading, ink lines, faces, colour, light, textures) against the reference (`ref/sheet_*.jpg`, `ref/scenes/`) on a short piece of this film (e.g. the acted confession, lm10 28–48 s, or the lm09 climax), not a new film. Show test frames/clips; change nothing in the film until the user picks a style. Kirito's look is the user's design: ask before changing it.
2. Known weak spots to keep in mind: a few reactions seen from behind (lm06 rain, lm09/lm10 71→100 pill), some close-ups crop the top of the head (lm05), small gestures lost in wide shots; faces simpler than the reference.
## Next films (pre-production; production sessions ignore these)
| Title | Folder | Genre | State |
|---|---|---|---|
| What If You Were the Strongest but Pretended to Be the Weakest? | `film/hidden_strength/` | action_saga | pre-production: script and voices (started 2026-12-10) |

## Past films
| Title | Where | State |
|---|---|---|
| What If You Could Absorb Any Material You Touch? | `film/absorb_touch/` | finished 2026-12-11: all 13 chunks rendered, full film assembled |
| What If You Boxed Blindfolded for 5 Years? | `film/blindfold_boxing/` | closed (user 2026-12-11: a past film) |
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
