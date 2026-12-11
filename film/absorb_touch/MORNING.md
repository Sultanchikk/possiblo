# Morning report (night 2026-12-11)

Status per chunk (updated by the lead through the night):

| Chunk | Session | State (04:00) | Motion QA | Critic | Video |
|---|---|---|---|---|---|
| c01 | ch-B | built, critic round 1 fixes queued | not wired yet | round 1: ~22 items | not yet (only at reference) |
| c02 | ch-B | built, handover list done, round 1 fixes queued | not wired yet | round 1: ~22 items | old preview sent earlier |
| c03 | ch-B | built, round 1 fixes queued | not wired yet | round 1: ~22 items | not yet |
| c04 | ch-B | built, round 1 fixes in progress (3 batches pushed) | not wired yet | round 1: ~25 items | not yet |
| c05 | ch-C | built, polishing | clean | — | not yet |
| c06 | ch-C | built, polishing | clean | — | not yet |
| c07 | ch-D | built, critic round 2 running | clean | round 2 running | not yet |
| c08 | ch-D | built, polishing | clean | — | not yet |
| c09 | ch-D | built, polishing | switched off, being re-enabled | — | not yet |
| c10 | ch-E | built, critic fixes | clean | not at reference (ram, fire bloom, diamond insert) | old preview sent earlier |
| c11 | ch-E | built, climax punch being fixed | 1 issue (giant foot slide) | not at reference | not yet |
| c12 | ch-E | built, critic fixes | not wired yet | open: s001 wide, s004, s030 | not yet |
| c13 | ch-C | built (with end card) | not wired yet | — | not yet |

All 13 chunks load and render stills with no errors (lead check, 03:58).
Rule (you, 03:42): a chunk gets its 30 fps video only once a fresh critic finds no weak spots and the motion QA is clean.

## Needs you first thing
- **Chunk sessions could not push (partly solved: ch-B, ch-D, ch-E pushed later).** Their permission check does not accept the night authorization relayed through the lead (it came from me, not from you). ch-B reported it (c03 built, local only); others may be the same. Open each chunk session ("Possiblo ch-A … ch-F", "bx-sound") and approve its pending push, or tell it «пушь». I cannot carry their files around that check.

## Done tonight
- Engine: new mouths 'flat' (neutral) and 'down' (sad). Critics read Kirito's calm 'line' mouth as smug; 'line' itself is unchanged (approved look), and chunks switch to 'flat' where needed. **Your call:** make 'flat' the calm default for the whole film?
- Your decision (03:35): the hoodie, jeans, shoes and gloves keep their colour under a flood; only skin (head, neck, bare hands) takes the material. Default in `lib/kmat.js` (uCloth 0), all chunks.
- Sound: bx-sound built `sound/map.yml` (all 400 sfx names), 25 music cues composed in code, `tools/mix_chunk.py` / `mix_film.py` at −14 LUFS. Freesound is refused from the cloud (proxy: upstream denied), so dogs, crows, pigeons, duck, sneeze, TV cartoons and humming are synthesised and sound rough; replace them from the Mac.
- Core: real-hand fixes (thumb tucks in a fist, palm-up field, world hand targets, kirVisible, SMEAR_MIN), all documented in proto/web3d/README.md.
- Core: hoodie hem and pocket no longer stick out as a plate in low angles; keyed() crash fixed; render_par.sh now fails loudly when a job dies.
- Helpers merged to main: sets (forge, town, river; home, garage, square, school, lake), cast (Lilia, Bram, Vey, lava giant, townsfolk, verbs, lip-sync), fx (channel devices, touch_count), Kirito's real hands, no band, calm stance, material flood (lib/kmat.js).

## Weak spots
(filled in at the end of the night)
