# Impact • Descent production reference

## Impact • перенос движения на другого персонажа

У супергероя один источник времени в beats.mjs. Корпус и золотые швы в guard.mjs гнутся вместе вокруг талии. Плечи, шея, таз, колени и кисти получают разные по времени импульсы из response.mjs. Удар по эмблеме остаётся виден и после перемотки. Пыль от дерева и пола создаёт powder() в pyro.mjs. Для чистого стекла используйте мелкую взвесь и осколки. При контакте с кладкой задайте отдельный источник в месте разрушения материала.

Для нового персонажа с костями Three.js используйте humanoid.mjs. Соберите таблицу костей один раз. Допускается риг из групп Object3D. В исходной позе руки направлены вниз. Координаты управляющих углов соответствуют локальной системе +Y вниз, +Z вперёд. Для другого расположения осей задайте локальный кватернион преобразования для каждой кости в axes. Проверьте знаком сгибания колена и локтя в профиль. Не полагайтесь на имена костей импортированной модели.

```js
import {bindHumanoid} from './humanoid.mjs'
const layer=bindHumanoid({
  spine, neck,
  Larm,Lforearm,Lhand,Lthigh,Lshin,
  Rarm,Rforearm,Rhand,Rthigh,Rshin
}, axes)
const contacts={hit:609/60, glass:640/60, desk:694/60, land:718/60}
function drawAt(seconds){
  layer.reset()
  // Для анимированной базы сначала выставьте исходную позу из клипа
  // на этом времени, затем вызовите layer.capture().
  const pose=layer.apply(seconds,contacts,{side:1,power:1,weight:1})
  updateDamage(pose.mark)
}
```

Для отсутствующего промежуточного контакта задайте время за пределами сцены. Зеркальный акцент выбирается через side равный −1. Начинайте с power между 0,6 и 1. Параметр weight от 0 до 1 регулирует вклад всей позы. Перенос корня, габариты, длины костей, след на материале, ткань, IK и опору на пол настройте под конкретную модель. Для героя с отдельной геометрией на каждый сегмент используйте образец guard.mjs. Не применяйте оба способа одновременно.

Проверяйте кадры 609, 619, 625, 644, 658, 704, 718, 761 и 862 в профиль и с рабочей камеры. Корпус начинает движение раньше коленей. В точке контакта с полом проверяйте геометрию целиком, затем сверяйте положение головы, рук и стоп. Прогоните npm test и обратную перемотку. Тест posecheck.mjs проверяет текущего супергероя и отдельный набор костей Three.js. Он не проверяет автоматически любую импортированную модель.

Use this scene as a working example for later scenes. Keep the same character identity, time sampling and contact logic while changing locations, action, staging and shot lengths. Read the parent Descent studio documentation when working in Possiblo.

## Run the benchmark

From the standalone package run `npm ci`, `npm test` and `npm run remotion -- 311 312 551 608 647 662 699 821`. In Descent, from engines/descent, use `node studio/build.mjs lance`, `node studio/render.cjs lance --qa` and `node studio/render.cjs lance --stills output 5.183333 5.2 9.183333 10.133333 10.783333 11.033333 11.65 13.683333`. The standalone reference folder includes stills and a contact sheet. Compare them at full size and then at phone width.

The original branch was claude/optimistic-feynman-1z6xud at fbbafac5001e22c6081a43c8a011920ec82d42e0. Studio uses its own cast/toon.js through a re-export. Standalone toon.mjs is a verified copy of that shader. Its Git blob is 45affee9eb895ef56e1dc8e86ba6b9721e9cde4c.

## Keep the character recognisable

- The only illustrated actor is 417 on ordinary shots. hero417.js draws him on a transparent depth-tested plane. Sample the same wrist, shoulder and ankle targets as the prop logic. Keep the slim silhouette and black palette.
- Close portraits use a spherical mesh with the actual Descent cel material. Use PORTRAIT, FACE_K and BOLT, lit #3c3a53, shadow #131222 and faceInk #f6f4ff. Use the shader uniforms for expression, gaze, blink and speech. Keep head coordinates normalised. The parent uses downward screen Y, so the sphere compensates with negative Y scale. A second set of eyes or eyebrows will break identity.
- Other actors use 3D geometry throughout. guard.mjs has jaw, eye, brow, hair and costume surfaces. Light and silhouette must still work at profile and from the rear.
- The grip insert is a dedicated 3D rig. The tube mesh belongs to the scene, outside the hand rig. Apply its deformation by absolute time. One place owns diameter, offset and rolled edges. Check the two framing states at 311 and 312 together.

