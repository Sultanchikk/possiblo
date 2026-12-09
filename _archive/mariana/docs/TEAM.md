# Working in parallel: several cloud sessions, one film

The GitHub repo is the **source of truth**. Every session starts from `main` and works on its own branch. The user works from a phone, so everything the user needs to see must be in the repo as jpg/mp4, with a short Russian status.

## Roles
- **Chunk session** (`c2` … `c8`): makes one chunk of the film from `tasks/cN.md`.
- **Lead session**: merges finished branches into `main`, resolves conflicts, and keeps the shared libraries and the style consistent. It also assembles the final film. The user starts it with: «ты lead: проверь ветки и влей готовое».

## Who may write where (prevents merge conflicts)
| Path | Owner |
|---|---|
| `engine3/scenes/cN_sNN.js` | chunk N only |
| `engine3/scenes/lib/cN/` | chunk N only: sets and props used only in that chunk |
| `engine3/scenes/lib/<asset>.js` (shared asset, see "Asset owners") | the owning chunk; others only import it |
| `engine3/post/cN_*.py` | chunk N only |
| `deliver/cN/` | chunk N only |
| `engine3/core/`, shared `lib/` files, `docs/`, `CLAUDE.md` | lead only. Chunk sessions write requests to `docs/requests/cN.md` |

If you need a change in a shared file, copy it into `lib/cN/` and use the copy. Write in `docs/requests/cN.md` why, so the lead can merge it back.

## Asset owners (shared characters and sets)
| Asset | Owner | Used by |
|---|---|---|
| Kirito, age 10 (`lib/kirito_kid.js`): smaller `D`, level brows, kid proportions | c2 | c2, c3, c4 (early years) |
| Parents, CEO, house interiors (`lib/c2/`) | c2 | c2 (CEO also c7, c8: export it as `lib/ceo.js`) |
| Tribe: Nalu, Toa, Kai, Pipi, old woman (`lib/tribe.js`); cave and lamp set (`lib/cave.js`) | c3 | c3, c4, c5, c7 |
| Helix drone with claws (`lib/drone.js`) | c3 | c3, c5 |
| Deep trench levels, rock shelves, mantis shrimp, boulder (`lib/c4/`); megalodon "Biscuit" and giant squid (`lib/creatures.js`) | c4 | c4, c7 |
| Kirito, adult: the existing `lib/kirito.js` | lead | c4 (late years), c5–c8 |
| Helix fleet: flagship, cages, speedboats, exosuit, guards with rifles (`lib/fleet.js`) | c6 | c6, c7, c8 |

**Asset signatures and the swap procedure are in `docs/ASSETS.md`: follow them exactly.**

If your chunk needs an asset whose owner has not merged it yet:
1. build your shot list first;
2. then make the shots that do not need the asset;
3. for the rest, use a stub with the same signature, `lib/stubs/<asset>.js`, imported with a `// PLACEHOLDER` comment (see `docs/ASSETS.md`), and list it in `deliver/cN/STATUS.md`.
4. Lead: when you merge an asset, set its row in `docs/ASSETS.md` to **ready in main** in the same commit.

## What a chunk delivers (`deliver/cN/`)
- `shotlist.md`: every shot to the shot standard. **The user approves this before you build.**
- `STATUS.md`: short and in Russian. What is done, what is waiting, the weak spots, and what needs the user's decision. Update it after every work block.
- `sheet_XX.jpg`: contact sheets of test frames and of finished shots. The user looks at these on the phone.
- `shots/cN_sNN.mp4`: each finished shot at 1080p, libx264, crf 18, without sound, a few MB each.
- `cN_preview.mp4`: the whole chunk with sound at 720p and crf 26, under 50 MB.
- **Never commit** `engine3/out/` (raw frames). It is in `.gitignore`.

## Commits
- Commit and push after every finished shot, so work is never lost and the user can follow it.
- Message format: `cN: sNN <what>`. For example: `c3: s07 anchor pulls him down`.
