# Look and editing rules

The quality bar is the hook (`film/renders/hook_full.mp4`). It should look like the reference (`ref/`): a cel-shaded 3D cartoon with ink lines, a cinematic camera, and explanations drawn in chalk inside the shot.

## Shot standard
This is from the script and is binding.
- **Pace:** a new shot about every 1.5–2.5 s, with one action and one eased camera move per shot. A SILENT SCENE is broken into shots.
- **Plan each shot first:** before coding, state its size, camera height and angle, lens, what moves, what is in focus, and what is heard.
- **Camera on Kirito:** he is filmed from below, with the camera at knee height or lower. Enemies and crowds are filmed from above and look small.
- **Big moment = 3 beats:**
  1. Anticipation: 6–10 frames of stillness. Rain hangs and the sound drops to a heartbeat.
  2. Impact: 2 inverted frames, a white flash and a shockwave ring (`post/impact.py dir frame`).
  3. Aftermath: slow-mo at 10% for 0.5 s, then a snap to 150%. Remap time with `tl(f)` and lower `RAIN.speed`.
- **Close-ups are built for the close-up:** real hands, knuckles, wet skin, screws, seams, lettering. The background goes out of focus.
- **Something small always moves:** rain, drips, steam, sparks, silt, a blink.
- **Light:** state the light per scene (warm vs cool source).
- **No eye glow** (`GLOW` off on the eyes). From Chunk 2 on, Kirito's brows are level (kinder). The frowning brows are only for the hook.

## Editing (measured from the reference; details in `engine3/EDIT_STYLE.md`)
- **Shot length:** median 1.2 s, inserts 0.5–0.8 s.
- **Camera moves:**
  - slow push-in in 43% of shots (about +4% magnification per second, eased);
  - static or a tiny drift in 33%;
  - shake 9%, only on impacts;
  - pan or track 7.5%;
  - crane 4.5%;
  - pull-out 3.7%.
- **Explanations happen inside the shot:** white chalk lines drawn on over 3D (`post/chalk.py`: `Chalk.text`, `lines`, `arrow` with `prog` 0..1). Also diegetic counters and signs. There are never separate infographic screens.
- **Stress** is a tunnel vignette. **Speed** is speed lines and whip-pan blur.

## Kirito (the hero; the user's own design)
- **Look:** glossy black ball head with a white lightning bolt (upper left) and J3 angry almond eyes. Dark-violet muscular body, purple belt with a gold ring buckle, brown shorts, barefoot.
- **Build:** `kirito(scene, {D})` from `scenes/lib/kirito.js`, returns `{root, J, set(pose), curl(L, a), face(E), ground(), vein(v)}`.
  - `J` holds the bones by name: `hips spine chest neck head shL/R elL/R wrL/R hipL/R knL/R anL/R toeL/R`, plus finger bones.
  - `set(pose)` sets Euler rotations per bone; see `POSES`.
  - `curl(L, a)` curls the fingers of hand `L`.
  - `ground()` puts the feet on the ground.
- **Skin:** anatomy is drawn by the shader as line segments on the bind-space surface (muscles, veins, creases). `vein(0..1)` makes the veins swell. Pores and lines must read as muscle, not as a doll.
- **Face decal:** blends toward the camera (`uCamL`), so the profile view keeps the eyes.
- **Hero rule (user decision):** backgrounds match the reference; the hero stays ours.
- **Approach:** 3D Kirito is used in close-ups. Full-body shots may be the 2D drawing (not built yet in engine3). So far everything is 3D.

## People (`scenes/lib/human.js`)
- `person(scene, 'operator'|'commander'|'guard', {mug})` returns `{root, head, torso, arm:{sh, el}, mug, face(E)}`.
  - `E = {open, brow, look:[x,y], blink, tense}`.
  - Lip-sync: `open` comes from `LIPS` envelopes in `lips.js` (RMS of the dialogue clip at 30 fps).
- **The user found the first faces creepy.** Keep the fixes:
  - the upper lid relaxed over a big iris, with 2 catchlights;
  - no white showing all around the iris;
  - the nose is one soft curve;
  - no teeth unless the mouth is clearly open;
  - warm, light shadow colours (not purple);
  - two-tone skin;
  - a short lower face;
  - hair as swept locks, not a helmet;
  - stubble drawn as dots.
- **Check faces** in a crop at full resolution and from the real shot camera, which is often low.

## Recurring sets
- **Hook world:** `hookworld.js` `world(E, {hole})` builds the night storm, the Helix platform (`rig.js`), the Gerstner ocean, rain and lamps. `air()` and `water()` switch between above and below the surface.
- **Crater:** `crater.js` needs `world(E, {hole: [x, z, r]})`. Use `FLAMES_BACK` when the hero stands in front.
- **Control room:** `control.js` `controlRoom(E)` returns the sonar, window and depth screens as canvas textures, plus the operator and commander.
- **Deep:** `deep.js` (trench walls, submersible).
