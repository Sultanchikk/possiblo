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
| `film/tartarus/shots/` | `BIBLE.md` (36 sets, ~40 characters with costumes and body by place, shared verbs/fx/music, anchors, channel devices) and `c01.yml`…`c11.yml`: 412 shots, every field filled, lint 0 errors, timed to the voice (`t0`, `audio`): 18:55, median shot 2.4 s, mean 2.8 s, 27 wordless shots (all ≤ 2.5 s). NEW build list: `shot_table.py lint film/tartarus/script.md film/tartarus/shots` (414 items) | done 2026-12-16 (designers: c01 Opus high, the rest Opus medium); `merge` deliberately NOT run |
| `proto/web3d/scenes/tartarus_c01.js` | c01 hook, 14 shots, 39.99 s; flat 2-step look (`tkLook`, ink #0E1015, fov ≤ 38°), VFX `lib/tartarusVFX417.js` (slashes, toon smoke with screen-space silhouette ink, sparks, glass), mix `proto/web3d/mix_tartarus_c01.py` (−14 LUFS) | v6 2026-12-16: the door really breaks (s008), sound design without music (ai33 SFX, `sfx_library/generated/t01_*`), fight pass (hit-stop, hit sparks, s008 profile + axis cut, s012 Warden knockback with skid); own QA 1 pass per version; critic rounds: 0/1; v5 committed (4c48ea7), fight pass not committed |

## Next steps
State (2026-12-16): script, voices (narrator runs on, `tools/tighten_narration.py`), shot bible and timed shot tables are done. User decisions: Kirito's clothes and body follow the place/situation (slim → toned from c05_s061 → athletic from c07); no title anywhere; subscribe gag is the wordless `c05_s070`; the pharmacist is male (re-voiced).
1. **Next session = animation (lead).** Before animating, read `docs/MODULE_RULES.md` (rules for changing engine modules). Models (`docs/TEAM.md`): Opus only; the hook at effort high, everything else medium; at most 2 helpers.
2. First the cast for the hook (`proto/web3d/STUDIO417.md`: every role a full original build + paired cast study with Kirito): Kirito in `jumpsuit_417` with the bracelet-timer, `warden`, `tartarus_guard`, `prisoner_rock`, `prisoner_insect`, `prisoner_fourarm`, `prisoner_crowd`; sets `space_tartarus`, `cell_block_corridor`, `cell_417`; fx per `c01.yml` (`shot_table.py lint … --only 1` lists the 33 NEW items).
3. Voice sync data is ready for every chunk: `proto/web3d/scenes/data/sync_tartarus_cNN.js` (`tools/audio_sync.py`). Every chunk scene drives cuts/beats, word cues, dialogue acting, dead-air life and lip-sync from it (`proto/web3d/README.md` → Audio sync).
4. Then animate c01 (the hook, Opus high) from `film/tartarus/shots/c01.yml`, then the other chunks in order.
5. Open points (BIBLE §8): Grunt's height vs the "×3" chalk; "42 years at 20 G" vs the year-40 transfer; Lyra's ship name in Parts 10–11; the old woman in 10.63 is a different woman; no FACT/sticker lines in the verbatim text; c09 keeps six short wordless fight beats (≈10 s).

## Status 2026-12-16 evening (lead 2, session_01UkEx9KSviBUacspUMZw5mJ)
- c01 hook v7 re-rendered with Kirito face option B (sent). c02, c03 approved; c04 v2 sent (s013/s028 raw motion fix committed).
- c05 (helper, origin/c05-tartarus aa0810e) switched to c06's Nox/Lyra/drone/junk_corner; v3 render was running; then c08 (helper, c08-tartarus).
- c06 (origin/c06-tartarus a3c448f) and c09 (origin/c09-tartarus 6b0ce52): c09 approved by the user and merged here (766c155, brings c06 with it). The film keeps c06's Nox, Lyra, nox_drone, junk_corner.
- c07 (lead): all 41 shots, v3 sent (scenes/tartarus_c07*.js, mix_tartarus_c07.py; new sets warden_control, cargo_elevator (c05's file is canonical at merge), level_nine; level9_inmate). Critic rounds 0/1.
- c10 (lead): all 63 shots built (scenes/tartarus_c10*.js, sets/tartarus/summit.js + c10sets.js, elena.js, helix_soldier.js, kirito_earth_c10.js, mix_tartarus_c10.py); full render was running at wrap-up (out/tartarus/c10_v1_silent.mp4, then `python3 mix_tartarus_c10.py` for the sound). Not yet seen by the user. Weak spots: s063/s064 are flat 2D montage cards, s065 billboard fall barely moves, Kael has no Part 10 coat, some dark summit frames.
- c05 approved and merged here (dae8d1e); c05's sets/cargo_elevator.js is canonical, the lead's c07 elevator is sets/cargo_elevator_c07.js (c07, c09, level_nine use it).
- c08 (lead, 2026-12-17): all 33 shots built (scenes/tartarus_c08*.js + _holo, mix_tartarus_c08.py); render out/tartarus/c08_v1.mp4. Critic rounds 0/1.
- Earth rig faces: FaceActing's `open` is the mouth, the Earth rig reads it as eyes open, so Elena and the Director had closed eyes; fixed in c08 and in c10's code (c10 video needs a re-render to show it).
- c11: started by the c09 session on c11-tartarus; it needs the c10 Earth assets from this branch.
- Next: render/mix c10, show the user; merge c05 (and c08) when approved; finish c11; assemble the film.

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
