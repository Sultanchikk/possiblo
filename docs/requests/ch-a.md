# Requests from ch-a (c01, c02) for lead

## 1. New shared file `proto/web3d/lib/kmarks.js` (Kirito's permanent marks + age)
`//#include lib/kmarks.js` after the cast kit. `kmarks(KC, CK, {freckle, glassNail, rubber, bark, steelPatch, steelShoulder, glassFingers, diamond, tungsten, crack, wornGlove})`,
`showMarks(KC, on)`, `poseMarks(KC, t)` after poseChar, `kidScale(KC, home, 0.6, 1.3)` for age 6, `adultScale(KC)`. Every chunk with Kirito should use it (marks per age are in the header).
Uses the core's bare flag `o['gl'+s].userData.bare` (after your setBare change).

## 2. Sets included inside closures
Chunk scenes include each set inside `await (async () => { //#include sets/x.js; ...; return {...} })()` and keep a list of the objects each set added, so several sets live in one page and toggle by visibility (see c01.js `loadSet`). Works with every set as it is.

## 3. Broken on main: `scenes/cast_giant.js`
`for (const k in KC.o) KC.o[k].visible = kv` throws (core `ch.o` had booleans `bareL/bareR`); may be fixed by the core change, not re-checked.

## 4. `tools/share.sh` fails in this cloud session
`HTTP 403: Creating, editing, or deleting releases is not permitted for this session type.` Renders could not be shared from ch-a; the lead renders from main.

## 5. Weak spots left (honest list)
c01: the giant reads as a heap of lumps in wide shots (no clear foot/sole in s002 and s021); OTS s019 does not show the right hand opening/closing; s013 OTS cluttered; roofs crane (s006a) bland, the cat barely visible; Lilia's far road ends in a red void (s020b).
c02: hand-holding inserts are crowded by sleeves; father kneeling glove beat (s034) is a medium, not a finger-by-finger insert; s038 exterior is a painted card seen through the door; montage s035 has spoon/crayon/handle (no cat).

## 6. Handover to ch-B (ch-A shut down 2026-12-11): open weak spots and next steps
Done since the first report: kmarks requests (setSleevesUp, moss, real glass nail, marksFlood); c01 s021 whole giant silhouette; c02 s034 finger-by-finger glove insert; c02 hand inserts show only the two hands (handsOnly()); SMEAR_MIN 9.
c02, from the last critic round (frames every 0.5 s), still to fix:
1. s032 (64.2-66.6) and s038 (73.6-74.4): the front door does not visibly open. DOOR.hinge (c02.js, after loadSet) collects the leaf meshes, but the rotation shows no effect in renders; debug first (log DOOR.hinge.children, check that the leaf meshes really got re-parented). s032 camera also needs to move to the hall (V3(0, 1.6, 1.0) → lever) so the sleeve pushing the handle reads.
2. s038: Lilia (lilia3, s 0.6) is as tall as six-year-old Kirito; set s ≈ 0.48. Her hold target uses kidRightPalm from the standing pose; in walking shots, use KC.o.glR.position after poseKid.
3. Lilia's yellow pyjamas read as brass next to the statue: override spec top/pant with pale blue or pink.
4. s003 (2.95-3.6) POV: black wedge (his raised arm); move the camera back over his shoulder.
5. s004-s006: the fingertip sinks into the lever; raise TOUCH z by ~0.008.
6. s010: the mother never appears in the kitchen doorway; s012a: the cup is never seen falling from her hand.
7. s012b: the father "heaving" is seen from behind; use a 3/4 side shot with the statue in frame.
8. s013a/s016: the queue and the holy-water flick are half blocked by the nearest body; the plunger cup does not show.
9. s008a/s007d: the frozen reach pose reads as a slouch from the wide camera; use the hinge side so the raised arm is clear of the head.
10. s035: the gloved fingers pass through the lever in the handle insert; s037: Lilia's gloves are not visible (check spec gloves / gl.on).
11. s031 garage match cut: the two hands merge into one blob; add a rim light, interlock the fingers.
c01: a second critic round was rendered (stills in the ch-A scratchpad, lost with the session); open spots in section 5 above.
