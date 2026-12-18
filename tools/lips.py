# Lip-sync track for the 2D rig: one mouth shape per frame (30 fps), from a voice clip.
# Shapes (hard swaps, like the reference): mm (closed) · eh (small open, teeth) · ah (wide open) · o (round) · oo (small round)
# Level picks how open; spectral centroid picks spread (eh) vs round (o/oo). A shape is held at least 2 frames.
# usage: python3 tools/lips.py film/lines/kirito_03.mp3 engines/descent/studio/scenes/data/lips_kirito_03.json
import sys, json, subprocess, numpy as np
SR, FPS = 16000, 30
src, out = sys.argv[1], sys.argv[2]
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
hop = SR // FPS; n = int(np.ceil(len(x) / hop)); win = np.hanning(hop * 2)
lev, cen = np.zeros(n), np.zeros(n)
freqs = np.fft.rfftfreq(hop * 2, 1 / SR)
for i in range(n):
    seg = x[i * hop: i * hop + hop * 2]
    if len(seg) < hop * 2: seg = np.pad(seg, (0, hop * 2 - len(seg)))
    lev[i] = np.sqrt(np.mean(seg ** 2))
    sp = np.abs(np.fft.rfft(seg * win)); band = (freqs > 200) & (freqs < 4000)
    cen[i] = (sp[band] * freqs[band]).sum() / (sp[band].sum() + 1e-9)
db = 20 * np.log10(lev + 1e-6); top = np.percentile(db, 95)
rel = np.clip((db - (top - 30)) / 30, 0, 1)                         # 0 = silence, 1 = loudest speech
speech = db > top - 24
vc = cen[speech]; c_lo, c_hi = (np.percentile(vc, 30), np.percentile(vc, 70)) if speech.sum() > 3 else (800, 1600)
from scipy.ndimage import maximum_filter1d
loc = db - maximum_filter1d(db, 9)                                  # 0 at a syllable peak, negative in the dips between syllables
shape = []
for i in range(n):
    if not speech[i]: shape.append('mm'); continue
    r, c, l = rel[i], cen[i], loc[i]
    if l < -9: s = 'mm'                                             # deep dip: lips meet between syllables
    elif l < -3.5: s = 'eh' if c > c_lo else 'oo'                   # half open on the way in/out of a syllable
    elif c < c_lo: s = 'o' if r > 0.6 else 'oo'                     # syllable nucleus, dark vowel: round
    else: s = 'ah' if r > 0.55 else 'eh'                            # syllable nucleus, bright vowel: wide
    shape.append(s)
# hold each shape >= 2 frames (no 1-frame flicker), and close the mouth on the last frame
for i in range(1, n - 1):
    if shape[i] != shape[i - 1] and shape[i] != shape[i + 1]: shape[i] = shape[i - 1]
# the reference changes the mouth every 2-3 frames while talking: break long open holds with a 2-frame partner shape
PART = {'ah': 'eh', 'eh': 'ah', 'o': 'oo', 'oo': 'o'}; run = 0
for i in range(1, n):
    run = run + 1 if shape[i] == shape[i - 1] else 0
    if shape[i] in PART and run >= 4:
        for k in (i, i + 1):
            if k < n and shape[k] == shape[i - 1] and speech[k]: shape[k] = PART[shape[k]]
        run = -1
shape.append('mm')
json.dump({'src': src, 'fps': FPS, 'frames': len(shape), 'mouth': shape}, open(out, 'w'))
from collections import Counter
print(len(shape), 'frames', dict(Counter(shape)))
print(''.join({'mm': '_', 'eh': 'e', 'ah': 'A', 'o': 'O', 'oo': 'u'}[s] for s in shape))
