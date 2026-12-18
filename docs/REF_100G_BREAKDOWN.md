# Reference breakdown: three clips from the reference channel's "100x Gravity" film (2026-12-18)

Source: three phone screen recordings of the YouTube app sent by the user (15 s, 44 s, 107 s; the film is 18:54).
Picture inside the recording is about 1280×720 with grey pillarbox bars; the first 0.5 s of each clip shows the YouTube UI.
Real frame rate 30 fps (the container says 90000 or 120, which are timebases; every 4th decoded frame is new).
Method: scene-cut detection, 2 fps contact sheets of every second, full-size frames of key shots, native-rate strips of a punch and a flight, frame-difference curves.
Working files (scratchpad, not kept): sheets per clip, `punch.jpg` (v3 94.3–95.3 s, 30 frames), `fly.jpg`.

This is technique to learn, not a look to copy: the white hero is the reference channel's character. Our hero is Kirito (`docs/STYLE.md`).

## 1. Pace and editing
| Clip | Length | Cuts | Mean shot |
|---|---|---|---|
| v1 (fall onto roof, rescue, dive through office) | 15.4 s | ~12 | ~1.3 s |
| v2 (fall, crater, superhero, statue, crowd, "HERO/VILLAIN") | 44.5 s | ~35 | ~1.3 s |
| v3 (old man, lab, Vesper, operation, gravity burst, fight) | 107.7 s | ~50 | ~2.1 s |
- Action runs at about 1 s per shot, dialogue at 2–4 s. The longest holds (5–6 s) are reaction close-ups and an insert of a hand.
- Shot pattern for every beat: wide establishing → medium → extreme close-up insert (hand, foot, gauge, sign) → reaction face → back to wide.
- Inserts carry the premise: feet crack the tiles (100 G), the gauge needle swings to 100, a fist dents a steel pole, a hand grips a wrist.
- Diegetic text instead of captions: a news chyron "HERO / VILLAIN" on a phone, a sign "VESPER. RENEWAL. TOMORROW." lit word by word on the narration, a chalk label "6 M" with a measuring line, "100 G" and "40 T" printed on the shirt.
- Fake news camera: "LIVE" + channel logo + corner brackets over a wide aerial shot.

## 2. Camera
- **Never still.** In "static" shots the frame-difference stays at a steady 1–2 (out of 255) every frame: a slow push-in or drift. Holds are alive because the camera moves, not the characters.
- **Strong angles in every scene:** top-down on the operating table; worm's-eye on the superhero (he towers); Dutch tilt on Vesper; over-the-shoulder; first-person POV (the old man's hand reaching for the door, v3 8 s); low ground camera for the rolling orange (v3 48–49 s).
- **Big moves for big beats:** a camera falling with the hero along a skyscraper (v1 9–10 s); a crane down a city street (v2 37.5–38.5 s); a camera tracking behind the walking hero through debris (v2 36.5 s); a camera that flies through the window into the office (v1 11 s).
- **Close-ups use depth of field:** large soft bokeh discs behind the face, the background blurred to shapes.
- Long lens for faces (little distortion), wide lens for rooms and action (strong perspective, converging tiles).

## 3. Motion (frame by frame)
- **Animated on ones at 30 fps.** No duplicate-frame pattern anywhere.
- Movement is eased: after each key the difference curve decays smoothly (ease-out), e.g. the walk-in of the guards (v3 15–17 s).
- **The punch (v3 94.3–95.3 s, 30 frames):**
  1. frames 0–8: hold on Vesper's face, slow push-in;
  2. frames 9–11: cut and turn; the fist is already out (no visible wind-up, the strike takes 2 frames);
  3. frames 12–21: slow motion, the fist sinks into the belly over 10 frames;
  4. frames 22–23: **two impact frames**: black silhouettes on white with a white star burst, then the inverse (light silhouettes on dark);
  5. frames 24–29: white shockwave rings around the point of contact, the body folds around the fist, the hair flies.
- **Flight / weightlessness (v3 74–77 s):** speed lines streak across the whole frame; bodies drift with arms spread, coats flutter; the camera moves with them.
- **Weight:** under 100 G every step cracks the floor (radial cracks under the foot), people sag, a hand leaves a dent in steel.
- **Reactions** are face swaps: eyes from dots to big circles, worry lines on the forehead, a sweat drop, a squint (see `docs/ANIMATION_STYLE.md` §3).

