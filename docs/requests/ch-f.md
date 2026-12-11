# Requests from ch-f (c12, c13) for the lead

## 1. Core: world targets for Kirito's hands and foot heights (`core/engine.js` `rig()`)
c12 and c13 wrap `rig` in the scene (`scenes/c12.js`, search `KX`): after the core rig, a hand can be pulled to a world point (`KX.ht.L/R = (t, J) => [V3 wrist target, weight]`, arm re-solved with `ik`) and a foot can be lifted with pose fields `LFz / RFz` (leg re-solved). The cast rig already has both (`CK.hold`, `LFz`). Needed for: palm on a cheek, holding Lilia's hand, standing on uneven rock, climbing. Proposal: move the wrapper into `rig()` (same names), then the scenes drop their copy.

## 2. Core: `kVis`-safe visibility for Kirito
Setting every `KC.o` part visible (a common scene helper) also shows the glove cuffs (`gcfL/R`), nails and `smear` that `setBare` / `poseChar` had hidden: a white cuff blob appears on a bare hand. Scenes now call `setBare` again after. Proposal: a core `kirVisible(ch, v)` that respects bare state, smear and `K_BAND`.

## 3. Kirito's marks (shots/BIBLE.md) are not in the core
c12/c13 build them in the scene: glass fingers (ring + little finger) and a glass nail on the left hand, brass freckle on the left wrist, rubber knuckle, the pushed-up right sleeve with the silver-black crack line knuckle to elbow (`marks()` in `scenes/c12.js`, `kPose()` in `scenes/c13.js`). Not done: the steel left shoulder and the tungsten stripe on the ribs (under the hoodie; the hoodie would need a torn shoulder). Proposal: a shared `lib/kmarks.js` with an age/chunk switch so every chunk shows the same marks.

## 4. Continuity notes for the lead (staging decisions in c12)
- c12 puts Kirito **on the bridge deck** (by the west parapet, over the water) when Lilia brings him back (s010) and when he drops the hammer (s013): the hammer has to fall into the river, and Lilia is "on the bridge". The shot note said "bank end of the bridge"; c11 should end with him on the riverbank or walking up to the bridge.
- The cooled giant (the hill) is the `CK.lavaGiant` rig posed slumped west of the bridge at (-17.6, 3.2), sunk to the hips, with the set's blob hill hidden; Vey's own stone face (vey_human x1.15 in a basalt shader) sits on the top of his back. c13 re-poses the same giant with moss. If c11 shows him falling into the river, the final position should match this one.
- The touch rings in c12 follow Lilia's count: "One" 34.62, "Two" 48.98, "Three" 50.2 (chunk time).
- Sound cues for the mix are in `window.CUES` of each scene (touch ticks, hammer splash, glove, quench hiss, button click, end card).

## 5. c13 ends with the end card
`scenes/c13.js` has `DUR = 51.1`: the chunk's 45.08 s plus a 6 s `FX.endCard` (next film: "What If You Were the Strongest but Pretended to Be the Weakest?").
