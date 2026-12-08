"""Chunk 4 chalk overlays on rendered plates. Usage: python3 post/c4_chalk.py 07 [26 ...]
Reads out/sNN/f_*.png (full 1920x1080 render), draws the chalk, writes out/sNN_chalk and encodes deliver/c4/shots/c4_sNN.mp4."""
import sys, os, glob, subprocess, math, cv2; sys.path.insert(0, os.path.dirname(__file__)); from chalk import Chalk
import chalk as CH
CH.G['≈'] = [[(0.1,0.55),(0.3,0.45),(0.5,0.55),(0.7,0.65),(0.9,0.55)],[(0.1,0.9),(0.3,0.8),(0.5,0.9),(0.7,1.0),(0.9,0.9)]]
CH.G['×'] = [[(0.2,0.45),(0.8,1.05)],[(0.8,0.45),(0.2,1.05)]]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def s07(im, f, C):
    # "At three hundred meters, about thirty tons press on your body from every side." Arrows close in, then 30 TONS.
    arr = [((440, 230), (450, 470)), ((720, 210), (710, 470)), ((980, 220), (960, 470)), ((1250, 250), (1180, 440)),  # from above
           ((60, 580), (250, 575)), ((1560, 560), (1330, 555)),                                                        # from the sides
           ((560, 930), (570, 640)), ((900, 940), (890, 640))]                                                         # from below
    for i, (a, b) in enumerate(arr):
        p = (f - 8 - i * 4) / 10
        if p > 0: C.lines(im, C.arrow(a, b, 24), prog=min(1, p), width=6)
    p = (f - 55) / 14
    if p > 0: C.text(im, '30 TONS', (1200, 130), 105, prog=min(1, p))
    p = (f - 75) / 10
    if p > 0: C.lines(im, [[(1230, 290), (1720, 280)]], prog=min(1, p), width=5)

def s26(im, f, C):
    p = (f - 4) / 14
    if p > 0: C.text(im, 'STAND-UP TIME', (100, 300), 60, prog=min(1, p))
    p = (f - 16) / 12
    if p > 0: C.text(im, '4 MONTHS', (100, 420), 100, prog=min(1, p))
    p = (f - 28) / 8
    if p > 0: C.lines(im, [[(100, 590), (640, 580)]], prog=min(1, p), width=5)

def s33(im, f, C):
    p = (f - 3) / 12
    if p > 0: C.text(im, 'STAND-UP TIME', (1250, 300), 56, prog=min(1, p))
    p = (f - 14) / 12
    if p > 0: C.text(im, '2 MONTHS', (1260, 410), 92, prog=min(1, p))
    p = (f - 26) / 8
    if p > 0: C.lines(im, [[(1250, 560), (1840, 552)]], prog=min(1, p), width=5)

def s36(im, f, C):
    p = (f - 4) / 24
    if p > 0: C.text(im, 'WATER ≈ 800 × AIR', (170, 120), 86, prog=min(1, p))
    p = (f - 38) / 10                       # a tiny balloon (air) ...
    if p > 0:
        ball = [(470 + 42 * math.cos(a), 420 + 50 * math.sin(a)) for a in [i / 24 * 6.2832 for i in range(25)]]
        C.lines(im, [ball, [(470, 470), (462, 520), (478, 560), (468, 600)]], prog=min(1, p), width=4.5)
    p = (f - 48) / 10                       # ... and the same space filled with water: a heavy block
    if p > 0:
        C.lines(im, [[(1000, 300), (1300, 300), (1300, 600), (1000, 600), (1000, 300)], [(1000, 300), (1060, 250), (1360, 250), (1300, 300)], [(1360, 250), (1360, 550), (1300, 600)]], prog=min(1, p), width=5)
    p = (f - 58) / 10
    if p > 0: C.text(im, 'AIR', (420, 650), 50, prog=min(1, p)); C.text(im, 'WATER', (1050, 650), 50, prog=min(1, p))

