# Requests from ch-d (c07, c08, c09) for the lead

## 1. Core: Kirito's face has no zigzag anger mouth (user rule) and no lip-sync
`core/engine.js buildFace()` draws Kirito's mouth with the core `mouth()` (no `zigzag`, `sad`, `grim`), and the core `EMO.angry/grit` draw `teeth`.
ch-d overrides `buildFace` in `scenes/chd/kit.js`: Kirito's face is a words track (`'rage, frown, zigzag'`, the cast's `faceWords`) drawn with `CK.mouthX`,
plus a lip-sync mouth while he speaks (`talkMouth`: shapes `_ e a o u` from `tools/lips.py`, baked by `scenes/chd/make_lips.py` into `scenes/chd/lips.js`).
Candidate for the core: words faces for Kirito + `talk(clip, t0, from, to)` windows for every character (cast faces get the same via `castFace()`).

## 2. Sets: forge and town share the origin
`sets/forge.js` (x -4..4, y 0..6) sits on the town road (`sets/town.js`, x ±3.5). A chunk that needs both (c08, c09) records the meshes each build adds and shows one set per shot
(`grab()` / `useSet()` in c08.js, c09.js; the volcano can join the forge exterior). Suggestion: give each set an origin offset or a `Group`, so they can live in one scene.

## 3. apartment_home has no bedroom
c07_s020/s021 (Kirito on his bed, the alarm clock) needed a bedroom; built a small one inside `scenes/c07.js` (`buildRoom`, 30 m away from the forge). If the set grows a bedroom, swap it in.

## 4. Small things
- `render3d.mjs`/`render_par.sh` in the cloud: about 1 s per frame here (4 jobs), a 50 s chunk renders in ~8 min.
- `tools/share.sh` fails from this session (403 on releases), so videos stay local; the lead renders from the branch.
- `CK.makeHand` meshes are not scaled by `poseHand(k)`: a stand-alone hand with k != 1 must scale its meshes itself (`m.scale.setScalar(k)`), or the fingers float apart.
- `chdVisK` (kit) re-applies glove/nail visibility after making every part visible (setting all of `KC.o` visible showed the white glove cuff on a bare hand).

## kmarks over cloth (after SPREAD.uCloth = 0)
Since the hoodie now keeps its colour under a flood, the permanent marks from `lib/kmarks.js` that sit on clothed parts read as stickers on the sleeve and side: the bark patch on the left elbow and the steel patch on the ribs (c07 s012 profile two-shot, ~31 s). Either keep marks only on skin (head, neck, bare hands/forearms) or show them only when that part is bare. ch-d leaves `kmarks` unchanged until you decide.
