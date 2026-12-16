# Working in parallel: several cloud sessions, one film

The GitHub repo is the **only shared state**: anything not pushed is lost. Every session starts from `main` and works on its own branch. The user works from a phone: show videos and frames as links from `bash tools/share.sh <file>`, and report in short Russian.

## Roles
- **Build session** (branch `bx-<what>`, e.g. `bx-sets`, `bx-cast`, `bx-moves`): builds one group of NEW items for the current film (see `film/CURRENT.md` and `shot_table.py lint`).
- **Chunk session** (branch `cNN`): renders one chunk from `film/<slug>/shots/cNN.yml` once its items exist.
- **Lead session** (`main`): merges finished branches, resolves conflicts, keeps one style, assembles chunks and the film. The user starts it with «ты lead».

## Models and effort (user, 2026-12-16)
Every session and helper runs on **Opus**; no Sonnet, Haiku or other models, for any part of a film.
- **The hook** (the cold open, chunk 1 up to the title): Opus at effort **high**.
- **Fights** (user, 2026-12-16): the fight blocks of any chunk (strikes, throws, catches, slams; `docs/MOTION_RULES.md` §4b) are animated at effort **high**.
- **Everything else** (all other chunks, builds, critics, sound): Opus at effort **medium**.
- At most **2 helper sessions or agents at a time** besides the lead (same cap as in `CLAUDE.md`). Pass `model` and `effort` explicitly when starting each one (Agent tool or `create_session`).

## Who may write where
| Path | Owner |
|---|---|
| `engine3/scenes/lib/<new asset>.js` | the build session that creates it |
| `engine3/scenes/cNN_*.js`, `engine3/post/cNN_*.py` | chunk NN |
| `proto/web3d/scenes/cNN.js` (one scene file per chunk), new scene files of a build session | that session |
| `proto/web3d/core/engine.js`, `proto/web3d/render3d.mjs`, `engine3/core/`, existing shared `lib/` files, `docs/`, `CLAUDE.md`, `film/CURRENT.md` | lead only; others write requests to `docs/requests/<branch>.md` |
| `engine3/library.yml` | everyone adds their own new items; lead resolves conflicts |

Never change Kirito's look. Match sizes and scale to `film/<slug>/shots/BIBLE.md`.

## Always to the reference level, without being asked (user, 2026-12-11)
"Пусть они автоматически доводят всё до эталона, чтобы я им не говорил, не напоминал."
- "Done" means **at the reference level** (`CLAUDE.md` quality bar: `proto/boxing/`, `look_test/59`; sets: `docs/MOTION_RULES.md` §7; motion: §2c), not "a first pass".
- After every build, run your own critic (`docs/CRITIC.md`) on full-size stills, list the weak spots, **fix them yourself**, and repeat until the critic finds nothing you could still fix. Do not ask the user for permission to polish and do not wait for a reminder; report only what truly needs the user's decision.
- Each weak spot you leave must be named in your report with the reason it is left (e.g. needs a core change: then file it in `docs/requests/<branch>.md`).
- **Never stop after a report** (user, 2026-12-11: «отчёт дали, дальше пошли»). A report is not the end of a turn's work: after reporting, go straight to the next item on your list (next weak spot, next chunk, next request). Stop only when the list is empty and the critic finds nothing fixable, and then ask the lead for the next task.
- The lead checks every delivery against the reference before merging and sends it back with the weak spots if it falls short.

## Getting better every chunk
Read and extend `proto/web3d/LESSONS.md`: every user note becomes a lesson; general fixes go to the lead as requests (`docs/requests/<branch>.md`); the lead merges them into `proto/web3d/core/engine.js` and runs `bash proto/web3d/check_core.sh` before committing (a changed look of old scenes is shown to the user first).

## Delivering
- Show test frames and tests as links (`tools/share.sh`); renders and `engine3/out/` never go into git.
- Commit and push after every finished item, message `<branch>: <what>`.
