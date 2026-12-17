
## 2026-12-17: depth of field, blur only BEHIND the focus (user: "этот блюр убери, лучше блюрить сзади")
`postprocessing/composer417dof.js` computes `coc = aperture * abs(1/focus - 1/z) * h`, so it blurs in front of the focus as much as behind it.
The user wants faces and anything in front of them sharp, and only the background soft. Request: an option `dof.backOnly: true` (or the
default for monk_crush) that uses `max(0, 1/focus - 1/z)` (zero CoC for z < focus). Until then monk_c07 focuses on the nearest face in frame
(its front surface), so the symmetric blur only reaches things behind it; props between the lens and the faces can still go soft.
