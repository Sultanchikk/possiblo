# Hook, full assembly: post effects on rendered shots, freeze + colour drain + card, dissolve to sunrise, full audio mix, encode.
# usage: python3 post/hook_full.py   (run from engine3/)
import os, sys, shutil, subprocess, glob, numpy as np, cv2
sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
OUT = 'out'; FPS = 30; SR = 44100; TTS = '../film/Trench_TTS'

def frames(d): return sorted(glob.glob(f'{OUT}/{d}/f_*.png'))
def copydir(src, dst):
    if os.path.exists(f'{OUT}/{dst}'): shutil.rmtree(f'{OUT}/{dst}')
    shutil.copytree(f'{OUT}/{src}', f'{OUT}/{dst}')
def impact(d, F):
    for k in range(6):
        p = f'{OUT}/{d}/f_{F + k:05d}.png'; im = cv2.imread(p).astype(np.float32)
        im = 255 - im if k < 2 else im * (1 - [0.75, 0.45, 0.2, 0.08][k - 2]) + 255 * [0.75, 0.45, 0.2, 0.08][k - 2]
        cv2.imwrite(p, im.clip(0, 255).astype(np.uint8))

# ---------- frame post
for src, dst, F in [('s11', 's11p', 3), ('s19', 's19p', 45), ('s26', 's26p', 5)]: copydir(src, dst); impact(dst, F)
# alarm: a red beam sweeping across the frame + a pulsing red wash (shot 16 from frame 20)
copydir('s16', 's16p')
for i, p in enumerate(frames('s16p')):
    if i < 20: continue
    im = cv2.imread(p).astype(np.float32); h, w = im.shape[:2]; t = (i - 20) / FPS
    ang = t * 4.2; xs = np.arange(w)[None, :]; ys = np.arange(h)[:, None]
    d = np.abs(np.cos(ang) * (xs - w * 0.5) + np.sin(ang) * (ys + h * 0.4)) / w
    beam = np.exp(-(d / 0.09) ** 2) * (0.5 + 0.5 * np.sin(ang * 0.5 + 1.2)) ** 2
    pulse = 0.5 + 0.5 * np.sin(t * 2 * np.pi * 1.05)
    a = (0.18 + 0.22 * pulse) * min(1, t * 3) + 0.35 * beam
    red = np.array([40, 40, 255], np.float32)
    im = im * (1 - a[..., None] * 0.55) + red * (a[..., None] * 0.55) * (im.mean(2, keepdims=True) / 255 * 0.7 + 0.3)
    cv2.imwrite(p, im.clip(0, 255).astype(np.uint8))
# shot 30: push-in frames, then freeze on the last frame: colour drains, the card draws on, hold, dissolve to the sunrise
copydir('s30', 's30p'); n30 = len(frames('s30p')); last = cv2.imread(frames('s30p')[-1]).astype(np.float32)
ch = Chalk(seed=30, col=(240, 236, 228), width=7.0)
FREEZE, DRAIN, CARD0, CARD1, HOLD = 80, 18, 10, 30, 70
sun = [cv2.imread(p).astype(np.float32) for p in frames('s31')]
k = n30
for j in range(FREEZE):
    g = last.mean(2, keepdims=True); u = min(1, j / DRAIN); u = u * u * (3 - 2 * u)
    im = last * (1 - u) + (g * 0.85 + np.array([8, 4, 0], np.float32)) * u                         # drain to a cool grey
    im = im * (1 - 0.25 * u)
    im = im.clip(0, 255).astype(np.uint8)
    if j >= CARD0: ch.text(im, 'TEN YEARS EARLIER', (im.shape[1] // 2, int(im.shape[0] * 0.5)), 78, prog=min(1, (j - CARD0) / CARD1), align='center')
    cv2.imwrite(f'{OUT}/s30p/f_{k:05d}.png', im); k += 1
card = cv2.imread(f'{OUT}/s30p/f_{k - 1:05d}.png').astype(np.float32)
DIS = 24
for j in range(len(sun)):
    a = min(1, j / DIS); a = a * a * (3 - 2 * a)
    im = card * (1 - a) + sun[j] * a
    cv2.imwrite(f'{OUT}/s30p/f_{k:05d}.png', im.clip(0, 255).astype(np.uint8)); k += 1
print('s30p frames', k)

# ---------- edit list
EDIT = ['s01', 's02', 's03', 's04', 's05p', 's06p', 's07', 's08p', 's09', 's10', 's10b', 's11p', 's12', 's13', 's14', 's15', 's16p', 's17', 's18', 's19p',
        's21', 's22', 's23', 's24', 's25', 's26p', 's27', 's28', 's29', 's30p']
START = {}; n = 0
for s in EDIT: START[s] = n; n += len(frames(s))
TOTAL = n; print('total frames', TOTAL, TOTAL / FPS, 's')
os.makedirs(f'{OUT}/seq', exist_ok=True)
for f in glob.glob(f'{OUT}/seq/*.png'): os.remove(f)
i = 0
for s in EDIT:
    for p in frames(s): os.link(p, f'{OUT}/seq/{i:05d}.png') if False else shutil.copyfile(p, f'{OUT}/seq/{i:05d}.png'); i += 1

# ---------- audio + encode: stems, ducking, library SFX
subprocess.run(['python3', 'post/hook_audio.py'], check=True)
