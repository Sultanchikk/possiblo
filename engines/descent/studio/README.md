# Possiblo studio on the Descent engine (main engine since 2026-12-18)

All animation (chunks, scenes, tests) is built here.

The studio is a layer over the Descent engine (`engines/descent/`, three.js 0.187): toon cel shading with ink outlines, a post chain, a collision world, a camera rig, a walking gait, FX and furnished sets. Every scene is a pure function of time `t`, so frames render in parallel.

## Production
For new interaction shots read the Studio 2 section of DIRECTING.md, run the dynamics tests, and inspect scenes/pressure.js for a working lab, cloth and breakable panel.
Read DIRECTING.md first. Start new work with node studio/new.mjs scene_id. Run --qa and --review, inspect the full shots, then keep a reviewed reference before --video. Use --draft for diagnostic legacy videos only.

## Setup and render
```bash
cd engines/descent && npm ci            # once
node studio/render.cjs <scene> --stills <dir> 0 1.5 4     # stills at seconds
node studio/render.cjs <scene> --video out.mp4 [--from s --to s --workers N]
node studio/render.cjs <scene> --qa      # collision/camera QA JSON; exit 1 on fail
```
- Cloud: software GL (swiftshader), about 0.3–1 s per frame; `--workers` defaults to up to three workers.
- Mac: add `--gpu`.
- Builds go to `studio/out/` (git-ignored). Renders stay out of git.

## A scene
`studio/scenes/<name>.js` exports `build(canvas)` → `{duration, fps, draw(t)}`, optionally `QA()`. Use `_template.js` only for smoke tests; the full example is `demo_warehouse.js` (set, hero walk with detour, FX, five shots, gold hero landing, QA).

