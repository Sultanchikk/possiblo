# Possiblo 417 scene guide

Work in proto/web3d. For a clean installation run npm ci and npx playwright install chromium from engine3 with Node 24. Install FFmpeg on PATH. See RUSH417.md for film settings.

## Scene assets

Read ASSET_CATALOG.json and its preview images before placing vehicles. Include src/vehicles/Fleet.js once after the engine and use the API below. Example scene in scenes/garage417.js.

```js
const sedan = vehicles.spawn('Atlas_S90', {color:0x30496f,headlights:true})
scene.add(sedan.root)
function sampleCar(t){
  const distance=2*t
  sedan.root.position.set(distance,1,0)
  sedan.drive(distance,.08)
  return sedan.anchor('driver')
}
```

drive updates wheel rotation from absolute travel in metres and front steering in radians. The scene controls root position and heading. World-space handle targets are driver (+Y) and passenger (-Y). Traffic cars default to fixed doors. Set interactive to true for a driver door and front seats. No suspension or traffic simulation.

## Body control

The pose solver runs on the lead character during locomotion. Settings live in AnimeMotionConfig.body. Disable enabled for the original gait. To drive an arm, add a contacts callback to a route after placing the car. The point is a wrist target. Offset it for palm depth and approach from the outside.

```js
route.contacts = (t,J) => ({
  wristR: {point:sedan.anchor('driver'),weight:ease(t,1.0,1.23)}
})
```

For other poses use bodyContacts417(J,targets,AnimeMotionConfig.body) before poseVisual. Optional footL and footR are world ankle points. wristL and wristR each take point and weight. Ensure targets are reachable. Support has priority over hand reach. The solver leaves combat poses alone unless explicitly called. Keep callbacks deterministic for history sampling.

## Checks

```sh
node tests/motion.mjs
node tests/camera.mjs
node render3d.mjs bodyCheck --stills check 0.38
node render3d.mjs clothCheck --stills check 0.55
node render3d.mjs body417 comparison.mp4
node render3d.mjs garage417 --stills garage 0.4 4.5
```

The comparison renders the original on the left and the revised gait on the right. Check console PASS logs and any page errors. The archive already contains all changes. Sequence417.patch is incremental from Interact-417-Source.zip, while 417.patch covers the original engine snapshot.

## Street generator

Use the city include once. It already includes Fleet.js. It provides the city factory after the shared engine loads. See scenes/city417.js for a working example with a pedestrian.

```js
//#include src/city/Street.js
const street = city.createStreet({
  style:'japanese_suburb', length:96, seed:417,
  time:'sunset', traffic:true, detail:'high',
  extras:[{type:'bench',x:2,y:4.86}]
})
scene.add(street.root)
street.lightScene(scene)
street.update(0)
```

Call street.update(t) for absolute seconds on every frame. The sample scales traffic time by 0.78. The default two cars follow straight lanes and loop beyond the ends. They have no pedestrian avoidance or intersection logic. The open pedestrian lane in the example is at y=5.96, z=street.sidewalkHeight. Streets run along X. At 96 metres there are 24 storefronts, one pedestrian crossing and two lanes. Keep custom props away from existing street furniture. Extras use local x and y coordinates, with side defaulting to the sign of y. Available types are tree, lamp, bench and vending.

Set time to day, sunset or night when constructing the block. lightScene sets the background, fog and Z-up lights. Omit this call to keep existing lighting. Use length between 32 and 240 metres, an integer seed and high or low detail. Low skips balcony railings, facade pipes, hanging signs and automatic vending machines. Use Noto Sans CJK JP or another Japanese-capable system font for the shop names.

```sh
node render3d.mjs cityCheck --stills check 1.9
node render3d.mjs city417 sunset.mp4
node render3d.mjs cityNight417 night.mp4 0 99
```

The extracted archive already includes these changes.

## Interiors

Read the interiors list in ASSET_CATALOG.json. Include src/interiors/Rooms.js once after core. See scenes/rooms417.js for a complete actor example.

```js
const room = interiors.createRoom({
  type:'classroom', seed:417, time:'day', detail:'high'
})
scene.add(room.root)
room.root.position.set(2,0,0)
const target = room.anchor('board')
```

