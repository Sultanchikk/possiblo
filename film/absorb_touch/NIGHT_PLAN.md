# Night plan 2026-12-11: build every chunk (lead + helpers + 6 chunk sessions)

The user is asleep and approved: commit, push, merge to `main` and new sessions without asking, and **polish every chunk to the reference level without being asked, however long it takes** (`docs/TEAM.md`, "Always to the reference level").

## Chunk sessions
| Session | Branch | Chunks | Spoken length |
|---|---|---|---|
| ch-A | `ch-a` | c01, c02 | 53 s + 74 s |
| ch-B | `ch-b` | c03, c04 | 68 s + 79 s |
| ch-C | `ch-c` | c05, c06 | 68 s + 59 s |
| ch-D | `ch-d` | c07, c08, c09 | 50 s + 50 s + 55 s |
| ch-E | `ch-e` | c10, c11 | 43 s + 73 s |
| ch-F | `ch-f` | c12, c13 | 62 s + 45 s |

## Sound
`bx-sound` (branch `bx-sound`): `sound/map.yml` (every sfx and music name -> CC0 file), `tools/mix_chunk.py` (voice + sfx + music, ducking, -14 LUFS), `tools/mix_film.py`. A chunk session may write exact sfx times to `film/absorb_touch/sound/cNN_cues.yml` (`- {t: 12.4, sfx: anvil_ring}`); otherwise each shot's sfx start at the shot's start.

## What a chunk session does
1. Read: `CLAUDE.md`, `film/CURRENT.md`, `docs/TEAM.md`, `docs/MOTION_RULES.md` (§2c logic first, §3 alive, §4 editing), `docs/SIGNATURES.md`, `docs/CRITIC.md`, `film/absorb_touch/shots/BIBLE.md`, your `shots/cNN.yml`, `film/absorb_touch/script.md` (your chunk), `proto/web3d/README.md` and `LESSONS.md`.
2. Build `proto/web3d/scenes/cNN.js`: one scene per chunk, `DUR =` the chunk's length, every shot of `cNN.yml` in order at its `dur` (cuts on the frame), cameras, poses, faces and the devices the shot asks for. Timing comes from `film/absorb_touch/lines/timing.json` (`audio` per shot): mouths move only on the speaker's lines, faces react to every line and every event.
3. Shared parts, never copied:
   - Kirito: `makeChar('K')` with `K_BLIND = false; K_BAND = false; CALM = 1;`; real hands (`setBare`, pose fields `cL cR ixL ixR prL prR wfL wfR`); materials and the flood: `//#include lib/kmat.js` (header explains `setMat`, `SPREAD`, back to skin).
   - Cast: `const CK = (await import('./scenes/lib/cast.js')).castKit({...})` as in `scenes/cast_lineup.js` (Lilia, Bram, Vey, lava giant, townsfolk, verbs).
   - Devices: `const FX = (await import('/lib/fx.js')).makeFX({...}); await FX.ready;` as in `scenes/fx_devices.js` (touch_count, sticker_fact, odometer, title_stamp, rewind, end_card, blueprint, thermal, impact_frame, swoosh, speed/reaction inserts, plank_flight).
   - Sets: `//#include sets/<set>.js` (forge, town, river, crater; small sets home, garage, square, school, lake). bx-sets/bx-fx are moving them out of the test scenes tonight; until a set is in `sets/`, build the other shots first and pull `main` again.
4. Render stills of every shot (`node render3d.mjs cNN --stills <dir> t…`), run the critic (`docs/CRITIC.md`) and the motion rules on full-size frames, fix, repeat until nothing fixable is left. Then a full video (`bash render_par.sh cNN out.mp4`) and a 3 fps strip; fix again.
5. Commit and push your scene files to your branch after every finished chunk (`ch-x: cNN …`); never renders. Write what still needs the lead (core changes, missing assets) to `docs/requests/ch-x.md`.
6. Tell the lead when a chunk is done (send_message to the lead session). The lead renders it from `main`, reviews it against the reference, mixes sound and assembles the film.

## Lead tonight
Merge branches into `main` as they land; move requests into the core (`check_core.sh`); render and review every chunk; sound mix (−14 LUFS, `engine3/post/`); assemble the film; write a morning report for the user in `film/absorb_touch/MORNING.md` (what is done, what still falls short, honest weak spots).


## Rule (user, 2026-12-11 03:03): no full video renders during polish
Check with full-size stills per shot, a 3 fps strip rendered as stills and the motion QA. A full 30 fps video only at the final pass of a chunk.

## Team cut to 5 sessions (user, 2026-12-11 03:05, costs)
| Session | Chunks |
|---|---|
| ch-B | c01, c02 (from ch-A), c03, c04 |
| ch-C | c05, c06, c13 (from ch-F) |
| ch-D | c07, c08, c09 |
| ch-E | c10, c11, c12 (from ch-F) |
| lead | core, merges, sound (from bx-sound), final assembly |
Shut down: ch-A, ch-F, bx-sets, bx-cast, bx-fx, bx-sound (each pushed its work first). Chunk sessions run their own frame critics.

## Video renders (user, 03:42)
No full video renders until a chunk is at the reference level: a fresh critic round with no weak spots left, plus a clean motion QA. Until then, polish from stills and 3 fps still strips only. At reference: tell the lead, then render, mix, check the frame count and a 1 fps strip, and send it to the user.
