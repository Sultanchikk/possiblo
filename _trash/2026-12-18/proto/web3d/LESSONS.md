# web3d lessons: the engine gets better with every chunk

Every session adds what it learned here, so the next session starts smarter. Newest at the top of each section. One line per lesson: **what went wrong or worked → the rule → where it lives now** (file and function, or "README gotcha").

## How the loop works
1. **Before work:** read this file and `README.md`.
2. **During work, every time the user gives a note** ("руки как у робота", "слишком тёмно", "он скользит"): fix it in your scene, then write the lesson below the same day. If the fix is general (it would help every scene), write it as a request in `docs/requests/<branch>.md` with the code, for the lead to move into `core/engine.js`.
3. **At the end of a chunk:** a short self-review of your own frames against `docs/CRITIC.md` and the reference: the 3 biggest weak spots you could not fix → lessons + requests.
4. **Lead, after merging branches:** moves accepted general fixes into `core/engine.js` (a new pose, a better ease, a material, a prop builder, a new face), then runs `bash check_core.sh`:
   - `same` everywhere → commit;
   - `CHANGED` → the look of old scenes changed: on purpose (a style upgrade) → show the user before/after and, after a yes, `bash check_core.sh --update`; by accident → fix the core.
5. **Measure, don't guess:** colour by region (hue / saturation / value), timing from the reference at 10 fps (frames per move, hold length), foot slip and hand-to-target distance in metres. A lesson with a number beats a lesson with an adjective.
6. Golden stills (`golden/`, list in `golden/LIST.txt`): add 1–3 stills of every new approved scene, so later core changes are checked against it too.

## Style (look, light, colour, sets)
- A weak point/spot light under the cel step paints a hard disc or cone edge (forge wall, red window light) → switch weak lights off instead of dimming them, put a weak glow into an emissive material (window view throbs) → `sets/forge.js` (bx-sets).
- Ambient light flattens the cel shading → light only with spot/point/directional lights → README gotcha.
- Plain additive light cones wash out low cameras → fresnel cone shader → `scenes/metro.js` (shaft), candidate for the core.
- Neon street was too purple and too saturated vs the reference (sat 0.43–0.60 vs 0.30–0.43) → measure thirds of the frame and grade to match → `scenes/street.js` `grade()`.
- Signs looked mirrored at a steep angle but were correct → check text head-on with a test camera → README gotcha.

- A ceiling made with `plane(..., V3(0, 0, -1))` vanished (up vector parallel to the normal → degenerate lookAt) → floors and ceilings always pass `up = V3(0, 1, 0)` → `scenes/set_home.js` (bx-fx).
- Walls made of `plane()` don't cast shadows, so a sun spot lit the whole kitchen → set `castShadow = true` on walls and cut window holes from wall pieces → `scenes/set_home.js`.

- Kirito's band tails came back in one shot: `poseChar()` → `setGeo()` sets `visible = true` on every rebuilt mesh → hide band/tails after EVERY `poseChar` call (or use the core `K_BAND` flag) → `scenes/fx_devices.js` (bx-fx).
- A `//` comment pasted mid-line swallowed a locker's `position.set` and every locker sat at the origin, invisible → comments only at the end of a line → `scenes/set_school.js` (bx-fx).

- Four bugs in one day came from a `//` comment written in the middle of a code line: it hid the code after it (a light never added, a hull never built, a glass never added, lockers never placed) → scan before pushing: `grep -nE '\s// .*[A-Za-z_][\w.]*\(.*\);\s*$'` on changed files; comments go only at the end of a line → bx-fx.

## Motion (poses, timing, contact)
- Instanced crowd arms read as "detached paddles" (critic, lm01): the capsule geometry was translated to start at the shoulder AND placed at the segment midpoint → a segment helper that places at the midpoint needs a centred geometry and its own base length → `sets/gym.js` setSeg(…, base).
- A live screen (render target) on a plane inside the cube that carries it showed black → put screen planes just outside the body (half-depth + 0.03) → `sets/gym.js` screens.
- A floating number pill read as the person BEHIND her when the camera looked up at her → for over-head labels keep the camera at eye level or above, so her own skull sits under the pill → `scenes/lm01.js` s09/s14.
- A character on a raised floor had hands at floor-0 height → hands relative to `home.z` → `core/engine.js` `rig()`.
- Character faced away from the main camera → choose yaw so the main camera sees him 3/4 front → README gotcha.

## Faces
- At wide and mid distance Kirito's face does not read (small mouth, black head) → for important beats cut to a close-up; open question: bigger features at distance.
- Eyes without the blindfold: `K_BLIND = false` draws the coach's eye and brow set on Kirito → user approved the look 2026-12-10.

## Pipeline and tools
- `Material.clone()` of a `toon()` drops the cel shader (onBeforeCompile is not copied): the copy renders as plain white Lambert (a white octagon under a lantern) → make a fresh `toon()` instead of cloning → `sets/forge.js` (bx-sets).
- `BoxGeometry` ±x faces map u along z: a long thin box gets its texture stretched into streaks → rotate the map (`map.rotation`, `map.center`) or use a plane → `sets/river.js` parapet (bx-sets).
- Software GL in the cloud: ~4 s per frame, same image as Metal (diff 0.1/255) → `render_par.sh` with `nproc` jobs.

## Cast (bx-cast, 2026-12-11)
- Characters of any size: one rig with a scale and per-character dims, pose keys in Kirito's units (`P0()` hands hang at z 0.72, not 0.42: lower targets lock the arms straight) → `scenes/lib/cast.js rigC`.
- A hair fringe built as a tube ring reads as a horn/bar from the side (an arc in a horizontal plane seen edge-on is a line) → hair is a band of the head shell (`hairBand`, `hairCap`).
- Held tools: orient the fist from the tool (handle = thumb axis), not the tool from the fist; tool pitch in the body frame (`<side>Ha`) is easy to key → `cast.js` grip mode.
- Steam as spheres looks like white balls → soft sprites with a radial gradient; create sprites hidden (`visible = false`), or unused ones sit at the origin as a white dome.
- Contact shots: measure reach before rendering (`CK.qa`); a catch 1.3x out of reach looks like a miss in the insert → the catcher steps in (hips + front foot), the target moves along the forearm.
- A 30 m character: thin ink (`ol` 0.003 × scale), magma = emissive layer + glowing joint spheres + a point light on the set; scale reads only with people and roofs in frame and a low camera.