Each preset is a 10 by 8 metre open-front film set, with floor at z=0, ceiling at 3.6 and front at y=-4. Place the camera near the open side looking toward +Y. For walking shots, place the actor at y=-0.53 and keep its root between x=-1.7 and x=1.7. Each set includes its lights. Hide inactive room roots to avoid combining lights. Use day, sunset or night, plus low or high detail. The seed controls small variations in decor within a fixed layout. The world anchors are composition targets. They do not add collision bodies or automatic sitting or grasping.

```sh
node render3d.mjs roomsCheck --stills check 0.32 5.52 6.2 11.6 12.25
node render3d.mjs rooms417 Rooms-417.mp4
```

The source archive already contains these changes.

## Interaction tracks

Include src/animation/InteractionTrack.js after src/animation/AnimeMotion.js. The lead in breakoutMotion can temporarily use a deterministic interaction instead of locomotion. Use a dedicated shot-local clock, set routes417.length=0 and AnimeMotionConfig.actors.K.contacts=[] for non-combat study scenes. Bind once per clip, or select a clip per shot before calling pose. Unbind before resuming regular motion.

```js
const release = interactions417.bind(actor,u=>interactions417.sit(u),3)
const pose = motion.pose(actor,localSeconds)
release()
```

All distances are metres. Use a common parent space for the character and targets. For a world-space target call actorParent.worldToLocal(point.clone()). Time u is normalized from 0 through 1. Historical cloth samples use the same callback, so keep it free of side effects.

- sit expects a seat top at z=0.485, facing +X at the origin.
- pickUp(u,point) takes the initial grip point. Once u reaches 0.4, move the prop with the palm and preserve the grip offset. The demo keeps the mug upright.
- openDoor(u,handle) takes the moving handle position at u. The demo computes both the door mesh and target from the same angle function.
- lieDown starts seated. Place the parent on the mattress, with +X toward the foot of the bed.
- enterCar starts beside an open driver door. Align the actor parent with the vehicle root. Use vehicles.spawn('Atlas_S90',{interactive:true}) or Sakura_C11 and call openDoor(1) before entry. openDoor accepts fractions from 0 to 1. anchor('driver') follows the handle and anchor('seat') returns the front seat reference.

The clips use authored dimensions and limb IK. Changing object size or approach direction may require retargeting. They do not plan paths, detect arbitrary mesh collisions or close the car door automatically.

```sh
node render3d.mjs interactionCheck --stills check 2.45 5.1 7.43 11.8 14.92
node render3d.mjs interact417 Interact-417.mp4
```

## SceneScript v1

For an episode with one actor, start with episodes/quiet.json and constrain generated JSON using episodes/SceneScript.schema.json. Use Node 24. The CLI accepts a JSON filename relative to the working directory.

```sh
node tests/sequence.mjs
node render3d.mjs episodes/quiet.json --stills frames 1.5 2.8 5.2
node render3d.mjs episodes/quiet.json Quiet-417.mp4
```

Use positive integer scene lengths in frames at 30 fps. The beats and shots arrays each begin at frame zero and increase strictly within the local scene. A shot cuts the camera only. A new scene resets the local clock. The validator enforces ordering and bounds in addition to schema validation. Use at least 16 frames between beats for a complete asymmetric gesture. Use step 1 for continuous posing, 2 or 3 to hold an acting sample. Set vfx to [] to disable particles.

This adapter supports a single 417 on a standing mark. JSON episodes use the cinematic compositor. Authored JS retains its existing rendering path. No dialogue audio is generated. Keep using the authored JavaScript scenes for vehicle entry, combat, and interaction clips.

### Episode optics
Start from episodes/ink.json. Each scene accepts an optional render object. All controls are numeric. The schema lists their limits.

- band (0.79) controls projected window light intensity. Set it to zero for uniform lighting. period (0.53) controls slat spacing in world units. The cookie is procedural and independent of window geometry.
- threshold (0.495) sets the cel terminator. rim (0.25) controls silhouette highlights. The sunset lighting preset selects terracotta shading.
- ink (0.84) sets depth and normal edges. The actor retains its geometric hull. Props rely on surface edges. Transparent details do not write auxiliary depth.
- bloom (0.32) affects emitters tagged with layers.enable(2) only. Keep layer 0 enabled for normal visibility.
- aperture (0.0012) controls defocus, maxBlur (0.003) caps the UV radius. Wide shots use 29% aperture by default. Override aperture per shot, including zero to disable. Shot focus is positive camera-space distance. Omit it for automatic targeting.
- grain (0.024) and vignette (0.28) run after defocus. Time derives from the frame index for deterministic seeking.