def standup(im, f, C, val, x, y0=300, sz=(56, 92), f0=3):
    p = (f - f0) / 12
    if p > 0: C.text(im, 'STAND-UP TIME', (x, y0), sz[0], prog=min(1, p))
    p = (f - f0 - 11) / 12
    if p > 0: C.text(im, val, (x + 10, y0 + 110), sz[1], prog=min(1, p))
    p = (f - f0 - 23) / 8
    if p > 0: C.lines(im, [[(x, y0 + 260), (x + 30 + 36 * len(val) * sz[1] / 60, y0 + 252)]], prog=min(1, p), width=5)

def s72(im, f, C):
    # thermometer on the right, mercury shoots up past the top; "HOTTER THAN MOLTEN IRON"
    X, T, B = 1700, 180, 760
    p = (f - 14) / 12
    if p > 0:
        bulb = [(X + 46 * math.cos(a), B + 50 + 46 * math.sin(a)) for a in [i / 24 * 6.2832 - 1.2 for i in range(23)]]
        C.lines(im, [[(X - 22, B + 10), (X - 22, T), (X - 10, T - 20), (X + 10, T - 20), (X + 22, T), (X + 22, B + 10)], bulb] + [[(X - 22, B - k * 90), (X - 2, B - k * 90)] for k in range(1, 7)], prog=min(1, p), width=5)
    p = (f - 28) / 10
    if p > 0: C.lines(im, [[(X, B + 40), (X, B - (B - T + 30) * min(1, p))]], prog=1, width=14)
    p = (f - 38) / 14
    if p > 0: C.text(im, 'HOTTER THAN', (1600, 300), 62, prog=min(1, p), align='right'); 
    p = (f - 48) / 14
    if p > 0: C.text(im, 'MOLTEN IRON', (1600, 400), 78, prog=min(1, p), align='right')

def s73(im, f, C):
    # a chalk claw (top left) with a dashed line to his hand
    p = (f - 6) / 12
    if p > 0:
        out = [(160 + 170 * math.sin(a), 400 - 230 * (1 - math.cos(a)) * 0.9) for a in [i / 14 * 2.2 for i in range(15)]]
        inn = [(200 + 110 * math.sin(a), 400 - 150 * (1 - math.cos(a)) * 0.9) for a in [i / 14 * 2.1 for i in range(15)]]
        C.lines(im, [out, inn, [out[-1], inn[-1]], [(160, 400), (200, 400)]], prog=min(1, p), width=5)
    p = (f - 18) / 18
    if p > 0:
        a, b = (420, 300), (740, 540); segs = []
        for k in range(10):
            u0, u1 = k / 10, k / 10 + 0.06; segs.append([(a[0] + (b[0] - a[0]) * u0, a[1] + (b[1] - a[1]) * u0), (a[0] + (b[0] - a[0]) * u1, a[1] + (b[1] - a[1]) * u1)])
        C.lines(im, segs[:max(1, int(10 * min(1, p)))], prog=1, width=5)
    p = (f - 36) / 10
    if p > 0: C.text(im, 'SAME TRICK', (150, 480), 56, prog=min(1, p))

def s78(im, f, C):
    # arrow fist -> water -> rock
    p = (f - 8) / 12
    if p > 0: C.lines(im, C.arrow((1240, 520), (1010, 470), 22), prog=min(1, p), width=5)
    p = (f - 20) / 10
    if p > 0: C.text(im, '≈≈', (900, 430), 60, prog=min(1, p))
    p = (f - 30) / 12
    if p > 0: C.lines(im, C.arrow((880, 420), (620, 290), 22), prog=min(1, p), width=5)
    p = (f - 44) / 10
    if p > 0: C.text(im, 'FIST', (1330, 760), 48, prog=min(1, p)); C.text(im, 'WATER', (860, 560), 48, prog=min(1, p)); C.text(im, 'ROCK', (360, 380), 48, prog=min(1, p))

def s82(im, f, C): standup(im, f, C, '1 WEEK', 1250)
def s124(im, f, C): standup(im, f, C, '0 SECONDS', 1150)