## 4. The white hero (how he is drawn)
- **Head:** a perfect sphere, white, with a curl of hair ("@") on top. It is huge: about 1/3.5 of his height, and it fills the frame in close-ups.
- **Outline:** the thickest line in the frame (about 6–8 px at 720p on the head, more in close-ups). Set lines are thin and dark navy, other characters medium. The hero always pops.
- **Shading:** two tones, white-lavender light and a blue-violet crescent shadow on the side away from the key; the edge between them is soft but clean. A **rim light takes the colour of the scene** (orange from the fire in v2 21.6 s, cold blue in the lab).
- **Face:** a flat decal on the sphere. It slides across the sphere when the head turns (3/4 views); the back view has no face. Eyes: black ovals with one white highlight. Brows: thick short strokes. Mouth: a thin line or a small dark shape.
- **Body:** not a stick. White mannequin body with real proportions and drawn muscle lines (pecs, abs, forearms), five-finger hands, thin neck. The body grows across the film (slim → muscular).
- **Clothes by place:** prison T-shirt with "100 G" printed (later "40 T" above it), grey trousers, white socks; shirtless with an armband in the city part; the shirt is torn after the fight.
- **Contrast with the cast:** everyone else is a realistic, detailed person with an anime-style face (Vesper, doctors, guards, the old man). The simple hero among detailed people is the look of the channel.

## 5. Sets and light
- Real 3D architecture with clutter: tiles, cabinets, stools, carts, bins, drips, cables, monitors, posters, a clock; ink outlines on every edge, toon shading in 2–3 tones.
- **Light design per scene:**
  - one strong key through a window or a lamp, with **window-shaped shadows on the floor** (stripes, frames);
  - warm against cold: an orange-lit window or room in the background of a blue-teal room;
  - haze and light shafts, floating dust motes, sparks;
  - vignette and a soft blur at the frame edges.
- Palette: night blues, teal and violet, desaturated, with orange and gold accents for light and for the important objects (the orange on the floor, the gauge, the halo).
- The city: dense skyscrapers with lit windows, flags, crowds as silhouettes in the windows, trees, cars, a fountain; craters with glowing orange edges.

## 6. Effects
- Toon smoke: puffy balls in 2–3 tones with orange inside (explosion), with a soft edge.
- Glass shatter: shards with light edges, the outline of the broken window traced in neon lines (v1 11 s).
- Gravity burst: a sphere of energy, speed lines, everyone thrown at once; a portal ring with a lavender glow edge.
- Energy ball: a white core with a star flare and a light trail.

## 7. What this means for our engine (`engines/descent/studio/`)
Checked against our rules; these are the gaps or the things to keep:
1. Outline weight hierarchy: hero > other characters > set.
2. Rim light coloured by the scene on every character.
3. Constant camera drift in every hold (already in our rules; measure it: a 1–2 difference every frame).
4. The strike recipe: hold → 2-frame strike → slow-motion sink → 2 inverted impact frames → shockwave rings.
5. Window-shaped shadows (gobos) and a warm background room in a cold set.
6. Depth of field with big bokeh on every close-up.
7. Inserts that prove the premise (cracks under the foot, a gauge, a dent), at least one per beat.
8. Diegetic text (signs lit word by word, chalk labels, chyrons) instead of captions.

## 8. Shot grammar, shot by shot (pass 2, 2026-12-18)
Shot lists with one frame per shot: v1 13 shots, v2 36, v3 51 (cuts merged when closer than 0.2 s).

**Shot sizes in v3 (51 shots, 107 s):** wide 14 (27 %), medium 13 (25 %), close-up and extreme close-up 15 (29 %), inserts 9 (18 %).
Durations: action 0.2–1.3 s, dialogue close-ups 2–3.5 s, the longest 7–10 s are a dialogue close-up and a slow power build-up.

