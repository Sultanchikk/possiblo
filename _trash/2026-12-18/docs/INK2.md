# ink2: the 2D anime look for every Tartarus chunk (user, 2026-12-16)

The user's goal: "the viewer must not guess there is a 3D model under the drawing". Approved on the hook (`proto/web3d/scenes/tartarus_c01.js`, v3) and used on c04.
Every chunk scene (`proto/web3d/scenes/tartarus_cNN.js`) turns on all of it. The modules are opt-in, so older films keep their approved look.

## Turn it on (copy into your scene)
1. **Before any material is built** (first lines of the scene block): `anime.ink2 = true;` next to the `INKC` / `anime.*` settings.
   Module 1, `shaders/anime.js`: no Fresnel rim, rounded part normals (one big shadow shape per part), a darker band just inside the shadow border.
2. **Includes:** `//#include lib/tartarusFight417.js` and `//#include src/animation/ProceduralAnimeMotionPipeline.js` (after `lib/tartarusVFX417.js`).
3. **After the cast and the props are built:**
   ```js
   for (const a of ALL) tkWarp(a, a === K ? .045 : .06, a === K ? [K.o.head] : []);   // module 3: hand-drawn irregular volumes; Kirito's head stays round
   const MOTION = new ProceduralAnimeMotionPipeline();                                  // twos/threes, chain delay, springs, anticipation, alive layer, smears
   const finishFx = vfxFinish(w, h);                                                    // module 5
   tkInk2(scene);                                                                       // module 2: line weight on every ink hull built so far (call once, after the build)
   ```
4. **Per frame:**
   - pose with `MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);` instead of `tkPose(a, T)`;
   - `tkInk2Tick(T)` before `grade(...)`;
   - `finishFx(g, T)` after your 2D overlays and before `paperFx(...)` (skip it on pure white-on-black memory shots);
   - Kirito's face: `K.face = Object.assign(KF.sample(T), tkSaccade(T))` (live pupils; his face option B is in `characters/protagonist417.js`, merged from c02).
5. **Fight effects:** use `hitSpark`, `impactFrame` and `strikeArc` from `tkOverlay(w, h)` (`lib/tartarusFight417.js`). Module 4 draws them with a brush.
   If your chunk has local copies of `hitSpark` or `impactFrame`, delete them and use the shared ones.

## What each module does
| # | module | file | what it changes |
|---|---|---|---|
| 1 | light and shadow | `shaders/anime.js` (`cel417`) | no rim glints; normals bent toward each part's centre (parts under 1 m only); a hard 1 px light step; a dark accent band at the terminator |
| 2 | line weight | `shaders/anime.js` (`tkInk2`) | ink hulls thicker on the shadow side (x2.2) and thinner in light (x0.62), distance-compensated, a slight boil on twos |
| 3 | volumes | `characters/tartarus417_kit.js` (`tkWarp`) | inward radial dents per body part; thin parts and Kirito's head untouched |
| 3b | motion | `src/animation/ProceduralAnimeMotionPipeline.js` | poses on twos while moving and on threes on holds; pelvis → chest (+1 f) → head (+2 f) → arms (+3 f) with overshoot springs; automatic anticipation; breathing and micro head motion always on; a 3D smear ribbon on any extremity faster than 3.2 m/s. Feet, pelvis and world-target hands stay exact. `a.cadence = 2|3` forces a cadence; `a.motion = false` turns it off for one actor (e.g. a ragdoll). |
| 4 | brush effects | `lib/tartarusFight417.js` | hit spark (ink-blot core, curved brush rays, flecks, redrawn on twos), impact-frame speed lines, strike arc |
| 5 | frame finish | `lib/tartarusVFX417.js` (`vfxFinish`) | 3D gradients become painted flats (luma steps); 1 px print misregistration |

## Checks before showing
- Render 30 fps (the user, 2026-12-16: "норм в 30").
- Look at one still per shot plus a 1 fps strip. Check especially that no body part is missing (a NaN vertex in a bent geometry once erased Kirito's torso; `tkWarp` now guards against it, but keep bend formulas clamped: `Math.max(0, u) ** k`).
- Rules unchanged: one check pass per deliverable, at most one critic round per chunk, `docs/MOTION_RULES.md` §4b on every contact.
