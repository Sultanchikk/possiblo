# Directing a Possiblo scene

Read film/CURRENT.md from the repository root for story and continuity. Camera-417 sets the craft benchmark. Keep each film's approved identity and costume. The white outfit here belongs to this study.

![Camera-417 frames 46, 277, 335 and 352 in reading order](golden/camera417.jpg)

## First run

Use Node 24, FFmpeg, Python 3 and Chromium. From the repository root run

```sh
(cd engine3 && npm ci && npx playwright install chromium)
cd proto/web3d
bash tests/studio417.sh
```

Open the printed proof directory and inspect every image. Use RUSH417.md for the silent master and optional external audio. Read ANIME-MOTION.md before changing timing. Keep rush417 reproducible. Author a separate scenes/<shot>.js for production.

## Direct the eye

Write one row per cut before coding. Record time in/out, what the viewer learns, gaze target, screen direction, planted foot, key pose, lens motivation and the next cut's matching shape. Try two different staging ideas for the hardest beat in rough poses. Pick the one that reads muted at phone size.

Study the four frames in order. At 46 the diagonal joins two clean silhouettes. At 277 the overhead view reveals the path through the room. At 335 the moving arm blurs while the opposing head stays legible. At 352 the spark punctuates the change of direction. Reuse these principles with fresh blocking. For quiet scenes let an eye shift precede a head turn, hold the reaction, then cut when the audience has understood it.

Block weight transfer, anticipation, acceleration, contact, recoil and settle with effects off. Pin the planted foot in world space. Give cloth and loose accessories delayed motion that settles after the torso. Check src/animation/AnimeMotionConfig.js and scene overrides together. rush417 sets stepRate to 1. Keep pose sampling and camera time distinct. Use scenes/combatCamera.js and src/camera/AnimeCameraRig.ts for motivated impulses. Inspect the frame before, during and after each hold. Preserve horizon and screen direction through release. Recheck poses, contacts, cuts, sound and FX together after retiming.

## Every cast member gets a hero-quality build

For each new role, including background roles, create characters/<id>.js and a matching study scene. Start a fresh design sheet with role, center of gravity, proportions, silhouette at thumbnail size, expression range, garment construction, material response, signature gesture and walk rhythm. Preserve continuity for returning characters. A palette swap, generic mannequin or faceless stand-in fails final review.

Reuse joint math. Design original head contours, features, fitted clothing volumes, cuffs, hands, footwear and asymmetric details. Make seams follow the body through bends. Follow characters/protagonist417.js for the {who,o,poseVisual(J,t)} contract. Return J, keep wrist and ankle anchors, and inspect downstream mesh keys before replacing parts. Use separate mutable meshes per actor. Check the face on the curved head in profile. For masks, communicate through tilt, shoulders and eye line.

Build scenes/cast_<id>.js using expressions417.js and gait417.js as studies. Render Kirito and the candidate on the same ground plane at equal camera distance under identical light. Preserve intentional height differences. Use seconds 0/1/2/3 for front, three-quarter, profile and back, 4/5/6 for neutral, intent and recoil close-ups, 7–9 for walk, stop and turn. Run bash tests/studio417.sh cast_<id> with the actual scene name. Inspect the entire sequence and repeat in production lighting.

## Release review

Compare silhouettes in grayscale. Check ink width, eye alignment, sleeve clipping, joint gaps, hand contact, foot drift, shadow roots and independent acting. Watch normal speed muted, then with sound. Scrub cut boundaries and fastest motion. Fix failed shots and rerender the same time range. Record scene, frame, defect, correction and evidence path for each issue. Report missing checks explicitly. Passing code tests alone cannot establish visual parity.
