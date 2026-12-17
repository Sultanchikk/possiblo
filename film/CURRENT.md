# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If You Escaped the Most Dangerous Prison in the Galaxy? |
| **Folder** | `film/tartarus/` |
| **Genre** | action_saga (`skills/possiblo-script-style/genres/action_saga.md`) |
| **Started** | 2026-12-16 |
| **Hero** | Kirito (approved 2D hoodie design) |
| **State** | finished 2026-12-17 |

## Files
| Path | What | Status |
|---|---|---|
| `film/tartarus/source/` | the user's full shot-by-shot breakdown (2026-12-15): `tartarus_breakdown_full.docx`, `breakdown.md` (pandoc copy), `vo_lines.md` (all narration and dialogue per beat) | received 2026-12-16; 11 parts, 441 beats, 26:26, about 3,160 spoken words, 17,100 TTS characters |
| `film/tartarus/script.md` | the script, built by a converter from `source/breakdown.md`: 11 chunks, every beat (silent beats as ACTION with duration and SFX), narration and dialogue verbatim; 2,971 spoken words | done 2026-12-16; lint: 20 errors = exclamation marks in the user's dialogue (ai33 rule; kept on purpose for ElevenLabs), warnings for length/silent/facts covered by LINT-OK, 13 dialogue lines over 12 words (verbatim) |
| `film/tartarus/tts.md` | TTS sheets | generated |
| `film/tartarus/voices.yml`, `lines/` | ElevenLabs `eleven_v4`, 159 units, 16,814 characters | voiced 2026-12-16 (user: "озвучивай"): 159 clips, 517 sentences, 17.7 min of speech; whisper check: every text matches (the only "misses" are digits/spelling, e.g. 417, 3G, NOX); narrator 168 wpm while speaking; preview `auditions/tartarus_voice_preview.mp3` (21.6 min) sent; not yet listened to by the user |
| `film/tartarus/shots/` | `BIBLE.md` (36 sets, ~40 characters with costumes and body by place, shared verbs/fx/music, anchors, channel devices) and `c01.yml`…`c11.yml`: 412 shots, every field filled, lint 0 errors, timed to the voice (`t0`, `audio`): 18:55, median shot 2.4 s, mean 2.8 s, 27 wordless shots (all ≤ 2.5 s). NEW build list: `shot_table.py lint film/tartarus/script.md film/tartarus/shots` (414 items) | done 2026-12-16 (designers: c01 Opus high, the rest Opus medium); `merge` deliberately NOT run |
| `proto/web3d/scenes/tartarus_c01.js` | c01 hook, 14 shots, 39.99 s; flat 2-step look (`tkLook`, ink #0E1015, fov ≤ 38°), VFX `lib/tartarusVFX417.js` (slashes, toon smoke with screen-space silhouette ink, sparks, glass), mix `proto/web3d/mix_tartarus_c01.py` (−14 LUFS) | v6 2026-12-16: the door really breaks (s008), sound design without music (ai33 SFX, `sfx_library/generated/t01_*`), fight pass (hit-stop, hit sparks, s008 profile + axis cut, s012 Warden knockback with skid); own QA 1 pass per version; critic rounds: 0/1; v5 committed (4c48ea7), fight pass not committed |

## Next steps
**Production finished (user, 2026-12-17).** This film is done; the next `tools/new_film.py` run (without `--next`) makes the new film current and moves this one to "Past films": set its state there to `finished 2026-12-17`, not `paused`.

## Next films (pre-production; production sessions ignore these)
| Title | Folder | Genre | State |
|---|---|---|---|
| What If You Were the Strongest but Pretended to Be the Weakest? | `film/hidden_strength/` | action_saga | pre-production: script and voices (started 2026-12-10) |

## Past films
| Title | Where | State |
|---|---|---|
| What If Everyone Had a Visible Loyalty Meter? | `film/loyalty_meter/` | finished (user 2026-12-17) |
| What If You Could Absorb Any Material You Touch? | `film/absorb_touch/` | finished 2026-12-11: all 13 chunks rendered, full film assembled |
| What If You Boxed Blindfolded for 5 Years? | `film/blindfold_boxing/` | closed (user 2026-12-11: a past film) |
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
