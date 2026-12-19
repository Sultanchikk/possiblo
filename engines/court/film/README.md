# Court film engine (PixiJS + Rive)

The film engine of the Court line (user, 2026-12-19): 2D, every character a stickman in the Court look
(`../promenade/rig.js`, `../court.js` are the style reference), PixiJS v8 for drawing, Rive for authored
fight/hero animations when `.riv` files exist. Renders headless in Chromium (software WebGL).

## Run
    npm ci                                   # in this folder (pixi.js, @rive-app/canvas)
    node render.mjs <scene> --stills <dir> 0 1.5 3       # stills at times in seconds
    node render.mjs <scene> --video out.mp4 [--from a --to b]

## Coordinates
- Frame 1920x1080. World units are pixels of the action plane at zoom 1.
- **Ground line y = 0** on the action plane; characters stand with their feet at y = 0. Up is negative y.
- **1 m = 240 px** on the action plane (Vale 1.93 m = 463 px, Kirito 1.75 m = 420 px).
- Camera `stage.cam = {x, y, zoom, rot, shake}`; default framing for a full-body shot: `cam.y = -330`.
- Parallax: `stage.layer(name, depth)`. depth 1 = action plane, 0 = infinitely far (sky), 0.2-0.8 = mid/far,
  > 1 = foreground passing in front of the camera. Each layer is scaled and shifted by the camera by its depth.

## Modules
| Folder | What | Contract |
|---|---|---|
| `lib/core.js` | boot, stage, camera, eased keys `C.key(t, [[t, v, ease]])`, noise, loader | lead only |
| `cast/` | stickman rig and every character | `Court.cast.<id>(stage, layer, opts) → actor` |
| `sets/<name>.js` | one set per file | `Court.sets.<name>(stage, opts) → {update(t), ground, anchors}`; creates its own layers with `stage.layer()`; `update(t)` animates its living background (time in seconds, deterministic: same t, same picture) |
| `fx/<name>.js` | effects | `Court.fx.<name>(layer, opts) → {update(t)}` |
| `fx/powers.js` | powers and elements (villain_body): ice fist, lightning, fire, wind, stone slabs, gravity shell + ripple (DisplacementFilter), lift, hanging drops, dust ring, black dot, rain with bending, screen cracks | `Court.fx.powers(layer,{refract,under})` → `.iceFist({...})…`, `update(t)`; test `scenes/vb_powers_test.js` |
| `scenes/<name>.js` | one scene or chunk | `Court.scene({duration, fps, includes:[files], build(ctx), draw(t, ctx)})` |

Rules: deterministic by time (never `Math.random()`, use `C.rand(seed)` / `C.noise(t)`); no linear motion between
keys (`C.key` eases); nothing passes through anything; every set has ≥ 5 parallax layers and ≥ 3 moving things.

## Rive
`@rive-app/canvas` is installed. A `.riv` file is authored in the Rive editor (rive.app); the runtime plays its
state machines. Put files in `rive/` and draw them into a canvas that becomes a Pixi texture.

## In-world pictures are photos of the real cast (user rule, 2026-12-19)
Every picture of a character inside a scene (news screens, newspapers, posters, phones, photos, TV) is made with
`C.cast.photo(l=>C.cast.<id>(l,costume), {w,h,pose,extra,scale,head,res})`, which renders the actual rig into a texture.
Never paint a separate likeness: when a character's look changes, every picture of them changes with it.
A set that shows a character's picture requires the cast files in the scene's `includes` and throws if they are missing
(`sets/plaza_night.js` news screens are the example).

## Post chain and camera (user rule, 2026-12-19: "графика должна быть прям мощная")
Every film scene ends with the post chain and moves its camera with the shot rig; no static far shots in fights.
- `lib/post.js`: `const post=C.post(stage,{})` in `build`, `post.update(t)` at the end of `draw`. Adds bloom on lights and screens,
  a colour grade, a soft vignette. Impact: `post.kick(t0,k,[x,y])` (RGB split, zoom blur, shockwave, 2-4 frames).
  Whip pan: `post.speed(t0,t1,[dx,dy])` (motion blur). Light shafts: `post.rays`. Needs `pixi-filters` (loaded in `index.html`).
- `lib/shotcam.js`: `C.shot.frame(actors,{size})` frames actors (`full|medium|close|face`); `C.shot.rig(stage,plan)` is a damped
  spring camera with handheld drift, `hit()` shake and `cut()`. The fight grammar is in `DIRECTING.md`.

## Cars: `props/cars.js` (`Court.lib.cars`)
Original body types only (no real models, badges or logos): `sedan, hatch, suv, taxi, pickup, van, newsvan, bus` (`C.lib.cars.types`).
Each car is a small orthographic 3D model in metres (lofted profile, wheel arches, greenhouse with tumblehome, mirrors, racks),
cel-shaded with ink silhouette and the warm rim, glass with interior and driver, plates, wet reflection and contact shadow.
- `const car=C.lib.cars.make(layer,{type,col,view:'side'|'front34'|'rear34',dir:±1,scale:240*layer.depth,seed,night:true,plate,
  lights,driver,wet,livery(c,m),livery2(c,m),key})` → `{container, update(t,{speed,dist,brake,indicator,lights,dome}), wheels, lamps,
  size:{L,H,W,Lpx,Hpx}, P(X,Y,Z), planeMatrix(f), layers:{ground,body,wheels,fx}}`. Origin is the ground point under the car centre.
- Move the container yourself; pass `dist` (metres travelled, eased or constant-speed) so the wheels roll, `brake` 0..1 for brake lights,
  `indicator:-1|1|2` (2 = hazards). Textures are cached per look, so many cars cost little.
- Test sheet: `scenes/cars_sheet.js`. Sets that use cars (`plaza_night`, `street_night`, `laundromat_pell`, `alley_bakery`) need
  `props/cars.js` in the scene `includes` and throw without it.

## Volume on everything except characters (user rule, 2026-12-19)
Every object has volume (top/side planes, reveals, cylinders, ambient occlusion); stickmen, `K.stick` and `K.crowdTex` stay flat 2D.
Kit helpers (`sets/kit.js`, Canvas2D inside `K.paint`): `K.vbox` (box with front/top/side), `K.vcyl` (shaded cylinder),
`K.vtube` (tube between two points), `K.ledge`, `K.pilaster`, `K.recess`, `K.reveal` (window/door reveal), `K.ao`, `K.volumize`;
`K.windows(...,{reveal:true})` gives every window a reveal.

## Camera angles are drawn, never warped (user rule, 2026-12-19)
Low, high, overhead and tilting shots feel 3D but every frame is drawn flat at its own angle; no keystone or warp
filter ever touches a character.
- Rig: `p.pitch` in any pose (`>0` camera looks up: longer legs, smaller head, chin shows; `<0` looks down: bigger
  head, more crown, shorter legs; `<=-.92` the straight top view `drawTop`). A lying actor seen from above is the
  side drawing laid on the ground (rotate `actor.root`).
- `lib/persp.js`: `C.persp.cam({x,y,z,pitch,yaw,f})` projects metres to the screen; `C.persp.place(actor,cam,[x,0,z])`
  sets the actor's screen position, scale and rig pitch. Animate the camera per frame for cranes and tilts.
- `sets/plaza_tilt.js`: the plaza as a 3D layout redrawn every frame (towers with recessed lit windows, slabs, lamps,
  banners). `sets/plaza_angles.js`: fixed plates (`plaza_low`, `plaza_top`) and `C.frame.live` (news-cam overlay).
