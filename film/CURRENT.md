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
| `film/tartarus/script.md` | the script, built by a converter from `source/breakdown.md`: 11 chunks, every beat (silent beats as ACTION with duration and SFX), narration and dialogue verbatim; 2,971 spoken words | done 2026-12-16; lint: 20 errors = exclamation marks in the user's dialogue (ai33 rule; kept on purpose for ElevenLabs), warnings for length/silent/facts covered by LINT-OK, 13 dialogue lines over 12 words (verbatim) |
| `film/tartarus/tts.md` | TTS sheets | generated |
| `film/tartarus/voices.yml`, `lines/` | ElevenLabs `eleven_v4`, 159 units, 16,814 characters | voiced 2026-12-16 (user: "озвучивай"): 159 clips, 517 sentences, 17.7 min of speech; whisper check: every text matches (the only "misses" are digits/spelling, e.g. 417, 3G, NOX); narrator 168 wpm while speaking; preview `auditions/tartarus_voice_preview.mp3` (21.6 min) sent; not yet listened to by the user |
| `film/tartarus/shots/` | shot tables and BIBLE.md | not started |

## Next steps
1. Voices cast (`film/tartarus/voices.yml`, 2026-12-16): narrator Mike (Animation, Explainers & Gaming) and Kirito Smrtymcfly (Casual, Relaxed) are the user's choice; the other 16 roles cast by Claude from the shared library, audition reel `auditions/cast_reel.mp3` sent to the user.
2. Script and voices done; next: the user's listen-check, then shot timing from `lines/timing.json`.
3. Silent beats (user 2026-12-16: the action plays under the voice, no long wordless scenes): the script has 58 wordless ACTION beats, 203 s in all, from the breakdown. At the timing step fold them under the neighbouring narration and dialogue; keep at most about one wordless beat per chunk, 2 s or less. Target length: about 18–19 min instead of 25.
4. Cast designs: every role gets a hero-quality build (`proto/web3d/STUDIO417.md`). Hero: Kirito, clothes by place (user 2026-12-16, `docs/STYLE.md`): prison = grey jumpsuit "417" with the bracelet-timer and broken chain; Helix office (Part 2) = work clothes; home = purple hoodie; other places as the story needs.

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
