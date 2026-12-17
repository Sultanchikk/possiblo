# Requests from helper 1 (branch claude/monk-c01-cast) to the lead

1. **Robe417 skirt shows its inside material from the front** (src/animation/Robe417.js). On a yellow raincoat built with robe417 the skirt below
   the belt rendered in the `inside` colour (#5d626c default) when seen from the front, the torso in `base`. On grey robes it is invisible because
   both greys are close. Likely the skirt grid winding (outward normals point in), so the BackSide `clothIn` copy is what we see. Workaround in
   characters/yuna.js (city raincoat): `inside` set to a darker yellow. Please check the winding in robeGrid417 for the skirt.
