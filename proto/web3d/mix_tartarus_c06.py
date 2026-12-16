"""Sound mix for Tartarus chunk c06: voices from shots/c06.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c06.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 107.1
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

# ---------------------------------------------------------------- voices (shot table audio blocks at each shot's t0)
import yaml, re
shots = yaml.safe_load(open(FILM / 'shots/c06.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)
# word times (the same cues the scene uses: scenes/data/sync_tartarus_c06.js)
SYNC = json.loads(re.search(r'=\s*(\{.*\})\s*;?\s*$', (ROOT / 'proto/web3d/scenes/data/sync_tartarus_c06.js').read_text(), re.S).group(1))
def wt(word, after=0):
    for q in SYNC['words']:
        if re.sub(r"[^A-Za-z0-9']", '', q['word']).lower() == word and q['start'] >= after - 1e-6: return q['start']
    return after

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c06_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)
whip = lambda at, g=.55: cue('t01_whip_pan', at, g)
# beds: the workshop (ring ambience + a fluorescent buzz), the cell at night, the hologram void, the pod bay hum, the penthouse room tone
JUNK = [(0, 1.54), (6.91, 27.16), (29.41, 48.67), (65.07, 66.57), (68.32, 73.96), (79.36, 80.86), (84.54, 107.1)]
for a, b in JUNK: loop(bed, G('t04_rings_ambience'), a, b, .9, fin=.06, fout=.1)
buzz = L('electric/fs222679_AC-buzz_02.ogg')
for a, b in JUNK: loop(bed, buzz, a, b, .25, fin=.06, fout=.1)
for a, b in [(1.54, 3.93), (76.57, 79.36)]: loop(bed, G('t04_cell_night'), a, b, 1.2, fin=.05, fout=.1)
for a, b in [(3.93, 6.91), (27.16, 29.41), (57.99, 59.89), (80.86, 84.54)]: loop(bed, G('t01_space_tone'), a, b, .8, fin=.1, fout=.2)
T_MORPH = wt('rich', 50) - .25
loop(bed, L('room/fs383485_Fluorescent_lamps_in_hospital_02.wav.ogg'), 48.67, T_MORPH, .8, fin=.05, fout=.1)
lib('room/fs148897_Heart_Monitor_Beep.ogg', 49.2, .35, dur=T_MORPH - 49.2, fout=.1)
loop(bed, L('room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg'), T_MORPH, 55.86, .9, fin=.05, fout=.1)
loop(bed, L('room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg'), 59.89, 65.07, .9, fin=.05, fout=.1)
loop(bed, L('room/fs776265_SFX-Room_Light_Fluroscent_Hum.ogg'), 73.96, 76.57, .5, fin=.03, fout=.05)
# -- A
cue('t04_spoon_scratch', .15, .45, dur=.6)
lib('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', .3, .35, dur=.35)
cue('t04_bread_bonk', .66, .7, dur=.5, af='lowpass=f=1400')
for k in range(6): cue('t02_chalk_scratch', 1.7 + k * .37, .55, dur=.35)
raw_('t02_holo_on', 3.93, .8, dur=1.5, fout=.3); cue('t02_holo_scatter', 6.45, .8, dur=.8)
for tc in (7.55, 8.25): cue('t04_kick_hit', tc, .7, dur=.6, af='lowpass=f=2500'); hit(tc, .45)
lib('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg', 8.45, .4, dur=1.4, af='asetrate=36000,aresample=48000')
cue('t04_hydraulic_hiss', 8.3, .35, dur=1.0)
lib('drone/fs822500_Drone_taking_off_and_landing.ogg', 10.6, .25, dur=3.0, fout=.5, align=False)
cue('t01_wrist_catch', 13.2, .7, dur=.7); hit(13.2, .25)
raw_('t02_holo_on', 19.3, .9, dur=1.0, fout=.3)
# -- B
for k in range(9): cue('t02_holo_swish', 19.9 + k * (.42 - k * .03), .55 - k * .02, dur=.5)
whip(22.25)
raw_('t02_holo_on', 22.45, .45, dur=1.5, fout=.4); lib('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 25.3, .4, dur=.5)
cue('t02_stamp_slam', 26.02, 1.1, dur=1.0); hit(26.02, .7)
for k in range(3): cue('t02_holo_key', 27.4 + k * .55, .3, dur=.4)
raw_('t02_chart_rise', 29.6, .6, dur=4.0, fout=.4)
cue('t02_holo_key', 33.75, .8, dur=.5); lib('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', 33.85, .5, dur=.5)
whip(35.35)
cue('t02_holo_key', 36.9, .2, dur=.3); cue('t02_holo_key', 37.9, .2, dur=.3)
cue('t02_office_folder_keys', 38.85, .7, dur=.8); cue('t02_holo_scatter', 39.7, .7, dur=.8)
for k in range(6): cue('t02_holo_swish', 40.05 + k * .2, .35, dur=.35)
whip(44.4, .5)
lib('heartbeat/fs232481_RWHeart.wav.ogg', 46.9, .7, dur=1.6, af='lowpass=f=300,volume=2')
# -- C
T_MIN = wt('minerals', 53) - .5
raw_('t04_memory_shimmer', T_MORPH - .15, .7, dur=1.2, fout=.4)
cue('t02_holo_on', T_MIN, .35, dur=1.0)
lib('water/' + sorted(p.name for p in (LIB / 'water').iterdir())[0], 56.0, .25, dur=1.8, fout=.5, align=False) if (LIB / 'water').exists() else None
cue('t02_holo_scatter', 57.75, .6, dur=.8)
raw_('t02_holo_on', 58.0, .4, dur=1.5, fout=.4); whip(59.7, .5)
lib('glass/fs730951_Wine_Glass_Clinking.ogg', 60.5, .55, dur=1.0)
whip(62.3, .45); cue('t02_holo_key', 63.0, .7, dur=.5); raw_('t04_memory_shimmer', 63.4, .4, dur=1.2, fout=.4)
for k in range(5): cue('t02_holo_swish', 65.25 + k * .2, .3, dur=.3)
cue('t02_clock_tick', 66.15, .5, dur=.4)
raw_('t04_memory_shimmer', 66.5, .5, dur=1.0, fout=.3); lib('coin/fs447454_counting_coins.ogg', 66.75, .7, dur=1.1, fout=.2, align=False)
lib('coin/fs235480_coin_drop_wood_floor_multiple_coins.wav.ogg', 67.85, .6, dur=.5, fout=.15)
T_PROC = wt('processed', 71) + .1
raw_('t02_holo_on', 68.5, .35, dur=.8, fout=.3)
cue('t02_stamp_slam', T_PROC, 1.0, dur=.9); hit(T_PROC, .5)
lib('heartbeat/fs232481_RWHeart.wav.ogg', 72.95, .8, dur=1.0, af='lowpass=f=300,volume=2')
cue('t02_clock_tick', 74.55, 1.2, dur=.6)
for k in range(5): cue('t02_chalk_scratch', 76.8 + k * .4, .45, dur=.35)
whip(79.2, .5)
# -- D
lib('metal/fs492473_Metal_Chain.wav.ogg', 79.62, .3, dur=.4, fout=.1)
raw_('t02_holo_on', 80.9, .5, dur=1.5, fout=.4)
T_FIST, T_TEAR = wt('whole', 92) - .05, wt('building', 88)
raw_('t04_memory_shimmer', 86.75, .6, dur=1.4, fout=.5); cue('t04_door_tear', T_TEAR, .55, dur=1.4, af='lowpass=f=2200')
cue('t04_table_crack', T_FIST, 1.2, dur=1.3); hit(T_FIST, .6)
cue('t01_floor_creak', 94.15, .9, dur=1.0)
for k in range(3): cue('t04_heavy_step', 94.65 + k * .32, .35, dur=.5)
lib('electric/fs677736_Transformer_buzz.ogg', 95.98, .25, dur=2.7, fout=.3, align=False)
cue('t01_wrist_catch', 99.05, .55, dur=.6)
cue('t01_floor_creak', 104.1, .9, dur=1.0); lib('metal/fs611673_heavy_chain_211112-152243.WAV.ogg', 104.12, .0, dur=.1)
cue('t04_heavy_step', 104.05, .6, dur=.6)
raw_('t04_memory_shimmer', 104.3, .4, dur=1.8, fout=.6)
cue('t04_gulp_chew', 106.2, .6, dur=.6)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]


env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.25 + sfx * .7 + bed * .3
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c06.py silent.mp4 out.mp4')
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
