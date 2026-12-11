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