## Chunk scenes (ch-f, c12/c13, 2026-12-11)
- Several sets in one page (river + square, forge + town + river) clash at the origin → snapshot `scene.children` after each set's build and switch whole groups on per shot (lights included) → `scenes/c13.js` `SETS/useSet`, `scenes/c12.js` `memMode`.
- `FX.split` (DOF) draws the foreground on top of everything: parts of a character that should be inside rock (a bust in a hill) show through → hide the buried parts per frame.
- Making every Kirito part visible re-shows glove cuffs and smear on bare hands (a white blob) → call `setBare` again after → request ch-f #2.
- A hand on a face or a held hand needs world targets on the core rig → scene wrapper `KX` (request ch-f #1).
- Close shots on a summit or a parapet often put the camera inside a body or a wall: check every sub-shot still at full size before the first video.
## Chunk sessions (ch-c, c05/c06, 2026-12-11)
- Insert cameras with offsets < 0.3 m kept ending up inside a hand, a head or a barrel (black or purple frames) → inserts stand 0.35–0.6 m off the subject with a 30–40 lens, and every shot gets a full-size still before the video → `scenes/c05.js` SH list.
- A material flood with a fixed origin stays "outside" when the character later moves far (he fell 2.6 m into the cellar and turned back into diamond) → once a flood is complete set `uRadius` to 99 → `c05.js applyMat`.
- Character scale as a function of time (Vey growing) also scales the keyed hip/feet offsets → walk with home = start, then switch home to the arrival point and key hx = 0 before the growth → `c06.js vey.home`.
- Hand targets in core/kit keys are relative to the ground under the hip, not to the home point (feet are relative to home) → never add the walk distance to LH/RH.
- Kit hand z is also relative to the hip drop: world z = (RH.z + hz − 0.8) × scale. Crouch keys with the old z sent the hands into the floor (QA overreach) → when you lower hz, raise RH.z by the same amount (c06 Vey crouching after the sinking rim).
- A held contact point on a prop that moves (the fountain rim sinks with the basin scale) must move too → contact = the prop's live point (`rimAt(t)`), never a constant.
- A hold target that reads a global time (`curT`) is wrong inside CK.qa (QA runs at load) → hold/target functions take `t` from their argument (c13 CF_TOY).
- Turning to someone with head yaw/twist only, while leaning, moved the shoulder away from them (overreach 1.4x) → turn the whole body (`yaw` key) and release the old hold as you turn.
- Function keys (no walkKeys) give no `_step` marker, so any planted-foot motion reads as FOOT_SLIDE → move a foot only while it is lifted and pass `_stepL/_stepR` while it is in the air.
- White eyes and brows vanish on a white material head (diamond): the face read as an eyeless mouth in 3 rounds → on light materials draw eyes/brows in dark ink (faceMats[0] dark, faceMats[1] stays black).
- A replay that re-plays an earlier time also re-plays that time's face (joy instead of shock at the hit) → check K_FACE at the replayed time, not the shot time.
- An open coat over bare stone hips read as a crotch in every hand insert (critic: lewd) → close the coat / dark trousers; never frame an insert at pelvis height on a figure without trousers.
- Set objects added before the root-group change kept their `parent === scene` filters → after sets got roots, filter by set membership (`FORGE_LIVE.cellar.includes(m)`), never by parent (the smashed jars came back).
- Grab-by-scene-children set switching (c13) missed the sets' own sky/fog and let rubble from another view float in the sky → switch sets with xShow(); hide set dressing that only works from its designed angle (rubble past the bridge end).
- 2D overlay props (square pigeons) ignore depth and sat on shoulders or flew through heads → give 2D props an exclusion zone / screen-overlap test against the cast (SQUARE_PIG_AVOID / SQUARE_PIG_OCCLUDERS).
- `// comment` pasted into the middle of a one-line statement commented out the rest of the line; the page never became READY and the still render hung 5 min → inside code lines use `/* */`, and run the syntax check (built page) before a render.
- Cameras guessed from memory failed 3–4 times in a row on the same shot → probe positions first (console.log of rig points in a temp copy), then place the camera from the subject's facing (ap(J.Y, …)).
- Critics sampled at 0.67 s miss fast beats (the 2-frame hammer hit) and then report them missing → for fast beats check the exact frames yourself before acting on "the beat is missing".
- After the clothes-keep-colour rule, every material test aimed at a sleeve or the chest (scratch, file, hammer crack) showed cloth, not the material → contact tests and damage marks go on skin: bare hands, face, neck (c05 scratch/file on the back of the hand, crack on the face).
- Critics repeatedly reported Kirito's yellow hoodie star (engine `o.emblem`) as a stray FX → tell critics in the brief that the chest star is part of his look.
- A bigger-but-crouching giant never reads as growing → keep a reference (Kirito, a stall) in the same frame and grow past it; scale relative keys again when the end scale changes (rim z / scale).
- The same issues came back across rounds when a fix was framing-only: two-shots with merging heads, hands hidden behind props, faces turned away → for every story beat check: both faces visible, the contact point in frame, nothing between the lens and the hands.
- **`look(pos, tgt, lens)`: the third argument is a lens in mm, not a fov.** I put 44-66 thinking "wide" and got telephoto close-ups of the back of his head → wide = 15-20, normal 28-35, tele 40+.
- **A hole in the floor read from below but not from above:** the stone floor and the lane's 80 m ground plane are one-sided planes under the planks, invisible from the cellar, so from above they capped the hole ("grey blobs") → cut the hole in every floor layer (or hide the ground plane) and test a camera inside the hole looking down to find the occluder; the cellar light-shaft cone also reads as blobs when seen along its axis → hide it in top shots.
- **Probe before guessing:** a temporary `console.log('PROBE', ...)` of joints / visible meshes near a point at one t found both problems in one render each → probe positions and occluders, never iterate cameras blind.
- **The prop under a held hand must not change:** the take scaled the fountain's top bowl down while Vey's palm was fitted on its old rim, so the palm hung in the air (critic: "scratching his head", "eating") → freeze every mesh under a contact until the hand lets go.
- **Moving a path moves every camera built on it:** shifting Vey's start (VS) rotated VDIR and swung the s016 camera behind him → build contact cameras on the contact's own axis (DIRC, the bowl), not on an unrelated walk direction; re-check every shot that uses a constant you change.
- **Tool pitch at contact:** a vertical handle (RHa 1.55) at the hit put the hammer face into the hoodie while the crack appeared on the forearm → at contact the handle is level (RHa ~0.1) so the head comes down on the target; check the face on the target in a still at the hit frame.
- **Crowd that turns to stare drifted back into the lane:** pose `yaw` rotates the local frame, so hx/feet offsets swung with it → re-express the step offset in the turned frame (turnKeep in c06).
- **A keyed hand under the table:** a child's scale shrinks key heights (hand z = (RH.z + hz - 0.8) × scale) → put contact on furniture with CK.hold to a world point, never by key numbers.
- **My fix re-showed a mesh the scene had hidden:** to cut the hole I looked up "the floor plane" by size and toggled its visibility, but c05 had already replaced it with a floor cut for the plank patch; switching the old one back on covered the dented planks and his shoes ("stumps over unbroken boards") → before touching a set mesh, grep the scene for what already replaced or hid it; and fix the real occluder (here the lane's ground plane), not its neighbour.
- **A contact target "near" the surface is not on it:** the take aimed the wrist 5 cm×scale above the bowl rim, so once Vey grew the palm hovered 15 cm over the stone and critics read "hands at his chest" → take the surface height from the set's own profile (the lathe points), put the palm on it, and probe palm vs surface at the biggest scale.
- **gripDir is for grasping a bar, not for laying a palm flat:** on an open hand it turned the palm edge-on (thumb up) → a flat palm needs the wrist flex (RHf) and a target on the surface, not gripDir.
- **Hit the limb the camera can see:** the hammer, its target and the crack were all on the right forearm, which lay behind the left one against the belly, so four critic rounds read "hammer on the hoodie" whatever the camera did → before staging a contact, check which side of the body faces the lens (render the target in red once) and put the contact on the visible limb.
- **A screen-space overlay draws over everyone:** the chalk ladder (2D) crossed Lilia → put such overlays only on a patch of wall nobody stands in front of, or make them 3D.
- **A face against a door frame:** decals are depth-tested, so an eye "on the jamb" means the head really is in front of the jamb plane → stage the character on the opening's axis, don't fight it with the camera.
- Pointing hand aimed at the camera reads as a fist → for a side-on point keep the forearm across the body and turn the finger with wrist deviation (`RHu` ±1.4); `RHa` only acts on gripped tools.
- A screen-edge prop was missed by a probe on the wrong geometry type → probe by screen position (project to NDC) and list every mesh there, then hide by world position.

- A scratch insert where both hands met in front of the belly fused into one lump → hold the scratched forearm out level, shoot it side-on, and end the scratch line at the hand's projection on the forearm axis; a white line on a white highlight needs a dark edge.
- A strip script given a relative output dir after a `cd` writes nowhere → pass absolute paths to render scripts.

- New props in a shot whose `fg` lists the cast render behind the cast (the fg layer is drawn over everything) → add every new mesh that must sit in front to that shot's `fg` list.
- A palm resting on a rim seen from above the rim plane reads as hovering or pointing → for contact on a thin edge put the camera at rim height so the edge is a line under the palm.

- A seated child whose shoulders sat at table height had his reaching arm pass under the tabletop (only the hand showed, armless) → raise the seated character (home z) until the forearm can lie on the table; `hz` alone did not lift him.

- Props aimed with `cam.position` jumped on a shot's first frame (the camera is still the previous shot's) → derive camera-relative directions from the shot's own camera formula.
- Near-miss arms aimed at the lens overlapped the target hand on screen or filled the frame → move them parallel to the image plane, aim at the hand's middle (not the wrist), and make sleeves long enough to leave the frame.

- Black balls on a long coat front were the thighs poking through the open coat, not joint spheres → probe the meshes at the spot before fixing; close and widen the coat (skirt `o` can be tuned per scene), hide the leg tubes the coat covers, and keep cameras from looking up under the hem.

- Scene-side coat tweaks can open new holes: a skirt top ring wider than the torso shows as an open stove-pipe from above → keep the skirt `top` inside the torso (higher, narrower) when widening the hem.
- Effect lumps that start at the contact point read as a floating boulder by the hand → start travelling effects a little up the limb and keep them small near the contact.

- A hand pinned to a moving prop hovered because the target read the prop's position, which is set after the pose (one frame stale; in a strip, stale from another time) → compute hold targets from the same time function that drives the prop.
- Pulling the body back for a reaction (ash puff) lifted the hands off the handle (arm length clamp) → react with the head; keep the torso where the grip is reachable.

- A dipped bar showed over the water because held props render in the sharp foreground pass and the water did not → put the surface that must hide a prop into the same pass; aim a held tool at its target explicitly when the wrist pose sends it elsewhere.
- A prop sat in mid-air because the set piece under it was out of frame or missing in that variant → probe under the prop and add a local support (bench top) if needed.

- chdGhosts draws a ghost as a second full-scene pass averaged with the first, so swapping the character's materials for the ghost (iron, glass) bleeds into the whole composite and turns the real character translucent → a ghost with its own material needs a separate ghost-only pass with alpha composited over the frame (or a duplicate rig).

- c09 s014: the glove was hung by the hand that already held the hammer → a hand that holds a prop is busy: give the new action to the free hand.
- c09 s002: the hammer handle sat in front of the fingers (lateral offsets did not help) → push a gripped handle INTO the fist along the palm normal, then check the knuckles cover it.
- c09 s005: ghost heads filled at alpha .7 read as outline-only rings → fill a 2D head disc nearly opaque and slightly larger than the ring.

## Chunks c07-c09 (ch-d, 2026-12-11)
- A giant (Vey, 3 m) in a 3.6 m room blocks every camera placed "in front of the action" → put the camera behind the small character (Bram) and shoot past him at the giant; check each still for a foreground body filling the frame → `scenes/c08.js` s002b/s002d.
- A dent/normal built from `armDir × up` breaks when the arm hangs straight down (zero cross product) → build normals from the body frame (`ap(J.Mc, 1, 0, 0)`) projected off the bone → c08 `DENT`.
- Stand-alone `CK.makeHand` with `k != 1` shows floating finger pills: poseHand scales positions, not meshes → scale the meshes once → c08 `VEY_HAND`.
- The `embers` forge variant reads black in a chunk → `FORGE.fireK = 2.6` for those shots; the `dawn` interior needs a dim directional fill to read walls → c08 `forgeOut`.
- Hiding text in a texture with a 2D black box after the render misses (projection) → make a second texture without the word → c09 `CH_TEX.hid`.


## Lead, night of 2026-12-11 (absorb_touch): mistakes that cost rounds
- **Materials vs skin:** clothes keep their colour under a material flood; only skin (head, neck, bare hands) takes the material (user). A material must read LIGHTER than black skin (cast iron, wood, brass in shade read as "normal black Kirito").
- **Mouths:** the 'line' mouth curves up and reads as smug in every critic report. Neutral = 'flat', sad/worried = 'down'.
- **Marks on clothed parts** read as stickers unless the torn edge reads; hide them per shot when it doesn't.
- **Set props under cameras:** a decorative prop on a work surface (the garage red ball) shows up as a "red disc" in every close shot there. Keep set clutter off the surfaces where the action happens.
- **Shared sets:** add a set's root to the scene only on its first build, or chunk "grab what the build added" diffs come back empty and sets bleed into other chunks.
- **Arm targets:** a world hand target beyond arm length (about 0.55 m from the shoulder) leaves the hand at full reach, short of the target. Move the body in.
- **Motion QA must see the shot setup:** pass the per-frame setup as `pre` to CK.qa, or homes, kid scale and hold targets are stale and QA reports false OVERREACH. Wire QA into every chunk from day one (c01–c04, c09, c12, c13 went without it for a whole night).
- **Cast design flaws show up in every chunk:** Bram's fringe read as a mouth on the back of his skull (now bald); the lava giant read as a blob with one eye; the whole steel upper arm read as a plank (now the deltoid cap only). Run a critic on the cast sheet before the chunks.
- **Renders:** no 30 fps video until a chunk is at reference (clean critic + clean QA, user 03:42). Polish from stills and 3 fps still strips.
- **Light material heads read as a visor / helmet:** a hard cel shadow across the middle of a pale sphere, framed by a wide bright rim, reads as a visor at eye level. Keep the shade of light metals close to the mid tone and the metal rim thin (kmat). Any extra mark on the upper head (chip, glint, arc) reads as a third eye: keep marks off the brow line.
- **Emblems read as a scratch:** the star was edge-on all film because its orientation came from a mirrored (left-handed) basis; `setFromRotationMatrix` silently returns a wrong quaternion for one. Check cross(X, Y) = Z when building a basis, and look at a decal from the front before trusting it. Decals also get a polygon offset and a few mm of standoff.
- **Read the render log for 'Shader Error':** a failed shader does not stop the render; the mesh just vanishes (c11 had one all night). Geometry without normals compiles flat-shaded, so custom shaders must not assume vNormal (fixed in toon/kmat).
- **Parallel renders:** a crashed job left a silent hole. render_par.sh now fails loudly; `node` in a loop needs `< /dev/null`.

## Chunks c01-c04 (ch-b, 2026-12-11): mistakes critics and QA caught, with the rule
- A shot looked right in my own stills but the story beat was missing (cup fell UNDER the table; father "heaving" with hands at his sides; hammer 20-30 cm short of the arm on DONGG) → for every contact beat, check the contact point is in frame and touching; for strikes use a fit loop (pose, measure the tool face, correct the hand target) → c04 `Bhit`.
- Hold targets must be on skin, not cloth: Lilia gripped the cuff → hold the palm, check the sleeve stays to the wrist in inserts (a rolled sleeve read as a band on a bare arm).
- A mid-line `// comment` placed by a sed edit swallowed the rest of the line (keys, poses) twice → use `/* */` when appending notes to a code line, never `//`.
- Foreground blockers: the subject's own huge head, a parent's back, a bench edge, a set prop near the lens → in every still ask "what fills the bottom/left third?"; reframe or hide.
- Dark sets + dark skin + dark materials = unreadable inserts → add a local key/rim light (point light near the subject) for every hand insert; daylight shots need real sky light (HemisphereLight 0 made "July noon" read as night).
- Reverse angles at the door: the camera ended inside a wall twice → check the set plan (a top view still) before placing a camera in a narrow room.
- Continuity of a frozen pose: the brass statue's arm on the handle must be identical in every shot of the freeze; wide shots used the pre-freeze pose → lock the pose for the whole beat and verify in each camera.
- A material front (sphere from a fingertip) leaks onto the torso/legs when the hand hangs at the hip → limit it to the arm (kmat `uArmA/B/C/R` capsule).
- Walking a character by moving `home` without walk keys = FOOT_SLIDE; changing `home` when a weight switches on = FOOT_SLIDE → keep homes constant inside a shot.
- Comedy needs scale: "far too big gloves" were normal size; Vey (3 m) next to nobody; giant only 2x Kirito → always put a scale reference in frame and exaggerate the prop.
- Contact sheets: my 3x4 sheet cropped the last row (critics rebuilt it) → check the sheet size matches the grid before sending it to a critic.
- Later shots overwrote `home`/`keys`/holds of the cast, so a frame rendered differently out of order (stills, QA, parallel render) and QA saw OVERREACH I could not reproduce → snapshot the cast state once and restore it at the start of every frame (c02 `castReset`); never clear holds at the end of a shot.
- A QA range that starts on a shot's first frame or spans a cut inside a shot entry reports FOOT_SLIDE at the cut → start one frame in and split ranges at in-shot cuts (c02 `CUTS`).
- A hold with weight 0 still measures the key target: key hands must be reachable on their own (the kneeling father's key hands were at the floor).
- "Tip into the lake" from a wide behind the girl read as nothing, and the float spot was on the jetty → film a fall from where it lands (the water), check the landing point against the set plan, make the body stiff (straight pose + pitch).
- Teeth on a glove: the hand stopped at the chest because the target was 20 cm under the mouth → put the fingertips at the mouth and check the profile still.
- Round 3 found gestures that read obscene or creepy: a half-pulled oversized glove left one raised (middle) finger; upright striped socks on a chest read phallic; a worm's-eye angle put a hand on a mother's skirt; a joined-hands insert under the chin read as choking → check every hand/prop silhouette for an unintended gesture before anything else; prefer fists or flat shapes for floppy props.
- A strike, crack or tap on a material must land on the skin that IS the material, never on the hoodie sleeve → push the sleeve up (`sleevesUp`) or aim at the bare hand; put the rings/cracks on that contact point.
- Indoor particles (sunny dust motes) read as snow at night → turn set particles off when the lighting story changes.
- Chunks that pose the cast on shot-local time (c03/c04 `L()`/`B()` with k) were QA'd on global time, so QA reported nonsense (2x leg stretch) and hid real faults → in runQA shift keys/home/holds to global time per frame (and undo it before the next frame).
- A turn (`yaw`) after a walk swung her hip a metre around the start point (yaw rotates the hip offset about `home`, feet stay) → after a walk, move `home` to where the hip arrived and zero hx/hy before turning.
- Two heads merging into one blob in a two-shot (father leaning head-to-head with the boy) → the bodies were 50 cm apart; stand people where their heads stay apart and check the camera line through both heads.
- Cast iron on the wood-grain pattern read as glass → each material needs its own surface cue (kmat pat 10: radiator fins); props must read as what they are (socks need a foot and stripes, not a capsule).
### ch-d, polish rounds 3-5 (stills + fresh critics)
- **Give critics the real shot times.** The yml `t0` values are pre-merge and do not match the render; critics mapped frames to the wrong shots until handed `shots.js` times (dump them to a text file per chunk).
- **Cameras on world coordinates hit walls.** Several "black" or "blank" frames were cameras inside a house, a prop or a leg. Derive the camera from the rigs (perpendicular to the line between two characters, beside a wrist) and check that the street half-width (town `|x| < 5.5`) contains it.
- **Insert on contact: aim at the real hand.** `CK.fit` and kWrist-style helpers can place the target somewhere the hand never reaches. Frame on `rigC(ch).wrR` and lock the camera side to the contact moment, so it does not flip inside the shot.
- **Close white gloves bloom to flat white.** A `multiply` fill (~rgb(180,176,190)) after the out pass brings the finger lines back. The loose glove material should be a light grey, not white.
- **Decals that are ovals with dots read as faces.** Avoid a curved highlight under a row of dots (it reads as a smile and eyes). Keep a dent as soft shading, with knuckle troughs in one row and no stroke arcs.
- **The forge exterior has no real volcano.** It is a painted band at r = 150. For "tilt up to the peak", cut to the town set.
- **The tongs are longer than Bram's reach to the anvil.** With a level grip the handles go through his chest. `BR.gripDir = { L: () => dir }` brings them in from his side.
- **Accumulated ghosts are 1/n opaque each.** Use 3 passes, not 4, when they must read.
- (c04 s016, s015) Two black heads one behind the other merge into a two-headed blob; a helper standing between the lens and the hero hides the beat. → Place the second figure BESIDE the hero along the camera's right vector (not along its view line), 3/4 to the lens, and reach from there.
- (c04 s007) A grindstone filmed along its axle is a flat blob, a blade seen edge-on is a skewer. → Film a wheel face-on to its disc, lay props so their wide side faces the lens, scale small props up for inserts, and put the hand in frame ON the handle (aim the wrist behind and below the grip point).
- (c04 s019, s008) An object that "breaks" or "pops flat" must show it as geometry or a clear drawn state: two pieces with a gap, a crumpled bowl with lit rim and creases. A hairline or a dark disc reads as nothing (or as a wheel).
- (c04 s028) A small prop that is the punchline gets lost in wall clutter → a hard light slit on it, the rest darkened, and ~25 % frame height. In `look()` the 3rd argument behaves like focal length: larger = tighter.

## Chunks c10–c12 (ch-e, 2026-12-11)
- **Set bleed via include-time adopt:** a set file that adds its root to the scene when it is *included* makes every "grab what the build added" diff empty → the school/square showed in every street/river shot of c11/c12 (two critic rounds blamed "wrong set" before the cause was found) → register the set root explicitly (`SCHOOL_ROOT`, `SQUARE_SET.root`), and check one still per set after any set-file change.
- **Hands are hip-relative, feet home-relative:** `RH: [RAM.x - 0.5, …]` put the ram hands 11 m ahead → a "two-arm push" instead of a shoulder ram for three rounds (c10 s007) → never put a travel distance into LH/RH.
- **Cameras inside the 30 m giant:** "front of the face" for a slumped/bowed giant pointed into its own arm and shoulder lumps (black or abstract frames at s025/s034b, c11; s001, c12) → use the head's full 3D forward (it looks down), or raise the head in the settled pose; for OTS on a giant, stand 2–3 m back and aim between the small character and the head, or the small character drops out of frame.
- **Kirito on a bridge deck by the parapet:** any camera "in front of him" lands outside the parapet and the coping fills the frame (c11 s028, s026–s029a) → shoot over the shoulder from the deck side.
- **Invisible strike:** a fist on the far side of the body, or a target beyond arm reach, never reads (c11 punch, 3 rounds; c10 s015b fist covers Kirito) → put the strike target in front of the feet within ~0.55 m of the shoulder and frame the strike from the striking side.
- **Flames on the torso** rise through the face as a white streak, and many overlapping small flames on a crack become one white bloom (c10 s016–s019) → no flame emitters above the chest line; fewer, smaller crack flames.
- **"Fist raised" at the head** crosses the face and the face decal (plaster) draws over the arm → raise the fist to the side, clear of the head.
- **Chain of three hands:** the helper standing 1.3 m lower can never hold the hand → put both on a level ledge (with rock under the ledge so feet don't float), then IK the hands.
- **Stone face on a hill read as a bust;** the human face turning back to skin too early made a second black "Kirito head" in top-downs (c12) → hood of rocks behind/around the head, collar up to the jaw; spread the skin to the lips first, the rest only at the payoff.
- **Motion QA false/missed slides:** a lifted foot that comes down without a step key is flagged as FOOT_SLIDE (giant at c11 4.23); function-key gaits have no `_step` → mark swing phases (`_stepL/_stepR`) in function gaits and keep a landing foot in its step until it lands.
- **Sticker source:** FX adds "Source:" itself → pass the source text without the prefix.

### ch-d (c07–c09): mistake → rule (repeated across critic rounds marked ×N)
- Camera placed by world coordinates ended inside a wall, prop, house or leg (×5) → derive the camera from the rigs (perpendicular to the line between the two figures, or beside the contact point), then check the near volume is empty.
- The key prop of the beat was out of frame: hammer on the nail, forge window, anvil (×4) → before framing, list what the line or beat needs to *see* and aim the camera so all of it is in frame.
- A contact read as something else: handshake, fist bump, hug (×4) → frame contact side-on to the limb, with the hitting or holding hand clearly on the *other* body part. Never let the two hands meet in the middle of the frame.
- Insert cameras aimed at a computed point that the hand never reached (×2) → aim at the hand's real world position (`rigC(ch).wrR`), and lock the side at the contact moment so the camera does not flip inside the shot.
- Close white gloves bloomed to flat white (×3) → use a light-grey glove material, plus a multiply pass on close inserts.
- Decals and faces made from ellipses and dots read as faces or smiles (dent, Bram's chin stubble, giant mouth) (×3) → no curved highlight under a row of dots. Stubble is a dot field, not a line. Cracks are level, not V-shaped.
- Props longer than the reach went through bodies (tongs, hammer resting where Bram steps) (×3) → set `gripDir` so the tool comes from the side, and rest props away from where characters step.
- Continuity broke between shots: gloves vanish or reappear, the anvil comes back, sides flip (×3) → keep a per-chunk prop and side ledger (who holds what, what is gone, screen side) and check it on the strip.
- Scale did not read (4 m Vey the size of a door, 30 m giant behind a house) (×2) → put a known-size object (door, house storey, the other character) in the same frame, and keep the camera low and close.
- Story beats were missing although the shot "worked" (×many) → read the shot-table note clause by clause against the still. Each clause needs a visible picture.
- Critics mapped frames to the wrong shots → always give the critic the real shot times from `shots.js`, not the yml `t0`.
- A camera on the "far side" of a figure pressed against a wall ends behind the wall and renders through it (×2: c08 s002b, c07 s011) → when one figure stands at a wall, film along the wall from its end, not perpendicular to it.
- `look(pos, target, N)`: N is the focal length in mm, not a field of view (bigger = tighter) → to widen, lower N.
- A tracking insert whose side is chosen by a per-frame score flips mid-shot; a fully static one loses the moving hand → fix the offset vector once at a key moment, then follow the hand with it.
- A wipe that starts near the end of its close-up is never seen (c07 s012 skin wipe) → time the transformation inside the close-up, with the cut after it finishes.
- A flat decal on a curved limb gets cut by the limb (the "Pac-Man" notch on the dent) → depthTest off on close inserts where the decal faces the camera; never an arc path past 2π (the closing chord cuts a wedge).
- A wet-road reflection makes anything not flush with the road look like it floats (lava pool) → make ground pools thin and flush, and film them from above.
- A frame strip is labelled with yml ids that `shots.js` merged → check the time against `shots.js` before "fixing" a shot (c09 s011 vs s012).
- (ch-e, round 3) **Heat glow on cloth:** a hand-heat shell over the sleeve meshes drew a noisy orange camouflage and z-fought (critics' #1 in c10 and c11) → heat shells on the hands only, inflated 4 %; frame hot-hand inserts on the raised fist, not the sleeve.
- (ch-e) **Effects follow the skin rule too:** cracks and fire on the hoodie read as "a cracked sweater" once clothes keep their colour → cracks on the face (head-sphere mapping), fire on hands/forearms.
- (ch-e) **Overlay fade timing:** a ring re-shown in a later insert with `fadeAt` measured from its first start had already faded (c12 s029 showed no rings) → for a recap insert set fadeAt beyond the shot.
- (ch-e) **Black on black:** a close-up of two black hands on a black face reads as nothing (c12 s030 attempt) → keep such contacts in a medium shot against a lighter background, or rim-light the hands.
- A `//` comment pasted into the middle of a one-line statement silently comments out the rest of the line (×2 in one round: the page hung; `setBare` never ran) → inline notes in one-liners are `/* … */`, and syntax-check plus look at the result after every scripted edit.
- A spot light strong enough to "read" turns black skin white (60 → 16) → check dark-skinned hands inside every new light.
- A prop that switches from "on the floor" to "in the hand" in one frame teleports → blend position and rotation over the grab (0.3 s).
- (×4 now) the mid-line `//` comment again: it silently disabled the giant's pose in c09 s021, its lights in s018, and Bram's hand scale in c08 → after any scripted edit, grep the touched files for `;   // ` followed by more code on the same line (`grep -n ';   //.*;' file`) before rendering.
- `CK.rigC(ch, T)` for a time other than the frame's re-poses the character (or returns the current pose): a camera "fixed at the end pose" followed the giant down under the magma, and the giant was drawn at the wrong height → derive fixed cameras from known keys (home + rise), and re-pose at `t` after any look-ahead `rigC`.
- (ch-e) **Inline `//` comments in one-line scene code:** an edit that inserts `// note` into a long single-line statement comments out the rest of the line (page fails with "Unexpected end of input", twice tonight) → use `/* … */` inside one-liners and run the syntax check (node --check on the assembled page) after every scripted edit.
- (c07 s011, 6 rounds) A catch staged with both figures facing a wall can't be filmed from the room (backs) or along the wall (heads stack). → Stage the bodies for the camera first: put the catcher BESIDE the reacher (not behind, not in front of the reach), then film from the wall the reach points at, wide and high, so both faces and the grip are between the lens and the bodies.
- (lead, c07 s011) Prop placement vs character reach: the sky-iron hammer hung where only Kirito could reach, so "Bram catches his wrist an inch short of the handle" could not be staged or filmed (7 stagings failed). → Before hanging a prop for a beat, check with the rigs that every character in the beat can physically do their part at that height and that one camera can see it; else move the prop or change the beat (here: Bram catches the forearm below the elbow).
- (ch-e) **Automatic camera-clear vs the giant:** a ray from the target to the camera fixes cameras behind the giant, but when the target is inside the giant (face close-ups) its overlapping lumps drag the camera inside → only auto-clear shots aimed at Kirito; giant-face shots need their own distances (re-check them after any giant redesign: the bigger head put 3 cameras inside it).
- ch-e: a crack drawn on the far side of a limb never reads → place surface marks on the side facing the shot camera (res.cam[0] in post3d).
- ch-e: a heat shell over a white glove blew out to a white blob; the glove cuff end-on read as a disc → under a glow shell darken the base (ember) and give every visible part of the hand, cuff included, the shell.
- ch-e: hiding a joint-cover part (glove cuff) opened a gap between hand and wrist → recolour it, never hide it.
- ch-e (round 6): a strong rim/point light next to a close-up of two hands blows the farther hand to white and the critic reads the hands as swapped → keep point lights off hand inserts; choose a camera where each arm visibly runs into its own hand.
- ch-e: "flooded" checks must exclude the return to skin, or marks that should survive the revert (glass fingers) vanish at the very moment they must show.
- ch-e: fit a fingertip touch along the finger's own line to the target surface (nearest-point fitting slides the tip along the face and past the edge); take the tip from the bone's far end, not a guessed offset.
- ch-e: the camera auto-clear snaps onto any giant lump near the TARGET → pass noClear on shots whose path is already outside the giant.
- ch-e: FX.thermal flattens ink hulls to cold; a hull with its inflation shader replaced by a flat material z-fights the body and wins → hide the character's hulls (and those of add-on meshes like the toffee arm) during the heat pass.
- ch-e: FX.split keeps the full scene's depth: a mesh that swallows the lens (a descending sole) masks the character and the frame goes black → hide that mesh for those frames and paint its glow in 2D.
- (c07 s011–s013) A grip reads only if the gripping hand is ON TOP of the held limb, in light, with its own arm visibly leading to it: a hand under the limb disappears, a hand on top whose arm is hidden reads as a loose claw. → Fit the grip target above the limb surface, add a small warm key on the knuckles, and choose a camera height that shows the gripping arm rising to the hand.
- Fresh critics always find new things; a chunk converges when blockers stop REPEATING across rounds (lead rule) — fix repeats and clear contact/story failures first, log one-offs as MINOR.
- mix_chunk.py in a fresh cloud box needs `pip install pyloudnorm soundfile`.
- ch-e: drive count ticks from the spoken words (timing.json) and frame the ring's anchor in the shot where the word falls; moving a tick to dodge a cut desyncs it from the voice.
- ch-e: segPlace sets position/rotation only; scaling a limb after the pose multiplies every frame → keep the base scale in userData and re-apply from it.
- Two bodies in a punch, camera "side-on to the forearm" still put one body in front of the contact (c08 s002d, three rounds) → for any contact between two characters, frame the true profile: camera perpendicular to the line hip A → hip B, at the contact height.
- A spotlight target moved but the lit patch stayed put (c09 s004): the patch was the door opening's shadow, not the cone → when a moon/door beam must land on a word, add a small dedicated spot for it (CHALKSPOT) instead of steering the occluded key.
- A "memory" beat staged in one fixed camera lost both halves (exit and stroke off-screen) → split it: a wide cut for the exit, a cut-in on the hand at the contact; IK the hand (CK.fit) to the exact texel of the new mark.
- Same-colour props on the same-colour anvil vanish (c09 bars) → props that carry the story get a value/temperature that contrasts with what they lie on (hot glow vs cold dark), and nothing that matters leaves frame before the cut.
- A line names a place ("one bridge") that the set does not have → build the cheapest real object (river ribbon + deck box) in the scene file and frame it in the bottom third under the chalk circle.
- Fresh stills looked right but the 3 fps strip (one page renders many times in order) showed c08 s003 as a black frame: CK.fit stores its IK offsets in ch.hoffV and nothing resets them, so a fit in an earlier shot bent Vey's arm in every later frame → reset ch.hoffV = {} for every cast character at the top of each frame (hideAll), and judge a shot from a sequential render, not from a one-frame still.

## ch-e (c11/c12, round 13)
- **A raised hand behind a wall is no hand.** s023's "water on the red-hot arm" put the arm at chest height behind a parapet. Before you frame an action, check that the acting limb is above every foreground edge from the camera.
- **Stone faces: ink goes dark.** White face strokes (brows, lids, mouth) on a stone or grey face read as stickers or second brows. Swap face material index 0 to a near-black groove colour while the face is stone (`VB.FACE_STONE`), and keep the rim on stone matte. A bright fresnel rim reads as a glass helmet.
- **The arm makes the contact, not the head.** For a palm on someone's cheek, stand far enough away that the arm is nearly straight and lean the torso back slightly. If the heads overlap, the hand reads as a stub coming out of a face.
- **Two black hands need a colour split.** When one hand covers another and both are black, give the covering hand the material of its arm (stone grey), or nobody can tell whose hand is on top.

- **Lead: ffmpeg inside a `while read` loop eats the loop's input.** check_core.sh checked only the first scene, then tried to open scene "0". Rule: in shell loops that read a file, read it from fd 3 (`while read … <&3; done 3< file`) or pass `-nostdin` to ffmpeg.
- A memory shot set TONGS.visible = true and restored keys/home/held but not the prop's visibility, so the tongs appeared in Bram's hand in the next shot's reprise (c08) → every prop a shot shows must be hidden in hideAll (or restored at the end of the shot), not only the character state.
- chdGhosts renders only the GL pass, so the 2D head fill of chd characters is missing in ghosts and heads read as empty rings (c09 s005) → for ghosts, fill the heads yourself after chdGhosts (or blend the whole layer as one opaque render).
- Fresh critics did not converge after six rounds of fixes on c08/c09: each round re-raised the same hard beats in new words → after two rounds, fix only repeats and clear contact/story failures, then let the lead render and hand the rest to the user as a list.

## Chunk sessions (c03 tartarus, 2026-12-16)
- A cast face drawn with `Face`/`proj` sits at radius R_HEAD: a head mesh built bigger than R_HEAD hid the whole face (patron A) → build heads as an R_HEAD sphere and give the shape with `head.scale` (the face mesh is its child and follows) → `characters/bar_patron.js`, `reporter.js`.
- Hologram (additive) bodies with every mesh on the bloom layer blew out to a white block → only the bright edge lines on layer 2, body fill ≤ 0.1 + fresnel edge → `characters/c03kit.js holoMat`, `judge.js`.
- The core camera far plane is 200 m: space shots went black → set `cam.far` per scene (c03: 2500) → request c03 #3.
- A blur trail drawn as an additive full ring on the bloom layer read as a white disc → partial arc (≤ 150°), normal blending, no bloom → `tartarus_c03.js setClock`.
- Pose strings (emotion names) inside pose keys break `keyed()` (it lerps every key) → keep faces in a separate `o.state` object, never in pose keys.
- Close shots with a seated hero and an over-the-shoulder camera kept ending inside his head (s009, s029) → place the camera from the facing vector 30–40° off the face axis, ≥ 0.6 m from the head; check a still per shot before the strip.

## tartarus c02 (chunk session c02, 2026-12-16)
- **Hands of sitting and lying people sink into desks and floors:** `rig()` puts hand height at `hl[2] + (hz - 0.8)`, so a seated (hz 0.5) or prone (hz 0.14) pose drops every hand 0.3-0.7 m. c02 tags such poses with `_dz` and adds it to LH/RH before keyed() (request filed for a core option).
- **A `yaw` key after a walk swings the hip around the old home** (again): the 77th-floor walk ended 3 m to the side. c02 rehomes per shot (`sh.rehome`) at the end of the walk, then keys from hx 0.
- **Cameras at the actor:** five inserts first rendered black because the lens sat inside the speaker's own head or body (over-the-shoulder at 0.3 m with a 0.43 m head). Compute OTS from `headOf(ch)` and keep >= 0.6 m, or hide the actor for a POV (`hideK`).
- **A phone screen insert never reads over the shoulder** of a big-headed character: draw the phone in 2D in the POV (bezel + live render of a second camera into a scissor region + UI canvas).
- **A crack you can see through needs geometry for it:** an ajar leaf opening into the room blocked every POV; check the ray from the eye to the target against both leaves (or open the leaf wider) before framing.
- **Head roll (hr) does not turn a face that looks at the floor:** for a prone character turn the cheek with `hyw` (about the body axis).
- **Screens on render targets:** MeshBasic + bloom layer + toneMapped:false blows a white UI to pure white; keep UI screens out of layer 2 and multiply them down (0.7).
- (c02, user) Seated or resting arms: elbow IK poles must point back, out and down (`[-.35, ±.55, -1]`). A forward or up pole bends the elbow the wrong way and reads as a broken arm.
- (c02) Keys with world targets (`wL/wR` weight 0) must still carry the xyz of the nearest weighted target, or the blend sweeps the hand in from the world origin (`fixWorldTargets`).
- (c02, user) Clothing is never two rigid tubes per limb: one continuous sleeve or trouser tube with a rounded bend, inner-side compression and a lagged hem (`EK.limbTube/updateLimb`). Skirts, coat tails, ties and scarf ends follow `SPR.lag` and `EK.CL.wind`; streets get wind 1.
- (c02, user) Bodies must never pass through each other. Run a capsule check per frame (BODY_THROUGH, HEAD_CLASH; see `scenes/tartarus_c02.js` QA) before every render; stage squads with spacing and time grabs so palms touch the surface, not the inside.
