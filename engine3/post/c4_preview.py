# Chunk 4 preview: all shots in timeline order (deliver/c4/shots/c4_sNN.mp4, trimmed/padded to the timeline length),
# the chalk HUD (depth counter top right, its fall animation in the COUNTER shots; DAY / YEAR top left in montages; breath counter s18-s20),
# muxed with out/c4_full.wav (post/c4_audio.py). usage (from engine3/): python3 post/c4_preview.py [--w 1280]
import os, sys, re, subprocess, cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import c4_timeline as TL; from chalk import Chalk
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DEL = f'{ROOT}/../deliver/c4'
W = int(sys.argv[sys.argv.index('--w') + 1]) if '--w' in sys.argv else 1280; H = W * 9 // 16; FPS = 30
SH, _, _ = TL.timeline()
DEPTH = [300, 1000, 3000, 6000, 10935]
FALLS = {'04': (0, 300), '30': (300, 1000), '52': (1000, 3000), '79': (3000, 6000), '120': (6000, 10935)}
def depth_at(s, f):
    if s['id'] in FALLS:
        a, b = FALLS[s['id']]; u = f / max(1, s['frames'] - 1)
        if s['id'] == '120': u = 1 - (1 - min(1, u * 1.15)) ** 3     # the digits slow down and stop
        else: u = u ** 1.3
        return a + (b - a) * u
    return DEPTH[s['level']]
started = False
def hud(im, s, f, C):
    global started
    if s['id'] == '04': started = True
    if not started: return
    d = depth_at(s, f); txt = '-{:,} M'.format(int(round(d / 5) * 5) if s['id'] in FALLS else int(d)).replace(',', ' ')
    C.text(im, txt, (1860, 40), 54, prog=1, alpha=0.9, align='right')
    if s['id'] in ('18', '19', '20'):
        C.text(im, 'BREATH 2:00', (1860, 120), 40, prog=min(1, (f + (0 if s['id'] != '18' else -10)) / 12) if s['id'] == '18' else 1, alpha=0.85, align='right')
    m = re.search(r'\b(DAY|YEAR) (\d+)', s['act'])
    if m and ('COUNTER' in s.get('tags', '') or 'MONTAGE' in s.get('tags', '')):
        C.text(im, f'{m.group(1)} {m.group(2)}', (60, 40), 70, prog=min(1, (f + 2) / 6), alpha=0.95)
def frames(path, n):
    out = []
    if os.path.exists(path):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-frames:v', str(n), '-vf', 'scale=1920:1080', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
        a = np.frombuffer(raw, np.uint8); k = len(a) // (1920 * 1080 * 3); out = [a[i * 1920 * 1080 * 3:(i + 1) * 1920 * 1080 * 3].reshape(1080, 1920, 3).copy() for i in range(k)]
    else: print('MISSING', path)
    if not out: out = [np.zeros((1080, 1920, 3), np.uint8)]
    while len(out) < n: out.append(out[-1])                        # pad by holding the last frame
    return out
dst = f'{DEL}/c4_preview.mp4'
ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', f'{ROOT}/out/c4_full.wav',
                       '-c:v', 'libx264', '-crf', '24', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', dst], stdin=subprocess.PIPE)
for s in SH:
    fs = frames(f'{DEL}/shots/c4_s{s["id"]}.mp4', s['frames'])
    for f, im in enumerate(fs):
        if im.shape[1] != 1920: im = cv2.resize(im, (1920, 1080))
        hud(im, s, f, Chalk(90 + f // 3)); ff.stdin.write(cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA).tobytes())
    print(s['id'], end=' ', flush=True)
ff.stdin.close(); ff.wait(); print('\nwrote', dst)
