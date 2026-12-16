"""Sound mix for Tartarus chunk c04: voices from shots/c04.yml, SFX from sfx_library/ (generated t04_* + t01_* + CC0), ducked beds, -14 LUFS.

usage: python3 mix_tartarus_c04.py silent.mp4 out.mp4
Every clip is aligned by its onset (first sample over 20 % of its peak), so `at` is the moment the sound hits.
"""
import subprocess, sys, json
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/tartarus'
SR, DUR = 48000, 90.4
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

# ---------------------------------------------------------------- voices (shot table audio blocks; everyone live, no comm filter in this chunk)
import yaml
shots, t = yaml.safe_load(open(FILM / 'shots/c04.yml')), 0.0
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, t + a['at'], 1.0, fin=.01, fout=.03, align=False)
    t += s['dur']

# ---------------------------------------------------------------- sound design, no score (user 2026-12-16). Event times from scenes/tartarus_c04_*.js.
GEN = 'generated/'
G = lambda n, af=None: L(GEN + n + '.mp3', af)
cue = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align='peak', pan=pan)
raw_ = lambda n, at, gain=1.0, dur=None, fout=.08, af=None, pan=0.0: place(sfx, G(n, af), at, gain, dur=dur, fout=fout, align=False, pan=pan)
hit = lambda at, g=.6: cue('t01_hit_sweet', at, g, dur=.5, fout=.1)   # tight punch layer on every contact
whip = lambda at, g=.6: cue('t01_whip_pan', at, g)
beds = [('t04_hall_murmur', 0, 14.23, 1.2), ('t04_mess_ambience', 14.23, 34.14, 1.1), ('t04_cell_night', 39.41, 50.77, 1.3), ('t04_cell_night', 55.54, 60.22, 1.3), ('t04_rings_ambience', 60.22, 90.4, 1.2)]
for n, a, b, gn in beds: loop(bed, G(n), a, b, gn, fin=.08, fout=.15)
corridor = L('room/fs776265_SFX-Room_Light_Fluroscent_Hum.ogg'); loop(bed, corridor, 34.14, 39.41, .5, fin=.05, fout=.05)
# -- A: intake ring
for k, tt in enumerate((.15, .55, .95, 1.35)): cue('t04_heavy_step', tt, .9, dur=.8, pan=.1)
raw_('t04_keyboard_fast', 0.0, .55, dur=3.0); raw_('t04_keyboard_fast', 4.6, .45, dur=1.0); raw_('t04_keyboard_fast', 8.0, .3, dur=2.4)
whip(1.5, .5)
raw_('t04_rail_laughter', 3.0, 1.2, dur=2.7, fout=.3)
cue('t04_pebble_tick', 4.55, 1.0, dur=.8)
whip(5.3, .7)
cue('t01_target_lock', 7.05, .6, dur=1.0)
raw_('t04_hydraulic_hiss', 8.3, 1.0, dur=1.8, fout=.3)
raw_('t04_laser_burn', 10.5, .8, dur=1.6, fout=.1)
cue('t04_band_clamp', 12.72, 1.0, dur=.8); cue('t01_bracelet_beep', 12.85, .5, dur=.5)
hit(13.48, .35)
cue('t04_tray_drop', 13.96, 1.0, dur=1.2); whip(14.0, .5)
# -- B: mess hall and the first week
cue('t04_tray_drop', 14.36, 1.1, dur=1.2)
place(sfx, L('metal/fs590363_SFX_STICKERRIPPER_foilBooms_04.wav.ogg'), 14.95, .35, dur=.4, fout=.1)
for tt in (17.45, 18.15, 18.85, 19.55): cue('t04_heavy_step', tt, 1.0, dur=.8)
raw_('t04_memory_shimmer', 16.95, .35, dur=1.6, fout=.5)
cue('t04_tray_spin', 20.35, .8, dur=1.3)
cue('t04_table_crack', 21.62, 1.2, dur=1.3); hit(21.62, .5)
place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), 22.62, .5, dur=.5)
place(sfx, L('room/fs272015_Crumpling_Paper.ogg'), 23.95, .35, dur=.7, fout=.2)
whip(25.0, .35)
cue('t04_finger_flick', 27.4, 1.3, dur=.8); hit(27.4, .9)
place(sfx, L('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'), 27.5, .6, dur=.55)
cue('t04_body_slide', 28.03, 1.0, dur=1.2)
raw_('t04_gulp_chew', 28.3, 1.0, dur=1.4, fout=.2)
cue('t04_spoon_scratch', 29.07, .6, dur=.5)
whip(29.5, .6)
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), 30.25, .5, dur=.4)
cue('t01_wrist_catch', 30.42, 1.0, dur=.8); hit(30.42, .6)
whip(30.92, .5)
cue('t01_body_wall', 31.2, 1.1, dur=1.4); hit(31.2, .8)
cue('t04_body_slide', 31.45, .4, dur=.8)
for tt in (32.65, 32.95): cue('t04_heavy_step', tt, .6, dur=.6)
cue('t04_wing_swat', 33.14, 1.1, dur=.8); hit(33.14, .7)
whip(33.75, .7)
raw_('t04_stomp_feet', 35.55, 1.0, dur=3.8, fout=.3)
# -- C: night in cell 417, Kael, the memory
cue('t04_spoon_scratch', 39.7, .8, dur=.6)
place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), 39.95, .25, dur=.4)
cue('t04_bread_bonk', 40.36, 1.0, dur=.8)
cue('t01_chalk_write', 46.9, .5, dur=1.0)
raw_('t04_memory_shimmer', 50.6, .9, dur=1.8, fout=.6)
raw_('t04_stomp_feet', 50.9, .45, dur=1.3, fout=.3, af='lowpass=f=1800')
whip(51.9, .6)
cue('t04_door_tear', 52.95, 1.0, dur=1.6)
cue('t01_wall_break_a', 53.4, .6, dur=1.2, fout=.4)
for tt in (53.85, 54.4, 54.95): cue('t04_kick_hit', tt, 1.0, dur=.7); hit(tt, .5)
cue('t04_shatter_wipe', 55.25, .9, dur=1.0)
cue('t04_spit', 57.35, .9, dur=.6)
place(sfx, L('room/fs272015_Crumpling_Paper.ogg'), 58.7, .3, dur=.4)
# -- D: the work line
cue('t04_file_slap', 60.32, 1.0, dur=.9)
loop(sfx, G('t04_chain_haul'), 61.94, 68.9, .35, fin=.2, fout=.2)
place(sfx, L('metal/fs611673_heavy_chain_211112-152243.WAV.ogg')[int(2 * SR):], 68.95, .6, dur=.9, fout=.3)
hit(69.28, .45)
cue('t04_wall_slam', 69.6, 1.2, dur=1.4); hit(69.6, .9)
place(sfx, L('heartbeat/fs232481_RWHeart.wav.ogg', 'lowpass=f=300,volume=2'), 76.8, .8, dur=.8)
cue('t04_heavy_step', 79.98, .9, dur=.8)
place(sfx, L('metal/fs492473_Metal_Chain.wav.ogg'), 80.55, .5, dur=.8, fout=.2)
place(sfx, L('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'), 81.35, .45, dur=.5)
cue('t04_chain_catch', 81.95, 1.0, dur=1.2)
for k in range(7): cue('t04_heavy_step', 82.45 + k * .5, .35, dur=.5)
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), 89.5, .4, dur=.4)
cue('t04_face_plant', 90.0, 1.0, dur=.4, fout=.05)

