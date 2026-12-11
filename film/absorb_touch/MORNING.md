# Morning report (night 2026-12-11)

Status per chunk (updated by the lead through the night):

| Chunk | Session | State (07:40) | Motion QA | Critic (BLOCKER = visible at normal speed) | Video |
|---|---|---|---|---|---|
| c01 | ch-B | round-4 list in progress (crater, roofs, memory, giant feet) | clean | 11 blockers | not yet |
| c02 | ch-B | next: priest flick, father heave, cup, hand inserts | clean | 14 blockers | old preview only |
| c03 | ch-B | dark garage after the yank, kids, radiator fixed; BOING, notebook next | clean | 17 blockers, several closed | not yet |
| c04 | ch-B | most blockers closed (hammer hand, glowing bar, split blade, finger press) | clean | 8 blockers, ~6 closed | not yet |
| c05 | ch-C | round 12: steel sinking, hammer on bare forearm, knock all read | clean | 1 blocker (fixed), round 13 running | not yet |
| c06 | ch-C | take, fountain shrink, flashback, palm on the lip fixed | clean | 3 → 2 blockers (s022 insert, s024 doorway) | not yet |
| c07 | ch-D | all blockers closed but the hammer-reach beat (decision: Bram catches the forearm) | clean | 1 blocker (rounds 8–11) | not yet |
| c08 | ch-D | dawn fixed; working blockers | clean | not at reference | not yet |
| c09 | ch-D | iron hand, tap insert | clean | not at reference | not yet |
| c10 | ch-E | steel "fishbowl" head fixed (lead), ram restaged | clean | round 8: 6 blockers | old preview only |
| c11 | ch-E | crack payoff, dented bin | clean | 10 blockers | not yet |
| c12 | ch-E | joined hands fixed | clean | 10 blockers | not yet |
| c13 | ch-D after c09 | rework done earlier | clean | round 2: not at reference | not yet |

All 13 chunks load and render stills with no page errors and no shader errors (lead check, 07:40). Closest to reference: c07 (one beat left), then c05, c06, c04.
Rule (you, 03:42): a chunk gets its 30 fps video only once a fresh critic finds no weak spots and the motion QA is clean.

## Needs you first thing
- **Chunk sessions could not push (partly solved: ch-B, ch-D, ch-E pushed later).** Their permission check does not accept the night authorization relayed through the lead (it came from me, not from you). ch-B reported it (c03 built, local only); others may be the same. Open each chunk session ("Possiblo ch-A … ch-F", "bx-sound") and approve its pending push, or tell it «пушь». I cannot carry their files around that check.

## Done tonight
- Kirito's yellow star was edge-on all film (a mirrored basis in the engine): it read as a yellow scratch. It now lies flat on the chest.
- Chunks have a new critic scale: BLOCKER (seen at normal speed) / MINOR (paused frame only). A chunk is at reference with no blockers and clean QA.
- Kirito's material marks under the hoodie (steel patch, tungsten stripe, bark) are hidden unless the hoodie is torn or the sleeves are up; critics read them as stickers. Tungsten is matte and lighter now (its dark half read as a visor). Cast characters' neutral mouth is level (no smirk).
- `docs/CRITIC.md`: the critic prompt now lists what is by design (star emblem, gloves, clothes keep colour) and tonight's recurring checks.
- Lessons: every session now writes its mistakes as "mistake → rule" in `proto/web3d/LESSONS.md` (your request); the general rules go into `docs/MOTION_RULES.md` and `docs/CRITIC.md` at the end.
- Fixed a silent bug: a shader failed in c11 and a mesh quietly did not draw (geometry without normals). All toon shaders have a fallback now.
- Cast: the lava giant redesigned (rock plates, two eyes, glowing seams); Bram is bald (his fringe read as a mouth on the back of his head).
- Engine: new mouths 'flat' (neutral) and 'down' (sad). Critics read Kirito's calm 'line' mouth as smug; 'line' itself is unchanged (approved look), and chunks switch to 'flat' where needed. **Your call:** make 'flat' the calm default for the whole film?
- Your decision (03:35): the hoodie, jeans, shoes and gloves keep their colour under a flood; only skin (head, neck, bare hands) takes the material. Default in `lib/kmat.js` (uCloth 0), all chunks.
- Sound: bx-sound built `sound/map.yml` (all 400 sfx names), 25 music cues composed in code, `tools/mix_chunk.py` / `mix_film.py` at −14 LUFS. Freesound is refused from the cloud (proxy: upstream denied), so dogs, crows, pigeons, duck, sneeze, TV cartoons and humming are synthesised and sound rough; replace them from the Mac.
- Core: real-hand fixes (thumb tucks in a fist, palm-up field, world hand targets, kirVisible, SMEAR_MIN), all documented in proto/web3d/README.md.
- Core: hoodie hem and pocket no longer stick out as a plate in low angles; keyed() crash fixed; render_par.sh now fails loudly when a job dies.
- Helpers merged to main: sets (forge, town, river; home, garage, square, school, lake), cast (Lilia, Bram, Vey, lava giant, townsfolk, verbs, lip-sync), fx (channel devices, touch_count), Kirito's real hands, no band, calm stance, material flood (lib/kmat.js).

## Weak spots
(filled in at the end of the night)