## Build a new shot

1. Create a separate scene module. Reuse the existing setup and lens entry points. Choose dimensions in metres, 60 fps, integer frame IDs, and a single source of beat times. Sample time explicitly in every update. Initialise each particle system with its own seed.
2. Block the nearest floor, obstacle, exit portal and landing path before drawing architecture. Decide where the hero plants a foot and how far a wrist can reach. Use rig.mjs for constrained two-link targets. Clamp unreachable goals and move the actor to restore contact. The current test fails on an unresolved miss.
3. Use the contact world position to drive camera impulse, particles, audio and prop detachment. Sample the character trajectory on either side of a cut. Test at least one frame on each side and interleave earlier frames during review.
4. Set a clear exposure hierarchy. Preserve a dark value behind a bright actor, a brighter rim behind 417, a legible eye highlight, and visible foot contact. Read mesh.mjs, finish.mjs and lens.mjs. Use cool reflected light on wet pavement, localized amber practicals and a separate mid-distance architectural layer. The camera should see parallax in the closest details. Verify the result without particles.
5. Keep the release pose and contact silhouette sharp. In Breach, lens.mjs combines a full-resolution colour and depth pass, 320×180 highlight sampling, 12 taps for focus and peripheral motion, brief ink inversions and final colour grading. Set focus from actual camera-to-subject distance for each cut. Check for residue from earlier smoke emitters after a cut. Inspect the ungraded image if areas blow out.
6. On an impact, distinguish the contact drawing, compression, release, delayed heavy pieces, then fine dust and settling. Use wake.mjs for delayed space curves and pyro.mjs for bounded, seeded particle volumes. Its arguments are elapsed seconds, origin, scale, X direction and optical density. For a different floor height replace the floor selection in pyro.mjs. The actor must be readable as the cloud rolls past. Stage sound independently for initial contact, material failure, floor and settling.
7. Break real geometry. city.mjs leaves an aperture. fracture.mjs owns the intact panel, crack faces, moving pieces and folding frame. atrium.mjs supplies visible space behind it. Place the interior camera on the exit side before the actor enters the room. Verify that the camera sees through the opening, that the panel cannot reappear and that the hero cannot return to the street unintentionally.
8. Render the whole shot and watch it at normal speed. Inspect impact windows at quarter speed using the preview. Read the validation scope below. Export the film, source, review frames and QA log together.

## Acceptance examples for this scene

| Frame | Evidence |
|---|---|
| 47 | Hair and face geometry separate from the halo and curtain wall |
| 226 | Fingertips wrap behind the compressed tube |
| 311, 312 | Same dent between two hands across the dimensional cut |
| 407–410 | Right-hand release, no shaft attached to the retreating wrist |
| 449 | Separate car silhouettes, lift, surface spray and passing steel |
| 551 | FACE_K eyes and brows visible without smoke |
| 608–613 | Shaft reaches the emblem, hit-stop, independent recoil |
| 637, 647 | Travel to wall followed by panel failure and bent framing |
| 662, 681 | Interior reverse angle, backing wall removed, clear depth |
| 694–711 | Second contact with the console and scattered fragments |
| 718–749 | Landing and decelerating slide, low dust |
| 821, 863 | Rest pose holds. Debris and haze settle |

## Limits of validation

The checks measure rig distances, representative digit depths, tube deformation and identity, the chest proxy trajectory, fracture reset, portal crossing and the rendered media. The hero's body and cape, the cars, shock and debris follow authored motion. No general collision solver guarantees contact for arbitrary new geometry. Re-run the tests and examine any changed pose in the new scene. The current score thresholds are local to this scene.
