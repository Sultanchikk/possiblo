# Requests from c05-tartarus (chunk c05)

1. **Kirito `build: 'toned'` in `characters/kirito_jumpsuit417.js`** (lead-owned). CURRENT.md: slim -> toned from c05_s061 -> athletic from c07.
   The file only knows `slim` and the default (athletic). c05 uses the default build with `wear: .5` for s061-s070 as a stand-in.
   Proposal: a `toned` value that blends the slim and athletic torso/arm shapes at ~0.5 (one parameter `k` in the chest bend and the arm radii).
