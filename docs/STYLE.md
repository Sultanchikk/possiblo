# Look and editing rules (2.5D)

The style is **2.5D, like the reference channel**: every character, prop and background is flat vector art drawn in Canvas 2D, placed as cards in a real 3D scene. 3D gives only depth: parallax from a real camera move, floors and walls in perspective, depth of field, distance haze, glows, light beams and dust. Details: `docs/HANDOFF.md` §1. Motion rules measured from the reference: `docs/ANIMATION_STYLE.md`.

**Quality bar:** the approved tests `look_test/31` (blue-hour street), `33` (crisp rim light) and `34` (push-ups and bike); scenes `engine3/scenes/study_bluehour.js`, `style_acting.js`, `style_bike.js`. Draw every detail as realistically as you can from real-world references found on the internet, not copied from the reference channel. Reference photos never go into the repo.

## Maximum detail, everywhere (user, 2026-12-09: "максимально детально, близко к реализму, абсолютно все, без упрощений")
- **No plain primitives on screen.** A box, cylinder or flat-shaded plane is only a base. Every visible surface is **painted** (Canvas 2D art on cards, or a painted canvas texture on the 3D plane) with its real construction: seams, bolts, welds, stitching, edges, wear, scuffs, dirt, dust, stains, chipped paint, tape, labels, fingerprints. The look of `film/<slug>` test frames like plain grey steps, white plastic rails, a cube bucket or untextured trusses is **rejected**.
- **Study real photos first** for every set, prop and costume (search the internet, write 3–5 details you will draw), then draw at that level. Examples of the bar: the glove in `engine3/scenes/hero_one_inch.js` (props, hero moments) and the ring corner in `engine3/scenes/study_corner_sample.js` + `engine3/scenes/lib/corner_sample.js` (sets: one painted composition in true perspective, everything standing on the floor with contact shadows, wear on every surface, light like the reference: warm halo, lamp glints, softened far crowd, additive haze).
- **Materials read as materials:** steel has brushed highlights, rust at joints and scratches; canvas has weave, sweat stains and rosin; rope has twist and fuzz; leather creases; old wood has grain, dents and a darker worn path.
- **Light like a film set:** one motivated key per set, hard rim on characters, bounce, falloff into darkness, haze only far away, glints on metal. No flat even light.
- **Characters:** every costume and face at the same finish as `kirito2d_hoodie.js` or better (folds, seams, cuffs, accessories). Kirito's own design stays as approved; his finish can only go up.
- Before showing anything, compare the frame side by side with the reference sheets and the hero test; if anything on screen looks simpler, fix it first.

## Kirito (the hero; the user's own design: ask before changing anything)
Approved 2026-12-08, drawn by `engine3/scenes/lib/kirito2d_hoodie.js` (body) and `kirito2d.js` (head and faces):
- black stickman with a round head and the white lightning bolt; **plain purple hoodie** (no muscles), clean flat style with minimal fold lines; dark joggers; white sneakers;
- **body (user, 2026-12-16):** the default is **slim**, not bulky. Like any other character, his body may change with the situation and the story (e.g. slim → lean athletic after years of training, tired, injured, older); never a bulky bodybuilder unless the story asks for it. The film's `BIBLE.md` says which body from which shot; the neck is thin, short, barely visible, centred in the hood opening;
- face: white brows fused to the eyes; eyes = style D (round eyes cut by the brow); mouth = style B (wide line); rage = a clean zigzag mouth plus the anime vein (no teeth; see the anger rule below);
- **clothes follow the place (user, 2026-12-16):** the outfit fits where he is in the story: prison = prison uniform, work = work clothes, home = the purple hoodie, and so on. Face, head and lightning bolt never change; the body follows the rule above. Each film lists its costumes per location in `film/<slug>/shots/BIBLE.md`;
- options and poses: `docs/HANDOFF.md` §3 and `docs/ANIMATION_STYLE.md` §7.
- **3D main model (user, 2026-12-17: "этот Кирито уже основная модель"):** `actor417('K')` in `proto/web3d/characters/protagonist417.js`, the Camera-417 / Rush 417 hero (`scenes/rush417.js`), moved by the 417 motion stack (`src/animation/AnimeMotion.js`, `Locomotion.js`, the user liked its anime motion best). It carries the approved face (`face417`: eyes, sausage brows and mouth, live pupils, blinks on the face itself) and the white lightning bolt on his right temple. Every new film builds Kirito on it: each costume (hoodie, robe, uniform…) is a new outfit on this body and rig, never a new head or face. The other Kirito builds are not the main model: `kiritoSlim417.js` / `kiritoInk.js` (branch `codex/kirito-417-model-only`) is shelved (user 2026-12-17: "эту новую модель пока отложи"); `kirito_jumpsuit417.js` and the other Tartarus outfits stay for that film.
The user rejected: "too simple", muscles, a bulky body, a thick neck, the earlier rage face.

