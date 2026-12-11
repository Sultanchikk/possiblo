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

## 6. Handover to ch-C (open weak spots and next steps, 2026-12-11)
State: c12 and c13 fully built on the shared sets; c12 had a 1 fps check of the whole video and one frame-critic round, and its fixes are in. c13 has had one round of fixes on stills, but no frame critic yet.
**c12 (`scenes/c12.js`)**
- Vey's summit bust (vey_human x1.15 in the basalt shader, a collar of rocks) reads as a small statue on the rock, not as a face set into a 30 m hill. Next step: a bigger face sunk deeper into the rock, or more collar rocks.
- s016 (the climb crane) is small and dark; s028 (the dawn top-down) is still dim. In s028 Vey's head, now human and black, can read as a second Kirito.
- Kirito's two glass fingers can read as a teal mitten in the joined-hands inserts (s023b, s025).
- The s030 hand cover works but is busy (Kirito's sleeve crosses the frame).
- s003 and s004 were fixed after the last video: the crack goes dark near the summit, and a real stone hand with fingers lies in the water. Check them on stills.
- Next: run a frame-critic round 2 on full-size stills of every sub-shot (shot list = `SHOTS`).
**c13 (`scenes/c13.js`, DUR 51.1 incl. the 6 s end card)**
- The objects of the three sets (forge, town, river) switch per shot. Some set parts created after the build floated into other shots (rocks in the sky in the river shot s004). The fix that adds lazily created parts to their set (`KNOWN`) is in, but is not verified on stills yet. Check s001, s002 and s004 first.
- Fix the hill kids shot (s005): it is now a silhouette at the summit against the sky, not a low angle.
- In s009 Vey is seen from behind at the bellows (his face does not read), and the child is barely visible.
- s007 (the track along the crack) is static and close; the crack line could be stronger.
- s016 is a shaky medium with sparks: OK. In s017 the quench steam is weak.
- In s029 Lilia's laugh is partly hidden behind Kirito.
- Next: a frame critic on all sub-shot stills, fixes, then stills only (user rule).
