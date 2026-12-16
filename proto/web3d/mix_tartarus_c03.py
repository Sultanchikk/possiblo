"""Sound mix for Tartarus chunk c03: voices from shots/c03.yml, generated SFX (sfx_library/tartarus_c03/, ai33 ElevenLabs SFX v3), ducked beds, no music, -14 LUFS.

usage: python3 mix_tartarus_c03.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 88.56
N = int(SR * DUR)
voice, sfx, bed = (np.zeros((N, 2), np.float32) for _ in range(3))


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path)] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def onset(x):
    m = np.abs(x).max(axis=1)
    return int(np.argmax(m > .2 * m.max())) if m.max() > 0 else 0


def place(buf, x, at, gain=1.0, dur=None, fin=.004, fout=.08, align=True, pan=0.0):
    if align == 'peak':   # the loudest sample lands on `at` (generated hits with a built-in lead-in: inhale, falling slab)
        at -= int(np.argmax(np.abs(x).max(axis=1))) / SR; align = False
    if align:
        x = x[max(0, onset(x) - int(.004 * SR)):]
    if dur:
        x = x[:int(dur * SR)]
    x = x * gain
    n = len(x)
    if n == 0:
        return
    fi, fo = min(n, int(fin * SR)), min(n, int(fout * SR))
    if fi: x[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo: x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: x = x * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    s = int(at * SR)
    a, b = max(0, s), min(N, s + n)
    if b > a:
        buf[a:b] += x[a - s:b - s]


def loop(buf, x, t0, t1, gain, fin=.3, fout=.5):
    out, t = [], 0
    need = int((t1 - t0) * SR)
    while sum(len(o) for o in out) < need:
        out.append(x)
    place(buf, np.concatenate(out)[:need], t0, gain, fin=fin, fout=fout, align=False)


L = lambda p, af=None: load(LIB / p, af)
import yaml, re
shots = yaml.safe_load(open(FILM / 'shots/c03.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file']); seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)
sy = open(ROOT / 'proto/web3d/scenes/data/sync_tartarus_c03.js').read(); SY = json.loads(sy[sy.index('{'):sy.rindex('}') + 1])
def wordAt(txt, frm):
    for w in SY['words']:
        if w['start'] >= frm - .01 and re.sub('[^a-z0-9]', '', w['word'].lower()) == txt: return w['start']
    return frm
# event times = the scene's (scenes/tartarus_c03.js): contacts are hit on their peak ('peak' alignment)
def G(n, af=None):   # generated clips come at very different levels: hits peak-normalised to -3 dBFS, beds RMS-normalised to -30 dBFS
    x = L('tartarus_c03/' + n + '.mp3', af)
    if n.startswith('bed_'): return x * (10 ** (-30 / 20) / max(1e-6, float(np.sqrt((x ** 2).mean()))))
    return x * (.71 / max(1e-6, float(np.abs(x).max())))
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
on = lambda n, at, gain=1.0, dur=None, fout=.08: place(sfx, G(n), at, gain, dur=dur, fout=fout, align=True)
CH = [wordAt('crimes', 2.98) + .25, wordAt('cant', 2.98) + .1, wordAt('pronounce', 2.98) + .15]
HB = 25.64 + 2.05; PUN = wordAt('forever', 78.42) + .25
# beds (rooms, no score)
loop(bed, G('bed_room'), 0, 40.6, .9); loop(bed, G('bed_bar'), 40.6, 44.4, 1.0, fin=.05, fout=.05)
loop(bed, G('bed_space'), 44.4, 47.63, 1.0, fin=.05, fout=.1); loop(bed, G('bed_ship'), 47.63, 53.75, .9, fin=.05, fout=.05)
loop(bed, G('bed_space'), 53.75, 58.01, 1.2, fin=.05, fout=.05); loop(bed, G('bed_ship'), 58.01, 59.7, .9, fin=.05, fout=.05)
loop(bed, G('bed_space'), 59.7, 63.63, 1.0, fin=.05, fout=.05); loop(bed, G('bed_ship'), 63.63, 83.12, .9, fin=.05, fout=.1)
loop(bed, G('bed_bay'), 83.12, 84.12, 1.0, fin=.02, fout=.05); loop(bed, G('bed_bay'), 86.01, 88.56, 1.0, fin=.05, fout=.2)
# s001-s006 interrogation
place(sfx, G('drone_hover'), 0, .45, dur=2.95, fin=.2, fout=.2, align=False)
cue('chain_yank', .42, 1.0); on('holo_build', .0, .5)
for i, c in enumerate(CH): cue('chain_bite_heavy' if i == 2 else 'chain_yank', c, .9 if i < 2 else 1.1, dur=1.2)
on('stamp_rapid', 6.6, .8)
for i in range(14): on('holo_pop', 8.96 + i * .09 + .04, .45, dur=.3)
cue('chair_skid', 9.85, .9)
on('pixel_crumble', wordAt('exist', 11.12), .6); on('pixel_crumble', wordAt('email', 11.12), .6)
# s009-s012: lunge at the glass, the nod, light off, headbutt
cue('chain_bite_heavy', 21.85, .9, dur=1.0); on('light_off', 25.64 + 1.35, .7)
cue('glass_headbutt', HB, 1.3)
# s013-s015 judge
cue('stamp_slam', 33.9, 1.0); on('holo_collapse', 39.1 + .95, .8)
# s016-s017 bar
on('tv_click', wordAt('earth', 40.6) + .1, .8)
# s018 flyby, s019-s020 cell: baton on the bars, jab, catch, tug, wrench free
place(sfx, G('ship_flyby'), 44.4, .9, fin=.05, fout=.3, align=False)
cue('baton_bars', 49.12, 1.1); cue('baton_jab', 50.62, .9); on('baton_catch', 51.05, 1.0)
# s022 the well; s023 nav; s025-s027 clocks, calendars, sticker
cue('clock_spin', 67.6, .8, fout=.3); cue('tick', 66.74 + .4, 1.0)
on('calendar_flurry', 69.88 + .35, .7); cue('sticker_slap', 69.88 + 1.4, 1.0)
# s029 burn + punch
on('laser_burn', 78.42 + .2, .7); cue('door_punch', PUN, 1.3)
# s031 jaw doors; s032 ramp, shove, chain snap
cue('jaw_clang', 83.12 + .62, 1.2, fout=.2); cue('ramp_slam', 86.31, 1.2); cue('shove', 86.42, .9); cue('chain_snap', 86.85, 1.1)
# MOTION_RULES §4b: every contact also gets the tight punch layer (lead's t01_hit_sweet), peak-aligned on the contact frame
SW = L('generated/t01_hit_sweet.mp3'); SW = SW * (.71 / max(1e-6, float(np.abs(SW).max())))
for at, gn in [(CH[2], .5), (HB, .8), (49.12, .6), (51.05, .4), (PUN, .8), (86.31, .5), (86.85, .6), (59.7 + .35, .5), (59.7 + 2 * 3.93 / 3 + .35, .5)]:
    place(sfx, SW, at, gn, align='peak')
# silences: the black before the memory, the dot
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]
mute(bed, 84.12, 86.01, .1)

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.0 + sfx * .8 + bed * .5
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c03.py silent.mp4 out.mp4')
    raw = Path(sys.argv[2]).with_suffix('.f32')
    raw.write_bytes(mix.astype(np.float32).tobytes())
    # loudness in numpy (ffmpeg loudnorm/alimiter overshot the true peak after AAC): measure, gain to -14 LUFS, soft-knee ceiling
    def lufs(x):
        raw.write_bytes(x.astype(np.float32).tobytes())
        m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw), '-af', 'ebur128=framelog=quiet',
                            '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(m[m.rindex('I:'):].split()[1])
    out = mix.copy()
    for _ in range(3):   # the soft clip lowers loudness a little: iterate the gain
        out = mix * 10 ** ((-14 - lufs(mix)) / 20) if _ == 0 else out * 10 ** ((-14 - lufs(out)) / 20)
        t, c = .55, .8; a_ = np.abs(out); k = a_ > t
        out[k] = np.sign(out[k]) * (t + (c - t) * np.tanh((a_[k] - t) / (c - t)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2])