| Module | What |
|---|---|
| `core.js` | `studio(canvas,{fov,shadows})` → `{renderer,scene,cam,set(post),frame(t)}`. Post: `focus, aperture, ink, glow, vignette, grain, flash, zoomBlur, lift, gain`. Helpers `v, smooth, smoother, rng, noise1` |
| `world.js` | collision world: `addBox`, `addCylinder`, `addMesh`; `pushOut`, `pushRoot`, `trace`, `clampCamera`, `checkPath`, `detour`, `allow/disallow` (declared contact), `audit` |
| `camera.js` | `rig(S,world,shots,{impacts,avoid})`: shots `{name,t0,t1,pos,aim,lens(mm),roll,drift,ease,focus,aperture}`; keys are Catmull-Rom or `(u,t)` functions; impact shake |
| `qa.js` | `sweep(...)` → `BODY_IN_SOLID`, `BODY_IN_BODY`, `FLOOR`, `CAM` |
| `cast/hero.js` | `createHero(parent,{tone:'black', body:'slim'|default, face:'D', …})` → `pose(P,world)`; the pose clears limbs from solids (root push, knee/elbow swing, sole lift) |
| `cast/poses.js`, `cast/gait.js` | `stand`, `aimHead`, `blendPose`; `pathThrough`, `travel`, `walk` (planted feet), `strikes` |
| `cast/human.js` | realistic human cast on the hero rig: `createVale(parent,{torn})` (Dorian Vale's body, 1.93 m, long coat, wine lining) and `createAlden(parent)` (1.88 m, ivory coat, sash, half cape). Own head shape with live expressions (`face`: shock, smile, sad, angry, squint, talk, pain, strain, confused, calm, cold, frown, split, look), hair shells, a coat skirt that drapes over the posed legs every frame (front split, back vent, floor pooling), hands with per-finger curl (`curl:[thumb,index,middle,ring,little]`, `spin`). Extra pose fields: `coat:{swing,flutter}`. Sheet: `scenes/vb_sheet.js` |
| `cast/goldhero.js`, `cast/sculpt.js` | golden superhero: real 3D sculpted head with ink strokes on it, cape |
| `cast/extras.js` | crowd and minor people as real 3D humans (bible §2.11): `createExtra(parent,{preset,seed,…})` → `{H, act(name,t,{x,z,yaw,floor,k,target},world), props}`, 14 `EXTRA_PRESETS` (ages incl. a child, builds, six skin tones, hair: crop/side/bald ring/bob/long/ponytail/bun/puff/cap, outfits coat/jacket/hoodie/apron/raincoat, props phone/umbrella/sign); actions idle, cheer, point, film_phone, duck, cover_head, scream, shield_child; real heights (uniform rig scale, poses in scaled space). `crowdLOD(parent,seats,{seed})` → instanced far rows. Sheet: `scenes/vb_extras_sheet.js` |
| `cast/toon.js` | `cel` material, faces, `LIGHT` (key, scene rim), `finish` (ink hulls), `lightFrame` |
| `sets/rooms.js` | `room(scene,world,{type:'apartment'|'warehouse',seed,time})` → furnished set with every solid registered, `anchors`, `walkable`, `update(t)` (needs `shadows:true`) |
| `sets/plaza.js` | `plaza(scene,world,{seed,camera})` → night rain plaza (villain_body): tower block with the giant LED screen as a separate object (`screen.root` to tear off and move, `setFace('wanted'\|'most_dangerous'\|'news'\|fn)`, `crack(k,u,v)`, `torn(k)` cables, `sync()` collider), second street screen `screen2`, fountain with jets, sodium lampposts, stage, two stands + standing row: the near rows are real 3D extras (`o.nearExtras`, default 30), the rest `crowdLOD`; `set({crowd, crowdAct})` (energy; a big beat such as 'duck'), `extras`, café fronts with tables and chairs, news van (turning dish, monitors), 3 liftable `cars` (+ `sync()`) and parked cars, flags, steam vents, news `drones`, two skyline layers, clouds with distant lightning, rain around the camera and puddle ripples; `anchors` (valeCatch, aldenFloat, aldenWall, skid0/1, …), `update(t,cam)`. Test: `scenes/vb_plaza_test.js` |
| `fx/rain.js` | `rain(scene,{area:Box3,density,seed,wind,puddles:[{p,r}],edges:[{a,b,rate,floor}]})` → cel rain: streaks at three depths (far fills `area`, mid and near follow the camera, never on the lens), floor splashes (crown + ripple), drips from edges; `hang(tFreeze,center,radius,k)` freezes drops near a point and bends them into a ring (call every frame), `lift(k)` raises puddle water as hanging drops; `update(t,cam)`. Test: `scenes/vb_rain_test.js` |
| `sets/laundromat.js` | `laundromat(scene,world,{seed,camera})` → Pell Street laundromat (villain_body): two rows of dryers with turning drums, washers, folding counter with a cape stack, cape rack on wheels with TOWER ORDER tags (`set({rack,rackSpeed})` pushes it, capes sway), steam press, corner TV playing a gala, vending machine, chairs, posters, cat clock, tube lights (one flickers), ceiling fan, rainy window with the street, a passing car and the hero tower far away; `anchors`, `capeMat`, `update(t,cam)` |
| `sets/alley.js` | `alley(scene,world,{seed,camera})` → alley behind the bakery + its street mouth (villain_body): brick walls, dumpster with a liftable lid, puddles (lift via fx/rain), steaming grate, fire escape, pipes with drips, bakery door with a flickering sign, bins, bags, crates, a cat, tyre marks; street with sodium lamps, traffic light, passing cars, shop fronts; `set({lid,lift,tyres,tail,cat})`, `anchors` (valeSeat, dumpster, mouth, kerb, corner), `update(t,cam)` |
| `sets/vehicles.js` | `vehicle(parent,kind,{color,seed,livery,lights})` → real cars (sedan, hatch, suv, taxi, van, news_van; profile with wheel arches, tumblehome greenhouse, glass, pillars, seams, handles, mirrors, grille, lights, plates, wipers, five-spoke wheels) and a hollow city bus (seats, poles, cab, destination board); `setLights(k)`, `roll(dist)`; every mesh is a direct child of root and none crosses x = 0, so `splitHalves(car)` (or a scene) cuts a car in two. Used by plaza, alley, downtown, laundromat. Sheet: `scenes/vb_vehicles_sheet.js` |
| `sets/buildings.js` | `building(parent,world,{min,max,faces,seed,style,floorH,bayW,base,shops,lit,night,mode,crown,id})` → real facades (user: nothing simplified): windows with jambs standing proud, frames, sills, lit interiors with blinds (some switch over time), floor ledges, pilasters, cornice and parapet; shop fronts (lit interior, mullions, glass, sign board, awning); rooftop HVAC, water tank, antenna beacon; `mode:'far'` for skylines (massing, setbacks, crowns, window rows). Styles brick/stone/concrete/glass. Used by plaza, downtown, alley, hero tower, laundromat, penthouse. Sheet: `scenes/vb_buildings_sheet.js` |
| `sets/sky.js` | `sky(parent,{preset,seed,rMin,rMax,count,sunDir,drift,bolts,ground,groundY})` → `{root,dome,clouds,flash,update(t,cam)}`. Presets `night_storm` (dense deck, branched 3D lightning lighting the bellies), `night_clear` (stars, moon), `day_overcast`, `day`, `dawn` (sun disc + glow). Real 3D cloud volumes, a vertex-graded dome that follows the camera, a hazed ground ring under far buildings. Sheet: `scenes/vb_sky_sheet.js` |
| `sets/props.js` | real props (user: nothing simplified): `drone`, `helicopter`, `tree`, `pigeons` (flapping wings, scatter), `cat`, `binBag`, `bottle`, `phone` (call UI with a timer, `setScreen(t)`), `note` (folded paper with handwriting, `unfold(k)`) |
| `sets/bedroom.js` | `bedroom(scene,world,{seed})` → Kirito's tiny bedroom at night (villain_body c02): bed, shelf with the slidable `cup`, desk lamp, curtain cloth, clock, laundry pile, posters, window to a brick wall with a neighbour's window; `set({lamp,neighbour,phone})` |
| `sets/penthouse.js` | `penthouse(scene,world,{seed,mirror})` → Vale's 60th-floor bedroom at dawn + marble bathroom (villain_body c02): glass wall over a dawn city 190 m below, silk `sheet` grid (`set({float})`), the `coat` on a chair, real `mirror` (Reflector), door frame 1.95 m |
| `sets/downtown.js` | `downtown(scene,world,{seed,camera})` → six-lane avenue (villain_body c02/c03): coffee `cart` + steam, giant `screen` (`set({screen})` banner), traffic both ways, parked bus with seats, bus stop, pedestrians (crowdLOD), pigeons, flags, traffic lights, the hero tower at the end |
| `sets/herotower.js` | `herotower(scene,world,{seed,camera})` → hero tower exterior (villain_body c02/c03): ivory spire, silver crest, laurel banners, 12 steps (`floorAt(x,z)`), fountain, statue with a cloth cape, tourists, drones, pigeons (`set({scatter})`). Test of all four: `scenes/vb_c02_sets.js` |
| `fx/toonfx.js` | `smokePuffs`, `smokeColumn`, `fire`, `dustBurst`, `motes`, `sparks`, `lightShaft` |
| `fx/vbfx.js` | fight FX (villain_body): `iceFist`, `debris` (low-poly, ink, bounce), `lightning` (branching arcs, 3 frames), `shell` (gravity bubble: fresnel edge, ripple rings from hits, flicker), `hitSparks`, `shockRings`, `trenches` (skid grooves), `drops` (hanging rain bent into a ring), `waterSheet`; HUD on a 2D canvas over the frame: `hud(S)`, `odometer`, `liveOverlay`, `scope`, `speedLines` (parallel/radial), `chalkLine/Arrow/Text`, `vhs`, `card`, `impactLines`, `toScreen` |

## The hero
Black stickman (user, 2026-12-18): `createHero(scene,{tone:'black',hoodie:true})`: sphere head with face K (light-blue eyes with a bolt highlight, bean brows, the original Descent mouth; a blink is a plain white lid line), bolt mark, purple hoodie (hood, drawstrings, kangaroo pocket, ribbed waistband and cuffs), shorts, white shoes. Without `hoodie` he wears the 417 T-shirt. `body:'slim'` is the thin build. Do not change his look without asking.

Face styles (`cast/toon.js`, option `face`): K (default), D (the original Descent face), E–J (alternatives, see `scenes/face_styles.js`). Face uniforms: `blink, smile, sad, squint` (serious), `angry, shock, talk, look`. Expression test: `scenes/face_clip.js`.

## Rules (no clipping, ever)
- Register every wall, floor and prop in the `World` (sets do it themselves).
- Walk paths go through `world.checkPath` / `detour`; never key a body into a solid.
- The camera goes through `clampCamera` (the rig does it): it swings around the subject or pulls in, never sits inside a wall or a body.
- Contact on purpose (a grab, a hit, a wall-break) is declared with `world.allow`.
- Run `--qa` before every render. Render nothing with `BODY_IN_SOLID`, `BODY_IN_BODY` or `FLOOR`.
