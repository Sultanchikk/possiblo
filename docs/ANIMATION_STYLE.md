# Animation style: how the reference moves (measured from ref2, 2026-12-09)

Source: `~/Desktop/Possiblo 2.0/ref2/video.mp4` (the reference channel, 801 s, 30 fps). Studied frame by frame:
- 24.0–27.2 s: crossing, block and grab;
- 35.2–37.0 s: talking close-up;
- 110.2–113.1 s: time-lapse in a living room;
- 308.5–312 s: establishing shot plus a two-person scene.

Strip tool: `strip.py video t0 t1 step out.jpg [crop]`. It lives in the session scratchpad; copy it to `tools/` when it is needed again.

## 1. Timing
- **Animated on ones, never on twos.** Across 265 shots there is no duplicate-frame pattern. Every frame moves, because the camera always drifts.
- **Body = tween, face = swap.**
  - Limbs and body interpolate smoothly between key poses with ease-in/out. For example, the arm reach takes about 0.5 s.
  - Eyes, brows and mouths change instantly, from one frame to the next, with no in-between.
- **The face leads the action.** Before the body moves, the expression changes: brows drop to "determined" about 0.1–0.2 s before the arm goes.
- **Holds are alive.** A held pose keeps:
  - the camera drift;
  - blinks;
  - eye shifts;
  - a slow, small loop on someone in the background (rummaging, breathing).

## 2. Body
- **Weight shifts during actions.** When reaching, the feet step and cross. The torso leans into the reach.
- **Hand shape changes at the contact point:** an open palm becomes a fist when grabbing.
- **Walk:** brisk and bouncy, with a clear vertical bob and big arm swings. The camera pans with the walker.
- **Recoil on surprise:** a small backward jolt of the body, together with a face swap to wide eyes and an "o" mouth.

## 3. Face (the main acting tool)
- **Eye library, swapped per phrase:**
  - dot eyes (neutral);
  - big circle eyes with small pupils (shock);
  - half-lidded flat (bored or sceptical);
  - closed arcs (happy);
  - one eye shut (wince);
  - squint (determined).
- **Brows:** one or two strokes. They change on the beat of the line.
- **Lip-sync:** about 6 mouth shapes:
  - closed line;
  - small oval;
  - "o";
  - open "ah" with tongue;
  - wide open;
  - wavy (worried).

  The mouth changes every 2–3 frames while speaking. It is a hard swap, driven by the audio.
- **Emotion changes 2–4 times per line.** The face is very expressive while the head barely moves.

## 4. Effects that carry meaning
- **Thin expanding ring (ripple)** at the moment of contact or change. It is an outline circle with fading alpha and grows over about 0.4 s.
- **Colour as story:**
  - the world is graded cool blue, while the focus character keeps warm colour and gets a warm outline glow;
  - a touched character "regains" colour.
- **Time-lapse:**
  - the poses hold, then crossfade over about 6 frames, so a ghost of the old pose overlaps the new one;
  - clock hands spin;
  - the room's light grade cycles from day to night;
  - symbols pop in (zzz, sparkles).
- **Titles:**
  - a big word, letter-spaced (APRIL);
  - a subtitle typed letter by letter;
  - both fade out together.
- **Set dressing animates in.** Bunting drops in with a bounce, and the background pushes forward as the shot opens.

## 5. What our rig needs (gap list)
| Need | Our state | To build |
|---|---|---|
| Pose-to-pose tweening with easing and overshoot | poses switch by name; `gest` 0..1 | `pose(t)` timeline: key poses + ease + per-limb delay (overlap) |
| Instant face swaps keyed in time | `face`, `eyeStyle`, `faceOver` exist | face track: `[t, eyes, brows, mouth]` |
| Audio lip-sync | none on the 2D rig | mouth from voice RMS and spectral shape, swap every 2–3 frames |
| Bouncy walk with bob | `GAITS` walk cycle (`bouncy` exists) | check the bob and arm swing against the reference |
| Weight shift and stepping in a reach | no | foot-step keys inside actions |
| Ring ripple, sparkles, zzz, glow outline | glow exists | small FX library on overlay cards |
| Time-lapse ghosting, light-grade cycles | no | crossfade of the held pose plus grade keys |
| Typewriter titles, drop-in props | no | title and prop "animate-in" helpers |

## 6. Built (2026-12-09), first test: `look_test/32_animaciya_test.mp4`
- `lib/anim2d.js`:
  - `num` (eased tracks), `step` (instant swaps), `poseAt` (key poses → `pose`/`pose2`/`mix`);
  - `blinkAt`, `lipsAt`/`loadLips`, `decelDist`.
- Rig (`kirito2d_hoodie.js`):
  - `pose2` + `mix` blend legs, arms and lean between two poses;
  - `lean`, `dy` (anticipation dip);
  - `handOver`;
  - `out` returns the hand centres in canvas px;
  - new poses `present`, `reach`, `fist`, `hips`, `think`;
  - new hand `fist`.
- Head (`kirito2d.js`): `blink`, `eyes: 'happy'`, speech mouths `ah`, `eh`, `oo` (plus `o`; `mm` = approved wide line).
- `tools/lips.py clip.mp3 out.json` writes one mouth shape per frame:
  - the mouth opens at syllable peaks;
  - a shape never holds longer than 4 frames.
- `lib/fx2d.js`: `ring` (ripple) and `sparkles` on overlay cards. Anchor them with `person.toWorld(out[side])`.
- `lib/set_bluehour.js`: the blue-hour street as a reusable set, `street(E, {extras, skipWalkers})`.
- Test scene: `scenes/style_acting.js`. Mix: `post/style_acting_mix.py`.

## 7. Back light, push-ups, bike (2026-12-09): `look_test/33_animaciya_kontrovoy.mp4`, `look_test/34_otzhimaniya_velik.mp4`
- **Back light (контровой):**
  - set it with `person({rim: [{dir, col, a, w}]})` in `set_bluehour.js`;
  - it draws a crisp band right under the ink outline on the edges that face the light, plus a faint inner falloff;
  - the default is warm from behind-left and cool from behind-right (`RIM` in the test scenes).
- **Rig poses:**
  - `plank` with `bodyRot` and `bodyRef`: the whole body turns about the toes, and the hands stay planted under the shoulders of the top position (IK);
  - `ride` with `crank`: the hip goes onto the saddle, the knees bend forward to the pedals (IK) and the hands grip the bar;
  - `grip`: standing astride the bike, hands on the bar.
- **Rig hooks:** `opts.under` and `opts.mid` draw props between the far leg and the near leg.
- **Bike:** `lib/bike2d.js`:
  - real city-bike geometry, ink outlines, spinning spokes (they blur at speed), crank, chainring and chain;
  - it is drawn inside the rider card.
- **`person()` options:**
  - `rotY` (side views down the street), `offX`, `top`;
  - `toWorld` works on rotated cards.
- **`street()` options:**
  - `billboardGlows: true` turns the light glows to face the camera and makes them depth-aware, so they hide behind characters;
  - side views need it, because edge-on glow cards read as bright vertical lines.
- **Effects:** `fx2d.popText` (rep counter).
- **Scenes and mixes:**
  - scene `scenes/style_bike.js`, mix `post/style_bike_mix.py`;
  - the push-up breaths come from `crowd/fs844843`;
  - the freewheel clicks are synthesized and follow the wheel speed.