# ---------------------------------------------------------------- silences and ducking
def mute(buf, t0, t1, ramp=.03):
    a, b, r = int(t0 * SR), int(t1 * SR), int(ramp * SR)
    buf[a:b] = 0
    buf[max(0, a - r):a] *= np.linspace(1, 0, min(r, a))[:, None]
    buf[b:b + r] *= np.linspace(0, 1, len(buf[b:b + r]))[:, None]

mute(bed, 1.5, 1.62, .02)   # s002: the hall goes quiet on the snap zoom ("silence for a beat")
mute(bed, 50.77, 55.54, .05)   # the memory has no room tone

env = np.abs(voice).max(axis=1)
k = int(.25 * SR)
c = np.concatenate([[0], np.cumsum((env > .02).astype(np.float64))])   # moving average via cumsum (np.convolve is O(N*k) here)
idx = np.arange(N)
env = ((c[np.minimum(N, idx + k // 2)] - c[np.maximum(0, idx - k // 2)]) / k).astype(np.float32)
duck = 1 - .8 * np.clip(env * 2, 0, 1)
bed *= duck[:, None]
sfx *= (1 - .25 * np.clip(env * 2, 0, 1))[:, None]   # event hits stay crisp under lines; the bed ducks hard

mix = voice * 1.25 + sfx * .7 + bed * .3   # user 2026-12-16: lines louder, background quieter
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_tartarus_c04.py silent.mp4 out.mp4')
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
