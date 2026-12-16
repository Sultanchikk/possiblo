# Thumbnail style (every film)

The user chose this look on 2026-12-12 for the loyalty_meter thumbnail; every next thumbnail uses it. Thumbnails are made with an image model (ChatGPT, also the free tier) from the prompt template below. Speak Russian to the user; prompts stay in English.

## 1. Drawing style (paste this block into every prompt)
User 2026-12-16: the anime look below replaces the soft pastel look of 2026-12-12 for every thumbnail.
```
Art style (very important):
- Sleek moody anime-style digital illustration.
- Clean thin lineart.
- Smooth soft shading with subtle gradients, glossy highlights.
- Cinematic rim light, high contrast.
- Readable at small size.
- No 3D, no realism.
```
Described in words on purpose: the user's style references were third-party fan art of a known character, so they are not in the repo. Never name or copy a character, game or artist in a prompt; describe the look only.

## 2. Characters (keep their designs exactly; Kirito is the user's own design, see `docs/STYLE.md`)
```
- THE BOY (Kirito) (user 2026-12-16: this description is the one for every thumbnail): a tall, slim, elegant stickman boy. He has long slender limbs and narrow shoulders, a smooth glossy black head shaped like a slightly tall egg, and a small pink star-shaped plaster on his cheek. He wears a fitted purple hoodie with a small yellow star on the chest (or the film's costume for the place: e.g. a grey prison jumpsuit "417"). FACE: no nose, no ears. Narrow, sharp, half-lidded eyes that glow pale silver-white, with small grey irises and a heavy upper lid. The mouth is a thin pale-silver line that only appears when he shows emotion: a short, crooked one-sided smirk by default, or a small sharp-cornered open slit lined with a faint glow in shock. A calm, clever, slightly dangerous look.
- THE GIRL (Mira, loyalty_meter): same round black head, short brown hair with a small ponytail, white eyes with lashes, pink blush. Trendy Gen-Z clothes: cropped oversized mustard-yellow hoodie, baggy blue jeans, white sneakers.
```
Other characters: same round black head, one clear clothing idea each (e.g. Dax: messy dark hair, black bomber jacket). Give every extra character a place in the frame AND an action, or the free model drops them.

## 3. Composition rules (what makes a thumbnail work)
0. **Pose and place are free** (user 2026-12-16): Kirito is not locked to one pose or one side of the frame and the thumbnail need not centre on him; most often he is on the left, but the film's best moment decides.
1. **One action tells the whole premise.** The viewer must understand the film's "what if" in half a second without the title. A bare number or object means nothing to a stranger: show it in a familiar form (a video-game health bar with a label, e.g. "LOYALTY 41%") and show the action that changes it (she secretly passes a note to another guy while hugging her boyfriend → the bar cracks and drops).
2. **Warm lie vs cold truth.** A sharp diagonal light split: the warm, loving side (golden, pink) against a harsh cold light (icy blue or alarm red) on the face of the one who sees the truth.
3. **Faces large, emotions readable:** wide shocked eyes, tiny pupils, a sweat drop; a sweet closed-eye smile with blush.
4. **Background with concrete details, kept blurry:** e.g. a cozy snowy street at night, glowing shop windows, old street lamps with halos, string lights, big soft snowflakes. Never just "a city".
5. **Text: 1–2 words max, only inside the picture** (the label on the meter). No headline text.
6. **Check at thumbnail size** (about 200 px wide): the label and the main face must still read.
7. **Honesty:** a thumbnail may tease the premise the hero believes, but say to the user when a thumbnail shows something the film does not (clickbait costs trust and retention).

## 4. Prompt template
```
Draw a YouTube thumbnail, wide 16:9.

<1. art style block>

Background (draw it carefully):
- <place, time, weather>
- <3-5 concrete glowing details>
- The background is a bit blurry, so the characters stand out.

Characters (<N> people):
1. <NAME> (<position in frame>): <design>
2. ...

Scene:
- <the main action, one sentence per character>
- <the premise object in a familiar form + its change: bar / label / % / cracks / arrow>
- <who sees it, the face, the cold light vs warm light>

Only text in the picture: "<label>" and "<value>".
```

## 5. Working with the free ChatGPT
- Short plain sentences beat long lists.
- If it drops an element, fix it on the same image one step at a time ("Add Dax on the left: …", "Make the background …").
- If the boy's design drifts: "make the boy's head perfectly round and black, like a ball", or attach a frame of Kirito from the film: "match the boy's design to the attached image exactly".
- A style reference image may be attached by the user: "Copy only the drawing style of the attached image (colors, glow, shading). Do not copy the character."