## Other characters
- **Girls and women (user, 2026-12-17: "максимально женственными, причёски хорошие, волосы живые"):** every female role is built as feminine as possible (narrower shoulders, a waist, softer hips, slim limbs, graceful hands, a pretty face with lashes and a soft lip), with a real, beautiful hairstyle that reads against dark skin (own hair value + anime sheen), and ALIVE hair: ponytails, bangs and locks are spring chains with lag and overshoot from the pose history. Example: `proto/web3d/characters/yuna.js`.
- **Every 3D outfit is alive (user, 2026-12-17):** garments follow the motion with lag, flare and folds (`src/animation/Garment417.js`, `src/animation/Robe417.js`).

Same stick-figure rig with other clothes and faces (`people.js`, passers-by in `study_bluehour.js`). A film's characters are listed in `film/<slug>/shots/BIBLE.md`. They must read at a glance by silhouette and one colour accent.

## Shot standard (measured on the reference)
- **Pace:** about 180 spoken words per film minute; median shot 2.0–2.2 s, mean 2.8 s; about 7 % of shots over 6 s. `shot_table.py timing` and `merge` enforce this.
- **Plan each shot first:** size, camera height and angle, what moves, what is in focus, what is heard. The shot tables hold this.
- **The camera always drifts;** animate on ones. Every frame moves.
- **Big moment = 3 beats:** anticipation (6–10 frames of stillness, sound drops), impact (white flash, ring), aftermath (slow motion, then snap back).
- **Something small always moves:** dust, steam, a blink, breathing.
- **Light:** state it per set. Characters get a crisp rim light from the main source (`docs/ANIMATION_STYLE.md` §7).
- **Crisp, not milky (user, 2026-12-09):** keep true blacks (`lift: '#000000'`), no haze wash over the subject, bloom only on the hottest points (`bloomWide` ≤ 0.1), light beams faint, grain ≤ 0.02, depth of field only on the background. The `LOOKS` presets in `core/engine.js` lift the blacks: override them like `scenes/hero_one_inch.js` does.
- **Anger = a clean zigzag mouth, on every character (user, 2026-12-09).** Rage faces show only a white zigzag line for the mouth: no teeth, no clenched-teeth block, no snarl. `cast2d.js parseFace` turns `rage` eyes and the mouths `teeth` / `snarl` into `zigzag`; `kirito2d.js` draws `zigzag`, `teeth` and `snarl` as the same clean zigzag. In shot tables write `rage, frown, zigzag`. (Screaming crowds may still open their mouths.)
- **Cards never show their edge (user, 2026-12-09).** Characters and props are flat cards standing upright; seen from high above they turn into paper strips. The reference never shows that:
  - keep the camera's look-down angle at **45° or less** on any shot with standing cards (an "overhead" shot is a steep high angle, not straight down);
  - a true top-down shot (e.g. `arena_wide` from the rafters) uses a **separate top-view drawing** of each character lying on the floor plane (head disc, shoulders, arms, gloves, a cast shadow), never the standing card;
  - check every high-angle test frame for this before showing it.
  - how the reference does it: **every character is drawn for the camera's angle** (a climber fallen on a slope or a boy in bed seen from above is a top-view drawing; people walking up a slope stand on a slope drawn tilted toward us), and **the camera hardly rotates around people**: push-ins, drifts, sideways moves, with depth from layers moving at different speeds. Do not orbit the camera around standing cards.
- **Explanations happen inside the shot:** chalk lines, rings, pop text, diegetic counters and signs. Never separate infographic screens.

## Hero moments (the anime / feature-film trick from the reference)
Both references (`ref/`, `ref2/`, same author) keep the characters simple, but **the key moment of a scene is drawn at a much higher level**: an eye reflecting fire, scarred hands on the ground, a pistol, a boot crushing a shell. Use it for the 1–3 biggest beats of every chunk (the shot table marks them with `fx: freeze` or a sound-beat extreme close-up).
- **Detail goes to the object, not to the hero.** Kirito stays the approved simple design; what he touches or faces gets the real-world construction: seams, stitching, creases, scuffs, dust, sweat, tape, materials. Study it from real photos first.
- **Light it like a film:** one hard key (here a top light), a crisp warm rim on the lit edge, a cool bounce on the shadow side, specular glints, bloom only on the brightest points.
- **Time:** anticipation as a near-freeze (0.5 % speed drift, sweat hanging, dust floating), then a snap back to full speed (flash 1 frame, one ring, speed lines, 0.3 s of camera shake).
- **Camera:** extreme close-up from a low, unusual position (under the rope, below the chin); then an insert on the one detail that matters with a slow push-in; then back out for the payoff.
- **Explain inside the shot:** a chalk ruler or arrow drawn on, one short label.
- **Sound:** the world cuts to silence; one heartbeat; the voice; at the snap a whoosh and the world roars back.
- **Example:** `engine3/scenes/hero_one_inch.js` + `post/hero_one_inch_mix.py` (`look_test/36_hero_moment_one_inch.mp4`): the glove is built like a real glove (knuckle pad, thumb along the top, palm seam, hook-and-loop cuff, wrist tape with 21 tally marks).