def s84(im, f, C):
    # measuring line across the top: |----- 18 M -----|
    p = (f - 50) / 18
    if p > 0: C.lines(im, [[(120, 110), (120, 170)], [(120, 140), (1800, 140)], [(1800, 110), (1800, 170)]], prog=min(1, p), width=5)
    p = (f - 66) / 12
    if p > 0: C.text(im, '18 M', (960, 190), 80, prog=min(1, p), align='center')

def s112(im, f, C):
    # dots light up across the snout, one after another; "HUNDREDS"
    u = f / 107; ex, ey = 560 + (492 - 560) * u, 380 + (352 - 380) * u; tx, ty = 1340 + (1420 - 1340) * u, 640 + (620 - 640) * u
    dx, dy = tx - ex, ty - ey; L = math.hypot(dx, dy); nx, ny = dy / L, -dx / L
    import random; R = random.Random(5); pts = []
    for i in range(90):
        a = 0.3 + 0.72 * R.random(); b = (R.random() - 0.15) * 0.42 * (1.1 - a * 0.7)
        pts.append((ex + dx * a + nx * b * L, ey + dy * a + ny * b * L))
    n = int(max(0, min(90, (f - 10) * 2.2)))
    for (x, y) in pts[:n]: C.lines(im, [[(x - 4, y), (x + 4, y + 1)], [(x, y - 4), (x + 1, y + 4)]], prog=1, width=4)
    p = (f - 55) / 14
    if p > 0: C.text(im, 'HUNDREDS', (1150, 150), 90, prog=min(1, p))

def s116(im, f, C):
    p = (f - 20) / 20
    if p > 0: C.text(im, 'BISCUIT', (1100, 560), 110, prog=min(1, p))
    p = (f - 42) / 8
    if p > 0: C.lines(im, [[(1100, 700), (1700, 690)]], prog=min(1, p), width=5)

def s126(im, f, C):
    arr = [((560, 60), (640, 330)), ((960, 40), (960, 300)), ((1360, 60), (1280, 330)), ((300, 560), (650, 560)), ((1620, 560), (1270, 560)), ((520, 1040), (690, 820)), ((1400, 1040), (1230, 820))]
    for i, (a, b) in enumerate(arr):
        p = (f - 6 - i * 3) / 10
        if p > 0: C.lines(im, C.arrow(a, b, 28), prog=min(1, p), width=8)
    p = (f - 40) / 14
    if p > 0: C.text(im, '1,000 ×', (1460, 140), 110, prog=min(1, p))

IMPACT = {'75': 29, '109': 10, '123': 6}
def none(im, f, C): pass

FX = {'07': s07, '26': s26, '33': s33, '36': s36, '72': s72, '73': s73, '78': s78, '82': s82, '84': s84, '112': s112, '116': s116, '124': s124, '126': s126, '75': none, '109': none, '123': none}
for sid in sys.argv[1:]:
    src, dst = f'{ROOT}/out/s{sid}', f'{ROOT}/out/s{sid}_chalk'; os.makedirs(dst, exist_ok=True)
    fs = sorted(glob.glob(f'{src}/f_*.png'))
    for f, path in enumerate(fs):
        im = cv2.imread(path); FX[sid](im, f, Chalk(40 + f // 3))
        h = IMPACT.get(sid)
        if h is not None and 0 <= f - h < 6:      # 2 inverted frames, then a decaying white flash
            k = f - h; im = (255 - im) if k < 2 else (im.astype('float32') * (1 - [0.75, 0.45, 0.2, 0.08][k - 2]) + 255 * [0.75, 0.45, 0.2, 0.08][k - 2]).clip(0, 255).astype('uint8')
        cv2.imwrite(f'{dst}/f_{f:05d}.png', im)
    out = f'{ROOT}/../deliver/c4/shots/c4_s{sid}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{dst}/f_%05d.png', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', out], check=True)
    subprocess.run(['python3', f'{ROOT}/../tools/sheet.py', out, f'{ROOT}/../deliver/c4/sheet_s{sid}.jpg', '4', '4'], check=True, stdout=subprocess.DEVNULL)
    print('CHALK', sid, len(fs))