**The rules the reference follows in every scene:**
1. **Open every location with an establishing wide**, often empty or with small figures (v3 #1 empty floor 4.5 s, #9 lab, #19 old man's corridor). Then cut in.
2. **Wides are high, three-quarter shots:** camera at about 3 m, tilted 25–35° down, so the floor pattern and the layout of the room read at once.
3. **Return to the same master shot.** The lab wide comes back four times (#9, #13, #30, #31), so the viewer always knows where everyone is.
4. **Three depth planes in every frame:** a foreground object (a blurred head, a shoulder, a bed frame, a bin), the subject in the middle, a lit background room or window.
5. **Over-the-shoulder and foreground framing** (#23 doctor over the hero, #45 Vesper with the hero's head in the frame edge, #51 behind the hero's head).
6. **Off-centre composition:** subjects on the thirds; a face in close-up fills 50–70 % of the height; headroom is tight or cut.
7. **Every angle means something:** looking down on the trapped hero (top-down on the table), up at the powerful (low angle on Vesper and the superhero), Dutch tilt when things go wrong.
8. **Shot / reverse shot with matching eyelines** for every conversation; each side has its own angle (she slightly low, he top-down while lying).
9. **One action per shot, then the result in the next shot**, then a reaction face. Event → result → reaction, every time.
10. **Inserts prove the action:** hands, feet, objects in about 1 shot in 5 (the hand on the strap, the tray of tools, the orange on the floor, cracks under the foot).
11. **Two shots never in a row with the same size and angle.**
12. **Contact is exact and readable:** a hand on a wrist, fingers around a neck, a strap across the chest. Contacts get their own close-up.

## 9. Our frames against it (21 stills of tartarus c06, c09, c11)
- Camera mostly at eye level and straight on, subject in the centre; almost no high wides and no low hero angles.
- Few establishing wides; the viewer often does not know where the characters stand in the room.
- One or two depth planes: rarely a foreground object, no out-of-focus framing, little depth of field.
- Graphic cards (ID boards, globes, captions) replace staged action; the reference shows the action and puts the text into the world.
- Prison sets are grey and evenly lit: no single strong key, no window-shaped shadows, no warm room in the background of a cold one.
- Few inserts of hands and contacts; contacts are not given their own shot.
- What already works: the park set's colour and layers, the clock insert, the "LIVE" news screen.

## 10. Power devices, frame by frame (pass 3, 2026-12-18)
### 10a. The pipe squeeze (v2 34.4–36.4 s, 60 frames at 30 fps) = "he is unbelievably strong"
Not a strike: a grip that gets stronger in **pulses**. Measured (frame shift by phase correlation, brightness per frame):
1. f0–8: set-up, a hold on the rival's face (what is at stake).
2. f9–14: extreme close-up insert of the hand on the steel post. Hold. Strain lines on the back of the hand, thin cracks start under the fingers.
3. **f15: line negative:** the frame turns dark navy, only the outlines stay, light and thin (hand, post), a few coloured cracks.
4. **f16: paper flash:** flat cream-yellow fill with black outlines only (brightness 39 → 194 in two frames).
5. f17–20: colour back, and the metal is **already deformed one step**: a bulge ring squeezed out above and below the fingers. A **micro shake of ±4 px (out of 1280) for 4 frames**, then still.
6. f21–34: hold; the cracks glint, crumbs fall, the strain lines pulse.
7. f35: a small punch-in (cut 10–15 % closer); the dent is deeper.
8. **f47–48: the same pair again** (line negative + paper flash), f49–52 shake, the post is now crushed flat around the fingers.
9. f55: cut to a new angle, two hands twist the bent post; f59 opens on a white overexposure flash.
Recipe = **hold → (negative 1 f + paper flash 1 f) → step deformation → micro shake 4 f → hold with live detail**, 2–3 pulses, each pulse stronger, a punch-in between pulses.
The shake is tiny; the force comes from the two flash frames and from the deformation that jumps, not from shaking.

### 10b. Other devices in the three clips
- **Focus lines** (radial lines around a face, "shuchusen"): the superhero's reveal (v2 #3), the "HERO / VILLAIN" phone (v2 31.5 s).
- **Silhouette impact frame:** black silhouettes on white with a star burst, then inverted (the punch, v3 95.1 s).
- **Shockwave rings** around the contact point; the body folds around the fist.
- **Neon outline shatter:** the window breaks into shards traced in bright lines (v1 11 s).
- **Sweat drop, worry lines, eye-shape swap** on reaction close-ups (v3 #7–8).
- **Breath burst:** a cloud of white particles out of the mouth when hit (v3 #47).
- **Speed-line backdrop:** the whole frame streaks during weightlessness (v3 #37).
- **Gauge insert:** the needle swings to the premise value (v2 #18).
- **Diegetic overlays:** "LIVE" camera frame, chalk measure line "6 M", a sign lit word by word.
- **Light flare on energy:** a white core, four-point star, a soft trail (v3 #40–41).

## 11. Anime devices to borrow (public technique, our own drawing)
Sources: Wikipedia "Smear frame"; Know Your Meme "Impact frames" (the 2023 One Piece Wano frames); pmndrs postprocessing docs.
| Device | What it is | We have it? |
|---|---|---|
| Impact frame | 1–3 high-contrast or inverted frames at contact | yes (`lib/fx.js` invert, `tartarusVFX417.js`) |
| Line negative + paper flash | 10a: outlines only on dark, then outlines on cream | **no** |
| Pulsed power squeeze | 10a recipe | **no** |
| Step deformation of props (dent, bulge, crush) | the object changes shape in jumps on the flash | **no** |
| Strain lines | short hatching on hands, neck, forehead while straining | **no** |
| Focus lines (shuchusen) | radial lines around the subject for a reveal or a shock | partly (radial lines inside the impact frame only) |
| Smear frame | one stretched frame along a fast path | partly (hand smear above `SMEAR_MIN`) |
| Speed lines, speed-line backdrop | streaks along the motion; the whole background replaced by streaks | yes (speed insert) |
| Hit-stop | the frozen frames at contact | yes |
| Shockwave distortion | a ring that warps the image around the contact (pmndrs `ShockWaveEffect`; with our composer write the same as our own shader pass, do not mix composers) | rings yes, warp no |
| Chromatic aberration on impact | colour channels split for 2–3 frames | no |
| Crash zoom / punch-in | a fast zoom or a cut 10–20 % closer on the beat | partly |
| Dolly zoom | the background stretches while the subject stays (shock) | no |
| Abstract background swap | the set turns into a flat colour or lines behind a shocked face | no |
| Breath burst, sweat drop, worry lines | small particles and marks on reaction | partly (faces) |
