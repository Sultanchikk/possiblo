# Motion rules: no blunders, alive, edited like the reference (user, 2026-12-09)

Learned on the boxing test (`proto/boxing/`, `look_test/54` → `56`). The user called v1 "полный ужас … много ляпов и нелогичных движений" and asked to copy how the reference moves. Read this before animating any action, fight, chase or stunt. It adds to `docs/ANIMATION_STYLE.md` (acting, faces) and `engine3/EDIT_STYLE.md` (pace).

## 1. Blunders the user caught, and the rule that prevents each
| Blunder (what the user saw) | Rule |
|---|---|
| The lead glove is drawn **behind the fighter's own head** in guard ("рука за головой, хотя должна быть впереди, закрывая лицо") | **Draw order follows depth, not the rig's habit.** A hand in front of the face (guard, block, strike, uppercut follow-through) is drawn AFTER the head. A hand is drawn behind the head only when it really is behind (wound back past the ear, flung back by a hit). Set it per key (`armFOver` / `armBOver`). |
| The wind-up fist sits **exactly behind the head** and disappears | A wind-up is pulled **back past the ear**, so the fist sticks out behind the silhouette (like the giant's bar in the reference). Never park a hand where a bigger shape hides it. |
| Arms snapped straight and looked broken; the hand stopped short of the target | Every hand target must be **within reach** (≤ 1.0 × arm length from the shoulder; QA fails over 1.25). Move the body (step, lean, hip) to reach further; never stretch the target. |
| Feet slid on the canvas; legs stayed straight | **Planted feet do not move.** A foot moves only in a step (lift, travel, plant) or on a declared snap frame. Stances are wide with bent knees. |
| Gloves and heads overlapped; the two heads merged during the miss | Keep a real gap between fighters (here 0.72 × height). The dodge has to clear the strike path; QA flags heads overlapping > 15 % of a radius outside the hit frame. |
| The follow-through glove landed on the hero's own head | Follow-through ends **in front of and above** the head, arm almost straight. |
| The hook wind-up looked like a hammer swing over the head | Each strike has its real path: a hook comes round at head height, an uppercut rises from the hip, a jab goes straight. Check the path against a photo or video of the real move. |
| The knocked-out man floated in a weird pose, landed standing with arms up, then squatted | Bodies obey physics: a hit snaps the head, the body flies rigid (a plank), meets something (ropes, floor), and **falls the way gravity pulls it** (face down, no posing). |
| A punch at head height drawn with the near arm crosses the puncher's own face ("бьёт сам себя") | **Know the rig's shoulders.** In our 3/4 rig the near arm's shoulder sits *behind* the neck and the far arm's shoulder *in front* of it. Forward punches at head height use the arm whose shoulder is in front; the other arm stays in guard at the chin. Pulled-back wind-ups use the arm whose shoulder is behind. Never let an arm cross its own face unless the move really does that |
| After the hit the head spun on its own centre like a ball on a stick ("крипово") | **Heads turn on the neck**, never about their centre (`headTilt` now pivots at the top of the neck). A hit moves the whole chain: chin up, head back, torso arches, knees soften, arms go limp; the face shows pain (squeezed eyes with creases, mouth open and dragged down). `> <` eyes and an open D-shaped mouth read as laughing: never use them for pain |
| Glove insert, face close-up, then back to the wide shot | Inserts are allowed; they must show the same moment (continuity of pose and direction). |
| An automatic fix (lowering the hips so the legs reach) also moved the hand-keyed gloves: the hook landed on the opponent's head, the uppercut stopped short (caught by the frame critic) | Automatic body fixes never move animator targets: `fitLegs(pose, 0.97, false)` for hand keys. After any engine-wide change, compare key frames with the last approved video before showing. |

## 2. Automatic motion QA (mandatory before every render)
`node proto/boxing/qa_box.mjs` walks every frame and prints `NO PROBLEMS FOUND` or the frames to fix:
- `HIDDEN_HAND`: a glove inside its own head disc while that arm is drawn under the head;
- `OVERREACH`: a hand target > 1.25 × arm length from its shoulder;
- `FOOT_SLIDE`: a planted foot moves > 4 px in one frame outside a snap;
- `HEAD_CLASH`: two heads overlap > 15 % of a radius when nobody is being hit;
- `OFF_BALANCE`: the centre of mass (hips 50 %, chest 30 %, head 10 %, hands 10 %) is outside the feet (+ 6 %) for more than 4 frames while both feet are planted and nobody is hit;
- `LEG_STRETCH`: a foot is further from its hip joint than the leg is long (a locked or detached leg). `fitLegs()` in `proto/lib/retarget.js` lowers the hips automatically; `toPose` already calls it;
- `FACING`: the fighters stop facing each other before the knockout;
- `NO_REACTION`: the hit does not move the victim's head within 3 frames.

Every new scene with fighting or contact gets the same checks (copy the walker, point it at your pose functions). When the user flags a new kind of blunder, **add a check for it here and in the QA script in the same change**, so it can never come back. Never render a video with QA errors.

Then look at frames yourself: one full-size frame at every key and every snap, and a 3 fps contact strip of the whole clip.

Then run the **frame critic** (`docs/CRITIC.md`): a fresh subagent with no context looks at the full-size frames and answers "would a living person or a good cartoon character do this?". Fix what it finds before the user sees anything; every new kind of mistake goes into §1 and, if measurable, into the QA.

## 2b. Real human motion from motion capture (`proto/lib/mocap.mjs`, `proto/lib/retarget.js`)
Do not invent idle bounces, guards, steps and jabs: take them from real people. `assets3d/mocap_cmu/` holds CMU motion capture (free for any use): 13_17, 13_18, 14_01, 14_02, 14_03 = boxing (guard, footwork, jabs, crosses, hooks, ducks).
- `node proto/lib/mocap.mjs <file.bvh> <out.json>` → 2D profile joints at 30 fps (height 1, floor 0, facing +x).
- `retarget(frame, mocapSides(frames), mocapScale(frames))` → our rig's pose (`hip, lean, footF/B, handF/B, headTilt`); limb ANGLES come from the person, lengths from our rig; legs are fitted automatically.
- Cut the seconds you need into a small JSON next to the scene (`proto/boxing/mocap/*.json`), drive the body with `mcPose(clip, t)` and **blend into hand keys** (`mixPose`) for the cartoon beats: the anticipation, the 2-frame strike, the hold and the impact stay hand-keyed and exaggerated. Example: `proto/boxing/mocap_drive.js` (Dex's bounce and double jab, Kirito's live guard at 45 %).
- Mocap that touches the other fighter must make contact: a blocked jab pushes the glove it hits (`blockContact`).
- To find moves in a take: detect punches as peaks of wrist reach, ducks as dips of the head; then look at a strip of the mocap skeleton next to our rig before using it.

## 2c. Logic first (user, 2026-12-11, every film)
"Всё должно быть логично, физически логично, близко к реальности … покачиваний не должно быть … эмоции реагируют на каждое сказанное слово, действие … если надо прыгать, пусть прыгают; лежать, сидеть — всё логично."
- **No idle bounce outside a fight.** The fighter's knee bounce (web3d `calm: 0`) is only for a guard in a real fight. Everyone else stands still: slow breath, a weight shift, blinks (web3d: `CALM = 1` at the top of the scene, the default for absorb_touch).
- **The body does what the situation needs, with real physics:** a jump has a crouch, push-off, a ballistic arc and a landing that bends the knees; sitting puts the pelvis on the seat with the feet on the floor; lying puts the whole back on the ground; carrying something heavy leans the body against the weight. No pose without a reason; no "floating" stand-in when the script says sit, lie, kneel, climb or run.
- **Faces react to every line and every action:** each spoken sentence and each event in the shot (a sound, a touch, a hit, a reveal) gets its emotion key and an eye dart toward the cause, 0.1–0.2 s ahead of the body. A face that stays the same through a line is a blunder. Listeners react too.
- **Check against the reference** (`ref/`, `../ref2/`, real motion capture in `proto/lib/mocap.mjs`): if a move does not look like the reference or a real person, redo it.

## 3. "Alive" (по живому)
- **Pose to pose, never a slide.** Long, slow anticipation with drift (1–1.5 s), the strike itself in **2 frames**, then a **hold** of 1–1.5 s. During the hold only secondary things move: dust, debris, cloth tails, the crowd, things thrown from the stands, the camera drift.
- **Every body breathes.** Held poses keep a small breath loop, blinks and cloth sway. The cocky opponent bounces; the stoic hero hardly moves (stillness = power).
- **Weight.** Hips lead, shoulders follow; a punch starts with the back foot (dust puff on the push-off); a hit sends the head first, then the body.
- **The face leads the action** by 0.1–0.2 s (brows drop before the swing). Faces swap instantly, bodies tween.
- **Overlap.** Tails, sleeves, hair and ribbons lag 2–4 frames behind the body and settle with a small overshoot.
- **Contact is real.** The fist reaches the chin in the impact frame; flash, ring and sparks sit exactly on that point.

## 4. Editing devices (measured from the reference, built in `proto/boxing/box.js`)
| Device | How | When |
|---|---|---|
| **Speed insert** | 0.4–0.6 s close-up of the moving object (glove, ball, car) over a blurred, darkened background with horizontal wind streaks and lines hugging the object | right before a strike or a race beat: it sells speed the body animation cannot |
| **Reaction insert** | 0.5 s close-up of a face over bokeh (blurred background), a slow push | right after a miss or a reveal |
| **2-frame strike + swoosh** | the strike pose snaps in 1–2 frames; a white arc of the hand's path stays for 0.45 s and fades | every strike |
| **Impact frame** | frame 0: inverted / desaturated flash + radial speed lines; frame 1: white 60 %; then shock ring, spikes, sparks, debris; camera shake 0.3 s | the 1–3 biggest hits |
| **Hold after impact** | both bodies freeze in the contact pose 0.8–1.2 s while debris flies | after every big hit |
| **Plank flight** | the thrown body flies rigid, almost horizontal; the camera follows it; background blurred with speed streaks | knock-backs, throws |
| **Crowd payoff** | things thrown from the stands, camera flashes, arms up, slow push on the wide shot | after the finishing blow |
| **Static camera** | each shot one framing with a slight drift; no shaky cam except the 0.3 s after impact | always |

## 5. Our fact device
Inner views (what happens inside a character): `docs/INNER_VIEW.md` (chosen: sense view as the signature + control room for explanations). Facts: the sticker fact (`docs/FACT_DEVICE.md`, variant A, chosen 2026-12-11). The whole channel set: `docs/SIGNATURES.md`.

## 6. Light "like 3D" (`proto/boxing/light3d.js`, `look_test/58_boks_svet3d.mp4`)
Flat characters get 3D-looking light from their own silhouette. Every fighter is drawn into its own layer, then relit:
- the mask is **eroded by the ink-line width first**, so light never spills over the outline (v1 glowed outside the line like a sticker: rejected by us before showing);
- key from the overhead spot: soft warm form light on the top edges + a 1 px hot rim; the underside darkens (occlusion); a falloff darkens the legs away from the pool;
- two coloured back lights (magenta left, cyan right) as thin rims;
- contact occlusion: the front figure casts a soft dark blur onto the one behind;
- a squashed silhouette shadow under each figure plus a contact blob;
- god rays: the lamp's haze at 1/4 resolution with the figures cut out, radially smeared from the lamp, added at 11 %, so light pours around the bodies.
Heads stay black (only the rim lights them). Cost: about 1.5 s per frame on the Mac in headless Chromium.

## 7. Sets at the reference's level (user, 2026-12-09: "все декорации очень реалистичными … нужен такой же уровень")
The reference's sets look like real places: every room and street is full of believable objects, lit by one motivated source, with a soft background. Example built for the fight: `proto/boxing/arena2.js` (`look_test/59_boks_arena_real.mp4`).
- **Write the clutter list first** from how the real place is built (search real photos). Arena example: ceiling trusses with par cans and moving heads, a centre-hung video cube with a live round clock, upper tier with phone lights, exit signs, step lights, LED fascia; lower bowl with varied fans (caps, hoods, ponytails, builds, shirt colours), aisles and handrails; LED ad boards, press table with laptops and score sheets, the bell, a TV camera with its operator, photographers; padded turnbuckle covers, rope sleeves and rope ties, stool and bucket; canvas weave, rosin, scuffs, shoe prints, tape marks, a painted logo in perspective.
- **At least 5 depth layers** with parallax (0.3 far … 1.0 ring), each darker and hazier with distance.
- **Static parts painted once into caches** (`cacheLayer`), live parts drawn per frame: people bob, stand and raise arms on the big beat, screens and LED boards scroll, phones and flashes blink.
- **Diegetic information** goes into the set (round clock, score boards, signs), not on top of the frame.
- **Depth of field follows the camera:** wide shot nearly sharp, the closer the shot the softer the background (`blur = 0.6 + (zoom − 1) × 4.5 px`).
- **Everything that lives in the set is lit by the set:** fans get the warm ring spill on top and a cool kick from behind; far rows fade into haze.
- Check: one wide and one close frame at full size before any video; compare with the reference sheet; if any area reads as a flat colour or a row of identical shapes, add detail there first.