Render with `node render3d.mjs episodes/ink.json Ink-417.mp4`.

### Acting for 417
Use episodes/acting.json for the sharper rendering preset. Its two scenes use the camera cuts in ink.json. Existing explicit optics in other scripts still override the defaults. The procedural cookie affects the room and clothing. Dark skin has an independent two-tone treatment.
Each beat can use neutral, worried, sad or determined. A continuous sad beat lets the tear collect and roll for 65 frames. A new beat resets its age. Gaze, blinks and breathing run on the local clock. Hand arcs and torso follow-through sample the stepped pose clock. Leave 16 frames for the hands to settle. The optional curl and seams are mounted by the JSON adapter. Legacy JS scenes keep the bald head.
Run node tests/acting.mjs and node render3d.mjs episodes/acting.json Acting-417.mp4.

### Section 2 — Articulated Hand Rig & Close-Up Presets
Render episodes/hands.json for a 150-frame example. Use study_hands with HAND_INSERT. Each finger has three articulated segments, the thumb has two plus opposition at the palm. The renderer reconstructs poses from beat time for deterministic frame seeking. Wrist IK targets stay in actor coordinates.

- relaxed, shiver, point and grip are empty-hand presets.
- rub offsets the palms in opposite phases. hold brings a cyan energy sphere into the right palm. It scales with the gesture.
- trace selects a fixed laboratory panel. Pair it with point just before trace to show the reach. Leave 12 frames for the wrist to reach the surface. For a production shot keep this combination on study_hands. Set window.verifyHandContact to true before rendering to check fingertip depth against the panel within 2 mm after the approach.
- These gestures are scoped to scene scripts. They do not simulate arbitrary object physics.

### Section 3 — locations, particles and ink overlays

Use episodes/section3.json as a complete example. Render with `node render3d.mjs episodes/section3.json Section3-417.mp4`. Coordinates are metres in scene space with Z up. Times are local integer frames at 30 fps. Shots do not restart effects.

- industrial uses cold light, two pod rows, projected window shafts and a rough planar mirror. The wall display counts down from RUN 24:00:00. The wide and low presets look along the aisle.
- meadow uses 26,000 GPU-instanced blades, seeded rock formations, layered animated mist and a procedural sky. Use sunset for golden grass and day for green. Set render.band to zero to remove window stripes.
- vfx accepts dust, breath, smoke, debris (including sparks), trail (right wrist), speed (radial streaks), diagram (world-anchored white callout) and embers (includes a small campfire). Remove an entry to disable it. Use [] to turn off all optional FX.
- Set one fxCue per scene. The required at field controls the start of the smoke, debris, ribbon and speed lines. Before that frame the diagram identifies anchor with label. Set origin to position the burst. Without fxCue the second beat triggers the effects, or 40% of the duration for a single beat. The default anchor and origin suit the industrial preset. Use an explicit anchor for other locations.
- The camera presets and fire placement are composed for one standing 417. Fog and light shafts use translucent layers. They do not simulate multiple scattering. The diagram projects into screen space and does not test occlusion.

### Section 4 — SceneScript cameras

Render episodes/cinema.json for the 210-frame example. All six camera presets use actor-local targets. A shot cuts immediately unless whip is specified. Shots use local scene frames and never reset the actor.

- whip on a subsequent shot sets the pan length in frames (3–12). Camera movement and screen-space shutter blur follow the change of view. Leave at least that many frames until the next cut.
- drift scales handheld motion from 0 to 3 (default 1). dash triggers a camera FOV impulse at the cut. It does not move the actor.
- Optional scene impact takes at (frame), hold (2 or 3 frames), direction (nonzero XYZ world vector), and trauma (0–1). Keep the impact and release on the same shot. The visual sample freezes while the camera punches in. Absolute timeline time resumes on release. fxCue controls VFX independently.
- AnimeMotionConfig.camera supplies directional shake, decay, roll, overshoot and zoom settings. The JSON adapter scales zoom relative to each shot lens. The combat controller retains its original focal settings. The low angle uses a damped replay of the shoulder and right wrist target.
