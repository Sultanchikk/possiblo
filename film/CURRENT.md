# Current film

This file is the only place that names the film being made now. `CLAUDE.md` and the docs never name a film. When a new film starts, run `python3 tools/new_film.py` (see `CLAUDE.md`), which rewrites this file.

| | |
|---|---|
| **Title** | What If You Became a Monk but Your Crush Followed You? |
| **Folder** | `film/monk_crush/` |
| **Genre** | social_comedy (`skills/possiblo-script-style/genres/social_comedy.md`) |
| **Started** | 2026-12-17 |
| **Hero** | Kirito (approved 2D hoodie design) |

## Files
| Path | What | Status |
|---|---|---|
| `film/monk_crush/script.md` | the script: 12 chunks, 1,833 spoken words (v3, user 2026-12-17: "at least 11 minutes": training, waterfall, group date, sutra slip, photo, vow of silence, storm, Tofu's letter, Pip reads the diary, Brother Stone, second escape, robe, wink); the user's story (voice call + chat 2026-12-17): father "one is not enough", the crossing and "Where are you going?", grandpa's temple and vow, Yuna takes the cable car, anime misunderstandings, the bridge, the abbot's scroll, "Sorry I ran. Hi." | v2 2026-12-17: lint 0/0; 3 facts verified (Wegner 1987, Dutton & Aron 1974, Darwin 1872); critic rounds 1/1 (all fixes applied); awaiting the user's read |
| `film/monk_crush/tts.md`, `voices.yml`, `lines/` | TTS sheets; ElevenLabs `eleven_v4`, 72 units (7,730 + 5,364 + 496 characters); narrator and Kirito = the user's voices from the previous film, the other 9 cast by Claude (Brother Tofu added for v3) | voiced 2026-12-17 (user: "озвучивай"): 331 sentences; narrator tightened (`tighten_narration.py`, −61 s); whisper check: every text matches (misses are digits/spelling only); narrator 192 wpm while speaking; preview `auditions/monk_voice_preview.mp3` sent (rebuilt after the c11 cut), not yet listened to by the user |
| `film/monk_crush/shots/` | `BIBLE.md` (sets, cast, costumes, the anime sticker layer, tags over heads, anchors, channel devices, music) and `c01.yml`…`c12.yml`: 325 shots, every field filled, lint 0 errors, timed to the voice: 11:21 (the father's temple visit in c11 cut, user 2026-12-17; n11 re-voiced, 599 characters), median shot 1.7 s, mean 2.1 s, 26 wordless shots (all ≤ 1.4 s). NEW build list: `shot_table.py lint film/monk_crush/script.md film/monk_crush/shots` (182 items) | done 2026-12-17 (designers: c01 Opus high, c02–c07 and c08–c12 Opus medium); `merge` deliberately NOT run. Note: `timing.json` was hand-split at two sentences the splitter joins after a closing quote (c04 "I owe you." / "So you…", c10 "…long time." / "No name."); a re-run of `voice_gen.py` rewrites timing.json, so split them again |
| `proto/web3d/scenes/monk_c01.js` | **c01, the hook** (lead, Opus high): Kirito = actor417 in the live novice robe (`src/animation/Robe417.js`, `characters/kirito_robe417.js`), Yuna (`characters/yuna.js`, `yuna_poses.js`, approved by the user 2026-12-17), 8 monks (`monk_extra.js`), pigeon, sets `sets/temple_hall.js` + `sets/thousand_steps.js`, sticker kit `lib/stickers417.js`, depth of field `postprocessing/composer417dof.js`, mix `mix_monk_c01.py` (-14 LUFS); critic rounds c01: 0/1 | rendered 2026-12-17 (30 s, -14 LUFS) and sent to the user; own QA pass done, separate critic round not run |

## Next steps
1. **c01 done (2026-12-17, see the row above); next: c02.** Built and reusable: Yuna, monk_extra, pigeon417, Robe417, temple_hall, thousand_steps, stickers417, composer417dof. Still to build: grandpa, abbot_sora, grandma_mori, brother_tofu, brother_stone, pip, father, little_kirito; set temple_courtyard. Original plan: First the cast (STUDIO417: every role a full original build + paired cast study with Kirito): **Yuna first, show the user** (her design is new), then grandpa, abbot_sora, grandma_mori, brother_tofu, brother_stone, pip, father, little_kirito; the anime sticker kit; sets `temple_hall`, `temple_courtyard`, `thousand_steps`. Then animate c01 (Opus high) from `shots/c01.yml`.
2. Animation needs anime FX as 2D stickers over the 3D scene (sweat drop, anger vein, black-and-white crack, soul out of the mouth, bump with birds, twinkle star, pink sparkles, steam from the ears) and pill/nickname tags over heads; build them once in `proto/web3d/`.
3. Kirito is a black stickman: the blush must read as glowing red cheek patches.
5. **The motion benchmark (user 2026-12-17: "мне нравится всё … повторяй за этим эталоном"):** the look and motion of `proto/web3d/scenes/rush417.js` (Rush 417, our recreation of the user's reference video; stills in `proto/web3d/golden/camera417.jpg`) plus the library-motion pipeline below. Measured on the reference: the character moves **on ones** (a new pose every frame, never choppy twos); the punch comes from the timing (slow wind-up, the strike in 1-2 frames, a 3-frame hit-stop on contact, softer follow-through, a hang at a jump's apex); big readable poses (deep lunges, the whole body behind a blow); brush sparks, strike arcs, speed lines, dust and sparks from the feet; a low camera that tracks the hero, he runs at the lens, punch-in and shake on hits. **Clothes are alive** like in the reference: garments follow the motion with lag, flare and folds (the 417 cloth: `src/animation/Garment417.js`, `cloth417`, study `scenes/cloth417.js`); every costume of this film (hoodie, novice robe, sleep robe, soaked robe, apron) is built that way on `actor417`.
6. **Library motion (user 2026-12-17, approved):** ready human motion is retargeted onto `actor417`, then given the reference's anime timing. Tools: `proto/web3d/tools/bvh2clip.mjs` (BVH or GLB -> clip; `--anim`, `--cycle`, `--loop`, `--face hip`), `scenes/mocap417.js` (retarget + `MOCAP_SHOTS` + `anime: true` timing layer + `seq` chains), examples `scenes/mocap_ual1_417.js`, `scenes/mocap_anime417.js`. Libraries: `assets3d/mocap_ual/` (Quaternius UAL1 + UAL2, 86 moves, CC0, usable in the film) and `assets3d/mocap_cmu/` (CMU, free). The Bandai Namco dataset is CC BY-NC: test only, never in the film. For acting beats (meditate, bow, slap, sweep, hug) mix library clips with hand keys where no clip fits.
4. **Kirito's model (user 2026-12-17):** the main model is `actor417('K')` (`proto/web3d/characters/protagonist417.js`, the Rush 417 hero) with the approved face and bolt, moved by the 417 motion stack (`docs/STYLE.md`, Kirito). This film's costumes (hoodie, novice robe, sleep robe, soaked robe) are outfits on that body. `kiritoSlim417` is shelved.

## Next films (pre-production; production sessions ignore these)
| Title | Folder | Genre | State |
|---|---|---|---|
| What If You Were the Strongest but Pretended to Be the Weakest? | `film/hidden_strength/` | action_saga | pre-production: script and voices (started 2026-12-10) |

## Past films
| Title | Where | State |
|---|---|---|
| What If You Escaped the Most Dangerous Prison in the Galaxy? | `film/tartarus/` | finished 2026-12-17 |
| What If Everyone Had a Visible Loyalty Meter? | `film/loyalty_meter/` | finished (user 2026-12-17) |
| What If You Could Absorb Any Material You Touch? | `film/absorb_touch/` | finished 2026-12-11: all 13 chunks rendered, full film assembled |
| What If You Boxed Blindfolded for 5 Years? | `film/blindfold_boxing/` | closed (user 2026-12-11: a past film) |
| What If You Trained at the Bottom of the Mariana Trench for 10 Years? | `film/Mariana_Trench_script.md`, `film/Trench_TTS/`, `film/lines/`, `film/renders/`, `tasks/c2–c8.md`, `deliver/` | dropped (the studio moved to the 2D+3D style); the cloud team's work is in git branch `archive/mariana` |
