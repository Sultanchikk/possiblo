"""Sound mix for Tartarus chunk c10: voices from shots/c10.yml, SFX from sfx_library/ (generated t01_/t02_/t04_ + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c10.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 175.91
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

# ---------------------------------------------------------------- voices (shot table audio blocks)
import yaml
shots = yaml.safe_load(open(FILM / 'shots/c10.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)
_sy = open(Path(__file__).parent / 'scenes/data/sync_tartarus_c10.js').read(); SY = json.loads(_sy[_sy.index('{'):_sy.rindex('}') + 1])
def wt(word, after=0):   # the same word clock as the scene's wt()
    for q in SY['words']:
        if ''.join(ch for ch in q['word'] if ch.isalnum() or ch == "'").lower() == word and q['start'] >= after - 1e-6: return q['start']
    return after

# ---------------------------------------------------------------- sound design (Earth, Part 10). Event times from scenes/tartarus_c10_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
lib = lambda p, at, gain=1.0, dur=None, fout=.08, af=None, align=True: place(sfx, L(p, af), at, gain, dur=dur, fout=fout, align=align)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)
whip = lambda at, g=.6: cue('t01_whip_pan', at, g)
W1, W2, W3 = 'whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg', 'whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', 'whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'
rain = G('t02_rain_window'); loop(bed, rain, 0, 13.6, 1.0, fin=.2, fout=.2); loop(bed, rain, 18.37, 53.11, .5, fin=.2, fout=.2)
loop(bed, L('room/fs383485_Fluorescent_lamps_in_hospital_02.wav.ogg'), 13.6, 18.37, .5, fin=.1, fout=.1)
hall = G('t04_hall_murmur'); loop(bed, hall, 53.11, 157.07, 1.0, fin=.4, fout=.3)
loop(bed, L('room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg'), 158.47, 163.0, 1.2, fin=.2, fout=.2)
loop(bed, G('t02_street_queue'), 163.0, 175.91, .8, fin=.3, fout=.6)
# -- A: city, café, Elena's flat
lib('thunder/fs534023_Thunderclap.ogg', 9.2, .9, dur=1.6, fout=.5)
cue('t02_email_send', 5.0, .5, dur=.6); cue('t04_file_slap', wt('deleted', 5.4), .5, dur=.5)
cue('t01_poster_tear', wt('forgotten', 7.0), .9, dur=.8); whip(7.88, .5)
cue('t02_stamp_slam', wt('dead', 10.0), 1.0, dur=.8)
for k in range(7): cue('t04_heavy_step', 11.44 + k * .44, .35, dur=.4)
lib('metal/Door_handle_creaking.ogg', wt('careful', 14.8) - .1, .5, dur=.4); lib('metal/fs608742_METLTonl_SABA_W48-Old_Telephone_Bell_Impact_Clink_ladako.wav.ogg', wt('careful', 14.8), .8, dur=.5)
whip(18.13, .5)
lib('door/fs403898_uPVC_Door_Opening_And_Closing.wav.ogg', 18.45, .6, dur=1.0)
cue('t04_bread_bonk', wt('hundred', 26.4), .8, dur=.6)
lib('room/fs728717_Door_Creaking.ogg', wt('sure', 29.9), .5, dur=1.0)
whip(34.43, .4); cue('t02_chart_rise', 37.0, .4, dur=1.6)
cue('t02_magnet_clack', wt('leak', 39.6), .7, dur=.4); cue('t02_magnet_clack', wt('fake', 41.6), .8, dur=.4); whip(42.53, .4)
cue('t02_chalk_scratch', wt('police', 43.5), .5, dur=.5)
cue('t02_handcuff', wt('ends', 45.2), 1.0, dur=.8)
for t_ in (48.2, 48.63, 49.06): lib(W3, t_, .4, dur=.3)
lib('room/fs272015_Crumpling_Paper.ogg', wt('what', 49.5), .4, dur=.4)
# -- B: the summit
cue('t02_holo_on', 53.2, .3, dur=1.0)
whip(61.65, .5); raw_('t04_rail_laughter', 62.2, .4, dur=1.4, fout=.4, af='lowpass=f=1200')
for k in range(7): cue('t04_heavy_step', 63.78 + k * .48, .45, dur=.45)
lib('impact/fs757146_Riser_Hit_sfx_102.ogg', 66.5, .4, dur=.6)
cue('t02_chalk_scratch', 74.0, .5, dur=.6)
cue('t01_guard_sprint', 76.8, .6, dur=1.6)
for t_ in (79.85, 80.25, 80.65, 81.05): cue('t02_chair_bump', t_, .7, dur=.5)
cue('t04_table_crack', wt('cut', 81.7) + .1, 1.0, dur=1.0); hit(wt('cut', 81.7) + .1, .5)
lib('electric/fs222679_AC-buzz_02.ogg', 84.55, .6, dur=.4)
cue('t02_holo_scatter', 87.4, .8, dur=1.0); cue('t02_price_flip', 88.2, .5, dur=1.2)
cue('t02_phone_buzz', 91.2, .5, dur=2.0); cue('t04_file_slap', 96.2, .8, dur=.5)
lib('electric/fs881264_Charge_Up_and_Fire.ogg', 97.1, .7, dur=1.2)
for k in range(9): cue('t02_light_click', 100.6 + k * .11, .4, dur=.15)
cue('t02_holo_key', wt('signatures', 103.6) + .4, .7, dur=.6)
raw_('t04_hall_murmur', 114.0, 1.4, dur=3.3, fout=.5)
for k in range(10): lib('ui/fs249750_Camera_shutter_in_Sony_A55.ogg', 117.5 + k * .2, .35, dur=.2)
cue('t01_blast_door', 122.9, 1.0, dur=1.0); hit(123.0, .5)
cue('t01_squad_march', 123.3, .8, dur=3.0)
lib('room/fs272015_Crumpling_Paper.ogg', 127.6, .3, dur=.5)
# -- C: the fight
for t_ in (128.86, 129.2, 129.54):
    cue('t01_palm_hit', t_, .9, dur=.4); hit(t_, .4)
cue('t02_body_slam_floor', 129.94, .9, dur=.6); lib(W2, 129.78, .5, dur=.4)
lib('electric/fs87976_electric.wav.ogg', 130.3, .7, dur=.6); cue('t01_fist_shockwave', 131.2, .4, dur=.5)
lib('metal/fs669692_designed_metal_shearing_ripping.wav.ogg', wt('stolen', 131.9), .9, dur=.6)
cue('t04_finger_flick', wt('worlds', 132.5) - .05, 1.2, dur=.6); hit(wt('worlds', 132.5) - .05, .8); cue('t02_body_slam_floor', wt('worlds', 132.5) + .5, .9, dur=.7)
cue('t01_wrist_catch', 134.15, 1.0, dur=.6); hit(134.15, .5)
for t_ in (136.6, 137.15, 137.75):
    cue('t04_kick_hit', t_, 1.0, dur=.6); hit(t_, .6); lib(W1, t_ - .1, .35, dur=.3)
lib('metal/fs332058_Collision.ogg', 138.4, .4, dur=.6)
# -- D: the end
cue('t04_body_slide', 140.3, .4, dur=.6)
for k in range(9): cue('t04_heavy_step', 141.72 + k * .72, .3, dur=.4)
cue('t02_handcuff', 157.3, 1.1, dur=.8); lib('metal/fs492473_Metal_Chain.wav.ogg', 158.2, .5, dur=.5)
cue('t02_coins_counter', 160.6, .5, dur=.8); lib('room/fs272015_Crumpling_Paper.ogg', 160.6, .4, dur=.8)
cue('t02_exit_bang', 162.75, .7, dur=.8)
lib('metal/Metal_cabinet_door_jarring.ogg', 166.35, .7, dur=.6); cue('t02_price_flip', 167.7, .8, dur=.6)
whip(172.8, .5); lib('metal/fs675486_S35-22_Steel_girders_wrench_and_tear_creaking_metal.wav.ogg', 173.6, .7, dur=1.6, fout=.4); cue('t04_wall_slam', 175.3, .6, dur=.6)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, 157.07, 158.47, .05)   # s058: the kept wordless beat

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .45 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.4 + sfx * .55 + bed * .22   # user 2026-12-16 (via c05): quieter SFX and bed
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c10.py silent.mp4 out.mp4')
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
        t, c = .45, .62; a_ = np.abs(out); k = a_ > t
        out[k] = np.sign(out[k]) * (t + (c - t) * np.tanh((a_[k] - t) / (c - t)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2])
